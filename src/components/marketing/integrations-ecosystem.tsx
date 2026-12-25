"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INTEGRATIONS_CATALOG } from "@/data/integrations";
import { SectionHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NexoraLogo } from "@/components/ui/nexora-logo";
import { cn } from "@/lib/utils";

// Orbital node positions in percentage coordinates for desktop hub-and-spoke stage
const NODE_POSITIONS = [
  { x: 14, y: 20 }, // Slack
  { x: 50, y: 12 }, // Google Sheets
  { x: 86, y: 20 }, // Gmail
  { x: 12, y: 66 }, // Notion
  { x: 88, y: 66 }, // HubSpot
  { x: 30, y: 86 }, // Salesforce
  { x: 70, y: 86 }, // Stripe
];

export function IntegrationsEcosystem() {
  const [hoveredId, setHoveredId] = React.useState<string>(
    INTEGRATIONS_CATALOG[0]!.id
  );
  const activeItem =
    INTEGRATIONS_CATALOG.find((i) => i.id === hoveredId) ??
    INTEGRATIONS_CATALOG[0]!;

  return (
    <section className="relative py-24 lg:py-32 border-t border-white/[0.06] overflow-hidden">
      <div className="nexora-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="ECOSYSTEM / 006"
            title={
              <>
                Your existing tools.{" "}
                <span className="text-gradient-aurora">Working together.</span>
              </>
            }
            description="Illustrative connector patterns showing how NEXORA AI models workflows across common business software. Hover any node to illuminate its blueprint."
          />
          <Link
            href="/app/integrations"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#65D6FF] hover:text-[#9BE6FF] shrink-0"
          >
            Inspect integration blueprints <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Desktop Interactive Hub-and-Spoke Orbital Stage */}
        <div className="hidden lg:grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-8 relative h-[460px] rounded-3xl border border-white/[0.09] bg-[#0B0D14] overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 nexora-grid-bg opacity-35"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 m-auto h-64 w-64 rounded-full bg-[#9C7BFF]/12 blur-[80px]"
              aria-hidden="true"
            />

            {/* Radiating SVG Pathways */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full pointer-events-none"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="34"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="0.25"
                strokeDasharray="1 1.5"
              />
              {INTEGRATIONS_CATALOG.map((item, idx) => {
                const pos = NODE_POSITIONS[idx] ?? { x: 50, y: 50 };
                const active = item.id === hoveredId;
                return (
                  <line
                    key={item.id}
                    x1="50"
                    y1="50"
                    x2={pos.x}
                    y2={pos.y}
                    stroke={
                      active ? "#65D6FF" : "rgba(156, 123, 255, 0.24)"
                    }
                    strokeWidth={active ? "0.55" : "0.28"}
                    strokeDasharray={active ? "1.6 1.2" : "none"}
                    className={active ? "animate-nexora-dash" : ""}
                  />
                );
              })}
            </svg>

            {/* Central Core Hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center h-28 w-28 rounded-full border border-[#9C7BFF]/55 bg-[#121022] shadow-[0_0_48px_rgba(156,123,255,0.28)]">
              <NexoraLogo size="sm" showWordmark={false} />
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#C7B4FF] mt-2">
                CORE
              </span>
            </div>

            {/* Orbital Tool Nodes */}
            {INTEGRATIONS_CATALOG.map((item, idx) => {
              const pos = NODE_POSITIONS[idx] ?? { x: 50, y: 50 };
              const active = item.id === hoveredId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onClick={() => setHoveredId(item.id)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition-all duration-250 cursor-pointer",
                    active
                      ? "border-[#65D6FF]/75 bg-[#151B2B] shadow-[0_0_28px_rgba(101,214,255,0.22)] scale-105"
                      : "border-white/[0.11] bg-[#131622]/95 hover:border-white/25"
                  )}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#1B1F30] font-mono text-[10px] font-semibold text-[#F5F5FA]">
                    {item.monogram}
                  </span>
                  <div className="text-left">
                    <span className="block text-xs font-semibold text-[#F5F5FA] whitespace-nowrap">
                      {item.name}
                    </span>
                    <span className="block font-mono text-[9px] text-[#6B7085] uppercase">
                      {item.badge === "Coming Soon" ? "Soon" : "Example"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Blueprint Detail Panel */}
          <div className="col-span-4 rounded-3xl border border-white/[0.09] bg-[#12141E] p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#65D6FF]/35 bg-[#65D6FF]/10 font-mono text-sm font-semibold text-[#8DE0FF]">
                  {activeItem.monogram}
                </div>
                <Badge
                  variant={
                    activeItem.badge === "Coming Soon" ? "warning" : "cyan"
                  }
                >
                  {activeItem.badge}
                </Badge>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-[#F5F5FA]">
                  {activeItem.name}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF] mt-1">
                  {activeItem.category}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#A0A4B4]">
                {activeItem.description}
              </p>

              <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7085]">
                  Illustrative Use Cases
                </span>
                {activeItem.exampleUseCases.map((useCase) => (
                  <p
                    key={useCase}
                    className="flex items-start gap-2 text-xs text-[#D6D9E5]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#65D6FF] shrink-0" />
                    {useCase}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-[#0A0C12] px-4 py-3 font-mono text-[10px] text-[#6B7085] flex items-center justify-between">
              <span>STATUS: NOT CONNECTED</span>
              <span className="text-[#65D6FF]">BLUEPRINT</span>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Compact Responsive Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:hidden">
          {INTEGRATIONS_CATALOG.map((item) => (
            <div
              key={item.id}
              className="nexora-hairline rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1A1D29] font-mono text-xs font-semibold text-[#F5F5FA]">
                    {item.monogram}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F5F5FA]">
                      {item.name}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9C7BFF]">
                      {item.category}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={item.badge === "Coming Soon" ? "warning" : "default"}
                >
                  {item.badge}
                </Badge>
              </div>
              <p className="text-xs leading-relaxed text-[#A0A4B4]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
