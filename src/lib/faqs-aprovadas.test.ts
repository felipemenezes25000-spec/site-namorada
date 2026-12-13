import { describe, expect, it } from "vitest";
import { comFaqsAprovadas, parecidas, respostaCurta } from "./faqs-aprovadas";
import { applyAction, deriveStatus, type EditorialItem } from "./editorial";

describe("respostas aprovadas nas páginas", () => {
  it("o arquivo do repositório é válido e cada página ganha no máximo o limite", () => {
    const base = [
      { q: "Pergunta própria da página sobre outro assunto qualquer?", a: "Resposta." },
    ];
    for (const destino of [
      "/primeira-consulta",
      "/valores",
      "/urgencia-odontologica",
      "/medo-de-dentista",
      "/tratamentos/implante",
    ]) {
      const todas = comFaqsAprovadas(destino, base, 4);
      expect(todas[0]).toBe(base[0]);
      expect(todas.length).toBeLessThanOrEqual(5);
      // Nenhuma resposta leva rota entre parênteses nem fica vazia.
      for (const f of todas.slice(1)) {
        expect(f.a).not.toMatch(/\(\//);
        expect(f.a.length).toBeGreaterThan(10);
      }
    }
  });

  it("não repete pergunta que a página já tem", () => {
    const todas = comFaqsAprovadas("/valores", [], 10);
    const segunda = comFaqsAprovadas("/valores", todas.slice(0, 1), 10);
    const repetidas = segunda.slice(1).filter((f) => parecidas(f.q, todas[0].q));
    expect(repetidas).toEqual([]);
  });

  it("compara perguntas por palavras e limpa a resposta", () => {
    expect(
      parecidas("O consultório aceita convênio?", "Consultório aceita convênio odontológico?"),
    ).toBe(true);
    expect(parecidas("Clareamento causa sensibilidade?", "Quanto tempo dura a avaliação?")).toBe(
      false,
    );
    expect(respostaCurta("Veja a rota em Como chegar (/contato#como-chegar).")).toBe(
      "Veja a rota em Como chegar.",
    );
  });
});

describe("reabrir exige nova aprovação", () => {
  it("item rejeitado depois de aprovado volta sem as aprovações", () => {
    const base = {
      id: "x",
      external_id: "FAQ-999",
      kind: "faq",
      title: "t",
      slug: null,
      cluster: null,
      macrozona: null,
      distrito: null,
      tratamento: null,
      risco_clinico: null,
      risco_publicitario: null,
      requires_clinical: true,
      facts_pending: false,
      current_version: 1,
      approved_clinical_version: 1,
      approved_editorial_version: 1,
      changes_requested_version: null,
      published_version: null,
      published_url: null,
      closed_status: "REJECTED",
      created_at: "",
      updated_at: "",
    } as Omit<EditorialItem, "status">;
    const item = { ...base, status: deriveStatus(base) } as EditorialItem;
    const r = applyAction(item, { type: "reopen", comment: "Oferta confirmada" }, "revisora", "h");
    expect(r.ok && r.transition.patch.status).toBe("NEEDS_CLINICAL_REVIEW");
    expect(r.ok && r.transition.patch.approved_editorial_version).toBeNull();
  });
});
