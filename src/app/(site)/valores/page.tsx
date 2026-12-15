/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */

import { Icon } from "@/components/experience/icon";
import { whatsappLink } from "@/lib/whatsapp";
import { waContextForPath, waMessages } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { locale, localeTexto } from "@/lib/site-config";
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
import { linksDuvidas } from "@/lib/duvidas";
import { Declaracao, LeiaTambem, Topicos } from "@/components/experience/apoio";
import { VisitFAQ, Invite } from "@/components/experience/sections";

const PATH = "/valores";
const TITLE = "Como funcionam valores e orçamento na Freguesia do Ó";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: `Atendimento particular, ${localeTexto("regiaoZona")}. O valor da avaliação é informado ao agendar; o orçamento, só depois do exame.`,
  path: PATH,
});
const principles = [
  {
    title: "Atendimento exclusivamente particular",
    text: `Atendimento particular no consultório da ${locale.bairro}, ${locale.zona}, sem convênios ou planos de saúde, para pacientes de todas as regiões de São Paulo. Cada consulta tem o tempo que o seu caso pede.`,
  },
  {
    title: "Orçamento só após avaliação clínica",
    text: "Cada caso é único: é o diagnóstico que define o que precisa ser feito. Depois da avaliação, você recebe o plano completo, com etapas e orçamento. O valor da consulta de avaliação é informado pelo WhatsApp ao agendar.",
  },
  {
    title: "Sem pressão para fechar na hora",
    text: "Você recebe o plano, leva para casa se quiser, pensa com calma e decide no seu tempo. Não existe venda na consulta.",
  },
  {
    title: "Transparência em cada etapa",
    text: "Antes de qualquer procedimento, você sabe o que será feito, por que está sendo indicado e quanto custa. Sem surpresas no final.",
  },
];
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
      <Topicos
        id="principios"
        tag="Transparência"
        titulo="O que você precisa saber"
        destaque="antes de agendar."
        intro="Quatro princípios que valem para toda consulta."
        items={principles}
      />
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
      <Declaracao
        id="avaliacao-primeiro"
        tag="Avaliação primeiro"
        titulo="Orçamento só depois da"
        destaque="avaliação clínica."
        acoes={
          <>
            <a
              className="btn primary"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappLink(waMessages.default)}
            >
              <Icon name="wa" />
              Agendar pelo WhatsApp
            </a>
            <a className="btn outline" href="/agendamento">
              <Icon name="calendar" />
              Solicitar horário
            </a>
          </>
        }
      >
        <p>
          Cada caso precisa ser examinado antes. Depois da avaliação, a Dra. Ana apresenta o plano
          de tratamento e o orçamento, sem pressão para decidir na hora.
        </p>
        <p>
          Não publicamos tabela de preços porque cada caso depende de avaliação clínica. Mas você
          merece clareza sobre como funciona.
        </p>
      </Declaracao>
      <VisitFAQ items={todasFaqs} />
      <LeiaTambem
        sugerirAvaliacao
        links={linksDuvidas(
          { clusters: ["particular_pagamento"] },
          "Mais dúvidas sobre atendimento particular",
        )}
      />
      <div className="wrap pt-8">
        <AuthorshipLine />
      </div>
      <Invite message={waContextForPath(PATH).message} />
    </Experience>
  );
}
