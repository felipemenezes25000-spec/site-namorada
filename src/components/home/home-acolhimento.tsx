import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TrackedLink } from "@/components/ui/tracked-link";
import { ArrowIcon } from "@/components/ui/icons";
import { buttonClasses } from "@/components/ui/button";
import styles from "./home-acolhimento.module.css";

/**
 * Atendimento para quem tem receio (briefing 6.6). Seção calma, em verde-claro do manual.
 * Só frases já publicadas em /medo-de-dentista e no seletor da versão anterior: escuta sem
 * julgamento, ritmo respeitado, pausa combinada. Sem promessa de ausência de dor nem de sedação.
 */
const PONTOS = [
  {
    t: "Escuta sem pressa",
    d: "Antes de qualquer procedimento, a conversa. A primeira consulta pode ser apenas uma conversa e avaliação.",
  },
  {
    t: "Cada passo explicado",
    d: "Tudo é dito em linguagem simples, antes de começar, para você ter clareza e controle.",
  },
  {
    t: "Pausas combinadas com você",
    d: "Você pode pedir uma pausa ou combinar um sinal a qualquer momento.",
  },
];

export function HomeAcolhimento({ id = "acolhimento" }: { id?: string }) {
  return (
    <Section tone="salvia" id={id} aria-labelledby={`${id}-titulo`}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.head}>
            <Eyebrow>Para quem tem receio</Eyebrow>
            <h2 id={`${id}-titulo`} className={`t-d2 ${styles.title}`}>
              Medo de dentista? A consulta acontece no seu&nbsp;tempo.
            </h2>
            <p className={`t-body ${styles.lead}`}>
              O ambiente é calmo e acolhedor, do primeiro contato ao retorno. Se a ansiedade pesa,
              conte isso logo na primeira mensagem.
            </p>
            <TrackedLink
              href="/medo-de-dentista"
              event="cta_click"
              eventParams={{ location: "home_acolhimento", target: "medo_de_dentista" }}
              className={buttonClasses("texto", "md", styles.link)}
            >
              Como é o atendimento a quem tem receio
              <ArrowIcon />
            </TrackedLink>
          </div>
          <ol className={styles.list}>
            {PONTOS.map((p, i) => (
              <li key={p.t} className={styles.item}>
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className={styles.itemTitle}>{p.t}</h3>
                  <p className={`t-body ${styles.itemText}`}>{p.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
