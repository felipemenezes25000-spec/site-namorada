import { describe, expect, it } from "vitest";
import { faqRowToSeed, loadFaqSeeds } from "./editorial-source";
import { parseCsv, toCsv } from "./csv";

const linha = {
  faq_id: "FAQ-007",
  status: "NEEDS_CLINICAL_REVIEW",
  pergunta: "O clareamento estraga o esmalte?",
  cluster: "tratamento",
  macrozona: "n/a",
  distrito: "n/a",
  tratamento: "clareamento-dental",
  destino_url: "/tratamentos/clareamento-dental",
  resposta_direta: "Feito com acompanhamento, o clareamento é planejado para preservar o esmalte.",
  resposta_completa: "Primeiro. ¶ ## Na avaliação: Segundo.",
  afirmacoes_a_confirmar: "nenhuma",
  fontes: "fonte a definir na revisão",
  risco_clinico: "medio",
  risco_publicitario: "baixo",
  revisao_clinica_necessaria: "sim",
  autoria_proposta: "Rascunho gerado por IA (Claude), não revisado",
  data_geracao: "2026-12-12",
  versao: "1",
  pagina_propria: "sim",
  slug_proposto: "clareamento-estraga-o-esmalte",
  title_seo: "Clareamento estraga o esmalte? | Dra. Ana Beatriz",
  meta_description: "Entenda como o clareamento é planejado.",
};

describe("CSV", () => {
  it("ida e volta com ponto e vírgula, aspas e quebra de linha", () => {
    const rows = [{ a: 'com ; e "aspas"', b: "linha\nnova" }];
    expect(parseCsv(toCsv(["a", "b"], rows))).toEqual(rows);
  });
});

describe("linha de FAQ para rascunho", () => {
  it("página própria: slug, parágrafos e exigência clínica", () => {
    const s = faqRowToSeed(linha);
    expect(s.item.kind).toBe("pagina_duvida");
    expect(s.item.slug).toBe("clareamento-estraga-o-esmalte");
    expect(s.item.macrozona).toBeNull();
    expect(s.item.requires_clinical).toBe(true);
    expect(s.item.facts_pending).toBe(false);
    expect(s.item.status).toBe("NEEDS_CLINICAL_REVIEW");
    expect(s.content.resposta_completa).toBe("Primeiro.\n\n## Na avaliação: Segundo.");
    expect(s.content_hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("pergunta sem página própria vira FAQ sem slug nem metadados", () => {
    const s = faqRowToSeed({ ...linha, pagina_propria: "nao", slug_proposto: "" });
    expect(s.item.kind).toBe("faq");
    expect(s.item.slug).toBeNull();
    expect(s.content.title_seo).toBe("");
  });

  it("só a classificação NEEDS_FACT_CHECK põe o item em conferência de fatos", () => {
    const s = faqRowToSeed({
      ...linha,
      status: "NEEDS_FACT_CHECK",
      afirmacoes_a_confirmar: "Duração da consulta",
    });
    expect(s.item.facts_pending).toBe(true);
    expect(s.item.status).toBe("NEEDS_FACT_CHECK");
    const aviso = faqRowToSeed({
      ...linha,
      afirmacoes_a_confirmar: "Texto a revisar clinicamente",
    });
    expect(aviso.item.facts_pending).toBe(false);
    expect(aviso.content.afirmacoes_a_confirmar).toBe("Texto a revisar clinicamente");
  });

  it("o CSV do repositório entra inteiro na central: 300+ rascunhos, 150 páginas, nenhum aprovado", async () => {
    const { seeds, errors } = await loadFaqSeeds();
    expect(errors).toEqual([]);
    expect(seeds.length).toBeGreaterThanOrEqual(300);
    const paginas = seeds.filter((s) => s.item.kind === "pagina_duvida");
    expect(paginas).toHaveLength(150);
    expect(new Set(paginas.map((s) => s.item.slug)).size).toBe(150);
    expect(
      seeds.every((s) => !s.item.status.startsWith("APPROVED") && s.item.status !== "PUBLISHED"),
    ).toBe(true);
  });

  it("recusa id e slug inválidos", () => {
    expect(() => faqRowToSeed({ ...linha, faq_id: "X-1" })).toThrow(/faq_id/);
    expect(() => faqRowToSeed({ ...linha, slug_proposto: "Com Espaço" })).toThrow(/slug/);
  });
});
