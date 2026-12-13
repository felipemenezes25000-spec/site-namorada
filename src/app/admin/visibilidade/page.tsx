import type { Metadata } from "next";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { adminStatus, currentRole } from "@/lib/admin-auth";
import { parseCsv } from "@/lib/csv";
import { getAdminSupabase, isAdminDbConfigured } from "@/lib/supabase";
import { editorialSource, listItems } from "@/lib/editorial-store";
import { editorialStatusLabels, editorialStatuses } from "@/lib/editorial";
import { duvidas } from "@/lib/duvidas";
import sitemap from "@/app/sitemap";
import {
  aiMetrics,
  countBy,
  dataStateLabels,
  filterQuestions,
  formatRatio,
  googleMetrics,
  type DataState,
  type Metric,
  type Row,
} from "@/lib/visibilidade";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminShell } from "@/components/admin/admin-shell";
import { leadStatusLabels, leadStatuses } from "@/types/lead";
import { cn, dataSP } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Visibilidade",
  description: "Área restrita da equipe.",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const DIR = "docs/visibilidade-sp-2026-12";

async function lerCsv(
  nome: string,
): Promise<{ rows: Row[]; state: DataState; atualizado: string | null }> {
  const arquivo = path.join(process.cwd(), DIR, nome);
  try {
    const [texto, info] = await Promise.all([readFile(arquivo, "utf8"), stat(arquivo)]);
    return {
      rows: parseCsv(texto),
      state: "REAL",
      atualizado: dataSP(info.mtime),
    };
  } catch {
    return { rows: [], state: "ERROR", atualizado: null };
  }
}

const TOM: Record<DataState, string> = {
  REAL: "bg-emerald-100 text-emerald-900",
  ESTIMATED: "bg-sky-100 text-sky-900",
  NOT_AVAILABLE: "bg-slate-200 text-slate-800",
  NOT_TESTED: "bg-amber-100 text-amber-900",
  STALE: "bg-orange-100 text-orange-900",
  ERROR: "bg-red-100 text-red-900",
};

function Estado({ state }: { state: DataState }) {
  return (
    <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", TOM[state])}>
      {dataStateLabels[state]}
    </span>
  );
}

function Modulo({
  titulo,
  fonte,
  periodo,
  atualizado,
  children,
}: {
  titulo: string;
  fonte: string;
  periodo: string;
  atualizado: string | null;
  children: React.ReactNode;
}) {
  return (
    <section
      className="rounded-2xl bg-white p-5 ring-1 ring-inset ring-painel-tinta/10"
      aria-label={titulo}
    >
      <h2 className="font-display text-xl text-verde">{titulo}</h2>
      <p className="mt-1 text-xs text-painel-tinta/75">
        Fonte: {fonte} · Período: {periodo} · Atualizado em: {atualizado ?? "—"}
      </p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Metricas({ itens }: { itens: Metric[] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {itens.map((m) => (
        <div key={m.key} className="rounded-xl bg-painel-osso/60 p-3">
          <dt className="text-xs font-semibold text-painel-tinta/80">{m.label}</dt>
          <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm text-tinta">
            <span className="font-semibold">{formatRatio(m)}</span>
            <Estado state={m.state} />
          </dd>
          {m.note ? <dd className="mt-1 text-xs text-painel-tinta/70">{m.note}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

function Tabela({ linhas, total }: { linhas: [string, number][]; total: number }) {
  return (
    <ul className="grid gap-1 text-sm">
      {linhas.map(([k, n]) => (
        <li key={k} className="flex justify-between gap-4 border-b border-painel-tinta/10 py-1">
          <span>{k}</span>
          <span className="font-semibold">
            {n} <span className="font-normal text-painel-tinta/70">/ {total}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

type Search = Record<string, string | string[] | undefined>;
const um = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.slice(0, 60) ?? "";

async function leadsAgregados(
  dias: number,
): Promise<{ state: DataState; contagem: [string, number][]; total: number }> {
  if (!isAdminDbConfigured()) return { state: "NOT_AVAILABLE", contagem: [], total: 0 };
  const supabase = getAdminSupabase();
  if (!supabase) return { state: "NOT_AVAILABLE", contagem: [], total: 0 };
  const desde = new Date(Date.now() - dias * 86_400_000).toISOString();
  // Só a coluna de status: nenhum dado pessoal sai do banco para esta tela.
  const { data, error } = await supabase
    .from("appointment_leads")
    .select("status")
    .gte("created_at", desde)
    .limit(10000);
  if (error) return { state: "ERROR", contagem: [], total: 0 };
  const linhas = (data as { status: string }[]) ?? [];
  const contagem = leadStatuses.map(
    (s) => [leadStatusLabels[s], linhas.filter((l) => l.status === s).length] as [string, number],
  );
  return { state: "REAL", contagem, total: linhas.length };
}

export default async function VisibilidadePage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const status = adminStatus();
  if (status !== "ok")
    return <AdminLogin status={status} detail={process.env.NODE_ENV !== "production"} />;
  const role = await currentRole();
  if (!role) return <AdminLogin status={status} />;

  const sp = await searchParams;
  const filtros = {
    macrozona: um(sp.macrozona) || null,
    cluster: um(sp.cluster) || null,
    branded: (["sim", "nao"].includes(um(sp.branded)) ? um(sp.branded) : null) as
      "sim" | "nao" | null,
    tratamento: um(sp.tratamento) || null,
  };
  const plataforma = um(sp.plataforma) || null;
  const dias = um(sp.periodo) === "30" ? 30 : 90;

  const [perguntas, plataformas, runs, serp, concorrentes, distritos] = await Promise.all([
    lerCsv("ai_benchmark_250.csv"),
    lerCsv("platform_registry.csv"),
    lerCsv("ai_runs.csv"),
    lerCsv("google_serp_benchmark.csv"),
    lerCsv("concorrentes_sp_100_plus.csv"),
    lerCsv("distritos_sp.csv"),
  ]);
  const recorte = filterQuestions(perguntas.rows, filtros);
  const ia = aiMetrics(runs.rows, recorte, plataforma);
  const google = googleMetrics(serp.rows, recorte);
  const editorial = await listItems({}, 1, 1);
  const leads = await leadsAgregados(dias);
  const urls = sitemap().length;

  const opcoes = (rows: Row[], k: string) =>
    [...new Set(rows.map((r) => r[k]).filter(Boolean))].sort();
  const select = (name: string, label: string, valores: string[], atual: string | null) => (
    <label className="grid gap-1 text-xs font-semibold text-verde">
      {label}
      <select
        name={name}
        defaultValue={atual ?? ""}
        className="min-h-11 rounded-xl border border-painel-tinta/20 bg-white px-3 text-sm text-tinta"
      >
        <option value="">Todos</option>
        {valores.map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <AdminShell
      title="Visibilidade municipal"
      subtitle="Google, IAs, concorrência, conteúdo e resultado comercial, sem misturar fontes."
      role={role}
      active="visibilidade"
    >
      <p className="mb-6 rounded-2xl bg-painel-areia/60 px-4 py-3 text-sm text-tinta">
        Cada número mostra fonte, período e estado. <strong>Não testado</strong> e{" "}
        <strong>Sem fonte conectada</strong> não são zero: significam que ainda não há medição. O
        indicador principal é a visibilidade qualificada em perguntas relevantes sem marca.
      </p>

      <form
        method="get"
        className="mb-6 grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-inset ring-painel-tinta/10 sm:grid-cols-3 lg:grid-cols-6"
      >
        {select("macrozona", "Região", opcoes(perguntas.rows, "macrozone"), filtros.macrozona)}
        {select("cluster", "Tema", opcoes(perguntas.rows, "cluster"), filtros.cluster)}
        {select(
          "tratamento",
          "Tratamento",
          opcoes(perguntas.rows, "treatment").filter((t) => t !== "n/a"),
          filtros.tratamento,
        )}
        {select("branded", "Com o nome dela", ["sim", "nao"], filtros.branded)}
        {select("plataforma", "Plataforma", opcoes(plataformas.rows, "product"), plataforma)}
        <label className="grid gap-1 text-xs font-semibold text-verde">
          Período (leads)
          <select
            name="periodo"
            defaultValue={String(dias)}
            className="min-h-11 rounded-xl border border-painel-tinta/20 bg-white px-3 text-sm text-tinta"
          >
            <option value="30">30 dias</option>
            <option value="90">90 dias</option>
          </select>
        </label>
        <div className="sm:col-span-3 lg:col-span-6">
          <button className="inline-flex min-h-11 items-center rounded-full bg-verde px-5 text-sm font-semibold text-osso">
            Aplicar
          </button>
        </div>
      </form>

      <div className="grid gap-6 xl:grid-cols-2">
        <Modulo
          titulo="1. Google orgânico"
          fonte="Search Console (não conectado)"
          periodo="—"
          atualizado={null}
        >
          <p className="flex items-center gap-2 text-sm">
            <Estado state="NOT_AVAILABLE" /> Impressões, cliques, CTR e posição média dependem do
            acesso ao Search Console. Roteiro de exportação: google_visibility_report.md.
          </p>
        </Modulo>

        <Modulo
          titulo="2–3. Google: Maps, AI Overviews e Modo IA"
          fonte="google_serp_benchmark.csv (amostragem manual documentada)"
          periodo="rodadas registradas"
          atualizado={serp.atualizado}
        >
          <Metricas itens={google} />
        </Modulo>

        <Modulo
          titulo={`4. IA por plataforma${plataforma ? `: ${plataforma}` : ""}`}
          fonte="ai_runs.csv (uma linha por execução, sessão neutra)"
          periodo="rodadas registradas"
          atualizado={runs.atualizado}
        >
          <p className="mb-3 text-xs text-painel-tinta/75">
            Perguntas no recorte: {recorte.length} de {perguntas.rows.length} (
            {recorte.filter((q) => q.branded === "nao").length} sem marca).
          </p>
          <Metricas itens={ia} />
        </Modulo>

        <Modulo
          titulo="5. Concorrência"
          fonte="concorrentes_sp_100_plus.csv (sites verificados)"
          periodo="levantamento de 12/12/2026"
          atualizado={concorrentes.atualizado}
        >
          {concorrentes.rows.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 text-xs font-semibold text-painel-tinta/80">Por região</h3>
                <Tabela
                  linhas={countBy(concorrentes.rows, "macrozone")}
                  total={concorrentes.rows.length}
                />
              </div>
              <div>
                <h3 className="mb-2 text-xs font-semibold text-painel-tinta/80">Por tipo</h3>
                <Tabela
                  linhas={countBy(concorrentes.rows, "business_type")}
                  total={concorrentes.rows.length}
                />
              </div>
            </div>
          ) : (
            <p className="flex items-center gap-2 text-sm">
              <Estado state={concorrentes.state === "ERROR" ? "ERROR" : "NOT_AVAILABLE"} />{" "}
              Benchmark de concorrentes ainda não consolidado.
            </p>
          )}
          <p className="mt-3 flex items-center gap-2 text-xs">
            <Estado state="NOT_TESTED" /> Participação nas respostas de IA: aparece no módulo 4
            quando houver rodadas.
          </p>
        </Modulo>

        <Modulo
          titulo="6. Conteúdo editorial"
          fonte={
            editorialSource() === "db"
              ? "Supabase (central editorial)"
              : "arquivo do repositório (demonstração)"
          }
          periodo="estado atual"
          atualizado={dataSP(new Date())}
        >
          <Tabela
            linhas={editorialStatuses
              .filter((s) => editorial.counts[s] > 0)
              .map((s) => [editorialStatusLabels[s], editorial.counts[s]] as [string, number])}
            total={editorial.all}
          />
          <p className="mt-3 text-xs text-painel-tinta/75">
            Dúvidas publicadas no site (build atual): {duvidas.length}.
          </p>
        </Modulo>

        <Modulo
          titulo="7. Resultado comercial agregado"
          fonte="formulário do site (Supabase), só contagens"
          periodo={`últimos ${dias} dias`}
          atualizado={dataSP(new Date())}
        >
          {leads.state === "REAL" ? (
            <Tabela linhas={leads.contagem} total={leads.total} />
          ) : (
            <p className="flex items-center gap-2 text-sm">
              <Estado state={leads.state} /> Sem banco de leads conectado.
            </p>
          )}
          <p className="mt-3 text-xs text-painel-tinta/75">
            Conversas iniciadas no WhatsApp não entram aqui: o clique não é mensagem recebida. Nada
            desta tela vai a ferramentas de anúncio.
          </p>
        </Modulo>

        <Modulo
          titulo="8. Qualidade técnica e cobertura"
          fonte="build atual e arquivos do benchmark"
          periodo="estado atual"
          atualizado={distritos.atualizado}
        >
          <ul className="grid gap-1 text-sm">
            <li>
              URLs no sitemap: <strong>{urls}</strong>
            </li>
            <li>
              Distritos mapeados: <strong>{distritos.rows.length}</strong> de 96
            </li>
            <li>
              Perguntas no banco do benchmark: <strong>{perguntas.rows.length}</strong>
            </li>
            <li>
              Plataformas no registro: <strong>{plataformas.rows.length}</strong>
            </li>
            <li className="flex items-center gap-2">
              Core Web Vitals de campo: <Estado state="NOT_AVAILABLE" />
            </li>
          </ul>
        </Modulo>
      </div>
    </AdminShell>
  );
}
