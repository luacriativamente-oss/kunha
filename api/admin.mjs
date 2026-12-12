// Vercel Function: /admin-api. Painel da equipe para autorizar quem entra na Kunhã.
// GET                                          -> {configurado}: se a senha do painel já foi criada
// POST {acao:"criar", senha}                   -> cria a senha do painel (só funciona UMA vez, quando ainda não existe)
// POST {acao:"entrar", senha}                  -> devolve a sessão do painel (12 horas)
// POST {acao:"lista", token}                   -> todas as contas (sem senha)
// POST {acao:"decidir", token, usuario, decisao: aprovar|recusar|bloquear|reativar|apagar}
// POST {acao:"trocar", token, senha}           -> troca a senha do painel
import * as K from "./_contas.mjs"

const HORAS = 12
const sessaoAdm = (a) => K.criaToken({ t: "a", v: a.versao || 1 }, HORAS / 24)
async function admOk(token) {
  const d = K.leToken(token)
  if (!d || d.t !== "a") return null
  const a = await K.lerAdmin()
  return a && (a.versao || 1) === d.v ? a : null
}

export async function GET() {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  return K.json({ configurado: !!(await K.lerAdmin()) })
}

export async function POST(req) {
  if (!K.pronto()) return K.json({ erro: "As contas ainda não estão ligadas." }, 503)
  let b
  try { b = await req.json() } catch { return K.json({ erro: "Pedido inválido." }, 400) }
  const acao = String(b?.acao || "")

  if (acao === "criar") {
    if (await K.lerAdmin()) return K.json({ erro: "A senha do painel já foi criada. Use Entrar." }, 409)
    if (typeof b.senha !== "string" || b.senha.length < 10) return K.json({ erro: "Use uma senha com pelo menos 10 caracteres." }, 400)
    const a = { senha: await K.embaralhar(b.senha), criadaEm: K.agora(), versao: 1 }
    await K.gravarAdmin(a)
    return K.json({ ok: true, token: sessaoAdm(a) })
  }

  if (acao === "entrar") {
    const a = await K.lerAdmin()
    if (!a) return K.json({ erro: "Crie a senha do painel primeiro." }, 404)
    if (K.travada(a)) return K.json({ erro: `Muitas tentativas. Espere ${K.TRAVA_MIN} minutos.` }, 429)
    if (!(await K.confere(String(b.senha || ""), a.senha))) { K.falhou(a); await K.gravarAdmin(a); return K.json({ erro: "Senha errada." }, 401) }
    if (a.falhas || a.travadaAte) { a.falhas = 0; a.travadaAte = 0; await K.gravarAdmin(a) }
    return K.json({ ok: true, token: sessaoAdm(a) })
  }

  const a = await admOk(b.token)
  if (!a) return K.json({ erro: "Sessão do painel expirou. Entre de novo.", sair: true }, 401)

  if (acao === "lista") {
    const contas = (await K.todasContas()).map(K.publica).sort((x, y) => y.criadaEm - x.criadaEm)
    return K.json({ ok: true, contas })
  }

  if (acao === "decidir") {
    const u = K.normUsuario(b.usuario)
    const c = K.usuarioOk(u) ? await K.lerConta(u) : null
    if (!c) return K.json({ erro: "Conta não encontrada." }, 404)
    const d = String(b.decisao || "")
    if (d === "apagar") { await K.apagarConta(u); return K.json({ ok: true }) }
    const novo = { aprovar: "aprovada", recusar: "recusada", bloquear: "bloqueada", reativar: "aprovada" }[d]
    if (!novo) return K.json({ erro: "Decisão desconhecida." }, 400)
    // Bloquear ou recusar muda a versão: a sessão aberta no celular dela deixa de valer na próxima conferência.
    if (novo !== "aprovada") c.versao = (c.versao || 1) + 1
    c.status = novo
    c.decididaEm = K.agora()
    await K.gravarConta(c)
    return K.json({ ok: true, conta: K.publica(c) })
  }

  if (acao === "trocar") {
    if (typeof b.senha !== "string" || b.senha.length < 10) return K.json({ erro: "Use uma senha com pelo menos 10 caracteres." }, 400)
    a.senha = await K.embaralhar(b.senha)
    a.versao = (a.versao || 1) + 1
    await K.gravarAdmin(a)
    return K.json({ ok: true, token: sessaoAdm(a) })
  }

  return K.json({ erro: "Ação desconhecida." }, 400)
}
