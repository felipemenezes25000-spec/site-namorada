# Auditoria SEO, AEO e GEO — 13/12/2026

Pedido: análise completa de SEO (Google), AEO/EIO (mecanismos de resposta) e GEO (buscadores de IA), mais CTAs e a Dra. Ana citada como dentista com **atendimento particular para toda São Paulo**.

"EIO" foi tratado como otimização para mecanismos de resposta e IA (AEO/AIO), junto com E-E-A-T.

## 1. Diagnóstico do site no ar (antes das mudanças)

Medição feita em 13/12/2026 nas 174 URLs do sitemap de https://www.draanabeatrizodonto.com.br (script local, sem ferramenta paga).

| Item                      | Resultado                                                                                                                                                         |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status HTTP               | 174/174 com 200; domínio sem www redireciona (308) para www                                                                                                       |
| Tempo médio do HTML       | 311 ms                                                                                                                                                            |
| Títulos e descrições      | 0 duplicados, todos dentro do limite                                                                                                                              |
| Canonical                 | 174/174 corretos                                                                                                                                                  |
| H1                        | exatamente 1 por página                                                                                                                                           |
| Imagens sem `alt`         | 0                                                                                                                                                                 |
| JSON-LD                   | Dentist, Person, WebSite, FAQPage, MedicalWebPage e BreadcrumbList válidos                                                                                        |
| robots.txt                | libera Google, Bing e os robôs de IA (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot) |
| llms.txt                  | publicado (54 kB), com páginas e 150 dúvidas revisadas                                                                                                            |
| Lighthouse celular (home) | Acessibilidade 100 · Boas práticas 100 · SEO 100 · Navegação por agentes 100                                                                                      |
| CTAs por página           | ~10 fixos (cabeçalho, barra do celular, rodapé) + 4,2 no conteúdo, em média                                                                                       |

**Conclusão técnica:** o SEO técnico já está no teto do que dá para medir de fora. O ponto fraco era de **posicionamento**:

- "particular" aparecia no conteúdo de só **29 de 174** páginas;
- "todas as regiões de São Paulo" aparecia em só **4 de 174**;
- **nenhum** título citava "São Paulo" e nenhuma página respondia à busca "dentista particular em São Paulo";
- `/contato` tinha só 252 palavras.

Para uma IA citar a Dra. Ana como "dentista particular que atende toda São Paulo", essa frase precisa aparecer igual, em muitos lugares, no site e fora dele.

## 2. O que foi feito no site

| Mudança                                                                                                                                                                                                                                    | Onde                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| Página nova **/dentista-particular-sao-paulo** ("Dentista particular em São Paulo"): abre com a frase-resumo citável, fatos em 6 linhas, as 5 regiões, como funciona o atendimento particular, tratamentos, 7 perguntas (FAQPage) e 9 CTAs | `src/app/(site)/dentista-particular-sao-paulo/page.tsx` |
| Frase-resumo única (`alcance.resumo`) e lista das regiões (`regioesSP`) na fonte única                                                                                                                                                     | `src/lib/site-config.ts`                                |
| Rodapé de todas as páginas: "Atendimento particular, sem convênios, em São Paulo… pacientes de todas as regiões da cidade" (agora visível também no celular) + link "Atendimento em toda SP"                                               | `footer.tsx`, `supportNav`                              |
| Home: título "Dentista particular na Freguesia do Ó, SP", descrição com "todas as regiões da cidade", abertura e bloco de localização com as 5 regiões                                                                                     | `page.tsx`, `home-hero.tsx`, `home-local.tsx`           |
| 8 páginas de tratamento: "Onde fica" passa a dizer que o atendimento particular recebe pacientes de todas as regiões                                                                                                                       | `tratamento-regiao.tsx`                                 |
| 153 páginas de dúvidas: convite no fim da leitura (frase + "Agendar pelo WhatsApp") — **+1 CTA por página**                                                                                                                                | `duvida-artigo.tsx`                                     |
| /contato e /sobre: frase de alcance + link para a página nova                                                                                                                                                                              | `contato-mapa.tsx`, `sobre-consultorio.tsx`             |
| JSON-LD: descrição do Dentist e da Person com "particular" e "todas as regiões"; `areaServed` com as 5 regiões; `isAcceptingNewPatients`                                                                                                   | `src/lib/seo.ts`                                        |
| llms.txt: "Resumo para citação", perguntas frequentes em texto e a página nova                                                                                                                                                             | `src/app/llms.txt/route.ts`                             |
| WhatsApp da página nova já chega com "moro em outra região de São Paulo"                                                                                                                                                                   | `src/lib/whatsapp.ts`                                   |
| Sitemap com a página nova                                                                                                                                                                                                                  | `src/app/sitemap.ts`                                    |

Limites respeitados: nada de "temos unidade em…", nenhuma página por bairro ou zona (seria página de porta e o Google penaliza), nenhum termo vetado pelo Código de Ética Odontológica (preço, promoção, garantia, "especialista", "o melhor"). Atendimento em domicílio **não** é afirmado (a Dra. Ana confirmou em 13/12/2026 que não atende em domicílio).

## 3. Pontuação por frente (depois do deploy)

| Frente                                          | Situação                                                                                       | Nota estimada |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------- |
| SEO técnico                                     | Completo e medido                                                                              | 10/10         |
| SEO on-page local                               | Completo; "particular" + "toda SP" em todas as páginas                                         | 9/10          |
| AEO (respostas diretas, FAQ, dúvidas revisadas) | 150 dúvidas + respostas no topo de cada página                                                 | 9/10          |
| GEO (IAs) — no site                             | llms.txt, robôs liberados, resumo citável, entidade consistente                                | 9/10          |
| GEO/SEO — fora do site                          | **É aqui que falta**: sem Perfil da Empresa no Google, sem avaliações, poucas menções externas | 3/10          |

As notas são julgamento técnico, não medição de ranking: posição no Google e citação em IA dependem de sinais externos que nenhum código controla.

## 4. O que mais move o ponteiro agora (fora do código)

Em ordem de impacto:

1. **Perfil da Empresa no Google** (Google Business Profile) com o mesmo nome, endereço e telefone do site, categoria "Dentista", descrição com "atendimento particular… pacientes de todas as regiões de São Paulo" e link para o site. É o fator nº 1 para aparecer no mapa e muito usado pelas IAs. Antes, resolver a pendência D-15 (relação com a JP Clínica no mesmo endereço).
2. **Avaliações reais de pacientes** no Perfil do Google (pedir depois da consulta, sem oferecer nada em troca). O site não publica depoimentos, por ética; o Google pode.
3. **Bing Places e Apple Business Connect** com os mesmos dados (o ChatGPT usa o índice do Bing; a Siri usa o da Apple).
4. **Instagram**: bio com "Cirurgiã-dentista · CRO-SP 177801 · Atendimento particular em São Paulo · Vila Bruna (ZN), pacientes de toda a cidade" e o link do site.
5. **Diretórios de saúde** (Doctoralia e similares) com o mesmo texto e o link do site.
6. **Search Console**: acompanhar a indexação da página nova e das 150 dúvidas; pedir indexação da página nova logo depois do deploy.
7. **Menções externas**: entrevista ou artigo em veículo de bairro, associação, faculdade (Lattes já está ligado).

## 5. Pendências que dependem da Dra. Ana

- Aprovar na central a versão corrigida da FAQ-318 (ver seção 7) e, ao publicá-la, retirar o redirecionamento.
- Horário de atendimento (o site e o JSON-LD não mostram horário até haver confirmação).
- Ler a página nova antes ou logo depois do deploy (texto institucional, sem afirmação clínica nova).

## 6. Verificação desta rodada

- Formatação, lint, CSS, tipos, **188 testes** (2 novos: JSON-LD com as 5 regiões e "particular"; WhatsApp da página nova), build de produção e `check-site`: **177 páginas, 0 problemas** (título ≤ 60, descrição ≤ 155, termos proibidos, links internos, JSON-LD, sitemap e llms.txt).
- Navegador, build local de produção: página nova no celular (390 px, sem rolagem lateral) e no computador; rodapé e convite das dúvidas conferidos.
- Ainda não publicado: as mudanças estão na pasta do projeto, sem commit e sem deploy. Depois do deploy, avisar o IndexNow só dos caminhos alterados e pedir indexação da página nova no Search Console.

## 7. Correção de 13/12/2026: outros consultórios

A Dra. Ana informou que, além do consultório da Vila Bruna, atende em consultórios de outras regiões de São Paulo, perto do paciente, e que não atende em domicílio. Pedido dela: o site não fala em aluguel nem em sala reservada.

- Fonte única: `alcance.outrosLocais`, `alcance.domicilio` e `alcance.resumo` em `src/lib/site-config.ts`.
- Atualizados: página `/dentista-particular-sao-paulo` (resumo, regiões, 2 perguntas novas: "atende perto de onde eu moro?" e "atende em domicílio?"), rodapé, home, contato, JSON-LD (Dentist e Person), `llms.txt` e a mensagem do WhatsApp ("consulta perto de mim").
- Nenhum endereço de outro consultório é publicado (variam); o único endereço fixo continua o da Vila Bruna.
- A dúvida FAQ-318 dizia o contrário e saiu do ar com redirecionamento 308 para a página nova; a versão corrigida aguarda aprovação (registro em `visibilidade-sp-2026-12/registro_aprovacao_2026-12-12.md`).
- Teste novo garante que os textos públicos de alcance não citam aluguel, sala reservada nem domicílio como serviço.

## 8. Migração da experiência (8b2ae29) e retirada do implante

Comparação feita no mesmo computador, com `next build` + `next start` de cada versão e a mesma auditoria das URLs do sitemap: **antes** = a9a7f6f, **migração** = 8b2ae29 e **final** = esta correção.

| Medida                                   | Antes                                                  | Migração                                   | Final                                              |
| ---------------------------------------- | ------------------------------------------------------ | ------------------------------------------ | -------------------------------------------------- |
| URLs no sitemap, todas 200               | 174                                                    | 174                                        | 163 (implante fora)                                |
| Títulos/descrições duplicados, canonical | 0 / 0 / ok                                             | 0 / 0 / ok                                 | 0 / 0 / ok                                         |
| H1 da home                               | com "dentista particular"                              | "Antes de tudo, eu te escuto."             | "Dentista particular na Freguesia do Ó, São Paulo" |
| H1 de /dentista-particular-sao-paulo     | "Dentista particular para pacientes de toda São Paulo" | "Dentista em São Paulo."                   | igual ao antes                                     |
| Palavras nessa página                    | 1.159                                                  | 513                                        | 763                                                |
| Tipos de JSON-LD                         | 7                                                      | 10 (+Article, CollectionPage, VideoObject) | 10                                                 |
| CTAs no conteúdo (média por página)      | 5,1                                                    | 2,3                                        | 2,3                                                |
| Palavras no conteúdo (média)             | 483                                                    | 411                                        | 411                                                |
| Lighthouse celular, home (a11y/BP/SEO)   | 100/100/100                                            | 96/100/100                                 | 96/100/100 (\*)                                    |
| LCP celular (4G, CPU 4x), CLS            | 1,03 s, 0                                              | 0,96 s, 0                                  | —                                                  |
| CSS da home (sem compressão)             | 119 kB                                                 | 298 kB                                     | 298 kB                                             |

(\*) A falha que resta é de contraste em títulos durante a animação de entrada (o título começa claro e escurece ao aparecer); o Lighthouse fotografa no meio da animação. A outra falha da migração (nome acessível dos cartões de tratamento) foi corrigida.

O que a migração preservou: título, descrição, canonical, sitemap, robots, `llms.txt` (idêntico), FAQPage, BreadcrumbList, MedicalWebPage, Dentist e Person. O que ela piorou: H1 sem palavra-chave na home e em páginas de apoio, a página de alcance encolhida, menos CTAs dentro do conteúdo e menos texto em tratamentos (-13%), dúvidas (-14%), medo de dentista, primeira consulta, sobre, valores, urgência e contato.

Corrigido aqui: H1 da home (a linha de destaque virou o H1; a frase grande continua igual), H1 de /medo-de-dentista, a página /dentista-particular-sao-paulo (H1, resumo citável, regiões, tratamentos, leituras e data de atualização), "consultório de referência" (termo vetado) trocado, os `aria-label` dos cartões que escondiam o subtítulo visível e a frase de alcance no bloco de localização (home, contato, sobre, tratamentos e alcance).

Implante: a Dra. Ana informou em 13/12/2026 que não faz o tratamento completo. Detalhes e redirecionamentos no registro de aprovação (seção "Correção de 13/12/2026: implante fora do site").

## 9. Conteúdo e CTAs de volta no visual novo (13/12/2026)

Medição na mesma máquina, todas as URLs do sitemap (163):

| Medida                                   | Antes (a9a7f6f) | Migração (8b2ae29) | Agora                                            |
| ---------------------------------------- | --------------- | ------------------ | ------------------------------------------------ |
| CTAs no conteúdo (média por página)      | 5,1             | 2,3                | 6,0                                              |
| Palavras no conteúdo (média)             | 483             | 411                | 490                                              |
| Palavras nas dúvidas (média)             | 419             | 359                | 435                                              |
| Palavras nos tratamentos (média)         | 1.051           | 912                | 958                                              |
| Páginas com "todas as regiões" de SP     | 90%             | 89%                | 98%                                              |
| Links internos no conteúdo (média)       | 12              | 12,8               | 14,9                                             |
| Páginas com menos de 300 palavras        | 0               | 2                  | 0                                                |
| Lighthouse celular (a11y/BP/SEO/agentes) | 100 em tudo     | 96/100/100/100     | 100 em tudo (home, SP, dúvida, tratamento, medo) |
| LCP celular (4G, CPU 4x), CLS            | 1,03 s, 0       | 0,96 s, 0          | 0,86 s, 0                                        |

O que voltou, com os textos que já estavam publicados antes da migração (nenhum fato novo):

- Páginas de apoio: sentimentos, cuidado humanizado e "o primeiro passo é só uma conversa" (medo de dentista); perguntas práticas e "você não precisa chegar com tudo decidido" (primeira consulta); os quatro princípios e "orçamento só depois da avaliação" (valores); o passo a passo da urgência; "uma vocação para cuidar das pessoas" e a lista de tratamentos (sobre); como agendar, com o alcance em SP (contato). Cada uma ganhou "Leia também" com dúvidas do assunto e a linha de autoria.
- Dúvidas: o convite "Quer entender o seu caso?" com atendimento particular, alcance e WhatsApp, e o bloco de agendamento no fim.
- Tratamentos: a introdução original do tratamento e a frase de alcance no bloco "Onde".
- Bloco de agendamento de todas as páginas: "atendimento particular, sem convênios, para pacientes de todas as regiões de São Paulo" e o telefone.
- Acessibilidade: a frase grande da abertura voltou ao marfim (ao virar `div`, herdava a cor escura da classe global `.display`), e as revelações por rolagem não esmaecem mais o texto (o recorte e o deslize continuam), o que zera o aviso de contraste.

Fica para depois: reduzir o CSS (298 kB sem compressão; há regras do bloco 3D do implante sem uso).

## 10. AEO, llms.txt e painéis de busca (13/12/2026)

- **`/llms-full.txt` (novo):** os 7 tratamentos e as 142 respostas aprovadas na íntegra, com a resposta direta, a data de revisão e as fontes públicas. É gerado das mesmas fontes das páginas (sem texto novo), fica fora do sitemap e é linkado no `/llms.txt`. Teste: `src/lib/llms-full.test.ts`.
- **`/llms.txt`:** os 165 links abrem (WhatsApp e Lattes redirecionam, como esperado), os fatos batem com o site (particular, todas as regiões, sem domicílio, sem implante) e não há termo vetado. Ganhou "Termos de uso" e "Conteúdo completo".
- **Leitura em voz alta (`speakable`):** todo MedicalWebPage aponta o título e o primeiro parágrafo; nas dúvidas, o título e a resposta direta.
- **Datas:** `CONTENT_UPDATED` passou a 2026-12-13, porque o texto das páginas de apoio e dos tratamentos mudou hoje. A data visível ("Atualizado em") e o `lastmod` do sitemap andam juntos.
- **Google Search Console** (propriedade `https://www.draanabeatrizodonto.com.br/`): sitemap processado em 12/12 com 170 páginas; desempenho e indexação ainda "processando" (propriedade nova); 16 URLs em HTTPS sem erro; nenhum problema de melhoria.
- **Bing Webmaster:** sitemap lido em 13/12 com sucesso, 170 URLs, sem erros nem avisos; relatórios em processamento (até 48 h). Os dois vão reler o sitemap atual (163 URLs, sem o implante); o IndexNow avisou o Bing das 163.
- **Limite do AEO:** 34 das 142 respostas citam fonte externa com link; 85 têm a fonte "a definir na revisão". Incluir fonte muda o texto aprovado, então depende da aprovação da Dra. Ana na central.
