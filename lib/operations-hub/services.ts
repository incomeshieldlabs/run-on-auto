import { AnyLead } from "@/lib/intake-types";
import {
  activityRepository,
  assessmentRepository,
  companyRepository,
  consultantSessionRepository,
  contactRepository,
  opportunityRepository,
  roadmapRepository,
  taskRepository,
} from "@/lib/operations-hub/repositories";
import {
  ActivityRecord,
  ActivityType,
  Company,
  ContactRecord,
  OpportunityRecord,
  OpportunityStage,
  PipelineOverview,
  RoadmapRecord,
  TaskRecord,
} from "@/lib/operations-hub/types";
import {
  extractBusinessEmailDomain,
  normalizeCompanyName,
  normalizeWhitespace,
  validateEmailField,
  validateEnumValue,
  validateTextField,
} from "@/lib/validation";

function makeId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function now() {
  return new Date().toISOString();
}

function inferOpportunityStage(lead: AnyLead): OpportunityStage {
  if (lead.leadScore.readinessScore >= 70) return "Qualified";
  return "New";
}

export async function recordActivity(input: Omit<ActivityRecord, "id" | "timestamp">) {
  const messageError = validateTextField({
    label: "Activity message",
    value: input.message,
    min: 3,
    max: 280,
  });
  if (messageError) {
    throw new Error(messageError);
  }

  const activity: ActivityRecord = {
    ...input,
    message: normalizeWhitespace(input.message),
    id: makeId("activity"),
    timestamp: now(),
  };
  return activityRepository.create(activity);
}

export async function createCompany(input: {
  name: string;
  profile: Company["profile"];
}) {
  const nameError = validateTextField({
    label: "Company name",
    value: input.name,
    min: 2,
    max: 120,
  });
  if (nameError) throw new Error(nameError);

  const timestamp = now();
  const company: Company = {
    id: makeId("company"),
    name: normalizeWhitespace(input.name),
    profile: input.profile,
    contactIds: [],
    opportunityIds: [],
    assessmentIds: [],
    consultantSessionIds: [],
    roadmapIds: [],
    activityIds: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  await companyRepository.create(company);
  const activity = await recordActivity({
    type: "Company created",
    entityType: "company",
    entityId: company.id,
    companyId: company.id,
    message: `Company record created for ${company.name}.`,
  });
  company.activityIds.unshift(activity.id);
  await companyRepository.update(company);
  return company;
}

export async function updateCompany(company: Company) {
  company.updatedAt = now();
  return companyRepository.update(company);
}

export async function createContact(input: {
  companyId: string;
  name: string;
  email: string;
  phone?: string;
  role: ContactRecord["role"];
}) {
  const nameError = validateTextField({
    label: "Contact name",
    value: input.name,
    min: 2,
    max: 120,
  });
  if (nameError) throw new Error(nameError);
  const emailError = validateEmailField(input.email);
  if (emailError) throw new Error(emailError);

  const timestamp = now();
  const contact: ContactRecord = {
    id: makeId("contact"),
    companyId: input.companyId,
    name: normalizeWhitespace(input.name),
    email: normalizeWhitespace(input.email).toLowerCase(),
    phone: input.phone,
    role: input.role,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  await contactRepository.create(contact);
  const company = await companyRepository.getById(input.companyId);
  if (company && !company.contactIds.includes(contact.id)) {
    company.contactIds.unshift(contact.id);
    company.updatedAt = now();
    await companyRepository.update(company);
  }
  await recordActivity({
    type: "Contact created",
    entityType: "contact",
    entityId: contact.id,
    companyId: input.companyId,
    contactId: contact.id,
    message: `Contact ${contact.name} was added to ${company?.name ?? "company"}.`,
  });
  return contact;
}

export async function createOpportunity(input: {
  companyId: string;
  contactId?: string;
  leadId?: string;
  title: string;
  stage: OpportunityStage;
  priority: OpportunityRecord["priority"];
  recommendedSolutions: OpportunityRecord["recommendedSolutions"];
  sourcePage: OpportunityRecord["sourcePage"];
}) {
  const titleError = validateTextField({
    label: "Opportunity title",
    value: input.title,
    min: 3,
    max: 160,
  });
  if (titleError) throw new Error(titleError);
  const timestamp = now();
  const opportunity: OpportunityRecord = {
    id: makeId("opp"),
    companyId: input.companyId,
    contactId: input.contactId,
    leadId: input.leadId,
    title: normalizeWhitespace(input.title),
    stage: input.stage,
    priority: input.priority,
    recommendedSolutions: input.recommendedSolutions,
    sourcePage: input.sourcePage,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  await opportunityRepository.create(opportunity);
  const company = await companyRepository.getById(input.companyId);
  if (company && !company.opportunityIds.includes(opportunity.id)) {
    company.opportunityIds.unshift(opportunity.id);
    company.updatedAt = now();
    await companyRepository.update(company);
  }
  await recordActivity({
    type: "Opportunity created",
    entityType: "opportunity",
    entityId: opportunity.id,
    companyId: input.companyId,
    contactId: input.contactId,
    leadId: input.leadId,
    message: `Opportunity "${opportunity.title}" was created at stage ${opportunity.stage}.`,
  });
  return opportunity;
}

export async function moveOpportunity(opportunityId: string, stage: OpportunityStage) {
  const opportunity = await opportunityRepository.getById(opportunityId);
  if (!opportunity) return null;
  opportunity.stage = stage;
  opportunity.updatedAt = now();
  await opportunityRepository.update(opportunity);
  await recordActivity({
    type: "Opportunity moved",
    entityType: "opportunity",
    entityId: opportunity.id,
    companyId: opportunity.companyId,
    contactId: opportunity.contactId,
    leadId: opportunity.leadId,
    message: `Opportunity "${opportunity.title}" moved to ${stage}.`,
  });
  return opportunity;
}

export async function createTask(input: {
  title: string;
  type: TaskRecord["type"];
  dueLabel: string;
  companyId?: string;
  contactId?: string;
  opportunityId?: string;
  leadId?: string;
}) {
  const titleError = validateTextField({
    label: "Task title",
    value: input.title,
    min: 3,
    max: 160,
  });
  if (titleError) throw new Error(titleError);
  const task: TaskRecord = {
    id: makeId("task"),
    companyId: input.companyId,
    contactId: input.contactId,
    opportunityId: input.opportunityId,
    leadId: input.leadId,
    title: normalizeWhitespace(input.title),
    type: input.type,
    status: "Open",
    dueLabel: input.dueLabel,
    createdAt: now(),
  };
  await taskRepository.create(task);
  await recordActivity({
    type: "Task created",
    entityType: "task",
    entityId: task.id,
    companyId: input.companyId,
    contactId: input.contactId,
    leadId: input.leadId,
    message: `Task created: ${task.title}.`,
  });
  return task;
}

export async function completeTask(taskId: string) {
  const task = await taskRepository.getById(taskId);
  if (!task) return null;
  task.status = "Completed";
  task.completedAt = now();
  await taskRepository.update(task);
  await recordActivity({
    type: "Task completed",
    entityType: "task",
    entityId: task.id,
    companyId: task.companyId,
    contactId: task.contactId,
    leadId: task.leadId,
    message: `Task completed: ${task.title}.`,
  });
  return task;
}

export async function appendNote(input: {
  companyId?: string;
  contactId?: string;
  leadId?: string;
  entityId: string;
  entityType: ActivityRecord["entityType"];
  message: string;
}) {
  return recordActivity({
    type: "Note appended",
    entityType: input.entityType,
    entityId: input.entityId,
    companyId: input.companyId,
    contactId: input.contactId,
    leadId: input.leadId,
    message: input.message,
  });
}

export async function getTimeline() {
  return activityRepository.list();
}

export async function getLeadSummary() {
  const timeline = await getTimeline();
  const leadsCreated = timeline.filter((item) => item.type === "Lead created").length;
  const assessmentsCompleted = timeline.filter(
    (item) => item.type === "Assessment completed",
  ).length;
  const consultantSessionsFinished = timeline.filter(
    (item) => item.type === "Consultant session finished",
  ).length;

  return {
    leadsCreated,
    assessmentsCompleted,
    consultantSessionsFinished,
  };
}

export async function getCompanySummary(companyId: string) {
  const company = await companyRepository.getById(companyId);
  if (!company) return null;

  const [contacts, opportunities, assessments, consultantSessions, roadmaps, activities] =
    await Promise.all([
      contactRepository.listByCompany(companyId),
      opportunityRepository.listByCompany(companyId),
      assessmentRepository.listByCompany(companyId),
      consultantSessionRepository.listByCompany(companyId),
      roadmapRepository.listByCompany(companyId),
      getTimeline(),
    ]);

  return {
    company,
    contacts,
    opportunities,
    assessments,
    consultantSessions,
    roadmaps,
    activities: activities.filter((item) => item.companyId === companyId),
  };
}

export async function getDashboardMetrics() {
  const [companies, contacts, opportunities, tasks, timeline] = await Promise.all([
    companyRepository.list(),
    contactRepository.list(),
    opportunityRepository.list(),
    taskRepository.list(),
    getTimeline(),
  ]);

  const totalLeads = timeline.filter((item) => item.type === "Lead created").length;
  const qualifiedLeads = opportunities.filter((item) =>
    ["Qualified", "Discovery", "Proposal", "Implementation", "Active Client", "Expansion"].includes(
      item.stage,
    ),
  ).length;
  const assessmentsCompleted = timeline.filter((item) => item.type === "Assessment completed").length;
  const activeOpportunities = opportunities.filter((item) => item.stage !== "Closed").length;
  const upcomingTasks = tasks.filter((item) => item.status === "Open").length;

  const pipelineCounts = opportunities.reduce<Record<OpportunityStage, number>>(
    (acc, opportunity) => {
      acc[opportunity.stage] += 1;
      return acc;
    },
    {
      New: 0,
      Qualified: 0,
      Discovery: 0,
      Proposal: 0,
      Implementation: 0,
      "Active Client": 0,
      Expansion: 0,
      Closed: 0,
    },
  );

  const pipelineOverview: PipelineOverview[] = Object.entries(pipelineCounts).map(
    ([stage, count]) => ({ stage: stage as OpportunityStage, count }),
  );

  return {
    totalLeads,
    qualifiedLeads,
    assessmentsCompleted,
    activeOpportunities,
    upcomingTasks,
    companiesCount: companies.length,
    contactsCount: contacts.length,
    recentActivity: timeline.slice(0, 8),
    pipelineOverview,
  };
}

export async function ingestLeadIntoOperationsHub(lead: AnyLead) {
  await recordActivity({
    type: "Lead created",
    entityType: "lead",
    entityId: lead.id,
    leadId: lead.id,
    message: `Lead created from ${lead.sourcePage} for ${lead.businessProfile.companyName}.`,
  });
  const companyDomain = extractBusinessEmailDomain(lead.contact.email);
  const normalizedCompanyName = normalizeCompanyName(lead.businessProfile.companyName);

  let company =
    (companyDomain ? await companyRepository.findByDomain(companyDomain) : null) ??
    (await companyRepository.findByName(lead.businessProfile.companyName));

  if (!company) {
    const companies = await companyRepository.list();
    company =
      companies.find(
        (item) => normalizeCompanyName(item.name) === normalizedCompanyName,
      ) ?? null;
  }

  if (!company) {
    company = await createCompany({
      name: lead.businessProfile.companyName,
      profile: {
        businessType: lead.businessProfile.businessType,
        teamSize: lead.businessProfile.teamSize,
        monthlyLeadVolume: lead.businessProfile.monthlyLeadVolume,
        currentTools: lead.businessProfile.currentTools,
        sourceLeadId: lead.id,
        primaryDomain: companyDomain,
      },
    });
  } else {
    company.profile.currentTools = [...new Set([...company.profile.currentTools, ...lead.businessProfile.currentTools])];
    company.profile.teamSize = company.profile.teamSize || lead.businessProfile.teamSize;
    company.profile.monthlyLeadVolume =
      company.profile.monthlyLeadVolume || lead.businessProfile.monthlyLeadVolume;
    company.profile.primaryDomain = company.profile.primaryDomain || companyDomain;
    company.updatedAt = now();
    await companyRepository.update(company);
    await recordActivity({
      type: "Record reused",
      entityType: "company",
      entityId: company.id,
      companyId: company.id,
      leadId: lead.id,
      message: `Existing company record reused for ${company.name}.`,
    });
  }

  let contact = await contactRepository.findByEmail(lead.contact.email);

  if (!contact) {
    contact = await createContact({
      companyId: company.id,
      name: lead.contact.name,
      email: lead.contact.email,
      phone: lead.contact.phone,
      role: "Primary Contact",
    });
  } else {
    if (contact.companyId !== company.id) {
      contact.companyId = company.id;
    }
    contact.phone = contact.phone || lead.contact.phone;
    contact.updatedAt = now();
    await contactRepository.update(contact);
    if (!company.contactIds.includes(contact.id)) {
      company.contactIds.unshift(contact.id);
      company.updatedAt = now();
      await companyRepository.update(company);
    }
    await recordActivity({
      type: "Record reused",
      entityType: "contact",
      entityId: contact.id,
      companyId: company.id,
      contactId: contact.id,
      leadId: lead.id,
      message: `Existing contact record reused for ${contact.email}.`,
    });
  }

  const opportunity = await createOpportunity({
    companyId: company.id,
    contactId: contact.id,
    leadId: lead.id,
    title: `${company.name} Automation Audit Opportunity`,
    stage: inferOpportunityStage(lead),
    priority: lead.followUpPriority,
    recommendedSolutions: lead.recommendedSolutionSlugs,
    sourcePage: lead.sourcePage,
  });

  await createTask({
    title: `Review ${company.name} intake and prepare follow-up`,
    type: "Follow-up",
    dueLabel: lead.followUpPriority === "urgent" ? "Today" : "Within 2 business days",
    companyId: company.id,
    contactId: contact.id,
    opportunityId: opportunity.id,
    leadId: lead.id,
  });

  if (lead.type === "assessment") {
    const assessment = await assessmentRepository.create({
      id: makeId("assessment"),
      companyId: company.id,
      contactId: contact.id,
      leadId: lead.id,
      readinessScore: lead.leadScore.readinessScore,
      implementationPriority: lead.leadScore.implementationPriority,
      estimatedMonthlyHoursSavedRange: lead.leadScore.estimatedMonthlyHoursSavedRange,
      recommendedSolutions: lead.recommendedSolutionSlugs,
      createdAt: now(),
    });

    if (!company.assessmentIds.includes(assessment.id)) {
      company.assessmentIds.unshift(assessment.id);
      company.updatedAt = now();
      await companyRepository.update(company);
    }

    await recordActivity({
      type: "Assessment completed",
      entityType: "assessment",
      entityId: assessment.id,
      companyId: company.id,
      contactId: contact.id,
      leadId: lead.id,
      message: `Automation readiness assessment completed for ${company.name}.`,
    });
  }

  if (lead.type === "consultant") {
    const roadmap: RoadmapRecord = {
      id: makeId("roadmap"),
      companyId: company.id,
      leadId: lead.id,
      immediateWins: lead.consultantSummary.immediateWins,
      nextPhase: lead.consultantSummary.nextPhase,
      growthPhase: lead.consultantSummary.growthPhase,
      recommendedSolutions: lead.recommendedSolutionSlugs,
      summary: lead.consultantSummary.roadmapSummary,
      createdAt: now(),
    };
    await roadmapRepository.create(roadmap);

    const session = await consultantSessionRepository.create({
      id: makeId("consultant"),
      companyId: company.id,
      contactId: contact.id,
      leadId: lead.id,
      desiredOutcome: lead.automationPainPoints.desiredOutcome,
      roadmapId: roadmap.id,
      createdAt: now(),
    });

    company.roadmapIds.unshift(roadmap.id);
    company.consultantSessionIds.unshift(session.id);
    company.updatedAt = now();
    await companyRepository.update(company);

    await recordActivity({
      type: "Consultant session finished",
      entityType: "consultant-session",
      entityId: session.id,
      companyId: company.id,
      contactId: contact.id,
      leadId: lead.id,
      message: `Consultant intake generated a draft roadmap for ${company.name}.`,
    });
  }

  await recordActivity({
    type: "Booking context generated",
    entityType: "lead",
    entityId: lead.id,
    companyId: company.id,
    contactId: contact.id,
    leadId: lead.id,
    message: `Booking handoff prepared via ${lead.bookingContext.providerName} from ${lead.bookingContext.source}. Direct scheduling: ${lead.bookingContext.supportsDirectScheduling ? "planned" : "not supported"}. Configured: ${lead.bookingContext.isConfigured ? "yes" : "no"}.`,
  });

  return { company, contact, opportunity };
}
