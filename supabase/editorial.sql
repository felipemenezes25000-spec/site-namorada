-- ============================================================
--  Central editorial — rascunhos gerados por IA e revisão da Dra. Ana
--  Execute no SQL Editor do Supabase (uma vez), depois de schema.sql.
--  Regras do fluxo: src/lib/editorial.ts e docs/visibilidade-sp-2026-12/editorial_approval_workflow.md
-- ============================================================

do $$
begin
  if not exists (select 1 from pg_type where typname = 'editorial_status') then
    create type editorial_status as enum (
      'IDEA', 'GENERATED', 'NEEDS_FACT_CHECK', 'NEEDS_CLINICAL_REVIEW', 'NEEDS_EDITORIAL_REVIEW',
      'CHANGES_REQUESTED', 'APPROVED_CLINICAL', 'APPROVED_EDITORIAL', 'APPROVED_TO_PUBLISH',
      'PUBLISHED', 'REJECTED', 'ARCHIVED'
    );
  end if;
end$$;

-- Estado atual de cada rascunho. `status` é cópia do estado derivado (para filtrar); quem manda
-- são os marcadores de versão.
create table if not exists public.editorial_items (
  id                         uuid primary key default gen_random_uuid(),
  external_id                text not null unique,           -- ex.: FAQ-001
  kind                       text not null check (kind in ('faq','pagina_duvida','pagina_institucional','artigo','sugestao_gbp')),
  title                      text not null,
  slug                       text,
  cluster                    text,
  macrozona                  text,
  distrito                   text,
  tratamento                 text,
  risco_clinico              text,
  risco_publicitario         text,
  requires_clinical          boolean not null default true,
  facts_pending              boolean not null default false,
  status                     editorial_status not null,
  current_version            int not null default 1 check (current_version >= 1),
  approved_clinical_version  int,
  approved_editorial_version int,
  changes_requested_version  int,
  published_version          int,
  published_url              text,
  closed_status              editorial_status check (closed_status in ('REJECTED','ARCHIVED')),
  created_at                 timestamptz not null default now(),
  updated_at                 timestamptz not null default now()
);
create unique index if not exists editorial_items_slug_idx
  on public.editorial_items (slug) where slug is not null and kind = 'pagina_duvida';
create index if not exists editorial_items_status_idx on public.editorial_items (status);
create index if not exists editorial_items_kind_idx on public.editorial_items (kind);

-- Cada versão do texto, imutável, com hash do conteúdo (sha256, chaves em ordem fixa).
create table if not exists public.editorial_versions (
  id               uuid primary key default gen_random_uuid(),
  item_id          uuid not null references public.editorial_items(id) on delete restrict,
  version          int not null,
  content          jsonb not null,
  content_hash     text not null check (content_hash ~ '^[0-9a-f]{64}$'),
  change_note      text,
  created_by_role  text not null,
  created_by_name  text not null,
  created_at       timestamptz not null default now(),
  unique (item_id, version)
);

-- Trilha de auditoria: quem fez o quê, em que versão, com que papel. Só cresce.
create table if not exists public.editorial_events (
  id              uuid primary key default gen_random_uuid(),
  item_id         uuid not null references public.editorial_items(id) on delete restrict,
  version         int not null,
  action          text not null,
  from_status     editorial_status,
  to_status       editorial_status,
  actor_role      text not null,
  actor_name      text not null,
  actor_registro  text,
  comment         text,
  created_at      timestamptz not null default now()
);
create index if not exists editorial_events_item_idx on public.editorial_events (item_id, created_at);

-- Comentários por trecho ou gerais. Também só crescem.
create table if not exists public.editorial_comments (
  id              uuid primary key default gen_random_uuid(),
  item_id         uuid not null references public.editorial_items(id) on delete restrict,
  version         int not null,
  quote           text,
  body            text not null check (length(body) between 1 and 4000),
  actor_role      text not null,
  actor_name      text not null,
  created_at      timestamptz not null default now()
);
create index if not exists editorial_comments_item_idx on public.editorial_comments (item_id, created_at);

-- Versões, eventos e comentários não se alteram nem se apagam.
create or replace function public.editorial_append_only()
returns trigger language plpgsql as $$
begin
  raise exception 'tabela % é só de inclusão', tg_table_name;
end$$;

drop trigger if exists trg_editorial_versions_ro on public.editorial_versions;
create trigger trg_editorial_versions_ro before update or delete on public.editorial_versions
  for each row execute function public.editorial_append_only();
drop trigger if exists trg_editorial_events_ro on public.editorial_events;
create trigger trg_editorial_events_ro before update or delete on public.editorial_events
  for each row execute function public.editorial_append_only();
drop trigger if exists trg_editorial_comments_ro on public.editorial_comments;
create trigger trg_editorial_comments_ro before update or delete on public.editorial_comments
  for each row execute function public.editorial_append_only();

-- Grava uma transição numa transação: confere a versão esperada (concorrência otimista), cria a
-- versão nova (se houver), atualiza os marcadores e registra o evento.
-- Assinatura antiga (sem updated_at), caso o arquivo tenha sido rodado antes desta versão.
drop function if exists public.editorial_commit(uuid, int, jsonb, jsonb, jsonb);

create or replace function public.editorial_commit(
  p_item_id uuid,
  p_expected_version int,
  p_expected_updated_at timestamptz,
  p_patch jsonb,
  p_version jsonb,
  p_event jsonb
) returns void
language plpgsql security definer set search_path = public as $$
declare
  cur int;
  atualizado timestamptz;
begin
  select current_version, updated_at into cur, atualizado
    from public.editorial_items where id = p_item_id for update;
  if cur is null then
    raise exception 'editorial_not_found' using errcode = 'P0002';
  end if;
  -- Versão e updated_at: qualquer gravação de outra pessoa depois da leitura vira conflito.
  if cur <> p_expected_version or atualizado <> p_expected_updated_at then
    raise exception 'editorial_conflict' using errcode = '40001';
  end if;

  if p_version is not null then
    insert into public.editorial_versions
      (item_id, version, content, content_hash, change_note, created_by_role, created_by_name)
    values (
      p_item_id, (p_version->>'version')::int, p_version->'content', p_version->>'content_hash',
      nullif(p_version->>'change_note', ''), p_version->>'created_by_role', p_version->>'created_by_name'
    );
  end if;

  update public.editorial_items set
    status                     = (p_patch->>'status')::editorial_status,
    current_version            = (p_patch->>'current_version')::int,
    facts_pending              = (p_patch->>'facts_pending')::boolean,
    approved_clinical_version  = (p_patch->>'approved_clinical_version')::int,
    approved_editorial_version = (p_patch->>'approved_editorial_version')::int,
    changes_requested_version  = (p_patch->>'changes_requested_version')::int,
    published_version          = (p_patch->>'published_version')::int,
    published_url              = case when p_patch ? 'published_url' then p_patch->>'published_url' else published_url end,
    closed_status              = (p_patch->>'closed_status')::editorial_status,
    updated_at                 = now()
  where id = p_item_id;

  insert into public.editorial_events
    (item_id, version, action, from_status, to_status, actor_role, actor_name, actor_registro, comment)
  values (
    p_item_id, (p_event->>'version')::int, p_event->>'action',
    (p_event->>'from_status')::editorial_status, (p_event->>'to_status')::editorial_status,
    p_event->>'actor_role', p_event->>'actor_name', nullif(p_event->>'actor_registro', ''),
    nullif(p_event->>'comment', '')
  );
end$$;

-- Comentário + evento na mesma transação.
create or replace function public.editorial_comment(
  p_item_id uuid, p_version int, p_quote text, p_body text,
  p_actor_role text, p_actor_name text, p_actor_registro text
) returns void
language plpgsql security definer set search_path = public as $$
begin
  insert into public.editorial_comments (item_id, version, quote, body, actor_role, actor_name)
  values (p_item_id, p_version, nullif(p_quote, ''), p_body, p_actor_role, p_actor_name);
  insert into public.editorial_events
    (item_id, version, action, actor_role, actor_name, actor_registro, comment)
  values (p_item_id, p_version, 'comment', p_actor_role, p_actor_name, nullif(p_actor_registro, ''), p_body);
end$$;

-- Importação idempotente em lote: p_rows = [{item, version, event, approvals}, ...]. Para cada linha cria item,
-- versão 1 e evento; se o external_id já existe, não toca em nada (o texto revisado nunca é
-- sobrescrito pela importação). Devolve quantos itens foram criados.
create or replace function public.editorial_import(p_rows jsonb)
returns int
language plpgsql security definer set search_path = public as $$
declare
  r jsonb;
  p_item jsonb;
  p_version jsonb;
  p_event jsonb;
  new_id uuid;
  criados int := 0;
begin
  for r in select * from jsonb_array_elements(p_rows) loop
  p_item := r->'item';
  p_version := r->'version';
  p_event := r->'event';
  new_id := null;
  insert into public.editorial_items
    (external_id, kind, title, slug, cluster, macrozona, distrito, tratamento, risco_clinico,
     risco_publicitario, requires_clinical, facts_pending, status, current_version,
     approved_clinical_version, approved_editorial_version, published_version, published_url)
  values (
    p_item->>'external_id', p_item->>'kind', p_item->>'title', nullif(p_item->>'slug', ''),
    nullif(p_item->>'cluster', ''), nullif(p_item->>'macrozona', ''), nullif(p_item->>'distrito', ''),
    nullif(p_item->>'tratamento', ''), nullif(p_item->>'risco_clinico', ''),
    nullif(p_item->>'risco_publicitario', ''), (p_item->>'requires_clinical')::boolean,
    (p_item->>'facts_pending')::boolean, (p_item->>'status')::editorial_status, 1,
    (p_item->>'approved_clinical_version')::int, (p_item->>'approved_editorial_version')::int,
    (p_item->>'published_version')::int, nullif(p_item->>'published_url', '')
  )
  on conflict (external_id) do nothing
  returning id into new_id;

  if new_id is not null then
    insert into public.editorial_versions
      (item_id, version, content, content_hash, change_note, created_by_role, created_by_name)
    values (new_id, 1, p_version->'content', p_version->>'content_hash',
            p_version->>'change_note', p_version->>'created_by_role', p_version->>'created_by_name');

    insert into public.editorial_events
      (item_id, version, action, to_status, actor_role, actor_name, comment)
    values (new_id, 1, 'import', (p_item->>'status')::editorial_status,
            p_event->>'actor_role', p_event->>'actor_name', p_event->>'comment');

    -- Aprovações e publicação registradas fora da central (lote inicial), com a data original.
    insert into public.editorial_events
      (item_id, version, action, from_status, to_status, actor_role, actor_name, actor_registro,
       comment, created_at)
    select new_id, 1, a->>'action', (nullif(a->>'from_status', ''))::editorial_status,
           (nullif(a->>'to_status', ''))::editorial_status, a->>'actor_role', a->>'actor_name',
           nullif(a->>'actor_registro', ''), nullif(a->>'comment', ''),
           coalesce((a->>'created_at')::timestamptz, now())
    from jsonb_array_elements(coalesce(r->'approvals', '[]'::jsonb)) as x(a);
    criados := criados + 1;
  end if;
  end loop;
  return criados;
end$$;

-- Row Level Security: nenhuma política. Só o servidor (service role) lê e grava; as funções não
-- ficam expostas aos papéis públicos da API.
alter table public.editorial_items    enable row level security;
alter table public.editorial_versions enable row level security;
alter table public.editorial_events   enable row level security;
alter table public.editorial_comments enable row level security;

revoke all on function public.editorial_commit(uuid, int, timestamptz, jsonb, jsonb, jsonb) from public, anon, authenticated;
revoke all on function public.editorial_comment(uuid, int, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.editorial_import(jsonb) from public, anon, authenticated;
grant execute on function public.editorial_commit(uuid, int, timestamptz, jsonb, jsonb, jsonb) to service_role;
grant execute on function public.editorial_comment(uuid, int, text, text, text, text, text) to service_role;
grant execute on function public.editorial_import(jsonb) to service_role;
