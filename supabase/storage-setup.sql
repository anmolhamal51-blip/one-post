-- Run this in Supabase SQL Editor after creating your project.
-- The bucket is private: files are only readable by their owner.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'one-post-media',
  'one-post-media',
  false,
  52428800,
  array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/quicktime','video/webm']
)
on conflict (id) do update set
  public = false,
  file_size_limit = 52428800,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Users can view their own ONE POST media" on storage.objects;
drop policy if exists "Users can upload their own ONE POST media" on storage.objects;
drop policy if exists "Users can delete their own ONE POST media" on storage.objects;

create policy "Users can view their own ONE POST media"
on storage.objects for select to authenticated
using (bucket_id = 'one-post-media' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users can upload their own ONE POST media"
on storage.objects for insert to authenticated
with check (bucket_id = 'one-post-media' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users can delete their own ONE POST media"
on storage.objects for delete to authenticated
using (bucket_id = 'one-post-media' and (storage.foldername(name))[1] = auth.uid()::text);
