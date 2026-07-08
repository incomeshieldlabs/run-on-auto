import { NextResponse } from "next/server";
import { crmAdapter } from "@/lib/adapters/crm";
import { notificationAdapter } from "@/lib/adapters/notifications";
import { createAssessmentLead } from "@/lib/lead-factory";
import { AssessmentLeadInput } from "@/lib/intake-types";
import { ingestLeadIntoOperationsHub } from "@/lib/operations-hub/services";
import { leadRepository } from "@/lib/persistence/leads-repository";
import { validateEmailField, validateEnumValue, validateTextField } from "@/lib/validation";

const teamSizes = ["1-5", "6-15", "16-50", "51+"] as const;
const bottlenecks = [
  "slow lead follow-up",
  "manual onboarding and paperwork",
  "poor crm consistency",
  "weak reporting visibility",
  "too much scheduling and intake admin",
] as const;
const responseSpeeds = [
  "Within 15 minutes",
  "Within a few hours",
  "Same day",
  "More than 24 hours",
] as const;
const schedulingOptions = [
  "Mostly manual by email or phone",
  "Mixed manual and calendar links",
  "Standardized but still hands-on",
  "Mostly automated",
] as const;
const maturityOptions = [
  "Mostly manual",
  "Partially standardized",
  "Documented but inconsistent",
  "Well-defined and measured",
] as const;
const visibilityOptions = [
  "Mostly manual and delayed",
  "Limited visibility",
  "Some dashboards, low confidence",
  "Strong visibility",
] as const;
const leadVolumeOptions = ["0-25", "26-100", "101-300", "301+"] as const;

function validateInput(body: Partial<AssessmentLeadInput>) {
  const businessTypeError = validateTextField({ label: "Business type", value: body.businessType, min: 2, max: 80 });
  if (businessTypeError) return businessTypeError;
  const teamSizeError = validateEnumValue("Team size", body.teamSize, teamSizes);
  if (teamSizeError) return teamSizeError;
  const bottleneckError = validateEnumValue("Biggest manual bottleneck", body.biggestManualBottleneck, bottlenecks);
  if (bottleneckError) return bottleneckError;
  const responseError = validateEnumValue("Lead response speed", body.leadResponseSpeed, responseSpeeds);
  if (responseError) return responseError;
  const schedulingError = validateEnumValue("Scheduling process", body.schedulingProcess, schedulingOptions);
  if (schedulingError) return schedulingError;
  const maturityError = validateEnumValue("CRM/process maturity", body.crmProcessMaturity, maturityOptions);
  if (maturityError) return maturityError;
  const visibilityError = validateEnumValue("Reporting visibility", body.reportingVisibility, visibilityOptions);
  if (visibilityError) return visibilityError;
  const volumeError = validateEnumValue("Monthly lead volume", body.monthlyLeadVolume, leadVolumeOptions);
  if (volumeError) return volumeError;
  const nameError = validateTextField({ label: "Name", value: body.contact?.name, min: 2, max: 120 });
  if (nameError) return nameError;
  const emailError = validateEmailField(body.contact?.email);
  if (emailError) return emailError;
  const companyError = validateTextField({ label: "Company", value: body.companyName, min: 2, max: 120 });
  if (companyError) return companyError;
  if (!body.currentTools?.length) return "Select at least one current tool.";
  return null;
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<AssessmentLeadInput>;
  const error = validateInput(body);

  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  try {
    const lead = createAssessmentLead(body as AssessmentLeadInput);
    await leadRepository.saveLead(lead);
    await ingestLeadIntoOperationsHub(lead);
    await crmAdapter.createLead(lead);
    await crmAdapter.assignPriority(lead.id, lead.followUpPriority);
    await crmAdapter.addTag(lead.id, "assessment-complete");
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
      result: {
        readinessScore: lead.leadScore.readinessScore,
        implementationPriority: lead.leadScore.implementationPriority,
        estimatedMonthlyHoursSavedRange: lead.leadScore.estimatedMonthlyHoursSavedRange,
        recommendedSolutionSlugs: lead.recommendedSolutionSlugs,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save assessment lead.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
