import { NextResponse } from "next/server";
import { getVerifiedAppSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { workflowCreateSchema } from "@/lib/validation/schemas";
import { DEFAULT_STARTER_DEFINITION, INITIAL_DEMO_WORKFLOWS } from "@/data/demo-workspace";

export async function GET() {
  const session = await getVerifiedAppSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.mode === "supabase") {
    const supabase = await createSupabaseServerClient();
    if (!supabase || !session.workspaceId) {
      return NextResponse.json({ workflows: [], mode: "supabase" });
    }

    const { data, error } = await supabase
      .from("workflows")
      .select("*")
      .eq("workspace_id", session.workspaceId)
      .order("updated_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Failed to load workflows." }, { status: 500 });
    }

    return NextResponse.json({ workflows: data ?? [], mode: "supabase" });
  }

  return NextResponse.json({
    workflows: INITIAL_DEMO_WORKFLOWS,
    mode: "demo-sandbox",
  });
}

export async function POST(request: Request) {
  const session = await getVerifiedAppSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = workflowCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid workflow input.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const definition = body.definition ?? DEFAULT_STARTER_DEFINITION;

    if (session.mode === "supabase") {
      const supabase = await createSupabaseServerClient();
      if (!supabase || !session.workspaceId) {
        return NextResponse.json({ error: "Workspace unavailable." }, { status: 400 });
      }

      const { data, error } = await supabase
        .from("workflows")
        .insert({
          workspace_id: session.workspaceId,
          name: parsed.data.name,
          description: parsed.data.description,
          status: parsed.data.status,
          definition,
          is_simulated: true,
          created_by: session.userId,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: "Failed to create workflow." }, { status: 500 });
      }

      return NextResponse.json({ workflow: data, mode: "supabase" }, { status: 201 });
    }

    const now = new Date().toISOString();
    return NextResponse.json(
      {
        workflow: {
          id: `wf-${Date.now().toString(36)}`,
          workspace_id: session.workspaceId,
          name: parsed.data.name,
          description: parsed.data.description,
          status: parsed.data.status,
          definition,
          is_simulated: true,
          created_by: session.userId,
          last_run_at: null,
          created_at: now,
          updated_at: now,
        },
        mode: "demo-sandbox",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
