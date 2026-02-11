# Viking e-commerce site

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/gunnardrafts-projects/v0-vael-ulfher)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/sffv3CnjtZz)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/gunnardrafts-projects/v0-vael-ulfher](https://vercel.com/gunnardrafts-projects/v0-vael-ulfher)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/sffv3CnjtZz](https://v0.app/chat/sffv3CnjtZz)**

## Auth & session setup (Supabase + Vercel)

### Required environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`)

### Protected routes

The app protects these routes with middleware:

- `/perfil`
- `/checkout`
- `/admin`
- `/api/cart`
- `/api/orders`
- `/api/favorites`

### Suggested Supabase schema (business data linked to `auth.users.id`)

```sql
create table if not exists public.cart_items (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id bigint not null,
  quantity int not null check (quantity > 0 and quantity <= 99),
  created_at timestamp with time zone default now(),
  unique (user_id, product_id)
);

create table if not exists public.favorites (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id bigint not null,
  created_at timestamp with time zone default now(),
  unique (user_id, product_id)
);

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending',
  shipping_address text not null,
  total_amount numeric(10,2) not null check (total_amount > 0),
  created_at timestamp with time zone default now()
);
```

### Recommended RLS policies

```sql
alter table public.cart_items enable row level security;
alter table public.favorites enable row level security;
alter table public.orders enable row level security;

create policy "cart owner can manage own rows"
on public.cart_items
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "favorite owner can manage own rows"
on public.favorites
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "order owner can manage own rows"
on public.orders
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

### E-commerce validations implemented

- Session-required access for account, checkout, admin and protected APIs.
- Payload validation in APIs (`quantity`, `productId`, shipping address, total amount).
- User ownership enforcement (`user_id` always from server-side authenticated user).
- Admin route gate by `user.app_metadata.role` or `user.user_metadata.role`.
- Checkout order creation performed in server action.

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
