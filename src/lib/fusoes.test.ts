import { describe, expect, it } from "vitest";
import publicadas from "@/content/duvidas-publicadas.json";
import sitemap from "@/app/sitemap";
import { duvidaIndexavel, duvidas, duvidasAprovadas, getDuvida } from "./duvidas";
import { DUVIDAS_FUNDIDAS, fusoes } from "./fusoes";

const todos = new Set((publicadas as { conteudo: { slug: string } }[]).map((d) => d.conteudo.slug));

describe("respostas juntadas às páginas de destino", () => {
  it("só absorve resposta aprovada, uma vez cada", () => {
    const lista = Object.values(fusoes).flatMap((f) => f.absorvidas);
    expect(new Set(lista).size).toBe(lista.length);
    for (const slug of lista) expect(todos.has(slug), slug).toBe(true);
  });

  it("as absorvidas saem de /duvidas e o destino está no sitemap", () => {
    for (const d of duvidas) expect(DUVIDAS_FUNDIDAS.has(d.conteudo.slug)).toBe(false);
    const caminhos = new Set(sitemap().map((e) => new URL(e.url).pathname));
    for (const destino of Object.keys(fusoes)) expect(caminhos.has(destino), destino).toBe(true);
  });

  it("o guia citado num bloco continua no ar e no índice", () => {
    const guias = Object.values(fusoes).flatMap((f) => f.blocos.flatMap((b) => b.guia ?? []));
    expect(guias.length).toBeGreaterThan(0);
    for (const slug of guias) {
      const guia = getDuvida(slug);
      expect(guia, slug).toBeDefined();
      expect(duvidaIndexavel(guia!), slug).toBe(true);
    }
  });

  it("não absorve resposta que está no índice do Google", () => {
    for (const d of duvidasAprovadas.filter(duvidaIndexavel))
      expect(DUVIDAS_FUNDIDAS.has(d.conteudo.slug), d.id).toBe(false);
  });

  it("nenhum texto juntado carrega anotação interna de revisão", () => {
    const texto = Object.values(fusoes)
      .flatMap((f) => f.blocos.flatMap((b) => b.paragrafos))
      .join(" ");
    expect(texto).not.toMatch(/em validação|a confirmar|rascunho|no site/i);
  });
});
