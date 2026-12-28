import { describe, expect, it } from "vitest";
import { comFaqsAprovadas, faqsDoTratamento, parecidas, respostaCurta } from "./faqs-aprovadas";
import { applyAction, deriveStatus, type EditorialItem } from "./editorial";
import { duvidaIndexavel, duvidas } from "./duvidas";
import { treatments } from "./treatments";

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

  it("nenhuma resposta leva nota interna de revisão ao paciente", async () => {
    const { default: lista } = await import("../content/faqs-aprovadas.json");
    expect(JSON.stringify(lista.map((f) => f.conteudo.resposta_completa))).not.toMatch(
      /em validação|a confirmar\.|dependem? de confirmação|em confirmação com|ainda não divulg|o site (da Dra|não|diz|cita|informa)|no site da Dra/i,
    );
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

describe("respostas curtas incorporadas aos tratamentos", () => {
  it("mantém uma única orientação sobre a frequência de retorno em prevenção", () => {
    const t = treatments.find((item) => item.slug === "prevencao")!;
    const perguntas = faqsDoTratamento(t.slug, t.faqs);
    expect(
      perguntas.filter((f) => /frequência|quanto em quanto|retorno periódico/.test(f.q)),
    ).toHaveLength(1);
  });

  it("preserva as FAQs existentes e incorpora respostas únicas, revisadas e no destino certo", () => {
    const incorporadas = new Set<string>();
    for (const { slug, faqs } of treatments) {
      const destino = `/tratamentos/${slug}`;
      const anteriores = comFaqsAprovadas(destino, faqs, 3);
      const lista = faqsDoTratamento(slug, faqs);
      expect(lista.slice(0, anteriores.length)).toEqual(anteriores);
      expect(lista.length).toBeLessThanOrEqual(Math.min(8, anteriores.length + 2));
      for (const item of lista.slice(anteriores.length)) {
        const origem = duvidas.filter((d) => d.conteudo.pergunta === item.q);
        expect(origem).toHaveLength(1);
        const d = origem[0];
        expect(duvidaIndexavel(d)).toBe(false);
        expect(d.revisao_clinica?.registro).toBeTruthy();
        expect(d.tratamento).toBe(slug);
        expect(d.conteudo.destino_url).toBe(destino);
        expect(item.a).toBe(d.conteudo.resposta_direta);
        expect(lista.filter((f) => parecidas(f.q, item.q))).toHaveLength(1);
        expect(incorporadas.has(d.id)).toBe(false);
        incorporadas.add(d.id);
      }
    }
    expect(incorporadas).toEqual(
      new Set([
        "FAQ-103",
        "FAQ-107",
        "FAQ-138",
        "FAQ-129",
        "FAQ-132",
        "FAQ-117",
        "FAQ-120",
        "FAQ-179",
      ]),
    );
  });

  it("não repete uma pergunta já incluída no catálogo", () => {
    const d = duvidas.find((guia) => guia.id === "FAQ-138")!;
    const existente = { q: d.conteudo.pergunta, a: d.conteudo.resposta_direta };
    const lista = faqsDoTratamento("clareamento-dental", [existente]);
    expect(lista.filter((f) => f.q === existente.q)).toEqual([existente]);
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
