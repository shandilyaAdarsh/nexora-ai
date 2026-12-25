import { ArrowRight, MessageSquare } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="relative py-24 lg:py-32 border-t border-white/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_65%_55%_at_50%_100%,rgba(156,123,255,0.22),transparent_72%)]"
        aria-hidden="true"
      />
      <div className="nexora-container relative z-10">
        <div className="rounded-[32px] border border-white/12 bg-gradient-to-b from-[#141722]/90 to-[#0B0D14]/95 px-6 py-16 sm:px-12 sm:py-24 text-center relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 nexora-grid-bg opacity-35 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto gap-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#65D6FF]">
              NEXORA AI · CONCEPT PLATFORM
            </span>
            <h2 className="display-section text-[#F5F5FA]">
              The future of work starts with{" "}
              <span className="text-gradient-aurora">intelligence.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#A0A4B4] max-w-xl leading-relaxed">
              Build smarter workflows. Empower your teams. Move beyond
              traditional automation inside a single, auditable platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <LinkButton href="/signup" variant="primary" size="lg">
                Start Exploring
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/contact" variant="secondary" size="lg">
                <MessageSquare className="h-4 w-4 text-[#9C7BFF]" />
                Talk to Our Team
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
