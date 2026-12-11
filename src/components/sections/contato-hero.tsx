import Link from "next/link";
import { locale } from "@/lib/site-config";
import { PageHero } from "@/components/sections/page-hero";
import { PhoneCTA } from "@/components/ui/cta";

/**
 * Abertura de /contato (redesenho 2026-12): `PageHero` só com texto. A linha-chamada com o local
 * fica DENTRO do H1 (era a intenção local do título); o H1 e a abertura são os que já estavam na página. O WhatsApp não se repete aqui:
 * a barra fixa do celular e o primeiro cartão dos canais (logo abaixo) já cumprem o papel. O atalho
 * para quem está com dor (telefone e página de urgência) fica na primeira tela. Servidor.
 */
export function ContatoHero() {
  return (
    <PageHero
      tone="osso"
      kickerNoH1
      kicker={`Contato e endereço do consultório na ${locale.bairro}`}
      title="Fale com a Dra. Ana pelo canal que for mais fácil para você"
      lede="O atendimento é acolhedor desde a primeira mensagem."
      breadcrumbs={[{ name: "Início", href: "/" }, { name: "Contato" }]}
      note={
        <p className="t-sm m-0">
          Com dor forte ou inchaço?{" "}
          <PhoneCTA as="texto" location="contact_urgency" className="inline min-h-0" /> ou veja a{" "}
          <Link href="/urgencia-odontologica" className="link">
            página de urgência
          </Link>
          .
        </p>
      }
    />
  );
}
