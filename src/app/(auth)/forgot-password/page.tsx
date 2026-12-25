import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ForgotPasswordForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your NEXORA AI account password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm supabaseConfigured={isSupabaseConfigured()} />;
}
