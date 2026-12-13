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

export interface DraftSeed {
  item: Omit<EditorialItem, "id" | "created_at" | "updated_at">;
  content: DraftContent;
  content_hash: string;
  change_note: string;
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
  const factsPending = (row.status ?? "").trim() === "NEEDS_FACT_CHECK";

  const base = {
    requires_clinical: requiresClinical,
    facts_pending: factsPending,
    current_version: 1,
    approved_clinical_version: null,
    approved_editorial_version: null,
    changes_requested_version: null,
    published_version: null,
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
      published_url: null,
    },
    content,
    content_hash: contentHash(content),
    change_note: `Importado de ${path.basename(FAQ_CSV_PATH)} (${limpo(row.autoria_proposta) ?? "rascunho gerado por IA"}, ${limpo(row.data_geracao) ?? "data não informada"}, versão do arquivo ${limpo(row.versao) ?? "1"})`,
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
