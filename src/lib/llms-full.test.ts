import { describe, expect, it } from "vitest";
import { GET } from "@/app/llms-full.txt/route";
import { GET as GET_RESUMO } from "@/app/llms.txt/route";
import { duvidas } from "./duvidas";
import { treatments } from "./treatments";

describe("/llms-full.txt", () => {
  it("traz todos os tratamentos e todas as respostas publicadas, com a resposta direta", async () => {
    const texto = await GET().text();
    for (const t of treatments) expect(texto).toContain(`### ${t.name}`);
    for (const d of duvidas) {
      expect(texto).toContain(`### ${d.conteudo.pergunta}`);
      expect(texto).toContain(d.conteudo.resposta_direta);
    }
  });

  it("não cita o que saiu do site nem termos vetados", async () => {
    const texto = await GET().text();
    // duas respostas aprovadas citam o implante só como informação geral (FAQ-196 e FAQ-274)
    expect(texto).not.toMatch(
      /tratamentos\/implante|### Implante|alug|sala reservada|indolor|sem dor|especialista/i,
    );
  });

  it("o /llms.txt aponta para a versão completa", async () => {
    expect(await GET_RESUMO().text()).toContain("/llms-full.txt");
  });
});
