import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";
import { ArrowIcon, CheckIcon } from "@/components/ui/icons";
import styles from "./home-doutora.module.css";

/** Compromissos de atendimento já publicados (versão anterior da home, "A doutora"). */
const COMPROMISSOS = [
  "Avaliação completa e diagnóstico claro",
  "Plano de cuidado individualizado, feito com você",
  "Explicação de cada etapa antes de iniciar o tratamento",
  "Acompanhamento de perto, do início ao fim",
];

/**
 * "A doutora" (redesenho 2026-12): retrato real em moldura de canto suave, texto curto já
 * publicado, compromissos de atendimento e a citação institucional que já existia no site.
 * Formação detalhada fica em /sobre. Servidor.
 */
export function HomeDoutora({ id = "a-doutora" }: { id?: string }) {
  return (
    <Section tone="osso" id={id} aria-labelledby={`${id}-titulo`}>
      <Container>
        <div className={styles.grid}>
          <figure className={styles.fig}>
            <div className={styles.frame}>
              <Image
                src="/dra-ana-retrato.jpg"
                alt={`${siteConfig.doctorName}, cirurgiã-dentista, sorrindo, de jaleco branco`}
                width={600}
                height={800}
                sizes="(min-width: 1100px) 420px, (min-width: 760px) 40vw, 88vw"
                className={styles.img}
              />
            </div>
            <figcaption className={`t-cap ${styles.cap}`}>
              {siteConfig.doctorName} · {siteConfig.cro}
            </figcaption>
          </figure>

          <div className={styles.text}>
            <Eyebrow>A doutora</Eyebrow>
            <h2 id={`${id}-titulo`} className={`t-d2 ${styles.title}`}>
              Uma odontologia que começa pela escuta e se constrói com&nbsp;confiança.
            </h2>
            <p className="t-body">
              {siteConfig.doctorName} é cirurgiã-dentista e une técnica e sensibilidade: avaliar com
              calma, explicar com clareza e planejar cada etapa junto com o paciente.
            </p>
            <p className="t-body">
              O foco está na odontologia preventiva, na saúde bucal, na função, na estética e no
              atendimento humanizado. A Dra. Ana também realiza cirurgias orais de pequeno porte,
              como a remoção de sisos e de dentes inclusos.
            </p>

            <ul className={styles.list}>
              {COMPROMISSOS.map((c) => (
                <li key={c} className={styles.item}>
                  <CheckIcon className={styles.check} aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            <blockquote className={styles.quote}>
              <p className={`t-d4 ${styles.quoteText}`}>
                “Cuidar bem é somar o rigor técnico e teórico ao respeito e cuidado com cada
                paciente.”
              </p>
              <footer className={`t-cap ${styles.quoteBy}`}>Dra. Ana Beatriz</footer>
            </blockquote>

            <div className={styles.more}>
              <ButtonLink href="/sobre" variant="contorno">
                Conheça a Dra. Ana
                <ArrowIcon />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
