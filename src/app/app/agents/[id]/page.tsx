"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Save, Play, CheckCircle2 } from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { formatRelativeDate } from "@/lib/utils";

export default function AppAgentDetailPage() {
  const params = useParams<{ id: string }>();
  const { agents } = useWorkspace();
  const agent = agents.find((a) => a.id === params.id);

  if (!agent) {
    return (
      <div className="rounded-2xl border border-white/[0.09] bg-[#10121A] p-12 text-center space-y-4">
        <h1 className="font-display text-2xl font-semibold text-[#F5F5FA]">
          Agent not found
        </h1>
        <LinkButton href="/app/agents" variant="secondary">
          Back to AI Agents
        </LinkButton>
      </div>
    );
  }

  return <AgentConfigEditor key={agent.id} agent={agent} />;
}

function AgentConfigEditor({
  agent,
}: {
  agent: ReturnType<typeof useWorkspace>["agents"][number];
}) {
  const { activity, updateAgent, recordActivity } = useWorkspace();
  const [name, setName] = React.useState(agent.name);
  const [description, setDescription] = React.useState(agent.description);
  const [enabled, setEnabled] = React.useState(agent.enabled);
  const [tone, setTone] = React.useState(
    String(agent.configuration?.tone ?? "concise-enterprise")
  );
  const [threshold, setThreshold] = React.useState(
    String(agent.configuration?.escalationThreshold ?? 0.8)
  );
  const [savedNotice, setSavedNotice] = React.useState(false);

  const agentHistory = activity.filter((a) => a.agent_id === agent.id);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    await updateAgent(agent.id, {
      name: name.trim() || agent.name,
      description: description.trim(),
      enabled,
      configuration: {
        ...agent.configuration,
        mode: "simulation",
        tone,
        escalationThreshold: Number(threshold) || 0.8,
      },
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  }

  function runTestSimulation() {
    recordActivity(
      agent.id,
      "agent.simulation_completed",
      `Local test run completed for ${agent.name} (threshold=${threshold}, tone=${tone}).`,
      "success"
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <Link
        href="/app/agents"
        className="inline-flex items-center gap-2 text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to AI Agents
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <DemoBadge label="SIMULATION PROFILE" />
          <h1 className="font-display text-3xl font-semibold text-[#F5F5FA] mt-2">
            {agent.name}
          </h1>
          <p className="font-mono text-xs text-[#65D6FF] mt-1">{agent.category}</p>
        </div>
        <Button onClick={runTestSimulation} variant="secondary" size="md">
          <Play className="h-4 w-4 text-[#65D6FF]" />
          Run Local Test
        </Button>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-white/[0.09] bg-[#141722] p-6 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="detail-name">Agent Name</Label>
          <Input
            id="detail-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="detail-desc">Description</Label>
          <Textarea
            id="detail-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="detail-tone">Tone</Label>
            <Input
              id="detail-tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="detail-threshold">Escalation Threshold</Label>
            <Input
              id="detail-threshold"
              type="number"
              step="0.05"
              min="0.1"
              max="1"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
            />
          </div>
        </div>
        <label className="inline-flex items-center gap-2.5 text-sm text-[#D6D9E5] cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="h-4 w-4 accent-[#9C7BFF]"
          />
          Agent enabled in workspace simulation
        </label>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
          {savedNotice && (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" />
              Saved
            </Badge>
          )}
        </div>
      </form>

      <div className="rounded-2xl border border-white/[0.09] bg-[#10121A] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
            Activity History
          </h2>
          <DemoBadge label="DEMO LOG" />
        </div>
        {agentHistory.length === 0 ? (
          <p className="text-xs text-[#6B7085]">
            No activity recorded yet. Click &ldquo;Run Local Test&rdquo; above.
          </p>
        ) : (
          <div className="space-y-2.5">
            {agentHistory.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.07] bg-[#141722] p-3.5 text-xs"
              >
                <div className="space-y-1">
                  <Badge variant={item.status === "success" ? "success" : "cyan"}>
                    {item.event_type}
                  </Badge>
                  <p className="text-[#D6D9E5]">{item.message}</p>
                </div>
                <span className="font-mono text-[10px] text-[#6B7085] shrink-0">
                  {formatRelativeDate(item.created_at)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
