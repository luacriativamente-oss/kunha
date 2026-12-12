#!/bin/sh
# Publica a Kunhã no Cloudflare Pages (https://kunha.pages.dev) no "modo avançado":
# o app inteiro vai dentro de um único _worker.js; os vídeos são servidos pelo endereço do Vercel.
# Precisa de CLOUDFLARE_API_TOKEN (permissão Pages: editar) e CLOUDFLARE_ACCOUNT_ID.
set -e
cd "$(dirname "$0")/.."
sh tools/build-cloudflare.sh
node tools/build-cloudflare-worker.mjs
npx -y esbuild@0.24 cloudflare/worker/index.js --bundle --format=esm --platform=neutral --outfile=cloudflare/worker/out/_worker.js --log-level=warning
curl -s -X POST "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects/kunha/deployments" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -F 'manifest={}' -F branch=main \
  -F "_worker.js=@cloudflare/worker/out/_worker.js;type=application/javascript+module"
echo
