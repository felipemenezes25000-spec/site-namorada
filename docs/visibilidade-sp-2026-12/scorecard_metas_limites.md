# Scorecard, metas e limites de promessa (seção 34)

Data: 12/12/2026. Cinco blocos que não se somam: cada um tem fonte e denominador próprios.

## 1. Qualidade técnica (o que a equipe controla), medido nesta rodada

| Item                                                     | Resultado                                                          | Como foi verificado              |
| -------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------- |
| Build, lint, tipos, testes e verificação do HTML         | Ver `00_RESUMO_VISIBILIDADE_SP.md` (seção Verificação)             | `npm run verify`                 |
| Rotas `/duvidas` só com aprovação válida                 | Garantido no build                                                 | `validateDuvidas` + testes       |
| Fluxo editorial em duas camadas, com trilha de auditoria | Implementado; a equipe não consegue aprovar                        | 15 testes de regra + 5 de papéis |
| Dados estruturados e identidade                          | Sem mudança de afirmação; `reviewedBy` só com revisão clínica real | `check-site` e testes            |

## 2. Cobertura de pesquisa

| Item                                | Meta                   | Situação em 12/12/2026                                |
| ----------------------------------- | ---------------------- | ----------------------------------------------------- |
| Banco de perguntas                  | ≥ 300                  | 320 (301 sem marca)                                   |
| Perguntas executadas por plataforma | 320 × 12               | 0, bloqueado por acesso a sessões neutras             |
| Concorrentes verificados            | ≥ 100; ≥ 20 por região | 148 (Norte 28, Sul 35, Leste 28, Oeste 33, Centro 24) |
| Aprofundados                        | 30                     | 30                                                    |
| Distritos mapeados                  | 96                     | 96                                                    |
| Respostas em rascunho               | ≥ 300                  | 316 (150 com página própria)                          |

## 3. Visibilidade externa, sem medição

Menção, recomendação e citação por plataforma; orgânico, Maps, AI Overviews e Modo IA. **Sem meta numérica até haver linha de base.** Depois da primeira rodada, a meta é melhorar em relação a ela, nas perguntas pertinentes, com o mesmo banco e o mesmo método.

## 4. Elegibilidade (em quais perguntas ela é resposta verdadeira)

| Elegibilidade no banco                                                 | Perguntas |
| ---------------------------------------------------------------------- | --------: |
| Pertinente (inclui proximidade e mesma região)                         |       218 |
| Parcial (depende de deslocamento, de valores não publicados etc.)      |        63 |
| A confirmar (escopo, horário, idade, prazos)                           |        19 |
| Não pertinente (fora da oferta, 24 h, urgência longe, endereço antigo) |        20 |

Ausência de recomendação nas não pertinentes é o resultado **correto**. Contá-la como fracasso empurraria o site para afirmar o que não é verdade.

## 5. Resultado comercial

Solicitações pelo formulário por estado (novo, contatado, agendado, compareceu…), em contagem agregada no painel, quando o Supabase de leads estiver ligado. Conversas no WhatsApp não são medidas pelo site: clique não é mensagem. Nenhum dado de saúde vai para ferramentas de anúncio.

## 6. O que não prometer

- Primeira posição no Google, presença no Local Pack fora da região de proximidade, recomendação garantida por qualquer IA, aumento de faturamento.
- "Citação em todas as buscas". A meta operacional é ser citada nas perguntas **relevantes e elegíveis** do banco.
- Nota 10/10 de SEO ou GEO. Nenhuma nota inventada aparece neste trabalho.
