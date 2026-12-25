"use client";

import * as React from "react";
import { motion } from "motion/react";
import {
  Workflow,
  Bot,
  Plug,
  BarChart3,
  BrainCircuit,
  Radar,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/animation/reveal";
import { DemoBadge } from "@/components/ui/badge";

export function BentoShowcase() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="nexora-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="PLATFORM CAPABILITIES / 003"
            title={
              <>
                One intelligence layer.{" "}
                <span className="text-gradient-violet">
                  Endless possibilities.
                </span>
              </>
            }
            description="Purpose-built modules designed to unify fragmented operational tooling under one coherent, inspectable workspace."
          />
          <Link
            href="/platform"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9C7BFF] hover:text-[#C7B4FF] shrink-0"
          >
            Explore full platform <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetrical 12-column Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* 1. Intelligent Automation (7 cols) */}
          <Reveal className="md:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between gap-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
                    <Workflow className="h-3.5 w-3.5" />
                    Intelligent Automation
                  </span>
                  <h3 className="display-sub text-[#F5F5FA] mt-3">
                    Visual pipelines with deterministic dry runs.
                  </h3>
                  <p className="text-sm text-[#A0A4B4] mt-2 max-w-lg leading-relaxed">
                    Compose triggers, enrichment steps, AI classification, and
                    approval gates on an interactive canvas before touching live systems.
                  </p>
                </div>
                <DemoBadge label="PREVIEW" />
              </div>

              {/* Miniature Visual Flow Canvas */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0A0C12] p-4 sm:p-6 relative overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-0 nexora-grid-bg opacity-35"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                  {[
                    { name: "Webhook", meta: "01 · Trigger", color: "#65D6FF" },
                    { name: "Normalize", meta: "02 · Schema", color: "#A0A4B4" },
                    { name: "Classify", meta: "03 · AI Sim", color: "#9C7BFF" },
                    { name: "Approve", meta: "04 · Gate", color: "#42D99B" },
                  ].map((item, i) => (
                    <React.Fragment key={item.name}>
                      <motion.div
                        whileHover={{ y: -4, borderColor: item.color }}
                        className="flex-1 min-w-[100px] rounded-xl border border-white/[0.09] bg-[#131622] p-3.5 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="h-1 w-6 rounded-full bg-white/10" />
                        </div>
                        <span className="block text-xs font-semibold text-[#F5F5FA]">
                          {item.name}
                        </span>
                        <span className="block font-mono text-[9px] text-[#6B7085] mt-0.5">
                          {item.meta}
                        </span>
                      </motion.div>
                      {i < 3 && (
                        <div
                          className="hidden sm:flex w-6 items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <svg viewBox="0 0 24 8" className="w-6 h-2">
                            <line
                              x1="0"
                              y1="4"
                              x2="24"
                              y2="4"
                              stroke="#9C7BFF"
                              strokeOpacity="0.6"
                              strokeWidth="1.4"
                              strokeDasharray="3 3"
                              className="animate-nexora-dash"
                            />
                          </svg>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 2. AI Agent Management (5 cols) */}
          <Reveal delay={0.06} className="md:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(101, 214, 255, 0.13)"
              className="h-full p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#65D6FF]">
                  <Bot className="h-3.5 w-3.5" />
                  AI Agent Management
                </span>
                <h3 className="display-sub text-[#F5F5FA] mt-3">
                  Govern your digital workforce.
                </h3>
                <p className="text-sm text-[#A0A4B4] mt-2 leading-relaxed">
                  Configure thresholds, toggle agent state, and audit every simulated event.
                </p>
              </div>

              <div className="space-y-2.5">
                {[
                  { name: "Support Agent", metric: "0.82 gate", active: true },
                  { name: "Operations Agent", metric: "0.78 gate", active: true },
                  { name: "Research Agent", metric: "Paused", active: false },
                ].map((agent) => (
                  <div
                    key={agent.name}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0A0C12] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          agent.active
                            ? "bg-[#42D99B] shadow-[0_0_8px_#42D99B]"
                            : "bg-[#6B7085]"
                        }`}
                      />
                      <span className="text-sm font-medium text-[#F5F5FA]">
                        {agent.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-[#6B7085]">
                        {agent.metric}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-7 items-center rounded-full p-0.5 ${
                          agent.active ? "bg-[#9C7BFF]/45 justify-end" : "bg-white/10 justify-start"
                        }`}
                      >
                        <span
                          className={`h-3 w-3 rounded-full ${
                            agent.active ? "bg-[#F5F5FA]" : "bg-[#6B7085]"
                          }`}
                        />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 3. Unified Integrations (4 cols) — Orbital mini-constellation */}
          <Reveal delay={0.08} className="md:col-span-4">
            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
                  <Plug className="h-3.5 w-3.5" />
                  Unified Integrations
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F5F5FA] mt-3">
                  Blueprint connectors for your stack.
                </h3>
                <p className="text-sm text-[#A0A4B4] mt-2">
                  Explore illustrative integration patterns labeled transparently as examples.
                </p>
              </div>

              <div className="relative flex h-32 items-center justify-center rounded-2xl border border-white/[0.07] bg-[#0A0C12] overflow-hidden">
                <svg
                  viewBox="0 0 260 120"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  {[
                    [38, 28],
                    [222, 28],
                    [38, 92],
                    [222, 92],
                    [130, 18],
                    [130, 102],
                  ].map(([x, y], i) => (
                    <line
                      key={i}
                      x1="130"
                      y1="60"
                      x2={x}
                      y2={y}
                      stroke="rgba(156,123,255,0.32)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                  ))}
                  {[
                    [38, 28, "SL"],
                    [222, 28, "GS"],
                    [38, 92, "GM"],
                    [222, 92, "ST"],
                    [130, 18, "NO"],
                    [130, 102, "HS"],
                  ].map(([x, y, label]) => (
                    <g key={String(label)} transform={`translate(${x}, ${y})`}>
                      <rect
                        x="-14"
                        y="-11"
                        width="28"
                        height="22"
                        rx="6"
                        fill="#151824"
                        stroke="rgba(255,255,255,0.14)"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fill="#D6D9E5"
                        fontSize="8.5"
                        fontFamily="monospace"
                      >
                        {label}
                      </text>
                    </g>
                  ))}
                  <circle cx="130" cy="60" r="17" fill="#1C1830" stroke="#9C7BFF" strokeWidth="1.5" />
                  <text
                    x="130"
                    y="63"
                    textAnchor="middle"
                    fill="#F5F5FA"
                    fontSize="8"
                    fontWeight="600"
                    fontFamily="monospace"
                  >
                    NX
                  </text>
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 4. Real-Time Analytics (4 cols) — Precision Sparkline */}
          <Reveal delay={0.12} className="md:col-span-4">
            <SpotlightCard
              spotlightColor="rgba(66, 217, 155, 0.11)"
              className="h-full p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#42D99B]">
                  <BarChart3 className="h-3.5 w-3.5" />
                  Real-Time Analytics
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F5F5FA] mt-3">
                  Simulated telemetry at a glance.
                </h3>
                <p className="text-sm text-[#A0A4B4] mt-2">
                  Track execution counts, duration bands, and workflow completion trends.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#0A0C12] p-4 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#6B7085]">7D DRY RUNS (DEMO)</span>
                  <span className="text-[#42D99B]">374 total</span>
                </div>
                <svg viewBox="0 0 240 82" className="w-full h-20" aria-hidden="true">
                  <defs>
                    <linearGradient id="bentoSparkGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#65D6FF" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#65D6FF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,62 L38,48 L76,56 L114,28 L152,36 L190,14 L240,24 L240,82 L0,82 Z"
                    fill="url(#bentoSparkGrad)"
                  />
                  <path
                    d="M0,62 L38,48 L76,56 L114,28 L152,36 L190,14 L240,24"
                    fill="none"
                    stroke="#65D6FF"
                    strokeWidth="2"
                  />
                  <circle cx="190" cy="14" r="3.5" fill="#42D99B" />
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 5. Workflow Intelligence (4 cols) — Branching Rule Tree */}
          <Reveal delay={0.16} className="md:col-span-4">
            <SpotlightCard
              spotlightColor="rgba(101, 214, 255, 0.13)"
              className="h-full p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#65D6FF]">
                  <BrainCircuit className="h-3.5 w-3.5" />
                  Workflow Intelligence
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F5F5FA] mt-3">
                  Explainable routing branches.
                </h3>
                <p className="text-sm text-[#A0A4B4] mt-2">
                  Inspect why a node triggered a branch using readable confidence markers.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#0A0C12] p-4 font-mono text-[10px] space-y-2.5">
                <div className="rounded-lg border border-[#9C7BFF]/35 bg-[#9C7BFF]/10 px-3 py-1.5 text-center text-[#C7B4FF]">
                  score = 0.84 &gt;= 0.80 ?
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-[#42D99B]/40 bg-[#42D99B]/10 px-2.5 py-2 text-center text-[#6EE8B5]">
                    TRUE → Review
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 text-center text-[#6B7085]">
                    FALSE → Queue
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 6. Operational Insights (12 cols wide signature strip) */}
          <Reveal delay={0.18} className="md:col-span-12">
            <SpotlightCard className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-gradient-to-r from-[#141722] via-[#121521] to-[#101624]">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4C76A]">
                  <Radar className="h-3.5 w-3.5" />
                  Operational Insights
                </span>
                <h3 className="display-sub text-[#F5F5FA] mt-3">
                  One audit trail across workflows, agents, and teams.
                </h3>
                <p className="text-sm text-[#A0A4B4] mt-2 leading-relaxed">
                  Every tenant record is modeled for strict workspace isolation using
                  PostgreSQL Row Level Security and clear simulation labeling.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto lg:min-w-[440px]">
                {[
                  { label: "RLS Policies", value: "10 Tables", color: "#9C7BFF" },
                  { label: "Node Types", value: "6 Modular", color: "#65D6FF" },
                  { label: "Simulation", value: "100% Local", color: "#42D99B" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/[0.08] bg-[#090B11]/90 px-4 py-4"
                  >
                    <span
                      className="block h-1 w-6 rounded-full mb-3"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="block font-display text-lg font-semibold text-[#F5F5FA]">
                      {item.value}
                    </span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B7085] mt-0.5">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
