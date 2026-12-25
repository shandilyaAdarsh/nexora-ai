"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, GitBranch, Bot, Activity } from "lucide-react";
import { SectionHeader } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    title: "Connect your systems.",
    description:
      "Map triggers, intake payloads, and operational datasets into a clean shared contract — starting safely with illustrative schemas before connecting external tools.",
    icon: Layers,
    detail: "Schema-first adapters · Role-scoped boundaries",
    accent: "#65D6FF",
  },
  {
    number: "02",
    title: "Define your workflow.",
    description:
      "Compose visual graphs with triggers, data normalization, AI classification nodes, threshold conditions, and review gates on an intuitive dark canvas.",
    icon: GitBranch,
    detail: "6 modular node types · Topological dry-run engine",
    accent: "#9C7BFF",
  },
  {
    number: "03",
    title: "Deploy intelligent agents.",
    description:
      "Assign focused Support, Operations, and Research agents to specific queues with adjustable escalation thresholds and instant enable/disable controls.",
    icon: Bot,
    detail: "Human-in-the-loop defaults · Per-agent config",
    accent: "#42D99B",
  },
  {
    number: "04",
    title: "Monitor performance.",
    description:
      "Inspect step-level execution traces, simulated latency bands, and workspace-isolated audit logs from one unified command center.",
    icon: Activity,
    detail: "PostgreSQL RLS isolation · Clear demo labeling",
    accent: "#F4C76A",
  },
];

export function WorkflowStorytelling() {
  const containerRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".story-step", {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-list",
          start: "top 80%",
          once: true,
        },
      });

      gsap.fromTo(
        ".story-spine-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".story-list",
            start: "top 72%",
            end: "bottom 58%",
            scrub: 0.5,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 border-t border-white/[0.06] bg-[#0A0C12]"
    >
      <div className="nexora-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Sticky left editorial header (natural scroll, no hijacking) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="HOW NEXORA WORKS / 005"
              title={
                <>
                  Automation that{" "}
                  <span className="text-gradient-violet">
                    understands your business.
                  </span>
                </>
              }
              description="Move from scattered manual handoffs to transparent, auditable intelligence in four deliberate stages — never skipping safety checks."
            />

            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#10121A] p-5 max-w-md">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#65D6FF]">
                Design Principle
              </span>
              <p className="text-sm text-[#A0A4B4] mt-2 leading-relaxed">
                Every workflow begins in local simulation mode so teams can
                validate branching logic and output shape before connecting live
                external services.
              </p>
            </div>
          </div>

          {/* Right: 4 Scroll-Triggered Step Cards connected by a scrubbed vertical spine */}
          <div className="story-list relative lg:col-span-7 pl-7 sm:pl-10 flex flex-col gap-5">
            {/* Base track */}
            <div
              aria-hidden="true"
              className="absolute left-[9px] sm:left-[13px] top-6 bottom-6 w-[2px] rounded-full bg-white/[0.08]"
            />
            {/* Scrubbed glowing progress spine */}
            <div
              aria-hidden="true"
              className="story-spine-fill absolute left-[9px] sm:left-[13px] top-6 bottom-6 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#65D6FF] via-[#9C7BFF] to-[#42D99B]"
            />

            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="story-step relative nexora-hairline rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start"
                >
                  {/* Spine Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[33px] top-9 h-3.5 w-3.5 rounded-full border-2 border-[#0A0C12]"
                    style={{
                      backgroundColor: step.accent,
                      boxShadow: `0 0 14px ${step.accent}88`,
                    }}
                  />

                  <div className="flex sm:flex-col items-center sm:items-start gap-4 shrink-0">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#1A1D29]"
                      style={{ color: step.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className="font-mono text-2xl font-semibold tracking-tight"
                      style={{ color: step.accent }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div className="space-y-3 min-w-0">
                    <h3 className="font-display text-2xl font-semibold text-[#F5F5FA]">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#A0A4B4]">
                      {step.description}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B7085] pt-1">
                      {step.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
