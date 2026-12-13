import { describe, expect, it } from "vitest";
import { aiMetrics, filterQuestions, formatRatio, googleMetrics } from "./visibilidade";

const perguntas = [
  {
    question_id: "Q-001",
    branded: "nao",
    macrozone: "Norte",
    cluster: "geografica",
    treatment: "n/a",
  },
  {
    question_id: "Q-002",
    branded: "nao",
    macrozone: "Sul",
    cluster: "tratamento",
    treatment: "implante",
  },
  {
    question_id: "Q-003",
    branded: "sim",
    macrozone: "municipal",
    cluster: "marca",
    treatment: "n/a",
  },
];

const run = (over: Record<string, string>) => ({
  platform: "Perplexity",
  datetime: "2026-12-20T10:00:00Z",
  response_state: "valid",
  mentions_dra_ana: "nao",
  recommends_dra_ana: "nao",
  recommendation_rank: "",
  cites_official_domain: "nao",
  target_url_cited: "nao",
  competitors_mentioned: "",
  factual_errors: "",
  ...over,
});

describe("métricas de IA", () => {
  it("sem execuções: tudo não testado, sem zero inventado", () => {
    const m = aiMetrics([], perguntas, null);
    expect(m.every((x) => x.state === "NOT_TESTED")).toBe(true);
    expect(m.find((x) => x.key === "mention_rate")!.numerator).toBeNull();
    expect(formatRatio(m.find((x) => x.key === "mention_rate")!)).toBe("—");
  });

  it("a pergunta com marca não conta como menção espontânea; falha não conta como resposta", () => {
    const runs = [
      run({
        question_id: "Q-001",
        mentions_dra_ana: "sim",
        recommends_dra_ana: "sim",
        recommendation_rank: "2",
        competitors_mentioned: "Clínica X | Clínica Y",
      }),
      run({ question_id: "Q-002", competitors_mentioned: "Clínica Z" }),
      run({ question_id: "Q-003", mentions_dra_ana: "sim" }),
      run({ question_id: "Q-002", response_state: "error" }),
    ];
    const m = Object.fromEntries(
      aiMetrics(runs, perguntas, null, new Date("2026-12-21")).map((x) => [x.key, x]),
    );
    expect(m.mention_rate).toMatchObject({ numerator: 1, denominator: 2, state: "REAL" });
    expect(m.recommendation_rate).toMatchObject({ numerator: 1, denominator: 2 });
    expect(m.top_recommendation_rate).toMatchObject({ numerator: 1, denominator: 1 });
    expect(m.platform_coverage).toMatchObject({ numerator: 3, denominator: 3 });
    expect(m.competitor_share_of_voice).toMatchObject({ numerator: 1, denominator: 4 });
  });

  it("rodada antiga fica desatualizada", () => {
    const m = aiMetrics([run({ question_id: "Q-001" })], perguntas, null, new Date("2027-03-01"));
    expect(m.find((x) => x.key === "mention_rate")!.state).toBe("STALE");
  });

  it("filtra por região, tema e marca", () => {
    expect(filterQuestions(perguntas, { macrozona: "Norte" })).toHaveLength(1);
    expect(filterQuestions(perguntas, { branded: "nao" })).toHaveLength(2);
    expect(filterQuestions(perguntas, { tratamento: "implante" })).toHaveLength(1);
  });
});

describe("métricas do Google", () => {
  it("sem rodada: não testado", () => {
    const serp = perguntas.map((q) => ({ question_id: q.question_id, state: "NOT_TESTED" }));
    expect(googleMetrics(serp, perguntas).every((x) => x.state === "NOT_TESTED")).toBe(true);
  });
  it("AI Overviews só conta quando o recurso aparece", () => {
    const serp: Record<string, string>[] = [
      {
        question_id: "Q-001",
        state: "REAL",
        ai_overview_present: "sim",
        ai_overview_cites_dra_ana: "sim",
        organic_official_position: "3",
      },
      {
        question_id: "Q-002",
        state: "REAL",
        ai_overview_present: "nao",
        ai_overview_cites_dra_ana: "",
        organic_official_position: "",
      },
    ];
    const m = Object.fromEntries(googleMetrics(serp, perguntas).map((x) => [x.key, x]));
    expect(m.ai_overview).toMatchObject({ numerator: 1, denominator: 1 });
    expect(m.organic_presence).toMatchObject({ numerator: 1, denominator: 2 });
  });
});
