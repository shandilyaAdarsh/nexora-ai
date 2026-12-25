-- ============================================================================
-- NEXORA AI — DEMO ENVIRONMENT SEED DATA
-- ============================================================================
-- IMPORTANT:
-- This file is strictly for LOCAL / DEMO environments.
-- All records below represent SIMULATED workflows, agents, and activity.
-- Do NOT run this against a production database with real customer data.
--
-- Usage:
--   Replace '<DEMO_WORKSPACE_UUID>' and '<DEMO_USER_UUID>' with valid IDs
--   created via Supabase Auth in your demo environment.
-- ============================================================================

do $$
declare
  v_workspace_id uuid := null;
  v_user_id uuid := null;
  v_wf_support uuid := gen_random_uuid();
  v_wf_ops uuid := gen_random_uuid();
  v_agent_support uuid := gen_random_uuid();
  v_agent_ops uuid := gen_random_uuid();
  v_agent_research uuid := gen_random_uuid();
begin
  select id, owner_id into v_workspace_id, v_user_id
  from public.workspaces
  order by created_at asc
  limit 1;

  if v_workspace_id is null then
    raise notice 'No workspace found. Sign up a demo user first, then re-run seed.sql.';
    return;
  end if;

  update public.workspaces
  set is_demo = true
  where id = v_workspace_id;

  -- Demo Workflows
  insert into public.workflows (id, workspace_id, name, description, status, is_simulated, created_by, definition)
  values
    (
      v_wf_support,
      v_workspace_id,
      'Support Ticket Triage (Demo)',
      'Simulated workflow that classifies incoming tickets, scores priority, and drafts a routing recommendation.',
      'active',
      true,
      v_user_id,
      '{
        "nodes": [
          {"id":"n1","type":"trigger","position":{"x":60,"y":160},"data":{"label":"Incoming Ticket","subtitle":"Webhook trigger (simulated)","description":"Captures a mock customer support payload with subject, channel, and message body."}},
          {"id":"n2","type":"data-input","position":{"x":300,"y":160},"data":{"label":"Normalize Context","subtitle":"Schema & history enrichment","description":"Extracts account tier and recent simulated interaction metadata."}},
          {"id":"n3","type":"ai-processing","position":{"x":550,"y":160},"data":{"label":"Intent & Priority Classifier","subtitle":"Simulated AI evaluation","description":"Assigns topic category, sentiment signal, and urgency score locally."}},
          {"id":"n4","type":"condition","position":{"x":800,"y":160},"data":{"label":"Priority >= High?","subtitle":"Routing threshold check","description":"Routes urgent incidents to escalation path and standard requests to queue."}},
          {"id":"n5","type":"action","position":{"x":1050,"y":90},"data":{"label":"Notify Operations Lead","subtitle":"Simulated Slack alert","description":"Generates a preview escalation notice (no external message is sent)."}},
          {"id":"n6","type":"output","position":{"x":1050,"y":240},"data":{"label":"Log Triage Result","subtitle":"Execution record","description":"Persists simulated routing decision to workspace execution history."}}
        ],
        "edges": [
          {"id":"e1-2","source":"n1","target":"n2","animated":true},
          {"id":"e2-3","source":"n2","target":"n3","animated":true},
          {"id":"e3-4","source":"n3","target":"n4","animated":true},
          {"id":"e4-5","source":"n4","target":"n5","animated":true},
          {"id":"e4-6","source":"n4","target":"n6","animated":true}
        ]
      }'::jsonb
    ),
    (
      v_wf_ops,
      v_workspace_id,
      'Weekly Operations Digest (Demo)',
      'Collects simulated KPI snapshots, summarizes anomalies, and outputs an executive brief.',
      'draft',
      true,
      v_user_id,
      '{
        "nodes": [
          {"id":"n1","type":"trigger","position":{"x":80,"y":150},"data":{"label":"Monday 08:00 Schedule","subtitle":"Cron trigger (simulated)","description":"Triggers a weekly snapshot simulation."}},
          {"id":"n2","type":"data-input","position":{"x":340,"y":150},"data":{"label":"Aggregate Metrics","subtitle":"Demo warehouse read","description":"Loads illustrative throughput and queue latency figures."}},
          {"id":"n3","type":"ai-processing","position":{"x":600,"y":150},"data":{"label":"Summarize Variance","subtitle":"Simulated briefing engine","description":"Highlights key deltas and suggests review items."}},
          {"id":"n4","type":"output","position":{"x":860,"y":150},"data":{"label":"Publish Brief Preview","subtitle":"Dashboard artifact","description":"Saves the simulated digest preview inside NEXORA."}}
        ],
        "edges": [
          {"id":"e1-2","source":"n1","target":"n2","animated":true},
          {"id":"e2-3","source":"n2","target":"n3","animated":true},
          {"id":"e3-4","source":"n3","target":"n4","animated":true}
        ]
      }'::jsonb
    )
  on conflict do nothing;

  -- Demo Agents
  insert into public.agents (id, workspace_id, slug, name, description, category, configuration, enabled, is_simulated, created_by)
  values
    (
      v_agent_support,
      v_workspace_id,
      'customer-support-agent',
      'Customer Support Agent',
      'Simulated triage assistant that classifies inquiries, drafts grounded replies, and prepares escalation context.',
      'customer-support',
      '{"mode":"simulation","tone":"concise-enterprise","escalationThreshold":0.82}'::jsonb,
      true,
      true,
      v_user_id
    ),
    (
      v_agent_ops,
      v_workspace_id,
      'operations-agent',
      'Operations Agent',
      'Monitors illustrative operational queues, detects cycle-time anomalies, and proposes routing adjustments.',
      'operations',
      '{"mode":"simulation","checkIntervalMinutes":15,"alertChannel":"preview-only"}'::jsonb,
      true,
      true,
      v_user_id
    ),
    (
      v_agent_research,
      v_workspace_id,
      'research-agent',
      'Research Agent',
      'Synthesizes structured internal briefs from sample datasets with clear source-tagging placeholders.',
      'research',
      '{"mode":"simulation","outputFormat":"executive-summary","maxSources":8}'::jsonb,
      false,
      true,
      v_user_id
    )
  on conflict do nothing;

  -- Demo Agent Activity
  insert into public.agent_activity (workspace_id, agent_id, event_type, message, status, is_simulated, metadata)
  values
    (v_workspace_id, v_agent_support, 'simulation.completed', 'Simulated triage run completed for sample ticket #SIM-4082.', 'success', true, '{"demo":true,"durationMs":412}'::jsonb),
    (v_workspace_id, v_agent_ops, 'anomaly.detected', 'Illustrative queue spike flagged in onboarding workflow preview.', 'warning', true, '{"demo":true,"threshold":"85%"}'::jsonb),
    (v_workspace_id, v_agent_research, 'brief.generated', 'Generated simulated competitive memo template.', 'info', true, '{"demo":true,"sections":4}'::jsonb);

  -- Demo Example Integrations (never marked connected)
  insert into public.integrations (workspace_id, provider, display_name, category, connection_status, is_demo_only)
  values
    (v_workspace_id, 'slack', 'Slack', 'Communication', 'not_connected', true),
    (v_workspace_id, 'google-sheets', 'Google Sheets', 'Data', 'not_connected', true),
    (v_workspace_id, 'gmail', 'Gmail', 'Email', 'not_connected', true),
    (v_workspace_id, 'notion', 'Notion', 'Knowledge', 'coming_soon', true),
    (v_workspace_id, 'hubspot', 'HubSpot', 'CRM', 'coming_soon', true),
    (v_workspace_id, 'salesforce', 'Salesforce', 'CRM', 'coming_soon', true),
    (v_workspace_id, 'stripe', 'Stripe', 'Billing', 'not_connected', true)
  on conflict (workspace_id, provider) do nothing;
end;
$$;
