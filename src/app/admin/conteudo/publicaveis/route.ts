import { currentRole } from "@/lib/admin-auth";
import { dataSP } from "@/lib/utils";
import { listPublishable } from "@/lib/editorial-store";
import { duvidas, validateDuvidas, type DuvidaPublicada, type Revisao } from "@/lib/duvidas";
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

  let publicaveis: Awaited<ReturnType<typeof listPublishable>>;
  try {
    publicaveis = await listPublishable();
  } catch (e) {
    console.error("[editorial] publicaveis:", (e as Error).message);
    return texto(500, "Não foi possível ler o banco. Nada foi exportado; tente de novo.");
  }

  const lista: DuvidaPublicada[] = [];
  const ignoradas: string[] = [];
  for (const { item, version, events } of publicaveis) {
    const editorial = revisao(events, "approve_editorial");
    const clinica = revisao(events, "approve_clinical");
    if (!editorial || (item.requires_clinical && !clinica)) {
      ignoradas.push(`${item.external_id} (sem aprovação registrada)`);
      continue;
    }
    const entrada: DuvidaPublicada = {
      id: item.external_id,
      versao: version.version,
      hash: version.content_hash,
      cluster: item.cluster,
      tratamento: item.tratamento,
      requer_revisao_clinica: item.requires_clinical,
      revisao_clinica: clinica,
      revisao_editorial: editorial,
      conteudo: version.content,
    };
    // A mesma validação do build, item a item: um texto inválido fica de fora sem travar os outros.
    try {
      validateDuvidas([entrada]);
      lista.push(entrada);
    } catch (e) {
      ignoradas.push(
        `${item.external_id} (${(e as Error).message.split("\n").slice(1).join(" ").trim()})`,
      );
    }
  }
  lista.sort((a, b) => a.id.localeCompare(b.id));
  try {
    validateDuvidas(lista); // slugs repetidos entre itens
  } catch (e) {
    return texto(422, `Exportação recusada:\n${(e as Error).message}`);
  }
  // Páginas que estão no ar (build atual) e sumiriam com este arquivo: avisa no cabeçalho.
  const ids = new Set(lista.map((d) => d.id));
  const removidas = duvidas.filter((d) => !ids.has(d.id)).map((d) => d.id);
  return new Response(JSON.stringify(lista, null, 2) + "\n", {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="duvidas-publicadas.json"',
      "Cache-Control": "no-store",
      ...(ignoradas.length ? { "X-Ignoradas": encodeURIComponent(ignoradas.join("; ")) } : {}),
      ...(removidas.length ? { "X-Sairiam-do-ar": removidas.join(",") } : {}),
    },
  });
}

function texto(status: number, corpo: string): Response {
  return new Response(corpo, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
