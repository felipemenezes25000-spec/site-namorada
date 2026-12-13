# PR: visibilidade municipal, benchmark em IAs e Google, central editorial e 150 rotas /duvidas

Branch: `visibilidade-sp-2026-12` (base `main` 7fbd86d, versão 2.0.0) · Estado: merge na `main` e deploy autorizados pela equipe em 12/12/2026; inclui as 150 páginas aprovadas.

## O que muda no site público

- **Alcance confirmado:** a seção de localização da home e o "Como chegar" de `/contato` passam a dizer que o consultório da Vila Bruna recebe pacientes de todas as regiões da cidade. O `llms.txt` ganha a linha "Alcance" e o JSON-LD `Dentist.areaServed` inclui a cidade de São Paulo. Fonte única: `alcance` em `src/lib/site-config.ts`.
- **Rotas `/duvidas` e `/duvidas/<slug>`:** 150 páginas aprovadas pela Dra. Ana (registro em `registro_aprovacao_2026-12-12.md`), mais o índice. Cada página só aparece quando a Dra. Ana aprova o texto na central, e o build recusa entrada sem aprovação ou com texto diferente do aprovado (hash). Sitemap e `llms.txt` incluem só as aprovadas.
- Nenhuma afirmação clínica ou comercial nova no ar.

## O que muda no painel (/admin)

- **Papéis:** `equipe` (`ADMIN_PASSWORD`) e `revisora` (`REVISORA_PASSWORD`, com `REVISORA_NOME` e `REVISORA_REGISTRO`). A sessão guarda o papel assinado. Só a revisora aprova. Sessões antigas precisam entrar de novo, porque o formato do token mudou.
- **`/admin/conteudo`:** fila com contagem por estado e filtros (estado, tipo, tema, serviço, região, risco, busca), importação idempotente do CSV, exportação em CSV e download do JSON de páginas liberadas. O detalhe de cada item tem prévia da página, texto completo com hash, comparação entre versões, pontos a conferir, comentários por trecho, botões de decisão por papel e histórico. Sem Supabase e fora de produção, roda em modo de demonstração somente leitura.
- **`/admin/visibilidade`:** Google (quatro superfícies), IAs por plataforma (métricas da seção 26.3), concorrência, conteúdo editorial, leads agregados (só contagem por estado) e qualidade técnica. Toda métrica mostra numerador, denominador e estado.
- **Banco:** `supabase/editorial.sql` (tabelas com RLS e sem políticas; versões, eventos e comentários só aceitam inclusão; transições numa transação com conferência da versão esperada; funções restritas à service role).

## Dados e documentos

`docs/visibilidade-sp-2026-12/`: 96 distritos, banco de 320 perguntas, 12 plataformas, modelos do Google e das execuções, 148 concorrentes (30 aprofundados) com metodologia, distribuição e matriz de oportunidades, 316 respostas em rascunho (150 com página), 5 rascunhos editoriais, fluxo de aprovação, relatórios (Google, participação, scorecard), plano de autoridade, identidade, arquitetura municipal, roteiro de 90 dias, aprovações e backlog. Geradores reprodutíveis em `scripts/visibilidade/`.

## Verificação

| Comando / teste                                                            | Resultado                                                                                                                                                             |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run verify` (formatação, lint, CSS, tipos, testes, build, check-site) | Passou com as 150 páginas aprovadas: 181 testes, 183 páginas estáticas, check-site em 172 páginas sem problema; maior JS inicial 191 kB gzip (orçamento 200)          |
| `npx vitest run`                                                           | 22 arquivos, 179 testes, todos passando (inclui 15 de regra editorial, 7 de páginas publicadas, 6 do CSV real, 6 de métricas, 5 de papéis)                            |
| 150 rotas com aprovação fictícia (só local, desfeito)                      | Build com 183 páginas estáticas; check-site 172 páginas, 0 problemas; sitemap com 170 URLs                                                                            |
| Navegador local                                                            | `/duvidas` e uma página de dúvida no computador e no celular (375 px, sem rolagem lateral); central em demonstração; painel; home e `/contato` com o texto de alcance |

Não testado: gravação contra um Supabase real (o SQL não foi executado), sessão em produção, medições externas (IAs, Google, Search Console).

## Riscos e como reverter

- **Risco baixo no site público:** duas frases novas e uma área atendida no schema. As rotas `/duvidas` não geram nada sem aprovação.
- **Login do painel:** todos precisam entrar de novo depois do deploy (formato novo do token).
- **Reverter:** `git revert` dos commits desta branch, ou redeploy do commit anterior na Vercel. As tabelas editoriais podem ficar no banco sem afetar o site.

## Para publicar (quando autorizado)

1. Revisar o diff e fazer merge na `main` (a Vercel publica a `main`).
2. Rodar `supabase/editorial.sql` no Supabase e configurar as três variáveis `REVISORA_*` na Vercel.
3. Entrar em `/admin/conteudo` e importar os rascunhos.
4. Seguir `editorial_approval_workflow.md` para aprovar e publicar as dúvidas em lotes.
