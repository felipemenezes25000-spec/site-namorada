import { journeySteps } from "@/lib/content";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TrackedLink } from "@/components/ui/tracked-link";
import { ArrowIcon } from "@/components/ui/icons";
import { buttonClasses } from "@/components/ui/button";
import styles from "./home-passos.module.css";

/**
 * Como funciona (briefing 6.7): quatro etapas numeradas, em verde escuro do manual. Textos de
 * `journeySteps` (content.ts). O envio pelo site é um pedido de contato: a Dra. confirma o horário.
 */
export function HomePassos({ id = "como-funciona" }: { id?: string }) {
  return (
    <Section tone="noite" id={id} aria-labelledby={`${id}-titulo`}>
      <Container>
        <div className={styles.head}>
          <Eyebrow>Como funciona</Eyebrow>
          <h2 id={`${id}-titulo`} className={`t-d2 ${styles.title}`}>
            Do primeiro contato à sua consulta, em passos&nbsp;simples.
          </h2>
        </div>
        <ol className={styles.steps}>
          {journeySteps.map((s) => (
            <li key={s.number} className={styles.step}>
              <span className={styles.num} aria-hidden="true">
                {s.number}
              </span>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={`t-body ${styles.stepText}`}>{s.description}</p>
            </li>
          ))}
        </ol>
        <div className={styles.more}>
          <TrackedLink
            href="/primeira-consulta"
            event="cta_click"
            eventParams={{ location: "how_it_works", target: "primeira_consulta" }}
            className={buttonClasses("contorno-claro", "md")}
          >
            Como é a primeira consulta
            <ArrowIcon />
          </TrackedLink>
        </div>
      </Container>
    </Section>
  );
}
