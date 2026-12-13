import { siteConfig, locale, localeTexto, alcance } from "@/lib/site-config";
import { treatments } from "@/lib/treatments";
import { absoluteUrl, isPlaceholder, localize } from "@/lib/seo";
import { DUVIDAS_PATH, duvidas } from "@/lib/duvidas";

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
    `> ${title} (${cro}) com consultório na ${localeTexto("bairroRegiaoCidade")}, em atendimento particular. Site oficial do consultório.`,
    "",
    "## Quem atende e onde",
    "",
    `- Nome: ${doctorName}`,
    `- Profissão: ${title}, registro ${cro}`,
    "- Modalidade: atendimento particular",
    `- Consultório: ${address.street}, ${locale.bairro}, ${locale.regiao} (região), ${locale.cidade} - ${locale.uf}, CEP ${address.zip}`,
    `- Alcance: ${alcance.rotulo}, atendidos neste consultório (não há outra unidade)`,
    "",
    "## Canais oficiais",
    "",
    ...canais,
    "",
    "## Páginas principais",
    "",
    link("Início", "/", "visão geral do consultório, dos tratamentos e como agendar."),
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
    "",
    "## Tratamentos",
    "",
    link("Todos os tratamentos", "/tratamentos", "índice dos tratamentos oferecidos."),
    ...treatments.map((t) => link(t.name, `/tratamentos/${t.slug}`, t.excerpt)),
    "",
    // Só dúvidas aprovadas na central editorial (src/content/duvidas-publicadas.json).
    ...(duvidas.length
      ? [
          "## Dúvidas revisadas",
          "",
          link("Todas as dúvidas", DUVIDAS_PATH, "índice das respostas revisadas, por assunto."),
          ...duvidas.map((d) =>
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
