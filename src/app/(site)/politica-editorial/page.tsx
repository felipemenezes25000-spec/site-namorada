import type { Metadata } from "next";
import { Experience } from "@/components/experience/page";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { formatDatePtBR } from "@/lib/content";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { LegalHeading, LegalShell, type LegalSection } from "@/components/sections/legal-shell";

/** Data desta versão da política (aprovada pela Dra. Ana em 12/12/2026). */
const POLITICA_EDITORIAL_VERSION = "2026-12-12";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: "Política editorial e revisão de conteúdo | Dra. Ana Beatriz",
  description:
    "Como o site da Dra. Ana Beatriz escolhe, escreve, revisa e atualiza os textos sobre saúde bucal, e o que o conteúdo não substitui.",
  path: "/politica-editorial",
});

const SECOES: LegalSection[] = [
  { id: "o-que-e", title: "O que este site é" },
  { id: "limites", title: "O que o conteúdo é e o que não é" },
  { id: "temas", title: "Como escolhemos os temas" },
  { id: "revisao", title: "Como os textos são escritos e revisados" },
  { id: "atualizacao", title: "Como atualizamos" },
  { id: "correcoes", title: "Correções" },
  { id: "responsavel", title: "Quem responde pelo conteúdo" },
];

/**
 * /politica-editorial: quem escreve, quem revisa e como o conteúdo é atualizado (seção 13 do
 * briefing). Texto do rascunho aprovado pela Dra. Ana, sem as notas de revisão e sem as afirmações
 * que dependiam de confirmação.
 */
export default function PoliticaEditorialPage() {
  return (
    <Experience path="/politica-editorial" bare>
      <div data-native="" data-next-tracking="">
        <PoliticaEditorialContent />
      </div>
    </Experience>
  );
}

function PoliticaEditorialContent() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Política editorial", path: "/politica-editorial" },
        ])}
      />
      <PageHero
        kicker="Como o conteúdo é feito"
        title="Política editorial"
        lede={
          <span className="t-folio">
            Atualizado em {formatDatePtBR(POLITICA_EDITORIAL_VERSION)}
          </span>
        }
        className="pb-10 tab:pb-12 desk:pb-14"
        breadcrumbs={[{ name: "Início", href: "/" }, { name: "Política editorial" }]}
      />

      <LegalShell
        sections={SECOES}
        notes={
          <p>
            <strong>Em resumo.</strong> Os textos são informativos, revisados pela{" "}
            {siteConfig.doctorName} antes de irem ao ar, e não substituem a consulta.
          </p>
        }
      >
        <LegalHeading id="o-que-e" sections={SECOES} />
        <p>
          Este site apresenta o consultório da {siteConfig.doctorName}, na Vila Bruna, região da
          Freguesia do Ó, em São Paulo, que recebe pacientes de todas as regiões da cidade, e traz
          informações gerais sobre saúde bucal. O atendimento é particular.
        </p>

        <LegalHeading id="limites" sections={SECOES} />
        <p>
          Os textos explicam, em linguagem simples, como funcionam avaliações, tratamentos e
          cuidados do dia a dia. Eles não fazem diagnóstico, não indicam tratamento para o seu caso
          e não substituem uma consulta. A orientação por WhatsApp também não substitui o exame.
        </p>

        <LegalHeading id="temas" sections={SECOES} />
        <p>
          Os temas partem das dúvidas mais comuns de quem procura atendimento odontológico: como é a
          primeira consulta, como funcionam os tratamentos, como cuidar dos dentes em casa e o que
          fazer em situações de urgência.
        </p>

        <LegalHeading id="revisao" sections={SECOES} />
        <ul>
          <li>
            Os textos podem ser redigidos com apoio de ferramentas de inteligência artificial e só
            vão ao ar depois da revisão da {siteConfig.doctorName}: revisão clínica para o que fala
            de saúde e revisão editorial para todo o resto.
          </li>
          <li>
            Informações de saúde indicam a fonte quando há uma fonte específica, de órgãos públicos
            de saúde, conselhos profissionais ou literatura científica.
          </li>
          <li>
            Não publicamos depoimentos, números de pacientes, promessas de resultado, comparações
            com outros profissionais, valores em dinheiro nem condições de pagamento em destaque.
          </li>
        </ul>

        <LegalHeading id="atualizacao" sections={SECOES} />
        <p>
          As páginas mostram a data da última atualização ou revisão. Quando um texto muda, ele
          passa de novo pela revisão antes de ser publicado.
        </p>

        <LegalHeading id="correcoes" sections={SECOES} />
        <p>
          Se você encontrar um erro ou uma informação desatualizada, avise pelo WhatsApp{" "}
          {siteConfig.whatsappDisplay} ou pela página de <Link href="/contato">contato</Link>. A
          correção passa pela mesma revisão e a página mostra a nova data.
        </p>

        <LegalHeading id="responsavel" sections={SECOES} />
        <p>
          {siteConfig.doctorName}, {siteConfig.title.toLowerCase()}, {siteConfig.cro}. Veja também a
          página <Link href="/sobre">Sobre</Link>, os{" "}
          <Link href="/termos-de-uso">Termos de Uso</Link> e a{" "}
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
        </p>
      </LegalShell>
    </>
  );
}
