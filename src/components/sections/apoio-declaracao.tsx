import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section, type SectionTone } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import styles from "./apoio-declaracao.module.css";

/**
 * Declaração em duas colunas (grade 5/7 a partir de 760px): linha-chamada e H2 à esquerda; texto e
 * ações à direita. Para a frase-chave de cada página de apoio ("sem pressa", "primeiro passo",
 * "orçamento só depois da avaliação"). Servidor.
 */
export function ApoioDeclaracao({
  id,
  tone,
  kicker,
  title,
  actions,
  className,
  children,
}: {
  id: string;
  tone: SectionTone;
  kicker?: string;
  title: ReactNode;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Section tone={tone} id={id} aria-labelledby={`${id}-titulo`} className={className}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.cabeca}>
            {kicker && <Eyebrow>{kicker}</Eyebrow>}
            <h2 id={`${id}-titulo`} className={cn("t-d2", styles.title)}>
              {title}
            </h2>
          </div>
          <div className={styles.corpo}>
            <div className={cn("t-body", styles.texto)}>{children}</div>
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>
        </div>
      </Container>
    </Section>
  );
}
