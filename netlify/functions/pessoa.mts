// Consulta pública pelo NOME, usada em "Antes do Match > Consultar o nome dele".
// Fontes:
//  1. Comunica PJe (CNJ): publicações e intimações da Justiça em que o nome aparece. Pública, sem chave.
// ATENÇÃO: a API do CNJ responde 403 a servidores fora do Brasil (a Netlify roda nos EUA).
// Por isso o app consulta o CNJ direto do celular da usuária e só usa esta função como reserva.
// O Escavador ficou só como link na tela (sem API).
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
  const sig = uf ? (uf === "DF" ? "TJDFT" : "TJ" + uf) : ""
  if (sig) u.searchParams.set("siglaTribunal", sig)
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
    if (sig && trib && trib.toUpperCase() !== sig) continue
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

export default async (req: Request) => {
  if (req.method !== "GET") return json({ erro: "use GET" }, 405)
  const url = new URL(req.url)
  const nome = (url.searchParams.get("nome") || "").replace(/\s+/g, " ").trim().slice(0, 120)
  const uf = (url.searchParams.get("uf") || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2)
  if (nome.split(" ").filter((p) => p.length > 1).length < 2) return json({ erro: "Escreva o nome e o sobrenome." }, 400)
  let c: unknown = { ok: false }
  try { c = await comunica(nome, uf) } catch {}
  return json({ nome, uf, comunica: c })
}

export const config: Config = { path: "/pessoa", method: ["GET"] }
