import { siteConfig, locale } from "@/lib/site-config";
import { PageHero } from "@/components/sections/page-hero";
import { AgendarCTA, WhatsAppCTA } from "@/components/ui/cta";
import { TrustFacts } from "@/components/ui/trust-facts";

/**
 * Abertura de /sobre (redesenho 2026-12): `PageHero` com o retrato real (public/dra-ana-retrato.jpg,
 * recorte de rosto e ombros) em moldura de canto suave, linha-chamada FORA do H1, abertura curta,
 * os dois botões e a faixa de fatos verificáveis (registro, atendimento particular, avaliação
 * individual, bairro). Nenhum texto novo: o título e a abertura são os que já estavam na página.
 * Os botões ficam num invólucro `data-hide-floating` para a barra do celular não repetir o WhatsApp.
 * Servidor.
 */
export function SobreHero({ id = "abertura" }: { id?: string }) {
  return (
    <div id={id}>
      <PageHero
        tone="osso"
        kicker={`${siteConfig.doctorFirstName}, dentista na ${locale.bairro}`}
        title="Uma odontologia construída com cuidado e confiança"
        lede="Por trás de cada sorriso existe uma pessoa, uma história e um tempo próprio. É a partir disso que a Dra. Ana conduz o seu trabalho."
        breadcrumbs={[{ name: "Início", href: "/" }, { name: "Sobre" }]}
        actions={
          <div data-hide-floating="" className="flex flex-col gap-3 tab:flex-row tab:flex-wrap">
            <WhatsAppCTA location="sobre_hero" />
            <AgendarCTA location="sobre_hero" />
          </div>
        }
        note={<TrustFacts />}
        figure={{
          src: "/dra-ana-retrato.jpg",
          alt: `${siteConfig.doctorName}, cirurgiã-dentista, sorrindo, de jaleco branco, em ambiente de atendimento`,
          width: 600,
          height: 800,
          ratio: "4/5",
          caption: `${siteConfig.doctorName}, cirurgiã-dentista.`,
          sizes: "(min-width: 1100px) 480px, (min-width: 760px) 40vw, 92vw",
        }}
      />
    </div>
  );
}
