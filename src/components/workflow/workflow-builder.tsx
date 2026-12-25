"use client";

import * as React from "react";
import Link from "next/link";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  type Connection,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  ArrowLeft,
  Save,
  Play,
  Plus,
  Trash2,
  Zap,
  Database,
  Cpu,
  GitBranch,
  Send,
  FileOutput,
  CheckCircle2,
  Loader2,
  Terminal,
} from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { runDeterministicWorkflowSimulation } from "@/lib/workflows/simulator";
import { Button } from "@/components/ui/button";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Input, Label, Textarea } from "@/components/ui/input";
import type {
  WorkflowDefinition,
  WorkflowNodeData,
  WorkflowNodeKind,
  WorkflowRecord,
  WorkflowSimulationResult,
} from "@/types/domain";
import { cn } from "@/lib/utils";

const NODE_META: Record<
  WorkflowNodeKind,
  { label: string; color: string; bg: string; icon: typeof Zap }
> = {
  trigger: {
    label: "Trigger",
    color: "#65D6FF",
    bg: "bg-[#65D6FF]/12 border-[#65D6FF]/35",
    icon: Zap,
  },
  "data-input": {
    label: "Data Input",
    color: "#A0A4B4",
    bg: "bg-white/[0.06] border-white/15",
    icon: Database,
  },
  "ai-processing": {
    label: "AI Processing",
    color: "#9C7BFF",
    bg: "bg-[#9C7BFF]/14 border-[#9C7BFF]/40",
    icon: Cpu,
  },
  condition: {
    label: "Condition",
    color: "#F4C76A",
    bg: "bg-[#F4C76A]/12 border-[#F4C76A]/35",
    icon: GitBranch,
  },
  action: {
    label: "Action",
    color: "#42D99B",
    bg: "bg-[#42D99B]/12 border-[#42D99B]/35",
    icon: Send,
  },
  output: {
    label: "Output",
    color: "#C7B4FF",
    bg: "bg-[#9C7BFF]/10 border-[#9C7BFF]/30",
    icon: FileOutput,
  },
};

function NexoraCanvasNode({ data, selected }: NodeProps<Node<WorkflowNodeData>>) {
  const kind: WorkflowNodeKind = data.nodeKind || "action";
  const meta = NODE_META[kind] ?? NODE_META.action;
  const Icon = meta.icon;
  const status = data.status ?? "idle";

  return (
    <div
      className={cn(
        "min-w-[205px] max-w-[235px] rounded-2xl border bg-[#121520] p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all",
        status === "running"
          ? "border-[#65D6FF] shadow-[0_0_24px_rgba(101,214,255,0.35)]"
          : status === "completed"
            ? "border-[#42D99B]/80 shadow-[0_0_20px_rgba(66,217,155,0.2)]"
            : selected
              ? "border-[#9C7BFF] shadow-[0_0_24px_rgba(156,123,255,0.28)]"
              : "border-white/[0.11]"
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2.5 !w-2.5 !bg-[#9C7BFF] !border-[#08090D]"
      />
      <div className="flex items-start justify-between gap-2 mb-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em]",
            meta.bg
          )}
          style={{ color: meta.color }}
        >
          <Icon className="h-3 w-3" />
          {meta.label}
        </span>
        {status === "running" && (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#65D6FF]" />
        )}
        {status === "completed" && (
          <CheckCircle2 className="h-3.5 w-3.5 text-[#42D99B]" />
        )}
      </div>
      <p className="font-display text-sm font-semibold text-[#F5F5FA] leading-snug">
        {data.label}
      </p>
      <p className="text-[11px] text-[#A0A4B4] mt-0.5 truncate">
        {data.subtitle}
      </p>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2.5 !w-2.5 !bg-[#65D6FF] !border-[#08090D]"
      />
    </div>
  );
}

const NODE_TYPES = {
  trigger: NexoraCanvasNode,
  "data-input": NexoraCanvasNode,
  "ai-processing": NexoraCanvasNode,
  condition: NexoraCanvasNode,
  action: NexoraCanvasNode,
  output: NexoraCanvasNode,
};

function toFlowNodes(def: WorkflowDefinition): Node<WorkflowNodeData>[] {
  return def.nodes.map((n) => ({
    id: n.id,
    type: n.type,
    position: n.position,
    data: {
      ...n.data,
      nodeKind: n.data.nodeKind || n.type,
      status: "idle",
    },
  }));
}

function toFlowEdges(def: WorkflowDefinition): Edge[] {
  return def.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    animated: e.animated ?? true,
    style: { stroke: "rgba(156,123,255,0.6)", strokeWidth: 1.8 },
    labelStyle: { fill: "#A0A4B4", fontSize: 10, fontFamily: "monospace" },
    labelBgStyle: { fill: "#0D0F16" },
  }));
}

export function WorkflowBuilder({ workflow }: { workflow: WorkflowRecord }) {
  const { updateWorkflow, recordActivity, agents } = useWorkspace();
  const [name, setName] = React.useState(workflow.name);
  const [status, setStatus] = React.useState(workflow.status);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<WorkflowNodeData>>(
    toFlowNodes(workflow.definition)
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(
    toFlowEdges(workflow.definition)
  );
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | null>(
    workflow.definition.nodes[0]?.id ?? null
  );
  const [saving, setSaving] = React.useState(false);
  const [saveNotice, setSaveNotice] = React.useState("");
  const [simulating, setSimulating] = React.useState(false);
  const [simResult, setSimResult] = React.useState<WorkflowSimulationResult | null>(null);
  const timersRef = React.useRef<number[]>([]);
  const nodeSeqRef = React.useRef(workflow.definition.nodes.length + 1);

  React.useEffect(() => () => timersRef.current.forEach((t) => window.clearTimeout(t)), []);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? null;

  const onConnect = React.useCallback(
    (connection: Connection) => {
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            animated: true,
            style: { stroke: "rgba(156,123,255,0.65)", strokeWidth: 1.8 },
          },
          eds
        )
      );
    },
    [setEdges]
  );

  function addNode(kind: WorkflowNodeKind) {
    const meta = NODE_META[kind];
    const seq = nodeSeqRef.current++;
    const id = `node-custom-${seq}`;
    const newNode: Node<WorkflowNodeData> = {
      id,
      type: kind,
      position: {
        x: 160 + (nodes.length % 4) * 140,
        y: 120 + (nodes.length % 3) * 95,
      },
      data: {
        label: `New ${meta.label}`,
        subtitle: "Simulated step",
        description: `Configure ${meta.label.toLowerCase()} properties in the inspector panel.`,
        nodeKind: kind,
        status: "idle",
      },
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(id);
  }

  function updateSelectedNodeData(patch: Partial<WorkflowNodeData>) {
    if (!selectedNodeId) return;
    setNodes((prev) =>
      prev.map((n) =>
        n.id === selectedNodeId ? { ...n, data: { ...n.data, ...patch } } : n
      )
    );
  }

  function deleteSelectedNode() {
    if (!selectedNodeId) return;
    setNodes((prev) => prev.filter((n) => n.id !== selectedNodeId));
    setEdges((prev) =>
      prev.filter(
        (e) => e.source !== selectedNodeId && e.target !== selectedNodeId
      )
    );
    setSelectedNodeId(null);
  }

  function buildDefinition(): WorkflowDefinition {
    return {
      nodes: nodes.map((n) => ({
        id: n.id,
        type: (n.data.nodeKind || n.type || "action") as WorkflowNodeKind,
        position: n.position,
        data: {
          label: n.data.label,
          subtitle: n.data.subtitle,
          description: n.data.description,
          nodeKind: n.data.nodeKind || "action",
        },
      })),
      edges: edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        label: typeof e.label === "string" ? e.label : undefined,
        animated: e.animated ?? true,
      })),
    };
  }

  async function handleSave() {
    setSaving(true);
    setSaveNotice("");
    try {
      await updateWorkflow(workflow.id, {
        name: name.trim() || workflow.name,
        status,
        definition: buildDefinition(),
      });
      setSaveNotice("Saved");
      window.setTimeout(() => setSaveNotice(""), 2400);
    } finally {
      setSaving(false);
    }
  }

  async function handleSimulate() {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    const def = buildDefinition();
    const result = runDeterministicWorkflowSimulation(workflow.id, name, def);

    setSimulating(true);
    setSimResult(null);
    setNodes((prev) =>
      prev.map((n) => ({ ...n, data: { ...n.data, status: "idle" } }))
    );

    result.steps.forEach((step, idx) => {
      const t1 = window.setTimeout(() => {
        setNodes((prev) =>
          prev.map((n) =>
            n.id === step.nodeId
              ? { ...n, data: { ...n.data, status: "running" } }
              : n
          )
        );
      }, idx * 420);

      const t2 = window.setTimeout(() => {
        setNodes((prev) =>
          prev.map((n) =>
            n.id === step.nodeId
              ? { ...n, data: { ...n.data, status: "completed" } }
              : n
          )
        );
        if (idx === result.steps.length - 1) {
          setSimulating(false);
          setSimResult(result);
          void updateWorkflow(workflow.id, {
            last_run_at: result.completedAt,
            definition: def,
          });
          if (agents[0]) {
            recordActivity(
              agents[0].id,
              "workflow.simulated",
              result.summary,
              "success"
            );
          }
        }
      }, idx * 420 + 340);

      timersRef.current.push(t1, t2);
    });

    // Also persist execution record if Supabase is configured
    void fetch(`/api/workflows/${workflow.id}/simulate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, definition: def }),
    }).catch(() => {});
  }

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#10121A] p-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/app/workflows"
            aria-label="Back to workflows"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141722] text-[#A0A4B4] hover:text-[#F5F5FA]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="min-w-0 flex-1">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="Workflow name"
              className="w-full max-w-sm bg-transparent font-display text-lg font-semibold text-[#F5F5FA] focus:outline-none border-b border-transparent focus:border-[#9C7BFF]"
            />
            <div className="flex items-center gap-2 mt-0.5">
              <DemoBadge label="LOCAL SIMULATION ENGINE" />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as WorkflowRecord["status"])}
                aria-label="Workflow status"
                className="bg-transparent font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A4B4] focus:outline-none cursor-pointer"
              >
                <option value="draft" className="bg-[#10121A]">Draft</option>
                <option value="active" className="bg-[#10121A]">Active</option>
                <option value="paused" className="bg-[#10121A]">Paused</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {saveNotice && (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" />
              {saveNotice}
            </Badge>
          )}
          <Button
            onClick={handleSave}
            variant="secondary"
            size="sm"
            disabled={saving}
          >
            <Save className="h-3.5 w-3.5" />
            Save
          </Button>
          <Button
            onClick={handleSimulate}
            variant="primary"
            size="sm"
            disabled={simulating || nodes.length === 0}
          >
            {simulating ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Simulating...
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                Run Simulation
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Add Node Palette */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7085] mr-1">
          Add Node:
        </span>
        {(Object.keys(NODE_META) as WorkflowNodeKind[]).map((kind) => {
          const meta = NODE_META[kind];
          return (
            <button
              key={kind}
              type="button"
              onClick={() => addNode(kind)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#141722] px-3 py-1.5 text-xs text-[#D6D9E5] hover:border-[#9C7BFF]/45 hover:bg-[#1A1D29] transition-colors cursor-pointer"
            >
              <Plus className="h-3 w-3" style={{ color: meta.color }} />
              {meta.label}
            </button>
          );
        })}
      </div>

      {/* Canvas + Inspector */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-9 h-[520px] rounded-2xl border border-white/[0.09] bg-[#0B0D14] overflow-hidden">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_e, node) => setSelectedNodeId(node.id)}
            nodeTypes={NODE_TYPES}
            fitView
            fitViewOptions={{ padding: 0.28 }}
          >
            <Background color="rgba(255,255,255,0.06)" gap={24} />
            <Controls />
            <MiniMap
              position="bottom-right"
              className="!hidden md:!block"
              style={{
                background: "#10121A",
                border: "1px solid rgba(255,255,255,0.1)",
                width: 150,
                height: 92,
              }}
              nodeColor="#9C7BFF"
              maskColor="rgba(8,9,13,0.72)"
            />
          </ReactFlow>
        </div>

        {/* Node Inspector */}
        <aside className="xl:col-span-3 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
              Node Inspector
            </span>
            {selectedNode && (
              <button
                type="button"
                onClick={deleteSelectedNode}
                aria-label="Delete selected node"
                className="text-[#FF7272] hover:text-[#FFA0A0] cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>

          {!selectedNode ? (
            <p className="text-xs text-[#6B7085] leading-relaxed">
              Select a node on the canvas to edit its label, subtitle, and
              simulated description. Drag from a handle to connect nodes.
            </p>
          ) : (
            <div className="space-y-4">
              <Badge variant="violet">
                {NODE_META[selectedNode.data.nodeKind]?.label ?? selectedNode.data.nodeKind}
              </Badge>
              <div className="space-y-1.5">
                <Label htmlFor="node-label">Label</Label>
                <Input
                  id="node-label"
                  value={selectedNode.data.label}
                  onChange={(e) =>
                    updateSelectedNodeData({ label: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="node-subtitle">Subtitle</Label>
                <Input
                  id="node-subtitle"
                  value={selectedNode.data.subtitle}
                  onChange={(e) =>
                    updateSelectedNodeData({ subtitle: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="node-desc">Description</Label>
                <Textarea
                  id="node-desc"
                  rows={4}
                  value={selectedNode.data.description}
                  onChange={(e) =>
                    updateSelectedNodeData({ description: e.target.value })
                  }
                />
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Simulation Execution Log */}
      {simResult && (
        <div className="rounded-2xl border border-[#42D99B]/30 bg-[#0A0C12] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#42D99B]">
              <Terminal className="h-3.5 w-3.5" />
              Simulation Completed · {simResult.totalDurationMs}ms
            </span>
            <DemoBadge label="NO EXTERNAL SIDE EFFECTS" />
          </div>
          <p className="text-xs text-[#C8CBD6]">{simResult.summary}</p>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {simResult.steps.map((step) => (
              <div
                key={step.nodeId}
                className="rounded-xl border border-white/[0.07] bg-[#141722] p-3 font-mono text-[11px] space-y-1"
              >
                <div className="flex items-center justify-between text-[#F5F5FA]">
                  <span>
                    0{step.order}. {step.label}
                  </span>
                  <span className="text-[#42D99B]">{step.durationMs}ms</span>
                </div>
                <p className="text-[#8DE0FF] text-[10px] leading-relaxed">
                  {step.outputPreview}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
