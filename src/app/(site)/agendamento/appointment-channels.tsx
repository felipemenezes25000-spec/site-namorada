"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { bookingMessage, requestedService } from "@/components/forms/booking-preferences";
import { todayLocal } from "@/components/forms/use-lead-submit";
import { CalendarIcon, WhatsAppIcon } from "@/components/ui/icons";
import { TrackedLink } from "@/components/ui/tracked-link";
import { periods } from "@/lib/lead-options";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./agendamento-page.module.css";

/**
 * Mantemos o formulário de leads montado para preservar o que a pessoa já digitou.
 * A alternativa por WhatsApp tem estado independente e não lê os dados do formulário.
 */
export function AppointmentChannels({
  children,
  treatmentBySlug,
}: {
  children: ReactNode;
  treatmentBySlug: Record<string, string>;
}) {
  const [direct, setDirect] = useState(false);
  const [service, setService] = useState("Primeira consulta");
  const [date, setDate] = useState("");
  const [period, setPeriod] = useState<(typeof periods)[number]>("Tanto faz");
  const [minDate, setMinDate] = useState("");
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const review = useRef<HTMLHeadingElement>(null);
  const services = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    setMinDate(todayLocal());
    const choice = requestedService(window.location, { ...treatmentBySlug, retorno: "Retorno" });
    if (choice) setService(choice);
    if (choice === "Retorno") setDirect(true);
  }, [treatmentBySlug]);

  function onReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const day = event.currentTarget.elements.namedItem("day") as HTMLInputElement;
    day.min = todayLocal();
    if (!event.currentTarget.reportValidity()) return;
    setDraft(bookingMessage(service, date, period));
    setCopyStatus("");
    requestAnimationFrame(() => review.current?.focus());
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Mensagem copiada.");
    } catch {
      setCopyStatus("Selecione o texto da mensagem para copiá-lo.");
    }
  }

  const email =
    `mailto:${siteConfig.email}?subject=Pedido%20de%20consulta` +
    (direct && draft ? "&body=" + encodeURIComponent(draft) : "");

  return (
    <div className={styles.card} data-hide-floating="">
      <div
        className={styles.channels}
        role="group"
        aria-label="Como prefere agendar?"
        data-needs-js=""
      >
        <button
          type="button"
          onClick={() => setDirect(false)}
          aria-pressed={!direct}
          aria-controls="lead-form"
        >
          <CalendarIcon />
          Formulário
        </button>
        <button
          type="button"
          onClick={() => setDirect(true)}
          aria-pressed={direct}
          aria-controls="wa-form"
        >
          <WhatsAppIcon />
          WhatsApp
        </button>
      </div>
      <div id="lead-form" className={styles.callback} hidden={direct}>
        <h2 className="sr-only">Formulário de agendamento</h2>
        {children}
      </div>
      <div id="wa-form" className={`bookingbox ${styles.planner}`} hidden={!direct}>
        <form method="post" onSubmit={onReview} hidden={Boolean(draft)}>
          <h2>Suas preferências</h2>
          <p className="fine">
            Revise a mensagem antes de abrir o WhatsApp. Para menores de idade, o responsável deve
            fazer o contato.
          </p>
          <label htmlFor="preference-service">O que você procura?</label>
          <select
            className="fld"
            ref={services}
            id="preference-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {["Primeira consulta", ...Object.values(treatmentBySlug), "Retorno"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <label htmlFor="preference-day">
            Dia de preferência <small>(opcional)</small>
          </label>
          <input
            type="date"
            id="preference-day"
            name="day"
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <fieldset>
            <legend>Melhor período</legend>
            <div className="times">
              {periods.map((choice) => (
                <label key={choice}>
                  <input
                    type="radio"
                    name="period"
                    value={choice}
                    checked={period === choice}
                    onChange={() => setPeriod(choice)}
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button className="btn primary" type="submit">
            Revisar solicitação
          </button>
        </form>
        {draft && (
          <section>
            <h2 tabIndex={-1} ref={review}>
              Sua mensagem
            </h2>
            <p>{draft}</p>
            <button type="button" className="textlink" onClick={copyMessage}>
              Copiar mensagem
            </button>
            <p role="status">{copyStatus}</p>
            <p className="fine">
              Confira o texto e envie pelo WhatsApp da Dra. Ana, {siteConfig.whatsappDisplay}.
            </p>
            <div className="actions">
              <a
                href={whatsappLink(draft)}
                target="_blank"
                rel="noopener noreferrer"
                data-reviewed-whatsapp=""
                className="btn primary"
              >
                <WhatsAppIcon /> Abrir WhatsApp
              </a>
              <button
                type="button"
                className="textlink"
                onClick={() => {
                  setDraft("");
                  requestAnimationFrame(() => services.current?.focus());
                }}
              >
                Editar preferências
              </button>
            </div>
          </section>
        )}
      </div>
      <p className={styles.other}>
        Prefere outro canal?{" "}
        <TrackedLink
          href={email}
          event="email_click"
          eventParams={{ location: "appointment_page" }}
        >
          Solicite por e-mail
        </TrackedLink>{" "}
        ou{" "}
        <TrackedLink
          href={`tel:+${siteConfig.phone}`}
          event="phone_click"
          eventParams={{ location: "appointment_page" }}
        >
          ligue para a Dra. Ana
        </TrackedLink>
        .
      </p>
    </div>
  );
}
