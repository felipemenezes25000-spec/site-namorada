import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/**
 * /obrigado fica FORA do Disallow de propósito: o robots.txt impede o rastreio, mas não a
 * indexação por link externo, e um Disallow esconde do Google o `noindex` da própria página.
 * A página já responde com `noindex`, que é o que de fato a tira do índice.
 * Sem a diretiva `Host`: é do Yandex, o Google a ignora.
 */
/**
 * Robôs de busca e de IA liberados de forma explícita (decisão da equipe em 12/12/2026: busca e
 * treinamento). Cada grupo repete os bloqueios: um robô com grupo próprio ignora o grupo "*".
 * robots.txt não protege nada: o /admin exige senha e responde com noindex.
 */
const ROBOS_DE_IA = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];
const BLOQUEIOS = ["/admin", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: BLOQUEIOS },
      { userAgent: ROBOS_DE_IA, allow: "/", disallow: BLOQUEIOS },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
