/**
 * Respostas curtas de /duvidas juntadas a uma página de destino (plano de 14/12/2026). A fonte é
 * src/content/fusoes.json: o texto condensado, as fontes e os endereços absorvidos. Dela saem a seção
 * na página de destino, os 301 (next.config.mjs) e a retirada das antigas de /duvidas.
 */
import dados from "@/content/fusoes.json";

export interface Fusao {
  tag: string;
  titulo: string;
  /** `guia`: resposta que continua com página própria (não absorvida), para quem quer o texto inteiro. */
  blocos: { id: string; titulo: string; paragrafos: string[]; guia?: string }[];
  fontes: string[];
  absorvidas: string[];
}

export const fusoes: Readonly<Record<string, Fusao>> = dados;

export const DUVIDAS_FUNDIDAS: ReadonlySet<string> = new Set(
  Object.values(fusoes).flatMap((f) => f.absorvidas),
);
