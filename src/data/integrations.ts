import type { IntegrationItem } from "@/types/domain";

export const INTEGRATIONS_CATALOG: IntegrationItem[] = [
  {
    id: "int-slack",
    provider: "slack",
    name: "Slack",
    category: "Communication",
    description:
      "Illustrative connector pattern for posting escalation previews and workflow alerts into team channels.",
    exampleUseCases: [
      "Route high-priority ticket summaries",
      "Post weekly operations digests",
    ],
    status: "not_connected",
    badge: "Example Only",
    monogram: "SL",
  },
  {
    id: "int-google-sheets",
    provider: "google-sheets",
    name: "Google Sheets",
    category: "Data",
    description:
      "Illustrative tabular sync pattern for reading intake rows and exporting structured simulation logs.",
    exampleUseCases: [
      "Read sample intake queues",
      "Export normalized workflow results",
    ],
    status: "not_connected",
    badge: "Example Only",
    monogram: "GS",
  },
  {
    id: "int-gmail",
    provider: "gmail",
    name: "Gmail",
    category: "Email",
    description:
      "Illustrative inbound message parser and draft-reply preview workflow (no emails are read or sent).",
    exampleUseCases: [
      "Classify inbound support threads",
      "Stage draft replies for human review",
    ],
    status: "not_connected",
    badge: "Example Only",
    monogram: "GM",
  },
  {
    id: "int-notion",
    provider: "notion",
    name: "Notion",
    category: "Knowledge",
    description:
      "Concept connector for indexing SOP pages and publishing structured meeting or research briefs.",
    exampleUseCases: [
      "Flag outdated runbook pages",
      "Draft project brief templates",
    ],
    status: "coming_soon",
    badge: "Coming Soon",
    monogram: "NO",
  },
  {
    id: "int-hubspot",
    provider: "hubspot",
    name: "HubSpot",
    category: "CRM",
    description:
      "Planned CRM pattern for account hygiene checks and onboarding handoff packet generation.",
    exampleUseCases: [
      "Validate required deal handoff fields",
      "Summarize pre-renewal checklists",
    ],
    status: "coming_soon",
    badge: "Coming Soon",
    monogram: "HS",
  },
  {
    id: "int-salesforce",
    provider: "salesforce",
    name: "Salesforce",
    category: "CRM",
    description:
      "Planned enterprise CRM pattern supporting role-scoped record enrichment and escalation previews.",
    exampleUseCases: [
      "Audit duplicate account metadata",
      "Trigger executive review packets",
    ],
    status: "coming_soon",
    badge: "Coming Soon",
    monogram: "SF",
  },
  {
    id: "int-stripe",
    provider: "stripe",
    name: "Stripe",
    category: "Billing",
    description:
      "Illustrative billing event pattern for triaging invoice questions and failed-payment review queues.",
    exampleUseCases: [
      "Route billing exception alerts",
      "Prepare account review notes",
    ],
    status: "not_connected",
    badge: "Example Only",
    monogram: "ST",
  },
];
