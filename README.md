# NEXORA AI

**Think Beyond Automation.**

NEXORA AI is a futuristic, enterprise-grade **concept SaaS platform** developed for G8G Agency's portfolio. It combines a cinematic public marketing experience with a Supabase-ready multi-tenant workspace dashboard, an interactive visual workflow builder (`@xyflow/react`), and a deterministic local workflow simulation engine.

> **Important Concept Notice:** NEXORA AI is a fictional concept brand. No real customers, testimonials, revenue claims, or live third-party integrations are implied. All metrics, workflows, agent activity logs, and connector states displayed in demo mode are explicitly labeled as simulated.

---

## Technology Stack

- **Framework:** Next.js `16.5.3` (App Router, `src/proxy.ts`) + React `19.3.1` + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS `4.3.5` + custom dark design tokens (`#08090D`, `#9C7BFF`, `#65D6FF`)
- **Typography:** Space Grotesk, Inter, JetBrains Mono (`next/font/google`)
- **Animations & 3D:** GSAP + ScrollTrigger, Motion, Three.js / React Three Fiber (lazy-loaded with static reduced-motion fallback)
- **Visual Workflow Editor:** `@xyflow/react`
- **Charts:** Recharts
- **Forms & Validation:** React Hook Form + Zod
- **Backend & Auth:** Supabase PostgreSQL, Supabase Auth (`@supabase/ssr`), Row Level Security (RLS)
- **Testing:** Vitest (unit) + Playwright (E2E & responsive smoke tests)
- **Deployment:** Vercel

---

## Routes

### Public Marketing
- `/` — Cinematic 11-section homepage (preloader, floating nav, 3D neural hero, interactive 4-node workflow simulation, asymmetrical bento grid, AI agents showcase with detail drawer, GSAP ScrollTrigger storytelling, illustrative integrations, Recharts analytics preview, CTA, multi-column footer)
- `/platform` — Complete product overview with interactive tabs, architecture deep dives, analytics, RLS security summary, integrations, and FAQ
- `/agents` & `/agents/[slug]` — Searchable, filterable AI agent library (6 profiles) with deterministic local simulation runner
- `/solutions` & `/solutions/[slug]` — 6 industry-specific concept blueprints
- `/pricing` — 3 fictional concept tiers (Starter, Growth, Enterprise) with working monthly/yearly toggle and comparison matrix
- `/resources` & `/resources/[slug]` — CMS-ready resource hub with search, category filters, reading time, and related articles
- `/contact` — Validated lead/demo booking form backed by `/api/contact`
- `/privacy` & `/terms` — Concept legal notices

### Authentication
- `/login`, `/signup`, `/forgot-password`, `/auth/callback`

### Protected Application (`/app/*`)
- `/app` — Overview dashboard
- `/app/workflows`, `/app/workflows/new`, `/app/workflows/[id]` — Workflow management + React Flow visual builder + deterministic simulator
- `/app/agents`, `/app/agents/[id]` — Custom workspace agents, toggle controls, test runner & activity history
- `/app/integrations` — Integration blueprints (never falsely displayed as connected)
- `/app/analytics` — Recharts analytics suite (`DEMO DATA`)
- `/app/settings`, `/app/settings/profile`, `/app/settings/security`, `/app/settings/billing`

---

## Local Setup

> **Note for Windows PowerShell:** If `npm.ps1` is blocked by execution policy, use `npm.cmd` and `npx.cmd`.

```bash
npm.cmd install
cp .env.example .env.local
npm.cmd run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase public anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only key (**never** prefix with `NEXT_PUBLIC_`)
- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g. `http://localhost:3000` or your Vercel domain)
- `AI_API_KEY` — Optional, unused unless you wire a live server-side AI provider
- `RESEND_API_KEY` / `CONTACT_NOTIFICATION_EMAIL` — Optional server-side contact notification

### Demo Mode Without Supabase Credentials

If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are left empty:
- Public marketing pages work fully.
- Protected `/app/*` routes still redirect server-side to `/login?mode=unconfigured`.
- `/login` displays an honest setup notice and provides an explicit **Enter Interactive Demo Workspace** button (via `POST /api/demo-session`, setting an `httpOnly` local demo cookie) so you can inspect the full dashboard and React Flow builder with `localStorage` persistence.
- `/api/contact` validates inputs with Zod and returns a clearly labeled simulated receipt.

---

## Supabase Setup & Migrations

1. Create a new Supabase project.
2. Run [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) in the SQL Editor (or via Supabase CLI). This creates all 10 tables (`profiles`, `workspaces`, `workspace_members`, `workflows`, `workflow_executions`, `agents`, `agent_activity`, `integrations`, `contact_submissions`, `subscriptions`), `handle_new_user()` provisioning trigger, recursion-safe helper functions, and strict RLS policies.
3. Add your project URL and anon key to `.env.local`.
4. Sign up a demo user via `/signup`.
5. Optionally run [`supabase/seed.sql`](supabase/seed.sql) in a **demo environment only** to seed illustrative workflows, agents, and activity.

---

## Commands

| Command | Description |
| :--- | :--- |
| `npm.cmd run dev` | Start development server |
| `npm.cmd run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm.cmd run lint` | Run ESLint |
| `npm.cmd test` | Run Vitest unit tests |
| `npm.cmd run build` | Build production bundle |
| `npm.cmd start` | Run production server |
| `npm.cmd run test:e2e` | Run Playwright E2E smoke tests |

---

## Deployment on Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project into Vercel.
3. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, and optional server-only variables in Vercel Project Settings.
4. Set your Supabase Auth Redirect URL to `https://<your-domain>/auth/callback`.
5. Deploy and verify `/`, `/pricing`, `/contact`, and `/app` authentication redirect behavior.
