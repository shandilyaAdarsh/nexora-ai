"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { DemoBadge } from "@/components/ui/badge";
import type { WorkflowStatus } from "@/types/domain";

export default function NewWorkflowPage() {
  const router = useRouter();
  const { createWorkflow } = useWorkspace();
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [status, setStatus] = React.useState<WorkflowStatus>("draft");
  const [error, setError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError("Workflow name must be at least 3 characters.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const wf = await createWorkflow({
        name: name.trim(),
        description: description.trim(),
        status,
      });
      router.push(`/app/workflows/${wf.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create workflow.");
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <Link
        href="/app/workflows"
        className="inline-flex items-center gap-2 text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Workflows
      </Link>

      <div className="space-y-2">
        <DemoBadge label="NEW SIMULATED WORKFLOW" />
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA] pt-1">
          Create Workflow
        </h1>
        <p className="text-sm text-[#A0A4B4]">
          Initializes a starter 4-node graph ready to edit and simulate inside the visual builder.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/[0.09] bg-[#141722] p-6 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="wf-name">Workflow name *</Label>
          <Input
            id="wf-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Customer Onboarding Intake"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="wf-desc">Description</Label>
          <Textarea
            id="wf-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the trigger, processing logic, and expected outcome..."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="wf-status">Initial status</Label>
          <Select
            id="wf-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as WorkflowStatus)}
          >
            <option value="draft">Draft</option>
            <option value="active">Active (Simulated)</option>
            <option value="paused">Paused</option>
          </Select>
        </div>

        {error && <p className="text-xs text-[#FF7272]">{error}</p>}

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" size="lg" disabled={submitting}>
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Create &amp; Open Builder
              </>
            )}
          </Button>
          <Link
            href="/app/workflows"
            className="text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
