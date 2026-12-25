"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Save } from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Label } from "@/components/ui/input";

export default function ProfileSettingsPage() {
  const { session } = useWorkspace();
  const [fullName, setFullName] = React.useState(session.fullName);
  const [jobTitle, setJobTitle] = React.useState("Operations Lead");
  const [company, setCompany] = React.useState(session.workspaceName);
  const [saved, setSaved] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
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
          Profile Settings
        </h1>
        <p className="text-sm text-[#A0A4B4] mt-1">
          Account email: <span className="font-mono text-[#D6D9E5]">{session.email}</span>
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/[0.09] bg-[#141722] p-6 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="prof-name">Full name</Label>
          <Input
            id="prof-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="prof-title">Role / Title</Label>
          <Input
            id="prof-title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="prof-company">Workspace Name</Label>
          <Input
            id="prof-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary">
            <Save className="h-4 w-4" />
            Save Profile Preview
          </Button>
          {saved && (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" />
              Updated locally
            </Badge>
          )}
        </div>
      </form>
    </div>
  );
}
