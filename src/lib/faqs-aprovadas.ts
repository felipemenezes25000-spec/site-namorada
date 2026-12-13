/**
 * Respostas aprovadas pela Dra. Ana que entram nos blocos de perguntas das páginas existentes.
 * Fonte: src/content/faqs-aprovadas.json (gerado de docs/visibilidade-sp-2026-12/
 * faq_respostas_250_plus.csv). O build confere a aprovação e o hash de cada texto, como em duvidas.ts.
 *
 * Seleção por página: até `limite` respostas cujo destino é a página, sem repetir uma pergunta que a
 * página já tem nem uma pergunta que já virou página /duvidas (evita conteúdo duplicado).
 */
import candidatas from "@/content/faqs-aprovadas.json";
import { contentHash, type DraftContent } from "./editorial";
import { duvidas, type Revisao } from "./duvidas";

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
    if (f.conteudo.destino_url.split("#")[0] !== destino) continue;
    if (ocupadas.some((q) => parecidas(q, f.conteudo.pergunta))) continue;
    extras.push({ q: f.conteudo.pergunta, a: respostaCurta(f.conteudo.resposta_direta) });
    ocupadas.push(f.conteudo.pergunta);
  }
  return [...existentes, ...extras];
}
