/**
 * Gera src/content/faqs-aprovadas.json: respostas APROVADAS sem página própria que podem entrar nos
 * blocos de perguntas das páginas existentes (home, tratamentos, primeira consulta, valores,
 * urgência, medo de dentista). Fica de fora o que seria repetitivo ou de porta: perguntas
 * geográficas (uma por bairro) e perguntas com o nome da profissional.
 *
 * A escolha final (quantas por página, sem repetir pergunta da página nem página /duvidas) é feita
 * em src/lib/faqs-aprovadas.ts; aqui só entram as candidatas, com hash e aprovação para o build
 * conferir.
 *
 * Uso: node scripts/visibilidade/faqs-aprovadas.mjs
 */
import { writeFileSync } from "node:fs";
import { readCsv } from "./csv.mjs";
import { conteudoDaLinha, hash, limpo, revisaoDaLinha } from "./conteudo.mjs";

const CSV = "docs/visibilidade-sp-2026-12/faq_respostas_250_plus.csv";
const OUT = "src/content/faqs-aprovadas.json";
const DESTINOS =
  /^\/(tratamentos\/[a-z0-9-]+|primeira-consulta|valores|urgencia-odontologica|medo-de-dentista)?$/;
const FORA = new Set(["geografica", "marca"]);

const lista = readCsv(CSV)
  .filter(
    (r) =>
      r.status === "APPROVED_TO_PUBLISH" &&
      r.pagina_propria !== "sim" &&
      !FORA.has(r.cluster) &&
      DESTINOS.test(r.destino_url.split("#")[0]),
  )
  .map((r) => {
    const conteudo = conteudoDaLinha(r);
    const clinica = r.revisao_clinica_necessaria !== "nao";
    const revisao = revisaoDaLinha(r);
    return {
      id: r.faq_id,
      hash: hash(conteudo),
      cluster: limpo(r.cluster) || null,
      requer_revisao_clinica: clinica,
      revisao_clinica: clinica ? revisao : null,
      revisao_editorial: revisao,
      conteudo,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

writeFileSync(OUT, JSON.stringify(lista, null, 2) + "\n", "utf8");
console.log(`${OUT}: ${lista.length} respostas candidatas`);
