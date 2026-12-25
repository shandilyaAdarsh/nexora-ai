import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy notice for the NEXORA AI concept SaaS portfolio platform.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="nexora-container max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9C7BFF]">
            Legal · Concept Platform
          </span>
          <h1 className="display-section text-[#F5F5FA]">Privacy Policy</h1>
          <p className="text-xs font-mono text-[#6B7085]">
            Effective date: December 24, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
            1. Concept Demonstration Notice
          </h2>
          <p className="text-sm leading-relaxed text-[#A0A4B4]">
            NEXORA AI is a fictional concept SaaS brand created for G8G
            Agency&apos;s portfolio. When run in local demo mode without
            Supabase environment variables, workflow simulations, demo agents,
            and analytics stay inside your browser session.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
            2. Data Storage When Supabase Is Connected
          </h2>
          <p className="text-sm leading-relaxed text-[#A0A4B4]">
            If an operator connects a Supabase PostgreSQL database, account
            profiles, workspaces, workflows, agents, and contact submissions are
            stored in that configured instance under Row Level Security (RLS)
            policies that isolate records by workspace membership.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
            3. Third-Party Services &amp; AI Providers
          </h2>
          <p className="text-sm leading-relaxed text-[#A0A4B4]">
            No live third-party CRM, messaging, billing, or external AI API calls
            are performed by default. Example integrations shown in the UI are
            illustrative only.
          </p>
        </section>
      </div>
    </div>
  );
}
