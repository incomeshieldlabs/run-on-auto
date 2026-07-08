import { NextRequest, NextResponse } from "next/server";
import { requireAdminApiAccess } from "@/lib/admin-access";
import { leadRepository } from "@/lib/persistence/leads-repository";

export async function GET(request: NextRequest) {
  const denial = requireAdminApiAccess(request);
  if (denial) return denial;

  const leads = await leadRepository.listLeads();
  return new NextResponse(JSON.stringify(leads, null, 2), {
    headers: {
      "content-type": "application/json",
      "content-disposition": 'attachment; filename="runonauto-leads.json"',
    },
  });
}
