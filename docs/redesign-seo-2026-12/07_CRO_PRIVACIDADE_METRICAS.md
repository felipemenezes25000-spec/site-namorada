# 07. CRO, privacidade e métricas (do contato ao comparecimento)

Data: 11/12/2026. Branch `redesign-seo-2026-12`. Escopo: só documento. **Nada foi ativado**: nenhum ID de GTM, GA4, Ads ou Meta Pixel foi configurado, nenhum evento foi disparado, nenhum formulário ou WhatsApp foi acionado, nenhum dado de paciente foi consultado.

Convenção: **[código]** = lido em arquivo da branch; **[doc]** = lido em documento do projeto; **[fonte oficial]** = com URL; **[hipótese]** = inferência; **não medido** = sem dado.

## 1. A jornada e onde cada passo é (ou não é) visível

```
Busca / IA / Instagram / indicação
        |
   VISITA  ------>  CONTATO  ------>  AGENDAMENTO  ------>  COMPARECIMENTO  ------> (retorno / continuidade)
 (página vista)   (clique ou envio)   (horário marcado)     (paciente veio)
```

| Etapa          | O que realmente acontece                                 | O que o site consegue saber                                                                                                                                                                   | O que o site **não** sabe                                               |
| -------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Visita         | A pessoa abre uma página                                 | Com consentimento: página, origem de campanha (UTM, gclid), evento de clique. Sem consentimento: nada vai a ferramenta de terceiros além do modo avançado do Consent Mode do Google (ver 4.2) | Quem é a pessoa; se a visita veio de resposta de IA que não manda `utm` |
| Contato        | Clica em WhatsApp/telefone/e-mail, ou envia o formulário | Só o **clique** (intenção). Formulário enviado = lead gravado na base própria                                                                                                                 | Se a mensagem de WhatsApp foi mesmo enviada, se a ligação foi atendida  |
| Agendamento    | A Dra. (ou quem atende) combina o horário                | **Nada**, a menos que alguém registre à mão no painel de leads                                                                                                                                | Tudo, enquanto não houver registro manual                               |
| Comparecimento | O paciente vem à consulta                                | **Nada** automático                                                                                                                                                                           | Tudo, idem                                                              |

Conclusão: **os dois últimos degraus só existem se alguém os registrar na base de leads** (campo `status`, hoje com valor inicial `new` [código: `src/app/api/leads/route.ts`]). Sem esse registro, qualquer "taxa de conversão em consulta" é inventada.

## 2. O que cada fonte mede, e o que não mede

| Fonte                                                             | Mede                                                                                                      | **Não** mede                                                                                                         | Consentimento                                                                                                         | Observação                                                                                                                                                                                      |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Search Console** (Google)                                       | Impressões, cliques, posição média e consultas **agregadas** de quem encontrou o site na Busca; indexação | Quem clicou; o que fez no site; conversão; visitas de IA de outros mecanismos                                        | Não depende de cookie do visitante (dado vem do Google, agregado)                                                     | **Não medido hoje**: acesso não dado (O-07 em `09`). Dados de consulta têm anonimização e atraso. Fonte oficial do guia de IA: https://developers.google.com/search/docs/appearance/ai-features |
| **Analytics com consentimento** (GA4 via GTM ou gtag)             | Páginas vistas, cliques nos eventos listados na seção 3, origem declarada (UTM/referência)                | Visitantes que recusaram cookies (no modo avançado, só pings sem cookie para modelagem); o que acontece fora do site | Sim: aceite no aviso de cookies                                                                                       | **Sem ID configurado hoje**: o HTML de produção não traz ID nenhum [doc: `08` seção 1.5]. Hoje não há medição ativa.                                                                            |
| **Cliques de WhatsApp** (`whatsapp_click`)                        | Que alguém tocou no botão                                                                                 | Que a mensagem foi **escrita ou enviada**; quem escreveu; se virou consulta                                          | Sim                                                                                                                   | **Clique ≠ mensagem recebida.** Só o aplicativo de WhatsApp da Dra. sabe quantas conversas chegaram.                                                                                            |
| **Cliques de telefone/e-mail**                                    | Toque no `tel:` ou `mailto:`                                                                              | Se a ligação ocorreu, durou ou foi atendida                                                                          | Sim                                                                                                                   | Idem.                                                                                                                                                                                           |
| **Formulário** (`appointment_form_submit`, `lead_created`)        | Pedido enviado e gravado na base própria (Supabase ou e-mail), com consentimento registrado               | Que haverá consulta; se a pessoa será atendida                                                                       | O envio exige consentimento LGPD no formulário; o evento só vai a ferramenta de terceiros se houver aceite de cookies | **Formulário ≠ consulta confirmada.** A base de leads é a fonte da verdade para contato; **não depende de cookie**.                                                                             |
| **Base de leads / painel `/admin`**                               | Cada pedido, com origem (gclid, UTM, referrer, página de entrada), consentimentos e `status`              | Agendamento e comparecimento, **se ninguém atualizar o status**                                                      | LGPD: consentimento no formulário                                                                                     | É a única fonte que pode chegar ao comparecimento, por registro manual.                                                                                                                         |
| **Pergunta voluntária "Como você conheceu?"** (proposta, seção 6) | A origem declarada pela pessoa (inclui "Google", "Instagram", "indicação", "IA")                          | Verdade da resposta (autodeclaração, com viés de memória)                                                            | Resposta voluntária, sem dado sensível                                                                                | Complementa o que o analytics não vê (IA sem `utm`, boca a boca).                                                                                                                               |
| **Perfil da Empresa no Google** (se vier a existir)               | Ligações, rotas, cliques no site, no painel do próprio perfil                                             | Quem ligou; consulta marcada                                                                                         | Dados agregados do Google                                                                                             | Não existe perfil verificado conhecido; ver `03` seção 7 e decisões D1, D2.                                                                                                                     |
| **Protocolo de IA** (`06`)                                        | Menção e citação em respostas de IA, por amostra                                                          | Tráfego, conversão                                                                                                   | n/a                                                                                                                   | Visibilidade, não resultado clínico nem comercial.                                                                                                                                              |

## 3. Eventos que existem no código

Fonte: `src/lib/analytics.ts` e README, seção "Medição" [código, [doc]]. Com GTM configurado os eventos vão **só** ao `dataLayer`; sem GTM, só ao `gtag`; nunca aos dois (para não contar em dobro). O Pixel da Meta só carrega **depois** do aceite.

| Evento                                | Quando dispara                                                                              | Tipo                  | Parâmetros possíveis                              | Leitura correta                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------- | --------------------------------------------------------------------------- |
| `whatsapp_click`                      | Toque em qualquer botão de WhatsApp                                                         | interesse             | `location`, `target`, `treatment`, `need`, `href` | Intenção de falar. Não é mensagem enviada. No Pixel vira `Contact`.         |
| `phone_click`                         | Toque em "Ligar"                                                                            | interesse             | idem                                              | Intenção.                                                                   |
| `email_click`                         | Toque em `mailto:` (decisão 0.1.6 do DESIGN.md)                                             | interesse             | idem; o e-mail nunca vai no evento                | Intenção.                                                                   |
| `instagram_click`                     | Toque no Instagram                                                                          | interesse             | idem                                              | Canal social, não é pedido de consulta.                                     |
| `map_click`                           | Toque em rota/mapa; `cta_click` com `target: map_embed` ao abrir o mapa                     | interesse             | idem                                              | Pode indicar intenção de ir ao local.                                       |
| `cta_click`                           | Outros botões de chamada                                                                    | interesse             | idem                                              | Navegação.                                                                  |
| `scheduling_intent`                   | Abrir o agendamento por botão "Agendar" (com `treatment` quando vem de um tratamento)       | interesse             | `treatment`, `location`                           | Intenção. Pixel: `InitiateCheckout`.                                        |
| `treatment_card_click`                | Clique em cartão de tratamento                                                              | interesse             | `treatment`, `location`                           | Interesse em um assunto.                                                    |
| `care_need_click`, `situation_select` | Escolha no seletor "O que traz você aqui hoje?"                                             | interesse             | `need` (identificador neutro)                     | Categoria de necessidade; **nunca** o rótulo da situação. Não vai ao Pixel. |
| `form_start`                          | Começo de preenchimento                                                                     | interesse             | idem                                              | Início, não envio.                                                          |
| `appointment_form_submit`             | Envio do formulário concluído                                                               | interesse             | `treatment`                                       | Envio, antes da página de confirmação.                                      |
| **`lead_created`**                    | Uma vez por lead, em `/obrigado` (ou direto no envio se não houver armazenamento de sessão) | **conversão** (única) | `treatment`, `location`                           | Pedido de contato registrado. Pixel: `Lead`. **Não é consulta.**            |

Barreiras que existem [código]:

- `sanitizeParams` descarta chaves de dado pessoal (nome, e-mail, telefone, mensagem, queixa) e valores com formato de e-mail ou telefone; limita texto a 100 caracteres.
- Conjunto fechado de chaves (`location`, `target`, `treatment`, `need`, `href`) no tipo do TypeScript.
- Atribuição de campanha (`src/lib/attribution.ts`): sem aceite, só `sessionStorage`; com aceite, também `localStorage` por 90 dias; ao recusar ou revogar, a cópia persistente é apagada; a página de entrada guardada só mantém parâmetros de campanha (`safeLandingPage`). O gclid/UTM só sai do aparelho **com o formulário**, que exige consentimento.
- O painel `/admin` nunca é medido.

## 4. Mudança de privacidade desta branch: o parâmetro `treatment`

### 4.1 O que muda

- **Antes** (produção, base `5623b1a`) [código]: `treatment` (nome do tratamento de interesse, p. ex. "Implante") ia ao `dataLayer`/GA4/Ads em `whatsapp_click`, `scheduling_intent`, `treatment_card_click`, `appointment_form_submit` e `lead_created`. Já era bloqueado só no **Meta Pixel** (`PIXEL_BLOCKED = need, treatment`).
- **Nesta branch** (contrato definido pela direção desta rodada): `treatment` **deixa de ir para as tags** (nenhuma das ferramentas de medição de terceiros). O tratamento continua existindo **na base própria de leads** e na mensagem pré-preenchida do WhatsApp, onde há consentimento específico (formulário), não na ferramenta de medição.
- **Estado verificado em 11/12/2026:** `git diff main -- src/lib/analytics.ts` está **vazio** no momento desta escrita (o arquivo ainda não foi alterado). A mudança é de outra frente. **Conferir no diff final** que: (a) `treatment` está fora do `PIXEL_BLOCKED` **e** fora do que vai ao `dataLayer`/`gtag`; (b) `TrackEventMap`/`BaseParams` não aceitam mais a chave; (c) `eventParams.treatment` em `AgendarCTA`, `tratamento-outros.tsx`, `tratamento-sumario.tsx` e `appointment-form.tsx` deixou de chegar à ferramenta.

### 4.2 Por que (LGPD)

- Saber que **uma pessoa identificável (por cookie/ID de dispositivo) demonstrou interesse em "implante", "extração de siso" ou "dentes inclusos"** é, na prática, uma **inferência sobre a saúde** da pessoa. A Lei 13.709/2018 (LGPD) trata dado de saúde como dado pessoal sensível (art. 5º, II) e exige consentimento específico e destacado, para finalidades específicas, no art. 11, além de finalidade e necessidade mínima no art. 6º. Texto oficial: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. **Aplicar o art. 11 a "tratamento de interesse" é interpretação nossa; confirmar com o jurídico** (J-10 em `09`).
- O aviso de cookies hoje pede consentimento **para medição**, não para tratar interesse em saúde. Usar `treatment` no analytics ampliaria a finalidade sem consentimento específico.
- Para o Google Ads e o Meta, o dado de saúde em eventos pode também violar as políticas de publicidade das próprias plataformas (anúncios personalizados baseados em condição de saúde). **Não conferi essas políticas nesta tarefa**; verificar nas páginas oficiais antes de qualquer campanha.

### 4.3 O que se perde e como compensar sem o parâmetro

| Pergunta que deixa de ser respondida pelo analytics | Alternativa que respeita a privacidade                                                                                                                                                                                                                                            |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Qual tratamento gera mais cliques de WhatsApp?"    | Usar o **caminho da página** (`page_location`/`page_path`): `/tratamentos/implante`. A URL é conteúdo público; não revela a pessoa. Agregado por página, não por pessoa. [hipótese: o GA4 coleta `page_path` por padrão com o evento de página vista; confirmar na configuração.] |
| "Qual tratamento aparece mais nos leads?"           | Contagem **na base própria de leads** (`treatmentInterest`), com consentimento do formulário, **sem** enviá-la a terceiros.                                                                                                                                                       |
| "Qual necessidade o seletor mais atrai?"            | `need` (identificador neutro: tempo, dor, sorriso, receio...) só em eventos de interesse e fora do Pixel; reavaliar se `need` também deve sair do GA4/Ads (decisão do jurídico, mesma lógica de `treatment`).                                                                     |

## 5. Consentimento hoje: o que o código faz

[código: `src/components/seo/cookie-consent.tsx`, `src/components/seo/analytics.tsx`]

- Aviso de cookies sem modal, com "Recusar" e "Aceitar" **idênticos em tamanho e peso**. Decisão guardada em `localStorage` (`abl_cookie_consent`) ou, se bloqueado, só em memória na visita. Reabrível por "Gerenciar cookies" (direito de revogar).
- **Consent Mode v2 do Google, "avançado"**: o padrão `denied` (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`) é declarado **antes** de qualquer tag; `ads_data_redaction` e `url_passthrough` ligados; `update: granted` só com aceite. **Com ID configurado, as tags do Google carregam para todos e, sem aceite, enviam pings sem cookie** (com URL, referrer e IP, usados pelo Google para modelagem). O próprio comentário do código diz que isso precisa constar na Política de Privacidade e que a opção mais conservadora é só injetar `gtag.js`/GTM depois do aceite.
- **Meta Pixel**: só entra **depois** do aceite; se revogar, `fbq('consent','revoke')`.
- Hoje, **nenhum ID de medição está configurado** no ambiente de produção observado [doc: `08` 1.5]: o site não envia nada a terceiros. **Isto é um estado seguro; qualquer ativação é uma decisão com impacto legal** (seção 8).

## 6. Pergunta voluntária "Como você conheceu a Dra. Ana?" (recomendação, não implementada)

**Por quê.** Respostas de IA, indicação e Instagram frequentemente não deixam `utm` nem referrer. Uma pergunta aberta é o único modo de ver parte dessa origem sem rastrear a pessoa. Não exige cookie.

**Proposta de desenho:**

- Onde: **no formulário de `/agendamento`**, como campo **opcional**, depois dos campos principais, e na `/obrigado` como pergunta de uma linha (resposta guardada na mesma ficha do lead). Decisão 0.1.5 do DESIGN.md diz que **nenhum campo novo obrigatório** entra no formulário: este seria opcional. Requer aprovação da direção (formulário é núcleo).
- Formato: lista fechada **mais** "Outro (escreva)": "Pesquisa no Google", "Instagram", "Indicação de alguém", "Resposta de um assistente de IA (ChatGPT, Gemini, outro)", "Passei em frente ao consultório", "Outro", "Prefiro não dizer". Sem texto livre longo; limitar o "Outro" a ~60 caracteres e **avisar que não é para escrever dados de saúde** (a mesma regra já usada para o campo de mensagem do formulário, ver `healthConsent` em `src/lib/validations.ts`).
- Armazenamento: **só na base própria de leads**; **nunca** enviada a GA4, Ads ou Meta (não vira parâmetro de evento).
- Texto de apoio: "Opcional. Ajuda o consultório a entender como as pessoas chegam até aqui. Não usamos para identificar você nem para anúncios." (revisar com o jurídico).
- Leitura: contagem por categoria por mês; **não** é fonte de atribuição de campanha (é autodeclaração). Comparar com Search Console e analytics como **ordem de grandeza**, não somar.
- Mesma pergunta pode ser feita por quem atende no WhatsApp ou na recepção, anotada à mão no `status` do lead (sem código).

## 7. Riscos LGPD (resumo para decisão)

| #   | Risco                                                                                        | Evidência                              | Gravidade       | Mitigação                                                                                                                                                                        |
| --- | -------------------------------------------------------------------------------------------- | -------------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | Interesse em tratamento enviado a ferramenta de terceiros = inferência de saúde              | `analytics.ts` (parâmetro `treatment`) | Alta            | Retirar das tags (mudança desta branch); manter só na base própria                                                                                                               |
| R2  | Consent Mode avançado envia ping sem cookie com IP/URL antes do aceite                       | `analytics.tsx` (comentário)           | Média           | Declarar na política de privacidade ou injetar tags só após aceite (decisão do jurídico; hoje não há ID, então não ocorre)                                                       |
| R3  | Mensagem de WhatsApp pré-preenchida com o tratamento ou nome                                 | `whatsapp.ts`                          | Média           | O tratamento fica em mensagem do próprio visitante enviada ao WhatsApp, não em ferramenta de medição. O jurídico deve conferir se o aviso do formulário e a política cobrem isso |
| R4  | Campo de texto livre do formulário pode receber queixa de saúde                              | `validations.ts` (`healthConsent`)     | Média           | Já há consentimento de saúde registrado no e-mail de aviso; manter o texto "não escreva dado de saúde se não quiser"                                                             |
| R5  | Atribuição de campanha (gclid, UTM, referrer) gravada com o lead por até 90 dias no aparelho | `attribution.ts`                       | Baixa a média   | Já depende de aceite; base legal e retenção na política (J-10 em `09`)                                                                                                           |
| R6  | Status de agendamento/comparecimento cria dado de saúde no painel                            | proposta da seção 9                    | Média           | Painel com senha forte; acesso mínimo; sem nota clínica; retenção definida                                                                                                       |
| R7  | Meta Pixel e Google Ads em campanha de saúde: política das plataformas e LGPD                | não lido                               | Alta se ativado | Não ativar sem parecer; **não conferi** as políticas das plataformas                                                                                                             |
| R8  | Transferência internacional (Google, Meta, Vercel, Supabase)                                 | `DESIGN.md:102`                        | Média           | Já listada como pendência do jurídico (J-10)                                                                                                                                     |
| R9  | Painel de medição de IA (`06`)                                                               | n/a                                    | Baixa           | Não usa dado de paciente                                                                                                                                                         |

Fonte oficial para cookies e proteção de dados: ANPD, Guia Orientativo "Cookies e Proteção de Dados Pessoais" (https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf). **Em 11/12/2026 só consegui abrir a página de metadados do PDF; o conteúdo do guia não foi lido nesta tarefa.** Antes de afirmar qualquer exigência da ANPD sobre banner ou categorias de cookies, o jurídico deve ler o guia.

## 8. O que NÃO fazer sem autorização

- Configurar `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID` ou `NEXT_PUBLIC_META_PIXEL_ID` na Vercel (cada um liga uma ferramenta de terceiro).
- Criar conta, propriedade, contêiner ou conversão no GA4, GTM, Google Ads ou Meta.
- Enviar `treatment`, `need` ou resposta de "Como conheceu?" para qualquer tag.
- Criar campanha com público formado por interesse em tratamento ou por lista de pacientes.
- Importar conversão offline (gclid) sem base legal e política atualizada.
- Alterar o aviso de cookies, o texto "Aceitar/Recusar" ou a política de privacidade.
- Criar campo obrigatório novo no formulário.
- Guardar nota clínica ou queixa no painel de leads.

## 9. Métricas propostas (sem número-alvo, sem promessa)

Todas com numerador, denominador e fonte. "Não medida" até haver dado.

| Métrica                       | Numerador / denominador                                                                        | Fonte                           | Estado                                    |
| ----------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------- | ----------------------------------------- |
| Cliques de contato por visita | cliques em `whatsapp_click` + `phone_click` + `email_click` / visitas com analytics consentido | analytics                       | não medida (sem ID)                       |
| Taxa de pedidos               | `lead_created` / visitas com analytics consentido                                              | analytics                       | não medida                                |
| Pedidos por origem declarada  | respostas por categoria / pedidos com a pergunta respondida                                    | base de leads                   | não medida (campo não existe)             |
| Pedidos do formulário         | leads gravados no período                                                                      | base de leads                   | pode ser lida pelo painel; não consultada |
| Pedido virou horário marcado  | leads com `status` = agendado / leads                                                          | base de leads (registro manual) | **só existe se alguém registrar**         |
| Comparecimento                | leads com status = compareceu / agendados                                                      | base de leads (registro manual) | idem                                      |
| Visibilidade na busca         | impressões e cliques por página                                                                | Search Console                  | não medida (sem acesso)                   |
| Visibilidade em IA            | M1 a M5 e E1 a E3 de `06`                                                                      | protocolo de IA                 | não medida                                |

Proposta de estados do lead (a decidir pela direção e implementar fora desta tarefa): `novo`, `contatado`, `agendado`, `compareceu`, `não compareceu`, `sem retorno`, `encerrado`. O painel hoje usa `status: "new"` na gravação [código]. Registro **manual**, mínimo, sem nota clínica.

## 10. Pendências e dependências

1. Dra. Ana e direção: decidir se haverá medição de terceiros (GA4/GTM) e quando; sem isso, só base de leads e Search Console.
2. Jurídico: art. 11 da LGPD aplicado a "tratamento de interesse"; consent mode avançado x política; ler o guia de cookies da ANPD; políticas de saúde de Google Ads e Meta.
3. Direção: aprovar o campo opcional "Como você conheceu?" e os estados do lead.
4. Conferir no diff final a retirada de `treatment` das tags (seção 4.1).
5. Acesso ao Search Console (O-07 em `09`).
