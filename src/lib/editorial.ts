/**
 * Central editorial: regras puras (sem banco) do fluxo de aprovação em duas camadas da seção 30 do
 * briefing. Quem chama (server actions e scripts) persiste o resultado no Supabase numa única
 * transação (função `editorial_commit`, em supabase/editorial.sql).
 *
 * Princípios:
 * - O estado é DERIVADO dos marcadores de versão (`approved_*_version`, `changes_requested_version`,
 *   `published_version`), nunca editado à mão. Toda edição cria uma versão nova; as aprovações
 *   apontam para a versão aprovada, então qualquer mudança de texto as invalida.
 * - Só a revisora (cirurgiã-dentista) aprova a revisão clínica e a editorial, em ações separadas.
 * - Publicar é um passo humano fora do painel (exportar, revisar o diff, fazer deploy); o painel só
 *   registra a URL depois.
 */
import crypto from "crypto";
import type { AdminRole } from "./admin-auth";

export const editorialStatuses = [
  "IDEA",
  "GENERATED",
  "NEEDS_FACT_CHECK",
  "NEEDS_CLINICAL_REVIEW",
  "NEEDS_EDITORIAL_REVIEW",
  "CHANGES_REQUESTED",
  "APPROVED_CLINICAL",
  "APPROVED_EDITORIAL",
  "APPROVED_TO_PUBLISH",
  "PUBLISHED",
  "REJECTED",
  "ARCHIVED",
] as const;
export type EditorialStatus = (typeof editorialStatuses)[number];

export const editorialStatusLabels: Record<EditorialStatus, string> = {
  IDEA: "Ideia",
  GENERATED: "Gerado",
  NEEDS_FACT_CHECK: "Conferir fatos",
  NEEDS_CLINICAL_REVIEW: "Aguarda revisão clínica",
  NEEDS_EDITORIAL_REVIEW: "Aguarda revisão editorial",
  CHANGES_REQUESTED: "Alterações pedidas",
  APPROVED_CLINICAL: "Clínica aprovada; falta a editorial",
  APPROVED_EDITORIAL: "Editorial aprovada; falta a clínica",
  APPROVED_TO_PUBLISH: "Liberado para publicar",
  PUBLISHED: "Publicado",
  REJECTED: "Rejeitado",
  ARCHIVED: "Arquivado",
};

export const editorialKinds = [
  "faq",
  "pagina_duvida",
  "pagina_institucional",
  "artigo",
  "sugestao_gbp",
] as const;
export type EditorialKind = (typeof editorialKinds)[number];

export const editorialKindLabels: Record<EditorialKind, string> = {
  faq: "Pergunta frequente",
  pagina_duvida: "Página de dúvida",
  pagina_institucional: "Página institucional",
  artigo: "Artigo",
  sugestao_gbp: "Sugestão para o Perfil no Google",
};

/** Texto de um rascunho. `resposta_completa` separa parágrafos com linha em branco. */
export interface DraftContent {
  pergunta: string;
  resposta_direta: string;
  resposta_completa: string;
  title_seo: string;
  meta_description: string;
  slug: string;
  destino_url: string;
  fontes: string;
  afirmacoes_a_confirmar: string;
}

/** Ordem fixa das chaves no hash: igual em scripts/visibilidade/conteudo.mjs. */
export const CONTENT_KEYS: readonly (keyof DraftContent)[] = [
  "pergunta",
  "resposta_direta",
  "resposta_completa",
  "title_seo",
  "meta_description",
  "slug",
  "destino_url",
  "fontes",
  "afirmacoes_a_confirmar",
];

export function normalizeContent(c: Partial<DraftContent>): DraftContent {
  const out = {} as DraftContent;
  for (const k of CONTENT_KEYS) {
    out[k] = String(c[k] ?? "")
      .replace(/\r\n?/g, "\n")
      .trim();
  }
  return out;
}

/** SHA-256 do conteúdo normalizado, com as chaves na ordem de CONTENT_KEYS. */
export function contentHash(c: Partial<DraftContent>): string {
  const n = normalizeContent(c);
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(n, CONTENT_KEYS as string[]))
    .digest("hex");
}

export interface EditorialItem {
  id: string;
  external_id: string;
  kind: EditorialKind;
  title: string;
  slug: string | null;
  cluster: string | null;
  macrozona: string | null;
  distrito: string | null;
  tratamento: string | null;
  risco_clinico: string | null;
  risco_publicitario: string | null;
  requires_clinical: boolean;
  facts_pending: boolean;
  status: EditorialStatus;
  current_version: number;
  approved_clinical_version: number | null;
  approved_editorial_version: number | null;
  changes_requested_version: number | null;
  published_version: number | null;
  published_url: string | null;
  closed_status: "REJECTED" | "ARCHIVED" | null;
  created_at: string;
  updated_at: string;
}

export interface EditorialVersion {
  item_id: string;
  version: number;
  content: DraftContent;
  content_hash: string;
  change_note: string | null;
  created_by_role: string;
  created_by_name: string;
  created_at: string;
}

export interface EditorialEvent {
  id?: string;
  item_id: string;
  version: number;
  action: EditorialActionType | "import" | "comment";
  from_status: EditorialStatus | null;
  to_status: EditorialStatus | null;
  actor_role: string;
  actor_name: string;
  actor_registro: string | null;
  comment: string | null;
  created_at?: string;
}

type StateFields = Pick<
  EditorialItem,
  | "requires_clinical"
  | "facts_pending"
  | "current_version"
  | "approved_clinical_version"
  | "approved_editorial_version"
  | "changes_requested_version"
  | "published_version"
  | "closed_status"
>;

/** Estado a partir dos marcadores. Fonte única: o campo `status` do banco é só cópia para filtro. */
export function deriveStatus(i: StateFields): EditorialStatus {
  if (i.closed_status) return i.closed_status;
  const v = i.current_version;
  if (i.published_version === v) return "PUBLISHED";
  if (i.changes_requested_version === v) return "CHANGES_REQUESTED";
  if (i.facts_pending) return "NEEDS_FACT_CHECK";
  const clinicaOk = !i.requires_clinical || i.approved_clinical_version === v;
  const editorialOk = i.approved_editorial_version === v;
  if (clinicaOk && editorialOk) return "APPROVED_TO_PUBLISH";
  if (!clinicaOk) return editorialOk ? "APPROVED_EDITORIAL" : "NEEDS_CLINICAL_REVIEW";
  return i.requires_clinical ? "APPROVED_CLINICAL" : "NEEDS_EDITORIAL_REVIEW";
}

export type EditorialActionType =
  | "edit"
  | "confirm_facts"
  | "approve_clinical"
  | "approve_editorial"
  | "request_changes"
  | "reject"
  | "archive"
  | "reopen"
  | "mark_published";

export type EditorialAction =
  | { type: "edit"; content: Partial<DraftContent>; note: string }
  | { type: "confirm_facts"; comment: string }
  | { type: "approve_clinical"; comment?: string }
  | { type: "approve_editorial"; comment?: string }
  | { type: "request_changes"; comment: string }
  | { type: "reject"; comment: string }
  | { type: "archive"; comment?: string }
  | { type: "reopen"; comment: string }
  | { type: "mark_published"; url: string };

export const actionLabels: Record<EditorialActionType | "import" | "comment", string> = {
  import: "Importado do repositório",
  edit: "Nova versão do texto",
  confirm_facts: "Fatos confirmados",
  approve_clinical: "Revisão clínica aprovada",
  approve_editorial: "Revisão editorial aprovada",
  request_changes: "Alterações pedidas",
  reject: "Rejeitado",
  archive: "Arquivado",
  reopen: "Reaberto",
  mark_published: "Marcado como publicado",
  comment: "Comentário",
};

/** Quem pode o quê. A aprovação clínica e a editorial são só da revisora (a dentista). */
const PERMISSOES: Record<EditorialActionType, readonly AdminRole[]> = {
  edit: ["equipe", "revisora"],
  confirm_facts: ["equipe", "revisora"],
  approve_clinical: ["revisora"],
  approve_editorial: ["revisora"],
  request_changes: ["equipe", "revisora"],
  reject: ["revisora"],
  archive: ["equipe", "revisora"],
  reopen: ["revisora"],
  mark_published: ["equipe", "revisora"],
};

export function canPerform(role: AdminRole, action: EditorialActionType): boolean {
  return PERMISSOES[action].includes(role);
}

export type TransitionError =
  | "forbidden"
  | "closed"
  | "not_closed"
  | "no_change"
  | "comment_required"
  | "facts_pending"
  | "facts_not_pending"
  | "changes_requested"
  | "not_required"
  | "already_approved"
  | "not_approved"
  | "invalid_url"
  | "invalid_content";

export const transitionErrorMessages: Record<TransitionError, string> = {
  forbidden: "Seu perfil não pode fazer esta ação.",
  closed: "O item está rejeitado ou arquivado. Reabra antes.",
  not_closed: "O item não está rejeitado nem arquivado.",
  no_change: "O texto não mudou; nenhuma versão nova foi criada.",
  comment_required: "Escreva um comentário explicando a decisão.",
  facts_pending: "Há fatos a confirmar antes da aprovação.",
  facts_not_pending: "Não há fatos pendentes neste item.",
  changes_requested: "Há alterações pedidas: edite o texto antes de aprovar.",
  not_required: "Este item não exige revisão clínica.",
  already_approved: "Esta versão já tem esta aprovação.",
  not_approved: "Só um item liberado para publicar pode ser marcado como publicado.",
  invalid_url: "Use a URL completa da página no domínio oficial.",
  invalid_content: "Pergunta e resposta não podem ficar vazias.",
};

export interface Transition {
  patch: Partial<StateFields> & { status: EditorialStatus; published_url?: string | null };
  newVersion: { version: number; content: DraftContent; content_hash: string; note: string } | null;
  event: {
    action: EditorialActionType;
    version: number;
    from_status: EditorialStatus;
    to_status: EditorialStatus;
    comment: string | null;
  };
}

const SITE_ORIGIN = "https://www.draanabeatrizodonto.com.br";

/**
 * Aplica uma ação ao item. `currentHash` é o hash da versão atual (para recusar edição sem
 * mudança). Devolve o que gravar ou o motivo da recusa.
 */
export function applyAction(
  item: EditorialItem,
  action: EditorialAction,
  role: AdminRole,
  currentHash: string,
): { ok: true; transition: Transition } | { ok: false; error: TransitionError } {
  if (!canPerform(role, action.type)) return { ok: false, error: "forbidden" };
  const from = deriveStatus(item);
  const v = item.current_version;
  const state: StateFields = {
    requires_clinical: item.requires_clinical,
    facts_pending: item.facts_pending,
    current_version: v,
    approved_clinical_version: item.approved_clinical_version,
    approved_editorial_version: item.approved_editorial_version,
    changes_requested_version: item.changes_requested_version,
    published_version: item.published_version,
    closed_status: item.closed_status,
  };
  const comment = "comment" in action ? (action.comment ?? "").trim() : "";
  const needsComment = (["confirm_facts", "request_changes", "reject", "reopen"] as const).includes(
    action.type as never,
  );
  if (needsComment && comment.length < 3) return { ok: false, error: "comment_required" };
  if (action.type !== "reopen" && item.closed_status) return { ok: false, error: "closed" };

  let newVersion: Transition["newVersion"] = null;
  let publishedUrl: string | null | undefined;
  let eventVersion = v;

  switch (action.type) {
    case "edit": {
      const content = normalizeContent(action.content);
      if (!content.pergunta || !content.resposta_completa)
        return { ok: false, error: "invalid_content" };
      const hash = contentHash(content);
      if (hash === currentHash) return { ok: false, error: "no_change" };
      state.current_version = v + 1;
      eventVersion = v + 1;
      newVersion = { version: v + 1, content, content_hash: hash, note: action.note.trim() };
      break;
    }
    case "confirm_facts":
      if (!item.facts_pending) return { ok: false, error: "facts_not_pending" };
      state.facts_pending = false;
      break;
    case "approve_clinical":
      if (!item.requires_clinical) return { ok: false, error: "not_required" };
      if (item.facts_pending) return { ok: false, error: "facts_pending" };
      if (item.changes_requested_version === v) return { ok: false, error: "changes_requested" };
      if (item.approved_clinical_version === v) return { ok: false, error: "already_approved" };
      state.approved_clinical_version = v;
      break;
    case "approve_editorial":
      if (item.facts_pending) return { ok: false, error: "facts_pending" };
      if (item.changes_requested_version === v) return { ok: false, error: "changes_requested" };
      if (item.approved_editorial_version === v) return { ok: false, error: "already_approved" };
      state.approved_editorial_version = v;
      break;
    case "request_changes":
      state.changes_requested_version = v;
      break;
    case "reject":
      state.closed_status = "REJECTED";
      break;
    case "archive":
      state.closed_status = "ARCHIVED";
      break;
    case "reopen":
      if (!item.closed_status) return { ok: false, error: "not_closed" };
      state.closed_status = null;
      // Reabrir não devolve aprovação antiga: o texto passa de novo pelas revisões.
      state.approved_clinical_version = null;
      state.approved_editorial_version = null;
      break;
    case "mark_published": {
      if (from !== "APPROVED_TO_PUBLISH") return { ok: false, error: "not_approved" };
      const url = action.url.trim();
      if (!url.startsWith(`${SITE_ORIGIN}/`) || /[\s?#]/.test(url))
        return { ok: false, error: "invalid_url" };
      // Página de dúvida: a URL tem de ser a do slug aprovado.
      if (item.slug && url !== `${SITE_ORIGIN}/duvidas/${item.slug}`)
        return { ok: false, error: "invalid_url" };
      state.published_version = v;
      publishedUrl = url;
      break;
    }
  }

  const to = deriveStatus(state);
  const patch: Transition["patch"] = { ...state, status: to };
  if (publishedUrl !== undefined) patch.published_url = publishedUrl;
  return {
    ok: true,
    transition: {
      patch,
      newVersion,
      event: {
        action: action.type,
        version: eventVersion,
        from_status: from,
        to_status: to,
        comment:
          action.type === "edit"
            ? action.note.trim() || null
            : action.type === "mark_published"
              ? action.url.trim()
              : comment || null,
      },
    },
  };
}

/** Ações que fazem sentido mostrar para este papel e estado (os botões da tela). */
export function availableActions(item: EditorialItem, role: AdminRole): EditorialActionType[] {
  const status = deriveStatus(item);
  const v = item.current_version;
  const out: EditorialActionType[] = [];
  const add = (a: EditorialActionType, cond: boolean) => cond && canPerform(role, a) && out.push(a);
  if (item.closed_status) {
    add("reopen", true);
    return out;
  }
  add("confirm_facts", item.facts_pending);
  const podeAprovar =
    !item.facts_pending && item.changes_requested_version !== v && status !== "PUBLISHED";
  add(
    "approve_clinical",
    podeAprovar && item.requires_clinical && item.approved_clinical_version !== v,
  );
  add("approve_editorial", podeAprovar && item.approved_editorial_version !== v);
  add("mark_published", status === "APPROVED_TO_PUBLISH");
  add("request_changes", item.changes_requested_version !== v && status !== "PUBLISHED");
  add("edit", true);
  add("reject", true);
  add("archive", true);
  return out;
}

/* ------------------------------------------------------------------------------------------------
 * Texto: parágrafos com subtítulo opcional ("## Subtítulo: texto"), comparação de versões.
 * ---------------------------------------------------------------------------------------------- */

export interface Bloco {
  titulo: string | null;
  texto: string;
}

/** Converte o separador do CSV (" ¶ ") em parágrafos separados por linha em branco. */
export function fromCsvParagraphs(s: string): string {
  return s
    .split(/\s*¶\s*/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join("\n\n");
}

export function parseCorpo(texto: string): Bloco[] {
  return texto
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const m = /^##\s*([^:\n]{2,80}):\s*([\s\S]+)$/.exec(p);
      if (!m) return { titulo: null, texto: p };
      // O texto depois do subtítulo vira parágrafo próprio: começa com maiúscula.
      const texto = m[2].trim();
      return {
        titulo: m[1].trim(),
        texto: texto.charAt(0).toLocaleUpperCase("pt-BR") + texto.slice(1),
      };
    });
}

export type DiffPart = { type: "same" | "add" | "del"; text: string };

/** Diferença por palavras (LCS), para comparar duas versões na tela. */
export function diffWords(a: string, b: string): DiffPart[] {
  const x = a.split(/(\s+)/).filter((t) => t !== "");
  const y = b.split(/(\s+)/).filter((t) => t !== "");
  // Textos muito longos: sem LCS (quadrático), mostra substituição inteira.
  if (x.length * y.length > 4_000_000) {
    return [
      { type: "del", text: a },
      { type: "add", text: b },
    ];
  }
  const m = x.length;
  const n = y.length;
  const dp: Uint32Array[] = Array.from({ length: m + 1 }, () => new Uint32Array(n + 1));
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
      dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: DiffPart[] = [];
  const push = (type: DiffPart["type"], text: string) => {
    const last = out[out.length - 1];
    if (last && last.type === type) last.text += text;
    else out.push({ type, text });
  };
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (x[i] === y[j]) {
      push("same", x[i]);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) push("del", x[i++]);
    else push("add", y[j++]);
  }
  while (i < m) push("del", x[i++]);
  while (j < n) push("add", y[j++]);
  return out;
}

/** Slug de página: minúsculas, sem acento, hífens, até 60 caracteres. */
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function isValidSlug(s: string): boolean {
  return s.length > 2 && s.length <= 60 && SLUG_RE.test(s);
}
