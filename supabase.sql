-- Rode uma vez em: Supabase > SQL Editor > New query > Run.
-- Cria só a tabela "financas". Não altera nenhuma outra tabela do projeto.
create table if not exists public.financas (
  user_id   uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id        text        not null,
  tipo      text        not null check (tipo in ('registro', 'tag', 'caixinha', 'ajuste')),
  dados     jsonb       not null,
  criado_em timestamptz not null default now(),
  primary key (user_id, id)
);

-- Cada pessoa logada só lê e altera as próprias linhas. Sem login, nada aparece.
alter table public.financas enable row level security;
drop policy if exists "financas: so o dono" on public.financas;
create policy "financas: so o dono" on public.financas
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

revoke all on public.financas from anon;
grant select, insert, update, delete on public.financas to authenticated;
