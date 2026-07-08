import { NextResponse } from "next/server";
import { adminAccessCookieName } from "@/lib/admin-access";
import { appEnv } from "@/lib/env";

export async function POST(request: Request) {
  const formData = await request.formData();
  const accessKey = String(formData.get("accessKey") ?? "");
  const nextPath = String(formData.get("next") ?? "/admin");

  if (!appEnv.adminAccessEnabled) {
    return NextResponse.redirect(new URL(nextPath, request.url));
  }

  if (accessKey !== appEnv.adminAccessKey) {
    const errorUrl = new URL("/admin/access", request.url);
    errorUrl.searchParams.set("error", "1");
    errorUrl.searchParams.set("next", nextPath);
    return NextResponse.redirect(errorUrl);
  }

  const response = NextResponse.redirect(new URL(nextPath, request.url));
  response.cookies.set({
    name: adminAccessCookieName,
    value: "authorized",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
