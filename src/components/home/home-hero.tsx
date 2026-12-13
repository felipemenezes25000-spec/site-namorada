import Image from "next/image";
import Link from "next/link";
import { locale, siteConfig, PAGINA_ALCANCE } from "@/lib/site-config";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { DisplayHeading } from "@/components/ui/display-heading";
import { ButtonLink } from "@/components/ui/button";
import { PhoneCTA, WhatsAppCTA } from "@/components/ui/cta";
import { ArrowIcon } from "@/components/ui/icons";
import { TrustFacts } from "@/components/ui/trust-facts";
import styles from "./home-hero.module.css";

/**
 * Capa da home (redesenho 2026-12). Servidor, sem JavaScript para aparecer.
 * Desktop: texto editorial (~55%) à esquerda e o retrato real à direita, sobre um painel verde-claro
 * do manual com o símbolo da marca em marca d'água; a cabeça passa por cima do painel.
 * Celular: linha-chamada, H1, texto, botão de WhatsApp, link de tratamentos, fatos e o retrato.
 * O H1 junta a intenção local ("Dentista particular na Freguesia do Ó") e o posicionamento já
 * publicado ("Atendimento acolhedor, claro e sem pressão"). Nada começa invisível.
 */
export function HomeHero() {
  return (
    <Section
      tone="osso"
      id="capa"
      spacing="none"
      aria-labelledby="capa-titulo"
      className={styles.hero}
    >
      <Container>
        <div className={styles.grid}>
          <div className={styles.text}>
            <DisplayHeading
              level={1}
              size="d1"
              id="capa-titulo"
              kicker={`Dentista particular na ${locale.regiao}`}
              className={styles.title}
            >
              Atendimento acolhedor, claro e sem&nbsp;pressão.
            </DisplayHeading>

            <p className={`t-lead ${styles.lead}`}>
              Avaliação completa, explicação simples e plano de tratamento individualizado, com a{" "}
              {siteConfig.doctorFirstName}, cirurgiã-dentista na {locale.bairro}. Atendimento
              particular para pacientes de{" "}
              <Link href={PAGINA_ALCANCE} className="link">
                todas as regiões de {locale.cidade}
              </Link>
              .
            </p>

            {/* data-hide-floating: enquanto estes botões estão na tela a barra do celular se recolhe */}
            <div className={styles.actions} data-hide-floating="">
              <WhatsAppCTA location="hero" className={styles.wa} />
              <ButtonLink href="/tratamentos" variant="contorno" className={styles.ver}>
                Conhecer tratamentos
                <ArrowIcon />
              </ButtonLink>
            </div>
            <p className={`t-sm ${styles.phone}`}>
              Prefere telefone? <PhoneCTA as="texto" location="home_hero" />
            </p>

            <TrustFacts className={styles.facts} />
          </div>

          <figure className={styles.fig}>
            <div className={styles.panel}>
              {/* símbolo da marca (AB + mandíbula) como marca d'água: uso previsto no manual (9.2) */}
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG estático da marca */}
              <img
                src="/brand/simbolo.svg"
                alt=""
                aria-hidden="true"
                width={863}
                height={701}
                className={styles.mark}
                decoding="async"
                fetchPriority="low"
              />
              <Image
                className={styles.img}
                src="/dra-ana-recorte.webp"
                width={1014}
                height={1184}
                alt="Retrato da Dra. Ana Beatriz Lemos Souza, sorrindo, de jaleco branco"
                priority
                fetchPriority="high"
                quality={72}
                sizes="(min-width:1100px) 480px, (min-width:760px) 42vw, 88vw"
              />
            </div>
            <figcaption className={`t-cap ${styles.cap}`}>
              {siteConfig.doctorName}, cirurgiã-dentista. Atendimento particular em {locale.cidade}.
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
