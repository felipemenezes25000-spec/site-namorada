/**
 * Gera docs/visibilidade-sp-2026-12/distritos_sp.csv: os 96 distritos oficiais do município de
 * São Paulo, com subprefeitura, região e área conforme a tabela "Regiões, Subprefeituras e Distritos
 * Municipais — 2023" (SMUL/Geoinfo), conferida em 12/12/2026. Quando o benchmark de concorrentes
 * existe, conta os concorrentes verificados por distrito.
 *
 * Uso: node scripts/visibilidade/distritos.mjs
 */
import { existsSync } from "node:fs";
import { readCsv, writeCsv } from "./csv.mjs";

const OUT_DIR = "docs/visibilidade-sp-2026-12";
const FONTE =
  "PMSP/SMUL-Geoinfo, Regiões, Subprefeituras e Distritos Municipais 2023 (https://drive.prefeitura.sp.gov.br/cidade/secretarias/upload/chamadas/regioes_subprefeituras_e_distritos_municipais_1702504900.htm), conferida em 2026-12-12; distritos pela Lei 11.220/1992";

// [região, subprefeitura, [[distrito, área km²], ...]]
const TABELA = [
  [
    "Centro",
    "Sé",
    [
      ["Bela Vista", 2.72],
      ["Bom Retiro", 4.21],
      ["Cambuci", 3.92],
      ["Consolação", 3.82],
      ["Liberdade", 3.65],
      ["República", 2.4],
      ["Santa Cecília", 3.76],
      ["Sé", 2.19],
    ],
  ],
  [
    "Leste",
    "Aricanduva/Formosa/Carrão",
    [
      ["Aricanduva", 6.96],
      ["Carrão", 7.9],
      ["Vila Formosa", 7.47],
    ],
  ],
  ["Leste", "Cidade Tiradentes", [["Cidade Tiradentes", 14.94]]],
  [
    "Leste",
    "Ermelino Matarazzo",
    [
      ["Ermelino Matarazzo", 9.39],
      ["Ponte Rasa", 6.6],
    ],
  ],
  [
    "Leste",
    "Guaianases",
    [
      ["Guaianases", 8.95],
      ["Lajeado", 8.82],
    ],
  ],
  [
    "Leste",
    "Itaim Paulista",
    [
      ["Itaim Paulista", 12.14],
      ["Vila Curuçá", 9.46],
    ],
  ],
  [
    "Leste",
    "Itaquera",
    [
      ["Cidade Líder", 10.36],
      ["Itaquera", 14.72],
      ["José Bonifácio", 14.57],
      ["Parque do Carmo", 15.46],
    ],
  ],
  [
    "Leste",
    "Mooca",
    [
      ["Água Rasa", 7.18],
      ["Belém", 6.05],
      ["Brás", 3.63],
      ["Mooca", 7.95],
      ["Pari", 2.73],
      ["Tatuapé", 8.51],
    ],
  ],
  [
    "Leste",
    "Penha",
    [
      ["Artur Alvim", 6.51],
      ["Cangaíba", 16.6],
      ["Penha", 11.48],
      ["Vila Matilde", 8.77],
    ],
  ],
  [
    "Leste",
    "São Mateus",
    [
      ["Iguatemi", 19.58],
      ["São Mateus", 12.82],
      ["São Rafael", 13.08],
    ],
  ],
  [
    "Leste",
    "São Miguel",
    [
      ["Jardim Helena", 9.15],
      ["São Miguel", 8.63],
      ["Vila Jacuí", 8.28],
    ],
  ],
  ["Leste", "Sapopemba", [["Sapopemba", 13.61]]],
  [
    "Leste",
    "Vila Prudente",
    [
      ["São Lucas", 9.68],
      ["Vila Prudente", 9.58],
    ],
  ],
  [
    "Norte",
    "Casa Verde/Cachoeirinha",
    [
      ["Cachoeirinha", 13.54],
      ["Casa Verde", 7.2],
      ["Limão", 6.46],
    ],
  ],
  [
    "Norte",
    "Freguesia/Brasilândia",
    [
      ["Brasilândia", 21.08],
      ["Freguesia do Ó", 11.0],
    ],
  ],
  [
    "Norte",
    "Jaçanã/Tremembé",
    [
      ["Jaçanã", 7.46],
      ["Tremembé", 57.51],
    ],
  ],
  [
    "Norte",
    "Perus",
    [
      ["Anhanguera", 33.55],
      ["Perus", 23.66],
    ],
  ],
  [
    "Norte",
    "Pirituba",
    [
      ["Jaraguá", 28.33],
      ["Pirituba", 17.22],
      ["São Domingos", 9.89],
    ],
  ],
  [
    "Norte",
    "Santana/Tucuruvi",
    [
      ["Mandaqui", 13.25],
      ["Santana", 13.09],
      ["Tucuruvi", 9.44],
    ],
  ],
  [
    "Norte",
    "Vila Maria/Vila Guilherme",
    [
      ["Vila Guilherme", 7.2],
      ["Vila Maria", 11.84],
      ["Vila Medeiros", 7.86],
    ],
  ],
  [
    "Oeste",
    "Butantã",
    [
      ["Butantã", 12.95],
      ["Morumbi", 11.49],
      ["Raposo Tavares", 12.44],
      ["Rio Pequeno", 9.54],
      ["Vila Sônia", 9.99],
    ],
  ],
  [
    "Oeste",
    "Lapa",
    [
      ["Barra Funda", 5.85],
      ["Jaguara", 4.58],
      ["Jaguaré", 6.58],
      ["Lapa", 10.28],
      ["Perdizes", 6.34],
      ["Vila Leopoldina", 6.99],
    ],
  ],
  [
    "Oeste",
    "Pinheiros",
    [
      ["Alto de Pinheiros", 7.46],
      ["Itaim Bibi", 10.03],
      ["Jardim Paulista", 6.19],
      ["Pinheiros", 8.32],
    ],
  ],
  [
    "Sul",
    "Campo Limpo",
    [
      ["Campo Limpo", 12.6],
      ["Capão Redondo", 13.77],
      ["Vila Andrade", 10.31],
    ],
  ],
  [
    "Sul",
    "Capela do Socorro",
    [
      ["Cidade Dutra", 27.97],
      ["Grajaú", 92.71],
      ["Socorro", 11.97],
    ],
  ],
  [
    "Sul",
    "Cidade Ademar",
    [
      ["Cidade Ademar", 12.34],
      ["Pedreira", 18.33],
    ],
  ],
  [
    "Sul",
    "Ipiranga",
    [
      ["Cursino", 12.03],
      ["Ipiranga", 11.01],
      ["Sacomã", 14.56],
    ],
  ],
  ["Sul", "Jabaquara", [["Jabaquara", 14.01]]],
  [
    "Sul",
    "M'Boi Mirim",
    [
      ["Jardim Ângela", 37.41],
      ["Jardim São Luís", 26.05],
    ],
  ],
  [
    "Sul",
    "Parelheiros",
    [
      ["Marsilac", 208.2],
      ["Parelheiros", 152.61],
    ],
  ],
  [
    "Sul",
    "Santo Amaro",
    [
      ["Campo Belo", 8.77],
      ["Campo Grande", 12.95],
      ["Santo Amaro", 16.04],
    ],
  ],
  [
    "Sul",
    "Vila Mariana",
    [
      ["Moema", 9.08],
      ["Saúde", 9.31],
      ["Vila Mariana", 8.6],
    ],
  ],
];

// Hipótese de planejamento (proximidade administrativa ao consultório, no distrito Freguesia do Ó),
// a validar com tempo de deslocamento medido. Não é distância nem demanda.
const PRIORIDADE = {
  "Freguesia/Brasilândia": "P1 — distrito/subprefeitura do consultório",
  "Casa Verde/Cachoeirinha": "P1 — subprefeitura vizinha (hipótese)",
  Pirituba: "P1 — subprefeitura vizinha (hipótese)",
  Lapa: "P2 — Oeste próxima ao Tietê (hipótese)",
  "Santana/Tucuruvi": "P2 — Norte",
  "Vila Maria/Vila Guilherme": "P2 — Norte",
  "Jaçanã/Tremembé": "P2 — Norte",
  Perus: "P2 — Norte",
};

const DECISAO_P1 =
  "b + a: FAQ geográfica nas páginas de contato/primeira consulta e seção na página municipal; sem página própria";
const DECISAO_OUTRAS =
  "a: citado só na seção da página municipal (rascunho), sem página própria por distrito";

function contarConcorrentes() {
  const arquivo = `${OUT_DIR}/concorrentes_sp_100_plus.csv`;
  if (!existsSync(arquivo)) return null;
  const contagem = new Map();
  for (const row of readCsv(arquivo)) {
    const d = (row.district || "").trim();
    if (d) contagem.set(d, (contagem.get(d) ?? 0) + 1);
  }
  return contagem;
}

const concorrentes = contarConcorrentes();
const rows = [];
for (const [regiao, sub, distritos] of TABELA) {
  for (const [nome, area] of distritos) {
    const prioridade = PRIORIDADE[sub] ?? "P3 — fora da proximidade; alcance orgânico municipal";
    rows.push({
      distrito: nome,
      subprefeitura: sub,
      macrozona: regiao,
      area_km2: area.toFixed(2).replace(".", ","),
      fonte_oficial: FONTE,
      populacao: "unknown",
      fonte_populacao:
        "não coletada; obter Censo 2022 por distrito (IBGE agregado por SMUL/Infocidade)",
      distancia_tempo_consultorio: "não medido",
      metodo_distancia:
        "a medir: rota de transporte público e de carro do centro do distrito à R. Rio Verde, 1029, em dia útil às 8h e às 18h, registrando ferramenta e data",
      prioridade_planejamento: prioridade,
      servicos_relevantes:
        "avaliação, limpeza, prevenção, restaurações, clareamento, avaliação de implante, cirurgia oral, dentes inclusos",
      concorrentes_verificados: concorrentes
        ? String(concorrentes.get(nome) ?? 0)
        : "não levantado",
      intencao_busca: prioridade.startsWith("P1")
        ? "proximidade (Maps/local pack) e orgânica"
        : "orgânica municipal por tratamento; Maps improvável pela distância",
      oportunidade: prioridade.startsWith("P1")
        ? "alta para Maps e orgânico local"
        : prioridade.startsWith("P2")
          ? "média: orgânico por tratamento"
          : "baixa a média: orgânico por tratamento e marca",
      decisao_arquitetura: prioridade.startsWith("P1") ? DECISAO_P1 : DECISAO_OUTRAS,
      justificativa:
        "Um único consultório (Vila Bruna). Página por distrito sem informação própria seria página de porta (doorway); só há conteúdo verdadeiro sobre como chegar, que depende de trajeto medido.",
    });
  }
}

if (rows.length !== 96) throw new Error(`esperados 96 distritos, gerados ${rows.length}`);
const porRegiao = rows.reduce(
  (acc, r) => ({ ...acc, [r.macrozona]: (acc[r.macrozona] ?? 0) + 1 }),
  {},
);
writeCsv(`${OUT_DIR}/distritos_sp.csv`, Object.keys(rows[0]), rows);
console.log(`distritos_sp.csv: ${rows.length} distritos`, porRegiao);
