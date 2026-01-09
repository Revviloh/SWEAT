create extension if not exists pgcrypto;
create extension if not exists vector;

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  product_type text not null default 'affiliate', -- affiliate | sweat
  source text not null,                           -- amazon | awin | impact | shareasale | sweat
  source_id text not null,
  title text not null,
  brand text,
  category text not null default 'All',
  image_url text,
  price_cents integer,
  currency text default 'USD',
  rating numeric,
  review_count integer,
  affiliate_url text not null,
  is_active boolean not null default true,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (source, source_id)
);

create table if not exists product_embeddings (
  product_id uuid primary key references products(id) on delete cascade,
  embedding vector(1536),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category on products(category);
create index if not exists idx_products_updated on products(updated_at);
create index if not exists idx_products_active on products(is_active);
create index if not exists idx_products_type on products(product_type);
