-- Money is whole piastres/cents. A null stock means the owner does not track it.
create table products (
  id integer generated always as identity primary key,
  slug text not null unique,
  name text not null,
  description text not null default '',
  price integer not null check (price >= 0),
  compare_at integer check (compare_at >= 0),
  category text not null default '',
  images jsonb not null default '[]',
  options jsonb not null default '[]',
  stock integer check (stock >= 0),
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table orders (
  id integer generated always as identity (start with 1001) primary key,
  token text not null unique,
  checkout_key uuid not null unique,
  status text not null default 'new' check (status in ('new', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  method text not null check (method in ('cod', 'whatsapp', 'paymob', 'stripe')),
  paid boolean not null default false,
  payment_ref text,
  payment_url text,
  customer jsonb not null,
  items jsonb not null,
  subtotal integer not null,
  shipping integer not null,
  total integer not null,
  currency text not null,
  created_at timestamptz not null default now(),
  unique (method, payment_ref)
);
create index orders_created_at on orders (created_at desc);
create index orders_awaiting_payment on orders (created_at) where not paid and status = 'new' and method in ('paymob', 'stripe');
