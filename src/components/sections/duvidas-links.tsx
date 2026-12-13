import Link from "next/link";
import type { LinksDuvidas } from "@/lib/duvidas";
import styles from "./duvidas-links.module.css";

/**
 * "Mais dúvidas sobre o assunto": links internos das páginas do site para as páginas /duvidas
 * publicadas do mesmo tema, mais o atalho para o grupo no índice. Servidor, tudo no HTML.
 */
export function DuvidasLinks({ titulo, itens, verTodas }: LinksDuvidas) {
  return (
    <nav className={styles.box} aria-label={titulo}>
      <p className={`t-label ${styles.titulo}`}>{titulo}</p>
      <ul className={styles.lista}>
        {itens.map((i) => (
          <li key={i.slug}>
            <Link href={`/duvidas/${i.slug}`} className="link">
              {i.pergunta}
            </Link>
          </li>
        ))}
      </ul>
      <Link href={verTodas} className={`link t-label ${styles.todas}`}>
        Ver todas as dúvidas do tema
      </Link>
    </nav>
  );
}
