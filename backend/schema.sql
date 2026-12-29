-- Ejecutar una sola vez en el proyecto independiente de A fuego lento.
-- Las credenciales y las invitaciones llegan ya resumidas con SHA-256.
begin;
create schema afl_private;
revoke all on schema afl_private from public, anon, authenticated;
grant usage on schema afl_private to service_role;

create table afl_private.hogares (
  id uuid primary key default gen_random_uuid(),
  creado timestamptz not null default now(),
  lista_a integer[] not null default '{}',
  lista_b integer[] not null default '{}',
  invitacion text unique check (invitacion ~ '^[0-9a-f]{64}$'),
  perfil_invitado smallint check (perfil_invitado in (0, 1)),
  vence timestamptz,
  check (num_nonnulls(invitacion, perfil_invitado, vence) in (0, 3))
);
create table afl_private.dispositivos (
  credencial text primary key check (credencial ~ '^[0-9a-f]{64}$'),
  hogar_id uuid not null references afl_private.hogares(id) on delete cascade,
  perfil smallint not null check (perfil in (0, 1)),
  alta_con text check (alta_con ~ '^[0-9a-f]{64}$')
);
create index dispositivos_hogar_idx on afl_private.dispositivos(hogar_id);

-- Una invitación consumida, caducada o anulada no puede reactivarse intentando
-- emitir el mismo código desde otro hogar o desde una petición repetida.
create table afl_private.invitaciones (
  codigo text primary key check (codigo ~ '^[0-9a-f]{64}$'),
  hogar_id uuid not null references afl_private.hogares(id) on delete cascade,
  creado timestamptz not null default now()
);
create index invitaciones_hogar_idx on afl_private.invitaciones(hogar_id, creado);

alter table afl_private.hogares enable row level security;
alter table afl_private.invitaciones enable row level security;
alter table afl_private.dispositivos enable row level security;
-- Sin políticas de cliente. La única entrada es la función de servidor.
revoke all on all tables in schema afl_private from public, anon, authenticated;
grant select, insert, update, delete on afl_private.hogares to service_role;
grant select, insert, delete on afl_private.dispositivos to service_role;
grant select, insert on afl_private.invitaciones to service_role;

create function public.afl_favoritas(
  p_op text, p_token text, p_code text, p_profile integer, p_changes jsonb
) returns jsonb language plpgsql security invoker set search_path = ''
as $afl$
declare
  h afl_private.hogares%rowtype;
  d afl_private.dispositivos%rowtype;
  inicial boolean := false;
  lista integer[];
  total integer;
begin
  if p_op is null or p_op not in ('create','join','sync','invite','cancel','reset','leave')
     or p_token is null or p_token !~ '^[0-9a-f]{64}$'
     or ((p_op in ('invite','join')) <> (p_code is not null))
     or p_code !~ '^[0-9a-f]{64}$'
     or ((p_op = 'invite') <> (p_profile is not null))
     or p_profile not in (0,1)
     or jsonb_typeof(p_changes) is distinct from 'array' then
    return '{"error":"invalid"}'::jsonb;
  end if;
  if jsonb_array_length(p_changes) > 1024 then
    return '{"error":"limit"}'::jsonb;
  end if;
  if p_changes <> '[]'::jsonb then
    if p_op not in ('create','join','sync') or exists (
      select 1 from jsonb_array_elements(p_changes) c
      where jsonb_typeof(c) <> 'array'
    ) then return '{"error":"invalid"}'::jsonb; end if;
    if exists (
      select 1 from jsonb_array_elements(p_changes) c
      where jsonb_array_length(c) <> 2 or jsonb_typeof(c->0) <> 'number'
        or (c->>0) !~ '^([1-9][0-9]{0,3}|10000)$' or jsonb_typeof(c->1) <> 'boolean'
    ) or (select count(distinct c->>0) from jsonb_array_elements(p_changes) c)
          <> jsonb_array_length(p_changes) then
      return '{"error":"invalid"}'::jsonb;
    end if;
  end if;

  -- Un reintento de la misma alta no vuelve a importar los corazones iniciales.
  if p_op in ('create','join') then
    perform pg_advisory_xact_lock(hashtextextended(p_token, 0));
  end if;
  select * into d from afl_private.dispositivos where credencial = p_token;
  if found then
    -- Serializar los cambios por hogar y volver a verificar el dispositivo tras
    -- el bloqueo por si otro navegador acaba de desvincularlo.
    select * into h from afl_private.hogares where id = d.hogar_id for update;
    if not found or not exists (
      select 1 from afl_private.dispositivos where credencial = p_token and hogar_id = h.id
    ) then return '{"error":"denied"}'::jsonb; end if;
    if p_op = 'join' and d.alta_con is distinct from p_code then
      return '{"error":"expired"}'::jsonb;
    end if;
    if p_op = 'create' and d.alta_con is not null then
      return '{"error":"invalid"}'::jsonb;
    end if;
  elsif p_op = 'create' then
    -- La web es pública. Limitar altas anónimas en este proyecto familiar.
    perform pg_advisory_xact_lock(1095126092, 1);
    if (select count(*) from afl_private.hogares where creado > now() - interval '1 hour') >= 120
       or (select count(*) from afl_private.hogares) >= 1000 then
      return '{"error":"limit"}'::jsonb;
    end if;
    insert into afl_private.hogares default values returning * into h;
    insert into afl_private.dispositivos(credencial, hogar_id, perfil)
      values (p_token, h.id, 0) returning * into d;
    inicial := true;
  elsif p_op = 'join' then
    select * into h from afl_private.hogares where invitacion = p_code for update;
    if not found or h.vence <= clock_timestamp() then
      return '{"error":"expired"}'::jsonb;
    end if;
    if (select count(*) from afl_private.dispositivos where hogar_id = h.id) >= 16 then
      return '{"error":"limit"}'::jsonb;
    end if;
    insert into afl_private.dispositivos(credencial, hogar_id, perfil, alta_con)
      values (p_token, h.id, h.perfil_invitado, p_code) returning * into d;
    inicial := true;
  else
    return '{"error":"denied"}'::jsonb;
  end if;

  if p_op = 'invite' then
    if (select count(*) from afl_private.invitaciones
         where hogar_id = h.id and creado > now() - interval '1 hour') >= 30 then
      return '{"error":"limit"}'::jsonb;
    end if;
    insert into afl_private.invitaciones(codigo, hogar_id) values (p_code, h.id)
      on conflict (codigo) do nothing;
    if not found then return '{"error":"expired"}'::jsonb; end if;
    update afl_private.hogares set invitacion = p_code, perfil_invitado = p_profile,
      vence = clock_timestamp() + interval '30 minutes' where id = h.id;
  elsif p_op in ('cancel','reset','leave') or (p_op = 'join' and inicial) then
    update afl_private.hogares set invitacion = null, perfil_invitado = null,
      vence = null where id = h.id;
  end if;
  if p_op = 'leave' then
    delete from afl_private.dispositivos where credencial = p_token;
    if not exists (select 1 from afl_private.dispositivos where hogar_id = h.id) then
      delete from afl_private.hogares where id = h.id;
    end if;
    return '{"ok":true}'::jsonb;
  elsif p_op = 'reset' then
    delete from afl_private.dispositivos where hogar_id = h.id and credencial <> p_token;
  end if;

  -- Aplicar solo cambios explícitos. Al vincular un navegador, únicamente sumar.
  if (p_op = 'sync' or inicial) and p_changes <> '[]'::jsonb then
    select coalesce(array_agg(id order by id), '{}'::integer[]) into lista from (
      select unnest(case when d.perfil = 0 then h.lista_a else h.lista_b end) as id
      except
      select (c->>0)::integer from jsonb_array_elements(p_changes) c
        where not inicial and c->1 = 'false'::jsonb
      union
      select (c->>0)::integer from jsonb_array_elements(p_changes) c where c->1 = 'true'::jsonb
    ) cambios;
    if d.perfil = 0 then
      update afl_private.hogares set lista_a = lista where id = h.id returning * into h;
    else
      update afl_private.hogares set lista_b = lista where id = h.id returning * into h;
    end if;
  end if;
  select count(*) into total from afl_private.dispositivos where hogar_id = h.id;
  return jsonb_build_object(
    'profile', d.perfil,
    'mine', case when d.perfil = 0 then h.lista_a else h.lista_b end,
    'other', case when d.perfil = 0 then h.lista_b else h.lista_a end,
    'devices', total
  );
end;
$afl$;
revoke all on function public.afl_favoritas(text,text,text,integer,jsonb)
  from public, anon, authenticated;
grant execute on function public.afl_favoritas(text,text,text,integer,jsonb) to service_role;
notify pgrst, 'reload schema';
commit;
