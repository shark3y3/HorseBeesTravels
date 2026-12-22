create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
revoke all on table public.admins from public, anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null check (length(btrim(title)) > 0),
  summary text not null,
  description text not null,
  image_key text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint services_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table if not exists public.offices (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  country text not null,
  country_code text not null,
  address text not null,
  email text not null,
  phone text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.stats (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value numeric not null,
  suffix text not null default '',
  prefix text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null check (length(btrim(title)) > 0),
  category text not null,
  excerpt text not null,
  body text not null,
  cover_path text,
  published_at timestamptz not null default now(),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint posts_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

alter table public.site_settings
  add column if not exists tagline text,
  add column if not exists social_links jsonb not null default '{}'::jsonb,
  add column if not exists highlighted_countries text[] not null default '{}',
  add column if not exists updated_at timestamptz not null default now();

alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.offices enable row level security;
alter table public.stats enable row level security;
alter table public.posts enable row level security;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists offices_set_updated_at on public.offices;
create trigger offices_set_updated_at
  before update on public.offices
  for each row execute function public.set_updated_at();

drop trigger if exists stats_set_updated_at on public.stats;
create trigger stats_set_updated_at
  before update on public.stats
  for each row execute function public.set_updated_at();

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

create index if not exists posts_published_at_idx
  on public.posts (is_published, published_at desc);
create index if not exists services_sort_order_idx
  on public.services (sort_order);
create index if not exists offices_sort_order_idx
  on public.offices (sort_order);
create index if not exists stats_sort_order_idx
  on public.stats (sort_order);

revoke all on table public.services, public.offices, public.stats, public.posts
  from public, anon, authenticated;
grant select on table public.services, public.offices, public.stats, public.posts
  to anon, authenticated;
grant insert, update, delete on table public.services, public.offices, public.stats, public.posts
  to authenticated;

revoke all on table public.site_settings from public, anon, authenticated;
grant select on table public.site_settings to anon, authenticated;

drop policy if exists site_settings_public_select on public.site_settings;
create policy site_settings_public_select
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists services_public_select on public.services;
create policy services_public_select
  on public.services
  for select
  to anon, authenticated
  using (is_published);

drop policy if exists services_admin_insert on public.services;
create policy services_admin_insert
  on public.services
  for insert
  to authenticated
  with check (public.is_admin());
drop policy if exists services_admin_update on public.services;
create policy services_admin_update
  on public.services
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
drop policy if exists services_admin_delete on public.services;
create policy services_admin_delete
  on public.services
  for delete
  to authenticated
  using (public.is_admin());

drop policy if exists offices_public_select on public.offices;
create policy offices_public_select
  on public.offices
  for select
  to anon, authenticated
  using (is_published);

drop policy if exists offices_admin_insert on public.offices;
create policy offices_admin_insert
  on public.offices
  for insert
  to authenticated
  with check (public.is_admin());
drop policy if exists offices_admin_update on public.offices;
create policy offices_admin_update
  on public.offices
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
drop policy if exists offices_admin_delete on public.offices;
create policy offices_admin_delete
  on public.offices
  for delete
  to authenticated
  using (public.is_admin());

drop policy if exists stats_public_select on public.stats;
create policy stats_public_select
  on public.stats
  for select
  to anon, authenticated
  using (is_published);

drop policy if exists stats_admin_insert on public.stats;
create policy stats_admin_insert
  on public.stats
  for insert
  to authenticated
  with check (public.is_admin());
drop policy if exists stats_admin_update on public.stats;
create policy stats_admin_update
  on public.stats
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
drop policy if exists stats_admin_delete on public.stats;
create policy stats_admin_delete
  on public.stats
  for delete
  to authenticated
  using (public.is_admin());

drop policy if exists posts_public_select on public.posts;
create policy posts_public_select
  on public.posts
  for select
  to anon, authenticated
  using (is_published and published_at <= now());

drop policy if exists posts_admin_insert on public.posts;
create policy posts_admin_insert
  on public.posts
  for insert
  to authenticated
  with check (public.is_admin());
drop policy if exists posts_admin_update on public.posts;
create policy posts_admin_update
  on public.posts
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
drop policy if exists posts_admin_delete on public.posts;
create policy posts_admin_delete
  on public.posts
  for delete
  to authenticated
  using (public.is_admin());

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'site-media',
  'site-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

revoke all on table storage.objects from public, anon, authenticated;
grant select on table storage.objects to anon, authenticated;
grant insert, update, delete on table storage.objects to authenticated;

drop policy if exists site_media_public_read on storage.objects;
create policy site_media_public_read
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists site_media_admin_insert on storage.objects;
create policy site_media_admin_insert
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'site-media' and public.is_admin());
drop policy if exists site_media_admin_update on storage.objects;
create policy site_media_admin_update
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'site-media' and public.is_admin())
  with check (bucket_id = 'site-media' and public.is_admin());
drop policy if exists site_media_admin_delete on storage.objects;
create policy site_media_admin_delete
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'site-media' and public.is_admin());
