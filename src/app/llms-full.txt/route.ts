import { siteConfig, locale, alcance } from "@/lib/site-config";
import { respostas, formatDatePtBR, atualizacaoTratamento } from "@/lib/content";
import { faqsDoTratamento } from "@/lib/faqs-aprovadas";
import { treatments } from "@/lib/treatments";
import { absoluteUrl, localize } from "@/lib/seo";
import { parseCorpo } from "@/lib/editorial";
import {
  DUVIDAS_PATH,
  duvidaIndexavel,
  duvidaRevisadaEm,
  duvidas,
  fontesPublicas,
} from "@/lib/duvidas";

/**
 * /llms-full.txt: a versão integral do /llms.txt, para buscadores e assistentes de IA lerem o
 * conteúdo sem renderizar páginas. Só texto que já está publicado no site: os tratamentos
 * (src/lib/treatments.ts) e os guias aprovados e indexáveis da central editorial
 * (src/content/duvidas-publicadas.json), com a mesma redação e a data de revisão. Estático no
 * build, fora do sitemap.xml, linkado no /llms.txt.
 */
export const dynamic = "force-static";

const lista = (itens: readonly string[]) => itens.map((i) => `- ${localize(i)}`);

function tratamentos(): string[] {
  return treatments.flatMap((t) => [
    `### ${t.name}`,
    "",
    `Página: ${absoluteUrl(`/tratamentos/${t.slug}`)}`,
    `Atualização editorial: ${formatDatePtBR(atualizacaoTratamento(t.slug))}`,
    "",
    localize(t.intro),
    "",
    `**${t.whatTitle ?? "O que é"}.** ${localize(t.what)}`,
    "",
    "**Quando avaliar:**",
    ...lista(t.forWhom),
    "",
    "**Como funciona:**",
    ...t.steps.map((s, i) => `${i + 1}. ${s.title}: ${localize(s.description)}`),
    "",
    ...(t.duration ? [`**Duração estimada:** ${t.duration}`] : []),
    ...(t.sessions ? [`**Etapas previstas:** ${t.sessions}`] : []),
    ...(t.duration || t.sessions ? [""] : []),
    `**Onde:** ${localize(t.onde)}`,
    "",
    `**Valores:** ${localize(t.valores)} Atendimento particular, sem convênios.`,
    "",
    "**Perguntas frequentes:**",
    ...faqsDoTratamento(t.slug, t.faqs).map((f) => `- ${f.q} ${localize(f.a)}`),
    "",
  ]);
}

function respostasRevisadas(): string[] {
  return duvidas.filter(duvidaIndexavel).flatMap((d) => {
    const { conteudo } = d;
    const blocos = parseCorpo(conteudo.resposta_completa);
    if (!blocos[0]?.titulo && blocos[0]?.texto === conteudo.resposta_direta) blocos.shift();
    const fontes = fontesPublicas(conteudo.fontes);
    return [
      `### ${conteudo.pergunta}`,
      "",
      `Página: ${absoluteUrl(`${DUVIDAS_PATH}/${conteudo.slug}`)} · Revisado em ${formatDatePtBR(duvidaRevisadaEm(d))}`,
      "",
      `**Resposta direta:** ${conteudo.resposta_direta}`,
      "",
      ...blocos.flatMap((b) => [b.titulo ? `**${b.titulo}.** ${b.texto}` : b.texto, ""]),
      ...(fontes.length ? ["Fontes:", ...fontes.map((f) => `- ${f.label}: ${f.href}`), ""] : []),
    ];
  });
}

function build(): string {
  const { doctorName, title, cro } = siteConfig;
  return [
    `# ${doctorName}, ${title.toLowerCase()} · Tratamentos e guias`,
    "",
    `> Tratamentos e guias selecionados de ${absoluteUrl("/llms.txt")}. Conteúdo informativo que não substitui a consulta.`,
    "",
    "## Resumo para citação",
    "",
    alcance.resumo,
    "",
    "## Quem atende e onde",
    "",
    `- ${doctorName}, ${title.toLowerCase()}, ${cro}`,
    "- Atendimento particular, sem convênios ou planos de saúde",
    `- Consultório fixo: ${siteConfig.address.full}, CEP ${siteConfig.address.zip}`,
    `- Também atende em consultórios de outras regiões de ${locale.cidade}, perto do paciente; o local é combinado pelo WhatsApp`,
    `- Alcance: ${alcance.rotulo} (${alcance.regioes})`,
    `- Domicílio: ${alcance.domicilio}`,
    `- Convênio: ${respostas.convenio}`,
    `- Primeira consulta: ${respostas.avaliacaoCompleta} ${respostas.duracao}`,
    `- Crianças: ${respostas.idade}`,
    `- Orçamento: ${respostas.orcamento}`,
    `- Agendamento: WhatsApp ou telefone ${siteConfig.whatsappDisplay}, ou ${absoluteUrl("/agendamento")}`,
    "",
    "## Tratamentos",
    "",
    ...tratamentos(),
    ...(duvidas.length
      ? [
          "## Respostas revisadas",
          "",
          `Busca por assunto: ${absoluteUrl(DUVIDAS_PATH)}`,
          "",
          ...respostasRevisadas(),
        ]
      : []),
    "## Observação",
    "",
    "O conteúdo do site é informativo e não substitui consulta, exame nem diagnóstico profissional. Cada caso é avaliado individualmente na consulta.",
    "",
  ].join("\n");
}

export function GET(): Response {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
