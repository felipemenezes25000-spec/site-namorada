import type { ReactNode } from "react";
import { waMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Section, type SectionTone } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { AgendarCTA, WhatsAppCTA } from "@/components/ui/cta";
import { Symbol as BrandSymbol } from "@/components/brand/logo";
import styles from "./cta-section.module.css";

export type FechoKind = "geral" | "tratamento" | "apoio";

/** Textos do fecho por tipo de página. `title`, `description` e `eyebrow` ainda sobrescrevem. */
const FECHOS: Record<FechoKind, { title: string; description: string; eyebrow: string }> = {
  geral: {
    title: "Agende sua avaliação",
    description:
      "Fale pelo WhatsApp ou preencha o formulário, o que for mais confortável para você. Tudo no seu tempo, sem pressão.",
    eyebrow: "Vamos cuidar do seu sorriso",
  },
  tratamento: {
    title: "Conte o seu caso",
    description:
      "Escreva pelo WhatsApp ou preencha o formulário. A Dra. Ana responde e combina com você a avaliação, no seu tempo.",
    eyebrow: "Próximo passo",
  },
  apoio: {
    title: "Sem pressa, no seu tempo",
    description:
      "Se ficou alguma dúvida, pergunte pelo WhatsApp. Quando fizer sentido para você, agende a avaliação.",
    eyebrow: "Quando quiser",
  },
};

/**
 * Fecho de página (redesenho 2026-12): cartão verde escuro (cantos var(--r-lg)) sobre a seção clara, com o
 * símbolo da marca em marca d'água de baixa opacidade, o título, a frase de apoio, um botão de WhatsApp
 * dourado e o secundário (formulário, ou o que a página passar em `secondary`). Usado uma vez por página,
 * antes do rodapé. Esconde a barra fixa do celular (data-hide-floating) enquanto está na tela: lá já
 * existe o mesmo botão. Endereço e contato ficam no rodapé (não se repetem aqui).
 *
 * `tone` é o tom da SEÇÃO em volta do cartão ("osso" por padrão; use "papel" ou "salvia" se a seção de cima
 * for osso). O cartão é sempre verde escuro.
 */
export function CTASection({
  kind = "geral",
  title = FECHOS[kind].title,
  description = FECHOS[kind].description,
  eyebrow = FECHOS[kind].eyebrow,
  tone = "osso",
  id = "agendar",
  message = waMessages.default,
  location = "cta_final",
  secondary,
  className,
}: {
  /** Tipo de página: troca o texto do fecho (o fecho não é igual em todas as páginas). */
  kind?: FechoKind;
  title?: string;
  description?: string;
  eyebrow?: string;
  /** Tom da seção em volta do cartão. Padrão "osso". */
  tone?: SectionTone;
  id?: string;
  /** Mensagem pré-preenchida do WhatsApp (ex.: waMessages.treatment(nome)). */
  message?: string;
  /** Valor de `location` nos eventos de clique. */
  location?: string;
  /** Troca o segundo botão ("Preencher formulário"); a urgência usa o telefone. */
  secondary?: ReactNode;
  className?: string;
}) {
  // Se a seção em volta já for escura, o cartão muda de verde para não sumir nela.
  const cardTone: SectionTone = tone === "noite" ? "verde" : "noite";
  return (
    <Section
      tone={tone}
      id={id}
      spacing="none"
      hideFloating
      aria-labelledby={`${id}-titulo`}
      className={cn(styles.sec, className)}
    >
      <Container>
        <div className={styles.card} data-tone={cardTone}>
          {/* símbolo da marca (AB + mandíbula) como marca d'água: uso previsto no manual (9.2) */}
          <BrandSymbol tone="claro" decorative size={560} className={styles.mark} />
          <div className={styles.inner}>
            <div className={styles.head}>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 id={`${id}-titulo`} className={cn("t-d2", styles.title)}>
                {title}
              </h2>
            </div>
            <div className={styles.action}>
              <p className={cn("t-body", styles.desc)}>{description}</p>
              <div className={styles.buttons}>
                <WhatsAppCTA
                  location={location}
                  message={message}
                  variant="ouro"
                  size="md"
                  className={styles.wa}
                />
                {secondary ?? (
                  <AgendarCTA location={location} variant="contorno-claro" className={styles.alt} />
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
