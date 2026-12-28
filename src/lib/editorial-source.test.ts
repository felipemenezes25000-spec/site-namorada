import { describe, expect, it } from "vitest";
import { faqRowToSeed, loadFaqSeeds } from "./editorial-source";
import { parseCsv, toCsv } from "./csv";
import { duvidasAprovadas } from "./duvidas";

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

  it("o CSV do repositório entra inteiro na central: 142 publicadas, 3 em revisão, 11 do implante fora do ar", async () => {
    const { seeds, errors } = await loadFaqSeeds();
    expect(errors).toEqual([]);
    expect(seeds.length).toBeGreaterThanOrEqual(300);
    const paginas = seeds.filter((s) => s.item.kind === "pagina_duvida");
    expect(paginas).toHaveLength(153);
    expect(new Set(paginas.map((s) => s.item.slug)).size).toBe(153);
    // Saíram do ar em 13/12/2026 e voltaram à central sem aprovação:
    // FAQ-318 (fato novo, texto corrigido), FAQ-119 e FAQ-161 (citavam o implante, versão 2) e o
    // conteúdo de implante (FAQ-165 a FAQ-175), que a Dra. Ana não faz por completo.
    const implante = Array.from({ length: 11 }, (_, i) => `FAQ-${165 + i}`);
    const revisao = ["FAQ-318", "FAQ-119", "FAQ-161"];
    const fora = new Set([...revisao, ...implante]);
    for (const s of seeds.filter((x) => fora.has(x.item.external_id))) {
      expect(s.published_url).toBeNull();
      expect(s.approvals).toEqual([]);
      expect(s.item.status).not.toBe("PUBLISHED");
      // implante: fato pendente (escopo, D-04) até a Dra. Ana decidir o que pode ser dito
      expect(s.item.facts_pending).toBe(implante.includes(s.item.external_id));
    }
    expect(seeds.filter((s) => fora.has(s.item.external_id))).toHaveLength(14);
    const publicadas = paginas.filter((s) => !fora.has(s.item.external_id));
    expect(publicadas).toHaveLength(142);
    expect(publicadas.every((s) => s.item.status === "PUBLISHED" && s.published_url)).toBe(true);
    const faqs = seeds.filter((s) => s.item.kind === "faq" && !fora.has(s.item.external_id));
    expect(faqs.every((s) => s.item.status === "APPROVED_TO_PUBLISH")).toBe(true);
    // Toda aprovação clínica traz nome e registro; a editorial vale para todos.
    for (const s of seeds.filter((x) => !fora.has(x.item.external_id))) {
      expect(s.approvals.some((a) => a.action === "approve_editorial")).toBe(true);
      if (s.item.requires_clinical)
        expect(
          s.approvals.find((a) => a.action === "approve_clinical")?.actor_registro,
        ).toBeTruthy();
    }
  });

  it("cada página publicada tem o mesmo texto (hash) do rascunho que entra na central", async () => {
    const { seeds } = await loadFaqSeeds();
    const porId = new Map(seeds.map((x) => [x.item.external_id, x]));
    expect(duvidasAprovadas.length).toBe(142);
    for (const d of duvidasAprovadas) {
      const seed = porId.get(d.id);
      expect(seed?.item.status).toBe("PUBLISHED");
      expect(seed?.content_hash).toBe(d.hash);
      expect(seed?.item.slug).toBe(d.conteudo.slug);
    }
  });

  it("status aprovado sem quem aprovou é recusado; URL publicada tem de bater com o slug", () => {
    const aprovada = {
      ...linha,
      status: "PUBLISHED",
      aprovado_por: "Dra. Teste",
      registro_aprovador: "CRO-SP 000",
      data_aprovacao: "2026-12-12",
      origem_aprovacao: "Informada pela equipe",
      url_publicada: "https://www.draanabeatrizodonto.com.br/duvidas/clareamento-estraga-o-esmalte",
    };
    const s = faqRowToSeed(aprovada);
    expect(s.item.status).toBe("PUBLISHED");
    expect(s.item.approved_clinical_version).toBe(1);
    expect(s.approvals.map((a) => a.action)).toEqual(["approve_clinical", "approve_editorial"]);
    expect(() => faqRowToSeed({ ...aprovada, aprovado_por: "" })).toThrow(/aprovado sem/);
    expect(() => faqRowToSeed({ ...aprovada, registro_aprovador: "" })).toThrow(/registro/);
    expect(() => faqRowToSeed({ ...aprovada, url_publicada: "https://outro.site/x" })).toThrow(
      /url_publicada/,
    );
  });

  it("recusa id e slug inválidos", () => {
    expect(() => faqRowToSeed({ ...linha, faq_id: "X-1" })).toThrow(/faq_id/);
    expect(() => faqRowToSeed({ ...linha, slug_proposto: "Com Espaço" })).toThrow(/slug/);
  });
});
