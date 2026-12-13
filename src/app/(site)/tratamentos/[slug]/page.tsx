/* eslint-disable @next/next/no-html-link-for-pages -- A experiência usa transições nativas entre documentos. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/experience/icon";
import { Experience, Trail } from "@/components/experience/page";
import { Invite, VisitFAQ } from "@/components/experience/sections";
import {
  TreatmentArt,
  treatmentImage,
  treatmentVisuals,
} from "@/components/experience/treatment-art";
import { JsonLd } from "@/components/seo/json-ld";
import { AuthorshipLine } from "@/components/ui/authorship-line";
import { linksDuvidas } from "@/lib/duvidas";
import { comFaqsAprovadas } from "@/lib/faqs-aprovadas";
import {
  buildMetadata,
  breadcrumbSchema,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo";
import { locale, siteConfig, alcance, PAGINA_ALCANCE } from "@/lib/site-config";
import { getTreatment, hasCareNotes, treatmentSlugs, type Treatment } from "@/lib/treatments";
import { waMessages, whatsappLink } from "@/lib/whatsapp";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return treatmentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return buildMetadata({ title: "Tratamento", description: "Tratamento odontológico." });
  const metadata = buildMetadata({
    absoluteTitle: t.metaTitle,
    description: t.metaDescription,
    path: `/tratamentos/${t.slug}`,
  });
  const images = [treatmentImage(t.slug)];
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images },
    twitter: { ...metadata.twitter, images },
  };
}

function frases(itens: string[]): string {
  return itens.map((i) => `${i.trim().replace(/[.;:,]+$/, "")}.`).join(" ");
}

function Items({ items }: { items: string[] }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function TreatmentCare({ t, message }: { t: Treatment; message: string }) {
  const care = hasCareNotes(t);
  return (
    <section className="wrap pad cols" id="cuidados" aria-labelledby="cuidados-titulo">
      <div>
        <span className="tag">Orientações</span>
        <h2 id="cuidados-titulo">
          {care ? (
            <>
              Cuidados <em>importantes</em>
            </>
          ) : (
            <>
              Antes da <em>consulta</em>
            </>
          )}
        </h2>
        {t.notFor && <p id="limite">{t.notFor}</p>}
        {!care && (
          <p>
            Traga os exames recentes que já tiver e anote as mudanças que percebeu desde a última
            visita. Se usa medicamentos, informe os nomes à dentista durante a avaliação.
          </p>
        )}
      </div>
      <div className="rows">
        <details open={!care}>
          <summary id="encontra-titulo">
            O que o atendimento inclui
            <Icon name="plus" />
          </summary>
          <div>
            <Items items={t.benefits} />
          </div>
        </details>
        {!!t.contraindications?.length && (
          <details id="cuidados-atencao">
            <summary id="cuidados-atencao-titulo">
              Quando é preciso atenção
              <Icon name="plus" />
            </summary>
            <div>
              <Items items={t.contraindications} />
            </div>
          </details>
        )}
        {!!t.preparation?.length && (
          <details id="cuidados-antes">
            <summary id="cuidados-antes-titulo">
              Antes do procedimento
              <Icon name="plus" />
            </summary>
            <div>
              <Items items={t.preparation} />
            </div>
          </details>
        )}
        {!!t.aftercare?.length && (
          <details id="cuidados-depois">
            <summary id="cuidados-depois-titulo">
              Depois do procedimento
              <Icon name="plus" />
            </summary>
            <div>
              <ul className="list">
                {t.aftercare.map(({ title, description }) => (
                  <li key={title}>
                    <strong>{title}.</strong> {description}
                  </li>
                ))}
              </ul>
            </div>
          </details>
        )}
        {!!t.warningSigns?.length && (
          <details id="cuidados-sinais" open>
            <summary id="cuidados-sinais-titulo">
              Quando procurar atendimento
              <Icon name="plus" />
            </summary>
            <div>
              <Items items={t.warningSigns} />
              <div className="actions">
                <a href="/urgencia-odontologica" className="textlink">
                  Orientações de urgência
                </a>
                <a
                  className="textlink"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={whatsappLink(message)}
                  data-location="treatment_warning"
                >
                  Tirar dúvidas no WhatsApp
                </a>
              </div>
            </div>
          </details>
        )}
      </div>
    </section>
  );
}

function FurtherReading({ t }: { t: Treatment }) {
  const guides = linksDuvidas(
    { tratamento: t.slug },
    `Mais dúvidas sobre ${t.name.toLowerCase()}`,
    4,
  );
  return (
    <div className="wrap relatedwrap">
      {guides && (
        <section className="related">
          <h2>Leia também</h2>
          {guides.itens.map(({ slug, pergunta }) => (
            <a key={slug} href={`/duvidas/${slug}`}>
              {pergunta}
              <Icon name="next" />
            </a>
          ))}
          <a href={guides.verTodas}>
            {guides.titulo}
            <Icon name="next" />
          </a>
        </section>
      )}
      <section id="outros" className="pt-12" aria-labelledby="outros-titulo">
        <div className="related">
          <h2 id="outros-titulo">Tratamentos relacionados</h2>
        </div>
        <div className="grid gap-4 desk:grid-cols-3">
          {t.related.map(({ slug, label }) => (
            <a className="treatment-link" key={slug} href={`/tratamentos/${slug}`}>
              <TreatmentArt slug={slug} />
              <span className="min-w-0 break-words">
                <strong>{label}</strong>
                <small className="pt-2">{getTreatment(slug)?.excerpt}</small>
              </span>
            </a>
          ))}
        </div>
      </section>
      <div className="actions">
        <a href="/tratamentos" className="btn outline">
          Todos os tratamentos
        </a>
        <a href="/valores" className="btn outline">
          Valores e orçamento
        </a>
      </div>
      <p className="pt-8">
        Este conteúdo é informativo e não substitui uma avaliação clínica. Indicações e cuidados
        variam de pessoa para pessoa e são definidos após exame presencial.
      </p>
      <AuthorshipLine />
    </div>
  );
}

export default async function TreatmentPage({ params }: { params: Params }) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();
  const path = `/tratamentos/${slug}`;
  const visual = treatmentVisuals[slug];
  const message = waMessages.treatment(t.name.toLowerCase());
  const bookingMessage = waMessages.treatmentBooking(t.name.toLowerCase());

  const medicalSchema = medicalWebPageSchema({
    path,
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
  const faqs = comFaqsAprovadas(path, t.faqs, 3);

  return (
    <>
      <JsonLd
        data={[
          medicalSchema,
          faqSchema(exclusiveFaqs(faqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Tratamentos", path: "/tratamentos" },
            { name: t.name, path },
          ]),
        ]}
      />
      <Experience path={path} title={t.name} film={visual?.film ?? "espelho"} bare>
        <div className="treatment-cover">
          <Trail path={path} title={t.name} />
          <section className="wrap top split">
            <div>
              <span className="tag">Tratamentos</span>
              <h1>{visual?.heading ?? t.name}</h1>
              <p>{visual?.intro ?? t.intro}</p>
              <div className="actions">
                <a
                  className="btn primary"
                  href={whatsappLink(bookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-location="treatment_page"
                >
                  <Icon name="wa" />
                  Falar com a Dra. Ana
                </a>
                <a
                  className="btn outline"
                  href={`/agendamento?tratamento=${encodeURIComponent(slug)}`}
                >
                  Solicitar horário
                </a>
              </div>
            </div>
            <div className="visual">
              <small className="art-caption">Imagem ilustrativa</small>
              <TreatmentArt slug={slug} priority />
              {visual?.film && (
                <button
                  type="button"
                  aria-controls="studio"
                  aria-haspopup="dialog"
                  className="visual-film"
                  data-film={visual.film}
                  data-mode="video"
                >
                  <Icon name="play" />
                  <span>Assistir em 3D</span>
                </button>
              )}
            </div>
          </section>
        </div>

        <div className="wrap explains">
          <section id="tratamento">
            <h2 id="tratamento-titulo">{t.whatTitle ?? "O que é"}</h2>
            {/* A abertura usa a frase curta da ilustração; a introdução do tratamento fica aqui. */}
            {visual?.intro && <p>{t.intro}</p>}
            <p>{t.what}</p>
          </section>
          <section id="para-quem">
            <h2 id="para-quem-titulo">Quando avaliar</h2>
            <Items items={t.forWhom} />
          </section>
        </div>
        {(t.duration || t.sessions) && (
          <section id="antes-de-agendar" className="timing wrap">
            <div>
              <h2>
                Para se <em>organizar</em>
              </h2>
              <p>São estimativas. O exame e o plano individual definem o tempo necessário.</p>
            </div>
            <dl>
              {t.duration && (
                <div>
                  <dt>
                    <Icon name="clock" /> Duração estimada
                  </dt>
                  <dd>{t.duration}</dd>
                </div>
              )}
              {t.sessions && (
                <div>
                  <dt>
                    <Icon name="calendar" /> Etapas previstas
                  </dt>
                  <dd>{t.sessions}</dd>
                </div>
              )}
            </dl>
          </section>
        )}

        <section className="pad pastel" id="passos" aria-labelledby="passos-titulo">
          <div className="wrap cols">
            <div>
              <span className="tag">Etapas do tratamento</span>
              <h2 id="passos-titulo">
                Como <em>funciona</em>
              </h2>
              <div className="actions">
                <a
                  className="btn outline"
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-location="treatment_steps"
                >
                  <Icon name="wa" />
                  Tirar dúvidas
                </a>
              </div>
            </div>
            <ol className="steps">
              {t.steps.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <TreatmentCare t={t} message={message} />

        <div className="wrap explains">
          <section id="valores">
            <h2 id="valores-titulo">Valores e orçamento</h2>
            <p>{t.valores}</p>
            <p>Atendimento particular, sem convênios.</p>
            <div className="actions">
              <a href="/valores" className="textlink">
                Como funcionam os valores
              </a>
              <a href="/primeira-consulta" className="textlink">
                Como é a primeira consulta
              </a>
            </div>
          </section>
          <section id="onde">
            <h2 id="onde-titulo">Atendimento na {locale.bairro}</h2>
            <p>{t.onde}</p>
            <p>
              O consultório fica na {siteConfig.address.neighborhood}, região da{" "}
              {siteConfig.neighborhood}, e o atendimento particular{" "}
              <a href={PAGINA_ALCANCE}>{alcance.frase}</a> ({alcance.regioes}).
            </p>
            <p>
              {siteConfig.address.full} · CEP {siteConfig.address.zip}
            </p>
            <div className="actions">
              <a
                className="btn outline"
                href={siteConfig.address.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-location="treatment_region"
              >
                <Icon name="pin" />
                Traçar rota
              </a>
              <a
                href={`tel:+${siteConfig.phone}`}
                className="textlink"
                data-location="treatment_region"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </section>
        </div>
        <div id="duvidas">
          <VisitFAQ items={faqs} />
        </div>
        <FurtherReading t={t} />
        <Invite message={bookingMessage} treatment={slug} />
      </Experience>
    </>
  );
}
