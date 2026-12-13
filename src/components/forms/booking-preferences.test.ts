import { describe, expect, it } from "vitest";
import { bookingMessage, requestedService } from "./booking-preferences";

const services = { "limpeza-dental": "Limpeza dental", implante: "Implante dentário" };

describe("Preferências de agendamento", () => {
  it("mantém os links de campanha e aceita os links da galeria", () => {
    expect(
      requestedService(
        { search: "?tratamento=implante&utm_source=test", hash: "#formulario" },
        services,
      ),
    ).toBe("Implante dentário");
    expect(requestedService({ search: "", hash: "#interesse=limpeza-dental" }, services)).toBe(
      "Limpeza dental",
    );
    expect(requestedService({ search: "?interesse=implante", hash: "" }, services)).toBe(
      "Implante dentário",
    );
  });
  it("descarta valores que não constam do catálogo", () => {
    expect(
      requestedService({ search: "?tratamento=constructor", hash: "#interesse=nome" }, services),
    ).toBe("");
  });
  it("só inclui a data e o período quando escolhidos", () => {
    const full = bookingMessage("Limpeza dental", "2027-03-12", "Manhã");
    expect(full).toContain("limpeza dental");
    expect(full).toContain("12/03/2027");
    expect(full).toContain("manhã");
    expect(bookingMessage("Retorno", "", "Tanto faz")).not.toMatch(/período|preferência|Tanto faz/);
  });
});
