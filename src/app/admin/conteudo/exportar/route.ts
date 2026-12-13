import type { NextRequest } from "next/server";
import { currentRole } from "@/lib/admin-auth";
import { toCsv } from "@/lib/csv";
import { editorialStatuses, type EditorialStatus } from "@/lib/editorial";
import { listForExport } from "@/lib/editorial-store";

/** GET /admin/conteudo/exportar: CSV dos rascunhos com os filtros da fila (só com sessão). */
export const dynamic = "force-dynamic";

const COLS = [
  "external_id",
  "kind",
  "status",
  "current_version",
  "content_hash",
  "cluster",
  "macrozona",
  "distrito",
  "tratamento",
  "risco_clinico",
  "risco_publicitario",
  "requires_clinical",
  "facts_pending",
  "slug",
  "pergunta",
  "resposta_direta",
  "resposta_completa",
  "title_seo",
  "meta_description",
  "destino_url",
  "fontes",
  "afirmacoes_a_confirmar",
  "published_url",
  "updated_at",
] as const;

export async function GET(req: NextRequest): Promise<Response> {
  const role = await currentRole();
  if (!role)
    return new Response("Não autorizado", {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    });
  const p = req.nextUrl.searchParams;
  const get = (k: string) => p.get(k)?.slice(0, 80) || null;
  const status = get("status");
  const rows = await listForExport({
    status: editorialStatuses.includes(status as EditorialStatus)
      ? (status as EditorialStatus)
      : null,
    kind: get("kind"),
    cluster: get("cluster"),
    macrozona: get("macrozona"),
    tratamento: get("tratamento"),
    risco: get("risco"),
    q: get("q"),
  });
  const csv = toCsv(
    COLS,
    rows.map(({ item, version }) => ({
      ...item,
      content_hash: version?.content_hash ?? "",
      ...(version?.content ?? {}),
    })),
  );
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="central-editorial.csv"',
      "Cache-Control": "no-store",
    },
  });
}
