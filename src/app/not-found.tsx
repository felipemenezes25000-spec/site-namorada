import type { Metadata } from "next";
import { Experience } from "@/components/experience/page";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { DisplayHeading } from "@/components/ui/display-heading";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppCTA } from "@/components/ui/cta";
import { Symbol } from "@/components/brand/logo";

/**
 * O Next já injeta `<meta name="robots" content="noindex">` em toda 404. O layout raiz declara
 * `index, follow`, que apareceria como segunda meta conflitante: aqui ela é zerada (null) para sobrar
 * uma só. Descrição e cartões sociais herdados falam da home, então também saem.
 */
export const metadata: Metadata = {
  title: "Página não encontrada",
  description: null,
  alternates: { canonical: null },
  robots: null,
  openGraph: null,
  twitter: null,
};

/**
 * 404 (redesenho 2026-12): tom osso, texto à esquerda e o símbolo da marca num painel de canto suave
 * à direita (7/5). Explicação direta, três caminhos (início, tratamentos e contato) e o WhatsApp como
 * apoio. Mesmo molde do error.tsx. O status continua 404 (é do Next).
 */
export default function NotFound() {
  return (
    <Experience path="/404" bare>
      <div data-native="" data-next-tracking="">
        <Section tone="osso" className="min-h-[70vh]">
          <Container>
            <div className="grid12 items-center">
              <div className="min-w-0 tab:col-span-7">
                <Eyebrow>Erro 404</Eyebrow>
                <DisplayHeading level={1} size="d1i" className="mt-4">
                  Página não encontrada
                </DisplayHeading>
                <p className="t-lead mt-6 max-w-leitura">
                  Não encontramos o endereço que você abriu. Ele pode ter mudado de lugar ou ter
                  sido digitado de outro jeito. Escolha um caminho para continuar.
                </p>
                <div className="mt-8 flex flex-col gap-3 tab:flex-row tab:flex-wrap tab:items-center">
                  <ButtonLink href="/" variant="primario">
                    Voltar ao início
                  </ButtonLink>
                  <ButtonLink href="/tratamentos" variant="contorno">
                    Ver tratamentos
                  </ButtonLink>
                  <ButtonLink href="/duvidas" variant="contorno">
                    Buscar dúvidas
                  </ButtonLink>
                  <ButtonLink href="/contato" variant="contorno">
                    Falar com a Dra. Ana
                  </ButtonLink>
                </div>
                <div className="mt-4">
                  <WhatsAppCTA location="not_found" variant="texto" intent="duvidas" />
                </div>
              </div>
              <div className="hidden tab:col-span-5 tab:block" aria-hidden="true">
                <div className="rounded-[var(--r-lg)] bg-[var(--salvia)] p-10">
                  <Symbol size={320} className="mx-auto h-auto w-full max-w-[320px]" />
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </div>
    </Experience>
  );
}
