import { NextResponse } from "next/server";
import { getVerifiedAppSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getVerifiedAppSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();

    if (session.mode === "supabase") {
      const supabase = await createSupabaseServerClient();
      if (!supabase || !session.workspaceId) {
        return NextResponse.json({ error: "Workspace unavailable." }, { status: 400 });
      }

      const updates: Record<string, unknown> = {};
      if (typeof body.name === "string" && body.name.trim().length >= 3) {
        updates.name = body.name.trim();
      }
      if (typeof body.description === "string") {
        updates.description = body.description.trim();
      }
      if (typeof body.enabled === "boolean") {
        updates.enabled = body.enabled;
      }
      if (
        body.category &&
        ["operations", "customer-support", "research", "marketing", "productivity"].includes(
          body.category
        )
      ) {
        updates.category = body.category;
      }
      if (body.configuration && typeof body.configuration === "object") {
        updates.configuration = body.configuration;
      }

      const { data, error } = await supabase
        .from("agents")
        .update(updates)
        .eq("id", id)
        .eq("workspace_id", session.workspaceId)
        .select()
        .single();

      if (error || !data) {
        return NextResponse.json({ error: "Agent not found or update failed." }, { status: 404 });
      }

      return NextResponse.json({ agent: data, mode: "supabase" });
    }

    return NextResponse.json({ ok: true, id, mode: "demo-sandbox" });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getVerifiedAppSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  if (session.mode === "supabase") {
    const supabase = await createSupabaseServerClient();
    if (!supabase || !session.workspaceId) {
      return NextResponse.json({ error: "Workspace unavailable." }, { status: 400 });
    }

    const { error } = await supabase
      .from("agents")
      .delete()
      .eq("id", id)
      .eq("workspace_id", session.workspaceId);

    if (error) {
      return NextResponse.json({ error: "Failed to delete agent." }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true, id });
}
