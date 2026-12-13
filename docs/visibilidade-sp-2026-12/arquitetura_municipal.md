# Escopo municipal: a cidade inteira sem páginas de porta (seção 25)

Data: 12/12/2026 · Base: `distritos_sp.csv` (96 distritos, 32 subprefeituras, 5 regiões da tabela oficial SMUL/Geoinfo 2023)

**Fato confirmado pela equipe em 12/12/2026:** a Dra. Ana trabalha fixo no consultório da Vila Bruna, Zona Norte, e atende pacientes de qualquer região de São Paulo. Não há outra unidade nem atendimento em outro endereço. No código, o fato está em `alcance` (`src/lib/site-config.ts`). Ele já aparece no site, na seção de localização da home e no "Como chegar" de `/contato`, no `llms.txt` ("Alcance") e no JSON-LD (`areaServed` com a cidade de São Paulo, ao lado do entorno do consultório).

## 1. Três mercados que não se misturam

| Mercado                  | Quem é                                                                   | Onde a Dra. Ana compete                                            | O que medir                                   |
| ------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------ | --------------------------------------------- |
| Proximidade física       | Quem chega com facilidade à R. Rio Verde, 1029 (distrito Freguesia do Ó) | Google Maps e Local Pack, orgânico local                           | Local Pack por ponto de busca, rotas pedidas  |
| Busca orgânica municipal | Quem, em qualquer região, busca um tratamento e aceita se deslocar       | Orgânico por tratamento e dúvida; respostas de IA por assunto      | Impressões e cliques sem marca por tratamento |
| Marca e reputação        | Quem já procura a Dra. Ana pelo nome, pelo CRO ou pelo site              | Painel de conhecimento, perfis oficiais, respostas de IA sobre ela | Precisão da entidade, erros factuais          |

Limite: distância pesa no ranking local. Não há como prometer o Local Pack em Itaquera ou no Grajaú. Nas regiões distantes a disputa é orgânica e por assunto.

## 2. Regiões e prioridade de planejamento

Regiões pela subprefeitura (tabela oficial): Centro 8 distritos, Norte 18, Sul 22, Leste 33, Oeste 15. Dois casos contrariam a intuição. Brás fica na subprefeitura da Mooca, logo na Leste; o briefing o citava no Centro. Moema fica na subprefeitura da Vila Mariana, logo na Sul.

Prioridade (hipótese de planejamento por proximidade administrativa, **não** é tempo de deslocamento medido):

- **P1:** Freguesia/Brasilândia (o distrito do consultório), Casa Verde/Cachoeirinha e Pirituba.
- **P2:** demais distritos da Norte e a Lapa, na Oeste perto do Tietê.
- **P3:** todos os outros; disputa orgânica municipal por tratamento e por marca.

Tempo de deslocamento e população por distrito ficaram `não medido` / `unknown` em `distritos_sp.csv`, com o método de medição descrito. Nada foi estimado.

## 3. Decisão de arquitetura por oportunidade (25.3)

| Opção                                     | Decisão                                                                                                                            | Por quê                                                                                                               |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| (a) Seção útil numa página municipal      | **Sim, uma página**: rascunho `conteudos_gerados/rascunho_pacientes_de_toda_sao_paulo.md`, aguardando aprovação e trajetos medidos | Responde a quem mora longe com a verdade: há um consultório, na Vila Bruna, e o paciente decide se o trajeto compensa |
| (b) FAQ geográfica em página existente    | **Sim** para os distritos P1 (contato e primeira consulta), em rascunho no banco de FAQ                                            | Intenção real de proximidade                                                                                          |
| (c) Conteúdo editorial sobre deslocamento | **Só depois** de trajetos medidos (transporte e carro, dia útil, 8 h e 18 h)                                                       | Hoje não há fato verificado sobre linhas, estações, estacionamento ou acessibilidade física                           |
| (d) Página por distrito ou por região     | **Não**                                                                                                                            | Sem informação própria por distrito, seriam páginas de porta (doorway) que só trocam o nome do bairro                 |

As 150 rotas novas (`/duvidas/<slug>`) são por **assunto**, não por bairro. Nenhuma pergunta geográfica nem de marca vira página própria.

## 4. Como cada região é atendida pelo conteúdo

- **Todas:** páginas de tratamento e de dúvidas, que respondem bem a buscas sem bairro ("clareamento dental sensibilidade") e podem ser citadas por IAs para pessoas de qualquer região.
- **Norte (P1/P2):** endereço, Como chegar, FAQ de proximidade, Perfil da Empresa no Google (quando elegível).
- **Sul, Leste, Oeste e Centro:** página municipal (rascunho) com a mensagem honesta de um único consultório. No benchmark, perguntas de urgência nessas regiões têm como resposta correta indicar atendimento mais perto (elegibilidade "não pertinente").

## 5. O que não fazer

- Escrever "temos unidade em…", "atendemos em Moema" ou qualquer frase que sugira presença física fora da Vila Bruna.
- Usar o endereço de outra clínica como filial.
- Repetir nome de bairro em títulos e parágrafos para "pegar" buscas locais.
- Criar páginas por distrito em escala, mesmo com texto diferente gerado por IA.
