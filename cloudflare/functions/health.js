export const onRequestGet = () => Response.json({ ok: true, servico: "kunha-cloudflare" }, { headers: { "Cache-Control": "no-store" } })
