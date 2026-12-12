// Worker da Kunhã na Cloudflare: serve o app (assets.js) e as mesmas funções da versão Pages.
import ARQ from "./assets.js"
import * as pessoa from "../functions/pessoa.js"
import * as datajud from "../functions/datajud/[alias].js"
import * as comunidade from "../functions/comunidade.js"
import * as health from "../functions/health.js"

const VIDEOS = "https://kunha.vercel.app"
const SEG = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "X-Frame-Options": "DENY", "Permissions-Policy": "camera=(self), microphone=(self), geolocation=(self)" }
const bin = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
const comSeg = (r) => { const h = new Headers(r.headers); for (const [k, v] of Object.entries(SEG)) h.set(k, v); return new Response(r.body, { status: r.status, headers: h }) }
const chama = (mod, ctx) => { const m = ctx.request.method; const f = mod["onRequest" + m[0] + m.slice(1).toLowerCase()] || mod.onRequest; return f ? f(ctx) : Response.json({ erro: "método não aceito" }, { status: 405 }) }

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const p = url.pathname
    if (p === "/pessoa") {
      // O CNJ recusa consultas de servidores fora do Brasil (403). Nesse caso, pede à versão Vercel, que roda em São Paulo.
      const r = await chama(pessoa, { request, env, params: {} })
      if (r.status === 200) {
        const j = await r.clone().json().catch(() => null)
        if (j && j.comunica && !j.comunica.ok) {
          try { const v = await fetch(VIDEOS + "/pessoa" + url.search, { signal: AbortSignal.timeout(20000) }); if (v.ok) return comSeg(new Response(await v.text(), { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } })) } catch {}
        }
      }
      return comSeg(r)
    }
    if (p === "/health") return comSeg(await chama(health, { request, env, params: {} }))
    // Contas e painel Adm ficam no Vercel (armazenamento privado em São Paulo): repassa só método, busca e corpo.
    if (p === "/conta" || p === "/admin-api") {
      const init = { method: request.method, headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(20000) }
      if (request.method === "POST") init.body = (await request.text()).slice(0, 20000)
      try { const v = await fetch(VIDEOS + p + url.search, init); return comSeg(new Response(await v.text(), { status: v.status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } })) }
      catch { return comSeg(Response.json({ erro: "O servidor de contas não respondeu. Tente de novo." }, { status: 503 })) }
    }
    if (p === "/comunidade") return comSeg(await chama(comunidade, { request, env, params: {} }))
    const dj = p.match(/^\/datajud\/([^/]+)$/)
    if (dj) return comSeg(await chama(datajud, { request, env, params: { alias: dj[1] } }))
    if (p.startsWith("/video/")) return Response.redirect(VIDEOS + p, 302)
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("método não aceito", { status: 405 })
    const chave = p.endsWith("/") ? p + "index.html" : p
    const a = ARQ[chave] || ARQ[chave + ".html"]
    if (!a) return comSeg(new Response("Página não encontrada", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } }))
    const h = { "Content-Type": a.t, "Cache-Control": chave === "/sw.js" || a.t.startsWith("text/html") ? "no-cache" : "public, max-age=3600" }
    return comSeg(new Response(request.method === "HEAD" ? null : a.s ?? bin(a.b), { headers: h }))
  },
}
