export type FaqItem = {
  question: string;
  answer: string;
};

export type Solution = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroDescription: string;
  businessProblem: string;
  businessOutcomes: string[];
  typicalWorkflow: string[];
  supportedSystems: string[];
  implementationProcess: string[];
  expectedRoi: string[];
  faqs: FaqItem[];
  ctaTitle: string;
  ctaCopy: string;
};

export type Industry = {
  slug: string;
  title: string;
  summary: string;
  commonOperationalProblems: string[];
  whereTimeIsLost: string[];
  whatCanBeAutomated: string[];
  recommendedWorkflows: string[];
  roadmap: string[];
  expectedOutcomes: string[];
  ctaTitle: string;
  ctaCopy: string;
  imageFilename: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  clientOverview: string;
  challenge: string;
  discovery: string[];
  automationStrategy: string[];
  implementation: string[];
  businessOutcomes: string[];
  technologiesUsed: string[];
  lessonsLearned: string[];
  screenshotFilename: string;
  metricPlaceholders: string[];
};

export const solutionPages: Solution[] = [
  {
    slug: "ai-lead-capture",
    title: "AI Lead Capture",
    shortTitle: "AI Lead Capture",
    summary:
      "Capture inquiries cleanly, qualify intent earlier, and reduce the delay between inbound interest and first response.",
    heroDescription:
      "RunOnAuto designs AI lead capture systems for businesses that cannot afford slow intake, fragmented handoffs, or inconsistent prospect follow-up.",
    businessProblem:
      "Growing businesses often lose high-value opportunities before anyone notices. Leads arrive through multiple channels, intake quality varies, and the team spends too much time chasing basic details instead of moving qualified opportunities forward.",
    businessOutcomes: [
      "Faster lead acknowledgment across channels",
      "Better intake quality before a salesperson or advisor steps in",
      "Cleaner handoff into CRM and pipeline workflows",
      "Less manual triage and fewer missed inquiries",
    ],
    typicalWorkflow: [
      "Lead submits form, message, or inquiry",
      "AI-driven intake captures key business context",
      "Prospect is categorized by urgency, fit, or service need",
      "CRM is updated and the right team member is notified",
      "Follow-up workflow starts automatically",
    ],
    supportedSystems: [
      "HubSpot",
      "Salesforce",
      "Microsoft 365",
      "Typeform / web forms",
      "Zapier, Make, and n8n",
    ],
    implementationProcess: [
      "Map existing lead sources and handoff gaps",
      "Design intake logic and qualification structure",
      "Connect CRM, notifications, and routing workflows",
      "Test response paths and operational edge cases",
      "Launch with reporting and refinement checkpoints",
    ],
    expectedRoi: [
      "Reduced lead leakage",
      "Improved response consistency",
      "Less administrative intake work",
      "Higher confidence in pipeline data",
    ],
    faqs: [
      {
        question: "Is this only for web forms?",
        answer:
          "No. The design can cover website inquiries, chat, email, landing pages, and other lead entry points that need consistent capture and routing.",
      },
      {
        question: "Will this replace our sales team?",
        answer:
          "No. The purpose is to reduce delay and administrative friction so your team can focus on qualified conversations instead of manual intake tasks.",
      },
    ],
    ctaTitle: "See how RunOnAuto would redesign your lead intake.",
    ctaCopy:
      "Use the free automation audit to identify where inquiries slow down, where data gets lost, and which intake steps should be automated first.",
  },
  {
    slug: "ai-follow-up-automation",
    title: "AI Follow-up Automation",
    shortTitle: "AI Follow-up Automation",
    summary:
      "Keep prospects, clients, and internal teams moving forward with timely follow-up that does not rely on memory or manual discipline.",
    heroDescription:
      "RunOnAuto helps businesses automate the follow-up layer that often determines whether revenue advances, service stays on track, or opportunities quietly stall.",
    businessProblem:
      "Many businesses do not lose opportunities because the team lacks expertise. They lose them because follow-up depends on inboxes, spreadsheets, reminders, and human consistency that becomes fragile under pressure.",
    businessOutcomes: [
      "More dependable follow-up cadence",
      "Less revenue lost to inactivity and handoff gaps",
      "More professional client communication",
      "Lower admin burden on sales and service teams",
    ],
    typicalWorkflow: [
      "A trigger event occurs in the CRM or inbox",
      "The system determines the right next step",
      "AI-supported follow-up is prepared or sent",
      "Internal reminders and escalations are logged",
      "The record stays current for management visibility",
    ],
    supportedSystems: ["HubSpot", "Salesforce", "Microsoft Outlook", "Gmail", "Teams", "Slack"],
    implementationProcess: [
      "Audit current follow-up breakdowns",
      "Define stage-based communication rules",
      "Connect message triggers to CRM status and tasks",
      "Add internal alerts and exception handling",
      "Measure completion and response trends",
    ],
    expectedRoi: [
      "Fewer stalled opportunities",
      "More consistent pipeline movement",
      "Stronger client experience",
      "Reduced dependence on manual reminder systems",
    ],
    faqs: [
      {
        question: "Can we keep human review where needed?",
        answer:
          "Yes. Follow-up automation can be fully automated, approval-based, or hybrid depending on the risk and context of the communication.",
      },
      {
        question: "Does this only apply to sales?",
        answer:
          "No. Follow-up automation can also support onboarding, service updates, document collection, scheduling, and internal coordination.",
      },
    ],
    ctaTitle: "Find out where your follow-up process is leaking momentum.",
    ctaCopy:
      "RunOnAuto can map the gaps in your current follow-up model and show where automation improves speed, visibility, and consistency.",
  },
  {
    slug: "ai-receptionist",
    title: "AI Receptionist",
    shortTitle: "AI Receptionist",
    summary:
      "Provide faster front-door response for inquiries, routing, and intake without forcing your team to absorb every interruption manually.",
    heroDescription:
      "An AI receptionist engagement is about response quality, intelligent routing, and giving prospects a more dependable first interaction with your business.",
    businessProblem:
      "Calls, chats, and inquiries often arrive at the worst possible time for busy teams. Without a structured front-door system, businesses risk inconsistent response, missed context, and preventable delays.",
    businessOutcomes: [
      "Faster response to inbound inquiries",
      "More consistent first-touch experience",
      "Less interruption for the core team",
      "Better intake data before escalation",
    ],
    typicalWorkflow: [
      "Prospect contacts the business",
      "Reception workflow identifies intent and urgency",
      "Basic questions are handled or captured automatically",
      "Qualified requests route to the right person or queue",
      "CRM and notification systems update in parallel",
    ],
    supportedSystems: ["Phone systems", "Website chat", "Microsoft Teams", "Calendars", "CRM platforms"],
    implementationProcess: [
      "Document inbound inquiry patterns",
      "Define routing, escalation, and intake rules",
      "Connect receptionist workflows to calendars and CRM",
      "Validate business-safe response boundaries",
      "Launch with review loops and refinement",
    ],
    expectedRoi: [
      "Fewer missed opportunities at first contact",
      "Reduced front-desk interruption load",
      "Cleaner intake and routing",
      "Better client-facing responsiveness",
    ],
    faqs: [
      {
        question: "Will this feel robotic to clients?",
        answer:
          "Not if the system is designed correctly. The goal is a professional first response that gathers the right information and routes the inquiry efficiently.",
      },
      {
        question: "Can it escalate to a real person?",
        answer:
          "Yes. Escalation design is one of the core parts of the engagement, especially for urgent or high-value interactions.",
      },
    ],
    ctaTitle: "See whether an AI receptionist model fits your front-door workflow.",
    ctaCopy:
      "The free automation audit can identify where inbound response is being slowed down and what a more dependable intake layer should handle.",
  },
  {
    slug: "crm-automation",
    title: "CRM Automation",
    shortTitle: "CRM Automation",
    summary:
      "Keep CRM data current, workflows moving, and pipeline visibility stronger without asking the team to manually maintain every detail.",
    heroDescription:
      "RunOnAuto helps businesses turn their CRM into an operational system rather than a database that only gets updated when someone remembers.",
    businessProblem:
      "CRMs often underperform because updates are manual, stages drift from reality, and handoffs happen outside the system. Leadership loses visibility and teams lose trust in the data.",
    businessOutcomes: [
      "Cleaner and more reliable CRM records",
      "More accurate pipeline and client status visibility",
      "Automated tasks, handoffs, and reminders",
      "Less admin work for revenue and service teams",
    ],
    typicalWorkflow: [
      "Activity or status change happens in the business",
      "Automation updates the CRM record",
      "Tasks, owner assignments, and notifications trigger automatically",
      "Next-stage workflows start without manual intervention",
      "Reporting stays aligned with actual operations",
    ],
    supportedSystems: ["HubSpot", "Salesforce", "Pipedrive", "Microsoft 365", "Zapier / Make / n8n"],
    implementationProcess: [
      "Review CRM structure, pipeline stages, and failure points",
      "Define data updates and workflow triggers",
      "Connect intake, communication, and task systems",
      "Build reporting-aligned automation rules",
      "Test for operational edge cases before rollout",
    ],
    expectedRoi: [
      "Higher confidence in reporting",
      "Reduced manual data upkeep",
      "Better accountability across handoffs",
      "More consistent opportunity management",
    ],
    faqs: [
      {
        question: "Can this work with our existing CRM setup?",
        answer:
          "Yes. Most engagements begin by improving what is already in place rather than replacing it.",
      },
      {
        question: "Will automation make the CRM too rigid?",
        answer:
          "No. The design should support the real workflow while removing unnecessary manual upkeep and inconsistency.",
      },
    ],
    ctaTitle: "Turn your CRM into a real operating system.",
    ctaCopy:
      "RunOnAuto can assess where CRM updates are breaking down and where automation would improve visibility and execution first.",
  },
  {
    slug: "microsoft-365-automation",
    title: "Microsoft 365 Automation",
    shortTitle: "Microsoft 365 Automation",
    summary:
      "Use the systems your business already relies on to automate approvals, communication, document flow, and internal coordination.",
    heroDescription:
      "RunOnAuto brings structure to Microsoft 365 environments by turning email, Teams, SharePoint, forms, and data into coordinated operational workflows.",
    businessProblem:
      "Many growing businesses already live inside Microsoft 365, but their processes are still manual. Teams juggle emails, files, approvals, and updates without a coherent automation layer.",
    businessOutcomes: [
      "Less process friction inside tools your team already uses",
      "Stronger document and approval workflows",
      "Better internal communication and coordination",
      "Higher return on existing Microsoft investments",
    ],
    typicalWorkflow: [
      "A form, document, message, or status change starts the workflow",
      "Approvals and notifications route through Microsoft systems",
      "Files and records update automatically",
      "Tasks and reporting stay synchronized",
      "Escalations happen when deadlines or exceptions appear",
    ],
    supportedSystems: ["Microsoft 365", "Outlook", "Teams", "SharePoint", "Forms", "Power Platform"],
    implementationProcess: [
      "Review Microsoft 365 usage and process gaps",
      "Identify repeatable approval, document, and communication flows",
      "Design automations around existing permissions and business rules",
      "Deploy and validate within the current environment",
      "Refine for adoption and operational reliability",
    ],
    expectedRoi: [
      "Less manual coordination in email and Teams",
      "More reliable document and approval flow",
      "Reduced file and status confusion",
      "Better operational consistency without platform sprawl",
    ],
    faqs: [
      {
        question: "Do we need to buy a new platform?",
        answer:
          "Not necessarily. Many businesses can unlock substantial value by using Microsoft 365 more intentionally before adding more tools.",
      },
      {
        question: "Can this support compliance-sensitive workflows?",
        answer:
          "Yes, but the design should reflect your approval, retention, and access requirements from the start.",
      },
    ],
    ctaTitle: "See where Microsoft 365 can do more for your operation.",
    ctaCopy:
      "A free automation audit can surface the workflows already happening in Microsoft 365 that are ready for better structure and automation.",
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    shortTitle: "Workflow Automation",
    summary:
      "Connect the steps between teams, systems, and decisions so work moves forward with less delay and fewer manual handoffs.",
    heroDescription:
      "Workflow automation is where RunOnAuto helps businesses remove bottlenecks that quietly slow down revenue, service, and operations every day.",
    businessProblem:
      "The problem is often not a lack of effort. It is that important work gets stuck between systems, people, and approvals with no dependable operating flow.",
    businessOutcomes: [
      "Less delay between business events and next actions",
      "Clearer ownership across handoffs",
      "Stronger consistency in service and internal execution",
      "Reduced operational rework",
    ],
    typicalWorkflow: [
      "A business event or request enters the system",
      "The workflow applies business rules",
      "Tasks, communications, and approvals move automatically",
      "Exceptions escalate to the right team member",
      "Completion data feeds reporting and visibility",
    ],
    supportedSystems: ["CRM platforms", "Project systems", "Spreadsheets", "Email", "Microsoft 365", "Automation platforms"],
    implementationProcess: [
      "Map the current process from trigger to completion",
      "Identify manual delays, decision points, and rework",
      "Design future-state workflow and exception handling",
      "Implement and connect supporting systems",
      "Validate with the team and refine operationally",
    ],
    expectedRoi: [
      "Fewer bottlenecks and avoidable delays",
      "Less manual coordination effort",
      "Improved workflow accountability",
      "Better delivery consistency as volume grows",
    ],
    faqs: [
      {
        question: "Do workflows need to be fully standardized first?",
        answer:
          "No, but there needs to be enough clarity to define what should happen, when it should happen, and how exceptions should be handled.",
      },
      {
        question: "Can workflow automation span multiple tools?",
        answer:
          "Yes. That is often where the biggest value appears, especially when teams rely on disconnected systems today.",
      },
    ],
    ctaTitle: "Map the workflow that is slowing your team down.",
    ctaCopy:
      "RunOnAuto can identify the handoffs, delays, and dependencies that are most worth automating first.",
  },
  {
    slug: "ai-chatbots",
    title: "AI Chatbots",
    shortTitle: "AI Chatbots",
    summary:
      "Deploy chat experiences that qualify visitors, answer operational questions, and guide the next step without turning your brand into a novelty demo.",
    heroDescription:
      "RunOnAuto approaches chatbots as part of a business system: useful, controlled, and connected to real workflows rather than a standalone gimmick.",
    businessProblem:
      "Many chatbot deployments fail because they are disconnected from business processes. They may answer questions, but they do not capture context, move work forward, or support the team meaningfully.",
    businessOutcomes: [
      "Better visitor guidance and inquiry capture",
      "Reduced burden on the team for repeat questions",
      "Stronger routing and qualification",
      "More useful business data from conversations",
    ],
    typicalWorkflow: [
      "Visitor starts a conversation",
      "The chatbot identifies intent and collects relevant details",
      "The system routes, books, answers, or escalates",
      "The interaction updates CRM or internal systems",
      "Leadership gains visibility into patterns and demand",
    ],
    supportedSystems: ["Website chat", "CRM platforms", "Knowledge bases", "Calendars", "Internal workflow tools"],
    implementationProcess: [
      "Define use cases and business-safe conversation boundaries",
      "Design routing, capture, and escalation paths",
      "Connect the chatbot to systems that drive action",
      "Test with realistic scenarios and exceptions",
      "Launch with review criteria and optimization loops",
    ],
    expectedRoi: [
      "More consistent inquiry handling",
      "Better use of team time",
      "Improved capture of business context",
      "A more scalable first-response layer",
    ],
    faqs: [
      {
        question: "Do chatbots need to answer everything?",
        answer:
          "No. The best implementations are focused. They handle repeatable needs well and escalate high-value or complex conversations appropriately.",
      },
      {
        question: "Can this connect to our CRM?",
        answer:
          "Yes. CRM handoff is often where chatbot value becomes operational rather than purely informational.",
      },
    ],
    ctaTitle: "Design a chatbot that actually supports the business.",
    ctaCopy:
      "The free audit can help determine whether a chatbot should qualify leads, route questions, support service, or feed a broader automation workflow.",
  },
  {
    slug: "business-reporting",
    title: "Business Reporting",
    shortTitle: "Business Reporting",
    summary:
      "Replace late, fragmented reporting with structured visibility that leadership can actually trust and act on.",
    heroDescription:
      "RunOnAuto helps businesses automate reporting across CRM, workflow, and operational systems so visibility improves as the business grows.",
    businessProblem:
      "When reporting depends on spreadsheets, manual exports, and last-minute assembly, leaders lose time and teams make decisions from partial information.",
    businessOutcomes: [
      "Faster and cleaner access to operating data",
      "Improved leadership visibility",
      "Less time spent building recurring reports manually",
      "Better alignment between execution and measurement",
    ],
    typicalWorkflow: [
      "Source systems collect operational activity",
      "Key data points are normalized and combined",
      "Dashboards, summaries, or alerts update automatically",
      "Exceptions and trends become visible sooner",
      "Leaders use reporting to guide action rather than catch up",
    ],
    supportedSystems: ["CRM platforms", "Spreadsheets", "Power BI", "Airtable", "Microsoft 365", "Internal databases"],
    implementationProcess: [
      "Define reporting questions that matter to the business",
      "Review source systems and data gaps",
      "Automate the collection and presentation layer",
      "Build executive-friendly views and alerts",
      "Refine ownership and reporting cadence",
    ],
    expectedRoi: [
      "Less manual reporting overhead",
      "Stronger management visibility",
      "Earlier detection of process issues",
      "Better decision support across the business",
    ],
    faqs: [
      {
        question: "Is this just dashboard design?",
        answer:
          "No. The engagement includes the system and workflow work required to produce more reliable reporting in the first place.",
      },
      {
        question: "Can reporting span multiple systems?",
        answer:
          "Yes. Cross-system visibility is often the main reason a reporting automation engagement is needed.",
      },
    ],
    ctaTitle: "Improve visibility without asking your team for more spreadsheet work.",
    ctaCopy:
      "RunOnAuto can identify the recurring reporting workload and system disconnects that are costing leadership clarity.",
  },
  {
    slug: "document-automation",
    title: "Document Automation",
    shortTitle: "Document Automation",
    summary:
      "Reduce repetitive document preparation, collection, routing, and follow-up across client and internal workflows.",
    heroDescription:
      "RunOnAuto helps businesses remove document-heavy friction from operations so teams spend less time pushing paperwork and more time progressing work.",
    businessProblem:
      "Documents often create hidden process drag: repeated data entry, missing files, version confusion, approval lag, and follow-up work that clogs both service and revenue workflows.",
    businessOutcomes: [
      "Less repetitive document handling",
      "Cleaner collection and routing of required files",
      "Faster approvals and fewer status gaps",
      "Improved consistency across document-based processes",
    ],
    typicalWorkflow: [
      "A document request or process trigger starts the workflow",
      "Data populates required forms or templates",
      "Collection, approval, and reminders route automatically",
      "Status updates synchronize with CRM or internal systems",
      "Completion and exceptions become visible to the team",
    ],
    supportedSystems: ["Microsoft 365", "SharePoint", "CRM platforms", "Form tools", "E-sign tools", "Automation platforms"],
    implementationProcess: [
      "Identify document-heavy workflows with repeatable patterns",
      "Map generation, collection, approval, and tracking needs",
      "Automate the document path and visibility layer",
      "Connect document progress to business systems",
      "Validate control points and operational adoption",
    ],
    expectedRoi: [
      "Reduced admin effort on document workflows",
      "Faster client and internal turnaround",
      "Fewer missing-document bottlenecks",
      "Higher process consistency",
    ],
    faqs: [
      {
        question: "Does document automation only mean form filling?",
        answer:
          "No. It also includes routing, approvals, reminders, file organization, and progress visibility across the larger workflow.",
      },
      {
        question: "Can this work with existing document tools?",
        answer:
          "Yes. The design can often improve the current environment rather than requiring a brand-new document stack.",
      },
    ],
    ctaTitle: "See where document-heavy work is slowing the business down.",
    ctaCopy:
      "A free automation audit can reveal which document workflows are consuming time, creating delays, or weakening visibility.",
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    shortTitle: "Business Process Automation",
    summary:
      "Turn repeatable operations into dependable systems that scale more cleanly as volume, headcount, and client expectations increase.",
    heroDescription:
      "Business process automation is where RunOnAuto helps companies move from heroic manual effort to a more deliberate operating model.",
    businessProblem:
      "As businesses grow, repeatable work becomes harder to manage informally. More people, more requests, and more clients expose the gaps between systems and the limits of manual coordination.",
    businessOutcomes: [
      "Lower operational friction across core processes",
      "More scalable execution without constant firefighting",
      "Clearer ownership and process visibility",
      "A stronger operating foundation for growth",
    ],
    typicalWorkflow: [
      "A core business process is mapped end to end",
      "Manual steps and failure points are identified",
      "Automation handles repeatable routing, updates, and reminders",
      "Exceptions are escalated intentionally",
      "Reporting and accountability improve over time",
    ],
    supportedSystems: ["CRM platforms", "Microsoft 365", "Internal workflow tools", "Airtable", "Dashboards", "Automation platforms"],
    implementationProcess: [
      "Assess the current process and operating constraints",
      "Prioritize the highest-value bottlenecks",
      "Design the target workflow and system interactions",
      "Implement automation in controlled phases",
      "Support rollout, visibility, and refinement",
    ],
    expectedRoi: [
      "Less operational waste",
      "Better process consistency",
      "Reduced manual coordination burden",
      "More confidence in scaling the business",
    ],
    faqs: [
      {
        question: "How is this different from a single automation?",
        answer:
          "A business process automation engagement looks at the full operating flow rather than optimizing just one isolated task.",
      },
      {
        question: "Where do these projects usually start?",
        answer:
          "They usually begin where manual work is most expensive: lead flow, onboarding, approvals, reporting, or cross-team coordination.",
      },
    ],
    ctaTitle: "Find the business process that deserves a better system.",
    ctaCopy:
      "RunOnAuto can help you identify which process improvements would create the most operational leverage first.",
  },
];

export const industryPages: Industry[] = [
  {
    slug: "financial-advisors",
    title: "Financial Advisors",
    summary:
      "Support a more professional client experience by tightening intake, follow-up, documentation, and operational visibility.",
    commonOperationalProblems: [
      "Client follow-up depends too heavily on individual discipline",
      "Intake details arrive inconsistently across channels",
      "Documentation and onboarding steps create friction",
      "Leadership has limited visibility into workflow completion",
    ],
    whereTimeIsLost: [
      "Manual scheduling and reminder coordination",
      "Repeating the same client communication steps",
      "Updating CRM records after the fact",
      "Tracking document status across email threads",
    ],
    whatCanBeAutomated: [
      "Lead and referral intake",
      "Client onboarding workflows",
      "Document collection and reminders",
      "CRM updates and reporting summaries",
    ],
    recommendedWorkflows: [
      "Referral-to-consultation routing",
      "Prospect follow-up sequencing",
      "Client onboarding and document collection",
      "Advisor visibility dashboards",
    ],
    roadmap: [
      "Assess referral and intake friction",
      "Automate follow-up and onboarding handoffs",
      "Improve CRM discipline and reporting clarity",
      "Expand automation into service and retention workflows",
    ],
    expectedOutcomes: [
      "More consistent client handling",
      "Less manual admin burden",
      "Stronger visibility into relationship workflows",
      "A more scalable advisory operation",
    ],
    ctaTitle: "See where your advisory workflow is losing momentum.",
    ctaCopy:
      "RunOnAuto can map the client journey from inquiry to onboarding and identify where automation would improve speed and consistency.",
    imageFilename: "industry-financial-services.webp",
  },
  {
    slug: "mortgage-brokers",
    title: "Mortgage Brokers",
    summary:
      "Reduce response delays, pipeline friction, and borrower coordination drag with systems built around speed and follow-through.",
    commonOperationalProblems: [
      "Speed-to-lead breaks down during busy periods",
      "Borrower document collection becomes manual and repetitive",
      "Referral and pipeline updates happen inconsistently",
      "Teams rely on inboxes for status visibility",
    ],
    whereTimeIsLost: [
      "Chasing borrower documents",
      "Repeating follow-up after incomplete applications",
      "Manually updating CRM and milestone status",
      "Coordinating internal handoffs between stages",
    ],
    whatCanBeAutomated: [
      "Lead intake and routing",
      "Borrower follow-up sequences",
      "Document and milestone reminders",
      "Pipeline reporting and status visibility",
    ],
    recommendedWorkflows: [
      "Lead-to-loan-officer routing",
      "Borrower onboarding and condition tracking",
      "Referral partner update flows",
      "Pipeline visibility dashboards",
    ],
    roadmap: [
      "Improve speed-to-lead and intake quality",
      "Automate document and follow-up workflows",
      "Strengthen milestone visibility and referral updates",
      "Expand into executive reporting and operational dashboards",
    ],
    expectedOutcomes: [
      "Faster response to new opportunities",
      "Better borrower communication consistency",
      "Less admin drag on loan teams",
      "Stronger pipeline confidence",
    ],
    ctaTitle: "See what a faster mortgage workflow could look like.",
    ctaCopy:
      "Use the free automation audit to identify response bottlenecks, follow-up gaps, and document-heavy steps that should be automated first.",
    imageFilename: "industry-mortgage-broker.webp",
  },
  {
    slug: "insurance-agencies",
    title: "Insurance Agencies",
    summary:
      "Support policy, quote, and client communication workflows with more consistent follow-up and less administrative rework.",
    commonOperationalProblems: [
      "Quote follow-up slips between team responsibilities",
      "Client communication and reminders happen inconsistently",
      "Policy and renewal workflows require too much manual tracking",
      "Leadership lacks a clear operational view across accounts",
    ],
    whereTimeIsLost: [
      "Manually moving information between systems",
      "Sending repeat reminders for documents or next steps",
      "Checking status across separate tools and inboxes",
      "Reconstructing pipeline or renewal visibility manually",
    ],
    whatCanBeAutomated: [
      "Quote intake and response workflows",
      "Policy follow-up and renewal reminders",
      "Client onboarding and document requests",
      "CRM status updates and management reporting",
    ],
    recommendedWorkflows: [
      "Inquiry-to-quote routing",
      "Renewal follow-up and escalation",
      "Client record updates across systems",
      "Operational reporting dashboards",
    ],
    roadmap: [
      "Stabilize intake and quote-handling workflows",
      "Automate repeat follow-up and renewal communication",
      "Improve CRM and status visibility",
      "Add reporting and exception management layers",
    ],
    expectedOutcomes: [
      "More dependable client communication",
      "Stronger renewal follow-through",
      "Reduced admin burden",
      "Better operating visibility",
    ],
    ctaTitle: "Find the operational friction inside your agency workflow.",
    ctaCopy:
      "RunOnAuto can evaluate intake, renewal, and client follow-up systems to show where automation creates the most leverage first.",
    imageFilename: "industry-financial-services.webp",
  },
  {
    slug: "medical-practices",
    title: "Medical Practices",
    summary:
      "Reduce administrative coordination drag across intake, communication, and internal handoffs while preserving a professional patient experience.",
    commonOperationalProblems: [
      "Front-office communication creates constant interruption",
      "Patient intake and follow-up are repetitive and time-sensitive",
      "Scheduling and document coordination require too much manual effort",
      "Teams lack clean visibility into process status",
    ],
    whereTimeIsLost: [
      "Repeating basic intake questions",
      "Chasing forms, confirmations, or missing information",
      "Routing updates across email, phone, and internal tools",
      "Manually tracking operational follow-through",
    ],
    whatCanBeAutomated: [
      "Inquiry and intake workflows",
      "Patient reminders and next-step communication",
      "Administrative coordination and internal routing",
      "Operational status reporting",
    ],
    recommendedWorkflows: [
      "Front-desk inquiry routing",
      "Pre-visit intake coordination",
      "Document and reminder workflows",
      "Internal escalation and visibility paths",
    ],
    roadmap: [
      "Identify the highest-friction administrative workflows",
      "Automate repeatable intake and reminder steps",
      "Improve internal handoff visibility",
      "Add reporting around operational completion",
    ],
    expectedOutcomes: [
      "Reduced front-office pressure",
      "More consistent patient communication",
      "Less administrative overhead",
      "Stronger workflow visibility",
    ],
    ctaTitle: "Review the administrative workflow that is burdening your practice.",
    ctaCopy:
      "A free automation audit can show where patient-facing and internal coordination steps are consuming time unnecessarily.",
    imageFilename: "industry-healthcare.webp",
  },
  {
    slug: "law-firms",
    title: "Law Firms",
    summary:
      "Modernize intake, matter coordination, and internal operations with automation that supports responsiveness and control.",
    commonOperationalProblems: [
      "Consultation intake lacks consistency",
      "Matter updates and next steps are tracked manually",
      "Document and status follow-up consume legal support time",
      "Operational processes vary too much by person",
    ],
    whereTimeIsLost: [
      "Intake review and scheduling coordination",
      "Repeated client status communication",
      "Manual document requests and routing",
      "Reconstructing visibility into matter progress",
    ],
    whatCanBeAutomated: [
      "Consultation intake and qualification",
      "Client onboarding and matter setup",
      "Document requests and follow-up",
      "Operational reporting and internal status visibility",
    ],
    recommendedWorkflows: [
      "Inquiry-to-consultation flow",
      "Matter intake and onboarding",
      "Client communication tracking",
      "Operational dashboarding for management",
    ],
    roadmap: [
      "Stabilize intake and consultation routing",
      "Automate document and onboarding steps",
      "Improve matter-related status visibility",
      "Expand into reporting and internal workflow control",
    ],
    expectedOutcomes: [
      "A more dependable intake process",
      "Reduced support-team admin burden",
      "Stronger client communication consistency",
      "Better operational control",
    ],
    ctaTitle: "See what intake and matter coordination should look like with stronger systems.",
    ctaCopy:
      "RunOnAuto can identify the repeatable legal operations work that is best suited for structured automation.",
    imageFilename: "industry-legal.webp",
  },
  {
    slug: "contractors",
    title: "Contractors",
    summary:
      "Connect inquiries, estimates, scheduling, and project coordination so growth does not create more operational chaos.",
    commonOperationalProblems: [
      "Leads come in fast but follow-up is inconsistent",
      "Estimate and scheduling coordination create admin overload",
      "Work status and internal communication are fragmented",
      "Owners spend too much time tracking what should already be visible",
    ],
    whereTimeIsLost: [
      "Calling back leads and repeating intake questions",
      "Coordinating scheduling details manually",
      "Updating clients and internal teams one by one",
      "Checking job status across multiple channels",
    ],
    whatCanBeAutomated: [
      "Lead capture and estimate request intake",
      "Follow-up and scheduling communication",
      "Internal routing and status updates",
      "Reporting across jobs and pipeline activity",
    ],
    recommendedWorkflows: [
      "Lead-to-estimate routing",
      "Estimate follow-up sequences",
      "Scheduling and internal handoff workflows",
      "Job-status reporting and alerts",
    ],
    roadmap: [
      "Improve response and intake handling",
      "Automate follow-up and scheduling steps",
      "Strengthen internal job visibility",
      "Expand into reporting and coordination workflows",
    ],
    expectedOutcomes: [
      "Faster response to new work",
      "Less administrative back-and-forth",
      "Better coordination as volume grows",
      "Stronger owner visibility",
    ],
    ctaTitle: "Review the operational bottlenecks slowing your contracting business down.",
    ctaCopy:
      "The free automation audit can pinpoint where inquiries, estimates, scheduling, and project coordination are costing too much time.",
    imageFilename: "industry-contractor.webp",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    summary:
      "Improve lead handling, transaction coordination, and client communication with systems that reduce avoidable friction.",
    commonOperationalProblems: [
      "Lead response is inconsistent during busy periods",
      "Transaction follow-up depends on manual coordination",
      "Client updates are repetitive and time-sensitive",
      "Status visibility is spread across inboxes and spreadsheets",
    ],
    whereTimeIsLost: [
      "Chasing next steps after new inquiries",
      "Managing transaction communication manually",
      "Updating CRM and activity logs after the fact",
      "Rechecking progress across multiple deals",
    ],
    whatCanBeAutomated: [
      "Lead capture and qualification",
      "Showing and transaction follow-up",
      "Client communication sequences",
      "Operational and pipeline reporting",
    ],
    recommendedWorkflows: [
      "Lead routing and response sequences",
      "Transaction milestone reminders",
      "CRM activity synchronization",
      "Executive and team reporting",
    ],
    roadmap: [
      "Tighten response time and intake quality",
      "Automate repeatable transaction communication",
      "Improve CRM and workflow visibility",
      "Expand into reporting and portfolio-level insight",
    ],
    expectedOutcomes: [
      "More dependable client response",
      "Less admin burden around transactions",
      "Stronger deal visibility",
      "A more scalable operating model",
    ],
    ctaTitle: "See what real estate operations look like with stronger automation behind them.",
    ctaCopy:
      "RunOnAuto can assess where lead handling, transaction coordination, and reporting are still depending too heavily on manual effort.",
    imageFilename: "industry-real-estate.webp",
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    summary:
      "Create cleaner client operations across inquiry handling, onboarding, delivery coordination, and reporting.",
    commonOperationalProblems: [
      "New business and service delivery rely on separate manual systems",
      "Client onboarding varies too much from one engagement to another",
      "Internal coordination is hard to see and harder to scale",
      "Leadership lacks clear reporting on process completion",
    ],
    whereTimeIsLost: [
      "Manually moving information between sales and delivery",
      "Repeating onboarding steps from scratch",
      "Following up on approvals, documents, and status updates",
      "Assembling performance visibility manually",
    ],
    whatCanBeAutomated: [
      "Inquiry-to-engagement workflows",
      "Client onboarding and document coordination",
      "Internal task routing and delivery follow-up",
      "Management reporting and exception alerts",
    ],
    recommendedWorkflows: [
      "Lead-to-engagement handoff",
      "Client onboarding sequence",
      "Delivery coordination and internal routing",
      "Executive reporting and operations visibility",
    ],
    roadmap: [
      "Assess handoffs from sales into delivery",
      "Automate onboarding and repeat internal coordination",
      "Improve reporting and management visibility",
      "Expand into broader business process automation",
    ],
    expectedOutcomes: [
      "Cleaner handoffs between teams",
      "More consistent client onboarding",
      "Reduced internal friction",
      "Better operational visibility for leadership",
    ],
    ctaTitle: "Identify the client workflow that should run more like a system.",
    ctaCopy:
      "The free automation audit can show where professional services firms lose time to disconnected handoffs and avoidable manual coordination.",
    imageFilename: "integration-ecosystem.webp",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "lead-response-recovery",
    title: "Lead Response Recovery",
    clientOverview:
      "Placeholder client overview for a growth-stage business with inconsistent inbound response and fragmented pipeline tracking.",
    challenge:
      "The business had strong demand, but inbound inquiries were being handled through a patchwork of inboxes, manual reminders, and inconsistent CRM updates.",
    discovery: [
      "Lead response ownership was unclear",
      "CRM data was incomplete or late",
      "Follow-up depended on manual memory",
      "Leadership had limited visibility into response quality",
    ],
    automationStrategy: [
      "Redesign intake and routing logic",
      "Connect lead sources to CRM automatically",
      "Launch structured follow-up triggers",
      "Improve response visibility for management",
    ],
    implementation: [
      "Mapped the inbound journey and response gaps",
      "Built automated routing and CRM updates",
      "Added follow-up triggers and escalation paths",
      "Prepared reporting views for response oversight",
    ],
    businessOutcomes: [
      "Placeholder for response-time improvement",
      "Placeholder for reduced missed follow-up",
      "Placeholder for cleaner pipeline visibility",
    ],
    technologiesUsed: ["CRM platform", "Automation platform", "Email workflow", "Dashboard reporting"],
    lessonsLearned: [
      "Response consistency matters as much as lead volume",
      "CRM trust improves when updates happen automatically",
      "Visibility should be designed into the workflow, not added later",
    ],
    screenshotFilename: "workflow-lead-to-crm.webp",
    metricPlaceholders: [
      "Average response time",
      "Lead-to-contact completion rate",
      "Pipeline visibility accuracy",
    ],
  },
  {
    slug: "client-onboarding-compression",
    title: "Client Onboarding Compression",
    clientOverview:
      "Placeholder client overview for a service business with document-heavy onboarding and inconsistent handoffs into delivery.",
    challenge:
      "New clients were entering the business successfully, but onboarding required too much repetitive coordination and too many status checks.",
    discovery: [
      "Information was being re-entered across systems",
      "Document collection created delays",
      "Delivery teams lacked clear onboarding visibility",
      "Client communication varied by owner or coordinator",
    ],
    automationStrategy: [
      "Standardize onboarding steps across engagements",
      "Automate document and reminder workflows",
      "Synchronize status updates with internal systems",
      "Build management visibility into completion progress",
    ],
    implementation: [
      "Mapped onboarding events and exception points",
      "Automated repeat communications and document status handling",
      "Connected status updates into internal workflows",
      "Created placeholder reporting for completion visibility",
    ],
    businessOutcomes: [
      "Placeholder for onboarding cycle-time reduction",
      "Placeholder for admin hours saved",
      "Placeholder for service-team visibility improvement",
    ],
    technologiesUsed: ["Microsoft 365", "Forms and documents", "Automation platform", "CRM / operations data"],
    lessonsLearned: [
      "Onboarding friction compounds quickly as volume grows",
      "Document workflows need visibility, not just reminders",
      "Internal handoffs deserve the same design attention as client touchpoints",
    ],
    screenshotFilename: "dashboard-reporting-automation.webp",
    metricPlaceholders: [
      "Onboarding cycle time",
      "Document completion rate",
      "Internal handoff completion visibility",
    ],
  },
  {
    slug: "executive-reporting-modernization",
    title: "Executive Reporting Modernization",
    clientOverview:
      "Placeholder client overview for a business managing growth with fragmented reporting across CRM, spreadsheets, and operational systems.",
    challenge:
      "Leadership had to wait for manually assembled reporting to understand pipeline movement, workflow completion, and delivery performance.",
    discovery: [
      "Source data was spread across disconnected tools",
      "Reporting cadence depended on manual assembly",
      "Important operational trends were discovered too late",
      "Teams lacked a shared view of current performance",
    ],
    automationStrategy: [
      "Define the core decisions the reporting needed to support",
      "Normalize data flow from source systems",
      "Automate recurring summaries and dashboard views",
      "Add visibility into exceptions and bottlenecks",
    ],
    implementation: [
      "Reviewed source systems and data gaps",
      "Automated the flow of recurring reporting inputs",
      "Prepared leadership-friendly reporting views",
      "Created a foundation for future alerting and oversight",
    ],
    businessOutcomes: [
      "Placeholder for faster reporting availability",
      "Placeholder for reduced spreadsheet burden",
      "Placeholder for improved leadership visibility",
    ],
    technologiesUsed: ["CRM platform", "Business intelligence", "Automation platform", "Operational dashboards"],
    lessonsLearned: [
      "Good reporting starts with better operational structure",
      "Visibility should serve decisions, not just presentation",
      "Automation reduces reporting burden only when source systems stay aligned",
    ],
    screenshotFilename: "integration-ecosystem.webp",
    metricPlaceholders: [
      "Report preparation time",
      "Management visibility cadence",
      "Data reliability confidence",
    ],
  },
];

export const consultantExperienceStages = [
  {
    title: "Assistant Entry Point",
    description:
      "Introduce the experience as a guided automation consultant, positioned around business discovery rather than novelty chat.",
  },
  {
    title: "Business Discovery",
    description:
      "Capture company type, operational model, team size, lead flow, client workflow, and core system footprint.",
  },
  {
    title: "Automation Discovery",
    description:
      "Identify repetitive work, delayed response points, reporting pain, handoff failures, and document-heavy processes.",
  },
  {
    title: "Lead Qualification",
    description:
      "Confirm urgency, business fit, existing systems, expected timeline, and readiness for a consulting engagement.",
  },
  {
    title: "Automation Readiness Score",
    description:
      "Present a designed-only scorecard showing operational complexity, automation potential, and near-term opportunity areas.",
  },
  {
    title: "Automation Roadmap",
    description:
      "Summarize recommended priorities, likely solution categories, and the order in which RunOnAuto would approach implementation.",
  },
  {
    title: "CRM Handoff",
    description:
      "Prepare structured notes, contact details, and discovery outputs so a real consulting follow-up can begin with context intact.",
  },
  {
    title: "Meeting Booking",
    description:
      "Offer a polished handoff into the free automation audit or strategy call without forcing users to restart the conversation elsewhere.",
  },
];

export const readinessMetrics = [
  "Automation Readiness",
  "Business Size",
  "Operational Complexity",
  "Automation Potential",
  "Estimated Hours Saved",
  "Estimated Annual Savings",
  "Recommended Solutions",
  "Priority",
  "Roadmap",
];
