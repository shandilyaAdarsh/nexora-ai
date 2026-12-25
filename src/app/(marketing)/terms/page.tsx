import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of use for the NEXORA AI concept SaaS portfolio platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="nexora-container max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-white/[0.08] pb-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9C7BFF]">
            Legal · Concept Platform
          </span>
          <h1 className="display-section text-[#F5F5FA]">Terms of Service</h1>
          <p className="text-xs font-mono text-[#6B7085]">
            Effective date: December 24, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
            1. Portfolio &amp; Concept Scope
          </h2>
          <p className="text-sm leading-relaxed text-[#A0A4B4]">
            NEXORA AI is presented strictly as a concept software application
            and architectural demonstration. Pricing figures, simulated metrics,
            and workflow executions are illustrative and do not constitute a
            commercial service agreement.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
            2. Acceptable Use
          </h2>
          <p className="text-sm leading-relaxed text-[#A0A4B4]">
            When self-hosting with live Supabase credentials, operators remain
            responsible for securing environment variables, configuring proper
            email verification redirects, and complying with applicable laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
            3. No Warranty
          </h2>
          <p className="text-sm leading-relaxed text-[#A0A4B4]">
            The application is provided &ldquo;as is&rdquo; for demonstration
            and evaluation purposes without warranties of any kind.
          </p>
        </section>
      </div>
    </div>
  );
}
