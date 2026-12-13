/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */

import { Icon } from "@/components/experience/icon";
import { waContextForPath, waMessages, whatsappLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import {
  alcance,
  locale,
  localeTexto,
  PAGINA_ALCANCE,
  regioesSP,
  siteConfig,
} from "@/lib/site-config";
import {
  breadcrumbSchema,
  buildMetadata,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo";
import { formatDatePtBR, homeFaqs } from "@/lib/content";
import { getDuvida } from "@/lib/duvidas";
import { treatments } from "@/lib/treatments";
import { Experience } from "@/components/experience/page";
import { VisitFAQ, Location, Invite } from "@/components/experience/sections";

const PATH = PAGINA_ALCANCE;
/** Data da criação desta página: vai à linha de autoria e ao `dateModified`, juntas. */
const ATUALIZADA = "2026-12-13";
const TITLE = `Dentista particular em ${locale.cidade} | Dra. Ana Beatriz`;
const DESCRIPTION = `Atendimento odontológico particular, sem convênios, para pacientes de todas as regiões de ${locale.cidade}, com a Dra. Ana Beatriz (${siteConfig.cro}).`;

export const metadata: Metadata = buildMetadata({
  absoluteTitle: TITLE,
  description: DESCRIPTION,
  path: PATH,
});
function faqHome(q: string) {
  const f = homeFaqs.find((i) => i.q === q);
  if (!f) throw new Error(`Pergunta da home não encontrada: ${q}`);
  return f;
}
const faqs = [
  {
    q: `A Dra. Ana atende pacientes de toda ${locale.cidade}?`,
    a: `Sim, de todas as regiões: ${alcance.regioes}. O consultório fixo fica na ${locale.bairro}, ${localeTexto("regiaoZona")}, e para quem mora longe ela ${alcance.outrosLocais}. O atendimento é particular.`,
  },
  {
    q: "A Dra. Ana atende perto de onde eu moro?",
    a: `Sim. Além do consultório da ${locale.ruaNumero}, na ${locale.bairro}, ela atende em consultórios de outras regiões de ${locale.cidade}. Conte pelo WhatsApp de qual bairro você vem, e o local da consulta é combinado com você.`,
  },
  {
    q: "A Dra. Ana atende em domicílio?",
    a: alcance.domicilio,
  },
  {
    q: "Moro longe da zona norte. Como organizar as idas?",
    a: "Conte pelo WhatsApp de qual bairro você vem: a consulta pode ser marcada em um consultório mais perto de você ou no da Vila Bruna. Depois da avaliação, a Dra. Ana explica quais retornos estão previstos, e você planeja as próximas idas sabendo disso.",
  },
  {
    q: "Como agendar a primeira consulta?",
    a: `Pelo WhatsApp ou telefone ${siteConfig.whatsappDisplay}, ou pelo formulário do site. Você conta o que precisa e a Dra. Ana combina o melhor horário com você.`,
  },
  faqHome("A Dra. Ana atende convênios ou planos de saúde?"),
  faqHome("É possível receber um orçamento antes da consulta?"),
  faqHome("A Dra. Ana realiza atendimentos de urgência?"),
];
const leituras = [
  "como-escolher-um-dentista-particular-em-sao-paulo",
  "como-funciona-o-atendimento-particular",
  "por-que-alguns-dentistas-so-atendem-particular",
]
  .map((slug) => getDuvida(slug))
  .filter((d) => d !== undefined)
  .map((d) => ({ slug: d.conteudo.slug, pergunta: d.conteudo.pergunta }));
const medicalSchema = medicalWebPageSchema({
  path: PATH,
  name: TITLE,
  description: alcance.resumo,
  updatedAt: ATUALIZADA,
});
export default function DentistaParticularSaoPauloPage() {
  return (
    <Experience path="/dentista-particular-sao-paulo" title="Dentista particular em São Paulo">
      <JsonLd
        data={[
          medicalSchema,
          faqSchema(exclusiveFaqs(faqs)),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: `Dentista particular em ${locale.cidade}`, path: PATH },
          ]),
        ]}
      />
      <section className="wrap top split">
        <div>
          <span className="tag">Atendimento particular</span>
          <h1>
            Dentista particular para pacientes de <em>toda São Paulo.</em>
          </h1>
          <p>{alcance.resumo}</p>
          <div className="actions">
            <a
              className="btn primary"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappLink(waMessages.cityWide)}
            >
              <Icon name="wa" />
              Agendar pelo WhatsApp
            </a>
            <a className="btn outline" href="#localizacao">
              Como chegar
            </a>
          </div>
        </div>
        <div className="visual">
          <small className="art-caption">Imagem ilustrativa</small>
          <span aria-hidden="true" className="vignette shot0"></span>
        </div>
      </section>
      <section className="pad wrap cols" id="resumo" aria-labelledby="resumo-titulo">
        <div>
          <span className="tag">Em resumo</span>
          <h2 id="resumo-titulo">
            Como é o <em>atendimento.</em>
          </h2>
        </div>
        <ol className="steps">
          <li>
            <h3>Quem atende</h3>
            <p>
              {siteConfig.doctorName}, cirurgiã-dentista, {siteConfig.cro}.
            </p>
          </li>
          <li>
            <h3>Modalidade</h3>
            <p>Atendimento particular, sem convênios ou planos de saúde.</p>
          </li>
          <li>
            <h3>Onde</h3>
            <p>
              No consultório da {locale.ruaNumero}, na {locale.bairro}, região da{" "}
              {siteConfig.neighborhood}, zona norte. A Dra. Ana {alcance.outrosLocais}. Não há
              atendimento em domicílio.
            </p>
          </li>
          <li>
            <h3>Como agendar</h3>
            <p>
              Pelo WhatsApp ou telefone {siteConfig.whatsappDisplay}, ou pelo formulário do site. O
              dia, o horário e o local são combinados com você.
            </p>
          </li>
        </ol>
      </section>
      <section className="pad pastel">
        <div className="wrap cols">
          <div>
            <span className="tag">Local de atendimento</span>
            <h2>
              Vem de outra <em>região?</em>
            </h2>
            <div className="actions">
              <a
                className="btn primary"
                target="_blank"
                rel="noopener noreferrer"
                href={whatsappLink(waMessages.cityWide)}
              >
                <Icon name="wa" />
                Combinar local e horário
              </a>
              <a className="btn outline" href="/agendamento">
                <Icon name="calendar" />
                Solicitar horário
              </a>
              <a className="textlink" href={`tel:+${siteConfig.phone}`}>
                Ligar {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
          <ol className="steps">
            <li>
              <h3>Informe seu bairro</h3>
              <p>
                Pergunte se há atendimento em um consultório mais próximo. Outras regiões dependem
                de confirmação prévia. O atendimento é realizado em consultório.
              </p>
            </li>
            <li>
              <h3>Confirme o local</h3>
              <p>Antes de sair, confira por mensagem o endereço, o dia e o horário combinados.</p>
            </li>
            <li>
              <h3>Planeje os retornos</h3>
              <p>
                Converse sobre a frequência das visitas e a possibilidade de organizar as próximas
                etapas no mesmo local.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <Location />
      <div className="wrap relatedwrap">
        <section className="related" aria-labelledby="regioes-titulo">
          <h2 id="regioes-titulo">Regiões atendidas</h2>
          <ul className="list">
            {regioesSP.map((regiao) => (
              <li key={regiao}>
                {regiao} de {locale.cidade}
              </li>
            ))}
          </ul>
        </section>
        <section className="related pt-12" aria-labelledby="tratamentos-titulo">
          <h2 id="tratamentos-titulo">Tratamentos</h2>
          {treatments.map((t) => (
            <a key={t.slug} href={`/tratamentos/${t.slug}`}>
              {t.name}
              <Icon name="next" />
            </a>
          ))}
        </section>
        {leituras.length > 0 && (
          <section className="related pt-12" aria-labelledby="leia-titulo">
            <h2 id="leia-titulo">Leia também</h2>
            {leituras.map(({ slug, pergunta }) => (
              <a key={slug} href={`/duvidas/${slug}`}>
                {pergunta}
                <Icon name="next" />
              </a>
            ))}
          </section>
        )}
        <p className="fine pt-8">
          Conteúdo do consultório da {siteConfig.doctorName}, {siteConfig.cro}. Atualizado em{" "}
          <time dateTime={ATUALIZADA}>{formatDatePtBR(ATUALIZADA)}</time>.
        </p>
      </div>
      <VisitFAQ items={faqs} />
      <Invite message={waContextForPath(PATH).message} />
    </Experience>
  );
}
