import { NextRequest, NextResponse } from "next/server";
import { requireAdminApiAccess } from "@/lib/admin-access";
import { getTimeline } from "@/lib/operations-hub/services";

export async function GET(request: NextRequest) {
  const denial = requireAdminApiAccess(request);
  if (denial) return denial;

  const activity = await getTimeline();
  return new NextResponse(JSON.stringify(activity, null, 2), {
    headers: {
      "content-type": "application/json",
      "content-disposition": 'attachment; filename="runonauto-activity.json"',
    },
  });
}
