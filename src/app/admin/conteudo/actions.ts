"use server";

/**
 * Ações da central editorial (/admin/conteudo). Toda ação confere a sessão e o papel no servidor,
 * valida a entrada, aplica a regra pura (lib/editorial) sobre o estado atual lido do banco e grava
 * numa transação (editorial_commit). Server Actions do Next já recusam chamadas de outra origem.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { currentRole, roleActor } from "@/lib/admin-auth";
import {
  applyAction,
  transitionErrorMessages,
  type EditorialAction,
  type EditorialActionType,
} from "@/lib/editorial";
import {
  addComment,
  commitTransition,
  getBundle,
  importSeeds,
  editorialSource,
} from "@/lib/editorial-store";
import { loadFaqSeeds } from "@/lib/editorial-source";
import { destinoLabel } from "@/lib/duvidas";

export type EditorialFormState = { ok?: boolean; message?: string; error?: string };

const texto = (max: number) => z.string().max(max).default("");

const ContentSchema = z.object({
  pergunta: z.string().trim().min(5).max(300),
  resposta_direta: z.string().trim().min(10).max(1200),
  resposta_completa: z.string().trim().min(20).max(12000),
  // Mesmos limites do build (src/lib/duvidas.ts): um texto aprovado fora deles travaria a publicação.
  title_seo: texto(60),
  meta_description: texto(155),
  slug: texto(60),
  destino_url: texto(200),
  fontes: texto(3000),
  afirmacoes_a_confirmar: texto(3000),
});

const ACOES: readonly EditorialActionType[] = [
  "edit",
  "confirm_facts",
  "approve_clinical",
  "approve_editorial",
  "request_changes",
  "reject",
  "archive",
  "reopen",
  "mark_published",
];

const SUCESSO: Record<EditorialActionType, string> = {
  edit: "Nova versão salva. As aprovações anteriores deixaram de valer para este texto.",
  confirm_facts: "Fatos marcados como confirmados.",
  approve_clinical: "Revisão clínica aprovada e registrada.",
  approve_editorial: "Revisão editorial aprovada e registrada.",
  request_changes: "Pedido de alterações registrado.",
  reject: "Item rejeitado.",
  archive: "Item arquivado.",
  reopen: "Item reaberto.",
  mark_published: "Publicação registrada.",
};

function str(f: FormData, k: string): string {
  return String(f.get(k) ?? "");
}

function erroDeGravacao(error: "no_db" | "conflict" | "failed"): string {
  if (error === "no_db")
    return "Modo de demonstração: sem banco configurado, nada é gravado. Configure o Supabase e rode supabase/editorial.sql.";
  if (error === "conflict")
    return "Outra pessoa alterou este item agora. Recarregue a página e confira antes de repetir.";
  return "Não foi possível gravar. Nada foi alterado; tente de novo.";
}

export async function editorialAction(
  _prev: EditorialFormState,
  formData: FormData,
): Promise<EditorialFormState> {
  const role = await currentRole();
  if (!role) return { error: "Sua sessão expirou. Entre de novo para continuar." };
  const id = str(formData, "id");
  const tipo = str(formData, "action") as EditorialActionType;
  if (!ACOES.includes(tipo)) return { error: "Ação desconhecida." };

  const bundle = await getBundle(id);
  if (!bundle) return { error: "Item não encontrado." };
  const atual = bundle.versions.find((v) => v.version === bundle.item.current_version);
  if (!atual) return { error: "Versão atual não encontrada." };
  const esperada = Number(str(formData, "expected_version"));
  if (esperada !== bundle.item.current_version) return { error: erroDeGravacao("conflict") };

  let action: EditorialAction;
  const comment = str(formData, "comment").slice(0, 2000);
  if (tipo === "edit") {
    const parsed = ContentSchema.safeParse({
      pergunta: str(formData, "pergunta"),
      resposta_direta: str(formData, "resposta_direta"),
      resposta_completa: str(formData, "resposta_completa"),
      title_seo: str(formData, "title_seo"),
      meta_description: str(formData, "meta_description"),
      // O slug não muda pela edição: é o endereço proposto da página.
      slug: atual.content.slug,
      destino_url: str(formData, "destino_url"),
      fontes: str(formData, "fontes"),
      afirmacoes_a_confirmar: str(formData, "afirmacoes_a_confirmar"),
    });
    if (!parsed.success)
      return {
        error:
          "Revise os campos: pergunta, resposta direta e resposta completa são obrigatórias; title até 60 e description até 155 caracteres.",
      };
    if (parsed.data.destino_url && !destinoLabel(parsed.data.destino_url))
      return {
        error:
          "A página principal do assunto não existe no site. Use uma rota como /tratamentos/clareamento-dental.",
      };
    if (
      bundle.item.kind === "pagina_duvida" &&
      (!parsed.data.title_seo || !parsed.data.meta_description)
    )
      return { error: "Página de dúvida precisa de title e meta description." };
    action = { type: "edit", content: parsed.data, note: str(formData, "note").slice(0, 500) };
  } else if (tipo === "mark_published") {
    action = { type: "mark_published", url: str(formData, "url").slice(0, 300) };
  } else {
    action = { type: tipo, comment } as EditorialAction;
  }

  const r = applyAction(bundle.item, action, role, atual.content_hash);
  if (!r.ok) return { error: transitionErrorMessages[r.error] };
  const actor = { role, ...roleActor(role) };
  const w = await commitTransition(bundle.item, r.transition, actor);
  if (!w.ok) return { error: erroDeGravacao(w.error) };
  revalidatePath(`/admin/conteudo/${id}`);
  revalidatePath("/admin/conteudo");
  return { ok: true, message: SUCESSO[tipo] };
}

export async function editorialComment(
  _prev: EditorialFormState,
  formData: FormData,
): Promise<EditorialFormState> {
  const role = await currentRole();
  if (!role) return { error: "Sua sessão expirou. Entre de novo para continuar." };
  const body = str(formData, "body").trim();
  if (body.length < 2 || body.length > 4000)
    return { error: "Escreva o comentário (até 4.000 caracteres)." };
  const bundle = await getBundle(str(formData, "id"));
  if (!bundle) return { error: "Item não encontrado." };
  const w = await addComment(bundle.item, str(formData, "quote").trim().slice(0, 600), body, {
    role,
    ...roleActor(role),
  });
  if (!w.ok) return { error: erroDeGravacao(w.error) };
  revalidatePath(`/admin/conteudo/${bundle.item.id}`);
  return { ok: true, message: "Comentário registrado." };
}

/** Importa os rascunhos do CSV do repositório. Idempotente: o que já existe não é tocado. */
export async function editorialImport(): Promise<EditorialFormState> {
  const role = await currentRole();
  if (!role) return { error: "Sua sessão expirou. Entre de novo para continuar." };
  if (editorialSource() !== "db") return { error: erroDeGravacao("no_db") };
  const { seeds, errors } = await loadFaqSeeds();
  // Textos que entram já aprovados levam o nome e o CRO da revisora: só ela pode importá-los.
  if (role !== "revisora" && seeds.some((s) => s.approvals.length))
    return {
      error:
        "O arquivo traz textos já aprovados: a importação precisa ser feita com o login da revisora.",
    };
  const r = await importSeeds(seeds, { role, ...roleActor(role) });
  if (!r.ok) return { error: erroDeGravacao(r.error) };
  revalidatePath("/admin/conteudo");
  const avisos = errors.length ? ` ${errors.length} linha(s) inválida(s) ficaram de fora.` : "";
  return {
    ok: true,
    message: `${r.created} rascunho(s) novo(s) importado(s); ${seeds.length - r.created} já existiam e não foram alterados.${avisos}`,
  };
}
