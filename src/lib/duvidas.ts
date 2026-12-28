/**
 * Páginas /duvidas: só existem para rascunhos APROVADOS na central editorial. A fonte é
 * src/content/duvidas-publicadas.json, gerado pelo painel (/admin/conteudo/publicaveis) e conferido
 * no Git antes do deploy. O build falha se uma entrada não tiver a aprovação editorial, a clínica
 * (quando exigida) ou se o texto não bater com o hash aprovado.
 */
import publicadas from "@/content/duvidas-publicadas.json";
import { TITULO_DA_FONTE } from "./fontes-titulos";
import { DUVIDAS_FUNDIDAS } from "./fusoes";
import { treatmentSlugs, treatments } from "./treatments";
import { contentHash, isValidSlug, type DraftContent } from "./editorial";

export interface Revisao {
  nome: string;
  registro: string | null;
  data: string;
}

export interface DuvidaPublicada {
  id: string;
  versao: number;
  hash: string;
  cluster: string | null;
  tratamento: string | null;
  requer_revisao_clinica: boolean;
  revisao_clinica: Revisao | null;
  revisao_editorial: Revisao;
  conteudo: DraftContent;
}

export const DUVIDAS_PATH = "/duvidas";

const ROTAS_FIXAS: Record<string, string> = {
  "/": "Início",
  "/tratamentos": "Tratamentos",
  "/primeira-consulta": "Primeira consulta",
  "/valores": "Valores e orçamento",
  "/urgencia-odontologica": "Urgência odontológica",
  "/medo-de-dentista": "Medo de dentista",
  "/sobre": "Sobre a Dra. Ana",
  "/contato": "Contato e localização",
  "/agendamento": "Agendamento",
};

/** Nome da página de destino ("saiba mais"), ou null se a rota não existe no site. */
export function destinoLabel(destino: string): string | null {
  const rota = destino.split("#")[0];
  if (Object.hasOwn(ROTAS_FIXAS, rota)) return ROTAS_FIXAS[rota];
  const m = /^\/tratamentos\/([a-z0-9-]+)$/.exec(rota);
  if (m && treatmentSlugs.includes(m[1])) return treatments.find((t) => t.slug === m[1])!.name;
  return null;
}

export const CLUSTER_LABELS: Record<string, string> = {
  tratamento: "Tratamentos",
  primeira_consulta: "Primeira consulta e orçamento",
  medo: "Medo de dentista",
  habitos: "Cuidados do dia a dia",
  descoberta_municipal: "Como escolher um dentista",
  urgencia: "Urgência",
  particular_pagamento: "Atendimento particular",
  confianca: "Confiança e registro profissional",
};

export function clusterLabel(cluster: string | null): string {
  return (cluster && CLUSTER_LABELS[cluster]) || "Dúvidas";
}

const DATA_RE = /^\d{4}-\d{2}-\d{2}$/;

function revisaoValida(r: unknown, exigeRegistro: boolean): r is Revisao {
  if (!r || typeof r !== "object") return false;
  const x = r as Revisao;
  return (
    typeof x.nome === "string" &&
    x.nome.trim().length > 2 &&
    typeof x.data === "string" &&
    DATA_RE.test(x.data) &&
    (!exigeRegistro || (typeof x.registro === "string" && x.registro.trim().length > 2))
  );
}

/** Confere cada entrada; devolve a lista ou lança erro com todos os problemas. */
export function validateDuvidas(raw: unknown): DuvidaPublicada[] {
  if (!Array.isArray(raw)) throw new Error("duvidas-publicadas.json: esperado um array");
  const erros: string[] = [];
  const slugs = new Set<string>();
  for (const [i, d] of (raw as DuvidaPublicada[]).entries()) {
    const id = d?.id ?? `#${i}`;
    const c = d?.conteudo;
    if (!c || typeof c !== "object") {
      erros.push(`${id}: sem conteúdo`);
      continue;
    }
    if (!isValidSlug(c.slug)) erros.push(`${id}: slug inválido "${c.slug}"`);
    if (slugs.has(c.slug)) erros.push(`${id}: slug repetido "${c.slug}"`);
    slugs.add(c.slug);
    if (contentHash(c) !== d.hash) erros.push(`${id}: o texto não corresponde ao hash aprovado`);
    if (!revisaoValida(d.revisao_editorial, false))
      erros.push(`${id}: falta a aprovação editorial`);
    if (d.requer_revisao_clinica && !revisaoValida(d.revisao_clinica, true))
      erros.push(`${id}: falta a aprovação clínica com registro profissional`);
    if (!c.pergunta || !c.resposta_direta || !c.resposta_completa)
      erros.push(`${id}: pergunta ou resposta vazia`);
    if (!c.title_seo || c.title_seo.length > 60)
      erros.push(`${id}: title_seo vazio ou acima de 60`);
    if (!c.meta_description || c.meta_description.length > 155)
      erros.push(`${id}: meta_description vazia ou acima de 155`);
    if (!destinoLabel(c.destino_url))
      erros.push(`${id}: destino_url inexistente "${c.destino_url}"`);
  }
  if (erros.length) throw new Error(`duvidas-publicadas.json inválido:\n- ${erros.join("\n- ")}`);
  return raw as DuvidaPublicada[];
}

/** Todas as do arquivo aprovado, conferidas (aprovação e hash). */
export const duvidasAprovadas: readonly DuvidaPublicada[] = validateDuvidas(publicadas);

/** As aprovadas que ainda têm página própria: as juntadas a um destino (fusoes.ts) saem daqui. */
export const duvidas: readonly DuvidaPublicada[] = duvidasAprovadas.filter(
  (d) => !DUVIDAS_FUNDIDAS.has(d.conteudo.slug),
);

/**
 * As dúvidas que o Google pode indexar. As demais continuam disponíveis nos endereços antigos, com
 * `noindex` e fora do sitemap: são respostas curtas publicadas de uma vez, a juntar às páginas de
 * tratamento (plano de 14/12/2026). Dúvida nova nasce fora do índice até entrar nesta lista.
 *
 * O segundo grupo voltou em 28/12/2026 por demanda medida no Search Console (13 a 26/12/2026): cada
 * uma teve clique, ou 35 exibições ou mais com posição média até 12 na última semana. Juntas eram
 * cerca de dois terços das exibições e dos cliques do site, inclusive nas respostas de IA do Google.
 * Quem não passa nesse corte segue o plano das fusões.
 */
const DUVIDAS_INDEXAVEIS: ReadonlySet<string> = new Set([
  "FAQ-118", // por que a gengiva sangra
  "FAQ-217", // como perder o medo de dentista
  "FAQ-242", // dor de dente à noite
  "FAQ-244", // dente que saiu inteiro
  "FAQ-249", // sangramento na gengiva que não para
  "FAQ-257", // como conferir o registro no CRO
  "FAQ-305", // sensibilidade nos dentes
  "FAQ-306", // mau hálito
  // Demanda medida em 13 a 26/12/2026 (exibições; cliques).
  "FAQ-246", // dor de dente: pronto-socorro ou dentista (724; 6)
  "FAQ-156", // rosto inchado depois da cirurgia do siso (539)
  "FAQ-153", // o que a radiografia mostra sobre o siso (357; 1)
  "FAQ-131", // mordida estranha depois da restauração (270; 2)
  "FAQ-125", // restaurar ou extrair (152; 1)
  "FAQ-181", // dormência depois de remover dente incluso (126; 1)
  "FAQ-147", // trocar restaurações depois de clarear (115)
  "FAQ-196", // contar ao dentista que fuma ou bebe (51)
  "FAQ-178", // tomografia de dente incluso (44)
  "FAQ-145", // dentes que escurecem com a idade (42)
  "FAQ-222", // vergonha do estado dos dentes (38)
  "FAQ-219", // medo de agulha e anestesia (36)
  "FAQ-231", // ânsia de vômito no dentista (24; 2)
]);

export function duvidaIndexavel(d: DuvidaPublicada): boolean {
  return DUVIDAS_INDEXAVEIS.has(d.id);
}

export function getDuvida(slug: string): DuvidaPublicada | undefined {
  return duvidas.find((d) => d.conteudo.slug === slug);
}

/** Data mostrada e usada no sitemap/JSON-LD: a da última aprovação. */
export function duvidaRevisadaEm(d: DuvidaPublicada): string {
  const datas = [d.revisao_editorial.data, d.revisao_clinica?.data].filter(Boolean) as string[];
  return datas.sort().at(-1)!;
}

// Além do tratamento principal, alguns guias ajudam em mais de uma consulta.
// As duas cirurgias têm tratamentos relacionados próprios, sem sugerir guias de outros temas.
const GUIAS_COMPLEMENTARES: Record<string, readonly string[]> = {
  "limpeza-dental": ["FAQ-118"], // sangramento da gengiva
  prevencao: ["FAQ-306"], // mau hálito e higiene
  "clareamento-dental": ["FAQ-305"], // sensibilidade
  restauracoes: ["FAQ-305"],
};

function sobreTratamento(guia: DuvidaPublicada, tratamento: string): boolean {
  return (
    guia.tratamento === tratamento || (GUIAS_COMPLEMENTARES[tratamento]?.includes(guia.id) ?? false)
  );
}

/** As páginas antigas também recomendam só guias selecionados. Evita misturar os sete tratamentos. */
export function relacionadas(d: DuvidaPublicada, n = 4): DuvidaPublicada[] {
  return duvidas
    .filter((outra) => {
      if (!duvidaIndexavel(outra) || outra.id === d.id) return false;
      // O sangramento rotineiro e o persistente ficam em grupos distintos.
      if (d.id === "FAQ-118" && outra.id === "FAQ-249") return true;
      if (d.id === "FAQ-249" && outra.id === "FAQ-118") return true;
      if (d.tratamento) return sobreTratamento(outra, d.tratamento);
      return d.cluster !== null && d.cluster !== "tratamento" && outra.cluster === d.cluster;
    })
    .slice(0, n);
}

/** Nome legível do publicador; o mais específico primeiro. */
const FONTE_NOME: [RegExp, string][] = [
  [/(^|\.)bvsms\.saude\.gov\.br$/, "Biblioteca Virtual em Saúde do Ministério da Saúde"],
  [/^gov\.br$/, "Governo Federal (gov.br)"],
  [/(^|\.)gov\.br$/, "Governo (gov.br)"],
  [/(^|\.)cfo\.org\.br$/, "Conselho Federal de Odontologia"],
  [/(^|\.)crosp\.org\.br$/, "CRO-SP"],
];

/**
 * Só fontes externas com URL (as que foram abertas e conferidas). Notas internas do rascunho
 * ("Site: src/lib/…", "fonte a definir na revisão") nunca vão para a página pública.
 */
export function fontesPublicas(texto: string): { label: string; href: string }[] {
  const urls = [...new Set(texto.match(/https:\/\/[^\s|;,)]+/g) ?? [])];
  return urls.map((href) => {
    const host = new URL(href).hostname.replace(/^www\./, "");
    const nome = FONTE_NOME.find(([re]) => re.test(host))?.[1] ?? host;
    const caminho = new URL(href).pathname.split("/").filter(Boolean).at(-1)?.replace(/[-_]/g, " ");
    return { href, label: TITULO_DA_FONTE[href] ?? (caminho ? `${nome}: ${caminho}` : nome) };
  });
}

/** Âncora estável de um grupo do índice /duvidas ("Tratamentos: Clareamento dental" → "tratamentos-clareamento-dental"). */
export function grupoId(nome: string): string {
  return nome
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Grupo da dúvida no índice: tratamentos ficam separados por tratamento (listas curtas). */
export function grupoDe(d: DuvidaPublicada): string {
  const t =
    d.cluster === "tratamento" && d.tratamento
      ? treatments.find((x) => x.slug === d.tratamento)
      : undefined;
  return t ? `Tratamentos: ${t.name}` : clusterLabel(d.cluster);
}

export interface LinksDuvidas {
  titulo: string;
  itens: { pergunta: string; slug: string }[];
  verTodas: string;
}

/**
 * Os links diretos apontam somente para guias selecionados. O atalho de assunto é o da página
 * original, mesmo quando os guias vêm de outro grupo ou o tema só tem respostas no índice.
 */
export function linksDuvidas(
  filtro: { tratamento?: string; clusters?: string[] },
  titulo: string,
  n = 6,
): LinksDuvidas | undefined {
  const doGrupo = (d: DuvidaPublicada) =>
    filtro.tratamento
      ? d.tratamento === filtro.tratamento && d.cluster === "tratamento"
      : (filtro.clusters ?? []).includes(d.cluster ?? "");
  const grupo = duvidas.find(doGrupo);
  const { tratamento } = filtro;
  const lista = duvidas
    .filter((d) => duvidaIndexavel(d) && (tratamento ? sobreTratamento(d, tratamento) : doGrupo(d)))
    .sort((a, b) => Number(b.tratamento === tratamento) - Number(a.tratamento === tratamento));
  // Tratamento com todas as respostas próprias já juntadas à página: resta o guia de outro grupo.
  if (!grupo && !lista.length) return undefined;
  return {
    titulo,
    itens: lista.slice(0, n).map((d) => ({ pergunta: d.conteudo.pergunta, slug: d.conteudo.slug })),
    verTodas: grupo ? `${DUVIDAS_PATH}#${grupoId(grupoDe(grupo))}` : DUVIDAS_PATH,
  };
}
