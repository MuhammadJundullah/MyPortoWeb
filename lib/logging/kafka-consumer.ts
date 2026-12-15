import "server-only";

import { Kafka, logLevel } from "kafkajs";

export interface LogConsumerOptions {
  groupId: string;
  processMessage: (payload: unknown) => Promise<void>;
}

const env = (name: string, fallback: string) => process.env[name]?.trim() || fallback;
const numberEnv = (name: string, fallback: number) => {
  const value = Number.parseInt(process.env[name] ?? "", 10);
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

export async function startLogConsumer({ groupId, processMessage }: LogConsumerOptions): Promise<void> {
  const saslUsername = process.env.KAFKA_SASL_USERNAME;
  const saslPassword = process.env.KAFKA_SASL_PASSWORD;
  const kafka = new Kafka({
    clientId: env("KAFKA_CLIENT_ID", "myporto-log-consumer"),
    brokers: env("KAFKA_BROKERS", "altaria.proxy.rlwy.net:12077").split(",").map((item) => item.trim()),
    ssl: process.env.KAFKA_SSL?.toLowerCase() === "true",
    ...(saslUsername && saslPassword
      ? { sasl: { mechanism: "plain" as const, username: saslUsername, password: saslPassword } }
      : {}),
    logLevel: logLevel.NOTHING,
  });
  const consumer = kafka.consumer({ groupId });
  const dlqProducer = kafka.producer();
  const topic = env("KAFKA_LOG_TOPIC", "app-logs");
  const dlqTopic = env("KAFKA_DLQ_TOPIC", "app-logs-dlq");
  const retries = numberEnv("KAFKA_CONSUMER_RETRIES", 3);
  const initialDelay = numberEnv("KAFKA_CONSUMER_INITIAL_RETRY_DELAY_MS", 250);

  await Promise.all([consumer.connect(), dlqProducer.connect()]);
  await consumer.subscribe({ topic, fromBeginning: false });
  await consumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) return;
      let payload: unknown;
      try {
        payload = JSON.parse(message.value.toString());
      } catch (error) {
        payload = { raw: message.value.toString(), parse_error: String(error) };
      }

      let lastError: unknown;
      for (let attempt = 0; attempt <= retries; attempt += 1) {
        try {
          await processMessage(payload);
          return;
        } catch (error) {
          lastError = error;
          if (attempt < retries) await new Promise((resolve) => setTimeout(resolve, initialDelay * 2 ** attempt));
        }
      }

      await dlqProducer.send({
        topic: dlqTopic,
        messages: [{
          key: message.key?.toString(),
          value: JSON.stringify({ payload, error: String(lastError), failed_at: new Date().toISOString() }),
        }],
      });
    },
  });
}
