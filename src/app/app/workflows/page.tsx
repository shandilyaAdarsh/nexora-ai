"use client";

import * as React from "react";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Search, Trash2, ArrowUpRight, Pencil, Check, X } from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatRelativeDate } from "@/lib/utils";

function WorkflowsListInner() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const { workflows, updateWorkflow, deleteWorkflow } = useWorkspace();
  const [query, setQuery] = React.useState(initialQuery);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editName, setEditName] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return workflows;
    return workflows.filter(
      (wf) =>
        wf.name.toLowerCase().includes(q) ||
        wf.description.toLowerCase().includes(q)
    );
  }, [workflows, query]);

  async function saveRename(id: string) {
    if (editName.trim().length >= 3) {
      await updateWorkflow(id, { name: editName.trim() });
    }
    setEditingId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
              Workflows
            </span>
            <DemoBadge label="LOCAL SIMULATOR" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
            Workflow Library
          </h1>
          <p className="text-sm text-[#A0A4B4] mt-1">
            Create, edit, rename, and run deterministic simulations on your workflows.
          </p>
        </div>

        <LinkButton href="/app/workflows/new" variant="primary" size="md">
          <Plus className="h-4 w-4" />
          Create Workflow
        </LinkButton>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7085]" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workflows..."
          aria-label="Search workflows"
          className="pl-10"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#10121A]/70 p-12 text-center space-y-4">
          <p className="text-sm text-[#A0A4B4]">
            No workflows found. Create your first simulated workflow to open the builder.
          </p>
          <LinkButton href="/app/workflows/new" variant="secondary" size="sm">
            <Plus className="h-4 w-4" />
            New Workflow
          </LinkButton>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((wf) => (
            <div
              key={wf.id}
              className="rounded-2xl border border-white/[0.09] bg-[#141722] p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  {editingId === wf.id ? (
                    <div className="flex items-center gap-2 flex-1">
                      <Input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-8 text-xs"
                        aria-label="Rename workflow"
                      />
                      <button
                        type="button"
                        onClick={() => void saveRename(wf.id)}
                        aria-label="Save workflow name"
                        className="text-[#42D99B] cursor-pointer"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        aria-label="Cancel rename"
                        className="text-[#A0A4B4] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <Link
                      href={`/app/workflows/${wf.id}`}
                      className="font-display text-xl font-semibold text-[#F5F5FA] hover:text-[#C7B4FF] transition-colors truncate"
                    >
                      {wf.name}
                    </Link>
                  )}
                  <Badge variant={wf.status === "active" ? "success" : "default"}>
                    {wf.status}
                  </Badge>
                </div>
                <p className="text-xs leading-relaxed text-[#A0A4B4]">
                  {wf.description || "No description provided."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/[0.07] text-xs">
                <span className="font-mono text-[10px] text-[#6B7085]">
                  {wf.definition.nodes.length} nodes · Updated{" "}
                  {formatRelativeDate(wf.updated_at)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(wf.id);
                      setEditName(wf.name);
                    }}
                    aria-label={`Rename ${wf.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#A0A4B4] hover:text-[#F5F5FA] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteWorkflow(wf.id)}
                    aria-label={`Delete ${wf.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#A0A4B4] hover:border-[#FF7272]/40 hover:text-[#FF7272] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    href={`/app/workflows/${wf.id}`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#9C7BFF]/15 border border-[#9C7BFF]/30 px-3 text-xs font-medium text-[#C7B4FF] hover:bg-[#9C7BFF]/25"
                  >
                    Builder <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function WorkflowsPage() {
  return (
    <Suspense fallback={<div className="h-48 rounded-2xl bg-[#10121A] animate-pulse" />}>
      <WorkflowsListInner />
    </Suspense>
  );
}
