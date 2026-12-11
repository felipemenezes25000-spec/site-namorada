import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Numeral de sequência em Cormorant itálica. O tamanho `xl` (numeral gigante decorativo) saiu do design
 * no redesenho 2026-12: não renderiza nada. `lg` é um numeral discreto.
 */
export function Numeral({
  children,
  size = "md",
  decorative,
  className,
}: {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  decorative?: boolean;
  className?: string;
}) {
  if (size === "xl") return null;
  const deco = decorative ?? false;
  return (
    <span
      aria-hidden={deco || undefined}
      className={cn(
        "it-sm num block",
        size === "sm" && "num-sm",
        size === "md" && "num-md",
        size === "lg" && "num-lg",
        className,
      )}
    >
      {children}
    </span>
  );
}
