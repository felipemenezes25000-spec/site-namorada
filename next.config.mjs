import { readFileSync } from "node:fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const isDev = process.env.NODE_ENV !== "production";
// Na Vercel, só o ambiente de produção redireciona os endereços *.vercel.app para o domínio oficial;
// deploys de preview ficam acessíveis para teste (a Vercel já os marca como noindex).
const isVercelProduction = process.env.VERCEL_ENV === "production";

// Domínio oficial: em produção, qualquer outro host (o apex, por exemplo) recebe noindex.
const CANONICAL_HOST = "www.draanabeatrizodonto.com.br";

// CSP pronta para as tags de medição: os domínios do Google (GTM, GA4, Ads) e da Meta
// já estão liberados, mas nada é carregado enquanto o ID da tag não existir no ambiente
// (ver src/components/seo/analytics.tsx). Só entra domínio que o site usa de fato; a lista
// e o motivo de cada um estão no DESIGN.md (seção de cabeçalhos de segurança).
//
// 'unsafe-inline' em script-src: o Next injeta scripts em linha (dados de hidratação) e o site
// tem JSON-LD e o bootstrap do Consent Mode em linha. Removê-lo exige nonce por requisição
// (middleware), o que torna todas as páginas dinâmicas e desliga o cache estático. Fica assim
// de propósito; tags de terceiros e o mapa só carregam depois do aceite ou do clique.
const GOOGLE_TAGS = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://*.google-analytics.com",
  "https://analytics.google.com",
  "https://www.googleadservices.com",
  "https://googleads.g.doubleclick.net",
  "https://*.doubleclick.net",
  "https://www.google.com",
];
const META_TAGS = ["https://connect.facebook.net", "https://www.facebook.com"];

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  // 'unsafe-eval' só em desenvolvimento: o recarregamento do React (Fast Refresh) depende de eval.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${[
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://www.googleadservices.com",
    "https://googleads.g.doubleclick.net",
    "https://connect.facebook.net",
  ].join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${[...GOOGLE_TAGS, ...META_TAGS].join(" ")}`,
  "font-src 'self' data:",
  `connect-src 'self' ${[...GOOGLE_TAGS, ...META_TAGS].join(" ")}`,
  `frame-src https://www.google.com https://maps.google.com https://www.googletagmanager.com https://td.doubleclick.net https://bid.g.doubleclick.net`,
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Isola a janela do site sem quebrar links que abrem em nova aba/popup (WhatsApp, mapa).
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Content-Security-Policy", value: csp },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Sem o "N" do Next sobre o canto da barra de ações durante o desenvolvimento e nas capturas.
  devIndicators: false,
  outputFileTracingRoot: __dirname,
  // O painel lê os arquivos do benchmark e os rascunhos da central editorial (fs, em tempo de
  // execução): eles precisam ir no pacote das rotas do /admin. Nada disso é servido ao público.
  outputFileTracingIncludes: {
    "/admin/**": ["./docs/visibilidade-sp-2026-12/*.csv"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Larguras do srcset (DESIGN.md): as telas reais do público (390 do celular, 640/828 do tablet e do
    // celular de densidade 2, 1080 e 1440 do computador). O padrão do Next gerava 9 larguras.
    deviceSizes: [390, 640, 828, 1080, 1440],
    imageSizes: [64, 128, 256],
    // Qualidades usadas pelos <Image> do site (lista exigida a partir do Next 16).
    qualities: [72, 75],
    // Variantes otimizadas ficam 30 dias no cache da plataforma.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    // Dúvidas que saíram do ar por texto desatualizado: a URL antiga leva à página que cobre o assunto.
    // FAQ-318 (13/12/2026): dizia que não havia atendimento em outro endereço. A versão corrigida
    // aguarda aprovação na central; ao publicá-la, retire esta linha.
    // Implante (13/12/2026): a Dra. Ana não faz o tratamento completo; a página e as dúvidas do
    // assunto saíram do site. FAQ-119 e FAQ-161 citavam o implante e voltaram à revisão (versão 2).
    const implanteRetirado = [
      "quais-alternativas-existem-ao-implante-dentario",
      "o-que-e-osseointegracao-do-implante",
      "o-que-e-enxerto-osseo-e-quando-pode-ser-necessario",
      "fumante-pode-colocar-implante",
      "o-implante-precisa-de-cuidados-especiais-de-higiene",
      "quanto-tempo-depois-da-extracao-se-pode-pensar-em-implante",
      "perder-um-dente-afeta-o-osso-e-a-mastigacao",
      "quem-tem-gengivite-pode-colocar-implante",
    ].map((slug) => ({ source: `/duvidas/${slug}`, destination: "/duvidas", permanent: true }));
    // Respostas juntadas a uma página de destino (src/content/fusoes.json): 301 para ela.
    const fusoes = JSON.parse(
      readFileSync(new URL("./src/content/fusoes.json", import.meta.url), "utf8"),
    );
    const fundidas = Object.entries(fusoes).flatMap(([destination, f]) =>
      f.absorvidas.map((slug) => ({ source: `/duvidas/${slug}`, destination, permanent: true })),
    );
    const duvidasRetiradas = [
      ...fundidas,
      {
        source: "/duvidas/moro-em-outra-regiao-de-sao-paulo",
        destination: "/dentista-particular-sao-paulo",
        permanent: true,
      },
      { source: "/tratamentos/implante", destination: "/tratamentos", permanent: true },
      ...implanteRetirado,
      {
        source: "/duvidas/fumar-muda-os-cuidados-preventivos-com-a-boca",
        destination: "/tratamentos/prevencao",
        permanent: true,
      },
      {
        source: "/duvidas/o-que-fazer-com-o-espaco-depois-de-extrair-um-dente",
        destination: "/tratamentos/cirurgia-oral",
        permanent: true,
      },
    ];
    if (!isVercelProduction) return duvidasRetiradas;
    return [
      {
        // Aliases .vercel.app (projeto, git-main, deploys) servem o mesmo conteúdo
        // do domínio oficial — redirect 308 evita conteúdo duplicado no Google. Qualquer
        // *.vercel.app que chegue a este deploy de produção é deste projeto: a regra não
        // depende do nome do projeto (que pode ser renomeado sem mexer aqui).
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        destination: "https://www.draanabeatrizodonto.com.br/:path*",
        permanent: true,
      },
      ...duvidasRetiradas,
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Painel e rotas de API: nunca indexar nem guardar em cache.
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        // Imagens estáticas de public/ (os nomes não levam hash): 1 dia + 7 dias servindo a cópia antiga
        // enquanto revalida. Trocar um arquivo de mesmo nome chega ao visitante em até 1 dia.
        // Inclui /brand: os nomes não levam hash, então nada ali é imutável.
        source: "/:path((?!_next/).*\\.(?:png|jpe?g|webp|avif|svg|ico))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      ...(isVercelProduction
        ? [
            {
              // Qualquer host que não seja o oficial (apex, aliases) não deve ser indexado.
              source: "/:path*",
              missing: [{ type: "host", value: CANONICAL_HOST.replaceAll(".", "\\.") }],
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]
        : []),
    ];
  },
};

export default nextConfig;
