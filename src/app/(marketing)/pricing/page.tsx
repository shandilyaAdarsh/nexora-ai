import type { Metadata } from "next";
import { PricingClient } from "@/components/marketing/pricing-client";
import { FaqAccordion } from "@/components/marketing/platform-interactive";
import { SectionHeader } from "@/components/ui/card";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Illustrative concept pricing tiers for NEXORA AI — Starter, Growth, and Enterprise. Fictional portfolio pricing, not commercial offers.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="pt-32">
      <section className="nexora-container pb-24">
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-14">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9C7BFF]">
            PRICING CONCEPTS / 003 TIERS
          </span>
          <h1 className="display-section text-[#F5F5FA]">
            Transparent structure for{" "}
            <span className="text-gradient-aurora">every stage.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A0A4B4] leading-relaxed">
            Switch between monthly and yearly concept billing below. All prices
            shown are fictional placeholders created for portfolio presentation.
          </p>
        </div>

        <PricingClient />
      </section>

      <section className="border-t border-white/[0.06] py-24 bg-[#0A0C12]">
        <div className="nexora-container max-w-4xl">
          <SectionHeader
            eyebrow="PRICING FAQ"
            title="Questions about concept plans."
            className="mb-10"
          />
          <FaqAccordion />
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
