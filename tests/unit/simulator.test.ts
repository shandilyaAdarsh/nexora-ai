import { describe, it, expect } from "vitest";
import {
  orderWorkflowNodes,
  runDeterministicWorkflowSimulation,
} from "@/lib/workflows/simulator";
import { DEFAULT_STARTER_DEFINITION } from "@/data/demo-workspace";

describe("Deterministic Workflow Simulator", () => {
  it("orders nodes topologically from trigger to output", () => {
    const ordered = orderWorkflowNodes(DEFAULT_STARTER_DEFINITION);
    expect(ordered.map((n) => n.id)).toEqual([
      "node-1",
      "node-2",
      "node-3",
      "node-4",
    ]);
  });

  it("handles cycles safely without infinite loops", () => {
    const cyclic = {
      nodes: [
        {
          id: "a",
          type: "trigger" as const,
          position: { x: 0, y: 0 },
          data: {
            label: "A",
            subtitle: "",
            description: "",
            nodeKind: "trigger" as const,
          },
        },
        {
          id: "b",
          type: "action" as const,
          position: { x: 100, y: 0 },
          data: {
            label: "B",
            subtitle: "",
            description: "",
            nodeKind: "action" as const,
          },
        },
      ],
      edges: [
        { id: "e1", source: "a", target: "b" },
        { id: "e2", source: "b", target: "a" },
      ],
    };

    const ordered = orderWorkflowNodes(cyclic);
    expect(ordered).toHaveLength(2);
    expect(new Set(ordered.map((n) => n.id))).toEqual(new Set(["a", "b"]));
  });

  it("produces repeatable simulation results marked as simulated", () => {
    const r1 = runDeterministicWorkflowSimulation(
      "wf-test",
      "Test Flow",
      DEFAULT_STARTER_DEFINITION
    );
    const r2 = runDeterministicWorkflowSimulation(
      "wf-test",
      "Test Flow",
      DEFAULT_STARTER_DEFINITION
    );

    expect(r1.isSimulated).toBe(true);
    expect(r1.status).toBe("completed");
    expect(r1.executedCount).toBe(4);
    expect(r1.totalDurationMs).toBe(r2.totalDurationMs);
    expect(r1.steps.map((s) => s.outputPreview)).toEqual(
      r2.steps.map((s) => s.outputPreview)
    );
    expect(r1.summary).toContain("No external actions were executed");
  });
});
