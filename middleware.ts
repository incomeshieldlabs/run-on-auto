import { NextRequest, NextResponse } from "next/server";
import { appEnv } from "@/lib/env";
import { adminAccessCookieName } from "@/lib/admin-access";

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  if (request.nextUrl.pathname === "/admin/access") {
    return NextResponse.next();
  }

  if (!appEnv.adminAccessEnabled) {
    return NextResponse.next();
  }

  const hasAccessCookie = request.cookies.get(adminAccessCookieName)?.value === "authorized";
  if (hasAccessCookie) {
    return NextResponse.next();
  }

  const accessUrl = new URL("/admin/access", request.url);
  accessUrl.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(accessUrl);
}

export const config = {
  matcher: ["/admin/:path*"],
};
