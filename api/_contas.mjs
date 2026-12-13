// Base das contas da Kunhã (usada por /conta e /admin-api). Arquivo com "_" no começo: o Vercel não publica como função.
// Onde fica: Vercel Blob PRIVADO "kunha-contas", em São Paulo (variável CONTAS_READ_WRITE_TOKEN). Ninguém lê sem o token do servidor.
// O que guardamos de cada conta: e-mail, senha embaralhada (scrypt com sal), situação, recado opcional e datas.
// O arquivo de cada conta tem como nome um código tirado do e-mail (não o e-mail). Não guardamos telefone, IP nem aparelho.
import { put, get, list, del } from "@vercel/blob"
import { scrypt, randomBytes, timingSafeEqual, createHmac, createHash } from "node:crypto"

const TOKEN = () => process.env.CONTAS_READ_WRITE_TOKEN
// Versões de prévia (testes) gravam em "teste/", separadas das contas reais.
const PRE = process.env.VERCEL_ENV === "production" ? "" : "teste/"
const SEGREDO = () => process.env.SESSAO_SEGREDO || ""
export const pronto = () => !!(TOKEN() && SEGREDO().length >= 32)

export const json = (o, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } })
export const agora = () => Date.now()

// ---------- armazenamento ----------
async function ler(pathname) {
  const r = await get(pathname, { access: "private", token: TOKEN(), useCache: false }).catch(() => null)
  if (!r || r.statusCode !== 200) return null
  try { return JSON.parse(await new Response(r.stream).text()) } catch { return null }
}
const gravar = (pathname, obj) =>
  put(pathname, JSON.stringify(obj), { access: "private", token: TOKEN(), addRandomSuffix: false, allowOverwrite: true, contentType: "application/json", cacheControlMaxAge: 60 })

export const idDoEmail = (e) => createHash("sha256").update("kunha:" + e).digest("hex").slice(0, 32)
export const idOk = (id) => /^[a-z0-9._]{3,64}$/.test(String(id || ""))
export const idConta = (c) => c.id || c.usuario
export const lerConta = (id) => ler(`${PRE}contas/${id}.json`)
export const gravarConta = (c) => gravar(`${PRE}contas/${idConta(c)}.json`, c)
export const apagarConta = async (u) => { const r = await list({ prefix: `${PRE}contas/${u}.json`, token: TOKEN() }); if (r.blobs.length) await del(r.blobs.map((b) => b.url), { token: TOKEN() }) }
export async function todasContas() {
  const out = []
  let cursor
  do {
    const r = await list({ prefix: `${PRE}contas/`, token: TOKEN(), cursor, limit: 1000 })
    const lidas = await Promise.all(r.blobs.map((b) => ler(b.pathname)))
    out.push(...lidas.filter(Boolean))
    cursor = r.hasMore ? r.cursor : undefined
  } while (cursor)
  return out
}
export const lerAdmin = () => ler(`${PRE}admin.json`)
export const gravarAdmin = (a) => gravar(`${PRE}admin.json`, a)

// ---------- senhas ----------
const scryptP = (senha, sal) => new Promise((ok, erro) => scrypt(senha, sal, 64, { N: 16384, r: 8, p: 1 }, (e, k) => (e ? erro(e) : ok(k))))
export async function embaralhar(senha) {
  const sal = randomBytes(16)
  return sal.toString("base64") + ":" + (await scryptP(senha, sal)).toString("base64")
}
export async function confere(senha, guardada) {
  const [s, h] = String(guardada || "").split(":")
  if (!s || !h) return false
  const k = await scryptP(senha, Buffer.from(s, "base64"))
  const alvo = Buffer.from(h, "base64")
  return alvo.length === k.length && timingSafeEqual(alvo, k)
}

// ---------- sessões (token assinado) ----------
const b64u = (b) => Buffer.from(b).toString("base64url")
const assina = (txt) => createHmac("sha256", SEGREDO()).update(txt).digest("base64url")
export function criaToken(dados, dias) {
  const corpo = b64u(JSON.stringify({ ...dados, exp: agora() + dias * 864e5 }))
  return corpo + "." + assina(corpo)
}
export function leToken(t) {
  const [corpo, sig] = String(t || "").split(".")
  if (!corpo || !sig) return null
  const certo = assina(corpo)
  if (sig.length !== certo.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(certo))) return null
  try { const d = JSON.parse(Buffer.from(corpo, "base64url").toString()); return d.exp > agora() ? d : null } catch { return null }
}

// ---------- regras ----------
export const senhaOk = (s) => typeof s === "string" && s.length >= 6 && s.length <= 100
export const limpaRecado = (s) => String(s ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, 300)
export const MAX_FALHAS = 5
export const TRAVA_MIN = 15
export const travada = (c) => c.travadaAte && c.travadaAte > agora()
export function falhou(c) {
  c.falhas = (c.falhas || 0) + 1
  if (c.falhas >= MAX_FALHAS) { c.travadaAte = agora() + TRAVA_MIN * 60e3; c.falhas = 0 }
}
export const publica = (c) => ({ id: idConta(c), email: c.email || c.usuario, status: c.status, recado: c.recado || "", criadaEm: c.criadaEm, decididaEm: c.decididaEm || null, ultimaEntrada: c.ultimaEntrada || null })

// ---------- convites de administradora ----------
export const normEmail = (s) => String(s || "").trim().toLowerCase()
export const emailOk = (e) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/.test(e)
export const novoCodigo = () => randomBytes(24).toString("base64url")
export const hashCodigo = (c) => createHash("sha256").update(String(c || "")).digest("hex")
export const mesmoHash = (a, b) => typeof a === "string" && typeof b === "string" && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))

// E-mails da equipe (administradoras e convidadas): o cadastro deles no app já nasce aprovado.
export async function ehEquipe(email) {
  if (!email) return false
  if (String(process.env.CONVITES_EQUIPE || "").split(";").some((i) => normEmail(i.split("|")[0]) === email)) return true
  const d = await lerAdmin()
  return !!(d && d.admins && d.admins[email])
}
