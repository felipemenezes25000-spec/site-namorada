import type { Metadata } from "next";
import Link from "next/link";
import { adminStatus, currentRole } from "@/lib/admin-auth";
import {
  editorialKindLabels,
  editorialKinds,
  editorialStatusLabels,
  editorialStatuses,
  type EditorialStatus,
} from "@/lib/editorial";
import { editorialSource, listItems, type EditorialFilters } from "@/lib/editorial-store";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminShell } from "@/components/admin/admin-shell";
import { EditorialImportButton } from "@/components/admin/editorial-forms";
import { EditorialStatusBadge } from "@/components/admin/editorial-status-badge";

export const metadata: Metadata = {
  title: "Conteúdo",
  description: "Área restrita da equipe.",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const PAGE_SIZE = 30;

type Search = Record<string, string | string[] | undefined>;

function first(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v)?.slice(0, 80) ?? "";
}

function hrefCom(sp: Record<string, string>, muda: Record<string, string | null>): string {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...sp, ...muda })) if (v) qs.set(k, v);
  const s = qs.toString();
  return s ? `/admin/conteudo?${s}` : "/admin/conteudo";
}

export default async function ConteudoPage({ searchParams }: { searchParams: Promise<Search> }) {
  const status = adminStatus();
  if (status !== "ok")
    return <AdminLogin status={status} detail={process.env.NODE_ENV !== "production"} />;
  const role = await currentRole();
  if (!role) return <AdminLogin status={status} />;

  const raw = await searchParams;
  const sp = {
    status: first(raw.status),
    kind: first(raw.kind),
    cluster: first(raw.cluster),
    macrozona: first(raw.macrozona),
    tratamento: first(raw.tratamento),
    risco: first(raw.risco),
    q: first(raw.q).replace(/[<>]/g, "").trim(),
    p: first(raw.p),
  };
  const filtros: EditorialFilters = {
    status: editorialStatuses.includes(sp.status as EditorialStatus)
      ? (sp.status as EditorialStatus)
      : null,
    kind: sp.kind || null,
    cluster: sp.cluster || null,
    macrozona: sp.macrozona || null,
    tratamento: sp.tratamento || null,
    risco: sp.risco || null,
    q: sp.q || null,
  };
  const page = Math.min(Math.max(Number.parseInt(sp.p || "1", 10) || 1, 1), 1000);
  const source = editorialSource();
  const lista = await listItems(filtros, page, PAGE_SIZE);
  const pages = Math.max(1, Math.ceil(lista.total / PAGE_SIZE));
  const semPagina = { ...sp, p: "" };
  const exportQs = new URLSearchParams(
    Object.entries(semPagina).filter(([, v]) => v) as [string, string][],
  ).toString();

  const select = (
    name: keyof typeof sp,
    label: string,
    options: { value: string; label: string }[],
  ) => (
    <label className="grid gap-1 text-xs font-semibold text-verde">
      {label}
      <select
        name={name}
        defaultValue={sp[name]}
        className="min-h-11 rounded-xl border border-painel-tinta/20 bg-white px-3 text-sm text-tinta"
      >
        <option value="">Todos</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <AdminShell
      title="Central de conteúdo"
      subtitle={`${lista.all} rascunho(s) na fila · ${lista.total} com os filtros atuais`}
      role={role}
      active="conteudo"
    >
      {source === "demo" ? (
        <p role="note" className="mb-6 rounded-2xl bg-painel-areia/60 px-4 py-3 text-sm text-tinta">
          <strong>Modo de demonstração local (somente leitura).</strong> Sem Supabase configurado, a
          lista mostra os rascunhos do arquivo do repositório e nenhuma ação é gravada. Em produção
          esta tela exige o banco (supabase/editorial.sql).
        </p>
      ) : source === "none" ? (
        <p role="alert" className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
          Banco não configurado: a central editorial precisa do Supabase com supabase/editorial.sql.
        </p>
      ) : null}

      <section aria-label="Contagem por estado" className="mb-6 flex flex-wrap gap-2">
        {editorialStatuses
          .filter((s) => lista.counts[s] > 0)
          .map((s) => (
            <Link
              key={s}
              href={hrefCom(semPagina, { status: sp.status === s ? null : s })}
              aria-current={sp.status === s ? "true" : undefined}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-3 text-sm ring-1 ring-inset ring-painel-tinta/10 hover:ring-verde/40"
            >
              <EditorialStatusBadge status={s} />
              <span className="font-semibold text-tinta">{lista.counts[s]}</span>
            </Link>
          ))}
      </section>

      <form
        method="get"
        className="mb-6 grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-inset ring-painel-tinta/10 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="grid gap-1 text-xs font-semibold text-verde sm:col-span-2">
          Buscar (código, pergunta ou endereço)
          <input
            name="q"
            defaultValue={sp.q}
            className="min-h-11 rounded-xl border border-painel-tinta/20 bg-white px-3 text-sm text-tinta"
          />
        </label>
        {select(
          "status",
          "Estado",
          editorialStatuses.map((s) => ({ value: s, label: editorialStatusLabels[s] })),
        )}
        {select(
          "kind",
          "Tipo",
          editorialKinds.map((k) => ({ value: k, label: editorialKindLabels[k] })),
        )}
        {select(
          "cluster",
          "Tema",
          lista.options.clusters.map((c) => ({ value: c, label: c })),
        )}
        {select(
          "tratamento",
          "Serviço",
          lista.options.tratamentos.map((c) => ({ value: c, label: c })),
        )}
        {select(
          "macrozona",
          "Região",
          lista.options.macrozonas.map((c) => ({ value: c, label: c })),
        )}
        {select(
          "risco",
          "Risco",
          lista.options.riscos.map((c) => ({ value: c, label: c })),
        )}
        <div className="flex flex-wrap items-end gap-2 sm:col-span-2 lg:col-span-4">
          <button className="inline-flex min-h-11 items-center rounded-full bg-verde px-5 text-sm font-semibold text-osso">
            Filtrar
          </button>
          <Link
            href="/admin/conteudo"
            className="inline-flex min-h-11 items-center px-3 text-sm text-verde underline"
          >
            Limpar filtros
          </Link>
          <a
            download
            href={`/admin/conteudo/exportar${exportQs ? `?${exportQs}` : ""}`}
            className="inline-flex min-h-11 items-center px-3 text-sm text-verde underline"
          >
            Exportar CSV (filtros atuais)
          </a>
          <a
            href="/admin/conteudo/publicaveis"
            download
            className="inline-flex min-h-11 items-center px-3 text-sm text-verde underline"
          >
            Baixar páginas liberadas (JSON para publicação)
          </a>
        </div>
      </form>

      <div className="mb-6">
        <EditorialImportButton disabled={source !== "db"} />
      </div>

      {lista.items.length === 0 ? (
        <p className="rounded-2xl bg-white p-6 text-sm text-painel-tinta">
          Nenhum item com estes filtros.
        </p>
      ) : (
        <ul className="grid gap-3">
          {lista.items.map((i) => (
            <li
              key={i.id}
              className="rounded-2xl bg-white p-4 ring-1 ring-inset ring-painel-tinta/10"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-painel-tinta/80">
                <span className="font-mono">{i.external_id}</span>
                <span>· {editorialKindLabels[i.kind]}</span>
                {i.cluster ? <span>· {i.cluster}</span> : null}
                {i.macrozona ? <span>· {i.macrozona}</span> : null}
                {i.risco_clinico ? <span>· risco clínico {i.risco_clinico}</span> : null}
                <span>· v{i.current_version}</span>
              </div>
              <Link
                href={`/admin/conteudo/${i.id}`}
                className="mt-1 block font-semibold text-verde underline-offset-2 hover:underline"
              >
                {i.title}
              </Link>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <EditorialStatusBadge status={i.status} />
                {i.slug ? (
                  <span className="font-mono text-xs text-painel-tinta/80">/duvidas/{i.slug}</span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}

      {pages > 1 ? (
        <nav aria-label="Páginas" className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          {page > 1 ? (
            <Link
              href={hrefCom(semPagina, { p: String(page - 1) })}
              className="text-verde underline"
            >
              Anterior
            </Link>
          ) : null}
          <span>
            Página {page} de {pages}
          </span>
          {page < pages ? (
            <Link
              href={hrefCom(semPagina, { p: String(page + 1) })}
              className="text-verde underline"
            >
              Próxima
            </Link>
          ) : null}
        </nav>
      ) : null}
    </AdminShell>
  );
}
