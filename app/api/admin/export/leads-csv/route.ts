import { NextRequest, NextResponse } from "next/server";
import { requireAdminApiAccess } from "@/lib/admin-access";
import { leadRepository } from "@/lib/persistence/leads-repository";

export async function GET(request: NextRequest) {
  const denial = requireAdminApiAccess(request);
  if (denial) return denial;

  const leads = await leadRepository.listLeads();
  const rows = [
    ["id", "type", "name", "email", "company", "score", "priority", "sourcePage", "submissionTimestamp"].join(","),
    ...leads.map((lead) =>
      [
        lead.id,
        lead.type,
        `"${lead.contact.name.replace(/"/g, '""')}"`,
        lead.contact.email,
        `"${lead.businessProfile.companyName.replace(/"/g, '""')}"`,
        lead.leadScore.readinessScore,
        lead.followUpPriority,
        lead.sourcePage,
        lead.submissionTimestamp,
      ].join(","),
    ),
  ].join("\n");

  return new NextResponse(rows, {
    headers: {
      "content-type": "text/csv",
      "content-disposition": 'attachment; filename="runonauto-leads.csv"',
    },
  });
}
