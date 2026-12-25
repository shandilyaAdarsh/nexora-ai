"use client";

import * as React from "react";
import { Play, Loader2, CheckCircle2, RotateCcw, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoBadge } from "@/components/ui/badge";

interface AgentSimulatorClientProps {
  agentName: string;
  sampleInput: string;
  sampleOutput: string;
  simulationLogs: string[];
}

export function AgentSimulatorClient({
  agentName,
  sampleInput,
  sampleOutput,
  simulationLogs,
}: AgentSimulatorClientProps) {
  const [running, setRunning] = React.useState(false);
  const [completed, setCompleted] = React.useState(false);
  const [visibleLogs, setVisibleLogs] = React.useState<string[]>([]);
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  React.useEffect(() => () => clearTimers(), []);

  function runSimulation() {
    clearTimers();
    setRunning(true);
    setCompleted(false);
    setVisibleLogs([`[SIM] Starting deterministic simulation for ${agentName}...`]);

    simulationLogs.forEach((line, index) => {
      const id = window.setTimeout(() => {
        setVisibleLogs((prev) => [...prev, `[0${index + 1}] ${line}`]);
        if (index === simulationLogs.length - 1) {
          setRunning(false);
          setCompleted(true);
        }
      }, (index + 1) * 420);
      timersRef.current.push(id);
    });
  }

  function reset() {
    clearTimers();
    setRunning(false);
    setCompleted(false);
    setVisibleLogs([]);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#141722] p-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
              Local Simulation Runner
            </h2>
            <DemoBadge label="NO EXTERNAL AI" />
          </div>
          <p className="text-xs text-[#A0A4B4]">
            Executes a deterministic client-side preview using the sample payload below.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button onClick={runSimulation} disabled={running} variant="primary">
            {running ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Run Simulation
              </>
            )}
          </Button>
          {(completed || visibleLogs.length > 0) && (
            <Button onClick={reset} variant="secondary" aria-label="Reset simulation">
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D14] p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#65D6FF]">
            Sample Input Payload
          </span>
          <pre className="mt-3 font-mono text-xs leading-relaxed text-[#D6D9E5] overflow-x-auto">
            {sampleInput}
          </pre>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D14] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#42D99B]">
              Simulated Output Preview
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#42D99B]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                VERIFIED LOCAL
              </span>
            )}
          </div>
          <pre className="mt-3 font-mono text-xs leading-relaxed text-[#6EE8B5] overflow-x-auto">
            {completed
              ? sampleOutput
              : running
                ? "Generating deterministic simulation preview..."
                : "// Click 'Run Simulation' above to produce the mock output payload."}
          </pre>
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-[#0A0C12] p-5">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A4B4] mb-3">
          <Terminal className="h-3.5 w-3.5 text-[#9C7BFF]" />
          Simulation Console
        </div>
        <div className="space-y-1.5 font-mono text-xs">
          {visibleLogs.length === 0 ? (
            <p className="text-[#6B7085]">Idle — waiting for simulation trigger.</p>
          ) : (
            visibleLogs.map((line, i) => (
              <p
                key={i}
                className={
                  i === visibleLogs.length - 1 && completed
                    ? "text-[#42D99B]"
                    : "text-[#C8CBD6]"
                }
              >
                {line}
              </p>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
