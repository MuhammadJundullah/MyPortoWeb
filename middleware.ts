import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { logger } from "@/lib/logging/kafka";

export default withAuth(
  function middleware(request, event) {
    const pathname = request.nextUrl.pathname;
    const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
    const isApiRoute = pathname.startsWith("/api/");

    event.waitUntil(logger.info("Request received", {
      metadata: { method: request.method, path: pathname },
    }));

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
  runtime: "nodejs",
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
