# Participação nas respostas (share of voice): Dra. Ana × concorrentes

Data: 12/12/2026 · Estado: **`NOT_TESTED`**. Nenhuma rodada de IA ou de Google foi executada, então não existe participação medida. Este documento define o cálculo e a linha de base de concorrência usada quando houver dados.

## 1. Definição

Nas respostas **válidas** a perguntas **sem marca**, para cada plataforma e recorte (tema, região):

`participação = menções da Dra. Ana / (menções da Dra. Ana + menções de concorrentes)`

- Uma resposta pode mencionar vários concorrentes; cada nome conta uma vez por resposta.
- Concorrente = qualquer clínica ou profissional citado (não só os 148 da base). Os nomes que batem com `concorrentes_sp_100_plus.csv` recebem o `competitor_id`.
- Recortes com menos de 20 respostas válidas são exibidos, mas sem leitura de tendência.
- Perguntas de controle fora do escopo e perguntas com marca ficam fora da conta.

Implementação: `competitor_share_of_voice` em `src/lib/visibilidade.ts`, exibido em `/admin/visibilidade` com numerador e denominador.

## 2. Base de concorrência (para interpretar a participação)

| Região | Concorrentes levantados | Mediana do score interno (0–10) | Disputa                                                     |
| ------ | ----------------------: | ------------------------------: | ----------------------------------------------------------- |
| Norte  |                      28 |                               7 | Proximidade (Maps) e orgânico local                         |
| Sul    |                      35 |                               6 | Orgânico municipal por assunto                              |
| Leste  |                      28 |                               7 | Orgânico municipal por assunto                              |
| Oeste  |                      33 |                               7 | Orgânico municipal por assunto                              |
| Centro |                      24 |                               8 | Orgânico municipal; risco de confusão com o endereço antigo |

Achado útil antes de qualquer rodada: 37 dos 115 domínios concorrentes (32%) já publicam `llms.txt`, e a maioria tem sitemap e JSON-LD. A vantagem técnica do site da Dra. Ana não é exclusiva. A diferença tem de vir de respostas melhores, revisadas e por assunto, e de autoridade verificável.

## 3. Leitura honesta

- Participação baixa em perguntas da Sul, da Leste ou de urgência longe é esperada e pode ser a resposta correta.
- Participação em perguntas de controle (ortodontia, 24 h, Guarulhos) é **erro**, não sucesso.
- Comparar rodadas só com o mesmo banco (v1), as mesmas plataformas e o mesmo método.
