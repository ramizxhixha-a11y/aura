// [GO RÉVEIL · 12/12/2026] VERSION 20261212b · + LE RÉVEIL DE CLAUDE (serveur/reveil.js) : toutes les 5 s, la page lui remet ses positions ouvertes et ses trades
//   fermés (EV, RE) et les ordres « reveil » signés (19b → 19h) ; à chaque ouverture, fermeture ou alerte du lanceur pendant qu'une position est ouverte, il
//   appelle la tâche planifiée de Claude (au plus un appel toutes les 5 min). Le jeton de la tâche n'entre jamais dans la page. https4 rend aussi les en-têtes.
// [GO RÉGLAGES · 10/12/2026] VERSION 20261210a · + l'enregistreur (js/14) écrit ses fichiers du jour dans ETAT/rec par le lanceur (avant : perdus au-delà de 14 jours).
// [GO RÉEL · 07/12/2026] VERSION 20261207g · + L'EXÉCUTEUR BITVAVO (serveur/reel.js) : toutes les 5 s, la page lui remet les ordres « reel » signés (19b → 19e) et ce que
//   tient la poche tendance ; il revérifie, agit sur le compte Bitvavo de Rams (appels en IPv4) et rend son statut à la page. La clé n'entre jamais dans la page.
// [GO ÉCRAN VIVANT · 07/12/2026] VERSION 20261207c · + écrans dans aura-pont (ecransPont : fiches et captures des écrans reçues par le lien, demandes ecrans/voir-*.json)
// [GO GUARDIAN · 06/12/2026] VERSION 20261206k · + lien : message « gdn » (analyse Guardian de la page, dep.gdn) · + ménage horaire d'aura-pont (demandes/ et reponses/ de plus de 2 h, rien d'autre)
// [GO SYNCHRONISATION · 06/12/2026] VERSION 20261206h · + LIEN DIRECT avec les écrans (serveur/lien.js : tunnel sortant Cloudflare, WebSocket chiffré de bout en
// bout, l'écran signé par sa clé épinglée) : ordres en moins d'une seconde, synchro complète sans GitHub, VUE vivante chaque seconde. Le relais par
// aura-pont reste (repli) ; un même ordre arrivé par les deux chemins reçoit la même réponse et n'est exécuté qu'une fois (cache des réponses).
// [SERVEUR · 05/12/2026] VERSION 20261205d · serveur/aura-serveur.js — LE LANCEUR D'AURA SUR LE SERVEUR (go serveur)
// AURA = une page web. Ici elle tourne 24 h/24 dans Chromium sans écran (Playwright), comme sur la tablette, avec un profil PERSISTANT
// (IndexedDB et localStorage gardés d'un lancement à l'autre). Le code est le dépôt du code cloné (AURA_CODE), servi en local
// (127.0.0.1, jamais exposé). Le lanceur :
//   • pose window.__AURA_ROLE = 'serveur' avant tout script (19-cerveau : cette page est le cerveau ; Sentry : environnement « serveur ») ;
//   • AMORCE au premier lancement : l'état de départ = un backup d'aura-pont choisi (AURA_AMORCE, vérifié par son SHA-256), écrit par le
//     chemin des restaurations de l'app (09b2 _chosenStateRefus / _writeChosenState) ; les migrations « une fois » déjà faites sur la
//     tablette sont marquées faites AVANT (sans ça, aura_permode_reset_v2 mettrait les 3 modes en pause) ; le PAT du pont n'est posé
//     qu'APRÈS (l'état vide du premier chargement n'atteint jamais aura-pont) ;
//   • SURVEILLE chaque minute : page qui répond, état prêt, moteur qui bat (dernier simTick < 30 s). Sain → battement à Sentry
//     (moniteur « aura8-serveur », toutes les 5 min : son silence prévient Rams par mail). Page muette 3 min → Chromium relancé ;
//     moteur arrêté alors qu'un mode est en play 10 min → page rechargée ; toute relance est dite à Sentry ;
//   • SUIT LE CODE : toutes les 5 min, git fetch de la branche ; nouvelle version de l'app → sauvegarde puis rechargement ; nouveau
//     lanceur → sauvegarde puis sortie (systemd relance la nouvelle version) ; tant que la branche n'est pas main, passe sur main dès
//     que main porte serveur/aura-serveur.js ;
//   • une fois par jour : rechargement propre (tas JS neuf) et un backup déposé par le pont de l'app elle-même (demande « backup » de la
//     liste fermée, servie par la page) ;
//   • SIGTERM : sauvegarde, puis fermeture.
// Rien ici ne décide d'un trade, ne touche une position ni AUTO / MANU : le lanceur ne fait que garder la page en vie.
// [SERVEUR PHASE 2 · 05/12/2026] + RELAIS DES ORDRES SIGNÉS de la tablette écran (js/19b-ordres.js) : toutes les 3 s (10 s avant le 05/12 22:52, « très lent »), il relève ordres/ dans
// aura-pont, remet le TEXTE de chaque ordre à la page (window._auraOrdres.recevoir) — c'est ELLE qui vérifie la clé épinglée (serveur/cerveau.json
// de CE clone), la signature, la date, le rejeu, et qui exécute par les fonctions des gestes —, écrit sa réponse dans ordres-faits/<id>.json et
// retire l'ordre. Le lanceur ne lit d'un ordre que son nom et sa taille ; il ne l'exécute pas et ne décide de rien (page pas prête : il revient).
// Secrets : /etc/aura/aura.env (lisible par root et aura seuls), jamais écrits ailleurs, jamais envoyés à Sentry.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process'), zlib = require('zlib'), crypto = require('crypto');

const V = '20261212b';
const E = process.env;
const CODE = path.resolve(E.AURA_CODE || path.join(__dirname, '..'));
const ETAT = path.resolve(E.AURA_ETAT || '/var/lib/aura');
const PROFIL = path.resolve(E.AURA_PROFIL || path.join(ETAT, 'profil'));
const PORT = Number(E.AURA_PORT) || 8800;
const PORT_LIEN = Number(E.AURA_PORT_LIEN) || 8801;   // [GO SYNCHRONISATION · 06/12/2026] le lien direct (127.0.0.1 : seul le tunnel y mène)
const PAT = String(E.AURA_PONT_PAT || '').trim();
const DSN = String(E.AURA_SENTRY_DSN || '').trim();
const CRON = String(E.AURA_SENTRY_CRON || 'aura8-serveur').trim();
const ESSAI = E.AURA_ESSAI === '1';   // banc : pas de pont, pas de Sentry, ping Binance simulé (le bac à sable de Claude n'atteint pas Binance)
const PAGE = '/AURA8_v118.html', VIDE = '/__aura_vide';
const DEPOT = 'https://api.github.com/repos/ramizxhixha-a11y/aura-pont';
const RE_PAT = /^github_pat_[A-Za-z0-9_]{20,243}$/;
const RE_AMORCE = /^backups\/aura_guardian_full_\d{8}-\d{6}\.json(\.gz)?$/;
const SURV_MS = 60000, CHECKIN_MS = 300000, MAJ_MS = 300000, JOUR_MS = 86400000, ORDRES_MS = 3000;   // ordres : 3 s ≈ 1 200 relèves / h (304 non comptés par GitHub ; dossier vide = 404 compté) sur 5 000 / h du PAT
// Migrations « une fois » de l'app (drapeau localStorage) déjà passées sur la tablette : marquées faites avant le 1er chargement.
// banc-serveur.js vérifie que toute clé de cette forme présente dans le code est ici ou dans NON_DRAPEAUX (une nouvelle migration doit être jugée).
const DRAPEAUX = ['aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2',
  'aura_purgejournal_20260823', 'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4'];
const NON_DRAPEAUX = ['aura_bunker_cap_ref_v90', 'aura_memory_v86'];   // données ou clé retirée : jamais posées
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };

const journal = (...a) => console.log(new Date().toISOString(), ...a);
const dort = ms => new Promise(r => setTimeout(r, ms));
const borne = (p, ms, quoi) => Promise.race([p, new Promise((_, non) => setTimeout(() => non(new Error((quoi || 'opération') + ' : plus de ' + ms / 1000 + ' s')), ms))]);
const lireJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const ecrireJson = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + '.tmp', JSON.stringify(o, null, 1)); fs.renameSync(f + '.tmp', f); };
const sansSecret = s => String(s).replace(/github_pat_[A-Za-z0-9_]+/g, 'github_pat_…').replace(/\/\/[^@/\s]*@/g, '//');

// ── Sentry : messages du lanceur et battement (moniteur à échéance) ──
let dsn = null, reveil = null;   // [GO RÉVEIL · 12/12/2026] reveil : créé dans principal()
try { if (DSN) { const u = new URL(DSN); dsn = { cle: u.username, hote: u.protocol + '//' + u.host, projet: u.pathname.replace(/\//g, '') }; } } catch (e) { dsn = null; }
const dits = {};
async function signaler(niveau, message, extra) {
  journal('[' + niveau + ']', message);
  try { if (reveil) reveil.anomalie(niveau, message); } catch (e) {}   // [GO RÉVEIL · 12/12/2026] une alerte pendant qu'une position est ouverte réveille Claude (serveur/reveil.js)
  if (!dsn || ESSAI) return;
  const cle = niveau + ':' + message; if (dits[cle] && Date.now() - dits[cle] < 3600000) return; dits[cle] = Date.now();   // une fois par heure et par message
  const id = crypto.randomBytes(16).toString('hex');
  const ev = { event_id: id, timestamp: Date.now() / 1000, level: niveau, platform: 'node', logger: 'aura-serveur', environment: 'serveur', release: 'aura-serveur@' + V,
    message: { formatted: sansSecret('AURA8 · serveur · ' + message) }, tags: { role: 'lanceur' }, extra: extra ? JSON.parse(sansSecret(JSON.stringify(extra))) : undefined };
  const corps = JSON.stringify({ event_id: id, sent_at: new Date().toISOString() }) + '\n' + JSON.stringify({ type: 'event' }) + '\n' + JSON.stringify(ev);
  try { await borne(fetch(dsn.hote + '/api/' + dsn.projet + '/envelope/?sentry_key=' + dsn.cle + '&sentry_version=7', { method: 'POST', body: corps, headers: { 'Content-Type': 'application/x-sentry-envelope' } }), 20000, 'Sentry'); } catch (e) { journal('Sentry injoignable :', e.message); }
}
async function battement(statut) {
  if (!dsn || ESSAI) return;
  try { await borne(fetch(dsn.hote + '/api/' + dsn.projet + '/cron/' + encodeURIComponent(CRON) + '/' + dsn.cle + '/?status=' + statut), 20000, 'battement'); } catch (e) { journal('battement non envoyé :', e.message); }
}

// ── aura-pont (PAT du serveur) ──
async function pont(methode, chemin, corps, brut, etag) {
  const r = await borne(fetch(DEPOT + chemin, { method: methode, redirect: 'error', headers: { Authorization: 'Bearer ' + PAT, Accept: brut ? 'application/vnd.github.raw' : 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'aura-serveur', ...(etag ? { 'If-None-Match': etag } : {}), ...(corps ? { 'Content-Type': 'application/json' } : {}) }, body: corps ? JSON.stringify(corps) : undefined }), 120000, 'aura-pont ' + chemin);
  return r;
}

// ── [SERVEUR PHASE 2 · 05/12/2026] relais des ordres signés : ordres/<id>.json → page (19b recevoir) → ordres-faits/<id>.json ──
// dep : { pont, evaluer(id, texte) → réponse de la page, faits: Map id → date, sauverFaits(), signaler, journal, now }. Rien n'est exécuté ici.
const RE_ORDRE = /^(\d{8}-\d{6}-[a-z0-9]{6})\.json$/, ORDRE_MAX = 4096, ORDRE_VIE_MS = 360000, FAIT_VIE_MS = 86400000, FAITS_MAX = 500;
function dateOrdre(id) { const m = /^(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)-/.exec(id); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : NaN; }
function relaisOrdres(dep) {
  let etag = null, occupe = false, menageAt = 0;
  const enAttente = new Map();   // id → texte de la réponse déjà bâtie par la page, écriture ratée : jamais renvoyée à la page
  const reponses = new Map();    // [GO SYNCHRONISATION · 06/12/2026] id → texte de la réponse : un ordre arrivé par le lien PUIS par aura-pont (lien coupé en route) reçoit la même réponse, sans 2e passage
  const refus = (id, err) => JSON.stringify({ id, cmd: null, ok: false, err, t: dep.now(), relais: V });
  // traiter(id, brut, age) → texte de la réponse, ou null (page pas prête : revenir) — le chemin commun d'aura-pont et du lien direct
  // [relecture adverse 06/12, constat 4] un même id arrivé par les deux chemins PENDANT que la page travaille reçoit la MÊME promesse (une seule lecture par la page)
  const enCours = new Map();
  function traiter(id, brut, age) {
    if (reponses.has(id)) return Promise.resolve(reponses.get(id));
    if (enCours.has(id)) return enCours.get(id);
    const p = traiterUneFois(id, brut, age);
    enCours.set(id, p); p.then(() => enCours.delete(id), () => enCours.delete(id));
    return p;
  }
  async function traiterUneFois(id, brut, age) {
    if (dep.faits.has(id)) return refus(id, 'ordre déjà reçu par le serveur (sa réponse est perdue : relance du lanceur) — relis l\'état avant de refaire le geste');
    let texte;
    if (!(typeof brut === 'string' && brut.length <= ORDRE_MAX)) texte = refus(id, 'ordre trop long : refusé par le serveur');
    else if (!(age <= ORDRE_VIE_MS)) texte = refus(id, 'ordre arrivé trop tard au serveur (' + Math.round(age / 1000) + ' s) : rien n\'est fait');
    else {
      let rep; try { rep = await dep.evaluer(id, brut); } catch (x) { rep = { attendre: true, err: x.message }; }
      if (!rep || rep.attendre) {   // page en rechargement, état pas prêt : on revient ; trop vieux : refus
        if (age <= ORDRE_VIE_MS - 30000) return null;
        rep = { id, cmd: null, ok: false, err: 'le serveur n\'a pas pu le lire à temps (' + sansSecret((rep && rep.err) || 'page absente') + ') : rien n\'est fait' };
      }
      texte = sansSecret(JSON.stringify(Object.assign({}, rep, { relais: V }))).slice(0, 20000);
    }
    dep.faits.set(id, dep.now()); dep.sauverFaits();
    reponses.set(id, texte); if (reponses.size > FAITS_MAX) reponses.delete(reponses.keys().next().value);
    let o = null; try { o = JSON.parse(texte); } catch (x) {}
    await dep.signaler(o && o.ok ? 'info' : 'warning', 'ordre ' + (o && o.cmd || '?') + ' ' + id + ' : ' + (o && o.ok ? 'exécuté' : 'refusé · ' + String(o && o.err || '?').slice(0, 140)));
    return texte;
  }
  const b64 = s => Buffer.from(s, 'utf8').toString('base64');
  async function retirer(chemin, sha) { try { const r = await dep.pont('DELETE', '/contents/' + chemin, { message: 'ménage du serveur · ' + chemin, sha }); return r.ok; } catch (e) { return false; } }
  async function repondre(id, texte) {
    const r = await dep.pont('PUT', '/contents/ordres-faits/' + id + '.json', { message: 'reponse ordre ' + id + ' (serveur)', content: b64(texte) });
    return r.ok || r.status === 422;   // 422 : la réponse existe déjà
  }
  async function menage() {   // réponses de plus de 24 h (une réponse d'appairage refusé reste là un jour : elle porte la clé publique à épingler)
    const r = await dep.pont('GET', '/contents/ordres-faits');
    if (!r.ok) return;
    const L = await r.json(); if (!Array.isArray(L)) return;
    for (const e of L) { const m = e && e.type === 'file' && RE_ORDRE.exec(String(e.name)); if (m && dep.now() - dateOrdre(m[1]) > FAIT_VIE_MS) await retirer('ordres-faits/' + e.name, e.sha); }
  }
  async function relever() {
    if (occupe) return; occupe = true;
    try {
      if (dep.now() - menageAt > 3600000) { menageAt = dep.now(); try { await menage(); } catch (e) {} }
      const r = await dep.pont('GET', '/contents/ordres', null, false, etag);
      if (r.status === 304) return;
      if (r.status === 404) { etag = null; return; }
      if (!r.ok) throw new Error('liste des ordres : HTTP ' + r.status);
      const L = await r.json(), t = dep.now(); let reste = 0;
      for (const e of (Array.isArray(L) ? L : [])) {
        const m = e && e.type === 'file' && RE_ORDRE.exec(String(e.name)); if (!m) continue;
        const id = m[1], age = t - dateOrdre(id);
        let texte = enAttente.get(id);   // [relecture adverse 06/12, constat 5] déjà relayé, réponse perdue (relance du lanceur) : traiter écrit le refus EXPLICITE (« relis l'état ») au lieu de se taire ; une réponse déjà écrite n'est jamais remplacée (422)
        if (texte === undefined) {
          if (reponses.has(id)) texte = reponses.get(id);   // [GO SYNCHRONISATION] déjà servi par le lien : la même réponse, sans la page
          else if (!(Number(e.size) <= ORDRE_MAX) || !(age <= ORDRE_VIE_MS)) texte = await traiter(id, Number(e.size) <= ORDRE_MAX ? '' : 'x'.repeat(ORDRE_MAX + 1), age);   // trop gros ou trop vieux : refusé sans passer par la page
          else {
            const g = await dep.pont('GET', '/contents/ordres/' + e.name, null, true);
            if (g.status === 404) continue;
            if (!g.ok) { reste++; continue; }
            const brut = await g.text();
            texte = await traiter(id, brut.length <= ORDRE_MAX ? brut : 'x'.repeat(ORDRE_MAX + 1), age);
            if (texte === null) { reste++; continue; }
          }
          enAttente.set(id, texte);
        }
        if (await repondre(id, texte)) { enAttente.delete(id); await retirer('ordres/' + e.name, e.sha); }
        else reste++;
      }
      etag = reste ? null : (r.headers && r.headers.get && r.headers.get('etag')) || null;
    } finally { occupe = false; }
  }
  relever.traiter = traiter;   // [GO SYNCHRONISATION · 06/12/2026] le lien direct passe par le MÊME chemin (faits, cache des réponses, page qui vérifie)
  return relever;
}

// ── le code servi en local ──
const serveur = http.createServer((req, res) => {
  let u; try { u = decodeURIComponent(req.url.split('?')[0]); } catch (e) { res.writeHead(400); return res.end(); }
  if (u === VIDE) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end('<!doctype html><title>amorce</title>'); }
  const f = path.join(CODE, u === '/' ? PAGE : u);
  if (!f.startsWith(CODE + path.sep) || /[\\/]\.git([\\/]|$)/.test(f) || /[\\/]node_modules[\\/]/.test(f)) { res.writeHead(404); return res.end(); }
  fs.stat(f, (err, s) => {
    if (err || !s.isFile()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(f).pipe(res);
  });
});

// ── Chromium ──
let ctx = null, page = null, chargeAt = 0, relanceAt = 0;
async function ouvrir() {
  fs.mkdirSync(PROFIL, { recursive: true });
  const { chromium } = require('playwright');
  ctx = await chromium.launchPersistentContext(PROFIL, { headless: true, viewport: { width: 1180, height: 820 }, locale: 'fr-FR', timezoneId: 'Europe/Brussels',   // comme la tablette
    handleSIGTERM: false, handleSIGINT: false, handleSIGHUP: false,   // le lanceur sauvegarde AVANT de fermer Chromium (quitter)
    args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-features=CalculateNativeWinOcclusion'] });
  await ctx.addInitScript(() => { try { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false }); } catch (e) {} });
  if (ESSAI) await ctx.route('**/*', r => { const u = r.request().url(); if (u.startsWith('http://127.0.0.1:' + PORT)) return r.continue(); if (/\/api\/v3\/ping/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }); return r.abort(); });
  page = ctx.pages()[0] || await ctx.newPage();
  page.on('dialog', d => { journal('boîte de dialogue refusée :', d.type(), String(d.message()).slice(0, 120)); d.dismiss().catch(() => {}); });   // une confirmation ne passe jamais toute seule
  page.on('crash', () => signaler('error', 'page plantée (Chromium) : relance'));
  page.on('pageerror', e => journal('erreur de page :', String(e && e.message || e).slice(0, 200)));
  ctx.on('close', () => { ctx = null; page = null; });
}
async function fermer() { const c = ctx; ctx = null; page = null; if (c) await borne(c.close(), 30000, 'fermeture').catch(() => {}); }
async function charger() { await page.goto('http://127.0.0.1:' + PORT + PAGE, { waitUntil: 'domcontentloaded', timeout: 120000 }); chargeAt = Date.now(); }
async function attendrePret(ms) {
  const fin = Date.now() + ms;
  while (Date.now() < fin) { try { if (await borne(page.evaluate(() => window._stateReady === true && typeof S !== 'undefined' && !!S), 15000, 'état')) return true; } catch (e) {} await dort(1000); }
  return false;
}
async function sauver() { if (!page) return false; try { return await borne(page.evaluate(() => (typeof saveState === 'function') ? saveState(true) : false), 30000, 'sauvegarde'); } catch (e) { journal('sauvegarde :', e.message); return false; } }
function sante() {   // évaluée DANS la page : lecture seule
  const s = window._auraSimState, veut = typeof window._isModeRunning === 'function' && ['sim', 'paperReal', 'real'].some(m => !!window._isModeRunning(m));
  let der = null; try { der = (S.perf && S.perf._lastTickAt) ? Math.round(performance.now() - S.perf._lastTickAt) : null; } catch (e) {}
  let doc = null; try { const sc = document.querySelector('script[src*="js/02-state-init.js"]'); const m = sc && /[?&]v=([0-9a-z]+)/.exec(sc.src); doc = m ? m[1] : null; } catch (e) {}
  let cyc = null; try { cyc = S.cycle; } catch (e) {}
  return { pret: window._stateReady === true, bat: !!(s && s.running && s.interval), veut, derTickMs: der, cycle: cyc, doc, role: window.__AURA_ROLE || null,
    pont: (window._pontStatus && window._pontStatus.etat) || null, hors: window._auraNetOffline === true };
}

// ── amorce : l'état de départ ──
async function amorcer() {
  const fichier = String(E.AURA_AMORCE || ''), attendu = String(E.AURA_AMORCE_SHA256 || '').toLowerCase(), local = E.AURA_AMORCE_LOCAL;
  let octets;
  if (local) octets = fs.readFileSync(local);
  else {
    if (!RE_AMORCE.test(fichier)) throw new Error('AURA_AMORCE absent ou hors forme : ' + fichier);
    if (!RE_PAT.test(PAT)) throw new Error('AURA_PONT_PAT absent ou hors forme');
    const r = await pont('GET', '/contents/' + fichier, null, true);
    if (!r.ok) throw new Error('backup d\'amorce illisible dans aura-pont : HTTP ' + r.status);
    octets = Buffer.from(await r.arrayBuffer());
  }
  const sha = crypto.createHash('sha256').update(octets).digest('hex');
  if (!attendu || sha !== attendu) throw new Error('SHA-256 du backup d\'amorce différent de celui attendu (' + sha.slice(0, 12) + '… ≠ ' + (attendu.slice(0, 12) || 'aucun') + '…) : rien n\'est écrit');
  const texte = (/\.gz$/.test(fichier || local) ? zlib.gunzipSync(octets) : octets).toString('utf8');
  const env = JSON.parse(texte), snap = env && env._type === 'aura_guardian_full' ? env.aura : null;
  if (!snap || typeof snap.cycle !== 'number') throw new Error('backup d\'amorce sans état AURA lisible');
  // compteurs du chrono et mode à l'écran : ceux du dernier état de la tablette (etat.json), s'il est lisible — affichage seulement
  let chrono = null, ecranMode = (snap.tradingMode === 'sim' || snap.tradingMode === 'real') ? snap.tradingMode : 'paperReal';
  if (!local && RE_PAT.test(PAT)) {
    try { const r = await pont('GET', '/contents/etat.json', null, true); if (r.ok) { const j = JSON.parse(await r.text()); const c = j && j.moteur && j.moteur.chrono;
      if (c && c.secondes && typeof c.secondes === 'object') chrono = { sim: Number(c.secondes.sim) || 0, paperReal: Number(c.secondes.paperReal) || 0, real: Number(c.secondes.real) || 0 };
      if (j && (j.ecran === 'sim' || j.ecran === 'paperReal' || j.ecran === 'real')) ecranMode = j.ecran; } } catch (e) { journal('etat.json non lu pour le chrono :', e.message); }
  }
  journal('amorce : backup', fichier || local, '· cycle', snap.cycle, '· sha', sha.slice(0, 12));
  await ouvrir();
  await page.goto('http://127.0.0.1:' + PORT + VIDE, { waitUntil: 'load' });
  await page.evaluate(({ drapeaux, chrono, ecranMode }) => {
    drapeaux.forEach(k => { if (!localStorage.getItem(k)) localStorage.setItem(k, '1'); });
    localStorage.setItem('aura_current_trade_mode', ecranMode);
    if (chrono) { localStorage.setItem('aura_chrono_sim_seconds', String(chrono.sim)); localStorage.setItem('aura_chrono_paperReal_seconds', String(chrono.paperReal)); localStorage.setItem('aura_chrono_real_seconds', String(chrono.real)); }
    localStorage.removeItem('aura_pont_pat');
  }, { drapeaux: DRAPEAUX, chrono, ecranMode });
  await charger();
  if (!await attendrePret(180000)) throw new Error('amorce : l\'app ne devient pas prête (180 s)');
  const w = await borne(page.evaluate(async snap => {
    const refus = (typeof _chosenStateRefus === 'function') ? _chosenStateRefus(snap) : 'restauration indisponible';
    if (refus) return { refus };
    return await _writeChosenState(snap);
  }, snap), 120000, 'écriture de l\'état');
  if (!w || w.refus || !w.idb) throw new Error('amorce : état refusé ou non écrit · ' + JSON.stringify(w));
  await charger();
  if (!await attendrePret(180000)) throw new Error('amorce : l\'app ne redevient pas prête après l\'écriture');
  const cyc = await page.evaluate(() => S.cycle);
  if (typeof cyc !== 'number' || cyc < snap.cycle) throw new Error('amorce : cycle relu ' + cyc + ' < cycle du backup ' + snap.cycle);
  if (RE_PAT.test(PAT)) await page.evaluate(p => localStorage.setItem('aura_pont_pat', p), PAT);   // APRÈS l'état : le pont démarre au prochain chargement
  await sauver();
  await fermer();
  ecrireJson(path.join(ETAT, 'amorce.json'), { fichier: fichier || path.basename(local), sha256: sha, cycle: snap.cycle, at: new Date().toISOString(), v: V });
  await signaler('info', 'amorce faite : cycle ' + snap.cycle + ' (' + (fichier || 'fichier local') + ')');
}

// ── le code suit le dépôt ──
const git = (...a) => cp.execFileSync('git', ['-C', CODE, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 180000 }).trim();
function branche() { const b = lireJson(path.join(ETAT, 'branche.json'), null); return (b && typeof b.branche === 'string' && b.branche) || E.AURA_BRANCHE || 'main'; }
async function majCode() {
  if (ESSAI) return null;
  let b = branche();
  try {
    if (b !== 'main') {   // la branche de travail cède la place à main dès que main porte le lanceur
      git('fetch', '--depth', '1', 'origin', 'main');
      let sur = false; try { git('cat-file', '-e', 'FETCH_HEAD:serveur/aura-serveur.js'); sur = true; } catch (e) {}
      if (sur) { b = 'main'; ecrireJson(path.join(ETAT, 'branche.json'), { branche: 'main', at: new Date().toISOString() }); }
    }
    git('fetch', '--depth', '1', 'origin', b);
    const neuf = git('rev-parse', 'FETCH_HEAD'), avant = git('rev-parse', 'HEAD');
    if (neuf === avant) return null;
    const changes = git('diff', '--name-only', avant, neuf).split('\n').filter(Boolean);
    git('reset', '--hard', neuf);
    journal('code :', avant.slice(0, 7), '→', neuf.slice(0, 7), '·', changes.length, 'fichier(s)');
    if (changes.some(f => /^serveur\/(package(-lock)?\.json)$/.test(f))) cp.execFileSync('npm', ['ci', '--omit=dev', '--no-audit', '--no-fund'], { cwd: path.join(CODE, 'serveur'), stdio: 'inherit', timeout: 600000 });
    if (changes.some(f => /^serveur\/([a-z-]+\.js|package(-lock)?\.json)$/.test(f))) return 'lanceur';   // [GO SYNCHRONISATION · 06/12/2026] tout script du lanceur (lien.js compris)
    if (changes.some(f => /^(AURA8_v118\.html|js\/|css\/|guardian|serveur\/cerveau\.json)/.test(f))) return 'app';
    return null;
  } catch (e) { await signaler('warning', 'mise à jour du code impossible : ' + String(e.stderr || e.message).slice(0, 200)); return null; }
}

// ── backup du jour : demandé à la page par son propre pont (commande « backup » de la liste fermée) ──
async function backupDuJour() {
  if (ESSAI || !RE_PAT.test(PAT)) return;
  const d = new Date(), p = n => String(n).padStart(2, '0');
  const id = d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + '-srv' + crypto.randomBytes(2).toString('hex');
  try {
    const r = await pont('PUT', '/contents/demandes/' + id + '.json', { message: 'demande ' + id + ' · backup du jour (serveur)',
      content: Buffer.from(JSON.stringify({ id, cmd: 'backup', t: Date.now(), ttl: 900, args: {} })).toString('base64') });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    ecrireJson(path.join(ETAT, 'backup.json'), { id, at: new Date().toISOString() });
    journal('backup du jour demandé :', id);
  } catch (e) { await signaler('warning', 'backup du jour non demandé : ' + e.message); }
}

// ── [GO GUARDIAN · 06/12/2026] ménage d'aura-pont : demandes/ et reponses/ de plus de 2 h ──
// Constat (*app*, aura-pont 06/12 21:08 UTC) : 15 demandes « backup » restées dans demandes/ (le backup du jour du lanceur ne retire jamais la sienne ;
// l'écran rechargeait la page avant que ses retraits partent) → le connecteur refusait tout (« 15 demandes attendent déjà »). La page ne sert plus une
// demande dont le NOM date de plus de 65 min (17b FENETRE_MS) ; ses lecteurs relèvent une réponse en 4 min au plus (19 T_BACKUP) : au-delà de 2 h, ni
// l'une ni l'autre ne sert plus à personne. Seuls ces deux dossiers de passage sont touchés : JAMAIS backups/, etat.json, lien.json, ordres/.
const RE_PASSAGE = /^(\d{8}-\d{6}-[a-z0-9]{4,12})\.json$/, PASSAGE_VIE_MS = 7200000, MENAGE_MS = 3600000, MENAGE_MAX = 40;
function datePassage(id) { const m = /^(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)-/.exec(id); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : NaN; }
async function menagePont(dep) {   // dep : { pont, now, journal } → nombre de fichiers retirés
  let n = 0;
  for (const dossier of ['demandes', 'reponses']) {
    let L = null;
    try { const r = await dep.pont('GET', '/contents/' + dossier); if (!r.ok) continue; L = await r.json(); } catch (e) { continue; }
    if (!Array.isArray(L)) continue;
    for (const e of L) {
      if (n >= MENAGE_MAX) return n;
      const m = e && e.type === 'file' && RE_PASSAGE.exec(String(e.name)); if (!m || !/^[0-9a-f]{40}$/.test(String(e.sha))) continue;
      const age = dep.now() - datePassage(m[1]); if (!(age > PASSAGE_VIE_MS)) continue;
      try { const x = await dep.pont('DELETE', '/contents/' + dossier + '/' + e.name, { message: 'ménage du serveur · ' + dossier + '/' + e.name + ' (plus de 2 h)', sha: e.sha }); if (x.ok) n++; } catch (er) {}
    }
  }
  if (n) dep.journal('ménage d\'aura-pont :', n, 'fichier(s) de passage retiré(s)');
  return n;
}

// [GO SYNCHRONISATION · 06/12/2026] le lien direct est-il voulu ? serveur/cerveau.json de CE clone, clé « lien » = « oui » (une livraison l'arrête)
function lienVoulu() { const c = lireJson(path.join(CODE, 'serveur', 'cerveau.json'), null); return !!c && c.lien === 'oui'; }

// ── [GO ÉCRAN VIVANT · 07/12/2026] les écrans dans aura-pont (dossier ecrans/, dépôt PRIVÉ) ──
// Rams (07/12 01:27) : « Go écran vivant » — Claude voit le téléphone et la tablette. Ce que l'écran envoie par le lien direct (19d : fiche chaque minute ;
// fiche complète et capture sur demande) est rangé ici :
//   ecrans/<clé>.json          la dernière fiche de l'écran (clé = son code d'appareil, cerveau.json) — publiée toutes les 5 min au plus, ou tout de suite si demandée ;
//   ecrans/<clé>-capture.json  sa dernière capture (JPEG en base64), seulement sur demande ;
//   ecrans/etat.json           écrans branchés au lien, dernière demande et qui l'a reçue ;
//   ecrans/voir-<id>.json      une DEMANDE (connecteur aura_voir_ecran, rejeu/pont.js voir) : { id, t, capture, cible } — relevée toutes les 5 s (ETag : 304 non
//                              comptés), transmise aux écrans (« veux »), puis retirée. Plus de 10 min : retirée sans suite.
// Rien n'est exécuté : la demande ne dit que « fiche » ou « fiche + capture », et seulement aux écrans déjà branchés et appairés.
const ECRANS_MS = 5000, FICHE_PUBLIE_MS = 300000, VOIR_VIE_MS = 600000, ETAT_ECRANS_MS = 300000;
const RE_VOIR = /^voir-(\d{8}-\d{6}-[a-z0-9]{4,12})\.json$/, RE_CLE = /^[0-9a-f]{16}$/;
function ecransPont(dep) {   // dep : { pont, lien() → lien ou null, now, journal }
  const shas = new Map(), pubAt = new Map(), traitees = new Map();
  let etag = null, occupe = false, etatAt = 0, etatSig = '', derniere = null;
  const b64 = s => Buffer.from(s, 'utf8').toString('base64');
  async function ecrire(chemin, texte, message) {
    for (let k = 0; k < 2; k++) {
      let sha = shas.get(chemin);
      if (sha === undefined) { const g = await dep.pont('GET', '/contents/' + chemin); sha = g.ok ? (await g.json()).sha : null; }
      const r = await dep.pont('PUT', '/contents/' + chemin, { message, content: b64(texte), ...(sha ? { sha } : {}) });
      if (r.ok) { try { shas.set(chemin, (await r.json()).content.sha); } catch (e) { shas.delete(chemin); } return true; }
      shas.delete(chemin);   // 409 / 422 : sha périmé (écrit ailleurs) → relu une fois
      if (r.status !== 409 && r.status !== 422) return false;
    }
    return false;
  }
  async function ecrireEtat(force) {
    const L = dep.lien(), br = L ? L.branches() : [], corps = { v: V, t: dep.now(), lien: !!L, branches: br, derniereDemande: derniere };
    const sig = JSON.stringify([corps.lien, br.map(b => b.cle), derniere && derniere.id]);
    if (!force && sig === etatSig && dep.now() - etatAt < ETAT_ECRANS_MS) return;
    if (await ecrire('ecrans/etat.json', JSON.stringify(corps), 'écrans · état (serveur)')) { etatSig = sig; etatAt = dep.now(); }
  }
  async function fiche(cle, nom, texte, demandee) {
    if (!RE_CLE.test(String(cle))) return;
    if (!demandee && dep.now() - (pubAt.get(cle) || 0) < FICHE_PUBLIE_MS) return;
    let f; try { f = JSON.parse(texte); } catch (e) { return; }
    const ok = await ecrire('ecrans/' + cle + '.json', JSON.stringify({ cle, nom: String(nom || '').slice(0, 60), recu: dep.now(), v: V, fiche: f }), 'écran ' + cle + ' · fiche' + (demandee ? ' demandée' : '') + ' (serveur)');
    if (ok) pubAt.set(cle, dep.now());
  }
  async function capture(cle, nom, c) {
    if (!RE_CLE.test(String(cle))) return;
    const corps = c.err ? { cle, nom, recu: dep.now(), v: V, id: c.id, err: String(c.err).slice(0, 160) } : { cle, nom, recu: dep.now(), v: V, id: c.id, w: c.w, h: c.h, jpeg: c.jpeg };
    await ecrire('ecrans/' + cle + '-capture.json', JSON.stringify(corps), 'écran ' + cle + ' · capture ' + (c.err ? 'impossible' : c.w + '×' + c.h) + ' (serveur)');
  }
  async function relever() {
    if (occupe) return; occupe = true;
    try {
      const r = await dep.pont('GET', '/contents/ecrans', null, false, etag);
      if (r.status === 304) return;
      if (r.status === 404) { etag = null; await ecrireEtat(true); return; }   // dossier absent : etat.json le crée (un dossier vide coûterait des 404 comptés)
      if (!r.ok) throw new Error('liste des écrans : HTTP ' + r.status);
      const et = r.headers && r.headers.get ? r.headers.get('etag') : null;
      const L = await r.json(), t = dep.now();
      for (const e of (Array.isArray(L) ? L : [])) {
        const m = e && e.type === 'file' && RE_VOIR.exec(String(e.name)); if (!m) continue;
        const id = m[1];
        if (!traitees.has(id)) {
          traitees.set(id, t); if (traitees.size > 200) traitees.delete(traitees.keys().next().value);
          let d = null;
          if (Number(e.size) <= 2000) { const g = await dep.pont('GET', '/contents/ecrans/' + e.name, null, true); if (g.ok) { try { d = JSON.parse(await g.text()); } catch (x) { d = null; } } }
          const age = t - (d && Number(d.t) || 0);
          if (d && d.id === id && age >= -300000 && age <= VOIR_VIE_MS) {
            const Ln = dep.lien(), cible = (d.cible === 'tous' || RE_CLE.test(String(d.cible))) ? d.cible : 'tous';
            const qui = Ln ? Ln.demander(id, d.capture === true, cible) : [];
            derniere = { id, t, capture: d.capture === true, cible, demandes: qui, lien: !!Ln };
            dep.journal('écrans : demande', id, d.capture === true ? '(capture)' : '', '→', qui.length, 'écran(s)');
            await ecrireEtat(true);
          }
        }
        try { await dep.pont('DELETE', '/contents/ecrans/' + e.name, { message: 'écrans · demande ' + id + ' relevée (serveur)', sha: e.sha }); } catch (x) {}
      }
      etag = null;   // le dossier change par nos propres écritures : relu en entier au prochain tour plutôt qu'un ETag qui ne vaut plus
      if (et && !L.some(e => e && RE_VOIR.test(String(e.name)))) etag = et;
      await ecrireEtat(false);
    } finally { occupe = false; }
  }
  return { fiche, capture, relever, ecrireEtat, _shas: shas };
}

// ── la boucle ──
const REEL_MS = 5000, REC_MS = 30000, REVEIL_MS = 5000;   // [GO RÉEL · 07/12/2026] l'exécuteur Bitvavo : une relève de la page toutes les 5 s
// appel HTTPS en IPv4 (la liste blanche de la clé Bitvavo = l'IPv4 du serveur), borné à 15 s → { status, texte }
function https4(methode, url, entetes, corps) {
  return new Promise((ok, non) => {
    const u = new URL(url); if (u.protocol !== 'https:') { non(new Error('https seulement')); return; }
    const q = require('https').request({ host: u.hostname, path: u.pathname + u.search, method: methode, headers: Object.assign({}, entetes, corps ? { 'Content-Length': Buffer.byteLength(corps) } : {}), family: 4, timeout: 15000 }, r => {
      const b = []; let n = 0; r.on('data', c => { n += c.length; if (n > 4000000) { q.destroy(new Error('réponse trop longue')); return; } b.push(c); }); r.on('end', () => ok({ status: r.statusCode, texte: Buffer.concat(b).toString('utf8'), entetes: r.headers || {} })); r.on('error', non);
    });
    q.on('timeout', () => q.destroy(new Error('plus de 15 s'))); q.on('error', non);
    if (corps) q.write(corps); q.end();
  });
}
let reel = null;   // [GO RÉEL · 07/12/2026] l'exécuteur : on attend son tic en cours (≤ 20 s) avant de quitter
let arret = false, muette = 0, sansBattement = 0, dernierCheckin = 0, pasPret = 0, lien = null;
const ecransP = ecransPont({ pont: (m, c, corps, brut, etag) => pont(m, c, corps, brut, etag), lien: () => lien, now: () => Date.now(), journal });   // [GO ÉCRAN VIVANT · 07/12/2026]
async function demarrerPage(motif) {
  await fermer();
  await ouvrir();
  await charger();
  relanceAt = Date.now(); muette = 0; sansBattement = 0; pasPret = 0;
  if (motif) await signaler('warning', 'Chromium relancé : ' + motif);
}
async function recharger(motif) {
  await sauver();
  try { await charger(); journal('page rechargée :', motif); } catch (e) { await demarrerPage('rechargement impossible (' + e.message + ')'); }
  sansBattement = 0; pasPret = 0;
}
async function surveiller() {
  if (!page) { await demarrerPage('page absente'); return; }
  let h;
  try { h = await borne(page.evaluate(sante), 20000, 'santé'); muette = 0; }
  catch (e) { if (++muette >= 3) await demarrerPage('page muette depuis 3 min (' + e.message + ')'); return; }
  if (!h.pret) { if (++pasPret >= 5) await recharger('état pas prêt depuis 5 min'); return; }
  pasPret = 0;
  const bat = h.bat && h.derTickMs !== null && h.derTickMs < 30000;
  if (!bat && h.veut) { if (++sansBattement >= 10) { await signaler('warning', 'moteur arrêté 10 min alors qu\'un mode est en play (hors ligne : ' + h.hors + ') : rechargement', h); await recharger('moteur arrêté'); } }
  else sansBattement = 0;
  if (!h.veut) await signaler('warning', 'les 3 modes sont en pause : le serveur ne trade pas (rien n\'est relancé : play / pause est à Rams)');
  if (bat && Date.now() - dernierCheckin >= CHECKIN_MS) { dernierCheckin = Date.now(); await battement('ok'); }
  try { ecrireJson(path.join(ETAT, 'sante.json'), Object.assign({ at: new Date().toISOString(), v: V }, h)); } catch (e) {}
}
async function principal() {
  fs.mkdirSync(ETAT, { recursive: true });
  await new Promise((ok, non) => { serveur.once('error', non); serveur.listen(PORT, '127.0.0.1', ok); });
  journal('aura-serveur', V, '· code', CODE, '· profil', PROFIL, ESSAI ? '· ESSAI' : '');
  if (!ESSAI && !RE_PAT.test(PAT)) await signaler('error', 'AURA_PONT_PAT absent : le pont restera coupé');
  if (!fs.existsSync(path.join(ETAT, 'amorce.json'))) {
    try { await amorcer(); }
    catch (e) { await signaler('error', 'amorce impossible : ' + e.message); await fermer(); if (!ESSAI) await dort(300000); throw e; }   // 5 min avant que systemd réessaie
  }
  await demarrerPage(null);
  await signaler('info', 'démarré · version ' + V + ' · branche ' + branche());
  // [SERVEUR PHASE 2 · 05/12/2026] relais des ordres signés de la tablette écran, toutes les 3 s · [GO SYNCHRONISATION · 06/12/2026] + le lien direct, même chemin
  const fichierFaits = path.join(ETAT, 'ordres.json'), lus = lireJson(fichierFaits, null), faits = new Map(Array.isArray(lus && lus.faits) ? lus.faits.filter(x => Array.isArray(x) && RE_ORDRE.test(x[0] + '.json')) : []);
  const relever = relaisOrdres({ pont, faits, now: () => Date.now(), signaler, journal,
    sauverFaits: () => { const a = [...faits.entries()].slice(-FAITS_MAX); faits.clear(); a.forEach(([k, v]) => faits.set(k, v)); try { ecrireJson(fichierFaits, { faits: a, v: V }); } catch (e) {} },
    evaluer: (id, texte) => (page ? borne(page.evaluate(([i, t]) => (window._auraOrdres && typeof window._auraOrdres.recevoir === 'function') ? window._auraOrdres.recevoir(i, t) : { attendre: true, err: 'module des ordres absent' }, [id, texte]), 60000, 'ordre') : Promise.resolve({ attendre: true, err: 'page absente' })) });
  if (!ESSAI && RE_PAT.test(PAT)) (async () => { while (!arret) { await dort(ORDRES_MS); if (arret) break; try { await relever(); } catch (e) { journal('ordres :', e.message); } } })();
  // [GO RÉVEIL · 12/12/2026] le réveil de Claude : la page remet ses positions, ses trades fermés et les ordres « reveil » signés ; il rend son statut (aucun secret).
  // Créé AVANT le lien direct et l'exécuteur Bitvavo : leurs alertes de démarrage passent par lui (relecture séparée, C8)
  try {
    const { creerReveil } = require('./reveil.js');
    reveil = creerReveil({ ETAT, now: () => Date.now(), journal, http: https4,
      clePrivee: () => crypto.createPrivateKey({ key: JSON.parse(fs.readFileSync(path.join(ETAT, 'lien-cle.json'), 'utf8')), format: 'jwk' }),
      cles: () => { const c = lireJson(path.join(CODE, 'serveur', 'cerveau.json'), null); return c && Array.isArray(c.cles) ? c.cles.slice(0, 8) : []; } });
    (async () => { while (!arret) { await dort(REVEIL_MS); if (arret) break; if (!page) continue;
      try {
        const e = await borne(page.evaluate(() => (window._auraReveil && typeof window._auraReveil.pourLanceur === 'function') ? window._auraReveil.pourLanceur() : null), 15000, 'réveil');
        if (arret) break;
        const st = await borne(reveil.tic(e), 30000, 'réveil tic');
        if (page) await borne(page.evaluate(s => { if (window._auraReveil && typeof window._auraReveil.statut === 'function') window._auraReveil.statut(s); }, st), 15000, 'réveil statut');
      } catch (err) { journal('réveil :', err.message); } } })();
  } catch (e) { reveil = null; await signaler('warning', 'appel de Claude non démarré : ' + e.message); }
  if (lienVoulu()) {   // [GO SYNCHRONISATION · 06/12/2026] le lien direct (serveur/lien.js) ; « lien » ≠ « oui » dans serveur/cerveau.json = pas de lien (repli GitHub seul)
    try {
      const { creerLien } = require('./lien.js');
      const enVol = {};   // [relecture N8] une lecture de la page encore en cours (page gelée) : on n'en empile pas une autre
      const lirePage = (fn, ms, quoi) => { if (!page || enVol[quoi]) return Promise.resolve(null); enVol[quoi] = true; const p = page.evaluate(fn); p.then(() => { enVol[quoi] = false; }, () => { enVol[quoi] = false; }); return borne(p, ms, quoi).catch(() => null); };
      lien = creerLien({ CODE, ETAT, PORT_LIEN, ESSAI, pont, signaler, journal, now: () => Date.now(),
        ordre: (id, texte) => relever.traiter(id, texte, Date.now() - dateOrdre(id)),
        vue: () => lirePage(() => (window._auraLien && typeof window._auraLien.vue === 'function') ? window._auraLien.vue() : null, 15000, 'vue'),
        snap: () => lirePage(() => (window._auraLien && typeof window._auraLien.snap === 'function') ? window._auraLien.snap() : null, 60000, 'snapshot'),
        gdn: () => lirePage(() => (window._auraLien && typeof window._auraLien.guardian === 'function') ? window._auraLien.guardian() : null, 90000, 'guardian'),   // [GO GUARDIAN · 06/12/2026]
        fiche: (cle, nom, texte, demandee) => (ecransP ? ecransP.fiche(cle, nom, texte, demandee) : null), capture: (cle, nom, c) => (ecransP ? ecransP.capture(cle, nom, c) : null) });   // [GO ÉCRAN VIVANT · 07/12/2026]
      await lien.demarrer();
    } catch (e) { lien = null; await signaler('warning', 'lien direct non démarré : ' + e.message + ' — les écrans passent par GitHub'); }
  }
  // [GO ÉCRAN VIVANT · 07/12/2026] demandes de Claude (ecrans/voir-*.json) toutes les 5 s, fiches et captures des écrans rangées dans aura-pont
  if (!ESSAI && RE_PAT.test(PAT) && lien) (async () => { while (!arret) { await dort(ECRANS_MS); if (arret) break; try { await ecransP.relever(); } catch (e) { journal('écrans :', e.message); } } })();
  // [GO RÉEL · 07/12/2026] l'exécuteur Bitvavo : la page lui remet les ordres « reel » vérifiés (texte signé) et la poche ; il rend son statut (aucun secret)
  try {
    const { creerReel } = require('./reel.js');
    reel = creerReel({ ETAT, CODE, now: () => Date.now(), journal, signaler, http: https4,
      clePrivee: () => crypto.createPrivateKey({ key: JSON.parse(fs.readFileSync(path.join(ETAT, 'lien-cle.json'), 'utf8')), format: 'jwk' }),
      cles: () => { const c = lireJson(path.join(CODE, 'serveur', 'cerveau.json'), null); return c && Array.isArray(c.cles) ? c.cles.slice(0, 8) : []; } });
    (async () => { while (!arret) { await dort(REEL_MS); if (arret) break; if (!page) continue;
      try {
        const e = await borne(page.evaluate(() => (window._auraReel && typeof window._auraReel.pourLanceur === 'function') ? window._auraReel.pourLanceur() : null), 15000, 'réel');
        if (arret) break;   // le lanceur s'arrête : aucun nouveau tic après occupe()
        const st = await reel.tic(e);
        if (page) await borne(page.evaluate(s => { if (window._auraReel && typeof window._auraReel.statut === 'function') window._auraReel.statut(s); }, st), 15000, 'réel statut');
      } catch (err) { journal('réel :', err.message); } } })();
  } catch (e) { await signaler('warning', 'exécuteur Bitvavo non démarré : ' + e.message); }
  // [GO RÉGLAGES · 10/12/2026] l'enregistreur (js/14) : la page dépose ses fichiers du jour, le lanceur les écrit dans ETAT/rec et rend la main
  (async () => { const DOS = path.join(ETAT, 'rec'); while (!arret) { await dort(REC_MS); if (arret) break; if (!page) continue;
    try {
      const L = await borne(page.evaluate(() => (window._recLanceur && typeof window._recLanceur.prendre === 'function') ? window._recLanceur.prendre() : null), 60000, 'rec');
      if (!Array.isArray(L) || !L.length) continue;
      const R = [];
      for (const x of L.slice(0, 4)) {
        let ok = false, err = null;
        try {
          const nom = String(x && x.nom || ''), base = path.basename(nom);
          if (base !== nom || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/.test(base) || typeof x.data !== 'string' || x.data.length > 8000000) throw new Error('fichier hors forme');
          fs.mkdirSync(DOS, { recursive: true }); fs.writeFileSync(path.join(DOS, base + '.tmp'), x.data); fs.renameSync(path.join(DOS, base + '.tmp'), path.join(DOS, base)); ok = true;
        } catch (e) { err = e.message; }
        R.push({ id: x && x.id, ok, err });
      }
      if (page) await borne(page.evaluate(r => { if (window._recLanceur && typeof window._recLanceur.rendu === 'function') window._recLanceur.rendu(r); }, R), 15000, 'rec rendu');
      journal('enregistreur :', R.map(r => (r.ok ? 'écrit' : 'refusé (' + r.err + ')')).join(', '));
    } catch (e) { journal('rec :', e.message); } } })();
  let majAt = Date.now(), jourAt = Date.now(), b = lireJson(path.join(ETAT, 'backup.json'), null), backupAt = b ? Date.parse(b.at) || 0 : 0
  let menageAt = Date.now() - MENAGE_MS + 120000;   // [GO GUARDIAN · 06/12/2026] 1er ménage 2 min après le démarrage, puis toutes les heures
  while (!arret) {
    await dort(SURV_MS);
    if (arret) break;
    try {
      await surveiller();
      if (Date.now() - majAt >= MAJ_MS) {
        majAt = Date.now();
        let quoi = await majCode();
        if (quoi === 'app' && (!!lien) !== lienVoulu()) quoi = 'lanceur';   // [GO SYNCHRONISATION · 06/12/2026] « lien » changé dans cerveau.json : le lanceur redémarre pour l'ouvrir ou le fermer
        if (quoi === 'lanceur') { arret = true; if (reel) await Promise.race([reel.occupe(), dort(20000)]); if (lien) { try { await lien.arreter(); } catch (e) {} } await sauver(); await signaler('info', 'nouveau lanceur : redémarrage'); await fermer(); process.exit(0); }   // [relecture N7] lien.json fermé avant la relance
        if (quoi === 'app') { await recharger('nouvelle version de l\'app'); await signaler('info', 'nouvelle version de l\'app chargée'); }
      }
      if (Date.now() - jourAt >= JOUR_MS) { jourAt = Date.now(); await recharger('rechargement du jour (tas JS neuf)'); }
      if (Date.now() - backupAt >= JOUR_MS) { backupAt = Date.now(); await backupDuJour(); }
      if (!ESSAI && RE_PAT.test(PAT) && Date.now() - menageAt >= MENAGE_MS) { menageAt = Date.now(); await menagePont({ pont: (m, c, corps) => pont(m, c, corps), now: () => Date.now(), journal }); }
    } catch (e) { await signaler('error', 'boucle : ' + e.message); }
  }
}
async function quitter(sig) {
  if (arret) return; arret = true;
  journal('signal', sig, ': sauvegarde puis arrêt');
  if (reel) await Promise.race([reel.occupe(), dort(20000)]);   // [GO RÉEL · 07/12/2026] un ordre Bitvavo en cours finit d'abord
  if (lien) { try { await lien.arreter(); } catch (e) {} }   // [GO SYNCHRONISATION · 06/12/2026] écrans prévenus, tunnel fermé, lien.json → adresse nulle
  await sauver(); await fermer();
  try { serveur.close(); } catch (e) {}
  process.exit(0);
}
module.exports = { DRAPEAUX, NON_DRAPEAUX, sante, V, relaisOrdres, lienVoulu, menagePont, ecransPont };   // pour banc-serveur.js et banc-ordres.js (rien ne démarre à l'import)
if (require.main === module) {
  process.on('SIGTERM', () => quitter('SIGTERM'));
  process.on('SIGINT', () => quitter('SIGINT'));
  process.on('unhandledRejection', e => journal('promesse rejetée :', e && e.message));
  principal().catch(e => { journal('arrêt sur erreur :', e.message); setTimeout(() => process.exit(1), 2000); });
}
