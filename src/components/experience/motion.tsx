"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Runtime = {
  mount: (root: HTMLElement) => () => void;
};

// Módulo local servido por public/. O navegador mantém uma única cópia em cache,
// mas cada página recebe seu próprio ciclo de animações e interações.
const runtimeUrl = "/experience/runtime.js";

export function ExperienceMotion() {
  const path = usePathname();

  useEffect(() => {
    const root = Array.from(document.querySelectorAll<HTMLElement>(".experience")).at(-1);
    if (!root) return;
    let active = true;
    let dispose: (() => void) | undefined;
    const runtime: Promise<Runtime> = import(/* webpackIgnore: true */ runtimeUrl);
    runtime
      .then(({ mount }) => {
        if (active && root.isConnected) dispose = mount(root);
      })
      .catch((error: unknown) => {
        if (active) console.error("Falha ao iniciar as interações locais.", error);
      });
    return () => {
      active = false;
      dispose?.();
    };
  }, [path]);

  return null;
}
