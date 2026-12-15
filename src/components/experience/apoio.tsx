/* Blocos de texto das páginas de apoio no visual da experiência: tópicos numerados, uma declaração
   com ações e a lista de leituras. Os textos vêm das páginas (já publicados antes da migração). */

import type { ReactNode } from "react";
import { Icon } from "@/components/experience/icon";
import type { LinksDuvidas } from "@/lib/duvidas";

type Topico = { title: string; text: string };

type Cabeca = {
  id: string;
  tag: string;
  titulo: string;
  /** Final do título em itálico, como nos outros títulos da experiência. */
  destaque?: string;
};

function Titulo({ id, titulo, destaque }: Omit<Cabeca, "tag">) {
  return (
    <h2 id={`${id}-titulo`}>
      {titulo}
      {destaque && (
        <>
          {" "}
          <em>{destaque}</em>
        </>
      )}
    </h2>
  );
}

/** Lista de tópicos (título + texto) ao lado do título da seção. */
export function Topicos({
  id,
  tag,
  titulo,
  destaque,
  intro,
  items,
  pastel = false,
  children,
}: Cabeca & { intro?: string; items: readonly Topico[]; pastel?: boolean; children?: ReactNode }) {
  return (
    <section className={pastel ? "pad pastel" : "pad"} id={id} aria-labelledby={`${id}-titulo`}>
      <div className="wrap cols">
        <div>
          <span className="tag">{tag}</span>
          <Titulo id={id} titulo={titulo} destaque={destaque} />
          {intro && <p>{intro}</p>}
          {children && <div className="actions">{children}</div>}
        </div>
        <ol className="steps">
          {items.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Parágrafos corridos com ações embaixo. */
export function Declaracao({
  id,
  tag,
  titulo,
  destaque,
  children,
  acoes,
  pastel = false,
}: Cabeca & { children: ReactNode; acoes?: ReactNode; pastel?: boolean }) {
  return (
    <section className={pastel ? "pad pastel" : "pad"} id={id} aria-labelledby={`${id}-titulo`}>
      <div className="wrap cols">
        <div>
          <span className="tag">{tag}</span>
          <Titulo id={id} titulo={titulo} destaque={destaque} />
        </div>
        <div>
          {children}
          {acoes && <div className="actions">{acoes}</div>}
        </div>
      </div>
    </section>
  );
}

type LeiturasProps = {
  links: LinksDuvidas | undefined;
  titulo?: string;
  sugerirAvaliacao?: boolean;
};

/** Os tratamentos também usam esta lista, junto aos cartões dos outros procedimentos. */
export function Leituras({ links, titulo = "Leia também", sugerirAvaliacao }: LeiturasProps) {
  if (!links) return null;
  return (
    <nav className="related" aria-label={links.titulo}>
      <h2>{titulo}</h2>
      {links.itens.map(({ slug, pergunta }) => (
        <a key={slug} href={`/duvidas/${slug}`}>
          {pergunta}
          <Icon name="next" />
        </a>
      ))}
      {sugerirAvaliacao && !links.itens.length && (
        // eslint-disable-next-line @next/next/no-html-link-for-pages -- A experiência usa transições nativas entre documentos.
        <a href="/tratamentos/avaliacao-odontologica">
          O que a avaliação odontológica inclui
          <Icon name="next" />
        </a>
      )}
      <a href={links.verTodas}>
        {links.titulo}
        <Icon name="next" />
      </a>
    </nav>
  );
}

export function LeiaTambem(props: LeiturasProps) {
  if (!props.links) return null;
  return (
    <div className="wrap relatedwrap">
      <Leituras {...props} />
    </div>
  );
}
