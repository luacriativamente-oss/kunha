#!/bin/sh
# Monta a pasta que vai para a Cloudflare Pages (cloudflare/public).
# Publicar: sh tools/build-cloudflare.sh && cd cloudflare && npx wrangler pages deploy public --project-name kunha --branch main
set -e
cd "$(dirname "$0")/.."
D=cloudflare/public
rm -rf "$D" && mkdir -p "$D"
cp index.html landing.html admin.html sw.js manifest*.webmanifest "$D"/
cp -r css js icons img video "$D"/
cp docs/mapa-do-app.html "$D"/mapa-do-app.html
cat > "$D/_headers" <<'H'
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: DENY
  Permissions-Policy: camera=(self), microphone=(self), geolocation=(self)
/sw.js
  Cache-Control: no-cache
H
echo "pronto: $D"
