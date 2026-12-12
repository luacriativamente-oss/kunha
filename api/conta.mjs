// Vercel Function: /conta. Cadastro, entrada e situação da conta da usuária.
// POST {acao:"cadastrar", usuario, senha, recado}  -> pedido fica "pendente"; devolve um token de pedido para acompanhar
// POST {acao:"entrar", usuario, senha}             -> se aprovada, devolve a sessão
// POST {acao:"situacao", pedido}                   -> mostra se o pedido foi aprovado (e devolve a sessão quando for)
// GET  /conta?token=...                            -> confere se a sessão ainda vale (a equipe pode bloquear)
import * as K from "./_contas.mjs"

const SESSAO_DIAS = 180
const sessao = (c) => K.criaToken({ t: "s", u: c.usuario, v: c.versao || 1 }, SESSAO_DIAS)
const MSG = {
  pendente: "Seu pedido está com a equipe da Kunhã. Assim que for aprovado, você entra.",
  recusada: "A equipe não aprovou este pedido. Se precisar de ajuda agora, ligue 180.",
  bloqueada: "Esta conta está pausada pela equipe. Se precisar de ajuda agora, ligue 180.",
}

export async function GET(req) {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  const d = K.leToken(new URL(req.url).searchParams.get("token"))
  if (!d || d.t !== "s") return K.json({ ok: false, status: "sair" }, 401)
  const c = await K.lerConta(d.u)
  if (!c) return K.json({ ok: false, status: "sair" }, 401)
  if (c.status !== "aprovada" || (c.versao || 1) !== d.v) return K.json({ ok: false, status: c.status === "aprovada" ? "sair" : c.status, msg: MSG[c.status] || "" }, 403)
  return K.json({ ok: true, usuario: c.usuario })
}

export async function POST(req) {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  let b
  try { b = await req.json() } catch { return K.json({ erro: "Pedido inválido." }, 400) }
  const acao = String(b?.acao || "")

  if (acao === "cadastrar") {
    const u = K.normUsuario(b.usuario)
    if (!K.usuarioOk(u)) return K.json({ erro: "Nome de usuária: 3 a 24 letras sem acento, números, ponto ou _. Comece com letra ou número." }, 400)
    if (!K.senhaOk(b.senha)) return K.json({ erro: "A senha precisa ter pelo menos 6 caracteres." }, 400)
    if (await K.lerConta(u)) return K.json({ erro: "Esse nome de usuária já existe. Escolha outro." }, 409)
    const c = { usuario: u, senha: await K.embaralhar(b.senha), status: "pendente", recado: K.limpaRecado(b.recado), criadaEm: K.agora(), versao: 1 }
    await K.gravarConta(c)
    return K.json({ ok: true, status: "pendente", msg: MSG.pendente, pedido: K.criaToken({ t: "p", u }, 60) })
  }

  if (acao === "entrar") {
    const u = K.normUsuario(b.usuario)
    const c = K.usuarioOk(u) ? await K.lerConta(u) : null
    if (!c) return K.json({ erro: "Usuária ou senha errada." }, 401)
    if (K.travada(c)) return K.json({ erro: `Muitas tentativas. Espere ${K.TRAVA_MIN} minutos e tente de novo.` }, 429)
    if (!(await K.confere(String(b.senha || ""), c.senha))) {
      K.falhou(c)
      await K.gravarConta(c)
      return K.json({ erro: "Usuária ou senha errada." }, 401)
    }
    if (c.falhas || c.travadaAte) { c.falhas = 0; c.travadaAte = 0 }
    if (c.status !== "aprovada") { await K.gravarConta(c); return K.json({ ok: false, status: c.status, msg: MSG[c.status] || "", pedido: c.status === "pendente" ? K.criaToken({ t: "p", u }, 60) : undefined }, 403) }
    c.ultimaEntrada = K.agora()
    await K.gravarConta(c)
    return K.json({ ok: true, status: "aprovada", usuario: u, token: sessao(c) })
  }

  if (acao === "situacao") {
    const d = K.leToken(b.pedido)
    if (!d || d.t !== "p") return K.json({ erro: "Pedido não encontrado. Entre com seu usuário e senha." }, 401)
    const c = await K.lerConta(d.u)
    if (!c) return K.json({ ok: false, status: "recusada", msg: "Pedido não encontrado. Faça um novo cadastro." }, 404)
    if (c.status !== "aprovada") return K.json({ ok: false, status: c.status, msg: MSG[c.status] || "" })
    c.ultimaEntrada = K.agora()
    await K.gravarConta(c)
    return K.json({ ok: true, status: "aprovada", usuario: c.usuario, token: sessao(c) })
  }

  return K.json({ erro: "Ação desconhecida." }, 400)
}
