/**
 * Painel de visibilidade municipal (seção 33 do briefing): cálculos puros sobre os arquivos do
 * benchmark (docs/visibilidade-sp-2026-12). Toda métrica sai com numerador, denominador e estado;
 * sem dado, o estado é NOT_TESTED ou NOT_AVAILABLE, nunca zero.
 */
export type DataState = "REAL" | "ESTIMATED" | "NOT_AVAILABLE" | "NOT_TESTED" | "STALE" | "ERROR";

export const dataStateLabels: Record<DataState, string> = {
  REAL: "Dado real",
  ESTIMATED: "Estimativa",
  NOT_AVAILABLE: "Sem fonte conectada",
  NOT_TESTED: "Não testado",
  STALE: "Desatualizado",
  ERROR: "Erro na leitura",
};

export interface Metric {
  key: string;
  label: string;
  numerator: number | null;
  denominator: number | null;
  state: DataState;
  note?: string;
}

export function ratio(m: Pick<Metric, "numerator" | "denominator">): number | null {
  if (m.numerator === null || !m.denominator) return null;
  return m.numerator / m.denominator;
}

export function formatRatio(m: Metric): string {
  const r = ratio(m);
  if (r === null) return "—";
  return `${(r * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% (${m.numerator}/${m.denominator})`;
}

export type Row = Record<string, string>;

export interface QuestionFilters {
  macrozona?: string | null;
  cluster?: string | null;
  branded?: "sim" | "nao" | null;
  tratamento?: string | null;
}

export function filterQuestions(qs: Row[], f: QuestionFilters): Row[] {
  return qs.filter(
    (q) =>
      (!f.macrozona || q.macrozone === f.macrozona) &&
      (!f.cluster || q.cluster === f.cluster) &&
      (!f.branded || q.branded === f.branded) &&
      (!f.tratamento || q.treatment === f.tratamento),
  );
}

export function countBy(rows: Row[], key: string): [string, number][] {
  const m = new Map<string, number>();
  for (const r of rows) m.set(r[key] || "unknown", (m.get(r[key] || "unknown") ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
}

const sim = (v: string | undefined) => (v ?? "").trim().toLowerCase() === "sim";
/** Campo factual_errors sem erro: vazio, "nenhum", "não", "n/a" ou "-". */
const SEM_ERRO = /^(|nenhum|nenhuma|n[aã]o|n\/a|-)$/i;
const STALE_DAYS = 45;

/**
 * Métricas de presença em IA (seção 26.3) sobre `ai_runs.csv`, só para as perguntas filtradas e,
 * se dada, uma plataforma. Unidade = resposta válida (`response_state = valid`). Menção e
 * recomendação usam só perguntas sem marca: a marca na pergunta não conta como espontânea.
 */
export function aiMetrics(
  runs: Row[],
  questions: Row[],
  platform: string | null,
  hoje: Date = new Date(),
): Metric[] {
  const ids = new Set(questions.map((q) => q.question_id));
  const marcada = new Map(questions.map((q) => [q.question_id, q.branded === "sim"]));
  const doRecorte = runs.filter(
    (r) => ids.has(r.question_id) && (!platform || r.platform === platform),
  );
  const validas = doRecorte.filter((r) => r.response_state === "valid");
  const semMarca = validas.filter((r) => !marcada.get(r.question_id));
  const comMencao = validas.filter((r) => sim(r.mentions_dra_ana));

  const ultima = doRecorte
    .map((r) => r.datetime)
    .filter(Boolean)
    .sort()
    .at(-1);
  const velho = ultima
    ? (hoje.getTime() - new Date(ultima).getTime()) / 86_400_000 > STALE_DAYS
    : false;
  const estado = (den: number): DataState =>
    doRecorte.length === 0 ? "NOT_TESTED" : den === 0 ? "NOT_AVAILABLE" : velho ? "STALE" : "REAL";
  const m = (key: string, label: string, num: number, den: number, note?: string): Metric => ({
    key,
    label,
    numerator: doRecorte.length ? num : null,
    denominator: doRecorte.length ? den : null,
    state: estado(den),
    note,
  });

  const executadas = new Set(doRecorte.map((r) => r.question_id)).size;
  const concorrentes = semMarca.reduce(
    (n, r) =>
      n +
      (r.competitors_mentioned
        ? r.competitors_mentioned.split("|").filter((s) => s.trim()).length
        : 0),
    0,
  );
  const mencoes = semMarca.filter((r) => sim(r.mentions_dra_ana)).length;

  return [
    {
      key: "platform_coverage",
      label: "Cobertura (perguntas executadas / previstas)",
      numerator: executadas,
      denominator: ids.size,
      state: doRecorte.length ? (velho ? "STALE" : "REAL") : "NOT_TESTED",
    },
    m("mention_rate", "Menção sem marca", mencoes, semMarca.length),
    m(
      "recommendation_rate",
      "Recomendação explícita sem marca",
      semMarca.filter((r) => sim(r.recommends_dra_ana)).length,
      semMarca.length,
    ),
    m(
      "top_recommendation_rate",
      "Entre as 3 primeiras (listas ordenadas)",
      semMarca.filter(
        (r) => Number(r.recommendation_rank) >= 1 && Number(r.recommendation_rank) <= 3,
      ).length,
      semMarca.filter((r) => r.recommendation_rank !== "" && r.recommendation_rank !== undefined)
        .length,
      "Só respostas com lista ordenada entram no denominador.",
    ),
    m(
      "citation_rate",
      "Cita o domínio oficial",
      validas.filter((r) => sim(r.cites_official_domain)).length,
      validas.length,
    ),
    m(
      "target_url_citation_rate",
      "Cita a página certa",
      validas.filter((r) => sim(r.target_url_cited)).length,
      validas.length,
    ),
    m(
      "entity_accuracy",
      "Precisão da entidade (quando citada)",
      comMencao.filter((r) =>
        ["entity_name_ok", "entity_cro_ok", "entity_address_ok", "entity_services_ok"].every(
          (k) => sim(r[k]) || r[k] === "n/a",
        ),
      ).length,
      comMencao.length,
    ),
    m(
      "hallucination_rate",
      "Erro factual relevante (quando citada)",
      comMencao.filter((r) => !SEM_ERRO.test((r.factual_errors ?? "").trim())).length,
      comMencao.length,
    ),
    m(
      "no_answer_rate",
      "Resposta válida sem recomendação de ninguém",
      validas.filter((r) => !sim(r.recommends_dra_ana) && !(r.competitors_mentioned ?? "").trim())
        .length,
      validas.length,
    ),
    m(
      "competitor_share_of_voice",
      "Participação da Dra. Ana nas menções (sem marca)",
      mencoes,
      mencoes + concorrentes,
      "Menções dela / (menções dela + menções de concorrentes) nas mesmas respostas.",
    ),
  ];
}

/** Google (seção 27): quatro superfícies medidas em separado, sobre google_serp_benchmark.csv. */
export function googleMetrics(serp: Row[], questions: Row[]): Metric[] {
  const ids = new Set(questions.map((q) => q.question_id));
  const testadas = serp.filter(
    (r) => ids.has(r.question_id) && r.state !== "NOT_TESTED" && r.state,
  );
  const st = (den: number): DataState =>
    testadas.length === 0 ? "NOT_TESTED" : den ? "REAL" : "NOT_AVAILABLE";
  const m = (key: string, label: string, num: number, den: number): Metric => ({
    key,
    label,
    numerator: testadas.length ? num : null,
    denominator: testadas.length ? den : null,
    state: st(den),
  });
  const comPack = testadas.filter((r) => sim(r.local_pack_present));
  const comAio = testadas.filter((r) => sim(r.ai_overview_present));
  const comModo = testadas.filter((r) => sim(r.ai_mode_present));
  return [
    {
      key: "serp_coverage",
      label: "Consultas executadas",
      numerator: testadas.length,
      denominator: ids.size,
      state: testadas.length ? "REAL" : "NOT_TESTED",
    },
    m(
      "organic_presence",
      "Orgânico: página oficial entre os resultados vistos",
      testadas.filter(
        (r) => r.organic_official_position !== "" && r.organic_official_position !== "nao",
      ).length,
      testadas.length,
    ),
    m(
      "local_pack",
      "Maps/Local Pack: Dra. Ana presente (quando há Local Pack)",
      comPack.filter(
        (r) => r.local_pack_dra_ana_position && r.local_pack_dra_ana_position !== "nao",
      ).length,
      comPack.length,
    ),
    m(
      "ai_overview",
      "AI Overviews: cita a Dra. Ana (quando o recurso aparece)",
      comAio.filter((r) => sim(r.ai_overview_cites_dra_ana)).length,
      comAio.length,
    ),
    m(
      "ai_mode",
      "Modo IA: cita a Dra. Ana (quando testado)",
      comModo.filter((r) => sim(r.ai_mode_cites_dra_ana)).length,
      comModo.length,
    ),
  ];
}
