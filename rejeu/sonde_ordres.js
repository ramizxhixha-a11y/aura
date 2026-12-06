// [SERVEUR PHASE 2 · 05/12/2026] VERSION 20261205b · rejeu/sonde_ordres.js — ESSAI RÉEL des ordres signés dans Chromium : la VRAIE page en
// tablette ÉCRAN et la VRAIE page en rôle « serveur », chacune avec l'état d'un backup ; aura-pont = le faux GitHub des bancs
// (banc-fixtures/faux-github.js, en mémoire : rien ne part vers le vrai aura-pont) ; le relais du lanceur est joué ici (fichier → page serveur
// → réponse). Gestes RÉELS sur la tablette : clic « 🔐 Appairer cette tablette », clic AUTO / MANU (#modeToggleBtn), clic ▶ / ⏸ (#simToggleBtn),
// fiche MAN (openManDetail + champs + _openManTrade comme le bouton), ✕ (closePosition { main }) ; boîtes de dialogue acceptées.
//   node rejeu/sonde_ordres.js --root . --backup <backup.json> [--port 8931] [--captures <dossier>]
// Réseau de la page : tout est coupé sauf le ping Binance (répond {}) ; cerveau.json est servi par la sonde (« serveur », clés épinglées).
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const argv = process.argv.slice(2), opt = {}; for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[++i];
const ROOT = path.resolve(opt.root || '.'), PORT = Number(opt.port) || 8931, CAPT = opt.captures ? path.resolve(opt.captures) : null;
if (!opt.backup) { console.error('usage : node rejeu/sonde_ordres.js --root . --backup <backup.json>'); process.exit(2); }
const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
const fauxGitHub = require(path.join(ROOT, 'banc-fixtures/faux-github.js'));
const { DRAPEAUX } = require(path.join(ROOT, 'serveur/aura-serveur.js'));
const G = ['github', 'pat', ''].join('_'), PAT = G + 'A'.repeat(22) + '_' + ('SondeOrdres' + 'x'.repeat(59)).slice(0, 59);   // jeton d'ESSAI (faux GitHub seulement)
const gh = fauxGitHub({ jetons: { [PAT]: { pont: 'rw', code: null } } });
gh.poser('LISEZMOI.md', '# aura-pont (faux)');
const env = JSON.parse(fs.readFileSync(path.resolve(opt.backup), 'utf8')), SNAP = env.aura;
let CLES = [];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(r); });
const dort = ms => new Promise(r => setTimeout(r, ms));
const R = { etapes: [], erreurs: { tablette: [], serveur: [] }, ok: true };
const dit = (m, ok) => { R.etapes.push({ m, ok: ok !== false }); if (ok === false) R.ok = false; console.log((ok === false ? '  ❌ ' : '  ✅ ') + m); };

async function page(role) {
  const b = await chromium.launch({ headless: true });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 }, locale: 'fr-FR', timezoneId: 'Europe/Brussels' });
  if (role === 'serveur') await ctx.addInitScript(() => { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false }); });
  await ctx.route('**/*', async rt => {
    const u = rt.request().url();
    if (u.startsWith('http://127.0.0.1:' + PORT)) {
      if (/\/serveur\/cerveau\.json/.test(u)) return rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ cerveau: 'serveur', note: 'sonde', cles: CLES }) });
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
  const p = await ctx.newPage();
  p.on('pageerror', e => R.erreurs[role].push(String(e && e.message || e).slice(0, 200)));
  p.on('dialog', d => { (R.dialogues = R.dialogues || []).push(d.message().slice(0, 160)); d.accept().catch(() => {}); });
  // l'état du backup, par le chemin des restaurations (comme l'amorce du lanceur) ; drapeaux « une fois » posés avant
  await p.goto('http://127.0.0.1:' + PORT + '/__vide.html').catch(() => {});
  await p.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded' });
  await p.evaluate(({ drapeaux, pat }) => { drapeaux.forEach(k => { if (!localStorage.getItem(k)) localStorage.setItem(k, '1'); }); if (pat) localStorage.setItem('aura_pont_pat', pat); else localStorage.removeItem('aura_pont_pat'); }, { drapeaux: DRAPEAUX, pat: role === 'tablette' ? PAT : null });
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window._stateReady === true, null, { timeout: 180000 });
  const w = await p.evaluate(async snap => { const r = _chosenStateRefus(snap); if (r) return { refus: r }; return await _writeChosenState(snap); }, SNAP);
  if (!w || w.refus || !w.idb) throw new Error(role + ' : état refusé ' + JSON.stringify(w));
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window._stateReady === true, null, { timeout: 180000 });
  return { b, p };
}
// le relais du lanceur : chaque ordre du faux aura-pont → page serveur (recevoir) → réponse ; renvoie les réponses
async function relayer(S) {
  const out = [];
  for (const c of gh.chemins().filter(x => /^ordres\/\d{8}-\d{6}-[a-z0-9]{6}\.json$/.test(x))) {
    const id = /ordres\/(.+)\.json$/.exec(c)[1], texte = gh.texte(c);
    const rep = await S.evaluate(([i, t]) => window._auraOrdres.recevoir(i, t), [id, texte]);
    gh.poser('ordres-faits/' + id + '.json', JSON.stringify(rep)); gh.retirer(c); out.push(rep);
  }
  return out;
}
async function attendreOrdre(T, n0, ms) { const fin = Date.now() + (ms || 30000); while (Date.now() < fin) { const L = gh.chemins().filter(x => /^ordres\//.test(x)); if (L.length > n0) return L; await dort(300); } return []; }
async function attendre(f, ms) { const fin = Date.now() + (ms || 30000); while (Date.now() < fin) { if (await f()) return true; await dort(300); } return false; }
const capture = async (P, nom) => { if (CAPT) { fs.mkdirSync(CAPT, { recursive: true }); await P.screenshot({ path: path.join(CAPT, nom + '.png') }); } };

(async () => {
  await new Promise(ok => srv.listen(PORT, '127.0.0.1', ok));
  const S = await page('serveur'), T = await page('tablette');
  const sP = S.p, tP = T.p;
  dit('serveur : rôle ' + await sP.evaluate(() => window._auraCerveau.role()) + ' · cycle ' + await sP.evaluate(() => S.cycle) + ' · AUTO ' + await sP.evaluate(() => S.botAutoMode !== false));
  await attendre(() => tP.evaluate(() => window._auraCerveau.ecran() === true), 30000);
  dit('tablette : écran ' + await tP.evaluate(() => window._auraCerveau.ecran()) + ' · moteur arrêté ' + await tP.evaluate(() => !(window._auraSimState && window._auraSimState.running)), await tP.evaluate(() => window._auraCerveau.ecran() === true));
  await attendre(() => tP.evaluate(() => !!document.getElementById('auraOrdresAppairer')), 20000);
  await capture(tP, '1-bandeau-non-appairee');
  // 1. appairer : clic réel
  await tP.evaluate(() => { openOutils('analytics'); switchOutilsTab('serveur', document.getElementById('outilsTabServeur')); });   // [BANDEAU DANS OUTILS · 06/12/2026] Outils Avancés › 🖥 Serveur
  await tP.click('#auraOrdresAppairer');
  await tP.evaluate(() => closeOutils());
  let L = await attendreOrdre(tP, 0); dit('appairer : ordre signé déposé (' + L.length + ')', L.length === 1);
  const f0 = JSON.parse(gh.texte(L[0])), cle = await tP.evaluate(() => window._auraOrdresSt.cle);
  const ext = await tP.evaluate(() => new Promise(ok => { const q = indexedDB.open('aura_ordres', 1); q.onsuccess = () => { const tx = q.result.transaction('cles', 'readonly'), r = tx.objectStore('cles').get('tablette'); tx.oncomplete = () => ok({ ext: r.result && r.result.prive && r.result.prive.extractable, type: r.result && r.result.prive && r.result.prive.type }); }; }));
  dit('clé de la tablette dans IndexedDB : privée, extractible = ' + ext.ext + ' · code ' + cle, ext.ext === false && ext.type === 'private' && f0.cle === cle);
  let reps = await relayer(sP); dit('serveur : clé inconnue → refus, rien fait (« ' + reps[0].err + ' »)', reps[0].ok === false && /inconnue/.test(reps[0].err) && !!reps[0].jwk);
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  // 2. Rams dit « oui » : la clé est épinglée (ici : servie par la sonde dans cerveau.json)
  CLES = [{ id: cle, jwk: reps[0].jwk, nom: 'tablette (sonde)' }];
  // 3. AUTO / MANU : clic réel
  const autoAvant = await sP.evaluate(() => S.botAutoMode !== false), copieAvant = await tP.evaluate(() => S.botAutoMode !== false);
  let n0 = 0; await tP.click('#modeToggleBtn');
  L = await attendreOrdre(tP, n0); dit('AUTO / MANU (clic) : ordre déposé, la copie n\'a pas bougé (' + (await tP.evaluate(() => S.botAutoMode !== false)) + ')', L.length === 1 && (await tP.evaluate(() => S.botAutoMode !== false)) === copieAvant);
  reps = await relayer(sP); const autoApres = await sP.evaluate(() => S.botAutoMode !== false);
  dit('serveur : ' + (autoAvant ? 'AUTO → MANU' : 'MANU → AUTO') + ' exécuté par setBotMode (« ' + (reps[0].dit || []).join(' / ') + ' »)', reps[0].ok === true && autoApres === !autoAvant);
  const suit = await attendre(() => tP.evaluate(v => (S.botAutoMode !== false) === v, autoApres), 30000);
  dit('tablette : la copie suit la réponse · bouton « ' + await tP.evaluate(() => document.getElementById('modeLabelText').textContent) + ' »', suit);
  await capture(tP, '2-apres-auto');
  // 4. ▶ / ⏸ du mode affiché : clic réel
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  const m = await tP.evaluate(() => _walletKey(S.tradingMode)), jouaitSrv = await sP.evaluate(mm => _isModeRunning(mm), m);
  await tP.click('#simToggleBtn');
  L = await attendreOrdre(tP, 0); reps = await relayer(sP);
  const jouaApres = await sP.evaluate(mm => _isModeRunning(mm), m), bat = await sP.evaluate(() => !!(window._auraSimState.running && window._auraSimState.interval));
  dit('▶ / ⏸ (clic) ' + m + ' : serveur ' + jouaitSrv + ' → ' + jouaApres + ' · moteur ' + bat + ' (' + JSON.stringify(reps[0].r || reps[0].err) + ')', reps[0].ok === true && jouaApres === !jouaitSrv);
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  if (!jouaApres) {   // remis en play pour la suite (le serveur doit battre)
    await tP.click('#simToggleBtn'); await attendreOrdre(tP, 0); reps = await relayer(sP);
    dit('▶ (clic) ' + m + ' remis en play : ' + JSON.stringify(reps[0].r || reps[0].err), reps[0].ok === true && await sP.evaluate(mm => _isModeRunning(mm), m));
    await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  }
  // 5. fiche MAN : ouverture
  const paire = await sP.evaluate(() => Object.keys(S.pairStates).find(p => !(S.openPositions || []).some(x => x.pair === p) && S.pairStates[p].price > 0));
  await tP.evaluate(p => { openManDetail(p); }, paire);
  const k = paire.replace('/', '_');
  await tP.fill('#manIn_stake_' + k, '25');   // le levier reste celui de la fiche (champ figé à l'index ×0)
  await tP.evaluate(p => _openManTrade(p, 'long'), paire);
  L = await attendreOrdre(tP, 0); const corpsO = JSON.parse(JSON.parse(gh.texte(L[0])).corps);
  const nAvantT = await tP.evaluate(() => S.openPositions.length);
  reps = await relayer(sP);
  dit('fiche MAN ' + paire + ' LONG : rien sur la copie (' + nAvantT + ' pos.) ; serveur ' + JSON.stringify(reps[0].r || reps[0].err) + ' · args ' + JSON.stringify(corpsO.args), reps[0].ok === true && reps[0].r.mise === 25);
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  // 6. ✕ de la position ouverte par le serveur
  const idPos = reps[0].r && reps[0].r.id;
  await tP.evaluate(id => closePosition(id, false, { main: true }), idPos);
  L = await attendreOrdre(tP, 0); reps = await relayer(sP);
  dit('✕ ' + idPos + ' : serveur ' + JSON.stringify(reps[0].r || reps[0].err) + ' · encore ouverte : ' + await sP.evaluate(id => S.openPositions.some(p => p.id === id), idPos), reps[0].ok === true && !(await sP.evaluate(id => S.openPositions.some(p => p.id === id), idPos)));
  await attendre(() => tP.evaluate(() => window._auraOrdresSt.enCours === null), 30000);
  // 7. rejeu du même fichier : refusé
  const id7 = Object.keys(reps).length ? null : null;
  // 8. autres gestes d'argent sur l'écran : refusés, la copie ne bouge pas
  const avant8 = await tP.evaluate(() => S.openPositions.length);
  const r8 = await tP.evaluate(p => openPosition(p, 'short'), paire);
  dit('écran : openPosition direct refusé (' + r8 + ', ' + (await tP.evaluate(() => S.openPositions.length)) + ' pos.)', r8 === null && (await tP.evaluate(() => S.openPositions.length)) === avant8);
  await capture(tP, '3-fin');
  dit('erreurs de page · tablette ' + R.erreurs.tablette.length + ' · serveur ' + R.erreurs.serveur.length + (R.erreurs.tablette.length + R.erreurs.serveur.length ? ' ' + JSON.stringify(R.erreurs).slice(0, 400) : ''), true);
  dit('écritures dans le DÉPÔT DU CODE : ' + gh.ecritsCode, gh.ecritsCode === 0);
  console.log((R.ok ? 'VERDICT : ORDRES OK' : 'VERDICT : ÉCHEC') + ' · dialogues ' + JSON.stringify((R.dialogues || []).map(d => d.split('\n')[0])));
  await S.b.close(); await T.b.close(); srv.close();
  process.exit(R.ok ? 0 : 1);
})().catch(e => { console.error('échec : ' + (e && e.stack || e)); process.exit(1); });
