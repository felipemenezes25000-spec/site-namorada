export function highlights({
  $,
  all,
  reduce,
  signal,
  on,
  onDispose,
  observer,
  animate,
  cancel,
  mobile,
}) {
  const main = $(".cinema"),
    story = $("#story");
  const bound = (x, a, b) => Math.max(a, Math.min(b, x));
  const mod = (n, l) => ((n % l) + l) % l;
  function swipe(node, fn, drag) {
    let p;
    on(node, "pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("a, button") || !e.isPrimary) return;
      p = { id: e.pointerId, x: e.clientX, y: e.clientY };
      node.setPointerCapture(e.pointerId);
    });
    on(node, "pointermove", (e) => {
      if (!p || e.pointerId !== p.id || !drag || reduce.matches) return;
      const x = e.clientX - p.x,
        y = e.clientY - p.y;
      if (Math.abs(x) > Math.abs(y) + 5)
        node.style.setProperty("--drag", bound(x * 0.14, -30, 30) + "px");
    });
    const finish = (e) => {
      if (!p || e.pointerId !== p.id) return;
      const x = e.clientX - p.x,
        y = e.clientY - p.y;
      p = null;
      node.style.removeProperty("--drag");
      if (e.type === "pointerup" && Math.abs(x) > 44 && Math.abs(x) > Math.abs(y) * 1.25)
        fn(x < 0 ? 1 : -1);
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => on(node, ev, finish));
  }
  if (main) {
    const photos = all(".still"),
      chapters = all(".chapter"),
      markers = all(".timestops button"),
      toggle = $(".autoplay"),
      count = $(".cursorNumber");
    const dust = $(".dust"),
      waves = $(".goldwave"),
      portion = 18000;
    let index = 0,
      time = 0,
      paused = reduce.matches,
      seen = true,
      last = 0,
      frame = 0,
      focusPause = false,
      blocked = false;
    for (let n = 1; n <= (innerWidth > 760 ? 19 : 10); n++) {
      const fleck = document.createElement("i");
      fleck.style.cssText =
        "--x:" +
        (((n * 17.34) % 77) + 12) +
        "%;--speed:" +
        (12 + (n % 8) * 3) +
        "s;--dest:" +
        (n % 2 ? 1 : -1) * ((n % 7) + 1) * 17 +
        "px;--delay:-" +
        ((n * 37.91) % 23) +
        "s;--light:" +
        (0.2 + (n % 6) * 0.09) +
        ";--size:" +
        ((n % 5) * 0.44 + 0.95) +
        "px";
      dust.appendChild(fleck);
    }
    onDispose(() => dust.replaceChildren());
    function paint() {
      markers.forEach((m, n) =>
        m.style.setProperty(
          "--travel",
          n < index ? 1 : n === index ? (paused ? 1 : Math.max(0.05, time / portion)) : 0,
        ),
      );
    }
    function show(n, manual = false) {
      if (manual) paused = true;
      index = mod(n, chapters.length);
      time = 0;
      main.dataset.index = index;
      chapters.forEach((item, j) => {
        const is = j === index;
        item.classList.toggle("shown", is);
        item.inert = !is;
        photos[j].classList.toggle("shown", is);
        photos[j].setAttribute("aria-hidden", String(!is));
        markers[j].setAttribute("aria-pressed", String(is));
      });
      count.textContent = String(index + 1).padStart(2, "0");
      paint();
      sync();
    }
    function tick(t) {
      frame = 0;
      if (!canPlay()) {
        last = 0;
        return;
      }
      if (last) time += Math.min(t - last, 150);
      last = t;
      if (time >= portion) {
        show(index + 1);
        return;
      }
      markers[index].style.setProperty("--travel", Math.max(0.05, time / portion).toFixed(3));
      frame = animate(tick);
    }
    function canPlay() {
      return seen && !document.hidden && !paused && !blocked && !focusPause;
    }
    function sync() {
      toggle.classList.toggle("is-off", paused);
      toggle.setAttribute("aria-label", paused ? "Reproduzir destaques" : "Pausar destaques");
      blocked = Boolean($("dialog[open]"));
      const freeze = !seen || blocked || document.hidden;
      main.classList.toggle("halted", freeze);
      main.classList.toggle("manual", paused);
      if (freeze || reduce.matches || paused) waves.pauseAnimations?.();
      else waves.unpauseAnimations?.();
      if (canPlay() && !frame) {
        last = 0;
        frame = animate(tick);
      }
    }
    const next = (n) => show(index + n, true);
    on($(".previousSlide"), "click", () => next(-1));
    on($(".nextSlide"), "click", () => next(1));
    markers.forEach((btn, n) => on(btn, "click", () => show(n, true)));
    on(toggle, "click", () => {
      paused = !paused;
      paint();
      sync();
    });
    on(main, "keydown", (ev) => {
      if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
        ev.preventDefault();
        next(ev.key === "ArrowLeft" ? -1 : 1);
        markers[index].focus({ preventScroll: true });
      }
    });
    on(main, "focusin", (e) => {
      focusPause = !!e.target.closest(".chapter");
      sync();
    });
    on(main, "focusout", () => {
      focusPause = false;
      sync();
    });
    const scenery = $(".scenery", main);
    let pointerFrame = 0,
      px = 0,
      py = 0;
    function moveScenery() {
      pointerFrame = 0;
      if (paused || blocked || reduce.matches) return;
      const r = main.getBoundingClientRect();
      scenery.style.setProperty(
        "--mouseX",
        (((px - r.left) / r.width - 0.5) * -22).toFixed(2) + "px",
      );
      scenery.style.setProperty(
        "--mouseY",
        (((py - r.top) / r.height - 0.5) * -14).toFixed(2) + "px",
      );
    }
    on(
      main,
      "pointermove",
      (ev) => {
        if (ev.pointerType !== "mouse" || reduce.matches || innerWidth < 760 || paused) return;
        px = ev.clientX;
        py = ev.clientY;
        if (!pointerFrame) pointerFrame = animate(moveScenery);
      },
      { passive: true },
    );
    swipe(main, next, true);
    if ("IntersectionObserver" in window)
      observer(
        IntersectionObserver,
        ([item]) => {
          seen = item.intersectionRatio > 0.3;
          sync();
        },
        { threshold: [0, 0.3, 0.65] },
      ).observe(main);
    on(document, "visibilitychange", sync);
    on(mobile, "close", sync);
    all("dialog").forEach((dialog) =>
      observer(MutationObserver, sync).observe(dialog, {
        attributes: true,
        attributeFilter: ["open"],
      }),
    );
    on(reduce, "change", () => {
      if (reduce.matches) paused = true;
      sync();
      paint();
    });
    show(0);
    const scenes = all(".scene", story),
      ticks = all(".storyticks span"),
      hold = $(".hold", story);
    let current = 0,
      progress = 0,
      prev = 0,
      raf = 0,
      stop = false;
    const duration = 6700;
    function stage(n) {
      current = mod(n, scenes.length);
      progress = prev = 0;
      scenes.forEach((s, j) => {
        s.inert = current !== j;
        s.classList.toggle("live", current === j);
        ticks[j].style.setProperty("--filled", current > j ? 1 : 0);
      });
      recount();
    }
    function movie(t) {
      raf = 0;
      if (!story.open || stop || document.hidden) return;
      if (prev) progress += Math.min(180, t - prev);
      prev = t;
      ticks[current].style.setProperty("--filled", (progress / duration).toFixed(3));
      if (progress > duration) {
        if (current === scenes.length - 1) {
          stop = true;
          recount();
          return;
        }
        stage(current + 1);
      } else raf = animate(movie);
    }
    function recount() {
      hold.classList.toggle("is-off", stop);
      story.classList.toggle("is-paused", stop);
      hold.setAttribute("aria-label", stop ? "Reproduzir apresentação" : "Pausar apresentação");
      if (!stop && !raf && story.open && !document.hidden) {
        prev = 0;
        raf = animate(movie);
      }
    }
    on($(".storybtn"), "click", () => {
      stop = reduce.matches;
      story.showModal();
      stage(0);
      sync();
      $(".dismiss", story).focus({ preventScroll: true });
    });
    on(hold, "click", () => {
      stop = !stop;
      if (!stop && progress >= duration) stage(0);
      recount();
    });
    on($(".storyprev"), "click", () => stage(current - 1));
    on($(".storynext"), "click", () => stage(current + 1));
    on($(".dismiss"), "click", () => story.close());
    on(story, "click", (ev) => {
      if (ev.target === story) story.close();
    });
    on(story, "close", () => {
      cancel(raf);
      raf = 0;
      sync();
    });
    on(story, "keydown", (ev) => {
      if (["ArrowLeft", "ArrowRight"].includes(ev.key)) {
        ev.preventDefault();
        stage(current + (ev.key === "ArrowLeft" ? -1 : 1));
      }
    });
    on(document, "visibilitychange", recount);
    on(reduce, "change", () => {
      if (reduce.matches) {
        stop = true;
        recount();
      }
    });
    swipe($(".storyShell"), (n) => stage(current + n));
  }
  const model = $(".modelview");
  if (model) {
    const parts = all(".part", model),
      copy = all(".partcopy p", model),
      canvas = $(".modelstage", model),
      image = $(".modelFallback img", model);
    let api,
      step = 0;
    parts.forEach((part, n) =>
      on(part, "click", () => {
        parts.forEach((a, k) => {
          a.setAttribute("aria-pressed", String(n === k));
          copy[k].hidden = k !== n;
        });
        step = n;
        if (api) api.setStep(n);
        else {
          image.src = "/assets/implant/" + n + ".webp";
          if (!reduce.matches)
            image.animate(
              [
                { opacity: 0.5, transform: "translateY(7px) scale(.97)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 350, easing: "ease-out" },
            );
        }
      }),
    );
    const exhibit = $(".modelFallback", model);
    const label = $(".modelhint span", model);
    function flatMode() {
      model.classList.remove("interactive");
      model.classList.add("illustrated");
      label.textContent = "Deslize para explorar as peças";
      exhibit.tabIndex = 0;
      exhibit.setAttribute("role", "group");
      exhibit.setAttribute(
        "aria-label",
        "Modelo ilustrativo. Deslize ou use as setas laterais para ver as peças.",
      );
      function advance(delta) {
        parts[mod(step + delta, parts.length)].click();
      }
      swipe(exhibit, advance, true);
      on(exhibit, "keydown", (e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          advance(e.key === "ArrowLeft" ? -1 : 1);
        }
      });
    }
    onDispose(() => {
      api?.destroy();
      api = null;
    });
    const loadModel = async () => {
      try {
        if (!("WebGL2RenderingContext" in window) || navigator.connection?.saveData) {
          flatMode();
          return;
        }
        const modelModule = await import("/assets/implant/implante.js");
        if (signal.aborted) return;
        const next = await modelModule.mount(canvas);
        if (signal.aborted) {
          next.destroy();
          return;
        }
        api = next;
        api.setStep(step);
        model.classList.add("interactive");
        on($("canvas", canvas), "webglcontextlost", () => {
          image.src = "/assets/implant/" + step + ".webp";
          api?.destroy();
          api = null;
          flatMode();
        });
      } catch {
        if (signal.aborted) return;
        api?.destroy();
        api = null;
        flatMode();
      }
    };
    if ("IntersectionObserver" in window) {
      const preload = observer(
        IntersectionObserver,
        ([entry]) => {
          if (entry.isIntersecting) {
            preload.disconnect();
            loadModel();
          }
        },
        { rootMargin: "420px 0px" },
      );
      preload.observe(model);
    } else loadModel();
  }
  all(".yourvisit").forEach((v) => {
    const rows = all("details", v),
      pics = all(".stepimage", v);
    rows.forEach((row, n) =>
      on(row, "toggle", () => {
        if (row.open) {
          rows.forEach((o, j) => {
            if (j !== n) o.open = false;
            pics[j].classList.toggle("chosen", n === j);
          });
        }
      }),
    );
  });
  all(".tcard").forEach((card) => {
    on(card, "pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduce.matches) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  });
  const sx = $(".slider");
  if (sx) {
    let drag,
      block = false;
    on(sx, "pointerdown", (ev) => {
      if (ev.button !== 0 || ev.pointerType !== "mouse") return;
      block = false;
      drag = { left: sx.scrollLeft, x: ev.clientX, id: ev.pointerId };
      ev.preventDefault();
    });
    on(sx, "pointermove", (ev) => {
      if (drag?.id !== ev.pointerId) return;
      const d = ev.clientX - drag.x;
      if (!block && Math.abs(d) > 6) {
        block = true;
        sx.setPointerCapture(ev.pointerId);
        sx.classList.add("swiping");
      }
      if (block) sx.scrollLeft = drag.left - d;
    });
    on(
      sx,
      "click",
      (ev) => {
        if (block) {
          ev.preventDefault();
          block = false;
        }
      },
      true,
    );
    on(window, "pointerup", () => {
      if (drag) {
        drag = null;
        sx.classList.remove("swiping");
        animate(() => (block = false));
      }
    });
    on(window, "pointercancel", () => {
      drag = null;
      block = false;
      sx.classList.remove("swiping");
    });
  }
  if ("IntersectionObserver" in window && !reduce.matches) {
    const watch = observer(
      IntersectionObserver,
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("enter");
            watch.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px 4% 0px" },
    );
    all(
      ".modelview,.rest,.bioimg,.mini,.invite,.steps li,.visual,.topic,.contactlist a,.article article section,.treatments-grid .tcard",
    ).forEach((n) => watch.observe(n));
  }
}
