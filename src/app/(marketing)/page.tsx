import type { Metadata } from "next";
import { Preloader } from "@/components/animation/preloader";
import { HeroSection } from "@/components/marketing/hero-section";
import { InteractiveWorkflowPreview } from "@/components/marketing/interactive-workflow-preview";
import { BentoShowcase } from "@/components/marketing/bento-showcase";
import { AgentsShowcase } from "@/components/marketing/agents-showcase";
import { WorkflowStorytelling } from "@/components/marketing/workflow-storytelling";
import { IntegrationsEcosystem } from "@/components/marketing/integrations-ecosystem";
import { AnalyticsPreview } from "@/components/marketing/analytics-preview";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "NEXORA AI — Think Beyond Automation.",
  description:
    "Connect systems, automate workflows, deploy intelligent AI agents, and understand your operations through one unified concept SaaS platform.",
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "NEXORA AI",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Fictional enterprise AI SaaS concept platform created for G8G Agency portfolio demonstration.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Preloader />
      <HeroSection />
      <InteractiveWorkflowPreview />
      <BentoShowcase />
      <AgentsShowcase />
      <WorkflowStorytelling />
      <IntegrationsEcosystem />
      <AnalyticsPreview />
      <FinalCta />
    </>
  );
}
