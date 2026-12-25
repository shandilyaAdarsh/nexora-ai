import { cookies } from "next/headers";
import { DEMO_COOKIE_NAME, isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DEMO_WORKSPACE_ID } from "@/data/demo-workspace";

export interface AppSession {
  mode: "supabase" | "demo-sandbox";
  userId: string;
  email: string;
  fullName: string;
  workspaceId: string;
  workspaceName: string;
  role: "owner" | "admin" | "member";
}

/**
 * Resolves the verified server-side session for `/app/*` routes.
 * Returns null if unauthenticated. Never trusts client-supplied workspace IDs.
 */
export async function getVerifiedAppSession(): Promise<AppSession | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) return null;

    const { data: membership } = await supabase
      .from("workspace_members")
      .select("workspace_id, role, workspaces(name)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();

    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle();

    const workspaceName =
      (membership?.workspaces as { name?: string } | null)?.name ??
      "Personal Workspace";

    return {
      mode: "supabase",
      userId: user.id,
      email: user.email ?? "user@nexora.local",
      fullName:
        profile?.full_name ||
        (user.user_metadata?.full_name as string | undefined) ||
        user.email?.split("@")[0] ||
        "NEXORA Member",
      workspaceId: membership?.workspace_id ?? "",
      workspaceName,
      role: (membership?.role as "owner" | "admin" | "member") ?? "member",
    };
  }

  // Unconfigured local preview mode: requires explicit server-issued demo cookie
  const cookieStore = await cookies();
  const demoCookie = cookieStore.get(DEMO_COOKIE_NAME)?.value;
  if (demoCookie === "1") {
    return {
      mode: "demo-sandbox",
      userId: "demo-user",
      email: "demo@nexora-concept.local",
      fullName: "Demo Operator",
      workspaceId: DEMO_WORKSPACE_ID,
      workspaceName: "NEXORA Concept Sandbox",
      role: "owner",
    };
  }

  return null;
}
