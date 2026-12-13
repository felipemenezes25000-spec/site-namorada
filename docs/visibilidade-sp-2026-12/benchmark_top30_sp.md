# Benchmark aprofundado: 30 concorrentes prioritários em São Paulo

Levantamento de 12/12/2026 em fontes públicas (site de cada clínica; uma requisição por URL; sem raspagem do Google). Distribuição: Norte 9, Centro 2, Oeste 2, Sul 9, Leste 8. Notas e avaliações do Google não foram coletadas (unknown); presença em IA não testada. Metodologia: `metodologia_concorrentes.md`. Fichas completas das 148 unidades: `concorrentes_sp_100_plus.csv`.

Data da verificação: 2026-12-12. Escopo: macrozonas Norte, Centro e Oeste do município de São Paulo, em relação ao consultório da Dra. Ana Beatriz Lemos Souza (CRO-SP 177801), R. Rio Verde, 1029, Vila Bruna.

Base de dados completa: `concorrentes_A.csv` (85 registros: 28 Norte, 24 Centro, 33 Oeste). Esta análise cobre 13 concorrentes (9 Norte, 2 Centro, 2 Oeste).

Como ler: tudo vem da página inicial (ou da página de unidade) servida a um cliente HTTP simples (curl), mais o status de `/robots.txt`, `/sitemap.xml` e `/llms.txt`. Não houve renderização de JavaScript, medição de contraste, teste de formulário nem contato com ninguém. "Não detectado" significa que não apareceu no HTML inicial, não que não exista no site. Nota e número de avaliações do Google não foram coletados (ver Limitações).

---

### Norte (9)

#### CMP-N-001 - Maxxi Oral (Freguesia do Ó, Av. Itaberaba, 534)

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

#### CMP-N-002 - Clínica Spazio Sorriso (R. Parapuã, 1568)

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

#### CMP-N-003 - Oral Unic, unidade Freguesia do Ó (Rua Parapuã, 197)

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

#### CMP-N-016 - Sorridents, unidade Freguesia do Ó (Av. Itaberaba, 831)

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

#### CMP-N-004 - OdontoCompany, unidade Brasilândia (Av. Dep. Cantídio Sampaio, 1107)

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

#### CMP-N-026 - Odontomania (Limão, R. Carolina Soares, 108)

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

#### CMP-N-009 - Auriemo & Pellegrini Odontologia (Casa Verde, R. Zanzibar, 353)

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

#### CMP-N-014 - Clínica Saigh (Pirituba, Av. Mutinga, 2050)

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

#### CMP-N-012 - Amabi Odontologia (Pirituba, Praça Alves Barbosa, 23)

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

### Centro (2)

#### CMP-C-008 - Odonto Paulistana (República, R. Sete de Abril, 381)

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

#### CMP-C-011 - Consultório Maisa Rossetto (República, R. Nova Barão, 37)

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

### Oeste (2)

#### CMP-O-012 - Clínica Joana Ozi (Itaim Bibi, R. Joaquim Floriano, 243)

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

#### CMP-O-006 - Lísis Odontologia (Pinheiros, R. Cônego Eugênio Leite, 933)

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

### Limitações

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

### Distribuição (zona x tipo de negócio x confiança)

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

### Nota sobre a JP Clínica Odontológica

A JP Clínica Integrada Odontológica (R. Rio Verde, 1029, Vila Bruna) apareceu nos resultados de busca por "Freguesia do Ó". Como o endereço coincide com o do consultório da Dra. Ana, ela foi excluída do benchmark e não consta no CSV.

---

Data de verificação: 2026-12-12. Cliente: Dra. Ana Beatriz Lemos Souza (CRO-SP 177801), consultório na R. Rio Verde, 1029, Vila Bruna (Zona Norte).
Escopo: 17 concorrentes em profundidade (9 Sul e 8 Leste), escolhidos entre os 63 registros de `concorrentes_B.csv` por posicionamento particular parecido, conteúdo por tratamento e presença local clara. As zonas Sul e Leste são benchmark orgânico e comercial municipal, não concorrência de proximidade no Google Maps.

Método: cada site foi lido uma vez (HTML estático, sem renderizar JavaScript), com verificação de title, description, canonical, tipos de JSON-LD e status HTTP de /robots.txt, /sitemap.xml e /llms.txt. Nada foi preenchido, enviado ou contatado. Textos dos concorrentes não foram copiados; as observações abaixo são resumos com palavras próprias.

Convenções: "WhatsApp/telefone" = links clicáveis encontrados no HTML. "alt" = imagens com atributo alt preenchido sobre o total de tags img do HTML estático (limite: não avalia imagens de fundo em CSS, nem a qualidade do texto alternativo, nem leitor de tela). Presença em IA: **não testada** em todos.

---

### SUL

#### CMP-S-008 — Dr. Carlos Batanero (Vila Mariana)

- **Por que é relevante:** consultório individual, atendimento particular para adultos, foco em implantes e reabilitação; é o perfil mais próximo da proposta da Dra. Ana em ofertas de implante e avaliação.
- **Posicionamento:** profissional único, particular, com hora marcada; discurso de diagnóstico antes do tratamento.
- **Páginas comerciais:** página única (home longa) com seções de tratamentos; sem páginas separadas por serviço detectadas.
- **Profundidade de conteúdo:** ~1.000 palavras na home; sem blog; sem FAQ identificado como seção (há bloco "antes de agendar"). Classificação: baixo a médio.
- **SEO on-page:** title com nome do profissional + implantes e reabilitação oral; description cita Vila Mariana e lista implantes, próteses, facetas, lentes e clareamento; H1 genérico sobre implantes e estética.
- **Dados estruturados:** JSON-LD Dentist, OfferCatalog/Offer/Service, Person, ContactPoint, endereço e Place — o mais completo do grupo em catálogo de serviços.
- **Sinais locais:** endereço no rodapé e na página (Rua Vergueiro, 1855), referência a estações Paraíso e Ana Rosa, link de mapa.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp e telefone fixo clicáveis, formulário presente; sem agendamento online identificado.
- **Acessibilidade rápida:** lang="pt-BR"; 4 de 4 imagens com alt (poucas imagens). Limite: sem teste de contraste ou teclado.
- **Pontos de atenção éticos:** usa linguagem de "melhor período" em contexto de agenda, sem promessa de resultado; nada além disso observado na home.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** sem páginas próprias por tratamento nem conteúdo educativo; há espaço para a Dra. Ana ganhar em profundidade (siso, clareamento, medo de dentista) com texto claro e FAQ.

#### CMP-S-002 — Ej Studio Dental Clinic (Moema)

- **Por que é relevante:** clínica independente em Moema com páginas por tratamento e blog; disputa implante, clareamento, lentes e cirurgia.
- **Posicionamento:** premium/estético, atendimento bilíngue (português e inglês), foco em lentes de contato dental e reabilitação.
- **Páginas comerciais:** páginas dedicadas (lentes de porcelana, implante dentário, clareamento, Invisalign, carga imediata), equipe, blog, contato.
- **Profundidade de conteúdo:** seção "Dicas para cuidar do seu sorriso", blog e páginas locais com sufixo "em Moema". Classificação: alto.
- **SEO on-page:** title "O seu Dentista em Moema"; description cita nota 5,0 e mais de 300 avaliações no Google (afirmação do site); H1 "Dentista em Moema" com promessa de excelência.
- **Dados estruturados:** JSON-LD Dentist, Place, PostalAddress, GeoCoordinates, Organization, WebSite/SearchAction.
- **Sinais locais:** endereço (Av. Iraí, 300), referência ao metrô Eucaliptos e Shopping Ibirapuera, mapa, páginas com "Moema" na URL.
- **Reputação:** nota e volume de avaliações aparecem como texto do site; **não verificado** em fonte independente.
- **UX e conversão:** WhatsApp em destaque, telefone fixo; sem formulário e sem agendamento online identificado.
- **Acessibilidade rápida:** lang="pt-BR"; 9 de 10 imagens com alt.
- **Pontos de atenção éticos:** exibe nota e contagem de avaliações na description e depoimentos de pacientes; vale checar se a divulgação respeita as regras de publicidade do CFO (sem apontar infração).
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** forte em páginas locais de Moema; a Dra. Ana pode competir em Vila Bruna/Freguesia do Ó com conteúdo por tratamento escrito para quem tem medo de dentista, tema pouco explorado aqui.

#### CMP-S-010 — Mundi Clinic (Vila Mariana)

- **Por que é relevante:** mais completo em siso, clareamento e implante no grupo da Vila Mariana, com páginas por serviço.
- **Posicionamento:** clínica multiprofissional com equipe de vários dentistas; implante, ortodontia/Invisalign, lentes, odontopediatria, sedação com óxido nitroso.
- **Páginas comerciais:** implante dental, extração de siso, clareamento, lentes, prótese, canal, odontopediatria, sedação, ortodontia — páginas separadas, várias com "Vila Mariana" na URL.
- **Profundidade de conteúdo:** ~1.100 palavras na home, 11 links de tratamento, FAQ detectado, depoimentos. Classificação: alto.
- **SEO on-page:** title com "Dentista na Vila Mariana" e serviços; description cita implante, ortodontia, Invisalign, lentes e clareamento. H1 não identificado no HTML estático (pode ser gerado por script).
- **Dados estruturados:** JSON-LD Dentist, PostalAddress, WebSite, WebPage, BreadcrumbList e outros do tema.
- **Sinais locais:** endereço no JSON-LD (Rua Estela, 247), bairro no title e nas URLs.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp; sem formulário e sem agendamento online identificado.
- **Acessibilidade rápida:** lang="pt-BR"; 63 de 68 imagens com alt.
- **Pontos de atenção éticos:** usa a palavra "garantindo" em texto institucional, sem promessa de resultado clínico; exibe depoimentos.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** cobertura ampla de serviços; a Dra. Ana pode se diferenciar com linguagem acolhedora para adultos ansiosos e explicação passo a passo do siso.

#### CMP-S-013 — Atelier Bucal (Ipiranga)

- **Por que é relevante:** clínica com mais de 20 anos, blog extenso e páginas de serviço, incluindo cirurgia oral menor e implantes.
- **Posicionamento:** clínica de referência regional, multiespecialidade (reabilitação, estética, Invisalign, odontopediatria).
- **Páginas comerciais:** sobre, equipe, reabilitação oral, estética, implantes, Invisalign, odontopediatria, cirurgia oral menor, ortodontia.
- **Profundidade de conteúdo:** 12 links de blog/conteúdo na home e 14 de serviço; FAQ detectado. Classificação: alto.
- **SEO on-page:** title genérico "Home - Atelier Bucal" e **sem meta description** na página lida; H1 afirma ser "clínica de referência" no Ipiranga.
- **Dados estruturados:** JSON-LD Dentist, PostalAddress, GeoCoordinates, Person e AggregateRating (4.7 com 307 avaliações, valores autodeclarados no marcador).
- **Sinais locais:** endereço (Rua Bom Pastor, 2100), proximidade ao metrô Sacomã, mapa.
- **Reputação:** apenas o marcador do próprio site; **não verificado**.
- **UX e conversão:** telefone e WhatsApp clicáveis, rastreio de cliques do WhatsApp via script; sem formulário.
- **Acessibilidade rápida:** lang="pt-br"; 8 de 11 imagens com alt.
- **Pontos de atenção éticos:** textos com superlativos ("os melhores sorrisos", "os melhores profissionais", "de referência"); o marcador de avaliação é próprio da clínica. Convém conferir adequação às normas de publicidade do CFO.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** title e description fracos apesar do conteúdo; a Dra. Ana pode ter meta tags precisas por serviço e bairro desde o início.

#### CMP-S-005 — PróDentalis Odontologia (Campo Belo)

- **Por que é relevante:** consultório de uma dentista (formada na USP, 30 anos de atuação) com perfil muito próximo ao da Dra. Ana: profissional única, particular, check-up a implante.
- **Posicionamento:** atendimento pessoal e experiente em Campo Belo e Moema; implantes, próteses, Invisalign, clareamento e canal.
- **Páginas comerciais:** /tratamentos/ com subpáginas (implante, prótese, Invisalign, clareamento, lentes), página da profissional, página "dentista em Moema", contato.
- **Profundidade de conteúdo:** ~520 palavras na home, 9 links de tratamento, FAQ com marcação. Classificação: médio.
- **SEO on-page:** title "Dentista no Campo Belo, perto de Moema"; description com endereço, serviços e convite ao WhatsApp; H1 centrado na credencial da profissional.
- **Dados estruturados:** JSON-LD Dentist, PostalAddress, GeoCoordinates, Place, WebSite, FAQPage/Question/Answer, Person — o melhor uso de FAQPage do grupo.
- **Sinais locais:** endereço no title/description e rodapé, mapa (link do Google Maps), página dedicada a Moema. robots, sitemap e llms.txt retornam 200.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp e telefone fixo; sem formulário; texto orienta o que informar na mensagem.
- **Acessibilidade rápida:** lang="pt-BR"; apenas 4 de 12 imagens com alt.
- **Pontos de atenção éticos:** destaca formação e tempo de atuação; nada de preço, "antes e depois" ou promoção na página lida.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** boa base técnica, mas sem blog; a Dra. Ana pode igualar o rigor técnico e ocupar com conteúdo a região Norte, sem cobertura equivalente neste benchmark.

#### CMP-S-001 — Moema Odontologia (Moema)

- **Por que é relevante:** clínica familiar com tradição desde 1983; implantes, cirurgia, siso, clareamento e conteúdo educativo.
- **Posicionamento:** tradição e atendimento humanizado, "conversa antes de qualquer tratamento".
- **Páginas comerciais:** especialidades, implantes dentários, estética dental, clareamento dental, ortodontia, clínica, equipe, contato.
- **Profundidade de conteúdo:** 9 links de tratamento, seção de conteúdo educativo; sem FAQ. Classificação: médio a alto.
- **SEO on-page:** title com "desde 1983"; description cita mais de 40 anos, implantes, cirurgia, reabilitação e clareamento; H1 conversacional.
- **Dados estruturados:** JSON-LD Dentist, LocalBusiness, MedicalBusiness, GeoCoordinates, OpeningHoursSpecification, Person, MedicalProcedure.
- **Sinais locais:** endereço no rodapé e no JSON-LD (Av. Miruna, 301), bairro no title/description, link de mapa.
- **Reputação:** exibe nota 4.9 como texto; **não verificado**.
- **UX e conversão:** WhatsApp com mensagem pré-preenchida, telefone; sem formulário.
- **Acessibilidade rápida:** lang="pt-BR"; 5 de 8 imagens com alt.
- **Pontos de atenção éticos:** o rodapé mostra "CRO-SP 12345" (parece valor de exemplo, não registro real) e fala em "garantia em cada procedimento" e "marcas líderes". Descrevo o fato; convém ao concorrente corrigir, e à Dra. Ana, manter o CRO-SP 177801 sempre visível e correto.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** marcação rica, mas sem FAQ; a Dra. Ana pode somar FAQ e páginas por serviço com respostas diretas.

#### CMP-S-011 — Valnella Odontologia (Vila Mariana)

- **Por que é relevante:** posicionamento explicitamente particular, com páginas de implantes, siso e ATM, e blog.
- **Posicionamento:** atendimento particular, sem convênios, com foco em clareza e processo.
- **Páginas comerciais:** serviços (implantes, siso, ortognática, ATM/DTM, porcelana, ortodontia), sobre, blogs.
- **Profundidade de conteúdo:** 4 links de blog e 5 de serviço; seções sobre como funciona o atendimento particular e "antes da primeira visita". Classificação: médio a alto.
- **SEO on-page:** title curto (marca + bairro); description genérica sobre saúde e estética; H1 amplo.
- **Dados estruturados:** JSON-LD Dentist e PostalAddress apenas.
- **Sinais locais:** endereço (Rua Afonso Celso, 1001), bairro no title, rodapé.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp com mensagem para "avaliação particular"; telefone no JSON-LD; sem formulário.
- **Acessibilidade rápida:** lang="pt-BR"; só 12 de 39 imagens com alt.
- **Pontos de atenção éticos:** exibe depoimentos em seção própria; sem preço ou promoção na página lida.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** boa explicação de como é o atendimento particular; a Dra. Ana pode ser ainda mais transparente sobre etapas, prazos e formas de pagamento, sem divulgar valores se o CFO assim recomendar.

#### CMP-S-009 — Dr. Lucas Datti Odontologia (Vila Mariana)

- **Por que é relevante:** consultório individual com implantodontia, endodontia (microscópio) e cirurgia oral; página de serviços e conteúdo.
- **Posicionamento:** especialista com formação na USP, estrutura em centro de escritórios, acolhimento para ansiedade.
- **Páginas comerciais:** sobre o dr., estrutura, serviços (canal, implante, cirurgia oral, periodontia, estética dental).
- **Profundidade de conteúdo:** 13 links de serviço, 4 de conteúdo; seção "odontologia explicada com clareza". Classificação: alto.
- **SEO on-page:** title com nome e especialidades; description lista implantes, canal com microscópio e lentes; H1 com nome e especialidades.
- **Dados estruturados:** JSON-LD Dentist, MedicalBusiness, GeoCoordinates, LocationFeatureSpecification, MedicalProcedure.
- **Sinais locais:** endereço (Rua Vergueiro, 3558), mapa, seção "fácil de chegar".
- **Reputação:** não verificado; o site mostra depoimentos.
- **UX e conversão:** WhatsApp com mensagem pronta; sem formulário.
- **Acessibilidade rápida:** lang="pt-BR"; 15 de 15 imagens com alt.
- **Pontos de atenção éticos:** nada além de depoimentos.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** foco em especialidades; a Dra. Ana, como clínica geral com cirurgia oral, pode ocupar a porta de entrada (avaliação, limpeza, prevenção) com mais clareza.

#### CMP-S-031 — Cidade Dutra Odontologia e Estética (Cidade Dutra)

- **Por que é relevante:** consultório de uma dentista em bairro periférico do Sul com conteúdo longo, FAQ e páginas por tratamento; mostra o padrão de uma clínica de bairro bem estruturada.
- **Posicionamento:** dentista de bairro com implantes de carga imediata, facetas e atendimento aos sábados.
- **Páginas comerciais:** dentista-cidade-dutra, implantes-carga-imediata, facetas-e-estetica, tratamentos, contato.
- **Profundidade de conteúdo:** ~1.900 palavras na home, seção "dúvidas frequentes"; sem blog. Classificação: médio.
- **SEO on-page:** title e H1 com "Dentista na Cidade Dutra, Interlagos e região"; description faz pergunta ao usuário e cita implantes e lentes.
- **Dados estruturados:** JSON-LD Organization, WebSite, WebPage, Person (sem Dentist/LocalBusiness).
- **Sinais locais:** endereço, mapa, menção a Interlagos, Grajaú e Socorro.
- **Reputação:** não verificado; há depoimentos no site.
- **UX e conversão:** WhatsApp/telefone único, horários, agendamento aos sábados.
- **Acessibilidade rápida:** lang="pt-BR"; 68 de 83 imagens com alt.
- **Pontos de atenção éticos:** o site reproduz depoimento com superlativo ("a melhor clínica") e fala em "referência"; apenas registro do fato.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** sem marcação Dentist e sem blog; a Dra. Ana pode capturar buscas locais com Dentist/LocalBusiness e páginas por bairro atendido.

---

### LESTE

#### CMP-L-016 — Clínica Mariela Baltazar (Tatuapé)

- **Por que é relevante:** o posicionamento mais parecido com o da Dra. Ana na Zona Leste: atendimento exclusivamente particular, páginas por tratamento e siso.
- **Posicionamento:** clínica particular de alto padrão, sem convênios; implantes, Invisalign, endodontia com microscópio, periodontia.
- **Páginas comerciais:** /servicos, urgência odontológica, implantes, Invisalign, facetas, clareamento, prótese, canal, informações, contato. A página lida é a de serviços.
- **Profundidade de conteúdo:** 14 links de tratamento; sem blog; sem FAQ. Classificação: médio.
- **SEO on-page:** title "Serviços Odontológicos no Tatuapé | …"; description lista serviços e declara clínica particular; H1 igual ao title.
- **Dados estruturados:** JSON-LD WebSite/SearchAction, MedicalOrganization e LocalBusiness (e filhos).
- **Sinais locais:** endereço (Rua Bom Sucesso, 220), metrô e shopping como referência; a description cita outros bairros atendidos.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp com mensagem e formulário; botão para avaliar no Google.
- **Acessibilidade rápida:** lang="pt-BR"; 2 de 2 imagens com alt (poucas imagens no HTML estático).
- **Pontos de atenção éticos:** nada notado na página lida.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** sem blog nem FAQ; a Dra. Ana pode superar em conteúdo explicativo para quem hesita (siso, medo, orçamento) com tom acolhedor.

#### CMP-L-020 — Gouveia Odontologia (Itaim Paulista)

- **Por que é relevante:** clínica de unidade local forte no extremo leste, com FAQ e formulário; mostra demanda por implante e Invisalign fora do eixo central.
- **Posicionamento:** implantes, alinhadores, próteses e canal "sem dor", atendimento em duas unidades (Itaim Paulista e Guarulhos; só a primeira é de São Paulo capital).
- **Páginas comerciais:** unidades (Itaim Paulista, Guarulhos), conteúdo concentrado na home longa.
- **Profundidade de conteúdo:** ~1.400 palavras, FAQ com perguntas sobre convênios e tratamentos; sem blog. Classificação: médio.
- **SEO on-page:** title e H1 com "Dentista no Itaim Paulista e Guarulhos"; H1 usa "Sua melhor opção".
- **Dados estruturados:** JSON-LD MedicalOrganization, Dentist, MedicalBusiness, LocalBusiness.
- **Sinais locais:** endereços das duas unidades, páginas por unidade.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp, telefone fixo e formulário; menção a parcelamento.
- **Acessibilidade rápida:** lang="pt-BR"; 8 de 8 imagens com alt.
- **Pontos de atenção éticos:** termos "melhor opção" e "referência" no H1/H2; atendimento sem dor como promessa de conforto. Só registro.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** boa base de unidade; a Dra. Ana pode ganhar autoridade com explicações claras e individualizadas, sem prometer ausência de dor.

#### CMP-L-001 — OdontoGama (Vila Matilde)

- **Por que é relevante:** maior volume de conteúdo da Zona Leste neste lote, incluindo artigos sobre siso, implante e cirurgia bucomaxilofacial.
- **Posicionamento:** implantes, próteses, casos complexos e cirurgias, perto do metrô Vila Matilde e Penha.
- **Páginas comerciais:** especialidades, profissionais, contato, como chegar, blog com artigos (siso perto do nervo, quando procurar o buco, implante que não integrou).
- **Profundidade de conteúdo:** ~2.400 palavras na home, blog ativo com temas de dúvida real. Classificação: alto.
- **SEO on-page:** title "Dentista Perto de Você em São Paulo | Implante Dentário SP" e description em lista de palavras-chave; H1 sobre casos complexos.
- **Dados estruturados:** JSON-LD Dentist, Place, PostalAddress, GeoCoordinates, Organization.
- **Sinais locais:** endereço (Rua Frei Mont'Alverne, 383), metrôs de referência, mapa, artigos sobre como escolher dentista na região.
- **Reputação:** não verificado; há depoimento em texto.
- **UX e conversão:** WhatsApp e telefone; sem formulário.
- **Acessibilidade rápida:** lang="pt-BR"; 74 de 76 imagens com alt.
- **Pontos de atenção éticos:** o conteúdo usa "melhor clínica", "garantia" e títulos de artigos comparativos; description lembra lista de palavras-chave. Sem acusação, apenas registro.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** é o concorrente mais forte em artigos de siso; a Dra. Ana pode produzir conteúdo de siso com linguagem simples, passo a passo do pós-operatório e quando procurar atendimento.

#### CMP-L-002 — Yokota & Xavier Odontologia (Vila Matilde)

- **Por que é relevante:** clínica com especialistas, páginas de tratamento para a Zona Leste e conteúdo sobre siso com cirurgia buco-maxilo.
- **Posicionamento:** atendimento humanizado, foco em pacientes com medo, canal, implantes, siso incluso.
- **Páginas comerciais:** tratamentos, dentistas por bairro da Zona Leste, buco-maxilo/siso, prêmios, trabalhos.
- **Profundidade de conteúdo:** ~3.700 palavras (página muito longa), 16 links de conteúdo; FAQ detectado. Classificação: alto.
- **SEO on-page:** title extenso (com erro de digitação "São Pasulo" no HTML) e description longa com vários serviços; H1 não identificado no HTML estático.
- **Dados estruturados:** nenhum JSON-LD na página lida.
- **Sinais locais:** endereço (Av. Waldemar Carlos Pereira, 179), lista de bairros (Vila Matilde, Tatuapé, Carrão, Penha, Itaquera).
- **Reputação:** não verificado; há depoimento citado e seção "Premiações e homenagens", não verificados.
- **UX e conversão:** WhatsApp e telefone; sem formulário.
- **Acessibilidade rápida:** lang="pt" (sem região); 22 de 22 imagens com alt.
- **Pontos de atenção éticos:** divulga prêmios e depoimentos longos; recomenda-se checar adequação às regras de publicidade.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** página única muito longa e sem marcação estruturada; a Dra. Ana pode separar por tratamento, com FAQ e dados estruturados corretos.

#### CMP-L-017 — Studio Orale (Tatuapé / Anália Franco)

- **Por que é relevante:** consultório de uma dentista, bairro nobre da Zona Leste, tom de atendimento próximo.
- **Posicionamento:** tratamentos individualizados e planejados; clareamento, facetas, implantes, ortodontia, harmonização.
- **Páginas comerciais:** clareamento, facetas, implantes, ortodontia, preenchimento facial, magic wire, laserterapia, convênios, equipe.
- **Profundidade de conteúdo:** ~500 palavras na home, 8 links de tratamento; sem blog nem FAQ. Classificação: médio.
- **SEO on-page:** title "Dentista no Tatuapé | Studio Orale"; description cita Tatuapé e Anália Franco; H1 emocional sem termo de serviço.
- **Dados estruturados:** JSON-LD Dentist, PostalAddress, Place, WebSite, WebPage.
- **Sinais locais:** endereço (Rua Emília Marengo, 868), bairros no title/description, robots/sitemap/llms.txt 200.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp com mensagem; menu com página "Convênios" (conteúdo não verificado).
- **Acessibilidade rápida:** lang="pt-BR"; 6 de 6 imagens com alt.
- **Pontos de atenção éticos:** nada de preço, "antes e depois" ou promoção na home.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** não oferece cirurgia/siso identificada; a Dra. Ana pode destacar a cirurgia oral e o atendimento a quem tem medo.

#### CMP-L-007 — Affonso Odontologia (Itaquera)

- **Por que é relevante:** consultório individual (Dr. Diego Affonso) com marcação Dentist e páginas de segunda opinião e implante em Itaquera.
- **Posicionamento:** especialista local com todas as especialidades, implantes, lentes e ortodontia.
- **Páginas comerciais:** home longa, página de segunda opinião de implante, página implante-dentário-itaquera.
- **Profundidade de conteúdo:** ~1.300 palavras, depoimentos e etapas; sem blog. Classificação: médio.
- **SEO on-page:** title "Dentista em Itaquera (SP) | Implantes e Estética"; description cita implantes, estética, lentes, ortodontia; H1 emocional.
- **Dados estruturados:** JSON-LD Dentist, PostalAddress, Place, OpeningHoursSpecification, Person.
- **Sinais locais:** endereço (Rua Sabbado D'Angelo, 1980), mapa, seção "fácil de chegar".
- **Reputação:** não verificado; depoimento com superlativo no site.
- **UX e conversão:** WhatsApp e telefone; parcelamento mencionado.
- **Acessibilidade rápida:** lang="pt-BR"; 18 de 18 imagens com alt.
- **Pontos de atenção éticos:** depoimento fala em "o melhor dentista da zona leste"; reprodução de depoimento com superlativo merece checagem pelas regras do CFO.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** só 3 links de tratamento; a Dra. Ana pode oferecer uma árvore de páginas mais clara para cada serviço.

#### CMP-L-013 — Puro Riso Clínica Odontológica (Vila Formosa)

- **Por que é relevante:** clínica de bairro com página de cirurgia oral, clareamento e implantes, blog e formulário.
- **Posicionamento:** clínica geral e especializada, bairro da Vila Formosa.
- **Páginas comerciais:** dentística, clareamento, periodontia, aparelho, endodontia, odontopediatria, prótese, implantes, cirurgia oral, blog, contato.
- **Profundidade de conteúdo:** página lida tem pouco texto (~110 palavras) mas 8 links para páginas de serviço. Classificação: médio.
- **SEO on-page:** title "Tratamentos | Vila Formosa | Puro Riso…"; description cita Zona Leste.
- **Dados estruturados:** nenhum JSON-LD na página lida.
- **Sinais locais:** endereço no rodapé (Rua Cristóvão Girão, 129), bairro no title, robots/sitemap/llms.txt 200.
- **Reputação:** não verificado.
- **UX e conversão:** telefone, WhatsApp e formulário.
- **Acessibilidade rápida:** lang="pt"; 12 de 15 imagens com alt.
- **Pontos de atenção éticos:** nada notado na página lida.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** sem marcação estruturada e com texto curto; espaço para conteúdo explicativo e dados estruturados.

#### CMP-L-012 — Clínica Atena (Vila Prudente)

- **Por que é relevante:** modelo com convênios e agendamento online, contrastante com o atendimento particular; útil para entender a oferta mista na Zona Leste.
- **Posicionamento:** odontologia para a família, lentes de resina, odontopediatria inclusive TEA, atende convênios.
- **Páginas comerciais:** sobre, tratamentos, lentes de resina, odontopediatria, clareamento, implantes, ortodontia, canal, limpeza/periodontia, agendamento.
- **Profundidade de conteúdo:** ~1.100 palavras, 13 links de tratamento, FAQ; sem blog. Classificação: médio a alto.
- **SEO on-page:** title "Clínica Atena - Odontologia e Estética | Dentista na Vila Prudente - SP"; description lista serviços e convênios; H1 com bairro.
- **Dados estruturados:** JSON-LD Dentist, MedicalClinic, WebSite, PostalAddress, GeoCoordinates.
- **Sinais locais:** endereço (Rua Ettore Ximenes, 67-69), mapa, bairro no title e no H1.
- **Reputação:** não verificado.
- **UX e conversão:** WhatsApp, agendamento online com seleção de convênio.
- **Acessibilidade rápida:** lang="pt-BR"; 19 de 19 imagens com alt.
- **Pontos de atenção éticos:** "referência em dentista infantil" é termo comparativo.
- **Presença em IA:** não testada.
- **Lacuna/oportunidade:** foco em convênio e família; a Dra. Ana, no particular, pode se diferenciar por atenção individual e transparência de planejamento, sem competir por convênio.

---

### Limitações

- Os dados vêm só de uma leitura do HTML estático de cada site. Conteúdo gerado por JavaScript, páginas internas, formulários e imagens não foram analisados.
- Nota e número de avaliações do Google não foram acessados; rating = unknown em todos. Notas citadas nas seções vêm de texto do próprio site (autodeclaradas) e não foram verificadas.
- Presença em IA (ChatGPT, Gemini, AI Overviews etc.) não foi testada.
- A descoberta de candidatos foi por WebSearch; diretórios (Doctoralia, listas) só serviram para achar nomes e não são fonte de nenhum dado do CSV. Endereço, telefone e serviços vêm do site da própria clínica.
- `organic_pages` é uma aproximação por contagem de links internos distintos na página lida; o conteúdo do sitemap.xml não foi lido (só o status HTTP foi coletado), para respeitar o limite de uma requisição por URL.
- Em redes e franquias, só unidades com endereço visto na página da própria rede entram. Status de robots/sitemap/llms.txt refere-se ao domínio da rede quando indicado.
- Mapeamento para distritos oficiais: por bairro, com segurança "média" quando o bairro popular não coincide com o nome do distrito (por exemplo Vila Nova Conceição, Jardim Anália Franco, Vila Guilhermina, Praça da Árvore, Vila Clementino). Um registro (Sapopemba/Jardim Planalto) ficou com district=unknown.
- Candidatos descartados por defeito do site na hora da leitura: um com página de defacement (conteúdo "hacked"), um com página 404 e um com site em manutenção; não foram incluídos nem descritos.
- Zonas Sul e Leste foram usadas como benchmark orgânico e comercial; não representam concorrência de proximidade da Dra. Ana.
- Distritos sem registro verificado: Sul — Pedreira, Cursino, Socorro, Campo Grande, Marsilac, Parelheiros; Leste — Cidade Tiradentes, Ermelino Matarazzo, Ponte Rasa, Guaianases, Lajeado, Vila Curuçá, Cidade Líder, José Bonifácio, Parque do Carmo, Água Rasa, Belém, Brás, Pari, Cangaíba, Vila Jacuí, Jardim Helena, Iguatemi, São Rafael, Sapopemba (apenas um registro com district=unknown).

### Distribuição (zona × tipo de negócio × confiança)

| Zona            | Tipo de negócio          | Confiança | Registros |
| --------------- | ------------------------ | --------- | --------- |
| Leste           | clinica_independente     | alta      | 14        |
| Leste           | clinica_independente     | media     | 3         |
| Leste           | consultorio_profissional | alta      | 2         |
| Leste           | consultorio_profissional | media     | 1         |
| Leste           | franquia_unidade         | alta      | 6         |
| Leste           | franquia_unidade         | media     | 1         |
| Leste           | rede_unidade             | media     | 1         |
| Sul             | clinica_independente     | alta      | 14        |
| Sul             | clinica_independente     | media     | 1         |
| Sul             | consultorio_profissional | alta      | 9         |
| Sul             | franquia_unidade         | alta      | 3         |
| Sul             | franquia_unidade         | media     | 2         |
| Sul             | rede_unidade             | alta      | 5         |
| Sul             | rede_unidade             | media     | 1         |
| **Total Sul**   |                          |           | 35        |
| **Total Leste** |                          |           | 28        |
