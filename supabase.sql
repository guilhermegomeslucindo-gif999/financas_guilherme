-- Cópia do que já foi criado no Supabase. Não precisa rodar de novo.
-- Só use se for montar o painel em outro projeto: troque __EMAIL__ e __CODIGO__.
create table if not exists public.financas (
  user_id   uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id        text        not null,
  tipo      text        not null check (tipo in ('registro', 'tag', 'caixinha', 'ajuste', 'conta')),
  dados     jsonb       not null,
  criado_em timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.financas enable row level security;
revoke all on public.financas from anon;

-- O código fica num esquema que a internet não alcança.
create schema if not exists financas_privado;
revoke all on schema financas_privado from public;
create table if not exists financas_privado.acesso (
  unico         boolean primary key default true check (unico),
  dono          uuid not null references auth.users (id) on delete cascade,
  sal           text not null,
  codigo        text not null,
  erros         int  not null default 0,
  bloqueado_ate timestamptz
);
insert into financas_privado.acesso (dono, sal, codigo)
select u.id, s.sal, encode(sha256(convert_to(s.sal || '__CODIGO__', 'UTF8')), 'hex')
from auth.users u, (select gen_random_uuid()::text as sal) s
where u.email = '__EMAIL__'
on conflict (unico) do nothing;

-- Confere o código. A cada 5 erros, bloqueia: 15 min, 30 min, 1 h... até 24 h.
create or replace function financas_privado.conferir(p_codigo text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare a financas_privado.acesso; n int; ate timestamptz;
begin
  select * into a from financas_privado.acesso for update;
  if not found then return jsonb_build_object('ok', false, 'espera', 0); end if;
  if a.bloqueado_ate > now() then
    return jsonb_build_object('ok', false, 'espera', ceil(extract(epoch from a.bloqueado_ate - now())));
  end if;
  if encode(sha256(convert_to(a.sal || coalesce(p_codigo, ''), 'UTF8')), 'hex') = a.codigo then
    if a.erros > 0 then update financas_privado.acesso set erros = 0, bloqueado_ate = null where unico; end if;
    return jsonb_build_object('ok', true, 'dono', a.dono);
  end if;
  n := a.erros + 1;
  if n % 5 = 0 then ate := now() + least(interval '24 hours', interval '15 minutes' * power(2, least(n / 5 - 1, 10))); end if;
  update financas_privado.acesso set erros = n, bloqueado_ate = ate where unico;
  return jsonb_build_object('ok', false, 'espera', coalesce(ceil(extract(epoch from ate - now())), 0));
end $$;

create or replace function public.financas_ler(p_codigo text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb := financas_privado.conferir(p_codigo);
begin
  if not (r->>'ok')::boolean then return r; end if;
  return jsonb_build_object('ok', true, 'linhas', (
    select coalesce(jsonb_agg(jsonb_build_object('id', f.id, 'tipo', f.tipo, 'dados', f.dados)), '[]'::jsonb)
    from public.financas f where f.user_id = (r->>'dono')::uuid));
end $$;

create or replace function public.financas_gravar(p_codigo text, p_linhas jsonb, p_apagar text[]) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb := financas_privado.conferir(p_codigo); d uuid;
begin
  if not (r->>'ok')::boolean then return r; end if;
  d := (r->>'dono')::uuid;
  if length(p_linhas::text) > 100000 then raise exception 'grande demais'; end if;
  insert into public.financas (user_id, id, tipo, dados)
    select d, l->>'id', l->>'tipo', l->'dados' from jsonb_array_elements(coalesce(p_linhas, '[]'::jsonb)) l
    on conflict (user_id, id) do update set tipo = excluded.tipo, dados = excluded.dados;
  delete from public.financas f where f.user_id = d and f.id = any (coalesce(p_apagar, '{}'));
  return jsonb_build_object('ok', true);
end $$;

revoke all on function financas_privado.conferir(text) from public;
revoke all on function public.financas_ler(text), public.financas_gravar(text, jsonb, text[]) from public;
grant execute on function public.financas_ler(text), public.financas_gravar(text, jsonb, text[]) to anon, authenticated;
