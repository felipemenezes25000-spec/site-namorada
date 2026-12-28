/**
 * Respostas aprovadas pela Dra. Ana que entram nos blocos de perguntas das páginas existentes.
 * Fonte: src/content/faqs-aprovadas.json (gerado de docs/visibilidade-sp-2026-12/
 * faq_respostas_250_plus.csv). O build confere a aprovação e o hash de cada texto, como em duvidas.ts.
 *
 * A seleção geral não repete perguntas que já existem na página ou em /duvidas. Nos tratamentos,
 * uma seleção adicional incorpora respostas curtas de guias fora do índice de busca.
 */
import candidatas from "@/content/faqs-aprovadas.json";
import { contentHash, type DraftContent } from "./editorial";
import { duvidaIndexavel, duvidas, type Revisao } from "./duvidas";

export interface FaqAprovada {
  id: string;
  hash: string;
  cluster: string | null;
  requer_revisao_clinica: boolean;
  revisao_clinica: Revisao | null;
  revisao_editorial: Revisao;
  conteudo: DraftContent;
}

export function validateFaqsAprovadas(raw: unknown): FaqAprovada[] {
  if (!Array.isArray(raw)) throw new Error("faqs-aprovadas.json: esperado um array");
  const erros: string[] = [];
  for (const f of raw as FaqAprovada[]) {
    if (!f?.conteudo?.pergunta || !f.conteudo.resposta_direta) erros.push(`${f?.id}: texto vazio`);
    else if (contentHash(f.conteudo) !== f.hash) erros.push(`${f.id}: texto diferente do aprovado`);
    if (!f.revisao_editorial?.nome) erros.push(`${f.id}: falta a aprovação editorial`);
    if (f.requer_revisao_clinica && !f.revisao_clinica?.registro)
      erros.push(`${f.id}: falta a aprovação clínica com registro`);
  }
  if (erros.length) throw new Error(`faqs-aprovadas.json inválido:\n- ${erros.join("\n- ")}`);
  return raw as FaqAprovada[];
}

const faqs = validateFaqsAprovadas(candidatas);

function palavras(s: string): Set<string> {
  return new Set(
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3),
  );
}

/** Jaccard de palavras com mais de 3 letras: acima de 0,4 conta como a mesma pergunta. */
export function parecidas(a: string, b: string): boolean {
  const x = palavras(a);
  const y = palavras(b);
  if (!x.size || !y.size) return false;
  let comum = 0;
  for (const w of x) if (y.has(w)) comum += 1;
  return comum / (x.size + y.size - comum) > 0.4;
}

/** Resposta curta para o bloco de perguntas: tira referências de rota entre parênteses. */
export function respostaCurta(texto: string): string {
  return texto
    .replace(/\s*\(\/[a-z0-9#/-]*\)/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// A frequência de retorno já consta do catálogo de prevenção (015 e 124).
// A 123 só comenta a ausência de uma informação no site.
const FORA_DA_SELECAO = new Set(["FAQ-015", "FAQ-124", "FAQ-123"]);

/** Perguntas da página + as aprovadas escolhidas para ela (sem repetição). */
export function comFaqsAprovadas<T extends { q: string; a: string }>(
  destino: string,
  existentes: readonly T[],
  limite = 4,
): { q: string; a: string }[] {
  const ocupadas = [...existentes.map((e) => e.q), ...duvidas.map((d) => d.conteudo.pergunta)];
  const extras: { q: string; a: string }[] = [];
  for (const f of faqs) {
    if (extras.length >= limite) break;
    if (FORA_DA_SELECAO.has(f.id)) continue;
    if (f.conteudo.destino_url.split("#")[0] !== destino) continue;
    if (ocupadas.some((q) => parecidas(q, f.conteudo.pergunta))) continue;
    extras.push({ q: f.conteudo.pergunta, a: respostaCurta(f.conteudo.resposta_direta) });
    ocupadas.push(f.conteudo.pergunta);
  }
  return [...existentes, ...extras];
}

// Seleção editorial por tratamento. Cirurgia oral já tem as oito perguntas do catálogo, e o desconforto
// no exame (FAQ-093) foi para o aprofundamento da avaliação (src/content/fusoes.json).
const RESPOSTAS_DO_TRATAMENTO: Record<string, readonly string[]> = {
  "limpeza-dental": ["FAQ-103", "FAQ-107"], // esmalte e formação do tártaro
  "clareamento-dental": ["FAQ-138"], // esmalte
  restauracoes: ["FAQ-129", "FAQ-132"], // troca de restauração e cárie inicial
  prevencao: ["FAQ-117", "FAQ-120"], // biofilme e desgaste dos dentes
  "cirurgia-buco-maxilo-facial": ["FAQ-179"], // acompanhamento de dente incluso
};

/** Mantém as perguntas atuais e usa a resposta direta aprovada, sem reescrever o texto clínico. */
export function faqsDoTratamento(slug: string, existentes: readonly { q: string; a: string }[]) {
  const destino = `/tratamentos/${slug}`;
  const lista = comFaqsAprovadas(destino, existentes, 3);
  const limite = Math.min(8, lista.length + 2);
  for (const id of RESPOSTAS_DO_TRATAMENTO[slug] ?? []) {
    if (lista.length >= limite) break;
    const entradas = duvidas.filter((d) => d.id === id);
    if (entradas.length !== 1) continue;
    const d = entradas[0];
    if (duvidaIndexavel(d) || !d.revisao_clinica?.registro || d.tratamento !== slug) continue;
    const { pergunta, resposta_direta, destino_url } = d.conteudo;
    if (destino_url.split("#")[0] !== destino) continue;
    if (lista.some((f) => parecidas(f.q, pergunta) || f.a === resposta_direta)) continue;
    lista.push({ q: pergunta, a: resposta_direta });
  }
  return lista;
}
