import type { Metadata } from "next";
import {
  alcance,
  locale,
  localeTexto,
  PAGINA_ALCANCE,
  regioesSP,
  siteConfig,
} from "@/lib/site-config";
import {
  breadcrumbSchema,
  buildMetadata,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo";
import { homeFaqs, respostas } from "@/lib/content";
import { treatments } from "@/lib/treatments";
import { waMessages } from "@/lib/whatsapp";
import { DUVIDAS_PATH, duvidas, type LinksDuvidas } from "@/lib/duvidas";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { IndexList } from "@/components/ui/index-list";
import { AuthorshipLine } from "@/components/ui/authorship-line";
import { AgendarCTA, MapCTA, PhoneCTA, WhatsAppCTA } from "@/components/ui/cta";
import { PageHero } from "@/components/sections/page-hero";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import { ApoioCabeca } from "@/components/sections/apoio-cabeca";
import { ApoioCartoes } from "@/components/sections/apoio-cartoes";
import { ApoioLista } from "@/components/sections/apoio-lista";
import { ApoioDeclaracao } from "@/components/sections/apoio-declaracao";

const PATH = PAGINA_ALCANCE;
/** Data da criação desta página: vai à linha de autoria e ao `dateModified`, juntas. */
const ATUALIZADA = "2026-12-13";
const TITLE = `Dentista particular em ${locale.cidade} | Dra. Ana Beatriz`;
const DESCRIPTION = `Atendimento odontológico particular, sem convênios, para pacientes de todas as regiões de ${locale.cidade}, com a Dra. Ana Beatriz (${siteConfig.cro}).`;

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

/** Fatos da página, todos já confirmados em site-config.ts e content.ts. */
const resumo = [
  {
    title: "Quem atende",
    text: `${siteConfig.doctorName}, cirurgiã-dentista, ${siteConfig.cro}. É ela quem conversa com você, examina e explica o plano.`,
  },
  {
    title: "Modalidade",
    text: `Atendimento particular, sem convênios ou planos de saúde. ${respostas.avaliacao}`,
  },
  {
    title: "Onde",
    text: `Consultório fixo na ${localeTexto("endereco")}. Para quem mora longe, a Dra. Ana ${alcance.outrosLocais}. Não há atendimento em domicílio.`,
  },
  {
    title: "Para quem",
    text: `Pacientes de todas as regiões de ${locale.cidade}: ${alcance.regioes}. ${respostas.idade}`,
  },
  {
    title: "Primeira consulta",
    text: respostas.duracao,
  },
  {
    title: "Como agendar",
    text: `Pelo WhatsApp ou telefone ${siteConfig.whatsappDisplay}, ou pelo formulário do site. O dia, o horário e o local são combinados com você.`,
  },
];

const regioes = regioesSP.map((r) =>
  r === "Zona Norte" ? `Zona Norte: o consultório fica aqui, na região da ${locale.regiao}` : r,
);

const etapas = [
  {
    title: "Conversa pelo WhatsApp",
    text: `Você conta o que precisa e de qual bairro vem, e combina o melhor dia e local. Dá para tirar dúvidas antes, sem compromisso. ${respostas.orientacaoWhatsapp}`,
  },
  { title: "Avaliação completa", text: respostas.avaliacaoCompleta },
  {
    title: "Plano e orçamento",
    text: "Depois da avaliação, a Dra. Ana apresenta o plano de tratamento e o orçamento, sem pressão para decidir na hora. Você pode levar para casa e pensar.",
  },
  {
    title: "Tratamento e retornos",
    text: "Os retornos de acompanhamento fazem parte do plano de tratamento. A Dra. Ana explica quais estão previstos para o seu caso, e você organiza as próximas idas sabendo disso.",
  },
];

/** Perguntas da página. As que repetem a home usam o texto canônico e ficam fora do FAQPage (exclusiveFaqs). */
function faqHome(q: string) {
  const f = homeFaqs.find((i) => i.q === q);
  if (!f) throw new Error(`Pergunta da home não encontrada: ${q}`);
  return f;
}
const faqs = [
  {
    q: `A Dra. Ana atende pacientes de toda ${locale.cidade}?`,
    a: `Sim, de todas as regiões: ${alcance.regioes}. O consultório fixo fica na ${locale.bairro}, ${localeTexto("regiaoZona")}, e para quem mora longe ela ${alcance.outrosLocais}. O atendimento é particular.`,
  },
  {
    q: "A Dra. Ana atende perto de onde eu moro?",
    a: `Sim. Além do consultório da ${locale.ruaNumero}, na ${locale.bairro}, ela atende em consultórios de outras regiões de ${locale.cidade}. Conte pelo WhatsApp de qual bairro você vem, e o local da consulta é combinado com você.`,
  },
  {
    q: "A Dra. Ana atende em domicílio?",
    a: alcance.domicilio,
  },
  {
    q: "Moro longe da zona norte. Como organizar as idas?",
    a: "Conte pelo WhatsApp de qual bairro você vem: a consulta pode ser marcada em um consultório mais perto de você ou no da Vila Bruna. Depois da avaliação, a Dra. Ana explica quais retornos estão previstos, e você planeja as próximas idas sabendo disso.",
  },
  {
    q: "Como agendar a primeira consulta?",
    a: `Pelo WhatsApp ou telefone ${siteConfig.whatsappDisplay}, ou pelo formulário do site. Você conta o que precisa e a Dra. Ana combina o melhor horário com você.`,
  },
  faqHome("A Dra. Ana atende convênios ou planos de saúde?"),
  faqHome("É possível receber um orçamento antes da consulta?"),
  faqHome("A Dra. Ana realiza atendimentos de urgência?"),
];

/** Dúvidas publicadas (revisadas pela Dra. Ana) sobre atendimento particular e pacientes de outras regiões. */
const SLUGS_RELACIONADOS = [
  "como-escolher-um-dentista-particular-em-sao-paulo",
  "como-funciona-o-atendimento-particular",
  "por-que-alguns-dentistas-so-atendem-particular",
];
const relacionadas = SLUGS_RELACIONADOS.map((s) => duvidas.find((d) => d.conteudo.slug === s))
  .filter((d): d is (typeof duvidas)[number] => Boolean(d))
  .map((d) => ({ pergunta: d.conteudo.pergunta, slug: d.conteudo.slug }));
const linksRelacionados: LinksDuvidas | undefined = relacionadas.length
  ? {
      titulo: "Mais dúvidas sobre atendimento particular",
      itens: relacionadas,
      verTodas: DUVIDAS_PATH,
    }
  : undefined;

const medicalSchema = medicalWebPageSchema({
  path: PATH,
  name: TITLE,
  description: alcance.resumo,
  updatedAt: ATUALIZADA,
});

/**
 * Página de alcance: "dentista particular em São Paulo". UMA página para a cidade inteira (não uma
 * por bairro ou zona, que seria página de porta). Abre com a frase-resumo citável (`alcance.resumo`),
 * depois os fatos, as regiões, como funciona, os tratamentos, as dúvidas e o fecho.
 * Ritmo de tons: osso · papel · sálvia · osso · papel · osso · papel · osso.
 */
export default function DentistaParticularSaoPauloPage() {
  return (
    <>
      <JsonLd
        data={[
          medicalSchema,
          faqSchema(exclusiveFaqs(faqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: `Dentista particular em ${locale.cidade}`, path: PATH },
          ]),
        ]}
      />

      <PageHero
        tone="osso"
        kicker={`Atendimento particular · ${locale.cidade}`}
        title={`Dentista particular para pacientes de toda ${locale.cidade}`}
        lede={alcance.resumo}
        breadcrumbs={[
          { name: "Início", href: "/" },
          { name: `Dentista particular em ${locale.cidade}` },
        ]}
        actions={
          <>
            <WhatsAppCTA location="alcance_hero" message={waMessages.cityWide} />
            <AgendarCTA location="alcance_hero" />
          </>
        }
        figure={{
          src: "/dra-ana-retrato.jpg",
          alt: `${siteConfig.doctorName}, cirurgiã-dentista, sorrindo, de jaleco branco`,
          width: 600,
          height: 800,
          caption: `${siteConfig.doctorName} · ${siteConfig.cro}`,
        }}
      />

      <Section tone="papel" id="em-resumo" aria-labelledby="em-resumo-titulo">
        <Container>
          <ApoioCabeca id="em-resumo-titulo" kicker="Em resumo" title="O essencial, em seis linhas">
            Quem atende, como funciona e onde: as informações que você precisa antes de marcar.
          </ApoioCabeca>
          <ApoioCartoes items={resumo} colunas={3} />
        </Container>
      </Section>

      <Section tone="salvia" id="regioes" aria-labelledby="regioes-titulo">
        <Container>
          <ApoioCabeca
            id="regioes-titulo"
            kicker="De qualquer região"
            title={`Pacientes de todas as regiões de ${locale.cidade}`}
          >
            O consultório fixo fica na {localeTexto("bairroRegiao")}, {locale.zona}, e{" "}
            {alcance.frase}. Para quem mora longe, a Dra. Ana {alcance.outrosLocais}. Não importa de
            onde você sai: o atendimento particular é o mesmo, com tempo para conversar, examinar e
            explicar.
          </ApoioCabeca>
          <ApoioLista
            id="regioes-lista"
            title="Quem pode se consultar"
            intro="Pacientes de qualquer uma destas regiões:"
            items={regioes}
            variante="neutra"
            className="mt-8"
          />
          <p className="t-body mt-8 max-w-leitura">
            Conte pelo WhatsApp de qual bairro você vem: a Dra. Ana combina com você o local da
            consulta, no consultório da {locale.bairro} ou em um mais perto. Para o consultório da{" "}
            {locale.bairro}, toque em “Como chegar” e veja o trajeto de onde você está.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppCTA location="alcance_regioes" message={waMessages.cityWide} />
            <MapCTA location="alcance_regioes" variant="contorno" />
          </div>
        </Container>
      </Section>

      <Section tone="osso" id="como-funciona" aria-labelledby="como-funciona-titulo">
        <Container>
          <ApoioCabeca
            id="como-funciona-titulo"
            kicker="Atendimento particular"
            title="Como funciona, do primeiro contato ao tratamento"
          >
            Sem convênio e sem pressa: você fala direto com a Dra. Ana, entende o que foi encontrado
            e decide no seu tempo.
          </ApoioCabeca>
          <ApoioCartoes items={etapas} colunas={2} numerar />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <WhatsAppCTA location="alcance_como_funciona" message={waMessages.cityWide} />
            <AgendarCTA location="alcance_como_funciona" />
          </div>
          <p className="t-sm mt-4">
            Prefere telefone? <PhoneCTA as="texto" location="alcance_como_funciona" />
          </p>
        </Container>
      </Section>

      <ApoioDeclaracao
        id="tratamentos"
        tone="papel"
        kicker="Tratamentos"
        title="O que a Dra. Ana faz no consultório"
      >
        <p>
          Cada página explica como funciona e o que esperar. Na conversa pelo WhatsApp, a Dra. Ana
          confirma onde cada etapa do seu tratamento pode ser feita.
        </p>
        <IndexList
          variant="sumario"
          items={treatments.map((t) => ({
            title: t.name,
            href: `/tratamentos/${t.slug}`,
            meta: "Ver",
          }))}
        />
      </ApoioDeclaracao>

      <FAQSection
        items={faqs}
        tone="osso"
        eyebrow="Dúvidas sobre o atendimento"
        title="Perguntas de quem mora em outra região"
        duvidas={linksRelacionados}
      />

      <CTASection
        tone="papel"
        title="Agende sua avaliação"
        description={`Fale pelo WhatsApp ou preencha o formulário. Atendimento particular para pacientes de todas as regiões de ${locale.cidade}, no consultório da ${locale.bairro} ou em um mais perto de você.`}
        message={waMessages.cityWide}
        location="alcance_fecho"
      />

      <Section tone="osso" spacing="none" aria-label="Autoria e data de atualização">
        <Container>
          <AuthorshipLine updatedAt={ATUALIZADA} className="py-8" />
        </Container>
      </Section>
    </>
  );
}
