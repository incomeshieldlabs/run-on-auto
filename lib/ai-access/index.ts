import {
  taskRepository,
  companyRepository,
} from "@/lib/operations-hub/repositories";
import {
  appendNote,
  createTask,
  getCompanySummary,
  getLeadSummary,
  getTimeline,
} from "@/lib/operations-hub/services";
import { normalizeWhitespace } from "@/lib/validation";

function clampActivityMessage(message: string) {
  const normalized = normalizeWhitespace(message);
  if (normalized.length <= 280) {
    return normalized;
  }
  return `${normalized.slice(0, 277).trimEnd()}...`;
}

export async function lookupCompany(companyId: string) {
  return getCompanySummary(companyId);
}

export async function lookupLead() {
  return getLeadSummary();
}

export async function summarizeCompany(companyId: string) {
  const summary = await getCompanySummary(companyId);
  if (!summary) return null;

  return {
    companyName: summary.company.name,
    openOpportunities: summary.opportunities.filter((item) => item.stage !== "Closed").length,
    openTasks: (await taskRepository.list()).filter(
      (task) => task.companyId === companyId && task.status === "Open",
    ).length,
    recentActivityCount: summary.activities.length,
  };
}

export async function recommendNextAction(companyId: string) {
  const summary = await getCompanySummary(companyId);
  if (!summary) return null;

  const hasOpenOpportunity = summary.opportunities.some((item) => item.stage !== "Closed");
  if (!hasOpenOpportunity) {
    return "Create or qualify the next opportunity from the existing lead context.";
  }

  if (summary.assessments.length === 0) {
    return "Encourage completion of the Automation Readiness Assessment to sharpen the roadmap.";
  }

  return "Review the active opportunity stage and create a follow-up or discovery task.";
}

export async function appendConversation(companyId: string, message: string) {
  const company = await companyRepository.getById(companyId);
  if (!company) return null;

  return appendNote({
    entityType: "company",
    entityId: `assistant_${Date.now()}`,
    companyId,
    message: clampActivityMessage(message),
  });
}

export async function createFollowUpTask(companyId: string, title: string) {
  return createTask({
    companyId,
    title,
    type: "Follow-up",
    dueLabel: "Next business day",
  });
}

export async function recordAssistantAction(companyId: string, message: string) {
  return appendNote({
    entityType: "company",
    entityId: `assistant_action_${Date.now()}`,
    companyId,
    message: clampActivityMessage(message),
  });
}

export async function getAssistantTimeline() {
  return getTimeline();
}
