# Plano de crescimento: visibilidade, confiança das máquinas e agendamento (São Paulo)

Data: 12/12/2026 · Resposta ao prompt "Top 1 capital" (consórcio de growth, SEO, AEO e GEO). Usa dados reais deste repositório (148 concorrentes verificados, 153 páginas de dúvida no ar, JSON-LD de produção, Lighthouse e PageSpeed de hoje).

## 0. O que muda em relação ao pedido, e por quê

| Pedido                                                                    | O que fazemos                                                                        | Motivo                                                                                                                                               |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Top 1 absoluto", "a melhor de SP", "forçar as IAs"                       | Maximizar a chance de ela ser a resposta **certa** nas perguntas em que é pertinente | Nenhum ajuste obriga Google ou IA a citar alguém; e o Código de Ética Odontológica (art. 44) proíbe superlativos ("a melhor", "nº 1") na publicidade |
| Schema `Physician` e `MedicalBusiness` além de `Dentist`                  | Manter `Dentist` (que já é um `MedicalBusiness`) + `Person` ligados por `@id`        | `Physician` é para médicos; duplicar entidades confunde o grafo                                                                                      |
| Injetar LSI ("Elite da Odontologia SP", "sedação consciente")             | Cobrir os assuntos de verdade, com páginas úteis                                     | Repetir termos é keyword stuffing; sedação não é oferecida                                                                                           |
| API de indexação do Google para os clusters                               | Sitemap + Search Console (já feitos)                                                 | A Indexing API é só para vagas de emprego e transmissões ao vivo; usar para outras páginas viola os termos                                           |
| Avaliações com palavras-chave induzidas ("melhor implante na Zona Norte") | Pedir avaliação a todos os pacientes, sem roteiro, sem recompensa                    | Roteiro e seleção de quem avalia violam as regras de avaliações do Google; superlativo viola o CFO                                                   |
| Robots.txt com GPTBot, Google-Extended, CCBot, PerplexityBot              | **Feito**, com os bloqueios de `/admin` e `/api/` repetidos em cada grupo            | Ver `src/app/robots.ts`. Robots.txt não bloqueia scraper malicioso; o que protege o painel é a senha                                                 |

## 1. Entidade e autoridade

### 1.1 Gap frente às clínicas de bairros nobres (dados do benchmark)

As 5 com maior força digital observada em Itaim Bibi, Pinheiros e Perdizes (score interno 10/10; metodologia em `metodologia_concorrentes.md`): Portal do Sorriso (Pinheiros, 257 páginas no sitemap), Clínica Joana Ozi (Itaim Bibi), Domo Odontologia (Pinheiros), Flori Odontologia (Perdizes) e LL Pucci (Perdizes). Ticket médio não é público: não foi estimado.

| Dimensão                                                 | Concorrentes nobres                    | Site da Dra. Ana hoje                                              | Gap real                        |
| -------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------ | ------------------------------- |
| Técnica (title, canonical, JSON-LD, sitemap, `llms.txt`) | Completa                               | Completa; PageSpeed mobile 100/100/100/100; CLS 0                  | **Nenhum**                      |
| Profundidade de conteúdo                                 | Até ~250 páginas                       | 19 páginas + 153 dúvidas revisadas por ela + política editorial    | Pequeno; 16 artigos em rascunho |
| Revisão profissional explícita                           | Rara                                   | Linha "Texto revisado pela Dra. Ana, CRO-SP 177801" + `reviewedBy` | **Vantagem**                    |
| Perfil no Google, avaliações, tempo de mercado           | Fortes (avaliações visíveis em vários) | Sem perfil próprio (D-15), sem avaliações próprias                 | **O maior gap**                 |
| Menções externas (imprensa, diretórios, instituições)    | Variável                               | Lattes, Instagram                                                  | Grande                          |

Conclusão: o gap não é técnico. Está em reputação verificável fora do site (Perfil no Google, avaliações reais, menções), que é o que IAs e o Google usam para confiar.

### 1.2 Proposta de valor (sem superlativo)

"Atendimento particular, sem pressa, com o diagnóstico explicado e o plano decidido junto com o paciente, inclusive para quem tem medo de dentista. Um consultório na Zona Norte que recebe pacientes de toda São Paulo."

Por que funciona: é verdade (está nas páginas aprovadas), diferencia das redes (tempo e explicação) e casa com as dúvidas reais (medo, segunda opinião, plano por etapas). "Luxo acessível" e "referência" ficam de fora: soam como promessa e não têm prova pública.

### 1.3 Mapa semântico (assuntos a cobrir, não palavras a repetir)

- **Entidades:** Dra. Ana Beatriz Lemos Souza · cirurgiã-dentista · CRO-SP 177801 · Vila Bruna · Freguesia do Ó · Zona Norte · São Paulo · Av. Edgar Facó (referência) · atendimento particular.
- **Serviços:** avaliação odontológica, limpeza e prevenção, restaurações em resina, clareamento com acompanhamento, avaliação de implante, cirurgia oral, dentes inclusos/siso.
- **Intenções:** primeira consulta, segunda opinião, plano por etapas, orçamento depois do exame, medo/ansiedade, urgência com sinais de alerta, cuidados pós-extração, sensibilidade.
- Já cobertos por 153 páginas; o que falta vem das pautas de 90 dias.

## 2. SEO técnico e semântico

### 2.1 Cinco pilares × dez subtemas (já publicados, revisados pela Dra. Ana)

Cada pilar liga a página principal ao grupo de dúvidas (links internos feitos hoje em todas as páginas com bloco de perguntas).

**Primeira consulta e avaliação** (`/primeira-consulta`, `/tratamentos/avaliacao-odontologica`; 30 dúvidas): o que uma avaliação completa inclui · segunda opinião · radiografia na avaliação · o que o dentista observa no exame · o exame machuca? · avaliação na gravidez · plano de tratamento · entender o diagnóstico · remédios importam? · pressão alta ou diabetes.

**Siso, dentes inclusos e cirurgia oral** (`/tratamentos/cirurgia-buco-maxilo-facial`, `/tratamentos/cirurgia-oral`; 19): sinais para avaliar o siso · o que comer depois · o que a radiografia mostra · anestesia local · trabalhar no dia seguinte · inchaço · sangramento normal · fumar depois · alveolite · extração é a única opção?

**Avaliação de implante e reposição de dentes** (`/tratamentos/implante`; 8 publicadas + 2 a criar): alternativas ao implante · osseointegração · enxerto ósseo · fumante · higiene do implante · tempo depois da extração · perda de dente e osso · gengivite e implante · _(a criar: "implante e próteses: diferenças" e "como é a avaliação para implante", depois da decisão D-04 sobre escopo)_.

**Clareamento, restaurações e estética do sorriso** (`/tratamentos/clareamento-dental`, `/tratamentos/restauracoes`; 21): restaurar ou extrair · o que causa a cárie · cárie sem dor · resina escurece? · quando trocar restauração antiga · sensibilidade depois · mordida estranha · toda cárie inicial precisa de restauração? · dente quebrado · cuidados com restauração nova (mais as de clareamento: sensibilidade, duração, gravidez, restaurações).

**Medo de dentista e atendimento acolhedor** (`/medo-de-dentista`; 15): como perder o medo · odontofobia · medo de agulha · pedir pausa · respiração · vergonha do estado dos dentes · experiência ruim antes · barulho do motor · criança com medo · o medo piora a saúde da boca?

Público de maior renda: as páginas respondem o que esse público pergunta (segunda opinião, plano por etapas, tempo de atendimento, estética com acompanhamento), sem linguagem de luxo.

### 2.2 Schema em produção (código exato, conferido hoje)

`Dentist` (`#dentist`): nome, descrição, URL, logo, telefone, e-mail, `medicalSpecialty: Dentistry`, endereço (R. Rio Verde, 1029, 02934-201), **`geo` -23.4884235, -46.7046298**, `hasMap`, `areaServed` (Vila Bruna, Freguesia do Ó, Zona Norte e a cidade de São Paulo), `contactPoint`, `ReserveAction` para `/agendamento`, `founder` → `#person`, `knowsAbout`, `sameAs` Instagram, catálogo com os 8 tratamentos.
`Person` (`#person`): Dra. Ana Beatriz Lemos Souza, cirurgiã-dentista, `hasCredential` **CRO-SP 177801**, `worksFor` → `#dentist`, `sameAs` Instagram e Lattes.
Mais `WebSite`, `FAQPage` (home e páginas de apoio), `MedicalWebPage` com `reviewedBy` nas dúvidas e `BreadcrumbList`. Gerado em `src/lib/seo.ts`; validado no build pelo `check-site`.

Não incluímos de propósito: `AggregateRating`/`Review` (não há avaliações próprias publicadas), `openingHours` (horário não confirmado), especialidades.

### 2.3 Core Web Vitals: as 5 melhorias com evidência

PageSpeed mobile já dá 100 (LCP 1,1 s, CLS 0). Os pontos que o relatório ainda aponta:

1. **JavaScript legado:** cerca de 12 KiB de polyfills; ajustar o `browserslist` para navegadores modernos.
2. **Entrega de imagens:** conferir tamanhos e formato AVIF da foto da capa no celular.
3. **Descoberta do recurso de LCP:** na home, o LCP é texto; garantir que a fonte de títulos não atrase a primeira pintura (`font-display: swap` já está; avaliar o `preload` só da fonte do H1).
4. **TBT da home (165 ms no Lighthouse local):** reduzir JS de cliente nos componentes da capa.
5. **Monitorar dados de campo:** quando houver tráfego (CrUX), acompanhar LCP, INP e CLS no Search Console.

### 2.4 Sitemap e descoberta

O sitemap é gerado do código: só páginas canônicas, com `lastmod` real nas que mostram data. As dúvidas entram sozinhas ao serem aprovadas. Foi enviado ao Google e ao Bing hoje. Prioridade de descoberta vem dos links internos, que hoje ligam todas as páginas principais às dúvidas do tema.

### 2.5 Backlinks e menções locais legítimas

Tipos de fonte, sem compra de link: portais e jornais de bairro da Zona Norte (Freguesia, Pirituba, Brasilândia, Casa Verde) com pauta educativa; associações de bairro e escolas (palestra real); diretórios de saúde com perfil gratuito e dados iguais aos do site; instituição de formação (perfil de egressa, se existir); APCD e ABO (se for associada); fornecedores e parceiros reais com página de "onde atendemos" verdadeira. Detalhes e estado: `plano_autoridade_digital_pr.md`.

## 3. GEO e AEO

### 3.1 Quinze fontes para consenso (todas verdadeiras e sob controle dela)

1. Perfil da Empresa no Google (após D-15) · 2. Bing Places · 3. Apple Business Connect (Mapas da Apple) · 4. Currículo Lattes atualizado · 5. LinkedIn profissional · 6. Instagram com nome, CRO e endereço iguais · 7. Consulta pública do CRO-SP (já existe; conferir dados) · 8. Doctoralia ou diretório equivalente, perfil gratuito · 9. Página de egressa na instituição de formação · 10. APCD/ABO, se associada · 11. Jornal ou portal de bairro (pauta educativa) · 12. Associação comercial ou de moradores da região · 13. Palestra em escola/UBS com registro público da instituição · 14. Podcast ou vídeo educativo de canal local · 15. Avaliações reais no Perfil do Google.

Regra para todas: nome, CRO, endereço, telefone e site idênticos aos do site; nada de "a melhor".

### 3.2 Pergunta → resposta direta → prova → próximo passo

As 153 páginas de dúvida já seguem esse formato: a pergunta é o H1, a resposta direta vem logo abaixo, o corpo traz as explicações, a prova é a revisão nomeada (CRO) com fonte quando houver, e o fecho leva ao WhatsApp. Para as páginas de tratamento, o próximo passo é abrir cada uma com a resposta direta da principal dúvida do assunto. Isso fica para depois da decisão D-02 (durações).

### 3.3 Pedido de avaliação (cinco modelos de acordo com as regras)

Valem para **todos** os pacientes atendidos, sem filtro, sem brinde nem desconto, e sem sugerir o que escrever:

1. **WhatsApp, no dia seguinte:** "Olá, [nome]! Obrigada pela visita ontem. Se quiser contar como foi o seu atendimento, sua avaliação no Google ajuda outras pessoas a conhecer o consultório: [link]. Fique à vontade, a opinião é sua."
2. **Cartão no consultório (QR code):** "Sua opinião ajuda outras pessoas. Avalie o atendimento no Google: aponte a câmera para o código."
3. **E-mail após o fim de um tratamento:** "Concluímos o seu plano de cuidado. Se quiser, conte no Google como foi a sua experiência: [link]. Obrigada pela confiança."
4. **Lembrete único, uma semana depois, só se a pessoa não respondeu:** "Passando para lembrar, sem compromisso: se quiser avaliar o atendimento, o link é [link]."
5. **Resposta a avaliações (pública):** agradecer sem confirmar que a pessoa é paciente, sem citar tratamento nem dado de saúde: "Obrigada pela mensagem! Ficamos felizes em receber você."

## 4. Noventa dias

| Mês | Infraestrutura e conteúdo                                                                                                                                                                           | Autoridade                                                                          | Medição                                                                                        |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 1   | Feito: CWV (PageSpeed 100), schema, robots, sitemap, Search Console e Bing verificados, 153 dúvidas, política editorial, links internos. A fazer: ativar a central editorial; revisar os 16 artigos | Decidir D-15 e criar o Perfil no Google se elegível; Lattes e LinkedIn              | Primeira leitura do Search Console e do Bing; linha de base da amostra de 60 perguntas nas IAs |
| 2   | Publicar artigos aprovados (2 a 4 por semana); completar o pilar de implante                                                                                                                        | Pedidos de avaliação para todos os atendidos; 2 pautas locais; diretórios gratuitos | Comparar com a linha de base (sem leitura de tendência com 2 pontos)                           |
| 3   | Ajustar títulos e respostas diretas pelas consultas reais do Search Console                                                                                                                         | Menções conquistadas; Bing Places e Apple                                           | Rodada completa das 320 perguntas; relatório por região e tema                                 |

Indicadores: impressões e cliques sem marca (Search Console), presença e citação nas IAs nas perguntas pertinentes, ligações e rotas pedidas no Perfil do Google, solicitações pelo formulário e conversas no WhatsApp registradas pela equipe. Nenhuma meta numérica antes da linha de base.
