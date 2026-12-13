import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTreatment, hasCareNotes, treatmentSlugs } from "@/lib/treatments";
import {
  buildMetadata,
  breadcrumbSchema,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo";
import { waMessages } from "@/lib/whatsapp";
import { locale } from "@/lib/site-config";
import { comFaqsAprovadas } from "@/lib/faqs-aprovadas";
import { linksDuvidas } from "@/lib/duvidas";
import { JsonLd } from "@/components/seo/json-ld";
import type { SectionTone } from "@/components/ui/section";
import { PageHero } from "@/components/sections/page-hero";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import {
  TratamentoAntes,
  TratamentoAtencao,
  TratamentoEtapas,
  TratamentoPublico,
  TratamentoRelacionados,
  TratamentoResumo,
} from "@/components/sections/tratamento-pagina";
import { AgendarCTA, WhatsAppCTA } from "@/components/ui/cta";
import { IdentityLine } from "@/components/ui/identity-line";
import { AuthorshipLine } from "@/components/ui/authorship-line";
import styles from "@/components/sections/tratamento-pagina.module.css";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return treatmentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return buildMetadata({ title: "Tratamento", description: "Tratamento odontológico." });
  // `metaTitle` já traz o bairro e a marca curta (até 60 caracteres): vale exatamente como escrito.
  return buildMetadata({
    absoluteTitle: t.metaTitle,
    description: t.metaDescription,
    path: `/tratamentos/${t.slug}`,
  });
}

/** Frases do schema: cada item termina em ponto e os itens se separam por espaço. */
function frases(itens: string[]): string {
  return itens.map((i) => `${i.trim().replace(/[.;:,]+$/, "")}.`).join(" ");
}

/**
 * /tratamentos/[slug] (redesenho 2026-12): abertura com o nome do tratamento, "O que é" com os fatos
 * rápidos, para quem, etapas, limites e cuidados (só os campos que existem), valores e onde fica,
 * dúvidas, "Leia também" com a autoria e o fecho. Tudo servidor. Os tons rodam em ciclo
 * (papel, osso, sálvia, osso) a partir da abertura em osso, então nunca há dois iguais seguidos.
 */
export default async function TreatmentPage({ params }: { params: Params }) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();

  // dúvida ("Tirar dúvidas no WhatsApp": passos, cuidados, perguntas) e agendamento (abertura e fecho)
  const message = waMessages.treatment(t.name.toLowerCase());
  const bookingMessage = waMessages.treatmentBooking(t.name.toLowerCase());

  const ciclo: SectionTone[] = ["papel", "osso", "salvia", "osso"];
  let i = 0;
  const proximo = (): SectionTone => ciclo[i++ % ciclo.length];

  // pelo helper do base: @id, isPartOf e publisher (o consultório); a mesma data da linha visível
  const medicalSchema = medicalWebPageSchema({
    path: `/tratamentos/${t.slug}`,
    name: t.name,
    description: t.metaDescription,
    about: {
      name: t.name,
      description: t.what,
      extra: {
        bodyLocation: "Cavidade oral",
        howPerformed: frases(t.steps.map((st) => `${st.title}: ${st.description}`)),
        ...(t.preparation?.length ? { preparation: frases(t.preparation) } : {}),
        ...(t.aftercare?.length
          ? { followup: frases(t.aftercare.map((c) => `${c.title}: ${c.description}`)) }
          : {}),
      },
    },
  });

  // Perguntas do tratamento + respostas aprovadas pela Dra. Ana que não repetem nenhuma.
  const faqs = comFaqsAprovadas(`/tratamentos/${t.slug}`, t.faqs, 3);

  return (
    <>
      <JsonLd
        data={[
          medicalSchema,
          // a lista visível vai inteira ao <FAQSection>; o JSON-LD leva só as perguntas que não estão na home
          faqSchema(exclusiveFaqs(faqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Tratamentos", path: "/tratamentos" },
            { name: t.name, path: `/tratamentos/${t.slug}` },
          ]),
        ]}
      />

      <PageHero
        kicker={`Tratamento na ${locale.bairro}`}
        title={t.name}
        lede={t.intro}
        breadcrumbs={[
          { name: "Início", href: "/" },
          { name: "Tratamentos", href: "/tratamentos" },
          { name: t.name },
        ]}
        actions={
          <>
            <WhatsAppCTA location="treatment_page" message={bookingMessage} />
            <AgendarCTA location="treatment_page" treatment={t.slug} variant="contorno" />
          </>
        }
        note={
          <>
            <p className="t-label m-0">Atendimento particular, sem convênios.</p>
            <IdentityLine />
          </>
        }
      />
      <TratamentoResumo
        tone={proximo()}
        what={t.what}
        whatTitle={t.whatTitle}
        duration={t.duration}
        sessions={t.sessions}
      />
      <TratamentoPublico tone={proximo()} forWhom={t.forWhom} benefits={t.benefits} />
      <TratamentoEtapas tone={proximo()} steps={t.steps} message={message} />
      {hasCareNotes(t) && (
        <TratamentoAtencao
          tone={proximo()}
          notFor={t.notFor}
          contraindications={t.contraindications}
          preparation={t.preparation}
          aftercare={t.aftercare}
          warningSigns={t.warningSigns}
          message={message}
        />
      )}
      <TratamentoAntes tone={proximo()} valores={t.valores} onde={t.onde} />
      <FAQSection
        id="duvidas"
        tone={proximo()}
        items={faqs}
        duvidas={linksDuvidas({ tratamento: t.slug }, `Mais dúvidas sobre ${t.name.toLowerCase()}`)}
        eyebrow="Dúvidas sobre o tratamento"
        title={`Perguntas sobre ${t.name.toLowerCase()}`}
        whatsappMessage={message}
      />
      <TratamentoRelacionados
        tone={proximo()}
        items={t.related.map(({ slug: s, label }) => ({
          slug: s,
          label,
          excerpt: getTreatment(s)?.excerpt ?? "",
        }))}
      >
        <p className={`t-body ${styles.aviso}`}>
          Este conteúdo é informativo e não substitui uma avaliação clínica: indicações e cuidados
          variam de pessoa para pessoa e são definidos após exame presencial.
        </p>
        <AuthorshipLine className={styles.autoria} />
      </TratamentoRelacionados>
      <CTASection
        kind="tratamento"
        tone={proximo()}
        message={bookingMessage}
        secondary={<AgendarCTA location="cta_final" treatment={t.slug} variant="contorno-claro" />}
      />
    </>
  );
}
