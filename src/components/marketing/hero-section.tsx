"use client";

import * as React from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Play, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { DemoBadge } from "@/components/ui/badge";
import { HeroNeuralWrapper } from "@/components/visual/hero-neural-wrapper";
import { SIMULATED_HERO_ACTIVITY } from "@/data/demo-workspace";

export function HeroSection() {
  const heroRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 lg:min-h-[96dvh] flex flex-col justify-between"
    >
      {/* Architectural ambient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 nexora-grid-bg opacity-65 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_28%,#000_22%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-[12%] h-[560px] w-[560px] rounded-full bg-[#9C7BFF]/16 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[18%] right-[-4%] h-[460px] w-[460px] rounded-full bg-[#65D6FF]/11 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
        aria-hidden="true"
      />

      <div className="nexora-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Left: Editorial Hero Typography */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="hero-stagger inline-flex items-center gap-3 rounded-full border border-white/12 bg-[#10121A]/85 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9C7BFF] animate-nexora-pulse" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#A0A4B4]">
              Intelligence Infrastructure / <span className="text-[#F5F5FA]">001</span>
            </span>
          </div>

          <h1 className="hero-stagger display-hero uppercase text-[#F5F5FA]">
            Your Business.
            <br />
            <span className="text-gradient-violet">Reimagined.</span>
          </h1>

          <p className="hero-stagger max-w-xl text-base sm:text-lg md:text-[19px] leading-relaxed text-[#A0A4B4]">
            Connect your systems. Deploy intelligent workflows. Transform the way
            your business operates — unified inside one calm, enterprise-grade
            intelligence layer.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
            <LinkButton
              href="/platform"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore Platform
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <LinkButton
              href="#workflow-demo"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Play className="h-3.5 w-3.5 text-[#65D6FF]" />
              Experience the Demo
            </LinkButton>
          </div>

          <div className="hero-stagger flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-[#6B7085] font-mono">
            <span className="inline-flex items-center gap-2 text-[#A0A4B4]">
              <Sparkles className="h-3.5 w-3.5 text-[#9C7BFF]" />
              Think Beyond Automation.
            </span>
            <span className="hidden sm:inline text-white/15">|</span>
            <span>Concept SaaS · G8G Agency Portfolio</span>
          </div>
        </div>

        {/* Right: 3D Neural Object with Flowing Packets */}
        <div className="lg:col-span-5 relative h-[300px] sm:h-[400px] lg:h-[540px] w-full flex items-center justify-center">
          <div
            className="pointer-events-none absolute inset-x-8 bottom-8 h-24 rounded-full bg-[#9C7BFF]/14 blur-[56px]"
            aria-hidden="true"
          />
          <HeroNeuralWrapper />

          {/* Editorial Telemetry Corner Annotations */}
          <div className="pointer-events-none absolute top-4 right-2 hidden sm:flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0B0D14]/80 px-3 py-1 backdrop-blur-md">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B7085]">
              Nodes: <span className="text-[#F5F5FA]">38</span>
            </span>
            <span className="text-white/15">·</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B7085]">
              Packets: <span className="text-[#65D6FF]">LIVE</span>
            </span>
          </div>

          <div className="pointer-events-none absolute bottom-4 right-2 hidden sm:flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0D14]/85 px-3 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#42D99B]" />
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#A0A4B4]">
              NEURAL TOPOLOGY · INTERACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* Zero-Truncation Simulated Live Activity Strip */}
      <div className="nexora-container relative z-10 mt-12 lg:mt-16 flex flex-col gap-5">
        <div className="hero-stagger rounded-2xl border border-white/[0.09] bg-[#10121A]/80 backdrop-blur-xl px-4 py-3.5 sm:px-6 overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-5">
            <div className="flex items-center gap-3 shrink-0 lg:border-r lg:border-white/[0.08] lg:pr-5">
              <DemoBadge label="DEMO DATA" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A4B4] whitespace-nowrap">
                Simulated Feed
              </span>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-6 gap-y-2.5 flex-1 min-w-0">
              {SIMULATED_HERO_ACTIVITY.map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 text-xs whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#65D6FF]" />
                  <span className="text-[#E6E8F2]">{item.label}</span>
                  <span className="font-mono text-[10px] text-[#42D99B]">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <a
          href="#workflow-demo"
          className="hidden lg:inline-flex items-center gap-2 self-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B7085] hover:text-[#F5F5FA] transition-colors"
        >
          Scroll to explore workflow
          <ArrowDown className="h-3.5 w-3.5 text-[#9C7BFF]" />
        </a>
      </div>
    </section>
  );
}
