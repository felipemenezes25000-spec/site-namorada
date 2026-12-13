import { absoluteUrl, ogImage, ogImageUrl } from "@/lib/seo";

type Visual = {
  alt: string;
  intro: string;
  heading?: string;
  film?: "espelho" | "implante" | "cor";
};

export const treatmentVisuals: Readonly<Record<string, Visual | undefined>> = {
  "avaliacao-odontologica": {
    alt: "Espelho de exame refletindo os dentes de um modelo odontológico",
    intro:
      "A Dra. Ana ouve o que trouxe você ao consultório e examina dentes, gengivas e mordida. Juntos, vocês definem o que precisa de atenção primeiro.",
    film: "espelho",
  },
  "cirurgia-buco-maxilo-facial": {
    alt: "Modelo de mandíbula com um siso incluso inclinado em direção ao molar vizinho",
    intro:
      "Um dente incluso fica parcial ou totalmente coberto por osso ou gengiva. A Dra. Ana mostra na imagem onde ele está e o que há por perto.",
    heading: "Remoção de dentes inclusos",
  },
  "cirurgia-oral": {
    alt: "Fórceps de extração ao lado de um molar de demonstração",
    intro:
      "Um siso que incomoda ou um dente quebrado merece avaliação. Antes de propor a extração, a Dra. Ana explica as alternativas e os riscos.",
  },
  "clareamento-dental": {
    alt: "Moldeira transparente de clareamento e escala de cores dos dentes",
    intro:
      "Antes de escolher a técnica, a Dra. Ana avalia o esmalte, a gengiva e o que você espera da mudança de cor.",
    film: "cor",
  },
  implante: {
    alt: "Modelo de implante de titânio com coroa dentária",
    intro:
      "Depois da perda de um dente, a Dra. Ana avalia a gengiva e o osso disponível para discutir as opções de reposição.",
    film: "implante",
  },
  "limpeza-dental": {
    alt: "Escova profissional de polimento em um modelo dentário",
    intro:
      "A limpeza profissional remove a placa e o tártaro junto à gengiva. Você descobre quais áreas merecem mais atenção na escovação.",
  },
  prevencao: {
    alt: "Escova de dentes e fio dental para os cuidados diários",
    intro:
      "Em uma consulta de rotina, você e a Dra. Ana conversam sobre o que mudou desde a última visita e como ajustar os cuidados em casa.",
  },
  restauracoes: {
    alt: "Espátula modelando resina na superfície de um molar de demonstração",
    intro:
      "Quando uma cárie ou fratura altera a forma de um dente, a resina pode reconstruir a parte perdida e ajudar na mastigação.",
    film: "cor",
  },
};

export function treatmentImage(slug: string) {
  const alt = treatmentVisuals[slug]?.alt;
  if (!alt) {
    const { width, height, alt, type } = ogImage;
    return { url: ogImageUrl(), width, height, alt, type };
  }
  return {
    url: absoluteUrl(`/assets/procedimentos/${slug}.jpg`),
    width: 622,
    height: 622,
    type: "image/jpeg",
    alt,
  };
}

export function TreatmentArt({ slug, priority = false }: { slug: string; priority?: boolean }) {
  const visual = treatmentVisuals[slug];
  if (!visual?.alt) return null;
  const base = `/assets/procedimentos/${slug}`;
  return (
    <picture className="procedure" data-procedure={slug}>
      <source type="image/avif" srcSet={base + ".avif"} />
      <img
        className="photo"
        src={base + ".webp"}
        alt={visual.alt}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        width={622}
        height={622}
      />
    </picture>
  );
}
