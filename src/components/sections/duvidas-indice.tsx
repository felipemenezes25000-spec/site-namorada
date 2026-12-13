import Link from "next/link";
import { waMessages } from "@/lib/whatsapp";
import { clusterLabel, DUVIDAS_PATH, type DuvidaPublicada } from "@/lib/duvidas";
import { getTreatment } from "@/lib/treatments";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppCTA } from "@/components/ui/cta";
import { PageHero } from "@/components/sections/page-hero";
import { CTASection } from "@/components/sections/cta-section";
import styles from "./duvida-artigo.module.css";

/** Grupo da dúvida no índice: tratamentos ficam separados por tratamento (listas curtas). */
function grupoDe(d: DuvidaPublicada): string {
  const t = d.cluster === "tratamento" && d.tratamento ? getTreatment(d.tratamento) : undefined;
  return t ? `Tratamentos: ${t.name}` : clusterLabel(d.cluster);
}

function agrupar(lista: readonly DuvidaPublicada[]): [string, DuvidaPublicada[]][] {
  const grupos = new Map<string, DuvidaPublicada[]>();
  for (const d of lista) {
    const g = grupoDe(d);
    grupos.set(g, [...(grupos.get(g) ?? []), d]);
  }
  return [...grupos.entries()].sort((a, b) => a[0].localeCompare(b[0], "pt-BR"));
}

/** Índice /duvidas: as dúvidas aprovadas, agrupadas por assunto. Servidor. */
export function DuvidasIndice({ lista }: { lista: readonly DuvidaPublicada[] }) {
  return (
    <>
      <PageHero
        tone="osso"
        kicker="Dúvidas"
        title="Perguntas sobre saúde bucal, respondidas com calma"
        lede="Respostas curtas e revisadas para as dúvidas que mais aparecem antes de uma consulta. Para o seu caso, a avaliação continua sendo o caminho."
        breadcrumbs={[{ name: "Início", href: "/" }, { name: "Dúvidas" }]}
        actions={<WhatsAppCTA location="duvidas_hero" message={waMessages.questions} />}
      />
      <Section tone="papel" aria-label="Lista de dúvidas por assunto">
        <Container>
          {agrupar(lista).map(([grupo, itens]) => (
            <section key={grupo} className={styles.relacionadas} aria-label={grupo}>
              <h2 className={styles.subtitulo}>{grupo}</h2>
              <ul>
                {itens.map((d) => (
                  <li key={d.conteudo.slug}>
                    <Link href={`${DUVIDAS_PATH}/${d.conteudo.slug}`} className="link">
                      {d.conteudo.pergunta}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Container>
      </Section>
      <CTASection
        kind="apoio"
        tone="osso"
        location="duvidas_fecho"
        message={waMessages.questions}
      />
    </>
  );
}
