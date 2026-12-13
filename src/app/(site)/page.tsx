import type { Metadata } from "next";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { homeFaqs } from "@/lib/content";
import { linksDuvidas } from "@/lib/duvidas";
import { locale, localeTexto } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import { HomeHero } from "@/components/home/home-hero";
import { HomeServicos } from "@/components/home/home-servicos";
import { HomeDoutora } from "@/components/home/home-doutora";
import { HomeAcolhimento } from "@/components/home/home-acolhimento";
import { HomePassos } from "@/components/home/home-passos";
import { HomeLocal } from "@/components/home/home-local";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";

// Título de 58 caracteres com o bairro; `buildMetadata` reconhece a marca ("Dra. Ana Beatriz")
// e não a repete. Sem meta keywords (o Google as ignora). Lugar sempre vem de `locale`.
export const metadata: Metadata = buildMetadata({
  title: `Dentista na ${locale.regiao} (${locale.bairro}) | Dra. Ana Beatriz`,
  description: `Dentista particular na ${locale.bairro}, ${localeTexto("regiaoZona")}. Consulta de 40 a 60 minutos, sem pressão. Agende pelo WhatsApp.`,
  path: "/",
});

/**
 * Home (redesenho 2026-12): oito blocos, cada um responde a uma pergunta do paciente.
 * Quem é e onde (capa) · o que faz (tratamentos) · quem atende (a doutora) · e se eu tiver medo
 * (acolhimento) · como funciona (passos) · onde fica (localização) · dúvidas (FAQ) · próximo
 * passo (fecho). Ritmo de tons: osso, papel, osso, sálvia, verde escuro, papel, osso, verde.
 * As mesmas perguntas vão para a página e para o JSON-LD (a de pagamento fica fora do FAQPage).
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <HomeHero />
      <HomeServicos />
      <HomeDoutora />
      <HomeAcolhimento />
      <HomePassos />
      <HomeLocal />
      <FAQSection
        items={homeFaqs}
        tone="osso"
        duvidas={linksDuvidas(
          { clusters: ["descoberta_municipal", "primeira_consulta"] },
          "Mais dúvidas respondidas",
        )}
      />
      <CTASection tone="verde" />
    </>
  );
}
