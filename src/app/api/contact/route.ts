import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/schemas";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const payload = parsed.data;
    const websiteNormalized = payload.website
      ? /^https?:\/\//i.test(payload.website)
        ? payload.website
        : `https://${payload.website}`
      : null;

    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      if (!supabase) {
        return NextResponse.json(
          { ok: false, error: "Database client could not be initialized." },
          { status: 500 }
        );
      }

      const { error } = await supabase.from("contact_submissions").insert({
        full_name: payload.fullName,
        email: payload.email,
        company: payload.company,
        website: websiteNormalized,
        interested_service: payload.interestedService,
        project_description: payload.projectDescription,
        source: "website",
        status: "new",
      });

      if (error) {
        return NextResponse.json(
          {
            ok: false,
            error: "Unable to save your inquiry right now. Please try again shortly.",
          },
          { status: 500 }
        );
      }

      // Optional server-side Resend notification if configured
      const resendKey = process.env.RESEND_API_KEY?.trim();
      const notifyEmail = process.env.CONTACT_NOTIFICATION_EMAIL?.trim();
      if (resendKey && notifyEmail) {
        try {
          await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: "NEXORA AI <noreply@nexora-concept.local>",
              to: [notifyEmail],
              subject: `New NEXORA Inquiry — ${payload.company}`,
              text: `${payload.fullName} (${payload.email}) from ${payload.company} inquired about ${payload.interestedService}.\n\n${payload.projectDescription}`,
            }),
          });
        } catch {
          // Do not fail the submission if optional email notification fails.
        }
      }

      return NextResponse.json(
        {
          ok: true,
          mode: "supabase",
          message: "Your inquiry has been securely recorded.",
        },
        { status: 201 }
      );
    }

    // Honest simulation fallback when Supabase credentials are not configured
    return NextResponse.json(
      {
        ok: true,
        mode: "simulated",
        message:
          "Validation passed and a simulated receipt was generated. Connect Supabase environment variables to persist submissions.",
        referenceId: `SIM-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
