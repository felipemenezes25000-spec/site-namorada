import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { duvidaIndexavel, duvidas } from "./duvidas";

// A meta robots de cada página é conferida no HTML gerado (o Vitest do projeto não compila JSX).
describe("indexação das dúvidas", () => {
  const indexaveis = duvidas.filter(duvidaIndexavel);

  it("mantém 8 indexáveis e tira as demais do índice", () => {
    expect(indexaveis).toHaveLength(8);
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
});
