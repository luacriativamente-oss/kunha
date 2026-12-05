// Proxy da Lumina para a API Pública do DataJud (CNJ), em Cloudflare Workers (plano gratuito).
// Por quê: a API do CNJ não envia cabeçalhos CORS, então o navegador não pode chamá-la direto.
// Segurança: só aceita consulta por NÚMERO de processo, nunca por nome; não guarda nada; não registra o número.
// Chave: a chave pública divulgada pelo CNJ em https://datajud-wiki.cnj.jus.br/api-publica/acesso
// (o CNJ pode trocá-la a qualquer momento; defina DATAJUD_KEY nas variáveis do Worker para atualizar sem mexer no código).
const CHAVE_PUBLICA = 'cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw==';
const ALIAS = /^(tj[a-z]{2}|tjdft|trf[1-6]|trt([1-9]|1[0-9]|2[0-4])|tre-[a-z]{2,3}|stj|tjm(mg|rs|sp))$/;

export default {
  async fetch(req, env) {
    const origem = env.ALLOWED_ORIGIN || '*';
    const cors = {'Access-Control-Allow-Origin': origem, 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin'};
    const json = (o, s = 200) => new Response(JSON.stringify(o), {status: s, headers: {...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'}});
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    const url = new URL(req.url);
    if (url.pathname === '/health') return json({ok: true, servico: 'lumina-datajud'});
    const m = url.pathname.match(/^\/datajud\/([a-z0-9-]+)$/);
    if (!m || req.method !== 'POST') return json({erro: 'rota inválida'}, 404);
    if (!ALIAS.test(m[1])) return json({erro: 'tribunal não suportado'}, 400);
    let numero;
    try { numero = String((await req.json()).numero || '').replace(/\D/g, ''); } catch { return json({erro: 'corpo inválido'}, 400); }
    if (numero.length !== 20) return json({erro: 'número do processo deve ter 20 dígitos'}, 400);
    const r = await fetch(`https://api-publica.datajud.cnj.jus.br/api_publica_${m[1]}/_search`, {
      method: 'POST',
      headers: {'Authorization': 'APIKey ' + (env.DATAJUD_KEY || CHAVE_PUBLICA), 'Content-Type': 'application/json'},
      body: JSON.stringify({size: 5, query: {match: {numeroProcesso: numero}}})
    });
    const corpo = await r.text();
    return new Response(corpo, {status: r.status, headers: {...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'}});
  }
};
