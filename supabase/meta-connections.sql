-- Store Meta access tokens encrypted by the application before writing them.
-- The service-role key is server-only and must never be exposed to the browser.
create table if not exists public.social_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('facebook', 'threads')),
  encrypted_access_token text not null,
  expires_at timestamptz,
  scopes text[] not null default '{}',
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id, provider)
);

alter table public.social_connections enable row level security;

-- No client-facing SELECT/INSERT/UPDATE/DELETE policies are intentionally added.
-- Server routes use the service-role key only after validating the signed-in user.
