-- MIGRATION 0004: RESTORE SELF-PROFILE INSERT POLICY & BACKFILL MISSING PROFILES

grant select, insert, update on public.profiles to authenticated;

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);

insert into public.profiles (id, email, full_name, avatar_url, favorite_tradition)
select
  u.id,
  u.email,
  coalesce(
    nullif(trim(substring(coalesce(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name') from 1 for 100)), ''),
    nullif(trim(substring(split_part(u.email, '@', 1) from 1 for 100)), ''),
    'Philosopher'
  ),
  case
    when nullif(trim(substring(coalesce(u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture') from 1 for 1000)), '') ~* '^https?://'
      then trim(substring(coalesce(u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture') from 1 for 1000))
    else null
  end,
  coalesce(
    nullif(trim(substring(u.raw_user_meta_data->>'favorite_tradition' from 1 for 50)), ''),
    'Rationalism'
  )
from auth.users u
where u.email is not null
  and char_length(u.email) between 3 and 255
  and u.email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
on conflict (id) do nothing;
