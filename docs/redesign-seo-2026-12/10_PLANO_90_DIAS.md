# 10. Plano de 90 dias e pauta de conteúdo

Data: 11/12/2026. Branch `redesign-seo-2026-12`. Escopo: só documento. **Nenhum número de resultado é prometido.** Os "indicadores" abaixo são o que se **observa**, com a fonte; a meta é acompanhar, não garantir. Linha de base de todos: **não medida** (sem Search Console, sem analytics ativo, sem painel de IA executado).

**Definição de "dia 0" (D0):** o dia em que a `main` recebe o merge e a Vercel publica em produção (ver `11_RELEASE_ROLLBACK.md`). Os dias "pré" são anteriores a D0 e dependem da aprovação da Dra. Ana. As datas reais só existem depois da aprovação; este plano usa dias relativos.

**Regra de bloqueio herdada de `09_APROVACOES_E_BLOQUEIOS.md`:** enquanto D-01 a D-08, D-11, D-13, J-01 a J-05 estiverem abertos, **nenhum texto novo clínico, de FAQ ou de AEO é publicado**. As pautas da seção 4 ficam em "rascunho bloqueado" até a decisão correspondente.

Papéis: **Dra.** = Dra. Ana Beatriz Lemos Souza (decide fato, aprova texto clínico); **Direção** = responsável pelo projeto; **Jurídico** = revisa publicidade (CFO) e LGPD; **Dev** = quem implementa.

## 1. Pré-D0: o que precisa estar pronto (portão de publicação)

| Item                                                                                                     | Responsável | Pronto quando                                         |
| -------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------------- |
| Aprovação da Dra. sobre o redesenho (visual e texto)                                                     | Dra.        | Aprovação escrita, anexada em `09`                    |
| Respostas D1, D2, D3 (endereço, vínculo com a clínica que usa o mesmo endereço, nome do estabelecimento) | Dra.        | Resposta documentada (achado F1 de `03`, o único P0)  |
| T0 do painel de IA (`06`)                                                                                | Direção     | Rodada completa feita **antes** do merge, com captura |
| Linha de base técnica do HTML no ar (19 URLs, `04`) já registrada em 11/12/2026                          | Dev         | Feito (documento `04`)                                |
| Medições de desempenho "antes" (`08`)                                                                    | Dev         | Feito (documento `08`, seção 1)                       |
| Checklist de `11_RELEASE_ROLLBACK.md`                                                                    | Dev         | Todos os itens marcados                               |

## 2. Cronograma por fase

Indicadores listados em cada fase: **o que olhar**, fonte e se hoje é medível.

### Dia 0: publicar e travar a referência

| Ação                                                                                          | Responsável                                | Indicador / evidência                                      |
| --------------------------------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------- |
| Merge da branch na `main` após o checklist de `11`; deploy automático na Vercel               | Dev (com autorização da Dra. e da Direção) | Deploy "Ready" na Vercel; `GET` 200 nas 19 URLs do sitemap |
| Registrar hash do deploy e a data; guardar o identificador do deploy anterior (para rollback) | Dev                                        | Anotação em `11`                                           |
| Verificação pós-deploy (rotas, sitemap, robots, schema, CTA, consentimento, mobile)           | Dev                                        | Checklist de pós-deploy de `11`                            |
| Enviar o sitemap no Search Console, se houver acesso                                          | Direção                                    | Sitemap lido com 19 URLs (não medido hoje: sem acesso)     |
| Congelar `CONTENT_UPDATED` e o `lastmod` até haver mudança real de texto (O-01 em `09`)       | Dev                                        | Valor inalterado                                           |

### Dias 1 a 7: estabilizar e observar

| Ação                                                                                                           | Responsável    | Indicador                                                                                   |
| -------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------- |
| Verificar logs de erro da Vercel e 404 (todos os dias)                                                         | Dev            | Contagem de erros 5xx e 404 por dia; **zero** novos 404 em rotas do sitemap                 |
| Testar formulário e WhatsApp em celular real (um envio de teste combinado com a Dra., claramente identificado) | Dev + Dra.     | Lead de teste recebido na base e no e-mail; marcado como teste                              |
| Conferir aviso de cookies em 3 celulares e 2 navegadores                                                       | Dev            | Aviso aparece na primeira pintura; Recusar e Aceitar equivalentes; barra de ações só depois |
| Solicitar indexação das páginas principais no Search Console (se houver acesso) e conferir cobertura           | Direção        | Páginas "indexadas" por URL (não medido hoje)                                               |
| Responder pendências do `09` em uma reunião curta com a Dra. (ordem sugerida em `09` seção 4)                  | Direção        | Número de itens D/J/O que passaram de "aberto"                                              |
| Decidir a política de robôs de IA do `robots.txt` (opção A ou B do `04` seção 7.3)                             | Dra. + Direção | Decisão registrada; aplicada só depois                                                      |

### Dias 8 a 15: corrigir o que a produção mostrar

| Ação                                                                                                                                                                | Responsável | Indicador                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| Aplicar correções P1 de SEO técnico do `04` que **não dependem** da Dra.: definir `#person` no grafo, retirar `MedicalProcedure.provider`, retirar `employee`, etc. | Dev         | Validação do JSON-LD contra schema.org em todas as páginas; zero `@id` citado sem definição (checagem proposta em `04` 6.3) |
| Corrigir H1 dos tratamentos (rótulo fora do `<h1>`) se o outro fluxo de componentes não o fez                                                                       | Dev         | 1 `<h1>` por página, sem o rótulo "Tratamento · Vila Bruna" dentro                                                          |
| Corrigir texto em `DESIGN.md` (apex já redireciona; item 0.7 desatualizado; contagem de FAQ)                                                                        | Direção     | Textos corrigidos                                                                                                           |
| Ajustar redirecionamento do apex direto ao `www` na Vercel (um salto)                                                                                               | Dev         | `http://apex` chega ao `www` em 1 salto                                                                                     |
| Ler Search Console da primeira semana: consultas, páginas, erros de cobertura                                                                                       | Direção     | Impressões e cliques **observados**, sem meta                                                                               |

### Dias 16 a 30: primeira medição formal e conteúdo seguro

| Ação                                                                                   | Responsável           | Indicador                                                  |
| -------------------------------------------------------------------------------------- | --------------------- | ---------------------------------------------------------- |
| Rodada **T1** do painel de IA (curta, `06` seção 7)                                    | Direção               | M1 a M5 e E1 a E3, n/N, com limitações                     |
| Relatório mensal 1: Search Console, base de leads, painel de IA, desempenho (LCP, CLS) | Direção               | Relatório com **datas, fontes e "não medido"** onde faltar |
| Publicar as pautas P-01 a P-04 **só se** as decisões bloqueantes estiverem fechadas    | Dra. + Jurídico + Dev | Páginas novas indexadas; revisor e data registrados        |
| Campo opcional "Como você conheceu?" (se aprovado, `07` seção 6)                       | Dra. + Dev            | Taxa de resposta ao campo (n/N), não taxa de conversão     |
| Medir desempenho do site no ar de novo, mesmo método de `08` ("Depois")                | Dev                   | LCP, CLS, TBT mobile; comparação com `08` seção 1          |

### Dias 31 a 60: expandir com o que estiver aprovado

| Ação                                                                                                                                                             | Responsável           | Indicador                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------- |
| Rodada **T2** do painel de IA (curta)                                                                                                                            | Direção               | idem                                              |
| Publicar pautas P-05 a P-10, na ordem do `09` (primeiro as P1 que só pedem confirmação)                                                                          | Dra. + Jurídico + Dev | Cada página: revisor, data, fonte                 |
| Resolver canibalização observada (siso x dentes inclusos; primeira consulta x avaliação) **só se** o Search Console mostrar alternância de URL na mesma consulta | Dev + Direção         | Consultas por URL em 4 a 6 semanas (`04` seção 8) |
| Perfil da Empresa no Google: **somente** depois de D1, D2, D3, D4 e D9 respondidas (`03` seção 7)                                                                | Dra.                  | Perfil verificado; NAP igual ao do site           |
| Revisar a política de privacidade se houver mudança de medição                                                                                                   | Jurídico              | Política atualizada antes de qualquer ativação    |

### Dias 61 a 90: consolidar e decidir

| Ação                                                                                             | Responsável           | Indicador                                                         |
| ------------------------------------------------------------------------------------------------ | --------------------- | ----------------------------------------------------------------- |
| Rodada **T3** completa do painel de IA                                                           | Direção               | Comparação com T0 **com a ressalva "coincide com", não "causou"** |
| Publicar pautas P-11 a P-16, conforme respostas aprovadas                                        | Dra. + Jurídico + Dev | idem                                                              |
| Relatório de 90 dias: o que mudou, o que não, o que não foi medido                               | Direção               | Documento; sem projeção                                           |
| Decidir próximos 90 dias: manter, retirar ou criar conteúdo por consulta real do Search Console  | Direção + Dra.        | Lista priorizada pelos dados, não pela matriz                     |
| Revisar `robots.txt` e `llms.txt` (decisão do dono; Google diz que `llms.txt` não afeta a Busca) | Dra. + Dev            | Decisão registrada                                                |

## 3. Painel de indicadores (o que acompanhar)

| Indicador                                              | Fonte                               | Unidade                 | Hoje                                              |
| ------------------------------------------------------ | ----------------------------------- | ----------------------- | ------------------------------------------------- |
| Páginas indexadas / 19                                 | Search Console                      | contagem                | não medido                                        |
| Impressões, cliques, posição por consulta e por página | Search Console                      | agregado                | não medido                                        |
| Pedidos pelo formulário                                | base de leads                       | contagem por mês        | não consultado                                    |
| Cliques de WhatsApp, telefone e e-mail                 | analytics (se ativado e consentido) | contagem                | sem medição ativa                                 |
| Origem declarada                                       | campo opcional (`07`)               | respostas por categoria | campo não existe                                  |
| LCP, CLS, TBT da home no celular                       | laboratório (`08`)                  | ms                      | LCP mediana 2,82 s antes (`08`); "depois" a medir |
| Visibilidade em IA                                     | `06`                                | n/N                     | não medida                                        |
| Erros 404/5xx                                          | logs da Vercel                      | contagem                | não consultado                                    |
| Lead agendado / compareceu                             | registro manual                     | n/N                     | só se registrar                                   |

## 4. Pautas de conteúdo (16) para 90 dias

Critérios: nascem de perguntas reais da `05_MATRIZ_AEO_GEO.csv` (ID da matriz na coluna "Fonte"), têm intenção clara, destino definido (página nova ou ajuste de página existente) e **revisor**. **Fonte clínica**: nenhuma referência é citada sem a Dra. fornecer (O-03 em `09`); onde digo "a fornecer", é lacuna deliberada. Nenhuma pauta promete resultado, usa "melhor", "garantido", preço ou forma de pagamento (regras do projeto).

Legenda de status: `rascunho bloqueado (D-xx)` = só escrever a estrutura; não publicar até a decisão. `pronta para escrever` = a resposta já existe no site e só precisa de organização e aprovação. Nenhuma está "publicada".

| ID   | Intenção                                                                                                            | Destino                                              | Fonte (matriz)                      | Fonte do conteúdo                                                                              | Revisor         | Status                          |
| ---- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------- | --------------- | ------------------------------- |
| P-01 | Saber como é a primeira consulta, de forma direta (pergunta e resposta curta no topo)                               | Ajuste de `/primeira-consulta`                       | AEO-016, AEO-017                    | Texto já no site; duração depende de D-01                                                      | Dra.            | rascunho bloqueado (D-01)       |
| P-02 | Entender o que inclui a avaliação sem repetir a primeira consulta (separar intenção, ver canibalização em `04` 8.2) | Ajuste de `/tratamentos/avaliacao-odontologica`      | AEO-018, AEO-031                    | Texto já no site; `respostas.avaliacaoInclui`                                                  | Dra.            | pronta para escrever            |
| P-03 | Encontrar o consultório e chegar (endereço em formato de pergunta e resposta)                                       | Ajuste de `/contato`                                 | AEO-001 a AEO-004                   | `site-config.ts`; referência de via depende de D-10 e D1                                       | Dra.            | rascunho bloqueado (D1, D-10)   |
| P-04 | Horário e canais de atendimento (quando e como falar)                                                               | Ajuste de `/contato`                                 | AEO-009, AEO-010, AEO-094           | A fornecer pela Dra. (D-09); sem horário, manter "conforme a agenda"                           | Dra.            | rascunho bloqueado (D-09)       |
| P-05 | Medo de dentista: o que acontece na consulta e como parar o atendimento                                             | Ajuste de `/medo-de-dentista`                        | AEO-076 a AEO-081                   | Texto já no site                                                                               | Dra.            | pronta para escrever            |
| P-06 | A anestesia dói? Resposta honesta, sem "indolor"                                                                    | Seção em `/medo-de-dentista`                         | AEO-082                             | A fornecer pela Dra.; termo sob parecer (D-17)                                                 | Dra. + Jurídico | rascunho bloqueado (D-17)       |
| P-07 | Sensibilidade e clareamento: o que é esperado, o que procurar                                                       | Ajuste de `/tratamentos/clareamento-dental`          | AEO-051 a AEO-058                   | Texto já no site; contraindicações dependem de D-06                                            | Dra.            | rascunho bloqueado (D-06)       |
| P-08 | Siso: quando remover e quando acompanhar (intenção só de extração)                                                  | Ajuste de `/tratamentos/cirurgia-oral`               | AEO-066 a AEO-070                   | Texto do site; escopo cirúrgico depende de D-05                                                | Dra.            | rascunho bloqueado (D-05)       |
| P-09 | Dente incluso: o que é, quando remover (intenção distinta da P-08)                                                  | Ajuste de `/tratamentos/cirurgia-buco-maxilo-facial` | AEO-071 a AEO-073                   | Texto do site; local do procedimento depende de D-05                                           | Dra.            | rascunho bloqueado (D-05)       |
| P-10 | Implante: etapas e quem faz o quê (instalação, prótese, enxerto)                                                    | Ajuste de `/tratamentos/implante`                    | AEO-061 a AEO-065, AEO-074, AEO-075 | A fornecer pela Dra. (escopo, D-04)                                                            | Dra. + Jurídico | rascunho bloqueado (D-04)       |
| P-11 | Urgência: o que é caso de consultório e o que é de pronto-socorro                                                   | Ajuste de `/urgencia-odontologica`                   | AEO-087 a AEO-093, AEO-095          | Texto do site; validação clínica e prazos em D-07                                              | Dra. + Jurídico | rascunho bloqueado (D-07, J-05) |
| P-12 | Valores e orçamento: como funciona, sem preço e sem forma de pagamento em destaque                                  | Ajuste de `/valores`                                 | AEO-099, AEO-090                    | Texto do site; vocabulário sob J-06                                                            | Jurídico + Dra. | rascunho bloqueado (J-01, J-06) |
| P-13 | Prevenção e frequência de ida ao dentista, e idade mínima                                                           | Ajuste de `/tratamentos/prevencao`                   | AEO-043 a AEO-045                   | A fornecer pela Dra. (D-03, D-08)                                                              | Dra.            | rascunho bloqueado (D-03, D-08) |
| P-14 | Limpeza dental: desconforto e sangramento da gengiva                                                                | Ajuste de `/tratamentos/limpeza-dental`              | AEO-033 a AEO-036, AEO-046          | Texto do site; redação canônica depende de D-16                                                | Dra.            | rascunho bloqueado (D-16)       |
| P-15 | Quem é a Dra.: formação comprovada e como o conteúdo é produzido (política editorial curta)                         | Ajuste de `/sobre` e item em Termos                  | AEO-096, AEO-097                    | Só o confirmado (graduação); certificados pendentes (D-11); política editorial depende de O-02 | Dra. + Direção  | rascunho bloqueado (D-11, O-02) |
| P-16 | Como seus dados são tratados quando você preenche o formulário (versão curta e clara)                               | Ajuste de `/politica-de-privacidade`                 | AEO-098                             | Política atual; pendências de retenção e base legal (J-10)                                     | Jurídico        | rascunho bloqueado (J-10)       |

Observações de pauta:

- **Nenhuma página nova é criada** neste plano: todas são ajustes de páginas existentes, para não abrir canibalização nem rota nova (mudar o sitemap é decisão de produto). Se a direção quiser rota nova, tratar como pauta nova com ID próprio.
- **Ordem de execução sugerida** quando as aprovações chegarem: P-02, P-05 (já têm texto); depois P-01, P-03, P-14; depois as dependentes de decisão clínica.
- Cada pauta, ao ser publicada, registra: revisor, data da revisão, o que foi confirmado e o que foi retirado. Só então a linha de autoria muda (decisão D-14: "revisado por" só com revisão real).
- A ordem pode ser alterada pelos dados do Search Console a partir do dia 30: consulta real vale mais do que a matriz.

## 5. Riscos do plano

| Risco                                        | Efeito                                          | Resposta                                                            |
| -------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------- |
| Dra. demora a responder D-xx                 | Conteúdo clínico trava; o plano vira só técnico | Priorizar a reunião única (`09` seção 4); sem decisão, não publicar |
| Outro estabelecimento no mesmo endereço (F1) | Perfil do Google e IA misturam entidades        | Resolver D1 a D3 antes de criar perfil ou alterar o schema          |
| Medição inexistente                          | Sem dado, o relatório de 90 dias fica vazio     | Pedir acesso ao Search Console no dia 0; usar base de leads e `06`  |
| Mudança de norma do CFO (J-07)               | Texto novo escrito contra norma em transição    | Jurídico acompanha; rever antes de cada publicação                  |
| Medir demais e concluir pouco                | Falsa certeza                                   | Sempre n/N, data, fonte e limitação                                 |

## 6. O que este plano não faz

Não promete posição, tráfego, número de consultas, nem aparecer em respostas de IA. Não inventa preço, horário, avaliação ou especialidade. Não ativa ferramenta de medição, não cria perfil no Google e não publica nada sem aprovação.
