import { siteConfig, locale, localeTexto, alcance, PAGINA_ALCANCE } from "@/lib/site-config";
import { respostas } from "@/lib/content";
import { treatments } from "@/lib/treatments";
import { absoluteUrl, isPlaceholder, localize } from "@/lib/seo";
import { DUVIDAS_PATH, duvidaIndexavel, duvidas } from "@/lib/duvidas";

/**
 * /llms.txt (formato llms.txt: título, resumo, seções com listas de links), gerado da fonte única
 * (siteConfig, locale, treatments) e estático no build. Só páginas públicas e canônicas: sem /admin,
 * sem /api, sem /obrigado, sem dado de paciente. Fica FORA do sitemap.xml. Não muda a política de
 * robôs de IA (robots.ts).
 */
export const dynamic = "force-static";

const link = (name: string, path: string, desc: string) =>
  `- [${name}](${absoluteUrl(path)}): ${localize(desc)}`;

function build(): string {
  const { doctorName, title, cro, address } = siteConfig;
  const canais: string[] = [`- Site: ${siteConfig.url}`];
  if (!isPlaceholder(siteConfig.phoneDisplay))
    canais.push(
      `- WhatsApp e telefone: ${siteConfig.whatsappDisplay} (https://wa.me/${siteConfig.whatsapp})`,
    );
  if (!isPlaceholder(siteConfig.email)) canais.push(`- E-mail: ${siteConfig.email}`);
  if (!isPlaceholder(siteConfig.instagramUrl))
    canais.push(`- Instagram: ${siteConfig.instagramUrl}`);
  if (!isPlaceholder(siteConfig.lattesUrl))
    canais.push(`- Currículo Lattes: ${siteConfig.lattesUrl}`);

  const linhas = [
    `# ${doctorName}, ${title.toLowerCase()}`,
    "",
    `> ${title} (${cro}) com atendimento particular em ${locale.cidade}, para pacientes de todas as regiões da cidade. Consultório na ${localeTexto("bairroRegiaoCidade")}, e atendimento também em consultórios de outras regiões. Site oficial.`,
    "",
    "## Resumo para citação",
    "",
    alcance.resumo,
    "",
    "## Quem atende e onde",
    "",
    `- Nome: ${doctorName}`,
    `- Profissão: ${title}, registro ${cro}`,
    "- Modalidade: atendimento particular, sem convênios ou planos de saúde",
    `- Consultório fixo: ${address.street}, ${locale.bairro}, ${locale.regiao} (região), ${locale.cidade} - ${locale.uf}, CEP ${address.zip}`,
    `- Outros locais: consultórios de outras regiões de ${locale.cidade}, perto do paciente; o local de cada consulta é combinado pelo WhatsApp`,
    `- Alcance: ${alcance.rotulo} (${alcance.regioes})`,
    "- Domicílio: não atende em domicílio",
    `- Como agendar: WhatsApp ou telefone ${siteConfig.whatsappDisplay}, ou formulário em ${absoluteUrl("/agendamento")}`,
    "",
    "## Perguntas frequentes sobre o atendimento",
    "",
    `- Atende pacientes de toda ${locale.cidade}? Sim, de todas as regiões (${alcance.regioes}): no consultório da ${locale.bairro} ou em consultórios de outras regiões, perto do paciente.`,
    `- Atende convênio ou plano de saúde? ${respostas.convenio}`,
    `- Atende perto de onde eu moro? Sim. Além do consultório da ${locale.bairro}, atende em consultórios de outras regiões de ${locale.cidade}; o local é combinado pelo WhatsApp.`,
    `- Atende em domicílio? ${alcance.domicilio}`,
    `- Como é a primeira consulta? ${respostas.avaliacaoCompleta}`,
    `- Quanto dura a primeira consulta? ${respostas.duracao}`,
    `- A Dra. Ana atende crianças? ${respostas.idade}`,
    `- Dá para receber orçamento antes da consulta? ${respostas.orcamento}`,
    "",
    "## Canais oficiais",
    "",
    ...canais,
    "",
    "## Páginas principais",
    "",
    link("Início", "/", "visão geral do consultório, dos tratamentos e como agendar."),
    link(
      `Dentista particular em ${locale.cidade}`,
      PAGINA_ALCANCE,
      `atendimento particular para pacientes de todas as regiões de ${locale.cidade}: quem atende, onde fica, como funciona e como agendar.`,
    ),
    link(
      "Primeira consulta",
      "/primeira-consulta",
      "conversa, exame, diagnóstico e plano de cuidado, passo a passo.",
    ),
    link(
      "Medo de dentista",
      "/medo-de-dentista",
      "como o atendimento começa pela conversa e segue no ritmo de quem tem receio.",
    ),
    link(
      "Urgência odontológica",
      "/urgencia-odontologica",
      "orientações gerais para dor ou imprevisto e como entrar em contato.",
    ),
    link(
      "Valores",
      "/valores",
      "como funciona o atendimento particular; o orçamento é feito só depois do exame.",
    ),
    link(
      "Sobre a doutora",
      "/sobre",
      `${doctorName}, ${title.toLowerCase()} (${cro}), e o consultório.`,
    ),
    link("Contato", "/contato", "endereço, mapa e canais de contato."),
    link(
      "Política editorial",
      "/politica-editorial",
      "quem escreve, quem revisa e como os textos são atualizados.",
    ),
    link(
      "Política de privacidade",
      "/politica-de-privacidade",
      "que dados o site recebe, para que servem e os direitos do titular (LGPD).",
    ),
    link("Termos de uso", "/termos-de-uso", "condições de uso do site e dos canais de contato."),
    link(
      "Conteúdo completo",
      "/llms-full.txt",
      "tratamentos e guias selecionados com as datas de revisão e as fontes disponíveis.",
    ),
    "",
    "## Tratamentos",
    "",
    link("Todos os tratamentos", "/tratamentos", "índice dos tratamentos oferecidos."),
    ...treatments.map((t) => link(t.name, `/tratamentos/${t.slug}`, t.excerpt)),
    "",
    // A busca da central cobre todas as respostas. Só os guias do sitemap têm links individuais.
    ...(duvidas.length
      ? [
          "## Dúvidas revisadas",
          "",
          link("Todas as dúvidas", DUVIDAS_PATH, "índice das respostas revisadas, por assunto."),
          ...duvidas
            .filter(duvidaIndexavel)
            .map((d) =>
              link(
                d.conteudo.pergunta,
                `${DUVIDAS_PATH}/${d.conteudo.slug}`,
                d.conteudo.resposta_direta,
              ),
            ),
          "",
        ]
      : []),
    "## Observação",
    "",
    "O conteúdo do site é informativo e não substitui consulta, exame nem diagnóstico profissional. Cada caso é avaliado individualmente na consulta.",
    "",
  ];
  return linhas.join("\n");
}

export function GET(): Response {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
