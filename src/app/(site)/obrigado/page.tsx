import type { Metadata } from "next";
import { Experience } from "@/components/experience/page";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Grid12 } from "@/components/ui/grid12";
import { Numeral } from "@/components/ui/numeral";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";
import { MapCTA, PhoneCTA } from "@/components/ui/cta";
import { siteConfig } from "@/lib/site-config";
import { TrustBlock } from "@/components/ui/trust-block";
import { ThankYouActions } from "@/components/sections/thank-you-actions";
import { ObrigadoHeading } from "@/components/sections/obrigado-heading";
import styles from "./obrigado-page.module.css";

export const metadata: Metadata = buildMetadata({
  title: "Solicitação recebida",
  description: "Recebemos sua solicitação de agendamento.",
  path: "/obrigado",
  noindex: true,
});

const passos = [
  "Recebemos a sua solicitação.",
  "A Dra. Ana entra em contato para confirmar o melhor dia e horário.",
  "Se preferir adiantar, continue a conversa pelo WhatsApp.",
];

/**
 * Confirmação do formulário (redesenho 2026-12). Página estática: nada de dado pessoal na URL. O
 * primeiro nome e o tratamento chegam por sessionStorage e são lidos no navegador (`ObrigadoHeading` e
 * `ThankYouActions`); sem nada guardado, o título é "Recebemos seu pedido". `lead_created` dispara
 * em `ThankYouActions`, uma única vez por lead. Duas cenas: abertura `salvia` com o próximo passo e o
 * cartão "O que acontece agora"; faixa `osso` com o mapa e a identificação. As duas são
 * `data-hide-floating`: a barra fixa do celular não repete o botão de WhatsApp nem oferece "agendar
 * de novo" a quem acabou de agendar.
 */
export default function ObrigadoPage() {
  return (
    <Experience path="/obrigado" bare>
      <div data-native="" data-next-tracking="">
        <ObrigadoContent />
      </div>
    </Experience>
  );
}

function ObrigadoContent() {
  return (
    <>
      <Section tone="salvia" spacing="none" hideFloating className={styles.abertura}>
        <Container>
          <Grid12 split="7-5">
            <div className={styles.main}>
              <Eyebrow>Solicitação recebida</Eyebrow>
              <ObrigadoHeading className={`t-d1i ${styles.title}`} />
              <p className={`t-lead ${styles.lead}`}>
                Recebemos sua solicitação de agendamento com a Dra. Ana. Ela entra em contato para
                confirmar o melhor dia e horário.
              </p>
              <p className={`t-body ${styles.urgente}`}>
                Se for urgente, ligue agora:{" "}
                <PhoneCTA as="texto" location="thank_you" label={siteConfig.phoneDisplay} />. Em
                emergência (falta de ar, inchaço no rosto ou no pescoço), ligue 192 ou vá a um
                pronto-socorro.
              </p>
              <div className={styles.actions}>
                <ThankYouActions />
                <ButtonLink href="/" variant="texto" className={styles.back}>
                  Voltar ao início
                </ButtonLink>
              </div>
            </div>

            <section className={styles.passos} aria-labelledby="obrigado-agora">
              <h2 id="obrigado-agora" className="t-d3">
                O que acontece agora
              </h2>
              <ol className={styles.lista}>
                {passos.map((texto, i) => (
                  <li key={texto} className={styles.passo}>
                    <Numeral size="sm" decorative>
                      {String(i + 1).padStart(2, "0")}
                    </Numeral>
                    <span className="t-body">{texto}</span>
                  </li>
                ))}
              </ol>
            </section>
          </Grid12>
        </Container>
      </Section>

      <Section tone="osso" hideFloating aria-labelledby="obrigado-chegar">
        <Container>
          <div className={styles.chegar}>
            <div className={styles.chegarTxt}>
              <h2 id="obrigado-chegar" className="t-d3">
                Como chegar
              </h2>
              <p className={`t-body ${styles.chegarTexto}`}>Veja o consultório no mapa.</p>
            </div>
            <MapCTA location="thank_you" variant="contorno" />
          </div>
          <TrustBlock variant="linha" className={styles.trust} />
        </Container>
      </Section>
    </>
  );
}
