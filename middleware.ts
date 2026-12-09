import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(request) {
    const pathname = request.nextUrl.pathname;
    const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

    if (
      (process.env.maintenance ?? process.env.MAINTENANCE)?.toLowerCase() === "true" &&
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
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
