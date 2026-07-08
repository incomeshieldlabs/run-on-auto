import { NextResponse } from "next/server";
import { crmAdapter } from "@/lib/adapters/crm";
import { notificationAdapter } from "@/lib/adapters/notifications";
import { createConsultantLead } from "@/lib/lead-factory";
import { ConsultantLeadInput } from "@/lib/intake-types";
import { ingestLeadIntoOperationsHub } from "@/lib/operations-hub/services";
import { leadRepository } from "@/lib/persistence/leads-repository";
import { validateEmailField, validateTextField } from "@/lib/validation";

function validateInput(body: Partial<ConsultantLeadInput>) {
  const businessTypeError = validateTextField({ label: "Business type", value: body.businessType, min: 2, max: 80 });
  if (businessTypeError) return businessTypeError;
  const problemError = validateTextField({ label: "Top operational problem", value: body.topOperationalProblem, min: 3, max: 200 });
  if (problemError) return problemError;
  const processError = validateTextField({ label: "Lead/customer process", value: body.leadCustomerProcess, min: 15, max: 1200 });
  if (processError) return processError;
  const outcomeError = validateTextField({ label: "Desired outcome", value: body.desiredOutcome, min: 3, max: 200 });
  if (outcomeError) return outcomeError;
  const nameError = validateTextField({ label: "Name", value: body.contact?.name, min: 2, max: 120 });
  if (nameError) return nameError;
  const emailError = validateEmailField(body.contact?.email);
  if (emailError) return emailError;
  const companyError = validateTextField({ label: "Company", value: body.companyName, min: 2, max: 120 });
  if (companyError) return companyError;
  if (!body.currentTools?.length) return "Select at least one tool.";
  return null;
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ConsultantLeadInput>;
  const error = validateInput(body);

  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  try {
    const lead = createConsultantLead(body as ConsultantLeadInput);
    await leadRepository.saveLead(lead);
    await ingestLeadIntoOperationsHub(lead);
    await crmAdapter.createLead(lead);
    await crmAdapter.assignPriority(lead.id, lead.followUpPriority);
    await crmAdapter.addTag(lead.id, "consultant-preview");
    await notificationAdapter.notifyOwnerOfNewLead(lead);
    await notificationAdapter.sendLeadConfirmation(lead);

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      lead,
      bookingContext: lead.bookingContext,
      bookingUrl: lead.bookingContext.bookingUrl,
      bookingProvider: lead.bookingContext.provider,
      bookingLabel: lead.bookingContext.ctaLabel,
      roadmap: lead.consultantSummary,
      recommendedSolutionSlugs: lead.recommendedSolutionSlugs,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save consultant lead.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
