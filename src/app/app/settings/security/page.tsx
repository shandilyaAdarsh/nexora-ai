"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, AlertCircle, CheckCircle2 } from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default function SecuritySettingsPage() {
  const { session } = useWorkspace();
  const [newPassword, setNewPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [status, setStatus] = React.useState<{
    kind: "idle" | "ok" | "err";
    msg: string;
  }>({ kind: "idle", msg: "" });

  async function handleUpdatePassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) {
      setStatus({ kind: "err", msg: "Password must be at least 8 characters." });
      return;
    }
    if (newPassword !== confirm) {
      setStatus({ kind: "err", msg: "Passwords do not match." });
      return;
    }
    if (session.mode !== "supabase") {
      setStatus({
        kind: "err",
        msg: "Password changes require live Supabase Auth credentials in .env.local.",
      });
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      setStatus({ kind: "err", msg: error.message });
      return;
    }
    setStatus({ kind: "ok", msg: "Password updated successfully." });
    setNewPassword("");
    setConfirm("");
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <Link
        href="/app/settings"
        className="inline-flex items-center gap-2 text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>

      <div>
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
          Security
        </h1>
        <p className="text-sm text-[#A0A4B4] mt-1">
          Session mode:{" "}
          <span className="font-mono text-[#65D6FF]">
            {session.mode === "supabase" ? "Supabase Auth (Verified)" : "Local Demo Sandbox"}
          </span>
        </p>
      </div>

      <div className="rounded-2xl border border-[#42D99B]/25 bg-[#42D99B]/[0.05] p-4 flex items-start gap-3 text-xs text-[#C8CBD6]">
        <ShieldCheck className="h-5 w-5 text-[#42D99B] shrink-0" />
        <p className="leading-relaxed">
          All private `/app/*` routes are protected server-side via Next.js proxy
          and verified workspace membership checks. Database records enforce
          PostgreSQL Row Level Security when Supabase is connected.
        </p>
      </div>

      <form
        onSubmit={handleUpdatePassword}
        className="rounded-2xl border border-white/[0.09] bg-[#141722] p-6 space-y-5"
      >
        <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
          Update Password
        </h2>
        <div className="space-y-2">
          <Label htmlFor="sec-new">New password</Label>
          <Input
            id="sec-new"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="8+ characters"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="sec-confirm">Confirm new password</Label>
          <Input
            id="sec-confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </div>

        {status.kind === "err" && (
          <p className="flex items-center gap-2 text-xs text-[#FF7272]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {status.msg}
          </p>
        )}
        {status.kind === "ok" && (
          <p className="flex items-center gap-2 text-xs text-[#42D99B]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {status.msg}
          </p>
        )}

        <Button type="submit" variant="primary">
          Update Password
        </Button>
      </form>
    </div>
  );
}
