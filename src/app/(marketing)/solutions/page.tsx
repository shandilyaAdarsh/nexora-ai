import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore how NEXORA AI models intelligent workflow automation across SaaS, E-commerce, Financial Operations, Customer Support, Professional Services, and Internal Operations.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <div className="pt-32">
      <section className="nexora-container pb-20">
        <div className="max-w-3xl space-y-5 mb-14">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9C7BFF]">
              INDUSTRY SOLUTIONS / 006
            </span>
            <DemoBadge label="CONCEPT WORKFLOWS" />
          </div>
          <h1 className="display-section text-[#F5F5FA]">
            Operational patterns tailored to{" "}
            <span className="text-gradient-violet">your industry.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#A0A4B4]">
            Each concept blueprint maps a real business bottleneck to a
            structured workflow, explicit approval gates, and relevant agent
            profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SOLUTIONS.map((solution) => (
            <Link
              key={solution.slug}
              href={`/solutions/${solution.slug}`}
              className="nexora-hairline group rounded-3xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant={solution.accent === "cyan" ? "cyan" : "violet"}>
                    {solution.industry}
                  </Badge>
                  <ArrowUpRight className="h-4 w-4 text-[#6B7085] group-hover:text-[#9C7BFF] transition-colors" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#F5F5FA] group-hover:text-[#C7B4FF] transition-colors">
                  {solution.headline}
                </h2>
                <p className="text-sm leading-relaxed text-[#A0A4B4]">
                  {solution.summary}
                </p>

                <div className="rounded-xl border border-white/[0.07] bg-[#0B0D14] p-4 space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7085]">
                    Challenge Addressed
                  </span>
                  <p className="text-xs leading-relaxed text-[#C8CBD6]">
                    {solution.problem}
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-white/[0.07]">
                {solution.benefits.slice(0, 2).map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-[#A0A4B4]">
                    <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#42D99B]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>
      <FinalCta />
    </div>
  );
}
