import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, GitBranch } from "lucide-react";
import { SOLUTIONS, getSolutionBySlug } from "@/data/solutions";
import { AGENT_PROFILES } from "@/data/agents";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { FinalCta } from "@/components/marketing/final-cta";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return { title: "Solution Not Found" };
  return {
    title: `${solution.industry} Solution`,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
  };
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  const relevantAgents = AGENT_PROFILES.filter((a) =>
    solution.relevantAgentSlugs.includes(a.slug)
  );

  return (
    <div className="pt-32">
      <div className="nexora-container space-y-14 pb-20">
        <Link
          href="/solutions"
          className="inline-flex items-center gap-2 text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Solutions
        </Link>

        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={solution.accent === "cyan" ? "cyan" : "violet"}>
              {solution.industry}
            </Badge>
            <DemoBadge label="CONCEPT BLUEPRINT" />
          </div>
          <h1 className="display-section text-[#F5F5FA]">{solution.headline}</h1>
          <p className="text-lg leading-relaxed text-[#A0A4B4]">
            {solution.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-3xl border border-white/[0.09] bg-[#141722] p-7 space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF9B9B]">
              Business Problem
            </span>
            <p className="text-sm sm:text-base leading-relaxed text-[#D6D9E5]">
              {solution.problem}
            </p>
            <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#42D99B]">
                Expected Concept Benefits
              </span>
              {solution.benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-2.5 text-sm text-[#A0A4B4]">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#42D99B]" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-white/[0.09] bg-[#10121A] p-7 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
                <GitBranch className="h-3.5 w-3.5" />
                Proposed Workflow
              </span>
              <DemoBadge label="SIMULATED" />
            </div>

            <ol className="space-y-3">
              {solution.proposedWorkflow.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-4 rounded-xl border border-white/[0.07] bg-[#141722] p-4"
                >
                  <span className="font-mono text-xs font-semibold text-[#65D6FF] mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-[#F5F5FA]">{step}</span>
                </li>
              ))}
            </ol>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[
                { label: "Trigger", val: solution.exampleAutomation.trigger },
                { label: "Process", val: solution.exampleAutomation.process },
                { label: "Outcome", val: solution.exampleAutomation.outcome },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-xl border border-white/[0.07] bg-[#08090D] p-3.5"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C7BFF]">
                    {cell.label}
                  </span>
                  <span className="block text-xs text-[#C8CBD6] mt-1.5 leading-relaxed">
                    {cell.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Relevant Agents */}
        <div className="space-y-6">
          <h2 className="display-sub text-[#F5F5FA]">Relevant AI Agents</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {relevantAgents.map((agent) => (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                className="nexora-hairline rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <Badge variant="violet">{agent.categoryLabel}</Badge>
                  <h3 className="font-display text-lg font-semibold text-[#F5F5FA] mt-3">
                    {agent.name}
                  </h3>
                  <p className="text-xs text-[#A0A4B4] mt-1.5 leading-relaxed">
                    {agent.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#65D6FF]">
                  Run simulation <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <LinkButton href="/app/workflows/new" variant="primary" size="lg">
            Build This Workflow in Sandbox
            <ArrowRight className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="/contact" variant="secondary" size="lg">
            Discuss Concept Scope
          </LinkButton>
        </div>
      </div>
      <FinalCta />
    </div>
  );
}
