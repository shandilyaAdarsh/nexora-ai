import { NextResponse } from "next/server";
import { DEMO_COOKIE_NAME, isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Issues or clears the explicit local demo sandbox cookie ONLY when Supabase
 * environment variables are not configured. Never bypasses real Supabase Auth.
 */
export async function POST() {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Live Supabase Auth is configured. Please sign in with your account credentials.",
      },
      { status: 403 }
    );
  }

  const response = NextResponse.json({
    ok: true,
    mode: "demo-sandbox",
    message: "Local concept demo workspace session enabled.",
  });

  response.cookies.set(DEMO_COOKIE_NAME, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 24 hours
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(DEMO_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
