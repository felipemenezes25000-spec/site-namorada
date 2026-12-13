import { treatmentImage, treatmentVisuals } from "./treatment-art";
import { ogImageUrl } from "@/lib/seo";
import { grupoDe, grupoId, type DuvidaPublicada } from "@/lib/duvidas";

export const filmes = {
  espelho: "Espelho de exame",
  cor: "Escala de cores",
  implante: "Partes do implante",
};

export function midiaDoGuia(d: DuvidaPublicada) {
  const rota = d.conteudo.destino_url.split("#")[0];
  const slug = /^\/tratamentos\/([a-z0-9-]+)$/.exec(rota)?.[1];
  const figura = slug ? treatmentImage(slug) : undefined;
  const filme: keyof typeof filmes | undefined = slug
    ? treatmentVisuals[slug]?.film
    : rota === "/primeira-consulta"
      ? "espelho"
      : undefined;
  return {
    slug,
    figura,
    filme,
    imagem: figura?.url ?? ogImageUrl(),
  };
}

export function grupoGuia(d: DuvidaPublicada) {
  const grupo = grupoDe(d);
  const titulo = grupo.replace(/^Tratamentos: /, "");
  // O nome curto cabe no seletor de assunto. O identificador histórico não muda.
  return {
    id: grupoId(grupo),
    titulo: titulo.startsWith("Remoção de dentes inclusos") ? "Dentes inclusos" : titulo,
  };
}
