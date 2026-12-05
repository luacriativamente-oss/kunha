// Comunidade anônima na Cloudflare.
// As conversas precisam de um lugar para ficar guardadas (KV, D1 ou Durable Object).
// O acesso atual à conta Cloudflare não permite criar nenhum deles, então, por enquanto, a comunidade avisa que está fechada.
// Quando houver um KV ligado a este projeto com o nome COMUNIDADE_KV, é só portar a lógica de netlify/functions/comunidade.mts.
const fechado = () => Response.json({ erro: "A comunidade abre em breve. Enquanto isso, se precisar de ajuda agora, ligue 180." }, { status: 503, headers: { "Cache-Control": "no-store" } })
export const onRequest = fechado
