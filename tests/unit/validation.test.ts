import { describe, it, expect } from "vitest";
import {
  contactSchema,
  signupSchema,
  workflowCreateSchema,
} from "@/lib/validation/schemas";

describe("Validation Schemas", () => {
  it("validates a complete contact form submission", () => {
    const result = contactSchema.safeParse({
      fullName: "Alex Rivera",
      email: "alex@example.com",
      company: "Northstar Ops",
      website: "https://example.com",
      interestedService: "Workflow Automation",
      projectDescription:
        "We want to explore human-in-the-loop triage workflows for support.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short descriptions and invalid emails on contact form", () => {
    const result = contactSchema.safeParse({
      fullName: "A",
      email: "not-an-email",
      company: "X",
      website: "",
      interestedService: "Workflow Automation",
      projectDescription: "Too short",
    });
    expect(result.success).toBe(false);
  });

  it("enforces matching passwords on signup", () => {
    const bad = signupSchema.safeParse({
      fullName: "Sam Lee",
      email: "sam@example.com",
      password: "strongpassword1",
      confirmPassword: "differentpassword",
    });
    expect(bad.success).toBe(false);

    const good = signupSchema.safeParse({
      fullName: "Sam Lee",
      email: "sam@example.com",
      password: "strongpassword1",
      confirmPassword: "strongpassword1",
    });
    expect(good.success).toBe(true);
  });

  it("validates workflow creation schema defaults", () => {
    const result = workflowCreateSchema.safeParse({
      name: "Onboarding Flow",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.status).toBe("draft");
    }
  });
});
