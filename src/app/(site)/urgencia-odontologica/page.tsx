/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { Icon } from "@/components/experience/icon";
import { waContextForPath, waMessages, whatsappLink } from "@/lib/whatsapp";
import { Topicos } from "@/components/experience/apoio";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { locale, localeTexto, siteConfig } from "@/lib/site-config";
import {
  breadcrumbSchema,
  buildMetadata,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo";
import { comFaqsAprovadas } from "@/lib/faqs-aprovadas";
import { Experience } from "@/components/experience/page";
import { AuthorshipLine } from "@/components/ui/authorship-line";
import { VisitFAQ, Invite } from "@/components/experience/sections";

const PATH = "/urgencia-odontologica";
const TITLE = `Urgência odontológica na ${locale.regiao} | Dra. Ana Beatriz`;
const DESCRIPTION = `Dor de dente, gengiva inchada ou siso inflamado? Fale com a Dra. Ana pelo WhatsApp. ${locale.bairro}, ${localeTexto("regiaoZona")}.`;

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: DESCRIPTION,
  path: PATH,
});
const faqs = [
  {
    q: "A Dra. Ana atende urgência no mesmo dia?",
    a: "Conforme a agenda. Ao descrever o caso pelo WhatsApp, você recebe a orientação inicial, e a Dra. Ana informa o primeiro horário disponível.",
  },
  {
    q: "Dor de dente é sempre urgência?",
    a: "Nem sempre, mas dor não deve ser ignorada. Mesmo uma dor leve que vai e volta pode indicar algo que merece avaliação. Fale com a Dra. Ana para entender o momento certo para o atendimento.",
  },
  {
    q: "O que é caso de consultório e o que é caso de pronto-socorro?",
    a: "Dor de dente, dente quebrado, sangramento na gengiva, abscesso, siso inflamado ou restauração que caiu podem ser atendidos no consultório. Dificuldade para respirar ou engolir, inchaço que cresce rápido no rosto ou no pescoço, febre alta com inchaço, desmaio ou trauma na cabeça: ligue 192 (SAMU) ou vá a um pronto-socorro agora.",
  },
  {
    q: "O que fazer se um dente saiu inteiro?",
    a: "Guarde o dente em soro fisiológico ou leite e leve o quanto antes. Fale com a Dra. Ana pelo WhatsApp para receber orientação.",
  },
  {
    q: "Como funciona o valor de um atendimento de urgência?",
    a: "O atendimento é particular. O foco inicial é aliviar a dor e estabilizar a situação; depois, a Dra. Ana explica com transparência os próximos passos e o orçamento, sem compromisso de fechar tratamento na hora.",
  },
];
const todasFaqs = comFaqsAprovadas(PATH, faqs);
export default function UrgenciaOdontologicaPage() {
  return (
    <Experience path="/urgencia-odontologica" title="Urgência odontológica">
      <JsonLd
        data={[
          medicalWebPageSchema({
            path: PATH,
            name: TITLE,
            description: `Orientação e atendimento de urgência odontológica com a Dra. Ana Beatriz, na ${localeTexto("bairroRegiaoCidade")}.`,
          }),
          faqSchema(exclusiveFaqs(todasFaqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Urgência odontológica", path: PATH },
          ]),
        ]}
      />
      <section className="wrap top">
        <div>
          <span className="tag">Atendimento conforme a agenda</span>
          <h1>
            Urgência <em>odontológica.</em>
          </h1>
          <p>
            Para verificar um encaixe, ligue ou envie uma mensagem. O consultório não oferece
            plantão 24 horas. A orientação por mensagem não substitui o exame.
          </p>
          <div className="warning">
            <h2>Quando procurar um pronto-socorro</h2>
            <p>
              Se houver dificuldade para respirar ou engolir, inchaço rápido no rosto ou pescoço,
              febre alta com inchaço, desmaio, trauma na cabeça ou sangramento intenso que não para,
              procure um pronto-socorro agora ou <a href="tel:192">ligue para o SAMU 192</a>. Não
              espere resposta pelo WhatsApp.
            </p>
          </div>
          <div className="actions">
            <a className="btn primary" href={"tel:+" + siteConfig.phone}>
              <Icon name="phone" />
              Ligar {siteConfig.phoneDisplay}
            </a>
            <a
              className="btn primary"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappLink(
                "Olá, Dra. Ana! Vim pelo site e preciso verificar se há encaixe para atendimento de urgência.",
              )}
            >
              <Icon name="wa" />
              Consultar encaixe
            </a>
          </div>
        </div>
      </section>
      <section className="pad pastel">
        <div className="wrap cols">
          <div>
            <span className="tag">Sinais de atenção</span>
            <h2>
              Quando buscar um <em>dentista?</em>
            </h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Dor ou inchaço</h3>
              <p>
                Dor intensa, siso inflamado, pus na gengiva e sensibilidade súbita precisam de
                avaliação rápida. Se não conseguir um horário, procure um serviço de urgência
                odontológica.
              </p>
            </li>
            <li>
              <h3>Batida ou fratura</h3>
              <p>
                Se um dente saiu, mudou de posição ou quebrou, procure atendimento imediatamente. O
                tempo é importante em casos de trauma.
              </p>
            </li>
            <li>
              <h3>Coroa ou restauração solta</h3>
              <p>
                Evite mastigar sobre a área afetada. Se tiver a peça, leve ao consultório para
                avaliação.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <Topicos
        id="como-funciona"
        tag="Passo a passo"
        titulo="Como funciona o"
        destaque="atendimento de urgência."
        intro="O atendimento de urgência acontece conforme a agenda. Quanto antes você escrever, mais cedo a Dra. Ana consegue orientar e verificar um encaixe."
        items={[
          {
            title: "Fale pelo WhatsApp",
            text: "Descreva o que você está sentindo e o que aconteceu, com calma, no seu tempo.",
          },
          {
            title: "Receba orientação",
            text: "A Dra. Ana orienta os primeiros cuidados para aliviar o desconforto até o atendimento.",
          },
          {
            title: "Horário combinado",
            text: `A Dra. Ana define um horário de atendimento no consultório da ${locale.bairro}, ${locale.zona}, com prioridade para urgências.`,
          },
          {
            title: "O atendimento",
            text: "No atendimento, o foco é aliviar a dor, com cuidado com o seu conforto.",
          },
        ]}
      >
        <a
          className="btn primary"
          target="_blank"
          rel="noopener noreferrer"
          href={whatsappLink(waMessages.urgency)}
        >
          <Icon name="wa" />
          Falar agora pelo WhatsApp
        </a>
        <a className="btn outline" href={`tel:+${siteConfig.phone}`}>
          <Icon name="phone" />
          Ligar {siteConfig.phoneDisplay}
        </a>
      </Topicos>
      <div className="wrap relatedwrap">
        <section className="related">
          <h2>Perguntas sobre urgência</h2>
          <a href="/duvidas/dor-de-dente-a-noite-o-que-fazer-ate-conseguir-atendimento">
            O que fazer com dor de dente à noite até conseguir atendimento?
            <Icon name="next" />
          </a>
          <a href="/duvidas/dente-quebrado-o-que-fazer-antes-de-chegar-ao-dentista">
            O que fazer com um dente quebrado antes de chegar ao dentista?
            <Icon name="next" />
          </a>
          <a href="/duvidas/dente-que-saiu-inteiro-como-guardar-e-por-que-o-tempo">
            Como guardar um dente que saiu inteiro e por que agir rápido?
            <Icon name="next" />
          </a>
          <a href="/duvidas/inchaco-no-rosto-por-causa-de-um-dente-quando-e-grave">
            Quando o inchaço no rosto causado por um dente é grave?
            <Icon name="next" />
          </a>
          <a href="/duvidas/dor-de-dente-e-caso-de-pronto-socorro-ou-de-dentista">
            Dor de dente é caso de pronto-socorro ou de dentista?
            <Icon name="next" />
          </a>
          <a href="/duvidas/restauracao-que-caiu-e-urgencia">
            Restauração que caiu é urgência?
            <Icon name="next" />
          </a>
          <a href="/duvidas/o-que-e-um-abscesso-na-gengiva-e-o-que-fazer">
            O que é um abscesso na gengiva e o que fazer?
            <Icon name="next" />
          </a>
          <a href="/duvidas/sangramento-na-gengiva-que-nao-para-o-que-fazer">
            O que fazer se o sangramento na gengiva não parar?
            <Icon name="next" />
          </a>
        </section>
      </div>
      <VisitFAQ items={todasFaqs} />
      <div className="wrap pt-8">
        <AuthorshipLine />
      </div>
      <Invite message={waContextForPath(PATH).message} />
    </Experience>
  );
}
