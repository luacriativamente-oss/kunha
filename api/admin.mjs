// Vercel Function: /admin-api. Painel da equipe para autorizar quem entra na Kunhã.
// Cada administradora entra com o próprio e-mail e a própria senha. Uma nova administradora só entra por convite:
// um link de uso único (vale 7 dias) em que ela mesma cria a senha. Ninguém mais conhece a senha dela.
// Convites também podem vir da configuração do servidor: CONVITE_INICIAL e CONVITES_EQUIPE ("email|sha256 do código|validade em ms").
// GET                                              -> {configurado}
// POST {acao:"entrar", email, senha}
// POST {acao:"aceitar", email, convite, senha}     -> cria a senha a partir do convite
// POST {acao:"lista", token}                       -> contas das usuárias
// POST {acao:"decidir", token, id, decisao: aprovar|recusar|bloquear|reativar|apagar}
// POST {acao:"equipe", token}                      -> administradoras e convites pendentes
// POST {acao:"convidar", token, email}             -> devolve o código do convite (mostrado uma vez)
// POST {acao:"remover", token, email}              -> tira uma administradora ou um convite
// POST {acao:"trocar", token, senha}               -> troca a própria senha
import * as K from "./_contas.mjs"

const HORAS = 12
const CONVITE_DIAS = 7
const sessaoAdm = (a) => K.criaToken({ t: "a", e: a.email, v: a.versao || 1 }, HORAS / 24)
const base = async () => { const d = (await K.lerAdmin()) || {}; d.admins ||= {}; d.convites ||= {}; return d }
const temAdmin = (d) => Object.keys(d.admins).length > 0
async function quem(token) {
  const t = K.leToken(token)
  if (!t || t.t !== "a" || !t.e) return null
  const d = await base()
  const a = d.admins[t.e]
  return a && (a.versao || 1) === t.v ? { d, a } : null
}
function conviteValido(d, email, codigo) {
  const h = K.hashCodigo(codigo)
  const c = d.convites[email]
  if (c && c.exp > K.agora() && K.mesmoHash(c.hash, h)) return true
  // Convites guardados na configuração do servidor (só quem administra o projeto no Vercel muda):
  // CONVITE_INICIAL vale só enquanto não há administradora; CONVITES_EQUIPE (separados por ";") vale sempre, uma vez por e-mail.
  const env = String(process.env.CONVITES_EQUIPE || "").split(";")
  if (!temAdmin(d)) env.push(String(process.env.CONVITE_INICIAL || ""))
  for (const item of env) {
    const [e, hi, exp] = item.split("|")
    if (e && K.normEmail(e) === email && Number(exp) > K.agora() && K.mesmoHash(hi, h)) return true
  }
  return false
}

export async function GET() {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  return K.json({ configurado: temAdmin(await base()) })
}

export async function POST(req) {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  let b
  try { b = await req.json() } catch { return K.json({ erro: "Pedido inválido." }, 400) }
  const acao = String(b?.acao || "")

  if (acao === "aceitar") {
    const email = K.normEmail(b.email)
    if (!K.emailOk(email)) return K.json({ erro: "E-mail inválido." }, 400)
    if (typeof b.senha !== "string" || b.senha.length < 10) return K.json({ erro: "Use uma senha com pelo menos 10 caracteres." }, 400)
    const d = await base()
    if (d.admins[email]) return K.json({ erro: "Este e-mail já tem senha. Use Entrar." }, 409)
    if (!conviteValido(d, email, b.convite)) return K.json({ erro: "Convite inválido ou vencido. Peça um novo convite." }, 403)
    const a = { email, senha: await K.embaralhar(b.senha), criadaEm: K.agora(), versao: 1 }
    d.admins[email] = a
    delete d.convites[email]
    await K.gravarAdmin(d)
    return K.json({ ok: true, token: sessaoAdm(a), email })
  }

  if (acao === "entrar") {
    const email = K.normEmail(b.email)
    const d = await base()
    const a = d.admins[email]
    if (!a) return K.json({ erro: "E-mail ou senha errada." }, 401)
    if (K.travada(a)) return K.json({ erro: `Muitas tentativas. Espere ${K.TRAVA_MIN} minutos.` }, 429)
    if (!(await K.confere(String(b.senha || ""), a.senha))) { K.falhou(a); await K.gravarAdmin(d); return K.json({ erro: "E-mail ou senha errada." }, 401) }
    if (a.falhas || a.travadaAte) { a.falhas = 0; a.travadaAte = 0 }
    a.ultimaEntrada = K.agora()
    await K.gravarAdmin(d)
    return K.json({ ok: true, token: sessaoAdm(a), email })
  }

  const s = await quem(b.token)
  if (!s) return K.json({ erro: "Sessão do painel expirou. Entre de novo.", sair: true }, 401)
  const { d, a } = s

  if (acao === "lista") {
    const contas = (await K.todasContas()).map(K.publica).sort((x, y) => y.criadaEm - x.criadaEm)
    return K.json({ ok: true, contas, eu: a.email })
  }

  if (acao === "decidir") {
    const id = String(b.id || "")
    const c = K.idOk(id) ? await K.lerConta(id) : null
    if (!c) return K.json({ erro: "Conta não encontrada." }, 404)
    const dec = String(b.decisao || "")
    if (dec === "apagar") { await K.apagarConta(id); return K.json({ ok: true }) }
    const novo = { aprovar: "aprovada", recusar: "recusada", bloquear: "bloqueada", reativar: "aprovada" }[dec]
    if (!novo) return K.json({ erro: "Decisão desconhecida." }, 400)
    // Bloquear ou recusar muda a versão: a sessão aberta no celular dela deixa de valer na próxima conferência.
    if (novo !== "aprovada") c.versao = (c.versao || 1) + 1
    c.status = novo
    c.decididaEm = K.agora()
    c.decididaPor = a.email
    await K.gravarConta(c)
    return K.json({ ok: true, conta: K.publica(c) })
  }

  if (acao === "equipe") {
    return K.json({
      ok: true, eu: a.email,
      admins: Object.values(d.admins).map((x) => ({ email: x.email, criadaEm: x.criadaEm, ultimaEntrada: x.ultimaEntrada || null })),
      convites: Object.entries(d.convites).filter(([, c]) => c.exp > K.agora()).map(([email, c]) => ({ email, exp: c.exp, por: c.por })),
    })
  }

  if (acao === "convidar") {
    const email = K.normEmail(b.email)
    if (!K.emailOk(email)) return K.json({ erro: "E-mail inválido." }, 400)
    if (d.admins[email]) return K.json({ erro: "Este e-mail já é administradora." }, 409)
    const codigo = K.novoCodigo()
    d.convites[email] = { hash: K.hashCodigo(codigo), exp: K.agora() + CONVITE_DIAS * 864e5, por: a.email }
    await K.gravarAdmin(d)
    return K.json({ ok: true, email, codigo, dias: CONVITE_DIAS })
  }

  if (acao === "remover") {
    const email = K.normEmail(b.email)
    if (d.convites[email]) { delete d.convites[email]; await K.gravarAdmin(d); return K.json({ ok: true }) }
    if (!d.admins[email]) return K.json({ erro: "Administradora não encontrada." }, 404)
    if (Object.keys(d.admins).length === 1) return K.json({ erro: "Não dá para remover a última administradora." }, 400)
    delete d.admins[email]
    await K.gravarAdmin(d)
    return K.json({ ok: true })
  }

  if (acao === "trocar") {
    if (typeof b.senha !== "string" || b.senha.length < 10) return K.json({ erro: "Use uma senha com pelo menos 10 caracteres." }, 400)
    a.senha = await K.embaralhar(b.senha)
    a.versao = (a.versao || 1) + 1
    await K.gravarAdmin(d)
    return K.json({ ok: true, token: sessaoAdm(a) })
  }

  return K.json({ erro: "Ação desconhecida." }, 400)
}
