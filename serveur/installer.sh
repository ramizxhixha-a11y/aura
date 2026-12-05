#!/bin/bash
# [SERVEUR · 05/12/2026] VERSION 20261205a · serveur/installer.sh — installation d'AURA sur un serveur neuf (go serveur)
# Lancé UNE fois par cloud-init, en root, après le clone du dépôt dans /opt/aura/code (voir serveur/cloud-init.yaml).
# Chaque étape est dite à Sentry (environnement « serveur ») : personne ne se connecte à ce serveur, Sentry est la seule fenêtre.
# Les secrets restent dans /etc/aura/aura.env (posé par cloud-init) : jamais affichés, jamais envoyés.
set -uo pipefail
ENVF=/etc/aura/aura.env
CODE=/opt/aura/code
ETAT=/var/lib/aura
# shellcheck disable=SC1090
. "$ENVF"

DSN="${AURA_SENTRY_DSN:-}"
CLE=$(printf '%s' "$DSN" | sed -E 's#^https://([^@]+)@.*#\1#')
HOTE=$(printf '%s' "$DSN" | sed -E 's#^https://[^@]+@([^/]+)/.*#\1#')
PROJET=$(printf '%s' "$DSN" | sed -E 's#^.*/([0-9]+)$#\1#')
dire() {   # $1 niveau, $2 message (texte fixe : aucun secret)
  echo "$(date -Is) [$1] $2"
  [ -n "$DSN" ] || return 0
  local id; id=$(head -c16 /dev/urandom | od -An -tx1 | tr -d ' \n')
  local msg; msg=$(printf '%s' "AURA8 · serveur · installation · $2" | sed 's/\\/\\\\/g; s/"/\\"/g')
  printf '%s\n%s\n%s\n' "{\"event_id\":\"$id\"}" '{"type":"event"}' \
    "{\"event_id\":\"$id\",\"level\":\"$1\",\"platform\":\"other\",\"logger\":\"aura-installer\",\"environment\":\"serveur\",\"message\":{\"formatted\":\"$msg\"}}" \
    | curl -fsS -m 20 -X POST -H 'Content-Type: application/x-sentry-envelope' --data-binary @- \
      "https://$HOTE/api/$PROJET/envelope/?sentry_key=$CLE&sentry_version=7" >/dev/null 2>&1 || true
}
etape() { echo "── $1"; }
echec() { dire error "ÉCHEC : $1 (journal : /var/log/aura-installer.log)"; exit 1; }

dire info "début (machine $(uname -m), $(. /etc/os-release && echo "$PRETTY_NAME"))"

etape "fuseau"
timedatectl set-timezone Europe/Brussels || true

etape "mémoire d'appoint (swap 2 Go)"
if ! swapon --show | grep -q '/swapfile'; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile && echo '/swapfile none swap sw 0 0' >> /etc/fstab || dire warning "swap non créé"
fi

etape "paquets système"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q || echec "apt-get update"
apt-get install -y -q ca-certificates curl git unattended-upgrades || echec "paquets de base"

etape "Node.js 22"
if ! node -v 2>/dev/null | grep -Eq '^v(2[2-9]|[3-9][0-9])\.'; then
  curl -fsSL https://deb.nodesource.com/setup_22.x -o /tmp/nodesource.sh || echec "téléchargement NodeSource"
  bash /tmp/nodesource.sh >/dev/null || echec "dépôt NodeSource"
  apt-get install -y -q nodejs || echec "installation de Node.js"
fi
dire info "Node.js $(node -v)"

etape "utilisateur aura"
id aura >/dev/null 2>&1 || useradd --system --home-dir "$ETAT" --create-home --shell /usr/sbin/nologin aura || echec "utilisateur aura"
mkdir -p "$ETAT" && chown -R aura:aura "$ETAT" "$CODE"
chown root:aura "$ENVF" && chmod 0640 "$ENVF"
sudo -u aura git config --global --add safe.directory "$CODE" || true

etape "dépendances du lanceur"
cd "$CODE/serveur" || echec "dossier serveur absent"
sudo -u aura -H npm ci --omit=dev --no-audit --no-fund || echec "npm ci"
PW="$CODE/serveur/node_modules/.bin/playwright"
"$PW" install-deps chromium >/dev/null || echec "dépendances système de Chromium"
sudo -u aura -H env PLAYWRIGHT_BROWSERS_PATH="$ETAT/navigateurs" "$PW" install chromium >/dev/null || echec "téléchargement de Chromium"

etape "service"
cp "$CODE/serveur/aura-serveur.service" /etc/systemd/system/aura-serveur.service || echec "copie du service"
systemctl daemon-reload && systemctl enable --now aura-serveur || echec "démarrage du service"
sleep 20
if systemctl is-active --quiet aura-serveur; then dire info "installation finie : le service tourne"; else dire error "installation finie mais le service ne tourne pas : $(systemctl show -p Result --value aura-serveur)"; fi
