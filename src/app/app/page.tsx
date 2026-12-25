"use client";

import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  Plus,
  Workflow,
  Bot,
  Activity,
  ArrowUpRight,
  Play,
} from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { SIMULATED_ANALYTICS_SERIES } from "@/data/demo-workspace";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { formatRelativeDate } from "@/lib/utils";

export default function DashboardOverviewPage() {
  const { session, workflows, agents, activity } = useWorkspace();
  const activeAgents = agents.filter((a) => a.enabled).length;
  const activeWorkflows = workflows.filter((w) => w.status === "active").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
              Overview
            </span>
            <DemoBadge label="DEMO DATA" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F5FA]">
            Welcome back, {session.fullName.split(" ")[0]}.
          </h1>
          <p className="text-sm text-[#A0A4B4] mt-1">
            Monitor simulated workflows, active agents, and workspace telemetry.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <LinkButton href="/app/workflows/new" variant="primary" size="md">
            <Plus className="h-4 w-4" />
            New Workflow
          </LinkButton>
          <LinkButton href="/app/agents" variant="secondary" size="md">
            Manage Agents
          </LinkButton>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Workflows",
            value: workflows.length,
            note: `${activeWorkflows} active`,
            icon: Workflow,
            accent: "#9C7BFF",
          },
          {
            label: "Active Agents",
            value: activeAgents,
            note: `${agents.length} configured`,
            icon: Bot,
            accent: "#65D6FF",
          },
          {
            label: "Simulated Runs (7d)",
            value: 374,
            note: "Demo dataset",
            icon: Play,
            accent: "#42D99B",
          },
          {
            label: "Recent Events",
            value: activity.length,
            note: "Simulated audit log",
            icon: Activity,
            accent: "#F4C76A",
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-white/[0.09] bg-[#141722] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A4B4]">
                  {kpi.label}
                </span>
                <Icon className="h-4 w-4" style={{ color: kpi.accent }} />
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#F5F5FA] tabular-nums">
                  {kpi.value}
                </p>
                <p className="text-xs text-[#6B7085] mt-1">{kpi.note}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart + Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
                Usage Overview
              </h2>
              <p className="text-xs text-[#6B7085]">
                Simulated weekly execution volume
              </p>
            </div>
            <Link
              href="/app/analytics"
              className="inline-flex items-center gap-1 text-xs text-[#9C7BFF] hover:underline"
            >
              Full analytics <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SIMULATED_ANALYTICS_SERIES}>
                <defs>
                  <linearGradient id="dashViolet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9C7BFF" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#9C7BFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="#6B7085" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7085" fontSize={11} tickLine={false} axisLine={false} width={30} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#141722",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="executions"
                  name="Simulated Runs"
                  stroke="#9C7BFF"
                  strokeWidth={2}
                  fill="url(#dashViolet)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
              Recent Activity
            </h2>
            <Badge variant="demo">SIMULATED</Badge>
          </div>
          <div className="space-y-3 flex-1 overflow-y-auto">
            {activity.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/[0.07] bg-[#141722] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={
                      item.status === "success"
                        ? "success"
                        : item.status === "warning"
                          ? "warning"
                          : item.status === "error"
                            ? "error"
                            : "cyan"
                    }
                  >
                    {item.status}
                  </Badge>
                  <span className="font-mono text-[10px] text-[#6B7085]">
                    {formatRelativeDate(item.created_at)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#D6D9E5]">
                  {item.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workflows + Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
              Workspace Workflows
            </h2>
            <Link
              href="/app/workflows"
              className="text-xs text-[#9C7BFF] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {workflows.slice(0, 4).map((wf) => (
              <Link
                key={wf.id}
                href={`/app/workflows/${wf.id}`}
                className="flex items-center justify-between gap-4 py-3.5 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#F5F5FA] truncate">
                    {wf.name}
                  </p>
                  <p className="text-xs text-[#6B7085] truncate mt-0.5">
                    {wf.definition.nodes.length} nodes · Updated{" "}
                    {formatRelativeDate(wf.updated_at)}
                  </p>
                </div>
                <Badge variant={wf.status === "active" ? "success" : "default"}>
                  {wf.status}
                </Badge>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#F5F5FA] mb-2">
            Quick Actions
          </h2>
          {[
            { href: "/app/workflows/new", label: "Create visual workflow" },
            { href: "/app/agents", label: "Configure AI agents" },
            { href: "/app/integrations", label: "Inspect integration blueprints" },
            { href: "/app/settings/profile", label: "Update workspace profile" },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#141722] px-4 py-3 text-sm text-[#D6D9E5] hover:border-[#9C7BFF]/45 hover:text-[#F5F5FA] transition-colors"
            >
              <span>{action.label}</span>
              <ArrowUpRight className="h-4 w-4 text-[#9C7BFF]" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
