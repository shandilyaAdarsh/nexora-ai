import { NextResponse } from "next/server";
import { getVerifiedAppSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { agentCreateSchema } from "@/lib/validation/schemas";
import { INITIAL_DEMO_AGENTS } from "@/data/demo-workspace";

export async function GET() {
  const session = await getVerifiedAppSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.mode === "supabase") {
    const supabase = await createSupabaseServerClient();
    if (!supabase || !session.workspaceId) {
      return NextResponse.json({ agents: [], mode: "supabase" });
    }

    const { data, error } = await supabase
      .from("agents")
      .select("*")
      .eq("workspace_id", session.workspaceId)
      .order("updated_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Failed to load agents." }, { status: 500 });
    }

    return NextResponse.json({ agents: data ?? [], mode: "supabase" });
  }

  return NextResponse.json({ agents: INITIAL_DEMO_AGENTS, mode: "demo-sandbox" });
}

export async function POST(request: Request) {
  const session = await getVerifiedAppSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = agentCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid agent configuration.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const configuration = {
      mode: "simulation",
      tone: parsed.data.tone,
      escalationThreshold: parsed.data.escalationThreshold,
    };

    if (session.mode === "supabase") {
      const supabase = await createSupabaseServerClient();
      if (!supabase || !session.workspaceId) {
        return NextResponse.json({ error: "Workspace unavailable." }, { status: 400 });
      }

      const { data, error } = await supabase
        .from("agents")
        .insert({
          workspace_id: session.workspaceId,
          name: parsed.data.name,
          description: parsed.data.description,
          category: parsed.data.category,
          configuration,
          enabled: parsed.data.enabled,
          is_simulated: true,
          created_by: session.userId,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: "Failed to create agent." }, { status: 500 });
      }

      return NextResponse.json({ agent: data, mode: "supabase" }, { status: 201 });
    }

    const now = new Date().toISOString();
    return NextResponse.json(
      {
        agent: {
          id: `ag-${Date.now().toString(36)}`,
          workspace_id: session.workspaceId,
          slug: null,
          name: parsed.data.name,
          description: parsed.data.description,
          category: parsed.data.category,
          configuration,
          enabled: parsed.data.enabled,
          is_simulated: true,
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
