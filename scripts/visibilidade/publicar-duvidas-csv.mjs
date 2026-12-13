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
import { writeFileSync } from "node:fs";
import { readCsv } from "./csv.mjs";
import { conteudoDaLinha, hash, limpo, revisaoDaLinha } from "./conteudo.mjs";

const CSV = "docs/visibilidade-sp-2026-12/faq_respostas_250_plus.csv";
const OUT = "src/content/duvidas-publicadas.json";

const lista = readCsv(CSV)
  .filter((r) => r.status === "PUBLISHED" && r.pagina_propria === "sim")
  .map((r) => {
    const conteudo = conteudoDaLinha(r);
    const clinica = r.revisao_clinica_necessaria !== "nao";
    const revisao = revisaoDaLinha(r);
    return {
      id: r.faq_id,
      versao: Number(limpo(r.versao)) || 1,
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
