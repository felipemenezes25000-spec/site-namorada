import { navigation } from "./navigation.js";
import { highlights } from "./highlights.js";
import { films } from "./films.js";
import { journey } from "./journey.js";

// Escopo por página. A troca de rota do Next não recarrega necessariamente
// o documento, e o Strict Mode pode montar o mesmo componente mais de uma vez.
export function mount(root) {
  const $ = (selector, node = root) => node.querySelector(selector);
  const all = (selector, node = root) => [...node.querySelectorAll(selector)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const { signal } = controller;
  const cleanups = [];
  const onDispose = (callback) => cleanups.push(callback);

  function on(target, event, handler, options) {
    const details = typeof options === "boolean" ? { capture: options } : options;
    target.addEventListener(event, handler, { ...details, signal });
  }

  function observer(Kind, callback, options) {
    const instance = new Kind((...args) => {
      if (!signal.aborted) callback(...args);
    }, options);
    onDispose(() => instance.disconnect());
    return instance;
  }

  const frames = new Set();
  function animate(callback) {
    if (signal.aborted) return 0;
    const id = requestAnimationFrame((time) => {
      frames.delete(id);
      callback(time);
    });
    frames.add(id);
    return id;
  }
  function cancel(id) {
    cancelAnimationFrame(id);
    frames.delete(id);
  }

  const context = {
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
    mobile: $("#mobile"),
  };

  const dialogs = all("dialog");
  const videos = all("video");

  function dispose() {
    if (signal.aborted) return;
    controller.abort();
    frames.forEach(cancel);
    cleanups.forEach((cleanup) => cleanup());
    for (const dialog of dialogs) if (dialog.open) dialog.close();
    for (const video of videos) {
      video.onplaying = null;
      video.onerror = null;
      video.pause();
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
    }
  }

  try {
    navigation(context);
    highlights(context);
    films(context);
    journey(context);
  } catch (error) {
    dispose();
    throw error;
  }
  return dispose;
}
