import type { Metadata } from "next";
import { siteConfig, locale, localeTexto, regioesSP } from "./site-config";
import { treatments } from "./treatments";
import { CONTENT_UPDATED, homeFaqs } from "./content";

export function absoluteUrl(path = ""): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${clean === "/" ? "" : clean}`;
}

/** Detecta valores ainda em placeholder (entre colchetes). */
export function isPlaceholder(value?: string): boolean {
  return !value || /\[.*\]/.test(value);
}

/** Rede de segurança: nenhum colchete de texto-modelo chega ao HTML. Os textos já nascem sem marcador. */
export function localize(text: string): string {
  return text.replace(/\s*\[[^\]]*\]/g, "");
}

/* ------------------------- imagem de compartilhamento ------------------------- */

/**
 * Imagem Open Graph/Twitter: UM só arquivo (`src/app/opengraph-image.jpg`, 1200x630), citado aqui
 * e só aqui (o layout raiz e `buildMetadata` leem esta constante). O texto alternativo do arquivo
 * (`opengraph-image.alt.txt`) repete `alt`.
 */
export const ogImage = {
  path: "/opengraph-image.jpg",
  /** Sufixo de versão: troque quando a imagem mudar, para o WhatsApp e as redes buscarem a nova. */
  version: "2026-11",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.doctorName}, ${siteConfig.title.toLowerCase()} (${siteConfig.cro}). Dentista particular na ${localeTexto("bairroRegiaoCidade")}.`,
} as const;

/** URL absoluta e versionada da imagem de compartilhamento (og:image e twitter:image iguais). */
export function ogImageUrl(): string {
  return `${absoluteUrl(ogImage.path)}?v=${ogImage.version}`;
}

/** Foto da Dra. exibida em /sobre (menos de 300 kB): imagem do Person no JSON-LD (o Dentist usa o logo). */
const FOTO_DRA = "/dra-ana-retrato.jpg";
/** Logo leve (512 px, menos de 100 kB) para o JSON-LD. */
const LOGO = "/brand/logo-512.png";

/* ------------------------------- metadados ------------------------------- */

type MetaBase = {
  description: string;
  path?: string;
  /** Obsoleto: o Google ignora meta keywords. Aceito até as páginas pararem de passar; NÃO é emitido. */
  keywords?: string[];
  noindex?: boolean;
};

/**
 * Título: ou `title` (a marca curta é acrescentada quando o título não a cita) ou `absoluteTitle`
 * (vale exatamente como escrito, sem acréscimo). Em qualquer caso `<title>`, `og:title` e
 * `twitter:title` são o MESMO texto.
 */
type MetaInput = MetaBase &
  ({ title: string; absoluteTitle?: string } | { absoluteTitle: string; title?: string });

/** Marca curta no fim do título (o nome completo estoura os 60 caracteres). */
const brandSuffix = siteConfig.doctorFirstName;

/** O título já cita a marca? Evita "… | Dra. Ana Beatriz | Dra. Ana Beatriz Lemos Souza". */
function hasBrand(title: string): boolean {
  return title.includes(siteConfig.doctorName) || title.includes(siteConfig.doctorFirstName);
}

export function buildMetadata({
  title,
  absoluteTitle,
  description,
  path = "/",
  noindex = false,
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  const locDescription = localize(description);
  let fullTitle: string;
  if (absoluteTitle) {
    fullTitle = localize(absoluteTitle);
  } else {
    const locTitle = localize(title ?? "");
    fullTitle = hasBrand(locTitle) ? locTitle : `${locTitle} | ${brandSuffix}`;
  }
  const imageUrl = ogImageUrl();

  return {
    // `absolute` evita que o template do layout raiz duplique a marca no título.
    title: { absolute: fullTitle },
    description: locDescription,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: siteConfig.doctorName,
      title: fullTitle,
      description: locDescription,
      // Declarada explicitamente: a convenção de arquivo (src/app/opengraph-image.jpg)
      // não injeta a meta tag no HTML em produção quando openGraph é sobrescrito por página.
      images: [
        {
          url: imageUrl,
          width: ogImage.width,
          height: ogImage.height,
          alt: ogImage.alt,
          type: ogImage.type,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: locDescription,
      images: [imageUrl],
    },
  };
}

/* ----------------------------- JSON-LD ----------------------------- */

// Horário de atendimento e avaliações: não são emitidos no schema (não há dado real em siteConfig).
// Pagamento: também não (Código de Ética Odontológica, art. 44, I).

const ID = {
  dentist: `${siteConfig.url}/#dentist`,
  person: `${siteConfig.url}/#person`,
  website: `${siteConfig.url}/#website`,
};

/**
 * Assuntos da profissional. Sem "Implante dentário" e "Cirurgia oral": sem o registro de especialidade
 * confirmado no CRO, o JSON-LD não atribui essas áreas à pessoa (os serviços continuam no catálogo).
 */
const KNOWS_ABOUT = [
  "Odontologia",
  "Saúde bucal",
  "Prevenção odontológica",
  "Clareamento dental",
  "Estética do sorriso",
];

/**
 * Foco de atuação para o `description` do Dentist: só o que `KNOWS_ABOUT` também afirma.
 * "Cirurgia oral" fica de fora até a especialidade constar no registro do CRO (DESIGN.md 0.7);
 * `siteConfig.focus` não é usado aqui por citá-la.
 */
const FOCO_JSONLD =
  "Odontologia preventiva, saúde bucal, estética do sorriso e atendimento humanizado.";

/**
 * Schema principal: Dentist + LocalBusiness. Sem preço e sem aggregateRating (não há avaliações reais).
 * `image` e `logo` são o logo do consultório (a foto da doutora é da Person). Sem `alternateName`,
 * `openingHoursSpecification` nem `sameAs` além do Instagram até a Dra. confirmar os dados.
 */
export function dentistSchema() {
  const { address } = siteConfig;
  const lat = Number.parseFloat(address.geo.lat);
  const lng = Number.parseFloat(address.geo.lng);
  const geo =
    Number.isFinite(lat) && Number.isFinite(lng)
      ? { geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng } }
      : {};

  // Localidades que constam no site: o entorno do consultório, as cinco regiões e a cidade inteira
  // (pacientes de todas as regiões, no consultório fixo ou em outros; `alcance` em site-config.ts).
  // Não é endereço de unidade: o único endereço fixo continua em `address`.
  const areaServed = [
    ...[locale.bairro, locale.regiao, ...regioesSP].map((name) => ({
      "@type": "AdministrativeArea",
      name: `${name}, ${locale.cidade}`,
    })),
    { "@type": "City", name: `${locale.cidade} - ${locale.uf}` },
  ];

  const hasPhone = !isPlaceholder(siteConfig.phoneDisplay);

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": ID.dentist,
    name: siteConfig.doctorName,
    description: localize(
      `${siteConfig.title} com atendimento particular, sem convênios, para pacientes de todas as regiões de ${locale.cidade}: consultório na ${locale.bairro}, ${localeTexto("regiaoZona")}, e consultórios de outras regiões da cidade. ${FOCO_JSONLD}`,
    ),
    url: siteConfig.url,
    image: absoluteUrl(LOGO),
    logo: absoluteUrl(LOGO),
    isAcceptingNewPatients: true,
    ...(hasPhone ? { telephone: `+${siteConfig.phone}` } : {}),
    ...(isPlaceholder(siteConfig.email) ? {} : { email: siteConfig.email }),
    medicalSpecialty: "https://schema.org/Dentistry",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: siteConfig.state,
      postalCode: address.zip,
      addressCountry: "BR",
    },
    ...geo,
    hasMap: address.mapsDirectionsUrl,
    areaServed,
    ...(hasPhone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: `+${siteConfig.phone}`,
            contactType: "reservations",
            availableLanguage: "pt-BR",
          },
        }
      : {}),
    potentialAction: {
      "@type": "ReserveAction",
      name: "Agendar avaliação odontológica",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/agendamento"),
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
    founder: { "@id": ID.person },
    knowsAbout: KNOWS_ABOUT,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tratamentos odontológicos",
      itemListElement: treatments.map((t) => ({
        "@type": "Service",
        name: t.name,
        url: absoluteUrl(`/tratamentos/${t.slug}`),
      })),
    },
    sameAs: [siteConfig.instagramUrl].filter((u) => !isPlaceholder(u)),
  };
}

/**
 * Perguntas que ficam só no HTML, fora de qualquer FAQPage: forma de pagamento (Código de Ética
 * Odontológica, art. 44, I: modalidade de pagamento não vai a destaque nem a dado estruturado).
 */
export const FAQ_FORA_DO_SCHEMA: ReadonlySet<string> = new Set([
  "Quais são as formas de pagamento?",
]);

/** FAQPage: mantido pelo valor semântico, não por resultado enriquecido (o Google o aposentou em 2026). */
export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((i) => !FAQ_FORA_DO_SCHEMA.has(i.q))
      .map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: localize(i.a) },
      })),
  };
}

/**
 * Perguntas que NÃO se repetem em `homeFaqs`. Desde 2026 o Google não mostra mais o resultado
 * enriquecido de FAQ (deixou de aparecer em 7/05/2026); o FAQPage fica pelo valor semântico
 * (leitores de máquina e mecanismos de resposta), então só entra conteúdo exclusivo da página, sem
 * repetir a mesma pergunta em várias URLs: `const ex = exclusiveFaqs(faqs); ex.length > 0 && faqSchema(ex)`.
 * A lista visível continua inteira; só o JSON-LD usa o recorte.
 */
export function exclusiveFaqs<T extends { q: string }>(items: readonly T[]): T[] {
  const shared = new Set(homeFaqs.map((f) => f.q));
  return items.filter((i) => !shared.has(i.q));
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const last = items[items.length - 1];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // @id estável (URL da página + #breadcrumb); nenhum outro nó o cita, então não cria referência solta.
    ...(last ? { "@id": `${absoluteUrl(last.path)}#breadcrumb` } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Página de conteúdo informativo (tratamentos e páginas de apoio). `dateModified` é a MESMA data
 * da linha visível `<AuthorshipLine updatedAt />` (padrão `CONTENT_UPDATED`): passe a mesma aos dois.
 * Quem publica é o consultório (`publisher`); a doutora NÃO aparece como `author` nem `reviewedBy`
 * enquanto ela não revisar os textos (a linha visível diz "Conteúdo informativo do consultório").
 * `about` (opcional): o procedimento da página, como MedicalProcedure (páginas de tratamento).
 */
export function medicalWebPageSchema({
  path,
  name,
  description,
  updatedAt = CONTENT_UPDATED,
  about,
  speakable = ["h1", "h1 + p"],
}: {
  path: string;
  name: string;
  description: string;
  updatedAt?: string;
  about?: { name: string; description?: string; extra?: Readonly<Record<string, string>> };
  /** Trechos que assistentes de voz e buscadores podem ler em voz alta: o título e a resposta. */
  speakable?: readonly string[];
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: localize(name),
    description: localize(description),
    inLanguage: "pt-BR",
    dateModified: updatedAt,
    isPartOf: { "@id": ID.website },
    publisher: { "@id": ID.dentist },
    speakable: { "@type": "SpeakableSpecification", cssSelector: [...speakable] },
    ...(about
      ? {
          about: {
            "@type": "MedicalProcedure",
            name: localize(about.name),
            ...(about.description ? { description: localize(about.description) } : {}),
            ...(about.extra ?? {}),
            // sem `provider`: a propriedade não existe em MedicalProcedure no schema.org. O vínculo
            // com o consultório fica em MedicalWebPage.publisher e em Dentist.hasOfferCatalog.
          },
        }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ID.website,
    name: siteConfig.doctorName,
    url: siteConfig.url,
    inLanguage: "pt-BR",
    publisher: { "@id": ID.dentist },
  };
}

/**
 * Schema da profissional (Person) — autoridade E-E-A-T para o Google.
 * Definido no grafo global (layout) com o mesmo `@id` que /sobre usa; /sobre pode emitir a versão
 * enriquecida (alumniOf, sameAs) e o consumidor funde por `@id`.
 */
export function personSchema(opts?: { sameAs?: string[]; alumniOf?: string[] }) {
  const sameAs = [siteConfig.instagramUrl, siteConfig.lattesUrl, ...(opts?.sameAs ?? [])].filter(
    (u, i, all) => !isPlaceholder(u) && all.indexOf(u) === i,
  );
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": ID.person,
    name: siteConfig.doctorName,
    jobTitle: siteConfig.title,
    description: localize(
      `${siteConfig.title} (${siteConfig.cro}) com atendimento particular em ${locale.cidade}, no consultório da ${locale.bairro}, ${localeTexto("regiaoZona")}, e em consultórios de outras regiões. Atende pacientes de todas as regiões da cidade.`,
    ),
    image: absoluteUrl(FOTO_DRA),
    url: absoluteUrl("/sobre"),
    worksFor: { "@id": ID.dentist },
    knowsAbout: KNOWS_ABOUT,
    ...(opts?.alumniOf?.length
      ? { alumniOf: opts.alumniOf.map((name) => ({ "@type": "EducationalOrganization", name })) }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Registro profissional",
      name: siteConfig.cro,
    },
  };
}

/** Catálogo de serviços/procedimentos — ajuda o Google a entender a oferta. */
export function servicesSchema(items: { name: string; slug: string; excerpt: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Tratamentos odontológicos — ${siteConfig.doctorName}`,
    itemListElement: items.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "MedicalProcedure",
        name: t.name,
        description: localize(t.excerpt),
        url: absoluteUrl(`/tratamentos/${t.slug}`),
      },
    })),
  };
}
