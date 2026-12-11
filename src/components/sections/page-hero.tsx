import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Figure, type FigureProps } from "@/components/ui/figure";
import { Section, type SectionTone } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import styles from "./page-hero.module.css";

export interface PageHeroProps {
  /** Linha-chamada curta (até ~6 palavras), FORA do H1. */
  kicker?: ReactNode;
  /** Só quando a linha-chamada é a intenção local que já fazia parte do H1 (ex.: /contato): ela entra DENTRO do H1. */
  kickerNoH1?: boolean;
  /** O H1 da página (título específico). */
  title: ReactNode;
  /** Abertura: 1 a 3 frases. */
  lede?: ReactNode;
  breadcrumbs?: { name: string; href?: string }[];
  /** Botões (WhatsAppCTA, AgendarCTA...). */
  actions?: ReactNode;
  /** Linha discreta sob as ações (IdentityLine, AuthorshipLine, aviso curto). */
  note?: ReactNode;
  /** Foto real (só /dra-ana-recorte.webp ou /dra-ana-retrato.jpg) na coluna da direita. Sem ela o texto ocupa a largura de leitura. */
  figure?: FigureProps;
  /** Tom do fundo. Padrão "osso"; "papel" e "salvia" para variar sem repetir o tom da seção seguinte. */
  tone?: Extract<SectionTone, "osso" | "papel" | "salvia">;
  /**
   * Legado (aceito e ignorado para a página antiga não quebrar): "arco" e "numeral" não renderizam mais
   * nada; "figure" equivale a passar `figure`; "none" esconde a foto mesmo se `figure` vier.
   */
  visual?: "numeral" | "figure" | "arco" | "none";
  /** Legado: ignorado (o numeral gigante decorativo saiu do design). */
  numeral?: string;
  className?: string;
}

/**
 * Abertura das páginas internas (redesenho 2026-12). Servidor, tudo no HTML (nada acima da dobra
 * depende de JS). Trilha de navegação, linha-chamada (fora do H1), H1 `.t-d1i`, abertura, ações e,
 * se a página passar `figure`, a foto real em cartão arredondado (grade 7/5). Sem arco, sem
 * numeral e sem brilho no título.
 */
export function PageHero({
  kicker,
  kickerNoH1 = false,
  title,
  lede,
  breadcrumbs,
  actions,
  note,
  figure,
  tone = "osso",
  visual,
  className,
}: PageHeroProps) {
  const foto = figure && visual !== "none" ? figure : undefined;
  return (
    <Section tone={tone} spacing="none" className={cn(styles.hero, className)}>
      <Container>
        {breadcrumbs && (
          <div className={styles.crumbs}>
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        <div className={cn(styles.grid, foto && styles.comFoto)}>
          <div className={styles.text}>
            {kicker && !kickerNoH1 && <Eyebrow className={styles.kicker}>{kicker}</Eyebrow>}
            <DisplayHeading
              level={1}
              size="d1i"
              luz={false}
              kicker={kickerNoH1 ? kicker : undefined}
              className={styles.title}
            >
              {title}
            </DisplayHeading>
            {lede && <p className={cn("t-lead", styles.lede)}>{lede}</p>}
            {/* data-hide-floating: enquanto os botões estão na tela a barra do celular se recolhe (um só WhatsApp por tela) */}
            {actions && (
              <div className={styles.actions} data-hide-floating="">
                {actions}
              </div>
            )}
            {note && <div className={styles.note}>{note}</div>}
          </div>
          {foto && (
            <div className={styles.fig}>
              <Figure priority {...foto} />
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
