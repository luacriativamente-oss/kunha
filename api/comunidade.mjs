// Vercel Function: /comunidade. Comunidade anônima da Kunhã.
// Mesmas regras da versão Netlify (netlify/functions/comunidade.mts):
//  - sem cadastro, login, e-mail ou telefone; o apelido é sorteado no celular;
//  - não grava IP, aparelho nem localização: só texto, tema, apelido e hora;
//  - recusa telefone, e-mail, link, @perfil e CPF; com 3 denúncias a mensagem some.
// As conversas ficam num Upstash Redis ligado ao projeto na Vercel (Storage > Upstash for Redis, plano grátis).
// A ligação cria as variáveis KV_REST_API_URL e KV_REST_API_TOKEN (ou UPSTASH_REDIS_REST_URL/TOKEN).
// Sem elas, a comunidade avisa que abre em breve.
const TEMAS = ["amor", "mensagem", "constrangida", "desabafo", "dicas"]
const LIMITE_DENUNCIAS = 3
const json = (o, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } })
const limpa = (s, max) => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, max)
const apelidoOk = (s) => { const a = limpa(s, 30); return /^[A-Za-zÀ-ÿ]+( [A-Za-zÀ-ÿ]+)? \d{1,3}$/.test(a) ? a : "Anônima" }
const novoId = () => Date.now().toString(36) + "-" + crypto.randomUUID().slice(0, 8)

function problema(t) {
  if (t.length < 3) return "Escreva um pouco mais."
  if (/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|br|net|org|me|ly|io|app)\b)/i.test(t)) return "Para sua segurança, não coloque links."
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(t)) return "Para sua segurança, não coloque e-mail."
  if (/(^|\s)@[A-Za-z0-9_.]{3,}/.test(t)) return "Para sua segurança, não coloque @ de perfil."
  if ((t.replace(/[\s().\-+]/g, "").match(/\d{8,}/) || []).length) return "Para sua segurança, não coloque telefone, CPF ou outros números grandes."
  return ""
}
const publica = (c) => ({
  id: c.id, tema: c.tema, apelido: c.apelido, texto: c.texto, em: c.em, abracos: c.abracos,
  respostas: c.respostas.filter((r) => r.den < LIMITE_DENUNCIAS).map(({ den, ...r }) => r),
})

// Redis pela API REST da Upstash (sem pacote extra).
function redis() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  const cmd = async (...c) => {
    const r = await fetch(url, { method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify(c.map(String)) })
    const j = await r.json()
    if (!r.ok || j.error) throw new Error(j.error || "redis")
    return j.result
  }
  return {
    get: async (id) => { const v = await cmd("GET", "kunha:c:" + id); return v ? JSON.parse(v) : null },
    put: async (c, nova) => { await cmd("SET", "kunha:c:" + c.id, JSON.stringify(c)); if (nova) await cmd("ZADD", "kunha:cs", c.em, c.id) },
    recentes: async (n) => {
      const ids = await cmd("ZRANGE", "kunha:cs", 0, n - 1, "REV")
      if (!ids?.length) return []
      return (await cmd("MGET", ...ids.map((i) => "kunha:c:" + i))).filter(Boolean).map((v) => JSON.parse(v))
    },
  }
}

const fechado = () => json({ erro: "A comunidade abre em breve. Enquanto isso, se precisar de ajuda agora, ligue 180." }, 503)

export async function GET() {
  const db = redis(); if (!db) return fechado()
  try {
    const lista = await db.recentes(80)
    return json({ conversas: lista.filter((c) => c.den < LIMITE_DENUNCIAS).slice(0, 60).map(publica) })
  } catch { return json({ erro: "Não deu para abrir as conversas agora. Tente de novo." }, 502) }
}

export async function POST(req) {
  const db = redis(); if (!db) return fechado()
  let b
  try { b = await req.json() } catch { return json({ erro: "Pedido inválido." }, 400) }
  const acao = String(b?.acao || "")
  try {
    if (acao === "publicar") {
      const texto = limpa(b.texto, 800), tema = TEMAS.includes(b.tema) ? b.tema : "desabafo"
      const p = problema(texto); if (p) return json({ erro: p }, 400)
      const c = { id: novoId(), tema, apelido: apelidoOk(b.apelido), texto, em: Date.now(), abracos: 0, den: 0, respostas: [] }
      await db.put(c, true)
      return json({ ok: true, conversa: publica(c) })
    }
    const cid = String(b?.id || "")
    if (!/^[a-z0-9]+-[a-f0-9]{8}$/.test(cid)) return json({ erro: "Conversa não encontrada." }, 404)
    const c = await db.get(cid)
    if (!c) return json({ erro: "Conversa não encontrada." }, 404)
    if (acao === "responder") {
      const texto = limpa(b.texto, 600)
      const p = problema(texto); if (p) return json({ erro: p }, 400)
      if (c.respostas.length >= 200) return json({ erro: "Esta conversa está cheia." }, 400)
      c.respostas.push({ id: novoId(), apelido: apelidoOk(b.apelido), texto, em: Date.now(), den: 0 })
    } else if (acao === "abraco") {
      c.abracos = Math.min(c.abracos + 1, 99999)
    } else if (acao === "denunciar") {
      const rid = String(b?.resposta || "")
      if (rid) { const r = c.respostas.find((x) => x.id === rid); if (r) r.den++ } else c.den++
    } else return json({ erro: "Ação desconhecida." }, 400)
    await db.put(c, false)
    return json({ ok: true, conversa: c.den < LIMITE_DENUNCIAS ? publica(c) : null })
  } catch { return json({ erro: "Não deu certo agora. Tente de novo." }, 502) }
}
