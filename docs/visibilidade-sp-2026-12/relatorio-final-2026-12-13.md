# Relatório final: SEO, AEO, GEO, performance e conversão (13/12/2026)

Site: https://www.draanabeatrizodonto.com.br · Dra. Ana Beatriz Lemos Souza, cirurgiã-dentista, CRO-SP 177801 · Consultório fixo na Vila Bruna (Freguesia do Ó, zona norte de SP), com pacientes de todas as regiões da cidade.

Este relatório fecha o "hyper mega prompt" de 13/12/2026. O trabalho foi feito em rodadas no mesmo dia; os detalhes de cada uma estão em `docs/auditoria-seo-aeo-geo-2026-12-13.md` (seções 1 a 10) e `docs/visibilidade-sp-2026-12/registro_aprovacao_2026-12-12.md`.

## A. Diagnóstico inicial

- **Rotas:** 174 no sitemap antes; 163 hoje (saíram 10 dúvidas e a página de implante, todas com redirecionamento 308).
- **Problemas críticos encontrados:**
  - a migração do visual (8b2ae29) tirou a palavra-chave do H1 da home e de páginas de apoio, encolheu a página de São Paulo (1.159 → 513 palavras) e cortou CTAs (5,1 → 2,3 por página);
  - o implante aparecia como tratamento, mas a Dra. Ana não faz implantes;
  - a frase grande da abertura tinha baixo contraste no celular.
- **SEO:** datas do sitemap velhas (13/11 em páginas alteradas hoje); descriptions de tratamento sem "particular".
- **AEO:** 108 de 142 respostas sem fonte externa com link.
- **GEO:** entidade consistente, mas sem `llms-full.txt` e sem presença externa verificada.
- **Performance:** boa já antes (LCP 1,03 s em teste local com 4G e CPU 4x); CSS pesado (298 kB).

## B. Alterações realizadas (commits na `main`)

| Commit  | O que mudou                                                                                                                       |
| ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 358282f | Implante fora do site; H1 da home, de medo de dentista e da página de SP; alcance no bloco de localização; nomes acessíveis.      |
| f144547 | Texto e CTAs de volta no visual novo (páginas de apoio, tratamentos, dúvidas); contraste das animações; Lighthouse 100.           |
| 82a0b96 | `/llms-full.txt`, `speakable`, `CONTENT_UPDATED` = 13/12.                                                                         |
| 3babbe7 | Lista de fontes sugeridas para aprovação.                                                                                         |
| 15f05c8 | Fontes aprovadas em 63 respostas (83 citações), com títulos legíveis.                                                             |
| esta    | Sem menção a implante em nenhuma resposta; CSS do 3D do implante removido; titles e descriptions; Pixel fora de páginas de saúde. |

Arquivos desta última rodada: `faq_respostas_250_plus.csv` e `duvidas-publicadas.json` (FAQ-196 e FAQ-274 sem a menção a implante, a pedido da Dra. Ana), `experience.css` (65 regras do modelo 3D do implante, cerca de 11 kB), `treatments.ts` (descriptions), `sobre/page.tsx` e `medo-de-dentista/page.tsx` (titles), `tratamentos/page.tsx` (description), `analytics.tsx` (Pixel), `analytics.ts` e `cta.tsx` (comentários), `DESIGN.md`, testes.

## C. SEO

- **Titles:** todos únicos e com até 60 caracteres (checagem `check-site`). Novos nesta rodada: "Dra. Ana Beatriz Lemos Souza | Cirurgiã-dentista em SP" (Sobre) e "Dentista para quem tem medo, em São Paulo | Dra. Ana Beatriz".
- **Descriptions:** todas únicas, de 70 a 155 caracteres; as de tratamento agora dizem "particular" e "SP".
- **Canonicals:** 163 de 163 corretos; o domínio sem "www" e o `http` redirecionam com 308 para o endereço oficial.
- **Sitemap:** 163 URLs canônicas e indexáveis, sem redirecionadas; `lastmod` igual à data visível de cada página.
- **Robots:** libera tudo, menos `/admin` e `/api`; os robôs de busca e de IA estão liberados de forma explícita.
- **Dados estruturados:** validados nas 164 páginas geradas contra o vocabulário oficial do schema.org (versão atual) e contra os campos exigidos pelo Google. Resultado: nenhum tipo ou propriedade desconhecida, nenhuma propriedade fora do domínio, nenhuma referência `@id` quebrada. Tipos: Dentist (com endereço, telefone e coordenadas), Person, WebSite, MedicalWebPage com `speakable`, Article (com `citation` nas dúvidas com fonte), FAQPage (só com perguntas visíveis), BreadcrumbList, VideoObject, CollectionPage e ItemList. Não há avaliação nem nota fictícia (sem `AggregateRating`).
- **Correções de indexação:** 11 URLs retiradas com 308 para páginas equivalentes; nenhuma URL publicada é origem de redirecionamento (teste).

## D. AEO

- **142 respostas** com pergunta no H1, resposta direta no topo, explicação por tópicos, linha de revisão com nome, CRO e data, convite para avaliação e perguntas relacionadas.
- **Referências:** 97 de 142 citam fonte externa com link (eram 34). As 83 citações novas foram abertas e conferidas, com o trecho que sustenta a resposta, e aprovadas pela Dra. Ana em 13/12. A Portaria 453/1998, revogada, não foi usada.
- **Autoria e revisão:** visível em todas as páginas de conteúdo e no dado estruturado (`reviewedBy`, `lastReviewed`, `dateModified`).
- **Duplicações:** nenhuma pergunta repetida entre páginas (o build recusa FAQ repetida).
- **Para IAs:** `/llms.txt` (índice) e `/llms-full.txt` (os tratamentos e as 142 respostas na íntegra, com fontes).
- **Pendente:** 14 respostas clínicas sem fonte confiável encontrada (a lista diz quais). As outras 8 sem fonte só descrevem o consultório.

## E. GEO

- **Entidade:** nome, profissão, CRO, endereço, telefone e site iguais no HTML, no JSON-LD (Dentist e Person), no `llms.txt` e no rodapé. A página Sobre mostra formação e link do Lattes. Nenhuma especialidade é declarada.
- **Consistência geográfica:** um único endereço físico (Vila Bruna); a página `/dentista-particular-sao-paulo` explica que pacientes de todas as regiões são atendidos e que também há atendimento em consultórios de outras regiões, sem listar endereços e sem domicílio. Nenhuma página por bairro e nenhuma unidade fictícia.
- **Robôs:** testados com o user-agent de Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot e PerplexityBot. Todos recebem 200 com o H1 no HTML.
- **Autoridade externa:** não trabalhada (depende de contas e de terceiros; ver H).

## F. Performance (medida)

| Onde                                            | Celular                                             | Computador                 |
| ----------------------------------------------- | --------------------------------------------------- | -------------------------- |
| PageSpeed Insights, home, no ar                 | Desempenho 99, A11y 100, BP 100, SEO 100            | Desempenho 100, demais 100 |
| Métricas do PSI (celular)                       | FCP 1,2 s · LCP 1,7 s · TBT 0 ms · CLS 0 · SI 2,9 s | CLS 0,002, FCP 0,3 s       |
| Teste local, 4G e CPU 4x (LCP)                  | antes 1,03 s → agora 0,86 s                         | n/a                        |
| Lighthouse (home, SP, dúvida, tratamento, medo) | 100 em a11y, BP, SEO e navegação por agentes        | n/a                        |

O único ponto abaixo de 100 é o Speed Index de 2,9 s no celular, que vem das animações da abertura. O CSS da home caiu de 298 para cerca de 287 kB com a remoção do 3D do implante.

## G. Testes

- **Aprovados:** formatação, lint, tipos, 208 testes automatizados (inclui hash do conteúdo aprovado, redirecionamentos, fontes, `llms-full.txt`, Pixel fora de páginas de saúde, nenhuma resposta sobre implante), build, `check-site` (165 páginas: título, descrição, H1 único, `alt`, canonical, links internos, sitemap, robots, `llms.txt`, termos vetados, orçamento de JS), auditoria das 163 URLs, validação de JSON-LD, Lighthouse e PageSpeed.
- **Pendentes:** Firefox e Safari reais (o ambiente só tem Chromium), aparelho celular físico, Rich Results Test e validator.schema.org pela interface (o Google pediu verificação anti-robô, que não é resolvida por automação; a validação foi feita localmente contra o vocabulário oficial).

## H. Pendências externas

| Plataforma              | Situação em 13/12/2026                                                                         | O que falta                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Google Search Console   | Propriedade verificada; sitemap reenviado e processado (163 páginas); relatórios "processando" | Acompanhar cobertura e consultas em alguns dias                                               |
| Bing Webmaster          | Sitemap lido com sucesso; IndexNow com todas as URLs                                           | Acompanhar relatórios (até 48 h)                                                              |
| Google Business Profile | Não verificado por esta equipe                                                                 | Resolver D-15 (consultório próprio ou clínica no mesmo endereço) e seguir o kit do apêndice C |
| GA4, GTM, Meta Pixel    | Nenhum configurado no ar (variáveis vazias)                                                    | Definir se haverá medição; o código já respeita consentimento e LGPD                          |
| Horários de atendimento | Não informados (`siteConfig.hours` vazio)                                                      | Confirmar com a Dra. Ana para o site, o JSON-LD e o Perfil do Google                          |
| Central editorial       | Não ativa (falta rodar `supabase/editorial.sql` e configurar a senha da revisora)              | Ativar; até lá, aprovações pela conversa, com registro                                        |
| Respostas em revisão    | FAQ-318, FAQ-119 e FAQ-161 (versão 2) fora do ar, com redirecionamento                         | Aprovação da Dra. Ana                                                                         |

## I. Notas

| Frente         | No site (o que o código controla) | Contando o que está fora do site | Critério e motivo                                                                                                    |
| -------------- | --------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| SEO técnico    | 10                                | 10                               | 163 URLs 200, canonicals, sitemap com datas reais, robots, redirecionamentos, JSON-LD válido, PSI SEO 100            |
| SEO on-page    | 10                                | 10                               | H1 único com intenção de busca, titles e descriptions únicos, texto e links internos acima de antes da migração      |
| SEO local      | 10                                | 6                                | Site com NAP e coordenadas consistentes; sem Perfil do Google gerenciado, sem avaliações e sem horários publicados   |
| AEO            | 9,5                               | 9,5                              | Estrutura completa e 68% com fonte; 14 respostas clínicas ainda sem fonte confiável                                  |
| GEO            | 10                                | 8                                | Entidade e acesso de robôs completos; falta autoridade externa (perfil Google, diretórios, menções legítimas)        |
| Performance    | 10                                | 10                               | PSI 99 no celular e 100 no computador; Core Web Vitals de laboratório dentro da meta                                 |
| Acessibilidade | 10                                | 10                               | Lighthouse 100 nas páginas-modelo; contraste das animações corrigido                                                 |
| Conversão      | 10                                | 8                                | CTAs de WhatsApp, telefone e agendamento em todas as páginas (6 por página); sem medição ativa para provar conversão |
| LGPD           | 10                                | 10                               | Consentimento antes de medir, nenhum dado pessoal ou de saúde nos eventos, Pixel fora das páginas de saúde           |

Nenhuma nota garante posição no Google nem citação por IA.

---

## Apêndice A. Mapa de palavras-chave por página (sem canibalização)

| Página                                     | Busca principal                               | Secundárias                                                                                 |
| ------------------------------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `/`                                        | dentista particular freguesia do ó            | dentista vila bruna, dentista zona norte são paulo, consultório odontológico freguesia do ó |
| `/dentista-particular-sao-paulo`           | dentista particular são paulo                 | atendimento odontológico particular são paulo, dentista que atende particular, perto de mim |
| `/primeira-consulta`                       | como funciona a primeira consulta no dentista | avaliação odontológica particular, o que levar na consulta                                  |
| `/valores`                                 | quanto custa consulta odontológica particular | orçamento dentista, dentista sem convênio                                                   |
| `/medo-de-dentista`                        | dentista para quem tem medo                   | como perder o medo de dentista, ansiedade no dentista                                       |
| `/urgencia-odontologica`                   | dentista urgência zona norte                  | dor de dente o que fazer, dente quebrado                                                    |
| `/sobre`                                   | dra. ana beatriz lemos souza                  | cirurgiã-dentista cro-sp 177801                                                             |
| `/contato`                                 | contato dentista freguesia do ó               | endereço, telefone, como chegar                                                             |
| `/tratamentos/avaliacao-odontologica`      | avaliação odontológica freguesia do ó         | check-up odontológico, consulta de avaliação                                                |
| `/tratamentos/limpeza-dental`              | limpeza dental freguesia do ó                 | profilaxia dental, onde fazer limpeza dental em são paulo                                   |
| `/tratamentos/clareamento-dental`          | clareamento dental freguesia do ó             | onde fazer clareamento dental em são paulo, clareamento caseiro com moldeira                |
| `/tratamentos/restauracoes`                | restauração dentária freguesia do ó           | restauração de resina, dente quebrado                                                       |
| `/tratamentos/prevencao`                   | dentista preventivo freguesia do ó            | consulta de rotina, cuidados preventivos                                                    |
| `/tratamentos/cirurgia-oral`               | extração de siso zona norte                   | extração de dente, cirurgia oral                                                            |
| `/tratamentos/cirurgia-buco-maxilo-facial` | dente incluso                                 | siso incluso, dente retido                                                                  |
| `/duvidas/*`                               | a pergunta exata de cada página               | variações naturais da mesma pergunta                                                        |

## Apêndice B. Acompanhamento em IAs (método, sem resultados simulados)

- **Plataformas:** ChatGPT (com busca), Gemini, Perplexity, Google (Visão geral de IA) e Copilot do Bing.
- **Frequência:** uma vez por mês, em sessão anônima ou conta neutra, sempre com as mesmas perguntas.
- **Perguntas-base:** as 10 do prompt (Freguesia do Ó, Vila Bruna, toda SP, limpeza, clareamento, medo, avaliação, siso na zona norte, primeira consulta com a Dra. Ana, atendimento particular em SP), mais uma por tratamento e as 10 dúvidas mais buscadas.
- **Registro** (planilha, uma linha por pergunta e plataforma): data · plataforma · pergunta · a Dra. Ana foi mencionada (sim/não) · o domínio foi citado (sim/não) · URL citada · concorrentes citados · a informação estava correta (sim/não e o que estava errado) · print ou link da conversa.
- **Regra:** só registrar o que foi visto. Nenhuma linha é preenchida por estimativa. Primeira medição: ainda não feita.

## Apêndice C. Kit do Perfil da Empresa no Google (preencher só depois da D-15)

- **Antes de tudo:** confirmar com a Dra. Ana se o consultório da R. Rio Verde, 1029 é próprio ou de uma clínica com outros profissionais (o mesmo endereço aparece ligado a uma clínica em outra fonte). A resposta define se o perfil é dela como profissional ou se ela entra no perfil da clínica.
- **Nome:** o nome real usado no consultório, sem palavra-chave extra (a política do Google proíbe incluir "dentista particular" no nome).
- **Categoria principal:** Dentista. Secundárias só se forem verdade.
- **Endereço:** R. Rio Verde, 1029, Vila Bruna, São Paulo - SP, 02934-201. Sem área de atendimento (os pacientes vão ao consultório). Os consultórios de outras regiões não entram como endereço.
- **Telefone e site:** (11) 93922-2289 · https://www.draanabeatrizodonto.com.br
- **Horários:** os reais, depois de confirmados.
- **Descrição (até 750 caracteres, só fatos confirmados):** "Cirurgiã-dentista (CRO-SP 177801) com atendimento particular, sem convênios, no consultório da Vila Bruna, região da Freguesia do Ó, zona norte de São Paulo. Recebe pacientes de todas as regiões da cidade. A primeira consulta é uma avaliação completa: conversa, exame clínico, diagnóstico explicado e plano de cuidado, sem pressão para decidir na hora. Tratamentos: avaliação odontológica, limpeza dental, clareamento, restaurações, prevenção, extração de siso e cirurgia oral e remoção de dentes inclusos. Atendimento acolhedor para quem tem medo de dentista. Agendamento pelo WhatsApp ou pelo site."
- **Serviços:** os 7 tratamentos do site, com o mesmo nome. Sem implante.
- **Fotos:** reais (fachada, consultório, a Dra. Ana), sem imagem gerada por IA e sem foto de paciente sem autorização escrita.
- **Avaliações (processo ético):** pedir depois da consulta, para todos, com o link do perfil; nunca oferecer desconto ou brinde; não pedir para familiares; responder a todas com educação e sem dado de saúde do paciente.
- **Perguntas e respostas:** usar as mesmas respostas aprovadas do site (convênio, primeira consulta, orçamento, toda SP, domicílio).
