# Registro de aprovação: lote inicial de 12/12/2026

## O que foi aprovado

- **316 respostas** de `faq_respostas_250_plus.csv`, todas com revisão editorial e, quando exigida, revisão clínica.
- **150 páginas** `/duvidas/<slug>` (as linhas com `pagina_propria = sim`), publicadas.
- As outras 166 respostas ficam `APPROVED_TO_PUBLISH`: aprovadas, mas sem página própria. Podem entrar em páginas existentes depois.

Quem aprovou: **Dra. Ana Beatriz Lemos Souza, CRO-SP 177801**. Data: 12/12/2026.

## Como a aprovação chegou

A central editorial ainda não estava ativa (sem `supabase/editorial.sql` rodado nem senha da revisora configurada). A aprovação foi **informada pela equipe na conversa de 12/12/2026**, com duas mensagens:

1. "A Dra. Ana aprovou e revisou tudo, tudo ok", com o pedido de levar tudo para a `main` e publicar.
2. Diante da pergunta direta sobre as 150 páginas (a linha "Texto revisado pela Dra. Ana Beatriz Lemos Souza, CRO-SP 177801", o mesmo no dado estruturado e os fatos que estavam pendentes publicados como escritos), a resposta foi "Sim, publicar as 150".

Os fatos que estavam pendentes nos rascunhos (duração da consulta, escopo de implante e cirurgia, urgência e afins: decisões D-01 a D-17 de `docs/redesign-seo-2026-12/09_APROVACOES_E_BLOQUEIOS.md`) foram aprovados **como estão escritos nos textos**. Isso não muda as decisões abertas que valem para o resto do site.

## Onde isso fica registrado

| Lugar                                 | O que guarda                                                                                                                                                                         |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `faq_respostas_250_plus.csv`          | `status` (PUBLISHED / APPROVED_TO_PUBLISH), `aprovado_por`, `registro_aprovador`, `data_aprovacao`, `origem_aprovacao` e `url_publicada` em cada linha                               |
| `src/content/duvidas-publicadas.json` | As 150 páginas com o hash SHA-256 de cada texto e as revisões; o build recusa entrada sem aprovação ou com texto diferente do aprovado                                               |
| Central editorial (quando ativada)    | A importação cria cada item já com a versão 1 aprovada (eventos `approve_clinical` / `approve_editorial` datados de 12/12/2026, com a origem no comentário) e as 150 como publicadas |
| Git                                   | O commit que publica o lote                                                                                                                                                          |

Gerador do JSON deste lote: `scripts/visibilidade/publicar-duvidas-csv.mjs`. Daqui em diante, o caminho normal é aprovar na central e baixar o JSON em `/admin/conteudo/publicaveis`.

## Daqui em diante

Qualquer mudança em um desses textos cria uma versão nova na central e exige nova aprovação da Dra. Ana, com a senha dela. A página publicada continua com a última versão aprovada até lá.

## Complemento: rascunhos institucionais (publicados em 12 e 13/12/2026)

Os 4 rascunhos de `conteudos_gerados/` entraram na mesma aprovação ("tudo"). Foram publicados sem as notas de revisão e sem as afirmações que dependiam de confirmação. Nenhuma afirmação nova foi acrescentada:

| Rascunho                                  | Publicado como                                                                          | Registro                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------- |
| Atendimento particular                    | `/duvidas/como-funciona-o-atendimento-particular` (FAQ-317; não compete com `/valores`) | CSV + `duvidas-publicadas.json` (hash)       |
| Pacientes de toda São Paulo               | `/duvidas/moro-em-outra-regiao-de-sao-paulo` (FAQ-318)                                  | CSV + JSON (hash)                            |
| Como se preparar para a primeira consulta | `/duvidas/como-se-preparar-para-a-primeira-consulta` (FAQ-319)                          | CSV + JSON (hash)                            |
| Política editorial                        | `/politica-editorial` (página própria, linkada no rodapé e no `llms.txt`)               | `src/app/(site)/politica-editorial/page.tsx` |

Retirado por depender de confirmação: a origem dos temas ("dúvidas que chegam ao consultório"), o prazo de resposta a correções e o tipo de documento a levar.

Também foram colocadas nas páginas de tratamento, de primeira consulta, de valores, de urgência e de medo de dentista algumas das 166 respostas aprovadas sem página própria, no máximo 4 por página. Elas não repetem pergunta que a página já tem nem pergunta que já virou página de dúvida (`src/content/faqs-aprovadas.json`, com hash; seleção em `src/lib/faqs-aprovadas.ts`).

Os 16 artigos (`conteudos_gerados/artigos/`) e as sugestões de posts (`sugestoes_gbp_redes.md`) foram escritos **depois** da aprovação. Por isso continuam em rascunho e precisam de revisão própria.

## Correção de 13/12/2026: FAQ-318 fora do ar

A Dra. Ana informou em 13/12/2026 que, além do consultório da Vila Bruna, atende em consultórios de outras regiões de São Paulo, perto do paciente, e que não atende em domicílio. A FAQ-318 (`/duvidas/moro-em-outra-regiao-de-sao-paulo`, versão 1, aprovada em 12/12/2026) dizia que não havia atendimento em outro endereço. Por isso:

- a página saiu de `duvidas-publicadas.json` e a URL redireciona (308) para `/dentista-particular-sao-paulo` (`next.config.mjs`);
- a linha da FAQ-318 no CSV voltou para revisão (`READY_FOR_REVIEW`, versão 2) com o texto corrigido e sem os campos de aprovação. A versão 2 **não** foi aprovada: precisa da revisão clínica e editorial da Dra. Ana na central. Ao publicá-la, retirar o redirecionamento.

Pedido dela sobre a redação: o texto público não fala em aluguel nem em sala reservada; usa "consultórios de outras regiões".

## Correção de 13/12/2026: implante fora do site

A Dra. Ana informou em 13/12/2026 que não faz o tratamento completo de implante (pendência D-04: o que é feito no consultório e o que é encaminhado). O implante deixou de aparecer como tratamento oferecido:

- saíram a página `/tratamentos/implante` (redireciona com 308 para `/tratamentos`), o cartão da galeria, o link do rodapé, o filme e o modelo 3D do implante, a prévia em vídeo da abertura (refeita com o espelho de exame) e a menção na página Sobre;
- as 8 dúvidas do assunto (FAQ-165 a FAQ-172) saíram de `duvidas-publicadas.json` e redirecionam para `/duvidas`; as 3 respostas sem página própria (FAQ-173 a FAQ-175) saíram de `faqs-aprovadas.json`. No CSV, as 11 linhas ficaram em `NEEDS_FACT_CHECK`, sem os campos de aprovação, até a Dra. Ana decidir o que pode ser dito;
- FAQ-119 (`/duvidas/fumar-muda-os-cuidados-preventivos-com-a-boca`) e FAQ-161 (`/duvidas/o-que-fazer-com-o-espaco-depois-de-extrair-um-dente`) citavam o implante como algo descrito no site. Saíram do ar (redirecionam para `/tratamentos/prevencao` e `/tratamentos/cirurgia-oral`) e voltaram para revisão (`READY_FOR_REVIEW`, versão 2) sem essa frase. A versão 2 **não** foi aprovada; ao publicá-la, retirar o redirecionamento.

## Aprovação de 13/12/2026: fontes externas de 63 respostas

A Dra. Ana aprovou a lista `fontes_sugeridas_2026-12-13.md` (informado pela equipe na conversa de 13/12/2026: "Ela aprovou todas"). Entraram só as fontes recomendadas, de nível oficial ou científico. As fontes fracas (trabalhos de conclusão de curso, periódico de baixo rigor) e a Portaria SVS/MS 453/1998, que foi revogada, ficaram de fora, como dizia a lista.

- **63 respostas** receberam 83 citações no campo `fontes` do CSV, no lugar de "Externa: fonte a definir na revisão", com `versao` 2, `data_aprovacao` 2026-12-13 e a origem da aprovação. O texto das respostas não mudou.
- `src/content/duvidas-publicadas.json` foi regenerado com `scripts/visibilidade/publicar-duvidas-csv.mjs`, que agora grava a versão do CSV. Só essas 63 entradas mudaram: o campo de fontes, o hash, a versão e a data de revisão, que passa a aparecer como 13/12/2026.
- As fontes aparecem em "Fontes de consulta" no fim de cada página e no dado estruturado (`citation`), com o nome do órgão e o título do documento (`src/lib/fontes-titulos.ts`).
- As outras 22 respostas sem fonte recomendada continuam como estavam.

## 28/12/2026: respostas juntadas, guias de volta ao índice e notas internas que sobraram

- **12 respostas aprovadas** passaram a morar em `/tratamentos/avaliacao-odontologica` (8) e `/urgencia-odontologica` (4), com redirecionamento permanente dos endereços antigos (`src/content/fusoes.json`). A equipe informou em 28/12/2026 que a leitura foi feita. O texto é uma versão condensada das respostas aprovadas, sem fato clínico novo. Na conferência final, os avisos de pronto-socorro das respostas originais (abscesso, dente quebrado e restauração que caiu) voltaram aos blocos.
- **13 guias voltaram ao índice do Google** (de 8 para 21). Regra: receberam clique, ou pelo menos 35 exibições entre 13 e 26/12 com posição média até 12 na última semana. A lista está em `DUVIDAS_INDEXAVEIS` (`src/lib/duvidas.ts`).
- **7 notas internas** saíram do ar (FAQ-002, 021, 142, 155, 162, 183 e 212): frases como "ainda depende de confirmação da Dra. Ana". Completa o pedido de 14/12/2026, sem acrescentar informação. A idade mínima e a duração da consulta já estavam confirmadas desde essa data. Os testes passam a recusar essas notas.
- **Urgência:** entrou o PS Municipal Freguesia do Ó (24 horas), com link da lista da Secretaria Municipal da Saúde.

## Aprovação de 28/12/2026: voz direta em 147 respostas

- 147 respostas falavam do consultório em terceira pessoa ("o site da Dra. Ana diz…", "o site não informa"). Passaram a dizer a mesma coisa em voz direta. **Nenhum fato clínico novo.**
- A folha com as frases, antes e depois, foi entregue ao Felipe em 28/12/2026. A aprovação foi **informada por ele na conversa do mesmo dia**: "Tá tudo aprovado, pode aplicar".
- Cada linha do CSV ganhou versão nova, a data de 28/12/2026 e a origem da aprovação.
- Duas frases mudaram depois da folha, para não dizer mais do que o consultório confirmou: FAQ-233 (a anestesia local é usada quando o procedimento pede, e não em todo atendimento) e FAQ-219 (saiu a nota "ainda não divulgou sedação").
- As perguntas da mesma folha (acompanhante, flúor, sedação, recibo, horário de atendimento e outras) seguem sem resposta. Onde o fato não está confirmado, o texto convida a perguntar ao consultório.
