"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation/schemas";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [submitState, setSubmitState] = React.useState<{
    kind: "idle" | "success" | "error";
    message: string;
    mode?: string;
    referenceId?: string;
  }>({ kind: "idle", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      website: "",
      interestedService: "Workflow Automation",
      projectDescription: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setSubmitState({ kind: "idle", message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitState({
          kind: "error",
          message:
            data.error || "Unable to submit your inquiry. Please check your entries.",
        });
        return;
      }
      setSubmitState({
        kind: "success",
        message: data.message,
        mode: data.mode,
        referenceId: data.referenceId,
      });
      reset();
    } catch {
      setSubmitState({
        kind: "error",
        message: "Network error. Please try again.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-white/[0.09] bg-[#141722]/90 p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full name *</Label>
          <Input
            id="fullName"
            placeholder="Alex Rivera"
            aria-invalid={Boolean(errors.fullName)}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-xs text-[#FF7272]">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Business email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="alex@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-[#FF7272]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Company *</Label>
          <Input
            id="company"
            placeholder="Northstar Ops"
            aria-invalid={Boolean(errors.company)}
            {...register("company")}
          />
          {errors.company && (
            <p className="text-xs text-[#FF7272]">{errors.company.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="website">Company website</Label>
          <Input
            id="website"
            placeholder="https://example.com"
            aria-invalid={Boolean(errors.website)}
            {...register("website")}
          />
          {errors.website && (
            <p className="text-xs text-[#FF7272]">{errors.website.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="interestedService">Interested service *</Label>
        <Select id="interestedService" {...register("interestedService")}>
          <option value="Workflow Automation">Workflow Automation</option>
          <option value="AI Agent Orchestration">AI Agent Orchestration</option>
          <option value="Enterprise Platform Walkthrough">
            Enterprise Platform Walkthrough
          </option>
          <option value="Data Connectivity Architecture">
            Data Connectivity Architecture
          </option>
          <option value="Custom Concept Inquiry">Custom Concept Inquiry</option>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="projectDescription">Project description *</Label>
        <Textarea
          id="projectDescription"
          rows={5}
          placeholder="Tell us about the workflows, systems, or operational challenges you want to explore..."
          aria-invalid={Boolean(errors.projectDescription)}
          {...register("projectDescription")}
        />
        {errors.projectDescription && (
          <p className="text-xs text-[#FF7272]">
            {errors.projectDescription.message}
          </p>
        )}
      </div>

      {submitState.kind === "success" && (
        <div
          role="status"
          className="rounded-xl border border-[#42D99B]/35 bg-[#42D99B]/10 p-4 flex items-start gap-3 text-sm text-[#A5F2D1]"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#42D99B] mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium text-[#F5F5FA]">Inquiry received</p>
            <p className="text-xs leading-relaxed text-[#C8CBD6]">
              {submitState.message}
              {submitState.referenceId && (
                <span className="block font-mono mt-1 text-[#65D6FF]">
                  Reference: {submitState.referenceId}
                </span>
              )}
            </p>
          </div>
        </div>
      )}

      {submitState.kind === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-[#FF7272]/35 bg-[#FF7272]/10 p-4 flex items-start gap-3 text-sm text-[#FFB4B4]"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-[#FF7272] mt-0.5" />
          <span>{submitState.message}</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Inquiry
          </>
        )}
      </Button>
    </form>
  );
}
