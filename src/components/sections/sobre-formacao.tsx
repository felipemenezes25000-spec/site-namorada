import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowIcon } from "@/components/ui/icons";
import styles from "./sobre-sections.module.css";

const lattesUrl = "https://lattes.cnpq.br/3767606004982701";

/**
 * Credenciais reais da Dra. Ana Beatriz, repartidas em tipo, nome e instituição. O registro (CRO)
 * não entra aqui: já está na abertura. Decisão do diretor (B-00): as linhas de ABO, APCD e IOA são
 * "Curso", com nome neutro, nunca título de especialidade. O curso preparatório "Rumo à Residência"
 * saiu do destaque até a doutora enviar o certificado (instituição e ano). `place` fica vazio quando
 * o repositório não informa a instituição.
 */
const credentials: { kind: string; name: string; place?: string }[] = [
  { kind: "Graduação", name: "Odontologia", place: "Centro Universitário Estácio de Brasília" },
  { kind: "Aperfeiçoamento", name: "Cirurgia Oral Menor", place: "São Leopoldo Mandic" },
  { kind: "Curso", name: "Implante dentário", place: "ABO Central · APCD Central" },
  {
    kind: "Curso",
    name: "Remoção de dentes inclusos e cirurgias orais de pequeno porte",
    place: "ABO Central · IOA",
  },
];

/**
 * Formação e credenciais (redesenho 2026-12): cartões leves em grade 2 x 2 (uma coluna no celular),
 * cada um com o tipo ("Graduação", "Aperfeiçoamento" ou "Curso"), o nome e a instituição. Não há anos
 * nos dados, então não há linha do tempo. O link do Lattes fecha a seção. Servidor puro.
 */
export function SobreFormacao({ id = "formacao" }: { id?: string }) {
  return (
    <Section tone="osso" id={id} aria-labelledby={`${id}-titulo`}>
      <Container>
        <div className={styles.fGrid}>
          <div className={styles.fHead}>
            <Eyebrow>Currículo</Eyebrow>
            <h2 id={`${id}-titulo`} className={`t-d2 ${styles.fTitle}`}>
              Formação e credenciais
            </h2>
            <p className={styles.fMore}>
              <a
                href={lattesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link t-label inline-flex min-h-[44px] items-center gap-2"
              >
                Conheça o currículo completo no Lattes
                <ArrowIcon size={18} />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </p>
          </div>

          <ul className={styles.fList}>
            {credentials.map((c) => (
              <li key={`${c.kind}-${c.name}`} className={styles.fCard}>
                <p className={styles.fKind}>{c.kind}</p>
                <p className={styles.fName}>{c.name}</p>
                {c.place ? <p className={`t-sm ${styles.fInst}`}>{c.place}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
