import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { breadcrumbSchema, buildMetadata, medicalWebPageSchema } from "@/lib/seo";
import { DUVIDAS_PATH, duvidaRevisadaEm, duvidas, getDuvida, relacionadas } from "@/lib/duvidas";
import { JsonLd } from "@/components/seo/json-ld";
import { DuvidaArtigo } from "@/components/sections/duvida-artigo";
import { DuvidasIndice } from "@/components/sections/duvidas-indice";

/**
 * /duvidas (índice) e /duvidas/[slug] (uma página por dúvida APROVADA, de
 * src/content/duvidas-publicadas.json). Rota opcional única para que, sem nenhuma aprovada, NADA seja
 * gerado: o índice e qualquer slug respondem 404 (dynamicParams = false), sem HTML de erro no build.
 */
export const dynamicParams = false;

export function generateStaticParams(): { slug: string[] }[] {
  if (!duvidas.length) return [];
  return [{ slug: [] }, ...duvidas.map((d) => ({ slug: [d.conteudo.slug] }))];
}

type Params = { params: Promise<{ slug?: string[] }> };

const INDICE_META = {
  title: "Dúvidas sobre saúde bucal e tratamentos",
  description:
    "Respostas revisadas pela Dra. Ana Beatriz para dúvidas frequentes sobre consulta, tratamentos e cuidados com os dentes, com links para cada assunto.",
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug = [] } = await params;
  if (slug.length === 0) return buildMetadata({ ...INDICE_META, path: DUVIDAS_PATH });
  const d = slug.length === 1 ? getDuvida(slug[0]) : undefined;
  if (!d) return {};
  return buildMetadata({
    absoluteTitle: d.conteudo.title_seo,
    description: d.conteudo.meta_description,
    path: `${DUVIDAS_PATH}/${d.conteudo.slug}`,
  });
}

export default async function DuvidasPage({ params }: Params) {
  const { slug = [] } = await params;
  if (!duvidas.length || slug.length > 1) notFound();

  if (slug.length === 0) {
    return (
      <>
        <JsonLd
          data={breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Dúvidas", path: DUVIDAS_PATH },
          ])}
        />
        <DuvidasIndice lista={duvidas} />
      </>
    );
  }

  const d = getDuvida(slug[0]);
  if (!d) notFound();
  const path = `${DUVIDAS_PATH}/${d.conteudo.slug}`;
  const revisadaEm = duvidaRevisadaEm(d);
  const pagina = medicalWebPageSchema({
    path,
    name: d.conteudo.title_seo,
    description: d.conteudo.meta_description,
    updatedAt: revisadaEm,
  });
  return (
    <>
      <JsonLd
        data={[
          d.revisao_clinica
            ? {
                ...pagina,
                reviewedBy: { "@id": `${siteConfig.url}/#person` },
                lastReviewed: revisadaEm,
              }
            : pagina,
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Dúvidas", path: DUVIDAS_PATH },
            { name: d.conteudo.pergunta, path },
          ]),
        ]}
      />
      <DuvidaArtigo
        conteudo={d.conteudo}
        cluster={d.cluster}
        revisaoClinica={d.revisao_clinica}
        revisaoEditorial={d.revisao_editorial}
        revisadaEm={revisadaEm}
        relacionadas={relacionadas(d).map((r) => ({
          pergunta: r.conteudo.pergunta,
          slug: r.conteudo.slug,
        }))}
      />
    </>
  );
}
