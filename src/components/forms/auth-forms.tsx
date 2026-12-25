"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Info,
  Sparkles,
} from "lucide-react";
import {
  loginSchema,
  signupSchema,
  forgotPasswordSchema,
  type LoginFormValues,
  type SignupFormValues,
  type ForgotPasswordFormValues,
} from "@/lib/validation/schemas";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function UnconfiguredNotice({ onEnterDemo }: { onEnterDemo?: () => void }) {
  const [loadingDemo, setLoadingDemo] = React.useState(false);

  async function launchSandbox() {
    setLoadingDemo(true);
    try {
      const res = await fetch("/api/demo-session", { method: "POST" });
      if (res.ok && onEnterDemo) {
        onEnterDemo();
      }
    } finally {
      setLoadingDemo(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#65D6FF]/30 bg-[#65D6FF]/[0.06] p-4 space-y-3">
      <div className="flex items-start gap-2.5 text-xs text-[#C8CBD6] leading-relaxed">
        <Info className="h-4 w-4 text-[#65D6FF] shrink-0 mt-0.5" />
        <span>
          <strong className="text-[#F5F5FA]">Supabase not yet configured.</strong>{" "}
          Add <code className="font-mono text-[11px] text-[#8DE0FF]">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
          and <code className="font-mono text-[11px] text-[#8DE0FF]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
          to <code className="font-mono text-[11px]">.env.local</code> for live Auth.
        </span>
      </div>
      {onEnterDemo && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={launchSandbox}
          disabled={loadingDemo}
          className="w-full border-[#65D6FF]/35 text-[#8DE0FF]"
        >
          {loadingDemo ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Sparkles className="h-3.5 w-3.5" />
          )}
          Enter Interactive Demo Workspace
        </Button>
      )}
    </div>
  );
}

export function LoginForm({ supabaseConfigured }: { supabaseConfigured: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/app";
  const safeNext = nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/app";
  const [errorMsg, setErrorMsg] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginFormValues) {
    setErrorMsg("");
    if (!supabaseConfigured) {
      setErrorMsg(
        "Live login requires Supabase credentials in .env.local. Use the Demo Workspace button above to inspect the app."
      );
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase client could not be initialized.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      setErrorMsg(error.message || "Invalid email or password.");
      return;
    }

    router.push(safeNext);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
          Welcome back
        </h1>
        <p className="text-sm text-[#A0A4B4]">
          Sign in to access your NEXORA AI workspace.
        </p>
      </div>

      {!supabaseConfigured && (
        <UnconfiguredNotice
          onEnterDemo={() => {
            router.push(safeNext);
            router.refresh();
          }}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-[#FF7272]">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <Link
              href="/forgot-password"
              className="text-xs text-[#9C7BFF] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-[#FF7272]">{errors.password.message}</p>
          )}
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-[#FF7272]/35 bg-[#FF7272]/10 p-3.5 text-xs text-[#FFB4B4]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#FF7272]" />
            <span>{errorMsg}</span>
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Log in
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      <p className="text-center text-sm text-[#A0A4B4]">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-[#9C7BFF] font-medium hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}

export function SignupForm({ supabaseConfigured }: { supabaseConfigured: boolean }) {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  async function onSubmit(values: SignupFormValues) {
    setErrorMsg("");
    setSuccessMsg("");

    if (!supabaseConfigured) {
      setErrorMsg(
        "Live registration requires Supabase credentials in .env.local. Click above to explore the local Demo Workspace."
      );
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase client could not be initialized.");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: values.fullName,
          company: values.company || "",
        },
      },
    });

    if (error) {
      setErrorMsg(error.message || "Unable to create account.");
      return;
    }

    if (data.session) {
      router.push("/app");
      router.refresh();
      return;
    }

    setSuccessMsg(
      "Account created! Check your email inbox to confirm your address before logging in."
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
          Create your workspace
        </h1>
        <p className="text-sm text-[#A0A4B4]">
          Get started with NEXORA AI in minutes.
        </p>
      </div>

      {!supabaseConfigured && (
        <UnconfiguredNotice
          onEnterDemo={() => {
            router.push("/app");
            router.refresh();
          }}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="signup-name">Full name</Label>
          <Input
            id="signup-name"
            placeholder="Alex Rivera"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-xs text-[#FF7272]">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-email">Work email</Label>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-[#FF7272]">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-company">Company (optional)</Label>
          <Input
            id="signup-company"
            placeholder="Northstar Ops"
            {...register("company")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              placeholder="8+ characters"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-xs text-[#FF7272]">{errors.password.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-confirm">Confirm password</Label>
            <Input
              id="signup-confirm"
              type="password"
              autoComplete="new-password"
              placeholder="Repeat password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-[#FF7272]">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        {successMsg && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#42D99B]/35 bg-[#42D99B]/10 p-3.5 text-xs text-[#A5F2D1]">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#42D99B]" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-[#FF7272]/35 bg-[#FF7272]/10 p-3.5 text-xs text-[#FFB4B4]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#FF7272]" />
            <span>{errorMsg}</span>
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Create Account
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      <p className="text-center text-sm text-[#A0A4B4]">
        Already have an account?{" "}
        <Link href="/login" className="text-[#9C7BFF] font-medium hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}

export function ForgotPasswordForm({
  supabaseConfigured,
}: {
  supabaseConfigured: boolean;
}) {
  const [errorMsg, setErrorMsg] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    setErrorMsg("");
    setSuccessMsg("");

    if (!supabaseConfigured) {
      setErrorMsg(
        "Password reset emails require Supabase configuration in .env.local."
      );
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase client could not be initialized.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/app/settings/security`,
    });

    if (error) {
      setErrorMsg(error.message || "Unable to send reset link.");
      return;
    }

    setSuccessMsg(
      "If an account exists for that email, a password reset link has been sent."
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA]">
          Reset password
        </h1>
        <p className="text-sm text-[#A0A4B4]">
          Enter your email to receive a password reset link.
        </p>
      </div>

      {!supabaseConfigured && <UnconfiguredNotice />}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="reset-email">Email</Label>
          <Input
            id="reset-email"
            type="email"
            placeholder="you@company.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-[#FF7272]">{errors.email.message}</p>
          )}
        </div>

        {successMsg && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#42D99B]/35 bg-[#42D99B]/10 p-3.5 text-xs text-[#A5F2D1]">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#42D99B]" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-[#FF7272]/35 bg-[#FF7272]/10 p-3.5 text-xs text-[#FFB4B4]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#FF7272]" />
            <span>{errorMsg}</span>
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Send Reset Link"
          )}
        </Button>
      </form>

      <p className="text-center text-sm text-[#A0A4B4]">
        Remembered your password?{" "}
        <Link href="/login" className="text-[#9C7BFF] font-medium hover:underline">
          Back to login
        </Link>
      </p>
    </div>
  );
}
