import { withAuth } from "next-auth/middleware";
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";

function queueRequestLog(request: NextRequest, event: NextFetchEvent): void {
  const traceId = crypto.randomUUID();
  const secret = process.env.REQUEST_LOG_SECRET ?? process.env.NEXTAUTH_SECRET;

  event.waitUntil(
    fetch(new URL("/api/internal/request-log", request.url), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-request-log-secret": secret ?? "",
      },
      body: JSON.stringify({
        trace_id: traceId,
        method: request.method,
        path: request.nextUrl.pathname,
        query: request.nextUrl.search,
        user_agent: request.headers.get("user-agent"),
      }),
    }).catch(() => undefined)
  );
}

export default withAuth(
  function middleware(request, event) {
    const pathname = request.nextUrl.pathname;
    const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
    const isApiRoute = pathname.startsWith("/api/");

    queueRequestLog(request, event);

    if (
      (process.env.maintenance ?? process.env.MAINTENANCE)?.toLowerCase() === "true" &&
      !isApiRoute &&
      !isAdminRoute &&
      pathname !== "/maintenance"
    ) {
      return NextResponse.rewrite(new URL("/maintenance", request.url));
    }

    if (pathname === "/admin") {
      return NextResponse.redirect(new URL("/admin/projects", request.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) =>
        req.nextUrl.pathname.startsWith("/admin") ? !!token : true,
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: ["/((?!api/internal/request-log|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
