// rejeu/sonde_appris.js — [GO APPRIS · 18/12/2026] le panneau « 🧠 Ce que le système a appris » sur la VRAIE page et l'état RÉEL du serveur (backup du pont).
// Usage : node rejeu/sonde_appris.js --root . --backup <aura_guardian_full_….json> [--out <dossier>] [--port 8984]   (un seul navigateur à la fois — CLAUDE.md 8)
// Vérifie : ordre ① décide / ② mesure, un statut sous chaque titre, chemins et décisions comptés au seul pas de l'EV, blacklist des seules paires
// actives, le marché dit qu'il ne vote plus, et l'essai d'évolution bloqué (plus vieux que 3 jours) clos au jugement suivant (03 _evoTrialJudge).
// Rien n'est écrit sur la tablette : page locale, réseau coupé hors 127.0.0.1. Un backup n'entre jamais dans le dépôt.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
const ROOT = path.resolve(A.root || '.'), OUT = A.out || null, PORT = Number(A.port || 8984);
if (!A.backup) { console.error('--backup <fichier> manquant'); process.exit(2); }
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];   // liste de rejeu/sonde_ecran.js
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok, det }); console.log((ok ? '  OK ' : '  !! ') + nom + (ok ? '' : '  → ' + JSON.stringify(det).slice(0, 500))); };
(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  const BK = JSON.parse(fs.readFileSync(A.backup, 'utf8')); const st = typeof BK.aura === 'string' ? JSON.parse(BK.aura) : BK.aura;
  st.tradingMode = 'paperReal';
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  await ctx.addInitScript(`(() => { try { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false });
    localStorage.setItem('aura_current_trade_mode', 'paperReal'); ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); } catch (e) { window.__initErr = String(e); } })();`);
  const page = await ctx.newPage(); const perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  const ev = (fn, a) => page.evaluate(fn, a);
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 900; i++) { if (await ev(() => !!(window._stateReady && typeof S !== 'undefined' && S.agents && S.agents.length && S.walletStore)).catch(() => false)) break; await page.waitForTimeout(200); }
  await page.waitForTimeout(2500);
  // l'état du backup restauré comme « Importer backup » (PASSATION point 15, rejeu/mesure_ecole_pas.js) : IndexedDB → loadState (6 Mo : trop gros pour localStorage)
  const rest = await ev(async (etat) => {
    try {
      const db = await openDB();
      await new Promise((ok, ko) => { const tx = db.transaction(RT.STORE_STATE, 'readwrite'); tx.objectStore(RT.STORE_STATE).put(etat, RT.SAVE_KEY); tx.oncomplete = ok; tx.onerror = () => ko(tx.error); });
      await loadState();
      return { ok: true, mode: S.tradingMode };
    } catch (e) { return { ok: false, err: String(e && e.stack || e).slice(0, 300) }; }
  }, st);
  console.log('  restauration : ' + JSON.stringify(rest));
  await page.waitForTimeout(2500);
  const mode = await ev(() => S.tradingMode);
  R('départ · page prête, mode ' + mode + ', pas EV ' + await ev(() => S.paperRealTimeframe), mode === 'paperReal', mode);

  // le panneau, ouvert comme Rams l'ouvre (bouton du Journal)
  const P = await ev(() => {
    try { goPage(4, null, document.getElementById('nav4')); } catch (e) {}
    try { _injectLearnedButton(); } catch (e) {}
    openLearnedPanel();
    const m = document.getElementById('learnedModal'), txt = m ? m.innerText : '';
    return { txt, html: m ? m.innerHTML : '' };
  });
  if (OUT) fs.writeFileSync(path.join(OUT, 'panneau.txt'), P.txt);
  const t = P.txt, at = (s) => t.indexOf(s);
  const ordre = ['① CE QUI DÉCIDE', 'POIDS DES VOIX', 'EMPLACEMENTS APPRIS', 'BLACKLIST', 'FENÊTRE DE JUGEMENT', 'FITNESS DES SIÈGES', 'ÉVOLUTION APPRISE', 'RÈGLES APPRISES PAR PAIRE',
    '② CE QUI MESURE SEULEMENT', 'SEUIL D\'OUVERTURE APPRIS', 'MARCHÉ DES AGENTS', 'SOURCES DE DONNÉES', 'ÉVOLUTIONS JUGÉES', 'JOURNAL'];
  const pos = ordre.map(at);
  R('ordre · ① décide puis ② mesure, 12 sections présentes', pos.every((p, i) => p >= 0 && (i === 0 || p > pos[i - 1])), ordre.map((o, i) => o + ':' + pos[i]));
  const nStat = (t.match(/● décide : /g) || []).length + (t.match(/○ /g) || []).length;
  R('statut · une ligne « décide » ou « mesure » sous chaque section : ' + nStat, nStat === 12, nStat);
  const pasEV = await ev(() => _lrnPas());
  const chem = await ev(() => _lrnActivePairs().map(p => [p, _lrnPathCount(p)]));
  const att = await ev(() => { const k = _lrnPas(); return _lrnActivePairs().map(p => (S.tradeContextMemory || []).filter(t => t && t.pair === p && t.closedAt && t.path && isFinite(t.path.mfe) && ((t.tf || '15m') === k)).slice(-30).length); });
  R('règles · chemins comptés au pas de l\'EV (' + pasEV + ') : ' + chem.map(x => x[0].replace('/USDT', '') + ' ' + x[1]).join(', '), chem.every((x, i) => x[1] === att[i]), { chem, att });
  const seuil = await ev(() => { const T = S.dcThreshold, f = _thTfMs(_thTf()) / 60000; return { f, rec: (T.rec || []).filter(r => r[2] === f).length, pend: (T.pend || []).filter(q => q.f === f * 60000).length, tous: (T.rec || []).length }; });
  R('seuil · « ' + seuil.rec + ' jugées sur les 5 horizons · ' + seuil.pend + ' en cours » (pas ' + seuil.f + ' min ; tous pas : ' + seuil.tous + ')', t.includes(seuil.rec + ' jugées sur les 5 horizons · ' + seuil.pend + ' en cours'), seuil);
  const bl = await ev(() => ({ act: _lrnActivePairs(), ls: Object.keys(S._lossStreaks || {}) }));
  const hors = bl.ls.filter(p => bl.act.indexOf(p) < 0);
  const blTxt = t.slice(at('BLACKLIST'), at('FENÊTRE DE JUGEMENT'));
  R('blacklist · paires actives seulement (retirées non montrées : ' + (hors.join(', ') || 'aucune') + ')', hors.every(p => !blTxt.includes(p.replace('/USDT', '') + '\t') && !new RegExp('\\n' + p.replace('/USDT', '').replace('/', '\\/') + '\\b').test(blTxt)) && !/\bactive\b/.test(blTxt), blTxt.slice(0, 300));
  R('marché · dit qu\'il ne vote plus (12b actif)', t.includes('le prix ne vote plus') && !t.includes('le prix est une voix de la décision'), t.slice(at('MARCHÉ DES AGENTS'), at('MARCHÉ DES AGENTS') + 300));
  const fige = (t.match(/⚠ figée depuis[^\n]*/g) || []);
  R('figées · ' + fige.length + ' indication(s) marquée(s)', true, fige);
  fige.forEach(f => console.log('       ' + f));

  // l'essai d'évolution bloqué : un jugement suivant de n'importe quel siège en essai le clôt
  const essai = await ev(() => {
    const avant = Object.keys(S.evoTrials || {}).map(id => [id, S.evoTrials[id].n, Math.round((Date.now() - S.evoTrials[id].t) / 86400000)]);
    const vieux = avant.filter(x => x[2] > 3).map(x => x[0]), dropped0 = (S.evoMerit && S.evoMerit.dropped) || 0;
    const vivant = Object.keys(S.evoTrials || {}).find(id => vieux.indexOf(id) < 0) || vieux[0];
    const a = (S.agents || []).find(x => x && x.id === vivant), pair = Object.keys(S.pairStates || {})[0];
    if (a) _evoTrialJudge(a, pair, true, 0.5, 1, 0);
    const apres = Object.keys(S.evoTrials || {});
    return { avant, vieux, apres, dropped: ((S.evoMerit && S.evoMerit.dropped) || 0) - dropped0 };
  });
  R('évolutions · essai(s) de plus de 3 j clos au jugement suivant : ' + JSON.stringify(essai.avant) + ' → restent ' + JSON.stringify(essai.apres),
    essai.vieux.length > 0 && essai.vieux.every(id => essai.apres.indexOf(id) < 0) && essai.dropped >= 1, essai);
  if (OUT) await page.screenshot({ path: path.join(OUT, 'panneau.png'), fullPage: false });
  R('page · aucune erreur', perr.length === 0, perr);
  await browser.close(); server.close();
  const ko = res.filter(r => !r.ok).length;
  console.log(ko ? ('❌ ' + ko + ' échec(s)') : '✅ ' + res.length + '/' + res.length);
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
