-- Four-digit beta codes are handled by the Edge Function. Only its service-role
-- client can call these functions; browser clients cannot read pending codes.
create schema if not exists private;

alter table public.waitlist drop constraint if exists waitlist_id_fkey;
alter table public.waitlist alter column id set default gen_random_uuid();

create table private.waitlist_codes (
  email text primary key,
  code_hash text not null,
  expires_at timestamptz not null,
  last_sent_at timestamptz not null,
  attempts smallint not null default 0,
  requests_in_window smallint not null default 1,
  window_started_at timestamptz not null
);

create table private.waitlist_send_budget (
  id boolean primary key default true check (id),
  sends integer not null default 0,
  window_started_at timestamptz not null
);

alter table private.waitlist_codes enable row level security;
alter table private.waitlist_send_budget enable row level security;
revoke all on schema private from public, anon, authenticated;
revoke all on private.waitlist_codes, private.waitlist_send_budget from public, anon, authenticated;
grant usage on schema private to service_role;
grant select, insert, update, delete on private.waitlist_codes, private.waitlist_send_budget to service_role;

create function public.begin_waitlist_code(p_email text, p_code_hash text)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_now timestamptz := now();
  v_budget private.waitlist_send_budget%rowtype;
  v_code private.waitlist_codes%rowtype;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('waitlist:' || p_email));
  insert into private.waitlist_send_budget (id, sends, window_started_at)
  values (true, 0, v_now)
  on conflict (id) do nothing;
  select * into v_budget from private.waitlist_send_budget where id = true for update;
  if v_budget.window_started_at <= v_now - interval '1 hour' then
    v_budget.sends := 0;
    v_budget.window_started_at := v_now;
  end if;
  if v_budget.sends >= 200 then
    return 'rate_limited';
  end if;

  select * into v_code from private.waitlist_codes where email = p_email for update;
  if found then
    if v_code.last_sent_at > v_now - interval '1 minute' then
      return 'rate_limited';
    end if;
    if v_code.window_started_at <= v_now - interval '1 hour' then
      v_code.requests_in_window := 0;
      v_code.window_started_at := v_now;
    end if;
    if v_code.requests_in_window >= 5 then
      return 'rate_limited';
    end if;
    update private.waitlist_codes
    set code_hash = p_code_hash,
        expires_at = v_now + interval '10 minutes',
        last_sent_at = v_now,
        attempts = 0,
        requests_in_window = v_code.requests_in_window + 1,
        window_started_at = v_code.window_started_at
    where email = p_email;
  else
    insert into private.waitlist_codes
      (email, code_hash, expires_at, last_sent_at, attempts, requests_in_window, window_started_at)
    values
      (p_email, p_code_hash, v_now + interval '10 minutes', v_now, 0, 1, v_now);
  end if;

  update private.waitlist_send_budget
  set sends = v_budget.sends + 1, window_started_at = v_budget.window_started_at
  where id = true;
  return 'ok';
end;
$$;

create function public.finish_waitlist_code(p_email text, p_code_hash text)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_code private.waitlist_codes%rowtype;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('waitlist:' || p_email));
  select * into v_code from private.waitlist_codes where email = p_email for update;
  if not found then
    return 'invalid';
  end if;
  if v_code.expires_at < now() then
    delete from private.waitlist_codes where email = p_email;
    return 'expired';
  end if;
  if v_code.attempts >= 5 then
    return 'locked';
  end if;
  if v_code.code_hash <> p_code_hash then
    update private.waitlist_codes set attempts = attempts + 1 where email = p_email;
    return 'invalid';
  end if;

  insert into public.waitlist (email) values (p_email)
  on conflict (email) do nothing;
  delete from private.waitlist_codes where email = p_email;
  return 'ok';
end;
$$;

revoke all on function public.begin_waitlist_code(text, text) from public, anon, authenticated;
revoke all on function public.finish_waitlist_code(text, text) from public, anon, authenticated;
grant execute on function public.begin_waitlist_code(text, text) to service_role;
grant execute on function public.finish_waitlist_code(text, text) to service_role;
