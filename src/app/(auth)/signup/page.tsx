import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SignupForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a NEXORA AI workspace account.",
};

export default function SignupPage() {
  return <SignupForm supabaseConfigured={isSupabaseConfigured()} />;
}
