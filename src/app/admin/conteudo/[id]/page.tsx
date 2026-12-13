import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminStatus, currentRole } from "@/lib/admin-auth";
import {
  actionLabels,
  availableActions,
  diffWords,
  editorialKindLabels,
  type EditorialVersion,
} from "@/lib/editorial";
import { editorialSource, getBundle } from "@/lib/editorial-store";
import { formatDatePtBR } from "@/lib/content";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminShell } from "@/components/admin/admin-shell";
import { EditorialStatusBadge } from "@/components/admin/editorial-status-badge";
import {
  EditorialCommentForm,
  EditorialDecision,
  EditorialEditForm,
} from "@/components/admin/editorial-forms";
import { DuvidaArtigo } from "@/components/sections/duvida-artigo";
import { dataSP } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Revisão de conteúdo",
  description: "Área restrita da equipe.",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function quando(iso?: string): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
      timeZone: "America/Sao_Paulo",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

const CAMPOS: { key: keyof EditorialVersion["content"]; label: string }[] = [
  { key: "pergunta", label: "Pergunta" },
  { key: "resposta_direta", label: "Resposta direta" },
  { key: "resposta_completa", label: "Resposta completa" },
  { key: "title_seo", label: "Title" },
  { key: "meta_description", label: "Meta description" },
  { key: "fontes", label: "Fontes" },
  { key: "afirmacoes_a_confirmar", label: "Afirmações a confirmar" },
];

export default async function ConteudoItemPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ comparar?: string }>;
}) {
  const status = adminStatus();
  if (status !== "ok")
    return <AdminLogin status={status} detail={process.env.NODE_ENV !== "production"} />;
  const role = await currentRole();
  if (!role) return <AdminLogin status={status} />;

  const { id } = await params;
  const bundle = await getBundle(id);
  if (!bundle) notFound();
  const { item, versions, events, comments } = bundle;
  const atual = versions.find((v) => v.version === item.current_version) ?? versions.at(-1);
  if (!atual) notFound();
  const somenteLeitura = editorialSource() !== "db";
  const acoes = availableActions(item, role).filter((a) => a !== "edit");

  const sp = await searchParams;
  const compararCom = Number(sp.comparar);
  const anterior =
    versions.find((v) => v.version === compararCom && v.version !== atual.version) ??
    versions.filter((v) => v.version < atual.version).at(-1);

  const defaultUrl = item.slug
    ? `https://www.draanabeatrizodonto.com.br/duvidas/${item.slug}`
    : undefined;

  return (
    <AdminShell
      title={item.title}
      subtitle={
        <>
          {item.external_id} · {editorialKindLabels[item.kind]} · versão {item.current_version}
          {item.slug ? ` · /duvidas/${item.slug}` : ""}
        </>
      }
      role={role}
      active="conteudo"
    >
      <p className="mb-4">
        <Link href="/admin/conteudo" className="text-sm text-verde underline">
          Voltar à fila
        </Link>
      </p>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <EditorialStatusBadge status={item.status} />
        <span className="text-sm text-painel-tinta/80">
          {item.requires_clinical ? "Exige revisão clínica e editorial" : "Exige revisão editorial"}
          {item.risco_clinico ? ` · risco clínico ${item.risco_clinico}` : ""}
          {item.risco_publicitario ? ` · risco publicitário ${item.risco_publicitario}` : ""}
        </span>
        {item.published_url ? (
          <a href={item.published_url} className="text-sm text-verde underline">
            Publicado (versão {item.published_version})
          </a>
        ) : null}
      </div>

      {somenteLeitura ? (
        <p role="note" className="mb-6 rounded-2xl bg-painel-areia/60 px-4 py-3 text-sm text-tinta">
          <strong>Modo de demonstração (somente leitura):</strong> os botões aparecem para conferir
          o fluxo, mas nada é gravado sem o banco.
        </p>
      ) : null}

      {atual.content.afirmacoes_a_confirmar ? (
        <section
          aria-labelledby="fatos"
          className="mb-6 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4"
        >
          <h2 id="fatos" className="text-sm font-bold text-amber-900">
            Pontos a conferir antes de aprovar
          </h2>
          <p className="mt-1 whitespace-pre-line text-sm text-amber-950">
            {atual.content.afirmacoes_a_confirmar}
          </p>
        </section>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <section
            aria-labelledby="previa-titulo"
            className="overflow-hidden rounded-2xl ring-1 ring-inset ring-painel-tinta/15"
          >
            <h2 id="previa-titulo" className="bg-verde px-4 py-2 text-sm font-semibold text-osso">
              Prévia da página (rascunho, não publicada)
            </h2>
            <div className="bg-[var(--osso)]">
              <DuvidaArtigo conteudo={atual.content} cluster={item.cluster} previa />
            </div>
          </section>

          <section
            aria-labelledby="texto-titulo"
            className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-inset ring-painel-tinta/10"
          >
            <h2 id="texto-titulo" className="font-display text-xl text-verde">
              Texto completo (versão {atual.version})
            </h2>
            <dl className="mt-4 grid gap-4">
              {CAMPOS.map((c) => (
                <div key={c.key}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-painel-tinta/70">
                    {c.label}
                  </dt>
                  <dd className="mt-1 whitespace-pre-line text-sm text-tinta">
                    {atual.content[c.key] || "—"}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 font-mono text-xs text-painel-tinta/70">
              sha256 {atual.content_hash}
            </p>
          </section>

          {anterior ? (
            <section
              aria-labelledby="diff-titulo"
              className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-inset ring-painel-tinta/10"
            >
              <h2 id="diff-titulo" className="font-display text-xl text-verde">
                Comparação: versão {anterior.version} → {atual.version}
              </h2>
              <p className="mt-1 text-xs text-painel-tinta/70">
                <span className="bg-emerald-100 px-1">verde</span> entrou ·{" "}
                <span className="bg-red-100 px-1 line-through">vermelho</span> saiu
              </p>
              {CAMPOS.map((c) => {
                const partes = diffWords(anterior.content[c.key] ?? "", atual.content[c.key] ?? "");
                if (partes.every((p) => p.type === "same")) return null;
                return (
                  <div key={c.key} className="mt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-painel-tinta/70">
                      {c.label}
                    </h3>
                    <p className="mt-1 whitespace-pre-line text-sm">
                      {partes.map((p, i) =>
                        p.type === "same" ? (
                          <span key={i}>{p.text}</span>
                        ) : p.type === "add" ? (
                          <ins key={i} className="bg-emerald-100 no-underline">
                            {p.text}
                          </ins>
                        ) : (
                          <del key={i} className="bg-red-100">
                            {p.text}
                          </del>
                        ),
                      )}
                    </p>
                  </div>
                );
              })}
              {versions.length > 2 ? (
                <p className="mt-4 flex flex-wrap gap-3 text-sm">
                  Comparar com:
                  {versions
                    .filter((v) => v.version !== atual.version)
                    .map((v) => (
                      <Link
                        key={v.version}
                        href={`?comparar=${v.version}`}
                        className="text-verde underline"
                      >
                        v{v.version}
                      </Link>
                    ))}
                </p>
              ) : null}
            </section>
          ) : null}

          <details className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-inset ring-painel-tinta/10">
            <summary className="cursor-pointer font-display text-xl text-verde">
              Editar o texto
            </summary>
            <p className="mt-2 text-sm text-painel-tinta/80">
              Salvar cria a versão {atual.version + 1}. Qualquer mudança invalida as aprovações da
              versão anterior.
            </p>
            <div className="mt-4">
              <EditorialEditForm
                id={item.id}
                version={item.current_version}
                content={atual.content}
                disabled={somenteLeitura || Boolean(item.closed_status)}
              />
            </div>
          </details>
        </div>

        <aside className="grid content-start gap-4" aria-label="Decisões e histórico">
          <section aria-labelledby="decisoes" className="grid gap-3">
            <h2 id="decisoes" className="font-display text-xl text-verde">
              Decisões
            </h2>
            {acoes.length === 0 ? (
              <p className="text-sm text-painel-tinta/80">
                Nenhuma decisão disponível para o seu perfil neste estado.
              </p>
            ) : (
              acoes.map((a) => (
                <EditorialDecision
                  key={a}
                  id={item.id}
                  version={item.current_version}
                  action={a as Exclude<typeof a, "edit">}
                  disabled={somenteLeitura}
                  defaultUrl={a === "mark_published" ? defaultUrl : undefined}
                />
              ))
            )}
            {role === "equipe" ? (
              <p className="text-xs text-painel-tinta/70">
                As aprovações clínica e editorial são feitas só pela revisora (a cirurgiã-dentista),
                com a senha dela.
              </p>
            ) : null}
          </section>

          <section
            aria-labelledby="comentarios"
            className="rounded-2xl bg-white p-4 ring-1 ring-inset ring-painel-tinta/10"
          >
            <h2 id="comentarios" className="font-display text-xl text-verde">
              Comentários
            </h2>
            {comments.length ? (
              <ul className="mt-3 grid gap-3">
                {comments.map((c) => (
                  <li key={c.id} className="text-sm">
                    {c.quote ? (
                      <blockquote className="border-l-2 border-painel-ouro pl-2 italic text-painel-tinta">
                        {c.quote}
                      </blockquote>
                    ) : null}
                    <p className="mt-1 whitespace-pre-line">{c.body}</p>
                    <p className="text-xs text-painel-tinta/70">
                      {c.actor_name} · v{c.version} · {quando(c.created_at)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-painel-tinta/80">Sem comentários.</p>
            )}
            <div className="mt-4">
              <EditorialCommentForm id={item.id} disabled={somenteLeitura} />
            </div>
          </section>

          <section
            aria-labelledby="historico"
            className="rounded-2xl bg-white p-4 ring-1 ring-inset ring-painel-tinta/10"
          >
            <h2 id="historico" className="font-display text-xl text-verde">
              Histórico
            </h2>
            <ol className="mt-3 grid gap-3">
              {events.map((e, i) => (
                <li key={e.id ?? i} className="text-sm">
                  <p className="font-semibold text-tinta">
                    {actionLabels[e.action]}{" "}
                    <span className="font-normal text-painel-tinta/70">(v{e.version})</span>
                  </p>
                  <p className="text-xs text-painel-tinta/75">
                    {e.actor_name}
                    {e.actor_registro ? `, ${e.actor_registro}` : ""} · {quando(e.created_at)}
                  </p>
                  {e.comment ? (
                    <p className="mt-1 whitespace-pre-line text-xs text-tinta">{e.comment}</p>
                  ) : null}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs text-painel-tinta/70">
              Versões:{" "}
              {versions
                .map(
                  (v) =>
                    `v${v.version} (${v.created_by_name}, ${formatDatePtBR(dataSP(v.created_at))})`,
                )
                .join(" · ")}
            </p>
          </section>
        </aside>
      </div>
    </AdminShell>
  );
}
