// Vercel Function: /datajud/:alias (mesma lógica de netlify/functions/datajud.mts).
// Só aceita consulta por NÚMERO de processo, não guarda nem registra nada.
// Chave pública divulgada pelo CNJ em https://datajud-wiki.cnj.jus.br/api-publica/acesso (pode ser trocada pela variável DATAJUD_KEY).
const CHAVE_PUBLICA_CNJ = "cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw=="
const ALIAS = /^(tj[a-z]{2}|tjdft|trf[1-6]|trt([1-9]|1[0-9]|2[0-4])|tre-[a-z]{2,3}|stj|tjm(mg|rs|sp))$/
const json = (o, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } })

export async function POST(request) {
  const alias = String(new URL(request.url).searchParams.get("alias") || "")
  const env = process.env
  if (!ALIAS.test(alias)) return json({ erro: "tribunal não suportado" }, 400)
  let numero = ""
  try { numero = String((await request.json()).numero || "").replace(/\D/g, "") } catch { return json({ erro: "corpo inválido" }, 400) }
  if (numero.length !== 20) return json({ erro: "número do processo deve ter 20 dígitos" }, 400)
  const r = await fetch(`https://api-publica.datajud.cnj.jus.br/api_publica_${alias}/_search`, {
    method: "POST",
    headers: { Authorization: "APIKey " + (env.DATAJUD_KEY || CHAVE_PUBLICA_CNJ), "Content-Type": "application/json" },
    body: JSON.stringify({ size: 5, query: { match: { numeroProcesso: numero } } }),
  })
  return new Response(await r.text(), { status: r.status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } })
}
export const GET = () => json({ erro: "use POST" }, 405)
