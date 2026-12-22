-- Admin-only lead access is granted at the table level, with RLS as the authority.
revoke all on table public.leads from public, anon;
grant select, update, delete on table public.leads to authenticated;

drop policy if exists leads_admin_select on public.leads;
create policy leads_admin_select
  on public.leads
  for select
  to authenticated
  using (public.is_admin());
comment on policy leads_admin_select on public.leads is
  'Only authenticated users recognized by public.is_admin() may read private leads.';

drop policy if exists leads_admin_update on public.leads;
create policy leads_admin_update
  on public.leads
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
comment on policy leads_admin_update on public.leads is
  'Only authenticated admins may update lead status and internal notes.';

drop policy if exists leads_admin_delete on public.leads;
create policy leads_admin_delete
  on public.leads
  for delete
  to authenticated
  using (public.is_admin());
comment on policy leads_admin_delete on public.leads is
  'Only authenticated admins may delete leads for privacy requests.';

grant update on table public.site_settings to authenticated;
drop policy if exists site_settings_admin_update on public.site_settings;
create policy site_settings_admin_update
  on public.site_settings
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
comment on policy site_settings_admin_update on public.site_settings is
  'Only authenticated admins may update public site settings.';

create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  actor_id uuid not null,
  action text not null check (length(action) between 1 and 40),
  table_name text not null check (length(table_name) between 1 and 80),
  row_id text not null check (length(row_id) between 1 and 200),
  summary text not null check (length(summary) <= 500)
);

create index if not exists audit_log_created_at_idx
  on public.audit_log (created_at desc);
create index if not exists audit_log_actor_id_idx
  on public.audit_log (actor_id, created_at desc);

alter table public.audit_log enable row level security;
revoke all on table public.audit_log from public, anon, authenticated, service_role;
grant select, insert on table public.audit_log to authenticated;

drop policy if exists audit_log_admin_select on public.audit_log;
create policy audit_log_admin_select
  on public.audit_log
  for select
  to authenticated
  using (public.is_admin());
comment on policy audit_log_admin_select on public.audit_log is
  'Only authenticated admins may read audit events.';

drop policy if exists audit_log_admin_insert on public.audit_log;
create policy audit_log_admin_insert
  on public.audit_log
  for insert
  to authenticated
  with check (public.is_admin() and actor_id = (select auth.uid()));
comment on policy audit_log_admin_insert on public.audit_log is
  'Admins may append audit events only as themselves; updates and deletes are not granted or policy-enabled.';

comment on table public.audit_log is
  'Append-only admin activity. Summaries contain field names only, never personal values.';

create or replace function public.admin_dashboard_summary()
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  summary jsonb;
begin
  if not (select public.is_admin()) then
    raise exception 'Admin access required' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'newLeads',
      (select count(*) from public.leads where status = 'new'),
    'thisWeek',
      (select count(*) from public.leads where created_at >= date_trunc('week', now())),
    'thisMonth',
      (select count(*) from public.leads where created_at >= date_trunc('month', now())),
    'won',
      (select count(*) from public.leads where status = 'won'),
    'leadsPerDay',
      (
        select coalesce(
          jsonb_agg(jsonb_build_object('day', daily.day, 'count', daily.lead_count) order by daily.day),
          '[]'::jsonb
        )
        from (
          select days.day::date as day, count(leads.id)::integer as lead_count
          from generate_series(
            (current_date - 29)::timestamp,
            current_date::timestamp,
            interval '1 day'
          ) as days(day)
          left join public.leads
            on public.leads.created_at >= days.day
           and public.leads.created_at < days.day + interval '1 day'
          group by days.day
        ) as daily
      ),
    'byService',
      (
        select coalesce(
          jsonb_agg(jsonb_build_object('service', grouped.service, 'count', grouped.lead_count) order by grouped.lead_count desc),
          '[]'::jsonb
        )
        from (
          select service, count(*)::integer as lead_count
          from public.leads
          cross join lateral unnest(public.leads.services) as services(service)
          group by service
        ) as grouped
      ),
    'byStatus',
      (
        select coalesce(
          jsonb_agg(jsonb_build_object('status', grouped.status, 'count', grouped.lead_count) order by grouped.lead_count desc),
          '[]'::jsonb
        )
        from (
          select status::text as status, count(*)::integer as lead_count
          from public.leads
          group by status
        ) as grouped
      ),
    'topDestinations',
      (
        select coalesce(
          jsonb_agg(jsonb_build_object('destination', grouped.destination, 'count', grouped.lead_count) order by grouped.lead_count desc),
          '[]'::jsonb
        )
        from (
          select destination, count(*)::integer as lead_count
          from public.leads
          where nullif(btrim(destination), '') is not null
          group by destination
          order by count(*) desc
          limit 8
        ) as grouped
      ),
    'topSources',
      (
        select coalesce(
          jsonb_agg(jsonb_build_object('source', grouped.source_page, 'count', grouped.lead_count) order by grouped.lead_count desc),
          '[]'::jsonb
        )
        from (
          select source_page, count(*)::integer as lead_count
          from public.leads
          group by source_page
          order by count(*) desc
          limit 8
        ) as grouped
      )
  )
  into summary;

  return summary;
end;
$$;

revoke all on function public.admin_dashboard_summary() from public, anon;
grant execute on function public.admin_dashboard_summary() to authenticated;
comment on function public.admin_dashboard_summary() is
  'Returns aggregate lead metrics only after checking admin membership; executes under caller RLS.';
