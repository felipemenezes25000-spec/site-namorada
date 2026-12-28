/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
/* eslint-disable @next/next/no-html-link-for-pages */

import { Icon } from "@/components/experience/icon";
import { whatsappLink } from "@/lib/whatsapp";
import { waContextForPath } from "@/lib/whatsapp";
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
import { PRIMEIRA_CONSULTA_UPDATED, respostas } from "@/lib/content";
import { comFaqsAprovadas } from "@/lib/faqs-aprovadas";
import { Experience } from "@/components/experience/page";
import { AuthorshipLine } from "@/components/ui/authorship-line";
import { linksDuvidas } from "@/lib/duvidas";
import { Declaracao, LeiaTambem, Topicos } from "@/components/experience/apoio";
import { VisitFAQ, Calm, Visit, Invite } from "@/components/experience/sections";

const PATH = "/primeira-consulta";
const TITLE = `Primeira consulta no dentista na ${locale.regiao} | Dra. Ana`;

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: `Como é a primeira consulta com a Dra. Ana Beatriz, na ${localeTexto("regiaoZona")}: conversa, exame, diagnóstico e plano de cuidado.`,
  path: PATH,
});
/** Respostas já publicadas (content.ts e esta página): o que levar, tempo, avaliação, orçamento, idade, convênio. */
const practical = [
  {
    title: "Preciso levar algo?",
    text: "Um documento e, se tiver, radiografias ou exames recentes. Se não tiver, o que for necessário é pedido na própria consulta.",
  },
  { title: "Quanto dura a primeira consulta?", text: respostas.duracao },
  { title: "O que inclui a avaliação?", text: respostas.avaliacaoCompleta },
  { title: "É possível receber um orçamento antes da consulta?", text: respostas.orcamento },
  { title: "Atende crianças?", text: respostas.idade },
  { title: "Atende convênio?", text: respostas.convenio },
];
const faqs = [
  {
    q: "Já saio com o tratamento feito?",
    a: "A primeira consulta é focada em avaliar e planejar. Procedimentos costumam ser agendados nas consultas seguintes, respeitando o seu tempo e as suas prioridades.",
  },
  {
    q: "Por que não dá para saber o valor antes?",
    a: "O orçamento é apresentado após a avaliação, quando já se sabe o que de fato é necessário. Por se tratar de saúde, não é possível dar valores precisos antes de examinar cada caso.",
  },
  {
    q: "O que a Dra. Ana examina?",
    a: "Os dentes, as gengivas e a mordida, com registro fotográfico ou radiografia quando indicado. Depois, ela explica o que encontrou em linguagem simples.",
  },
  {
    q: "E se eu estiver com medo?",
    a: "Conte isso logo no início. A primeira consulta pode ser apenas uma conversa e avaliação, e nada é feito sem a sua autorização e sem que você esteja confortável.",
  },
  {
    q: "Posso conversar antes de marcar?",
    a: `Sim. Você pode falar pelo WhatsApp para tirar dúvidas e entender como funciona antes de agendar, sem compromisso. ${respostas.orientacaoWhatsapp}`,
  },
];
const todasFaqs = comFaqsAprovadas(PATH, faqs);
const medicalSchema = medicalWebPageSchema({
  updatedAt: PRIMEIRA_CONSULTA_UPDATED,
  path: PATH,
  name: TITLE,
  description:
    "Como funciona a primeira consulta com a Dra. Ana Beatriz: conversa, exame clínico, diagnóstico explicado e plano de tratamento.",
});
export default function PrimeiraConsultaPage() {
  return (
    <Experience path="/primeira-consulta" title="Primeira consulta">
      <JsonLd
        data={[
          medicalSchema,
          faqSchema(exclusiveFaqs(todasFaqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Primeira consulta", path: PATH },
          ]),
        ]}
      />
      <section className="wrap top split">
        <div>
          <span className="tag">Primeira consulta</span>
          <h1>
            Sua primeira consulta no <em>dentista.</em>
          </h1>
          <p>
            Reserve de 30 a 45 minutos para conversar, fazer o exame e entender as prioridades. Você
            pode chegar sem saber de qual tratamento precisa.
          </p>
          <div className="actions">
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
            <a className="btn outline" href="/agendamento">
              <Icon name="calendar" />
              Solicitar horário
            </a>
          </div>
        </div>
        <div className="visual">
          <small className="art-caption">Imagem ilustrativa</small>
          <span aria-hidden="true" className="vignette shot1"></span>
        </div>
      </section>
      <Visit dedicated />
      <Topicos
        id="perguntas-praticas-respostas"
        tag="Antes de agendar"
        titulo="Perguntas práticas,"
        destaque="respondidas."
        intro="Você não precisa chegar sabendo qual tratamento precisa. A avaliação existe justamente para isso: uma conversa cuidadosa para entender a sua saúde bucal e organizar as prioridades com clareza."
        items={practical}
        pastel
      />
      <section className="pad wrap cols visit-kit" id="perguntas-praticas">
        <div>
          <span className="tag">Antes de sair</span>
          <h2>
            Prepare sua <em>visita.</em>
          </h2>
          <p>
            Não tem uma radiografia? Você pode marcar mesmo assim. A Dra. Ana orienta se é preciso
            fazer algum exame.
          </p>
          <p className="fine">A lista fica só nesta tela e é apagada quando você sai.</p>
        </div>
        <div>
          <fieldset>
            <legend>Minha lista para a consulta</legend>
            <label>
              <input type="checkbox" />
              <span>Separei um documento de identificação.</span>
            </label>
            <label>
              <input type="checkbox" />
              <span>Anotei os remédios que uso e minhas dúvidas.</span>
            </label>
            <label>
              <input type="checkbox" />
              <span>Separei os exames recentes que já tenho, se houver.</span>
            </label>
            <label>
              <input type="checkbox" />
              <span>Confirmei dia, horário e endereço com o consultório.</span>
            </label>
          </fieldset>
          <div className="check-footer">
            <span role="status">0 de 4 itens prontos</span>
            <button type="button" className="textlink" disabled>
              Recomeçar
            </button>
          </div>
        </div>
      </section>
      <Declaracao
        id="sem-pressa"
        tag="Sem pressão"
        titulo="Você não precisa chegar com"
        destaque="tudo decidido."
        acoes={
          <>
            <a className="btn outline" href="/tratamentos">
              Conhecer os tratamentos
            </a>
            <a className="btn outline" href="/contato">
              Contato e localização
            </a>
          </>
        }
      >
        <p>
          A ideia não é empurrar tratamento, é organizar prioridades. A primeira consulta serve para
          escutar você, entender o que está acontecendo e mostrar, com honestidade, o que merece
          atenção primeiro.
        </p>
        <p>
          Antes de qualquer procedimento, você entende o que foi encontrado, quais caminhos existem
          e o que faz sentido para o seu caso. As decisões são tomadas em conjunto, no seu tempo.
        </p>
      </Declaracao>
      <Calm />
      <VisitFAQ items={todasFaqs} />
      <LeiaTambem
        sugerirAvaliacao
        links={linksDuvidas(
          { clusters: ["primeira_consulta"] },
          "Mais dúvidas sobre a primeira consulta",
        )}
      />
      <div className="wrap pt-8">
        <AuthorshipLine updatedAt={PRIMEIRA_CONSULTA_UPDATED} />
      </div>
      <Invite message={waContextForPath(PATH).message} />
    </Experience>
  );
}
