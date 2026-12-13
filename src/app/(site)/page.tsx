/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */

/* eslint-disable @next/next/no-img-element */
import { Icon } from "@/components/experience/icon";
import { whatsappLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { locale, siteConfig } from "@/lib/site-config";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { homeFaqs } from "@/lib/content";
import { Experience } from "@/components/experience/page";
import { Gallery } from "@/components/experience/gallery";
import {
  VisitFAQ,
  Calm,
  Visit,
  Emergency,
  Location,
  Invite,
  Guide,
} from "@/components/experience/sections";
import { Collection } from "@/components/experience/collection";
import { Opening } from "@/components/experience/opening";

export const metadata: Metadata = buildMetadata({
  title: `Dentista particular na ${locale.regiao}, SP | Dra. Ana Beatriz`,
  description: `Dentista particular em ${locale.cidade}, na ${locale.bairro} (zona norte). Atende pacientes de todas as regiões da cidade, sem pressão. Agende pelo WhatsApp.`,
  path: "/",
});
export default function HomePage() {
  return (
    <Experience path="/">
      <JsonLd data={faqSchema(homeFaqs)} />
      <Opening />
      <Guide />
      <Gallery />
      <Emergency />
      <section id="a-doutora" className="bio rise">
        <div className="wrap cols">
          <div className="bioimg">
            <img
              loading="lazy"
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
            <h2>
              Olá, sou a<br />
              <em>Dra. Ana Beatriz.</em>
            </h2>
            <p className="caption">
              {siteConfig.doctorName} · Cirurgiã-dentista · {siteConfig.cro}
            </p>
            <p>
              Antes de olhar para os seus dentes, quero ouvir o que trouxe você até aqui. Pode ser
              um incômodo ao mastigar, uma dúvida sobre o seu sorriso ou a vontade de voltar a se
              cuidar depois de muito tempo.
            </p>
            <p>
              Na consulta, explico o que encontrei, quais são as opções e o que pode esperar. Você
              decide quando começar.
            </p>
            <div className="bio-links">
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
              <a className="btn outline" href="/sobre">
                Conheça minha trajetória
              </a>
              <button className="storybtn" aria-haspopup="dialog" aria-controls="story">
                <span>
                  <Icon name="play" />
                </span>
                Minha apresentação
              </button>
            </div>
          </div>
        </div>
      </section>
      <Collection />
      <Visit />
      <Calm />
      <VisitFAQ items={homeFaqs} />
      <Location />
      <Invite />
    </Experience>
  );
}
