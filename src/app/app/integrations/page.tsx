"use client";

import * as React from "react";
import { X, Info } from "lucide-react";
import { INTEGRATIONS_CATALOG } from "@/data/integrations";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { IntegrationItem } from "@/types/domain";

export default function AppIntegrationsPage() {
  const [selected, setSelected] = React.useState<IntegrationItem | null>(null);
  const [demoStates, setDemoStates] = React.useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
            Integrations
          </span>
          <DemoBadge label="EXAMPLES ONLY — NOT CONNECTED" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
          Integration Blueprints
        </h1>
        <p className="text-sm text-[#A0A4B4] max-w-2xl">
          Inspect illustrative connector patterns. Live OAuth connections are
          not active in this concept build — no integration will ever falsely
          display as &ldquo;Connected.&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {INTEGRATIONS_CATALOG.map((item) => {
          const demoConfigured = Boolean(demoStates[item.id]);
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-white/[0.09] bg-[#141722] p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1A1D29] font-mono text-xs font-semibold text-[#F5F5FA]">
                    {item.monogram}
                  </div>
                  <Badge
                    variant={
                      item.badge === "Coming Soon"
                        ? "warning"
                        : demoConfigured
                          ? "cyan"
                          : "default"
                    }
                  >
                    {demoConfigured ? "Mock Config Saved" : item.badge}
                  </Badge>
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
                    {item.name}
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C7BFF] mt-0.5">
                    {item.category}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[#A0A4B4]">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/[0.07]">
                <span className="font-mono text-[10px] text-[#6B7085]">
                  STATUS: NOT CONNECTED
                </span>
                <Button
                  onClick={() => setSelected(item)}
                  variant="secondary"
                  size="sm"
                >
                  Inspect
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} blueprint`}
            className="w-full max-w-md rounded-2xl border border-white/12 bg-[#10121A] p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="demo">BLUEPRINT ONLY</Badge>
                <h2 className="font-display text-2xl font-semibold text-[#F5F5FA] mt-2">
                  {selected.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="text-[#A0A4B4] hover:text-[#F5F5FA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl border border-[#65D6FF]/25 bg-[#65D6FF]/[0.06] p-3.5 flex items-start gap-2.5 text-xs text-[#C8CBD6]">
              <Info className="h-4 w-4 text-[#65D6FF] shrink-0 mt-0.5" />
              <span>
                No external credentials are requested or stored. Toggling below
                only marks a local mock schema preview.
              </span>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A0A4B4]">
                Example Use Cases
              </span>
              <ul className="mt-2 space-y-1.5 text-xs text-[#D6D9E5]">
                {selected.exampleUseCases.map((u) => (
                  <li key={u}>• {u}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
                Close
              </Button>
              {selected.badge !== "Coming Soon" && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setDemoStates((prev) => ({
                      ...prev,
                      [selected.id]: !prev[selected.id],
                    }));
                    setSelected(null);
                  }}
                >
                  {demoStates[selected.id]
                    ? "Clear Mock Config"
                    : "Save Mock Schema Preview"}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
