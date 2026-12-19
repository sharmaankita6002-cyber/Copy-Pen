-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null,
 phone text not null,
 email text,
 service text not null check (service in ('normal','assignment','notes')),
 subject text not null,
 pages integer not null check (pages between 1 and 500),
 delivery text not null check (delivery in ('pdf','physical')),
 delivery_address text,
 instructions text,
 estimated_amount integer not null,
 status text not null default 'New',
 payment_status text not null default 'Pending',
 payment_id text,
 created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
-- Admin reads/updates are allowed only to authenticated users.
create policy "Admin can read orders" on public.orders for select to authenticated using (true);
create policy "Admin can update orders" on public.orders for update to authenticated using (true) with check (true);
-- No public insert/select policies. Create orders through the server endpoint only.
-- Safe public tracking view: exposes only order ID, status and date.
create or replace view public.public_order_status as
 select id as order_id, status, created_at from public.orders;
grant select on public.public_order_status to anon, authenticated;
