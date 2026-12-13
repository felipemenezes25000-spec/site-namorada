/**
 * Rascunhos do repositório para a central editorial: lê docs/visibilidade-sp-2026-12/
 * faq_respostas_250_plus.csv (gerado por IA, nunca aprovado) e converte cada linha em item + versão 1.
 * Só roda no servidor (lê o arquivo do pacote; ver outputFileTracingIncludes em next.config.mjs).
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseCsv } from "./csv";
import {
  contentHash,
  deriveStatus,
  fromCsvParagraphs,
  isValidSlug,
  normalizeContent,
  type DraftContent,
  type EditorialItem,
} from "./editorial";

export const FAQ_CSV_PATH = "docs/visibilidade-sp-2026-12/faq_respostas_250_plus.csv";

/** Aprovação registrada fora da central (lote inicial), com quem aprovou, data e origem. */
export interface SeedApproval {
  action: "approve_clinical" | "approve_editorial";
  actor_name: string;
  actor_registro: string | null;
  date: string;
  comment: string;
}

export interface DraftSeed {
  item: Omit<EditorialItem, "id" | "created_at" | "updated_at">;
  content: DraftContent;
  content_hash: string;
  change_note: string;
  /** Aprovações e publicação já existentes quando o item entra na central. */
  approvals: SeedApproval[];
  published_url: string | null;
}

const SEM_VALOR = /^(n\/a|nenhum[ao]?s?|-|—|sem pendências?|não há)$/i;

function limpo(v: string | undefined): string | null {
  const s = (v ?? "").trim();
  return s && !SEM_VALOR.test(s) ? s : null;
}

/** Uma linha do CSV de FAQ para item + conteúdo. Lança erro se faltar o essencial. */
export function faqRowToSeed(row: Record<string, string>): DraftSeed {
  const externalId = (row.faq_id ?? "").trim();
  if (!/^FAQ-\d{3,4}$/.test(externalId)) throw new Error(`faq_id inválido: "${externalId}"`);
  const paginaPropria = (row.pagina_propria ?? "").trim().toLowerCase() === "sim";
  const slug = paginaPropria ? (row.slug_proposto ?? "").trim() : "";
  if (paginaPropria && !isValidSlug(slug))
    throw new Error(`${externalId}: slug inválido "${slug}"`);

  const content = normalizeContent({
    pergunta: row.pergunta,
    resposta_direta: row.resposta_direta,
    resposta_completa: fromCsvParagraphs(row.resposta_completa ?? ""),
    title_seo: paginaPropria ? row.title_seo : "",
    meta_description: paginaPropria ? row.meta_description : "",
    slug,
    destino_url: row.destino_url,
    fontes: row.fontes,
    afirmacoes_a_confirmar: limpo(row.afirmacoes_a_confirmar) ?? "",
  });
  if (!content.pergunta || !content.resposta_completa)
    throw new Error(`${externalId}: pergunta ou resposta vazia`);

  const requiresClinical = (row.revisao_clinica_necessaria ?? "").trim().toLowerCase() !== "nao";
  // Fato pendente = a classificação do rascunho (NEEDS_FACT_CHECK: horário, duração, escopo…).
  // `afirmacoes_a_confirmar` também traz avisos gerais de revisão; eles aparecem em destaque na
  // tela, mas não travam o item na conferência de fatos.
  const status = (row.status ?? "").trim();
  const factsPending = status === "NEEDS_FACT_CHECK";

  // Lote aprovado fora da central (12/12/2026): a linha traz quem aprovou, quando e de onde veio a
  // aprovação. Sem esses campos, um status aprovado é recusado.
  const aprovado = status === "APPROVED_TO_PUBLISH" || status === "PUBLISHED";
  const approvals: SeedApproval[] = [];
  let publishedUrl: string | null = null;
  if (aprovado) {
    const nome = limpo(row.aprovado_por);
    const data = (row.data_aprovacao ?? "").trim();
    const origem = limpo(row.origem_aprovacao);
    if (!nome || !/^\d{4}-\d{2}-\d{2}$/.test(data) || !origem)
      throw new Error(
        `${externalId}: aprovado sem aprovado_por, data_aprovacao ou origem_aprovacao`,
      );
    const registro = limpo(row.registro_aprovador);
    if (requiresClinical && !registro)
      throw new Error(`${externalId}: aprovação clínica sem registro profissional`);
    if (requiresClinical)
      approvals.push({
        action: "approve_clinical",
        actor_name: nome,
        actor_registro: registro,
        date: data,
        comment: origem,
      });
    approvals.push({
      action: "approve_editorial",
      actor_name: nome,
      actor_registro: registro,
      date: data,
      comment: origem,
    });
    if (status === "PUBLISHED") {
      publishedUrl = (row.url_publicada ?? "").trim();
      if (publishedUrl !== `https://www.draanabeatrizodonto.com.br/duvidas/${slug}`)
        throw new Error(`${externalId}: url_publicada não corresponde ao slug`);
    }
  }

  const base = {
    requires_clinical: requiresClinical,
    facts_pending: aprovado ? false : factsPending,
    current_version: 1,
    approved_clinical_version: aprovado && requiresClinical ? 1 : null,
    approved_editorial_version: aprovado ? 1 : null,
    changes_requested_version: null,
    published_version: publishedUrl ? 1 : null,
    closed_status: null,
  } as const;

  return {
    item: {
      ...base,
      external_id: externalId,
      kind: paginaPropria ? "pagina_duvida" : "faq",
      title: content.pergunta,
      slug: slug || null,
      cluster: limpo(row.cluster),
      macrozona: limpo(row.macrozona),
      distrito: limpo(row.distrito),
      tratamento: limpo(row.tratamento),
      risco_clinico: limpo(row.risco_clinico),
      risco_publicitario: limpo(row.risco_publicitario),
      status: deriveStatus(base),
      published_url: publishedUrl,
    },
    content,
    content_hash: contentHash(content),
    change_note: `Importado de ${path.basename(FAQ_CSV_PATH)} (${limpo(row.autoria_proposta) ?? "rascunho gerado por IA"}, ${limpo(row.data_geracao) ?? "data não informada"}, versão do arquivo ${limpo(row.versao) ?? "1"})`,
    approvals,
    published_url: publishedUrl,
  };
}

/** Lê o CSV de FAQ do repositório. Linhas inválidas vão para `errors`, sem derrubar o resto. */
export async function loadFaqSeeds(): Promise<{ seeds: DraftSeed[]; errors: string[] }> {
  const text = await readFile(path.join(process.cwd(), FAQ_CSV_PATH), "utf8");
  const seeds: DraftSeed[] = [];
  const errors: string[] = [];
  const vistos = new Set<string>();
  for (const row of parseCsv(text)) {
    try {
      const seed = faqRowToSeed(row);
      if (vistos.has(seed.item.external_id)) throw new Error(`${seed.item.external_id} repetido`);
      vistos.add(seed.item.external_id);
      seeds.push(seed);
    } catch (e) {
      errors.push((e as Error).message);
    }
  }
  return { seeds, errors };
}
