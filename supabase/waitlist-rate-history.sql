-- Keep the per-address send window after verification or expiry so it cannot
-- be reset by finishing a challenge and immediately requesting another.
create or replace function public.finish_waitlist_code(p_email text, p_code_hash text)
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
  update private.waitlist_codes
  set code_hash = '', expires_at = now(), attempts = 5
  where email = p_email;
  return 'ok';
end;
$$;
