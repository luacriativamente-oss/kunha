// Gera dist/lumina-worker.js: um Cloudflare Worker que serve o app (PWA) e o proxy do DataJud no mesmo endereço.
// Uso: node tools/build-worker.mjs
import {readFileSync, writeFileSync, readdirSync, statSync} from 'node:fs';
import {join, extname} from 'node:path';
const ROOT = new URL('..', import.meta.url).pathname;
const TYPES = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png'};
const files = ['index.html','sw.js','manifest.webmanifest',...['css','js','icons'].flatMap(d=>readdirSync(join(ROOT,d)).map(f=>d+'/'+f))];
const assets = {};
for (const f of files) {
  if (!statSync(join(ROOT,f)).isFile() || !TYPES[extname(f)]) continue;
  let buf = readFileSync(join(ROOT,f));
  if (f === 'js/config.js') buf = Buffer.from("window.LUMINA_CONFIG = { datajudProxy: location.origin };\n");
  assets['/'+f] = {t: TYPES[extname(f)], b: buf.toString('base64')};
}
const proxy = readFileSync(join(ROOT,'worker/datajud-proxy.js'),'utf8').replace('export default {','const proxy = {');
const out = `${proxy}
const ASSETS = ${JSON.stringify(assets)};
const SEC = {'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Permissions-Policy':'camera=(self), microphone=(self), geolocation=(self)'};
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === '/health' || url.pathname.startsWith('/datajud/') || req.method === 'OPTIONS') return proxy.fetch(req, env, ctx);
    const p = url.pathname === '/' ? '/index.html' : url.pathname;
    const a = ASSETS[p];
    if (!a) return new Response('Não encontrado', {status: 404});
    const bin = Uint8Array.from(atob(a.b), c => c.charCodeAt(0));
    const cache = p.startsWith('/icons/') ? 'public, max-age=86400' : 'no-cache';
    return new Response(bin, {headers: {'Content-Type': a.t, 'Cache-Control': cache, ...SEC}});
  }
};
`;
writeFileSync(join(ROOT,'dist/lumina-worker.js'), out);
console.log('dist/lumina-worker.js', (out.length/1024).toFixed(0)+' KB', Object.keys(assets).length+' arquivos');
