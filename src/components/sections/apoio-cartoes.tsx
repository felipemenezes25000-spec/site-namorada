import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./apoio-cartoes.module.css";

export interface ApoioCartao {
  title: string;
  text: ReactNode;
}

/**
 * Grade de cartões leves (borda `--borda`, raio `--r-md`, fundo `--superficie`), no vocabulário da
 * home. Cada cartão é um item de lista com H3 e texto; sem link, sem movimento. `numerar` põe o
 * numeral itálico dourado (só para sequências). `fecho` é uma frase curta depois da grade. Servidor.
 */
export function ApoioCartoes({
  items,
  colunas = 2,
  numerar = false,
  fecho,
  className,
}: {
  items: ApoioCartao[];
  colunas?: 2 | 3;
  numerar?: boolean;
  fecho?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(styles.root, className)}>
      <ul className={cn(styles.grid, colunas === 3 && styles.tres)}>
        {items.map((c, i) => (
          <li key={c.title} className={styles.card}>
            {numerar && (
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
            <h3 className={styles.title}>{c.title}</h3>
            <p className={cn("t-body", styles.text)}>{c.text}</p>
          </li>
        ))}
      </ul>
      {fecho && <p className={cn("t-d4", styles.fecho)}>{fecho}</p>}
    </div>
  );
}
