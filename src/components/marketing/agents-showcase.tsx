"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Headphones,
  Workflow,
  SearchCheck,
  ArrowUpRight,
  X,
  CheckCircle2,
  Play,
  Loader2,
} from "lucide-react";
import { AGENT_PROFILES } from "@/data/agents";
import type { AgentProfile } from "@/types/domain";
import { SectionHeader } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Headphones,
  Workflow,
  SearchCheck,
};

function AgentMicroVisual({ slug }: { slug: string }) {
  if (slug === "customer-support-agent") {
    return (
      <div className="rounded-xl border border-white/[0.07] bg-[#0A0C12] p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-[#6B7085]">SIMULATED QUEUE</span>
          <span className="text-[#9C7BFF]">TRIAGED</span>
        </div>
        {[
          { tag: "ACCESS", text: "Workspace invite warning", tone: "text-[#FF9B9B] bg-[#FF7272]/12" },
          { tag: "BILLING", text: "Invoice receipt template", tone: "text-[#8DE0FF] bg-[#65D6FF]/12" },
        ].map((row) => (
          <div
            key={row.tag}
            className="flex items-center justify-between gap-2 rounded-lg bg-[#141722] px-2.5 py-2 text-[11px]"
          >
            <span className="text-[#D6D9E5] truncate">{row.text}</span>
            <span className={cn("font-mono text-[9px] px-1.5 py-0.5 rounded", row.tone)}>
              {row.tag}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (slug === "operations-agent") {
    return (
      <div className="rounded-xl border border-white/[0.07] bg-[#0A0C12] p-3 space-y-3">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-[#6B7085]">SLA THRESHOLD (DEMO)</span>
          <span className="text-[#F4C76A]">82% LOAD</span>
        </div>
        <div className="space-y-1.5">
          {[
            { label: "Onboarding", pct: 82, color: "#F4C76A" },
            { label: "Fulfillment", pct: 48, color: "#65D6FF" },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-[10px] text-[#A0A4B4]">
                <span>{bar.label}</span>
                <span className="font-mono">{bar.pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#0A0C12] p-3 space-y-2.5">
      <div className="flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#6B7085]">SYNTHESIS MAP (DEMO)</span>
        <span className="text-[#42D99B]">3 THEMES</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {["Doc 01", "Doc 02", "Memo"].map((item, i) => (
          <div
            key={item}
            className={cn(
              "rounded-lg border py-2 text-center font-mono text-[10px]",
              i === 2
                ? "border-[#42D99B]/40 bg-[#42D99B]/10 text-[#6EE8B5]"
                : "border-white/[0.08] bg-[#141722] text-[#A0A4B4]"
            )}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AgentsShowcase() {
  const featured = AGENT_PROFILES.slice(0, 3);
  const [selectedAgent, setSelectedAgent] = React.useState<AgentProfile | null>(null);
  const [previewRunning, setPreviewRunning] = React.useState(false);
  const [previewLines, setPreviewLines] = React.useState<string[]>([]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAgent(null);
    };
    if (selectedAgent) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedAgent]);

  function openAgent(agent: AgentProfile) {
    setSelectedAgent(agent);
    setPreviewRunning(false);
    setPreviewLines([]);
  }

  function runQuickPreview(agent: AgentProfile) {
    setPreviewRunning(true);
    setPreviewLines(["[SIM] Starting quick deterministic trace..."]);
    agent.simulationLogs.slice(0, 3).forEach((line, idx) => {
      window.setTimeout(() => {
        setPreviewLines((prev) => [...prev, `[0${idx + 1}] ${line}`]);
        if (idx === Math.min(2, agent.simulationLogs.length - 1)) {
          setPreviewRunning(false);
        }
      }, (idx + 1) * 340);
    });
  }

  return (
    <section className="relative py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="nexora-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="DIGITAL WORKFORCE / 004"
            badge={<DemoBadge label="SIMULATED AGENTS" />}
            title={
              <>
                Meet your new{" "}
                <span className="text-gradient-aurora">digital workforce.</span>
              </>
            }
            description="Focused, role-scoped AI agents built to summarize context, flag exceptions, and prepare human-reviewable actions. All agent activity shown is simulated."
          />
          <LinkButton href="/agents" variant="secondary" size="md" className="shrink-0">
            Browse all 6 agents
            <ArrowUpRight className="h-4 w-4" />
          </LinkButton>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {featured.map((agent) => {
            const Icon =
              ICON_MAP[agent.iconName as keyof typeof ICON_MAP] ?? Workflow;
            const accentClass =
              agent.accent === "cyan"
                ? "text-[#65D6FF] bg-[#65D6FF]/12 border-[#65D6FF]/30"
                : agent.accent === "emerald"
                  ? "text-[#42D99B] bg-[#42D99B]/12 border-[#42D99B]/30"
                  : "text-[#9C7BFF] bg-[#9C7BFF]/12 border-[#9C7BFF]/30";

            return (
              <SpotlightCard
                key={agent.slug}
                spotlightColor={
                  agent.accent === "cyan"
                    ? "rgba(101, 214, 255, 0.13)"
                    : agent.accent === "emerald"
                      ? "rgba(66, 217, 155, 0.12)"
                      : "rgba(156, 123, 255, 0.14)"
                }
                className="p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl border",
                        accentClass
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <Badge variant="default">{agent.demoStatus}</Badge>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#F5F5FA] mt-5">
                    {agent.name}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9C7BFF] mt-1">
                    {agent.categoryLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-[#A0A4B4] mt-3">
                    {agent.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {agent.responsibilities.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-[#C8CBD6]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#42D99B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <AgentMicroVisual slug={agent.slug} />

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openAgent(agent)}
                      className="flex-1 h-10 rounded-xl border border-white/12 bg-[#1A1D29] text-xs font-medium text-[#F5F5FA] transition-colors hover:border-[#9C7BFF]/55 hover:bg-[#222636] cursor-pointer"
                    >
                      Inspect Agent
                    </button>
                    <Link
                      href={`/agents/${agent.slug}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#10121A] text-[#A0A4B4] hover:border-[#9C7BFF]/50 hover:text-[#F5F5FA]"
                      aria-label={`Open ${agent.name} page`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Interactive Agent Detail Drawer */}
      <AnimatePresence>
        {selectedAgent && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAgent(null)}
              className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={selectedAgent.name}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-[90] w-full max-w-lg overflow-y-auto border-l border-white/10 bg-[#0D0F17] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div>
                  <DemoBadge label="SIMULATION PROFILE" />
                  <h3 className="font-display text-2xl font-semibold text-[#F5F5FA] mt-3">
                    {selectedAgent.name}
                  </h3>
                  <p className="text-sm text-[#A0A4B4] mt-1">
                    {selectedAgent.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAgent(null)}
                  aria-label="Close agent detail panel"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#A0A4B4] hover:text-[#F5F5FA] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="py-6 space-y-6">
                <p className="text-sm leading-relaxed text-[#A0A4B4]">
                  {selectedAgent.longDescription}
                </p>

                <div className="rounded-xl border border-white/[0.08] bg-[#121520] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#65D6FF]">
                      Quick Trace Preview
                    </span>
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={previewRunning}
                      onClick={() => runQuickPreview(selectedAgent)}
                    >
                      {previewRunning ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Play className="h-3 w-3 text-[#65D6FF]" />
                      )}
                      Run Preview
                    </Button>
                  </div>
                  <div className="font-mono text-[11px] space-y-1 text-[#C8CBD6] min-h-[44px]">
                    {previewLines.length === 0 ? (
                      <p className="text-[#6B7085]">
                        Click Run Preview for a local 3-step deterministic trace.
                      </p>
                    ) : (
                      previewLines.map((line, i) => (
                        <p key={i} className={i === previewLines.length - 1 && !previewRunning ? "text-[#42D99B]" : ""}>
                          {line}
                        </p>
                      ))
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF] mb-3">
                    Capabilities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.capabilities.map((cap) => (
                      <Badge key={cap} variant="violet">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#65D6FF] mb-3">
                    Sample Input
                  </h4>
                  <pre className="rounded-xl border border-white/[0.08] bg-[#08090D] p-4 font-mono text-xs text-[#C8CBD6] overflow-x-auto">
                    {selectedAgent.sampleInput}
                  </pre>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#42D99B] mb-3">
                    Simulated Output Preview
                  </h4>
                  <pre className="rounded-xl border border-white/[0.08] bg-[#08090D] p-4 font-mono text-xs text-[#6EE8B5] overflow-x-auto">
                    {selectedAgent.sampleOutput}
                  </pre>
                </div>

                <LinkButton
                  href={`/agents/${selectedAgent.slug}`}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Open Full Profile &amp; Run Simulation
                  <ArrowUpRight className="h-4 w-4" />
                </LinkButton>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
