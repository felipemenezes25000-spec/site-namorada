"use client";

import { useEffect, useRef } from "react";
import { getConsent, openCookieSettings, subscribeConsent } from "@/components/seo/cookie-consent";
import { track } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

// Só identificadores conhecidos. Nunca repassar URLs, rótulos, textos ou campos ao marketing.
const origins: Readonly<Record<string, string>> = {
  "/contato": "contact_page",
  "/primeira-consulta": "first_visit_hero",
  "/medo-de-dentista": "fear_hero",
  "/valores": "valores_hero",
  "/urgencia-odontologica": "urgency_hero",
  "/dentista-particular-sao-paulo": "alcance_hero",
  "/sobre": "sobre_hero",
  "/duvidas": "duvidas_hero",
  "/tratamentos": "treatments_hero",
};

function placement(el: Element, path: string): string {
  if (el.closest("footer")) return "footer";
  if (el.closest("#mobile")) return "mobile_menu";
  if (el.closest(".float,.navwa")) return "mobile_bar";
  if (el.closest("header.bar")) return "header";
  if (el.closest(".cinema")) return "hero";
  if (el.closest(".invite")) return "cta_final";
  if (el.closest(".where")) return path === "/contato" ? "contact_map" : "location_section";
  if (el.closest(".qa")) return "faq";
  if (el.closest(".modelview,#passos")) return "treatment_steps";
  if (el.closest("#cuidados-sinais")) return "treatment_warning";
  if (el.closest("#onde")) return "treatment_region";
  if (path.startsWith("/tratamentos/")) return "treatment_page";
  if (path.startsWith("/duvidas/")) return "duvida_meio";
  return origins[path] ?? "site";
}

// Consentimento, tags e atribuição ficam no layout raiz. Toda medição das cenas
// usa o contrato de eventos do projeto, sem inicializar bibliotecas adicionais.
export function ExperienceTracking({ path = "/" }: { path?: string } = {}) {
  const measured = useRef<string | null>(null);
  useEffect(() => {
    let inquiryStarted = false;
    let handedOff = false;
    function measureView() {
      if (
        measured.current === path ||
        !/^\/tratamentos\/[^/]+$/.test(path) ||
        getConsent() !== "accepted"
      )
        return;
      measured.current = path;
      track("treatment_page_view", { location: "treatment_page" });
    }
    measureView();
    const unsubscribe = subscribeConsent(measureView);

    function startInquiry(event: Event) {
      if (inquiryStarted || !(event.target instanceof Element)) return;
      if (
        !event.target.matches(
          ".experience #inquiry #question,.experience #wa-form :is(input,select)",
        ) ||
        getConsent() !== "accepted"
      )
        return;
      inquiryStarted = true;
      track("contact_form_start", {
        location: path === "/agendamento" ? "appointment_whatsapp" : "contact_page",
      });
    }

    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      // Os botões do mapa e da pausa mudam o DOM durante o clique. Leia seus
      // estados na captura. Para links, espere o carrossel cancelar os arrastes.
      const el = event.target.closest(
        event.eventPhase === Event.CAPTURING_PHASE ? "button" : "a[href]",
      );
      if (!el?.closest(".experience")) return;
      if (event.defaultPrevented && !el.matches(".journey-tab")) return;
      if (el.matches("[data-consent]")) {
        openCookieSettings();
        return;
      }
      if (getConsent() !== "accepted") return;
      if (el.matches("#inquiry-send,[data-reviewed-whatsapp]")) {
        if (!handedOff)
          track("contact_form_submit", {
            location: el.matches("#inquiry-send") ? "contact_page" : "appointment_whatsapp",
          });
        handedOff = true;
        return;
      }
      if (el.closest("[data-next-tracking]")) return;
      const path = window.location.pathname.replace(/\/+$/, "") || "/";
      // Os componentes React do formulário e do pós-envio já têm TrackedLink.
      // Só a resposta real da API pode gerar lead_created, nunca um clique aqui.
      if ((path === "/agendamento" || path === "/obrigado") && el.closest("main")) return;
      const location = placement(el, path);
      if (el.matches(".loadmap")) {
        track("cta_click", {
          location: path === "/contato" ? "contact_map" : "location_map",
          target: "map_embed",
        });
      } else if (
        el.matches("#breathe") &&
        !document.querySelector(".experience .breathart.active")
      ) {
        track("cta_click", { location: "breathing_guide", target: "start" });
      } else if (el.matches(".journey-tab")) {
        track("situation_select", { location: "situation" });
      } else if (el.closest(".path-panel") && el.matches("a")) {
        track("care_need_click", { location: path === "/" ? "home_paths" : "treatments_paths" });
      } else if (el.matches(".tcard,.treatment-link")) {
        track("treatment_card_click", {
          location:
            path === "/"
              ? "home_featured"
              : path === "/tratamentos"
                ? "treatments_index"
                : "treatment_related",
        });
      } else if (el instanceof HTMLAnchorElement) {
        if (el.origin === "https://wa.me" && el.pathname === "/" + siteConfig.whatsapp) {
          track("whatsapp_click", { location });
        } else if (el.href === "tel:+" + siteConfig.phone) {
          track("phone_click", { location });
        } else if (el.href === "mailto:" + siteConfig.email) {
          track("email_click", { location });
        } else if (el.href === siteConfig.instagramUrl) {
          track("instagram_click", { location });
        } else if (el.href === siteConfig.address.mapsDirectionsUrl) {
          track("map_click", { location });
        } else if (el.origin === window.location.origin && el.pathname === "/agendamento") {
          track("scheduling_intent", { location });
        } else if (el.closest(".yourvisit") && el.pathname === "/primeira-consulta") {
          track("cta_click", { location: "how_it_works", target: "primeira_consulta" });
        } else if (el.closest(".rest") && el.pathname === "/medo-de-dentista") {
          track("cta_click", { location: "home_acolhimento", target: "medo_de_dentista" });
        }
      }
    }

    document.addEventListener("click", click, true);
    document.addEventListener("click", click);
    document.addEventListener("focusin", startInquiry);
    document.addEventListener("change", startInquiry);
    return () => {
      unsubscribe();
      document.removeEventListener("click", click, true);
      document.removeEventListener("click", click);
      document.removeEventListener("focusin", startInquiry);
      document.removeEventListener("change", startInquiry);
    };
  }, [path]);

  return null;
}
