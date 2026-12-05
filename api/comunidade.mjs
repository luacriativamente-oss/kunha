// Vercel Function: /comunidade. Comunidade anônima da Kunhã.
// Mesmas regras da versão Netlify (netlify/functions/comunidade.mts):
//  - sem cadastro, login, e-mail ou telefone; o apelido é sorteado no celular;
//  - não grava IP, aparelho nem localização: só texto, tema, apelido e hora;
//  - recusa telefone, e-mail, link, @perfil e CPF; com 3 denúncias a mensagem some.
// Onde as conversas ficam: no Vercel Blob ligado ao projeto (variável BLOB_READ_WRITE_TOKEN); veja blobDb abaixo.
// Se um Upstash Redis for ligado (KV_REST_API_URL/TOKEN), ele é usado no lugar.
// Sem nenhum dos dois, a comunidade avisa que abre em breve.
import { put, list } from "@vercel/blob"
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

// Cada lugar de guardar oferece: lista(n) (conversas completas, com denúncias), uma(id), nova(c), responder(id, r), abraco(id), denunciar(id, rid).

// Upstash Redis pela API REST (sem pacote extra): uma chave por conversa.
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
  const uma = async (id) => { const v = await cmd("GET", "kunha:c:" + id); return v ? JSON.parse(v) : null }
  const grava = (c) => cmd("SET", "kunha:c:" + c.id, JSON.stringify(c))
  const muda = async (id, f) => { const c = await uma(id); if (!c) return null; f(c); await grava(c); return c }
  return {
    lista: async (n) => {
      const ids = await cmd("ZRANGE", "kunha:cs", 0, n - 1, "REV")
      if (!ids?.length) return []
      return (await cmd("MGET", ...ids.map((i) => "kunha:c:" + i))).filter(Boolean).map((v) => JSON.parse(v))
    },
    uma,
    nova: async (c) => { await grava(c); await cmd("ZADD", "kunha:cs", c.em, c.id) },
    responder: (id, r) => muda(id, (c) => c.respostas.push(r)),
    abraco: (id) => muda(id, (c) => { c.abracos = Math.min(c.abracos + 1, 99999) }),
    denunciar: (id, rid) => muda(id, (c) => { if (rid) { const r = c.respostas.find((x) => x.id === rid); if (r) r.den++ } else c.den++ }),
  }
}

// Vercel Blob (variável BLOB_READ_WRITE_TOKEN): nada é regravado, cada ação vira um arquivo novo.
//   comunidade/c/<conversa>.json             a conversa
//   comunidade/r/<conversa>/<resposta>.json  uma resposta
//   comunidade/a/<conversa>/<id>             um "Te entendo"
//   comunidade/d/<conversa>/<alvo>/<id>      uma denúncia (alvo = "c" para a conversa ou o id da resposta)
// Assim duas pessoas nunca apagam a ação uma da outra.
const RAIZ = "comunidade/"
const conteudo = new Map() // arquivos não mudam, então dá para guardar na memória
let cacheLista = null
function blobDb() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null
  const grava = (caminho, dados) => put(RAIZ + caminho, dados === undefined ? "1" : JSON.stringify(dados), {
    access: "public", addRandomSuffix: false, contentType: dados === undefined ? "text/plain" : "application/json",
  }).then(() => { cacheLista = null })
  const ler = async (b) => {
    if (!conteudo.has(b.pathname)) {
      const r = await fetch(b.url); if (!r.ok) return null
      conteudo.set(b.pathname, await r.json())
    }
    return conteudo.get(b.pathname)
  }
  const tudo = async () => {
    if (cacheLista && Date.now() - cacheLista.em < 5000) return cacheLista.mapa
    const blobs = []
    let cursor
    for (let i = 0; i < 10; i++) {
      const r = await list({ prefix: RAIZ, limit: 1000, cursor })
      blobs.push(...r.blobs); if (!r.hasMore) break; cursor = r.cursor
    }
    const mapa = new Map(), resps = [], abr = [], dens = []
    for (const b of blobs) {
      const p = b.pathname.slice(RAIZ.length).split("/")
      if (p[0] === "c" && p.length === 2) mapa.set(p[1].replace(/\.json$/, ""), { b, respostas: [], abracos: 0, den: 0, denR: {} })
      else if (p[0] === "r" && p.length === 3) resps.push([p[1], b])
      else if (p[0] === "a" && p.length === 3) abr.push(p[1])
      else if (p[0] === "d" && p.length === 4) dens.push([p[1], p[2]])
    }
    for (const [cid, b] of resps) mapa.get(cid)?.respostas.push(b)
    for (const cid of abr) { const x = mapa.get(cid); if (x) x.abracos++ }
    for (const [cid, alvo] of dens) { const x = mapa.get(cid); if (!x) continue; if (alvo === "c") x.den++; else x.denR[alvo] = (x.denR[alvo] || 0) + 1 }
    cacheLista = { em: Date.now(), mapa }
    return mapa
  }
  const monta = async (cid, x) => {
    const c = await ler(x.b); if (!c) return null
    const respostas = (await Promise.all(x.respostas.map(ler))).filter(Boolean)
      .map((r) => ({ ...r, den: x.denR[r.id] || 0 })).sort((a, b) => a.em - b.em)
    return { ...c, abracos: x.abracos, den: x.den, respostas }
  }
  const uma = async (id) => { const x = (await tudo()).get(id); return x ? monta(id, x) : null }
  return {
    lista: async (n) => {
      const ids = [...(await tudo()).keys()].sort().reverse().slice(0, n)
      const mapa = await tudo()
      return (await Promise.all(ids.map((id) => monta(id, mapa.get(id))))).filter(Boolean)
    },
    uma,
    nova: (c) => grava("c/" + c.id + ".json", { id: c.id, tema: c.tema, apelido: c.apelido, texto: c.texto, em: c.em }),
    responder: async (id, r) => { await grava("r/" + id + "/" + r.id + ".json", { id: r.id, apelido: r.apelido, texto: r.texto, em: r.em }); return uma(id) },
    abraco: async (id) => { await grava("a/" + id + "/" + novoId()); return uma(id) },
    denunciar: async (id, rid) => { await grava("d/" + id + "/" + (rid || "c") + "/" + novoId()); return uma(id) },
  }
}

const fechado = () => json({ erro: "A comunidade abre em breve. Enquanto isso, se precisar de ajuda agora, ligue 180." }, 503)
const falhou = (e) => { console.error("comunidade", e?.name, e?.message); return json({ erro: "Não deu certo agora. Tente de novo." }, 502) }

export async function GET() {
  const db = redis() || blobDb(); if (!db) return fechado()
  try {
    const lista = await db.lista(80)
    return json({ conversas: lista.filter((c) => c.den < LIMITE_DENUNCIAS).slice(0, 60).map(publica) })
  } catch (e) { console.error("comunidade", e?.name, e?.message); return json({ erro: "Não deu para abrir as conversas agora. Tente de novo." }, 502) }
}

export async function POST(req) {
  const db = redis() || blobDb(); if (!db) return fechado()
  let b
  try { b = await req.json() } catch { return json({ erro: "Pedido inválido." }, 400) }
  const acao = String(b?.acao || "")
  try {
    if (acao === "publicar") {
      const texto = limpa(b.texto, 800), tema = TEMAS.includes(b.tema) ? b.tema : "desabafo"
      const p = problema(texto); if (p) return json({ erro: p }, 400)
      const c = { id: novoId(), tema, apelido: apelidoOk(b.apelido), texto, em: Date.now(), abracos: 0, den: 0, respostas: [] }
      await db.nova(c)
      return json({ ok: true, conversa: publica(c) })
    }
    const cid = String(b?.id || "")
    if (!/^[a-z0-9]+-[a-f0-9]{8}$/.test(cid)) return json({ erro: "Conversa não encontrada." }, 404)
    const antes = await db.uma(cid)
    if (!antes) return json({ erro: "Conversa não encontrada." }, 404)
    let c
    if (acao === "responder") {
      const texto = limpa(b.texto, 600)
      const p = problema(texto); if (p) return json({ erro: p }, 400)
      if (antes.respostas.length >= 200) return json({ erro: "Esta conversa está cheia." }, 400)
      c = await db.responder(cid, { id: novoId(), apelido: apelidoOk(b.apelido), texto, em: Date.now(), den: 0 })
    } else if (acao === "abraco") {
      if (antes.abracos >= 99999) return json({ ok: true, conversa: publica(antes) })
      c = await db.abraco(cid)
    } else if (acao === "denunciar") {
      const rid = String(b?.resposta || "")
      if (rid && !/^[a-z0-9]+-[a-f0-9]{8}$/.test(rid)) return json({ erro: "Resposta não encontrada." }, 404)
      c = await db.denunciar(cid, rid)
    } else return json({ erro: "Ação desconhecida." }, 400)
    return json({ ok: true, conversa: c && c.den < LIMITE_DENUNCIAS ? publica(c) : null })
  } catch (e) { return falhou(e) }
}
