"use client";

import * as React from "react";
import Link from "next/link";
import { Bot, Plus, Power, Trash2, ArrowUpRight, X } from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import type { AgentCategory } from "@/types/domain";
import { cn } from "@/lib/utils";

export default function AppAgentsPage() {
  const { agents, createAgent, updateAgent, deleteAgent, recordActivity } =
    useWorkspace();
  const [showCreate, setShowCreate] = React.useState(false);
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [category, setCategory] = React.useState<AgentCategory>("operations");
  const [tone, setTone] = React.useState("concise-enterprise");
  const [threshold, setThreshold] = React.useState("0.8");
  const [formError, setFormError] = React.useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 3 || description.trim().length < 10) {
      setFormError("Provide a name (3+ chars) and description (10+ chars).");
      return;
    }
    setFormError("");
    const created = await createAgent({
      name: name.trim(),
      description: description.trim(),
      category,
      enabled: true,
      tone,
      escalationThreshold: Number(threshold) || 0.8,
    });
    recordActivity(
      created.id,
      "agent.created",
      `Created simulated agent profile "${created.name}".`,
      "info"
    );
    setName("");
    setDescription("");
    setShowCreate(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
              AI Agents
            </span>
            <DemoBadge label="SIMULATED WORKFORCE" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
            Workspace Agents
          </h1>
          <p className="text-sm text-[#A0A4B4] mt-1">
            Create custom agent configurations, toggle availability, and inspect activity logs.
          </p>
        </div>

        <Button
          onClick={() => setShowCreate((v) => !v)}
          variant="primary"
          size="md"
        >
          {showCreate ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showCreate ? "Close Form" : "New Agent"}
        </Button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-[#9C7BFF]/35 bg-[#141722] p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
            Create Custom Agent Profile
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="ag-name">Name *</Label>
              <Input
                id="ag-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Compliance Reviewer Agent"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ag-cat">Category</Label>
              <Select
                id="ag-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as AgentCategory)}
              >
                <option value="operations">Operations</option>
                <option value="customer-support">Customer Support</option>
                <option value="research">Research</option>
                <option value="marketing">Marketing</option>
                <option value="productivity">Productivity</option>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ag-desc">Description *</Label>
            <Textarea
              id="ag-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain what this simulated agent reviews or summarizes..."
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="ag-tone">Response Tone</Label>
              <Input
                id="ag-tone"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ag-threshold">Escalation Threshold (0.1–1.0)</Label>
              <Input
                id="ag-threshold"
                type="number"
                step="0.05"
                min="0.1"
                max="1"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
              />
            </div>
          </div>

          {formError && <p className="text-xs text-[#FF7272]">{formError}</p>}
          <Button type="submit" variant="primary" size="md">
            Save Agent
          </Button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="rounded-2xl border border-white/[0.09] bg-[#141722] p-5 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#9C7BFF]/30 bg-[#9C7BFF]/12 text-[#9C7BFF]">
                  <Bot className="h-5 w-5" />
                </span>
                <Badge variant={agent.enabled ? "success" : "default"}>
                  {agent.enabled ? "Enabled (Sim)" : "Paused"}
                </Badge>
              </div>
              <div>
                <Link
                  href={`/app/agents/${agent.id}`}
                  className="font-display text-xl font-semibold text-[#F5F5FA] hover:text-[#C7B4FF] transition-colors"
                >
                  {agent.name}
                </Link>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#65D6FF] mt-0.5">
                  {agent.category}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-[#A0A4B4]">
                {agent.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/[0.07]">
              <button
                type="button"
                onClick={() => {
                  const next = !agent.enabled;
                  void updateAgent(agent.id, { enabled: next });
                  recordActivity(
                    agent.id,
                    next ? "agent.enabled" : "agent.paused",
                    `${agent.name} ${next ? "enabled" : "paused"} in local workspace.`,
                    "info"
                  );
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  agent.enabled
                    ? "border-[#42D99B]/35 bg-[#42D99B]/10 text-[#6EE8B5]"
                    : "border-white/10 bg-[#10121A] text-[#A0A4B4]"
                )}
              >
                <Power className="h-3.5 w-3.5" />
                {agent.enabled ? "Disable" : "Enable"}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void deleteAgent(agent.id)}
                  aria-label={`Delete ${agent.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#A0A4B4] hover:border-[#FF7272]/40 hover:text-[#FF7272] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <Link
                  href={`/app/agents/${agent.id}`}
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-white/[0.06] border border-white/10 px-3 text-xs text-[#F5F5FA] hover:border-[#9C7BFF]/45"
                >
                  Configure <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
