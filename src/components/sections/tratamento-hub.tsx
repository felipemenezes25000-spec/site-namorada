import { treatments } from "@/lib/treatments";
import { situations } from "@/lib/situations";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowIcon } from "@/components/ui/icons";
import { TrackedLink } from "@/components/ui/tracked-link";
import styles from "./tratamento-hub.module.css";

/** Agrupamento só de apresentação: os slugs e os textos vêm de `treatments.ts`. */
const GRUPOS = [
  {
    id: "avaliacao-prevencao",
    titulo: "Avaliação e prevenção",
    slugs: ["avaliacao-odontologica", "limpeza-dental", "prevencao"],
  },
  {
    id: "estetica-restauracao",
    titulo: "Estética e restauração",
    slugs: ["clareamento-dental", "restauracoes"],
  },
  {
    id: "cirurgia-implante",
    titulo: "Cirurgia e implante",
    slugs: ["cirurgia-oral", "implante", "cirurgia-buco-maxilo-facial"],
  },
];

/** Os tratamentos que não entraram em nenhum grupo vão num último, para nenhum sumir da lista. */
function grupos() {
  const usados = new Set(GRUPOS.flatMap((g) => g.slugs));
  const soltos = treatments.filter((t) => !usados.has(t.slug)).map((t) => t.slug);
  const todos = soltos.length
    ? [...GRUPOS, { id: "outros", titulo: "Outros tratamentos", slugs: soltos }]
    : GRUPOS;
  return todos
    .map((g) => ({
      ...g,
      itens: g.slugs
        .map((s) => treatments.find((t) => t.slug === s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    }))
    .filter((g) => g.itens.length > 0);
}

/** Lista dos tratamentos em cartões leves, por grupo. Servidor, sem JavaScript. */
export function TratamentoLista() {
  return (
    <Section tone="papel" id="sumario" aria-labelledby="sumario-titulo">
      <Container>
        <div className={styles.head}>
          <Eyebrow>Escolha pelo nome</Eyebrow>
          <h2 id="sumario-titulo" className={`t-d2 ${styles.title}`}>
            Todos os tratamentos
          </h2>
        </div>
        {grupos().map((g) => (
          <div key={g.id} className={styles.grupo}>
            <h3 className={`t-kicker ${styles.grupoTitulo}`}>{g.titulo}</h3>
            <ul className={styles.cards}>
              {g.itens.map((t) => (
                <li key={t.slug} className={styles.card}>
                  {/* evento sem o nome do tratamento (interesse em saúde não vai às tags de medição) */}
                  <TrackedLink
                    href={`/tratamentos/${t.slug}`}
                    event="treatment_card_click"
                    eventParams={{ location: "treatments_index" }}
                    className={styles.cardLink}
                  >
                    <span className={`t-d3 ${styles.cardNome}`}>{t.name}</span>
                    <span className={`t-body ${styles.cardTexto}`}>{t.excerpt}</span>
                    <span className={styles.cardMais} aria-hidden="true">
                      Ver detalhes
                      <ArrowIcon />
                    </span>
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </Section>
  );
}

/** "Por onde começar": o seletor de situações virou uma lista de links (sem diagnóstico automático). */
export function TratamentoCaminhos() {
  return (
    <Section tone="osso" id="situacao" aria-labelledby="situacao-titulo">
      <Container>
        <div className={styles.head}>
          <Eyebrow>Sem pressa</Eyebrow>
          <h2 id="situacao-titulo" className={`t-d2 ${styles.title}`}>
            Não sabe por onde começar?
          </h2>
        </div>
        <ul className={styles.caminhos}>
          {situations.map((s) => (
            <li key={s.id} className={styles.caminho}>
              <h3 className={styles.caminhoNome}>{s.label}</h3>
              <p className={`t-sm ${styles.caminhoTexto}`}>{s.answer}</p>
              <TrackedLink
                href={s.href}
                event="care_need_click"
                eventParams={{ location: "treatments_paths", need: s.id }}
                className={`link ${styles.caminhoLink}`}
              >
                {s.cta}
              </TrackedLink>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
