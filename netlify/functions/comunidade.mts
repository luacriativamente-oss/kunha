// Comunidade anônima da Kunhã: mulheres conversam sobre golpes e situações constrangedoras sem mostrar quem são.
// Anonimato:
//  - não há cadastro, login, e-mail ou telefone;
//  - o apelido é sorteado no celular (ex.: "Girassol 42") e pode ser trocado quando ela quiser;
//  - esta função não grava IP, aparelho, localização nem nada além do texto, do tema, do apelido e da hora;
//  - textos com telefone, e-mail, link, @perfil ou CPF são recusados, para ninguém se expor nem expor outra pessoa.
// Moderação: cada mensagem pode ser denunciada; com 3 denúncias ela some da lista.
// Guardado no Netlify Blobs, loja "comunidade", uma conversa por arquivo.
import type { Config } from "@netlify/functions"
import { getStore } from "@netlify/blobs"

const TEMAS = ["amor", "mensagem", "constrangida", "desabafo", "dicas"]
const LIMITE_DENUNCIAS = 3
const json = (o: unknown, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } })
const loja = () => getStore({ name: "comunidade", consistency: "strong" })

type Resposta = { id: string; apelido: string; texto: string; em: number; den: number }
type Conversa = { id: string; tema: string; apelido: string; texto: string; em: number; abracos: number; den: number; respostas: Resposta[] }

const limpa = (s: unknown, max: number) => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, max)
const apelidoOk = (s: unknown) => { const a = limpa(s, 30); return /^[A-Za-zÀ-ÿ]+( [A-Za-zÀ-ÿ]+)? \d{1,3}$/.test(a) ? a : "Anônima" }
const id = () => Date.now().toString(36) + "-" + crypto.randomUUID().slice(0, 8)

// O que não pode: dados que identificam alguém.
function problema(t: string): string {
  if (t.length < 3) return "Escreva um pouco mais."
  if (/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|br|net|org|me|ly|io|app)\b)/i.test(t)) return "Para sua segurança, não coloque links."
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(t)) return "Para sua segurança, não coloque e-mail."
  if (/(^|\s)@[A-Za-z0-9_.]{3,}/.test(t)) return "Para sua segurança, não coloque @ de perfil."
  if ((t.replace(/[\s().\-+]/g, "").match(/\d{8,}/) || []).length) return "Para sua segurança, não coloque telefone, CPF ou outros números grandes."
  return ""
}

const publica = (c: Conversa) => ({
  id: c.id, tema: c.tema, apelido: c.apelido, texto: c.texto, em: c.em, abracos: c.abracos,
  respostas: c.respostas.filter((r) => r.den < LIMITE_DENUNCIAS).map(({ den, ...r }) => r),
})

export default async (req: Request) => {
  const st = loja()
  if (req.method === "GET") {
    const { blobs } = await st.list({ prefix: "c/" })
    // as chaves começam pela hora, então a ordem reversa traz as mais novas
    const chaves = blobs.map((b) => b.key).sort().reverse().slice(0, 60)
    const lista = (await Promise.all(chaves.map((k) => st.get(k, { type: "json" }) as Promise<Conversa | null>)))
      .filter((c): c is Conversa => !!c && c.den < LIMITE_DENUNCIAS).map(publica)
    return json({ conversas: lista })
  }
  if (req.method !== "POST") return json({ erro: "método" }, 405)
  let b: any
  try { b = await req.json() } catch { return json({ erro: "Pedido inválido." }, 400) }
  const acao = String(b?.acao || "")

  if (acao === "publicar") {
    const texto = limpa(b.texto, 800), tema = TEMAS.includes(b.tema) ? b.tema : "desabafo"
    const p = problema(texto); if (p) return json({ erro: p }, 400)
    const c: Conversa = { id: id(), tema, apelido: apelidoOk(b.apelido), texto, em: Date.now(), abracos: 0, den: 0, respostas: [] }
    await st.setJSON("c/" + c.id, c)
    return json({ ok: true, conversa: publica(c) })
  }

  const cid = String(b?.id || "")
  if (!/^[a-z0-9]+-[a-f0-9]{8}$/.test(cid)) return json({ erro: "Conversa não encontrada." }, 404)
  const c = (await st.get("c/" + cid, { type: "json" })) as Conversa | null
  if (!c) return json({ erro: "Conversa não encontrada." }, 404)

  if (acao === "responder") {
    const texto = limpa(b.texto, 600)
    const p = problema(texto); if (p) return json({ erro: p }, 400)
    if (c.respostas.length >= 200) return json({ erro: "Esta conversa está cheia." }, 400)
    c.respostas.push({ id: id(), apelido: apelidoOk(b.apelido), texto, em: Date.now(), den: 0 })
  } else if (acao === "abraco") {
    c.abracos = Math.min(c.abracos + 1, 99999)
  } else if (acao === "denunciar") {
    const rid = String(b?.resposta || "")
    if (rid) { const r = c.respostas.find((x) => x.id === rid); if (r) r.den++ } else c.den++
  } else return json({ erro: "Ação desconhecida." }, 400)

  await st.setJSON("c/" + cid, c)
  return json({ ok: true, conversa: c.den < LIMITE_DENUNCIAS ? publica(c) : null })
}

export const config: Config = { path: "/comunidade", method: ["GET", "POST"] }
