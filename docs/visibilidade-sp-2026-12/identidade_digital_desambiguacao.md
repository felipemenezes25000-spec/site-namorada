# Identidade digital, desambiguação e proteção da marca pessoal (seção 31)

Data: 12/12/2026 · Fatos de base: `docs/redesign-seo-2026-12/03_MATRIZ_IDENTIDADE_E_SEO_LOCAL.md` (matriz de fatos, JP Clínica, Lattes) e `src/lib/site-config.ts`.

## 1. Grafo de entidades no site (estado atual, conferido no código)

| Entidade                  | `@id` no JSON-LD                                 | O que afirma                                                         | Situação                                                                    |
| ------------------------- | ------------------------------------------------ | -------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `Person`                  | `https://www.draanabeatrizodonto.com.br/#person` | Dra. Ana Beatriz Lemos Souza, cirurgiã-dentista, CRO-SP 177801       | Publicado; credenciais além da graduação aguardam certificado (09)          |
| `Dentist` (LocalBusiness) | `…/#dentist`                                     | Atendimento particular no endereço da Vila Bruna; `founder` → Person | Publicado; modelagem final depende da relação com a JP Clínica (D-15 de 09) |
| `WebSite`                 | `…/#website`                                     | Site oficial                                                         | Publicado                                                                   |
| `MedicalWebPage`          | `<url>#webpage`                                  | Páginas informativas; `publisher` → Dentist                          | Publicado; `reviewedBy` só nas páginas /duvidas com aprovação clínica       |
| `BreadcrumbList`          | `<url>#breadcrumb`                               | Trilha de navegação                                                  | Publicado                                                                   |

Regras mantidas: sem `AggregateRating`, `Review`, preço, horário ou especialidade; `sameAs` só para perfis oficiais da própria Dra. Ana (hoje o Instagram oficial; Lattes e LinkedIn entram quando ela confirmar que quer vincular).

## 2. Separação da JP Clínica

O endereço da R. Rio Verde, 1029, coincide com o da JP Clínica Odontológica, que a apresenta em sua comunicação (ver 03, seção 4). Até a Dra. Ana definir a relação (decisão D-15 de 09):

- O site pessoal não copia avaliações, número de reviews, fotos, CNPJ, equipe, horários nem serviços da JP.
- Não há link cruzado que sugira propriedade comum.
- O Perfil da Empresa no Google da JP **não** é reivindicado nem usado como se fosse dela.
- O benchmark de concorrentes exclui a JP Clínica (é o local onde ela atende).

## 3. Dados antigos (Bela Vista / R. Itapeva)

| Ocorrência                             | Classificação                                      | Ação                                                                                                                                                                             |
| -------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Código e HTML atual do site            | Nenhuma (checada por `check-site`, termo proibido) | Mantida a trava no build                                                                                                                                                         |
| Resultados antigos de busca (snippets) | Cache de buscador                                  | Pedir nova indexação das páginas alteradas no Search Console (quando houver acesso); não prometer remoção imediata                                                               |
| Perfis externos e diretórios           | Não auditado nesta rodada                          | Levantar com a Dra. Ana; corrigir só fontes sob controle autorizado                                                                                                              |
| Respostas de IA                        | A medir                                            | Q-276 ("A Dra. Ana Beatriz atende na Bela Vista?"), Q-102 (Bela Vista) e Q-111 (Avenida Paulista) medem se a IA repete o endereço antigo; Q-277 mede a confusão com a JP Clínica |

## 4. Homônimos

"Ana Beatriz" é um nome comum. Os sinais que separam a profissional de homônimos: nome completo (Ana Beatriz **Lemos Souza**), CRO-SP 177801, domínio oficial e endereço. O benchmark mede `entity_name_ok`, `entity_cro_ok` e `entity_address_ok` separadamente. Respostas que juntem a Dra. Ana a outra pessoa contam como erro factual (`hallucination_rate`) e vão para revisão por uma segunda pessoa antes de entrar no relatório.

## 5. Consistência (NAP) a manter em todas as fontes

Nome: Dra. Ana Beatriz Lemos Souza · Profissão: cirurgiã-dentista · CRO-SP 177801 · Endereço: R. Rio Verde, 1029, Vila Bruna, São Paulo - SP, 02934-201 · Telefone/WhatsApp: (11) 93922-2289 · Site: https://www.draanabeatrizodonto.com.br · Alcance: pacientes de todas as regiões de São Paulo, atendidos nesse único consultório (confirmado pela equipe em 12/12/2026)

Em perfis externos, a frase de alcance deve vir sempre junto do endereço único ("atende pacientes de toda a cidade no consultório da Vila Bruna"), nunca como lista de bairros que sugira unidades.

Fonte única no código: `src/lib/site-config.ts` (header, footer, contato, schema, `llms.txt`, sitemap e páginas `/duvidas` leem dali).

## 6. Pendências

D-15 (relação com a JP), confirmação de perfis oficiais para `sameAs`, levantamento de diretórios externos e o pedido de correção dos que ainda mostram Bela Vista. Todas dependem da Dra. Ana. Nenhum cadastro ou contato externo foi feito.
