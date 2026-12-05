// Consulta pública pelo NOME, usada em "Antes do Match > Consultar o nome dele".
// Fontes:
//  1. Comunica PJe (CNJ): publicações e intimações da Justiça em que o nome aparece. Pública, sem chave.
//  2. Escavador (opcional): só se a variável ESCAVADOR_TOKEN estiver definida no Netlify (API paga).
// Não guarda nem registra nada. Só aceita GET com ?nome= (nome e sobrenome) e ?uf= opcional.
import type { Config } from "@netlify/functions"

const json = (o: unknown, status = 200) =>
  Response.json(o, { status, headers: { "Cache-Control": "no-store" } })

const norm = (s: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z ]/g, " ").replace(/\s+/g, " ").trim()

const UA = { "User-Agent": "Mozilla/5.0 (compatible; KunhaApp/1.0)", Accept: "application/json" }

async function comunica(nome: string, uf: string) {
  const u = new URL("https://comunicaapi.pje.jus.br/api/v1/comunicacao")
  u.searchParams.set("nomeParte", nome)
  u.searchParams.set("pagina", "1")
  u.searchParams.set("itensPorPagina", "50")
  const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(15000) })
  if (!r.ok) return { ok: false, status: r.status }
  const j: any = await r.json()
  const alvo = norm(nome)
  const vistos = new Set<string>()
  const itens: any[] = []
  for (const it of Array.isArray(j?.items) ? j.items : []) {
    const proc = String(it.numeroprocessocommascara || it.numero_processo || "")
    const trib = String(it.siglaTribunal || "")
    if (uf && trib && !trib.toUpperCase().endsWith(uf)) continue
    const dest = (Array.isArray(it.destinatarios) ? it.destinatarios : []).map((d: any) => ({ nome: String(d.nome || ""), polo: String(d.polo || "") }))
    const dele = dest.find((d: any) => norm(d.nome) === alvo)
    const chave = proc || String(it.id)
    if (vistos.has(chave)) continue
    vistos.add(chave)
    itens.push({
      processo: proc,
      tribunal: trib,
      orgao: String(it.nomeOrgao || ""),
      classe: String(it.nomeClasse || ""),
      tipo: String(it.tipoComunicacao || it.tipoDocumento || ""),
      data: String(it.data_disponibilizacao || it.datadisponibilizacao || ""),
      link: String(it.link || ""),
      exato: !!dele,
      polo: dele?.polo || "",
    })
  }
  itens.sort((a, b) => Number(b.exato) - Number(a.exato) || b.data.localeCompare(a.data))
  return { ok: true, total: Number(j?.count) || itens.length, itens: itens.slice(0, 20) }
}

async function escavador(nome: string) {
  const token = Netlify.env.get("ESCAVADOR_TOKEN")
  if (!token) return { ok: false, configurado: false }
  const u = new URL("https://api.escavador.com/api/v2/envolvido/processos")
  u.searchParams.set("nome", nome)
  const r = await fetch(u, {
    headers: { ...UA, Authorization: "Bearer " + token, "X-Requested-With": "XMLHttpRequest" },
    signal: AbortSignal.timeout(20000),
  })
  if (!r.ok) return { ok: false, configurado: true, status: r.status }
  const j: any = await r.json()
  const itens = (Array.isArray(j?.items) ? j.items : []).slice(0, 20).map((p: any) => {
    const f = Array.isArray(p.fontes) ? p.fontes[0] || {} : {}
    return {
      processo: String(p.numero_cnj || ""),
      ativo: String(p.titulo_polo_ativo || ""),
      passivo: String(p.titulo_polo_passivo || ""),
      ano: String(p.ano_inicio || ""),
      tribunal: String(f.sigla || f.tribunal?.sigla || ""),
      classe: String(f.capa?.classe || ""),
      assunto: String(f.capa?.assunto || ""),
    }
  })
  return { ok: true, configurado: true, total: Number(j?.envolvido_encontrado?.quantidade_processos) || itens.length, itens }
}

export default async (req: Request) => {
  if (req.method !== "GET") return json({ erro: "use GET" }, 405)
  const url = new URL(req.url)
  const nome = (url.searchParams.get("nome") || "").replace(/\s+/g, " ").trim().slice(0, 120)
  const uf = (url.searchParams.get("uf") || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2)
  if (nome.split(" ").filter((p) => p.length > 1).length < 2) return json({ erro: "Escreva o nome e o sobrenome." }, 400)
  const [c, e] = await Promise.allSettled([comunica(nome, uf), escavador(nome)])
  return json({
    nome,
    uf,
    comunica: c.status === "fulfilled" ? c.value : { ok: false },
    escavador: e.status === "fulfilled" ? e.value : { ok: false, configurado: !!Netlify.env.get("ESCAVADOR_TOKEN") },
  })
}

export const config: Config = { path: "/pessoa", method: ["GET"] }
