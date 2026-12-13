/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */

import { Icon } from "@/components/experience/icon";
import { whatsappLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { alcance, locale, localeTexto, siteConfig } from "@/lib/site-config";
import { Topicos } from "@/components/experience/apoio";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { Experience } from "@/components/experience/page";
import { Emergency, Invite, Location } from "@/components/experience/sections";

const TITLE = "Contato da Dra. Ana Beatriz | Dentista na Freguesia do Ó";

// O título fixado segue o DESIGN.md 6.4 (56 caracteres, com o nome da doutora). title, og:title e
// twitter:title são o mesmo texto: `buildMetadata` ainda não aceita `absoluteTitle`, então os três
// são fixados aqui.
const base = buildMetadata({
  title: TITLE,
  description: `Fale com a Dra. Ana Beatriz por WhatsApp, telefone, e-mail ou Instagram. Consultório na ${localeTexto("bairroRegiao")}, ${locale.zona}.`,
  path: "/contato",
});

export const metadata: Metadata = {
  ...base,
  title: { absolute: TITLE },
  openGraph: { ...base.openGraph, title: TITLE },
  twitter: { ...base.twitter, title: TITLE },
};
export default function ContatoPage() {
  return (
    <Experience path="/contato" title="Contato">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ])}
      />
      <section className="wrap contact cols">
        <div>
          <span className="tag">Contato</span>
          <h1>
            Fale com a<br />
            <em>Dra. Ana.</em>
          </h1>
          <p>
            Para marcar sua avaliação, confirmar um retorno ou tirar dúvidas, escolha o canal que
            preferir.
          </p>
          <a className="btn outline" href="/agendamento">
            <Icon name="calendar" />
            Solicitar horário
          </a>
        </div>
        <div className="contactlist">
          <a
            href={whatsappLink(
              "Olá, Dra. Ana! Vim pelo site e gostaria de agendar uma consulta particular. Quais horários estão disponíveis?",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="wa" />
            <span>
              <small>WhatsApp</small>
              {siteConfig.phoneDisplay}
            </span>
            <Icon name="next" />
          </a>
          <a href={"tel:+" + siteConfig.phone}>
            <Icon name="phone" />
            <span>
              <small>Telefone</small>
              {siteConfig.phoneDisplay}
            </span>
            <Icon name="next" />
          </a>
          <a href={"mailto:" + siteConfig.email}>
            <Icon name="mail" />
            <span>
              <small>E-mail</small>
              {siteConfig.email}
            </span>
            <Icon name="next" />
          </a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="ig" />
            <span>
              <small>Instagram</small>
              {siteConfig.instagram}
            </span>
            <Icon name="next" />
          </a>
        </div>
      </section>
      <section className="wrap cols inquiry" hidden>
        <div>
          <span className="tag">Mensagem pelo WhatsApp</span>
          <h2>
            Como posso <em>ajudar?</em>
          </h2>
          <p>
            Escolha o assunto e confira a mensagem. Você ainda pode editar o texto no WhatsApp antes
            de enviar.
          </p>
        </div>
        <form className="bookingbox" id="inquiry">
          <label htmlFor="question">Sobre o que você quer conversar?</label>
          <div className="select">
            <select id="question">
              <option
                value={whatsappLink(
                  "Olá, Dra. Ana! Vim pelo site e gostaria de saber quais horários estão disponíveis para uma primeira consulta.",
                )}
              >
                Horários disponíveis
              </option>
              <option
                value={whatsappLink(
                  "Olá, Dra. Ana! Vim pelo site e gostaria de saber o valor da primeira consulta e as formas de pagamento.",
                )}
              >
                Valor da consulta
              </option>
              <option
                value={whatsappLink(
                  "Olá, Dra. Ana! Vim pelo site e gostaria de combinar a data do meu retorno.",
                )}
              >
                Retorno
              </option>
              <option
                value={whatsappLink(
                  "Olá, Dra. Ana! Vim pelo site e preciso remarcar uma consulta. Como posso fazer isso?",
                )}
              >
                Remarcar uma consulta
              </option>
              <option
                value={whatsappLink(
                  "Olá, Dra. Ana! Vim pelo site e gostaria de confirmar o endereço e saber como chegar ao consultório.",
                )}
              >
                Como chegar
              </option>
            </select>
            <Icon name="down" />
          </div>
          <p role="status"></p>
          <a
            className="btn primary"
            id="inquiry-send"
            rel="noopener noreferrer"
            target="_blank"
            href={whatsappLink(
              "Olá, Dra. Ana! Vim pelo site e gostaria de saber quais horários estão disponíveis para uma primeira consulta.",
            )}
          >
            <Icon name="wa" />
            Abrir WhatsApp
          </a>
        </form>
      </section>
      <Topicos
        id="como-agendar"
        tag="Como agendar"
        titulo="Do primeiro contato à"
        destaque="consulta."
        items={[
          {
            title: "Escolha o canal",
            text: `Pelo WhatsApp ou telefone ${siteConfig.whatsappDisplay}, pelo formulário do site ou por e-mail. Conte o que você precisa, sem pressa.`,
          },
          {
            title: "Combine dia, horário e local",
            text: `O atendimento é particular e a Dra. Ana ${alcance.frase}. Além do consultório da ${siteConfig.address.neighborhood}, ela ${alcance.outrosLocais}. Não há atendimento em domicílio.`,
          },
          {
            title: "Confirme antes de sair",
            text: "Antes de sair, confira por mensagem o endereço, o dia e o horário combinados.",
          },
        ]}
        pastel
      />
      <Location />
      <Emergency />
      <Invite />
    </Experience>
  );
}
