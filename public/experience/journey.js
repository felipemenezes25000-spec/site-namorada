export function journey({ $, all, root, reduce, on }) {
  const journey = $(".guide");
  const motion = reduce;
  if (journey) {
    const list = journey.querySelector(".path-options"),
      choices = [...list.querySelectorAll(".journey-tab")];
    const panes = [...journey.querySelectorAll(".path-panel")];
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Motivo da visita");
    list.setAttribute("aria-orientation", "vertical");
    function choose(i, focus = false) {
      choices.forEach((tab, j) => {
        tab.setAttribute("aria-selected", String(j === i));
        tab.tabIndex = i === j ? 0 : -1;
        panes[j].hidden = i !== j;
      });
      if (focus) choices[i].focus();
    }
    choices.forEach((tab, i) => {
      tab.setAttribute("role", "tab");
      tab.id = "assunto-" + i;
      tab.setAttribute("aria-controls", panes[i].id);
      panes[i].setAttribute("role", "tabpanel");
      panes[i].setAttribute("aria-labelledby", tab.id);
      on(tab, "click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        choose(i);
        if (innerWidth < 761) panes[i].scrollIntoView({ block: "nearest" });
      });
      on(tab, "keydown", (event) => {
        const keys = { ArrowDown: 1, ArrowUp: -1, Home: -i, End: choices.length - 1 - i, " ": 0 };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        choose((i + keys[event.key] + choices.length) % choices.length, true);
      });
    });
    choose(0);
    journey.classList.add("ready");
  }
  const kit = $(".visit-kit");
  if (kit) {
    const fields = [...kit.querySelectorAll("input")],
      reset = kit.querySelector("button");
    function updateKit() {
      const count = fields.filter((input) => input.checked).length;
      kit.querySelector("[role=status]").textContent =
        count === fields.length
          ? "Tudo pronto para a visita!"
          : count + " de " + fields.length + " itens prontos";
      kit.querySelector(".check-footer").style.setProperty("--checked", count / fields.length);
      reset.disabled = !count;
    }
    on(kit, "change", updateKit);
    on(reset, "click", () => {
      fields.forEach((input) => (input.checked = false));
      updateKit();
      fields[0].focus();
    });
    on(window, "pageshow", updateKit);
    on(window, "pagehide", () => fields.forEach((input) => (input.checked = false)));
  }
  const supportsHover = matchMedia("(hover:hover) and (pointer:fine)");
  for (const button of all(
    ".cinema .chapter .primary,.invite .primary,.storybtn span,.deck .round,.tools .round",
  )) {
    on(button, "pointermove", (e) => {
      if (!supportsHover.matches || motion.matches || e.pointerType !== "mouse") return;
      const r = button.getBoundingClientRect();
      const px = (e.clientX - r.left - r.width / 2) * 0.065;
      const py = (e.clientY - r.top - r.height / 2) * 0.11;
      button.style.translate = px.toFixed(1) + "px " + py.toFixed(1) + "px";
    });
    on(button, "pointerleave", () => button.style.removeProperty("translate"));
  }
  const aliases = {
    capa: "inicio",
    abertura: "a-doutora",
    trajetoria: "a-doutora",
    areas: "formacao",
    consultorio: "localizacao",
    "como-chegar": "localizacao",
    canais: "conteudo",
    "ag-whatsapp": "formulario",
    "passo-a-passo": "como-funciona",
    "sem-pressa": "acolhimento",
    "mais-leve": "respirar",
    "primeiro-passo": "agendar",
    sentimentos: "conteudo",
    "em-resumo": "conteudo",
    agora: "agendar",
    "base-legal": "finalidades",
    seguranca: "dados",
    alteracoes: "legal-sumario",
    uso: "uso",
    propriedade: "terceiros",
    etica: "informativo",
    foro: "contato",
    limites: "o-que-e",
    atualizacao: "revisao",
    perguntas: "faq",
    duvidas: "faq",
  };
  const targets = {
    tratamento: ".top",
    "para-quem": ".explains",
    passos: ".pastel",
    cuidados: ".explains + .pastel + .cols, .pastel + .cols",
    outros: ".relatedwrap",
    onde: ".relatedwrap .actions",
    valores: ".relatedwrap .actions",
    "quando-procurar": ".warning",
    "enquanto-isso": ".pastel",
    orcamento: ".pastel",
    regioes: ".pastel",
  };
  function byId(id) {
    return root.querySelector("#" + CSS.escape(id));
  }
  function legacy() {
    const id = location.hash.slice(1);
    if (!id || byId(id) || id.startsWith("interesse=")) return;
    const key = id.replace(/-titulo$/, "").replace(/^cuidados-.*/, "cuidados");
    const target =
      byId(aliases[key] || key) || (typeof targets[key] === "string" && $(targets[key]));
    if (target) target.scrollIntoView({ block: "start" });
  }
  on(window, "hashchange", legacy);
  legacy();
}
