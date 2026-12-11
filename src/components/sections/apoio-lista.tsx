import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/ui/icons";
import styles from "./apoio-lista.module.css";

/** Duas listas lado a lado (uma coluna no celular). */
export function ApoioListas({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(styles.par, className)}>{children}</div>;
}

/**
 * Cartão com título (H3), abertura opcional e lista de itens curtos. `variante="neutra"` usa o marcador de traço sem o contorno de alerta (lista de sinais, sem prometer atendimento). `variante="alerta"` é o cartão
 * de pronto-socorro: contorno verde mais firme, rótulo escrito "Emergência" e marcadores de traço,
 * para que a diferença não dependa só da cor. Servidor.
 */
export function ApoioLista({
  id,
  title,
  rotulo,
  intro,
  items,
  variante = "padrao",
  className,
}: {
  id: string;
  title: string;
  /** Rótulo curto acima do título (ex.: "Emergência"). */
  rotulo?: string;
  intro?: ReactNode;
  items: string[];
  variante?: "padrao" | "neutra" | "alerta";
  className?: string;
}) {
  const alerta = variante === "alerta";
  return (
    <aside aria-labelledby={id} className={cn(styles.card, alerta && styles.alerta, className)}>
      {rotulo && <p className={styles.rotulo}>{rotulo}</p>}
      <h3 id={id} className={styles.title}>
        {title}
      </h3>
      {intro && <p className={cn("t-body", styles.intro)}>{intro}</p>}
      <ul className={styles.lista}>
        {items.map((t) => (
          <li key={t} className={cn("t-body", styles.item)}>
            {alerta || variante === "neutra" ? (
              <span
                className={cn(styles.traco, variante === "neutra" && styles.tracoNeutro)}
                aria-hidden="true"
              />
            ) : (
              <CheckIcon className={styles.check} aria-hidden="true" />
            )}
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
