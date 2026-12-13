/**
 * Gera src/content/duvidas-publicadas.json a partir das linhas PUBLISHED de
 * docs/visibilidade-sp-2026-12/faq_respostas_250_plus.csv, com quem aprovou, registro e data.
 *
 * Uso só para o lote aprovado FORA da central editorial (12/12/2026). Depois que a central estiver
 * ativa, o caminho normal é /admin/conteudo/publicaveis. O build confere tudo de novo
 * (src/lib/duvidas.ts): aprovação editorial, clínica com registro e o hash de cada texto.
 *
 * O hash segue src/lib/editorial.ts (contentHash): SHA-256 do JSON com as chaves em ordem fixa,
 * valores sem espaços nas pontas e quebras de linha \n.
 *
 * Uso: node scripts/visibilidade/publicar-duvidas-csv.mjs
 */
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { readCsv } from "./csv.mjs";

const CSV = "docs/visibilidade-sp-2026-12/faq_respostas_250_plus.csv";
const OUT = "src/content/duvidas-publicadas.json";
const KEYS = [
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

const norm = (c) =>
  Object.fromEntries(
    KEYS.map((k) => [
      k,
      String(c[k] ?? "")
        .replace(/\r\n?/g, "\n")
        .trim(),
    ]),
  );
const hash = (c) =>
  createHash("sha256")
    .update(JSON.stringify(norm(c), KEYS))
    .digest("hex");
const paragrafos = (s) =>
  s
    .split(/\s*¶\s*/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join("\n\n");
const limpo = (s) => {
  const t = (s ?? "").trim();
  return t && !SEM_VALOR.test(t) ? t : "";
};

const lista = readCsv(CSV)
  .filter((r) => r.status === "PUBLISHED" && r.pagina_propria === "sim")
  .map((r) => {
    const conteudo = norm({
      pergunta: r.pergunta,
      resposta_direta: r.resposta_direta,
      resposta_completa: paragrafos(r.resposta_completa),
      title_seo: r.title_seo,
      meta_description: r.meta_description,
      slug: r.slug_proposto,
      destino_url: r.destino_url,
      fontes: r.fontes,
      afirmacoes_a_confirmar: limpo(r.afirmacoes_a_confirmar),
    });
    const clinica = r.revisao_clinica_necessaria !== "nao";
    const revisao = {
      nome: r.aprovado_por,
      registro: r.registro_aprovador || null,
      data: r.data_aprovacao,
    };
    return {
      id: r.faq_id,
      versao: 1,
      hash: hash(conteudo),
      cluster: limpo(r.cluster) || null,
      tratamento: limpo(r.tratamento) || null,
      requer_revisao_clinica: clinica,
      revisao_clinica: clinica ? revisao : null,
      revisao_editorial: revisao,
      conteudo,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

writeFileSync(OUT, JSON.stringify(lista, null, 2) + "\n", "utf8");
console.log(`${OUT}: ${lista.length} páginas`);
