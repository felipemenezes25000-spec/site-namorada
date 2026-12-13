"use client";

import { useActionState } from "react";
import {
  editorialAction,
  editorialComment,
  editorialImport,
  type EditorialFormState,
} from "@/app/admin/conteudo/actions";
import type { DraftContent, EditorialActionType } from "@/lib/editorial";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-painel-tinta/20 bg-white px-3 py-2 text-base text-tinta focus:outline-none focus-visible:ring-2 focus-visible:ring-painel-ouro/70";
const btn =
  "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition disabled:opacity-60";
const btnPrim = cn(btn, "bg-verde text-osso hover:bg-verde-escuro");
const btnSec = cn(btn, "text-verde ring-1 ring-inset ring-painel-verde/30 hover:bg-verde/[0.05]");

function Aviso({ state }: { state: EditorialFormState }) {
  if (state.error)
    return (
      <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
        {state.error}
      </p>
    );
  if (state.message)
    return (
      <p role="status" className="mt-3 rounded-lg bg-verde/[0.07] px-3 py-2 text-sm text-verde">
        {state.message}
      </p>
    );
  return null;
}

/** Importação dos rascunhos do repositório (idempotente). */
export function EditorialImportButton({ disabled }: { disabled?: boolean }) {
  const [state, action, pending] = useActionState<EditorialFormState, FormData>(
    editorialImport,
    {},
  );
  return (
    <form action={action}>
      <button className={btnSec} disabled={disabled || pending} aria-busy={pending || undefined}>
        {pending ? "Importando…" : "Importar rascunhos do repositório"}
      </button>
      <Aviso state={state} />
    </form>
  );
}

const LABEL: Record<EditorialActionType, string> = {
  edit: "Salvar nova versão",
  confirm_facts: "Confirmar fatos",
  approve_clinical: "Aprovar revisão clínica",
  approve_editorial: "Aprovar revisão editorial",
  request_changes: "Solicitar alterações",
  reject: "Rejeitar",
  archive: "Arquivar",
  reopen: "Reabrir",
  mark_published: "Registrar publicação",
};

const PEDE_COMENTARIO: Partial<Record<EditorialActionType, string>> = {
  confirm_facts: "Como os fatos foram confirmados (quem confirmou, com que fonte)",
  request_changes: "O que precisa mudar",
  reject: "Motivo da rejeição",
  reopen: "Por que reabrir",
};

/** Um botão de decisão (aprovar, pedir alterações…), com o campo de comentário quando exigido. */
export function EditorialDecision({
  id,
  version,
  action,
  disabled,
  defaultUrl,
}: {
  id: string;
  version: number;
  action: Exclude<EditorialActionType, "edit">;
  disabled?: boolean;
  defaultUrl?: string;
}) {
  const [state, run, pending] = useActionState<EditorialFormState, FormData>(editorialAction, {});
  const comentario = PEDE_COMENTARIO[action];
  const destrutiva = action === "reject" || action === "archive";
  return (
    <form action={run} className="rounded-2xl border border-painel-tinta/10 bg-white p-4">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="action" value={action} />
      <input type="hidden" name="expected_version" value={version} />
      {comentario ? (
        <label className="mb-3 block text-sm font-semibold text-verde">
          {comentario}
          <textarea name="comment" required minLength={3} rows={2} className={cn(field, "mt-1")} />
        </label>
      ) : action === "mark_published" ? (
        <label className="mb-3 block text-sm font-semibold text-verde">
          URL publicada (depois do deploy)
          <input
            name="url"
            type="url"
            required
            defaultValue={defaultUrl}
            className={cn(field, "mt-1")}
          />
        </label>
      ) : (
        <label className="mb-3 block text-sm font-semibold text-verde">
          Comentário (opcional)
          <textarea name="comment" rows={1} className={cn(field, "mt-1")} />
        </label>
      )}
      <button
        className={destrutiva ? btnSec : btnPrim}
        disabled={disabled || pending}
        aria-busy={pending || undefined}
      >
        {pending ? "Gravando…" : LABEL[action]}
      </button>
      <Aviso state={state} />
    </form>
  );
}

/** Edição do texto: sempre cria uma versão nova e invalida as aprovações anteriores. */
export function EditorialEditForm({
  id,
  version,
  content,
  disabled,
}: {
  id: string;
  version: number;
  content: DraftContent;
  disabled?: boolean;
}) {
  const [state, run, pending] = useActionState<EditorialFormState, FormData>(editorialAction, {});
  const campo = (name: keyof DraftContent, label: string, rows: number, ajuda?: string) => (
    <label className="block text-sm font-semibold text-verde">
      {label}
      {ajuda ? (
        <span className="block text-xs font-normal text-painel-tinta/70">{ajuda}</span>
      ) : null}
      <textarea
        name={name}
        rows={rows}
        defaultValue={content[name]}
        className={cn(field, "mt-1")}
      />
    </label>
  );
  return (
    <form action={run} className="grid gap-4">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="action" value="edit" />
      <input type="hidden" name="expected_version" value={version} />
      {campo("pergunta", "Pergunta (H1)", 2)}
      {campo("resposta_direta", "Resposta direta", 3, "2 a 4 frases; abre a página.")}
      {campo(
        "resposta_completa",
        "Resposta completa",
        12,
        "Parágrafos separados por linha em branco. Subtítulo opcional: comece o parágrafo com “## Subtítulo: ”.",
      )}
      {campo("title_seo", "Title (até 60 caracteres)", 1)}
      {campo("meta_description", "Meta description (até 155 caracteres)", 2)}
      {campo(
        "destino_url",
        "Página principal do assunto (ex.: /tratamentos/clareamento-dental)",
        1,
      )}
      {campo("fontes", "Fontes", 3, "Uma por linha ou separadas por “ | ”.")}
      {campo("afirmacoes_a_confirmar", "Afirmações a confirmar", 3)}
      <label className="block text-sm font-semibold text-verde">
        Nota da alteração
        <input name="note" className={cn(field, "mt-1")} placeholder="O que mudou e por quê" />
      </label>
      <div>
        <button className={btnPrim} disabled={disabled || pending} aria-busy={pending || undefined}>
          {pending ? "Salvando…" : "Salvar nova versão"}
        </button>
        <Aviso state={state} />
      </div>
    </form>
  );
}

/** Comentário geral ou sobre um trecho (cole o trecho no primeiro campo). */
export function EditorialCommentForm({ id, disabled }: { id: string; disabled?: boolean }) {
  const [state, run, pending] = useActionState<EditorialFormState, FormData>(editorialComment, {});
  return (
    <form action={run} className="grid gap-3">
      <input type="hidden" name="id" value={id} />
      <label className="block text-sm font-semibold text-verde">
        Trecho comentado (opcional)
        <textarea
          name="quote"
          rows={2}
          className={cn(field, "mt-1")}
          placeholder="Cole aqui o trecho"
        />
      </label>
      <label className="block text-sm font-semibold text-verde">
        Comentário
        <textarea name="body" required rows={3} className={cn(field, "mt-1")} />
      </label>
      <div>
        <button className={btnSec} disabled={disabled || pending} aria-busy={pending || undefined}>
          {pending ? "Enviando…" : "Comentar"}
        </button>
        <Aviso state={state} />
      </div>
    </form>
  );
}
