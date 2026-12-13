-- CALYVRA SQLite / LibSQL Schema

create table if not exists products (
  slug text primary key,
  name_first text not null,
  name_second text not null,
  card_title text not null,
  tagline text not null,
  description text not null,
  story text not null,
  top_notes text not null,
  heart_notes text not null,
  base_notes text not null,
  image_url text not null,
  active integer not null default 1,
  created_at text not null default (datetime('now'))
);

create table if not exists variants (
  id integer primary key autoincrement,
  product_slug text not null references products(slug) on delete cascade,
  ml integer not null check (ml in (10, 20, 60)),
  price_inr integer not null check (price_inr > 0),
  stock integer not null default 0 check (stock >= 0),
  unique (product_slug, ml)
);

create table if not exists orders (
  id integer primary key autoincrement,
  order_number text unique not null,
  customer_name text not null,
  customer_email text,
  customer_phone text not null,
  address text not null,
  city text not null,
  pin_code text not null,
  payment_method text not null default 'COD',
  status text not null default 'confirmed' check (status in ('confirmed', 'packed', 'shipped', 'delivered', 'cancelled')),
  subtotal_inr integer not null check (subtotal_inr >= 0),
  shipping_inr integer not null check (shipping_inr >= 0),
  total_inr integer not null check (total_inr >= 0),
  created_at text not null default (datetime('now'))
);

create table if not exists order_items (
  id integer primary key autoincrement,
  order_number text not null references orders(order_number) on delete cascade,
  product_slug text not null,
  product_name text not null,
  ml integer not null,
  unit_price_inr integer not null,
  quantity integer not null check (quantity > 0),
  line_total_inr integer not null
);

create table if not exists visits (
  id integer primary key autoincrement,
  session_id text not null,
  path text not null,
  created_at text not null default (datetime('now'))
);
