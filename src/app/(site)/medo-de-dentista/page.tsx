/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */

import { Icon } from "@/components/experience/icon";
import { waContextForPath, waMessages, whatsappLink } from "@/lib/whatsapp";
import { linksDuvidas } from "@/lib/duvidas";
import { Declaracao, LeiaTambem, Topicos } from "@/components/experience/apoio";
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
import { respostas } from "@/lib/content";
import { comFaqsAprovadas } from "@/lib/faqs-aprovadas";
import { Experience } from "@/components/experience/page";
import { AuthorshipLine } from "@/components/ui/authorship-line";
import { VisitFAQ, Invite } from "@/components/experience/sections";

const PATH = "/medo-de-dentista";
const TITLE = "Dentista para quem tem medo, em São Paulo | Dra. Ana Beatriz";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: `Medo de ir ao dentista? Na ${localeTexto("bairroRegiao")}, a Dra. Ana começa pela conversa e segue no seu ritmo, com pausas combinadas com você.`,
  path: PATH,
});
const feelings = [
  {
    title: "Medo da dor durante o atendimento",
    text: "É um receio comum. Aqui, o atendimento é feito com atenção ao conforto em cada etapa, e você pode avisar quando quiser uma pausa.",
  },
  {
    title: "Vergonha do estado atual dos dentes",
    text: "Não existe julgamento. O ponto de partida é sempre onde você está hoje, com acolhimento.",
  },
  {
    title: "Experiências ruins no passado",
    text: "Uma vivência difícil deixa marcas. Aqui, a proposta é construir uma nova relação, com calma.",
  },
  {
    title: "Ansiedade com barulhos, agulhas ou o ambiente",
    text: "Tudo é explicado antes, no seu tempo, para que nada chegue de surpresa.",
  },
  {
    title: "Vergonha de ter demorado a voltar",
    text: "Retomar os cuidados é sempre bem-vindo. O foco é ajudar, não cobrar pelo tempo que passou.",
  },
];
const care = [
  {
    title: "Escuta sem pressa",
    text: "Antes de qualquer procedimento, a conversa. A primeira consulta pode ser apenas uma conversa e avaliação.",
  },
  {
    title: "Cada passo explicado",
    text: "Tudo é dito em linguagem simples, antes de começar, para você ter clareza e controle.",
  },
  {
    title: "Anestesia e pausas combinadas com você",
    text: "Você pode pedir uma pausa ou combinar um sinal a qualquer momento. A anestesia é aplicada com cuidado para o seu conforto.",
  },
  {
    title: "Ritmo respeitado",
    text: "Nada é feito com pressa e você não precisa resolver tudo no mesmo dia. O ambiente é calmo e acolhedor, do primeiro contato ao retorno.",
  },
];
const faqs = [
  {
    q: "E se eu sentir vergonha do estado dos meus dentes?",
    a: "Ninguém vai julgar você. A função da consulta é justamente acolher e ajudar, partindo de onde você está hoje. Muita gente chega exatamente assim e dá o primeiro passo com tranquilidade.",
  },
  {
    q: "Posso pedir para parar se a ansiedade aparecer?",
    a: "Pode, sim, a qualquer momento. O atendimento respeita o seu ritmo e o seu conforto. Combinar sinais e pausas faz parte de um cuidado humanizado.",
  },
  {
    q: "Faz muito tempo que não vou ao dentista. Tem problema?",
    a: "Nenhum. Retomar os cuidados é sempre possível, e a avaliação serve para organizar prioridades com calma, sem cobrança.",
  },
  {
    q: "A primeira consulta já envolve procedimento?",
    a: "Não necessariamente. A primeira consulta pode ser apenas uma conversa e avaliação. Nada é feito sem a sua autorização e sem que você esteja confortável.",
  },
  {
    q: "Posso conversar antes de decidir marcar?",
    a: `Sim. Você pode falar pelo WhatsApp para tirar dúvidas, contar o que sente e entender como funciona antes de agendar. Sem compromisso. ${respostas.orientacaoWhatsapp}`,
  },
  {
    q: "Vou saber o que vai acontecer antes de cada etapa?",
    a: "Sim. Cada etapa é explicada antes de começar, em linguagem simples, para que você tenha clareza e controle sobre o que acontece.",
  },
];
const todasFaqs = comFaqsAprovadas(PATH, faqs);
const pageSchema = medicalWebPageSchema({
  path: PATH,
  name: TITLE,
  description: `Atendimento acolhedor para quem tem medo ou ansiedade de ir ao dentista, com a Dra. Ana Beatriz, na ${localeTexto("bairroRegiao")}.`,
});
export default function MedoDeDentistaPage() {
  return (
    <Experience path="/medo-de-dentista" title="Medo de dentista">
      <JsonLd
        data={[
          pageSchema,
          faqSchema(exclusiveFaqs(todasFaqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Medo de dentista", path: PATH },
          ]),
        ]}
      />
      <section className="wrap top split">
        <div>
          <span className="tag">Atendimento acolhedor</span>
          <h1>
            Medo de dentista? <em>No seu ritmo.</em>
          </h1>
          <p>
            Se faz tempo que você não vai ao dentista ou se uma experiência anterior foi difícil,
            pode contar isso já no primeiro contato. A primeira visita pode ser dedicada à conversa
            e à avaliação.
          </p>
          <div className="actions">
            <a
              className="btn primary"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappLink(
                "Olá, Dra. Ana! Vim pelo site e gostaria de conversar sobre como tornar minha primeira visita mais tranquila.",
              )}
            >
              <Icon name="wa" />
              Conversar com a Dra. Ana
            </a>
            <a className="btn outline" href="#respirar">
              Pausa para respirar
            </a>
          </div>
        </div>
        <div className="visual">
          <small className="art-caption">Imagem ilustrativa</small>
          <span aria-hidden="true" className="vignette shot3"></span>
        </div>
      </section>
      <Topicos
        id="sentimentos"
        tag="Você não está só"
        titulo="Você reconhece algum destes"
        destaque="sentimentos?"
        intro="Se algo aqui soa familiar, saiba que é absolutamente compreensível, e que existe um caminho mais leve para cuidar da sua saúde bucal."
        items={feelings}
      />
      <section className="pad pastel">
        <div className="wrap cols">
          <div>
            <span className="tag">O atendimento</span>
            <h2>
              Você participa de <em>cada etapa.</em>
            </h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Escolha o que contar</h3>
              <p>
                Pode ser o som de um aparelho, o receio da anestesia ou a vergonha de voltar depois
                de muito tempo. A conversa começa pelo que você quer compartilhar.
              </p>
            </li>
            <li>
              <h3>Combine um sinal</h3>
              <p>Levantar a mão pode ser o sinal para interromper o exame e fazer uma pausa.</p>
            </li>
            <li>
              <h3>Pergunte antes de começar</h3>
              <p>
                Você pode pedir para conhecer cada instrumento, entender a próxima etapa ou deixar
                uma decisão para outro dia.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="wrap pad cols breathing" id="respirar">
        <div>
          <span className="tag">Pausa guiada</span>
          <h2>
            Um tempo para <em>respirar.</em>
          </h2>
          <p>
            Se for confortável, inspire por quatro segundos e solte o ar por seis. São três ciclos.
            Você pode parar a qualquer momento e voltar ao seu ritmo habitual.
          </p>
          <button className="btn primary" id="breathe">
            Começar a pausa
          </button>
        </div>
        <div className="breathart">
          <div className="bloom"></div>
          <span role="status" id="phase">
            Respire no seu ritmo
          </span>
        </div>
      </section>
      <Topicos
        id="mais-leve"
        tag="Cuidado humanizado"
        titulo="Como tornamos a experiência"
        destaque="mais leve."
        intro="Cada detalhe do atendimento é pensado para devolver a você a sensação de confiança e controle. O cuidado é construído junto, no seu tempo."
        items={care}
        pastel
      />
      <Declaracao
        id="primeiro-passo"
        tag="Sem pressão"
        titulo="O primeiro passo é só"
        destaque="uma conversa."
        acoes={
          <>
            <a
              className="btn primary"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappLink(waMessages.fear)}
            >
              <Icon name="wa" />
              Falar agora pelo WhatsApp
            </a>
            <a className="btn outline" href="/primeira-consulta">
              Como é a primeira consulta
            </a>
          </>
        }
      >
        <p>
          A primeira consulta é, antes de tudo, uma conversa. Você não precisa chegar sabendo o que
          precisa, nem decidir nada na hora, e não há pressão para fechar tratamento.
        </p>
        <p>
          É um momento para a Dra. Ana entender a sua história, esclarecer dúvidas e, juntos, pensar
          nos próximos passos com calma.
        </p>
      </Declaracao>
      <VisitFAQ items={todasFaqs} />
      <LeiaTambem
        links={linksDuvidas({ clusters: ["medo"] }, "Mais dúvidas sobre medo de dentista")}
      />
      <div className="wrap pt-8">
        <AuthorshipLine />
      </div>
      <Invite message={waContextForPath(PATH).message} />
    </Experience>
  );
}
