-- Table user_roles
create table if not exists user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role text not null check (role in ('admin')),
  created_at timestamptz default now(),
  unique(user_id, role)
);

alter table user_roles enable row level security;

-- Fonction has_role
create or replace function has_role(p_role text) returns boolean language sql security definer stable as $$
  select exists(
    select 1 from user_roles
    where user_id = auth.uid() and role = p_role
  )
$$;

-- Fonction bootstrap_admin (premier admin seulement)
create or replace function bootstrap_admin() returns void language plpgsql security definer as $$
begin
  if (select count(*) from user_roles where role = 'admin') = 0 then
    insert into user_roles (user_id, role) values (auth.uid(), 'admin');
  end if;
end;
$$;

-- Table documents (sources = tableau JSON de URLs ordonnées par priorité)
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  level text not null,
  track text,
  subject text not null,
  section text not null,
  term text,
  exam_slot text,
  title_ar text not null,
  title_fr text not null,
  sources jsonb not null default '[]',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table documents enable row level security;

create policy "Lecture publique documents" on documents
  for select to anon, authenticated using (true);

create policy "Ecriture admin documents" on documents
  for all to authenticated
  using (has_role('admin'))
  with check (has_role('admin'));

grant select on documents to anon;
grant all on documents to authenticated;

-- Table articles
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  level text,
  track text,
  subject text,
  section text not null,
  title_ar text not null,
  title_fr text not null,
  content_html_ar text not null default '',
  content_html_fr text not null default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table articles enable row level security;

create policy "Lecture publique articles" on articles
  for select to anon, authenticated using (true);

create policy "Ecriture admin articles" on articles
  for all to authenticated
  using (has_role('admin'))
  with check (has_role('admin'));

grant select on articles to anon;
grant all on articles to authenticated;

-- Table ads
create table if not exists ads (
  id uuid primary key default gen_random_uuid(),
  slot text not null unique,
  provider text not null check (provider in ('propellerads', 'custom')),
  code_html text,
  image_url text,
  link_url text,
  enabled boolean not null default false,
  created_at timestamptz default now()
);

alter table ads enable row level security;

create policy "Lecture publique ads" on ads
  for select to anon, authenticated using (true);

create policy "Ecriture admin ads" on ads
  for all to authenticated
  using (has_role('admin'))
  with check (has_role('admin'));

grant select on ads to anon;
grant all on ads to authenticated;

insert into ads (slot, provider, enabled) values
  ('header', 'propellerads', false),
  ('footer', 'propellerads', false),
  ('corner_tl', 'propellerads', false),
  ('corner_tr', 'propellerads', false),
  ('corner_bl', 'propellerads', false),
  ('corner_br', 'propellerads', false),
  ('sidebar_left', 'propellerads', false),
  ('sidebar_right', 'propellerads', false),
  ('inlist', 'propellerads', false)
  on conflict (slot) do nothing;

-- Table site_settings
create table if not exists site_settings (
  key text primary key,
  value_json jsonb not null
);

alter table site_settings enable row level security;

create policy "Lecture publique settings" on site_settings
  for select to anon, authenticated using (true);

create policy "Ecriture admin settings" on site_settings
  for all to authenticated
  using (has_role('admin'))
  with check (has_role('admin'));

grant select on site_settings to anon;
grant all on site_settings to authenticated;

insert into site_settings (key, value_json) values
  ('site_title_ar', '"دوفواراتونا"'),
  ('site_title_fr', '"Devoiratouna"'),
  ('site_description_ar', '"المنصة التربوية التونسية"'),
  ('site_description_fr', '"Plateforme éducative tunisienne"')
  on conflict (key) do nothing;
