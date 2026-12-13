/**
 * Papéis do painel: senha da equipe e senha da revisora geram sessões distintas; a revisora só
 * existe com senha própria forte, nome e registro; trocar a senha de um papel derruba só as sessões dele.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => undefined }) }));

const { createToken, passwordRole, reviewerConfigured, roleActor, tokenRole, verifyToken } =
  await import("./admin-auth");

const EQUIPE = "senha-da-equipe-123";
const REVISORA = "senha-da-revisora-456";

beforeEach(() => {
  process.env.ADMIN_PASSWORD = EQUIPE;
  process.env.ADMIN_SESSION_SECRET = "segredo-de-sessao-de-teste-com-32-caracteres!";
  process.env.REVISORA_PASSWORD = REVISORA;
  process.env.REVISORA_NOME = "Dra. Teste";
  process.env.REVISORA_REGISTRO = "CRO-SP 000000";
});

describe("papéis", () => {
  it("cada senha entra no seu papel", () => {
    expect(passwordRole(EQUIPE)).toBe("equipe");
    expect(passwordRole(REVISORA)).toBe("revisora");
    expect(passwordRole("outra-coisa-qualquer")).toBeNull();
    expect(passwordRole("")).toBeNull();
  });

  it("o token guarda o papel e não aceita troca de papel", () => {
    const t = createToken("revisora");
    expect(tokenRole(t)).toBe("revisora");
    const [exp, , sig] = t.split(".");
    expect(tokenRole(`${exp}.equipe.${sig}`)).toBeNull();
    expect(verifyToken(createToken())).toBe(true);
    expect(tokenRole(createToken())).toBe("equipe");
  });

  it("revisora sem registro, com senha fraca ou igual à da equipe fica desligada", () => {
    const t = createToken("revisora");
    process.env.REVISORA_REGISTRO = "";
    expect(reviewerConfigured()).toBe(false);
    expect(tokenRole(t)).toBeNull();
    expect(passwordRole(REVISORA)).toBeNull();
    process.env.REVISORA_REGISTRO = "CRO-SP 000000";
    process.env.REVISORA_PASSWORD = "curta";
    expect(reviewerConfigured()).toBe(false);
    process.env.REVISORA_PASSWORD = EQUIPE;
    expect(reviewerConfigured()).toBe(false);
    expect(passwordRole(EQUIPE)).toBe("equipe");
  });

  it("trocar a senha da revisora derruba só a sessão dela", () => {
    const rev = createToken("revisora");
    const eq = createToken("equipe");
    process.env.REVISORA_PASSWORD = "nova-senha-da-revisora";
    expect(tokenRole(rev)).toBeNull();
    expect(tokenRole(eq)).toBe("equipe");
  });

  it("o nome e o registro da revisora vão para a auditoria", () => {
    expect(roleActor("revisora")).toEqual({ name: "Dra. Teste", registro: "CRO-SP 000000" });
    expect(roleActor("equipe").registro).toBeNull();
  });
});
