import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/logging/kafka";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const configuredSecret = process.env.REQUEST_LOG_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!configuredSecret || request.headers.get("x-request-log-secret") !== configuredSecret) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const requestData = body as Record<string, unknown>;
  logger.info("Request received", {
    traceId: typeof requestData.trace_id === "string" ? requestData.trace_id : undefined,
    metadata: {
      method: requestData.method,
      path: requestData.path,
      query: requestData.query,
      user_agent: requestData.user_agent,
    },
  });

  return NextResponse.json({ success: true }, { status: 202 });
}
