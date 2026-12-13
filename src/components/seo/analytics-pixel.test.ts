import { describe, expect, it } from "vitest";
import { pixelPermitido } from "./analytics";

describe("Pixel da Meta fora das páginas de saúde (LGPD)", () => {
  it("não carrega onde o endereço revela interesse de saúde", () => {
    for (const p of [
      "/tratamentos/clareamento-dental",
      "/duvidas/o-clareamento-deixa-os-dentes-sensiveis",
      "/medo-de-dentista",
      "/urgencia-odontologica",
    ])
      expect(pixelPermitido(p)).toBe(false);
  });
  it("carrega nas páginas institucionais", () => {
    for (const p of ["/", "/contato", "/agendamento", "/sobre", "/tratamentos", "/duvidas"])
      expect(pixelPermitido(p)).toBe(true);
  });
});
