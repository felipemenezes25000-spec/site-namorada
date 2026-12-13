# Rascunho: pacientes de todas as regiões de São Paulo

**Fato confirmado pela equipe em 12/12/2026:** a Dra. Ana trabalha fixo no consultório da Vila Bruna (Zona Norte) e atende pacientes de qualquer região de São Paulo. No código, `alcance` em `src/lib/site-config.ts` ("recebe pacientes de todas as regiões da cidade"). Continua não havendo outra unidade nem atendimento em outro endereço. Os **trajetos medidos** (tempo, linhas, estações, estacionamento) continuam pendentes.

- **Título editorial:** Moro em outra região de São Paulo: posso me consultar na Vila Bruna?
- **Title SEO (60 caracteres):** Moro longe da Vila Bruna: vale ir ao dentista na Zona Norte?
- **Meta description:** A Dra. Ana atende pacientes de todas as regiões de São Paulo, no consultório fixo da Vila Bruna. Veja como planejar o trajeto e a primeira consulta.
- **Slug proposto:** `/duvidas/moro-em-outra-regiao-de-sao-paulo`. Rota nova, **não substitui** nenhuma rota existente. **Não criar uma página por bairro ou por zona:** seria página de porta (doorway), e as 55 perguntas geográficas do CSV ficam como FAQ, sem página própria.
- **Intenção de busca:** local e de decisão ("dentista particular para quem mora longe", "atende pacientes de toda a cidade").
- **Público:** quem mora em Norte, Sul, Leste, Oeste ou Centro e quer saber se pode ser atendido e como chegar.
- **Pergunta central:** Quem mora em outra região de São Paulo pode se consultar com a Dra. Ana?
- **Resposta direta:** Sim. A Dra. Ana atende pacientes de todas as regiões de São Paulo, no consultório fixo da Vila Bruna, Zona Norte (R. Rio Verde, 1029, CEP 02934-201). Para ver a rota de onde você está, use Como chegar (/contato#como-chegar).

## Texto completo (rascunho)

### Quem pode ser atendido

Pacientes de qualquer região da cidade. A Dra. Ana trabalha fixo no consultório da Vila Bruna, região da Freguesia do Ó, e não há outra unidade nem atendimento em outro endereço. O atendimento é particular, e a avaliação é presencial.

### Como planejar o caminho

Abra a rota em Como chegar (/contato#como-chegar) e use o seu aplicativo de mapas a partir do ponto de onde você sai. O site **ainda não informa** tempo de trajeto, linhas de ônibus, estações de metrô ou trem, estacionamento nem acessibilidade física (D-10), e nenhum desses dados deve ser inventado. Quando houver trajetos medidos e confirmados, eles entram aqui.

### Para organizar as idas

- **Avaliação:** costuma ser uma ida. O horário é combinado pelo WhatsApp (o site ainda não divulga dias e horários, D-09). O site informa de 40 a 60 minutos, em média (a confirmar, D-01).
- **Tratamentos com retornos:** o número de retornos só é definido depois da avaliação. Cirurgias, por exemplo, têm consulta para acompanhar a cicatrização.
- **Dúvidas antes de ir:** o WhatsApp (11) 93922-2289 serve para tirar dúvidas e agendar, sem compromisso. A orientação por mensagem não substitui o exame.

### Se for urgência

A Dra. Ana atende urgência conforme a agenda, e o WhatsApp não é canal de emergência. Com dor forte ou sinais de alerta, procure o serviço de emergência mais próximo: dificuldade para respirar ou engolir, inchaço que cresce rápido ou trauma com sangramento que não para pedem pronto-socorro ou o 192. Esse é o único caso em que a distância entra na orientação.

### Segunda opinião e plano por etapas

Quem quer só uma segunda opinião pode fazer a avaliação e levar o plano para decidir. O orçamento só sai depois do exame, sem pressão.

## FAQs sugeridas

1. **O consultório atende quem mora em outra região?** Sim, pacientes de todas as regiões de São Paulo, no consultório fixo da Vila Bruna.
2. **Existe outra unidade?** Não. Só o consultório da Vila Bruna.
3. **Quanto tempo leva o trajeto?** O site não informa; use a rota em Como chegar e o seu aplicativo de mapas.
4. **Tem estacionamento?** O site não informa; pergunte pelo WhatsApp.
5. **Existe atendimento por vídeo?** O site não divulga.

## Links internos sugeridos

`/contato#como-chegar`, `/agendamento`, `/primeira-consulta`, `/urgencia-odontologica#quando-procurar`, `/valores#orcamento`.

## Fontes

Repositório: `src/lib/site-config.ts` (endereço, CEP, contatos e `alcance`, confirmado pela equipe em 12/12/2026), `src/components/sections/contato-mapa.tsx`, `src/app/(site)/contato/page.tsx`. Externa: página do SAMU 192 do Ministério da Saúde (https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/samu-192), aberta e conferida em 2026-12-12, para os sinais que pedem pronto-socorro.

## Afirmações que precisam de confirmação

Já confirmado (não é mais pendência): que a Dra. Ana atende pacientes de todas as regiões e trabalha fixo na Vila Bruna, sem outra unidade.

Ainda pendente:

- Trajetos medidos: tempo, linhas, estações e estacionamento (D-10). Não usar números enquanto não houver medição.
- Horário de atendimento (D-09) e duração de 40 a 60 minutos (D-01).
- Que a avaliação é sempre presencial e que não há atendimento por vídeo.
- Tipo de estabelecimento (D-15).
- A referência "travessa da Av. Edgar Facó", usada no mapa, não tem fonte e **não foi usada** aqui.
- Classificação distrito → macrozona (editorial) das perguntas geográficas do CSV.

## Metadados do rascunho

- **Autoria proposta:** rascunho gerado por IA (Claude), não revisado.
- **Revisor exigido:** Dra. Ana (editorial).
- **Data de geração:** 2026-12-12. **Versão:** 2 (atualizada com o fato confirmado em 12/12/2026).
- **Risco clínico:** baixo (a parte de urgência cita sinais de alerta). **Risco publicitário:** médio (risco de página de porta, se multiplicada por região).
- **Status:** NEEDS_FACT_CHECK.
- **Motivo de pendência:** trajetos medidos (D-10), D-09, D-01, D-15 e validação da triagem de urgência (D-07).
