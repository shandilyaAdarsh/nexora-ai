import { deterministicHash } from "@/lib/utils";
import type {
  SimulationStepResult,
  WorkflowDefinition,
  WorkflowNodeDefinition,
  WorkflowNodeKind,
  WorkflowSimulationResult,
} from "@/types/domain";

function buildOutputPreview(
  node: WorkflowNodeDefinition,
  seedHash: number
): string {
  const kind: WorkflowNodeKind = node.data?.nodeKind || node.type || "action";
  const label = node.data?.label || node.id;

  switch (kind) {
    case "trigger":
      return `[SIM] Event received for "${label}" · payload_id=sim_${(seedHash % 9000) + 1000}`;
    case "data-input":
      return `[SIM] Loaded ${(seedHash % 14) + 3} mock fields from schema preview; normalized timestamps & metadata.`;
    case "ai-processing": {
      const confidence = (0.78 + (seedHash % 19) / 100).toFixed(2);
      return `[SIM] Classified locally (no external AI call). Mock intent="operations_triage", confidence=${confidence}.`;
    }
    case "condition":
      return `[SIM] Evaluated threshold rule deterministically -> branch="proceed" (score=${(seedHash % 25) + 72}/100).`;
    case "action":
      return `[SIM] Drafted preview action payload for "${label}". External delivery disabled in simulation mode.`;
    case "output":
      return `[SIM] Recorded simulated execution artifact with zero external side effects.`;
    default:
      return `[SIM] Processed node "${label}" locally.`;
  }
}

/**
 * Computes a deterministic topological execution order for workflow nodes.
 * Falls back gracefully to left-to-right canvas order for disconnected nodes or cycles.
 */
export function orderWorkflowNodes(
  definition: WorkflowDefinition
): WorkflowNodeDefinition[] {
  const nodeMap = new Map<string, WorkflowNodeDefinition>();
  const inDegree = new Map<string, number>();
  const adjacency = new Map<string, string[]>();

  for (const node of definition.nodes) {
    nodeMap.set(node.id, node);
    inDegree.set(node.id, 0);
    adjacency.set(node.id, []);
  }

  for (const edge of definition.edges) {
    if (!nodeMap.has(edge.source) || !nodeMap.has(edge.target)) continue;
    adjacency.get(edge.source)!.push(edge.target);
    inDegree.set(edge.target, (inDegree.get(edge.target) ?? 0) + 1);
  }

  const queue: WorkflowNodeDefinition[] = [];
  for (const node of definition.nodes) {
    if ((inDegree.get(node.id) ?? 0) === 0) {
      queue.push(node);
    }
  }
  queue.sort((a, b) => a.position.x - b.position.x || a.position.y - b.position.y);

  const ordered: WorkflowNodeDefinition[] = [];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current.id)) continue;
    visited.add(current.id);
    ordered.push(current);

    for (const nextId of adjacency.get(current.id) ?? []) {
      const nextDegree = (inDegree.get(nextId) ?? 1) - 1;
      inDegree.set(nextId, nextDegree);
      if (nextDegree <= 0) {
        const nextNode = nodeMap.get(nextId);
        if (nextNode) queue.push(nextNode);
      }
    }
  }

  // Append any nodes trapped in a cycle in canvas order
  if (ordered.length < definition.nodes.length) {
    const remaining = definition.nodes
      .filter((n) => !visited.has(n.id))
      .sort((a, b) => a.position.x - b.position.x || a.position.y - b.position.y);
    ordered.push(...remaining);
  }

  return ordered;
}

/**
 * Runs a completely local, deterministic workflow simulation.
 * Never calls external APIs or pretends to execute real third-party actions.
 */
export function runDeterministicWorkflowSimulation(
  workflowId: string,
  workflowName: string,
  definition: WorkflowDefinition
): WorkflowSimulationResult {
  const ordered = orderWorkflowNodes(definition);
  const startedAt = new Date().toISOString();
  let totalDurationMs = 0;

  const steps: SimulationStepResult[] = ordered.map((node, index) => {
    const hash = deterministicHash(`${workflowId}:${node.id}:${node.data?.label ?? ""}`);
    const baseMs =
      node.type === "ai-processing"
        ? 360
        : node.type === "data-input"
          ? 210
          : node.type === "condition"
            ? 95
            : 145;
    const durationMs = baseMs + (hash % 140);
    totalDurationMs += durationMs;

    return {
      nodeId: node.id,
      label: node.data?.label || node.id,
      nodeKind: node.data?.nodeKind || node.type,
      order: index + 1,
      status: "completed",
      durationMs,
      outputPreview: buildOutputPreview(node, hash),
      timestamp: new Date(Date.now() + totalDurationMs).toISOString(),
    };
  });

  const completedAt = new Date(Date.now() + totalDurationMs).toISOString();

  return {
    id: `sim-run-${deterministicHash(`${workflowId}:${workflowName}:${steps.length}`).toString(16)}`,
    workflowId,
    isSimulated: true,
    status: "completed",
    totalDurationMs,
    executedCount: steps.length,
    steps,
    startedAt,
    completedAt,
    summary: `Completed local simulation of "${workflowName}" across ${steps.length} node${steps.length === 1 ? "" : "s"} in ${totalDurationMs}ms. No external actions were executed.`,
  };
}
