# Benchmark de concorrentes (parcial A) - análise aprofundada

Data da verificação: 2026-12-12. Escopo: macrozonas Norte, Centro e Oeste do município de São Paulo, em relação ao consultório da Dra. Ana Beatriz Lemos Souza (CRO-SP 177801), R. Rio Verde, 1029, Vila Bruna.

Base de dados completa: `concorrentes_A.csv` (85 registros: 28 Norte, 24 Centro, 33 Oeste). Esta análise cobre 13 concorrentes (9 Norte, 2 Centro, 2 Oeste).

Como ler: tudo vem da página inicial (ou da página de unidade) servida a um cliente HTTP simples (curl), mais o status de `/robots.txt`, `/sitemap.xml` e `/llms.txt`. Não houve renderização de JavaScript, medição de contraste, teste de formulário nem contato com ninguém. "Não detectado" significa que não apareceu no HTML inicial, não que não exista no site. Nota e número de avaliações do Google não foram coletados (ver Limitações).

---

## Norte (9)

### CMP-N-001 - Maxxi Oral (Freguesia do Ó, Av. Itaberaba, 534)

- **Por que é relevante:** mesmo distrito da Dra. Ana, a poucos minutos da Vila Bruna; vende "odontologia integrada" com implante, ortodontia, lentes e clareamento.
- **Posicionamento:** clínica completa e "humanizada" (palavra da descrição), com agendamento pelo WhatsApp. Convênio/particular não informado na página inicial.
- **Páginas comerciais encontradas:** home com a lista de serviços; sitemap com 42 URLs; link para blog.
- **Profundidade de conteúdo:** média a alta pelo tamanho do sitemap. Blog com link; FAQ não detectado. Páginas por tratamento: não verificadas uma a uma.
- **SEO on-page:** title "Maxxi Oral - Odontologia Integrada na Freguesia do Ó, São Paulo" (63 caracteres); H1 "Cuidado completo do seu sorriso, em um só lugar"; description de 177 caracteres citando o bairro e o WhatsApp (pode ser truncada nos resultados).
- **Dados estruturados:** JSON-LD Dentist, PostalAddress e OpeningHoursSpecification. Canonical correto.
- **Sinais locais:** bairro no title e na description; endereço no texto; horário seg a sex, 9h às 18h; mapa Google detectado.
- **Reputação:** não verificado.
- **UX e conversão:** um link de WhatsApp; sem telefone clicável e sem formulário detectados.
- **Acessibilidade rápida:** `lang="pt-BR"`; 8 imagens, todas com `alt`; 1 H1; sem link "pular para o conteúdo" detectado. Contraste não avaliado (limite: sem renderização).
- **Pontos de atenção éticos:** nenhuma promessa de resultado, preço ou "antes e depois" na página inicial.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** siso, cirurgia oral e atendimento a quem tem medo não aparecem entre os serviços detectados; há espaço para conteúdo próprio e específico sobre isso.

### CMP-N-002 - Clínica Spazio Sorriso (R. Parapuã, 1568)

- **Por que é relevante:** vizinha da Freguesia do Ó/Brasilândia, com foco em implantes (frente que a Dra. Ana também avalia).
- **Posicionamento:** implante, prótese, lentes e sedação; texto sobre garantia dada pelo cirurgião que fez o procedimento. Convênio/particular não informado.
- **Páginas comerciais encontradas:** home e página de implantes dentários (esta apareceu na busca; só a home foi sondada). Sitemap em formato índice com 4 sitemaps.
- **Profundidade de conteúdo:** média; FAQ presente, sem link de blog detectado.
- **SEO on-page:** title apenas "Clínica Spazio Sorriso" (22 caracteres); sem meta description; sem H1 (20 H2).
- **Dados estruturados:** nenhum detectado. Canonical presente.
- **Sinais locais:** endereço e CEP no texto; mapa detectado; o bairro não aparece no title/H1/description.
- **Reputação:** não verificado.
- **UX e conversão:** 8 links de WhatsApp; sem formulário nem telefone clicável; horários vistos na busca (seg a sex 9h às 20h; sáb 9h às 16h), não confirmados na sondagem.
- **Acessibilidade rápida:** `lang="pt-BR"`; 18 imagens, todas com `alt` vazio; link "pular conteúdo" presente; muitos `aria-label`. Contraste não avaliado.
- **Pontos de atenção éticos:** a página fala em "garantia" do implante dada pelo cirurgião (conferir com a norma de publicidade do CFO).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** title, description e H1 fracos deixam o on-page local em aberto; a Dra. Ana pode ocupar a busca local de avaliação, siso e primeira consulta sem prometer garantias.

### CMP-N-003 - Oral Unic, unidade Freguesia do Ó (Rua Parapuã, 197)

- **Por que é relevante:** rede com unidade no mesmo distrito, apostando em avaliação por formulário e implantes.
- **Posicionamento:** "Conheça seu novo dentista"; oferta de avaliação com consulta gratuita; implantes "sem dores". Convênio/particular não informado.
- **Páginas comerciais encontradas:** página própria da unidade; páginas por tratamento na rede (lentes, harmonização). Sitemap-índice com 1 sitemap.
- **Profundidade de conteúdo:** baixa a média na unidade; blog com link; sem FAQ.
- **SEO on-page:** title "Oral Unic - Freguesia do Ó" (26 caracteres); sem meta description; 5 H1 na mesma página.
- **Dados estruturados:** JSON-LD Dentist e PostalAddress (o endereço está nele). Sem `lang` no HTML.
- **Sinais locais:** bairro no title; mapa detectado; endereço aparece nos dados da aplicação e no JSON-LD.
- **Reputação:** não verificado.
- **UX e conversão:** formulário de avaliação (3 campos), 2 telefones clicáveis e 3 links de WhatsApp.
- **Acessibilidade rápida:** sem `lang`; 14 imagens, 6 sem `alt`; link "pular conteúdo" presente. Contraste não avaliado.
- **Pontos de atenção éticos:** "sem dores" e "consulta gratuita" na página (conferir contra a norma de publicidade do CFO).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** a página de unidade é de modelo repetido da rede; um perfil pessoal, com formação e registro visíveis e conteúdo local, é um contraponto.

### CMP-N-016 - Sorridents, unidade Freguesia do Ó (Av. Itaberaba, 831)

- **Por que é relevante:** maior rede da lista (a página de unidades fala em mais de 480 clínicas em 21 estados) com unidade no distrito da Dra. Ana.
- **Posicionamento:** clínica de bairro de uma rede, com clínico geral, ortodontia, implantodontia, odontopediatria e cirurgia. Convênio/particular não informado na página.
- **Páginas comerciais encontradas:** página de unidade com tratamentos, telefone e WhatsApp; sitemap da rede com cerca de 1.060 URLs.
- **Profundidade de conteúdo:** alta no conjunto da rede (blog com link); a unidade em si tem texto genérico.
- **SEO on-page:** title "Unidade Freguesia do Ó - Sorridents" (35 caracteres); description de 144 caracteres genérica; sem H1 (15 H2); canonical aponta para `/unidade/` em vez da URL da unidade.
- **Dados estruturados:** só dados genéricos da marca (WebSite, Organization, WebPage, BreadcrumbList); nenhum negócio local por unidade.
- **Sinais locais:** endereço no texto e mapa detectado; bairro no title.
- **Reputação:** não verificado.
- **UX e conversão:** 4 links de WhatsApp, 1 telefone clicável, 6 formulários (37 campos, incluindo gerenciador de consentimento de cookies).
- **Acessibilidade rápida:** `lang="pt-BR"`; 37 imagens, 33 com `alt` vazio e 2 sem atributo; link "pular conteúdo" presente. Contraste não avaliado.
- **Pontos de atenção éticos:** nada de relevante na página inicial da unidade além do banner de cookies, que é boa prática.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** a unidade não exibe nome do dentista nem CRO na página; um consultório com responsável identificado e conteúdo local sobre siso e avaliação tem espaço.

### CMP-N-004 - OdontoCompany, unidade Brasilândia (Av. Dep. Cantídio Sampaio, 1107)

- **Por que é relevante:** rede muito presente na Zona Norte (a Dra. Ana atende na divisa Freguesia/Brasilândia); concorre por avaliação e ortodontia/implante.
- **Posicionamento:** "clique e agende agora sua avaliação"; ortodontia, implante, lentes, harmonização, odontopediatria. Convênio/particular não informado.
- **Páginas comerciais encontradas:** página própria da unidade com endereço, horários e e-mail da unidade; sitemap da rede com 3.553 URLs (todas as unidades).
- **Profundidade de conteúdo:** média; blog da rede com link; sem FAQ.
- **SEO on-page:** title de 70 caracteres ("Dentista/Clínica Odontológica OdontoCompany em São Paulo - Brasilândia"); description curta e repetitiva entre unidades; H1 "São Paulo - Brasilândia".
- **Dados estruturados:** nenhum detectado; sem canonical; robots.txt não declara o sitemap.
- **Sinais locais:** endereço e CEP no texto; mapa detectado; bairro no title e no H1.
- **Reputação:** não verificado.
- **UX e conversão:** 5 links de WhatsApp, 2 telefones (0800) e 2 formulários; banner de cookies/privacidade.
- **Acessibilidade rápida:** `lang="pt-br"`; 41 imagens, 10 sem `alt`; link "pular conteúdo" presente. Contraste não avaliado.
- **Pontos de atenção éticos:** nada marcante na página inicial.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** páginas de unidade quase idênticas entre bairros; conteúdo local verdadeiro (rotas, estacionamento, horários, perguntas reais) diferencia.

### CMP-N-026 - Odontomania (Limão, R. Carolina Soares, 108)

- **Por que é relevante:** clínica particular a poucos quilômetros da Vila Bruna, com siso, implante, lentes e Invisalign no site e conteúdo em volume.
- **Posicionamento:** "odontologia particular em São Paulo"; avisa no menu "Não aceitamos convênio". Tratamentos para toda a família.
- **Páginas comerciais encontradas:** menu com "todos os tratamentos", manutenção/prevenção, casos, depoimentos, blog; sitemap-índice com 10 sitemaps.
- **Profundidade de conteúdo:** alta; blog e FAQ presentes; 19 H2 na home.
- **SEO on-page:** title "Clínica Odontológica no Bairro do Limão | Odontomania" (53); description de 153 caracteres com "particular", bairro e zona; H1 "Um novo olhar para o seu sorriso. Uma nova experiência de cuidado.".
- **Dados estruturados:** WebPage, BreadcrumbList e WebSite; sem Dentist/LocalBusiness.
- **Sinais locais:** bairro no title e na description; endereço no rodapé; mapa detectado; estacionamento citado.
- **Reputação:** não verificado (o site mostra depoimentos próprios, não uma fonte independente).
- **UX e conversão:** 7 links de WhatsApp, 1 telefone clicável, botão "Agendar consulta" no menu; sem formulário.
- **Acessibilidade rápida:** `lang="pt-BR"`; 224 imagens, 65 com `alt` vazio; link "pular conteúdo" presente; página inicial de ~344 KB. Contraste não avaliado.
- **Pontos de atenção éticos:** depoimentos de pacientes identificados pelo nome (conferir contra a norma de publicidade do CFO).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** é o concorrente mais completo em conteúdo no entorno; falta schema Dentist/LocalBusiness. A Dra. Ana pode ganhar em dados estruturados e em respostas objetivas sobre siso e primeira avaliação.

### CMP-N-009 - Auriemo & Pellegrini Odontologia (Casa Verde, R. Zanzibar, 353)

- **Por que é relevante:** consultório particular tradicional na vizinhança (Casa Verde), com perfil de "três gerações".
- **Posicionamento:** H1 "Odontologia particular 3 gerações de experiência"; menciona "ambiente clínico 100% protegido".
- **Páginas comerciais encontradas:** página da unidade Casa Verde (`/casa-verde`); sitemap com 5 URLs.
- **Profundidade de conteúdo:** média; FAQ presente (inclui pergunta sobre convênios e reembolso); sem blog.
- **SEO on-page:** title "Auriemo & Pellegrini Odontologia" (32); description de 153 caracteres; 6 H1 e 47 H2 (hierarquia confusa).
- **Dados estruturados:** nenhum detectado.
- **Sinais locais:** endereço no texto; mapa detectado; bairro no endereço, não no title.
- **Reputação:** não verificado.
- **UX e conversão:** nenhum link de WhatsApp nem telefone clicável no HTML inicial (pode estar em elementos carregados por JavaScript).
- **Acessibilidade rápida:** `lang="pt-BR"`; 22 imagens, 16 sem atributo `alt`; HTML de ~401 KB. Contraste não avaliado.
- **Pontos de atenção éticos:** "100% protegido" é afirmação absoluta de biossegurança (conferir tom).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** contato pouco visível e on-page técnico fraco; um site com canal de contato claro e schema local compete bem pela mesma busca "particular".

### CMP-N-014 - Clínica Saigh (Pirituba, Av. Mutinga, 2050)

- **Por que é relevante:** clínica particular de Pirituba, com siso, implante, clareamento e ortodontia, e FAQ.
- **Posicionamento:** "atendimento particular, tecnologia e diferentes especialidades" (description).
- **Páginas comerciais encontradas:** home com serviços e depoimentos; sitemap com 12 URLs.
- **Profundidade de conteúdo:** média; FAQ presente, sem blog.
- **SEO on-page:** title "Dentista em Pirituba | Clínica Saigh" (36); H1 "Dentista em Pirituba com Atendimento Especializado"; description de 122 caracteres.
- **Dados estruturados:** nenhum detectado. Canonical correto. `/llms.txt` respondeu 200 com conteúdo não HTML (não inspecionado).
- **Sinais locais:** bairro no title e no H1; endereço e telefone no texto; mapa detectado.
- **Reputação:** não verificado (depoimentos no próprio site).
- **UX e conversão:** 7 links de WhatsApp e 2 telefones clicáveis; sem formulário.
- **Acessibilidade rápida:** `lang="pt-BR"`; 4 imagens, 3 com `alt`; sem link "pular conteúdo". Contraste não avaliado.
- **Pontos de atenção éticos:** depoimento com "sem dor" e texto "a partir de avaliação individualizada" (a segunda é adequada; a primeira merece conferência).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** sem schema de negócio local; pode disputar a mesma busca com dados estruturados e conteúdo de blog, que a Saigh não tem.

### CMP-N-012 - Amabi Odontologia (Pirituba, Praça Alves Barbosa, 23)

- **Por que é relevante:** consultório de Pirituba com siso, implante, clareamento e sedação, e blog.
- **Posicionamento:** "atendimento acolhedor e tratamentos personalizados". Convênio/particular não informado.
- **Páginas comerciais encontradas:** home com serviços e depoimentos; sitemap com 22 URLs.
- **Profundidade de conteúdo:** média; blog com link; sem FAQ detectado.
- **SEO on-page:** title "Dentista em Pirituba | Amabi Odontologia" (40); H1 "Dentista em Pirituba"; description de 149 caracteres.
- **Dados estruturados:** nenhum detectado; sem canonical.
- **Sinais locais:** bairro no title e H1; endereço e CEP no texto; mapa detectado.
- **Reputação:** não verificado.
- **UX e conversão:** formulário (6 campos), 4 links de WhatsApp e telefone clicável.
- **Acessibilidade rápida:** `lang="pt-br"`; 73 imagens, 58 sem atributo `alt`. Contraste não avaliado.
- **Pontos de atenção éticos:** depoimentos com relato de tratamento "sem dor" (conferir).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** sem canonical nem schema; maioria das imagens sem alt; espaço para uma página de siso/avaliação mais clara.

---

## Centro (2)

### CMP-C-008 - Odonto Paulistana (República, R. Sete de Abril, 381)

- **Por que é relevante:** é a página mais parecida com a proposta da Dra. Ana: "dentista humanizado para cuidar sem medo", siso e WhatsApp para agendar com calma.
- **Posicionamento:** humanizado e "sem medo"; o texto da página fala em "preço justo".
- **Páginas comerciais encontradas:** página única (landing); `robots.txt` e `sitemap.xml` retornam 404; o site está hospedado em subdomínio `vercel.app` (domínio próprio não verificado).
- **Profundidade de conteúdo:** baixa a média; FAQ presente; sem blog.
- **SEO on-page:** title "Odonto Paulistana | Dentista na República, São Paulo" (52); H1 "Dentista humanizado para cuidar sem medo"; description de 139 caracteres citando siso e WhatsApp; canonical relativo (`/`).
- **Dados estruturados:** Dentist, PostalAddress, GeoCoordinates, FAQPage e AggregateRating (4,9) - nota declarada pelo próprio site, sem fonte independente.
- **Sinais locais:** bairro no title e na description; endereço no texto.
- **Reputação:** não verificado (a nota do JSON-LD é autodeclarada).
- **UX e conversão:** 17 links de WhatsApp e 4 telefones clicáveis; 1 campo de formulário.
- **Acessibilidade rápida:** `lang="pt-BR"`; 7 imagens, 6 com `alt`. Contraste não avaliado.
- **Pontos de atenção éticos:** depoimento com "sem dor alguma", texto com "preço justo" e nota autodeclarada no schema (conferir).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** o tema "sem medo" e siso já tem concorrente; a Dra. Ana pode se distinguir com domínio próprio, sitemap, conteúdo explicativo e transparência sobre o que se promete.

### CMP-C-011 - Consultório Maisa Rossetto (República, R. Nova Barão, 37)

- **Por que é relevante:** consultório individual com domínio de palavra-chave ("dentistanocentro"), amplo leque de serviços e urgência.
- **Posicionamento:** "Clínica Odontológica no Centro de SP"; check-up e seção de antes e depois.
- **Páginas comerciais encontradas:** home longa (~422 KB); sitemap-índice com 1 sitemap.
- **Profundidade de conteúdo:** média; sem link de blog nem FAQ detectados.
- **SEO on-page:** title "Consultório Maisa Rossetto | Dentista no Centro de São Paulo." (61); sem meta description; H1 "Clínica Odontológica no Centro de SP".
- **Dados estruturados:** nenhum detectado.
- **Sinais locais:** bairro República no endereço; região no title e no H1.
- **Reputação:** não verificado.
- **UX e conversão:** 9 links de WhatsApp; nenhum telefone clicável.
- **Acessibilidade rápida:** `lang="pt-BR"`; 25 imagens, 19 sem `alt` útil; nenhum `aria-label`. Contraste não avaliado.
- **Pontos de atenção éticos:** o site afirma ser a "mais acessada na 1ª página" do Google e exibe seção "antes e depois" (conferir contra a norma de publicidade do CFO).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** sem schema nem description; espaço para um perfil técnico mais organizado e sem alegações de ranking.

---

## Oeste (2)

### CMP-O-012 - Clínica Joana Ozi (Itaim Bibi, R. Joaquim Floriano, 243)

- **Por que é relevante:** consultório particular que fala diretamente com quem tem medo de dentista e oferece sedação consciente; é o paralelo mais próximo da oferta da Dra. Ana.
- **Posicionamento:** "atendimento sem pressa", particular, sem convênio (FAQ).
- **Páginas comerciais encontradas:** home com FAQ; sitemap com 52 URLs; blog com link.
- **Profundidade de conteúdo:** alta (52 URLs, FAQ e blog).
- **SEO on-page:** title "Dentista no Itaim Bibi | Dra. Joana Ozi - Clínica Joana Ozi" (59); H1 "Dentista no Itaim Bibi"; description de 157 caracteres citando medo de dentista e sedação.
- **Dados estruturados:** Dentist, PostalAddress, OpeningHoursSpecification, Person, FAQPage e AggregateRating (4,9, autodeclarado).
- **Sinais locais:** bairro no title e H1; endereço no texto.
- **Reputação:** não verificado.
- **UX e conversão:** 14 links de WhatsApp; 1 campo de formulário; sem telefone clicável.
- **Acessibilidade rápida:** `lang="pt-BR"`; 40 imagens, 16 com `alt` vazio; só 1 H2 (estrutura de títulos rasa). Contraste não avaliado.
- **Pontos de atenção éticos:** nota autodeclarada no schema sem fonte; `/llms.txt` com 200 não HTML (não inspecionado).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** Joana Ozi atende o Itaim; na Zona Norte o espaço "medo de dentista + siso + preço transparente" está menos ocupado.

### CMP-O-006 - Lísis Odontologia (Pinheiros, R. Cônego Eugênio Leite, 933)

- **Por que é relevante:** clínica particular com dados estruturados completos e FAQ, referência de bom on-page na Zona Oeste.
- **Posicionamento:** particular, sem convênios (faixa "Não atendemos convênios"); Invisalign, estética, higiene.
- **Páginas comerciais encontradas:** `/dentista-em-pinheiros-sp/` (o domínio com `www` redireciona); sitemap-índice com 4 sitemaps.
- **Profundidade de conteúdo:** média; FAQ presente, sem blog.
- **SEO on-page:** title "Lísis Odontologia | Dentista em Pinheiros SP" (44); H1 "Dentista em Pinheiros SP para cuidar do seu sorriso"; description de 181 caracteres (longa).
- **Dados estruturados:** Dentist, LocalBusiness, PostalAddress, GeoCoordinates, OpeningHoursSpecification e FAQPage.
- **Sinais locais:** bairro no title, H1 e description; endereço e CEP no texto.
- **Reputação:** não verificado.
- **UX e conversão:** 10 links de WhatsApp; sem telefone clicável nem formulário; atendimento por WhatsApp.
- **Acessibilidade rápida:** `lang="pt-BR"`; 7 imagens, todas com `alt`; 1 H1; 8 `aria-label`. Contraste não avaliado.
- **Pontos de atenção éticos:** nenhum ponto sensível identificado na página inicial.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade para a Dra. Ana:** é um bom padrão técnico a ser igualado (schema, FAQ, canonical), mas fora da Zona Norte; a disputa é por referência de qualidade, não por território.

---

## Limitações

- **Sinais observados só na página inicial** (ou página de unidade) e em três URLs padrão por domínio. Não houve rastreamento do site, teste de velocidade, medição de contraste, renderização de JavaScript nem leitura de páginas internas (exceto as sondadas).
- **Avaliações do Google não foram coletadas** (nota e número em `unknown`, fonte `nao_verificado`). Notas exibidas por sites (Portal do Sorriso, Odonto Paulistana, Joana Ozi, LL Pucci) são autodeclaradas e não foram usadas como dado de reputação.
- **Busca por WebSearch devolve muito diretório e página de SEO**; todo registro foi confirmado no site da própria clínica (endereço em texto ou JSON-LD). Telefones vêm do site; onde havia mais de um, usei o que acompanha o endereço da unidade.
- **Distritos:** 11 registros têm `district = unknown` porque o bairro popular (Higienópolis, Vila Buarque, Jardim Paulistano, Imirim, Jardim São Paulo, Jardim Bonfiglioli, Água Branca) não pôde ser enquadrado no distrito oficial com segurança. O motivo está em `local_signals` e ao final de `evidence_urls`.
- **Sites em JavaScript puro** (por exemplo Ueda Odontologia) não expõem endereço no HTML inicial; foram descartados, assim como candidatos sem endereço confirmado (Mezzodonto, LSR, Hotdent, Inovva, All Care, Fantin e outros), sites que não responderam (Clínica Fluor, Morumbi Odontologia Integrada), e domínios que pertencem a outra cidade (Odonto Cachoeirinha é do Rio Grande do Sul).
- **Unidades Sorridents** de Pirituba, Santana, Santana Estação, Tremembé, Bela Vista e Pinheiros redirecionaram para a lista geral de unidades e não foram registradas.
- **Redes:** o modelo (franquia ou unidade própria) não é declarado nas páginas; todas foram classificadas como `rede_unidade`. Sitemap e `robots.txt` de cada rede foram medidos uma vez por domínio e reaproveitados nas unidades.
- **`llms.txt`:** respostas 200 com HTML foram tratadas como página padrão, não como arquivo válido; respostas 200 não HTML não tiveram o conteúdo inspecionado.
- **Presença em IA:** `not_tested` em todos os registros.
- **Ética:** os "pontos de atenção" descrevem o que a página exibe e sugerem conferência contra as normas de publicidade do CFO; não são acusação de infração.

## Distribuição (zona x tipo de negócio x confiança)

| Zona       | Tipo de negócio          |   Alta |  Média | Baixa |  Total |
| ---------- | ------------------------ | -----: | -----: | ----: | -----: |
| Norte      | clinica_independente     |     12 |      3 |     0 |     15 |
| Norte      | consultorio_profissional |      2 |      0 |     0 |      2 |
| Norte      | rede_unidade             |     10 |      1 |     0 |     11 |
| **Norte**  | **subtotal**             | **24** |  **4** | **0** | **28** |
| Centro     | clinica_independente     |      8 |      5 |     0 |     13 |
| Centro     | consultorio_profissional |      4 |      2 |     0 |      6 |
| Centro     | rede_unidade             |      3 |      2 |     0 |      5 |
| **Centro** | **subtotal**             | **15** |  **9** | **0** | **24** |
| Oeste      | clinica_independente     |     19 |      4 |     0 |     23 |
| Oeste      | consultorio_profissional |      4 |      0 |     0 |      4 |
| Oeste      | rede_unidade             |      6 |      0 |     0 |      6 |
| **Oeste**  | **subtotal**             | **29** |  **4** | **0** | **33** |
| **Total**  |                          | **68** | **17** | **0** | **85** |

## Nota sobre a JP Clínica Odontológica

A JP Clínica Integrada Odontológica (R. Rio Verde, 1029, Vila Bruna) apareceu nos resultados de busca por "Freguesia do Ó". Como o endereço coincide com o do consultório da Dra. Ana, ela foi excluída do benchmark e não consta no CSV.
