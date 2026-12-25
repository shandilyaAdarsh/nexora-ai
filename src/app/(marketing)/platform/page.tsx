import type { Metadata } from "next";
import {
  Workflow,
  Bot,
  Layers,
  Activity,
  ShieldCheck,
  ArrowRight,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { DemoBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/card";
import {
  PlatformInteractiveTabs,
  FaqAccordion,
} from "@/components/marketing/platform-interactive";
import { IntegrationsEcosystem } from "@/components/marketing/integrations-ecosystem";
import { AnalyticsPreview } from "@/components/marketing/analytics-preview";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Explore the NEXORA AI intelligence layer: visual workflow automation, AI agent orchestration, schema-first connectivity, analytics, and PostgreSQL RLS security.",
  alternates: { canonical: "/platform" },
};

const PILLARS = [
  {
    id: "automation",
    icon: Workflow,
    eyebrow: "01 / WORKFLOW AUTOMATION",
    title: "Visual orchestration you can actually inspect.",
    description:
      "Build multi-step operational flows with triggers, data normalization, AI processing, condition gates, preview actions, and structured outputs. Simulate any graph deterministically right inside your browser.",
    bullets: [
      "Drag, connect, and rename nodes in React Flow",
      "Real-time property inspector for every node",
      "Execution history stored per workspace when Supabase is configured",
    ],
  },
  {
    id: "orchestration",
    icon: Bot,
    eyebrow: "02 / AI ORCHESTRATION",
    title: "Purpose-built agents with predictable boundaries.",
    description:
      "Move beyond fragile monolithic prompts. Assign narrow operational responsibilities, set escalation thresholds, and keep humans in the loop before any external commitment.",
    bullets: [
      "Pre-seeded Support, Operations, Research & Marketing concepts",
      "Simple toggle governance for rapid pause/resume",
      "Structured event logs with severity badges",
    ],
  },
  {
    id: "connectivity",
    icon: Layers,
    eyebrow: "03 / DATA CONNECTIVITY",
    title: "Clean schemas between every tool.",
    description:
      "Model your system-to-system contracts safely using illustrative connector blueprints before committing live OAuth tokens or webhook endpoints.",
    bullets: [
      "Example connectors clearly separated from live status",
      "Consistent JSON payload contracts between nodes",
      "Validation powered by Zod on both client and server",
    ],
  },
];

export default function PlatformPage() {
  return (
    <div className="pt-32">
      {/* 1. Hero */}
      <section className="nexora-container pb-20 lg:pb-24">
        <div className="max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9C7BFF]">
              PLATFORM ARCHITECTURE / 001
            </span>
            <DemoBadge label="CONCEPT PLATFORM" />
          </div>
          <h1 className="display-hero text-[#F5F5FA]">
            Built for teams that outgrow{" "}
            <span className="text-gradient-aurora">brittle automation.</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-[#A0A4B4] max-w-2xl">
            NEXORA AI unifies visual workflow engineering, specialized AI agent
            management, operational telemetry, and multi-tenant PostgreSQL
            security inside one coherent interface.
          </p>
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <LinkButton href="/app/workflows" variant="primary" size="lg">
              Open Workflow Builder
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <LinkButton href="/contact" variant="secondary" size="lg">
              Request Walkthrough
            </LinkButton>
          </div>
        </div>
      </section>

      {/* 2. Interactive Product Overview */}
      <section className="nexora-container pb-24 lg:pb-28">
        <PlatformInteractiveTabs />
      </section>

      {/* 3-5. Deep Dive Pillars */}
      <section className="border-t border-white/[0.06] py-24 lg:py-28 bg-[#0A0C12]">
        <div className="nexora-container space-y-12">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-28 rounded-3xl border border-white/[0.09] bg-[#141722]/75 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
                    <Icon className="h-3.5 w-3.5" />
                    {pillar.eyebrow}
                  </span>
                  <h2 className="display-sub text-[#F5F5FA]">{pillar.title}</h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#A0A4B4]">
                    {pillar.description}
                  </p>
                </div>
                <ul className="lg:col-span-5 space-y-3 rounded-2xl border border-white/[0.08] bg-[#0B0D14] p-6">
                  {pillar.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm text-[#D6D9E5]"
                    >
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#42D99B]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Monitoring & Analytics */}
      <div id="analytics" className="scroll-mt-20">
        <AnalyticsPreview />
      </div>

      {/* 7. Security & Permissions */}
      <section
        id="security"
        className="scroll-mt-24 border-t border-white/[0.06] py-24 lg:py-28"
      >
        <div className="nexora-container">
          <SectionHeader
            eyebrow="SECURITY & GOVERNANCE"
            title={
              <>
                Isolation designed at the{" "}
                <span className="text-gradient-violet">database layer.</span>
              </>
            }
            description="Every workflow, execution log, agent profile, and integration state is strictly scoped to verified workspace memberships."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 mt-12">
            {[
              {
                icon: ShieldCheck,
                title: "Row Level Security (RLS)",
                text: "Enabled across all 10 tables in supabase/migrations/001_initial_schema.sql with helper functions preventing policy recursion.",
              },
              {
                icon: Lock,
                title: "Server-Verified Sessions",
                text: "Next.js 16 proxy refreshes SSR auth cookies and blocks unauthenticated access to /app/* before rendering.",
              },
              {
                icon: Activity,
                title: "Zero Exposed Secrets",
                text: "SUPABASE_SERVICE_ROLE_KEY is never prefixed with NEXT_PUBLIC_ and never imported by client components.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="nexora-hairline rounded-2xl p-6 space-y-3"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#9C7BFF]/30 bg-[#9C7BFF]/12 text-[#9C7BFF]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#F5F5FA]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A0A4B4]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Integrations */}
      <IntegrationsEcosystem />

      {/* 9. FAQ */}
      <section className="border-t border-white/[0.06] py-24 lg:py-28 bg-[#0A0C12]">
        <div className="nexora-container max-w-4xl">
          <SectionHeader
            eyebrow="FAQ"
            title="Common questions."
            className="mb-10"
          />
          <FaqAccordion />
        </div>
      </section>

      {/* 10. Final CTA */}
      <FinalCta />
    </div>
  );
}
