import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Linha-chamada acima do título (redesenho 2026-12): sans pequena, espaçada, em caixa alta curta,
 * com um fio dourado de 24px à esquerda (o "detalhe" do manual de identidade). Só rótulos curtos.
 */
export function Eyebrow({
  children,
  rule = true,
  as: Tag = "p",
  className,
}: {
  children: ReactNode;
  /** Fio de 24px à esquerda. */
  rule?: boolean;
  as?: "p" | "span";
  className?: string;
}) {
  return (
    <Tag className={cn("t-kicker", rule && "flex items-center gap-3", className)}>
      {rule && <span aria-hidden="true" className="inline-block h-px w-6 bg-ouro" />}
      {children}
    </Tag>
  );
}
