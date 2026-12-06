// [GO SYNCHRONISATION · 06/12/2026] VERSION 20261206h · rejeu/sonde_lien.js — ESSAI RÉEL du lien direct dans Chromium : la VRAIE page en rôle « serveur »
// et la VRAIE page en tablette ÉCRAN, chacune avec l'état d'un backup ; le VRAI serveur du lien (serveur/lien.js, sans tunnel : 127.0.0.1) et le VRAI
// relais des ordres du lanceur (relaisOrdres) ; aura-pont = le faux GitHub des bancs (rien ne part vers le vrai). Le « tunnel » : le WebSocket que la
// tablette ouvre vers https://sonde-lien.trycloudflare.com est routé par Playwright vers 127.0.0.1 (octets transmis tels quels, chiffrés de bout en bout).
// Mesuré : délai jusqu'à « en direct », copie = serveur (argent des 3 modes), ordres par le lien (AUTO / MANU, fiche MAN, ✕) sans aucun fichier dans
// aura-pont et leur délai, position vue sur l'écran SANS rechargement, synchro complète par le lien, octets par seconde de la vue, repli GitHub lien coupé.
//   node rejeu/sonde_lien.js --root . --backup <backup.json> [--port 8941] [--captures <dossier>] [--secondes 30]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
const argv = process.argv.slice(2), opt = {}; for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[++i];
const ROOT = path.resolve(opt.root || '.'), PORT = Number(opt.port) || 8941, CAPT = opt.captures ? path.resolve(opt.captures) : null, SECONDES = Number(opt.secondes) || 30;
if (!opt.backup) { console.error('usage : node rejeu/sonde_lien.js --root . --backup <backup.json>'); process.exit(2); }
const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
const fauxGitHub = require(path.join(ROOT, 'banc-fixtures/faux-github.js'));
const { DRAPEAUX, relaisOrdres } = require(path.join(ROOT, 'serveur/aura-serveur.js'));
const L = require(path.join(ROOT, 'serveur/lien.js'));
const WSNode = require(path.join(ROOT, 'serveur/node_modules/ws'));
const G = ['github', 'pat', ''].join('_'), PAT = G + 'A'.repeat(22) + '_' + ('SondeLien' + 'x'.repeat(59)).slice(0, 59);   // jeton d'ESSAI (faux GitHub seulement)
const gh = fauxGitHub({ jetons: { [PAT]: { pont: 'rw', code: null } } });
gh.poser('LISEZMOI.md', '# aura-pont (faux)');
const env = JSON.parse(fs.readFileSync(path.resolve(opt.backup), 'utf8')), SNAP = env.aura;
const CODE = fs.mkdtempSync(path.join(os.tmpdir(), 'sonde-lien-')); fs.mkdirSync(path.join(CODE, 'serveur'));
let CLES = [];
const poserCles = () => fs.writeFileSync(path.join(CODE, 'serveur', 'cerveau.json'), JSON.stringify({ cerveau: 'serveur', lien: 'oui', cles: CLES }));
poserCles();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(r); });
const dort = ms => new Promise(r => setTimeout(r, ms));
const R = { etapes: [], erreurs: { tablette: [], serveur: [] }, ok: true, mesures: {} };
const dit = (m, ok) => { R.etapes.push({ m, ok: ok !== false }); if (ok === false) R.ok = false; console.log((ok === false ? '  ❌ ' : '  ✅ ') + m); };
async function attendre(f, ms) { const fin = Date.now() + (ms || 30000); while (Date.now() < fin) { try { if (await f()) return true; } catch (e) {} await dort(200); } return false; }
const capture = async (P, nom) => { if (CAPT) { fs.mkdirSync(CAPT, { recursive: true }); await P.screenshot({ path: path.join(CAPT, nom + '.png') }); } };
const URL_LIEN = 'https://sonde-lien.trycloudflare.com';
let portLien = 0, coupe = false, LIEN_CLE = null;   // clé du lien épinglée (« lien_cle ») : posée dès que le serveur du lien existe

async function page(role) {
  const b = await chromium.launch({ headless: true });
  const ctx = await b.newContext({ viewport: role === 'tablette' ? { width: 800, height: 1280 } : { width: 1180, height: 820 }, locale: 'fr-FR', timezoneId: 'Europe/Brussels' });
  if (role === 'serveur') await ctx.addInitScript(() => { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false }); });
  await ctx.route('**/*', async rt => {
    const u = rt.request().url();
    if (u.startsWith('http://127.0.0.1:' + PORT)) {
      if (/\/serveur\/cerveau\.json/.test(u)) return rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ cerveau: 'serveur', lien: 'oui', note: 'sonde', cles: CLES, lien_cle: LIEN_CLE }) });
      return rt.continue();
    }
    if (/\/api\/v3\/ping/.test(u)) return rt.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
    if (u.startsWith('https://api.github.com/repos/ramizxhixha-a11y/') && role === 'tablette') {
      const q = rt.request(), h = await q.allHeaders(), x = await gh.fetch(u, { method: q.method(), headers: { Authorization: h.authorization, 'If-None-Match': h['if-none-match'] }, body: q.postData() === null ? undefined : q.postData() });
      const t = await x.text(), H = {}; ['etag', 'x-ratelimit-remaining'].forEach(k => { const v = x.headers.get(k); if (v) H[k] = v; });
      return rt.fulfill({ status: x.status, headers: Object.assign({ 'content-type': 'application/json', 'access-control-allow-origin': '*', 'access-control-expose-headers': 'etag, x-ratelimit-remaining' }, H), body: t });
    }
    return rt.abort();
  });
  if (role === 'tablette') await ctx.routeWebSocket(u => u.href.startsWith(URL_LIEN.replace('https:', 'wss:') + '/lien/'), ws => {   // le « tunnel » : octets transmis tels quels vers le vrai serveur du lien
    if (coupe) { ws.close({ code: 1011, reason: 'tunnel coupé (sonde)' }); return; }
    const n = new WSNode('ws://127.0.0.1:' + portLien + new URL(ws.url()).pathname), file = [];
    n.on('open', () => { file.splice(0).forEach(m => n.send(m)); });
    n.on('message', (d, bin) => { try { ws.send(bin ? d : d.toString('utf8')); } catch (e) {} });
    n.on('close', (c, r) => { try { ws.close({ code: c === 1005 ? 1000 : c, reason: String(r || '') }); } catch (e) {} });
    n.on('error', () => {});
    ws.onMessage(m => { if (n.readyState === 1) n.send(m); else file.push(m); });
    ws.onClose(() => { try { n.close(); } catch (e) {} });
  });
  const p = await ctx.newPage();
  p.on('pageerror', e => R.erreurs[role].push(String(e && e.message || e).slice(0, 200)));
  p.on('dialog', d => { (R.dialogues = R.dialogues || []).push(d.message().slice(0, 160)); d.accept().catch(() => {}); });
  await p.goto('http://127.0.0.1:' + PORT + '/__vide.html').catch(() => {});
  await p.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded' });
  await p.evaluate(({ drapeaux, pat }) => { drapeaux.forEach(k => { if (!localStorage.getItem(k)) localStorage.setItem(k, '1'); }); if (pat) localStorage.setItem('aura_pont_pat', pat); else localStorage.removeItem('aura_pont_pat'); localStorage.setItem('aura_synchro', 'non'); }, { drapeaux: DRAPEAUX, pat: role === 'tablette' ? PAT : null });
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window._stateReady === true, null, { timeout: 180000 });
  const w = await p.evaluate(async snap => { const r = _chosenStateRefus(snap); if (r) return { refus: r }; return await _writeChosenState(snap); }, SNAP);
  if (!w || w.refus || !w.idb) throw new Error(role + ' : état refusé ' + JSON.stringify(w));
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window._stateReady === true, null, { timeout: 180000 });
  return { b, p };
}
async function relayer(sP, relais) {   // le relais du lanceur pour le repli GitHub : ordres/ du faux aura-pont → page serveur → ordres-faits/
  for (const c of gh.chemins().filter(x => /^ordres\/\d{8}-\d{6}-[a-z0-9]{6}\.json$/.test(x))) {
    const id = /ordres\/(.+)\.json$/.exec(c)[1], texte = await relais.traiter(id, gh.texte(c), Date.now() - Date.UTC(+id.slice(0, 4), +id.slice(4, 6) - 1, +id.slice(6, 8), +id.slice(9, 11), +id.slice(11, 13), +id.slice(13, 15)));
    if (texte !== null) { gh.poser('ordres-faits/' + id + '.json', texte); gh.retirer(c); }
  }
}
const argent = P => P.evaluate(() => ['sim', 'paperReal', 'real'].map(m => { const w = S.walletStore[m]; return [m, Math.round(w.cashAccount * 100), Math.round(w.tradingAccount * 100), w.totalTrades, (w.openPositions || []).map(p => p.id).join(',')].join('|'); }).join(' ; '));

(async () => {
  await new Promise(ok => srv.listen(PORT, '127.0.0.1', ok));
  const S = await page('serveur'), sP = S.p;
  const relais = relaisOrdres({ pont: async () => ({ ok: false, status: 404, json: async () => ({}), headers: { get: () => null } }), faits: new Map(), now: () => Date.now(), sauverFaits: () => {}, journal: () => {}, signaler: async () => {},
    evaluer: (id, texte) => sP.evaluate(([i, t]) => window._auraOrdres.recevoir(i, t), [id, texte]) });
  const lien = L.creerLien({ CODE, ETAT: CODE, PORT_LIEN: 0, ESSAI: true, pont: async () => null, signaler: async () => {}, journal: (...a) => (R.journal = R.journal || []).push(a.join(' ')), now: () => Date.now(),
    ordre: (id, texte) => relais.traiter(id, texte, Date.now() - Date.UTC(+id.slice(0, 4), +id.slice(4, 6) - 1, +id.slice(6, 8), +id.slice(9, 11), +id.slice(11, 13), +id.slice(13, 15))),
    vue: () => sP.evaluate(() => window._auraLien.vue()).catch(() => null), snap: () => sP.evaluate(() => window._auraLien.snap()).catch(() => null) });
  portLien = await lien.demarrer(); LIEN_CLE = lien._pub;
  gh.poser('lien.json', JSON.stringify({ lien: 1, proto: L.PROTO, url: URL_LIEN, chemin: lien._chemin, cle: lien._pub, t: Date.now(), v: L.V }));
  dit('serveur : rôle ' + await sP.evaluate(() => window._auraCerveau.role()) + ' · cycle ' + await sP.evaluate(() => S.cycle) + ' · lien local :' + portLien, true);
  const T = await page('tablette'), tP = T.p;
  await attendre(() => tP.evaluate(() => window._auraCerveau.ecran() === true), 30000);
  dit('tablette : écran ' + await tP.evaluate(() => window._auraCerveau.ecran()), await tP.evaluate(() => window._auraCerveau.ecran() === true));
  // 1. pas appairée : le lien ne s'ouvre pas (aucune clé à signer)
  await attendre(() => tP.evaluate(() => /appairé/.test(window._auraLienSt.etat)), 20000);
  dit('avant appairage : lien « ' + await tP.evaluate(() => window._auraLienSt.etat) + ' »', await tP.evaluate(() => window._auraLienSt.etat !== 'vivant'));
  // 2. appairage (clic réel, par GitHub) puis la clé épinglée
  await attendre(() => tP.evaluate(() => !!document.getElementById('auraOrdresAppairer')), 20000);
  await tP.evaluate(() => { openOutils('analytics'); switchOutilsTab('serveur', document.getElementById('outilsTabServeur')); });   // [BANDEAU DANS OUTILS · 06/12/2026] Outils Avancés › 🖥 Serveur
  await tP.click('#auraOrdresAppairer');
  await tP.evaluate(() => closeOutils());
  await attendre(() => gh.chemins().some(x => /^ordres\//.test(x)), 30000);
  await relayer(sP, relais);
  const rapp = JSON.parse(gh.texte(gh.chemins().find(x => /^ordres-faits\//.test(x))));
  CLES = [{ id: rapp.cle, jwk: rapp.jwk, nom: 'tablette (sonde)' }]; poserCles();
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  // 3. témoin (règle 10) : le serveur s'écarte de la copie AVANT le lien (caisse du RE, une ligne de journal de caisse) — la copie l'ignore
  await sP.evaluate(() => { const w = S.walletStore.real; w.cashAccount = Math.round((w.cashAccount + 12.34) * 100) / 100; (w.cashLog = w.cashLog || []).push({ t: Date.now(), type: 'sonde', amount: 12.34 }); });
  const ecart = (await argent(tP)) !== (await argent(sP));
  dit('témoin : serveur et copie différents avant le lien (caisse du RE +12,34 $ sur le serveur seulement)', ecart);
  // le lien s'ouvre : délai jusqu'à « en direct » (vue entière reçue)
  const t3 = Date.now(); await tP.evaluate(() => window._auraLien.relancer());
  const vivant = await attendre(() => tP.evaluate(() => window._auraLienSt.etat === 'vivant' && window._auraLienSt.bases >= 1), 30000);
  R.mesures.enDirectMs = Date.now() - t3;
  dit('clé épinglée : « en direct » en ' + R.mesures.enDirectMs + ' ms (lecture de lien.json, poignée de main, vue entière) · ' + JSON.stringify(await tP.evaluate(() => ({ etat: window._auraLienSt.etat, bases: window._auraLienSt.bases, err: window._auraLienSt.err }))), vivant);
  // 4. la copie = le serveur (argent des 3 modes : caisse, trading, trades, positions)
  let egal = await attendre(async () => (await argent(tP)) === (await argent(sP)), 10000);
  dit('copie = serveur · ' + (await argent(sP)).slice(0, 160), egal);
  const place = await tP.evaluate(() => { const b = document.getElementById('auraCerveauBandeau'), z = document.getElementById('outilsServeur'), o = document.getElementById('outilsTabServeur'); return { dansOutils: !!(b && z && z.contains(b)), onglet: !!(o && o.style.display !== 'none'), surAccueil: !!(b && !document.getElementById('outilsPanel').contains(b)) }; });
  dit('bandeau du serveur rangé dans Outils Avancés › 🖥 Serveur (plus sur l\'accueil) · ' + JSON.stringify(place), place.dansOutils && place.onglet && !place.surAccueil);
  const bandeau = await tP.evaluate(() => (document.getElementById('auraCerveauServeur') || {}).textContent || '');
  dit('bandeau : « ' + bandeau.slice(0, 120) + ' »', /⚡ en direct/.test(bandeau) && /serveur vu il y a \d+ s/.test(bandeau));
  await capture(tP, '1-en-direct');
  await tP.evaluate(() => { openOutils('analytics'); switchOutilsTab('serveur', document.getElementById('outilsTabServeur')); }); await dort(800); await capture(tP, '1b-outils-serveur'); await tP.evaluate(() => closeOutils());
  // 5. ordre AUTO / MANU (clic réel) par le lien : aucun fichier dans aura-pont, réponse rapide, copie qui suit
  const auto0 = await sP.evaluate(() => S.botAutoMode !== false), nOrdres0 = gh.chemins().filter(x => /^ordres\//.test(x)).length;
  let t5 = Date.now(); await tP.click('#modeToggleBtn');
  const bascule = await attendre(() => sP.evaluate(a => (S.botAutoMode !== false) !== a, auto0), 15000); R.mesures.autoServeurMs = Date.now() - t5;
  const suit = await attendre(() => tP.evaluate(a => (S.botAutoMode !== false) !== a, auto0), 15000); R.mesures.autoEcranMs = Date.now() - t5;
  dit('AUTO / MANU par le lien : serveur en ' + R.mesures.autoServeurMs + ' ms, copie en ' + R.mesures.autoEcranMs + ' ms · fichiers ordres/ dans aura-pont : ' + (gh.chemins().filter(x => /^ordres\//.test(x)).length - nOrdres0), bascule && suit && gh.chemins().filter(x => /^ordres\//.test(x)).length === nOrdres0);
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  // 6. fiche MAN par le lien : la position apparaît sur l'écran SANS rechargement (vue)
  const mode = await tP.evaluate(() => _walletKey(S.tradingMode));
  const paire = await sP.evaluate(m => Object.keys(S.walletStore[m].pairStates).find(p => !(S.walletStore[m].openPositions || []).some(x => x.pair === p) && S.walletStore[m].pairStates[p].price > 0), mode);
  const avantR = await tP.evaluate(() => performance.timeOrigin);
  await tP.evaluate(p => { openManDetail(p); }, paire); await tP.fill('#manIn_stake_' + paire.replace('/', '_'), '25');
  const t6 = Date.now(); await tP.evaluate(p => _openManTrade(p, 'long'), paire);
  const ouverte = await attendre(() => sP.evaluate(([m, p]) => (S.walletStore[m].openPositions || []).some(x => x.pair === p), [mode, paire]), 20000); R.mesures.ouvrirServeurMs = Date.now() - t6;
  const idPos = await sP.evaluate(([m, p]) => ((S.walletStore[m].openPositions || []).find(x => x.pair === p) || {}).id, [mode, paire]);
  const vue = await attendre(() => tP.evaluate(([m, id]) => (S.walletStore[m].openPositions || []).some(x => x.id === id), [mode, idPos]), 20000); R.mesures.ouvrirEcranMs = Date.now() - t6;
  const memePage = (await tP.evaluate(() => performance.timeOrigin)) === avantR;
  dit('fiche MAN ' + paire + ' (' + mode + ') par le lien : ouverte sur le serveur en ' + R.mesures.ouvrirServeurMs + ' ms, visible sur l\'écran en ' + R.mesures.ouvrirEcranMs + ' ms, sans rechargement : ' + memePage, ouverte && vue && memePage);
  await tP.evaluate(() => { try { goPage(0); } catch (e) {} });
  await dort(2500); await capture(tP, '2-position-en-direct');
  const dom = await tP.evaluate(id => document.body.innerHTML.indexOf(String(id).slice(-6)) >= 0 || document.body.textContent.indexOf('LONG') >= 0, idPos);
  dit('la position est peinte sur l\'écran (positions / briques)', dom);
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  // 7. ✕ par le lien : elle disparaît de l'écran
  const t7 = Date.now(); await tP.evaluate(id => closePosition(id, false, { main: true }), idPos);
  const fermee = await attendre(() => tP.evaluate(([m, id]) => !(S.walletStore[m].openPositions || []).some(x => x.id === id), [mode, idPos]), 20000); R.mesures.fermerEcranMs = Date.now() - t7;
  dit('✕ par le lien : fermée sur le serveur et disparue de l\'écran en ' + R.mesures.fermerEcranMs + ' ms', fermee && !(await sP.evaluate(([m, id]) => (S.walletStore[m].openPositions || []).some(x => x.id === id), [mode, idPos])));
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  // 8. débit de la vue, moteur du serveur en marche
  await tP.evaluate(() => { window._auraLienSt.poids = {}; });
  const o0 = await tP.evaluate(() => window._auraLienSt.octets), c0 = await sP.evaluate(() => S.cycle); await dort(SECONDES * 1000);
  const o1 = await tP.evaluate(() => window._auraLienSt.octets), c1 = await sP.evaluate(() => S.cycle), stL = await tP.evaluate(() => Object.assign({}, window._auraLienSt));
  R.mesures.octetsParSeconde = Math.round((o1 - o0) / SECONDES); R.mesures.cyclesServeur = c1 - c0;
  R.mesures.poids = Object.entries(stL.poids || {}).sort((a, b) => b[1] - a[1]).slice(0, 15); R.mesures.desyncs = stL.desyncs || null;
  egal = await attendre(async () => (await argent(tP)) === (await argent(sP)), 10000);
  dit('vue sur ' + SECONDES + ' s : ' + R.mesures.octetsParSeconde + ' octets/s chiffrés (serveur : ' + (c1 - c0) + ' cycles) · trames ' + stL.trames + ' · ops ' + stL.ops + ' · vues entières ' + stL.bases + ' · désaccords ' + stL.desync + ' · copie = serveur ' + egal, egal);
  // 9. synchro complète par le lien (bouton « ↻ Afficher l'état du serveur ») : aucune demande dans aura-pont, rechargement, cycle du serveur
  const dem0 = gh.chemins().filter(x => /^demandes\//.test(x)).length, cycS = await sP.evaluate(() => S.cycle);
  const t9 = Date.now(); await tP.evaluate(() => window._auraCerveau.afficherServeur());
  const recharge = await attendre(async () => (await tP.evaluate(() => performance.timeOrigin).catch(() => avantR)) !== avantR, 60000);
  await tP.waitForFunction(() => window._stateReady === true, null, { timeout: 180000 }); R.mesures.synchroCompleteMs = Date.now() - t9;
  const cycT = await tP.evaluate(() => S.cycle);
  dit('synchro complète par le lien en ' + R.mesures.synchroCompleteMs + ' ms (rechargement compris) · cycle écran ' + cycT + ' ≥ serveur ' + cycS + ' · demandes dans aura-pont : ' + (gh.chemins().filter(x => /^demandes\//.test(x)).length - dem0), recharge && cycT >= cycS && gh.chemins().filter(x => /^demandes\//.test(x)).length === dem0);
  const revivant = await attendre(() => tP.evaluate(() => window._auraLienSt.etat === 'vivant' && window._auraLienSt.bases >= 1), 30000);
  dit('après rechargement : lien de nouveau « en direct »', revivant);
  // 9b. [Rams 06/12 21:00 « le bouton play ou pause est instable quand il y a une synchronisation »] le bouton ▶ / ⏸ après la synchro (rechargement)
  //     et à chaque changement de mode affiché : il montre le mode SUR LE SERVEUR et ne clignote pas
  await capture(tP, '3-apres-synchro');
  const etatsBouton = async (ms, faire) => {
    await tP.evaluate(() => { window.__bt = []; const b = document.getElementById('simToggleBtn'); window.__btObs = new MutationObserver(() => window.__bt.push(b.textContent)); window.__btObs.observe(b, { childList: true, characterData: true, subtree: true }); window.__toasts = 0; const t0 = window.showToast; window.showToast = function (m) { if (/cette tablette est un écran/.test(String(m))) window.__toasts++; return t0.apply(this, arguments); }; });
    if (faire) await faire();
    await dort(ms);
    return tP.evaluate(() => { window.__btObs.disconnect(); return { changements: window.__bt.slice(), texte: document.getElementById('simToggleBtn').textContent, toasts: window.__toasts }; });
  };
  const modeA = await tP.evaluate(() => _walletKey(S.tradingMode)), serveurJoue = await sP.evaluate(m => _isModeRunning(m), modeA);
  if (process.env.SONDE_PILES) await tP.evaluate(() => { window.__piles = {}; ['startSim', 'stopSim', '_auraUpdateBtn'].forEach(n => { const f = window[n]; window[n] = function () { const k = n + ' ← ' + String(new Error().stack).split('\n').slice(2, 5).map(l => l.trim().replace(/https?:\/\/[^/]+\//, '')).join(' ← '); window.__piles[k] = (window.__piles[k] || 0) + 1; return f.apply(this, arguments); }; }); });
  let b9 = await etatsBouton(8000, null);
  if (process.env.SONDE_PILES) console.log('PILES ' + JSON.stringify(await tP.evaluate(() => window.__piles), null, 1));
  dit('bouton après la synchro (' + modeA + ', serveur ' + (serveurJoue ? '▶ en marche' : '⏸ en pause') + ') : « ' + b9.texte + ' » · changements en 8 s ' + JSON.stringify(b9.changements) + ' · toasts « écran » ' + b9.toasts,
    b9.texte === (serveurJoue ? '⏸' : '▶') && b9.changements.length === 0 && b9.toasts === 0);
  for (const m of ['sim', 'real', 'paperReal']) {
    const sj = await sP.evaluate(x => _isModeRunning(x), m);
    b9 = await etatsBouton(3000, () => tP.evaluate(x => { for (let i = 0; i < 3 && _walletKey(S.tradingMode) !== x; i++) document.getElementById('tradeModeBtn').click(); }, m));
    dit('changement de mode → ' + m + ' (serveur ' + (sj ? '▶' : '⏸') + ') : « ' + b9.texte + ' » · changements ' + JSON.stringify(b9.changements) + ' · toasts « écran » ' + b9.toasts,
      b9.texte === (sj ? '⏸' : '▶') && b9.changements.length <= 1 && b9.toasts === 0);
  }
  // 10. repli : tunnel coupé → l'ordre part par GitHub (même ordre), le relais le sert
  coupe = true; await tP.evaluate(() => window._auraLien.couper());
  await attendre(() => tP.evaluate(() => window._auraLienSt.etat !== 'vivant'), 10000);
  const auto1 = await sP.evaluate(() => S.botAutoMode !== false), n10 = gh.chemins().filter(x => /^ordres\//.test(x)).length;
  await tP.click('#modeToggleBtn');
  const parGh = await attendre(() => gh.chemins().filter(x => /^ordres\//.test(x)).length > n10, 30000);
  await relayer(sP, relais);
  const ok10 = await attendre(() => sP.evaluate(a => (S.botAutoMode !== false) !== a, auto1), 10000);
  dit('lien coupé : l\'ordre part par aura-pont et le serveur l\'exécute (repli d\'avant)', parGh && ok10);
  dit('erreurs de page · tablette ' + R.erreurs.tablette.length + ' · serveur ' + R.erreurs.serveur.length + (R.erreurs.tablette.length + R.erreurs.serveur.length ? ' ' + JSON.stringify(R.erreurs).slice(0, 400) : ''), R.erreurs.tablette.length + R.erreurs.serveur.length === 0);
  dit('écritures dans le DÉPÔT DU CODE : ' + gh.ecritsCode, gh.ecritsCode === 0);
  R.mesures.serveurLien = (({ vues, vueMs, vueOctets, vueVide, octets, ordres, snaps, refus }) => ({ vues, vueMs, vueOctets, vueVide, octets, ordres, snaps, refus }))(lien.etat());
  console.log('MESURES ' + JSON.stringify(R.mesures));
  console.log((R.ok ? 'VERDICT : LIEN OK' : 'VERDICT : ÉCHEC') + ' · dialogues ' + JSON.stringify((R.dialogues || []).map(d => d.split('\n')[0])));
  await lien.arreter(); await S.b.close(); await T.b.close(); srv.close(); fs.rmSync(CODE, { recursive: true, force: true });
  process.exit(R.ok ? 0 : 1);
})().catch(e => { console.error('échec : ' + (e && e.stack || e)); process.exit(1); });
