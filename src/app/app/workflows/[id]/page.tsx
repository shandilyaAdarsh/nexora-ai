"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { WorkflowBuilder } from "@/components/workflow/workflow-builder";
import { LinkButton } from "@/components/ui/button";

export default function WorkflowDetailBuilderPage() {
  const params = useParams<{ id: string }>();
  const { workflows, loading } = useWorkspace();
  const workflow = workflows.find((w) => w.id === params.id);

  if (loading) {
    return (
      <div className="h-[520px] rounded-2xl border border-white/[0.08] bg-[#10121A] animate-pulse" />
    );
  }

  if (!workflow) {
    return (
      <div className="rounded-2xl border border-white/[0.09] bg-[#10121A] p-12 text-center space-y-4">
        <h1 className="font-display text-2xl font-semibold text-[#F5F5FA]">
          Workflow not found
        </h1>
        <p className="text-sm text-[#A0A4B4]">
          It may have been deleted or belongs to another workspace.
        </p>
        <div className="flex justify-center gap-3">
          <LinkButton href="/app/workflows" variant="secondary">
            Back to Workflows
          </LinkButton>
          <Link href="/app/workflows/new" className="text-sm text-[#9C7BFF] self-center hover:underline">
            Create new
          </Link>
        </div>
      </div>
    );
  }

  return <WorkflowBuilder workflow={workflow} />;
}
