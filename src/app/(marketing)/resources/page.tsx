import type { Metadata } from "next";
import { DemoBadge } from "@/components/ui/badge";
import { ResourcesLibrary } from "@/components/marketing/resources-library";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Illustrative articles, tutorials, automation guides, and concept release updates for NEXORA AI.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="nexora-container">
        <div className="max-w-3xl space-y-5 mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9C7BFF]">
              RESOURCE HUB / CMS-READY
            </span>
            <DemoBadge label="ILLUSTRATIVE CONTENT" />
          </div>
          <h1 className="display-section text-[#F5F5FA]">
            Guides for calm,{" "}
            <span className="text-gradient-violet">intelligent operations.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#A0A4B4]">
            Explore workflow architecture guides, multi-tenant RLS patterns, and
            tutorials built around the NEXORA AI concept platform.
          </p>
        </div>

        <ResourcesLibrary />
      </div>
    </div>
  );
}
