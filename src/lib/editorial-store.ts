/**
 * Acesso a dados da central editorial. Com o Supabase configurado, lê e grava nas tabelas de
 * supabase/editorial.sql (só pela service role). Sem banco e FORA de produção, mostra os rascunhos
 * do repositório em modo de demonstração SOMENTE LEITURA (nenhuma ação grava nada): serve para
 * revisar o texto e a prévia localmente, sem fingir persistência.
 */
import { getAdminSupabase, isAdminDbConfigured } from "./supabase";
import { loadFaqSeeds, type DraftSeed } from "./editorial-source";
import {
  deriveStatus,
  editorialStatuses,
  type EditorialEvent,
  type EditorialItem,
  type EditorialStatus,
  type EditorialVersion,
  type Transition,
} from "./editorial";
import type { AdminRole } from "./admin-auth";

export type EditorialSource = "db" | "demo" | "none";

export function editorialSource(): EditorialSource {
  if (isAdminDbConfigured()) return "db";
  return process.env.NODE_ENV === "production" ? "none" : "demo";
}

export interface EditorialComment {
  id: string;
  item_id: string;
  version: number;
  quote: string | null;
  body: string;
  actor_role: string;
  actor_name: string;
  created_at: string;
}

export interface EditorialBundle {
  item: EditorialItem;
  versions: EditorialVersion[];
  events: EditorialEvent[];
  comments: EditorialComment[];
}

export interface EditorialFilters {
  status?: EditorialStatus | null;
  kind?: string | null;
  cluster?: string | null;
  risco?: string | null;
  macrozona?: string | null;
  tratamento?: string | null;
  q?: string | null;
}

/* ---------------------------------- modo de demonstração ---------------------------------- */

const DEMO_DATE = "2026-12-12T12:00:00.000Z";

function seedToBundle(seed: DraftSeed): EditorialBundle {
  const item: EditorialItem = {
    ...seed.item,
    id: seed.item.external_id,
    created_at: DEMO_DATE,
    updated_at: DEMO_DATE,
  };
  return {
    item,
    versions: [
      {
        item_id: item.id,
        version: 1,
        content: seed.content,
        content_hash: seed.content_hash,
        change_note: seed.change_note,
        created_by_role: "ia",
        created_by_name: "Rascunho gerado por IA (Claude)",
        created_at: DEMO_DATE,
      },
    ],
    events: [
      {
        item_id: item.id,
        version: 1,
        action: "import",
        from_status: null,
        to_status: item.status,
        actor_role: "ia",
        actor_name: "Rascunho gerado por IA (Claude)",
        actor_registro: null,
        comment: seed.change_note,
        created_at: DEMO_DATE,
      },
      ...seedEvents(seed, item.id),
    ],
    comments: [],
  };
}

/** Aprovações e publicação que o item já traz ao entrar na central (lote aprovado fora dela). */
function seedEvents(seed: DraftSeed, itemId: string): EditorialEvent[] {
  const eventos: EditorialEvent[] = seed.approvals.map((a) => ({
    item_id: itemId,
    version: 1,
    action: a.action,
    from_status: null,
    to_status: null,
    actor_role: "revisora",
    actor_name: a.actor_name,
    actor_registro: a.actor_registro,
    comment: a.comment,
    created_at: approvalTimestamp(a.date),
  }));
  if (seed.published_url && seed.approvals[0]) {
    eventos.push({
      item_id: itemId,
      version: 1,
      action: "mark_published",
      from_status: "APPROVED_TO_PUBLISH",
      to_status: "PUBLISHED",
      actor_role: "equipe",
      actor_name: "Equipe",
      actor_registro: null,
      comment: seed.published_url,
      created_at: approvalTimestamp(seed.approvals[0].date),
    });
  }
  return eventos;
}

/** Meio-dia em São Paulo do dia da aprovação: a data não muda ao converter para UTC. */
function approvalTimestamp(date: string): string {
  return `${date}T12:00:00-03:00`;
}

async function demoBundles(): Promise<EditorialBundle[]> {
  try {
    const { seeds } = await loadFaqSeeds();
    return seeds.map(seedToBundle);
  } catch {
    return [];
  }
}

/* ---------------------------------------- leitura ---------------------------------------- */

async function allItems(): Promise<EditorialItem[]> {
  const source = editorialSource();
  if (source === "demo") return (await demoBundles()).map((b) => b.item);
  if (source === "none") return [];
  const supabase = getAdminSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("editorial_items")
    .select("*")
    .order("external_id", { ascending: true })
    .limit(5000);
  if (error) {
    console.error("[editorial] list error:", error.code ?? "unknown");
    return [];
  }
  return (data as EditorialItem[]) ?? [];
}

function matches(item: EditorialItem, f: EditorialFilters): boolean {
  if (f.status && item.status !== f.status) return false;
  if (f.kind && item.kind !== f.kind) return false;
  if (f.cluster && item.cluster !== f.cluster) return false;
  if (f.macrozona && item.macrozona !== f.macrozona) return false;
  if (f.tratamento && item.tratamento !== f.tratamento) return false;
  if (f.risco && item.risco_clinico !== f.risco && item.risco_publicitario !== f.risco)
    return false;
  if (f.q) {
    const q = f.q.toLowerCase();
    const alvo = `${item.external_id} ${item.title} ${item.slug ?? ""}`.toLowerCase();
    if (!alvo.includes(q)) return false;
  }
  return true;
}

export interface EditorialListing {
  items: EditorialItem[];
  total: number;
  counts: Record<EditorialStatus, number>;
  options: { clusters: string[]; macrozonas: string[]; tratamentos: string[]; riscos: string[] };
  all: number;
}

export async function listItems(
  f: EditorialFilters,
  page: number,
  pageSize: number,
): Promise<EditorialListing> {
  const todos = await allItems();
  const counts = Object.fromEntries(editorialStatuses.map((s) => [s, 0])) as Record<
    EditorialStatus,
    number
  >;
  for (const i of todos) counts[i.status] += 1;
  const uniq = (xs: (string | null)[]) =>
    [...new Set(xs.filter((x): x is string => Boolean(x)))].sort((a, b) =>
      a.localeCompare(b, "pt-BR"),
    );
  const filtrados = todos.filter((i) => matches(i, f));
  const from = (page - 1) * pageSize;
  return {
    items: filtrados.slice(from, from + pageSize),
    total: filtrados.length,
    counts,
    all: todos.length,
    options: {
      clusters: uniq(todos.map((i) => i.cluster)),
      macrozonas: uniq(todos.map((i) => i.macrozona)),
      tratamentos: uniq(todos.map((i) => i.tratamento)),
      riscos: uniq(todos.flatMap((i) => [i.risco_clinico, i.risco_publicitario])),
    },
  };
}

/** Itens filtrados com o texto da versão atual (exportação). */
export async function listForExport(
  f: EditorialFilters,
): Promise<{ item: EditorialItem; version: EditorialVersion | null }[]> {
  const source = editorialSource();
  if (source === "demo") {
    return (await demoBundles())
      .filter((b) => matches(b.item, f))
      .map((b) => ({ item: b.item, version: b.versions[0] }));
  }
  const items = (await allItems()).filter((i) => matches(i, f));
  const supabase = getAdminSupabase();
  if (!supabase || !items.length) return items.map((item) => ({ item, version: null }));
  const versoes = new Map<string, EditorialVersion>();
  const ids = items.map((i) => i.id);
  for (let k = 0; k < ids.length; k += 200) {
    const { data, error } = await supabase
      .from("editorial_versions")
      .select("*")
      .in("item_id", ids.slice(k, k + 200));
    if (error) {
      console.error("[editorial] export versions error:", error.code ?? "unknown");
      continue;
    }
    for (const v of (data as EditorialVersion[]) ?? []) versoes.set(`${v.item_id}:${v.version}`, v);
  }
  return items.map((item) => ({
    item,
    version: versoes.get(`${item.id}:${item.current_version}`) ?? null,
  }));
}

/**
 * Páginas de dúvida que podem ir ao ar: a versão atual liberada (APPROVED_TO_PUBLISH/PUBLISHED) ou,
 * se o texto foi editado depois de publicado, a última versão publicada. Cada uma com as
 * aprovações registradas PARA AQUELA versão.
 */
export async function listPublishable(): Promise<
  { item: EditorialItem; version: EditorialVersion; events: EditorialEvent[] }[]
> {
  if (editorialSource() !== "db") return [];
  const supabase = getAdminSupabase();
  if (!supabase) throw new Error("no_db");
  const { data: itens, error } = await supabase
    .from("editorial_items")
    .select("*")
    .eq("kind", "pagina_duvida")
    .limit(5000);
  // Erro de leitura NUNCA vira lista vazia: um JSON vazio derrubaria todas as páginas no ar.
  if (error) throw new Error(`editorial_items: ${error.code ?? "erro"}`);
  const candidatos = ((itens as EditorialItem[]) ?? []).filter(
    (i) =>
      // Versão atual liberada (e não fechada) ou uma versão já publicada: rejeitar ou arquivar uma
      // versão NOVA não tira do ar a que já está publicada.
      (!i.closed_status && (i.status === "APPROVED_TO_PUBLISH" || i.status === "PUBLISHED")) ||
      i.published_version !== null,
  );
  const versoes: EditorialVersion[] = [];
  const eventos: EditorialEvent[] = [];
  for (let k = 0; k < candidatos.length; k += 100) {
    const ids = candidatos.slice(k, k + 100).map((i) => i.id);
    const [v, e] = await Promise.all([
      supabase.from("editorial_versions").select("*").in("item_id", ids).limit(5000),
      supabase
        .from("editorial_events")
        .select("*")
        .in("item_id", ids)
        .in("action", ["approve_clinical", "approve_editorial"])
        .order("created_at")
        .limit(5000),
    ]);
    if (v.error || e.error) throw new Error("editorial_versions/events: erro de leitura");
    versoes.push(...((v.data as EditorialVersion[]) ?? []));
    eventos.push(...((e.data as EditorialEvent[]) ?? []));
  }
  const out: { item: EditorialItem; version: EditorialVersion; events: EditorialEvent[] }[] = [];
  for (const item of candidatos) {
    const liberadaAgora =
      !item.closed_status && (item.status === "APPROVED_TO_PUBLISH" || item.status === "PUBLISHED");
    const alvo = liberadaAgora ? item.current_version : item.published_version;
    const version = versoes.find((v) => v.item_id === item.id && v.version === alvo);
    if (!version) continue;
    out.push({
      item,
      version,
      events: eventos.filter((e) => e.item_id === item.id && e.version === alvo),
    });
  }
  return out;
}

export async function getBundle(id: string): Promise<EditorialBundle | null> {
  const source = editorialSource();
  if (source === "demo") return (await demoBundles()).find((b) => b.item.id === id) ?? null;
  if (source === "none") return null;
  const supabase = getAdminSupabase();
  if (!supabase || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [item, versions, events, comments] = await Promise.all([
    supabase.from("editorial_items").select("*").eq("id", id).maybeSingle(),
    supabase.from("editorial_versions").select("*").eq("item_id", id).order("version"),
    supabase.from("editorial_events").select("*").eq("item_id", id).order("created_at"),
    supabase.from("editorial_comments").select("*").eq("item_id", id).order("created_at"),
  ]);
  if (item.error || !item.data) return null;
  return {
    item: item.data as EditorialItem,
    versions: (versions.data as EditorialVersion[]) ?? [],
    events: (events.data as EditorialEvent[]) ?? [],
    comments: (comments.data as EditorialComment[]) ?? [],
  };
}

/* ---------------------------------------- escrita ---------------------------------------- */

export type WriteResult = { ok: true } | { ok: false; error: "no_db" | "conflict" | "failed" };

interface Actor {
  role: AdminRole;
  name: string;
  registro: string | null;
}

export async function commitTransition(
  item: EditorialItem,
  t: Transition,
  actor: Actor,
): Promise<WriteResult> {
  if (editorialSource() !== "db") return { ok: false, error: "no_db" };
  const supabase = getAdminSupabase();
  if (!supabase) return { ok: false, error: "no_db" };
  // O estado gravado é sempre o derivado: nunca confiar num `status` vindo de fora.
  const patch = { ...t.patch, status: deriveStatus({ ...item, ...t.patch }) };
  const { error } = await supabase.rpc("editorial_commit", {
    p_item_id: item.id,
    p_expected_version: item.current_version,
    p_expected_updated_at: item.updated_at,
    p_patch: patch,
    p_version: t.newVersion
      ? {
          version: t.newVersion.version,
          content: t.newVersion.content,
          content_hash: t.newVersion.content_hash,
          change_note: t.newVersion.note,
          created_by_role: actor.role,
          created_by_name: actor.name,
        }
      : null,
    p_event: {
      ...t.event,
      actor_role: actor.role,
      actor_name: actor.name,
      actor_registro: actor.registro ?? "",
    },
  });
  if (!error) return { ok: true };
  console.error("[editorial] commit error:", error.code ?? "unknown");
  return { ok: false, error: error.code === "40001" ? "conflict" : "failed" };
}

export async function addComment(
  item: EditorialItem,
  quote: string,
  body: string,
  actor: Actor,
): Promise<WriteResult> {
  if (editorialSource() !== "db") return { ok: false, error: "no_db" };
  const supabase = getAdminSupabase();
  if (!supabase) return { ok: false, error: "no_db" };
  const { error } = await supabase.rpc("editorial_comment", {
    p_item_id: item.id,
    p_version: item.current_version,
    p_quote: quote,
    p_body: body,
    p_actor_role: actor.role,
    p_actor_name: actor.name,
    p_actor_registro: actor.registro ?? "",
  });
  if (!error) return { ok: true };
  console.error("[editorial] comment error:", error.code ?? "unknown");
  return { ok: false, error: "failed" };
}

export async function importSeeds(
  seeds: DraftSeed[],
  actor: Actor,
): Promise<{ ok: true; created: number } | { ok: false; error: "no_db" | "failed" }> {
  if (editorialSource() !== "db") return { ok: false, error: "no_db" };
  const supabase = getAdminSupabase();
  if (!supabase) return { ok: false, error: "no_db" };
  let created = 0;
  for (let k = 0; k < seeds.length; k += 100) {
    const rows = seeds.slice(k, k + 100).map((s) => ({
      item: s.item,
      version: {
        content: s.content,
        content_hash: s.content_hash,
        change_note: s.change_note,
        created_by_role: "ia",
        created_by_name: "Rascunho gerado por IA (Claude)",
      },
      event: { actor_role: actor.role, actor_name: actor.name, comment: s.change_note },
      approvals: seedEvents(s, "").map((e) => ({
        action: e.action,
        actor_role: e.actor_role,
        actor_name: e.actor_name,
        actor_registro: e.actor_registro ?? "",
        comment: e.comment ?? "",
        created_at: e.created_at,
        from_status: e.from_status,
        to_status: e.to_status,
      })),
    }));
    const { data, error } = await supabase.rpc("editorial_import", { p_rows: rows });
    if (error) {
      console.error("[editorial] import error:", error.code ?? "unknown");
      return { ok: false, error: "failed" };
    }
    created += Number(data ?? 0);
  }
  return { ok: true, created };
}
