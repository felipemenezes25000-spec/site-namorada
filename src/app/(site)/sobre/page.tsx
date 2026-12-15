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
import { Declaracao } from "@/components/experience/apoio";
import { linksDuvidas } from "@/lib/duvidas";
import { treatments } from "@/lib/treatments";

const TITLE = "Dra. Ana Beatriz Lemos Souza | Cirurgiã-dentista em SP";
const registro = linksDuvidas({ clusters: ["confianca"] }, "Registro profissional");

// `buildMetadata` acrescenta o sufixo da marca quando o nome completo não está no título;
// aqui o título traz o nome completo (entidade para buscadores e IAs), então é fixado por cima.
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
              <a href="/tratamentos/cirurgia-oral">pequenas cirurgias orais</a>.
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
      <Declaracao
        id="vocacao"
        tag="Como trabalha"
        titulo="Uma vocação para"
        destaque="cuidar das pessoas."
        pastel
      >
        <p>
          A Dra. Ana Beatriz escolheu a área da saúde por vontade de cuidar do próximo. Sempre
          atenta ao bem-estar de quem está ao redor, encontrou na Odontologia a união entre o rigor
          da prática clínica e o cuidado humano.
        </p>
        <p>
          Para ela, a Odontologia vai além do dente. O cuidado considera a identidade de cada
          pessoa, a função da mastigação e da fala e o modo como ela se sente com o próprio sorriso.
          O sorriso está presente em todas as esferas da vida: de comer e falar com clareza até a
          autoestima e a estética.
        </p>
        <p>
          Cuidar do sorriso é, essencialmente, cuidar do que move o seu bem-estar todos os dias. O
          atendimento é particular e recebe pacientes de{" "}
          <a href="/dentista-particular-sao-paulo">todas as regiões de São Paulo</a>.
        </p>
      </Declaracao>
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
          {registro?.itens.map(({ pergunta, slug }) => (
            <p key={slug}>
              <a className="textlink" href={`/duvidas/${slug}`}>
                {pergunta}
                <Icon name="next" />
              </a>
            </p>
          ))}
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
            <h3>Dentes inclusos e pequenas cirurgias orais</h3>
            <p>Cursos na ABO Central e no IOA.</p>
          </li>
        </ol>
      </section>
      <div className="wrap relatedwrap">
        <nav className="related" aria-labelledby="areas-titulo">
          <h2 id="areas-titulo">Tratamentos</h2>
          {treatments.map((t) => (
            <a key={t.slug} href={`/tratamentos/${t.slug}`}>
              {t.name}
              <Icon name="next" />
            </a>
          ))}
        </nav>
      </div>
      <Location />
      <Invite />
    </Experience>
  );
}
