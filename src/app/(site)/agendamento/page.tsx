import type { Metadata } from "next";
import { locale, localeTexto, siteConfig } from "@/lib/site-config";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { treatments } from "@/lib/treatments";
import { treatmentOptions } from "@/lib/lead-treatments";
import { JsonLd } from "@/components/seo/json-ld";
import { Experience } from "@/components/experience/page";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { PhoneCTA, WhatsAppCTA } from "@/components/ui/cta";
import { CalendarIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { AppointmentChannels } from "./appointment-channels";
import styles from "./agendamento-page.module.css";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: `Agendar avaliação odontológica na ${locale.bairro}`,
  description: `Agende sua avaliação odontológica com a Dra. Ana Beatriz, na ${localeTexto("bairroRegiao")}. Preencha o formulário ou fale pelo WhatsApp.`,
  path: "/agendamento",
});

const treatmentBySlug: Record<string, string> = Object.fromEntries(
  treatments.filter((t) => treatmentOptions.includes(t.name)).map((t) => [t.slug, t.name]),
);

export default function AgendamentoPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Agendamento", path: "/agendamento" },
        ])}
      />
      <Experience path="/agendamento">
        <section
          className={`wrap booking cols ${styles.booking}`}
          id="formulario"
          data-next-tracking=""
          aria-labelledby="appointment-title"
        >
          <div className={styles.intro}>
            <span className="tag">Solicitar consulta</span>
            <h1 id="appointment-title">
              Vamos combinar <em>um horário?</em>
            </h1>
            <p>
              Envie seu pedido pelo formulário ou pelo WhatsApp. A Dra. Ana confirma o dia e o
              horário com você.
            </p>
            <p className="aside">
              <MapPinIcon className="icon" />
              {locale.ruaNumero} · {locale.bairro}, {locale.cidade}
            </p>
            <p className="aside">
              <CalendarIcon className="icon" />
              Atendimento particular, sem convênios
            </p>
            <p className="aside">
              <PhoneIcon className="icon" />
              <PhoneCTA as="texto" location="appointment_page" label={siteConfig.phoneDisplay} />
            </p>
            <div className={styles.urgency}>
              Está com dor?{" "}
              <PhoneCTA as="texto" location="appointment_urgency" label="Ligue para a Dra. Ana" />{" "}
              ou veja a <a href="/urgencia-odontologica">orientação de urgência</a>.
            </div>
          </div>
          <AppointmentChannels treatmentBySlug={treatmentBySlug}>
            <AppointmentForm
              treatmentOptions={treatmentOptions}
              treatmentBySlug={treatmentBySlug}
            />
          </AppointmentChannels>
          <div id="ag-whatsapp" className={styles.direct}>
            <WhatsAppCTA location="appointment_page" className="primary" />
            <details>
              <summary>O que esperar da consulta</summary>
              <p>
                Na primeira consulta, a Dra. Ana escuta o que trouxe você ao consultório, examina
                sua boca e explica as opções de cuidado. A visita costuma durar de 40 a 60 minutos.
              </p>
            </details>
          </div>
        </section>
      </Experience>
    </>
  );
}
