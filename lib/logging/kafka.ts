import "server-only";

import { Kafka, logLevel, Producer } from "kafkajs";
import { randomUUID } from "node:crypto";

export type LogLevel = "DEBUG" | "INFO" | "WARNING" | "ERROR" | "CRITICAL";

export interface ApplicationLog {
  timestamp: string;
  service: string;
  environment: string;
  level: LogLevel;
  message: string;
  trace_id: string;
  metadata?: Record<string, unknown>;
}

export interface LogOptions {
  traceId?: string;
  metadata?: Record<string, unknown>;
  onDelivery?: (error?: Error) => void;
}

const LEVELS: Record<LogLevel, number> = {
  DEBUG: 10,
  INFO: 20,
  WARNING: 30,
  ERROR: 40,
  CRITICAL: 50,
};

const SENSITIVE_KEY = /(password|passwd|secret|token|api[-_]?key|authorization|cookie|private[-_]?key|database[-_]?url)/i;
const REDACTED = "[REDACTED]";
const SENSITIVE_TEXT = /(bearer\s+)[^\s]+|(password|passwd|token|secret|api[-_]?key)=([^\s&]+)/gi;

function env(name: string, fallback: string): string {
  return process.env[name]?.trim() || fallback;
}

function parsePositiveInt(name: string, fallback: number): number {
  const value = Number.parseInt(process.env[name] ?? "", 10);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function sanitize(value: unknown, depth = 0): unknown {
  if (typeof value === "string") return sanitizeMessage(value);
  if (depth > 5 || value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.slice(0, 100).map((item) => sanitize(item, depth + 1));

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).slice(0, 100).map(([key, item]) => [
      key,
      SENSITIVE_KEY.test(key) ? REDACTED : sanitize(item, depth + 1),
    ])
  );
}

function sanitizeMessage(message: string): string {
  return message.replace(SENSITIVE_TEXT, (_match, schemeOrKey: string, key?: string) =>
    key ? `${key}=${REDACTED}` : `${schemeOrKey}${REDACTED}`
  );
}

export function sanitizeLogMetadata(metadata?: Record<string, unknown>): Record<string, unknown> | undefined {
  return metadata ? (sanitize(metadata) as Record<string, unknown>) : undefined;
}

function createConfig() {
  const brokers = env("KAFKA_BROKERS", "altaria.proxy.rlwy.net:12077")
    .split(",")
    .map((broker) => broker.trim())
    .filter(Boolean);
  const saslUsername = process.env.KAFKA_SASL_USERNAME;
  const saslPassword = process.env.KAFKA_SASL_PASSWORD;

  return {
    enabled: process.env.KAFKA_ENABLED?.toLowerCase() !== "false",
    brokers,
    topic: env("KAFKA_LOG_TOPIC", "app-logs"),
    minLevel: (env("KAFKA_LOG_LEVEL", "INFO").toUpperCase() as LogLevel),
    producer: new Kafka({
      clientId: env("KAFKA_CLIENT_ID", `${env("SERVICE_NAME", "myporto")}-logger`),
      brokers,
      ssl: process.env.KAFKA_SSL?.toLowerCase() === "true",
      ...(saslUsername && saslPassword
        ? { sasl: { mechanism: "plain" as const, username: saslUsername, password: saslPassword } }
        : {}),
      connectionTimeout: parsePositiveInt("KAFKA_CONNECTION_TIMEOUT_MS", 3000),
      requestTimeout: parsePositiveInt("KAFKA_REQUEST_TIMEOUT_MS", 5000),
      retry: {
        retries: parsePositiveInt("KAFKA_RETRIES", 5),
        initialRetryTime: parsePositiveInt("KAFKA_INITIAL_RETRY_DELAY_MS", 250),
        multiplier: 2,
      },
      logLevel: logLevel.NOTHING,
    }),
  };
}

let configCache: ReturnType<typeof createConfig> | undefined;
function getConfig() {
  return configCache ??= createConfig();
}

let producer: Producer | undefined;
let connectPromise: Promise<Producer> | undefined;

function safeProducerFailure(error: unknown): void {
  // Deliberately write directly to stderr: this path must never call the application logger.
  process.stderr.write(`[kafka-logger] delivery failed: ${error instanceof Error ? error.name : "unknown"}\n`);
}

function reportDelivery(topic: string, traceId: string): void {
  if (process.env.KAFKA_DELIVERY_LOG?.toLowerCase() === "false") return;
  // Write directly to stdout so this confirmation cannot be sent back to Kafka.
  process.stdout.write(`[kafka-logger] delivered topic=${topic} trace_id=${traceId}\n`);
}

async function getProducer(): Promise<Producer> {
  const config = getConfig();
  if (!producer) producer = config.producer.producer();
  if (!connectPromise) {
    connectPromise = producer.connect().then(() => producer as Producer).catch((error) => {
      connectPromise = undefined;
      producer = undefined;
      throw error;
    });
  }
  return connectPromise;
}

export function createLog(level: LogLevel, message: string, options: LogOptions = {}): ApplicationLog {
  return {
    timestamp: new Date().toISOString(),
    service: env("SERVICE_NAME", "myporto"),
    environment: env("APP_ENV", process.env.NODE_ENV || "development"),
    level,
    message: sanitizeMessage(message),
    trace_id: options.traceId || randomUUID(),
    ...(options.metadata ? { metadata: sanitizeLogMetadata(options.metadata) } : {}),
  };
}

export async function log(level: LogLevel, message: string, options: LogOptions = {}): Promise<void> {
  try {
    await deliver(level, message, options);
  } catch (error) {
    safeProducerFailure(error);
  }
}

async function deliver(level: LogLevel, message: string, options: LogOptions) {
  const config = getConfig();
  if (!config.enabled || LEVELS[level] < LEVELS[config.minLevel]) return;

  const payload = createLog(level, message, options);
  const onDelivery = options.onDelivery;
  await getProducer()
    .then((connectedProducer) => connectedProducer.send({
      topic: config.topic,
      messages: [{ key: payload.trace_id, value: JSON.stringify(payload) }],
    }))
    .then(() => {
      reportDelivery(config.topic, payload.trace_id);
      onDelivery?.();
    }, (error: unknown) => {
      safeProducerFailure(error);
      onDelivery?.(error instanceof Error ? error : new Error(String(error)));
    });
}

export const logger = {
  debug: (message: string, options?: LogOptions) => log("DEBUG", message, options),
  info: (message: string, options?: LogOptions) => log("INFO", message, options),
  warning: (message: string, options?: LogOptions) => log("WARNING", message, options),
  error: (message: string, options?: LogOptions) => log("ERROR", message, options),
  critical: (message: string, options?: LogOptions) => log("CRITICAL", message, options),
};

export async function shutdownKafkaLogger(): Promise<void> {
  if (!producer) return;
  const currentProducer = producer;
  producer = undefined;
  connectPromise = undefined;
  try {
    await currentProducer.disconnect();
  } catch (error) {
    safeProducerFailure(error);
  }
}

if (typeof process !== "undefined") {
  process.once("SIGTERM", () => void shutdownKafkaLogger());
  process.once("SIGINT", () => void shutdownKafkaLogger());
}
