import type { AgentProfile } from "@/types/domain";

export const AGENT_PROFILES: AgentProfile[] = [
  {
    slug: "customer-support-agent",
    name: "Customer Support Agent",
    shortName: "Support Agent",
    role: "Ticket triage & grounded response drafting",
    category: "customer-support",
    categoryLabel: "Customer Support",
    description:
      "Classifies incoming requests, detects urgency signals, and prepares structured draft replies for human review.",
    longDescription:
      "Designed as a human-in-the-loop operational assistant, the Customer Support Agent models how NEXORA AI routes multi-channel inquiries without auto-sending unreviewed messages. In this concept demo, all classification and drafting steps run deterministically in the browser.",
    demoStatus: "Simulation Ready",
    responsibilities: [
      "Categorize tickets by topic, product area, and urgency",
      "Draft concise reply templates aligned to internal tone guidelines",
      "Flag billing, security, or escalation keywords for specialists",
      "Summarize long ticket threads into structured handoff notes",
    ],
    capabilities: [
      "Intent Classification",
      "Priority Scoring",
      "Thread Summarization",
      "Human-in-the-Loop Escalation",
    ],
    workflowExample: {
      title: "Inbound Request Triage Simulation",
      steps: [
        "Receive mock webhook ticket payload",
        "Normalize sender tier and message metadata",
        "Score urgency and detect intent category locally",
        "Prepare escalation summary or draft response preview",
      ],
    },
    sampleInput: `{
  "ticket_id": "SIM-4082",
  "channel": "email",
  "subject": "Unable to invite second member to workspace",
  "body": "We upgraded our sandbox workspace and the invite link returns a permission warning."
}`,
    sampleOutput: `{
  "mode": "LOCAL_SIMULATION",
  "category": "Access & Permissions",
  "priority": "high",
  "suggested_owner": "Platform Support Queue",
  "draft_reply": "Thanks for flagging this permission warning. Please confirm the invited user's role assignment while we review workspace membership rules."
}`,
    simulationLogs: [
      "Loaded mock ticket payload SIM-4082 (no external API called).",
      "Extracted key entities: workspace, invite link, permission warning.",
      "Assigned simulated priority score 0.84 -> high.",
      "Generated draft response template awaiting operator approval.",
    ],
    iconName: "Headphones",
    accent: "violet",
  },
  {
    slug: "operations-agent",
    name: "Operations Agent",
    shortName: "Operations Agent",
    role: "Queue monitoring & workflow coordination",
    category: "operations",
    categoryLabel: "Operations",
    description:
      "Tracks illustrative process queues, highlights bottleneck thresholds, and proposes workflow routing adjustments.",
    longDescription:
      "The Operations Agent demonstrates continuous operational awareness across fragmented internal processes. It evaluates mock cycle times, flags anomalies, and produces actionable handoff briefs before SLA thresholds are breached.",
    demoStatus: "Simulation Ready",
    responsibilities: [
      "Monitor simulated pipeline throughput and queue depth",
      "Surface bottlenecks when cycle times exceed target bands",
      "Assemble daily exception checklists for operations leads",
      "Recommend load balancing across internal team queues",
    ],
    capabilities: [
      "Anomaly Detection",
      "Threshold Routing",
      "Exception Summaries",
      "Cross-System Synthesis",
    ],
    workflowExample: {
      title: "Queue Bottleneck Review",
      steps: [
        "Ingest illustrative queue telemetry snapshot",
        "Compare cycle time against baseline threshold",
        "Identify stalled stages and likely handoff gap",
        "Generate executive exception summary card",
      ],
    },
    sampleInput: `{
  "window": "last_24h_simulated",
  "queue": "vendor-onboarding",
  "open_items": 19,
  "avg_wait_hours": 14.2,
  "threshold_hours": 8.0
}`,
    sampleOutput: `{
  "mode": "LOCAL_SIMULATION",
  "status": "threshold_exceeded",
  "delta_hours": 6.2,
  "recommendation": "Split compliance review into parallel checklist path and notify queue owner.",
  "preview_action": "Draft escalation notice (not sent)"
}`,
    simulationLogs: [
      "Parsed illustrative telemetry snapshot for vendor-onboarding.",
      "Detected cycle time variance (+6.2h above 8.0h threshold).",
      "Evaluated parallelization rule across 3 review stages.",
      "Output structured exception brief to simulation console.",
    ],
    iconName: "Workflow",
    accent: "cyan",
  },
  {
    slug: "research-agent",
    name: "Research Agent",
    shortName: "Research Agent",
    role: "Structured synthesis & brief preparation",
    category: "research",
    categoryLabel: "Research",
    description:
      "Transforms unstructured notes, documents, and internal briefs into structured comparisons with clear attribution placeholders.",
    longDescription:
      "Built for strategy, product, and analyst teams, the Research Agent showcases how NEXORA AI organizes fragmented documents into decision-ready summaries while preserving transparent evidence boundaries.",
    demoStatus: "Simulation Ready",
    responsibilities: [
      "Distill long internal documents into concise executive memos",
      "Build structured comparison matrices from uploaded briefs",
      "Highlight missing evidence or conflicting assumptions",
      "Tag every synthesized bullet with source references",
    ],
    capabilities: [
      "Document Synthesis",
      "Comparison Structuring",
      "Assumption Auditing",
      "Citation Tagging",
    ],
    workflowExample: {
      title: "Brief-to-Memo Synthesis",
      steps: [
        "Load sample document collection metadata",
        "Extract themes, constraints, and open questions",
        "Assemble structured decision memo outline",
        "Attach placeholder reference markers for verification",
      ],
    },
    sampleInput: `{
  "topic": "Regional Fulfillment Process Review",
  "documents": ["ops_notes_q1.md", "handoff_audit.pdf"],
  "output_format": "executive_brief"
}`,
    sampleOutput: `{
  "mode": "LOCAL_SIMULATION",
  "headline": "3 key process delays identified across mock fulfillment docs",
  "themes": ["Manual handoff confirmations", "Duplicate CSV exports", "Inconsistent escalation tagging"],
  "open_questions": ["Confirm target SLA per region", "Assign system-of-record owner"]
}`,
    simulationLogs: [
      "Indexed 2 mock document references locally.",
      "Grouped findings into 3 recurring operational themes.",
      "Flagged 2 open verification questions for human analyst.",
      "Completed structured brief preview.",
    ],
    iconName: "SearchCheck",
    accent: "emerald",
  },
  {
    slug: "campaign-ops-agent",
    name: "Campaign Ops Agent",
    shortName: "Campaign Ops",
    role: "Content QA & launch readiness checks",
    category: "marketing",
    categoryLabel: "Marketing",
    description:
      "Audits campaign checklists, messaging consistency, and asset readiness before cross-channel launches.",
    longDescription:
      "The Campaign Ops Agent illustrates structured pre-flight quality assurance for marketing teams—checking links, naming conventions, UTM templates, and copy alignment inside one repeatable workflow.",
    demoStatus: "Simulation Ready",
    responsibilities: [
      "Validate campaign briefs against brand voice checklists",
      "Verify structured UTM and asset naming conventions",
      "Prepare launch-day sign-off summaries for stakeholders",
      "Flag overdue dependencies across design and copy teams",
    ],
    capabilities: [
      "Checklist Validation",
      "Tone Consistency",
      "Asset Readiness",
      "Launch Brief Generation",
    ],
    workflowExample: {
      title: "Launch Pre-Flight QA",
      steps: [
        "Read simulated campaign metadata bundle",
        "Validate required fields and link formatting",
        "Score readiness across copy, creative, and tracking",
        "Output go/no-go review checklist",
      ],
    },
    sampleInput: `{
  "campaign": "Q2 Product Update (Concept)",
  "assets_ready": 5,
  "assets_required": 6,
  "tracking_tagged": true
}`,
    sampleOutput: `{
  "mode": "LOCAL_SIMULATION",
  "readiness_state": "review_required",
  "missing_items": ["Mobile hero variant confirmation"],
  "next_step": "Hold scheduling until creative sign-off is logged."
}`,
    simulationLogs: [
      "Checked simulated campaign bundle metadata.",
      "Confirmed tracking tags present across draft links.",
      "Detected 1 pending asset item before release readiness.",
      "Generated launch sign-off checklist preview.",
    ],
    iconName: "Sparkles",
    accent: "violet",
  },
  {
    slug: "knowledge-curator-agent",
    name: "Knowledge Curator Agent",
    shortName: "Knowledge Curator",
    role: "SOP maintenance & documentation hygiene",
    category: "productivity",
    categoryLabel: "Productivity",
    description:
      "Spots stale internal runbooks, proposes structured updates, and keeps operational playbooks navigable.",
    longDescription:
      "As teams scale, internal documentation drifts out of sync with real workflows. This concept agent demonstrates automated hygiene audits that surface outdated sections for owners to confirm.",
    demoStatus: "Preview Only",
    responsibilities: [
      "Audit simulated wiki articles for review-date drift",
      "Group overlapping SOP drafts into consolidation proposals",
      "Draft change logs after workflow modifications",
      "Summarize weekly documentation coverage gaps",
    ],
    capabilities: [
      "Staleness Detection",
      "Taxonomy Tagging",
      "Change Log Drafting",
      "Duplicate Identification",
    ],
    workflowExample: {
      title: "SOP Hygiene Audit",
      steps: [
        "Scan mock workspace documentation index",
        "Identify pages past 90-day review window",
        "Assign owner review prompts locally",
        "Produce prioritized cleanup list",
      ],
    },
    sampleInput: `{
  "workspace_docs": 42,
  "stale_after_days": 90,
  "format": "digest"
}`,
    sampleOutput: `{
  "mode": "LOCAL_SIMULATION",
  "flagged_pages": 5,
  "priority_doc": "Incident Escalation Runbook v1.4",
  "suggested_action": "Request owner confirmation before archiving duplicate notes."
}`,
    simulationLogs: [
      "Loaded mock index of 42 internal pages.",
      "Identified 5 illustrative pages exceeding 90-day review interval.",
      "Prepared owner-assigned review summary.",
    ],
    iconName: "FileText",
    accent: "cyan",
  },
  {
    slug: "revops-coordinator-agent",
    name: "RevOps Coordinator Agent",
    shortName: "RevOps Coordinator",
    role: "Account handoff & data hygiene modeling",
    category: "operations",
    categoryLabel: "Operations",
    description:
      "Models structured CRM hygiene checks, duplicate detection previews, and onboarding handoff briefs.",
    longDescription:
      "Created as an illustrative revenue-operations concept, this agent highlights how disconnected CRM and delivery notes can be consolidated into a clean onboarding packet without direct third-party write access.",
    demoStatus: "Preview Only",
    responsibilities: [
      "Check simulated account records for missing required fields",
      "Assemble structured sales-to-onboarding handoff packets",
      "Flag duplicate domain entries for manual deduplication",
      "Track renewal prep checklist completeness",
    ],
    capabilities: [
      "Schema Hygiene",
      "Handoff Packaging",
      "Field Validation",
      "Checklist Tracking",
    ],
    workflowExample: {
      title: "Account Handoff Packet Builder",
      steps: [
        "Read sample account profile fields",
        "Check completeness against onboarding template",
        "Flag missing stakeholder or timeline entries",
        "Render handoff packet preview",
      ],
    },
    sampleInput: `{
  "account": "Example Org (Simulated)",
  "tier": "Growth Concept",
  "has_technical_contact": true,
  "has_kickoff_date": false
}`,
    sampleOutput: `{
  "mode": "LOCAL_SIMULATION",
  "packet_status": "incomplete",
  "missing_fields": ["kickoff_date"],
  "note": "No CRM write performed; preview generated locally."
}`,
    simulationLogs: [
      "Validated sample account record against onboarding schema.",
      "Detected missing optional field: kickoff_date.",
      "Generated draft handoff packet preview.",
    ],
    iconName: "Layers",
    accent: "emerald",
  },
];

export const AGENT_CATEGORIES = [
  { value: "all", label: "All Categories" },
  { value: "operations", label: "Operations" },
  { value: "customer-support", label: "Customer Support" },
  { value: "research", label: "Research" },
  { value: "marketing", label: "Marketing" },
  { value: "productivity", label: "Productivity" },
] as const;

export function getAgentBySlug(slug: string): AgentProfile | undefined {
  return AGENT_PROFILES.find((a) => a.slug === slug);
}
