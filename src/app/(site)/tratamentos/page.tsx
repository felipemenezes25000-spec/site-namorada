/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
import { treatments } from "@/lib/treatments";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { locale, siteConfig } from "@/lib/site-config";
import { breadcrumbSchema, buildMetadata, servicesSchema } from "@/lib/seo";
import { Experience } from "@/components/experience/page";
import { Cards } from "@/components/experience/gallery";
import { Visit, Emergency, Location, Invite, Guide } from "@/components/experience/sections";
import { Collection } from "@/components/experience/collection";

const TITLE = `Tratamentos odontológicos na ${locale.bairro} | ${siteConfig.doctorFirstName}`;
const DESCRIPTION = `Avaliação, limpeza, clareamento, restaurações, prevenção, cirurgia oral e dentes inclusos, em atendimento particular na ${locale.bairro} (${locale.regiao}), SP.`;

export function generateMetadata(): Metadata {
  // o título já traz o bairro e a marca curta (até 60 caracteres): vale exatamente como escrito
  return buildMetadata({ absoluteTitle: TITLE, description: DESCRIPTION, path: "/tratamentos" });
}
export default function TratamentosPage() {
  return (
    <Experience path="/tratamentos" title="Tratamentos">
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
      <section className="wrap top">
        <div>
          <span className="tag">Tratamentos</span>
          <h1>
            Tratamentos <em>odontológicos</em> na {locale.bairro}
          </h1>
          <p>
            Conheça os procedimentos, o que acontece em cada etapa e quais perguntas levar à
            consulta.
          </p>
        </div>
      </section>
      <div className="gallery-caption wrap">Ilustrações dos procedimentos</div>
      <section className="wrap treatments-grid" id="sumario" aria-label="Tratamentos">
        <Cards />
      </section>
      <Emergency />
      <Collection />
      <Guide />
      <Visit />
      <Location />
      <Invite />
    </Experience>
  );
}
