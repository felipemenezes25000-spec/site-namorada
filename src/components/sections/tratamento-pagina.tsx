import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { respostas } from "@/lib/content";
import { siteConfig, locale, localeTexto } from "@/lib/site-config";
import { Section, type SectionTone } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowIcon } from "@/components/ui/icons";
import { MapCTA, PhoneCTA, WhatsAppCTA } from "@/components/ui/cta";
import { TrackedLink } from "@/components/ui/tracked-link";
import { splitFirstSentence } from "./tratamento-util";
import styles from "./tratamento-pagina.module.css";

/** Lista com fio dourado curto à esquerda de cada item. */
function Lista({ items }: { items: ReactNode[] }) {
  return (
    <ul className={styles.lista}>
      {items.map((item, i) => (
        <li key={i} className="t-body">
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * "O que é" com os fatos rápidos ao lado (grade 7/5). A duração e as sessões vêm de `treatments.ts`;
 * o rótulo diz que variam e são definidas na avaliação. Servidor.
 */
export function TratamentoResumo({
  tone,
  what,
  whatTitle = "O que é",
  duration,
  sessions,
}: {
  tone: SectionTone;
  what: string;
  whatTitle?: string;
  duration?: string;
  sessions?: string;
}) {
  const [first, rest] = splitFirstSentence(what);
  const fatos = [
    duration && { k: "Duração", v: duration },
    sessions && { k: "Sessões", v: sessions },
  ].filter((f): f is { k: string; v: string } => Boolean(f));
  return (
    <Section tone={tone} id="tratamento" aria-labelledby="tratamento-titulo">
      <Container>
        <div className={styles.resumo}>
          <div className={styles.resumoTexto}>
            <Eyebrow>O tratamento</Eyebrow>
            <h2 id="tratamento-titulo" className={`t-d2 ${styles.title}`}>
              {whatTitle}
            </h2>
            <p className={`t-lead ${styles.lead}`}>{first}</p>
            {rest && <p className={`t-body ${styles.corpo}`}>{rest}</p>}
          </div>
          {fatos.length > 0 && (
            <aside className={styles.fatos} aria-label="Fatos rápidos">
              <p className={`t-kicker ${styles.fatosTitulo}`}>Fatos rápidos</p>
              <dl className="m-0">
                {fatos.map((f) => (
                  <div key={f.k} className={styles.fato}>
                    <dt className={styles.fatoK}>{f.k}</dt>
                    <dd className={`t-body ${styles.fatoV}`}>{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className={`t-sm ${styles.fatosNota}`}>
                Esses dados variam de pessoa para pessoa e são definidos na avaliação.
              </p>
            </aside>
          )}
        </div>
      </Container>
    </Section>
  );
}

/** "Para quem pode ser indicado" e "O que você encontra no atendimento", em dois cartões. */
export function TratamentoPublico({
  tone,
  forWhom,
  benefits,
}: {
  tone: SectionTone;
  forWhom: string[];
  benefits: string[];
}) {
  return (
    <Section tone={tone} id="para-quem">
      <Container>
        <div className={styles.duas}>
          <section className={styles.cartao} aria-labelledby="para-quem-titulo">
            <h2 id="para-quem-titulo" className={`t-d3 ${styles.cartaoTitulo}`}>
              Para quem pode ser indicado
            </h2>
            <Lista items={forWhom} />
          </section>
          <section className={styles.cartao} aria-labelledby="encontra-titulo">
            <h2 id="encontra-titulo" className={`t-d3 ${styles.cartaoTitulo}`}>
              O que você encontra no atendimento
            </h2>
            <Lista items={benefits} />
          </section>
        </div>
      </Container>
    </Section>
  );
}

/** "Como é a avaliação e as etapas": passos numerados em cartões. */
export function TratamentoEtapas({
  tone,
  steps,
  message,
}: {
  tone: SectionTone;
  steps: { title: string; description: string }[];
  message: string;
}) {
  return (
    <Section tone={tone} id="passos" aria-labelledby="passos-titulo">
      <Container>
        <div className={styles.head}>
          <Eyebrow>Passo a passo</Eyebrow>
          <h2 id="passos-titulo" className={`t-d2 ${styles.title}`}>
            Como funciona
          </h2>
          <p className={`t-body ${styles.intro}`}>
            Veja o caminho, etapa por etapa. Ficou com dúvida? É só falar com a Dra. Ana pelo
            WhatsApp.
          </p>
        </div>
        <ol className={styles.etapas} style={{ "--n": Math.min(steps.length, 4) } as CSSProperties}>
          {steps.map((s, i) => (
            <li key={s.title} className={styles.etapa}>
              <span className={styles.etapaNum} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={`t-d3 ${styles.etapaTitulo}`}>{s.title}</h3>
              <p className={`t-body ${styles.etapaTexto}`}>{s.description}</p>
            </li>
          ))}
        </ol>
        <div className={styles.etapasFim}>
          <WhatsAppCTA location="treatment_steps" message={message} variant="contorno" />
        </div>
      </Container>
    </Section>
  );
}

/**
 * Limites, preparo e cuidados: só os campos que existem. Honestidade clínica antes da decisão.
 * Tudo no HTML e à vista (sem recolher).
 */
export function TratamentoAtencao({
  tone,
  notFor,
  contraindications,
  preparation,
  aftercare,
  warningSigns,
  message,
}: {
  tone: SectionTone;
  notFor?: string;
  contraindications?: string[];
  preparation?: string[];
  aftercare?: { title: string; description: string }[];
  warningSigns?: string[];
  message: string;
}) {
  const grupos: { key: string; title: string; items: ReactNode[]; sinais?: boolean }[] = [];
  if (contraindications?.length)
    grupos.push({ key: "atencao", title: "Quando é preciso atenção", items: contraindications });
  if (preparation?.length)
    grupos.push({ key: "antes", title: "Antes do procedimento", items: preparation });
  if (aftercare?.length)
    grupos.push({
      key: "depois",
      title: "Depois do procedimento",
      items: aftercare.map((a) => (
        <>
          <span className={styles.forte}>{a.title}.</span> {a.description}
        </>
      )),
    });
  if (warningSigns?.length)
    grupos.push({
      key: "sinais",
      title: "Quando procurar a Dra. Ana",
      items: warningSigns,
      sinais: true,
    });

  return (
    <Section tone={tone} id="cuidados" aria-labelledby="cuidados-titulo">
      <Container>
        <div className={styles.head}>
          <Eyebrow>Antes de decidir</Eyebrow>
          <h2 id="cuidados-titulo" className={`t-d2 ${styles.title}`}>
            O que considerar com cuidado
          </h2>
          {notFor && (
            <p id="limite" className={`t-lead ${styles.limite}`}>
              {notFor}
            </p>
          )}
        </div>
        {grupos.length > 0 && (
          <div className={styles.grupos}>
            {grupos.map((g) => (
              <section
                key={g.key}
                id={`cuidados-${g.key}`}
                className={styles.cartao}
                aria-labelledby={`cuidados-${g.key}-titulo`}
              >
                <h3 id={`cuidados-${g.key}-titulo`} className={`t-d3 ${styles.cartaoTitulo}`}>
                  {g.title}
                </h3>
                {g.sinais && (
                  <p className={`t-body ${styles.alerta}`}>
                    Se aparecer algum destes sinais, fale com a Dra. Ana sem demora.
                  </p>
                )}
                <Lista items={g.items} />
                {g.sinais && (
                  <>
                    <p className={`t-sm ${styles.sinaisNota}`}>{respostas.orientacaoWhatsapp}</p>
                    <div className={styles.sinaisAcoes}>
                      <WhatsAppCTA location="treatment_warning" message={message} variant="texto" />
                      <Link href="/urgencia-odontologica" className={`link ${styles.urgencia}`}>
                        Ver orientações de urgência
                        <ArrowIcon size={18} />
                      </Link>
                    </div>
                  </>
                )}
              </section>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}

const APOIO = [
  { href: "/valores", label: "Como funcionam os valores" },
  { href: "/primeira-consulta", label: "Como é a primeira consulta" },
];

/**
 * Valores (o que pesa no orçamento deste tratamento, sem preço e sem forma de pagamento) e "Onde
 * fica" (frase própria + endereço da fonte única), lado a lado em dois cartões.
 */
export function TratamentoAntes({
  tone,
  valores,
  onde,
}: {
  tone: SectionTone;
  valores: string;
  onde: string;
}) {
  const a = siteConfig.address;
  return (
    <Section tone={tone} id="antes-de-agendar">
      <Container>
        <div className={styles.antes}>
          <section id="valores" className={styles.cartao} aria-labelledby="valores-titulo">
            <Eyebrow>Valores</Eyebrow>
            <h2 id="valores-titulo" className={`t-d3 ${styles.title}`}>
              Transparência sobre valores
            </h2>
            <p className={`t-body ${styles.antesTexto}`}>{valores}</p>
            <ul className={styles.links}>
              {APOIO.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`link ${styles.link}`}>
                    {l.label}
                    <ArrowIcon size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section id="onde" className={styles.cartao} aria-labelledby="onde-titulo">
            <Eyebrow>Onde fica</Eyebrow>
            <h2 id="onde-titulo" className={`t-d3 ${styles.title}`}>
              Atendimento na {locale.bairro}
            </h2>
            <p className={`t-body ${styles.antesTexto}`}>
              {onde} O consultório fica na {localeTexto("regiaoZona")}.
            </p>
            <address className={`t-body ${styles.endereco}`}>
              <span className={styles.rua}>{a.street}</span>
              <span>
                {a.neighborhood} (região da {locale.regiao}), {a.city} - {a.state}, {a.zip}
              </span>
            </address>
            <div className={styles.acoes}>
              <MapCTA location="treatment_region" variant="contorno" />
              <PhoneCTA as="texto" location="treatment_region" />
            </div>
          </section>
        </div>
      </Container>
    </Section>
  );
}

export interface TratamentoRelacionado {
  slug: string;
  /** Âncora descritiva do campo `related`. */
  label: string;
  excerpt: string;
}

/** "Leia também": tratamentos relacionados em cartões leves, mais o aviso informativo e a autoria. */
export function TratamentoRelacionados({
  tone,
  items,
  children,
}: {
  tone: SectionTone;
  items: TratamentoRelacionado[];
  /** Fim do conteúdo: aviso informativo e linha de autoria. */
  children?: ReactNode;
}) {
  return (
    <Section tone={tone} id="outros" aria-labelledby="outros-titulo">
      <Container>
        <div className={styles.head}>
          <Eyebrow>Continue lendo</Eyebrow>
          <h2 id="outros-titulo" className={`t-d2 ${styles.title}`}>
            Leia também
          </h2>
        </div>
        <ul className={styles.rel}>
          {items.map((t) => (
            <li key={t.slug} className={styles.relItem}>
              {/* evento sem o nome do tratamento (interesse em saúde não vai às tags de medição) */}
              <TrackedLink
                href={`/tratamentos/${t.slug}`}
                event="treatment_card_click"
                eventParams={{ location: "treatment_related" }}
                className={styles.relLink}
              >
                <span className={`t-d3 ${styles.relNome}`}>{t.label}</span>
                <span className={`t-sm ${styles.relTexto}`}>{t.excerpt}</span>
                <span className={styles.relMais} aria-hidden="true">
                  Ver detalhes
                  <ArrowIcon />
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>
        <p className={styles.todos}>
          <Link href="/tratamentos" className="link">
            Ver todos os tratamentos
          </Link>
        </p>
        {children && <div className={styles.rodape}>{children}</div>}
      </Container>
    </Section>
  );
}
