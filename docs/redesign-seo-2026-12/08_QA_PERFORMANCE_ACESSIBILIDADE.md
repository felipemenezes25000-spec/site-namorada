# 08. QA de desempenho e acessibilidade (linha de base e verificação final)

Escopo: versão no ar em https://www.draanabeatrizodonto.com.br (branch `redesign-seo-2026-12`, igual ao `main` 5623b1a). Medido em 11/12/2026 (entre 17h30 e 18h30 UTC). Nada em `src/`, `scripts/`, `public/` ou configuração foi alterado. Nenhum formulário enviado, nenhum clique em WhatsApp ou telefone, nenhum login. Uma requisição por vez ao próprio site.

Convenções: **Fato** = valor medido. **Hipótese** = interpretação não confirmada. "Não medido" = não foi possível ou não foi feito.

---

## 1. Linha de base (antes)

### 1.1 Método, versões e limitações

| Item                                          | Valor                                                                                                                                                                                                                                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Lighthouse                                    | 13.4.1, via `mcp__local__lighthouse_audit` (Chrome DevTools MCP), modo navegação, 11/12/2026                                                                                                                                                                                                     |
| Navegador do Lighthouse                       | Chrome 158 (UA do relatório)                                                                                                                                                                                                                                                                     |
| Emulação Lighthouse mobile                    | 412x823, DPR 1,75, throttling simulado: RTT 150 ms, 1.638 kbps, CPU 4x                                                                                                                                                                                                                           |
| Emulação Lighthouse desktop                   | 1350x940, DPR 1. **O relatório desktop veio com o mesmo throttling do mobile** (RTT 150 ms, 1.638 kbps, CPU 4x), então o desktop do Lighthouse não é o "desktop" padrão.                                                                                                                         |
| Limitação 1                                   | A ferramenta de Lighthouse disponível **exclui a categoria Desempenho**. As notas de Acessibilidade, Boas práticas, SEO e "Navegação por agentes" vêm dela; LCP, CLS, FCP, TBT e pesos vêm das medições abaixo. Speed Index **não medido**.                                                      |
| Limitação 2                                   | A repetição do Lighthouse 3x na home mobile não foi feita para desempenho (a categoria não existe na ferramenta). A variação de desempenho vem de 3 cargas a frio com emulação do DevTools e 3 traces.                                                                                           |
| Emulação das medições de desempenho (mobile)  | 390x844, DPR 3, mobile e toque, CPU 4x, rede "Slow 4G" do DevTools (aprox. 1,6 Mbps e 150 ms RTT). Contexto isolado (cache frio) para as cargas a frio.                                                                                                                                          |
| Emulação das medições de desempenho (desktop) | 1350x940, DPR 1, CPU sem limite, rede "Fast 4G" do DevTools, cache ignorado, 1 carga por página.                                                                                                                                                                                                 |
| TBT                                           | **Aproximado**: soma de (duração - 50 ms) das tarefas longas (Long Tasks API) que terminam depois do FCP, em janela de cerca de 4 s após a navegação. Não é o TBT do Lighthouse (FCP até TTI), mas é comparável entre antes e depois se o método se repetir.                                     |
| Axe                                           | axe-core **4.14.0** (cópia local do repositório, `node_modules/axe-core`). O pedido citava 4.10.2 do cdnjs; a CSP do site bloqueia scripts de fora e a cópia local foi injetada com `bypassCSP` em um Chrome próprio a 390x844, para não baixar arquivo de terceiro. Versão diferente da pedida. |
| PageSpeed Insights (campo)                    | API respondeu **HTTP 429** (cota diária do projeto compartilhado esgotada). Não repeti.                                                                                                                                                                                                          |

### 1.2 Lighthouse (categorias que a ferramenta entrega)

| Página                  | Dispositivo | Acessibilidade | Boas práticas | SEO | Auditorias que falharam                                                 |
| ----------------------- | ----------- | -------------- | ------------- | --- | ----------------------------------------------------------------------- |
| `/`                     | mobile      | 100            | 100           | 92  | `robots-txt`: "Fetch of robots.txt failed: Timed out fetching resource" |
| `/`                     | desktop     | 100            | 100           | 100 | nenhuma                                                                 |
| `/tratamentos/implante` | mobile      | 100            | 100           | 100 | nenhuma                                                                 |
| `/tratamentos/implante` | desktop     | 100            | 100           | 100 | `llms-txt` (agentic): timeout ao buscar `/llms.txt`                     |
| `/contato`              | mobile      | 100            | 100           | 100 | nenhuma                                                                 |
| `/contato`              | desktop     | 100            | 100           | 100 | nenhuma                                                                 |

Leitura:

- **Fato:** o único item de SEO que falhou foi `robots-txt`, por **timeout do próprio Lighthouse** (não por conteúdo). `curl https://www.draanabeatrizodonto.com.br/robots.txt` devolve 200, `text/plain`, 117 bytes, com `User-agent: *`, `Allow: /`, `Disallow: /admin`, `Disallow: /api/` e `Sitemap: https://www.draanabeatrizodonto.com.br/sitemap.xml`. **Hipótese:** timeout curto do Lighthouse com throttling; não é defeito do site. Reexecutar no "Depois" antes de tratar como regressão.
- **Fato:** "Navegação por agentes" ficou 0 em 4 de 6 execuções porque a auditoria `cumulative-layout-shift` retornou `error` na ferramenta (nas outras duas, 100). O CLS medido separadamente é 0 (1.3). Em `implante` desktop, `llms-txt` falhou por timeout; `https://www.draanabeatrizodonto.com.br/llms.txt` responde **404** (fato, `curl`). Nas outras execuções a auditoria `llms-txt` ficou "não aplicável". Não é falha de acessibilidade nem de SEO clássico; é decisão do dono/estratégia de GEO.
- As notas não são o entregável; ver os achados em 1.4 a 1.7.

### 1.3 Métricas de desempenho

#### Home, mobile (390x844, Slow 4G, CPU 4x), 3 cargas a frio

| Métrica        | Execução 1                                               | Execução 2 | Execução 3 | Mediana      | Variação (máx. - mín.) |
| -------------- | -------------------------------------------------------- | ---------- | ---------- | ------------ | ---------------------- |
| TTFB           | 602 ms                                                   | 595 ms     | 777 ms     | 602 ms       | 182 ms                 |
| FCP            | 2.512 ms                                                 | 2.512 ms   | 2.588 ms   | 2.512 ms     | 76 ms                  |
| LCP            | 3.016 ms                                                 | 2.792 ms   | 2.820 ms   | **2.820 ms** | 224 ms                 |
| CLS            | 0                                                        | 0          | 0          | 0            | 0                      |
| TBT aproximado | 425 ms                                                   | 392 ms     | 258 ms     | 392 ms       | 167 ms                 |
| Evento `load`  | 3.667 ms                                                 | 3.744 ms   | 3.911 ms   | 3.744 ms     | 244 ms                 |
| Elemento LCP   | `IMG.arch-img` (foto da Dra., 1014x1184 de origem) nas 3 |            |            |              |                        |

Contexto: o mesmo carregamento com **cache aquecido** (3 traces do DevTools, recarga) deu LCP 1.715, 1.633 e 1.666 ms (mediana 1.666 ms, variação 82 ms) e CLS 0,00. O trace 3 deu FCP 1.145 ms. O paciente que chega pelo anúncio costuma estar a frio; o número a frio é o que importa para a campanha. **Hipótese:** o LCP a frio fica acima de 2,5 s (limite de "bom") nesta emulação por causa de disputa de banda (ver 1.5); o Lighthouse simulado pode dar número diferente (não medido).

Quebra do LCP (trace, cache aquecido, execução 3): TTFB 565 ms, atraso de carga 111 ms, duração da carga 667 ms, atraso de renderização 323 ms. Nas outras duas: atraso de renderização de 272 e 355 ms.

#### Outras páginas

| Página                  | Dispositivo (emulação)    | TTFB   | FCP      | LCP (elemento)                            | CLS     | TBT aprox. | Total transferido |
| ----------------------- | ------------------------- | ------ | -------- | ----------------------------------------- | ------- | ---------- | ----------------- |
| `/`                     | desktop (Fast 4G, CPU 1x) | 167 ms | 672 ms   | 672 ms (`IMG.arch-img`, w=640)            | 0       | 0 ms       | 387,8 kB          |
| `/tratamentos/implante` | mobile (1 carga a frio)   | 564 ms | 1.912 ms | 1.912 ms (`P.t-lead`, texto)              | 0       | 213 ms     | 350,7 kB          |
| `/tratamentos/implante` | desktop                   | 167 ms | 628 ms   | 628 ms (`SPAN.num-xl`, numeral "07")      | 0       | 0 ms       | 352,2 kB          |
| `/contato`              | mobile (1 carga a frio)   | 564 ms | 1.808 ms | 1.808 ms (`DIV.heroGrid`, bloco de texto) | 0       | 399 ms     | 328,6 kB          |
| `/contato`              | desktop                   | 167 ms | 900 ms   | 900 ms (`DIV.heroGrid`)                   | 0,00004 | 0 ms       | 345,4 kB          |

Uma carga por célula: **sem mediana nem variação** (o pedido era 1 execução nessas páginas). O CLS de `/contato` desktop (0,00004) é desprezível.

#### Peso por tipo, home mobile a frio (execução 1, bytes transferidos)

| Tipo       | Transferido                                                                                          | Observação                                                                                                                          |
| ---------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| HTML       | 25,5 kB (183,7 kB descomprimido, brotli)                                                             | 979 elementos DOM; altura 8.103 px a 390 (DESIGN.md cita 8.261 px)                                                                  |
| JavaScript | 171,2 kB no total; **152,0 kB iniciais** (medido no desktop) + 19,2 kB do prefetch de `/agendamento` | 15 arquivos iniciais; os dois maiores: `4bd1b696` 55,9 kB e `1255` 46,4 kB                                                          |
| CSS        | 36,9 kB (126 kB descomprimido, 5 arquivos bloqueantes + 1 de prefetch)                               |                                                                                                                                     |
| Fontes     | 135,5 kB (3 arquivos woff2)                                                                          | todas pré-carregadas                                                                                                                |
| Imagens    | 48,4 kB                                                                                              | foto do herói 30,8 kB (webp via `/_next/image`, w=1080), monograma SVG 3,2 kB, retrato 14,1 kB (carrega sob demanda, depois do LCP) |
| Total      | **435,5 kB**, cerca de 33 requisições                                                                |                                                                                                                                     |

### 1.4 Achados de carregamento (home mobile)

1. **Elemento LCP:** `img.arch-img` ("Retrato da Dra. Ana Beatriz Lemos Souza, sorrindo, de jaleco branco"). O HTML já traz `<link rel="preload" as="image" imageSrcSet=... fetchPriority="high">` e o `<img>` tem `fetchpriority="high"` e `loading` automático. Fato: o preload está certo e a imagem pedida no 662 ms terminou em 2.142 ms; o LCP só é pintado em 2.792 a 3.016 ms. Os 650 a 870 ms entre o fim do download e a pintura coincidem com o fim dos scripts (3,3 a 3,4 s) e com a primeira tarefa longa (232 a 332 ms). **Hipótese:** a pintura da imagem espera CPU livre (4x) e a hidratação disputa a thread principal; não confirmei com trace a frio.
2. **Fontes:** 3 arquivos woff2 pré-carregados em todas as páginas, 135,5 kB: Bodoni Moda normal subconjunto latino 46,2 kB, Bodoni Moda **itálico** latino 53,6 kB e Hanken Grotesk latino 34,7 kB. `font-display: swap` em todas as `@font-face`; fonte de contingência com métricas ajustadas (`Bodoni Moda Fallback`, `Hanken Grotesk Fallback`). Há também uma `@font-face` local "Hifen" (só para hífens) sem download. Fato: terminam entre 2.223 e 2.390 ms nesta emulação, junto do CSS, e disputam banda com 15 arquivos JS. **Hipótese:** o itálico (53,6 kB) só é usado em numerais e ênfases e poderia sair do preload; não medi o ganho.
3. **JS inicial:** 152 kB transferidos (o `check:site` mede 197 kB gzip como teto de 200 kB; a meta do projeto é 150). **Fato:** o trace marca `LegacyJavaScript` em `chunks/1255-*.js` (14,4 kB de polyfills: `Array.prototype.at`, `flat`, `flatMap`, `Object.fromEntries`, `Object.hasOwn`, `trimStart`, `trimEnd`), sem ganho estimado de FCP/LCP.
4. **CSS bloqueante:** 5 folhas bloqueantes, 126 kB descomprimidos. Fato (trace): o insight `RenderBlocking` não estima economia de FCP/LCP; já está nas decisões do DESIGN.md 0.0 (flags `inlineCss` e `cssChunking` rejeitadas, divisão do `globals.css` pendente).
5. **Cadeia crítica:** latência máxima 2.247 ms, puxada pelo `manifest.webmanifest` (pedido tardio) e por 5 CSS (cerca de 700 ms). Nenhuma origem com `preconnect` (e não há origem externa para precisar).
6. **Cache de HTML e imagens:** HTML `public, max-age=0, must-revalidate` (padrão da Vercel, `X-Vercel-Cache: HIT`); imagens `/_next/image` com 1 dia e 7 de `stale-while-revalidate`. Sem problema.
7. **Imagens:** fotos são entregues em webp/avif ao navegador (30,8 kB). Sem imagem acima do necessário detectada nas 3 páginas. (Uma leitura inicial de "imagem com 336 px de largura" era `naturalWidth` dividido pela densidade do `srcset`, não é baixa resolução.)

### 1.5 Terceiros e consentimento

**Fato (home, mobile e `curl`):** antes de qualquer decisão no aviso de cookies, o site faz **0 requisições a outras origens** (todas as 33 são do próprio domínio); `document.cookie` vazio; `localStorage` vazio; `window.gtag`, `window.fbq` e `dataLayer` inexistentes ou vazios; o HTML não contém ID de GTM, GA ou Ads. O código do site tem `googletagmanager.com/gtag/js`, `gtm.js` e `fbevents.js` com `strategy: lazyOnload`, que só entram com ID configurado. Resultado: **nenhum script de terceiro antes do consentimento**, como esperado.

**Não medido:** o que carrega **depois** de "Aceitar" (não cliquei no aviso). Também **não há tag de medição visível no HTML de produção hoje** (nenhum ID), o que significa que, como está no ar, a conversão `lead_created` só é medida se os IDs forem definidos na Vercel (ver `GOOGLE-ADS-SETUP.md`); conferir com o dono.

### 1.6 Acessibilidade (390 px)

#### axe-core 4.14.0, 3 páginas, 390x844

| Página                  | Violações | Itens "incompletos" (precisam de olho humano)                                                                                                                       | Regras aprovadas |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `/`                     | **0**     | `color-contrast` (16 nós: fundos em gradiente ou sobrepostos, p.ex. `#capa-titulo`, `.hero_kicker`, linhas do seletor de situações), `aria-valid-attr-value` (1 nó) | 49               |
| `/tratamentos/implante` | **0**     | `color-contrast` (3 nós: `.ck-txt`, `#capitulo-titulo`, `.mb-[10px]`), `aria-valid-attr-value` (1)                                                                  | 46               |
| `/contato`              | **0**     | `color-contrast` (3 nós: `.ck-txt`, `h1`, `.mb-[10px]`), `aria-valid-attr-value` (1)                                                                                | 46               |

- O nó de `aria-valid-attr-value` é `button[aria-controls="menu-folha"]`: o axe não conseguiu confirmar o id porque o `<dialog id="menu-folha">` está com `display: none` quando fechado. **Fato:** o `<dialog>` existe no DOM com esse id. Provável falso positivo; baixo.
- Os itens de contraste "incompletos" foram resolvidos medindo na mão (abaixo).

#### Contraste medido por amostragem de pixels (390 px, texto transparente na captura para ler o fundo real)

Método: 153 textos na home, 153 em `implante`, 75 em `contato`; cor do texto pelo estilo calculado; fundo pela cor mais frequente da caixa do elemento numa captura da página inteira com o texto transparente. Limites: 4,5:1 (3:1 para texto grande: a partir de 24 px, ou 18,66 px em negrito).

- **Fato: nenhum texto abaixo do limite em `implante` e `contato`.** O menor valor foi 5,59:1.
- **Textos dourados** (cor calculada `rgb(118, 89, 30)`, ou seja `#76591e`): **6,15:1 sobre osso** (`251,248,241`), **5,59:1 sobre areia** (`243,237,224`). Cobrem kickers (`.t-kicker`), folios (`.t-folio`), numerais (`.t-folio` a 48 px, `.it-sm`), separadores do breadcrumb. Sobre verde escuro (`15,42,30`) o dourado claro `rgb(220, 194, 133)` marca **8,83:1**. O menor contraste global medido em texto real foi 5,25:1 (verde `34,81,58` sobre dourado `220,194,133`, botão "Quando devo procurar atendimento").
- **Discrepância de documentação (fato):** DESIGN.md 0.2 diz `--ouro-numeral` `#8a6a28` (4,74 sobre osso). O site no ar usa `#76591e` (6,15 sobre osso). O código vale; o texto do DESIGN.md deve ser atualizado.
- **Leituras descartadas na home:** a amostragem acusou 28 textos abaixo do limite (índice de tratamentos de 03 a 07 e respostas do FAQ), todas com "fundo" `15,42,30`. **Fato:** conferido na rolagem real: o fundo desses textos é areia `243,237,224` (SECTION `.sec`) com texto `34,81,58` e `68,86,75` (cerca de 8:1 e 6:1). O fundo escuro veio de elemento fixo da página sobreposto na captura inteira. Artefato do método, não falha do site.
- **Não medido:** contraste de texto sobre a foto ou sobre gradiente em estado de foco/hover e nos botões em estado desabilitado.

#### Verificação manual (390x844)

| Item                            | Resultado                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Idioma                          | `lang="pt-BR"` nas 3 páginas                                                                                                                                                                                                                                                                                                                                                                                          |
| H1                              | **1 por página** nas 3. Home: "Dentista particular na Freguesia do Ó. Atendimento acolhedor, claro e sem pressão." `implante`: "Tratamento · Vila Bruna. Implante dentário" (o rótulo "Tratamento · Vila Bruna." faz parte do H1). `contato`: "Contato e endereço do consultório na Vila Bruna. Fale com a Dra. Ana pelo canal que for mais fácil para você" (110 caracteres). Hierarquia H1, H2, H3 sem salto nas 3. |
| Skip link                       | É o **primeiro** elemento focável; "Ir para o conteúdo" aparece a 16 px do topo, 182x51 px, e ao acionar com Enter o foco vai para `<main id="conteudo" tabindex="-1">` (testado em `/contato`)                                                                                                                                                                                                                       |
| Landmarks                       | `banner` (header), `nav "Principal"`, `main#conteudo`, `contentinfo` (footer), `nav "Ações rápidas"` (barra do celular), seções com `aria-labelledby`; aviso de cookies como `region "Consentimento de cookies"`; menu como `<dialog "Menu de navegação">` com um segundo `nav "Principal"` dentro (fechado, `display: none`). A home tem um `<aside>` **sem nome**.                                                  |
| Nome acessível do link da marca | "Dra. Ana Beatriz Lemos Souza Cirurgiã-dentista , página inicial" (árvore de acessibilidade). O texto visível "Dra. Ana Beatriz Lemos Souza" está contido no nome (atende rótulo no nome, 2.5.3). Há um espaço antes da vírgula; irrelevante. O sobrenome aparece duas vezes no HTML (um visível, um `sr-only`), mas só uma vez no nome calculado.                                                                    |
| Ordem de Tab (home)             | skip link, "Política de Privacidade" do aviso, "Recusar", "Aceitar", marca, "Menu", CTA de WhatsApp, "Ver tratamentos". Com o aviso aberto, o teclado passa por 3 paradas do aviso antes do cabeçalho (decisão da rodada 2, aviso no começo do DOM).                                                                                                                                                                  |
| Foco visível                    | contorno sólido de 2 px, `rgb(34, 81, 58)`, em todos os 8 elementos testados                                                                                                                                                                                                                                                                                                                                          |
| Tamanho dos alvos               | todos os botões e links com 44 px de altura ou mais, exceto o link "Política de Privacidade" dentro do aviso (152x20 px), que está **em linha numa frase** (isento do 2.5.8). Botões do aviso: 44 px.                                                                                                                                                                                                                 |
| Aviso de cookies                | `position: fixed`, 106,5 px de altura a 390x844, botões "Recusar" e "Aceitar" iguais em tamanho (170x44)                                                                                                                                                                                                                                                                                                              |
| Zoom                            | `viewport` = `width=device-width, initial-scale=1, viewport-fit=cover` (sem `maximum-scale`; zoom liberado)                                                                                                                                                                                                                                                                                                           |

### 1.7 CrUX (dados de campo)

- **PageSpeed Insights API:** HTTP 429 por cota diária esgotada no projeto compartilhado (não repeti nem usei chave). Dados de campo por essa via: **não medidos**.
- **DevTools (trace da home):** "Metrics (field / real users): n/a – no data for this page in CrUX". **Fato:** o CrUX não tem dados para a URL da home (nem nas demais páginas rastreadas pela ferramenta). Consequência: o ajuste de desempenho deve ser guiado por laboratório; para o Google Ads, não há nota de campo a ser vista pelo Search Console/CrUX no momento. O dado de origem (origin-level) **não foi consultado**.

### 1.8 Achados priorizados (resumo)

| ID   | Prioridade | Achado                                                                                                           | Evidência            | Ação recomendada                                                                                                                |
| ---- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| P-01 | P1         | LCP a frio da home mobile acima de 2,5 s na emulação (mediana 2,82 s; FCP 2,51 s)                                | 3 cargas a frio, 1.1 | Aliviar a disputa de banda e de CPU no começo da carga (fontes, CSS, JS); medir de novo no mesmo método                         |
| P-02 | P1         | Atraso entre fim do download da imagem do herói (cerca de 2,1 s) e a pintura do LCP (cerca de 2,8 a 3,0 s)       | 1.4 item 1           | Confirmar com trace a frio o que ocupa a thread principal nesse intervalo                                                       |
| P-03 | P2         | Fontes: 135,5 kB pré-carregados em todas as páginas, 53,6 kB só do itálico                                       | 1.4 item 2           | Avaliar tirar o itálico do preload (decisão do diretor: preload de fontes é dele, DESIGN.md 0.1 item 9)                         |
| P-04 | P2         | JS inicial 152 kB (meta 150) com 14,4 kB de polyfills em `chunks/1255`                                           | 1.4 item 3           | Revisar `browserslist` e o que entra no chunk compartilhado (já testado sem ganho no DESIGN.md 0.0; reconfirmar com este chunk) |
| P-05 | P2         | TBT aproximado de 258 a 425 ms na home mobile (3 tarefas longas de 135 a 332 ms após o FCP)                      | 1.3                  | Identificar com trace as tarefas de hidratação e o que pode ser adiado                                                          |
| P-06 | P2         | 5 CSS bloqueantes (126 kB descomprimidos)                                                                        | 1.4 item 4           | Já decidido como pendência do diretor (divisão de `globals.css`)                                                                |
| P-07 | P3         | Documentação diverge do código: `--ouro-numeral`                                                                 | 1.6                  | Atualizar DESIGN.md (valor real `#76591e`, 6,15:1 e 5,59:1)                                                                     |
| P-08 | P3         | `<aside>` da home sem nome acessível; duas `nav` com o mesmo nome "Principal" (uma dentro do `<dialog>` fechado) | 1.6 landmarks        | Dar nome ao `aside`; sem urgência para a `nav` do diálogo                                                                       |
| P-09 | P3         | H1 de `implante` começa com o rótulo "Tratamento · Vila Bruna." e o H1 de `contato` tem 110 caracteres           | 1.6                  | Passar ao tratamento de SEO/AEO (frente de conteúdo): o rótulo pode ficar fora do H1                                            |
| P-10 | P3         | `/llms.txt` responde 404                                                                                         | `curl`               | Decisão do dono (GEO)                                                                                                           |
| P-11 | P3         | Nenhum ID de medição no HTML de produção                                                                         | 1.5                  | Conferir com o dono a configuração na Vercel antes da campanha                                                                  |
| P-12 | P3         | Lighthouse: falha de `robots-txt` e de `cumulative-layout-shift` são da ferramenta (timeout e erro), não do site | 1.2                  | Repetir no "Depois"; não tratar como regressão sem reproduzir                                                                   |

Pontos que **passam** (para não serem regredidos): zero violações no axe nas 3 páginas a 390 px; nenhum texto abaixo do contraste mínimo em `implante` e `contato`; 1 H1 por página; skip link funcional e primeiro na ordem de Tab; foco visível de 2 px; alvos de 44 px; CLS 0 em todas as medições; nenhum terceiro antes do consentimento; zoom liberado; `lang="pt-BR"`.

---

## 2. Depois (preencher no fim, mesma estrutura e mesmo método)

Repetir com o mesmo método de 1.1 (mesma emulação, mesmas páginas, mesma ordem). Anotar versão do Lighthouse, data, build/commit publicado e qualquer mudança de método.

### 2.0 Medição feita antes da publicação (11/12/2026, build local)

Comparação lado a lado, mesma máquina e mesma rede local, sem limitação de rede ou CPU: `next start` do `main` (5623b1a, porta 3101) contra `next start` da branch `redesign-seo-2026-12` (porta 3102), home, recursos lidos da Performance API do navegador depois do carregamento. **Não é o método de 1.1** (sem Slow 4G e sem CPU 4x): serve só para comparar peso, não para afirmar LCP de campo.

| Recurso (home)                  |                      main |                      redesenho |
| ------------------------------- | ------------------------: | -----------------------------: |
| Fontes (woff2 baixadas)         |     131 kB (45 + 52 + 34) |          109 kB (37 + 34 + 38) |
| JavaScript                      |                    139 kB |                         135 kB |
| CSS                             |                     28 kB |                          24 kB |
| Elemento LCP                    | foto da capa (`arch-img`) | foto da capa (`home-hero_img`) |
| Altura da página (mesma janela) |                 11.541 px |                       8.646 px |

`npm run verify` (format:check, lint, check:css, typecheck, 140 testes, build e check:site nas 21 páginas) passou no build da branch. Maior JS inicial: 191 kB gzip (antes 197; orçamento 200). No build de produção, `title`, `description` e `canonical` saem no `<head>` também com o agente do Googlebot (o achado F3 da revisão era artefato do servidor de desenvolvimento).

A medição com o método de 1.1 (Slow 4G, CPU 4x, 3 cargas a frio) fica para depois da publicação, no domínio, e preenche as seções abaixo.

### 2.1 Método, versões e limitações

| Item                       | Valor |
| -------------------------- | ----- |
| Commit/deploy medido       |       |
| Lighthouse (versão e data) |       |
| Emulação mobile e desktop  |       |
| Axe (versão)               |       |
| PageSpeed Insights/CrUX    |       |

### 2.2 Lighthouse

| Página                  | Dispositivo | Acessibilidade | Boas práticas | SEO | Auditorias que falharam |
| ----------------------- | ----------- | -------------- | ------------- | --- | ----------------------- |
| `/`                     | mobile      |                |               |     |                         |
| `/`                     | desktop     |                |               |     |                         |
| `/tratamentos/implante` | mobile      |                |               |     |                         |
| `/tratamentos/implante` | desktop     |                |               |     |                         |
| `/contato`              | mobile      |                |               |     |                         |
| `/contato`              | desktop     |                |               |     |                         |

### 2.3 Métricas de desempenho

#### Home, mobile, 3 cargas a frio

| Métrica        | Execução 1 | Execução 2 | Execução 3 | Mediana | Variação |
| -------------- | ---------- | ---------- | ---------- | ------- | -------- |
| TTFB           |            |            |            |         |          |
| FCP            |            |            |            |         |          |
| LCP            |            |            |            |         |          |
| CLS            |            |            |            |         |          |
| TBT aproximado |            |            |            |         |          |
| Evento `load`  |            |            |            |         |          |
| Elemento LCP   |            |            |            |         |          |

Cache aquecido (3 traces): LCP ___ / ___ / ___ (mediana ___), CLS ___.

#### Outras páginas

| Página                  | Dispositivo | TTFB | FCP | LCP (elemento) | CLS | TBT aprox. | Total transferido |
| ----------------------- | ----------- | ---- | --- | -------------- | --- | ---------- | ----------------- |
| `/`                     | desktop     |      |     |                |     |            |                   |
| `/tratamentos/implante` | mobile      |      |     |                |     |            |                   |
| `/tratamentos/implante` | desktop     |      |     |                |     |            |                   |
| `/contato`              | mobile      |      |     |                |     |            |                   |
| `/contato`              | desktop     |      |     |                |     |            |                   |

#### Peso por tipo, home mobile a frio

| Tipo                         | Transferido | Observação |
| ---------------------------- | ----------- | ---------- |
| HTML                         |             |            |
| JavaScript (inicial e total) |             |            |
| CSS                          |             |            |
| Fontes (quantidade e peso)   |             |            |
| Imagens                      |             |            |
| Total e nº de requisições    |             |            |

### 2.4 Carregamento (home mobile)

| Item                       | Antes                     | Depois |
| -------------------------- | ------------------------- | ------ |
| Elemento LCP               | `img.arch-img`            |        |
| Fontes pré-carregadas      | 3 (135,5 kB)              |        |
| JS inicial                 | 152,0 kB                  |        |
| CSS bloqueantes            | 5 (126 kB descomprimidos) |        |
| Polyfills em `chunks/1255` | 14,4 kB                   |        |

### 2.5 Terceiros e consentimento

| Verificação                                                                | Antes                 | Depois |
| -------------------------------------------------------------------------- | --------------------- | ------ |
| Requisições a outras origens antes do consentimento                        | 0                     |        |
| Cookies, `localStorage`, `gtag`, `fbq`, `dataLayer` antes do consentimento | vazios / inexistentes |        |
| ID de medição no HTML                                                      | nenhum                |        |
| Comportamento após "Aceitar"                                               | não medido            |        |

### 2.6 Acessibilidade (390 px)

| Página                  | Violações axe | Incompletos | Regras aprovadas |
| ----------------------- | ------------- | ----------- | ---------------- |
| `/`                     |               |             |                  |
| `/tratamentos/implante` |               |             |                  |
| `/contato`              |               |             |                  |

| Verificação manual                             | Antes                                                             | Depois |
| ---------------------------------------------- | ----------------------------------------------------------------- | ------ |
| H1 único por página                            | sim (3 de 3)                                                      |        |
| Skip link primeiro e funcional                 | sim                                                               |        |
| Landmarks nomeados (`aside` da home)           | `aside` sem nome                                                  |        |
| Nome acessível da marca                        | "Dra. Ana Beatriz Lemos Souza Cirurgiã-dentista , página inicial" |        |
| Contraste mínimo medido (texto real)           | 5,25:1 (dourado sobre osso 6,15, areia 5,59)                      |        |
| Foco visível                                   | 2 px                                                              |        |
| Alvos menores que 44 px (exceto link em linha) | nenhum                                                            |        |

### 2.7 CrUX

| Fonte                      | Antes           | Depois |
| -------------------------- | --------------- | ------ |
| PageSpeed Insights API     | HTTP 429 (cota) |        |
| CrUX da URL (via DevTools) | sem dados       |        |
| CrUX da origem             | não consultado  |        |

### 2.8 Achados (situação final)

| ID          | Situação final | Evidência |
| ----------- | -------------- | --------- |
| P-01 a P-12 |                |           |

---

## 3. Como repetir

1. Páginas: `/`, `/tratamentos/implante`, `/contato`.
2. Mobile: viewport 390x844, DPR 3, toque, CPU 4x, rede Slow 4G, contexto novo e isolado (cache frio), 3 cargas na home e 1 nas demais.
3. Desktop: 1350x940, DPR 1, rede Fast 4G, CPU sem limite, cache ignorado.
4. Instalar observadores antes do carregamento (`largest-contentful-paint`, `layout-shift`, `longtask`, com `buffered: true`), ler `PerformanceNavigationTiming` e `PerformanceResourceTiming` (`transferSize`) depois de 4 s.
5. Axe a 390x844 e contraste por amostragem de pixels: scripts de uso único feitos fora do repositório (não versionados); reproduzir com o mesmo critério (texto transparente na captura, fundo = cor mais frequente da caixa; 4,5:1 e 3:1 para texto grande).
6. Lighthouse (acessibilidade, boas práticas, SEO): `mcp__local__lighthouse_audit`, mobile e desktop; se a ferramenta continuar sem a categoria Desempenho, manter as medições de 2 e 3.
