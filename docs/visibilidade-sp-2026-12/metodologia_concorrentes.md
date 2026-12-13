# Metodologia do benchmark de concorrentes (seção 29)

Levantamento: 12/12/2026 · Arquivos: `concorrentes_sp_100_plus.csv` (fichas), `distribuicao_concorrencia_por_macrozone.csv`, `matriz_oportunidades_tratamento_regiao.csv`, `benchmark_top30_sp.md` · Gerador: `scripts/visibilidade/concorrentes.mjs` (junta e valida as partes em `_parciais/`).

## 1. Resultado

| Região    | Unidades | Confiança alta | Confiança média | Distrito não identificado | Distritos oficiais com ao menos 1 registro |
| --------- | -------: | -------------: | --------------: | ------------------------: | -----------------------------------------: |
| Norte     |       28 |             24 |               4 |                         4 |                                    9 de 18 |
| Sul       |       35 |             31 |               4 |                         0 |                                   16 de 22 |
| Leste     |       28 |             22 |               6 |                         1 |                                   14 de 33 |
| Oeste     |       33 |             29 |               4 |                         3 |                                   10 de 15 |
| Centro    |       24 |             15 |               9 |                         4 |                                     6 de 8 |
| **Total** |  **148** |        **121** |          **27** |                    **12** |                                            |

Todas as regiões passam do mínimo de 20 unidades. Nenhum registro tem confiança baixa. Tipos: 83 clínicas independentes, 29 unidades de rede, 24 consultórios de profissional e 12 unidades de franquia, em 115 domínios diferentes. Distritos sem nenhum registro estão listados por região em `distribuicao_concorrencia_por_macrozone.csv`. São sobretudo bairros periféricos da Leste e da Sul, onde a busca devolveu poucos sites próprios.

## 2. Como foi feito

1. **Descoberta:** busca na web por tratamento + bairro/distrito. A busca devolveu quase só diretórios, que serviram só para achar candidatos.
2. **Confirmação na fonte primária:** cada unidade foi conferida no site da própria clínica (página inicial ou de contato), com endereço, telefone comercial e serviços. `evidence_urls` guarda as páginas usadas.
3. **Sinais técnicos:** uma requisição por URL, em sequência e com calma: `<title>`, meta description, canonical, tipos de JSON-LD e o status de `/robots.txt`, `/sitemap.xml` e `/llms.txt`. Nada além disso; nenhum site foi rastreado inteiro.
4. **Proibido e não feito:** raspagem do Google ou do Google Maps, formulário, mensagem, login ou contato com as clínicas.
5. **Distrito:** só o oficial (Lei 11.220/1992). Bairro popular sem correspondência segura ficou `unknown`, com explicação. Exemplos: Higienópolis, que se divide entre Consolação e Santa Cecília, e Jardim São Paulo.
6. **Exclusão:** a JP Clínica Odontológica, o local onde a Dra. Ana atende, não entra como concorrente. Também foram descartados sites sem endereço verificável, de outra cidade, fora do ar, em manutenção ou com sinais de invasão.

## 3. Conferência independente

- Amostra de 5 fichas sorteadas (Norte, Sul, Leste, Oeste, Centro): os 5 sites respondem HTTP 200 e trazem o logradouro registrado.
- `llms.txt`: os 39 domínios marcados com status 200 foram conferidos de novo pelo tipo de conteúdo. 37 servem texto (`text/plain`) e 2 serviam página HTML genérica, já corrigidos na ficha. **37 dos 115 domínios (32%) já publicam `llms.txt`**, um sinal de que parte da concorrência já mira a descoberta por IA.
- O gerador recusa: id repetido, região fora das cinco, ficha sem site ou sem evidência, nota de avaliação sem fonte, mesmo endereço em duas fichas e a JP Clínica.

## 4. Campos com limite conhecido

| Campo                                     | Limite                                                                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `rating`, `review_count`                  | `unknown` em todas as fichas: a nota do Google não foi acessada (sem raspagem). Notas exibidas pelos próprios sites são autodeclaradas e não entraram. |
| `google_business_profile_url`             | Não identificado na maior parte; só quando o site linka o perfil                                                                                       |
| `private_or_insurance`, `insurance_names` | Só o que o site declara: 118 fichas ficaram `unknown`                                                                                                  |
| `organic_pages`                           | Aproximado: total do sitemap (parte A) ou links internos da página lida (parte B); os dois métodos não são comparáveis entre si                        |
| `content_depth`                           | Avaliado pela página inicial e pelo sitemap, não pelo site inteiro                                                                                     |
| `AI_mentions`                             | `not_tested` em todas: depende da rodada do benchmark de IA                                                                                            |
| Acessibilidade e contraste                | Só `lang` e presença de `alt` na página lida; contraste não avaliado                                                                                   |

Dado não encontrado é `unknown`, nunca zero.

## 5. Score interno de força digital observada (0 a 10)

Para ordenar e comparar, **não** para ranquear clínicas nem prever posição no Google:

| Componente                                     |    Pontos |
| ---------------------------------------------- | --------: |
| Profundidade de conteúdo: alto / médio / baixo | 4 / 2 / 0 |
| Meta description presente                      |         1 |
| Canonical presente                             |         1 |
| JSON-LD presente                               |         1 |
| `sitemap.xml` com status 200                   |         1 |
| `llms.txt` com status 200 e conteúdo de texto  |         1 |
| Endereço e mapa visíveis na página             |         1 |

Mediana por região: Norte 7, Sul 6, Leste 7, Oeste 7, Centro 8. Distribuição: 66% das unidades têm 6 pontos ou mais.

Limites: o score mede presença de sinais, não a qualidade do texto, a ética da comunicação, a experiência do paciente ou a qualidade clínica. Dois métodos de coleta (partes A e B) produzem textos de sinal diferentes, normalizados por expressões regulares. Pequenas diferenças de 1 ponto não têm significado.

## 6. Como usar

- **Proximidade (Norte):** os 9 concorrentes aprofundados da Norte (`benchmark_top30_sp.md`) disputam o mesmo Local Pack. Compare páginas por tratamento, sinais locais e conversão.
- **Municipal:** a matriz `matriz_oportunidades_tratamento_regiao.csv` cruza oferta concorrente com perguntas do benchmark por tratamento e região. A contagem é da amostra levantada, não do mercado.
- **Não copiar:** textos, fotos, depoimentos e identidade dos concorrentes ficam fora. O benchmark serve para achar lacunas, não modelos para imitar.

## 7. Próxima atualização

Trimestral, com a mesma ficha. Uma unidade nova só entra com o site próprio conferido. Unidades fechadas saem com motivo registrado e não são apagadas do histórico.
