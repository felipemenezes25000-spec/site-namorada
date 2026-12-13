import Link from "next/link";
import { siteConfig, locale, localeTexto, alcance, PAGINA_ALCANCE } from "@/lib/site-config";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MapCTA, PhoneCTA } from "@/components/ui/cta";
import { MapFacade } from "@/components/ui/map-facade";
import { RouteWhatsAppCTA } from "@/components/layout/route-ctas";
import styles from "./home-local.module.css";

/**
 * Localização e contato (briefing 6.8). Endereço da fonte única (`site-config.ts`), mapa em fachada
 * (o iframe do Google só entra depois do clique), "Como chegar", WhatsApp e telefone.
 * Sem referência de acesso, estacionamento ou horário enquanto a Dra. não confirmar (EDITAR-DEPOIS.md).
 */
export function HomeLocal({ id = "localizacao" }: { id?: string }) {
  return (
    <Section tone="papel" id={id} aria-labelledby={`${id}-titulo`}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.info}>
            <Eyebrow>Onde fica</Eyebrow>
            <h2 id={`${id}-titulo`} className={`t-d2 ${styles.title}`}>
              Consultório na {locale.bairro}, região da {locale.regiao}.
            </h2>
            <address className={styles.addr}>
              <span className={styles.street}>{locale.ruaNumero}</span>
              <span>
                {locale.bairro} · {locale.cidade} - {locale.uf}
              </span>
              <span className="nums">CEP {locale.cep}</span>
            </address>
            <p className={`t-body ${styles.note}`}>
              Na {localeTexto("regiaoZona")}. O atendimento é particular e {alcance.frase}:{" "}
              {alcance.regioes}. Para quem mora longe, a Dra. Ana {alcance.outrosLocais}. Fale com
              ela para combinar o melhor horário e local.
            </p>
            <p className={`t-body ${styles.note}`}>
              <Link href={PAGINA_ALCANCE} className="link">
                Mora em outra região de {locale.cidade}? Veja como funciona o atendimento
              </Link>
            </p>
            {siteConfig.hours ? (
              <p className={`t-body ${styles.note}`}>Horário: {siteConfig.hours}</p>
            ) : null}
            <div className={styles.btns}>
              <MapCTA location="location_section" />
              <RouteWhatsAppCTA location="location_section" variant="contorno" />
            </div>
            <p className={`t-sm ${styles.phone}`}>
              Ou ligue: <PhoneCTA as="texto" location="location_section" />
            </p>
          </div>
          <div className={styles.map}>
            <MapFacade location="location_map" showDirections={false} minHeight={320} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
