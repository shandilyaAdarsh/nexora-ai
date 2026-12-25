"use client";

import * as React from "react";
import { Check, Minus } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Explore the concept platform and run local workflow simulations.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    priceLabel: "Free",
    cta: "Start Exploring",
    ctaHref: "/signup",
    highlighted: false,
    features: [
      "Limited workflow simulations (local)",
      "Basic workspace dashboard",
      "Public AI agent catalog access",
      "Community articles & tutorials",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Illustrative team tier for managing workflows, agents, and analytics.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    priceLabel: null,
    cta: "Try Concept Workspace",
    ctaHref: "/signup?plan=growth",
    highlighted: true,
    badge: "Concept Tier",
    features: [
      "Expanded workflow definitions",
      "Custom agent configuration & toggles",
      "Simulated execution history & charts",
      "Example integration blueprints",
      "Multi-member workspace role model",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Custom architectural concept for multi-workspace governance.",
    monthlyPrice: null,
    yearlyPrice: null,
    priceLabel: "Custom",
    cta: "Talk to Our Team",
    ctaHref: "/contact",
    highlighted: false,
    features: [
      "Advanced workspace permissions & RLS",
      "Custom workflow & adapter blueprints",
      "Dedicated environment onboarding notes",
      "Priority architectural review",
    ],
  },
];

const COMPARISON = [
  { feature: "Visual Workflow Builder", starter: true, growth: true, enterprise: true },
  { feature: "Deterministic Local Simulator", starter: true, growth: true, enterprise: true },
  { feature: "Custom Agent Configurations", starter: false, growth: true, enterprise: true },
  { feature: "Analytics Dashboard (Demo Data)", starter: "Basic", growth: "Full", enterprise: "Full" },
  { feature: "PostgreSQL RLS Multi-Tenancy", starter: true, growth: true, enterprise: true },
  { feature: "Custom Integration Blueprints", starter: false, growth: "Standard", enterprise: "Custom" },
  { feature: "Dedicated Architecture Review", starter: false, growth: false, enterprise: true },
];

export function PricingClient() {
  const [interval, setInterval] = React.useState<"monthly" | "yearly">("monthly");

  return (
    <div className="space-y-16">
      {/* Billing Toggle */}
      <div className="flex flex-col items-center gap-4">
        <div
          role="group"
          aria-label="Billing interval"
          className="inline-flex items-center rounded-xl border border-white/10 bg-[#10121A] p-1"
        >
          <button
            type="button"
            onClick={() => setInterval("monthly")}
            aria-pressed={interval === "monthly"}
            className={cn(
              "rounded-lg px-4 py-2 text-xs font-medium transition-all cursor-pointer",
              interval === "monthly"
                ? "bg-[#9C7BFF] text-[#08090D]"
                : "text-[#A0A4B4] hover:text-[#F5F5FA]"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setInterval("yearly")}
            aria-pressed={interval === "yearly"}
            className={cn(
              "rounded-lg px-4 py-2 text-xs font-medium transition-all cursor-pointer inline-flex items-center gap-2",
              interval === "yearly"
                ? "bg-[#9C7BFF] text-[#08090D]"
                : "text-[#A0A4B4] hover:text-[#F5F5FA]"
            )}
          >
            Yearly
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 font-mono text-[9px] uppercase",
                interval === "yearly"
                  ? "bg-[#08090D]/15 text-[#08090D]"
                  : "bg-[#42D99B]/15 text-[#42D99B]"
              )}
            >
              -20%
            </span>
          </button>
        </div>
        <DemoBadge label="CONCEPT PRICING — NOT A COMMERCIAL OFFER" />
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
        {PLANS.map((plan) => {
          const price =
            interval === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;

          return (
            <div
              key={plan.id}
              className={cn(
                "rounded-3xl border p-7 sm:p-8 flex flex-col justify-between gap-8 transition-all",
                plan.highlighted
                  ? "border-[#9C7BFF]/60 bg-gradient-to-b from-[#19162B] to-[#11131D] shadow-[0_0_48px_rgba(156,123,255,0.16)]"
                  : "border-white/[0.09] bg-[#141722]/85"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-[#F5F5FA]">
                    {plan.name}
                  </h2>
                  {plan.badge && <Badge variant="violet">{plan.badge}</Badge>}
                </div>
                <p className="text-sm text-[#A0A4B4] mt-2 leading-relaxed">
                  {plan.tagline}
                </p>

                <div className="mt-7 pb-6 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold text-[#F5F5FA] tabular-nums">
                      {price === null ? plan.priceLabel : price === 0 ? "Free" : `$${price}`}
                    </span>
                    {price !== null && price > 0 && (
                      <span className="text-sm text-[#A0A4B4]">
                        / month
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B7085] mt-2">
                    {price === null
                      ? "Scoped per organization (concept)"
                      : price === 0
                        ? "No payment required"
                        : interval === "yearly"
                          ? `Billed $${price * 12}/year (concept price)`
                          : "Billed monthly (concept price)"}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[#D6D9E5]"
                    >
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#42D99B]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <LinkButton
                href={plan.ctaHref}
                variant={plan.highlighted ? "primary" : "secondary"}
                size="lg"
                className="w-full"
              >
                {plan.cta}
              </LinkButton>
            </div>
          );
        })}
      </div>

      {/* Feature Comparison Table */}
      <div className="rounded-3xl border border-white/[0.09] bg-[#10121A] overflow-hidden">
        <div className="px-6 py-5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-[#F5F5FA]">
            Concept Feature Comparison
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7085]">
            Illustrative Only
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] text-[#A0A4B4] font-mono text-[11px] uppercase tracking-[0.12em]">
                <th className="px-6 py-4 font-medium">Capability</th>
                <th className="px-6 py-4 font-medium">Starter</th>
                <th className="px-6 py-4 font-medium text-[#C7B4FF]">Growth</th>
                <th className="px-6 py-4 font-medium">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {COMPARISON.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02]">
                  <td className="px-6 py-4 text-[#F5F5FA]">{row.feature}</td>
                  {[row.starter, row.growth, row.enterprise].map((cell, idx) => (
                    <td key={idx} className="px-6 py-4 text-[#A0A4B4]">
                      {cell === true ? (
                        <Check className="h-4 w-4 text-[#42D99B]" />
                      ) : cell === false ? (
                        <Minus className="h-4 w-4 text-[#4B5063]" />
                      ) : (
                        <span className="text-xs font-mono text-[#D6D9E5]">
                          {cell}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
