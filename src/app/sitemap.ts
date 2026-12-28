import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { PAGINA_ALCANCE } from "@/lib/site-config";
import { treatmentSlugs } from "@/lib/treatments";
import {
  CONTENT_UPDATED,
  PRIMEIRA_CONSULTA_UPDATED,
  PRIVACY_POLICY_VERSION,
  TERMS_VERSION,
  URGENCIA_UPDATED,
  atualizacaoTratamento,
} from "@/lib/content";
import { DUVIDAS_PATH, duvidaIndexavel, duvidaRevisadaEm, duvidas } from "@/lib/duvidas";

/**
 * Sem `changeFrequency` e `priority`: o Google os ignora. O <loc> de cada página sai de
 * `absoluteUrl` (a mesma função do canonical em `buildMetadata`), então os dois são idênticos
 * (a home, sem barra final).
 *
 * `lastmod` só onde a página mostra a data: conteúdo informativo (tratamentos e páginas de apoio,
 * "Atualizado em", `CONTENT_UPDATED`) e documentos legais (versão do texto). Páginas sem data
 * visível (home, sobre, índice de tratamentos, agendamento, contato) vão sem `lastmod`: o Google só
 * confia no campo quando ele bate com a página. Datas fixas: o build é determinístico.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const conteudo = new Date(CONTENT_UPDATED);

  const semData: MetadataRoute.Sitemap = [
    "/",
    "/sobre",
    "/tratamentos",
    "/agendamento",
    "/contato",
  ].map((path) => ({ url: absoluteUrl(path) }));

  const comData: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/urgencia-odontologica"), lastModified: new Date(URGENCIA_UPDATED) },
    { url: absoluteUrl("/primeira-consulta"), lastModified: new Date(PRIMEIRA_CONSULTA_UPDATED) },
    { url: absoluteUrl("/medo-de-dentista"), lastModified: conteudo },
    { url: absoluteUrl("/valores"), lastModified: conteudo },
    {
      url: absoluteUrl("/politica-de-privacidade"),
      lastModified: new Date(PRIVACY_POLICY_VERSION),
    },
    { url: absoluteUrl("/termos-de-uso"), lastModified: new Date(TERMS_VERSION) },
    { url: absoluteUrl("/politica-editorial"), lastModified: new Date("2026-12-12") },
    // a página mostra "Atualizado em 13 de dezembro de 2026" (ATUALIZADA no page.tsx)
    { url: absoluteUrl(PAGINA_ALCANCE), lastModified: new Date("2026-12-13") },
  ];

  const treatmentRoutes: MetadataRoute.Sitemap = treatmentSlugs.map((slug) => ({
    url: absoluteUrl(`/tratamentos/${slug}`),
    lastModified: new Date(atualizacaoTratamento(slug)),
  }));

  // Dúvidas: só as aprovadas (src/content/duvidas-publicadas.json); sem nenhuma, nem o índice entra.
  // As que saem com `noindex` (duvidaIndexavel) também ficam fora daqui.
  const duvidaRoutes: MetadataRoute.Sitemap = duvidas.length
    ? [
        { url: absoluteUrl(DUVIDAS_PATH) },
        ...duvidas.filter(duvidaIndexavel).map((d) => ({
          url: absoluteUrl(`${DUVIDAS_PATH}/${d.conteudo.slug}`),
          lastModified: new Date(duvidaRevisadaEm(d)),
        })),
      ]
    : [];

  return [...semData, ...comData, ...treatmentRoutes, ...duvidaRoutes];
}
