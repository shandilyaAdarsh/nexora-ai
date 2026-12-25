"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Clock } from "lucide-react";
import { RESOURCE_CATEGORIES, RESOURCES } from "@/data/resources";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn, formatDateLong } from "@/lib/utils";

export function ResourcesLibrary() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("All");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#10121A] p-4">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7085]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, tutorials, updates..."
            aria-label="Search resources"
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {RESOURCE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                category === cat
                  ? "bg-[#9C7BFF] text-[#08090D]"
                  : "bg-[#141722] text-[#A0A4B4] border border-white/[0.08] hover:text-[#F5F5FA]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#10121A]/60 p-12 text-center text-sm text-[#A0A4B4]">
          No resources match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              href={`/resources/${item.slug}`}
              className="nexora-hairline group rounded-3xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={item.featured ? "cyan" : "violet"}>
                    {item.category}
                  </Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#6B7085]">
                    <Clock className="h-3 w-3" />
                    {item.readingTime}
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5FA] leading-snug group-hover:text-[#C7B4FF] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#A0A4B4]">
                  {item.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/[0.07] text-xs text-[#6B7085]">
                <span>{formatDateLong(item.publishedAt)}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#F5F5FA]">
                  Read <ArrowUpRight className="h-3.5 w-3.5 text-[#9C7BFF]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
