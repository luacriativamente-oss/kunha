// Vercel Function: /conta. Cadastro, entrada e situação da conta da usuária. Ela entra com e-mail e senha.
// POST {acao:"cadastrar", email, senha, recado}  -> pedido fica "pendente"; devolve um token de pedido para acompanhar
// POST {acao:"entrar", email, senha}             -> se aprovada, devolve a sessão
// POST {acao:"situacao", pedido}                 -> mostra se o pedido foi aprovado (e devolve a sessão quando for)
// GET  /conta?token=...                          -> confere se a sessão ainda vale (a equipe pode bloquear)
import * as K from "./_contas.mjs"

const SESSAO_DIAS = 180
const sessao = (c) => K.criaToken({ t: "s", u: K.idConta(c), v: c.versao || 1 }, SESSAO_DIAS)
const pedido = (c) => K.criaToken({ t: "p", u: K.idConta(c) }, 60)
const MSG = {
  pendente: "Seu pedido está com a equipe da Kunhã. Assim que for aprovado, você entra.",
  recusada: "A equipe não aprovou este pedido. Se precisar de ajuda agora, ligue 180.",
  bloqueada: "Esta conta está pausada pela equipe. Se precisar de ajuda agora, ligue 180.",
}
const ERRO_ENTRAR = "E-mail ou senha errada."

export async function GET(req) {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  const d = K.leToken(new URL(req.url).searchParams.get("token"))
  if (!d || d.t !== "s" || !K.idOk(d.u)) return K.json({ ok: false, status: "sair" }, 401)
  const c = await K.lerConta(d.u)
  if (!c) return K.json({ ok: false, status: "sair" }, 401)
  if (c.status !== "aprovada" || (c.versao || 1) !== d.v) return K.json({ ok: false, status: c.status === "aprovada" ? "sair" : c.status, msg: MSG[c.status] || "" }, 403)
  return K.json({ ok: true, email: c.email })
}

export async function POST(req) {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  let b
  try { b = await req.json() } catch { return K.json({ erro: "Pedido inválido." }, 400) }
  const acao = String(b?.acao || "")

  if (acao === "cadastrar") {
    const email = K.normEmail(b.email)
    if (!K.emailOk(email)) return K.json({ erro: "Confira o e-mail. Ele precisa ser como nome@exemplo.com" }, 400)
    if (!K.senhaOk(b.senha)) return K.json({ erro: "A senha precisa ter pelo menos 6 caracteres." }, 400)
    const id = K.idDoEmail(email)
    if (await K.lerConta(id)) return K.json({ erro: "Este e-mail já tem cadastro. Use Entrar." }, 409)
    const equipe = await K.ehEquipe(email)
    const c = { id, email, senha: await K.embaralhar(b.senha), status: equipe ? "aprovada" : "pendente", recado: K.limpaRecado(b.recado), criadaEm: K.agora(), versao: 1 }
    if (equipe) { c.decididaEm = c.criadaEm; c.decididaPor = "equipe"; c.ultimaEntrada = c.criadaEm }
    await K.gravarConta(c)
    if (equipe) return K.json({ ok: true, status: "aprovada", email, token: sessao(c) })
    return K.json({ ok: true, status: "pendente", email, msg: MSG.pendente, pedido: pedido(c) })
  }

  if (acao === "entrar") {
    const email = K.normEmail(b.email)
    const c = K.emailOk(email) ? await K.lerConta(K.idDoEmail(email)) : null
    if (!c) return K.json({ erro: ERRO_ENTRAR }, 401)
    if (K.travada(c)) return K.json({ erro: `Muitas tentativas. Espere ${K.TRAVA_MIN} minutos e tente de novo.` }, 429)
    if (!(await K.confere(String(b.senha || ""), c.senha))) {
      K.falhou(c)
      await K.gravarConta(c)
      return K.json({ erro: ERRO_ENTRAR }, 401)
    }
    if (c.falhas || c.travadaAte) { c.falhas = 0; c.travadaAte = 0 }
    if (c.status !== "aprovada") { await K.gravarConta(c); return K.json({ ok: false, status: c.status, email, msg: MSG[c.status] || "", pedido: c.status === "pendente" ? pedido(c) : undefined }, 403) }
    c.ultimaEntrada = K.agora()
    await K.gravarConta(c)
    return K.json({ ok: true, status: "aprovada", email, token: sessao(c) })
  }

  if (acao === "situacao") {
    const d = K.leToken(b.pedido)
    if (!d || d.t !== "p" || !K.idOk(d.u)) return K.json({ erro: "Pedido não encontrado. Entre com seu e-mail e senha." }, 401)
    const c = await K.lerConta(d.u)
    if (!c) return K.json({ ok: false, status: "recusada", msg: "Pedido não encontrado. Faça um novo cadastro." }, 404)
    if (c.status !== "aprovada") return K.json({ ok: false, status: c.status, email: c.email, msg: MSG[c.status] || "" })
    c.ultimaEntrada = K.agora()
    await K.gravarConta(c)
    return K.json({ ok: true, status: "aprovada", email: c.email, token: sessao(c) })
  }

  return K.json({ erro: "Ação desconhecida." }, 400)
}
