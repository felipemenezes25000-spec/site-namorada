# 11. Publicação, verificação e retorno (release e rollback)

Data: 11/12/2026. Branch `redesign-seo-2026-12` (base `5623b1a`, igual à produção na data). Escopo: só documento. **Nada foi publicado, nada foi enviado ao GitHub, nenhum commit foi feito, nenhum deploy foi acionado.** Este roteiro vale quando a Dra. Ana e a direção autorizarem.

Fontes oficiais lidas em 11/12/2026:

- Vercel, promover um deploy de preview para produção: https://vercel.com/docs/deployments/promote-preview-to-production
- Vercel, reverter um deploy de produção: https://vercel.com/docs/deployments/rollback-production-deployment
- Do projeto: `README.md` (seção Deploy), `.github/workflows/ci.yml`, `next.config.mjs`, `package.json`.

**Não verificado:** o plano da conta Vercel (Hobby, Pro ou Enterprise), se o repositório do GitHub está ligado ao projeto Vercel com _preview_ por branch, e se há proteção de deploy nos previews. O roteiro abaixo marca onde isso muda o procedimento.

## 1. Como a publicação funciona neste projeto

| Fato                                                                                                                                                                                                                                        | Fonte                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Cada push na `main` publica em produção na Vercel (o repositório é `felipemenezes25000-spec/site-namorada` no GitHub)                                                                                                                       | `README.md` (Deploy, item 1); `git remote -v` |
| A CI roda em push na `main` e em _pull request_: `format:check`, `lint`, `check:css`, `typecheck`, `test --coverage`, `build`, `check:site`                                                                                                 | `.github/workflows/ci.yml`                    |
| Em produção, qualquer `*.vercel.app` redireciona (308) ao domínio oficial; host diferente do `www` recebe `X-Robots-Tag: noindex`                                                                                                           | `README.md`; `next.config.mjs`                |
| Variáveis de ambiente do `.env.example` precisam estar no escopo **Production**                                                                                                                                                             | `README.md`                                   |
| `npm run verify` = format + lint + css + typecheck + test + build + check:site                                                                                                                                                              | `package.json`                                |
| A promoção de um **preview** a produção **reconstrói** o site com as variáveis de **produção** (não promove o artefato do preview)                                                                                                          | doc Vercel (promoção)                         |
| O _rollback_ aponta a produção a um deploy anterior **sem reconstruir**, na camada de roteamento, em segundos. No plano **Hobby** só volta ao deploy de produção **imediatamente anterior**; Pro e Enterprise voltam a qualquer um anterior | doc Vercel (rollback)                         |

## 2. Preview pela branch (antes de produção)

1. **Autorização:** quem publica o `git push` da branch é a direção, com a Dra. ciente. Este roteiro não faz push.
2. Subir a branch `redesign-seo-2026-12` ao GitHub e abrir um _pull request_ para a `main`. A CI roda no PR. **Não aceitar o merge com CI vermelha.**
3. Se a integração Vercel estiver ligada, ela cria um deploy de **preview** para a branch (URL `*.vercel.app`). Anotar a URL. [Conferir na Vercel; não verificado.]
4. Abrir o preview e conferir o que a seção 3 pede. Se o preview estiver protegido por login da Vercel, usar `vercel curl <rota> --deployment <url>` (a doc diz que ele trata a proteção) ou liberar acesso pelo painel.
5. Atenção: o preview roda com as variáveis do escopo **Preview**, que podem diferir das de **Production** (por exemplo, sem os IDs de medição). Conferir os dois escopos antes de concluir "funciona igual".
6. O preview não deve ser indexado. [Conferir o cabeçalho `X-Robots-Tag` do preview na prática; não verificado.] Nunca enviar a URL de preview a pacientes nem divulgá-la.
7. Mostrar o preview à Dra. Ana (celular e computador). **Aprovação escrita** (mensagem guardada) é parte do checklist.

## 3. Checklist antes de produção

Marque cada item com data e quem conferiu. **Se um item falhar, não publicar.**

### 3.1 Aprovações e bloqueios

- [ ] **Aprovação da Dra. Ana** ao visual e ao texto, por escrito.
- [ ] Decisões D1, D2 e D3 de `03` (endereço, vínculo com o outro estabelecimento do mesmo endereço, nome do estabelecimento) respondidas **ou** registrado por escrito que o texto publicado hoje continua o mesmo (o redesenho não muda NAP).
- [ ] Nenhum texto clínico novo foi publicado enquanto D-01 a D-08, D-11, D-13 e J-01 a J-05 de `09` estiverem abertos (regra de bloqueio de `09`).
- [ ] Nenhum termo proibido novo (o `check:site` cobre parte; a revisão manual cobre o resto).

### 3.2 Verificação automatizada (rodar no computador de quem publica, **não** no servidor de desenvolvimento aberto)

- [ ] `npm run format:check`
- [ ] `npm run lint`
- [ ] `npm run check:css`
- [ ] `npm run typecheck`
- [ ] `npm run test`
- [ ] `npm run build` seguido de `npm run check:site` (`npm run verify` faz tudo em sequência). Em ambiente com servidor de desenvolvimento rodando na mesma pasta, o `build` **não** deve ser executado ali (disputa a pasta `.next`); rodar em outra cópia limpa (`git clone` ou _worktree_) ou deixar a CI fazer.
- [ ] CI do PR verde (a mesma sequência acima, em ambiente limpo).
- [ ] Orçamento de JavaScript inicial: o `check:site` falha acima de 200 kB gzip (meta 150) [DESIGN.md 0.0].

### 3.3 Rotas, rastreio e dados estruturados (no preview e, depois, na produção)

- [ ] **Rotas:** as 19 URLs do sitemap respondem 200 (lista em `04` seção 3); `/obrigado` 200 com `noindex`; URL inexistente devolve 404 com `noindex`; `/sobre/` redireciona (308) para `/sobre`.
- [ ] **Sitemap** (`/sitemap.xml`): 19 URLs, sem `/obrigado`, `/admin` ou API; `lastmod` só onde há data visível.
- [ ] **robots.txt:** continua com `Allow: /`, `Disallow: /admin`, `Disallow: /api/` e a linha `Sitemap:`; se a política de robôs de IA foi decidida (`04` seção 7), conferir que `OAI-SearchBot`, `Claude-SearchBot` e `PerplexityBot` **não** estão bloqueados e que `/admin` e `/api/` estão repetidos em cada grupo.
- [ ] **Canonical** de cada página = a própria URL (com `www`, sem barra final); `og:url` igual; `lang="pt-BR"`; 1 `<h1>`.
- [ ] **Schema (JSON-LD):** todos os blocos são JSON válido; nenhum `@id` citado sem definição na própria página; sem `MedicalProcedure.provider`; sem `aggregateRating`, preço ou forma de pagamento; NAP igual a `site-config.ts`. Se a modelagem de entidades (pessoa x estabelecimento) mudou, **só vale** com a resposta de D2 e D3.
- [ ] **CTA:** um botão de WhatsApp primário por tela; rótulos do vocabulário fechado (DESIGN.md 0.2); WhatsApp abre com mensagem coerente com a página; `tel:` e `mailto:` corretos. **Não clicar em WhatsApp, telefone ou enviar formulário em produção sem combinar** (gera lead e mensagem reais). Usar um envio de teste combinado e marcado como teste.
- [ ] **Consentimento:** na primeira visita o aviso aparece aberto; Recusar e Aceitar equivalentes; antes de qualquer decisão, **zero requisição a terceiros** (rede do navegador); depois de **Recusar**, continua sem terceiros; "Gerenciar cookies" reabre o aviso; sem JavaScript o formulário dá lugar ao WhatsApp e ao telefone. Se algum ID de medição for configurado, tratar como mudança de privacidade (`07`) e **não publicar sem parecer**.
- [ ] **Privacidade de medição:** `treatment` não vai a nenhuma tag (diff de `src/lib/analytics.ts`; `07` seção 4.1).
- [ ] **Mobile:** 320, 360, 390 e 430 de largura, sem rolagem horizontal; texto ampliado a 200% sem quebra; barra de ações do celular sem cobrir o conteúdo; aviso de cookies sem tampar o primeiro campo do formulário a 390; foco visível; alvos de 44 px.
- [ ] **Desempenho e acessibilidade:** repetir o método de `08` ("Depois"); sem regressão do LCP e do CLS; zero violação no axe nas 3 páginas de referência.
- [ ] **Variáveis de ambiente de Production** conferidas (`SUPABASE` ou `RESEND`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`); **nenhum segredo no repositório**.

### 3.4 Preparação do retorno (antes de clicar)

- [ ] Anotar a **URL e o ID do deploy de produção atual** (o que está no ar hoje, base `5623b1a`), em local conhecido por quem publica.
- [ ] Saber o plano da Vercel (define se o _rollback_ volta a qualquer deploy ou só ao imediatamente anterior).
- [ ] Quem tem acesso à Vercel e ao GitHub no dia e como falar com a Dra.
- [ ] T0 do painel de IA (`06`) feito **antes** do merge.
- [ ] Janela de publicação escolhida (evitar horário de maior movimento e véspera de campanha).

## 4. Como publicar

**Caminho recomendado (padrão do projeto):**

1. Com a CI do PR verde e a aprovação escrita, fazer o **merge do PR na `main`** (preferir _squash_ ou _merge commit_; anotar o hash do merge).
2. O push na `main` dispara a CI e o **deploy de produção automático** na Vercel. Acompanhar o status até "Ready".
3. Anotar a URL e o ID do novo deploy e a hora.

**Alternativa:** promover o _preview_ aprovado com `vercel promote <url-do-preview>`. **Atenção:** a doc da Vercel avisa que isso dispara uma **nova construção com variáveis de Production**, então o resultado só é igual ao do preview se o código e as variáveis forem os mesmos; **por isso o merge na `main` é o caminho padrão do projeto**.

Não usar `vercel deploy --prod` direto da máquina de alguém, sem PR: pula a CI e o registro.

## 5. Verificação pós-deploy (primeiros 30 minutos)

Repetir, **na URL de produção**, os itens de 3.3 (rotas, sitemap, robots, schema, CTA, consentimento, mobile) e mais:

- [ ] `https://www.draanabeatrizodonto.com.br/` carrega e é o deploy novo (conferir um elemento ou texto que só a versão nova tem).
- [ ] `http://` e o apex redirecionam ao `www` (308).
- [ ] Logs da Vercel dos últimos 5 minutos sem erro 5xx (`vercel logs --environment production --query 'level:error' --since 5m`, ou painel).
- [ ] Lead de teste combinado chega ao destino (base ou e-mail) e é marcado como teste.
- [ ] Sitemap enviado ao Search Console, se houver acesso.
- [ ] Redirecionamento de `*.vercel.app` para o domínio oficial funciona.
- [ ] Observar de hora em hora nas primeiras 4 horas e uma vez por dia na primeira semana: erros, 404 e leads recebidos (um dia sem lead é dado, não prova de falha; comparar com a média).

## 6. Rollback

### 6.1 Quando reverter

Reverter **sem esperar** se: o formulário não grava ou não envia; o WhatsApp ou o telefone estão errados; algum dado de contato diverge do `site-config.ts`; a página principal ou o sitemap dão erro; o aviso de cookies não aparece ou algum terceiro carrega **antes** da decisão; surge dado pessoal em evento ou URL; texto proibido ou promessa chega ao ar; erro 5xx contínuo; ou a Dra. pedir.

Não reverter por: detalhe visual pequeno, texto corrigível em minutos, ou métrica "mais baixa" no primeiro dia (sem base de comparação).

### 6.2 Opção A (mais rápida): _Instant Rollback_ na Vercel

- Painel da Vercel, projeto, **Deployments**, escolher o deploy de produção anterior (o anotado em 3.4), usar a ação de **reverter/Instant Rollback**; ou pela linha de comando `vercel rollback <url-ou-id-do-deploy-anterior>` e `vercel rollback status`. Aponta a produção ao deploy anterior **sem reconstruir**, em segundos (doc oficial).
- **Plano Hobby:** só volta ao deploy de produção **imediatamente anterior**; Pro e Enterprise voltam a qualquer um.
- Alternativa documentada: `vercel promote <url-do-deploy-anterior>` ("Promote" do deploy bom); a doc só descreve a espera da promoção de um deploy construído para produção; **conferir no painel o que a ação fará** (reconstruir ou só reapontar) antes de confirmar.
- Depois do retorno: verificar o site com a seção 5, comunicar a direção e a Dra.
- **Não li** a página específica "Instant Rollback" (https://vercel.com/docs/instant-rollback). Antes de depender do comportamento dos domínios e de novos pushes depois de um _rollback_ (a Vercel pode deixar de atribuir automaticamente deploys novos à produção até nova promoção), **conferir essa página oficial** e anotar o resultado aqui.

### 6.3 Opção B (definitiva): reverter o merge no Git

1. Em uma cópia limpa: `git checkout main`, `git pull`, `git revert -m 1 <hash-do-merge>` (se foi _merge commit_) ou `git revert <hash-do-squash>`.
2. Abrir PR com o revert; CI verde; merge. O push dispara um novo deploy com o código antigo.
3. Mais lento que a opção A (reconstrói), mas deixa o repositório e a produção iguais. **Usar A para estancar e B para consolidar**, para que um push futuro na `main` não reponha o código ruim.
4. Nunca usar `git push --force` na `main`, nem `git reset --hard` em branch compartilhada.

### 6.4 Depois do rollback

- Registrar o que falhou, quando, quem decidiu e o hash.
- Corrigir na branch, repetir 3.1 a 3.3 e só então publicar de novo.
- Se dado pessoal vazou (evento, URL, log), avisar o jurídico: pode haver dever de comunicação. Não decidir sozinho.
- Rodar T-extra do painel de IA só se a mudança afetar nome, endereço ou schema.

## 7. O que NÃO fazer sem autorização expressa

- **Publicar:** merge na `main`, `vercel deploy --prod`, `vercel promote`, push que dispare produção.
- **Subir a branch** ao GitHub, abrir PR ou criar _tag_/_release_ (decisão da direção).
- **Mexer em Vercel:** domínios, variáveis de ambiente (nenhum ID de GTM, GA4, Ads ou Pixel), integrações, plano, regras de firewall.
- **Ativar medição** de terceiros ou mudar o aviso de cookies e a política de privacidade.
- **Criar ou editar** perfil no Google (Perfil da Empresa), Search Console, Instagram, conta de anúncio.
- **Alterar** NAP, nome do estabelecimento, schema de entidades ou `robots.txt` (política de IA) sem a decisão da Dra.
- **Enviar** formulário, WhatsApp ou ligação de teste sem combinar (gera lead e mensagem reais).
- **Apagar** arquivo, branch ou deploy; mudar o histórico do Git na `main`.
- **Divulgar** a URL de preview.
- **Rodar `next build`, `npm run build`, `npm run dev` ou `npm ci`** na pasta em que o servidor de desenvolvimento está aberto.

## 8. Registro da publicação (preencher no dia)

| Campo                                       | Valor |
| ------------------------------------------- | ----- |
| Data e hora do merge                        |       |
| Hash do merge                               |       |
| Deploy de produção anterior (URL, ID)       |       |
| Deploy de produção novo (URL, ID)           |       |
| Quem publicou / quem autorizou              |       |
| CI verde (link)                             |       |
| Aprovação da Dra. (data, canal)             |       |
| Plano da Vercel                             |       |
| Pós-deploy conferido por / hora             |       |
| Rollback necessário (sim/não, hora, motivo) |       |
