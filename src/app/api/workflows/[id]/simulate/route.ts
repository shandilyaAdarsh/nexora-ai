import { NextResponse } from "next/server";
import { getVerifiedAppSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { runDeterministicWorkflowSimulation } from "@/lib/workflows/simulator";
import type { WorkflowDefinition } from "@/types/domain";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, context: RouteContext) {
  const session = await getVerifiedAppSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name : "Workflow Simulation";
    const definition = body.definition as WorkflowDefinition | undefined;

    if (!definition || !Array.isArray(definition.nodes) || !Array.isArray(definition.edges)) {
      return NextResponse.json(
        { error: "Valid workflow definition (nodes, edges) is required." },
        { status: 400 }
      );
    }

    const result = runDeterministicWorkflowSimulation(id, name, definition);

    if (session.mode === "supabase" && session.workspaceId) {
      const supabase = await createSupabaseServerClient();
      if (supabase) {
        await supabase.from("workflow_executions").insert({
          workspace_id: session.workspaceId,
          workflow_id: id,
          triggered_by: session.userId,
          status: "completed",
          is_simulated: true,
          duration_ms: result.totalDurationMs,
          steps: result.steps,
          summary: { message: result.summary },
          started_at: result.startedAt,
          completed_at: result.completedAt,
        });

        await supabase
          .from("workflows")
          .update({ last_run_at: result.completedAt })
          .eq("id", id)
          .eq("workspace_id", session.workspaceId);
      }
    }

    return NextResponse.json({ simulation: result });
  } catch {
    return NextResponse.json({ error: "Simulation failed." }, { status: 400 });
  }
}
