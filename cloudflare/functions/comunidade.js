// Comunidade anônima na Cloudflare.
// A conta Cloudflare não tem KV nem D1, então esta função repassa o pedido para a comunidade
// que já roda no Vercel (kunha.vercel.app/comunidade). Assim as conversas são as mesmas nos dois endereços.
// Nada é guardado aqui: não repassamos IP, cookies nem cabeçalhos do aparelho, só o método, a busca e o corpo.
const ORIGEM = "https://kunha.vercel.app/comunidade"
const json = (o, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } })

export async function onRequest({ request }) {
  if (!["GET", "POST"].includes(request.method)) return json({ erro: "método não aceito" }, 405)
  const u = new URL(request.url)
  const destino = ORIGEM + u.search
  const init = { method: request.method, headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(15000) }
  if (request.method === "POST") init.body = (await request.text()).slice(0, 20000)
  try {
    const r = await fetch(destino, init)
    return new Response(await r.text(), { status: r.status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } })
  } catch {
    return json({ erro: "A comunidade está fora do ar agora. Se precisar de ajuda, ligue 180." }, 503)
  }
}
