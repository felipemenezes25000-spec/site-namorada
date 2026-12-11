import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";
import styles from "./apoio-cabeca.module.css";

/**
 * Cabeça de seção das páginas de apoio (redesenho 2026-12): linha-chamada curta com fio, H2 `.t-d2`
 * e, se houver, um texto de abertura abaixo. Sempre à esquerda, largura de leitura. Servidor.
 */
export function ApoioCabeca({
  id,
  kicker,
  title,
  className,
  children,
}: {
  id: string;
  kicker: string;
  title: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn(styles.root, className)}>
      <Eyebrow>{kicker}</Eyebrow>
      <h2 id={id} className={cn("t-d2", styles.h2)}>
        {title}
      </h2>
      {children && <div className={cn("t-body", styles.texto)}>{children}</div>}
    </div>
  );
}
