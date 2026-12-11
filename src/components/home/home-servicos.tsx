import Link from "next/link";
import { treatments } from "@/lib/treatments";
import { careNeeds } from "@/lib/content";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { WhatsAppCTA } from "@/components/ui/cta";
import { ArrowIcon } from "@/components/ui/icons";
import { TrackedLink } from "@/components/ui/tracked-link";
import styles from "./home-servicos.module.css";

/** Destaques editoriais: a porta de entrada (avaliação), a estética e a cirurgia oral. */
const DESTAQUES = ["avaliacao-odontologica", "clareamento-dental", "cirurgia-oral"];

/**
 * Caminhos curtos (briefing 6.4): substituem o seletor de situações da versão anterior.
 * Rótulos e destinos vêm de `careNeeds` (content.ts) e da página /medo-de-dentista; sem diagnóstico
 * automático e sem formulário de sintomas.
 */
const CAMINHOS = [
  { titulo: careNeeds[0].title, href: careNeeds[0].href, cta: careNeeds[0].cta, need: "tempo" },
  {
    titulo: "Sente dor ou incômodo",
    href: "/urgencia-odontologica",
    cta: "Ver atendimento de urgência",
    need: "dor",
  },
  {
    titulo: "Tem receio de dentista",
    href: "/medo-de-dentista",
    cta: "Como é o atendimento a quem tem receio",
    need: "receio",
  },
];

/**
 * Tratamentos na home (redesenho 2026-12): três destaques em cartões leves e os demais numa lista
 * compacta, todos com link para a página própria. Um único botão de WhatsApp no fim da seção.
 * Servidor, sem JavaScript.
 */
export function HomeServicos({ id = "tratamentos" }: { id?: string }) {
  const destaques = DESTAQUES.map((s) => treatments.find((t) => t.slug === s)).filter(
    (t): t is NonNullable<typeof t> => Boolean(t),
  );
  const demais = treatments.filter((t) => !DESTAQUES.includes(t.slug));
  return (
    <Section tone="papel" id={id} aria-labelledby={`${id}-titulo`}>
      <Container>
        <div className={styles.head}>
          <Eyebrow>Tratamentos</Eyebrow>
          <h2 id={`${id}-titulo`} className={`t-d2 ${styles.title}`}>
            Da prevenção à cirurgia oral, cada tratamento começa por uma&nbsp;avaliação.
          </h2>
          <p className={`t-body ${styles.intro}`}>
            Você entende o que foi encontrado, em linguagem simples, antes de decidir qualquer
            procedimento. O plano e o orçamento vêm depois do exame, sem pressão.
          </p>
        </div>

        <ul className={styles.cards}>
          {destaques.map((t) => (
            <li key={t.slug} className={styles.card}>
              {/* evento sem o nome do tratamento (privacidade: interesse em saúde não vai às tags) */}
              <TrackedLink
                href={`/tratamentos/${t.slug}`}
                event="treatment_card_click"
                eventParams={{ location: "home_featured" }}
                className={styles.cardLink}
              >
                <span className={`t-d3 ${styles.cardName}`}>{t.name}</span>
                <span className={`t-body ${styles.cardText}`}>{t.excerpt}</span>
                <span className={styles.cardMore} aria-hidden="true">
                  Ver detalhes
                  <ArrowIcon />
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>

        <div className={styles.listBlock}>
          <h3 className={`t-kicker ${styles.listTitle}`}>Outros tratamentos</h3>
          <ul className={styles.list}>
            {demais.map((t) => (
              <li key={t.slug}>
                <Link href={`/tratamentos/${t.slug}`} className={styles.row}>
                  <span className={styles.rowName}>{t.name}</span>
                  <span className={`t-sm ${styles.rowText}`}>{t.excerpt}</span>
                  <ArrowIcon className={styles.rowArrow} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.all}>
            <Link href="/tratamentos" className="link">
              Ver todos os tratamentos
            </Link>
          </p>
        </div>

        <div className={styles.paths}>
          <h3 className={`t-kicker ${styles.listTitle}`}>Por onde começar</h3>
          <ul className={styles.pathList}>
            {CAMINHOS.map((c) => (
              <li key={c.href} className={styles.path}>
                <p className={styles.pathTitle}>{c.titulo}</p>
                <TrackedLink
                  href={c.href}
                  event="care_need_click"
                  eventParams={{ location: "home_paths", need: c.need }}
                  className={`link ${styles.pathLink}`}
                >
                  {c.cta}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.cta}>
          <WhatsAppCTA location="treatments_section" intent="duvidas" variant="contorno" />
        </div>
      </Container>
    </Section>
  );
}
