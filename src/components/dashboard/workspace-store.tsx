"use client";

import * as React from "react";
import {
  DEFAULT_STARTER_DEFINITION,
  INITIAL_DEMO_ACTIVITY,
  INITIAL_DEMO_AGENTS,
  INITIAL_DEMO_WORKFLOWS,
} from "@/data/demo-workspace";
import type {
  AgentActivityRecord,
  AgentCategory,
  WorkflowDefinition,
  WorkflowRecord,
  WorkflowStatus,
  WorkspaceAgentRecord,
} from "@/types/domain";
import type { AppSession } from "@/lib/auth/session";

const STORAGE_KEY_WF = "nexora_demo_workflows_v1";
const STORAGE_KEY_AG = "nexora_demo_agents_v1";
const STORAGE_KEY_ACT = "nexora_demo_activity_v1";

interface WorkspaceContextValue {
  session: AppSession;
  workflows: WorkflowRecord[];
  agents: WorkspaceAgentRecord[];
  activity: AgentActivityRecord[];
  loading: boolean;
  createWorkflow: (input: {
    name: string;
    description: string;
    status?: WorkflowStatus;
    definition?: WorkflowDefinition;
  }) => Promise<WorkflowRecord>;
  updateWorkflow: (
    id: string,
    updates: Partial<Pick<WorkflowRecord, "name" | "description" | "status" | "definition" | "last_run_at">>
  ) => Promise<void>;
  deleteWorkflow: (id: string) => Promise<void>;
  createAgent: (input: {
    name: string;
    description: string;
    category: AgentCategory;
    enabled: boolean;
    tone: string;
    escalationThreshold: number;
  }) => Promise<WorkspaceAgentRecord>;
  updateAgent: (
    id: string,
    updates: Partial<Pick<WorkspaceAgentRecord, "name" | "description" | "category" | "enabled" | "configuration">>
  ) => Promise<void>;
  deleteAgent: (id: string) => Promise<void>;
  recordActivity: (
    agentId: string,
    eventType: string,
    message: string,
    status: "info" | "success" | "warning" | "error"
  ) => void;
}

const WorkspaceContext = React.createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({
  session,
  children,
}: {
  session: AppSession;
  children: React.ReactNode;
}) {
  const [workflows, setWorkflows] = React.useState<WorkflowRecord[]>(INITIAL_DEMO_WORKFLOWS);
  const [agents, setAgents] = React.useState<WorkspaceAgentRecord[]>(INITIAL_DEMO_AGENTS);
  const [activity, setActivity] = React.useState<AgentActivityRecord[]>(INITIAL_DEMO_ACTIVITY);
  const [loading, setLoading] = React.useState(true);
  const hydratedRef = React.useRef(false);

  React.useEffect(() => {
    async function load() {
      if (session.mode === "supabase") {
        try {
          const [wfRes, agRes] = await Promise.all([
            fetch("/api/workflows"),
            fetch("/api/agents"),
          ]);
          if (wfRes.ok) {
            const wfData = await wfRes.json();
            setWorkflows(wfData.workflows ?? []);
          }
          if (agRes.ok) {
            const agData = await agRes.json();
            setAgents(agData.agents ?? []);
          }
        } finally {
          setLoading(false);
          hydratedRef.current = true;
        }
        return;
      }

      // Demo sandbox: hydrate from localStorage safely
      try {
        const storedWf = localStorage.getItem(STORAGE_KEY_WF);
        const storedAg = localStorage.getItem(STORAGE_KEY_AG);
        const storedAct = localStorage.getItem(STORAGE_KEY_ACT);
        if (storedWf) setWorkflows(JSON.parse(storedWf));
        if (storedAg) setAgents(JSON.parse(storedAg));
        if (storedAct) setActivity(JSON.parse(storedAct));
      } catch {
        // Fallback to default seed data if storage is unavailable
      } finally {
        setLoading(false);
        hydratedRef.current = true;
      }
    }

    void load();
  }, [session.mode]);

  React.useEffect(() => {
    if (session.mode !== "demo-sandbox" || !hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY_WF, JSON.stringify(workflows));
    } catch {
      // Ignore quota errors
    }
  }, [workflows, session.mode]);

  React.useEffect(() => {
    if (session.mode !== "demo-sandbox" || !hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY_AG, JSON.stringify(agents));
    } catch {
      // Ignore quota errors
    }
  }, [agents, session.mode]);

  React.useEffect(() => {
    if (session.mode !== "demo-sandbox" || !hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY_ACT, JSON.stringify(activity));
    } catch {
      // Ignore quota errors
    }
  }, [activity, session.mode]);

  const createWorkflow = React.useCallback<WorkspaceContextValue["createWorkflow"]>(
    async (input) => {
      const def = input.definition ?? DEFAULT_STARTER_DEFINITION;
      if (session.mode === "supabase") {
        const res = await fetch("/api/workflows", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: input.name,
            description: input.description,
            status: input.status ?? "draft",
            definition: def,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create workflow");
        setWorkflows((prev) => [data.workflow, ...prev]);
        return data.workflow;
      }

      const now = new Date().toISOString();
      const record: WorkflowRecord = {
        id: `wf-${Date.now().toString(36)}`,
        workspace_id: session.workspaceId,
        name: input.name,
        description: input.description,
        definition: def,
        status: input.status ?? "draft",
        is_simulated: true,
        created_by: session.userId,
        last_run_at: null,
        created_at: now,
        updated_at: now,
      };
      setWorkflows((prev) => [record, ...prev]);
      return record;
    },
    [session]
  );

  const updateWorkflow = React.useCallback<WorkspaceContextValue["updateWorkflow"]>(
    async (id, updates) => {
      const now = new Date().toISOString();
      setWorkflows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, ...updates, updated_at: now } : w))
      );

      if (session.mode === "supabase") {
        await fetch(`/api/workflows/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
      }
    },
    [session.mode]
  );

  const deleteWorkflow = React.useCallback<WorkspaceContextValue["deleteWorkflow"]>(
    async (id) => {
      setWorkflows((prev) => prev.filter((w) => w.id !== id));
      if (session.mode === "supabase") {
        await fetch(`/api/workflows/${id}`, { method: "DELETE" });
      }
    },
    [session.mode]
  );

  const createAgent = React.useCallback<WorkspaceContextValue["createAgent"]>(
    async (input) => {
      if (session.mode === "supabase") {
        const res = await fetch("/api/agents", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create agent");
        setAgents((prev) => [data.agent, ...prev]);
        return data.agent;
      }

      const now = new Date().toISOString();
      const record: WorkspaceAgentRecord = {
        id: `ag-${Date.now().toString(36)}`,
        workspace_id: session.workspaceId,
        slug: null,
        name: input.name,
        description: input.description,
        category: input.category,
        configuration: {
          mode: "simulation",
          tone: input.tone,
          escalationThreshold: input.escalationThreshold,
        },
        enabled: input.enabled,
        is_simulated: true,
        created_at: now,
        updated_at: now,
      };
      setAgents((prev) => [record, ...prev]);
      return record;
    },
    [session]
  );

  const updateAgent = React.useCallback<WorkspaceContextValue["updateAgent"]>(
    async (id, updates) => {
      const now = new Date().toISOString();
      setAgents((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...updates, updated_at: now } : a))
      );

      if (session.mode === "supabase") {
        await fetch(`/api/agents/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
      }
    },
    [session.mode]
  );

  const deleteAgent = React.useCallback<WorkspaceContextValue["deleteAgent"]>(
    async (id) => {
      setAgents((prev) => prev.filter((a) => a.id !== id));
      if (session.mode === "supabase") {
        await fetch(`/api/agents/${id}`, { method: "DELETE" });
      }
    },
    [session.mode]
  );

  const recordActivity = React.useCallback<WorkspaceContextValue["recordActivity"]>(
    (agentId, eventType, message, status) => {
      const entry: AgentActivityRecord = {
        id: `act-${Date.now().toString(36)}`,
        workspace_id: session.workspaceId,
        agent_id: agentId,
        event_type: eventType,
        message,
        status,
        is_simulated: true,
        metadata: { demo: true },
        created_at: new Date().toISOString(),
      };
      setActivity((prev) => [entry, ...prev].slice(0, 25));
    },
    [session.workspaceId]
  );

  const value = React.useMemo<WorkspaceContextValue>(
    () => ({
      session,
      workflows,
      agents,
      activity,
      loading,
      createWorkflow,
      updateWorkflow,
      deleteWorkflow,
      createAgent,
      updateAgent,
      deleteAgent,
      recordActivity,
    }),
    [
      session,
      workflows,
      agents,
      activity,
      loading,
      createWorkflow,
      updateWorkflow,
      deleteWorkflow,
      createAgent,
      updateAgent,
      deleteAgent,
      recordActivity,
    ]
  );

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = React.useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider");
  }
  return ctx;
}
