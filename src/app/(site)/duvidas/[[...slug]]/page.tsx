import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Experience } from "@/components/experience/page";
import { CorpoGuia, IndiceGuias } from "@/components/experience/guias-conteudo";
import { midiaDoGuia } from "@/components/experience/guias";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, breadcrumbSchema, buildMetadata, medicalWebPageSchema } from "@/lib/seo";
import {
  DUVIDAS_PATH,
  duvidaIndexavel,
  duvidaRevisadaEm,
  duvidas,
  fontesPublicas,
  getDuvida,
} from "@/lib/duvidas";

// O índice e as páginas são construídos exclusivamente a partir da central editorial.
// Sem aprovações nem o índice fica disponível.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string[] }[] {
  if (!duvidas.length) return [];
  return [{ slug: [] }, ...duvidas.map((d) => ({ slug: [d.conteudo.slug] }))];
}

type Params = { params: Promise<{ slug?: string[] }> };

const INDICE_META = {
  title: "Dúvidas sobre saúde bucal e tratamentos",
  description:
    "Perguntas e respostas do consultório da Dra. Ana Beatriz sobre consulta, tratamentos e cuidados com os dentes. Pesquise por palavra ou assunto.",
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug = [] } = await params;
  if (slug.length === 0) return buildMetadata({ ...INDICE_META, path: DUVIDAS_PATH });
  const d = slug.length === 1 ? getDuvida(slug[0]) : undefined;
  if (!d) return {};
  const meta = buildMetadata({
    absoluteTitle: d.conteudo.title_seo,
    description: d.conteudo.meta_description,
    path: `${DUVIDAS_PATH}/${d.conteudo.slug}`,
  });
  const { figura } = midiaDoGuia(d);
  const images = figura ? [figura] : undefined;
  return {
    ...meta,
    // Fora do índice, mas com os links seguidos: a página continua aberta ao paciente.
    ...(!duvidaIndexavel(d) && { robots: { index: false, follow: true } }),
    openGraph: {
      ...meta.openGraph,
      type: "article",
      modifiedTime: duvidaRevisadaEm(d),
      ...(images && { images }),
    },
    twitter: { ...meta.twitter, ...(images && { images }) },
  };
}

export default async function DuvidasPage({ params }: Params) {
  const { slug = [] } = await params;
  if (!duvidas.length || slug.length > 1) notFound();

  const inicio = { name: "Início", path: "/" };
  const indice = { name: "Dúvidas", path: DUVIDAS_PATH };
  if (slug.length === 0) {
    const guias = duvidas.filter(duvidaIndexavel);
    return (
      <>
        <JsonLd
          data={[
            breadcrumbSchema([inicio, indice]),
            {
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              url: absoluteUrl(DUVIDAS_PATH),
              name: INDICE_META.title,
              description: INDICE_META.description,
              inLanguage: "pt-BR",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              hasPart: guias.map(({ conteudo }) => ({
                "@type": "WebPage",
                url: absoluteUrl(`${DUVIDAS_PATH}/${conteudo.slug}`),
                name: conteudo.pergunta,
              })),
            },
          ]}
        />
        <Experience path={DUVIDAS_PATH} title={indice.name}>
          <IndiceGuias lista={duvidas} />
        </Experience>
      </>
    );
  }

  const d = getDuvida(slug[0]);
  if (!d) notFound();
  const { conteudo } = d;
  const path = `${DUVIDAS_PATH}/${conteudo.slug}`;
  const revisadaEm = duvidaRevisadaEm(d);
  const { imagem, filme } = midiaDoGuia(d);
  const pagina = medicalWebPageSchema({
    path,
    name: conteudo.title_seo,
    description: conteudo.meta_description,
    updatedAt: revisadaEm,
    speakable: ["h1", "#duvida-resposta"],
  });
  const fontes = fontesPublicas(conteudo.fontes);
  const artigo = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pagina.url}#artigo`,
    mainEntityOfPage: { "@id": pagina["@id"] },
    url: pagina.url,
    inLanguage: pagina.inLanguage,
    author: pagina.publisher,
    publisher: pagina.publisher,
    headline: conteudo.pergunta,
    description: conteudo.resposta_direta,
    dateModified: revisadaEm,
    image: imagem,
    ...(fontes.length && { citation: fontes.map(({ href }) => href) }),
    mainEntity: {
      "@type": "Question",
      name: conteudo.pergunta,
      acceptedAnswer: { "@type": "Answer", text: conteudo.resposta_direta },
    },
  };
  return (
    <>
      <JsonLd
        data={[
          {
            ...pagina,
            image: imagem,
            mainEntity: { "@id": artigo["@id"] },
            ...(d.revisao_clinica && {
              reviewedBy: { "@id": `${siteConfig.url}/#person` },
              lastReviewed: revisadaEm,
            }),
          },
          artigo,
          breadcrumbSchema([inicio, indice, { name: conteudo.pergunta, path }]),
        ]}
      />
      <Experience path={path} title={conteudo.pergunta} film={filme}>
        <CorpoGuia guia={d} data={revisadaEm} />
      </Experience>
    </>
  );
}
