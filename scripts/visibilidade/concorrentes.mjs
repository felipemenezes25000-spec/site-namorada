/**
 * Consolida o benchmark de concorrentes (seção 29): junta os levantamentos parciais (_parciais/
 * concorrentes_A.csv e _B.csv, feitos em 12/12/2026), valida e gera:
 *   - concorrentes_sp_100_plus.csv                 ficha padronizada de cada unidade
 *   - distribuicao_concorrencia_por_macrozone.csv  região × tipo × confiança, com lacunas
 *   - matriz_oportunidades_tratamento_regiao.csv   oferta concorrente × perguntas do benchmark
 *   - benchmark_top30_sp.md                        análise aprofundada (junta as duas partes)
 *
 * Uso: node scripts/visibilidade/concorrentes.mjs
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { readCsv, writeCsv } from "./csv.mjs";

const DIR = "docs/visibilidade-sp-2026-12";
const PARCIAIS = ["A", "B"];
const COLS = [
  "competitor_id",
  "brand_name",
  "unit_name",
  "address",
  "district",
  "macrozone",
  "website",
  "phone_public",
  "google_business_profile_url",
  "business_type",
  "services_verified",
  "private_or_insurance",
  "insurance_names",
  "rating",
  "review_count",
  "rating_source",
  "rating_checked_at",
  "organic_pages",
  "content_depth",
  "technical_signals",
  "local_signals",
  "social_presence",
  "authority_sources",
  "AI_mentions",
  "strengths",
  "weaknesses",
  "evidence_urls",
  "confidence",
  "last_verified_at",
];
const ZONAS = ["Norte", "Sul", "Leste", "Oeste", "Centro"];

const rows = PARCIAIS.flatMap((p) => readCsv(`${DIR}/_parciais/concorrentes_${p}.csv`));

/* ------------------------------- validação ------------------------------- */
const erros = [];
const ids = new Set();
for (const r of rows) {
  for (const c of COLS) if (!(c in r)) erros.push(`${r.competitor_id}: falta a coluna ${c}`);
  if (ids.has(r.competitor_id)) erros.push(`${r.competitor_id}: id repetido`);
  ids.add(r.competitor_id);
  if (!ZONAS.includes(r.macrozone))
    erros.push(`${r.competitor_id}: região inválida ${r.macrozone}`);
  if (!/^https?:\/\//.test(r.website)) erros.push(`${r.competitor_id}: site ausente`);
  if (!r.evidence_urls) erros.push(`${r.competitor_id}: sem evidência`);
  if (!["alta", "media", "baixa"].includes(r.confidence))
    erros.push(`${r.competitor_id}: confiança inválida`);
  // Nenhuma nota inventada: avaliação só com fonte registrada.
  if (r.rating !== "unknown" && (!r.rating_source || r.rating_source === "nao_verificado"))
    erros.push(`${r.competitor_id}: nota sem fonte`);
  if (/^jp cl[ií]nica/i.test(r.brand_name))
    erros.push(`${r.competitor_id}: a JP Clínica não entra como concorrente`);
}
// Unidade física conta uma vez: mesmo endereço normalizado não pode repetir.
const enderecos = new Map();
for (const r of rows) {
  const k = r.address
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
  if (enderecos.has(k)) erros.push(`${r.competitor_id}: mesmo endereço de ${enderecos.get(k)}`);
  enderecos.set(k, r.competitor_id);
}
const porZona = Object.fromEntries(
  ZONAS.map((z) => [z, rows.filter((r) => r.macrozone === z).length]),
);
for (const z of ZONAS) if (porZona[z] < 20) erros.push(`região ${z} com ${porZona[z]} (mínimo 20)`);
if (rows.length < 100) erros.push(`total ${rows.length} (mínimo 100)`);
if (erros.length) {
  console.error(erros.join("\n"));
  process.exit(1);
}

/**
 * Score interno de força digital OBSERVADA (0 a 10), publicado em metodologia_concorrentes.md. Não é
 * ranking do Google nem medida de qualidade clínica: só soma sinais vistos na página inicial.
 * Conteúdo (alto 4, médio 2, baixo 0) + description + canonical + JSON-LD + sitemap 200 +
 * llms.txt 200 real (não página genérica) + mapa/endereço na página, 1 ponto cada.
 */
function scoreInterno(r) {
  const t = r.technical_signals;
  const depth = r.content_depth.split(/[:;,. ]/)[0];
  let s = depth === "alto" ? 4 : depth === "medio" ? 2 : 0;
  if (/description(: presente| ok)/i.test(t)) s += 1;
  if (/canonical:? sim/i.test(t)) s += 1;
  if (/JSON-LD: (?!nenhum|ausente|n[aã]o|-)/i.test(t)) s += 1;
  if (/sitemap 200/i.test(t)) s += 1;
  if (/llms\.txt 200(?! \(HTML)/i.test(t)) s += 1;
  if (/mapa/i.test(r.local_signals) && /endere[cç]o/i.test(r.local_signals)) s += 1;
  return s;
}
for (const r of rows) r.score_interno_0a10 = String(scoreInterno(r));

const ordem = (r) => `${ZONAS.indexOf(r.macrozone)}-${r.competitor_id}`;
rows.sort((a, b) => ordem(a).localeCompare(ordem(b)));
writeCsv(`${DIR}/concorrentes_sp_100_plus.csv`, [...COLS, "score_interno_0a10"], rows);

/* ------------------------------ distribuição ------------------------------ */
const distritos = readCsv(`${DIR}/distritos_sp.csv`);
const tipos = [...new Set(rows.map((r) => r.business_type))].sort();
const dist = ZONAS.map((z) => {
  const daZona = rows.filter((r) => r.macrozone === z);
  const cobertos = new Set(daZona.map((r) => r.district).filter((d) => d && d !== "unknown"));
  const oficiais = distritos.filter((d) => d.macrozona === z).map((d) => d.distrito);
  const linha = {
    macrozone: z,
    total: daZona.length,
    confianca_alta: daZona.filter((r) => r.confidence === "alta").length,
    confianca_media: daZona.filter((r) => r.confidence === "media").length,
    confianca_baixa: daZona.filter((r) => r.confidence === "baixa").length,
    district_unknown: daZona.filter((r) => r.district === "unknown").length,
    distritos_oficiais: oficiais.length,
    distritos_com_concorrente: oficiais.filter((d) => cobertos.has(d)).length,
    distritos_sem_registro: oficiais.filter((d) => !cobertos.has(d)).join(", "),
    score_interno_mediana: (() => {
      const v = daZona.map((r) => Number(r.score_interno_0a10)).sort((a, b) => a - b);
      return v.length ? String(v[Math.floor((v.length - 1) / 2)]) : "unknown";
    })(),
  };
  for (const t of tipos) linha[`tipo_${t}`] = daZona.filter((r) => r.business_type === t).length;
  return linha;
});
writeCsv(`${DIR}/distribuicao_concorrencia_por_macrozone.csv`, Object.keys(dist[0]), dist);

/* ----------------------- oportunidades: tratamento × região ----------------------- */
const TRAT = {
  "avaliacao-odontologica": /avalia|check|consulta|cl[ií]nic[ao] geral/i,
  "limpeza-dental": /limpeza|profilax|t[aá]rtaro/i,
  "clareamento-dental": /clareamento/i,
  restauracoes: /restaura|obtura|resina/i,
  prevencao: /preven|fl[uú]or|selante/i,
  implante: /implant/i,
  "cirurgia-oral": /cirurgi|extra[cç]/i,
  "cirurgia-buco-maxilo-facial": /siso|inclus|terceiro molar/i,
};
const perguntas = readCsv(`${DIR}/ai_benchmark_250.csv`).filter((q) => q.branded === "nao");
const opp = [];
for (const [slug, re] of Object.entries(TRAT)) {
  for (const z of ZONAS) {
    const daZona = rows.filter((r) => r.macrozone === z);
    const oferecem = daZona.filter((r) => re.test(r.services_verified)).length;
    const qs = perguntas.filter(
      (q) => q.treatment === slug && (q.macrozone === z || q.macrozone === "municipal"),
    );
    const proximidade = z === "Norte";
    opp.push({
      tratamento: slug,
      macrozona: z,
      concorrentes_levantados: daZona.length,
      concorrentes_que_oferecem: oferecem,
      perguntas_benchmark_sem_marca: qs.length,
      tipo_de_disputa: proximidade
        ? "proximidade + orgânico"
        : "orgânico municipal (Maps improvável)",
      oportunidade: proximidade
        ? "alta: página de tratamento + FAQ de proximidade + Perfil no Google quando elegível"
        : "por assunto: página de tratamento e dúvidas aprovadas; sem página por bairro",
      observacao:
        "Contagem só dos concorrentes levantados (amostra), não do mercado inteiro. Demanda real exige Search Console ou ferramenta autorizada.",
    });
  }
}
writeCsv(`${DIR}/matriz_oportunidades_tratamento_regiao.csv`, Object.keys(opp[0]), opp);

/* ------------------------------ top 30 (markdown) ------------------------------ */
const partes = PARCIAIS.map((p) => `${DIR}/_parciais/benchmark_top30_${p}.md`).filter(existsSync);
const corpo = partes
  .map((f) =>
    readFileSync(f, "utf8")
      .replace(/^﻿/, "")
      .replace(/^# .*\n/, "")
      .replace(/^(#{1,5}) /gm, "#$1 "),
  )
  .join("\n\n---\n\n");
const md = `# Benchmark aprofundado: 30 concorrentes prioritários em São Paulo

Levantamento de 12/12/2026 em fontes públicas (site de cada clínica; uma requisição por URL; sem raspagem do Google). Distribuição: Norte 9, Centro 2, Oeste 2, Sul 9, Leste 8. Notas e avaliações do Google não foram coletadas (unknown); presença em IA não testada. Metodologia: \`metodologia_concorrentes.md\`. Fichas completas das ${rows.length} unidades: \`concorrentes_sp_100_plus.csv\`.

${corpo}
`;
writeFileSync(`${DIR}/benchmark_top30_sp.md`, md, "utf8");

console.log(`concorrentes_sp_100_plus.csv: ${rows.length} unidades`, porZona);
console.log("distribuição e matriz de oportunidades geradas; top 30 com", partes.length, "partes");
