"use client";

import * as React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  SIMULATED_AGENT_DISTRIBUTION,
  SIMULATED_ANALYTICS_SERIES,
} from "@/data/demo-workspace";
import { DemoBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [value, setValue] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const started = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setValue(target));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

const DEMO_METRICS = [
  { label: "Workflows Executed", value: 374, suffix: "", note: "Weekly simulated runs" },
  { label: "Active Agents", value: 3, suffix: "", note: "Sandbox profile count" },
  { label: "Tasks Completed", value: 362, suffix: "", note: "Local dry-run steps" },
  { label: "Avg Processing Time", value: 557, suffix: "ms", note: "Deterministic simulator" },
];

type ChartMode = "executions" | "agentRuns" | "avgMs";

const CHART_MODES: {
  id: ChartMode;
  label: string;
  color: string;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "executions",
    label: "Executions",
    color: "#9C7BFF",
    title: "Weekly Workflow Simulation Volume",
    subtitle: "Total simulated runs across demo workflows",
  },
  {
    id: "agentRuns",
    label: "Agent Runs",
    color: "#65D6FF",
    title: "Simulated Agent Step Volume",
    subtitle: "Mock evaluation steps processed per day",
  },
  {
    id: "avgMs",
    label: "Latency (ms)",
    color: "#42D99B",
    title: "Average Local Simulator Duration",
    subtitle: "Deterministic processing time in milliseconds",
  },
];

export function AnalyticsPreview() {
  const [mode, setMode] = React.useState<ChartMode>("executions");
  const current = CHART_MODES.find((m) => m.id === mode) ?? CHART_MODES[0]!;

  return (
    <section className="relative py-24 lg:py-32 border-t border-white/[0.06] bg-[#0A0C12]">
      <div className="nexora-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="OPERATIONAL TELEMETRY / 007"
            badge={<DemoBadge label="DEMO DATA" />}
            title={
              <>
                Clarity across every{" "}
                <span className="text-gradient-violet">simulated run.</span>
              </>
            }
            description="Every number and chart below represents clearly labeled simulated demonstration data — never fabricated customer performance claims."
          />
        </div>

        {/* Window-Framed Executive Dashboard Preview */}
        <div className="rounded-[28px] border border-white/[0.1] bg-[#0F1119] overflow-hidden shadow-[0_32px_96px_rgba(0,0,0,0.55)]">
          {/* Subtle Application Chrome Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.08] bg-[#141722]/70">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </span>
              <span className="font-mono text-[10px] text-[#6B7085] tracking-[0.12em]">
                nexora.app / analytics / demo-workspace
              </span>
            </div>

            <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0A0C12] p-0.5">
              {CHART_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={cn(
                    "rounded-md px-3 py-1 font-mono text-[10px] transition-colors cursor-pointer",
                    mode === m.id
                      ? "bg-[#1E2233] text-[#F5F5FA]"
                      : "text-[#6B7085] hover:text-[#A0A4B4]"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {/* Metric Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DEMO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/[0.08] bg-[#141722]/90 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A4B4]">
                      {metric.label}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#65D6FF]">
                      DEMO
                    </span>
                  </div>
                  <div className="font-display text-3xl font-semibold text-[#F5F5FA] mt-3">
                    <AnimatedCounter
                      target={metric.value}
                      suffix={metric.suffix}
                    />
                  </div>
                  <p className="text-xs text-[#6B7085] mt-1">{metric.note}</p>
                </div>
              ))}
            </div>

            {/* Chart + Right Breakdown Rail */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-8 rounded-2xl border border-white/[0.08] bg-[#0B0D14] p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F5F5FA]">
                      {current.title}
                    </h3>
                    <p className="text-xs text-[#6B7085] mt-0.5">
                      {current.subtitle}
                    </p>
                  </div>
                  <DemoBadge label="SIMULATED CHART" />
                </div>

                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={SIMULATED_ANALYTICS_SERIES}>
                      <defs>
                        <linearGradient id="nexoraActiveGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={current.color} stopOpacity={0.38} />
                          <stop offset="100%" stopColor={current.color} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        stroke="rgba(255,255,255,0.06)"
                        strokeDasharray="3 3"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="day"
                        stroke="#6B7085"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#6B7085"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        width={36}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#141722",
                          border: "1px solid rgba(255,255,255,0.12)",
                          borderRadius: "12px",
                          fontSize: "12px",
                          color: "#F5F5FA",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey={mode}
                        name={current.label}
                        stroke={current.color}
                        strokeWidth={2.2}
                        fill="url(#nexoraActiveGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-white/[0.08] bg-[#0B0D14] p-5 flex flex-col justify-between gap-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
                    Agent Distribution (Demo)
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#F5F5FA] mt-1">
                    Simulated Share by Role
                  </h3>
                </div>

                <div className="space-y-4">
                  {SIMULATED_AGENT_DISTRIBUTION.map((item, idx) => {
                    const colors = ["#9C7BFF", "#65D6FF", "#42D99B", "#F4C76A"];
                    const color = colors[idx % colors.length];
                    return (
                      <div key={item.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#E6E8F2]">{item.name}</span>
                          <span className="font-mono text-[10px] text-[#A0A4B4]">
                            {item.runs} runs · {item.share}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${item.share}%`, backgroundColor: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px] text-[#6B7085]">
                  <span>DRY-RUN SUCCESS</span>
                  <span className="text-[#42D99B]">362 / 374 (DEMO)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
