This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)

## Application log streaming (Kafka)

Server-side errors handled by `lib/api-utils.ts` and logs emitted through `logger` are sent asynchronously as JSON to Kafka topic `app-logs`. Kafka failures are isolated from requests and reported directly to stderr, so the application continues running. Sensitive metadata keys (password, token, secret, API key, authorization, cookie, and private key) are redacted.

Successful delivery confirmations appear as `[kafka-logger] delivered ...` in the server console. Set `KAFKA_DELIVERY_LOG=false` to disable these confirmations.

Request logging is queued from middleware for page and API requests through the protected internal route `app/api/internal/request-log/route.ts`; the bridge is excluded from its own matcher to prevent recursion. Configure `REQUEST_LOG_SECRET` (or use `NEXTAUTH_SECRET`) for the bridge.

Copy `.env.example` to `.env` and adjust the values. `KAFKA_LOG_LEVEL` accepts `DEBUG`, `INFO`, `WARNING`, `ERROR`, or `CRITICAL`; the default is `INFO`. The reusable consumer in `lib/logging/kafka-consumer.ts` retries failed processing with exponential backoff and publishes exhausted messages to `app-logs-dlq`.

Run the connection and delivery smoke test with `npm run test:kafka` after Kafka credentials/network access are configured. Use `logger.info("message", { traceId, metadata })` from server code; do not put secrets in metadata.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Mode Maintenance

Atur variabel `maintenance` di `.env` untuk menampilkan atau menyembunyikan halaman maintenance:

```env
maintenance=true
```

Gunakan `maintenance=false` agar website kembali normal. Restart server setelah mengubah `.env`; untuk deployment, ubah environment variable di pengaturan hosting lalu deploy ulang. Halaman admin tetap dapat diakses selama maintenance.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

..
