-- Verified Supabase Auth users can add only their own email address.
create table if not exists public.waitlist (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  joined_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon;
grant insert on public.waitlist to authenticated;

create policy "Verified users can join the waitlist"
on public.waitlist
for insert
to authenticated
with check (
  id = (select auth.uid())
  and email = lower((select auth.jwt()->>'email'))
);
