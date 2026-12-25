import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import { AGENT_PROFILES, getAgentBySlug } from "@/data/agents";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { AgentSimulatorClient } from "@/components/agents/agent-simulator-client";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return AGENT_PROFILES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return { title: "Agent Not Found" };
  return {
    title: agent.name,
    description: agent.description,
    alternates: { canonical: `/agents/${agent.slug}` },
  };
}

export default async function AgentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  return (
    <div className="pt-32 pb-24">
      <div className="nexora-container space-y-12">
        <Link
          href="/agents"
          className="inline-flex items-center gap-2 text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to AI Agents
        </Link>

        {/* Overview Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="violet">{agent.categoryLabel}</Badge>
              <DemoBadge label={agent.demoStatus} />
            </div>
            <h1 className="display-section text-[#F5F5FA]">{agent.name}</h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#A0A4B4]">
              {agent.longDescription}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {agent.capabilities.map((cap) => (
                <Badge key={cap} variant="default">
                  {cap}
                </Badge>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-white/[0.09] bg-[#141722] p-6 space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
              Example Workflow
            </span>
            <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
              {agent.workflowExample.title}
            </h2>
            <ol className="space-y-3">
              {agent.workflowExample.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-xs text-[#C8CBD6]">
                  <span className="font-mono text-[10px] text-[#65D6FF] mt-0.5">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <LinkButton
              href="/app/agents"
              variant="secondary"
              size="md"
              className="w-full mt-2"
            >
              Configure in Workspace
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
        </div>

        {/* Responsibilities */}
        <div className="rounded-3xl border border-white/[0.09] bg-[#10121A] p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA] mb-5">
            Illustrative Responsibilities
          </h2>
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {agent.responsibilities.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#141722]/75 p-4 text-sm text-[#D6D9E5]"
              >
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#42D99B]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Local Deterministic Simulator */}
        <AgentSimulatorClient
          agentName={agent.name}
          sampleInput={agent.sampleInput}
          sampleOutput={agent.sampleOutput}
          simulationLogs={agent.simulationLogs}
        />
      </div>
    </div>
  );
}
