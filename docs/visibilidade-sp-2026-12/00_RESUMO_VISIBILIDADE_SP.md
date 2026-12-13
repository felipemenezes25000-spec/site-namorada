# 00. Resumo: visibilidade em toda a cidade de São Paulo (seções 25 a 36)

Data: 12/12/2026 · Branch local: `visibilidade-sp-2026-12` (a partir de `main` 7fbd86d, versão 2.0.0) · Sem push, sem deploy, sem ação externa.

As seções 1 a 24 do briefing (redesenho, SEO técnico, AEO, GEO, CRO, privacidade) foram entregues na versão 2.0.0 (`docs/redesign-seo-2026-12/`). Esta rodada cobre o que o briefing acrescentou: a cidade inteira, todas as IAs, Google como prioridade, 250+ perguntas (o pedido subiu para **300+**), 100+ concorrentes, a fábrica editorial com a revisão da Dra. Ana (com **150 rotas** novas) e o painel.

## Fato confirmado nesta rodada

A Dra. Ana trabalha fixo no consultório da Vila Bruna (Zona Norte) e **atende pacientes de qualquer região de São Paulo**. Isso foi confirmado pela equipe em 12/12/2026 e entrou no site: seção de localização da home, "Como chegar" de `/contato`, `llms.txt` e `areaServed` (cidade de São Paulo) no JSON-LD. Continua sem existir outra unidade, e nenhuma página afirma presença física em outros bairros.

## Entregas

| Frente                                                                                                                                                                                                     | Situação                                    | Onde                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 96 distritos oficiais com subprefeitura, região e área (tabela SMUL 2023, conferida)                                                                                                                       | Concluído                                   | `distritos_sp.csv`, `arquitetura_municipal.md`                                                                                                                       |
| Banco de **320 perguntas** (301 sem marca, 14 geográficas por região, 12 de controle fora do escopo)                                                                                                       | Concluído                                   | `ai_benchmark_250.csv`, `protocolo_benchmark_ia_google.md`                                                                                                           |
| Registro de 12 plataformas de busca/IA; modelos de registro do Google e das execuções                                                                                                                      | Concluído (execução bloqueada por acesso)   | `platform_registry.csv`, `google_serp_benchmark.csv`, `ai_runs.csv`                                                                                                  |
| **148 concorrentes** verificados no site de cada um (Norte 28, Sul 35, Leste 28, Oeste 33, Centro 24), 30 aprofundados                                                                                     | Concluído                                   | `concorrentes_sp_100_plus.csv`, `benchmark_top30_sp.md`, `metodologia_concorrentes.md`                                                                               |
| **316 respostas** completas em rascunho (150 marcadas como página própria), nenhuma aprovada                                                                                                               | Preparado — aguardando revisão da Dra. Ana  | `faq_respostas_250_plus.csv`, `conteudos_gerados/`                                                                                                                   |
| **150 rotas `/duvidas/<slug>`** + índice `/duvidas`, geradas só de rascunhos aprovados (build falha se faltar aprovação ou se o texto mudar depois dela)                                                   | Implementado — aguardando aprovações        | `src/app/(site)/duvidas/`, `src/lib/duvidas.ts`, `src/content/duvidas-publicadas.json`                                                                               |
| Central editorial: fila, filtros, prévia da página, comparação de versões, comentários por trecho, aprovação editorial e clínica separadas (só a revisora), trilha de auditoria só de inclusão, exportação | Implementado — aguardando ativação do banco | `/admin/conteudo`, `supabase/editorial.sql`, `editorial_approval_workflow.md`                                                                                        |
| Painel de visibilidade (Google, IAs, concorrência, conteúdo, leads agregados, qualidade técnica) com estado de cada dado                                                                                   | Implementado e testado                      | `/admin/visibilidade`, `src/lib/visibilidade.ts`                                                                                                                     |
| Identidade e desambiguação, autoridade e PR, participação nas respostas, scorecard, roteiro de 90 dias                                                                                                     | Concluído (documentos)                      | `identidade_digital_desambiguacao.md`, `plano_autoridade_digital_pr.md`, `share_of_voice_report.md`, `scorecard_metas_limites.md`, `municipal_growth_roadmap_90d.md` |

## Por que as 150 rotas não estão no ar

Estão no código, testadas e com prévia na central, mas o site só gera uma página `/duvidas` quando a Dra. Ana aprova o texto: revisão clínica e editorial registradas, com hash da versão aprovada. Publicar 150 páginas de saúde escritas por IA sem revisão iria contra o próprio briefing (seções 30.6 e 30.7), contra as regras do CFO e contra o que o Google trata como conteúdo em escala. Ritmo recomendado depois da aprovação: 10 a 20 por semana.

## Verificação

- `npm run verify` completo passou: formatação, lint, CSS, tipos, 178 testes, build e `check-site` (21 páginas, 0 problemas). Depois disso entrou o teste que lê o CSV real; a suíte rodou de novo com 179 testes, todos passando, além de formatação, lint e tipos. Detalhes em `PR_VISIBILIDADE_SP.md`.
- Teste das 150 rotas: com as 150 páginas marcadas como aprovadas por uma revisora fictícia de teste (só localmente, depois desfeito), o build gerou 183 páginas estáticas e o `check-site` passou nas 172 páginas verificadas (título, descrição, H1 único, termos proibidos, JSON-LD, links e sitemap com 170 URLs).
- Navegador (servidor local): página de dúvida e índice no computador e no celular (375 px, sem rolagem lateral), central editorial em modo de demonstração (contagem por estado, prévia, botões por papel) e painel de visibilidade.
- Concorrentes: amostra de 5 fichas sorteadas conferida nos sites (5 de 5) e o `llms.txt` dos 39 domínios com status 200 conferido pelo tipo de conteúdo (37 reais; 2 corrigidos).

## O que não foi medido

Nenhuma resposta de IA nem resultado do Google foi coletado: faltam sessões neutras autorizadas e o acesso ao Search Console. A central editorial não foi testada contra um Supabase real (as regras e a gravação estão cobertas por testes de unidade; o SQL não foi executado). Notas de avaliação dos concorrentes não foram coletadas. Trajetos e população por distrito não foram medidos.

## Decisões pendentes (lista curta)

1. Autorizar o deploy da branch e ativar a central (rodar `supabase/editorial.sql` e configurar `REVISORA_PASSWORD`, `REVISORA_NOME` e `REVISORA_REGISTRO`).
2. A Dra. Ana revisar os rascunhos, começando pelos 20 de maior intenção.
3. Contas neutras e um responsável pelo benchmark mensal; acesso ao Search Console.
4. Relação com a JP Clínica (D-15) antes de qualquer Perfil da Empresa no Google.
5. Confirmar se existe atendimento fora do consultório (domicílio ou outro endereço). Até lá, o site não afirma isso.

Detalhes: `aprovacoes_e_bloqueios_sp.md` e `BACKLOG.csv`.
