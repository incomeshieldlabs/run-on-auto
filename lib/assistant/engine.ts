import {
  assistantBottlenecks,
  assistantCrmProcessMaturity,
  assistantDesiredOutcomes,
  assistantLeadResponseSpeeds,
  assistantReportingVisibilityLevels,
  assistantSchedulingProcesses,
  assistantTeamSizes,
  AssistantCollectedData,
  AssistantMessage,
  AssistantReadinessScore,
  AssistantRecommendation,
  AssistantRoadmap,
  AssistantSession,
  AssistantStage,
  AssistantStructuredOutput,
  AssistantTurnResponse,
} from "@/lib/assistant/types";
import { materializeAssistantLead } from "@/lib/assistant/integration";
import { assistantSessionRepository } from "@/lib/assistant/session-repository";
import {
  buildConsultantRoadmap,
  inferRecommendedSolutions,
} from "@/lib/intake-scoring";
import { buildBookingContext } from "@/lib/booking";
import { RecommendedSolutionSlug } from "@/lib/intake-types";
import {
  normalizeWhitespace,
  validateEmailField,
  validateEnumValue,
  validateTextField,
} from "@/lib/validation";

type FieldConfig = {
  key: keyof AssistantCollectedData;
  stage: AssistantStage;
  question: string;
  suggestedReplies: string[];
  placeholder?: string;
};

const fieldConfigs: FieldConfig[] = [
  {
    key: "businessType",
    stage: "business_profile",
    question: "What kind of business are you running?",
    suggestedReplies: [
      "Financial advisory firm",
      "Mortgage brokerage",
      "Medical practice",
      "Law firm",
    ],
  },
  {
    key: "companyName",
    stage: "business_profile",
    question: "What is the company name I should use in the audit summary?",
    suggestedReplies: [],
  },
  {
    key: "teamSize",
    stage: "business_profile",
    question: "How large is the team that touches operations today?",
    suggestedReplies: [...assistantTeamSizes],
  },
  {
    key: "contactName",
    stage: "business_profile",
    question: "Who should I list as the primary contact for the automation audit?",
    suggestedReplies: [],
  },
  {
    key: "contactEmail",
    stage: "business_profile",
    question: "What is the best business email for the audit recap and booking handoff?",
    suggestedReplies: [],
  },
  {
    key: "currentTools",
    stage: "current_systems",
    question: "Which tools are part of your current lead, scheduling, or operations stack?",
    suggestedReplies: [
      "HubSpot, Google Workspace, Calendly",
      "Microsoft 365, Excel, Outlook",
      "Salesforce, Zapier, Calendly",
      "Mostly email and spreadsheets",
    ],
  },
  {
    key: "leadCustomerProcess",
    stage: "current_systems",
    question: "In one or two sentences, how does a lead or client move through your process today?",
    suggestedReplies: [
      "Leads come in by form, then we reply manually.",
      "We book manually and update CRM later.",
      "We have a process, but it breaks between tools.",
    ],
  },
  {
    key: "crmProcessMaturity",
    stage: "current_systems",
    question: "How mature is the CRM or process discipline behind that workflow?",
    suggestedReplies: [...assistantCrmProcessMaturity],
  },
  {
    key: "biggestManualBottleneck",
    stage: "operational_friction",
    question: "What is the biggest repetitive bottleneck costing your team time right now?",
    suggestedReplies: [...assistantBottlenecks],
  },
  {
    key: "leadResponseSpeed",
    stage: "operational_friction",
    question: "How quickly are new leads usually answered today?",
    suggestedReplies: [...assistantLeadResponseSpeeds],
  },
  {
    key: "schedulingProcess",
    stage: "operational_friction",
    question: "How is scheduling handled right now?",
    suggestedReplies: [...assistantSchedulingProcesses],
  },
  {
    key: "reportingVisibility",
    stage: "readiness_qualification",
    question: "How much visibility do you have into pipeline, follow-up, and operational reporting?",
    suggestedReplies: [...assistantReportingVisibilityLevels],
  },
  {
    key: "desiredOutcome",
    stage: "readiness_qualification",
    question: "If this audit goes well, what outcome matters most to you first?",
    suggestedReplies: [...assistantDesiredOutcomes],
  },
];

function makeId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function now() {
  return new Date().toISOString();
}

function createMessage(role: AssistantMessage["role"], content: string) {
  return {
    id: makeId(role),
    role,
    content,
    createdAt: now(),
  };
}

function getStageLabel(stage: AssistantStage) {
  return stage.replace(/_/g, " ");
}

function buildInitialAssistantMessage() {
  return {
    stage: "introduction" as const,
    content:
      "I’m the RunOnAuto AI Automation Consultant. I’ll walk you through a staged automation review so we can identify repetitive work, system gaps, and the clearest next-step opportunities without turning this into a generic chatbot exchange.",
    suggestedReplies: [
      "Start My Automation Review",
      "Give Me the Fast Version",
      "I Want the Deeper Assessment",
    ],
  };
}

function validateField(
  key: keyof AssistantCollectedData,
  value: string,
): string | null {
  switch (key) {
    case "businessType":
    case "companyName":
    case "contactName":
    case "leadCustomerProcess":
    case "desiredOutcome":
      return validateTextField({ label: key, value, min: 2, max: 240 });
    case "contactEmail":
      return validateEmailField(value);
    case "teamSize":
      return validateEnumValue("Team size", value, assistantTeamSizes);
    case "crmProcessMaturity":
      return validateEnumValue(
        "CRM/process maturity",
        value,
        assistantCrmProcessMaturity,
      );
    case "biggestManualBottleneck":
      return validateEnumValue(
        "Biggest manual bottleneck",
        value,
        assistantBottlenecks,
      );
    case "leadResponseSpeed":
      return validateEnumValue("Lead response speed", value, assistantLeadResponseSpeeds);
    case "schedulingProcess":
      return validateEnumValue(
        "Scheduling process",
        value,
        assistantSchedulingProcesses,
      );
    case "reportingVisibility":
      return validateEnumValue(
        "Reporting visibility",
        value,
        assistantReportingVisibilityLevels,
      );
    case "currentTools":
      return value.trim() ? null : "Current tools are required.";
    default:
      return null;
  }
}

function parseCurrentTools(input: string) {
  return input
    .split(/[,\n]/)
    .map((item) => normalizeWhitespace(item))
    .filter(Boolean)
    .slice(0, 8);
}

function getNextField(
  collectedData: AssistantCollectedData,
): FieldConfig | undefined {
  return fieldConfigs.find((field) => {
    if (field.key === "currentTools") {
      return collectedData.currentTools.length === 0;
    }
    return !collectedData[field.key];
  });
}

function buildReadinessScore(collectedData: AssistantCollectedData) {
  const factors = {
    workflowRepetition: collectedData.leadCustomerProcess
      ? collectedData.leadCustomerProcess.length > 90
        ? 18
        : 14
      : 8,
    leadResponseFriction:
      collectedData.leadResponseSpeed === "More than 24 hours"
        ? 19
        : collectedData.leadResponseSpeed === "Same day"
          ? 14
          : collectedData.leadResponseSpeed === "Within a few hours"
            ? 9
            : 4,
    toolFragmentation:
      collectedData.currentTools.length >= 4
        ? 17
        : collectedData.currentTools.length >= 2
          ? 12
          : 8,
    schedulingMaturityGap:
      collectedData.schedulingProcess === "Manual back-and-forth"
        ? 18
        : collectedData.schedulingProcess === "A booking tool with manual follow-up"
          ? 13
          : collectedData.schedulingProcess === "Standard scheduling with some automation"
            ? 8
            : 4,
    reportingVisibilityGap:
      collectedData.reportingVisibility === "Mostly manual and delayed"
        ? 18
        : collectedData.reportingVisibility === "Limited visibility"
          ? 13
          : collectedData.reportingVisibility === "Some dashboards, low confidence"
            ? 8
            : 4,
  };

  const score = Math.min(
    100,
    Object.values(factors).reduce((sum, value) => sum + value, 0),
  );
  const band: AssistantReadinessScore["band"] =
    score >= 75
      ? "High Readiness"
      : score >= 55
        ? "Strong Readiness"
        : score >= 30
          ? "Moderate Readiness"
          : "Early Opportunity";
  const implementationPriority: AssistantReadinessScore["implementationPriority"] =
    score >= 75 ? "High" : score >= 45 ? "Moderate" : "Low";
  const low = Math.max(6, Math.round(score / 6));
  const high = Math.max(low + 6, Math.round(score / 3.1));

  const rationale = [
    factors.leadResponseFriction >= 14
      ? "Lead response speed is still creating measurable friction."
      : "Lead response looks more manageable than the other operational gaps.",
    factors.toolFragmentation >= 12
      ? "The current tool stack suggests integration and handoff opportunities."
      : "Tool sprawl appears moderate, so workflow discipline matters more than stack complexity.",
    factors.reportingVisibilityGap >= 13
      ? "Reporting visibility is limited enough to affect decision confidence."
      : "Reporting is not the biggest gap, but it still has room to become more reliable.",
  ];

  return {
    score,
    band,
    implementationPriority,
    estimatedMonthlyHoursSavedRange: {
      low,
      high,
    },
    factors,
    rationale,
  };
}

function buildRecommendations(
  collectedData: AssistantCollectedData,
): AssistantRecommendation[] {
  const solutionSlugs = inferRecommendedSolutions({
    biggestManualBottleneck: collectedData.biggestManualBottleneck,
    desiredOutcome: collectedData.desiredOutcome,
    currentTools: collectedData.currentTools,
    leadResponseSpeed: collectedData.leadResponseSpeed,
    reportingVisibility: collectedData.reportingVisibility,
  });

  const reasonMap: Record<RecommendedSolutionSlug, string> = {
    "ai-lead-capture": "Lead response friction suggests an intake and routing upgrade.",
    "ai-follow-up-automation": "Follow-up consistency can likely be improved without adding manual overhead.",
    "ai-receptionist": "Scheduling and intake admin appear repetitive enough to automate.",
    "crm-automation": "Disconnected CRM steps are creating handoff risk and inconsistent records.",
    "microsoft-365-automation": "The current stack can likely produce faster wins through workflow automation around Microsoft 365.",
    "workflow-automation": "The business has repeatable process friction that lends itself to staged automation.",
    "ai-chatbots": "Some front-end qualification or response handling may be worth automating later.",
    "business-reporting": "Reporting visibility is weak enough to justify stronger dashboards and reporting logic.",
    "document-automation": "Manual paperwork or onboarding work is likely consuming avoidable time.",
    "business-process-automation": "Core execution issues point to broader process automation rather than one isolated fix.",
  };

  return solutionSlugs.map((solutionSlug) => ({
    solutionSlug,
    reason: reasonMap[solutionSlug],
  }));
}

function buildRoadmap(collectedData: AssistantCollectedData): AssistantRoadmap {
  const roadmap = buildConsultantRoadmap({
    businessType: collectedData.businessType ?? "Growing business",
    companyName: collectedData.companyName ?? "Unknown company",
    currentTools: collectedData.currentTools,
    topOperationalProblem:
      collectedData.biggestManualBottleneck ?? "operational friction",
    leadCustomerProcess:
      collectedData.leadCustomerProcess ?? "Lead and client workflow details were captured during the consultant session.",
    desiredOutcome: collectedData.desiredOutcome ?? "cleaner operations",
    contact: {
      name: collectedData.contactName ?? "Unknown contact",
      email: collectedData.contactEmail ?? "unknown@example.com",
    },
  });

  return {
    immediateWins: roadmap.immediateWins,
    nextPhase: roadmap.nextPhase,
    growthPhase: roadmap.growthPhase,
    summary: roadmap.roadmapSummary,
  };
}

function buildStructuredOutput(
  collectedData: AssistantCollectedData,
): AssistantStructuredOutput {
  const readinessScore = buildReadinessScore(collectedData);
  const recommendations = buildRecommendations(collectedData);
  const roadmap = buildRoadmap(collectedData);
  const recommendedSolutionSlugs = recommendations.map((item) => item.solutionSlug);
  const bookingContext = buildBookingContext({
    leadId: "assistant_preview",
    contactName: collectedData.contactName ?? "Unknown contact",
    contactEmail: collectedData.contactEmail ?? "unknown@example.com",
    companyName: collectedData.companyName ?? "Unknown company",
    source: "/contact/ai-consultant",
    readinessScore: readinessScore.score,
    recommendedSolutions: recommendedSolutionSlugs,
    auditAgenda: [
      "Review the current lead-to-delivery workflow and key manual friction points.",
      "Prioritize the first automation opportunity with the highest operational leverage.",
      "Confirm implementation scope, systems involved, and next-step audit plan.",
    ],
  });

  return {
    readinessScore,
    recommendations,
    recommendedSolutionSlugs,
    roadmap,
    bookingHandoff: {
      bookingContext,
      recap: `${collectedData.companyName ?? "This business"} appears to have the strongest near-term opportunity around ${collectedData.biggestManualBottleneck ?? "workflow automation"} with a focus on ${collectedData.desiredOutcome ?? "cleaner operations"}.`,
      suggestedAuditAgenda: [
        "Review the current lead or client workflow from intake to handoff.",
        "Identify the highest-friction manual step and define the first automation win.",
        "Confirm system connections, reporting expectations, and implementation priority.",
      ],
    },
  };
}

function buildRecommendationReply(output: AssistantStructuredOutput) {
  const readiness = output.readinessScore;
  const roadmap = output.roadmap;

  return [
    `Based on what you shared, your automation readiness looks like ${readiness?.score}/100, which I’d classify as ${readiness?.band.toLowerCase()}.`,
    `The strongest signals are around ${output.recommendations?.slice(0, 2).map((item) => item.solutionSlug.replace(/-/g, " ")).join(" and ")}.`,
    roadmap
      ? `The roadmap starts with immediate wins around ${roadmap.immediateWins[0]?.toLowerCase()} and then expands into connected workflow execution and reporting discipline.`
      : "",
    "If you’d like, I can prepare the free automation audit handoff next.",
  ]
    .filter(Boolean)
    .join(" ");
}

function buildHandoffReply(output: AssistantStructuredOutput) {
  const booking = output.bookingHandoff;
  return [
    "Your free automation audit handoff is ready.",
    booking?.recap ?? "",
    "I’ve included a suggested audit agenda so the next conversation can move quickly from discovery into implementation priorities.",
  ]
    .filter(Boolean)
    .join(" ");
}

function buildSummary(session: AssistantSession) {
  const output = session.structuredOutput;
  if (!output?.readinessScore || !output.roadmap) return undefined;

  return [
    `${session.collectedData.companyName ?? "Unknown company"} automation consultant session.`,
    `Readiness ${output.readinessScore.score}/100.`,
    `Priority ${output.readinessScore.implementationPriority}.`,
    `Outcome focus: ${session.collectedData.desiredOutcome ?? "not specified"}.`,
    `Roadmap: ${output.roadmap.summary}`,
  ].join(" ");
}

async function saveSession(session: AssistantSession) {
  session.summary = buildSummary(session);
  session.updatedAt = now();
  await assistantSessionRepository.save(session);
  return session;
}

export async function initializeAssistantSession(companyId?: string) {
  const intro = buildInitialAssistantMessage();
  const assistantMessage = createMessage("assistant", intro.content);
  const session: AssistantSession = {
    id: makeId("assistant_session"),
    stage: intro.stage,
    status: "active",
    companyId,
    messages: [assistantMessage],
    collectedData: {
      currentTools: [],
    },
    suggestedReplies: intro.suggestedReplies,
    tags: ["ai-automation-consultant", "deterministic-mvp"],
    sourcePage: "/contact/ai-consultant",
    createdAt: now(),
    updatedAt: now(),
  };
  await assistantSessionRepository.save(session);
  return {
    session,
    response: {
      sessionId: session.id,
      stage: session.stage,
      assistantMessage,
      suggestedReplies: intro.suggestedReplies,
      session,
    } satisfies AssistantTurnResponse,
  };
}

export async function processAssistantTurn(input: {
  session: AssistantSession;
  message: string;
}) {
  const session = input.session;
  const normalizedMessage = normalizeWhitespace(input.message).toLowerCase();
  const userMessage = createMessage("user", normalizeWhitespace(input.message));
  session.messages.push(userMessage);

  if (session.stage === "introduction") {
    const nextField = getNextField(session.collectedData);
    if (!nextField) {
      throw new Error("Assistant configuration is missing the first discovery field.");
    }
    session.stage = nextField.stage;
    const assistantMessage = createMessage("assistant", nextField.question);
    session.messages.push(assistantMessage);
    session.suggestedReplies = nextField.suggestedReplies;
    await saveSession(session);

    return {
      sessionId: session.id,
      stage: session.stage,
      assistantMessage,
      suggestedReplies: session.suggestedReplies,
      session,
    } satisfies AssistantTurnResponse;
  }

  if (session.stage === "recommendation") {
    if (normalizedMessage.includes("roadmap")) {
      const assistantMessage = createMessage(
        "assistant",
        `Here is the roadmap in plain terms: ${session.structuredOutput?.roadmap?.summary ?? "The roadmap is ready."} When you are ready, I can prepare the free automation audit handoff next.`,
      );
      session.messages.push(assistantMessage);
      session.suggestedReplies = [
        "Show Me the Readiness Score",
        "Prepare My Audit Handoff",
      ];
      await saveSession(session);

      return {
        sessionId: session.id,
        stage: session.stage,
        assistantMessage,
        suggestedReplies: session.suggestedReplies,
        structuredOutput: session.structuredOutput,
        session,
      } satisfies AssistantTurnResponse;
    }

    if (normalizedMessage.includes("readiness") || normalizedMessage.includes("score")) {
      const assistantMessage = createMessage(
        "assistant",
        `Your current readiness score is ${session.structuredOutput?.readinessScore?.score ?? "not available yet"}/100 with an implementation priority of ${session.structuredOutput?.readinessScore?.implementationPriority ?? "not available yet"}. If you want, I can prepare the audit handoff now.`,
      );
      session.messages.push(assistantMessage);
      session.suggestedReplies = [
        "Show Me the Roadmap",
        "Prepare My Audit Handoff",
      ];
      await saveSession(session);

      return {
        sessionId: session.id,
        stage: session.stage,
        assistantMessage,
        suggestedReplies: session.suggestedReplies,
        structuredOutput: session.structuredOutput,
        session,
      } satisfies AssistantTurnResponse;
    }

    session.stage = "handoff";
    if (!session.structuredOutput) {
      session.structuredOutput = buildStructuredOutput(session.collectedData);
    }
    const materialized = await materializeAssistantLead(session);
    if (session.structuredOutput.bookingHandoff) {
      session.structuredOutput.bookingHandoff.bookingContext = materialized.bookingContext ?? session.structuredOutput.bookingHandoff.bookingContext;
      session.structuredOutput.bookingHandoff.assistantLeadId = materialized.leadId;
      session.structuredOutput.bookingHandoff.companyId = materialized.companyId;
    }
    session.leadId = materialized.leadId;
    session.companyId = materialized.companyId ?? session.companyId;
    session.status = "completed";
    const assistantMessage = createMessage(
      "assistant",
      buildHandoffReply(session.structuredOutput),
    );
    session.messages.push(assistantMessage);
    session.suggestedReplies = [
      "Book My Free Automation Audit",
      "Review My Readiness Summary",
      "Start Over",
    ];
    await saveSession(session);

    return {
      sessionId: session.id,
      stage: session.stage,
      assistantMessage,
      suggestedReplies: session.suggestedReplies,
      structuredOutput: session.structuredOutput,
      session,
    } satisfies AssistantTurnResponse;
  }

  if (session.stage === "handoff") {
    if (normalizedMessage.includes("start over")) {
      return initializeAssistantSession(session.companyId).then((result) => result.response);
    }

    const assistantMessage = createMessage(
      "assistant",
      "The handoff is already prepared. You can use the booking CTA when ready, or restart if you want to walk through the consultant flow again with different answers.",
    );
    session.messages.push(assistantMessage);
    session.suggestedReplies = ["Book My Free Automation Audit", "Start Over"];
    await saveSession(session);

    return {
      sessionId: session.id,
      stage: session.stage,
      assistantMessage,
      suggestedReplies: session.suggestedReplies,
      structuredOutput: session.structuredOutput,
      session,
    } satisfies AssistantTurnResponse;
  }

  const nextField = getNextField(session.collectedData);
  if (!nextField) {
    session.structuredOutput = buildStructuredOutput(session.collectedData);
    session.stage = "recommendation";
    const assistantMessage = createMessage(
      "assistant",
      buildRecommendationReply(session.structuredOutput),
    );
    session.messages.push(assistantMessage);
    session.suggestedReplies = [
      "Prepare My Audit Handoff",
      "Show Me the Roadmap",
      "Show Me the Readiness Score",
    ];
    await saveSession(session);

    return {
      sessionId: session.id,
      stage: session.stage,
      assistantMessage,
      suggestedReplies: session.suggestedReplies,
      structuredOutput: session.structuredOutput,
      session,
    } satisfies AssistantTurnResponse;
  }

  const validationError = validateField(nextField.key, input.message);
  if (validationError) {
    const assistantMessage = createMessage(
      "assistant",
      `${validationError} ${nextField.question}`,
    );
    session.messages.push(assistantMessage);
    session.suggestedReplies = nextField.suggestedReplies;
    await saveSession(session);

    return {
      sessionId: session.id,
      stage: session.stage,
      assistantMessage,
      suggestedReplies: session.suggestedReplies,
      session,
      error: validationError,
    } satisfies AssistantTurnResponse;
  }

  if (nextField.key === "currentTools") {
    session.collectedData.currentTools = parseCurrentTools(input.message);
  } else {
    session.collectedData[nextField.key] = normalizeWhitespace(input.message) as never;
  }

  const upcomingField = getNextField(session.collectedData);
  if (!upcomingField) {
    session.structuredOutput = buildStructuredOutput(session.collectedData);
    session.stage = "recommendation";
    const assistantMessage = createMessage(
      "assistant",
      buildRecommendationReply(session.structuredOutput),
    );
    session.messages.push(assistantMessage);
    session.suggestedReplies = [
      "Prepare My Audit Handoff",
      "Show Me the Roadmap",
      "Show Me the Readiness Score",
    ];
    await saveSession(session);

    return {
      sessionId: session.id,
      stage: session.stage,
      assistantMessage,
      suggestedReplies: session.suggestedReplies,
      structuredOutput: session.structuredOutput,
      session,
    } satisfies AssistantTurnResponse;
  }

  session.stage = upcomingField.stage;
  const assistantMessage = createMessage("assistant", upcomingField.question);
  session.messages.push(assistantMessage);
  session.suggestedReplies = upcomingField.suggestedReplies;
  await saveSession(session);

  return {
    sessionId: session.id,
    stage: session.stage,
    assistantMessage,
    suggestedReplies: session.suggestedReplies,
    session,
  } satisfies AssistantTurnResponse;
}
