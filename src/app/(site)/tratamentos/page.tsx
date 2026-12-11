import type { Metadata } from "next";
import { treatments } from "@/lib/treatments";
import { siteConfig, locale } from "@/lib/site-config";
import { buildMetadata, breadcrumbSchema, servicesSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { CTASection } from "@/components/sections/cta-section";
import { TratamentoCaminhos, TratamentoLista } from "@/components/sections/tratamento-hub";
import { AgendarCTA, WhatsAppCTA } from "@/components/ui/cta";

const TITLE = `Tratamentos odontológicos na ${locale.bairro} | ${siteConfig.doctorFirstName}`;
const DESCRIPTION = `Avaliação, limpeza, clareamento, restaurações, prevenção, cirurgia oral, implante e dentes inclusos na ${locale.bairro} (${locale.regiao}).`;

export function generateMetadata(): Metadata {
  // o título já traz o bairro e a marca curta (até 60 caracteres): vale exatamente como escrito
  return buildMetadata({ absoluteTitle: TITLE, description: DESCRIPTION, path: "/tratamentos" });
}

/**
 * /tratamentos (redesenho 2026-12): abertura, os tratamentos em cartões leves agrupados, "por onde
 * começar" em lista de links e o fecho. Tons: osso, papel, osso, papel (o fecho). Tudo servidor.
 */
export default function TratamentosPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Tratamentos", path: "/tratamentos" },
          ]),
          servicesSchema(
            treatments.map((t) => ({ name: t.name, slug: t.slug, excerpt: t.excerpt })),
          ),
        ]}
      />

      <PageHero
        kicker="Tratamentos"
        title="Cuidados completos para a saúde e a estética do seu sorriso"
        lede="Cada tratamento começa com uma avaliação. Veja abaixo o que cada um envolve e escolha por onde começar."
        breadcrumbs={[{ name: "Início", href: "/" }, { name: "Tratamentos" }]}
        actions={
          <>
            <WhatsAppCTA location="treatments_hero" />
            <AgendarCTA location="treatments_hero" variant="contorno" />
          </>
        }
      />
      <TratamentoLista />
      <TratamentoCaminhos />
      <CTASection tone="papel" />
    </>
  );
}
