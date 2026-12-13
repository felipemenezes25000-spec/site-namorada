import Link from "next/link";
import { siteConfig, locale, alcance, PAGINA_ALCANCE } from "@/lib/site-config";
import { formatDatePtBR } from "@/lib/content";
import { waMessages } from "@/lib/whatsapp";
import { parseCorpo, type DraftContent } from "@/lib/editorial";
import {
  clusterLabel,
  destinoLabel,
  DUVIDAS_PATH,
  fontesPublicas,
  type Revisao,
} from "@/lib/duvidas";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ArrowIcon } from "@/components/ui/icons";
import { AgendarCTA, WhatsAppCTA } from "@/components/ui/cta";
import { PageHero } from "@/components/sections/page-hero";
import { CTASection } from "@/components/sections/cta-section";
import styles from "./duvida-artigo.module.css";

export interface DuvidaArtigoProps {
  conteudo: DraftContent;
  cluster: string | null;
  /** Aprovações reais (página publicada). Na prévia do painel, ausentes. */
  revisaoClinica?: Revisao | null;
  revisaoEditorial?: Revisao | null;
  /** Data da última aprovação (ISO). */
  revisadaEm?: string;
  relacionadas?: { pergunta: string; slug: string }[];
  /** Prévia do painel: rascunho sem aprovação, sem botões rastreados. */
  previa?: boolean;
}

/**
 * Página de uma dúvida aprovada (/duvidas/[slug]) e a prévia dela no painel. Servidor. H1 = pergunta,
 * abertura = resposta direta, corpo em parágrafos com subtítulos opcionais, link para a página
 * principal do assunto, fontes, linha de revisão (só com aprovação registrada) e fecho.
 */
export function DuvidaArtigo({
  conteudo,
  cluster,
  revisaoClinica = null,
  revisaoEditorial = null,
  revisadaEm,
  relacionadas = [],
  previa = false,
}: DuvidaArtigoProps) {
  const blocos = parseCorpo(conteudo.resposta_completa);
  const destino = destinoLabel(conteudo.destino_url);
  const fontes = fontesPublicas(conteudo.fontes);
  const grupo = clusterLabel(cluster);

  return (
    <>
      <PageHero
        tone="osso"
        kicker={`Dúvidas · ${grupo}`}
        title={conteudo.pergunta}
        lede={conteudo.resposta_direta}
        breadcrumbs={[
          { name: "Início", href: "/" },
          { name: "Dúvidas", href: previa ? undefined : DUVIDAS_PATH },
          { name: conteudo.pergunta },
        ]}
        actions={
          previa ? undefined : (
            <>
              <WhatsAppCTA location="duvida_hero" message={waMessages.questions} />
              <AgendarCTA location="duvida_hero" />
            </>
          )
        }
      />

      <Section tone="papel" aria-labelledby="duvida-resposta">
        <Container>
          <article className={styles.artigo}>
            <h2 id="duvida-resposta" className="t-kicker">
              Resposta completa
            </h2>
            {blocos.map((b, i) => (
              <div key={i} className={styles.bloco}>
                {b.titulo ? <h3 className={styles.subtitulo}>{b.titulo}</h3> : null}
                <p className="t-body">{b.texto}</p>
              </div>
            ))}

            <p className={styles.aviso}>
              Informação geral, para ajudar a entender o assunto. Não substitui a avaliação: só no
              consultório dá para saber o que vale para o seu caso.
            </p>

            {previa ? null : (
              <div className={styles.convite}>
                <p className="t-body">
                  Quer entender o seu caso? A {siteConfig.doctorFirstName} faz atendimento
                  particular no consultório da {locale.bairro} e{" "}
                  <Link href={PAGINA_ALCANCE} className="link">
                    {alcance.frase}
                  </Link>
                  .
                </p>
                <WhatsAppCTA location="duvida_meio" />
              </div>
            )}

            {destino ? (
              <p className={styles.saibaMais}>
                <Link href={conteudo.destino_url} className="link">
                  {`Saiba mais em ${destino}`}
                </Link>
                <ArrowIcon />
              </p>
            ) : null}

            {fontes.length ? (
              <section className={styles.fontes} aria-labelledby="duvida-fontes">
                <h3 id="duvida-fontes" className={styles.subtitulo}>
                  Fontes
                </h3>
                <ul>
                  {fontes.map((f) => (
                    <li key={f.href} className="t-sm">
                      <a href={f.href} rel="noopener noreferrer" target="_blank" className="link">
                        {f.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <p className={styles.revisao}>
              {previa ? (
                <strong>Prévia de rascunho: texto ainda não revisado nem publicado.</strong>
              ) : revisaoClinica ? (
                <>
                  Texto revisado pela{" "}
                  <Link href="/sobre" className="link">
                    {revisaoClinica.nome}
                  </Link>
                  {revisaoClinica.registro ? `, ${revisaoClinica.registro}` : ""}.
                  {revisadaEm ? (
                    <>
                      {" "}
                      Revisado em <time dateTime={revisadaEm}>{formatDatePtBR(revisadaEm)}</time>.
                    </>
                  ) : null}
                </>
              ) : revisaoEditorial ? (
                <>
                  Conteúdo informativo do consultório da{" "}
                  <Link href="/sobre" className="link">
                    {siteConfig.doctorName}
                  </Link>
                  , {siteConfig.cro}.
                  {revisadaEm ? (
                    <>
                      {" "}
                      Revisado em <time dateTime={revisadaEm}>{formatDatePtBR(revisadaEm)}</time>.
                    </>
                  ) : null}
                </>
              ) : null}
            </p>
          </article>

          {relacionadas.length ? (
            <nav className={styles.relacionadas} aria-labelledby="duvida-relacionadas">
              <h2 id="duvida-relacionadas" className={styles.subtitulo}>
                Outras dúvidas sobre o assunto
              </h2>
              <ul>
                {relacionadas.map((r) => (
                  <li key={r.slug}>
                    <Link href={`${DUVIDAS_PATH}/${r.slug}`} className="link">
                      {r.pergunta}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </Container>
      </Section>

      {previa ? null : (
        <CTASection
          kind="apoio"
          tone="osso"
          location="duvida_fecho"
          message={waMessages.questions}
        />
      )}
    </>
  );
}
