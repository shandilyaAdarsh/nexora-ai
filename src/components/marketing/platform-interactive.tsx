"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Workflow,
  Bot,
  Layers,
  Activity,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { DemoBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const TABS = [
  {
    id: "automation",
    label: "Workflow Automation",
    icon: Workflow,
    title: "Visual pipelines built for safe iteration.",
    summary:
      "Design triggers, data inputs, AI processing steps, condition branches, and preview outputs in one responsive canvas. Run deterministic local simulations before enabling any external side effects.",
    highlights: [
      "6 modular node types with live property editing",
      "Topological execution order with cycle fallback",
      "Step-level timing and simulated output previews",
    ],
    previewCode: `{
  "workflow": "Support Ticket Triage",
  "mode": "LOCAL_SIMULATION",
  "nodes": 6,
  "edges": 5,
  "status": "validated"
}`,
  },
  {
    id: "orchestration",
    label: "AI Orchestration",
    icon: Bot,
    title: "Specialized agents with explicit human gates.",
    summary:
      "Organize narrow, single-purpose agents across Support, Operations, Research, Marketing, and Productivity with adjustable confidence thresholds and toggle controls.",
    highlights: [
      "Per-agent configuration & escalation thresholds",
      "Instant enable/disable governance toggle",
      "Transparent simulated activity event history",
    ],
    previewCode: `{
  "agent": "customer-support-agent",
  "escalation_threshold": 0.82,
  "human_approval_required": true,
  "external_send": false
}`,
  },
  {
    id: "connectivity",
    label: "Data Connectivity",
    icon: Layers,
    title: "Schema-first integration blueprints.",
    summary:
      "Normalize payloads ahead of AI steps so downstream logic stays predictable. Illustrative connector blueprints are clearly labeled until live OAuth credentials are wired.",
    highlights: [
      "Clear separation between mock schemas & live connectors",
      "Example blueprints for Slack, Sheets, Gmail, Stripe & more",
      "Zero false 'connected' badges",
    ],
    previewCode: `{
  "provider": "slack",
  "connection_status": "not_connected",
  "is_demo_only": true,
  "payload_contract": "notification.preview.v1"
}`,
  },
  {
    id: "analytics",
    label: "Monitoring & Analytics",
    icon: Activity,
    title: "Traceable dry-run telemetry.",
    summary:
      "Review weekly execution volume, agent distribution, and step-level simulation times with unmistakable DEMO DATA labeling for sandbox workspaces.",
    highlights: [
      "Execution volume & completion breakdown charts",
      "Per-step latency breakdown from simulator",
      "Downloadable/inspectable run logs",
    ],
    previewCode: `{
  "period": "last_7d_demo",
  "simulated_runs": 374,
  "completed_runs": 362,
  "avg_duration_ms": 557
}`,
  },
  {
    id: "security",
    label: "Security & Permissions",
    icon: ShieldCheck,
    title: "Tenant isolation enforced inside PostgreSQL.",
    summary:
      "Every workspace-owned table enforces Supabase Row Level Security with security-definer membership helpers, owner/admin/member roles, and server-only secrets.",
    highlights: [
      "Strict RLS across 10 relational PostgreSQL tables",
      "Server-side route protection via Next.js proxy",
      "No service-role keys exposed to client bundles",
    ],
    previewCode: `create policy "workflows_select_member"
on public.workflows for select
using (public.is_workspace_member(workspace_id));`,
  },
];

export function PlatformInteractiveTabs() {
  const [activeId, setActiveId] = React.useState(TABS[0]!.id);
  const current = TABS.find((t) => t.id === activeId) ?? TABS[0]!;

  return (
    <div className="rounded-3xl border border-white/[0.09] bg-[#0F1119] p-4 sm:p-6 lg:p-8">
      <div
        role="tablist"
        aria-label="Platform capabilities"
        className="flex flex-wrap gap-2 pb-6 border-b border-white/[0.08]"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                active
                  ? "bg-[#9C7BFF]/18 text-[#F5F5FA] border border-[#9C7BFF]/45"
                  : "bg-[#141722] text-[#A0A4B4] border border-white/[0.06] hover:text-[#F5F5FA] hover:border-white/15"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-12 items-center"
        >
          <div className="lg:col-span-6 space-y-5">
            <DemoBadge label="INTERACTIVE PREVIEW" />
            <h3 className="display-sub text-[#F5F5FA]">{current.title}</h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#A0A4B4]">
              {current.summary}
            </p>
            <ul className="space-y-2.5 pt-2">
              {current.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-sm text-[#D6D9E5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#65D6FF]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.09] bg-[#08090D] p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/[0.07]">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
                  {current.label} · Spec Preview
                </span>
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#42D99B]/60" />
                </span>
              </div>
              <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-[#8DE0FF] overflow-x-auto">
                {current.previewCode}
              </pre>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const FAQS = [
  {
    q: "Does NEXORA AI execute live third-party integrations right now?",
    a: "No. This concept SaaS platform runs all workflow simulations, agent outputs, and example integration states locally. External connectors are explicitly labeled as Example Only or Coming Soon until configured with real API credentials.",
  },
  {
    q: "How does authentication and workspace data isolation work?",
    a: "The codebase includes full Supabase Auth (SSR cookies), Next.js server-side route protection in src/proxy.ts, and PostgreSQL migrations with Row Level Security policies across all 10 tables scoped strictly by workspace membership.",
  },
  {
    q: "Can I explore the dashboard without setting up Supabase keys first?",
    a: "Yes. When Supabase environment variables are absent, /login offers an explicit one-click Demo Sandbox entry that sets an HTTP-only local demo cookie so you can inspect the full dashboard and React Flow workflow builder.",
  },
  {
    q: "Are the pricing figures real commercial offers?",
    a: "No. NEXORA AI is a fictional concept brand developed for G8G Agency's portfolio. All pricing tiers, analytics figures, and sample workflows are illustrative.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const open = openIndex === idx;
        return (
          <div
            key={item.q}
            className="rounded-2xl border border-white/[0.09] bg-[#141722]/75 overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-medium text-[#F5F5FA]">
                {item.q}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-[#9C7BFF] transition-transform duration-200",
                  open && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-[#A0A4B4]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
