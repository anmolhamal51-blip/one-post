-- ONE POST: add TikTok OAuth support to social_connections.
-- Run this migration in Supabase SQL Editor after the existing Meta connection setup.
alter table public.social_connections
  drop constraint if exists social_connections_provider_check;

alter table public.social_connections
  add constraint social_connections_provider_check
  check (provider in ('facebook', 'threads', 'tiktok'));

alter table public.social_connections
  add column if not exists encrypted_refresh_token text,
  add column if not exists external_user_id text,
  add column if not exists refresh_expires_at timestamptz;

-- RLS remains enabled and no browser-facing policies are added.
