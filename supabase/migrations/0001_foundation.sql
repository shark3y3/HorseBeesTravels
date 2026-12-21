create table public.site_settings (
  id smallint primary key default 1 check (id = 1),
  whatsapp_number text not null,
  contact_email text not null,
  phone text not null,
  address text not null
);

alter table public.site_settings enable row level security;

grant select on table public.site_settings to anon, authenticated;

create policy "site_settings_public_select"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

insert into public.site_settings (
  id,
  whatsapp_number,
  contact_email,
  phone,
  address
) values (
  1,
  '+15550100100',
  'hello@example.com',
  '+15550100100',
  'Address to be supplied'
);
