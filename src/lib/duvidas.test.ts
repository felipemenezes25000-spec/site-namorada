import { describe, expect, it } from "vitest";
import {
  destinoLabel,
  duvidas,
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
    expect(duvidas).toHaveLength(142);
    const fora = [
      "FAQ-318",
      "FAQ-119",
      "FAQ-161",
      ...Array.from({ length: 8 }, (_, i) => `FAQ-${165 + i}`),
    ];
    expect(duvidas.some((d) => fora.includes(d.id))).toBe(false);
    expect(duvidas.some((d) => d.tratamento === "implante")).toBe(false);
    expect(duvidas.some((d) => d.conteudo.destino_url.startsWith("/tratamentos/implante"))).toBe(
      false,
    );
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
        label: "Governo Federal (gov.br): saude bucal",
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
