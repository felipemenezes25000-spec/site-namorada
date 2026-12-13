import { currentRole } from "@/lib/admin-auth";
import { dataSP } from "@/lib/utils";
import { listPublishable } from "@/lib/editorial-store";
import { validateDuvidas, type DuvidaPublicada, type Revisao } from "@/lib/duvidas";
import type { EditorialEvent } from "@/lib/editorial";

/**
 * GET /admin/conteudo/publicaveis: o conteúdo de src/content/duvidas-publicadas.json com as páginas
 * liberadas e as aprovações registradas. Publicar = substituir o arquivo, rodar `npm run verify`,
 * revisar o diff no Git e fazer o deploy (ação humana; nada é publicado daqui).
 */
export const dynamic = "force-dynamic";

function revisao(
  events: EditorialEvent[],
  acao: "approve_clinical" | "approve_editorial",
): Revisao | null {
  const e = events.filter((x) => x.action === acao).at(-1);
  if (!e || !e.created_at) return null;
  return { nome: e.actor_name, registro: e.actor_registro, data: dataSP(e.created_at) };
}

export async function GET(): Promise<Response> {
  const role = await currentRole();
  if (!role)
    return new Response("Não autorizado", {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    });

  const lista: DuvidaPublicada[] = [];
  const ignoradas: string[] = [];
  for (const { item, version, events } of await listPublishable()) {
    const editorial = revisao(events, "approve_editorial");
    const clinica = revisao(events, "approve_clinical");
    if (!editorial || (item.requires_clinical && !clinica)) {
      ignoradas.push(item.external_id);
      continue;
    }
    lista.push({
      id: item.external_id,
      versao: version.version,
      hash: version.content_hash,
      cluster: item.cluster,
      tratamento: item.tratamento,
      requer_revisao_clinica: item.requires_clinical,
      revisao_clinica: clinica,
      revisao_editorial: editorial,
      conteudo: version.content,
    });
  }
  lista.sort((a, b) => a.id.localeCompare(b.id));
  // A mesma validação do build: o arquivo baixado já sai conferido.
  try {
    validateDuvidas(lista);
  } catch (e) {
    return new Response(`Exportação recusada:\n${(e as Error).message}`, {
      status: 422,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  return new Response(JSON.stringify(lista, null, 2) + "\n", {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="duvidas-publicadas.json"',
      "Cache-Control": "no-store",
      ...(ignoradas.length ? { "X-Ignoradas": ignoradas.join(",") } : {}),
    },
  });
}
