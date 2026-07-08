import { NextResponse } from "next/server";
import { appEnv } from "@/lib/env";
import { seedDemoData } from "@/lib/demo-data";

export async function POST() {
  if (!appEnv.adminDevMode) {
    return NextResponse.json(
      { error: "Demo seed is available only in development mode." },
      { status: 403 },
    );
  }

  try {
    const result = await seedDemoData();
    return NextResponse.json({ success: true, result });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to seed demo data.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
