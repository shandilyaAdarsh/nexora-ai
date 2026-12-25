import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your full name.")
      .max(80, "Name is too long."),
    email: z.string().trim().email("Enter a valid work email address."),
    company: z.string().trim().max(100).optional(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(72, "Password is too long."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type SignupFormValues = z.infer<typeof signupSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(150),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(120),
  website: z
    .string()
    .trim()
    .max(200)
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const normalized = /^https?:\/\//i.test(val) ? val : `https://${val}`;
          const parsed = new URL(normalized);
          return Boolean(parsed.hostname && parsed.hostname.includes("."));
        } catch {
          return false;
        }
      },
      { message: "Enter a valid website URL (e.g., https://example.com)." }
    )
    .optional()
    .or(z.literal("")),
  interestedService: z.enum([
    "Workflow Automation",
    "AI Agent Orchestration",
    "Enterprise Platform Walkthrough",
    "Data Connectivity Architecture",
    "Custom Concept Inquiry",
  ]),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters describing your goals.")
    .max(2000, "Description must be 2000 characters or fewer."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export const workflowCreateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Workflow name must be at least 3 characters.")
    .max(100, "Workflow name is too long."),
  description: z.string().trim().max(400).default(""),
  status: z.enum(["draft", "active", "paused", "archived"]).default("draft"),
});

export const agentCreateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Agent name must be at least 3 characters.")
    .max(80, "Agent name is too long."),
  description: z
    .string()
    .trim()
    .min(10, "Provide a concise description (10+ characters).")
    .max(500),
  category: z.enum([
    "operations",
    "customer-support",
    "research",
    "marketing",
    "productivity",
  ]),
  enabled: z.boolean().default(true),
  tone: z.string().trim().max(60).default("concise-enterprise"),
  escalationThreshold: z.number().min(0.1).max(1).default(0.8),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(80),
  jobTitle: z.string().trim().max(80).optional().or(z.literal("")),
  company: z.string().trim().max(100).optional().or(z.literal("")),
});
