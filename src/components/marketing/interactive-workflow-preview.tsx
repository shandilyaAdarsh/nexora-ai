"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Database,
  Cpu,
  GitBranch,
  Zap,
  Play,
  RotateCcw,
  CheckCircle2,
  Loader2,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DemoNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Database;
  accent: string;
  accentHex: string;
  accentBg: string;
  simulatedState: string;
  inputPayload: string;
  outputPayload: string;
  latency: string;
}

const DEMO_NODES: DemoNode[] = [
  {
    id: "source",
    step: "01",
    title: "Data Source",
    subtitle: "Structured event intake",
    description:
      "Captures mock operational payloads from webhooks, forms, or spreadsheets and validates schema boundaries before processing.",
    icon: Database,
    accent: "text-[#65D6FF]",
    accentHex: "#65D6FF",
    accentBg: "bg-[#65D6FF]/12 border-[#65D6FF]/35",
    simulatedState: "Payload validated (mock ticket #SIM-4082 · 6 fields)",
    inputPayload: `{ "source": "webhook.support", "raw_fields": 6 }`,
    outputPayload: `{ "event": "ticket.created", "id": "SIM-4082", "tier": "growth" }`,
    latency: "118ms",
  },
  {
    id: "processing",
    step: "02",
    title: "AI Processing",
    subtitle: "Local deterministic classifier",
    description:
      "Evaluates topic intent, urgency signals, and concise summaries locally inside the simulation layer without calling an external AI API.",
    icon: Cpu,
    accent: "text-[#9C7BFF]",
    accentHex: "#9C7BFF",
    accentBg: "bg-[#9C7BFF]/14 border-[#9C7BFF]/40",
    simulatedState: "Intent='access_permissions' · priority_score=0.84",
    inputPayload: `{ "id": "SIM-4082", "subject": "Workspace invite warning" }`,
    outputPayload: `{ "intent": "access_permissions", "sentiment": "urgent", "confidence": 0.84 }`,
    latency: "342ms",
  },
  {
    id: "decision",
    step: "03",
    title: "Decision Engine",
    subtitle: "Policy & threshold routing",
    description:
      "Applies transparent business rules and human-in-the-loop escalation gates to decide the safest downstream branch.",
    icon: GitBranch,
    accent: "text-[#F4C76A]",
    accentHex: "#F4C76A",
    accentBg: "bg-[#F4C76A]/12 border-[#F4C76A]/35",
    simulatedState: "Rule matched: score >= 0.80 -> escalate_for_review",
    inputPayload: `{ "confidence": 0.84, "policy_threshold": 0.80 }`,
    outputPayload: `{ "branch": "escalation_review", "requires_human": true, "sla_band": "priority" }`,
    latency: "74ms",
  },
  {
    id: "action",
    step: "04",
    title: "Automated Action",
    subtitle: "Preview output (no external send)",
    description:
      "Stages a formatted summary card and editable draft response ready for operator approval. No real messages or webhooks are fired.",
    icon: Zap,
    accent: "text-[#42D99B]",
    accentHex: "#42D99B",
    accentBg: "bg-[#42D99B]/12 border-[#42D99B]/35",
    simulatedState: "Draft staged & logged to workspace history (simulated)",
    inputPayload: `{ "branch": "escalation_review", "owner": "ops-lead" }`,
    outputPayload: `{ "status": "staged_preview", "external_side_effects": false, "logged": true }`,
    latency: "96ms",
  },
];

type NodeStatus = "idle" | "running" | "completed";

export function InteractiveWorkflowPreview() {
  const [selectedId, setSelectedId] = React.useState<string>("source");
  const [payloadView, setPayloadView] = React.useState<"output" | "input">("output");
  const [isRunning, setIsRunning] = React.useState(false);
  const [completedAll, setCompletedAll] = React.useState(false);
  const [statuses, setStatuses] = React.useState<Record<string, NodeStatus>>({
    source: "idle",
    processing: "idle",
    decision: "idle",
    action: "idle",
  });
  const [logs, setLogs] = React.useState<string[]>([]);
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  React.useEffect(() => () => clearTimers(), []);

  const completedCount = Object.values(statuses).filter((s) => s === "completed").length;

  function resetDemo() {
    clearTimers();
    setIsRunning(false);
    setCompletedAll(false);
    setStatuses({
      source: "idle",
      processing: "idle",
      decision: "idle",
      action: "idle",
    });
    setLogs([]);
    setSelectedId("source");
  }

  function runDemoWorkflow() {
    clearTimers();
    setIsRunning(true);
    setCompletedAll(false);
    setLogs(["[SIM] Initializing local workflow simulation..."]);
    setStatuses({
      source: "idle",
      processing: "idle",
      decision: "idle",
      action: "idle",
    });

    DEMO_NODES.forEach((node, index) => {
      const startAt = index * 660;
      const doneAt = startAt + 520;

      const t1 = window.setTimeout(() => {
        setSelectedId(node.id);
        setStatuses((prev) => ({ ...prev, [node.id]: "running" }));
        setLogs((prev) => [
          ...prev,
          `[${node.step}] Running ${node.title}...`,
        ]);
      }, startAt);

      const t2 = window.setTimeout(() => {
        setStatuses((prev) => ({ ...prev, [node.id]: "completed" }));
        setLogs((prev) => [
          ...prev,
          `[${node.step}] Completed (${node.latency}) -> ${node.simulatedState}`,
        ]);
        if (index === DEMO_NODES.length - 1) {
          setIsRunning(false);
          setCompletedAll(true);
          setLogs((prev) => [
            ...prev,
            "[SIM] Workflow simulation finished in 630ms. Zero external API calls made.",
          ]);
        }
      }, doneAt);

      timersRef.current.push(t1, t2);
    });
  }

  const activeNode =
    DEMO_NODES.find((n) => n.id === selectedId) ?? DEMO_NODES[0]!;

  return (
    <section id="workflow-demo" className="relative py-24 lg:py-32 scroll-mt-24">
      <div className="nexora-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeader
            eyebrow="INTERACTIVE WORKFLOW / 002"
            badge={<DemoBadge label="WORKFLOW SIMULATION" />}
            title={
              <>
                From disconnected systems to{" "}
                <span className="text-gradient-aurora">
                  intelligent operations.
                </span>
              </>
            }
            description="Select any node to inspect its payload contract and simulated logic, or execute the full local pipeline end to end."
          />

          <div className="flex items-center gap-3 shrink-0">
            <Button
              onClick={runDemoWorkflow}
              disabled={isRunning}
              variant="primary"
              size="lg"
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Simulating...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Run Demo Workflow
                </>
              )}
            </Button>
            {(completedAll || logs.length > 0) && (
              <Button
                onClick={resetDemo}
                variant="secondary"
                size="lg"
                aria-label="Reset demo workflow"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Interactive Node Stage */}
        <div className="rounded-[28px] border border-white/[0.09] bg-[#0D0F16]/95 p-5 sm:p-8 lg:p-10 shadow-[0_28px_90px_rgba(0,0,0,0.55)] relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 nexora-grid-bg opacity-35"
            aria-hidden="true"
          />

          {/* Stage Top Status Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-white/[0.07]">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-colors",
                    isRunning
                      ? "bg-[#65D6FF]"
                      : completedAll
                        ? "bg-[#42D99B]"
                        : "bg-[#9C7BFF]/70"
                  )}
                />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A0A4B4]">
                Pipeline · Support Triage Concept
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-1.5 w-24 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#9C7BFF] via-[#65D6FF] to-[#42D99B]"
                  animate={{ width: `${(completedCount / DEMO_NODES.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span className="font-mono text-[10px] text-[#A0A4B4] tabular-nums">
                {completedCount}/{DEMO_NODES.length} NODES
              </span>
            </div>
          </div>

          {/* Nodes + Animated Signal Connectors (Desktop horizontal + Mobile vertical) */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-stretch gap-0">
            {DEMO_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isSelected = node.id === selectedId;
              const st = statuses[node.id] ?? "idle";

              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "group relative flex-1 text-left rounded-2xl border p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-5",
                      st === "running"
                        ? "border-[#65D6FF] bg-[#161B2A] shadow-[0_0_32px_rgba(101,214,255,0.22)]"
                        : st === "completed"
                          ? "border-[#42D99B]/55 bg-[#121A1D]"
                          : isSelected
                            ? "border-[#9C7BFF]/75 bg-[#181B29] shadow-[0_0_32px_rgba(156,123,255,0.18)]"
                            : "border-white/[0.09] bg-[#141722]/90 hover:border-white/25 hover:bg-[#171A27]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-xl border transition-transform group-hover:scale-105",
                          node.accentBg,
                          node.accent
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#6B7085]">
                          {node.step}
                        </span>
                        {st === "running" && (
                          <Loader2 className="h-4 w-4 text-[#65D6FF] animate-spin" />
                        )}
                        {st === "completed" && (
                          <CheckCircle2 className="h-4 w-4 text-[#42D99B]" />
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F5F5FA]">
                        {node.title}
                      </h3>
                      <p className="text-xs text-[#A0A4B4] mt-1">
                        {node.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] font-mono text-[10px]">
                      <span
                        className={cn(
                          "uppercase tracking-[0.12em]",
                          st === "completed"
                            ? "text-[#42D99B]"
                            : st === "running"
                              ? "text-[#65D6FF]"
                              : "text-[#6B7085]"
                        )}
                      >
                        {st === "completed"
                          ? "Processed"
                          : st === "running"
                            ? "Processing"
                            : "Ready"}
                      </span>
                      <span className="text-[#A0A4B4]">{node.latency}</span>
                    </div>
                  </button>

                  {/* Desktop Horizontal Connector with Traveling Signal Orb */}
                  {idx < DEMO_NODES.length - 1 && (
                    <>
                      <div
                        className="hidden lg:flex w-10 shrink-0 items-center justify-center relative"
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 40 20"
                          className="w-10 h-5 overflow-visible"
                        >
                          <line
                            x1="0"
                            y1="10"
                            x2="40"
                            y2="10"
                            stroke={
                              st === "completed"
                                ? "#42D99B"
                                : st === "running" || isSelected
                                  ? node.accentHex
                                  : "rgba(255,255,255,0.16)"
                            }
                            strokeWidth="1.8"
                            strokeDasharray="4 4"
                            className={
                              st === "running" || isRunning
                                ? "animate-nexora-dash"
                                : ""
                            }
                          />
                          {(st === "running" || isRunning) && (
                            <motion.circle
                              cy="10"
                              r="3.2"
                              fill="#65D6FF"
                              initial={{ cx: 0, opacity: 0 }}
                              animate={{ cx: [0, 40], opacity: [0.3, 1, 0.3] }}
                              transition={{
                                duration: 0.9,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                            />
                          )}
                        </svg>
                      </div>

                      {/* Mobile Vertical Connector */}
                      <div
                        className="flex lg:hidden h-6 items-center justify-center"
                        aria-hidden="true"
                      >
                        <div
                          className={cn(
                            "h-full w-px transition-colors",
                            st === "completed"
                              ? "bg-[#42D99B]"
                              : st === "running"
                                ? "bg-[#65D6FF]"
                                : "bg-white/15"
                          )}
                        />
                      </div>
                    </>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Detail Inspector + Console Log */}
          <div className="relative z-10 mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#121520]/95 p-5 sm:p-6 flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.16em]"
                      style={{ color: activeNode.accentHex }}
                    >
                      Node {activeNode.step}
                    </span>
                    <span className="text-sm font-semibold text-[#F5F5FA]">
                      {activeNode.title}
                    </span>
                  </div>
                  <div className="inline-flex rounded-lg border border-white/[0.09] bg-[#090B11] p-0.5 font-mono text-[10px]">
                    <button
                      type="button"
                      onClick={() => setPayloadView("input")}
                      className={cn(
                        "rounded-md px-2.5 py-1 transition-colors cursor-pointer",
                        payloadView === "input"
                          ? "bg-white/10 text-[#F5F5FA]"
                          : "text-[#6B7085] hover:text-[#F5F5FA]"
                      )}
                    >
                      Input
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayloadView("output")}
                      className={cn(
                        "rounded-md px-2.5 py-1 transition-colors cursor-pointer",
                        payloadView === "output"
                          ? "bg-[#9C7BFF]/22 text-[#C7B4FF]"
                          : "text-[#6B7085] hover:text-[#F5F5FA]"
                      )}
                    >
                      Output
                    </button>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#A0A4B4]">
                  {activeNode.description}
                </p>
                <div className="rounded-xl border border-white/[0.07] bg-[#08090D] p-4 font-mono text-xs text-[#65D6FF] overflow-x-auto">
                  {payloadView === "input"
                    ? activeNode.inputPayload
                    : activeNode.outputPayload}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#090B11] p-5 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A4B4]">
                  <Terminal className="h-3.5 w-3.5 text-[#9C7BFF]" />
                  Simulation Log
                </span>
                {completedAll && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#42D99B]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    COMPLETE
                  </span>
                )}
              </div>
              <div className="flex-1 min-h-[120px] max-h-[168px] overflow-y-auto space-y-1.5 font-mono text-[11px] leading-relaxed">
                {logs.length === 0 ? (
                  <p className="text-[#6B7085]">
                    Click &ldquo;Run Demo Workflow&rdquo; to execute a local,
                    deterministic step-by-step simulation.
                  </p>
                ) : (
                  logs.map((line, i) => (
                    <p
                      key={i}
                      className={cn(
                        line.includes("Completed") || line.includes("finished")
                          ? "text-[#42D99B]"
                          : line.includes("Running")
                            ? "text-[#65D6FF]"
                            : "text-[#A0A4B4]"
                      )}
                    >
                      {line}
                    </p>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
