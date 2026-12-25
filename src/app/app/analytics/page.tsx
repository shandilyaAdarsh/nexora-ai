"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  SIMULATED_AGENT_DISTRIBUTION,
  SIMULATED_ANALYTICS_SERIES,
} from "@/data/demo-workspace";
import { DemoBadge } from "@/components/ui/badge";

const PIE_COLORS = ["#9C7BFF", "#65D6FF", "#42D99B", "#F4C76A"];

export default function AppAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
            Analytics
          </span>
          <DemoBadge label="DEMO DATA" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
          Simulation Analytics
        </h1>
        <p className="text-sm text-[#A0A4B4]">
          All metrics and charts below use clearly labeled seeded demonstration data.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
                Daily Workflow Executions
              </h2>
              <p className="text-xs text-[#6B7085]">Simulated total vs. completed runs</p>
            </div>
            <DemoBadge label="SIMULATED" />
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SIMULATED_ANALYTICS_SERIES}>
                <defs>
                  <linearGradient id="anV" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9C7BFF" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#9C7BFF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="anC" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#42D99B" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#42D99B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="#6B7085" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7085" fontSize={11} tickLine={false} axisLine={false} width={32} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#141722",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="executions" name="Executions" stroke="#9C7BFF" strokeWidth={2} fill="url(#anV)" />
                <Area type="monotone" dataKey="completed" name="Completed" stroke="#42D99B" strokeWidth={2} fill="url(#anC)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 sm:p-6 flex flex-col">
          <div className="mb-4">
            <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
              Agent Activity Share
            </h2>
            <p className="text-xs text-[#6B7085]">Illustrative distribution</p>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SIMULATED_AGENT_DISTRIBUTION}
                  dataKey="runs"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={4}
                >
                  {SIMULATED_AGENT_DISTRIBUTION.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#141722",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2">
            {SIMULATED_AGENT_DISTRIBUTION.map((entry, i) => (
              <div key={entry.name} className="flex items-center gap-2 text-xs text-[#C8CBD6]">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                />
                <span className="truncate">{entry.name}</span>
                <span className="font-mono text-[10px] text-[#6B7085] ml-auto">
                  {entry.share}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-12 rounded-2xl border border-white/[0.09] bg-[#10121A] p-5 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
                Average Simulated Processing Time (ms)
              </h2>
              <p className="text-xs text-[#6B7085]">Deterministic dry-run latency profile</p>
            </div>
            <DemoBadge label="DEMO DATA" />
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SIMULATED_ANALYTICS_SERIES}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="#6B7085" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7085" fontSize={11} tickLine={false} axisLine={false} width={38} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#141722",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="avgMs" name="Avg ms (sim)" fill="#65D6FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
