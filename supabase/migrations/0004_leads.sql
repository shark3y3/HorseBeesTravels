do $$
begin
  if not exists (
    select 1
    from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public'
      and t.typname = 'lead_status'
  ) then
    create type public.lead_status as enum (
      'new',
      'contacted',
      'quoted',
      'won',
      'lost',
      'spam'
    );
  end if;
end $$;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  company text,
  services text[] not null,
  destination text,
  travel_start date,
  travel_end date,
  dates_flexible boolean not null default false,
  travellers integer,
  budget_range text,
  message text,
  source_page text not null,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  consent boolean not null,
  consented_at timestamptz not null,
  ip_hash text,
  user_agent text,
  status public.lead_status not null default 'new',
  internal_notes text,
  constraint leads_first_name_length check (length(btrim(first_name)) between 1 and 80),
  constraint leads_last_name_length check (length(btrim(last_name)) between 1 and 80),
  constraint leads_email_length check (length(email) <= 254),
  constraint leads_email_format check (email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  constraint leads_phone_length check (length(phone) <= 30),
  constraint leads_message_length check (message is null or length(message) <= 2000),
  constraint leads_travellers_range check (travellers is null or (travellers between 1 and 500)),
  constraint leads_services_not_empty check (
    cardinality(services) between 1 and 5
    and services <@ array['holidays','flights','stays','groups','other']::text[]
  ),
  constraint leads_dates_order check (
    travel_start is null or travel_end is null or travel_end >= travel_start
  ),
  constraint leads_consent_true check (consent = true)
);

alter table public.site_settings
  add column if not exists brochure_url text;

alter table public.leads enable row level security;

revoke all on table public.leads from public, anon, authenticated;

drop policy if exists leads_admin_select on public.leads;
create policy leads_admin_select
  on public.leads
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists leads_admin_update on public.leads;
create policy leads_admin_update
  on public.leads
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);
create index if not exists leads_status_idx
  on public.leads (status);
create index if not exists leads_email_idx
  on public.leads (email);
create index if not exists leads_ip_created_idx
  on public.leads (ip_hash, created_at desc);

comment on table public.leads is
  'Private enquiries. Inserts go through the server-only Supabase admin client; public roles have no insert or select access.';
