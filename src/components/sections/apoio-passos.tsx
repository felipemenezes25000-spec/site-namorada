import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./apoio-passos.module.css";

export interface ApoioPasso {
  title: string;
  description?: ReactNode;
}

/**
 * Passos numerados das páginas de apoio, na mesma linguagem de "Como funciona" da home.
 * - `colunas` (padrão): numeral itálico, fio no topo, H3 e texto; 2 colunas a partir de 760px e
 *   `maximo` a partir de 1100px. Lê as variáveis do tom da seção (serve em fundo claro e escuro).
 * - `lista`: uma coluna de linhas em cartão leve, para orientações curtas (frases, sem H3: um
 *   leitor de tela não deve listar frases como cabeçalhos). Só em fundo claro.
 * Servidor.
 */
export function ApoioPassos({
  items,
  modo = "colunas",
  maximo = 4,
  className,
}: {
  items: ApoioPasso[];
  modo?: "colunas" | "lista";
  maximo?: 3 | 4;
  className?: string;
}) {
  const lista = modo === "lista";
  return (
    <ol
      className={cn(
        styles.root,
        lista ? styles.lista : maximo === 3 ? styles.tres : styles.quatro,
        className,
      )}
    >
      {items.map((s, i) => (
        <li key={s.title} className={lista ? styles.linha : styles.passo}>
          <span className={styles.num} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className={styles.corpo}>
            {lista || !s.description ? (
              <p className={cn("t-body", styles.frase)}>{s.title}</p>
            ) : (
              <>
                <h3 className={styles.title}>{s.title}</h3>
                <p className={cn("t-body", styles.text)}>{s.description}</p>
              </>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
