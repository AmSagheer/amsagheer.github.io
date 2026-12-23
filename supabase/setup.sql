-- Private file area. Run once in Supabase: SQL Editor > New query.
-- 1. Create your account first: Authentication > Users > Add user.
-- 2. Copy its User UID and replace BOTH placeholders below.
-- 3. Turn OFF new sign-ups: Authentication > Sign In / Providers.

insert into storage.buckets (id, name, public)
values ('private-files', 'private-files', false)
on conflict (id) do update set public = false;

drop policy if exists "Owner with two-step login only" on storage.objects;

-- Only this one user, and only after entering the authenticator code (aal2).
create policy "Owner with two-step login only"
on storage.objects for all to authenticated
using (
  bucket_id = 'private-files'
  and (select auth.uid()) = 'YOUR-USER-UID'::uuid
  and (select auth.jwt() ->> 'aal') = 'aal2'
)
with check (
  bucket_id = 'private-files'
  and (select auth.uid()) = 'YOUR-USER-UID'::uuid
  and (select auth.jwt() ->> 'aal') = 'aal2'
);
