import Link from "next/link";
import { ArrowLeft, CreditCard } from "lucide-react";
import { DemoBadge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";

export default function BillingSettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <Link
        href="/app/settings"
        className="inline-flex items-center gap-2 text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>

      <div>
        <DemoBadge label="CONCEPT PLACEHOLDER" />
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA] mt-2">
          Billing &amp; Plan
        </h1>
        <p className="text-sm text-[#A0A4B4] mt-1">
          No real billing provider is connected. Plans are illustrative concept tiers.
        </p>
      </div>

      <div className="rounded-2xl border border-white/[0.09] bg-[#141722] p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
              Current Concept Plan
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5FA]">
              Starter (Free Sandbox)
            </h2>
          </div>
          <CreditCard className="h-5 w-5 text-[#65D6FF]" />
        </div>

        <p className="text-xs leading-relaxed text-[#A0A4B4]">
          Payment collection is intentionally omitted in this concept SaaS
          application. To inspect all illustrative tiers, visit the pricing page.
        </p>

        <LinkButton href="/pricing" variant="secondary" size="md">
          View Concept Pricing Tiers
        </LinkButton>
      </div>
    </div>
  );
}
