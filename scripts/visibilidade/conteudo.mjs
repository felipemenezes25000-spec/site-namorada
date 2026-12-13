/**
 * Conteúdo editorial no mesmo formato de src/lib/editorial.ts: normalização e hash (contentHash),
 * parágrafos do CSV (" ¶ ") e limpeza de campos vazios. O build confere o hash de novo.
 */
import { createHash } from "node:crypto";

export const KEYS = [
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
const SEM_VALOR = /^(n\/a|nenhum[ao]?s?|-|—|sem pendências?|não há)$/i;

export const norm = (c) =>
  Object.fromEntries(
    KEYS.map((k) => [
      k,
      String(c[k] ?? "")
        .replace(/\r\n?/g, "\n")
        .trim(),
    ]),
  );
export const hash = (c) =>
  createHash("sha256")
    .update(JSON.stringify(norm(c), KEYS))
    .digest("hex");
export const paragrafos = (s) =>
  s
    .split(/\s*¶\s*/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join("\n\n");
export const limpo = (s) => {
  const t = (s ?? "").trim();
  return t && !SEM_VALOR.test(t) ? t : "";
};

/** Conteúdo de uma linha do CSV de respostas (igual a faqRowToSeed em src/lib/editorial-source.ts). */
export function conteudoDaLinha(r) {
  const pagina = r.pagina_propria === "sim";
  return norm({
    pergunta: r.pergunta,
    resposta_direta: r.resposta_direta,
    resposta_completa: paragrafos(r.resposta_completa),
    title_seo: pagina ? r.title_seo : "",
    meta_description: pagina ? r.meta_description : "",
    slug: pagina ? r.slug_proposto : "",
    destino_url: r.destino_url,
    fontes: r.fontes,
    afirmacoes_a_confirmar: limpo(r.afirmacoes_a_confirmar),
  });
}

export function revisaoDaLinha(r) {
  return { nome: r.aprovado_por, registro: r.registro_aprovador || null, data: r.data_aprovacao };
}
