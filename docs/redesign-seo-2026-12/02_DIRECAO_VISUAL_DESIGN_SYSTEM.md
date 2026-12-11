# 02 — Direção visual e design system (redesenho 2026-12)

Branch `redesign-seo-2026-12`. Este documento vale mais que as seções 1 a 9 do `DESIGN.md` onde houver conflito (a seção 0 do DESIGN.md continua valendo para acessibilidade, CTA, consentimento, conteúdo e ética).

## 1. Conceito

**"Consultório autoral: precisão serena."** Uma marca pessoal de saúde, com o rigor da odontologia cirúrgica e o acolhimento de quem explica cada passo. Menos "revista conceitual", mais **clínica autoral contemporânea**: muito respiro, tipografia serifada elegante nos títulos, fotos reais, cartões leves, um único detalhe dourado por bloco.

A direção nasce do **manual de identidade oficial** (`D:\03_Clientes_e_Design\Dra_Ana_Beatriz\manual_identidade_visual_dra_ana_beatriz_lemos_souza.txt`), e não de uma paleta inventada:

- verde #22513A como cor de autoridade, dourado #B69050 só como detalhe, off-white como respiro (proporção 70/20/10);
- títulos em **Cormorant Garamond**, a primeira recomendação do manual (a Bodoni Moda saiu);
- símbolo AB + mandíbula usado como marca d'água (uso previsto no manual, 9.2);
- lockup horizontal no cabeçalho: nome + CRO, como na versão 9.3 do manual.

O que saiu da versão anterior: numerais gigantes decorativos ("07"), trilho de losangos à esquerda, "Fig. 1", "Sumário" e outros fólios de revista, o brilho que atravessava o título, o arco em volta das fotos e do mapa, o seletor de situações com conectores.

## 2. Tokens (fonte: `src/app/globals.css`, `:root`)

| Token                        | Valor              | Papel                                               | Contraste               |
| ---------------------------- | ------------------ | --------------------------------------------------- | ----------------------- |
| `--osso`                     | #FCFBF8            | fundo base (off-white do manual)                    | —                       |
| `--papel`                    | #F6F1E9            | seção alternada (bege claro)                        | —                       |
| `--areia`                    | #EFE7DA            | bege oficial: painéis e fundo de foto               | —                       |
| `--salvia`                   | #E7EFE9            | seção de acolhimento (verde claro)                  | —                       |
| `--salvia-forte`             | #DDE8E1            | verde claro oficial: painel do retrato              | —                       |
| `--verde`                    | #22513A            | títulos, botão primário                             | 8,5:1 sobre osso        |
| `--verde-escuro` / `--noite` | #1B4030            | seções escuras, hover                               | osso sobre ele ≈ 10,7:1 |
| `--tinta`                    | #1C2A23            | texto principal                                     | > 14:1                  |
| `--tinta-2`                  | #4A5A51            | texto secundário                                    | 7,1:1 osso; 6,5:1 papel |
| `--ouro`                     | #B69050            | só fios, filetes, ícones decorativos (nunca texto)  | —                       |
| `--ouro-tinta`               | #7A5C20            | texto dourado sobre claro (linha-chamada, numerais) | 6,0:1 osso              |
| `--ouro-claro`               | #D4B67C            | texto/fio dourado sobre escuro                      | 5,9:1 sobre #1B4030     |
| `--borda`                    | #E3DDD2            | contorno decorativo de cartões                      | decorativo              |
| `--linha`                    | #6F7F74            | contorno que carrega informação (campos)            | ≥ 3:1                   |
| `--r-sm/md/lg`               | 10 / 16 / 24 px    | raios de cartões e figuras                          | —                       |
| `--sombra-suave`             | sombra verde baixa | só no hover de cartões                              | —                       |

Tons de seção (`<Section tone>`): `osso`, `papel`, `salvia` (novo), `noite` (= verde escuro oficial), `verde`. Nunca dois tons iguais seguidos.

## 3. Tipografia

- **Títulos:** Cormorant Garamond 500 (grandes) e 600 (até ~34px), via `next/font`, romano e itálico. Classes: `.t-d1` (H1 da home, 38→68px), `.t-d1i` (H1 interno, 34→58px), `.t-d2` (H2, 30→46px), `.t-d3` (H3, 24→34px, peso 600), `.t-d4` (citação em itálico), `.t-row`.
- **Texto e interface:** Hanken Grotesk (mantida). `.t-lead` 20–24px, `.t-body` 17–19px, `.t-sm` 16px, `.t-cap` 14px (piso).
- **Linha-chamada** (`.t-kicker` e `<Eyebrow>`): sans 500, 13px, caixa alta com espaçamento 0,14em, cor `--accent`, com fio dourado de 24px à esquerda. Só rótulos curtos (até ~6 palavras). É o tratamento que o manual dá ao CRO.
- Numerais de sequência: Cormorant itálica 600 em `--accent`. Dados (telefone, CEP, CRO): Hanken tabular (`.nums`).
- Proibido: serifa abaixo de ~20px em texto corrido, caixa alta em frases longas, texto em gradiente.

## 4. Composição

- Container `.wrap` (até 1480px; `--pad` responsivo). Grades assimétricas 7/5 e 5/7 no desktop; uma coluna no celular.
- Ritmo vertical por seção: `--sec-y`. Separação por cor de fundo e fios finos, não por caixas em tudo.
- **Cartões leves**: fundo branco (`--superficie`), borda 1px `--borda`, raio `--r-md`, sem sombra em repouso; no hover: borda dourada, `--sombra-suave` e `translateY(-2px)` (sem movimento com `prefers-reduced-motion`). Cartão inteiro clicável com um único link.
- **Fotos**: reais, canto `--r-lg`, filete interno dourado translúcido; nunca arco; nunca imagem gerada.
- **Botões**: pílula. Primário verde (WhatsApp); contorno verde; sobre escuro: dourado (`btn-ouro`) e contorno claro. Vocabulário fechado de rótulos (`ui/cta.tsx`).
- Um único detalhe dourado por bloco (fio da linha-chamada, filete da foto ou numeral).

## 5. Componentes novos (até agora)

- `components/home/*`: capa (`HomeHero`), tratamentos (`HomeServicos`), a doutora (`HomeDoutora`), acolhimento (`HomeAcolhimento`), passos (`HomePassos`), localização (`HomeLocal`).
- `components/ui/trust-facts.tsx`: faixa de confiança com 4 fatos verificáveis (CRO, atendimento particular, avaliação individual, bairro).

## 6. Movimento

Transições de 120–400ms em cor, borda, sombra e `transform` dos cartões e botões. Nada começa invisível acima da dobra. `prefers-reduced-motion` desliga tudo (regra global). Sem biblioteca de animação.

## 7. Acessibilidade herdada (não regredir)

Tudo da seção 0.0 do DESIGN.md: texto ampliado a 200% sem rolagem horizontal, foco visível, alvos de 44px, aviso de cookies e barra fixa sem disputa de tela, H1 único, landmarks, `aria-current`, links reais.

Correção feita: o nome acessível do link do logo repetia o sobrenome no HTML ("Lemos Souza" duas vezes, uma visível e uma só para leitor de tela). Agora o sobrenome existe uma vez e, no celular, fica recortado só visualmente.

## 8. Ativos

- Retratos em uso: `public/dra-ana-recorte.webp` (capa) e `public/dra-ana-retrato.jpg` (a doutora, /sobre). Nenhuma foto nova, nenhuma imagem gerada por IA.
- Pendente com a Dra. Ana: confirmar que as duas fotos são as versões aprovadas para o site (o recorte da capa e o retrato natural têm tratamentos de imagem bem diferentes) e enviar fotos reais do consultório, se quiser uma seção com o ambiente. Lista de enquadramentos sugeridos em `09_APROVACOES_E_BLOQUEIOS.md`.
