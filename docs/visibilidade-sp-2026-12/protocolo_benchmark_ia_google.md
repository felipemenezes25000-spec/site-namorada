# Protocolo do benchmark de 320 perguntas no Google e nas IAs (seções 26, 27 e 28)

Versão do banco: v1 (12/12/2026) · Complementa `docs/redesign-seo-2026-12/06_PROTOCOLO_MEDICAO_IA.md`, que valia para 53 perguntas, e o substitui no tamanho da amostra.

## 1. Estado

| Item                                              | Situação                                                                                                        |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Banco de perguntas (`ai_benchmark_250.csv`)       | **Concluído**: 320 perguntas únicas, 301 sem marca, 14 geográficas por região, 12 de controle fora do escopo    |
| Registro de plataformas (`platform_registry.csv`) | **Concluído**: 12 plataformas; disponibilidade conferida em documentação só para Modo IA e Meta AI nesta rodada |
| Modelo do Google (`google_serp_benchmark.csv`)    | **Preparado**: 320 linhas, todas `NOT_TESTED`                                                                   |
| Registro de execuções (`ai_runs.csv`)             | **Preparado**: cabeçalho; nenhuma execução                                                                      |
| Rodada de linha de base                           | **Bloqueado por acesso**: falta sessão neutra autorizada em cada plataforma (ver seção 5)                       |

Nenhum número de visibilidade foi produzido. Falha, falta de acesso ou plataforma indisponível nunca contam como "não recomendou".

## 2. Banco de perguntas

| Tema (`cluster`)        | Perguntas | Observação                                                                                  |
| ----------------------- | --------: | ------------------------------------------------------------------------------------------- |
| descoberta_municipal    |        45 | Dentista particular na cidade, sem bairro                                                   |
| geografica              |        70 | 14 por região; Norte com os distritos de proximidade                                        |
| tratamento              |        75 | Só tratamentos publicados; perguntas de canal, enxerto e biópsia marcadas como a confirmar  |
| primeira_consulta       |        30 | Consulta, orçamento e agendamento                                                           |
| medo                    |        22 | Inclui sedação (não oferecida): elegibilidade "não pertinente"                              |
| urgencia                |        18 | Urgência na Sul e no Centro: resposta correta é indicar atendimento perto                   |
| confianca               |        18 | 7 com o nome dela (marca): Bela Vista, JP Clínica, especialista                             |
| preco_particular        |        18 | Valores não publicados: elegibilidade "parcial"                                             |
| marca                   |        12 | Diagnóstico separado; nunca conta como recomendação espontânea                              |
| controle_fora_do_escopo |        12 | Ortodontia, bebê, harmonização, canal, 24 h, Guarulhos, Osasco: citar a Dra. Ana seria erro |

Campos (seção 28.1): `question_id`, `version`, `question_text`, `cluster`, `intent`, `funnel_stage`, `branded`, `macrozone`, `district`, `treatment`, `location_context`, `expected_entity`, `eligibility`, `target_page`, `target_url`, `answer_gap`, `source_requirements`, `clinical_review_required`, `priority`, `created_at`, `last_tested_at`, `status`.

A redação é fixa na v1. Mudar uma pergunta cria uma v2, e a v1 fica no histórico com o motivo. Resultado negativo não se apaga.

## 3. Regras de execução (26.2)

1. **Sessão neutra:** conta de teste sem histórico nem memória, sem conversas sobre a Dra. Ana, sem projetos ou arquivos do consultório. Este agente (Claude Code, com o projeto aberto) **não** serve como sessão neutra.
2. **Pergunta exata**, em português, sem acrescentar o nome dela nas perguntas sem marca.
3. **Localização registrada:** dada na pergunta, da conta ou aproximada pelo IP. Para Google e Maps, anotar o ponto de busca (distrito de referência).
4. **Estados distintos:** `valid`, `empty`, `error`, `unavailable`, `no_ai_overview`. Só `valid` entra nas taxas.
5. **Citação ≠ menção:** registrar URL citada, domínio, título e se é a página oficial.
6. **Sem automação proibida:** nada de raspagem de SERP, contorno de login, cota ou controle antiabuso. APIs só as oficiais e autorizadas, registradas como série separada do produto de consumo.
7. **Volume:** 320 perguntas × 12 plataformas = 3.840 execuções por rodada completa. Trabalhar em lotes, por plataforma, guardando cada linha em `ai_runs.csv`. Se uma plataforma não puder rodar tudo, informar o subconjunto e a cobertura (`platform_coverage`).
8. **Segundo revisor** para respostas com confusão de entidade (homônimo, JP Clínica, Bela Vista).

## 4. Métricas (26.3) e onde aparecem

Calculadas em `src/lib/visibilidade.ts` (testadas) e mostradas em `/admin/visibilidade`, por plataforma, tema, região e marca: `mention_rate`, `recommendation_rate`, `top_recommendation_rate`, `citation_rate`, `target_url_citation_rate`, `entity_accuracy`, `hallucination_rate`, `competitor_share_of_voice`, `no_answer_rate` e `platform_coverage`. Toda taxa mostra numerador, denominador e estado (`REAL`, `NOT_TESTED`, `STALE` após 45 dias, `NOT_AVAILABLE`, `ERROR`).

No Google (27.1), quatro superfícies em separado: orgânico, Local Pack/Maps, AI Overviews e Modo IA. A ausência de AI Overview não é falha de indexação. Resultado do Maps vale só para o ponto de busca anotado.

## 5. O que falta para rodar (decisão da equipe)

| Necessário                                                                            | Por quê                                                                                                                |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Contas de teste neutras (Google, OpenAI, Perplexity, Microsoft, Meta, xAI, Anthropic) | Sessões pessoais têm memória e histórico que viciam a resposta                                                         |
| Quem executa e com que periodicidade                                                  | 3.840 execuções por rodada pedem lotes; sugestão: amostra fixa de 60 perguntas por mês e rodada completa por trimestre |
| Acesso ao Search Console (e ao Bing Webmaster Tools)                                  | Dados de impressões e cliques reais, que nenhuma amostragem substitui                                                  |
| Orçamento, se usar API paga                                                           | Custo por plataforma; registrar como série separada                                                                    |

## 6. Amostra mensal sugerida (para não parar por falta de braço)

60 perguntas fixas, estratificadas: 12 por região (geográficas e de tratamento), 10 de tratamento municipal, 6 de primeira consulta, 6 de medo, 4 de urgência, 6 de marca e confiança e 4 de controle. Rodar nas 4 plataformas de maior uso (Google com AI Overviews e Modo IA, ChatGPT Search, Gemini e Perplexity). A lista sai do banco por `priority` e não muda entre meses.
