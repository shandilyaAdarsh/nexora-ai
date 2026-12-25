import type { Metadata } from "next";
import { DemoBadge } from "@/components/ui/badge";
import { AgentsLibrary } from "@/components/agents/agents-library";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "AI Agents",
  description:
    "Browse NEXORA AI's library of simulated enterprise agent profiles across Operations, Customer Support, Research, Marketing, and Productivity.",
  alternates: { canonical: "/agents" },
};

export default function AgentsPage() {
  return (
    <div className="pt-32">
      <section className="nexora-container pb-20">
        <div className="max-w-3xl space-y-5 mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9C7BFF]">
              AGENT LIBRARY / 006 PROFILES
            </span>
            <DemoBadge label="LOCAL SIMULATIONS" />
          </div>
          <h1 className="display-section text-[#F5F5FA]">
            Focused agents for real{" "}
            <span className="text-gradient-aurora">operational workflows.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#A0A4B4]">
            Search and filter illustrative agent profiles. Open any profile to
            inspect its input/output contract and run a deterministic local
            simulation — no external AI service required.
          </p>
        </div>

        <AgentsLibrary />
      </section>
      <FinalCta />
    </div>
  );
}
