import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { appEnv } from "@/lib/env";

export const adminAccessCookieName = "runonauto_admin_access";

export async function getAdminAccessState() {
  const cookieStore = await cookies();
  const hasAccessCookie = cookieStore.get(adminAccessCookieName)?.value === "authorized";

  return {
    enabled: appEnv.adminAccessEnabled,
    authenticated: !appEnv.adminAccessEnabled || hasAccessCookie,
    warning:
      appEnv.adminAccessEnabled
        ? "Admin access key protection is enabled. This is still not a substitute for real authentication."
        : "Admin access protection is disabled. Admin routes are open for local development only.",
  };
}

export function requireAdminApiAccess(request: NextRequest) {
  if (!appEnv.adminAccessEnabled) {
    return null;
  }

  const hasAccessCookie = request.cookies.get(adminAccessCookieName)?.value === "authorized";
  if (hasAccessCookie) {
    return null;
  }

  return NextResponse.json(
    { error: "Admin access required." },
    { status: 401 },
  );
}
