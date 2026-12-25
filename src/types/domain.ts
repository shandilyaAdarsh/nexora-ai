export type WorkflowNodeKind =
  | "trigger"
  | "data-input"
  | "ai-processing"
  | "condition"
  | "action"
  | "output";

export interface WorkflowNodeData extends Record<string, unknown> {
  label: string;
  subtitle: string;
  description: string;
  nodeKind: WorkflowNodeKind;
  config?: Record<string, string | number | boolean>;
  status?: "idle" | "running" | "completed" | "skipped";
}

export interface WorkflowNodeDefinition {
  id: string;
  type: WorkflowNodeKind;
  position: { x: number; y: number };
  data: WorkflowNodeData;
}

export interface WorkflowEdgeDefinition {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

export interface WorkflowDefinition {
  nodes: WorkflowNodeDefinition[];
  edges: WorkflowEdgeDefinition[];
}

export type WorkflowStatus = "draft" | "active" | "paused" | "archived";

export interface WorkflowRecord {
  id: string;
  workspace_id: string;
  name: string;
  description: string;
  definition: WorkflowDefinition;
  status: WorkflowStatus;
  is_simulated: boolean;
  created_by: string | null;
  last_run_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SimulationStepResult {
  nodeId: string;
  label: string;
  nodeKind: WorkflowNodeKind;
  order: number;
  status: "completed" | "skipped";
  durationMs: number;
  outputPreview: string;
  timestamp: string;
}

export interface WorkflowSimulationResult {
  id: string;
  workflowId: string;
  isSimulated: true;
  status: "completed";
  totalDurationMs: number;
  executedCount: number;
  steps: SimulationStepResult[];
  startedAt: string;
  completedAt: string;
  summary: string;
}

export type AgentCategory =
  | "operations"
  | "customer-support"
  | "research"
  | "marketing"
  | "productivity";

export interface AgentProfile {
  slug: string;
  name: string;
  shortName: string;
  role: string;
  category: AgentCategory;
  categoryLabel: string;
  description: string;
  longDescription: string;
  demoStatus: "Simulation Ready" | "Preview Only";
  responsibilities: string[];
  capabilities: string[];
  workflowExample: {
    title: string;
    steps: string[];
  };
  sampleInput: string;
  sampleOutput: string;
  simulationLogs: string[];
  iconName:
    | "Headphones"
    | "Workflow"
    | "SearchCheck"
    | "Sparkles"
    | "Layers"
    | "FileText";
  accent: "violet" | "cyan" | "emerald";
}

export interface WorkspaceAgentRecord {
  id: string;
  workspace_id: string;
  slug: string | null;
  name: string;
  description: string;
  category: AgentCategory;
  configuration: Record<string, unknown>;
  enabled: boolean;
  is_simulated: boolean;
  created_at: string;
  updated_at: string;
}

export interface AgentActivityRecord {
  id: string;
  workspace_id: string;
  agent_id: string;
  event_type: string;
  message: string;
  status: "info" | "success" | "warning" | "error";
  is_simulated: boolean;
  metadata: Record<string, unknown>;
  created_at: string;
}

export type IntegrationStatus =
  | "not_connected"
  | "example_configured"
  | "coming_soon";

export interface IntegrationItem {
  id: string;
  provider: string;
  name: string;
  category: string;
  description: string;
  exampleUseCases: string[];
  status: IntegrationStatus;
  badge: "Example Only" | "Coming Soon";
  monogram: string;
}

export interface SolutionItem {
  slug: string;
  industry: string;
  headline: string;
  summary: string;
  problem: string;
  proposedWorkflow: string[];
  exampleAutomation: {
    trigger: string;
    process: string;
    outcome: string;
  };
  benefits: string[];
  relevantAgentSlugs: string[];
  accent: "violet" | "cyan";
}

export type ResourceCategory =
  | "Articles"
  | "Tutorials"
  | "Automation Guides"
  | "Product Updates";

export interface ResourceItem {
  slug: string;
  title: string;
  excerpt: string;
  category: ResourceCategory;
  readingTime: string;
  publishedAt: string;
  author: string;
  content: {
    heading: string;
    body: string[];
  }[];
  keyTakeaways: string[];
  featured?: boolean;
}
