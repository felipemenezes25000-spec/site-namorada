import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import styles from "./sobre-sections.module.css";

/** "bem-estar" sem quebra, com o hífen em Hanken: no Cormorant o hífen some em corpo grande. */
function BemEstar() {
  return (
    <span>
      bem<span className={styles.hifen}>-</span>estar
    </span>
  );
}

/**
 * Trajetória de /sobre (redesenho 2026-12): coluna de leitura (7/12) e, ao lado, a frase de
 * apresentação em cartão leve (5/12). A frase não é fala da Dra.: é texto em terceira pessoa, sem
 * atribuição e sem promessa de resultado. Texto do ensaio é o que já estava na página. Servidor.
 */
export function SobreEnsaio({ id = "trajetoria" }: { id?: string }) {
  return (
    <Section tone="papel" id={id} aria-labelledby={`${id}-titulo`}>
      <Container>
        <div className={styles.essayGrid}>
          <div className={styles.essay}>
            <Eyebrow>Trajetória</Eyebrow>
            <h2 id={`${id}-titulo`} className={`t-d2 ${styles.essayTitle}`}>
              Uma vocação para cuidar das pessoas
            </h2>
            <p className={`t-lead ${styles.essayLead}`}>
              A Dra. Ana Beatriz escolheu a área da saúde por vontade de cuidar do próximo. Sempre
              atenta ao bem-estar de quem está ao redor, encontrou na Odontologia a união entre o
              rigor da prática clínica e o cuidado humano.
            </p>
            <p className={`t-body ${styles.essayBody}`}>
              Para ela, a Odontologia vai além do dente. O cuidado considera a identidade de cada
              pessoa, a função da mastigação e da fala e o modo como ela se sente com o próprio
              sorriso. O sorriso está presente em todas as esferas da vida: de comer e falar com
              clareza até a autoestima e a estética.
            </p>
            <p className={`t-body ${styles.essayBody}`}>
              Cuidar do sorriso é, essencialmente, cuidar do que move o seu <BemEstar /> todos os
              dias.
            </p>
          </div>

          <aside className={styles.pull} aria-label="Em uma frase">
            <p className={`t-d4 ${styles.pullText}`}>
              O objetivo da doutora é acompanhar cada paciente no cuidado com a saúde e o{" "}
              <BemEstar /> ao longo da vida.
            </p>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
