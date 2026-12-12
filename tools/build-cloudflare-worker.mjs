// Monta o Worker da Cloudflare com o app inteiro dentro (cloudflare/worker/assets.js).
// Os vídeos ficam de fora (passam do limite do Worker) e são servidos pelo endereço do Vercel.
// Uso: sh tools/build-cloudflare.sh && node tools/build-cloudflare-worker.mjs && cd cloudflare/worker && npx wrangler deploy
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs"
import { join, extname, relative } from "node:path"
const PUB = "cloudflare/public"
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".mp3": "audio/mpeg" }
const TEXTO = new Set([".html", ".js", ".css", ".json", ".webmanifest", ".svg", ".txt"])
const arquivos = {}
const anda = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) { if (n !== "video") anda(p) } else { const rel = "/" + relative(PUB, p).split("\\").join("/"); if (rel === "/_headers") continue; const ext = extname(n).toLowerCase(); const b = readFileSync(p); arquivos[rel] = TEXTO.has(ext) ? { t: TIPOS[ext], s: b.toString("utf8") } : { t: TIPOS[ext] || "application/octet-stream", b: b.toString("base64") } } } }
anda(PUB)
writeFileSync("cloudflare/worker/assets.js", "export default " + JSON.stringify(arquivos) + "\n")
console.log("arquivos:", Object.keys(arquivos).length)
