# Fluxo editorial: rascunho gerado por IA → revisão da Dra. Ana → publicação

Versão do fluxo: 12/12/2026 · Código: `src/lib/editorial.ts` (regras), `src/lib/editorial-store.ts` (banco), `src/app/admin/conteudo/` (telas e ações), `supabase/editorial.sql` (tabelas e transações), `src/lib/duvidas.ts` (o que pode ir ao ar).

## 1. Princípio

A IA escreve; a Dra. Ana decide. Nenhum rascunho fica público sem as aprovações registradas, e nenhuma etapa publica sozinha: publicar é um passo humano no Git e no deploy.

## 2. Papéis

| Papel    | Como entra                                                                  | O que pode fazer                                                                                                                                   |
| -------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Equipe   | `ADMIN_PASSWORD`                                                            | Importar rascunhos, editar (gera versão nova), confirmar fatos (com a fonte da confirmação), pedir alterações, arquivar, registrar a URL publicada |
| Revisora | `REVISORA_PASSWORD`, com `REVISORA_NOME` e `REVISORA_REGISTRO` configurados | Tudo o que a equipe faz, mais **aprovar a revisão clínica**, **aprovar a revisão editorial**, rejeitar e reabrir                                   |

A mesma pessoa (a Dra. Ana) aprova as duas camadas, mas cada aprovação é uma ação separada, com evento próprio na trilha. A aprovação editorial não substitui a clínica (seção 30.3 do briefing). A revisão jurídica e ética, quando necessária (preço, imagem, título, depoimento), fica registrada como comentário e precisa estar resolvida antes da aprovação editorial. O painel não tem um papel jurídico próprio.

## 3. Estados

Estado derivado dos marcadores de versão, nunca editado à mão:

| Estado                   | Quando                                                        |
| ------------------------ | ------------------------------------------------------------- |
| `NEEDS_FACT_CHECK`       | Há afirmações a confirmar (horário, duração, escopo, idade)   |
| `NEEDS_CLINICAL_REVIEW`  | Exige revisão clínica e ela ainda não foi dada à versão atual |
| `APPROVED_EDITORIAL`     | Editorial aprovada; falta a clínica                           |
| `APPROVED_CLINICAL`      | Clínica aprovada; falta a editorial                           |
| `NEEDS_EDITORIAL_REVIEW` | Só exige a editorial e ela ainda não foi dada                 |
| `CHANGES_REQUESTED`      | Alguém pediu alterações na versão atual                       |
| `APPROVED_TO_PUBLISH`    | Todas as aprovações exigidas para a versão atual              |
| `PUBLISHED`              | A URL foi registrada depois do deploy desta versão            |
| `REJECTED` / `ARCHIVED`  | Fechado; só a revisora reabre                                 |
| `IDEA` / `GENERATED`     | Reservados para pautas e itens criados sem texto completo     |

Regras que o código garante e os testes cobrem (`src/lib/editorial.test.ts`):

- Toda edição cria uma versão nova (v1, v2…), imutável, com hash SHA-256 do texto. As aprovações apontam para a versão aprovada; **qualquer mudança de texto invalida as aprovações anteriores**. Não existe edição "pequena" que preserve a aprovação.
- Fatos pendentes bloqueiam as duas aprovações. Um pedido de alterações bloqueia as aprovações até a próxima versão.
- Confirmar fatos, pedir alterações, rejeitar e reabrir exigem comentário.
- Só item liberado (`APPROVED_TO_PUBLISH`) pode receber a URL de publicação, e só no domínio oficial.
- Gravação numa transação com conferência da versão esperada: se duas pessoas agirem ao mesmo tempo, a segunda recebe aviso de conflito e nada é gravado pela metade.
- Versões, eventos e comentários só aceitam inclusão (gatilho no banco). O histórico registra quem fez cada ação, com papel, nome, registro profissional, data, versão e comentário.

## 4. Passo a passo

1. **Ativar (uma vez):** rodar `supabase/schema.sql` (se ainda não rodou) e `supabase/editorial.sql` no SQL Editor do Supabase; configurar `REVISORA_PASSWORD`, `REVISORA_NOME` ("Dra. Ana Beatriz Lemos Souza") e `REVISORA_REGISTRO` ("CRO-SP 177801") na Vercel; fazer deploy.
2. **Importar (com o login da revisora, porque o arquivo traz textos já aprovados no lote de 12/12/2026):** em `/admin/conteudo`, clicar em "Importar rascunhos do repositório". A importação é idempotente: um item que já existe nunca é sobrescrito. Por isso, importe uma vez, depois de rodar o SQL, antes de qualquer edição na central. Com o login da equipe, a importação de textos já aprovados é recusada.
3. **Revisar:** a Dra. Ana entra com a senha dela e cai direto na fila. Ela filtra por estado, tema, serviço, região ou risco, abre o item, lê a prévia da página e o texto completo, vê os fatos a confirmar em destaque, comenta trechos, edita, pede alterações, aprova ou rejeita.
4. **Liberar para publicar:** quando as aprovações exigidas existem para a versão atual, o item fica `APPROVED_TO_PUBLISH`.
5. **Publicar (humano, no Git):** baixar "páginas liberadas (JSON para publicação)" na fila, substituir `src/content/duvidas-publicadas.json`, rodar `npm run verify`, conferir o diff e fazer o deploy. O build **falha** se uma entrada não tiver a aprovação editorial, a clínica (quando exigida, com registro) ou se o texto não bater com o hash aprovado.
6. **Registrar:** depois do deploy, conferir a URL no ar e clicar em "Registrar publicação" no item.

Se um texto publicado for editado depois, a página continua no ar com a última versão aprovada, e a versão nova entra na fila. A exportação usa a versão publicada até a nova ser aprovada.

## 5. O que aparece na página publicada

- H1 = pergunta; abertura = resposta direta; corpo; aviso de que a informação é geral; link para a página principal do assunto; fontes (só URLs verificadas); outras dúvidas do mesmo tema; fecho com WhatsApp com mensagem genérica.
- Linha de revisão: "Texto revisado pela Dra. Ana Beatriz Lemos Souza, CRO-SP 177801. Revisado em …", **só** quando há aprovação clínica registrada. No JSON-LD, `reviewedBy` e `lastReviewed` só nesse caso.
- Sitemap e `llms.txt` incluem `/duvidas` e cada página aprovada. Sem nenhuma aprovada, `/duvidas` responde 404 e nada entra no sitemap.

## 6. Ritmo recomendado

Aprovar e publicar em lotes de 10 a 20 páginas por semana, começando pelas de maior intenção (primeira consulta, siso, implante, clareamento, medo de dentista). Publicar 150 páginas de uma vez, mesmo aprovadas, parece conteúdo em escala para o Google e dificulta medir o efeito de cada lote.

## 7. Modo de demonstração

Sem Supabase e fora de produção, `/admin/conteudo` mostra os rascunhos do CSV do repositório em modo somente leitura. Os botões aparecem para conferir o fluxo, mas nada é gravado. Em produção sem banco, a tela avisa que a central não está configurada.

## 8. Segurança e privacidade

- Acesso só com sessão (cookie HttpOnly, SameSite estrito, `__Host-` em produção, 8 h); senha errada conta no bloqueio por IP; a sessão guarda o papel, assinado.
- Server Actions do Next recusam chamadas de outra origem; toda ação revalida papel e estado no servidor.
- Tabelas com RLS ligada e sem políticas: só a service role do servidor lê e grava; as funções não ficam expostas aos papéis públicos.
- Os rascunhos não contêm dados de pacientes; o log do servidor só registra códigos de erro.
- `/admin` responde com `noindex` e `no-store`.

## 9. Pendências

- Rodar `supabase/editorial.sql` e configurar as variáveis (decisão e acesso da equipe).
- Rascunhos institucionais e de artigo (`conteudos_gerados/*.md`) são revisados como arquivo: não entram na fila nesta versão.
- Os papéis valem por senha, não por pessoa. Se outra dentista passar a revisar, ela precisa de senha própria e do próprio nome e registro (isso pede um ajuste de código).
