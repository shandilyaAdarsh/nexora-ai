"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  Headphones,
  Workflow,
  SearchCheck,
  Sparkles,
  Layers,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { AGENT_CATEGORIES, AGENT_PROFILES } from "@/data/agents";
import { Input } from "@/components/ui/input";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ICONS = {
  Headphones,
  Workflow,
  SearchCheck,
  Sparkles,
  Layers,
  FileText,
};

export function AgentsLibrary() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return AGENT_PROFILES.filter((agent) => {
      const matchCat = category === "all" || agent.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        agent.name.toLowerCase().includes(q) ||
        agent.description.toLowerCase().includes(q) ||
        agent.capabilities.some((c) => c.toLowerCase().includes(q)) ||
        agent.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-8">
      {/* Search + Category Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#10121A] p-4">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7085]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search agents or capabilities..."
            aria-label="Search AI agents"
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {AGENT_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={cn(
                "rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                category === cat.value
                  ? "bg-[#9C7BFF] text-[#08090D]"
                  : "bg-[#141722] text-[#A0A4B4] border border-white/[0.08] hover:text-[#F5F5FA]"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#10121A]/60 p-12 text-center">
          <p className="text-sm text-[#A0A4B4]">
            No agent profiles match your current search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-4 text-xs font-medium text-[#9C7BFF] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((agent) => {
            const Icon = ICONS[agent.iconName] ?? Workflow;
            return (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                className="nexora-hairline group rounded-3xl p-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#9C7BFF]/30 bg-[#9C7BFF]/12 text-[#9C7BFF]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <DemoBadge label={agent.demoStatus} />
                  </div>

                  <h2 className="font-display text-xl font-semibold text-[#F5F5FA] mt-5 group-hover:text-[#C7B4FF] transition-colors">
                    {agent.name}
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#65D6FF] mt-1">
                    {agent.categoryLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-[#A0A4B4] mt-3">
                    {agent.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {agent.capabilities.slice(0, 3).map((cap) => (
                      <Badge key={cap} variant="default">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] text-xs font-medium text-[#F5F5FA]">
                    <span>Inspect &amp; simulate</span>
                    <ArrowUpRight className="h-4 w-4 text-[#9C7BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
