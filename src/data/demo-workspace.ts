import type {
  AgentActivityRecord,
  WorkflowDefinition,
  WorkflowRecord,
  WorkspaceAgentRecord,
} from "@/types/domain";

export const DEMO_WORKSPACE_ID = "00000000-0000-4000-8000-00000000d300";

export const DEFAULT_STARTER_DEFINITION: WorkflowDefinition = {
  nodes: [
    {
      id: "node-1",
      type: "trigger",
      position: { x: 40, y: 150 },
      data: {
        label: "Incoming Event",
        subtitle: "Webhook trigger (sim)",
        description: "Starts the simulated workflow with a sample JSON payload.",
        nodeKind: "trigger",
      },
    },
    {
      id: "node-2",
      type: "data-input",
      position: { x: 290, y: 150 },
      data: {
        label: "Enrich Context",
        subtitle: "Normalize payload",
        description: "Extracts key metadata fields and checks schema completeness.",
        nodeKind: "data-input",
      },
    },
    {
      id: "node-3",
      type: "ai-processing",
      position: { x: 540, y: 150 },
      data: {
        label: "AI Evaluation",
        subtitle: "Local simulation step",
        description: "Produces a deterministic category & confidence preview.",
        nodeKind: "ai-processing",
      },
    },
    {
      id: "node-4",
      type: "output",
      position: { x: 790, y: 150 },
      data: {
        label: "Execution Output",
        subtitle: "Record simulation log",
        description: "Stores the simulated result without external side effects.",
        nodeKind: "output",
      },
    },
  ],
  edges: [
    { id: "e-1-2", source: "node-1", target: "node-2", animated: true },
    { id: "e-2-3", source: "node-2", target: "node-3", animated: true },
    { id: "e-3-4", source: "node-3", target: "node-4", animated: true },
  ],
};

export const INITIAL_DEMO_WORKFLOWS: WorkflowRecord[] = [
  {
    id: "wf-support-triage",
    workspace_id: DEMO_WORKSPACE_ID,
    name: "Support Ticket Triage",
    description:
      "Simulated workflow that classifies incoming inquiries, scores priority, and stages an escalation summary.",
    status: "active",
    is_simulated: true,
    created_by: "demo-user",
    last_run_at: "2026-12-24T14:20:00Z",
    created_at: "2026-12-10T09:00:00Z",
    updated_at: "2026-12-24T14:20:00Z",
    definition: {
      nodes: [
        {
          id: "n1",
          type: "trigger",
          position: { x: 40, y: 160 },
          data: {
            label: "Incoming Ticket",
            subtitle: "Webhook trigger (sim)",
            description: "Captures a mock support payload with subject and message.",
            nodeKind: "trigger",
          },
        },
        {
          id: "n2",
          type: "data-input",
          position: { x: 280, y: 160 },
          data: {
            label: "Normalize Context",
            subtitle: "Metadata enrichment",
            description: "Loads illustrative account tier and recent thread count.",
            nodeKind: "data-input",
          },
        },
        {
          id: "n3",
          type: "ai-processing",
          position: { x: 520, y: 160 },
          data: {
            label: "Intent Classifier",
            subtitle: "Simulated AI model",
            description: "Assigns category and urgency score deterministically.",
            nodeKind: "ai-processing",
          },
        },
        {
          id: "n4",
          type: "condition",
          position: { x: 760, y: 160 },
          data: {
            label: "Priority >= High?",
            subtitle: "Routing threshold",
            description: "Directs urgent issues to escalation preview path.",
            nodeKind: "condition",
          },
        },
        {
          id: "n5",
          type: "action",
          position: { x: 1000, y: 75 },
          data: {
            label: "Stage Escalation Alert",
            subtitle: "Slack preview only",
            description: "Prepares a formatted alert draft without sending.",
            nodeKind: "action",
          },
        },
        {
          id: "n6",
          type: "output",
          position: { x: 1000, y: 245 },
          data: {
            label: "Save Triage Record",
            subtitle: "Execution log",
            description: "Persists the simulated decision for audit inspection.",
            nodeKind: "output",
          },
        },
      ],
      edges: [
        { id: "e1-2", source: "n1", target: "n2", animated: true },
        { id: "e2-3", source: "n2", target: "n3", animated: true },
        { id: "e3-4", source: "n3", target: "n4", animated: true },
        { id: "e4-5", source: "n4", target: "n5", label: "Yes", animated: true },
        { id: "e4-6", source: "n4", target: "n6", label: "Log", animated: true },
      ],
    },
  },
  {
    id: "wf-ops-digest",
    workspace_id: DEMO_WORKSPACE_ID,
    name: "Weekly Operations Digest",
    description:
      "Aggregates illustrative queue latency figures and prepares an executive brief preview every Monday.",
    status: "active",
    is_simulated: true,
    created_by: "demo-user",
    last_run_at: "2026-12-23T08:00:00Z",
    created_at: "2026-12-08T11:30:00Z",
    updated_at: "2026-12-23T08:00:00Z",
    definition: {
      nodes: [
        {
          id: "o1",
          type: "trigger",
          position: { x: 60, y: 150 },
          data: {
            label: "Monday 08:00",
            subtitle: "Schedule trigger (sim)",
            description: "Triggers the weekly digest simulation.",
            nodeKind: "trigger",
          },
        },
        {
          id: "o2",
          type: "data-input",
          position: { x: 310, y: 150 },
          data: {
            label: "Aggregate Queue KPIs",
            subtitle: "Demo dataset read",
            description: "Pulls illustrative queue throughput metrics.",
            nodeKind: "data-input",
          },
        },
        {
          id: "o3",
          type: "ai-processing",
          position: { x: 560, y: 150 },
          data: {
            label: "Summarize Variance",
            subtitle: "Simulated briefing",
            description: "Drafts key deltas and follow-up review items.",
            nodeKind: "ai-processing",
          },
        },
        {
          id: "o4",
          type: "output",
          position: { x: 810, y: 150 },
          data: {
            label: "Publish Brief Preview",
            subtitle: "Workspace artifact",
            description: "Renders the weekly summary inside NEXORA.",
            nodeKind: "output",
          },
        },
      ],
      edges: [
        { id: "eo1-2", source: "o1", target: "o2", animated: true },
        { id: "eo2-3", source: "o2", target: "o3", animated: true },
        { id: "eo3-4", source: "o3", target: "o4", animated: true },
      ],
    },
  },
  {
    id: "wf-campaign-qa",
    workspace_id: DEMO_WORKSPACE_ID,
    name: "Campaign Launch Readiness",
    description:
      "Checks mock campaign tracking tags, asset completion, and approval sign-off before scheduling.",
    status: "draft",
    is_simulated: true,
    created_by: "demo-user",
    last_run_at: null,
    created_at: "2026-12-18T16:15:00Z",
    updated_at: "2026-12-18T16:15:00Z",
    definition: DEFAULT_STARTER_DEFINITION,
  },
];

export const INITIAL_DEMO_AGENTS: WorkspaceAgentRecord[] = [
  {
    id: "ag-support",
    workspace_id: DEMO_WORKSPACE_ID,
    slug: "customer-support-agent",
    name: "Customer Support Agent",
    description:
      "Classifies mock inquiries, scores urgency, and prepares review-ready draft replies.",
    category: "customer-support",
    configuration: {
      mode: "simulation",
      tone: "concise-enterprise",
      escalationThreshold: 0.82,
    },
    enabled: true,
    is_simulated: true,
    created_at: "2026-12-01T10:00:00Z",
    updated_at: "2026-12-22T15:10:00Z",
  },
  {
    id: "ag-ops",
    workspace_id: DEMO_WORKSPACE_ID,
    slug: "operations-agent",
    name: "Operations Agent",
    description:
      "Evaluates illustrative queue thresholds and prepares structured bottleneck briefs.",
    category: "operations",
    configuration: {
      mode: "simulation",
      tone: "analytical",
      escalationThreshold: 0.78,
    },
    enabled: true,
    is_simulated: true,
    created_at: "2026-12-02T10:00:00Z",
    updated_at: "2026-12-23T09:45:00Z",
  },
  {
    id: "ag-research",
    workspace_id: DEMO_WORKSPACE_ID,
    slug: "research-agent",
    name: "Research Agent",
    description:
      "Synthesizes structured comparison memos from sample internal documents.",
    category: "research",
    configuration: {
      mode: "simulation",
      tone: "executive-brief",
      escalationThreshold: 0.7,
    },
    enabled: false,
    is_simulated: true,
    created_at: "2026-12-05T10:00:00Z",
    updated_at: "2026-12-19T12:20:00Z",
  },
  {
    id: "ag-campaign",
    workspace_id: DEMO_WORKSPACE_ID,
    slug: "campaign-ops-agent",
    name: "Campaign Ops Agent",
    description:
      "Validates launch readiness checklists and naming conventions before release.",
    category: "marketing",
    configuration: {
      mode: "simulation",
      tone: "structured",
      escalationThreshold: 0.8,
    },
    enabled: true,
    is_simulated: true,
    created_at: "2026-12-12T10:00:00Z",
    updated_at: "2026-12-21T11:05:00Z",
  },
];

export const INITIAL_DEMO_ACTIVITY: AgentActivityRecord[] = [
  {
    id: "act-1",
    workspace_id: DEMO_WORKSPACE_ID,
    agent_id: "ag-support",
    event_type: "simulation.completed",
    message: "Simulated triage completed for sample ticket #SIM-4082 (priority: high).",
    status: "success",
    is_simulated: true,
    metadata: { demo: true, durationMs: 418 },
    created_at: "2026-12-24T16:45:00Z",
  },
  {
    id: "act-2",
    workspace_id: DEMO_WORKSPACE_ID,
    agent_id: "ag-ops",
    event_type: "threshold.flagged",
    message: "Illustrative queue wait exceeded 8h target in vendor-onboarding preview.",
    status: "warning",
    is_simulated: true,
    metadata: { demo: true, deltaHours: 6.2 },
    created_at: "2026-12-24T15:12:00Z",
  },
  {
    id: "act-3",
    workspace_id: DEMO_WORKSPACE_ID,
    agent_id: "ag-campaign",
    event_type: "checklist.verified",
    message: "Campaign launch QA flagged 1 missing mobile hero confirmation (demo).",
    status: "info",
    is_simulated: true,
    metadata: { demo: true, ready: "5/6" },
    created_at: "2026-12-24T11:30:00Z",
  },
  {
    id: "act-4",
    workspace_id: DEMO_WORKSPACE_ID,
    agent_id: "ag-research",
    event_type: "brief.prepared",
    message: "Drafted mock fulfillment comparison brief with 2 open questions.",
    status: "success",
    is_simulated: true,
    metadata: { demo: true, sources: 2 },
    created_at: "2026-12-23T18:05:00Z",
  },
];

export const SIMULATED_ANALYTICS_SERIES = [
  { day: "Mon", executions: 42, completed: 40, agentRuns: 28, avgMs: 610 },
  { day: "Tue", executions: 58, completed: 56, agentRuns: 39, avgMs: 585 },
  { day: "Wed", executions: 51, completed: 49, agentRuns: 33, avgMs: 640 },
  { day: "Thu", executions: 76, completed: 74, agentRuns: 52, avgMs: 540 },
  { day: "Fri", executions: 84, completed: 81, agentRuns: 60, avgMs: 520 },
  { day: "Sat", executions: 34, completed: 34, agentRuns: 22, avgMs: 495 },
  { day: "Sun", executions: 29, completed: 28, agentRuns: 19, avgMs: 510 },
];

export const SIMULATED_AGENT_DISTRIBUTION = [
  { name: "Support", runs: 118, share: 38 },
  { name: "Operations", runs: 94, share: 30 },
  { name: "Campaign QA", runs: 57, share: 18 },
  { name: "Research", runs: 44, share: 14 },
];

export const SIMULATED_HERO_ACTIVITY = [
  { label: "Ticket triage simulation", status: "COMPLETED", time: "2s ago", detail: "DEMO" },
  { label: "Queue variance brief", status: "ANALYZED", time: "14s ago", detail: "DEMO" },
  { label: "Campaign QA check", status: "REVIEW", time: "29s ago", detail: "DEMO" },
  { label: "Research memo draft", status: "SYNTHESIZED", time: "41s ago", detail: "DEMO" },
];
