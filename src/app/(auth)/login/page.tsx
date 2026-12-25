import { Suspense } from "react";
import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to your NEXORA AI workspace.",
};

export default function LoginPage() {
  const configured = isSupabaseConfigured();
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-[#10121A] animate-pulse" />}>
      <LoginForm supabaseConfigured={configured} />
    </Suspense>
  );
}
