import type { ResourceCategory, ResourceItem } from "@/types/domain";

export const RESOURCE_CATEGORIES: ("All" | ResourceCategory)[] = [
  "All",
  "Articles",
  "Tutorials",
  "Automation Guides",
  "Product Updates",
];

export const RESOURCES: ResourceItem[] = [
  {
    slug: "designing-human-in-the-loop-ai-workflows",
    title: "Designing Human-in-the-Loop AI Workflows for Enterprise Operations",
    excerpt:
      "A practical framework for combining deterministic routing, simulated dry runs, and explicit approval checkpoints before automating critical tasks.",
    category: "Automation Guides",
    readingTime: "6 min read",
    publishedAt: "2026-11-18",
    author: "NEXORA Editorial (Concept)",
    featured: true,
    content: [
      {
        heading: "Why pure autonomy fails in real operations",
        body: [
          "Most enterprise teams do not fail at automation because models cannot summarize text. They fail because operational workflows touch permissions, nuance, edge cases, and customer trust.",
          "An intelligent platform treats automation as a spectrum: deterministic steps run predictably, probabilistic steps propose structured options, and human reviewers own high-impact commitments.",
        ],
      },
      {
        heading: "Separate simulation from side effects",
        body: [
          "Before connecting live third-party tools, teams should inspect how a workflow behaves across representative payloads. Deterministic dry runs surface routing gaps and schema mismatches without sending a single external email or webhook.",
          "Inside NEXORA AI, every workflow canvas node logs its simulated output preview so operators can verify behavior step by step.",
        ],
      },
      {
        heading: "Establish explicit escalation gates",
        body: [
          "Define confidence bands and policy rules directly inside condition nodes. Whenever ambiguity rises, route the record into a structured review packet with context attached instead of guessing.",
        ],
      },
    ],
    keyTakeaways: [
      "Keep deterministic rules and AI classification visibly separated.",
      "Always run local simulations before enabling external side effects.",
      "Log step-level decisions so reviewers can audit outcomes quickly.",
    ],
  },
  {
    slug: "building-your-first-visual-workflow",
    title: "Tutorial: Modeling a Ticket Triage Pipeline in the Workflow Builder",
    excerpt:
      "Walk through triggers, data normalization, AI classification nodes, conditions, and safe local simulation inside NEXORA AI.",
    category: "Tutorials",
    readingTime: "5 min read",
    publishedAt: "2026-11-04",
    author: "Product Engineering (Concept)",
    content: [
      {
        heading: "Start with a clear trigger contract",
        body: [
          "Begin by dropping a Trigger node onto the canvas and describing the expected event shape. Clear names like 'Incoming Support Ticket' make downstream reviews effortless.",
        ],
      },
      {
        heading: "Add AI processing between clean boundaries",
        body: [
          "Place a Data Input node ahead of AI Processing to normalize fields. This reduces prompt noise and keeps outputs consistent when comparing simulation runs.",
        ],
      },
      {
        heading: "Test using deterministic simulation",
        body: [
          "Click 'Run Simulation' in the builder toolbar to traverse your graph in topological order. Each node highlights sequentially and writes a repeatable step log you can inspect.",
        ],
      },
    ],
    keyTakeaways: [
      "Normalize inputs before passing payloads into AI processing nodes.",
      "Use Condition nodes to keep escalation paths explicit.",
      "Save workflow definitions frequently inside your workspace.",
    ],
  },
  {
    slug: "workspace-security-with-row-level-security",
    title: "Multi-Tenant Security Patterns with Supabase Row Level Security",
    excerpt:
      "How NEXORA AI isolates workflows, agents, and execution logs per workspace using PostgreSQL RLS policies and server-side checks.",
    category: "Articles",
    readingTime: "7 min read",
    publishedAt: "2026-10-22",
    author: "Architecture Team (Concept)",
    content: [
      {
        heading: "Never trust client-supplied workspace IDs",
        body: [
          "Application UIs pass IDs for routing, but authorization belongs in the database and server layer. PostgreSQL Row Level Security guarantees that even a crafted request cannot read or mutate records outside a user's memberships.",
        ],
      },
      {
        heading: "Avoid policy recursion with security-definer helpers",
        body: [
          "Checking workspace_members inside policies on workspace_members can trigger infinite recursion. Wrapping membership lookups inside carefully scoped security-definer SQL helpers keeps policies fast and readable.",
        ],
      },
      {
        heading: "Protect secrets and private submissions",
        body: [
          "Service-role credentials remain strictly server-only, and public tables like contact_submissions permit inserts while withholding SELECT policies from anonymous and standard authenticated roles.",
        ],
      },
    ],
    keyTakeaways: [
      "Scope every tenant-owned table to workspace_id with active RLS.",
      "Use role helpers for owner/admin/member action gating.",
      "Keep service-role keys strictly out of client bundles.",
    ],
  },
  {
    slug: "orchestrating-multi-agent-workspaces",
    title: "Coordinating Specialized AI Agents Without Operational Chaos",
    excerpt:
      "Why focused single-responsibility agents outperform monolithic assistants across support, operations, and research teams.",
    category: "Articles",
    readingTime: "4 min read",
    publishedAt: "2026-10-09",
    author: "NEXORA Editorial (Concept)",
    content: [
      {
        heading: "Specialization improves predictability",
        body: [
          "A single general-purpose assistant quickly becomes hard to govern. Splitting responsibilities into Support, Operations, and Research profiles makes capabilities, thresholds, and review ownership unmistakable.",
        ],
      },
      {
        heading: "Track agent activity as first-class records",
        body: [
          "Every simulated action writes a structured event message with timestamp and status badge—helping leads understand what ran without digging through raw console output.",
        ],
      },
    ],
    keyTakeaways: [
      "Give each agent a narrow mission and clear escalation threshold.",
      "Provide simple enable/disable controls for rapid governance.",
    ],
  },
  {
    slug: "nexora-concept-release-notes-v1",
    title: "Product Update: Visual Canvas, Deterministic Simulator & Dark Design System",
    excerpt:
      "An illustrative release overview covering the initial NEXORA AI concept platform architecture and interactive sandbox capabilities.",
    category: "Product Updates",
    readingTime: "3 min read",
    publishedAt: "2026-12-01",
    author: "NEXORA Product (Concept)",
    content: [
      {
        heading: "Introducing the unified concept platform",
        body: [
          "NEXORA AI v1.0 pairs a cinematic marketing site with a functional workspace dashboard, visual React Flow workflow builder, deterministic simulation engine, and Supabase PostgreSQL schema.",
        ],
      },
      {
        heading: "Honest demo labeling throughout",
        body: [
          "All metrics, agent activity records, and example integrations are transparently marked as simulated until connected to live credentials.",
        ],
      },
    ],
    keyTakeaways: [
      "Interactive workflow builder supports six node types.",
      "Full Supabase migrations and RLS policies included.",
    ],
  },
  {
    slug: "evaluating-automation-readiness-checklist",
    title: "Automation Readiness Checklist: 5 Questions Before Connecting Tools",
    excerpt:
      "Before integrating CRMs, email, or billing APIs, validate ownership, rollback steps, and structured data boundaries.",
    category: "Automation Guides",
    readingTime: "5 min read",
    publishedAt: "2026-09-26",
    author: "Operations Advisory (Concept)",
    content: [
      {
        heading: "Define failure ownership upfront",
        body: [
          "Every automated process needs a named owner, a clear fallback queue, and a fast pause switch. Document who reviews exceptions before moving beyond simulation mode.",
        ],
      },
      {
        heading: "Validate minimum data access",
        body: [
          "Grant each integration the smallest permission scope required for its task. Avoid sharing workspace-wide admin credentials when scoped read access is sufficient.",
        ],
      },
    ],
    keyTakeaways: [
      "Assign an operational owner to every active workflow.",
      "Test failure paths and missing fields during simulation.",
    ],
  },
];

export function getResourceBySlug(slug: string): ResourceItem | undefined {
  return RESOURCES.find((r) => r.slug === slug);
}
