import { NextResponse } from "next/server";
import { crmAdapter } from "@/lib/adapters/crm";
import { notificationAdapter } from "@/lib/adapters/notifications";
import { createContactLead } from "@/lib/lead-factory";
import { ContactLeadInput } from "@/lib/intake-types";
import { ingestLeadIntoOperationsHub } from "@/lib/operations-hub/services";
import { leadRepository } from "@/lib/persistence/leads-repository";
import { validateEmailField, validateTextField } from "@/lib/validation";

function validateInput(body: Partial<ContactLeadInput>) {
  const nameError = validateTextField({ label: "Name", value: body.contact?.name, min: 2, max: 120 });
  if (nameError) return nameError;
  const emailError = validateEmailField(body.contact?.email);
  if (emailError) return emailError;
  const companyError = validateTextField({ label: "Company", value: body.companyName, min: 2, max: 120 });
  if (companyError) return companyError;
  const businessTypeError = validateTextField({ label: "Business type", value: body.businessType, min: 2, max: 80 });
  if (businessTypeError) return businessTypeError;
  const notesError = validateTextField({ label: "Automation goals", value: body.notes, min: 10, max: 1200 });
  if (notesError) return notesError;
  return null;
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ContactLeadInput>;
  const error = validateInput(body);

  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  try {
    const lead = createContactLead(body as ContactLeadInput);
    await leadRepository.saveLead(lead);
    await ingestLeadIntoOperationsHub(lead);
    await crmAdapter.createLead(lead);
    await crmAdapter.assignPriority(lead.id, lead.followUpPriority);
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
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save contact lead.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
