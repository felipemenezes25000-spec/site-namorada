# Roteiro de 90 dias: cidade de São Paulo (seção 35)

Início previsto: depois da autorização de deploy desta branch. Nenhuma rotina automática foi configurada. Datas em dias corridos a partir da publicação (D0).

| Janela  | Região / foco  | Tratamento / conteúdo                                                                                                 | Plataforma        | Depende de                                             | Indicador                                                              |
| ------- | -------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------ | ---------------------------------------------------------------------- |
| D0      | Todas          | Publicar a branch (central editorial e painel); rodar `supabase/editorial.sql`; importar os 316 rascunhos             | Site              | Autorização de deploy; Supabase; variáveis da revisora | Central funcionando; 316 itens na fila                                 |
| D1–D7   | Norte (P1)     | Dra. Ana confirma pendências D-01 a D-08 (duração, escopo, urgência, horário)                                         | —                 | Dra. Ana                                               | Fatos confirmados na central                                           |
| D1–D14  | Todas          | Linha de base: amostra mensal de 60 perguntas em Google (AI Overviews e Modo IA), ChatGPT Search, Gemini e Perplexity | IAs e Google      | Contas neutras; quem executa                           | `ai_runs.csv` e `google_serp_benchmark.csv` com a 1ª rodada            |
| D8–D30  | Municipal      | Lote 1: 20 páginas `/duvidas` de maior intenção (siso, implante, clareamento, primeira consulta, medo)                | Site → Google/IAs | Revisão clínica e editorial                            | 20 aprovadas e publicadas; indexadas (Search Console)                  |
| D15–D30 | Norte          | Perfil da Empresa no Google, se elegível; correção de menções a Bela Vista                                            | Google Maps       | D-15 (relação com a JP); acesso                        | Perfil verificado; dados iguais ao site                                |
| D31–D60 | Municipal      | Lotes 2 e 3: +40 páginas `/duvidas` (cuidados do dia a dia, restaurações, limpeza, urgência)                          | Site              | Revisão                                                | 60 publicadas no total                                                 |
| D31–D60 | Norte + Centro | Página municipal ("pacientes de toda São Paulo") com trajetos medidos                                                 | Site              | Trajetos medidos (método em `distritos_sp.csv`)        | Página aprovada                                                        |
| D31–D60 | Todas          | Autoridade: Lattes atualizado, LinkedIn, 1 pauta educativa local                                                      | Fontes externas   | Dra. Ana                                               | URLs com evidência (plano de autoridade)                               |
| D45     | Todas          | 2ª rodada da amostra mensal (mesmas 60 perguntas)                                                                     | IAs e Google      | —                                                      | Comparação com a linha de base (sem leitura de tendência com 2 pontos) |
| D61–D90 | Municipal      | Lotes 4 a 6: até 150 páginas no total, conforme a capacidade de revisão                                               | Site              | Revisão                                                | Páginas publicadas; consultas sem marca no Search Console              |
| D75–D90 | Todas          | Rodada completa do banco (320 perguntas) nas plataformas acessíveis                                                   | IAs e Google      | Tempo de execução (~3.800 execuções)                   | Métricas da seção 26.3 por região e tema                               |
| D90     | Todas          | Revisão: o que funcionou, o que não funcionou, próximo trimestre                                                      | —                 | Dados das três rodadas                                 | Relatório com fonte, período e cobertura                               |

## Regras do roteiro

- Publicação em lotes de 10 a 20 por semana, nunca as 150 de uma vez.
- Uma mudança de cada vez quando possível, para saber o que teve efeito.
- Sem metas numéricas de visibilidade até existir linha de base.
- Pautas de artigos: `conteudos_gerados/pautas_90_dias.md` (16 ideias para revisão).
