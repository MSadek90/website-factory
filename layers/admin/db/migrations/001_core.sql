create table site_content (
  id integer primary key check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table admins (
  id integer generated always as identity primary key,
  email text not null unique check (email = lower(email)),
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table sessions (
  token_hash text primary key,
  admin_id integer not null references admins (id) on delete cascade,
  expires_at timestamptz not null
);
create index sessions_admin_id on sessions (admin_id);

create table media (
  id uuid primary key default gen_random_uuid(),
  mime text not null,
  data bytea not null,
  created_at timestamptz not null default now()
);

create table leads (
  id integer generated always as identity primary key,
  name text not null,
  phone text not null,
  message text not null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
create index leads_created_at on leads (created_at desc);

create table rate_limits (
  key text not null,
  window_start timestamptz not null,
  hits integer not null default 1,
  primary key (key, window_start)
);
