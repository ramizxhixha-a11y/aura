// [SERVEUR · 05/12/2026] VERSION 20261205a · serveur/creer.js — côté SESSION de Claude : créer / voir / supprimer le serveur d'AURA chez Hetzner
// (API Cloud v1). Les secrets arrivent par l'environnement de la commande, jamais par un fichier ; ils ne partent qu'à l'API Hetzner (user_data
// du serveur) et ne sont jamais affichés.
//   HCLOUD_TOKEN=… node serveur/creer.js offre                     types de serveur commandables (≥ 4 Go), lieux UE, prix
//   HCLOUD_TOKEN=… AURA_PONT_PAT=… AURA_SENTRY_DSN=… AURA_AMORCE=backups/… AURA_AMORCE_SHA256=… [AURA_BRANCHE=main]
//     node serveur/creer.js creer [--type cx23] [--lieu fsn1]       pare-feu sans entrée, clé SSH jetable (aucun mot de passe root), cloud-init rempli
//   HCLOUD_TOKEN=… node serveur/creer.js etat                      le serveur « aura8 » : statut, type, lieu, IPv4
//   HCLOUD_TOKEN=… node serveur/creer.js supprimer --oui           supprime le serveur « aura8 » (le pare-feu et la clé restent)
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const API = 'https://api.hetzner.cloud/v1', NOM = 'aura8', LIEUX_UE = ['fsn1', 'nbg1', 'hel1'], RAM_MIN = 4;
const argv = process.argv.slice(2), opt = {}, pos = [];
for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) { const k = argv[i].slice(2); opt[k] = (argv[i + 1] && !argv[i + 1].startsWith('--')) ? argv[++i] : true; } else pos.push(argv[i]); }
const JETON = String(process.env.HCLOUD_TOKEN || '').trim();
const fin = m => { console.error('⛔ ' + m); process.exit(2); };
if (!JETON) fin('HCLOUD_TOKEN absent');
async function api(m, chemin, corps) {
  const r = await fetch(API + chemin, { method: m, headers: { Authorization: 'Bearer ' + JETON, 'Content-Type': 'application/json' }, body: corps ? JSON.stringify(corps) : undefined });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
  if (!r.ok) fin(m + ' ' + chemin + ' → HTTP ' + r.status + ' ' + (j && j.error ? j.error.code + ' : ' + j.error.message : t.slice(0, 200)));
  return j;
}
async function offre() {
  const [types, dcs] = await Promise.all([api('GET', '/server_types?per_page=50'), api('GET', '/datacenters?per_page=50')]);
  const dispo = {};   // lieu → ids commandables
  for (const d of dcs.datacenters) { const l = d.location.name; if (!LIEUX_UE.includes(l)) continue; (dispo[l] = dispo[l] || new Set()); d.server_types.available.forEach(id => dispo[l].add(id)); }
  const lignes = [];
  for (const t of types.server_types) {
    if (t.deprecated || t.memory < RAM_MIN) continue;
    for (const p of t.prices) {
      if (!LIEUX_UE.includes(p.location) || !(dispo[p.location] && dispo[p.location].has(t.id))) continue;
      lignes.push({ type: t.name, lieu: p.location, cpu: t.cores, ram: t.memory, disque: t.disk, archi: t.architecture, prixMoisHT: Number(p.price_monthly.net) });
    }
  }
  lignes.sort((a, b) => a.prixMoisHT - b.prixMoisHT || a.type.localeCompare(b.type));
  return lignes;
}
async function trouver() { const j = await api('GET', '/servers?name=' + NOM); return j.servers[0] || null; }
function remplir(modele, v) {
  let s = modele;
  for (const [k, val] of Object.entries(v)) { if (!val || /[\r\n'"`$\\]/.test(val)) fin('valeur absente ou hors forme : ' + k); s = s.split('@@' + k + '@@').join(val); }
  if (/@@[A-Z_0-9]+@@/.test(s)) fin('cloud-init : une valeur manque');
  return s;
}
(async () => {
  const cmd = pos[0];
  if (cmd === 'offre') { const l = await offre(); console.table(l.slice(0, 12)); return; }
  if (cmd === 'etat') { const s = await trouver(); if (!s) return console.log('aucun serveur « ' + NOM + ' »');
    console.log({ id: s.id, statut: s.status, type: s.server_type.name, lieu: s.datacenter.location.name, ipv4: s.public_net.ipv4 && s.public_net.ipv4.ip, cree: s.created, parefeu: (s.public_net.firewalls || []).map(f => f.id + ':' + f.status) }); return; }
  if (cmd === 'supprimer') { if (opt.oui !== true) fin('ajoute --oui : la suppression efface le disque du serveur (l\'état d\'AURA y vit ; son dernier backup est dans aura-pont)'); const s = await trouver(); if (!s) return console.log('rien à supprimer'); await api('DELETE', '/servers/' + s.id); console.log('supprimé : ' + s.id); return; }
  if (cmd !== 'creer') fin('commande : offre | creer | etat | supprimer --oui');
  if (await trouver()) fin('un serveur « ' + NOM + ' » existe déjà (etat / supprimer --oui)');
  const E = process.env, valeurs = { PONT_PAT: String(E.AURA_PONT_PAT || '').trim(), SENTRY_DSN: String(E.AURA_SENTRY_DSN || '').trim(), AMORCE: String(E.AURA_AMORCE || '').trim(),
    AMORCE_SHA256: String(E.AURA_AMORCE_SHA256 || '').trim().toLowerCase(), BRANCHE: String(E.AURA_BRANCHE || 'main').trim() };
  if (!/^github_pat_[A-Za-z0-9_]{20,243}$/.test(valeurs.PONT_PAT)) fin('AURA_PONT_PAT : un PAT fine-grained (github_pat_…) est attendu');
  if (!/^https:\/\/[0-9a-f]{32}@o\d+\.ingest\.[a-z.]*sentry\.io\/\d+$/.test(valeurs.SENTRY_DSN)) fin('AURA_SENTRY_DSN hors forme');
  if (!/^backups\/aura_guardian_full_\d{8}-\d{6}\.json(\.gz)?$/.test(valeurs.AMORCE)) fin('AURA_AMORCE hors forme');
  if (!/^[0-9a-f]{64}$/.test(valeurs.AMORCE_SHA256)) fin('AURA_AMORCE_SHA256 hors forme');
  if (!/^[A-Za-z0-9._/-]{1,80}$/.test(valeurs.BRANCHE)) fin('AURA_BRANCHE hors forme');
  const userData = remplir(fs.readFileSync(path.join(__dirname, 'cloud-init.yaml'), 'utf8'), valeurs);
  // le type : celui demandé, sinon le moins cher commandable (≥ 4 Go) dans l'UE
  const l = await offre(); if (!l.length) fin('aucun type ≥ ' + RAM_MIN + ' Go commandable dans ' + LIEUX_UE.join(', '));
  const choix = l.find(x => (!opt.type || x.type === opt.type) && (!opt.lieu || x.lieu === opt.lieu)); if (!choix) fin('type / lieu demandés non commandables ; offre : ' + l.map(x => x.type + '@' + x.lieu).join(' '));
  const img = (await api('GET', '/images?type=system&name=ubuntu-24.04&architecture=' + choix.archi)).images[0]; if (!img) fin('image ubuntu-24.04 introuvable (' + choix.archi + ')');
  // pare-feu : aucune règle entrante = rien n'entre (le serveur ne fait que sortir)
  let pf = (await api('GET', '/firewalls?name=aura8-sans-entree')).firewalls[0];
  if (!pf) pf = (await api('POST', '/firewalls', { name: 'aura8-sans-entree', rules: [], labels: { app: 'aura8' } })).firewall;
  // clé SSH jetable : sa partie privée n'est jamais gardée → pas de mot de passe root, et personne ne peut se connecter
  let cle = (await api('GET', '/ssh_keys?name=aura8-jetable')).ssh_keys[0];
  if (!cle) { const { publicKey } = crypto.generateKeyPairSync('ed25519'); const brut = publicKey.export({ type: 'spki', format: 'der' }).subarray(12);
    const blob = Buffer.concat([Buffer.from([0, 0, 0, 11]), Buffer.from('ssh-ed25519'), Buffer.from([0, 0, 0, 32]), brut]);
    cle = (await api('POST', '/ssh_keys', { name: 'aura8-jetable', public_key: 'ssh-ed25519 ' + blob.toString('base64') + ' aura8-jetable', labels: { app: 'aura8' } })).ssh_key; }
  const r = await api('POST', '/servers', { name: NOM, server_type: choix.type, image: img.id, location: choix.lieu, user_data: userData, ssh_keys: [cle.id],
    firewalls: [{ firewall: pf.id }], public_net: { enable_ipv4: true, enable_ipv6: true }, labels: { app: 'aura8' }, start_after_create: true });
  console.log({ cree: r.server.id, type: choix.type, lieu: choix.lieu, prixMoisHT: choix.prixMoisHT, statut: r.server.status, ipv4: r.server.public_net.ipv4 && r.server.public_net.ipv4.ip, motDePasseRoot: r.root_password ? 'ATTENTION : un mot de passe a été créé' : 'aucun' });
})().catch(e => fin(e.message));
