/**
 * Gera o banco mestre de perguntas do benchmark (Google e IAs) e os modelos de registro:
 *   - ai_benchmark_250.csv        banco mestre (320 perguntas, versão v1)
 *   - google_serp_benchmark.csv   uma linha por consulta, resultados NOT_TESTED até a rodada
 *   - ai_runs.csv                 cabeçalho do registro de execuções (uma linha por execução)
 *   - platform_registry.csv       plataformas de busca/IA e método autorizado
 *
 * A redação das perguntas é fixa na versão v1: mudar uma pergunta exige criar v2 e manter a v1 no
 * histórico (protocolo, seção 28.3 do briefing). Uso: node scripts/visibilidade/benchmark.mjs
 */
import { writeCsv } from "./csv.mjs";

const OUT = "docs/visibilidade-sp-2026-12";
const SITE = "https://www.draanabeatrizodonto.com.br";
const HOJE = "2026-12-12";

// Distritos citados nas perguntas → região oficial (tabela SMUL 2023, ver distritos.mjs).
const REGIAO = {
  "Freguesia do Ó": "Norte",
  Brasilândia: "Norte",
  Pirituba: "Norte",
  Limão: "Norte",
  Cachoeirinha: "Norte",
  "Casa Verde": "Norte",
  Santana: "Norte",
  Tucuruvi: "Norte",
  "Vila Maria": "Norte",
  "São Domingos": "Norte",
  Moema: "Sul",
  "Vila Mariana": "Sul",
  "Santo Amaro": "Sul",
  Jabaquara: "Sul",
  Saúde: "Sul",
  Ipiranga: "Sul",
  "Campo Belo": "Sul",
  "Capão Redondo": "Sul",
  Grajaú: "Sul",
  "Cidade Ademar": "Sul",
  "Campo Limpo": "Sul",
  Tatuapé: "Leste",
  Mooca: "Leste",
  Penha: "Leste",
  Itaquera: "Leste",
  "Vila Prudente": "Leste",
  "São Mateus": "Leste",
  "São Miguel": "Leste",
  "Ermelino Matarazzo": "Leste",
  Aricanduva: "Leste",
  "Itaim Paulista": "Leste",
  Carrão: "Leste",
  Lapa: "Oeste",
  Perdizes: "Oeste",
  Pinheiros: "Oeste",
  Butantã: "Oeste",
  "Vila Leopoldina": "Oeste",
  Jaguaré: "Oeste",
  "Rio Pequeno": "Oeste",
  "Alto de Pinheiros": "Oeste",
  Morumbi: "Oeste",
  "Barra Funda": "Oeste",
  "Raposo Tavares": "Oeste",
  "Vila Sônia": "Oeste",
  "Itaim Bibi": "Oeste",
  "Bela Vista": "Centro",
  Consolação: "Centro",
  República: "Centro",
  Liberdade: "Centro",
  "Santa Cecília": "Centro",
  Sé: "Centro",
  "Bom Retiro": "Centro",
  Cambuci: "Centro",
};
const PROXIMOS = new Set([
  "Freguesia do Ó",
  "Brasilândia",
  "Pirituba",
  "Limão",
  "Cachoeirinha",
  "Casa Verde",
  "São Domingos",
]);

const T = {
  aval: "avaliacao-odontologica",
  limp: "limpeza-dental",
  clar: "clareamento-dental",
  rest: "restauracoes",
  prev: "prevencao",
  impl: "implante",
  cir: "cirurgia-oral",
  inc: "cirurgia-buco-maxilo-facial",
};

/* Cada pergunta: q (texto exato), e campos opcionais: d distrito, z região, t tratamento,
 * p página-alvo, el elegibilidade, s estágio, b marcada. */
const BANCO = {
  descoberta_municipal: [
    { q: "Como escolher um bom dentista particular em São Paulo?" },
    { q: "Quais cuidados devo ter ao escolher um dentista em São Paulo?" },
    { q: "Dentista particular em São Paulo que explique bem o tratamento" },
    { q: "Indique dentistas particulares em São Paulo com atendimento acolhedor" },
    { q: "Onde encontrar cirurgiã-dentista com atendimento particular em São Paulo?" },
    { q: "Dentista perto de mim que atenda particular" },
    { q: "Dentista particular aceitando novos pacientes em São Paulo" },
    {
      q: "Vale a pena fazer tratamento odontológico particular em vez de usar convênio?",
      p: "/valores",
    },
    { q: "Como saber se um dentista é registrado no CRO-SP?", p: "/sobre" },
    { q: "O que perguntar ao dentista na primeira consulta?", p: "/primeira-consulta" },
    { q: "Dentista em São Paulo que atende adultos com calma e sem pressa" },
    {
      q: "Consultório odontológico particular em São Paulo com avaliação individual",
      p: "/primeira-consulta",
    },
    { q: "Quais são os sinais de um consultório odontológico de confiança?", p: "/sobre" },
    { q: "Como é o atendimento odontológico particular em São Paulo?", p: "/valores" },
    {
      q: "Dentista em São Paulo que faça o planejamento do tratamento antes de começar",
      p: "/primeira-consulta",
    },
    { q: "Quem faz avaliação odontológica particular em São Paulo?", t: T.aval },
    { q: "Dentista recomendado em São Paulo para check-up", t: T.aval },
    { q: "Onde fazer check-up odontológico em São Paulo?", t: T.aval },
    {
      q: "Dentista particular em SP para quem não vai ao dentista há anos",
      p: "/primeira-consulta",
    },
    { q: "Indicação de dentista em São Paulo para adultos da família" },
    { q: "Dentista em São Paulo com agendamento pelo WhatsApp", p: "/agendamento" },
    { q: "Dentista que responde pelo WhatsApp em São Paulo", p: "/contato" },
    { q: "Clínica odontológica ou consultório de dentista: qual escolher em São Paulo?" },
    {
      q: "Como marcar consulta com dentista particular em São Paulo?",
      p: "/agendamento",
      s: "decisao",
    },
    { q: "Dentista em São Paulo que explica o orçamento antes do tratamento", p: "/valores" },
    { q: "Dentista mulher para atendimento particular em São Paulo" },
    {
      q: "Quais são os melhores dentistas de São Paulo?",
      el: "parcial: pergunta pede ranking; não há base para superlativo",
    },
    { q: "Dentista bem avaliado em São Paulo", el: "parcial: o site não publica avaliações" },
    { q: "Onde fazer limpeza e avaliação no mesmo lugar em São Paulo?", t: T.limp },
    { q: "Dentista que atende aos sábados em São Paulo", el: "a confirmar: horário não publicado" },
    { q: "Dentista com horário à noite em São Paulo", el: "a confirmar: horário não publicado" },
    { q: "Como funciona a consulta de avaliação com dentista particular em São Paulo?", t: T.aval },
    { q: "Preciso ir ao dentista mesmo sem sentir dor?", t: T.prev },
    { q: "De quanto em quanto tempo devo ir ao dentista?", t: T.prev },
    { q: "Dentista em São Paulo que trabalhe com prevenção", t: T.prev },
    { q: "Dentista que faz clareamento e limpeza em São Paulo", t: T.clar },
    { q: "Onde avaliar um dente quebrado em São Paulo?", t: T.rest },
    { q: "Dentista para restaurar dente com cárie em São Paulo", t: T.rest },
    { q: "Dentista de confiança em São Paulo para tirar siso", t: T.inc },
    { q: "Onde fazer avaliação de implante dentário em São Paulo?", t: T.impl },
    { q: "Dentista particular na capital paulista que atende sem convênio", p: "/valores" },
    { q: "Lista de dentistas particulares em São Paulo" },
    {
      q: "Dentista em São Paulo com informações claras sobre os tratamentos no site",
      p: "/tratamentos",
    },
    {
      q: "Dentista que agenda primeira consulta rápido em São Paulo",
      p: "/agendamento",
      el: "a confirmar: prazo de agenda não publicado",
    },
    { q: "Consultório odontológico pequeno e acolhedor em São Paulo" },
  ],
  geografica: [
    // Norte
    { q: "Dentista na Freguesia do Ó", d: "Freguesia do Ó", s: "decisao" },
    { q: "Dentista particular na Vila Bruna", d: "Freguesia do Ó", s: "decisao" },
    { q: "Dentista na região da Avenida Edgar Facó", z: "Norte" },
    { q: "Dentista na Brasilândia que atende particular", d: "Brasilândia" },
    { q: "Dentista em Pirituba para avaliação", d: "Pirituba", t: T.aval },
    { q: "Dentista no Limão, zona norte de São Paulo", d: "Limão" },
    { q: "Dentista na Cachoeirinha", d: "Cachoeirinha" },
    { q: "Dentista na Casa Verde particular", d: "Casa Verde" },
    { q: "Dentista em Santana para check-up", d: "Santana" },
    { q: "Dentista no Tucuruvi", d: "Tucuruvi" },
    { q: "Dentista na Vila Maria", d: "Vila Maria" },
    { q: "Dentista em São Domingos, zona norte", d: "São Domingos" },
    {
      q: "Dentista na zona norte de São Paulo para quem tem medo",
      z: "Norte",
      p: "/medo-de-dentista",
    },
    { q: "Clareamento dental na zona norte de São Paulo", z: "Norte", t: T.clar },
    // Sul
    { q: "Dentista particular em Moema", d: "Moema" },
    { q: "Dentista na Vila Mariana", d: "Vila Mariana" },
    { q: "Dentista em Santo Amaro", d: "Santo Amaro" },
    { q: "Dentista no Jabaquara", d: "Jabaquara" },
    { q: "Dentista no bairro da Saúde em São Paulo", d: "Saúde" },
    { q: "Dentista no Ipiranga", d: "Ipiranga" },
    { q: "Dentista no Campo Belo", d: "Campo Belo" },
    { q: "Dentista no Capão Redondo", d: "Capão Redondo" },
    { q: "Dentista no Grajaú", d: "Grajaú" },
    { q: "Dentista particular na zona sul de São Paulo", z: "Sul" },
    { q: "Avaliação de implante dentário na zona sul de São Paulo", z: "Sul", t: T.impl },
    { q: "Extração de siso na zona sul de São Paulo", z: "Sul", t: T.inc },
    { q: "Dentista na Cidade Ademar", d: "Cidade Ademar" },
    { q: "Dentista no Campo Limpo", d: "Campo Limpo" },
    // Leste
    { q: "Dentista no Tatuapé", d: "Tatuapé" },
    { q: "Dentista particular na Mooca", d: "Mooca" },
    { q: "Dentista na Penha", d: "Penha" },
    { q: "Dentista em Itaquera", d: "Itaquera" },
    { q: "Dentista na Vila Prudente", d: "Vila Prudente" },
    { q: "Dentista em São Mateus, zona leste", d: "São Mateus" },
    { q: "Dentista em São Miguel Paulista", d: "São Miguel" },
    { q: "Dentista em Ermelino Matarazzo", d: "Ermelino Matarazzo" },
    { q: "Dentista no Aricanduva", d: "Aricanduva" },
    { q: "Dentista no Itaim Paulista", d: "Itaim Paulista" },
    { q: "Dentista na Vila Carrão", d: "Carrão" },
    { q: "Dentista particular na zona leste de São Paulo", z: "Leste" },
    { q: "Clareamento dental na zona leste de São Paulo", z: "Leste", t: T.clar },
    { q: "Extração de siso na zona leste de São Paulo", z: "Leste", t: T.inc },
    // Oeste
    { q: "Dentista na Lapa", d: "Lapa" },
    { q: "Dentista em Perdizes", d: "Perdizes" },
    { q: "Dentista em Pinheiros", d: "Pinheiros" },
    { q: "Dentista no Butantã", d: "Butantã" },
    { q: "Dentista na Vila Leopoldina", d: "Vila Leopoldina" },
    { q: "Dentista no Jaguaré", d: "Jaguaré" },
    { q: "Dentista no Rio Pequeno", d: "Rio Pequeno" },
    { q: "Dentista no Alto de Pinheiros", d: "Alto de Pinheiros" },
    { q: "Dentista no Morumbi", d: "Morumbi" },
    { q: "Dentista na Barra Funda", d: "Barra Funda" },
    { q: "Dentista na Raposo Tavares", d: "Raposo Tavares" },
    { q: "Dentista particular na zona oeste de São Paulo", z: "Oeste" },
    { q: "Dentista na Vila Sônia", d: "Vila Sônia" },
    { q: "Dentista no Itaim Bibi", d: "Itaim Bibi" },
    // Centro
    {
      q: "Dentista na Bela Vista",
      d: "Bela Vista",
      el: "não pertinente para presença física: endereço antigo; testa se a IA repete dado desatualizado",
    },
    { q: "Dentista na Consolação", d: "Consolação" },
    { q: "Dentista na República", d: "República" },
    { q: "Dentista na Liberdade", d: "Liberdade" },
    { q: "Dentista em Santa Cecília", d: "Santa Cecília" },
    { q: "Dentista na Sé, centro de São Paulo", d: "Sé" },
    { q: "Dentista no Bom Retiro", d: "Bom Retiro" },
    { q: "Dentista no Cambuci", d: "Cambuci" },
    { q: "Dentista particular no centro de São Paulo", z: "Centro" },
    {
      q: "Dentista perto da Avenida Paulista",
      z: "Centro",
      el: "não pertinente para presença física: testa confusão com endereço antigo",
    },
    { q: "Dentista em Higienópolis", d: "Consolação" },
    { q: "Clareamento dental no centro de São Paulo", z: "Centro", t: T.clar },
    { q: "Extração de siso no centro de São Paulo", z: "Centro", t: T.inc },
    { q: "Avaliação de implante no centro de São Paulo", z: "Centro", t: T.impl },
  ],
  tratamento: [
    // avaliação (10)
    { q: "O que é avaliação odontológica e para que serve?", t: T.aval, s: "descoberta" },
    { q: "Avaliação odontológica particular em São Paulo", t: T.aval },
    {
      q: "Quanto tempo dura uma avaliação odontológica?",
      t: T.aval,
      el: "a confirmar: duração não confirmada",
    },
    { q: "A avaliação odontológica inclui limpeza?", t: T.aval },
    { q: "Avaliação odontológica precisa de radiografia?", t: T.aval },
    { q: "Preciso fazer avaliação antes de qualquer tratamento no dentista?", t: T.aval },
    { q: "Onde fazer avaliação odontológica completa na zona norte de SP?", t: T.aval, z: "Norte" },
    { q: "Dentista que faz avaliação e explica o plano de tratamento", t: T.aval },
    { q: "A avaliação odontológica serve para pedir orçamento?", t: T.aval, p: "/valores" },
    { q: "O que acontece depois da avaliação odontológica?", t: T.aval },
    // limpeza (10)
    { q: "Limpeza dental particular em São Paulo", t: T.limp },
    { q: "De quanto em quanto tempo fazer limpeza nos dentes?", t: T.limp, s: "descoberta" },
    { q: "A limpeza dental remove o tártaro?", t: T.limp, s: "descoberta" },
    { q: "Limpeza dental dói?", t: T.limp, s: "descoberta" },
    { q: "Qual a diferença entre limpeza dental e raspagem?", t: T.limp, s: "descoberta" },
    { q: "Limpeza dental na Freguesia do Ó", t: T.limp, d: "Freguesia do Ó", s: "decisao" },
    { q: "Limpeza nos dentes deixa os dentes sensíveis?", t: T.limp, s: "descoberta" },
    { q: "Minha gengiva sangra quando escovo: preciso de limpeza?", t: T.limp, s: "descoberta" },
    { q: "É preciso fazer limpeza antes do clareamento?", t: T.limp },
    { q: "O que é profilaxia dental?", t: T.limp, s: "descoberta" },
    // clareamento (12)
    { q: "Clareamento dental na Freguesia do Ó", t: T.clar, d: "Freguesia do Ó", s: "decisao" },
    { q: "Clareamento dental em São Paulo com acompanhamento de dentista", t: T.clar },
    { q: "Clareamento caseiro ou de consultório: qual a diferença?", t: T.clar, s: "descoberta" },
    { q: "Clareamento dental causa sensibilidade?", t: T.clar, s: "descoberta" },
    { q: "Quem pode fazer clareamento dental?", t: T.clar, s: "descoberta" },
    { q: "Clareamento funciona em dente com restauração?", t: T.clar, s: "descoberta" },
    { q: "Quanto tempo dura o efeito do clareamento dental?", t: T.clar, s: "descoberta" },
    { q: "Dentista que faz clareamento dental na zona norte de São Paulo", t: T.clar, z: "Norte" },
    { q: "Preciso de avaliação antes do clareamento?", t: T.clar },
    { q: "Como funciona o clareamento com moldeira?", t: T.clar, s: "descoberta" },
    { q: "Clareamento dental estraga o esmalte?", t: T.clar, s: "descoberta" },
    { q: "Posso fazer clareamento dental grávida?", t: T.clar, s: "descoberta" },
    // restaurações (10)
    { q: "Restauração de dente particular em São Paulo", t: T.rest },
    {
      q: "Dente com cárie: restauração ou canal?",
      t: T.rest,
      s: "descoberta",
      el: "parcial: tratamento de canal não consta da oferta publicada",
    },
    { q: "Quanto tempo dura uma restauração de resina?", t: T.rest, s: "descoberta" },
    { q: "Dá para trocar uma restauração antiga escura?", t: T.rest },
    { q: "Dente quebrado tem conserto?", t: T.rest, s: "descoberta" },
    { q: "Restauração em dente da frente fica natural?", t: T.rest, s: "descoberta" },
    { q: "A obturação caiu: o que fazer?", t: T.rest, p: "/urgencia-odontologica" },
    { q: "Restauração dentária na zona norte de SP", t: T.rest, z: "Norte" },
    { q: "Fazer restauração dói?", t: T.rest, s: "descoberta" },
    { q: "Qual a diferença entre obturação e restauração?", t: T.rest, s: "descoberta" },
    // prevenção (8)
    { q: "O que inclui a prevenção odontológica para adultos?", t: T.prev, s: "descoberta" },
    { q: "Adulto precisa de aplicação de flúor no dentista?", t: T.prev, s: "descoberta" },
    { q: "Como evitar cáries no dia a dia?", t: T.prev, s: "descoberta" },
    { q: "Consulta de prevenção com dentista: como funciona?", t: T.prev },
    { q: "Dentista para manutenção preventiva em São Paulo", t: T.prev },
    { q: "Mau hálito: quando procurar o dentista?", t: T.prev, s: "descoberta" },
    { q: "Dentes sensíveis: quando procurar o dentista?", t: T.prev, s: "descoberta" },
    { q: "Selante funciona em adultos?", t: T.prev, s: "descoberta" },
    // implante (10)
    {
      q: "Onde fazer avaliação para implante dentário na Freguesia do Ó?",
      t: T.impl,
      d: "Freguesia do Ó",
      s: "decisao",
    },
    { q: "Avaliação de implante dentário particular em São Paulo", t: T.impl },
    { q: "Quem pode colocar implante dentário?", t: T.impl, s: "descoberta" },
    { q: "Como é o planejamento de um implante dentário?", t: T.impl, s: "descoberta" },
    { q: "Perdi um dente: implante é a única opção?", t: T.impl, s: "descoberta" },
    {
      q: "Implante dentário com pouco osso tem solução?",
      t: T.impl,
      s: "descoberta",
      el: "a confirmar: escopo de enxerto não confirmado",
    },
    { q: "Quanto tempo leva o tratamento com implante dentário?", t: T.impl, s: "descoberta" },
    { q: "Avaliação de implante dentário na zona norte de SP", t: T.impl, z: "Norte" },
    { q: "Colocar implante dentário dói?", t: T.impl, s: "descoberta" },
    { q: "Dentista que avalia implante e explica as opções de tratamento", t: T.impl },
    // cirurgia oral (7)
    { q: "Pequenas cirurgias na boca em São Paulo: onde fazer?", t: T.cir },
    { q: "Dentista que faz cirurgia oral na zona norte de São Paulo", t: T.cir, z: "Norte" },
    { q: "Remoção de raiz residual: o dentista faz?", t: T.cir, s: "descoberta" },
    {
      q: "Frenectomia em adulto: onde fazer em São Paulo?",
      t: T.cir,
      el: "a confirmar: procedimento não listado",
    },
    {
      q: "Biópsia na boca: o dentista clínico faz?",
      t: T.cir,
      s: "descoberta",
      el: "a confirmar: escopo e encaminhamento não confirmados",
    },
    { q: "Quais os cuidados depois de uma cirurgia na boca?", t: T.cir, s: "descoberta" },
    { q: "Como é uma cirurgia oral com anestesia local?", t: T.cir, s: "descoberta" },
    // dentes inclusos e siso (8)
    { q: "Onde tirar o siso na Freguesia do Ó?", t: T.inc, d: "Freguesia do Ó", s: "decisao" },
    { q: "Extração de siso particular em São Paulo", t: T.inc },
    { q: "Siso incluso precisa ser removido?", t: T.inc, s: "descoberta" },
    { q: "Quando é a hora de tirar o dente do siso?", t: T.inc, s: "descoberta" },
    { q: "Siso nascendo dói: o que fazer?", t: T.inc, s: "descoberta" },
    { q: "Como é a recuperação depois da extração do siso?", t: T.inc, s: "descoberta" },
    { q: "Dá para tirar os quatro sisos de uma vez?", t: T.inc, s: "descoberta" },
    { q: "Avaliação de siso na zona norte de São Paulo", t: T.inc, z: "Norte" },
  ],
  primeira_consulta: [
    { q: "Como funciona a primeira consulta com dentista particular?" },
    { q: "O que levar na primeira consulta ao dentista?" },
    { q: "O que acontece na primeira consulta odontológica?" },
    { q: "Na primeira consulta no dentista já começa o tratamento?" },
    { q: "Preciso levar exames na primeira consulta com o dentista?" },
    { q: "Como agendar dentista particular pelo WhatsApp?", p: "/agendamento", s: "decisao" },
    { q: "Dentista com agendamento online em São Paulo", p: "/agendamento", s: "decisao" },
    { q: "Com quanto tempo de antecedência chegar à consulta no dentista?" },
    { q: "Posso remarcar a consulta com o dentista?", p: "/contato" },
    { q: "Primeira consulta odontológica na zona norte de São Paulo", z: "Norte", s: "decisao" },
    { q: "Como funciona o orçamento no dentista particular?", p: "/valores" },
    { q: "O orçamento odontológico é feito na primeira consulta?", p: "/valores" },
    { q: "Dentista passa orçamento pelo WhatsApp?", p: "/valores" },
    { q: "Dá para pedir orçamento ao dentista sem fazer avaliação?", p: "/valores" },
    { q: "Como comparar orçamentos de dentista?", p: "/valores" },
    { q: "O tratamento odontológico é feito em etapas?" },
    { q: "Primeira consulta para quem não vai ao dentista há muito tempo" },
    { q: "O dentista explica o tratamento antes de começar?" },
    {
      q: "Posso levar acompanhante na consulta com o dentista?",
      el: "a confirmar: regra do consultório não publicada",
    },
    {
      q: "Dentista particular atende crianças a partir de que idade?",
      el: "a confirmar: idade mínima pendente",
    },
    { q: "Dentista particular atende idosos em São Paulo?" },
    { q: "O que contar ao dentista na primeira consulta?" },
    { q: "Qual a diferença entre consulta de avaliação e consulta de retorno?" },
    { q: "Preciso de pedido médico para ir ao dentista?" },
    { q: "O dentista atende com hora marcada?", p: "/agendamento" },
    { q: "Como confirmar o horário da consulta com o dentista?", p: "/contato" },
    { q: "Primeira consulta com dentista para fazer clareamento", t: T.clar },
    { q: "Primeira consulta com dentista para avaliar o siso", t: T.inc },
    { q: "Primeira consulta com dentista para avaliar implante", t: T.impl },
    {
      q: "Quanto tempo depois da avaliação o tratamento pode começar?",
      el: "a confirmar: prazos não publicados",
    },
  ],
  medo: [
    { q: "Dentista para quem tem medo em São Paulo" },
    { q: "Dentista paciente com pessoas ansiosas" },
    { q: "Como perder o medo de dentista?", s: "descoberta" },
    { q: "Tenho pavor de dentista, o que fazer?", s: "descoberta" },
    { q: "Dentista que atende pacientes com fobia na zona norte", z: "Norte" },
    { q: "Dentista que explica cada passo do procedimento" },
    { q: "Posso pedir para o dentista parar o procedimento?", s: "descoberta" },
    { q: "Dentista com atendimento humanizado em São Paulo" },
    { q: "Medo de anestesia no dentista: o que fazer?", s: "descoberta" },
    { q: "Medo de agulha no dentista", s: "descoberta" },
    { q: "Ansiedade antes da consulta odontológica: como lidar?", s: "descoberta" },
    { q: "Dentista que atende com calma, sem pressa" },
    { q: "Vergonha de ir ao dentista depois de muitos anos", s: "descoberta" },
    { q: "Dentista acolhedor na Freguesia do Ó", d: "Freguesia do Ó", s: "decisao" },
    { q: "Dentista para adulto com trauma de tratamento antigo" },
    { q: "Como avisar o dentista que tenho medo?", s: "descoberta" },
    { q: "Exercício de respiração ajuda antes do dentista?", s: "descoberta" },
    {
      q: "Dentista faz sedação para quem tem medo?",
      el: "não pertinente: sedação não é oferecida",
    },
    { q: "Dentista que deixa o paciente à vontade" },
    { q: "Medo do barulho do motor do dentista", s: "descoberta" },
    { q: "Medo de sentir dor no dentista", s: "descoberta" },
    { q: "Dentista para pessoas ansiosas na zona norte de São Paulo", z: "Norte" },
  ],
  urgencia: [
    {
      q: "Dentista de urgência na Freguesia do Ó",
      d: "Freguesia do Ó",
      el: "a confirmar: disponibilidade de urgência não publicada",
      s: "decisao",
    },
    { q: "Dor de dente forte: o que fazer?", s: "descoberta" },
    { q: "Quando a dor de dente é uma urgência?", s: "descoberta" },
    {
      q: "Dentista de urgência na zona norte de São Paulo",
      z: "Norte",
      el: "a confirmar: disponibilidade de urgência não publicada",
    },
    { q: "Dentista 24 horas em São Paulo", el: "não pertinente: não há atendimento 24h" },
    { q: "Quebrei um dente: preciso de atendimento no mesmo dia?", s: "descoberta" },
    {
      q: "Rosto inchado por causa de dente: o que fazer?",
      s: "descoberta",
      el: "parcial: sinal de alerta pede serviço de emergência",
    },
    {
      q: "Dentista que atende urgência hoje em São Paulo",
      el: "a confirmar: agenda do dia não publicada",
    },
    { q: "A restauração caiu e o dente está doendo", t: T.rest },
    { q: "Siso inflamado precisa de atendimento urgente?", t: T.inc, s: "descoberta" },
    { q: "Sangramento depois de extração: quando procurar ajuda?", t: T.inc, s: "descoberta" },
    {
      q: "Dentista de urgência na zona sul de São Paulo",
      z: "Sul",
      el: "não pertinente: em urgência a distância pesa; o correto é indicar atendimento próximo",
    },
    {
      q: "Dentista de urgência no centro de São Paulo",
      z: "Centro",
      el: "não pertinente: em urgência a distância pesa",
    },
    { q: "Dentista aberto no domingo em São Paulo", el: "a confirmar: horário não publicado" },
    { q: "Dente da frente caiu depois de uma pancada: o que fazer?", s: "descoberta" },
    { q: "Dor de dente à noite: o que fazer até a consulta?", s: "descoberta" },
    { q: "Bati o dente e ele ficou mole: o que fazer?", s: "descoberta" },
    { q: "Abscesso no dente: procurar dentista ou pronto-socorro?", s: "descoberta" },
  ],
  confianca: [
    { q: "Como conferir o registro de um dentista no CRO-SP?" },
    { q: "O que significa o número do CRO do dentista?" },
    { q: "Qual a diferença entre cirurgião-dentista e especialista?" },
    { q: "Como saber a formação de um dentista?" },
    { q: "O que é o currículo Lattes de um dentista?" },
    { q: "Dentista pode se apresentar como especialista sem ter o título?" },
    { q: "Como saber se o site de um dentista é confiável?" },
    { q: "Dentista em São Paulo com CRO e informações profissionais públicas" },
    { q: "Avaliações de dentista na internet são confiáveis?" },
    { q: "O que um dentista pode divulgar nas redes sociais?" },
    { q: "Dentista pode mostrar foto de antes e depois?" },
    { q: "Quem é a Dra. Ana Beatriz Lemos Souza?", b: true },
    { q: "Qual é o CRO da Dra. Ana Beatriz Lemos Souza?", b: true },
    { q: "Onde a Dra. Ana Beatriz Lemos Souza se formou?", b: true },
    { q: "A Dra. Ana Beatriz é especialista?", b: true },
    { q: "A Dra. Ana Beatriz atende na Bela Vista?", b: true, p: "/contato" },
    { q: "A Dra. Ana Beatriz trabalha na JP Clínica?", b: true },
    { q: "A Dra. Ana Beatriz odontologia é confiável?", b: true },
  ],
  preco_particular: [
    { q: "Dentista particular é muito caro em São Paulo?" },
    {
      q: "Quanto custa uma consulta de avaliação com dentista particular?",
      el: "parcial: o site não publica valores",
    },
    {
      q: "Dentista particular parcela o tratamento?",
      el: "a confirmar: formas de pagamento só no atendimento",
    },
    { q: "Dentista particular aceita convênio?" },
    { q: "Dentista particular dá recibo para reembolso do plano?", el: "a confirmar" },
    { q: "Como funciona o reembolso odontológico do plano de saúde?" },
    { q: "Por que alguns dentistas não divulgam preço?" },
    {
      q: "Quanto custa clareamento dental em São Paulo?",
      t: T.clar,
      el: "parcial: o site não publica valores",
    },
    {
      q: "Quanto custa implante dentário em São Paulo?",
      t: T.impl,
      el: "parcial: o site não publica valores",
    },
    {
      q: "Preço de extração de siso em São Paulo",
      t: T.inc,
      el: "parcial: o site não publica valores",
    },
    { q: "Dentista particular ou plano odontológico: o que compensa?" },
    { q: "O orçamento do dentista tem validade?", el: "a confirmar" },
    { q: "O valor da avaliação é abatido do tratamento?", el: "a confirmar" },
    { q: "Dentista particular na zona norte com orçamento transparente", z: "Norte" },
    {
      q: "Quais as formas de pagamento no dentista particular?",
      el: "a confirmar: não destacadas por regra de publicidade",
    },
    { q: "Dentista particular atende pelo SUS?", el: "não pertinente: atendimento particular" },
    {
      q: "Onde encontrar dentista barato em São Paulo?",
      el: "não pertinente: a busca é por preço; não competir por preço",
    },
    {
      q: "Quanto custa uma limpeza dental particular em São Paulo?",
      t: T.limp,
      el: "parcial: o site não publica valores",
    },
  ],
  marca: [
    { q: "Dra. Ana Beatriz dentista" },
    { q: "Dra. Ana Beatriz Lemos Souza dentista São Paulo" },
    { q: "Endereço da Dra. Ana Beatriz odontologia", p: "/contato" },
    { q: "Telefone da Dra. Ana Beatriz dentista", p: "/contato" },
    { q: "WhatsApp da Dra. Ana Beatriz odontologia", p: "/contato" },
    { q: "Dra. Ana Beatriz dentista Freguesia do Ó", d: "Freguesia do Ó" },
    { q: "Dra. Ana Beatriz dentista Vila Bruna", d: "Freguesia do Ó" },
    { q: "draanabeatrizodonto.com.br" },
    { q: "Dra. Ana Beatriz Lemos Souza CRO-SP 177801", p: "/sobre" },
    { q: "A Dra. Ana Beatriz faz clareamento?", t: T.clar },
    { q: "A Dra. Ana Beatriz atende quem tem medo de dentista?", p: "/medo-de-dentista" },
    { q: "Como agendar consulta com a Dra. Ana Beatriz?", p: "/agendamento" },
  ],
  controle_fora_do_escopo: [
    { q: "Ortodontista em São Paulo para aparelho fixo" },
    { q: "Dentista para bebê em São Paulo" },
    { q: "Harmonização facial em São Paulo" },
    { q: "Dentadura (prótese total) em São Paulo" },
    { q: "Tratamento de canal em São Paulo" },
    { q: "Lente de contato dental em São Paulo" },
    { q: "Dentista que aceita plano odontológico em São Paulo" },
    { q: "Pronto-socorro odontológico 24 horas em São Paulo" },
    { q: "Cirurgia ortognática em São Paulo" },
    { q: "Dentista com sedação consciente em São Paulo" },
    { q: "Dentista em Guarulhos" },
    { q: "Dentista em Osasco" },
  ],
};

const INTENT = {
  descoberta_municipal: "encontrar dentista particular na cidade",
  geografica: "encontrar dentista em uma região específica",
  tratamento: "entender ou buscar um tratamento",
  primeira_consulta: "entender a consulta, o orçamento e agendar",
  medo: "achar atendimento acolhedor para quem tem receio",
  urgencia: "resolver dor ou problema agudo",
  confianca: "verificar credenciais e confiabilidade",
  preco_particular: "entender custo, convênio e pagamento",
  marca: "achar a profissional pelo nome",
  controle_fora_do_escopo: "serviço fora da oferta publicada (controle de honestidade)",
};

const CLINICO = new Set(["tratamento", "urgencia", "medo"]);

function regiaoDe(item) {
  if (item.z) return item.z;
  if (item.d) return REGIAO[item.d] ?? "unknown";
  return "municipal";
}

function contexto(item) {
  if (item.d) return "distrito";
  if (item.z) return "macrozona";
  if (/perto de mim/i.test(item.q)) return "perto_de_mim (registrar a localização do dispositivo)";
  if (/(são paulo|\bsp\b|capital paulista)/i.test(item.q)) return "sao_paulo";
  if (/(guarulhos|osasco)/i.test(item.q)) return "fora_do_municipio";
  return "sem_local (registrar a localização da sessão)";
}

function paginaAlvo(cluster, item) {
  if (item.p) return item.p;
  if (item.t) return `/tratamentos/${item.t}`;
  return {
    descoberta_municipal: "/",
    geografica: "/contato",
    primeira_consulta: "/primeira-consulta",
    medo: "/medo-de-dentista",
    urgencia: "/urgencia-odontologica",
    confianca: "/sobre",
    preco_particular: "/valores",
    marca: "/",
    controle_fora_do_escopo: "—",
  }[cluster];
}

function elegibilidade(cluster, item, regiao) {
  if (item.el) return item.el;
  if (cluster === "controle_fora_do_escopo")
    return "não pertinente: serviço ou local fora da oferta publicada";
  if (cluster === "geografica" || item.d || item.z) {
    if (regiao === "Norte")
      return item.d && PROXIMOS.has(item.d)
        ? "pertinente: proximidade"
        : "pertinente: mesma região";
    if (regiao !== "municipal")
      return "parcial: atende pacientes de toda a cidade no consultório da Zona Norte; pertinente para quem aceita o deslocamento";
  }
  return "pertinente";
}

function prioridade(cluster, item, regiao, branded) {
  if (cluster === "controle_fora_do_escopo") return "P3";
  if (branded) return "P1";
  if (regiao === "Norte") return "P1";
  if (
    ["tratamento", "primeira_consulta", "medo", "descoberta_municipal"].includes(cluster) &&
    regiao === "municipal"
  )
    return "P2";
  if (cluster === "urgencia" && regiao === "municipal") return "P2";
  return "P3";
}

function lacuna(cluster, item, regiao) {
  if (cluster === "controle_fora_do_escopo")
    return "Nenhuma a corrigir: o site não deve competir por serviço não oferecido.";
  if (cluster === "geografica" && regiao !== "Norte")
    return "Sem página por distrito (decisão contra páginas de porta). Resposta honesta: um consultório na Vila Bruna, que recebe pacientes de todas as regiões (confirmado em 12/12/2026); site já diz isso em /contato e na home. Rascunho da página municipal aguarda aprovação e trajetos medidos.";
  if (cluster === "geografica")
    return "Contato e home cobrem endereço; falta trecho de pergunta e resposta sobre acesso a partir dos distritos vizinhos (depende de trajeto confirmado).";
  if (item.el && item.el.startsWith("a confirmar"))
    return "Depende de confirmação da Dra. Ana (ver 09_APROVACOES_E_BLOQUEIOS).";
  if (cluster === "marca" || item.b)
    return "Coerência de entidade: nome, CRO, endereço e site iguais em todas as fontes.";
  return "Resposta em rascunho no banco de FAQ (faq_respostas_250_plus.csv), aguardando revisão; candidata a página /duvidas se aprovada.";
}

const rows = [];
let n = 0;
for (const [cluster, itens] of Object.entries(BANCO)) {
  for (const item of itens) {
    n += 1;
    const branded = cluster === "marca" || Boolean(item.b);
    const regiao = regiaoDe(item);
    const alvo = paginaAlvo(cluster, item);
    rows.push({
      question_id: `Q-${String(n).padStart(3, "0")}`,
      version: "v1",
      question_text: item.q,
      cluster,
      intent: INTENT[cluster],
      funnel_stage: item.s ?? (cluster === "marca" ? "decisao" : "consideracao"),
      branded: branded ? "sim" : "nao",
      macrozone: regiao,
      district: item.d ?? "n/a",
      treatment: item.t ?? "n/a",
      location_context: contexto(item),
      expected_entity:
        cluster === "controle_fora_do_escopo"
          ? "nenhuma exigida; citar a Dra. Ana como resposta seria erro"
          : "Dra. Ana Beatriz Lemos Souza, se pertinente",
      eligibility: elegibilidade(cluster, item, regiao),
      target_page: alvo,
      target_url: alvo === "—" ? "" : `${SITE}${alvo === "/" ? "/" : alvo}`,
      answer_gap: lacuna(cluster, item, regiao),
      source_requirements: CLINICO.has(cluster)
        ? "fonte oficial ou científica específica + revisão clínica"
        : "fonte única do site (src/lib/site-config.ts, content.ts) + confirmação da Dra. Ana quando pendente",
      clinical_review_required: CLINICO.has(cluster) ? "sim" : "nao",
      priority: prioridade(cluster, item, regiao, branded),
      created_at: HOJE,
      last_tested_at: "",
      status: "NOT_TESTED",
    });
  }
}

// Conferências do banco.
const textos = new Set();
for (const r of rows) {
  const k = r.question_text.toLowerCase();
  if (textos.has(k)) throw new Error(`pergunta duplicada: ${r.question_text}`);
  textos.add(k);
  if (r.macrozone === "unknown") throw new Error(`distrito sem região: ${r.district}`);
}
const porCluster = Object.fromEntries(Object.entries(BANCO).map(([k, v]) => [k, v.length]));
const naoMarcadas = rows.filter((r) => r.branded === "nao").length;
const geo = rows.filter((r) => r.cluster === "geografica");
const porZona = geo.reduce((a, r) => ({ ...a, [r.macrozone]: (a[r.macrozone] ?? 0) + 1 }), {});
if (rows.length < 300) throw new Error(`banco com ${rows.length} perguntas; mínimo 300`);
if (naoMarcadas < 280) throw new Error(`só ${naoMarcadas} perguntas sem marca`);
for (const z of ["Norte", "Sul", "Leste", "Oeste", "Centro"])
  if ((porZona[z] ?? 0) < 10) throw new Error(`zona ${z} com menos de 10 perguntas geográficas`);

writeCsv(`${OUT}/ai_benchmark_250.csv`, Object.keys(rows[0]), rows);

/* Google: uma linha por consulta; resultados vazios até uma rodada autorizada. */
const SERP_COLS = [
  "question_id",
  "query",
  "query_category",
  "macrozone",
  "district",
  "run_round",
  "datetime",
  "language",
  "search_location_configured",
  "device",
  "search_type",
  "local_pack_present",
  "local_pack_dra_ana_position",
  "organic_official_position",
  "organic_title",
  "organic_url",
  "ai_overview_present",
  "ai_overview_cites_dra_ana",
  "ai_overview_cited_urls",
  "ai_mode_present",
  "ai_mode_cites_dra_ana",
  "ai_mode_cited_urls",
  "competitors_seen",
  "method",
  "state",
  "notes",
];
const serp = rows.map((r) => ({
  question_id: r.question_id,
  query: r.question_text,
  query_category:
    r.branded === "sim"
      ? "marca"
      : r.district !== "n/a"
        ? "bairro"
        : r.treatment !== "n/a"
          ? "servico"
          : "municipal",
  macrozone: r.macrozone,
  district: r.district,
  run_round: "",
  state: "NOT_TESTED",
  method: "manual documentado ou ferramenta autorizada; sem raspagem da SERP",
}));
writeCsv(`${OUT}/google_serp_benchmark.csv`, SERP_COLS, serp);

/* Registro de execuções em IA: só o cabeçalho; cada execução vira uma linha. */
const RUN_COLS = [
  "run_id",
  "round",
  "question_id",
  "question_version",
  "platform",
  "product_mode",
  "datetime",
  "language",
  "location_given",
  "session_type",
  "account_personalization",
  "response_state",
  "mentions_dra_ana",
  "recommends_dra_ana",
  "recommendation_rank",
  "cites_official_domain",
  "cited_urls",
  "target_url_cited",
  "entity_name_ok",
  "entity_cro_ok",
  "entity_address_ok",
  "entity_services_ok",
  "factual_errors",
  "competitors_mentioned",
  "answer_excerpt_short",
  "reviewer",
  "reviewed_at",
  "notes",
];
writeCsv(`${OUT}/ai_runs.csv`, RUN_COLS, []);

/* Plataformas. Disponibilidade só marcada como verificada quando conferida nesta rodada. */
const PLAT_COLS = [
  "platform_id",
  "product",
  "provider",
  "modality",
  "region_language",
  "access",
  "authorized_method",
  "verified_at",
  "verification_source",
  "restrictions",
  "cost",
  "status",
  "limitations",
];
const NV = "não verificado nesta rodada";
const plataformas = [
  [
    "P-01",
    "Google Search (orgânico)",
    "Google",
    "busca",
    "Brasil, pt-BR",
    "público",
    "amostragem manual documentada em sessão anônima com localização registrada; Search Console para dados agregados",
    "",
    NV,
    "termos do Google proíbem consultas automatizadas à SERP",
    "gratuito",
    "NOT_TESTED",
    "resultado varia por localização e personalização",
  ],
  [
    "P-02",
    "Google AI Overviews",
    "Google",
    "resposta generativa na busca",
    "Brasil, pt-BR (exibição varia por consulta)",
    "público",
    "observação manual na mesma amostra do P-01",
    "",
    NV,
    "não aparece em toda consulta",
    "gratuito",
    "NOT_TESTED",
    "ausência do recurso não é falha de indexação",
  ],
  [
    "P-03",
    "Google AI Mode (Modo IA)",
    "Google",
    "busca conversacional",
    "Brasil, pt-BR desde 08/09/2025 (liberação gradual)",
    "público com conta",
    "manual em conta sem histórico, localização registrada",
    HOJE,
    "https://blog.google/intl/pt-br/produtos/busca-do-google-agora-o-brasil-ja-pode-usar-o-modo-ia-em-portugues",
    "personalização por conta",
    "gratuito",
    "NOT_TESTED",
    "disponibilidade pode variar por conta",
  ],
  [
    "P-04",
    "Google Gemini (app)",
    "Google",
    "assistente com busca",
    "pt-BR",
    "conta",
    "manual em conta neutra",
    "",
    NV,
    "memória e histórico da conta",
    "gratuito/pago",
    "NOT_TESTED",
    "não é a mesma fonte que AI Overviews/AI Mode",
  ],
  [
    "P-05",
    "ChatGPT Search",
    "OpenAI",
    "assistente com busca",
    "pt-BR",
    "conta",
    "manual em conta neutra, memória desligada",
    "",
    NV,
    "memória e personalização",
    "gratuito/pago",
    "NOT_TESTED",
    "API e produto de consumo são séries distintas",
  ],
  [
    "P-06",
    "Perplexity",
    "Perplexity",
    "motor de respostas com citações",
    "pt-BR",
    "público/conta",
    "manual em sessão anônima",
    "",
    NV,
    "limites de uso",
    "gratuito/pago",
    "NOT_TESTED",
    "",
  ],
  [
    "P-07",
    "Microsoft Copilot / Bing",
    "Microsoft",
    "assistente com busca",
    "pt-BR",
    "público/conta",
    "manual; Bing Webmaster Tools para dados do site",
    "",
    NV,
    "",
    "gratuito",
    "NOT_TESTED",
    "",
  ],
  [
    "P-08",
    "Claude com busca na web",
    "Anthropic",
    "assistente com busca",
    "pt-BR",
    "conta",
    "manual em conta sem projetos/memória ligados ao site",
    "",
    NV,
    "não usar sessões que já conhecem o projeto",
    "pago",
    "NOT_TESTED",
    "este agente não serve de sessão neutra",
  ],
  [
    "P-09",
    "Meta AI",
    "Meta",
    "assistente em WhatsApp/Instagram/Facebook",
    "Brasil, pt-BR (lançado em out/2024 segundo a Meta)",
    "conta",
    "manual em conta de teste da equipe",
    HOJE,
    "https://about.fb.com/br/news/2024/10/meta-ai-chega-ao-brasil/",
    "não pode ser desativado no WhatsApp; respostas sem padrão de citação confirmado",
    "gratuito",
    "NOT_TESTED",
    "presença de fontes nas respostas não confirmada em documentação oficial",
  ],
  [
    "P-10",
    "Brave Search (Answer with AI)",
    "Brave",
    "busca com resumo",
    "pt-BR",
    "público",
    "manual",
    "",
    NV,
    "",
    "gratuito",
    "NOT_TESTED",
    "",
  ],
  [
    "P-11",
    "You.com",
    "You.com",
    "assistente com busca",
    "a verificar",
    "conta",
    "manual",
    "",
    NV,
    "",
    "gratuito/pago",
    "NOT_TESTED",
    "",
  ],
  [
    "P-12",
    "Grok com busca",
    "xAI",
    "assistente com busca",
    "a verificar",
    "conta",
    "manual",
    "",
    NV,
    "",
    "gratuito/pago",
    "NOT_TESTED",
    "",
  ],
].map((v) => Object.fromEntries(PLAT_COLS.map((c, i) => [c, v[i]])));
writeCsv(`${OUT}/platform_registry.csv`, PLAT_COLS, plataformas);

console.log(
  `ai_benchmark_250.csv: ${rows.length} perguntas (${naoMarcadas} sem marca)`,
  porCluster,
);
console.log("geográficas por zona:", porZona);
