import { describe, expect, it } from "vitest";
import {
  applyAction,
  availableActions,
  contentHash,
  deriveStatus,
  diffWords,
  fromCsvParagraphs,
  isValidSlug,
  normalizeContent,
  parseCorpo,
  type EditorialItem,
} from "./editorial";

const CONTEUDO = normalizeContent({
  pergunta: "O clareamento deixa os dentes sensíveis?",
  resposta_direta: "Pode deixar, por alguns dias.",
  resposta_completa: "Primeiro parágrafo.\n\n## Por quê: Segundo parágrafo.",
  title_seo: "Clareamento e sensibilidade | Dra. Ana Beatriz",
  meta_description:
    "Entenda por que o clareamento pode causar sensibilidade e como ela é acompanhada.",
  slug: "clareamento-deixa-dentes-sensiveis",
  destino_url: "/tratamentos/clareamento-dental",
  fontes: "fonte a definir na revisão",
  afirmacoes_a_confirmar: "",
});
const HASH = contentHash(CONTEUDO);

function item(over: Partial<EditorialItem> = {}): EditorialItem {
  const base: EditorialItem = {
    id: "00000000-0000-0000-0000-000000000001",
    external_id: "FAQ-001",
    kind: "pagina_duvida",
    title: CONTEUDO.pergunta,
    slug: CONTEUDO.slug,
    cluster: "tratamento",
    macrozona: null,
    distrito: null,
    tratamento: "clareamento-dental",
    risco_clinico: "medio",
    risco_publicitario: "baixo",
    requires_clinical: true,
    facts_pending: false,
    status: "NEEDS_CLINICAL_REVIEW",
    current_version: 1,
    approved_clinical_version: null,
    approved_editorial_version: null,
    changes_requested_version: null,
    published_version: null,
    published_url: null,
    closed_status: null,
    created_at: "",
    updated_at: "",
  };
  const i = { ...base, ...over };
  return { ...i, status: deriveStatus(i) };
}

/** Aplica e devolve o item resultante (como o banco ficaria). */
function aplicar(
  i: EditorialItem,
  ...args: Parameters<typeof applyAction> extends [unknown, ...infer R] ? R : never
) {
  const r = applyAction(i, ...args);
  if (!r.ok) throw new Error(r.error);
  return { ...i, ...r.transition.patch } as EditorialItem;
}

describe("hash do conteúdo", () => {
  it("é estável e ignora espaços nas pontas e \\r\\n", () => {
    const outro = {
      ...CONTEUDO,
      pergunta: `  ${CONTEUDO.pergunta}  `,
      resposta_completa: CONTEUDO.resposta_completa.replace(/\n/g, "\r\n"),
    };
    expect(contentHash(outro)).toBe(HASH);
    expect(HASH).toMatch(/^[0-9a-f]{64}$/);
  });
  it("muda com qualquer alteração de texto", () => {
    expect(contentHash({ ...CONTEUDO, fontes: "outra" })).not.toBe(HASH);
  });
});

describe("estado derivado", () => {
  it("segue a ordem: fatos → clínica → editorial → liberado", () => {
    expect(item({ facts_pending: true }).status).toBe("NEEDS_FACT_CHECK");
    expect(item().status).toBe("NEEDS_CLINICAL_REVIEW");
    expect(item({ approved_clinical_version: 1 }).status).toBe("APPROVED_CLINICAL");
    expect(item({ approved_editorial_version: 1 }).status).toBe("APPROVED_EDITORIAL");
    expect(item({ approved_clinical_version: 1, approved_editorial_version: 1 }).status).toBe(
      "APPROVED_TO_PUBLISH",
    );
    expect(item({ requires_clinical: false }).status).toBe("NEEDS_EDITORIAL_REVIEW");
    expect(item({ requires_clinical: false, approved_editorial_version: 1 }).status).toBe(
      "APPROVED_TO_PUBLISH",
    );
  });
  it("aprovação de versão antiga não vale para a atual", () => {
    expect(
      item({ current_version: 2, approved_clinical_version: 1, approved_editorial_version: 1 })
        .status,
    ).toBe("NEEDS_CLINICAL_REVIEW");
  });
});

describe("permissões", () => {
  it("a equipe não aprova nada", () => {
    for (const type of ["approve_clinical", "approve_editorial", "reject", "reopen"] as const) {
      const r = applyAction(item(), { type, comment: "ok, conferido" }, "equipe", HASH);
      expect(r).toEqual({ ok: false, error: "forbidden" });
    }
  });
  it("os botões da equipe não incluem aprovação", () => {
    expect(availableActions(item(), "equipe")).not.toContain("approve_clinical");
    expect(availableActions(item(), "revisora")).toContain("approve_clinical");
  });
});

describe("fluxo completo", () => {
  it("confirmar fatos, aprovar clínica e editorial, publicar", () => {
    let i = item({ facts_pending: true });
    expect(applyAction(i, { type: "approve_clinical" }, "revisora", HASH)).toEqual({
      ok: false,
      error: "facts_pending",
    });
    i = aplicar(
      i,
      { type: "confirm_facts", comment: "Dra. Ana confirmou por mensagem em 12/12" },
      "equipe",
      HASH,
    );
    expect(i.status).toBe("NEEDS_CLINICAL_REVIEW");
    i = aplicar(i, { type: "approve_clinical" }, "revisora", HASH);
    expect(i.status).toBe("APPROVED_CLINICAL");
    expect(applyAction(i, { type: "approve_clinical" }, "revisora", HASH)).toEqual({
      ok: false,
      error: "already_approved",
    });
    i = aplicar(i, { type: "approve_editorial" }, "revisora", HASH);
    expect(i.status).toBe("APPROVED_TO_PUBLISH");
    expect(
      applyAction(i, { type: "mark_published", url: "http://outro.site/x" }, "equipe", HASH),
    ).toEqual({ ok: false, error: "invalid_url" });
    expect(
      applyAction(
        i,
        {
          type: "mark_published",
          url: "https://www.draanabeatrizodonto.com.br/duvidas/outro-slug",
        },
        "equipe",
        HASH,
      ),
    ).toEqual({ ok: false, error: "invalid_url" });
    i = aplicar(
      i,
      {
        type: "mark_published",
        url: "https://www.draanabeatrizodonto.com.br/duvidas/clareamento-deixa-dentes-sensiveis",
      },
      "equipe",
      HASH,
    );
    expect(i.status).toBe("PUBLISHED");
    expect(i.published_version).toBe(1);
  });

  it("editar depois de aprovado cria versão nova e invalida as aprovações", () => {
    const aprovado = item({ approved_clinical_version: 1, approved_editorial_version: 1 });
    const r = applyAction(
      aprovado,
      { type: "edit", content: { ...CONTEUDO, resposta_direta: "Texto novo." }, note: "ajuste" },
      "equipe",
      HASH,
    );
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.transition.newVersion?.version).toBe(2);
    expect(r.transition.patch.current_version).toBe(2);
    expect(r.transition.patch.status).toBe("NEEDS_CLINICAL_REVIEW");
    expect(r.transition.event).toMatchObject({
      action: "edit",
      version: 2,
      from_status: "APPROVED_TO_PUBLISH",
    });
  });

  it("edição sem mudança é recusada", () => {
    expect(
      applyAction(item(), { type: "edit", content: CONTEUDO, note: "" }, "equipe", HASH),
    ).toEqual({
      ok: false,
      error: "no_change",
    });
  });

  it("pedido de alterações bloqueia aprovação até a próxima versão", () => {
    let i = aplicar(
      item(),
      { type: "request_changes", comment: "Trocar o segundo parágrafo" },
      "revisora",
      HASH,
    );
    expect(i.status).toBe("CHANGES_REQUESTED");
    expect(applyAction(i, { type: "approve_clinical" }, "revisora", HASH)).toEqual({
      ok: false,
      error: "changes_requested",
    });
    i = aplicar(
      i,
      { type: "edit", content: { ...CONTEUDO, resposta_direta: "Novo." }, note: "pedido atendido" },
      "equipe",
      HASH,
    );
    expect(i.status).toBe("NEEDS_CLINICAL_REVIEW");
  });

  it("rejeitar exige motivo; item fechado só reabre", () => {
    expect(applyAction(item(), { type: "reject", comment: "" }, "revisora", HASH)).toEqual({
      ok: false,
      error: "comment_required",
    });
    const fechado = aplicar(
      item(),
      { type: "reject", comment: "Fora da oferta" },
      "revisora",
      HASH,
    );
    expect(fechado.status).toBe("REJECTED");
    expect(applyAction(fechado, { type: "approve_editorial" }, "revisora", HASH)).toEqual({
      ok: false,
      error: "closed",
    });
    expect(availableActions(fechado, "revisora")).toEqual(["reopen"]);
    expect(
      aplicar(fechado, { type: "reopen", comment: "Oferta confirmada" }, "revisora", HASH).status,
    ).toBe("NEEDS_CLINICAL_REVIEW");
  });

  it("só item liberado pode ser marcado como publicado", () => {
    expect(
      applyAction(
        item(),
        { type: "mark_published", url: "https://www.draanabeatrizodonto.com.br/duvidas/x" },
        "equipe",
        HASH,
      ),
    ).toEqual({ ok: false, error: "not_approved" });
  });
});

describe("texto", () => {
  it("converte o separador do CSV e lê subtítulos", () => {
    const t = fromCsvParagraphs("Um. ¶ ## Cuidados: dois. ¶  ");
    expect(t).toBe("Um.\n\n## Cuidados: dois.");
    expect(parseCorpo(t)).toEqual([
      { titulo: null, texto: "Um." },
      { titulo: "Cuidados", texto: "Dois." },
    ]);
  });
  it("compara palavras", () => {
    expect(diffWords("a b c", "a x c")).toEqual([
      { type: "same", text: "a " },
      { type: "del", text: "b" },
      { type: "add", text: "x" },
      { type: "same", text: " c" },
    ]);
  });
  it("valida slug", () => {
    expect(isValidSlug("clareamento-deixa-dentes-sensiveis")).toBe(true);
    expect(isValidSlug("Clareamento")).toBe(false);
    expect(isValidSlug("com--dois")).toBe(false);
    expect(isValidSlug("a".repeat(61))).toBe(false);
  });
});
