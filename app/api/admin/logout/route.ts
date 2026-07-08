import { NextResponse } from "next/server";
import { adminAccessCookieName } from "@/lib/admin-access";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/admin/access?loggedOut=1", request.url));
  response.cookies.set({
    name: adminAccessCookieName,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
