// Proxy da Lumina para a API Pública do DataJud (CNJ). Serve no mesmo endereço do app: /datajud/:tribunal e /health.
// Só aceita consulta por NÚMERO de processo (nunca por nome), não guarda nem registra nada.
// Chave pública divulgada pelo CNJ em https://datajud-wiki.cnj.jus.br/api-publica/acesso .
// Se o CNJ trocar a chave, defina a variável DATAJUD_KEY no Netlify (escopo Functions) e publique de novo.
import type { Config, Context } from "@netlify/functions"

const CHAVE_PUBLICA_CNJ = "cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw=="
const ALIAS = /^(tj[a-z]{2}|tjdft|trf[1-6]|trt([1-9]|1[0-9]|2[0-4])|tre-[a-z]{2,3}|stj|tjm(mg|rs|sp))$/
const json = (o: unknown, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } })

export default async (req: Request, context: Context) => {
  const url = new URL(req.url)
  if (url.pathname === "/health") return json({ ok: true, servico: "lumina-datajud" })
  if (req.method !== "POST") return json({ erro: "use POST" }, 405)
  const alias = context.params.alias || ""
  if (!ALIAS.test(alias)) return json({ erro: "tribunal não suportado" }, 400)
  let numero = ""
  try { numero = String((await req.json()).numero || "").replace(/\D/g, "") } catch { return json({ erro: "corpo inválido" }, 400) }
  if (numero.length !== 20) return json({ erro: "número do processo deve ter 20 dígitos" }, 400)
  const r = await fetch(`https://api-publica.datajud.cnj.jus.br/api_publica_${alias}/_search`, {
    method: "POST",
    headers: { Authorization: "APIKey " + (Netlify.env.get("DATAJUD_KEY") || CHAVE_PUBLICA_CNJ), "Content-Type": "application/json" },
    body: JSON.stringify({ size: 5, query: { match: { numeroProcesso: numero } } }),
  })
  return new Response(await r.text(), { status: r.status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } })
}

export const config: Config = { path: ["/datajud/:alias", "/health"], method: ["GET", "POST"] }
