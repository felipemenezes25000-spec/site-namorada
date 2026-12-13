/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
import { Icon } from "@/components/experience/icon";
import { whatsappLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { locale, localeTexto, siteConfig } from "@/lib/site-config";
import { breadcrumbSchema, buildMetadata, personSchema } from "@/lib/seo";
import { Experience } from "@/components/experience/page";
import { Location, Invite } from "@/components/experience/sections";

const TITLE = "Sobre a Dra. Ana Beatriz | Dentista na Freguesia do Ó";

// `buildMetadata` acrescenta o sufixo da marca quando o nome completo não está no título;
// aqui o título já é o padrão do DESIGN.md 6.4 (53 caracteres), então ele é fixado por cima.
const base = buildMetadata({
  title: TITLE,
  description: `Conheça a ${siteConfig.doctorName}, cirurgiã-dentista (${siteConfig.cro}). Atendimento na ${localeTexto("bairroRegiao")}, ${locale.zona}.`,
  path: "/sobre",
});

export const metadata: Metadata = {
  ...base,
  title: { absolute: TITLE },
  openGraph: { ...base.openGraph, title: TITLE },
  twitter: { ...base.twitter, title: TITLE },
};
export default function SobrePage() {
  return (
    <Experience path="/sobre" title="A doutora">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Sobre", path: "/sobre" },
          ]),
          personSchema({
            sameAs: [siteConfig.lattesUrl],
            alumniOf: ["Centro Universitário Estácio de Brasília", "São Leopoldo Mandic"],
          }),
        ]}
      />
      <section id="a-doutora" className="bio solo">
        <div className="wrap cols">
          <div className="bioimg">
            <img
              loading="eager"
              src="/dra-ana-retrato.jpg"
              alt={`${siteConfig.doctorName}`}
              width="600"
              height="800"
            />
            <span className="directorSign" aria-hidden="true">
              Ana Beatriz
            </span>
          </div>
          <div>
            <span className="tag">A doutora</span>
            <h1>
              Dra. Ana Beatriz
              <br />
              <em>Lemos Souza</em>
            </h1>
            <p className="caption">Cirurgiã-dentista · {siteConfig.cro}</p>
            <p>
              Minha escolha pela odontologia nasceu da vontade de cuidar das pessoas. Pergunto o que
              mais incomoda, o que você espera e o que gostaria de entender melhor antes de decidir.
            </p>
            <p>
              Além das consultas de rotina, realizo{" "}
              <a href="/tratamentos/restauracoes">restaurações</a>,{" "}
              <a href="/tratamentos/clareamento-dental">clareamento</a> e{" "}
              <a href="/tratamentos/cirurgia-oral">pequenas cirurgias orais</a>. Também avalio a
              reposição de dentes perdidos com <a href="/tratamentos/implante">implantes</a>.
            </p>
            <a
              className="btn primary"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappLink(
                "Olá, Dra. Ana! Vim pelo site e gostaria de agendar uma consulta particular. Quais horários estão disponíveis?",
              )}
            >
              <Icon name="wa" />
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>
      <section className="pad wrap cols" id="formacao">
        <div>
          <span className="tag">Trajetória</span>
          <h2>
            Minha <em>formação</em>
          </h2>
          <a
            href={siteConfig.lattesUrl}
            className="textlink spaced"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver currículo Lattes
          </a>
        </div>
        <ol className="steps">
          <li>
            <h3>Odontologia</h3>
            <p>Graduação no Centro Universitário Estácio de Brasília.</p>
          </li>
          <li>
            <h3>Cirurgia Oral Menor</h3>
            <p>Aperfeiçoamento na São Leopoldo Mandic.</p>
          </li>
          <li>
            <h3>Implante dentário</h3>
            <p>Cursos na ABO Central e na APCD Central.</p>
          </li>
          <li>
            <h3>Dentes inclusos e pequenas cirurgias orais</h3>
            <p>Cursos na ABO Central e no IOA.</p>
          </li>
        </ol>
      </section>
      <Location />
      <Invite />
    </Experience>
  );
}
