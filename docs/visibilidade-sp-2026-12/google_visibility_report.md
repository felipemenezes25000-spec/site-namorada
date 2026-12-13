# Visibilidade no Google: orgânico, Maps, AI Overviews e Modo IA (seção 27)

Data: 12/12/2026 · Estado geral: **sem medição externa nesta rodada**. Este relatório mostra o que está pronto, o que foi feito no site para aumentar a elegibilidade e como medir.

## 1. Quatro superfícies, quatro medições

| Superfície        | Fonte válida                                                                   | Estado                      | Observação                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------ | --------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Orgânico          | Search Console (impressões, cliques, CTR, posição média por consulta e página) | `NOT_AVAILABLE`: sem acesso | Amostragem manual complementa, mas não substitui                                                                       |
| Maps / Local Pack | Amostragem manual por ponto de busca; Perfil da Empresa (estatísticas)         | `NOT_TESTED`                | Perfil da Dra. Ana depende da decisão D-15 (relação com a JP Clínica, em 09) e da elegibilidade em local compartilhado |
| AI Overviews      | Amostragem manual (`google_serp_benchmark.csv`)                                | `NOT_TESTED`                | Aparece só em parte das consultas; ausência não é falha                                                                |
| Modo IA           | Amostragem manual em conta neutra                                              | `NOT_TESTED`                | Disponível no Brasil em português desde 08/09/2025 (blog oficial do Google)                                            |

Nenhuma posição, nota ou taxa foi estimada.

## 2. O que já aumenta a elegibilidade (implementado e testado)

- Páginas por tratamento com resposta direta, autoria do consultório, data e dados estruturados válidos (versão 2.0.0).
- Infraestrutura das **150 páginas `/duvidas`** por assunto, cada uma com uma pergunta real, a resposta direta no topo e a página principal do assunto ligada. Ficam fora do ar até a aprovação da Dra. Ana. Sitemap, `llms.txt`, canonical e JSON-LD (`MedicalWebPage`, com `reviewedBy` só quando há revisão clínica registrada) são gerados sozinhos para as aprovadas.
- Entidade sem ambiguidade (nome completo, CRO, endereço, site) e trava contra o endereço antigo no build.
- Sem texto escondido, sem instruções para robôs, sem dados estruturados que não correspondam ao conteúdo visível.

## 3. Como medir (passo a passo)

**Search Console (quando houver acesso):**

1. Conferir a propriedade de domínio ou a de prefixo `https://www.draanabeatrizodonto.com.br/`.
2. Desempenho → Resultados da pesquisa: exportar 90 dias e 16 meses, com consultas, páginas, dispositivos e país. Separar consultas com e sem marca usando o filtro de regex `dra\.? ?ana|ana beatriz|draanabeatriz`.
3. Consultas com "bela vista" ou "itapeva" medem o resíduo do endereço antigo.
4. Indexação → Páginas e Sitemaps; Inspeção de URL das páginas principais e de cada lote de `/duvidas` publicado.
5. Guardar os arquivos exportados fora do Git se tiverem dados brutos; no repositório, só agregados com data.

**Amostragem manual (Maps, AI Overviews e Modo IA):**

1. Navegador em janela anônima, sem login (para o Modo IA, conta neutra), idioma pt-BR, localização definida no ponto de busca anotado.
2. Rodar as perguntas da amostra mensal (protocolo, seção 6), sem alterar a redação.
3. Preencher uma linha por consulta em `google_serp_benchmark.csv`: Local Pack (sim/não e posição da Dra. Ana), posição orgânica observada, AI Overview (sim/não, cita?, URLs), Modo IA (sim/não, cita?, URLs) e concorrentes vistos.
4. O painel `/admin/visibilidade` calcula as taxas por superfície.

## 4. Plano de maximização de citações (27.4)

Para cada pergunta pertinente do banco existe uma página-alvo (`target_url`). Prioridades:

1. Aprovar e publicar as páginas `/duvidas` de maior intenção (siso, implante, clareamento, primeira consulta, medo), 10 a 20 por semana.
2. Confirmar as pendências que travam textos (D-01 a D-08 do documento 09): duração, escopo de implante e cirurgia, urgência, horário.
3. Perfil da Empresa no Google, se a profissional for elegível em local compartilhado (checklist em 03, seção 7).
4. Referências legítimas (plano de autoridade), que é o que dá às IAs e ao Google fontes independentes sobre ela.

Limite: nenhum ajuste garante citação. O objetivo é ser a resposta certa nas perguntas em que ela de fato é pertinente.
