/**
 * Avisa o IndexNow (Bing, Yandex e outros que usam o protocolo) sobre URLs novas ou alteradas.
 * O Google não usa IndexNow: para ele valem o sitemap e o Search Console.
 *
 * A chave é pública por definição: o arquivo public/<chave>.txt prova que o domínio é nosso. Não
 * remova o arquivo enquanto usar o IndexNow.
 *
 * Uso:
 *   node scripts/indexnow.mjs                 → todas as URLs do sitemap em produção
 *   node scripts/indexnow.mjs /duvidas/x /y   → só os caminhos informados
 * Mande só o que mudou; repetir URLs sem mudança não acelera nada.
 */
const HOST = "www.draanabeatrizodonto.com.br";
const ORIGEM = `https://${HOST}`;
const KEY = "2258c48420e939c0f185e86975e51863";
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function urlsDoSitemap() {
  const xml = await (await fetch(`${ORIGEM}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const caminhos = process.argv.slice(2);
const urlList = caminhos.length
  ? caminhos.map((p) => new URL(p, ORIGEM).href)
  : await urlsDoSitemap();

// A chave precisa estar no ar antes do envio.
const chave = await fetch(`${ORIGEM}/${KEY}.txt`);
if (!chave.ok || (await chave.text()).trim() !== KEY) {
  console.error(
    `Chave não encontrada em ${ORIGEM}/${KEY}.txt (status ${chave.status}). Publique antes.`,
  );
  process.exit(1);
}

const fora = urlList.filter((u) => new URL(u).host !== HOST);
if (fora.length) {
  console.error("URLs de outro domínio:", fora);
  process.exit(1);
}

const r = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGEM}/${KEY}.txt`, urlList }),
});
// 200 = recebido; 202 = recebido, chave em validação; 4xx = recusado (ver a documentação).
console.log(`IndexNow: HTTP ${r.status} ${r.statusText} · ${urlList.length} URL(s) enviada(s)`);
const corpo = await r.text();
if (corpo) console.log(corpo.slice(0, 500));
process.exit(r.status === 200 || r.status === 202 ? 0 : 1);
