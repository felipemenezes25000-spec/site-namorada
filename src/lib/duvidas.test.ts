import { describe, expect, it } from "vitest";
import {
  destinoLabel,
  duvidasAprovadas,
  fontesPublicas,
  validateDuvidas,
  type DuvidaPublicada,
} from "./duvidas";
import { contentHash, normalizeContent } from "./editorial";

const conteudo = normalizeContent({
  pergunta: "Limpeza dental dói?",
  resposta_direta: "Em geral causa pouco desconforto.",
  resposta_completa: "Parágrafo um.\n\nParágrafo dois.",
  title_seo: "Limpeza dental dói? | Dra. Ana Beatriz",
  meta_description: "Como costuma ser a limpeza dental e o que fazer se você tem sensibilidade.",
  slug: "limpeza-dental-doi",
  destino_url: "/tratamentos/limpeza-dental",
  fontes: "",
  afirmacoes_a_confirmar: "",
});

function entrada(over: Partial<DuvidaPublicada> = {}): DuvidaPublicada {
  return {
    id: "FAQ-010",
    versao: 2,
    hash: contentHash(conteudo),
    cluster: "tratamento",
    tratamento: "limpeza-dental",
    requer_revisao_clinica: true,
    revisao_clinica: { nome: "Dra. Teste", registro: "CRO-SP 000", data: "2026-12-20" },
    revisao_editorial: { nome: "Dra. Teste", registro: "CRO-SP 000", data: "2026-12-20" },
    conteudo,
    ...over,
  };
}

describe("duvidas-publicadas.json", () => {
  it("o arquivo do repositório é válido (142 páginas; FAQ-318, FAQ-119, FAQ-161 e implante fora do ar)", () => {
    expect(duvidasAprovadas).toHaveLength(142);
    const fora = [
      "FAQ-318",
      "FAQ-119",
      "FAQ-161",
      ...Array.from({ length: 8 }, (_, i) => `FAQ-${165 + i}`),
    ];
    expect(duvidasAprovadas.some((d) => fora.includes(d.id))).toBe(false);
    expect(duvidasAprovadas.some((d) => d.tratamento === "implante")).toBe(false);
    // a Dra. Ana não faz implantes: nenhuma resposta publicada fala de implante
    expect(duvidasAprovadas.some((d) => /implant/i.test(JSON.stringify(d.conteudo)))).toBe(false);
    expect(
      duvidasAprovadas.some((d) => d.conteudo.destino_url.startsWith("/tratamentos/implante")),
    ).toBe(false);
  });

  it("aceita entrada aprovada e íntegra", () => {
    expect(validateDuvidas([entrada()])).toHaveLength(1);
  });

  it("recusa texto alterado depois da aprovação", () => {
    const alterada = entrada({ conteudo: { ...conteudo, resposta_direta: "Outro texto." } });
    expect(() => validateDuvidas([alterada])).toThrow(/hash aprovado/);
  });

  it("recusa sem aprovação clínica quando exigida (e sem registro profissional)", () => {
    expect(() => validateDuvidas([entrada({ revisao_clinica: null })])).toThrow(
      /aprovação clínica/,
    );
    expect(() =>
      validateDuvidas([
        entrada({ revisao_clinica: { nome: "Alguém", registro: null, data: "2026-12-20" } }),
      ]),
    ).toThrow(/aprovação clínica/);
  });

  it("recusa slug repetido, destino inexistente e title longo", () => {
    expect(() => validateDuvidas([entrada(), entrada({ id: "FAQ-011" })])).toThrow(/slug repetido/);
    const c2 = { ...conteudo, destino_url: "/nao-existe" };
    expect(() => validateDuvidas([entrada({ conteudo: c2, hash: contentHash(c2) })])).toThrow(
      /destino_url/,
    );
    const c3 = { ...conteudo, title_seo: "x".repeat(61) };
    expect(() => validateDuvidas([entrada({ conteudo: c3, hash: contentHash(c3) })])).toThrow(
      /title_seo/,
    );
  });

  it("fontes públicas: só URLs conferidas; notas internas ficam de fora", () => {
    const f = fontesPublicas(
      "Site: src/lib/treatments.ts | Externa (aberta e confirmada): https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-bucal ; https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-bucal | Demais: fonte a definir na revisão",
    );
    expect(f).toEqual([
      {
        href: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-bucal",
        label: "Ministério da Saúde: Saúde Bucal (Saúde de A a Z)",
      },
    ]);
    expect(fontesPublicas("fonte a definir na revisão")).toEqual([]);
  });

  it("conhece as páginas de destino do site", () => {
    expect(destinoLabel("/tratamentos/clareamento-dental")).toBe("Clareamento dental");
    expect(destinoLabel("/contato#como-chegar")).toBe("Contato e localização");
    expect(destinoLabel("/tratamentos/ortodontia")).toBeNull();
  });
});

describe("fontes das dúvidas (aprovadas em 13/12/2026)", () => {
  it("toda fonte externa publicada tem nome legível e endereço https", async () => {
    const { duvidas: lista, fontesPublicas } = await import("./duvidas");
    const { TITULO_DA_FONTE } = await import("./fontes-titulos");
    const urls = lista.flatMap((d) => fontesPublicas(d.conteudo.fontes).map((f) => f.href));
    expect(urls.length).toBeGreaterThan(100);
    for (const u of urls) {
      expect(u.startsWith("https://")).toBe(true);
      expect(TITULO_DA_FONTE[u], u).toBeTruthy();
    }
  });

  it("nenhuma resposta publicada ficou com a fonte pendente quando há fonte aprovada", async () => {
    const { duvidasAprovadas: lista } = await import("./duvidas");
    const comFonte = lista.filter((d) => /https:\/\//.test(d.conteudo.fontes));
    expect(comFonte.length).toBe(34 + 63);
    for (const d of comFonte) {
      expect(d.conteudo.fontes).not.toContain("Externa: fonte a definir na revisão");
    }
    // Lotes com versão nova: fontes aprovadas (13/12), fatos confirmados e notas retiradas (14/12) e
    // voz direta (28/12), que manteve as fontes e os fatos dos lotes anteriores.
    const lote = (data: string) =>
      lista.filter((d) => d.versao >= 2 && d.revisao_editorial.data === data);
    expect(lote("2026-12-13")).toHaveLength(15);
    expect(lote("2026-12-14")).toHaveLength(6);
    expect(lote("2026-12-28")).toHaveLength(99);
    const publicado = JSON.stringify(lista.map((d) => d.conteudo.resposta_completa));
    expect(publicado).not.toMatch(
      /em validação|a confirmar\.|na revisão|revisão jurídica|comprovação documental|esta resposta será|dependem? de confirmação|em confirmação com|ainda não divulg|o site (da Dra|não|diz|cita|informa)|no site da Dra/i,
    );
    // a norma revogada (Portaria SVS/MS 453/1998) não é citada
    expect(lista.some((d) => /Portaria-SVS-MS|portaria-453/i.test(d.conteudo.fontes))).toBe(false);
  });
});
