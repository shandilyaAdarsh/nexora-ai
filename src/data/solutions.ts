import type { SolutionItem } from "@/types/domain";

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: "saas",
    industry: "SaaS",
    headline: "Keep onboarding, support, and product signals aligned.",
    summary:
      "Connect product milestones, account notes, and internal escalation workflows in one calm orchestration layer.",
    problem:
      "Growing SaaS teams often duplicate context across ticketing queues, docs, and spreadsheets—creating slow handoffs and unclear ownership.",
    proposedWorkflow: [
      "Capture onboarding or ticket events through structured triggers",
      "Normalize account tier and recent activity context",
      "Route decisions through threshold-based AI triage rules",
      "Surface review-ready summaries for product and support owners",
    ],
    exampleAutomation: {
      trigger: "New high-priority onboarding ticket (simulated)",
      process: "Enrich tier metadata, classify urgency, draft checklist",
      outcome: "Structured escalation packet ready for human approval",
    },
    benefits: [
      "Consistent handoff context across teams",
      "Clear human-in-the-loop approval checkpoints",
      "Traceable local simulation logs before rollout",
      "Modular workflows adaptable as processes evolve",
    ],
    relevantAgentSlugs: [
      "customer-support-agent",
      "revops-coordinator-agent",
      "knowledge-curator-agent",
    ],
    accent: "violet",
  },
  {
    slug: "e-commerce",
    industry: "E-commerce",
    headline: "Coordinate exceptions, order inquiries, and inventory signals.",
    summary:
      "Model faster response workflows for fulfillment delays, return triage, and merchandising launch checks.",
    problem:
      "Peak demand turns minor shipping exceptions or catalog gaps into hundreds of repetitive inquiries scattered across channels.",
    proposedWorkflow: [
      "Detect simulated exception events from order feeds",
      "Group affected orders by cause and urgency band",
      "Prepare customer update drafts for support approval",
      "Log resolution summaries back to operational views",
    ],
    exampleAutomation: {
      trigger: "Fulfillment delay threshold crossed (simulated)",
      process: "Cluster impacted order types and draft status notice",
      outcome: "Reviewable communication batch for support leads",
    },
    benefits: [
      "Less manual sorting during demand spikes",
      "Unified visibility across fulfillment and support",
      "Repeatable launch QA before seasonal campaigns",
      "Zero unreviewed external actions by default",
    ],
    relevantAgentSlugs: [
      "operations-agent",
      "customer-support-agent",
      "campaign-ops-agent",
    ],
    accent: "cyan",
  },
  {
    slug: "financial-operations",
    industry: "Financial Operations",
    headline: "Bring audit-friendly structure to approvals and reviews.",
    summary:
      "Standardize exception reviews, variance notes, and document completeness checks with strict permission boundaries.",
    problem:
      "Finance operations teams rely heavily on manual reconciliation notes and scattered sign-offs where missing evidence stalls close cycles.",
    proposedWorkflow: [
      "Ingest structured review checklist items",
      "Check supporting documentation completeness locally",
      "Flag threshold variances for controller inspection",
      "Export clean, timestamped approval logs",
    ],
    exampleAutomation: {
      trigger: "Monthly close variance check (simulated)",
      process: "Validate required attachments and classify anomalies",
      outcome: "Structured review queue with audit trail metadata",
    },
    benefits: [
      "Role-aware access boundaries across workspaces",
      "Clear distinction between draft and approved states",
      "Consistent exception formatting every cycle",
      "Reduced manual copy-paste during reviews",
    ],
    relevantAgentSlugs: [
      "operations-agent",
      "research-agent",
      "knowledge-curator-agent",
    ],
    accent: "violet",
  },
  {
    slug: "customer-support",
    industry: "Customer Support",
    headline: "Accelerate triage while keeping humans in control.",
    summary:
      "Turn raw incoming messages into categorized, prioritized, and summarized briefs ready for fast team decisions.",
    problem:
      "Agents spend significant time deciphering long threads, locating relevant runbooks, and routing misclassified tickets.",
    proposedWorkflow: [
      "Classify topic and sentiment from incoming text",
      "Match against internal SOP guidelines",
      "Escalate high-risk topics to specialist queues",
      "Generate editable response drafts for approval",
    ],
    exampleAutomation: {
      trigger: "Inbound multi-message support thread (simulated)",
      process: "Summarize thread, tag category, evaluate urgency",
      outcome: "One-glance triage card with editable draft reply",
    },
    benefits: [
      "Faster context loading on complex tickets",
      "Predictable escalation rules for sensitive issues",
      "Consistent tone across shift handoffs",
      "Transparent simulation testing before activation",
    ],
    relevantAgentSlugs: ["customer-support-agent", "knowledge-curator-agent"],
    accent: "cyan",
  },
  {
    slug: "professional-services",
    industry: "Professional Services",
    headline: "Organize research briefs, deliverables, and client handoffs.",
    summary:
      "Help advisory, legal-ops, and agency teams convert fragmented project notes into structured execution workflows.",
    problem:
      "Project teams juggle discovery notes, review drafts, and status summaries across multiple documents with limited standardization.",
    proposedWorkflow: [
      "Collect structured intake briefs and constraints",
      "Synthesize themes and open verification items",
      "Build reusable deliverable QA checklists",
      "Produce weekly stakeholder status outlines",
    ],
    exampleAutomation: {
      trigger: "New project brief uploaded (simulated)",
      process: "Extract milestones, risks, and missing inputs",
      outcome: "Ready-to-review discovery brief outline",
    },
    benefits: [
      "Repeatable quality across client engagements",
      "Less time formatting recurring status memos",
      "Clear traceability of open assumptions",
      "Protected workspace separation per team",
    ],
    relevantAgentSlugs: [
      "research-agent",
      "campaign-ops-agent",
      "knowledge-curator-agent",
    ],
    accent: "violet",
  },
  {
    slug: "internal-operations",
    industry: "Internal Business Operations",
    headline: "Unify cross-functional approvals without brittle scripts.",
    summary:
      "Replace ad-hoc spreadsheet trackers and manual follow-ups with visual, inspectable operational workflows.",
    problem:
      "Internal ops teams stitch together forms, emails, and manual trackers that break silently whenever owners or requirements change.",
    proposedWorkflow: [
      "Model intake and approval steps on a visual canvas",
      "Validate inputs before downstream routing",
      "Track simulated runs and step-level durations",
      "Iterate safely without affecting live systems",
    ],
    exampleAutomation: {
      trigger: "Internal vendor intake request (simulated)",
      process: "Validate required policy fields and route review",
      outcome: "Trackable approval summary logged to workspace",
    },
    benefits: [
      "Visual clarity anyone on the team can inspect",
      "Fewer forgotten handoffs across departments",
      "Safe sandbox testing prior to real integrations",
      "Single workspace governance model",
    ],
    relevantAgentSlugs: [
      "operations-agent",
      "revops-coordinator-agent",
      "knowledge-curator-agent",
    ],
    accent: "cyan",
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
