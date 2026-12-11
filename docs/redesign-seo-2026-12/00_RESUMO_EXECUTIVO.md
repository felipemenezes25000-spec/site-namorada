# 00 — Resumo executivo (redesenho, SEO, AEO e GEO, dezembro de 2026)

Site: https://www.draanabeatrizodonto.com.br · Repositório `felipemenezes25000-spec/site-namorada` · Branch `redesign-seo-2026-12` · Versão `2.0.0` · Base: `main` 5623b1a (em produção até a publicação desta versão).

## Estado inicial

Base técnica sólida: 19 URLs indexáveis com canonical, títulos e descrições corretos, 404 real, apex redirecionando ao www, acessibilidade sem violação no axe, nenhum script de terceiros antes do consentimento. O ponto fraco era visual: uma direção de "revista conceitual" (Bodoni de alto contraste, numerais gigantes, trilho de losangos, "Fig. 1", arcos) que não seguia a tipografia do manual de identidade, e um grafo de dados estruturados incompleto. Detalhes: 01, 03, 04, 08 (linha de base) e 12.

## O que mudou

| Frente                                                                                                                                                                    | Situação                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Direção visual nova, alinhada ao manual oficial (Cormorant Garamond, paleta verde/dourado/off-white, símbolo AB como marca d'água, cartões leves, fotos com canto suave)  | Concluído e testado                                      |
| Home recomposta em 8 blocos (capa com foto real e faixa de confiança, tratamentos, a doutora, acolhimento para quem tem medo, como funciona, localização, dúvidas, fecho) | Concluído e testado                                      |
| Todas as rotas internas no mesmo sistema (8 tratamentos, hub, primeira consulta, medo, urgência, valores, sobre, contato, agendamento, obrigado, legais, 404)             | Concluído e testado                                      |
| Cabeçalho com lockup nome + CRO; navegação objetiva; rodapé no verde oficial; barra do celular com rótulo que cabe                                                        | Concluído e testado                                      |
| Nome do link do logo sem o sobrenome repetido no HTML                                                                                                                     | Concluído e testado                                      |
| JSON-LD: Person definida em todas as páginas, sem propriedades inválidas, Dentist com logo, BreadcrumbList com @id                                                        | Concluído e testado                                      |
| `/llms.txt` gerado da fonte única de dados                                                                                                                                | Concluído e testado                                      |
| Privacidade: o nome do tratamento não vai mais às ferramentas de medição                                                                                                  | Concluído e testado                                      |
| `check-site.mjs` passa a barrar @id sem definição, propriedades inválidas e falta de og:image                                                                             | Concluído e testado                                      |
| Matriz de 100 perguntas (AEO/GEO), protocolo de medição em IA, CRO e privacidade, plano de 90 dias, release e rollback, backlog                                           | Concluído (documentos 05, 06, 07, 10, 11, BACKLOG)       |
| Política de robôs de IA (busca x treinamento)                                                                                                                             | Preparado — aguardando decisão da Dra. Ana (04, seção 7) |
| Vínculo com a JP Clínica, formação além da graduação, durações, urgência real, Perfil da Empresa no Google                                                                | Bloqueado por aprovação (09)                             |

Nenhuma afirmação clínica ou comercial nova foi escrita: os textos são os já publicados, reorganizados. Nenhuma imagem nova nem gerada por IA.

## Verificação

`npm run verify` completo passou (format, lint, CSS, tipos, 140 testes, build e checagem das 21 páginas geradas). Revisão independente por três lentes (visual/mobile, acessibilidade/SEO, conteúdo/publicidade/privacidade): 16 achados, 10 corrigidos, 2 aceitos, 2 não reproduzidos, 2 pendentes (texto da política de privacidade sobre medição, que é decisão jurídica; o outro foi resolvido no build de produção). Peso da home: fontes 131 → 109 kB, JS 139 → 135 kB, CSS 28 → 24 kB (08, seção 2.0).

## O que não foi medido

Search Console, posições, volume de busca, CrUX (sem dados para a URL), citações em IA (linha de base do protocolo 06 ainda não rodada), Lighthouse com rede limitada depois da publicação.

## Decisões que dependem da Dra. Ana (lista curta)

1. Qual é a relação com a JP Clínica, que usa o mesmo endereço e a apresenta como coordenadora? Isso define o schema do estabelecimento e o Perfil no Google.
2. Certificados dos cursos (Mandic, ABO, APCD, IOA): o Lattes só confirma a graduação.
3. Durações e sessões publicadas, idade mínima de 7 anos, intervalo de 6 meses: confirmar ou trocar por "definida na avaliação".
4. Urgência: horários e o que acontece fora deles.
5. Escopo de implante e cirurgia: o que ela faz e o que encaminha.
6. Robôs de IA: liberar só busca ou também treinamento.
7. Fotos: confirmar que as duas fotos em uso são as aprovadas; se quiser, enviar fotos reais do consultório.
8. Horário de atendimento, estacionamento e acessibilidade, para publicar só o que for verdade.

Detalhes, alternativas e recomendação de cada item: `09_APROVACOES_E_BLOQUEIOS.md`.
