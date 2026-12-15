export function navigation({
  $,
  all,
  root,
  reduce,
  signal,
  on,
  onDispose,
  observer,
  animate,
  mobile,
}) {
  const bar = $(".bar"),
    body = root,
    cinema = $(".cinema"),
    footer = $("footer");
  let pending = false;
  function update() {
    pending = false;
    const y = window.scrollY;
    body.classList.toggle("past", y > (cinema ? cinema.offsetHeight - 140 : 260));
    body.classList.toggle("bottom", !footer || footer.getBoundingClientRect().top < innerHeight);
    bar.style.setProperty(
      "--progress",
      Math.min(
        1,
        Math.max(0, y / Math.max(1, document.documentElement.scrollHeight - innerHeight)),
      ),
    );
    body.classList.toggle("scrolled", y > 28);
    if (cinema && y <= cinema.offsetHeight + 200)
      cinema.style.setProperty(
        "--riseY",
        reduce.matches ? "0px" : Math.max(0, y * (innerWidth > 760 ? 0.18 : 0.09)) + "px",
      );
  }
  function schedule() {
    if (!pending) {
      pending = true;
      animate(update);
    }
  }
  on(window, "scroll", schedule, { passive: true });
  on(window, "resize", schedule);
  on(reduce, "change", schedule);
  update();
  on($(".hamb"), "click", () => {
    mobile.showModal();
    $(".hamb").setAttribute("aria-expanded", "true");
  });
  on($(".close", mobile), "click", () => mobile.close());
  on(mobile, "click", (e) => {
    if (e.target.closest("a") || e.clientX < mobile.getBoundingClientRect().left) mobile.close();
  });
  on(mobile, "close", () => $(".hamb").setAttribute("aria-expanded", "false"));
  if ("IntersectionObserver" in window) {
    const enter = observer(
      IntersectionObserver,
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal");
            enter.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px 60px" },
    );
    all(".rise").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) enter.observe(el);
    });
  }
  const slider = $(".slider");
  if (slider) {
    const shift = (dir) => {
      const step = slider.children[1].offsetLeft - slider.children[0].offsetLeft;
      let x = slider.scrollLeft + dir * step;
      if (dir > 0 && slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 2) x = 0;
      if (dir < 0 && slider.scrollLeft <= 2) x = slider.scrollWidth;
      slider.scrollTo({ left: x, behavior: reduce.matches ? "instant" : "smooth" });
    };
    on($(".next"), "click", () => shift(1));
    on($(".prev"), "click", () => shift(-1));
    const measure = () => {
      const track = $(".scrolltrack span");
      track.style.width = (100 * slider.clientWidth) / slider.scrollWidth + "%";
      track.style.transform = "translateX(" + (100 * slider.scrollLeft) / slider.clientWidth + "%)";
    };
    on(slider, "scroll", measure, { passive: true });
    on(window, "resize", measure);
    measure();
  }
  all(".copy").forEach((btn) => {
    let timer;
    onDispose(() => clearTimeout(timer));
    on(btn, "click", async () => {
      const status = $("span", btn),
        old = btn.dataset.original || (btn.dataset.original = status.textContent);
      const value = btn.hasAttribute("data-page")
        ? location.origin + location.pathname
        : btn.dataset.copy;
      status.setAttribute("aria-live", "polite");
      try {
        await navigator.clipboard.writeText(value);
        if (signal.aborted) return;
        clearTimeout(timer);
        status.textContent = "Copiado!";
        timer = setTimeout(() => (status.textContent = old), 2200);
      } catch {
        if (!signal.aborted) window.prompt("Copie o texto", value);
      }
    });
  });
  all(".loadmap").forEach((btn) =>
    on(btn, "click", () => {
      const f = document.createElement("iframe");
      f.title = "Mapa do consultório — " + btn.dataset.location;
      f.referrerPolicy = "no-referrer";
      f.src = btn.dataset.embed;
      const box = btn.closest(".mapbox");
      box.replaceChildren(f);
      f.focus();
    }),
  );
  const query = $("#query"),
    category = $("#category"),
    reset = $("#reset");
  if (query) {
    const normalize = (t) =>
      t
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
    const groups = all(".topic").map((el) => {
      const topic = $("h2", el).textContent;
      const key = (question) => normalize(question + " " + topic);
      return {
        el,
        links: all("a", el).map((a) => ({ a, key: key(a.textContent) })),
        other: JSON.parse(el.dataset.search || "[]").map(([question, href]) => ({
          question, href, key: key(question),
        })),
      };
    });
    // A busca fica no dispositivo. Só criamos os links adicionais após uma escolha do leitor.
    const clearResults = () => all(".topic [data-result]").forEach((link) => link.remove());
    onDispose(clearResults);
    function search() {
      clearResults();
      const words = normalize(query.value)
        .split(" ")
        .filter((w) => w && !["na", "do", "de", "que", "e", "a", "o", "um"].includes(w));
      const searching = words.length > 0 || !!category.value;
      let count = 0,
        topics = 0;
      for (const { el, links, other } of groups) {
        let hits = 0;
        const matches = (key) =>
          (!category.value || category.value === el.id) && words.every((word) => key.includes(word));
        for (const { a, key } of links) {
          const hit = matches(key);
          a.hidden = !hit;
          if (hit) hits++;
        }
        if (searching) {
          for (const { question, href, key } of other) {
            if (!matches(key)) continue;
            const a = document.createElement("a");
            a.dataset.result = "";
            a.href = href;
            a.textContent = question;
            $("div", el).append(a);
            hits++;
          }
        }
        el.hidden = !hits;
        if (hits) {
          count += hits;
          topics++;
        }
      }
      $("#amount").textContent =
        !searching
          ? count + " perguntas em destaque"
          : count === 0
          ? "Nenhum resultado"
          : count +
            (count === 1 ? " pergunta" : " perguntas") +
            " em " +
            topics +
            (topics === 1 ? " assunto" : " assuntos");
      $(".empty").hidden = !!count;
      reset.hidden = !(query.value || category.value);
    }
    on(query, "input", search);
    on(category, "change", search);
    on(reset, "click", () => {
      query.value = "";
      category.value = "";
      search();
      query.focus();
    });
    on(window, "pageshow", search);
    function openTopic() {
      const topic = groups.find(({ el }) => el.id === location.hash.slice(1));
      if (topic) {
        query.value = "";
        category.value = topic.el.id;
      }
      search();
      topic?.el.scrollIntoView();
    }
    on(window, "hashchange", openTopic);
    openTopic();
  }
  const breathe = $("#breathe");
  if (breathe) {
    const phase = $("#phase"),
      art = $(".breathart");
    let timer = null;
    onDispose(() => {
      if (timer !== null) stop(false);
    });
    function stop(done) {
      clearTimeout(timer);
      timer = null;
      art.classList.remove("inhaling", "active");
      phase.textContent = done ? "Pausa concluída" : "Respire no seu ritmo";
      breathe.textContent = done ? "Repetir a pausa" : "Começar a pausa";
    }
    function move(n) {
      if (n >= 6) {
        stop(true);
        return;
      }
      const inhale = n % 2 === 0;
      phase.textContent =
        (inhale ? "Inspire" : "Solte o ar") + " · " + (Math.floor(n / 2) + 1) + " de 3";
      art.classList.toggle("inhaling", inhale);
      timer = setTimeout(() => move(n + 1), inhale ? 4000 : 6000);
    }
    on(breathe, "click", () => {
      if (timer !== null) {
        stop(false);
        return;
      }
      breathe.textContent = "Encerrar pausa";
      art.classList.add("active");
      move(0);
    });
    on(document, "visibilitychange", () => {
      if (document.hidden && timer !== null) stop(false);
    });
  }
  const inquiry = $("#inquiry");
  if (inquiry) {
    const topic = $("#question");
    const send = $("#inquiry-send");
    const preview = $("[role=status]", inquiry);
    const destination = new URL(send.href).pathname;
    const update = () => {
      const link = new URL(topic.value);
      if (link.origin !== "https://wa.me" || link.pathname !== destination) return;
      preview.textContent = link.searchParams.get("text");
      send.href = link.href;
    };
    on(inquiry, "submit", (event) => event.preventDefault());
    on(topic, "change", update);
    on(window, "pageshow", update);
    update();
    inquiry.closest(".inquiry").hidden = false;
  }
}
