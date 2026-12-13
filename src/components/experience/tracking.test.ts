import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ExperienceTracking } from "./tracking";
import { getConsent, openCookieSettings } from "@/components/seo/cookie-consent";
import { track } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

const effects = vi.hoisted(() => ({ cleanup: () => {}, changed: () => {} }));
vi.mock("react", () => ({
  useRef: (current: string | null) => ({ current }),
  useEffect: (fn: () => () => void) => {
    effects.cleanup = fn();
  },
}));
vi.mock("@/components/seo/cookie-consent", () => ({
  getConsent: vi.fn(),
  subscribeConsent: (fn: () => void) => {
    effects.changed = fn;
    return () => {
      effects.changed = () => {};
    };
  },
  openCookieSettings: vi.fn(),
}));
vi.mock("@/lib/analytics", () => ({ track: vi.fn() }));

const host = "https://www.draanabeatrizodonto.com.br";
const listeners = new Map<string, (e: object) => void>();
class Control {
  constructor(readonly selectors: string[]) {}
  matches(query: string) {
    return query.split(",").some((s) => this.selectors.includes(s));
  }
  closest(query: string) {
    return this.matches(query) ? this : null;
  }
}
class Link extends Control {
  readonly href: string;
  readonly origin: string;
  readonly pathname: string;
  constructor(href: string, ...markers: string[]) {
    super(["a", "a[href]", ".experience", ...markers]);
    const url = new URL(href, host);
    this.href = url.href;
    this.origin = url.origin;
    this.pathname = url.pathname;
  }
}
function click(target: Control, defaultPrevented = false) {
  listeners.get("click:true")!({ target, eventPhase: Event.CAPTURING_PHASE });
  listeners.get("click:false")!({ target, eventPhase: Event.BUBBLING_PHASE, defaultPrevented });
}
const wa = "https://wa.me/" + siteConfig.whatsapp + "?text=mensagem";
beforeEach(() => {
  vi.stubGlobal("window", { location: new URL(host) });
  vi.stubGlobal("Element", Control);
  vi.stubGlobal("HTMLAnchorElement", Link);
  vi.stubGlobal("document", {
    addEventListener: (evt: string, listener: (e: object) => void, capture = false) =>
      listeners.set(evt + ":" + capture, listener),
    removeEventListener: (evt: string, _: unknown, capture = false) =>
      listeners.delete(evt + ":" + capture),
  });
  vi.mocked(getConsent).mockReturnValue("accepted");
  ExperienceTracking();
});
afterEach(() => {
  effects.cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("Eventos das páginas públicas", () => {
  it("reabre as preferências sem medir cliques antes do aceite ou depois da revogação", () => {
    vi.mocked(getConsent).mockReturnValue("pending");
    click(new Link(wa));
    vi.mocked(getConsent).mockReturnValue("declined");
    click(new Link("/agendamento"));
    click(new Control(["button", ".experience", "[data-consent]"]));
    expect(track).not.toHaveBeenCalled();
    expect(openCookieSettings).toHaveBeenCalledTimes(1);
  });
  it("mede uma vez por ação e só passa o local, sem mensagens ou procedimentos", () => {
    click(new Link(wa, ".cinema"));
    click(new Link("/agendamento?tratamento=implante", "header.bar"));
    click(new Link("/tratamentos/implante", ".tcard"));
    click(new Link(siteConfig.address.mapsDirectionsUrl, ".where"));
    click(new Link("tel:192"));
    expect(vi.mocked(track).mock.calls).toEqual([
      ["whatsapp_click", { location: "hero" }],
      ["scheduling_intent", { location: "header" }],
      ["treatment_card_click", { location: "home_featured" }],
      ["map_click", { location: "location_section" }],
    ]);
  });
  it("ignora arrastes e as chamadas já medidas pelos componentes React", () => {
    click(new Link("/tratamentos/implante", ".tcard"), true);
    click(new Link(wa, "[data-next-tracking]"));
    for (const route of ["/agendamento", "/obrigado"]) {
      window.location.pathname = route;
      click(new Link(wa, "main"));
    }
    expect(track).not.toHaveBeenCalled();
    click(new Link(wa, "footer"));
    expect(track).toHaveBeenCalledTimes(1);
    expect(track).toHaveBeenCalledWith("whatsapp_click", { location: "footer" });
  });
  it("conta o tratamento uma vez após o aceite, sem identificar o procedimento", () => {
    effects.cleanup();
    vi.mocked(getConsent).mockReturnValue("pending");
    ExperienceTracking({ path: "/tratamentos/implante" });
    expect(track).not.toHaveBeenCalled();
    vi.mocked(getConsent).mockReturnValue("accepted");
    effects.changed();
    effects.changed();
    expect(vi.mocked(track).mock.calls).toEqual([
      ["treatment_page_view", { location: "treatment_page" }],
    ]);
  });
  it("não confunde a escolha do tema do WhatsApp com um lead criado", () => {
    const target = new Control([".experience #inquiry #question"]);
    listeners.get("focusin:false")!({ target });
    listeners.get("change:false")!({ target });
    click(new Link(wa, "#inquiry-send"));
    click(new Link(wa, "#inquiry-send"));
    expect(vi.mocked(track).mock.calls.map(([event]) => event)).toEqual([
      "contact_form_start",
      "contact_form_submit",
    ]);
    effects.cleanup();
    expect(listeners.size).toBe(0);
  });
});
