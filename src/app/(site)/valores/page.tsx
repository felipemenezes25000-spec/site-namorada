/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */

import { Icon } from "@/components/experience/icon";
import { whatsappLink } from "@/lib/whatsapp";
import { waContextForPath } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { localeTexto } from "@/lib/site-config";
import {
  breadcrumbSchema,
  buildMetadata,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo";
import { comFaqsAprovadas } from "@/lib/faqs-aprovadas";
import { Experience } from "@/components/experience/page";
import { VisitFAQ, Invite } from "@/components/experience/sections";

const PATH = "/valores";
const TITLE = "Como funcionam valores e orçamento na Freguesia do Ó";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: `Atendimento particular, ${localeTexto("regiaoZona")}. O valor da avaliação é informado ao agendar; o orçamento, só depois do exame.`,
  path: PATH,
});
const faqs = [
  {
    q: "O atendimento é particular?",
    a: "Sim. O atendimento é particular, sem convênios ou planos de saúde.",
  },
  {
    q: "Por que o orçamento do tratamento não é passado por WhatsApp?",
    a: "Porque o tratamento depende do exame clínico, e um valor dado sem examinar poderia criar expectativas incorretas. O orçamento é apresentado depois da avaliação. Já o valor da consulta de avaliação é informado pelo WhatsApp ao agendar.",
  },
  {
    q: "Posso levar o orçamento para pensar?",
    a: "Pode, sim. Você recebe o plano por etapas, leva para casa se quiser e responde quando se sentir seguro. Não existe venda na consulta.",
  },
];
const todasFaqs = comFaqsAprovadas(PATH, faqs);
const pageSchema = medicalWebPageSchema({
  path: PATH,
  name: TITLE,
  description:
    "Como funcionam os valores no atendimento da Dra. Ana Beatriz: atendimento particular e orçamento apresentado após a avaliação clínica.",
});
export default function ValoresPage() {
  return (
    <Experience path="/valores" title="Valores e pagamento">
      <JsonLd
        data={[
          pageSchema,
          faqSchema(exclusiveFaqs(todasFaqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Como funcionam os valores", path: PATH },
          ]),
        ]}
      />
      <section className="wrap top split">
        <div>
          <span className="tag">Atendimento particular</span>
          <h1>
            Valores e <em>pagamento.</em>
          </h1>
          <p>
            A avaliação é uma consulta particular. Antes de marcar, você pode perguntar o valor e as
            formas de pagamento diretamente à Dra. Ana.
          </p>
          <div className="actions">
            <a
              className="btn primary"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappLink(
                "Olá, Dra. Ana! Vim pelo site e gostaria de saber o valor da avaliação e as formas de pagamento.",
              )}
            >
              <Icon name="wa" />
              Consultar o valor
            </a>
            <a className="btn outline" href="/primeira-consulta">
              Primeira consulta
            </a>
          </div>
        </div>
        <div className="visual">
          <small className="art-caption">Imagem ilustrativa</small>
          <span aria-hidden="true" className="vignette shot2"></span>
        </div>
      </section>
      <section className="pad pastel">
        <div className="wrap cols">
          <div>
            <span className="tag">Planejamento</span>
            <h2>
              O que entra no <em>orçamento?</em>
            </h2>
          </div>
          <ol className="steps">
            <li>
              <h3>A avaliação</h3>
              <p>
                O exame mostra quais dentes precisam de atenção e se é necessário pedir imagens
                complementares.
              </p>
            </li>
            <li>
              <h3>As alternativas</h3>
              <p>
                A Dra. Ana explica as opções, os materiais, o número de consultas e o que cada
                alternativa envolve.
              </p>
            </li>
            <li>
              <h3>As prioridades</h3>
              <p>
                Você recebe uma proposta depois do exame. Pode levá-la para casa e perguntar o que é
                possível organizar por etapas.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <VisitFAQ items={todasFaqs} />
      <Invite message={waContextForPath(PATH).message} />
    </Experience>
  );
}
