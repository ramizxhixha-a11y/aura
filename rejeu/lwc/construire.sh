#!/bin/sh
# rejeu/lwc/construire.sh — [GO MARCHÉ ZOOM · 19/12/2026] (S60) d'où vient js/18g0-lightweight-charts-5.4.0.js, et comment le refaire.
# Bibliothèque de graphiques de TradingView (Lightweight Charts™ 5.4.0, licence Apache 2.0 : vendor/lightweight-charts-5.4.0/LICENSE et NOTICE).
# Le fichier du dépôt est le « standalone production » du paquet npm, OCTET POUR OCTET (aucune retouche) :
#   paquet  lightweight-charts@5.4.0 · intégrité npm sha512-DElrN5H4pUYve0///f+BlhfIZpR9jrBuFp/ti+sawcJZld/0Jy3ydlBg2iDExfYUKP7qyeAkrQtlDuhlMd8LKw==
#   fichier dist/lightweight-charts.standalone.production.js · sha256 c46c8cf0ece6dbb2c827220ac3c4f530b839766b3f87ec604c6e4a4587f48cbd
# Relu avant livraison : aucun appel réseau (ni fetch, ni XMLHttpRequest, ni WebSocket, ni eval), une seule globale posée : window.LightweightCharts.
# Il n'est PAS dans le HTML : js/18g-marche-direct.js le charge à la 1re ouverture de Marché sur un écran (jamais sur la page du serveur).
# usage : sh rejeu/lwc/construire.sh <dossier vide hors du dépôt>
set -eu
D="${1:?dossier vide hors du dépôt}"
mkdir -p "$D" && cd "$D"
npm pack lightweight-charts@5.4.0 -q >/dev/null
I=$(openssl dgst -sha512 -binary lightweight-charts-5.4.0.tgz | base64 -w0)
[ "sha512-$I" = "sha512-DElrN5H4pUYve0///f+BlhfIZpR9jrBuFp/ti+sawcJZld/0Jy3ydlBg2iDExfYUKP7qyeAkrQtlDuhlMd8LKw==" ] || { echo "intégrité npm différente : STOP"; exit 1; }
mkdir -p x && tar xzf lightweight-charts-5.4.0.tgz -C x
H=$(sha256sum x/package/dist/lightweight-charts.standalone.production.js | cut -d' ' -f1)
[ "$H" = "c46c8cf0ece6dbb2c827220ac3c4f530b839766b3f87ec604c6e4a4587f48cbd" ] || { echo "sha256 différent : STOP"; exit 1; }
echo "OK : $D/x/package/dist/lightweight-charts.standalone.production.js → js/18g0-lightweight-charts-5.4.0.js"
