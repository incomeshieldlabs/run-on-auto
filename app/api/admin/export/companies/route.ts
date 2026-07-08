import { NextRequest, NextResponse } from "next/server";
import { requireAdminApiAccess } from "@/lib/admin-access";
import { companyRepository } from "@/lib/operations-hub/repositories";

export async function GET(request: NextRequest) {
  const denial = requireAdminApiAccess(request);
  if (denial) return denial;

  const companies = await companyRepository.list();
  return new NextResponse(JSON.stringify(companies, null, 2), {
    headers: {
      "content-type": "application/json",
      "content-disposition": 'attachment; filename="runonauto-companies.json"',
    },
  });
}
