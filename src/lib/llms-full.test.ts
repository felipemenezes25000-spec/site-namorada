import { describe, expect, it } from "vitest";
import { GET } from "@/app/llms-full.txt/route";
import { GET as GET_RESUMO } from "@/app/llms.txt/route";
import { duvidaIndexavel, duvidas } from "./duvidas";
import { treatments } from "./treatments";

describe("/llms-full.txt", () => {
  it("traz os tratamentos e as respostas diretas dos guias selecionados pelo sitemap", async () => {
    const texto = await GET().text();
    const resumo = await GET_RESUMO().text();
    for (const t of treatments) expect(texto).toContain(`### ${t.name}`);
    const selecionadas = duvidas.filter(duvidaIndexavel);
    const caminhos = selecionadas.map((d) => `/duvidas/${d.conteudo.slug}`).sort();
    for (const arquivo of [texto, resumo]) {
      expect((arquivo.match(/\/duvidas\/[a-z0-9-]+/g) ?? []).sort()).toEqual(caminhos);
    }
    for (const d of selecionadas) {
      expect(texto).toContain(`### ${d.conteudo.pergunta}`);
      expect(texto).toContain(d.conteudo.resposta_direta);
    }
  });

  it("não cita o que saiu do site nem termos vetados", async () => {
    const texto = await GET().text();
    expect(texto).not.toMatch(/implante|alug|sala reservada|indolor|sem dor|especialista/i);
  });

  it("o /llms.txt aponta para a versão completa", async () => {
    expect(await GET_RESUMO().text()).toContain("/llms-full.txt");
  });
});
