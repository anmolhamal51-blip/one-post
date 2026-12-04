-- ONE POST: private media bucket + per-user access policies (final revision)
-- Touches ONLY: storage.buckets (one new row, if absent) and three policies on storage.objects.
-- Does NOT touch public.social_connections, public.test_connection, or any other table.
--
-- This migration records the SQL already applied successfully in the Supabase project.
-- The existing bucket is left unchanged if it already exists.

begin;

-- 1) Private bucket. If a bucket with this id already exists, it is left untouched.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'one-post-media',
  'one-post-media',
  false,
  52428800,  -- 50 MB per file
  array[
    'image/jpeg','image/png','image/webp','image/gif',
    'video/mp4','video/quicktime','video/webm'
  ]
)
on conflict (id) do nothing;

-- 2) Remove only OUR policies if they already exist (safe to re-run).
drop policy if exists "one_post_media_select_own" on storage.objects;
drop policy if exists "one_post_media_insert_own" on storage.objects;
drop policy if exists "one_post_media_delete_own" on storage.objects;

-- 3) Read: list + signed URLs, own folder only.
create policy "one_post_media_select_own"
on storage.objects for select to authenticated
using (
  bucket_id = 'one-post-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

-- 4) Upload: only into your own folder.
create policy "one_post_media_insert_own"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'one-post-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

-- 5) Delete: only your own files.
create policy "one_post_media_delete_own"
on storage.objects for delete to authenticated
using (
  bucket_id = 'one-post-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

commit;
