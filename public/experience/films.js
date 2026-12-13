export function films({
  $,
  all,
  root,
  reduce,
  signal,
  on,
  onDispose,
  observer,
  animate,
  cancel,
  mobile,
}) {
  const studio = $("#studio");
  if (!studio) return;
  const movie = $("video", studio);
  const note = $(".play-note", studio);
  const scene = $(".object-room", studio);
  const scrubber = $(".film-scrub", studio);
  const switches = all("[data-switch]", studio);
  const options = all("[data-study]", studio);
  const controls = $(".object-controls", studio);
  const [left, action, right] = all("button", controls);
  const conserve = navigator.connection?.saveData;
  const path = "/assets/filmes/";
  const ext = movie.canPlayType('video/mp4; codecs="avc1.4D401F"') ? ".mp4" : ".webm";
  const actions = {
    cor: ["Abrir leque", "Recolher leque"],
    espelho: ["Ver o perfil", "Ver de frente"],
    implante: ["Separar peças", "Juntar peças"],
  };
  let key,
    mode,
    api,
    step,
    generation = 0,
    drag,
    initialFocus;
  function announce(text) {
    note.textContent = text;
    note.hidden = !text;
  }
  function reset() {
    generation++;
    drag = null;
    movie.onloadedmetadata = null;
    movie.onerror = null;
    movie.onplaying = null;
    movie.pause();
    if (movie.hasAttribute("src")) {
      movie.removeAttribute("src");
      movie.load();
    }
    scene.hidden = true;
    scrubber.hidden = true;
    controls.hidden = true;
    if (api) {
      const previous = api;
      api = null;
      previous.destroy();
    }
    scene.replaceChildren();
    announce("");
  }
  onDispose(reset);
  function seek(progress) {
    if (!Number.isFinite(movie.duration)) return;
    movie.currentTime = Math.max(0, Math.min(movie.duration - 0.045, progress * movie.duration));
  }
  function nudge(dir) {
    if (api) api.rotate(dir);
    else if (movie.duration) seek((1 + movie.currentTime / movie.duration + dir / 16) % 1);
  }
  on(left, "click", () => nudge(-1));
  on(right, "click", () => nudge(1));
  on(action, "click", () => {
    step = 1 - step;
    if (api) {
      api.setStep(step);
      action.textContent = api.light ? "Girar 180°" : actions[key][step];
    } else {
      seek(step ? 0.5 : 0);
      action.textContent = step ? "Voltar ao início" : "Ver meio do filme";
    }
  });
  on(scrubber, "pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0 || !movie.duration) return;
    drag = { x: e.clientX, t: movie.currentTime / movie.duration, id: e.pointerId };
    scrubber.setPointerCapture(e.pointerId);
  });
  on(scrubber, "pointermove", (e) => {
    if (drag?.id !== e.pointerId) return;
    seek((2 + drag.t + (e.clientX - drag.x) / scrubber.clientWidth) % 1);
  });
  on(scrubber, "lostpointercapture", () => {
    drag = null;
  });
  function labelControls(interactive) {
    left.setAttribute("aria-label", interactive ? "Girar à esquerda" : "Voltar alguns quadros");
    right.setAttribute("aria-label", interactive ? "Girar à direita" : "Avançar alguns quadros");
    action.textContent = api?.light
      ? "Girar 180°"
      : interactive
        ? actions[key][step]
        : "Avançar até a metade";
    controls.hidden = false;
  }
  function playSource(scrub = false) {
    movie.hidden = false;
    movie.controls = !scrub;
    scrubber.hidden = !scrub;
    movie.muted = true;
    const id = generation;
    movie.onerror = () => {
      if (id !== generation) return;
      if (movie.getAttribute("src")?.endsWith(".mp4") && movie.canPlayType("video/webm")) {
        movie.src = path + key + ".webm";
        if (!scrub) movie.play().catch(() => {});
        return;
      }
      announce("Vídeo indisponível. Reabra o filme para tentar de novo.");
      controls.hidden = true;
      scrubber.hidden = true;
    };
    if (scrub) {
      announce("Carregando sequência…");
      movie.onloadedmetadata = () => {
        if (id !== generation) return;
        seek(0.03);
        labelControls(false);
        announce("Modo leve · Arraste para percorrer o filme");
      };
    }
    movie.src = path + key + ext;
    if (scrub) movie.load();
    else
      movie.play().catch(() => {
        /* Native play control handles device autoplay policies. */
      });
  }
  // A single contact sheet supplies all 24 angles if hardware 3D is unavailable.
  async function orbit() {
    const id = generation;
    const sheet = new Image();
    sheet.src = path + key + "-orbita.webp";
    try {
      await sheet.decode();
      if (id !== generation) return;
      const view = document.createElement("canvas");
      const ctx = view.getContext("2d", { alpha: false });
      view.width = sheet.naturalWidth / 6;
      view.height = sheet.naturalHeight / 4;
      view.className = "orbit";
      view.setAttribute("role", "img");
      view.setAttribute(
        "aria-label",
        $("#study-name").textContent + " em 360 graus. Use as setas para girar.",
      );
      view.tabIndex = 0;
      let frame = 0,
        handle = 0;
      function draw(n) {
        frame = ((n % 24) + 24) % 24;
        const { width, height } = view;
        ctx.drawImage(
          sheet,
          (frame % 6) * width,
          Math.floor(frame / 6) * height,
          width,
          height,
          0,
          0,
          width,
          height,
        );
      }
      function turn(delta) {
        cancel(handle);
        if (reduce.matches) {
          draw(frame + delta);
          return;
        }
        let time = 0;
        function move(now) {
          if (now - time >= 33) {
            time = now;
            draw(frame + Math.sign(delta));
            delta -= Math.sign(delta);
          }
          if (delta !== 0) handle = animate(move);
        }
        handle = animate(move);
      }
      draw(0);
      scene.hidden = false;
      scene.append(view);
      movie.hidden = true;
      view.onpointerdown = (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        cancel(handle);
        drag = { x: e.clientX, from: frame, id: e.pointerId };
        view.setPointerCapture(e.pointerId);
      };
      view.onpointermove = (e) => {
        if (drag?.id !== e.pointerId) return;
        const target = drag.from + Math.round((30 * (e.clientX - drag.x)) / view.clientWidth);
        if (target !== frame) draw(target);
      };
      view.onlostpointercapture = () => {
        drag = null;
      };
      api = {
        light: true,
        rotate: (dir) => turn(dir * 2),
        setStep: () => turn(12),
        destroy() {
          cancel(handle);
          view.remove();
        },
      };
      labelControls(true);
      announce("Arraste para girar · 360°");
    } catch {
      if (id === generation) playSource(true);
    }
  }
  let hardware;
  function canRender() {
    if (hardware !== undefined) return hardware;
    const gl =
      window.WebGL2RenderingContext && document.createElement("canvas").getContext("webgl2");
    hardware = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return hardware;
  }
  async function select(choice, view) {
    reset();
    const id = generation;
    key = choice;
    mode = view;
    step = 0;
    const current = options.find((o) => o.dataset.study === key);
    for (const o of options) o.setAttribute("aria-pressed", String(o === current));
    for (const b of switches) b.setAttribute("aria-pressed", String(b.dataset.switch === view));
    $("#study-name").textContent = current.dataset.title;
    $("#study-alt").textContent = current.dataset.alt;
    movie.poster = path + key + ".webp";
    movie.setAttribute("aria-label", "Filme ilustrativo sem áudio. " + current.dataset.title);
    if (view === "video") {
      playSource();
      return;
    }
    announce("Preparando modelo 3D…");
    movie.hidden = false;
    movie.controls = false;
    if (conserve || !canRender()) {
      orbit();
      return;
    }
    try {
      const modelModule =
        key === "implante"
          ? await import("/assets/implant/implante.js")
          : await import("/assets/implant/objetos.js");
      if (id !== generation) return;
      scene.hidden = false;
      const next = await modelModule.mount(scene, key);
      if (id !== generation) {
        next.destroy();
        return;
      }
      api = next;
      movie.hidden = true;
      labelControls(true);
      announce("Arraste para girar");
      on(
        $("canvas", scene),
        "webglcontextlost",
        () => {
          if (id !== generation) return;
          reset();
          orbit();
        },
        { once: true },
      );
    } catch {
      if (id !== generation) return;
      reset();
      orbit();
    }
  }
  all("button[data-film]").forEach((b) =>
    on(b, "click", () => {
      initialFocus = mobile.open ? $(".hamb") : b;
      if (mobile.open) mobile.close();
      studio.showModal();
      studio.scrollTop = 0;
      select(b.dataset.film || root.dataset.studyFirst || "espelho", b.dataset.mode || "video");
    }),
  );
  switches.forEach((b) =>
    on(b, "click", () => {
      if (mode !== b.dataset.switch) select(key, b.dataset.switch);
    }),
  );
  options.forEach((b) =>
    on(b, "click", () => {
      if (key !== b.dataset.study) select(b.dataset.study, mode);
    }),
  );
  on($(".quit-film"), "click", () => {
    movie.pause();
    studio.close();
  });
  on(studio, "click", (e) => {
    if (e.target === studio) {
      const r = studio.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        studio.close();
    }
  });
  on(studio, "keydown", (e) => {
    if (mode !== "model" || e.defaultPrevented || controls.hidden) return;
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      nudge(e.key === "ArrowRight" ? 1 : -1);
    }
  });
  on(studio, "close", () => {
    if (studio.open) return;
    reset();
    initialFocus?.focus({ preventScroll: true });
  });
  on(document, "visibilitychange", () => {
    if (document.hidden) movie.pause();
  });
  on(window, "pagehide", () => {
    if (studio.open) studio.close();
  });

  // A tiny muted excerpt starts only once the first frame and fonts are ready.
  const preview = $(".teaser video");
  if (preview && !conserve && window.IntersectionObserver) {
    const hero = $(".cinema");
    let visible = false;
    const updatePreview = () => {
      const run =
        visible &&
        !reduce.matches &&
        !document.hidden &&
        !hero.classList.contains("manual") &&
        hero.dataset.index === "0" &&
        !$("dialog[open]");
      if (!run) {
        preview.pause();
        return;
      }
      if (!preview.hasAttribute("src")) preview.src = path + "previa" + ext;
      preview
        .play()
        .then(() => preview.classList.add("live"))
        .catch(() => {});
    };
    const start = () => {
      observer(IntersectionObserver, ([entry]) => {
        visible = entry.isIntersecting;
        updatePreview();
      }).observe(preview);
      observer(MutationObserver, updatePreview).observe(hero, {
        attributes: true,
        attributeFilter: ["class", "data-index"],
      });
      all("dialog").forEach((el) =>
        observer(MutationObserver, updatePreview).observe(el, {
          attributes: true,
          attributeFilter: ["open"],
        }),
      );
      on(document, "visibilitychange", updatePreview);
      on(reduce, "change", updatePreview);
    };
    if (document.readyState === "complete") start();
    else on(window, "load", start, { once: true });
  }
  // A scroll chapter picks its own film. Only one decoding surface plays at a time.
  const story = $(".collection");
  if (story) {
    const player = $(".projector", story);
    const steps = all("[data-chapter]", story);
    const cuts = all("[data-cut]", story);
    const dots = all(".film-bar a", story);
    const pause = $(".pause-film", story);
    const expand = $(".full-film", story);
    const narrow = matchMedia("(max-width:760px)");
    let index = -1,
      near = false,
      raf = 0,
      paused = reduce.matches || conserve === true;
    function sync() {
      const running = near && !paused && !document.hidden && !$("dialog[open]");
      pause.setAttribute("aria-label", paused ? "Reproduzir filme" : "Pausar filme");
      pause.classList.toggle("is-off", paused);
      cuts.forEach((cut, k) => {
        const video = $("video", cut);
        if (!running || k !== index) {
          video.pause();
          return;
        }
        if (video.error) video.removeAttribute("src");
        if (!video.hasAttribute("src")) {
          video.muted = true;
          video.src = path + cut.dataset.cut + ext;
          video.onplaying = () => cut.classList.add("playing");
          video.onerror = () => {
            cut.classList.remove("playing");
            if (index === k) {
              paused = true;
              sync();
            }
          };
        }
        if (video.paused)
          video.play().catch((e) => {
            if (!signal.aborted && k === index && e.name !== "AbortError") {
              paused = true;
              sync();
            }
          });
      });
    }
    function position() {
      raf = 0;
      if (!near) return;
      const r = player.getBoundingClientRect();
      const pivot = narrow.matches
        ? r.bottom + Math.max(95, (innerHeight - r.bottom) * 0.42)
        : r.top + r.height * 0.5;
      const rects = steps.map((s) => s.getBoundingClientRect());
      let target = 0;
      rects.forEach((box, k) => {
        if (box.top <= pivot) target = k;
      });
      const box = rects[target];
      const travel = Math.min(1, Math.max(0, (pivot - box.top) / box.height));
      player.style.setProperty("--advance", travel);
      if (target === index) return;
      index = target;
      for (let k = 0; k < cuts.length; k++) {
        cuts[k].classList.toggle("active", k === index);
        steps[k].classList.toggle("active", k === index);
        if (k === index) dots[k].setAttribute("aria-current", "step");
        else dots[k].removeAttribute("aria-current");
      }
      expand.dataset.film = cuts[index].dataset.cut;
      expand.setAttribute("aria-label", "Ampliar filme. " + $("h3", steps[index]).textContent);
      sync();
    }
    const refresh = () => {
      if (near && !raf) raf = animate(position);
    };
    if (window.IntersectionObserver)
      observer(
        IntersectionObserver,
        ([entry]) => {
          near = entry.isIntersecting;
          refresh();
          sync();
        },
        { rootMargin: "80px 0px" },
      ).observe(player);
    else {
      near = true;
      refresh();
    }
    on(pause, "click", () => {
      paused = !paused;
      sync();
    });
    on(window, "scroll", refresh, { passive: true });
    on(window, "resize", refresh);
    all("dialog").forEach((el) =>
      observer(MutationObserver, sync).observe(el, { attributes: true, attributeFilter: ["open"] }),
    );
    on(document, "visibilitychange", sync);
    on(reduce, "change", () => {
      if (reduce.matches) paused = true;
      sync();
    });
    on(window, "pageshow", refresh);
    sync();
  }
  // Matching routes animate the same dental object across real document navigations.
  all(".tcard .procedure, .visual .procedure, .treatment-link .procedure").forEach((el) => {
    el.style.viewTransitionName = "photo-" + el.dataset.procedure;
  });
  const cover = $(".treatment-cover .visual");
  if (cover) {
    on(cover, "pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduce.matches) return;
      const r = cover.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cover.style.setProperty("--rx", (y - 0.5) * -7 + "deg");
      cover.style.setProperty("--ry", (x - 0.5) * 8 + "deg");
      cover.style.setProperty("--sx", 100 * x + "%");
      cover.style.setProperty("--sy", 100 * y + "%");
    });
    on(cover, "pointerleave", () => {
      cover.style.setProperty("--rx", "0deg");
      cover.style.setProperty("--ry", "0deg");
    });
  }
}
