import type { Metadata } from "next";
import {
  breadcrumbSchema,
  buildMetadata,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo";
import { locale, localeTexto } from "@/lib/site-config";
import { respostas } from "@/lib/content";
import { waMessages } from "@/lib/whatsapp";
import { comFaqsAprovadas } from "@/lib/faqs-aprovadas";
import { linksDuvidas } from "@/lib/duvidas";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PhoneCTA, WhatsAppCTA } from "@/components/ui/cta";
import { PageHero } from "@/components/sections/page-hero";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import { ApoioAutoria } from "@/components/sections/apoio-autoria";
import { ApoioAviso } from "@/components/sections/apoio-aviso";
import { ApoioCabeca } from "@/components/sections/apoio-cabeca";
import { ApoioLista, ApoioListas } from "@/components/sections/apoio-lista";
import { ApoioPassos } from "@/components/sections/apoio-passos";

const PATH = "/urgencia-odontologica";
const TITLE = `Urgência odontológica na ${locale.regiao} | Dra. Ana Beatriz`;
const DESCRIPTION = `Dor de dente, gengiva inchada ou siso inflamado? Fale com a Dra. Ana pelo WhatsApp. ${locale.bairro}, ${localeTexto("regiaoZona")}.`;

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

/**
 * Triagem em duas listas que nunca se sobrepõem. Texto a validar pela Dra. Ana antes de ir ao ar
 * como definitivo. Consultório: o que a Dra. Ana atende. Emergência: o que não espera resposta
 * de WhatsApp (192 ou pronto-socorro).
 */
const whenToSeek = [
  "Dor de dente intensa ou latejante",
  "Dente quebrado, trincado ou que saiu do lugar (batida na boca)",
  "Sangramento na gengiva que não para",
  "Abscesso (pus) na gengiva, sem dificuldade para respirar ou engolir",
  "Siso inflamado ou dolorido",
  "Sensibilidade intensa e súbita",
  "Restauração, faceta ou coroa que caiu ou quebrou",
];

const emergencySigns = [
  "Dificuldade para respirar ou engolir",
  "Inchaço que cresce rápido no rosto ou no pescoço",
  "Febre alta com inchaço",
  "Desmaio",
  "Trauma na cabeça",
];

const whatToDo = [
  "Respire fundo e tente manter a calma.",
  "Para inchaço, use compressa fria por fora do rosto (nunca calor).",
  "Evite alimentos muito quentes, gelados ou duros do lado afetado.",
  "Se um dente inteiro saiu, guarde-o em soro fisiológico ou leite e leve o quanto antes.",
  "Não coloque aspirina ou outros comprimidos diretamente sobre a gengiva.",
  "Analgésicos só conforme orientação: evite se automedicar.",
];

const steps = [
  {
    title: "Fale pelo WhatsApp",
    description: "Descreva o que você está sentindo e o que aconteceu, com calma, no seu tempo.",
  },
  {
    title: "Receba orientação",
    description:
      "A Dra. Ana orienta os primeiros cuidados para aliviar o desconforto até o atendimento.",
  },
  {
    title: "Horário combinado",
    description: `A Dra. Ana define um horário de atendimento no consultório da ${locale.bairro}, ${locale.zona}, com prioridade para urgências.`,
  },
  {
    title: "O atendimento",
    description: "No atendimento, o foco é aliviar a dor, com cuidado com o seu conforto.",
  },
];

/** A mesma lista vai ao <FAQ> (via FAQSection) e ao JSON-LD; nenhuma pergunta repete a da home. */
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

/**
 * /urgencia-odontologica (briefing 7.2): página de destino de anúncio, sem alarmismo. osso (abertura com
 * WhatsApp e telefone, aviso de emergência e disponibilidade conforme a agenda) · papel (quando
 * procurar o consultório e quando ligar 192) · osso (o que fazer) · noite (como funciona) · osso (faixa
 * de ação) · papel (dúvidas) · osso (autoria).
 */
/** Perguntas da página + respostas aprovadas pela Dra. Ana que não repetem nenhuma (faqs-aprovadas.ts). */
const todasFaqs = comFaqsAprovadas(PATH, faqs);

export default function UrgenciaOdontologicaPage() {
  return (
    <>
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

      <PageHero
        tone="osso"
        kicker="Urgência odontológica"
        title="Está com dor ou um problema que não pode esperar?"
        lede="Fale com a Dra. Ana pelo WhatsApp. Você recebe orientação inicial, e ela combina o atendimento o quanto antes, conforme a agenda."
        breadcrumbs={[{ name: "Início", href: "/" }, { name: "Urgência odontológica" }]}
        actions={
          <>
            <WhatsAppCTA location="urgency_hero" message={waMessages.urgency} />
            <PhoneCTA location="urgency_hero" label="Ligar" />
          </>
        }
        note={
          <div className="grid gap-3">
            <ApoioAviso />
            <p className="t-cap m-0">{respostas.orientacaoWhatsapp}</p>
          </div>
        }
      />

      <Section tone="papel" id="quando-procurar" aria-labelledby="quando-procurar-titulo">
        <Container>
          <ApoioCabeca
            id="quando-procurar-titulo"
            kicker="Sinais que pedem atenção"
            title="Quando procurar atendimento de urgência"
          >
            Alguns sinais pedem cuidado o quanto antes. Se você se identificar com qualquer um
            deles, fale com a Dra. Ana.
          </ApoioCabeca>
          <ApoioListas>
            <ApoioLista
              id="consultorio-titulo"
              variante="neutra"
              title="Fale com a Dra. Ana se notar"
              items={whenToSeek}
            />
            <ApoioLista
              id="pronto-socorro-titulo"
              variante="alerta"
              rotulo="Emergência"
              title="Quando ligar 192 ou ir a um pronto-socorro"
              intro="Estes sinais não esperam resposta de WhatsApp. Ligue 192 (SAMU) ou vá a um pronto-socorro agora:"
              items={emergencySigns}
            />
          </ApoioListas>
        </Container>
      </Section>

      <Section tone="osso" id="enquanto-isso" aria-labelledby="enquanto-isso-titulo">
        <Container>
          <ApoioCabeca
            id="enquanto-isso-titulo"
            kicker="Primeiros cuidados"
            title="O que fazer enquanto você espera a resposta"
          >
            Estas orientações simples ajudam a reduzir o desconforto até o atendimento. Vá com
            calma.
          </ApoioCabeca>
          <ApoioPassos modo="lista" items={whatToDo.map((t) => ({ title: t }))} />
        </Container>
      </Section>

      <Section tone="noite" id="como-funciona" aria-labelledby="como-funciona-titulo">
        <Container>
          <ApoioCabeca
            id="como-funciona-titulo"
            kicker="Passo a passo"
            title="Como funciona o atendimento de urgência"
          />
          <ApoioPassos items={steps} />
        </Container>
      </Section>

      {/* fecho no mesmo componente das outras páginas, com o telefone no lugar do formulário */}
      <CTASection
        id="agora"
        tone="osso"
        eyebrow="Não espere"
        title="Está com dor agora?"
        description="Fale com a Dra. Ana pelo WhatsApp e receba orientação para aliviar o desconforto até o atendimento. Se preferir, ligue."
        message={waMessages.urgency}
        location="urgency_midpage"
        secondary={<PhoneCTA location="urgency_midpage" variant="contorno-claro" />}
      />

      <FAQSection
        items={todasFaqs}
        duvidas={linksDuvidas({ clusters: ["urgencia"] }, "Mais dúvidas sobre urgência")}
        tone="papel"
        eyebrow="Dúvidas sobre urgência"
        title="Perguntas frequentes"
        whatsappMessage={waMessages.urgency}
      />

      <ApoioAutoria tone="osso" />
    </>
  );
}
