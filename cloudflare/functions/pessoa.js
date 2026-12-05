// Cloudflare Pages Function: /pessoa (mesma lógica de netlify/functions/pessoa.mts). Não guarda nem registra nada.
const json = (o, status = 200) =>
  Response.json(o, { status, headers: { "Cache-Control": "no-store" } })

const norm = (s) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z ]/g, " ").replace(/\s+/g, " ").trim()

const UA = { "User-Agent": "Mozilla/5.0 (compatible; KunhaApp/1.0)", Accept: "application/json" }

async function comunica(nome, uf) {
  const u = new URL("https://comunicaapi.pje.jus.br/api/v1/comunicacao")
  u.searchParams.set("nomeParte", nome)
  const sig = uf ? (uf === "DF" ? "TJDFT" : "TJ" + uf) : ""
  if (sig) u.searchParams.set("siglaTribunal", sig)
  u.searchParams.set("pagina", "1")
  u.searchParams.set("itensPorPagina", "50")
  const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(15000) })
  if (!r.ok) return { ok: false, status: r.status }
  const j = await r.json()
  const alvo = norm(nome)
  const vistos = new Set()
  const itens = []
  for (const it of Array.isArray(j?.items) ? j.items : []) {
    const proc = String(it.numeroprocessocommascara || it.numero_processo || "")
    const trib = String(it.siglaTribunal || "")
    if (sig && trib && trib.toUpperCase() !== sig) continue
    const dest = (Array.isArray(it.destinatarios) ? it.destinatarios : []).map((d) => ({ nome: String(d.nome || ""), polo: String(d.polo || "") }))
    const dele = dest.find((d) => norm(d.nome) === alvo)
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

export async function onRequestGet({ request }) {
  const url = new URL(request.url)
  const nome = (url.searchParams.get("nome") || "").replace(/\s+/g, " ").trim().slice(0, 120)
  const uf = (url.searchParams.get("uf") || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2)
  if (nome.split(" ").filter((p) => p.length > 1).length < 2) return json({ erro: "Escreva o nome e o sobrenome." }, 400)
  let c = { ok: false }
  try { c = await comunica(nome, uf) } catch {}
  return json({ nome, uf, comunica: c })
}
