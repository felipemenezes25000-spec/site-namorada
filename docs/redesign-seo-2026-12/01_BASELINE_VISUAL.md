# 01 Baseline visual e UX da versão no ar

Data da medição: 11/12/2026. Alvo: https://www.draanabeatrizodonto.com.br (main 5623b1a). Navegador: Chromium headless (Playwright), contexto limpo, sem consentimento de cookies salvo (aviso aberto), conexão sem estrangulamento. Uma requisição por vez. Nenhum formulário enviado, nenhum clique em WhatsApp ou telefone.

Convenção: **[medido]** = valor lido no navegador; **[observado]** = visto em screenshot; **[hipótese]** = interpretação ainda não verificada. Tudo que não foi medido está marcado "não medido".

Screenshots: `C:\Users\Felipe\Downloads\site-namorada\_arquivo\redesign-2026-12\baseline\` (pasta ignorada pelo Git). Primeira dobra: `<rota>-390.png` e `<rota>-1440.png` (rotas: home, tratamentos, avaliacao, implante, clareamento, primeira-consulta, contato, agendamento, sobre, medo, urgencia, valores, termos, 404). Home: `home-320`, `-360`, `-430`, `-768`, `-1280`, `-1920`. Página inteira: `home-390-full.png`, `home-1440-full.png`. Estados: `home-390-menu-aberto.png`, `home-390-rolagem-cookie-aberto.png`, `home-390-rolagem-cookie-fechado.png`. Nenhuma imagem contém dado pessoal (formulário de /agendamento está vazio).

Limites desta medição: (1) o aviso de cookies fica aberto em todas as primeiras dobras (estado de quem chega sem decisão); (2) nos screenshots de página inteira as imagens com `loading="lazy"` e o aviso fixo aparecem fora do lugar (a foto de "A doutora" sai como arco vazio); não representam o que o visitante vê; (3) o Chromium usado tem barra de rolagem clássica de 11 px, por isso `scrollWidth` e `clientWidth` valem largura menos 11; o teste de overflow usa `scrollWidth > clientWidth`; (4) sem Lighthouse, sem LCP, sem leitor de tela real: não medido; (5) o `nav.abar` (barra fixa) devolveu snapshot de acessibilidade vazio no topo da página (provavelmente recolhida por `data-hide-floating`): nome acessível dos botões da barra lido só pelo DOM.

## 1. Tabela rotas x larguras x problemas

Altura = `scrollHeight` em px [medido] com aviso de cookies aberto. Overflow = `scrollWidth > clientWidth`. "WA na tela" = links `wa.me` visíveis dentro da primeira dobra (a 390 inclui a barra fixa quando ela está aberta; com o aviso aberto a barra fica abaixo da dobra).

| Rota                                  | 390x844 altura | 1440x900 altura | Overflow 320 / 390 / 1440 | WA na dobra 390 / 1440 | Problemas observados                                                                                                                                     |
| ------------------------------------- | -------------- | --------------- | ------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                   | 8.208          | 11.388          | não / não / não           | 1 / 2                  | H1 de 46 px com foto cortada pelo aviso a 390; seção "Tratamentos" com H2 pequeno e pergunta em H3 (inversão); 5 CTAs de WhatsApp no corpo; ver P1       |
| `/tratamentos`                        | 5.409          | 5.112           | não / não / não           | 1 / 2                  | "08" dourado gigante ocupa meia dobra a 1440 sem informação nova; H1 de 5 linhas a 1440                                                                  |
| `/tratamentos/avaliacao-odontologica` | 5.759          | 5.629           | não / não / não           | 1 / 2                  | H1 contém o rótulo "Tratamento · Vila Bruna." junto ao título (texto do H1 medido: "Tratamento · Vila Bruna. Avaliação odontológica")                    |
| `/tratamentos/implante`               | 6.532          | 7.748           | não / não / não           | 1 / 2                  | idem; dois botões grandes empilhados (WhatsApp + formulário) tomam a dobra a 390                                                                         |
| `/tratamentos/clareamento-dental`     | 6.312          | 6.458           | não / não / não           | 1 / 2                  | idem                                                                                                                                                     |
| `/primeira-consulta`                  | 5.885          | 5.282           | não / não / não           | 1 / 2                  | sem problema visual grave; repete ritmo da home                                                                                                          |
| `/contato`                            | 3.901          | 3.879           | não / não / não           | 1 / 2                  | H1 mais longo da base (68 caracteres) com eyebrow dentro do H1; a 1440 dois WhatsApp com rótulos diferentes na dobra                                     |
| `/agendamento`                        | 3.468          | 2.742           | não / não / não           | 0 / 2                  | a 390 o campo "Nome completo" e "WhatsApp" aparecem, mas o aviso cobre o 3º campo ("Tratamento de interesse"); página mais curta e mais objetiva do site |
| `/sobre`                              | 6.569          | 5.984           | não / não / não           | 0 / 2                  | foto 600x800 ampliada fica mole a 1440 [observado]; fundo de clínica desfocado; H1 longo (a 1440 com 68 px)                                              |
| `/medo-de-dentista`                   | 7.638          | 6.887           | não / não / não           | 1 / 2                  | ícone de círculos concêntricos com monograma decorativo ocupa o topo a 390                                                                               |
| `/urgencia-odontologica`              | 7.368          | 6.026           | não / não / não           | 1 / 2                  | funciona bem: aviso de emergência (192/SAMU) antes do CTA; botão "Falar agora" e "Ligar" ficam sob o aviso de cookies                                    |
| `/valores`                            | 5.742          | 5.645           | não / não / não           | 1 / 2                  | sem problema visual grave                                                                                                                                |
| `/termos-de-uso`                      | 5.123          | 4.481           | não / não / não           | 0 / 1                  | texto jurídico corrido; sem barra de ação (correto)                                                                                                      |
| URL inexistente (404, status 404)     | 1.734          | 1.869           | não / não / não           | 1 / 2                  | "404" em Bodoni gigante com hairlines quase invisíveis [observado]; ilustração AB + mandíbula; 6 botões na dobra a 390                                   |

Home por largura [medido]: 320 → 8.772 px (aviso 127 px); 360 → 8.425; 390 → 8.208; 430 → 8.011; 768 → 11.122; 1280 → 11.277; 1440 → 11.388; 1920 → 11.393. Nenhuma largura tem overflow horizontal. Em 320 o aviso ocupa 127 px de 640 (19,8%); a 360 e 390, 107 px.

Overflow a 320: as 14 rotas medidas (as 13 pedidas e o 404) passam (`scrollWidth` = `clientWidth` = 309). A 390 e 1440: sem overflow em nenhuma. Elementos que ultrapassam a largura: nenhum.

## 2. Medições

**Altura total a 390** (aviso aberto): home 8.208 (DESIGN.md registra 8.261; diferença de 53 px dentro da variação do aviso e do carregamento); maior página interna: urgência 7.368 e medo 7.638; menor: 404 (1.734) e agendamento (3.468). Meta do DESIGN.md (0.1, item 11): home até 9.300 e tratamento até 7.600; todas as medidas ficam abaixo.

**CTAs de WhatsApp.** Home a 390: 9 links `wa.me` no HTML; 5 no `<main>` visíveis, mais 1 na barra fixa (`nav.abar`), mais cabeçalho, menu e rodapé ocultos até serem abertos. Posições dos 5 do corpo (y em px): 466 (capa), 2.427 (seletor de situações), 5.864 (Como funciona/Localização), 6.197 (FAQ), 7.008 (fecho). A cada ~1.100 px de rolagem há um botão de WhatsApp. Rótulos: "Agendar pelo WhatsApp" (3 vezes) e "Tirar dúvidas no WhatsApp" (2 vezes). Por tela a 390: 1 em quase todas as rotas (0 em /agendamento, /sobre e /termos). A 1440: 2 por dobra (botão do cabeçalho "WhatsApp" + botão da capa "Agendar pelo WhatsApp"); no /contato os dois têm rótulos diferentes ("Tirar dúvidas" e "Agendar").

**Barra fixa inferior** (`nav.abar`): 72 px de altura, botão principal 223x52 px, botões de formulário e telefone 48x52 px [medido]. O texto "Agendar pelo WhatsApp" tem `scrollWidth` 224 px contra `clientWidth` 221 px: o rótulo encosta (3 px de estouro) na borda direita do botão [medido; visto no screenshot `home-390-rolagem-cookie-fechado.png`].

**Aviso de cookies.** Altura 107 px a 360, 390 e 430; 127 px a 320; 72 px de 768 em diante [medido]. Com o aviso aberto, a barra fixa fica recolhida (topo da barra em y=844, fora da tela); com o aviso fechado ("Recusar"), a barra sobe para y=772 e ocupa 72 px [medido]. Os dois nunca disputam a tela: comportamento do DESIGN.md confirmado. Custo: com o aviso aberto, a barra de agendamento do celular não existe e o aviso cobre 12,7% da altura útil de 844 px (107/844); a 320x640 cobre 19,8% (127/640). Depois de "Recusar" a classe `consent-set` entra no `<html>` e o aviso some.

**Menu do celular** (390x844, teclado): botão "Menu" com `aria-expanded=false`, `aria-controls="menu-folha"`, 88x44 px. Enter abre um `<dialog class="sheet">` (nome "Menu de navegação"); o foco vai para "Fechar". Tab percorre WhatsApp, formulário, telefone, 6 links principais e "Medo de dentista"; depois do último link o foco sai para o documento (`BODY`), volta ao próprio `DIALOG`, então ao link da marca e a "Fechar" (o foco passa uma vez pelo documento antes de reciclar; não é armadilha total, mas não é um ciclo fechado). Escape fecha e devolve o foco ao botão "Menu" [medido, confere]. O aviso de cookies fica por baixo do menu (a folha cobre a tela inteira, ver screenshot). Itens: Tratamentos, Primeira consulta, Valores, Sobre, Contato, Urgência (em dourado, com "Dor ou imprevisto") e, separado sob "Para você", "Medo de dentista". Não há link para /agendamento no menu, só o botão "Preencher formulário".

**Duplicidade para leitor de tela.** O nome acessível do link da marca, lido pela árvore de acessibilidade do Chromium, é "Dra. Ana Beatriz Lemos Souza Cirurgiã-dentista , página inicial" a 390 e a 1440, no cabeçalho e na folha do menu. **O sobrenome não se repete no nome acessível**: o DOM tem dois trechos (`.brand-sobrenome` visível só a partir de largura maior e `.brand-sobrenome-sr` para leitor), alternados por `display` (a 1440: visível `inline`, sr `none`; a 390: visível `none`, sr `block`). O `textContent` bruto mostra "Lemos Souza Lemos Souza", o que explica o achado da auditoria anterior, mas é falso positivo para leitor de tela (fato medido; a auditoria anterior se baseava em texto bruto, **[hipótese]**). Resíduos reais: espaço antes da vírgula ("Cirurgiã-dentista , página inicial") e nome longo de 62 caracteres lido em toda página. Outros pontos de landmark: dois `nav` com o mesmo rótulo "Principal" (cabeçalho e folha do menu; só um fica exposto de cada vez), um `nav` "Ações rápidas" (a barra fixa) e rodapé sem `nav` rotulado (os links do rodapé não formam landmark). Skip link "Ir para o conteúdo" existe (`#conteudo`).

**Estrutura de títulos.** Home: H1 + H2 "Tratamentos Sumário" (o H2 tem o texto "Sumário" junto) + H3 "O que traz você aqui hoje?" + H3 "Todos os tratamentos". Nas páginas de tratamento e contato o H1 absorve o eyebrow ("Tratamento · Vila Bruna.", "Contato e endereço do consultório na Vila Bruna.") como parte do texto do título. Fato medido pelo texto dos H1; o efeito para leitor de tela é lido como frase única, **[hipótese]** de que ruído e título longo atrapalhem a navegação por títulos.

**Tipografia medida (home a 390).** Corpo: Hanken Grotesk 17 px, entrelinha 27,2 px, cor #16251d sobre osso #fbf8f1. H1: família "Hifen" (a Bodoni Moda renomeada) 46 px, peso 500, entrelinha 46 px (1,0), texto com preenchimento transparente (`background-clip: text`, gradiente verde para ouro). H2: 36 px. Eyebrow: Bodoni itálica 17,15 px, cor rgb(118,89,30), contraste estimado 6,1:1 sobre osso (cálculo próprio, não medido por ferramenta). Tamanhos de H1: 46 px (home 390), 40 px (internas 390), 33,6 px (contato 390), 35,1 px (sobre 390); 90,72 px (home 1440), 84 px (internas 1440), 68 px (tratamentos e sobre 1440).

**Seções da home** (cor de fundo e altura a 390): capa osso 1.458 px; tratamentos areia 1.028; declaração verde-escuro 366; a doutora osso 991; implante e cirurgia areia 658; como funciona verde 690; localização osso 708; FAQ areia 692; fecho verde-escuro 592. Nove seções, três tons (osso, areia, verde) em alternância regular; duas bandas verdes escuras + uma verde média.

## 3. Avaliação de direção de arte

Base de comparação: manual oficial (verde #22513A, dourado #B69050, fundo #FCFCFC, verde escuro #1B4030, dourado suave #C6A56E, bege #EFE7DA, verde claro #DDE8E1; regra 60/30/10, "dourado como detalhe", tipografia principal Cormorant Garamond ou Playfair Display, secundária sem serifa). O site usa osso #fbf8f1, areia #f3ede0, verde #22513A, verde profundo #0f2a1e e dourado escuro #8a6a28 para numerais (tokens do DESIGN.md).

**O que funciona (preservar).**

1. Capa a 1440: hierarquia limpa (eyebrow itálico dourado, H1 enorme em verde, subtítulo, CTA primário cheio, secundário contornado, telefone como link). Foto de recorte em arco com filete dourado é o elemento mais próprio do site. [observado]
2. Paleta contida: verde profundo + osso + ouro nos fios. O dourado aparece em fios, numerais e itálicos de apoio, não em fundos grandes (bom diante do manual).
3. Menu do celular: grande, legível, ordem clara, itens de 44+ px, botões de ação no topo, endereço no fim. [observado]
4. /urgencia-odontologica: o aviso de emergência (192/SAMU) vem antes do CTA, em bloco com filete lateral; tom correto e sem apelo.
5. /agendamento: curta (3.468 px a 390), formulário com rótulos em itálico, colunas de linha guia; foco em converter. Só pede o essencial.
6. Aviso de cookies sem "dark pattern": Recusar e Aceitar com peso visual igual.
7. Acessibilidade de base: skip link, foco devolvido ao botão Menu, nenhum overflow em 320, texto de 17 px.
8. Barra fixa de 3 ações (WhatsApp, formulário, telefone) com alvos de 48-52 px.

**Pontos concretos de crítica.**

- **Densidade e ritmo.** A home a 390 tem 8.208 px em nove seções, três delas de 650 a 700 px quase sem imagem. Só duas imagens fotográficas em toda a página (capa e "A doutora"); o resto é texto e monograma. O ritmo osso, areia, verde, osso, areia, verde, osso, areia, verde é regular demais: percebe-se o padrão de "bloco, bloco, bloco" sem um momento de ar ou de imagem larga. [observado]
- **Hierarquia invertida em "Tratamentos".** H2 visual grande "Tratamentos" (36 px, display) + "Sumário" e logo abaixo o H3 "O que traz você aqui hoje?" (também display, ~36 px). Dois títulos display seguidos disputam a mesma hierarquia; o H2 é um rótulo, a pergunta é o título. [observado e medido nos headings]
- **Tipografia.** Bodoni Moda em tamanho de manchete tem hairlines muito finos: no "404" a 1440 as hastes finas do 4 viram linhas cinza quase invisíveis; o H1 de 46 px com entrelinha 1,0 é denso no celular. Bodoni é uma serifa de alto contraste de moda/editorial; o manual pede Cormorant Garamond ou Playfair (humanistas, contraste menor). Não é a fonte oficial; o efeito geral é "revista de moda" mais do que "consultório acolhedor". A itálica Bodoni em 14-17 px nos eyebrows e rótulos de formulário (hairlines em corpo pequeno) é o ponto de menor legibilidade [observado]. Gradiente verde para dourado no H1 (texto transparente com `background-clip`) reduz o contraste nas últimas palavras de cada título (ex.: "claro", "Ana", "você"); contraste da ponta dourada não medido por ferramenta.
- **Uso do dourado.** Dourado médio (#76591e) em eyebrows, dourado escuro (#8a6a28) em numerais gigantes, #B69050 em fios, mais o dourado em "Urgência" no menu. O "08" de /tratamentos e o "404" a 1440 ocupam meia dobra só com numeral dourado: ocupam o espaço mais nobre da página com decoração.
- **Recortes de foto.** Capa: recorte de cabelo e ombros sobre fundo liso, bom. /sobre: retrato 600x800 com fundo de clínica desfocado, ampliado a ~490x650 px na tela, aparece suave; não combina com o recorte limpo da capa (duas luzes, dois fundos). A 390 a foto da capa fica quase toda sob o aviso de cookies. Faltam fotos de consultório e de equipamento no fluxo principal (decisão vigente: sem foto nova nem imagem de IA; consultorio-1..3 estão arquivadas).
- **Repetição de CTA.** Home com 5 WhatsApp no corpo + barra fixa; no 390 isso dá um botão a cada ~1.100 px. Os rótulos mudam ("Agendar" e "Tirar dúvidas") sem critério visível para quem rola. Nas internas, dois botões cheios empilhados (WhatsApp + formulário) tomam a dobra a 390; o formulário compete com o canal que mais converte. A identidade (nome + CRO + local) repete em eyebrow, linha de identidade, rodapé e menu.
- **Sensação de "template" ou de "revista".** Revista: numerais gigantes em itálico (01, 02, 08, 404), trilho lateral vertical com losangos e "CRO-SP 177801" girado a 1440, folios em itálico, hairlines duplas no topo das seções. Template: o padrão eyebrow itálico + título display + parágrafo + botão se repete em quase toda seção; o seletor "O que traz você" (A a F, acordeão) e a sequência "01 02 03 04" do Como funciona são formatos padrão. Resultado: forte identidade tipográfica, pouca fotografia e pouca informação prática no alto da página (horário não aparece; consta como pendência do dono em DESIGN.md 0.7).
- **O que esconde o agendamento.** A 390, enquanto o aviso de cookies está aberto, a barra fixa não existe (primeira interação obrigatória: decidir cookies). No menu não há link direto para /agendamento (só "Preencher formulário" como botão). No 1440 o cabeçalho só tem o botão "WhatsApp". Telefone vira link de texto ("Prefere telefone? Ligar..."). O formulário só aparece como segundo botão nas internas.
- **Larguras intermediárias.** De 768 a 1099 px o cabeçalho é o do celular (Menu); a 768 a capa cabe, mas o botão "Ver tratamentos" quebra para baixo do primário e a foto fica menor que o título (ver `home-768.png`). Não há versão tablet pensada, apenas o layout móvel esticado. [observado]

## 4. Achados priorizados

**P1**

- **P1-1. Sem barra de ação enquanto o aviso de cookies está aberto.** Evidência: topo de `nav.abar` em y=844 com o aviso aberto; 107 px do aviso (12,7% da altura a 390; 127 px = 19,8% a 320x640). Nenhum WhatsApp fixo na primeira interação. Ação: desenhar o aviso como faixa compacta de uma linha ou botão de ícone persistente; alternativa: manter o botão primário do WhatsApp visível dentro do aviso. Decisão de produto (consentimento): precisa de aprovação.
- **P1-2. Hierarquia de títulos da home e das internas.** Evidência: H2 "Tratamentos Sumário" seguido do H3 "O que traz você aqui hoje?" em tamanho display; H1 de internas com o eyebrow dentro ("Tratamento · Vila Bruna. Implante dentário"). Ação: eyebrow fora do H1 (elemento `p`/`span` marcado como decorativo), um só título display por seção.
- **P1-3. Tipografia de título distante do manual e frágil em corpo pequeno.** Evidência: Bodoni Moda (alto contraste, hairlines que somem no "404" a 1440 e na itálica de 14-17 px) contra o manual (Cormorant Garamond ou Playfair Display). Ação: testar Cormorant Garamond (ou Playfair) nos títulos e substituir a itálica Bodoni pequena por Hanken itálico ou peso 500; medir o efeito na altura da página antes de decidir. Decisão do diretor (DESIGN.md 0.4 item 9 cita fontes como decisão do diretor): precisa de aprovação.
- **P1-4. Pouca fotografia e ritmo de seções repetitivo.** Evidência: 2 imagens fotográficas em 8.208 px a 390; nove seções em alternância fixa osso/areia/verde. Ação: planejar para o redesenho um momento visual largo (imagem de consultório real, sem IA, conforme 0.1 item 12 só com fotos existentes e aprovadas) e variar a densidade das seções.

**P2**

- **P2-1. Repetição de CTAs de WhatsApp.** Evidência: 5 botões de WhatsApp no corpo da home (y 466, 2.427, 5.864, 6.197, 7.008) mais a barra fixa; rótulos alternando entre "Agendar" e "Tirar dúvidas". Ação: um primário por região (capa, meio, fecho); o resto vira link; manter o vocabulário de DESIGN.md 0.2.
- **P2-2. Botões empilhados nas internas.** Evidência: a 390, WhatsApp cheio e "Preencher formulário" contornado, ambos de 52+ px, ocupam o fim da dobra em /tratamentos/*. Ação: manter o primário e rebaixar o formulário a link, ou usar a barra fixa como único segundo canal.
- **P2-3. Numerais decorativos gigantes sem informação.** Evidência: "08" em /tratamentos a 1440 (meia dobra), "404". Ação: trocar por informação útil (primeira etapa, orçamento) ou imagem.
- **P2-4. /sobre usa retrato com fundo de clínica ampliado.** Evidência: `dra-ana-retrato.jpg` 600x800 exibido a ~490x650 px; luz e fundo diferem da capa. Ação: usar o mesmo recorte limpo ou obter uma foto nova com a dra. (decisão do dono).
- **P2-5. Faixa 768-1099 px sem layout próprio.** Evidência: cabeçalho de celular com Menu a 768; botão "Ver tratamentos" abaixo do primário; foto menor que o título. Ação: definir um breakpoint intermediário para o cabeçalho (nav e WhatsApp visíveis a partir de ~900 px).
- **P2-6. Rótulo da barra fixa encosta na borda.** Evidência: `scrollWidth` 224 px vs `clientWidth` 221 px no botão principal da barra a 390. Ação: reduzir o padding do ícone ou o tamanho da fonte, ou encurtar para "Agendar no WhatsApp"; testar a 320 e com texto ampliado.
- **P2-7. /agendamento sem barra e com aviso cobrindo campos.** Evidência: o aviso cobre o 3º campo a 390x844. Ação: depois de "Recusar" a página é limpa; reduzir o aviso nesta rota ou empurrar o formulário (ver P1-1).

**P3**

- **P3-1. Nome acessível da marca.** Evidência: sem sobrenome duplicado (resolvido), mas com espaço antes da vírgula ("Cirurgiã-dentista , página inicial"). Ação: remover o espaço do texto sr-only ou reordenar; manter o padrão `.brand-sobrenome-sr`.
- **P3-2. Landmarks.** Evidência: dois `nav` "Principal"; rodapé sem `nav`. Ação: rotular a folha do menu de forma distinta ("Menu principal") e envolver os links do rodapé em `nav aria-label="Rodapé"`.
- **P3-3. Foco do menu.** Evidência: depois do último link o foco passa pelo documento antes de voltar ao diálogo. Ação: manter o ciclo dentro do `<dialog>` modal (`showModal`) ou aceitar o comportamento nativo.
- **P3-4. "Medo de dentista" escondido no menu.** Evidência: aparece só em "Para você", em texto pequeno, fora da lista principal; não consta no menu de desktop (6 links). Ação: decidir se entra na navegação principal ou no rodapé apenas.
- **P3-5. Hairlines do 404 e dos numerais grandes.** Evidência: traços quase invisíveis a 1440 em `404-1440.png`. Ação: engrossar (fonte com contraste menor) ou usar peso 500 variável.
- **P3-6. Gradiente verde para dourado no H1.** Evidência: `color: transparent` com `background-clip: text` em H1; palavras finais mais claras. Ação: medir o contraste da ponta do gradiente com ferramenta; se abaixo de 4,5:1 em texto grande (3:1), manter só verde.

**P0:** nenhum achado. Nenhum overflow horizontal em nenhuma das 14 rotas a 320, 390 e 1440; nenhuma quebra funcional medida.

## 5. O que preservar no redesenho

1. Capa em duas colunas com foto em arco e fios dourados; verde profundo + osso + ouro só em fios (alinhado ao manual 60/30/10).
2. Menu do celular em folha cheia, com ações no topo e itens grandes; foco volta ao botão ao fechar com Escape.
3. Estrutura de /urgencia-odontologica (aviso de emergência antes do CTA) e de /agendamento (curto, só o essencial).
4. Aviso de cookies com Recusar e Aceitar iguais; barra fixa que recolhe enquanto o aviso está aberto (nunca duas camadas fixas).
5. Zero overflow a 320 e a 390, texto de 17 px, skip link, alvos de 44 px ou mais.
6. A regra "um botão de WhatsApp por tela" (está em 1 por dobra em quase todas as rotas) e o vocabulário fechado de CTA.
7. A marca como linha de identidade enxuta (Dra. Ana Beatriz, cirurgiã-dentista, CRO-SP) com o monograma AB.
8. Alturas dentro da meta (home 8.208 px a 390 contra o teto de 9.300).

## 6. Não medido

LCP, CLS, peso de página e tempo de carregamento (frente de desempenho); contraste de pixels por ferramenta (axe/Lighthouse); leitor de tela real (NVDA/VoiceOver); comportamento com o aviso de cookies depois de "Aceitar" (não clicado de propósito); acordeões, FAQ aberto e seletor de situações; nome acessível dos botões da barra fixa pela árvore de acessibilidade (snapshot vazio no topo da página); layout a 1280 e 1920 além do screenshot de primeira dobra (`home-1280.png`, `home-1920.png`) e a 430 e 360 além das medidas de altura e overflow.
