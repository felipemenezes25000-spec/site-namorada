import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import {
  duvidaIndexavel,
  duvidas,
  getDuvida,
  grupoDe,
  grupoId,
  linksDuvidas,
  relacionadas,
} from "./duvidas";
import { treatments } from "./treatments";

// A meta robots de cada página é conferida no HTML gerado (o Vitest do projeto não compila JSX).
describe("indexação das dúvidas", () => {
  const indexaveis = duvidas.filter(duvidaIndexavel);

  it("mantém 21 indexáveis (8 escolhidas em 14/12 e 13 com demanda medida) e tira as demais do índice", () => {
    expect(indexaveis).toHaveLength(21);
    expect(duvidas.length - indexaveis.length).toBeGreaterThan(0);
  });

  it("o sitemap lista só as indexáveis e o índice de dúvidas", () => {
    const caminhos = sitemap()
      .map((e) => new URL(e.url).pathname)
      .filter((p) => p.startsWith("/duvidas"));
    expect(caminhos.sort()).toEqual(
      ["/duvidas", ...indexaveis.map((d) => `/duvidas/${d.conteudo.slug}`)].sort(),
    );
  });

  it("até as respostas antigas recomendam apenas guias indexáveis, sem repetir a própria página", () => {
    for (const d of duvidas) {
      const ids = relacionadas(d).map((outra) => outra.id);
      expect(ids, d.id).not.toContain(d.id);
      expect(new Set(ids).size, d.id).toBe(ids.length);
      expect(
        ids.every((id) => indexaveis.some((guia) => guia.id === id)),
        d.id,
      ).toBe(true);
    }
  });

  it("relaciona as duas situações de sangramento e não mistura cirurgia com outros temas", () => {
    const leituras = (id: string) =>
      relacionadas(duvidas.find((d) => d.id === id)!).map((d) => d.id);
    expect(leituras("FAQ-118")).toContain("FAQ-249");
    expect(leituras("FAQ-249")).toContain("FAQ-118");
    expect(leituras("FAQ-137")).toContain("FAQ-305");
    expect(leituras("FAQ-305")).not.toContain("FAQ-306");
    // o inchaço e a radiografia do siso são do mesmo tratamento; nada de outros temas
    expect(leituras("FAQ-151")).toEqual(["FAQ-153", "FAQ-156"]);
    expect(leituras("FAQ-156")).toEqual(["FAQ-153"]);
  });

  it("a seleção de cada tratamento preserva o atalho para seu próprio assunto", () => {
    const porTratamento: Record<string, string[]> = {
      "avaliacao-odontologica": ["FAQ-305"],
      "clareamento-dental": ["FAQ-145", "FAQ-147", "FAQ-305"],
      "limpeza-dental": ["FAQ-306", "FAQ-118"],
      prevencao: ["FAQ-118", "FAQ-306"],
      restauracoes: ["FAQ-125", "FAQ-131", "FAQ-305"],
      "cirurgia-oral": ["FAQ-153", "FAQ-156"],
      "cirurgia-buco-maxilo-facial": ["FAQ-178", "FAQ-181"],
    };
    for (const t of treatments) {
      const links = linksDuvidas({ tratamento: t.slug }, t.name);
      const grupo = duvidas.find((d) => d.cluster === "tratamento" && d.tratamento === t.slug);
      // as respostas da avaliação foram juntadas à própria página: sobra o índice geral
      expect(links?.verTodas).toBe(grupo ? `/duvidas#${grupoId(grupoDe(grupo))}` : "/duvidas");
      expect(links?.itens.map((item) => getDuvida(item.slug)?.id)).toEqual(porTratamento[t.slug]);
    }
  });

  it("indica guias do tema nas páginas de apoio e mantém o índice quando faltam guias", () => {
    const porAssunto = (cluster: string) =>
      linksDuvidas({ clusters: [cluster] }, cluster)?.itens.map((item) => getDuvida(item.slug)?.id);
    expect(porAssunto("urgencia")).toEqual(["FAQ-242", "FAQ-244", "FAQ-246", "FAQ-249"]);
    expect(porAssunto("medo")).toEqual(["FAQ-217", "FAQ-219", "FAQ-222", "FAQ-231"]);
    expect(porAssunto("confianca")).toEqual(["FAQ-257"]);
    expect(porAssunto("primeira_consulta")).toEqual(["FAQ-196"]);
    expect(porAssunto("particular_pagamento")).toEqual([]);
  });
});
