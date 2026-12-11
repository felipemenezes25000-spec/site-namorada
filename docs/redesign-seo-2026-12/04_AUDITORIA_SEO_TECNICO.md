# 04. Auditoria de SEO técnico

Data da medição: 11/12/2026, site no ar em `https://www.draanabeatrizodonto.com.br` (build da `main` 5623b1a). Método: `GET` sequencial, uma requisição por vez com pausa de 1,5 s; sem formulário, sem login, sem clique em WhatsApp ou telefone. O HTML foi analisado com script próprio (fora do repositório) e o JSON-LD foi validado contra o vocabulário schema.org vigente (`schemaorg-current-https.jsonld`, baixado em 11/12/2026). Nada em `src/`, `scripts/`, `public/` ou configuração foi alterado.

Convenções: **Fato** = observado nesta medição (URL, arquivo:linha, valor). **Hipótese** = inferência sem medição. **Não medido** = faltou fonte (nenhum dado de Search Console, posição, volume ou log de robôs foi consultado).

## 1. Resumo

- A base técnica está sólida: as 19 URLs do sitemap respondem 200, com canonical igual à própria URL, `index, follow`, `lang="pt-BR"`, 1 H1, título de 32 a 59 caracteres, descrição de 128 a 153, `og:title` igual ao título e uma só `og:image`. `/obrigado` é `noindex`, a 404 devolve HTTP 404 com `noindex`, o apex e o `http://` redirecionam (308) e nenhuma página do sitemap fica órfã.
- O ponto mais frágil é o **grafo de dados estruturados**: a `Person` só existe em `/sobre`, mas `#person` é citado nas 19 páginas; o estabelecimento (`Dentist`) usa o mesmo nome e a mesma foto da pessoa; `MedicalProcedure.provider` não existe no schema.org (9 páginas); o FAQPage perdeu o resultado enriquecido em 7/05/2026.
- O `robots.txt` não tem política para robôs de IA: tudo é permitido por omissão, inclusive treinamento. A recomendação da seção 7 separa busca de treinamento e **depende de decisão da Dra. Ana**.
- Dois pares têm risco de canibalização (cirurgia oral x dentes inclusos; primeira consulta x avaliação). Sem Search Console, é **hipótese**.
- **Nenhum P0.** Dois P1, oito P2, onze P3.

## 2. Arquivos de rastreio e redirecionamentos (fato)

| Teste                                                    | Resultado                                                                                                                                                                 |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/sitemap.xml`                                           | 200, `application/xml`, 19 `<loc>`, `Cache-Control: public, max-age=0, must-revalidate`, sem `X-Robots-Tag`.                                                              |
| `/robots.txt`                                            | 200, `text/plain`: `User-Agent: *`, `Allow: /`, `Disallow: /admin`, `Disallow: /api/`, `Sitemap: https://www.draanabeatrizodonto.com.br/sitemap.xml`. Nenhum outro grupo. |
| `/llms.txt`                                              | **404** (HTML da página 404, `X-Matched-Path: /404`). Ver P3-06.                                                                                                          |
| URL inexistente `/esta-url-nao-existe-xyz`               | HTTP **404** correto, `<meta name="robots" content="noindex">`, sem canonical, H1 "Página não encontrada", 62.555 bytes.                                                  |
| `https://draanabeatrizodonto.com.br/` (apex, sem seguir) | **308** para `https://www.draanabeatrizodonto.com.br/`.                                                                                                                   |
| `http://www.draanabeatrizodonto.com.br/`                 | **308** para `https://www...br/` (1 salto).                                                                                                                               |
| `http://draanabeatrizodonto.com.br/`                     | **308** para `https://draanabeatrizodonto.com.br/`, depois 308 para o www (**2 saltos**).                                                                                 |
| `/sobre/` (barra final)                                  | 308 para `/sobre`.                                                                                                                                                        |
| `/obrigado`                                              | 200, `<meta robots noindex, nofollow>`, canonical presente, fora do sitemap.                                                                                              |
| `/admin`                                                 | 200 (tela de acesso, sem login), `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store`; também em `Disallow`.                                                      |

`DESIGN.md` 0.4 diz que o apex não tem redirecionamento; em 11/12/2026 ele **já redireciona** (fato). O texto deve ser corrigido.

## 3. Tabela por URL (fato, 11/12/2026)

Em todas as 19: sem redirecionamento, `X-Robots-Tag` ausente, `lang="pt-BR"`, `og:title` = `<title>`, `twitter:image` = `og:image` = `https://www.draanabeatrizodonto.com.br/opengraph-image.jpg?v=2026-11` (a mesma imagem em todas), 0 `<img>` sem `alt`, sem `hreflang`.

| URL                                        | St. | Canonical = URL | Meta robots / X-Robots-Tag | Título (caract.)                                                  | Desc. (caract.) | H1 (qtd.) | Links internos (total/únicos) | JSON-LD @type                                                 |
| ------------------------------------------ | --- | --------------- | -------------------------- | ----------------------------------------------------------------- | --------------- | --------- | ----------------------------- | ------------------------------------------------------------- |
| `/`                                        | 200 | sim             | index, follow / —          | Dentista na Freguesia do Ó (Vila Bruna) \| Dra. Ana Beatriz (58)  | 149             | 1         | 66/19                         | Dentist + WebSite + FAQPage                                   |
| `/sobre`                                   | 200 | sim             | index, follow / —          | Sobre a Dra. Ana Beatriz \| Dentista na Freguesia do Ó (53)       | 152             | 1         | 52/19                         | Dentist + WebSite + BreadcrumbList + Person                   |
| `/tratamentos`                             | 200 | sim             | index, follow / —          | Tratamentos odontológicos na Vila Bruna \| Dra. Ana Beatriz (58)  | 131             | 1         | 63/19                         | Dentist + WebSite + BreadcrumbList + ItemList                 |
| `/agendamento`                             | 200 | sim             | index, follow / —          | Agendar avaliação odontológica na Vila Bruna (44)                 | 143             | 1         | 47/19                         | Dentist + WebSite + BreadcrumbList                            |
| `/contato`                                 | 200 | sim             | index, follow / —          | Contato da Dra. Ana Beatriz \| Dentista na Freguesia do Ó (56)    | 150             | 1         | 48/19                         | Dentist + WebSite + BreadcrumbList                            |
| `/urgencia-odontologica`                   | 200 | sim             | index, follow / —          | Urgência odontológica na Freguesia do Ó \| Dra. Ana Beatriz (58)  | 146             | 1         | 46/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/primeira-consulta`                       | 200 | sim             | index, follow / —          | Primeira consulta no dentista na Freguesia do Ó \| Dra. Ana (58)  | 153             | 1         | 49/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/medo-de-dentista`                        | 200 | sim             | index, follow / —          | Medo de dentista? Atendimento acolhedor \| Dra. Ana Beatriz (58)  | 150             | 1         | 49/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/valores`                                 | 200 | sim             | index, follow / —          | Como funcionam valores e orçamento na Freguesia do Ó (52)         | 152             | 1         | 49/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/politica-de-privacidade`                 | 200 | sim             | index, follow / —          | Política de Privacidade \| Dra. Ana Beatriz (42)                  | 153             | 1         | 46/19                         | Dentist + WebSite + BreadcrumbList                            |
| `/termos-de-uso`                           | 200 | sim             | index, follow / —          | Termos de Uso \| Dra. Ana Beatriz (32)                            | 148             | 1         | 48/19                         | Dentist + WebSite + BreadcrumbList                            |
| `/tratamentos/avaliacao-odontologica`      | 200 | sim             | index, follow / —          | Avaliação odontológica na Freguesia do Ó \| Dra. Ana Beatriz (59) | 150             | 1         | 56/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/tratamentos/limpeza-dental`              | 200 | sim             | index, follow / —          | Limpeza dental na Freguesia do Ó \| Dra. Ana Beatriz (51)         | 139             | 1         | 57/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/tratamentos/clareamento-dental`          | 200 | sim             | index, follow / —          | Clareamento dental na Freguesia do Ó \| Dra. Ana Beatriz (55)     | 135             | 1         | 56/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/tratamentos/restauracoes`                | 200 | sim             | index, follow / —          | Restaurações dentárias na Freguesia do Ó \| Dra. Ana Beatriz (59) | 128             | 1         | 57/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/tratamentos/prevencao`                   | 200 | sim             | index, follow / —          | Prevenção odontológica na Freguesia do Ó \| Dra. Ana Beatriz (59) | 137             | 1         | 56/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/tratamentos/cirurgia-oral`               | 200 | sim             | index, follow / —          | Extração de siso e cirurgia oral na Freguesia do Ó (50)           | 135             | 1         | 57/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/tratamentos/implante`                    | 200 | sim             | index, follow / —          | Implante dentário na Freguesia do Ó \| Dra. Ana Beatriz (54)      | 130             | 1         | 57/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |
| `/tratamentos/cirurgia-buco-maxilo-facial` | 200 | sim             | index, follow / —          | Dentes inclusos na Freguesia do Ó \| Dra. Ana Beatriz (52)        | 136             | 1         | 57/19                         | Dentist + WebSite + MedicalWebPage + FAQPage + BreadcrumbList |

Texto do H1 (como lido pelo robô):

| URL                                        | Texto do H1                                                                                                  |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `/`                                        | Dentista particular na Freguesia do Ó. Atendimento acolhedor, claro e sem pressão.                           |
| `/sobre`                                   | Dra. Ana Beatriz, dentista na Vila Bruna. Uma odontologia construída com cuidado e confiança                 |
| `/tratamentos`                             | Cuidados completos para a saúde e a estética do seu sorriso                                                  |
| `/agendamento`                             | Vamos marcar a sua avaliação                                                                                 |
| `/contato`                                 | Contato e endereço do consultório na Vila Bruna. Fale com a Dra. Ana pelo canal que for mais fácil para você |
| `/urgencia-odontologica`                   | Está com dor ou um problema que não pode esperar?                                                            |
| `/primeira-consulta`                       | Sua primeira consulta, sem julgamento e no seu tempo                                                         |
| `/medo-de-dentista`                        | Sente medo de ir ao dentista? Você não está só.                                                              |
| `/valores`                                 | Como funcionam os valores                                                                                    |
| `/politica-de-privacidade`                 | Política de Privacidade                                                                                      |
| `/termos-de-uso`                           | Termos de Uso                                                                                                |
| `/tratamentos/avaliacao-odontologica`      | Tratamento · Vila Bruna. Avaliação odontológica                                                              |
| `/tratamentos/limpeza-dental`              | Tratamento · Vila Bruna. Limpeza dental                                                                      |
| `/tratamentos/clareamento-dental`          | Tratamento · Vila Bruna. Clareamento dental                                                                  |
| `/tratamentos/restauracoes`                | Tratamento · Vila Bruna. Restaurações                                                                        |
| `/tratamentos/prevencao`                   | Tratamento · Vila Bruna. Prevenção odontológica                                                              |
| `/tratamentos/cirurgia-oral`               | Tratamento · Vila Bruna. Cirurgia oral                                                                       |
| `/tratamentos/implante`                    | Tratamento · Vila Bruna. Implante dentário                                                                   |
| `/tratamentos/cirurgia-buco-maxilo-facial` | Tratamento · Vila Bruna. Remoção de dentes inclusos e cirurgias na boca                                      |

Observações:

- Os 19 destinos de link interno distintos por página são exatamente as 19 URLs do sitemap: nenhuma página fica órfã e nenhum link aponta para fora dele (nem para `/obrigado`).
- `og:image` e `og:title` batem com o esperado em todas; `og:url` coincide com o canonical.
- `lastmod` do sitemap: ausente em 5 páginas (`/`, `/sobre`, `/tratamentos`, `/agendamento`, `/contato`; decisão documentada em `src/app/sitemap.ts`), `2026-11-13` em 13 páginas e `2026-11-12` em `/termos-de-uso`.
- Nos 8 tratamentos o `<h1>` contém o rótulo "Tratamento · Vila Bruna" e um `<span class="sr-only">. </span>` antes do nome (`src/components/ui/display-heading.tsx:47-49`). Ver P2-05.

## 4. Inventário de JSON-LD (fato)

Todos os blocos são JSON válido (0 erros de parse), `@context` `https://schema.org`.

### 4.1 Nós, páginas e propriedades-chave

| Nó               | `@id`                                             | Páginas                                                            | Propriedades-chave                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------- | ------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Dentist`        | `https://www.draanabeatrizodonto.com.br/#dentist` | 19 (layout `src/app/(site)/layout.tsx:13`)                         | `name` "Dra. Ana Beatriz Lemos Souza"; `url` home; `image` `/dra-ana-retrato.jpg`; `logo` `/brand/logo-512.png`; `telephone` +5511939222289; `email`; `medicalSpecialty` `https://schema.org/Dentistry`; `address` (R. Rio Verde, 1029, São Paulo, SP, 02934-201, BR); `geo` -23.4884235 / -46.7046298; `hasMap`; `areaServed` 3 `AdministrativeArea` ("Vila Bruna", "Freguesia do Ó", "Zona Norte", cada uma ", São Paulo"); `contactPoint` reservations; `potentialAction` `ReserveAction` -> `/agendamento`; `founder` e `employee` -> `#person`; `knowsAbout` (5); `hasOfferCatalog` (8 `Service`, sem `provider`); `sameAs` só Instagram. **Ausentes:** `openingHoursSpecification`, `aggregateRating`, `priceRange`. |
| `WebSite`        | `…/#website`                                      | 19                                                                 | `name` igual ao da pessoa, `url`, `inLanguage`, `publisher` -> `#dentist`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `Person`         | `…/#person`                                       | **só `/sobre`**                                                    | `name`, `jobTitle` "Cirurgiã-dentista", `image`, `url` `/sobre`, `worksFor` -> `#dentist`, `knowsAbout` (5), `alumniOf` (2), `sameAs` (Instagram, Lattes), `hasCredential` "CRO-SP 177801".                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `MedicalWebPage` | `<url>#webpage`                                   | 12 (urgência, primeira consulta, medo, valores e os 8 tratamentos) | `url`, `name`, `description`, `inLanguage`, `dateModified`, `isPartOf` -> `#website`, `publisher` -> `#dentist`; nos tratamentos `about` = `MedicalProcedure` (`bodyLocation`, `howPerformed`, `preparation`, `followup`, `provider`). Sem `author`/`reviewedBy` (intencional).                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `FAQPage`        | sem `@id`                                         | 13                                                                 | Home 13 perguntas; urgência 5; primeira consulta 5; medo 6; valores 3; tratamentos 3 a 5 (só as que não repetem a home, `exclusiveFaqs`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `BreadcrumbList` | sem `@id`                                         | 18 (todas menos a home)                                            | 2 níveis nas páginas soltas, 3 nos tratamentos; `item` absoluto, coerente com os canonicals.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `ItemList`       | sem `@id`                                         | `/tratamentos`                                                     | 8 `ListItem` com `MedicalProcedure` + `url` + `provider`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

Home, `/sobre`, `/tratamentos`, `/agendamento`, `/contato` e as duas páginas legais não têm nó `WebPage`.

### 4.2 Validação contra o vocabulário schema.org (fato)

| Verificação                           | Resultado                                                                                                                                                |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propriedade inexistente no tipo       | `MedicalProcedure.provider` em **9 páginas** (`/tratamentos` + 8 tratamentos). `provider` pertence a `Service`/`Organization`, não a `MedicalProcedure`. |
| Idem                                  | `EntryPoint.inLanguage` em 19 páginas (fora do domínio no vocabulário atual). Baixo impacto.                                                             |
| `@id` citado e não definido na página | `#person` (de `Dentist.founder`/`employee`) em **18 das 19 páginas**; só `/sobre` o define.                                                              |
| Duplicação                            | Nenhum `@id` repetido dentro de uma mesma página.                                                                                                        |
| `aggregateRating`, `review`, preço    | ausentes (correto: não há avaliações reais nem preço publicável).                                                                                        |
| Forma de pagamento                    | ausente (correto, DESIGN.md 0.1.2).                                                                                                                      |

### 4.3 Person x estabelecimento (análise)

- **Fato:** o `Dentist` se chama "Dra. Ana Beatriz Lemos Souza", usa a foto dela como `image` e descreve "Cirurgiã-dentista com consultório…". `Person` e `Dentist` têm o mesmo `name` e a mesma `image`. O `Dentist` declara a pessoa como `founder` e como `employee` (`src/lib/seo.ts:215-216`) e a `Person` declara `worksFor` o `Dentist`: três arestas para uma só relação.
- **Não há fusão de tipo:** `@id` e `@type` são distintos, `url` diferente (home x `/sobre`), nenhum nó com `@type` duplo. A fusão é **de nome e de foto**.
- **Interpretação:** para consultório individual é aceitável o `Dentist` levar o nome da profissional (costuma ser o nome do Perfil da Empresa; não consultei o perfil), mas a entidade pessoa precisa estar definida no mesmo grafo em que é citada. Hoje, em 18 páginas o `@id` da pessoa não tem definição. Hipótese: sem a definição o Google não extrai nada dessas arestas.
- **Inconsistência de conteúdo (fato):** `knowsAbout` omite "cirurgia oral" e "implante" de propósito (`src/lib/seo.ts:122-128`, sem registro de especialidade confirmado), mas a `description` do `Dentist` usa `siteConfig.focus` (`src/lib/site-config.ts:18-19`) e, ao vivo, termina em "…estética do sorriso, cirurgia oral e atendimento humanizado". `hasOfferCatalog` lista Implante e Cirurgia oral como `Service`.

## 5. Problemas priorizados

P0 = quebra rastreio/indexação ou risco legal imediato; P1 = erro estrutural com efeito provável; P2 = melhoria relevante; P3 = polimento. **Nenhum P0.**

### P1

**P1-01. `#person` sem definição em 18 páginas.** Evidência: seção 4.2; `src/lib/seo.ts:215-216` cita `ID.person`; `personSchema()` só é chamada em `src/app/(site)/sobre/page.tsx:55`. Ação: ver 6.1.

**P1-02. `MedicalProcedure.provider` inexistente em 9 páginas.** Evidência: `src/lib/seo.ts:315` (`about` em `medicalWebPageSchema`) e `src/lib/seo.ts:378` (`servicesSchema`). Ação: ver 6.1.

### P2

**P2-01. Sem política para robôs de IA no `robots.txt`.** `src/app/robots.ts:11-17` tem só a regra `*`; o arquivo ao vivo é idêntico. GPTBot, ClaudeBot e Google-Extended são permitidos por omissão. Ação: seção 7 (decisão da dona).

**P2-02. FAQPage sem resultado enriquecido desde 7/05/2026.** A documentação do Google lida em 11/12/2026 diz que o recurso "is no longer shown in Google Search results", com aviso de 8/05/2026 e remoção da documentação em 15/06/2026. O site emite FAQPage em 13 páginas (`src/lib/seo.ts:239-250`). Hipótese: resta valor semântico para motores de IA; **não medido**. Ação: manter (custo baixo, perguntas já visíveis e validadas pelo `check-site.mjs`), não criar FAQ só por schema e atualizar os comentários de `seo.ts` que justificam o schema pelo Google (linhas 252-257).

**P2-03. Dentist e Person com mesmo nome e foto; nome do estabelecimento não confirmado.** Ação: confirmar com a Dra. Ana o nome exato do Perfil da Empresa no Google (**não medido**), alinhar `Dentist.name` e, se houver nome de consultório real, usar `alternateName`. Usar `logo` (e não a foto) como imagem do estabelecimento.

**P2-04. Canibalização provável (cirurgia oral x dentes inclusos; primeira consulta x avaliação).** Seção 8.

**P2-05. H1 dos tratamentos inclui rótulo e texto `sr-only`.** `src/components/ui/display-heading.tsx:47-49` coloca o `kicker` e `<span class="sr-only">. </span>` dentro do `<h1>`. O H1 lido é "Tratamento · Vila Bruna. Cirurgia oral". Hipótese: diluição do termo principal; **não medido**. Ação: seção 6.2.

**P2-06. A URL expõe o nome da especialidade que a decisão 0.1.1 proíbe no texto visível.** `/tratamentos/cirurgia-buco-maxilo-facial` está no sitemap, canonical, `og:url`, no `item` do BreadcrumbList e na barra de endereço; `scripts/check-site.mjs` exclui a URL da checagem de termos de propósito. O DESIGN.md decidiu manter o slug. Ação: **decisão do diretor e da dona**. Se o risco regulatório (registro de especialidade, 0.7) justificar, migrar para um slug neutro (ex.: `/tratamentos/dentes-inclusos`) com 301 (seção 6.4). Manter também é defensável se o registro for confirmado.

**P2-07. Cadeia dupla `http://apex` -> `https://apex` -> `https://www`.** Ação: no painel da Vercel (Domains), redirecionar o apex direto ao www e corrigir `DESIGN.md` 0.4. Efeito pequeno.

**P2-08. `sameAs` sem identificador de entidade externo.** `Dentist.sameAs` só tem o Instagram (`src/lib/seo.ts:227`) e `hasMap` é link de rota (`maps/dir/?api=1&destination=lat,lng`), não a ficha do local. Ação: incluir a URL da ficha do Google Maps do consultório e outros perfis profissionais **somente se existirem e forem confirmados** (**não medido**).

### P3

- **P3-01.** `Dentist.description` cita "cirurgia oral" enquanto `knowsAbout` a omite (4.3). Alinhar `siteConfig.focus` ou montar a descrição sem ele.
- **P3-02.** `founder` + `employee` + `worksFor` redundantes (`src/lib/seo.ts:215-216`).
- **P3-03.** `EntryPoint.inLanguage` fora do vocabulário (`src/lib/seo.ts:208`).
- **P3-04.** Oito títulos com 58 ou 59 caracteres (`/`, `/tratamentos`, `/urgencia-odontologica`, `/primeira-consulta`, `/medo-de-dentista`, `/tratamentos/avaliacao-odontologica`, `/restauracoes`, `/prevencao`). O Google corta por largura em pixels: hipótese de truncamento no celular, **não medido** na SERP. O sufixo "| Dra. Ana Beatriz" ocupa 18 caracteres.
- **P3-05.** Só 12 das 19 páginas têm nó de página; `BreadcrumbList` e `FAQPage` não têm `@id` nem ligação ao nó da página (`breadcrumb`, `mainEntity`). Sugestão: `AboutPage` em `/sobre` (`mainEntity` -> `#person`), `ContactPage` em `/contato`, `CollectionPage` em `/tratamentos`, `WebPage` nas demais, com `@id` e `breadcrumb`.
- **P3-06.** `/llms.txt` é 404. Nenhuma das páginas oficiais de crawlers lidas (OpenAI, Anthropic, Perplexity, Google) menciona o arquivo; não criar por pressão de SEO. Se a dona quiser, é um estático em `public/llms.txt`.
- **P3-07.** `Person.hasCredential.credentialCategory` é texto livre "Registro profissional" (`src/lib/seo.ts:358`). Aceitável.
- **P3-08.** Uma só `og:image` genérica nas 19 páginas; para compartilhar tratamento no WhatsApp, imagem específica seria melhor (fora do escopo; DESIGN.md 0.1.12 proíbe imagem nova).
- **P3-09.** `lastmod` igual (2026-11-13) em 13 URLs: coerente com "Atualizado em"; só mudar `CONTENT_UPDATED` quando o texto mudar.
- **P3-10.** `check-site.mjs` não valida o grafo JSON-LD (6.3).
- **P3-11.** `/admin` aparece em `Disallow` (revela a rota; já tem `noindex` por cabeçalho e senha). Sem ação obrigatória.

## 6. Recomendações concretas (nada aplicado)

### 6.1 `src/lib/seo.ts` e `src/app/(site)/layout.tsx` (P1-01, P1-02, P2-03, P3-01 a 03)

1. `layout.tsx:13`: `<JsonLd data={[dentistSchema(), personSchema(), websiteSchema()]} />` e deixar `/sobre` sem segunda `Person` (ou emitir a versão enriquecida com `alumniOf` e o **mesmo** `@id`; o consumidor funde por `@id`). Preferível uma só definição, com `alumniOf` fixo e `sameAs` completo.
2. Remover `employee` (linha 216); manter `founder` e `Person.worksFor`.
3. Remover `provider` em `medicalWebPageSchema` (linha 315) e em `servicesSchema` (linha 378). O vínculo com o consultório já está em `MedicalWebPage.publisher` e em `Dentist.hasOfferCatalog`; se quiser prestador por serviço, usar `Service.provider` dentro do catálogo (linhas 218-226).
4. Remover `inLanguage` do `EntryPoint` (linha 208).
5. `Dentist.description` (linha 173): trocar `siteConfig.focus` por texto sem "cirurgia oral", ou só incluí-la também em `KNOWS_ABOUT` depois da confirmação do registro no CRO (DESIGN.md 0.7).
6. `Dentist.name`/`alternateName`/`sameAs`: ajustar com o nome real do Perfil da Empresa e a URL da ficha do Maps, só após confirmação. Sem `openingHoursSpecification` enquanto `hours` estiver vazio (pendência 0.7).
7. Manter como está: ausência de `aggregateRating`, preço e pagamento; `MedicalWebPage` sem `author`/`reviewedBy`.

### 6.2 H1 (`src/components/ui/display-heading.tsx`, P2-05)

Renderizar o `kicker` como `<p class="t-kicker">` irmão do `<Tag>` e remover o `<span class="sr-only">. </span>`; ajustar o espaçamento por CSS. Conferir `npm run check:site` (1 H1) e a abertura dos tratamentos no celular.

### 6.3 `scripts/check-site.mjs` (P3-10)

Acrescentar: (a) coletar `@id` definidos e citados em cada página e falhar se algum citado não estiver definido nela; (b) lista curta de propriedades proibidas por tipo (`MedicalProcedure.provider`, `EntryPoint.inLanguage`); (c) falhar se o `robots.txt` bloquear `OAI-SearchBot`, `Claude-SearchBot` ou `PerplexityBot`, caso a política da seção 7 seja adotada; (d) falhar se `og:image` faltar.

### 6.4 `next.config.mjs` e Vercel (P2-06, P2-07)

- Apex: redirecionar no painel da Vercel e corrigir `DESIGN.md` 0.4.
- Se o slug mudar: em `redirects()` (hoje só devolve regras com `isVercelProduction`, linhas 91-103) acrescentar `{ source: "/tratamentos/cirurgia-buco-maxilo-facial", destination: "/tratamentos/dentes-inclusos", permanent: true }` fora dessa condição; atualizar `treatments.ts`, links internos e o sitemap (gerado por `treatmentSlugs`). Acompanhar a troca no Search Console.
- A regra `X-Robots-Tag: noindex` para host que não seja o www (linhas 125-133) fica como rede de segurança; hoje o apex nunca é servido (308).

## 7. Robôs de IA: política recomendada (não aplicada)

### 7.1 Situação atual (fato)

O `robots.txt` ao vivo tem só o grupo `User-Agent: *`. Nenhum robô abaixo é citado; todos seguem o grupo `*` (tudo permitido, exceto `/admin` e `/api/`): OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, ClaudeBot, PerplexityBot e Google-Extended.

### 7.2 O que a documentação oficial diz (lida em 11/12/2026)

| Robô             | Finalidade segundo o fornecedor                                                                                                                                                                                                                                                                           | Respeita robots.txt                                                        |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| OAI-SearchBot    | Mostra sites na busca do ChatGPT; quem bloqueia não aparece nas respostas de busca (pode aparecer como link de navegação).                                                                                                                                                                                | Sim; mudanças levam cerca de 24 h (`developers.openai.com/api/docs/bots`). |
| GPTBot           | Coleta conteúdo que pode treinar modelos de fundação; bloquear sinaliza que não deve ser usado em treino.                                                                                                                                                                                                 | Sim.                                                                       |
| ChatGPT-User     | Ações iniciadas pelo usuário (visitar uma página para responder); não é rastreio automático; as regras do robots.txt "may not apply"; não decide a aparição na busca.                                                                                                                                     | **Não de forma confiável.**                                                |
| Claude-SearchBot | Melhora a relevância e a precisão das respostas de busca; bloquear reduz a visibilidade em resultados de busca.                                                                                                                                                                                           | Sim (`support.claude.com`, artigo sobre o rastreio da Anthropic).          |
| ClaudeBot        | Coleta de conteúdo que pode treinar modelos; bloquear exclui conteúdo futuro do treino; aceita `Crawl-delay`.                                                                                                                                                                                             | Sim.                                                                       |
| Claude-User      | Acessos disparados por pergunta de um usuário do Claude; bloquear pode reduzir a visibilidade nessas buscas.                                                                                                                                                                                              | Sim, segundo o artigo.                                                     |
| PerplexityBot    | Mostra e linka sites nos resultados do Perplexity; **não** é usado para treinar modelos de fundação; a Perplexity recomenda permiti-lo.                                                                                                                                                                   | Sim (`docs.perplexity.ai/guides/bots`).                                    |
| Perplexity-User  | Ação iniciada pelo usuário; não é rastreio geral nem treino.                                                                                                                                                                                                                                              | "Geralmente ignora" o robots.txt.                                          |
| Google-Extended  | Token de robots.txt **sem** user agent próprio: o Google rastreia com os robôs de sempre e o token só controla o uso (`developers.google.com/search/docs/crawling-indexing/google-common-crawlers`). A página cita um sinal compartilhado de preferência de "AI training" previsto para o início de 2027. | Token respeitado pelo Google.                                              |

Limite: a página lida não descreve o efeito de Google-Extended sobre a Busca; **não confirmei** nesta medição que ele não afeta o ranking (a documentação do Google sobre isso fica em outra página, não lida). O Googlebot continua sendo o robô da Busca.

### 7.3 Política sugerida (separar busca de treinamento)

Princípios: (1) busca e ação do usuário **permitidas**, pois são o caminho pelo qual um assistente cita o consultório a um paciente; (2) treinamento é **decisão da dona** (o conteúdo é informativo e sem dado de paciente; permitir treino não traz tráfego mensurável; bloqueá-lo não afeta o Googlebot); (3) um grupo específico **ignora o grupo `*`**, então `/admin` e `/api/` devem ser repetidos em cada grupo; (4) `ChatGPT-User` e `Perplexity-User` não são controlados pelo robots.txt: bloqueio só por firewall (não recomendado aqui).

Opção A (permitir busca, bloquear treino), para `src/app/robots.ts`:

```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /
Disallow: /admin
Disallow: /api/

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
Disallow: /

Sitemap: https://www.draanabeatrizodonto.com.br/sitemap.xml
```

Opção B (estado atual, tudo permitido): nenhuma mudança; apenas registrar a decisão no DESIGN.md. No `MetadataRoute.Robots` do Next, cada grupo é um objeto de `rules` com `userAgent` (aceita lista) e `disallow`. Antes de aplicar, reconferir as três páginas oficiais (nomes e comportamento mudam) e observar os logs da Vercel por 30 dias (**não medido**: não há registro de quais robôs visitam o site hoje).

## 8. Canibalização

### 8.1 `/tratamentos/cirurgia-oral` x `/tratamentos/cirurgia-buco-maxilo-facial`

| Item      | cirurgia-oral                                                                                                | cirurgia-buco-maxilo-facial                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Título    | "Extração de siso e cirurgia oral na Freguesia do Ó" (50)                                                    | "Dentes inclusos na Freguesia do Ó \| Dra. Ana Beatriz" (52)                                           |
| H1 lido   | "Tratamento · Vila Bruna. Cirurgia oral"                                                                     | "Tratamento · Vila Bruna. Remoção de dentes inclusos e cirurgias na boca"                              |
| Descrição | "Extração de siso e de dentes sem conserto… anestesia local e retorno…"                                      | "Dente incluso ou retido… diagnóstico por imagem, quando remover e quando acompanhar…"                 |
| Intenção  | extrair siso ou dente sem conserto                                                                           | remover dente incluso (pode ser siso) e "cirurgias na boca"                                            |
| FAQ       | "Como é a extração de um siso?", "Como sei se o meu siso está inflamado?", "Todo siso precisa ser removido?" | "O que é um dente incluso?", "Um dente incluso sempre precisa ser removido?", "Preciso de tomografia?" |

Medição do texto do `<main>` (cerca de 1.000 palavras cada): 282 sequências de 5 palavras iguais (29,5% da menor das duas; Jaccard 0,17). "siso" aparece 8 vezes na primeira e 2 na segunda; "incluso" 1 e 11; "radiografia" 5 e 5; "anestesia local" 6 e 2. A segunda diz "Pode ser um siso".

**Avaliação:** o **siso incluso** é o ponto de colisão e "cirurgia oral" x "cirurgias na boca" são dois rótulos para o mesmo conceito. Sem impressões por consulta, a canibalização é **hipótese** (**não medido**).

Ações (sem aplicar):

1. Intenção única por página: `cirurgia-oral` = extração (siso erupcionado, dente sem conserto, recuperação); `cirurgia-buco-maxilo-facial` = dente incluso/retido, imagem e decisão "remover ou acompanhar".
2. Em `cirurgia-oral`, tirar "siso incluso" do tratamento e linkar a outra; reescrever o H2 "O que é a extração de siso e a cirurgia oral" sem competir com "dentes inclusos"; a pergunta "Todo siso precisa ser removido?" vira link para a página de dentes inclusos.
3. Link cruzado contextual com âncoras diferentes ("dente incluso" -> página 2; "extração de siso" -> página 1).
4. Se o P2-06 trocar o slug, aproveitar para um nome neutro e manter "cirurgias na boca" só como termo secundário.
5. Medir no Search Console (consultas "siso" e "dente incluso" por URL) por 4 a 6 semanas. Consolidar em uma página com 301 só se os dados mostrarem alternância de URL na mesma consulta.

### 8.2 `/primeira-consulta` x `/tratamentos/avaliacao-odontologica` (e `/agendamento`)

| Item      | primeira-consulta                                                             | avaliacao-odontologica                                                                             |
| --------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Título    | "Primeira consulta no dentista na Freguesia do Ó \| Dra. Ana" (58)            | "Avaliação odontológica na Freguesia do Ó \| Dra. Ana Beatriz" (59)                                |
| H1        | "Sua primeira consulta, sem julgamento e no seu tempo"                        | "Tratamento · Vila Bruna. Avaliação odontológica"                                                  |
| Descrição | "Como é a primeira consulta… conversa, exame, diagnóstico e plano de cuidado" | "…exame clínico, diagnóstico explicado e plano de cuidado. Consulta de 40 a 60 minutos, em média." |
| Duração   | "40 a 60 minutos, em média"                                                   | "40 a 60 minutos"                                                                                  |

Texto: Jaccard 0,058 (68 sequências de 5 palavras em comum, 11,8% da menor): textos distintos. A **intenção** é a mesma ("o que acontece na primeira avaliação"): a FAQ da avaliação inclui "Como é a primeira consulta com a Dra. Ana?", que é o tema inteiro de `/primeira-consulta`, e `/agendamento` ("Agendar avaliação odontológica na Vila Bruna") disputa o termo transacional "avaliação odontológica". Três páginas, três intenções (informativa, serviço, transacional).

**Avaliação:** risco **moderado** e separável; a colisão real está na pergunta de FAQ e nas descrições. Hipótese, **não medida**.

Ações (sem aplicar):

1. Em `src/lib/treatments.ts` (FAQ da avaliação), trocar a pergunta "Como é a primeira consulta com a Dra. Ana?" por outra que não duplique o tema e linkar `/primeira-consulta` na resposta.
2. `/primeira-consulta` = "o que esperar" (sem "avaliação odontológica" no título); `/tratamentos/avaliacao-odontologica` = "o que é e o que inclui", sem repetir o roteiro passo a passo.
3. Link recíproco com âncoras diferentes em cada direção.
4. Confirmar no Search Console quais consultas ("primeira consulta dentista", "avaliação odontológica") trazem cada URL (**não medido**).

## 9. Verificado sem problema (fato)

- Canonical das 19 URLs = `absoluteUrl(path)` (home sem barra final, igual ao `<loc>`); 308 de `/sobre/` para `/sobre`.
- Sitemap: 19 URLs, sem `changefreq`/`priority`, sem `/obrigado`, `/admin` ou API; linha `Sitemap:` presente no robots.
- `<html lang="pt-BR">` em todas; `<meta name="keywords">` não é emitido.
- 404 e `/obrigado` com `noindex`; `X-Robots-Tag` só em `/admin`.
- JSON-LD escapa `<` (`src/components/seo/json-ld.tsx:7`).
- Sem `aggregateRating`, avaliações, preço ou forma de pagamento no schema.

## 10. Não medido

Search Console (impressões, posição, cobertura), logs de robôs, Core Web Vitals de campo, Perfil da Empresa no Google (nome, categorias, NAP), Rich Results Test e Schema Markup Validator oficiais (usei só o vocabulário schema.org baixado), largura dos títulos em pixels na SERP, backlinks, efeito de Google-Extended na Busca.

## 11. Aplicado nesta branch

Branch `redesign-seo-2026-12`, 11/12/2026. Código; nada foi medido em produção (sem build, sem deploy).

- **6.1, dados estruturados (`src/lib/seo.ts`, `src/app/(site)/layout.tsx`).** A `Person` passou a ser definida no grafo global (`[dentistSchema(), personSchema(), websiteSchema()]`), com o mesmo `@id` que `/sobre` usa; `/sobre` segue emitindo a versão com `alumniOf` e o consumidor funde por `@id`. Removidos `Dentist.employee` (ficam `founder` e `Person.worksFor`), `MedicalProcedure.provider` (em `medicalWebPageSchema` e `servicesSchema`) e `EntryPoint.inLanguage`. `Dentist.description` deixou de usar `siteConfig.focus` (que cita "cirurgia oral") e usa texto alinhado ao `knowsAbout`. `Dentist.image` e `logo` agora são o logo (`/brand/logo-512.png`); a foto fica só na `Person`. `BreadcrumbList` ganhou `@id` (`<URL da página>#breadcrumb`). Comentários do FAQPage atualizados: o recurso deixou de aparecer no Google em 7/05/2026 e o FAQPage fica pelo valor semântico. Sem `alternateName`, horário nem `sameAs` novo.
- **6.3, `scripts/check-site.mjs`.** Novas checagens: (a) `@id` citado sem definição na própria página; (b) `MedicalProcedure.provider` e `EntryPoint.inLanguage`; (d) página sem `og:image` (a 404 fica de fora); (e) `/llms.txt`, quando o build o gera (texto, título, termos proibidos, links internos existentes, nenhuma rota privada). A checagem (c) (robôs de IA no `robots.txt`) não foi feita: a política da seção 7 não foi adotada. O script não foi rodado contra um build (não há build); só `node --check` e uma passada sobre o HTML do servidor de desenvolvimento.
- **Novo `/llms.txt` (`src/app/llms.txt/route.ts`).** Estático (`force-static`), `text/plain; charset=utf-8`, gerado de `siteConfig`, `locale` e `treatments`. Fora do sitemap; sem `/admin`, `/api`, `/obrigado` nem dado de paciente.
- **`robots.ts` e `sitemap.ts`:** sem mudança. A política de robôs de IA continua dependendo da decisão da Dra. Ana (seção 7).
- **Privacidade da medição (`src/lib/analytics.ts`).** `sanitizeParams` descarta a chave `treatment` e qualquer `target`/`href` que aponte para `/tratamentos/<slug>` antes de gtag, dataLayer e fbq. O tipo `BaseParams` não mudou (as chamadas existentes compilam). Efeito: os eventos `treatment_card_click`, `appointment_form_submit` e `lead_created` deixam de levar o tratamento; no GA4 o parâmetro personalizado `treatment` ficará vazio daqui em diante.
- **Testes:** `seo.test.ts` (Person no grafo global, nenhum `@id` solto por tipo de página, ausência de `provider`/`inLanguage`/`employee`, logo, pagamento fora do FAQPage) e `analytics.test.ts` (descarte de `treatment` e de alvos de tratamento).

Pendente fora do código: `Dentist.name`/`alternateName`/`sameAs` e horário dependem da confirmação da Dra. Ana (6.1, item 6); `siteConfig.focus` ainda cita "cirurgia oral" (usado só fora do JSON-LD) até a confirmação do registro no CRO; `@id` e ligação ao nó da página para `FAQPage` exigem alterar as páginas (fora do escopo deste item).
