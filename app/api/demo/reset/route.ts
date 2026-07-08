import { NextResponse } from "next/server";
import { appEnv } from "@/lib/env";
import { resetDemoData } from "@/lib/demo-data";

export async function POST() {
  if (!appEnv.adminDevMode) {
    return NextResponse.json(
      { error: "Demo reset is available only in development mode." },
      { status: 403 },
    );
  }

  try {
    await resetDemoData();
    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to reset demo data.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
