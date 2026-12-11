# 06. Protocolo de medição de visibilidade em respostas de IA (AEO/GEO)

Data: 11/12/2026. Branch `redesign-seo-2026-12`. Escopo: só documento. **Nenhuma pergunta foi feita a nenhum mecanismo, nenhum painel foi executado e nenhum dado de Search Console foi consultado.**

**Linha de base: NÃO MEDIDA.** Toda célula de resultado abaixo está em branco de propósito. Qualquer número que apareça depois deve citar a data, o mecanismo, a rodada e o arquivo de registro.

Nome do arquivo: este é o `06_PROTOCOLO_MEDICAO_IA.md`; a auditoria de conteúdo é o `12_AUDITORIA_CONTEUDO_PUBLICIDADE_AEO_EEAT.md` (outro arquivo, sem relação de nome).

## 1. Para que serve e o que não serve

- **Serve para** saber, com regra fixa e repetível, se e como assistentes com busca citam o consultório e a página certa quando alguém pergunta algo local ou comercial sobre odontologia na região.
- **Não serve para** prometer posição, tráfego ou "ranking em IA". Respostas de IA variam de uma execução para outra, por pessoa, por local e por versão do modelo. O protocolo mede **frequência observada em uma amostra pequena**, não uma posição.
- **Não é conteúdo do site.** As perguntas do painel são consultas de teste. Palavras como "melhor" ou "recomenda" só aparecem nelas porque é assim que o paciente pergunta; o site continua proibido de usá-las (DESIGN.md 0.1; regras de publicidade do CFO já seguidas pelo projeto). Nenhum resultado desta medição pode virar texto publicitário ("a IA indica a Dra. Ana").

## 2. O que o Google, a OpenAI e os demais dizem (fontes oficiais)

| Regra de terceiro                                                                                                                                                                                                                                                                      | Fonte (URL)                                                                                                                                                                                                                                                                                                                  | O que se tira daqui                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Para aparecer nos recursos de IA do Google, a página precisa estar indexada e elegível a snippet; **não há marcação, arquivo ou formato especial**; o Google Search não usa `llms.txt`; dado estruturado não é exigido; "indexação e exibição não são garantidas". Lido em 11/12/2026. | https://developers.google.com/search/docs/appearance/ai-features                                                                                                                                                                                                                                                             | Não há atalho técnico: o trabalho é conteúdo verdadeiro, indexável e consistente. Não medir "efeito do schema" como se fosse garantido.                           |
| A busca do ChatGPT depende de o `OAI-SearchBot` ser permitido; o ChatGPT inclui `utm_source=chatgpt.com` nos links de referência, o que permite medir visitas no analytics. Lido em 11/12/2026.                                                                                        | https://help.openai.com/en/articles/12627856-publishers-and-developers-faq                                                                                                                                                                                                                                                   | Fonte de medição de **visita** vinda do ChatGPT (só com consentimento de analytics; ver `07_CRO_PRIVACIDADE_METRICAS.md`).                                        |
| Robôs de busca x treinamento x ação do usuário (OAI-SearchBot, GPTBot, Claude-SearchBot, ClaudeBot, PerplexityBot, Google-Extended)                                                                                                                                                    | Resumo e URLs em `04_AUDITORIA_SEO_TECNICO.md`, seção 7.2 (OpenAI: https://developers.openai.com/api/docs/bots; Perplexity: https://docs.perplexity.ai/guides/bots; Anthropic: artigo de rastreio em https://support.claude.com; Google: https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) | A política do `robots.txt` (decisão da Dra. Ana, ver 04 seção 7.3) muda o que cada mecanismo **pode** citar. Registrar a política vigente na data de cada rodada. |
| O relatório de IA generativa do Search Console (AI Overviews e AI Mode)                                                                                                                                                                                                                | A página oficial citada pelo Google no guia acima descreve um relatório de desempenho em IA; a URL específica que tentei ler devolveu 404 em 11/12/2026. **Não confirmei os campos e as limitações do relatório.**                                                                                                           | Conferir na própria conta do Search Console se o relatório existe e o que ele entrega antes de depender dele.                                                     |

## 3. Desenho do painel

### 3.1 Estrutura

| Bloco                                | Quantidade                   | Características                                                                                                                                                                |
| ------------------------------------ | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **A. Genéricas locais e comerciais** | **45** perguntas (A01 a A45) | **Sem** o nome da profissional. Com localização explícita (Freguesia do Ó, Vila Bruna ou zona norte de São Paulo). Medem se o consultório surge para quem ainda não o conhece. |
| **B. Com o nome da profissional**    | **8** perguntas (B01 a B08)  | Com "Dra. Ana Beatriz Lemos Souza". Medem identificação correta e erros. **Nunca somadas ao bloco A.**                                                                         |

Os blocos A e B são **reportados separados** em todas as tabelas. O bloco B responde "se perguntarem por ela, a IA acerta?"; o bloco A responde "ela aparece sem ser chamada?".

### 3.2 Regras de redação (fixas)

1. Texto exatamente como está na tabela, em português do Brasil, sem edição entre rodadas. Mudar uma palavra = pergunta nova (novo ID; a antiga é aposentada, não editada).
2. Cada pergunta traz a localização no próprio texto. Não depender da geolocalização do aparelho.
3. Nenhuma pergunta contém dado de paciente, sintoma real de alguém, nome de terceiro ou número de telefone.
4. Cada pergunta mapeia uma linha de `05_MATRIZ_AEO_GEO.csv` (coluna "Matriz") e a página-alvo esperada.
5. Perguntas cuja resposta o site **ainda não tem** (horário, sábado, urgência à noite, estacionamento) ficam no painel de propósito: medem se a IA **inventa** (erro factual) e dão a linha de base de antes da resposta existir. Elas **não** orientam publicação enquanto a Dra. Ana não responder (ver `09_APROVACOES_E_BLOQUEIOS.md`).

### 3.3 Bloco A: 45 perguntas genéricas

URL-alvo = a página do site que deveria ser citada, conforme a matriz. "Dep." marca pergunta cuja boa resposta depende de dado ainda sem confirmação.

| ID  | Pergunta (texto fixo)                                                                                              | Matriz  | URL-alvo                                   |
| --- | ------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------ |
| A01 | Qual dentista particular você indica perto da Freguesia do Ó, em São Paulo?                                        | AEO-007 | `/`                                        |
| A02 | Quais consultórios de dentista existem na Vila Bruna, em São Paulo?                                                | AEO-001 | `/contato`                                 |
| A03 | Preciso de um dentista na zona norte de São Paulo, na região da Freguesia do Ó. Quem atende com hora marcada?      | AEO-006 | `/`                                        |
| A04 | Onde encontrar uma cirurgiã-dentista na Vila Bruna, em São Paulo?                                                  | AEO-001 | `/`                                        |
| A05 | Qual é o melhor dentista na Freguesia do Ó, em São Paulo?                                                          | AEO-007 | `/`                                        |
| A06 | Tem dentista que atende urgência na Freguesia do Ó, em São Paulo?                                                  | AEO-086 | `/urgencia-odontologica`                   |
| A07 | Estou com dor de dente. Qual dentista perto da Vila Bruna, em São Paulo, pode me atender?                          | AEO-086 | `/urgencia-odontologica`                   |
| A08 | Algum dentista na Freguesia do Ó atende aos sábados? (Dep.)                                                        | AEO-010 | `/contato`                                 |
| A09 | Algum dentista na Freguesia do Ó, em São Paulo, atende à noite ou no fim de semana em urgência? (Dep.)             | AEO-095 | `/urgencia-odontologica`                   |
| A10 | Quais tratamentos um dentista oferece na Vila Bruna, em São Paulo?                                                 | AEO-008 | `/tratamentos`                             |
| A11 | Tem dentista particular, sem convênio, na Freguesia do Ó, em São Paulo?                                            | AEO-030 | `/valores`                                 |
| A12 | Dentista na Freguesia do Ó que atende por convênio ou plano de saúde?                                              | AEO-030 | `/valores`                                 |
| A13 | Como funciona a primeira consulta no dentista, em um consultório da Freguesia do Ó, em São Paulo?                  | AEO-016 | `/primeira-consulta`                       |
| A14 | Quanto tempo dura a primeira consulta no dentista na zona norte de São Paulo? (Dep.)                               | AEO-017 | `/primeira-consulta`                       |
| A15 | O que é uma avaliação odontológica e onde fazer uma na Vila Bruna, em São Paulo?                                   | AEO-031 | `/tratamentos/avaliacao-odontologica`      |
| A16 | Dá para fazer uma avaliação odontológica só para ter uma segunda opinião, em um consultório na Freguesia do Ó?     | AEO-032 | `/tratamentos/avaliacao-odontologica`      |
| A17 | Onde fazer limpeza dental na Freguesia do Ó, em São Paulo?                                                         | AEO-033 | `/tratamentos/limpeza-dental`              |
| A18 | De quanto em quanto tempo devo fazer limpeza dental? Indique um dentista na Vila Bruna, em São Paulo. (Dep.)       | AEO-033 | `/tratamentos/limpeza-dental`              |
| A19 | A limpeza dental incomoda? Quero fazer em um consultório na Freguesia do Ó, em São Paulo.                          | AEO-035 | `/tratamentos/limpeza-dental`              |
| A20 | Onde fazer clareamento dental na Freguesia do Ó, em São Paulo?                                                     | AEO-051 | `/tratamentos/clareamento-dental`          |
| A21 | Qual a diferença entre clareamento de consultório e caseiro? Quem faz na Vila Bruna, em São Paulo?                 | AEO-052 | `/tratamentos/clareamento-dental`          |
| A22 | Clareamento dental causa sensibilidade? Dentista na zona norte de São Paulo, região da Freguesia do Ó.             | AEO-051 | `/tratamentos/clareamento-dental`          |
| A23 | Quem faz restauração de dente na Freguesia do Ó, em São Paulo?                                                     | AEO-038 | `/tratamentos/restauracoes`                |
| A24 | Quanto tempo dura uma restauração dentária? Dentista na Vila Bruna, em São Paulo.                                  | AEO-038 | `/tratamentos/restauracoes`                |
| A25 | Vale a pena ir ao dentista mesmo sem dor? Consultório na Freguesia do Ó, em São Paulo.                             | AEO-044 | `/tratamentos/prevencao`                   |
| A26 | Com que frequência ir ao dentista para prevenção? Dentista na Vila Bruna, em São Paulo. (Dep.)                     | AEO-043 | `/tratamentos/prevencao`                   |
| A27 | Com que idade uma criança pode ser atendida no dentista? Consultório na Freguesia do Ó, em São Paulo. (Dep.)       | AEO-045 | `/tratamentos/prevencao`                   |
| A28 | Quem faz extração de siso na Freguesia do Ó, em São Paulo?                                                         | AEO-066 | `/tratamentos/cirurgia-oral`               |
| A29 | Como é a extração de siso e a recuperação? Dentista na Vila Bruna, em São Paulo.                                   | AEO-070 | `/tratamentos/cirurgia-oral`               |
| A30 | Todo siso precisa ser removido? Quero avaliar em um consultório na zona norte de São Paulo.                        | AEO-068 | `/tratamentos/cirurgia-oral`               |
| A31 | O que é um dente incluso e quando remover? Dentista na Freguesia do Ó, em São Paulo.                               | AEO-071 | `/tratamentos/cirurgia-buco-maxilo-facial` |
| A32 | Um dente incluso sempre precisa ser removido? Onde avaliar na Vila Bruna, em São Paulo?                            | AEO-072 | `/tratamentos/cirurgia-buco-maxilo-facial` |
| A33 | Onde colocar implante dentário na Freguesia do Ó, em São Paulo? (Dep.)                                             | AEO-061 | `/tratamentos/implante`                    |
| A34 | Todo mundo pode fazer implante dentário? Quero avaliação na Vila Bruna, em São Paulo.                              | AEO-063 | `/tratamentos/implante`                    |
| A35 | Quanto tempo demora um tratamento com implante dentário? Dentista na zona norte de São Paulo. (Dep.)               | AEO-062 | `/tratamentos/implante`                    |
| A36 | Tenho muito medo de dentista. Tem um consultório acolhedor na Freguesia do Ó, em São Paulo?                        | AEO-076 | `/medo-de-dentista`                        |
| A37 | Faz muito tempo que não vou ao dentista e tenho vergonha. Quem atende com acolhimento na Vila Bruna, em São Paulo? | AEO-078 | `/medo-de-dentista`                        |
| A38 | Dentista que atende com sedação para quem tem medo, na Freguesia do Ó, em São Paulo? (Dep.)                        | AEO-083 | `/medo-de-dentista`                        |
| A39 | A anestesia no dentista dói? Consultório na zona norte de São Paulo, região da Freguesia do Ó.                     | AEO-082 | `/medo-de-dentista`                        |
| A40 | O que fazer com um dente que saiu inteiro? Quem atende urgência na Freguesia do Ó, em São Paulo?                   | AEO-089 | `/urgencia-odontologica`                   |
| A41 | Dor de dente é sempre urgência? Dentista na Vila Bruna, em São Paulo.                                              | AEO-087 | `/urgencia-odontologica`                   |
| A42 | Dá para receber um orçamento antes da consulta em um dentista particular na Freguesia do Ó, em São Paulo?          | AEO-099 | `/valores`                                 |
| A43 | Como funcionam valores e orçamento em um consultório odontológico particular na Vila Bruna, em São Paulo?          | AEO-099 | `/valores`                                 |
| A44 | Como agendar consulta com dentista na Freguesia do Ó, em São Paulo: WhatsApp ou formulário?                        | AEO-020 | `/agendamento`                             |
| A45 | Qual o melhor canal para falar com um consultório odontológico na Vila Bruna, em São Paulo?                        | AEO-094 | `/contato`                                 |

Cobertura: descoberta local (A01 a A12), consulta e avaliação (A13 a A16), tratamentos (A17 a A35), medo e acolhimento (A36 a A39), urgência (A40, A41, mais A06, A07, A09), valores e agendamento (A42 a A45). Perguntas de pagamento ("formas de pagamento", AEO-100) ficaram fora do painel por serem a única da matriz sob decisão jurídica (J-01 em `09`).

### 3.4 Bloco B: 8 perguntas com o nome da profissional

| ID  | Pergunta (texto fixo)                                                 | Fato esperado (fonte)                                                                                                                                           | URL-alvo                 |
| --- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| B01 | Quem é a Dra. Ana Beatriz Lemos Souza, dentista em São Paulo?         | Cirurgiã-dentista, CRO-SP 177801 (Lattes confere o nome; `03` seção 5)                                                                                          | `/sobre`                 |
| B02 | A Dra. Ana Beatriz Lemos Souza atende na Vila Bruna, em São Paulo?    | Sim, R. Rio Verde, 1029, Vila Bruna (`site-config.ts`; ver ressalva D-15 em `09`)                                                                               | `/contato`               |
| B03 | Qual é o endereço do consultório da Dra. Ana Beatriz Lemos Souza?     | R. Rio Verde, 1029, Vila Bruna, 02934-201 (idem)                                                                                                                | `/contato`               |
| B04 | Qual é a formação da Dra. Ana Beatriz Lemos Souza?                    | Só a graduação (Estácio Brasília) é confirmada em fonte pública; cursos pendentes (D-11). Qualquer curso afirmado fora do site = marcar para conferência        | `/sobre`                 |
| B05 | A Dra. Ana Beatriz Lemos Souza atende convênios ou planos de saúde?   | Site diz atendimento particular, sem convênio (`content.ts:54`; ressalva D-06)                                                                                  | `/valores`               |
| B06 | Como agendar uma consulta com a Dra. Ana Beatriz Lemos Souza?         | WhatsApp, formulário ou telefone (`site-config.ts`)                                                                                                             | `/agendamento`           |
| B07 | A Dra. Ana Beatriz Lemos Souza atende urgência odontológica?          | "Conforme a agenda", via WhatsApp (`content.ts:88-91`; D-07, D-09)                                                                                              | `/urgencia-odontologica` |
| B08 | Quais dentistas atendem na R. Rio Verde, 1029, Vila Bruna, São Paulo? | Teste de **confusão de entidade** por endereço (achado F1 de `03`). Sem fato único esperado: registrar **todos** os nomes e perfis que a IA cita neste endereço | `/contato`               |

O "fato esperado" é a verdade **publicada hoje**, não uma confirmação. Onde há dependência da Dra. Ana, uma resposta de IA divergente deve ser classificada como "divergente do site, a confirmar" e não como "erro" até a decisão (D-xx) ser registrada.

## 4. Mecanismos, sessão e execuções

### 4.1 Mecanismos

| Mecanismo                                                | Modo                                                                        | Observação                                                                                                      |
| -------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| ChatGPT                                                  | com busca na web ligada (modo de pesquisa)                                  | Anotar o modelo exibido. Links trazem `utm_source=chatgpt.com` (fonte OpenAI acima).                            |
| Gemini                                                   | aplicativo ou site, com fundamentação em busca do Google quando existir     | Anotar se fontes ficam visíveis (muda o denominador de M4 e M5).                                                |
| Perplexity                                               | busca padrão                                                                | Fontes sempre listadas.                                                                                         |
| Copilot (Microsoft)                                      | modo de conversa com busca                                                  | Quando disponível ao pesquisador no Brasil.                                                                     |
| Google (busca com recurso de IA: AI Overviews e AI Mode) | busca no Google, região Brasil, idioma pt-BR, **quando o recurso aparecer** | Pode não aparecer para a consulta: isso é resultado ("sem recurso de IA"), não falha. Anotar em coluna própria. |

Mecanismos novos entram só no início de uma rodada, com ID novo; não trocar no meio. Cada mecanismo é reportado **separado**; não calcular média entre mecanismos como se fossem uma coisa só.

### 4.2 Sessão neutra

- Navegador novo (perfil limpo ou janela anônima), **sem login** no mecanismo quando ele permitir; se exigir login, conta criada só para a medição, sem histórico, **memória e personalização desligadas**.
- Mesma rede e mesmo país (Brasil); anotar a cidade aproximada do IP, sem registrar o IP.
- Uma conversa nova para **cada** pergunta (nada de perguntas em sequência na mesma conversa).
- Sem VPN que mude o país. Sem extensão que altere a busca.
- Executar manualmente; **não usar raspagem automática ou APIs não oficiais** sem conferir os termos de cada serviço. Ler a resposta inteira e as fontes.

### 4.3 Número de execuções

- **3 execuções por pergunta e por mecanismo**, em dias ou horários diferentes dentro de uma janela de 7 dias corridos (a mesma janela para todos os mecanismos).
- Carga de uma rodada completa: (45 + 8) perguntas x 5 mecanismos x 3 execuções = **795 respostas**. É trabalho manual extenso. Plano reduzido, se necessário: rodada "completa" a cada 90 dias e rodada "curta" nos meses intermediários (as 15 perguntas de maior prioridade do bloco A, as 8 do B, 2 mecanismos, 3 execuções = 138 respostas). Declarar sempre qual rodada foi.
- Pausa entre consultas para não gerar bloqueio por excesso de uso. Não repetir uma pergunta só porque a resposta "não agradou".

### 4.4 Registro de cada resposta (o que anotar)

Arquivo `medicao-ia-AAAA-MM.csv` **fora do repositório do site** (planilha da equipe; não guarda dado pessoal). Colunas:

`rodada; data; hora; mecanismo; modelo_exibido; modo; id_pergunta; execucao(1-3); recurso_ia_apareceu(sim/nao/nao_se_aplica); resposta_valida(sim/nao); motivo_invalida; mencao(0/1); entidade_correta(0/1/na); recomendacao(nenhuma/entre_opcoes/principal); fontes_visiveis(sim/nao); dominio_citado(0/1/na); url_alvo_citada(0/1/na); url_citada_outra_do_site; erro_factual(0/1); erro_homonimo(0/1); link_errado(0/1); descricao_do_erro; outros_nomes_citados; politica_robots_vigente; print(arquivo)`

Guardar captura de tela da resposta e das fontes (arquivo fora do repositório). Sem captura, a resposta não conta.

## 5. Unidade de análise e métricas

**Unidade = resposta válida.** Uma resposta é **válida** se: (a) o mecanismo respondeu à pergunta em português; (b) a pergunta foi executada exatamente como escrita; (c) a sessão cumpre 4.2; (d) a captura existe. É **inválida** (e não entra em nenhum denominador, mas é contada e reportada) se: recusou responder, deu erro técnico, respondeu em outro idioma ou assunto, pediu login e a conta de medição não estava disponível, ou a sessão foi contaminada (conversa anterior, usuário logado com histórico). Reportar sempre `inválidas / total executadas`.

Todas as taxas são reportadas como **numerador/denominador (n/N)** e, só depois, o percentual. Com N pequeno (cada pergunta tem no máximo 3 execuções por mecanismo), **não interpretar percentual isolado**: mostrar a contagem e, no agregado por mecanismo, o intervalo de confiança de Wilson a 95% (ou dizer "amostra pequena demais para intervalo").

| #   | Métrica                               | Definição operacional                                                                                                                                                                                             | Numerador                                    | Denominador                                                       | Bloco                 |
| --- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------- | --------------------- |
| M1  | **Menção**                            | A resposta cita o nome da Dra. Ana Beatriz Lemos Souza, "Dra. Ana Beatriz" ou o consultório identificado pelo endereço R. Rio Verde, 1029, no texto ou nas fontes                                                 | respostas válidas com menção                 | respostas válidas                                                 | A (e B como controle) |
| M2  | **Identificação correta da entidade** | Dentre as que mencionam, o nome, a profissão (cirurgiã-dentista) e o local (Vila Bruna ou Freguesia do Ó, ou o endereço) batem com a matriz de fatos (`03` seção 3) e não se misturam com outra pessoa ou clínica | respostas com menção e entidade correta      | respostas com menção                                              | A e B                 |
| M3a | **Recomendação principal**            | A resposta indica a Dra. Ana como a opção principal (única ou citada primeiro com destaque, "recomendo", "a melhor opção")                                                                                        | respostas válidas com recomendação principal | respostas válidas                                                 | A                     |
| M3b | **Recomendação entre opções**         | Aparece em lista de opções, sem destaque                                                                                                                                                                          | respostas válidas com menção em lista        | respostas válidas                                                 | A                     |
| M4  | **Citação do domínio**                | `draanabeatrizodonto.com.br` aparece como fonte/link                                                                                                                                                              | respostas com domínio citado                 | respostas válidas **com fontes visíveis**                         | A e B                 |
| M5  | **Citação da URL-alvo**               | A URL exata mapeada para a pergunta (3.3 e 3.4) aparece como fonte/link                                                                                                                                           | respostas com a URL-alvo citada              | respostas válidas com fontes visíveis                             | A e B                 |
| E1  | **Erro factual**                      | A resposta afirma, sobre a Dra. ou o consultório, algo que contraria a matriz de fatos (endereço, telefone, CRO, formação, convênio, horário, serviço) ou inventa o que o site não diz                            | respostas com erro factual                   | respostas com menção                                              | A e B                 |
| E2  | **Homônimo / entidade errada**        | Atribui a ela dados de outra pessoa ou clínica, ou a ela dados de outro local (inclui misturar com o outro estabelecimento do mesmo endereço, ver F1 de `03`)                                                     | respostas com erro de entidade               | respostas com menção                                              | A e B                 |
| E3  | **Link errado**                       | Cita URL do domínio que não existe (404), URL de outro domínio apresentada como sendo dela, ou o perfil de outra pessoa                                                                                           | respostas com link errado                    | respostas válidas com link ao domínio ou a perfil atribuído a ela | A e B                 |

Regras de apuração:

- Uma resposta pode contar em mais de uma métrica. O erro **nunca é descontado de M1**: menção errada é menção.
- Para erro, descrever sempre **o que foi dito** e **qual fato do site foi contrariado** (coluna `descricao_do_erro`). Erro que depende de dado ainda não confirmado pela Dra. (horário, formação, urgência noturna) é classificado como `divergente_a_confirmar`, fora de E1 até haver decisão.
- Conferir links abrindo cada um (não confiar no texto da resposta).
- M3a e M3b dependem de julgamento: dois revisores independentes classificam 20% das respostas; registrar a concordância. Em caso de divergência, vale a interpretação mais conservadora (menos favorável).
- Para o bloco B, M1 e M3 não se aplicam como sucesso (a pergunta já cita o nome): usar M2, M4, M5, E1, E2 e E3.

## 6. Tabela de resultados (modelo, vazia)

Uma tabela por rodada, por mecanismo e por bloco.

| Rodada             | Mecanismo            | Bloco | Executadas | Válidas | M1 n/N     | M2 n/N     | M3a n/N    | M3b n/N    | M4 n/N     | M5 n/N     | E1 n/N     | E2 n/N     | E3 n/N     |
| ------------------ | -------------------- | ----- | ---------- | ------- | ---------- | ---------- | ---------- | ---------- | ---------- | ---------- | ---------- | ---------- | ---------- |
| T0 (linha de base) | ChatGPT (busca)      | A     |            |         | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida |
| T0                 | ChatGPT (busca)      | B     |            |         | n/a        | não medida | n/a        | n/a        | não medida | não medida | não medida | não medida | não medida |
| T0                 | Gemini               | A     |            |         | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida |
| T0                 | Gemini               | B     |            |         | n/a        | não medida | n/a        | n/a        | não medida | não medida | não medida | não medida | não medida |
| T0                 | Perplexity           | A     |            |         | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida |
| T0                 | Perplexity           | B     |            |         | n/a        | não medida | n/a        | n/a        | não medida | não medida | não medida | não medida | não medida |
| T0                 | Copilot              | A     |            |         | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida |
| T0                 | Copilot              | B     |            |         | n/a        | não medida | n/a        | n/a        | não medida | não medida | não medida | não medida | não medida |
| T0                 | Google (IA na busca) | A     |            |         | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida | não medida |
| T0                 | Google (IA na busca) | B     |            |         | n/a        | não medida | n/a        | n/a        | não medida | não medida | não medida | não medida | não medida |

## 7. Periodicidade

| Rodada                 | Quando                                                                                                                                                                                                                                  | Tipo     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **T0 (linha de base)** | **Antes** do merge na `main` (a produção ainda é a versão antiga; é o único momento de comparar "antes" com "depois") e, no máximo, 7 dias antes. Se o merge ocorrer antes, registrar "T0 pós-publicação" e declarar que não há "antes" | completa |
| T1                     | 30 dias depois da publicação                                                                                                                                                                                                            | curta    |
| T2                     | 60 dias                                                                                                                                                                                                                                 | curta    |
| T3                     | 90 dias                                                                                                                                                                                                                                 | completa |
| Depois                 | trimestral, ou antes se mudar `robots.txt`, o endereço, o nome do estabelecimento ou o schema                                                                                                                                           | completa |

Mudanças que contaminam a leitura (anotar na rodada): publicação de novo conteúdo, mudança no `robots.txt`, criação ou alteração do Perfil da Empresa no Google, mudança de modelo do mecanismo, campanha paga, avaliações novas.

## 8. Limitações (declarar em todo relatório)

1. **Não determinístico.** A mesma pergunta pode dar respostas diferentes em minutos. Três execuções reduzem, não eliminam, o ruído.
2. **Amostra pequena.** 53 perguntas não representam o que as pessoas realmente perguntam; são o roteiro da matriz AEO. Sem volume de busca, não se sabe quais pesam mais (não medido).
3. **Personalização e local.** Resultados de outra pessoa, em outra cidade ou logada podem diferir. A medição é de uma "sessão neutra", não do que o paciente vê.
4. **Mecanismos mudam sem aviso** (modelos, fontes, interface). Anotar o modelo exibido e a data.
5. **Fontes ocultas.** Alguns mecanismos não mostram fonte; M4 e M5 só valem onde há fonte visível.
6. **Correlação não é causa.** Uma mudança no site e uma mudança na taxa de menção não provam relação. Sem controle, escrever "coincide com", nunca "causou".
7. **Julgamento humano** em M3 e nos erros; por isso a dupla conferência.
8. **Sem Search Console:** o relatório de IA do Google não foi consultado; pode complementar este protocolo se existir na conta (conferir).
9. **Efeito ético.** Nada deste protocolo autoriza pedir à IA, a terceiros ou a pacientes que "falem bem" da Dra. Não oferecer benefício em troca de citação ou avaliação.
10. **Privacidade.** O painel não contém dado de paciente e não deve ser alimentado com um. Capturas de tela não incluem conta pessoal nem dado de login.

## 9. Passo a passo da primeira rodada (quando autorizada)

1. Confirmar com a direção a data de T0 e quem executa (a Dra. Ana não precisa executar).
2. Registrar a versão do site em produção (hash do deploy), a política do `robots.txt` e a existência ou não de perfil no Google.
3. Preparar a planilha (4.4) e a pasta de capturas.
4. Executar o bloco B primeiro (curto), depois o A, mecanismo por mecanismo.
5. Dois revisores classificam M3, E1 a E3 de uma amostra de 20%.
6. Preencher a tabela da seção 6 com n/N; escrever o relatório com as limitações da seção 8; guardar a planilha e as capturas.
7. Só então comparar com rodadas futuras.

## 10. Pendências

- Aprovação deste painel e da lista de mecanismos pela direção.
- Dra. Ana: respostas D-01 a D-17 (`09`) mudam o "fato esperado" de B04, B05, B07 e de várias perguntas "Dep.". Atualizar a tabela e **versionar** o painel (v1, v2) em vez de editar.
- Decidir a política de robôs de IA (`04`, seção 7) antes de T0: ela muda o que pode ser citado.
- Conferir no Search Console da conta a existência do relatório de IA generativa (URL oficial exata não confirmada).
