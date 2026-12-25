-- ============================================================================
-- NEXORA AI — Initial Database Schema & Row Level Security (RLS)
-- ============================================================================
-- Run this migration against your Supabase PostgreSQL instance.
-- All tenant-owned records are strictly scoped to workspace_id and protected
-- by workspace membership & role checks via RLS.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Helper: auto-update updated_at column
-- ----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. profiles
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  job_title text,
  company text,
  onboarding_completed boolean not null default false,
  preferences jsonb not null default '{"theme":"dark","reducedMotion":false,"emailDigest":true}'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 2. workspaces
-- ----------------------------------------------------------------------------
create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  owner_id uuid not null references auth.users (id) on delete restrict,
  is_demo boolean not null default false,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_workspaces_owner_id on public.workspaces (owner_id);

drop trigger if exists trg_workspaces_updated_at on public.workspaces;
create trigger trg_workspaces_updated_at
  before update on public.workspaces
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 3. workspace_members
-- ----------------------------------------------------------------------------
create table if not exists public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'member')) default 'member',
  created_at timestamptz not null default timezone('utc'::text, now()),
  unique (workspace_id, user_id)
);

create index if not exists idx_workspace_members_user_id on public.workspace_members (user_id);
create index if not exists idx_workspace_members_workspace_id on public.workspace_members (workspace_id);

-- ----------------------------------------------------------------------------
-- Security Definer Helpers (prevent RLS recursion)
-- ----------------------------------------------------------------------------
create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace_id
      and wm.user_id = auth.uid()
  );
$$;

create or replace function public.has_workspace_role(
  target_workspace_id uuid,
  allowed_roles text[]
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace_id
      and wm.user_id = auth.uid()
      and wm.role = any (allowed_roles)
  );
$$;

-- ----------------------------------------------------------------------------
-- 4. workflows
-- ----------------------------------------------------------------------------
create table if not exists public.workflows (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  name text not null,
  description text not null default '',
  definition jsonb not null default '{"nodes":[],"edges":[]}'::jsonb,
  status text not null check (status in ('draft', 'active', 'paused', 'archived')) default 'draft',
  is_simulated boolean not null default true,
  created_by uuid references auth.users (id) on delete set null,
  last_run_at timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_workflows_workspace_id on public.workflows (workspace_id);
create index if not exists idx_workflows_status on public.workflows (status);

drop trigger if exists trg_workflows_updated_at on public.workflows;
create trigger trg_workflows_updated_at
  before update on public.workflows
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 5. workflow_executions
-- ----------------------------------------------------------------------------
create table if not exists public.workflow_executions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  workflow_id uuid not null references public.workflows (id) on delete cascade,
  triggered_by uuid references auth.users (id) on delete set null,
  status text not null check (status in ('queued', 'running', 'completed', 'failed')) default 'completed',
  is_simulated boolean not null default true,
  duration_ms integer not null default 0 check (duration_ms >= 0),
  steps jsonb not null default '[]'::jsonb,
  summary jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default timezone('utc'::text, now()),
  completed_at timestamptz
);

create index if not exists idx_workflow_executions_workspace_id on public.workflow_executions (workspace_id);
create index if not exists idx_workflow_executions_workflow_id on public.workflow_executions (workflow_id);
create index if not exists idx_workflow_executions_started_at on public.workflow_executions (started_at desc);

-- ----------------------------------------------------------------------------
-- 6. agents
-- ----------------------------------------------------------------------------
create table if not exists public.agents (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  slug text,
  name text not null,
  description text not null default '',
  category text not null check (
    category in ('operations', 'customer-support', 'research', 'marketing', 'productivity')
  ),
  configuration jsonb not null default '{}'::jsonb,
  enabled boolean not null default true,
  is_simulated boolean not null default true,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_agents_workspace_id on public.agents (workspace_id);
create index if not exists idx_agents_category on public.agents (category);

drop trigger if exists trg_agents_updated_at on public.agents;
create trigger trg_agents_updated_at
  before update on public.agents
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 7. agent_activity
-- ----------------------------------------------------------------------------
create table if not exists public.agent_activity (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  agent_id uuid not null references public.agents (id) on delete cascade,
  event_type text not null,
  message text not null,
  status text not null check (status in ('info', 'success', 'warning', 'error')) default 'info',
  is_simulated boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_agent_activity_workspace_id on public.agent_activity (workspace_id);
create index if not exists idx_agent_activity_agent_id on public.agent_activity (agent_id);
create index if not exists idx_agent_activity_created_at on public.agent_activity (created_at desc);

-- ----------------------------------------------------------------------------
-- 8. integrations
-- ----------------------------------------------------------------------------
create table if not exists public.integrations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  provider text not null,
  display_name text not null,
  category text not null default 'automation',
  connection_status text not null check (
    connection_status in ('not_connected', 'example_configured', 'coming_soon')
  ) default 'not_connected',
  is_demo_only boolean not null default true,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  unique (workspace_id, provider)
);

create index if not exists idx_integrations_workspace_id on public.integrations (workspace_id);

drop trigger if exists trg_integrations_updated_at on public.integrations;
create trigger trg_integrations_updated_at
  before update on public.integrations
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 9. contact_submissions
-- ----------------------------------------------------------------------------
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company text not null,
  website text,
  interested_service text not null,
  project_description text not null,
  source text not null default 'website',
  status text not null check (status in ('new', 'reviewed', 'archived')) default 'new',
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_contact_submissions_created_at on public.contact_submissions (created_at desc);

-- ----------------------------------------------------------------------------
-- 10. subscriptions
-- ----------------------------------------------------------------------------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null unique references public.workspaces (id) on delete cascade,
  plan text not null check (plan in ('starter', 'growth', 'enterprise')) default 'starter',
  billing_interval text not null check (billing_interval in ('monthly', 'yearly')) default 'monthly',
  status text not null check (status in ('active', 'trialing', 'past_due', 'canceled')) default 'active',
  is_concept_plan boolean not null default true,
  current_period_end timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

drop trigger if exists trg_subscriptions_updated_at on public.subscriptions;
create trigger trg_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- New-user provisioning trigger
-- Automatically creates profile, default workspace, owner membership & plan
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  new_ws_id uuid;
  user_name text;
  slug_suffix text;
begin
  user_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1));
  slug_suffix := substr(replace(new.id::text, '-', ''), 1, 8);

  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, user_name)
  on conflict (id) do nothing;

  insert into public.workspaces (name, slug, owner_id, is_demo)
  values (user_name || ' Workspace', 'ws-' || slug_suffix, new.id, false)
  returning id into new_ws_id;

  insert into public.workspace_members (workspace_id, user_id, role)
  values (new_ws_id, new.id, 'owner');

  insert into public.subscriptions (workspace_id, plan, billing_interval, status, is_concept_plan)
  values (new_ws_id, 'starter', 'monthly', 'active', true);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.workflows enable row level security;
alter table public.workflow_executions enable row level security;
alter table public.agents enable row level security;
alter table public.agent_activity enable row level security;
alter table public.integrations enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.subscriptions enable row level security;

-- profiles: users can view and update only their own profile
create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- workspaces: members can view; owners/admins can update; owner can delete
create policy "workspaces_select_member" on public.workspaces
  for select using (public.is_workspace_member(id));
create policy "workspaces_insert_auth" on public.workspaces
  for insert with check (owner_id = auth.uid());
create policy "workspaces_update_admin" on public.workspaces
  for update using (public.has_workspace_role(id, array['owner', 'admin']))
  with check (public.has_workspace_role(id, array['owner', 'admin']));
create policy "workspaces_delete_owner" on public.workspaces
  for delete using (public.has_workspace_role(id, array['owner']));

-- workspace_members: members see roster; owners/admins manage members
create policy "workspace_members_select_member" on public.workspace_members
  for select using (public.is_workspace_member(workspace_id));
create policy "workspace_members_insert_admin" on public.workspace_members
  for insert with check (
    public.has_workspace_role(workspace_id, array['owner', 'admin'])
  );
create policy "workspace_members_update_owner" on public.workspace_members
  for update using (public.has_workspace_role(workspace_id, array['owner']))
  with check (public.has_workspace_role(workspace_id, array['owner']));
create policy "workspace_members_delete_admin_or_self" on public.workspace_members
  for delete using (
    user_id = auth.uid()
    or public.has_workspace_role(workspace_id, array['owner', 'admin'])
  );

-- workflows: scoped strictly to workspace members
create policy "workflows_select_member" on public.workflows
  for select using (public.is_workspace_member(workspace_id));
create policy "workflows_insert_member" on public.workflows
  for insert with check (
    public.is_workspace_member(workspace_id)
    and (created_by is null or created_by = auth.uid())
  );
create policy "workflows_update_member" on public.workflows
  for update using (public.is_workspace_member(workspace_id))
  with check (public.is_workspace_member(workspace_id));
create policy "workflows_delete_admin_or_creator" on public.workflows
  for delete using (
    created_by = auth.uid()
    or public.has_workspace_role(workspace_id, array['owner', 'admin'])
  );

-- workflow_executions: scoped strictly to workspace members
create policy "executions_select_member" on public.workflow_executions
  for select using (public.is_workspace_member(workspace_id));
create policy "executions_insert_member" on public.workflow_executions
  for insert with check (
    public.is_workspace_member(workspace_id)
    and (triggered_by is null or triggered_by = auth.uid())
  );
create policy "executions_delete_admin" on public.workflow_executions
  for delete using (public.has_workspace_role(workspace_id, array['owner', 'admin']));

-- agents: scoped strictly to workspace members
create policy "agents_select_member" on public.agents
  for select using (public.is_workspace_member(workspace_id));
create policy "agents_insert_member" on public.agents
  for insert with check (
    public.is_workspace_member(workspace_id)
    and (created_by is null or created_by = auth.uid())
  );
create policy "agents_update_member" on public.agents
  for update using (public.is_workspace_member(workspace_id))
  with check (public.is_workspace_member(workspace_id));
create policy "agents_delete_admin_or_creator" on public.agents
  for delete using (
    created_by = auth.uid()
    or public.has_workspace_role(workspace_id, array['owner', 'admin'])
  );

-- agent_activity: scoped strictly to workspace members
create policy "agent_activity_select_member" on public.agent_activity
  for select using (public.is_workspace_member(workspace_id));
create policy "agent_activity_insert_member" on public.agent_activity
  for insert with check (public.is_workspace_member(workspace_id));

-- integrations: members can read; admins/owners can manage
create policy "integrations_select_member" on public.integrations
  for select using (public.is_workspace_member(workspace_id));
create policy "integrations_insert_admin" on public.integrations
  for insert with check (public.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "integrations_update_admin" on public.integrations
  for update using (public.has_workspace_role(workspace_id, array['owner', 'admin']))
  with check (public.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "integrations_delete_admin" on public.integrations
  for delete using (public.has_workspace_role(workspace_id, array['owner', 'admin']));

-- contact_submissions: public insert allowed via API / anon; NO public reads
create policy "contact_submissions_insert_public" on public.contact_submissions
  for insert with check (true);
-- Intentionally no SELECT/UPDATE/DELETE policy for anon or authenticated roles.
-- Only service_role (server-side admin tools) may read contact submissions.

-- subscriptions: members can view; only owner can update placeholder selection
create policy "subscriptions_select_member" on public.subscriptions
  for select using (public.is_workspace_member(workspace_id));
create policy "subscriptions_update_owner" on public.subscriptions
  for update using (public.has_workspace_role(workspace_id, array['owner']))
  with check (public.has_workspace_role(workspace_id, array['owner']));
