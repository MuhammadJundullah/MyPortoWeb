import { Kafka, logLevel } from "kafkajs";

const brokers = (process.env.KAFKA_BROKERS || "altaria.proxy.rlwy.net:12077").split(",");
const topic = process.env.KAFKA_LOG_TOPIC || "app-logs";
const kafka = new Kafka({ clientId: "myporto-kafka-test", brokers, logLevel: logLevel.NOTHING });
const producer = kafka.producer();

try {
  await producer.connect();
  console.log(`Kafka connection OK (${brokers.join(", ")})`);
  await producer.send({
    topic,
    messages: [{ value: JSON.stringify({ timestamp: new Date().toISOString(), service: "myporto", environment: process.env.APP_ENV || "test", level: "INFO", message: "Kafka delivery test", trace_id: crypto.randomUUID(), metadata: { source: "scripts/kafka-test.mjs" } }) }],
  });
  console.log(`Kafka delivery OK (topic: ${topic})`);
} finally {
  await producer.disconnect().catch(() => undefined);
}
