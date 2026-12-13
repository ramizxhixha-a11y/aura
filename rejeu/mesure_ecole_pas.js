// rejeu/mesure_ecole_pas.js — [GO ORGANISATION · ÉTAPE 3 · 13/12/2026] pourquoi l'école (AA) n'ouvre plus, et ce que change « une leçon vaut sur son terrain ».
// Usage : node rejeu/mesure_ecole_pas.js --root . --backup <aura_guardian_full_….json> [--port 8811] [--out f.json]
// La VRAIE page (tous ses scripts), réseau coupé, l'état RÉEL du serveur (backup du pont) chargé en AA. Pour chaque paire de l'école, la VRAIE décision
// commune (12b _bdDecide) est recalculée sur les VOTES que ses disciples donnaient au dernier battement du serveur (ps._voteSnap), deux fois :
//   A · règle d'avant : toutes les notes de l'école comptent, quel que soit leur pas (S.bdRegleAA.parPas = 0)
//   B · étape 3 : à l'école, seules les notes du pas où la paire décide comptent
// et la sonde rend, paire par paire : le pas, |C|, les bots qui votent (o ≠ 0), leur poids. Le seuil d'ouverture de 10f est 0,30 (_convFloor de base,
// + bonus technique ≤ 0,25 non compté ici). Un backup n'entre jamais dans le dépôt.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
if (!A.backup) { console.error('--backup requis'); process.exit(2); }
const ROOT = path.resolve(A.root || '.'), PORT = Number(A.port || 8811);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];   // liste de rejeu/sonde_argent.js
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
});
(async () => {
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  const st = JSON.parse(fs.readFileSync(path.resolve(A.backup), 'utf8')).aura; st.tradingMode = 'sim';
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 686, height: 1073 } });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  await ctx.addInitScript(`(() => { try { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false });
    localStorage.setItem('aura_current_trade_mode', 'sim'); ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); } catch (e) { window.__initErr = String(e); } })();`);
  const page = await ctx.newPage(); const perr = [];
  page.on('pageerror', e => { if (perr.length < 10) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.dismiss().catch(() => {}));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 900; i++) { if (await page.evaluate(() => !!(window._stateReady && typeof S !== 'undefined' && S.agents && S.agents.length && S.walletStore && S.walletStore.sim)).catch(() => false)) break; await page.waitForTimeout(200); }
  await page.waitForTimeout(2500);
  // l'état du backup restauré comme « Importer backup » (PASSATION point 15) : IndexedDB → loadState (6 Mo : trop gros pour localStorage)
  const rest = await page.evaluate(async (etat) => {
    try {
      const db = await openDB();
      await new Promise((ok, ko) => { const tx = db.transaction(RT.STORE_STATE, 'readwrite'); tx.objectStore(RT.STORE_STATE).put(etat, RT.SAVE_KEY); tx.oncomplete = ok; tx.onerror = () => ko(tx.error); });
      await loadState();
      return { ok: true, mode: S.tradingMode, cycle: S.cycle, aa: !!S.bdRegleAA };
    } catch (e) { return { ok: false, err: String(e && e.stack || e).slice(0, 300) }; }
  }, st);
  console.log('restauration : ' + JSON.stringify(rest));
  await page.waitForTimeout(2500);
  const m = await page.evaluate(() => {
    const out = { mode: S.tradingMode, aaReelle: (typeof _aaReelle === 'function') ? _aaReelle() : null, depuis: S.bdRegleAA && S.bdRegleAA.depuis, paires: {} };
    const pairs = Object.keys(S.pairStates || {});
    const passe = (pair, off) => {
      const ps = S.pairStates[pair], vs = ps && ps._voteSnap && ps._voteSnap.votes; if (!vs) return null;
      if (off) S.bdRegleAA.parPas = 0; else delete S.bdRegleAA.parPas;
      const B = window._bdDecide(pair, a => Number(vs[a.id]) || 0, null);
      const d = ps._bd || {}, bots = d.bots || {};
      return { C: Math.round((d.C || 0) * 1000) / 1000, repli: !!d.repli, votent: Object.keys(bots).filter(b => bots[b].o).length,
        W: Object.keys(bots).map(b => [b.replace(/_v\d+$/, ''), Math.round((bots[b].W || 0) * 100) / 100, Math.round((bots[b].V || 0) * 100) / 100]) };
    };
    if (typeof window._bdDecide === 'function') pairs.forEach(p => { out.paires[p] = { pas: S.pairStates[p]._pas || null, A: passe(p, true), B: passe(p, false) }; });
    delete S.bdRegleAA.parPas;
    return out;
  });
  // OUVERTURES : la VRAIE boucle de décision de l'école (08 resolvePairCycle → 10f → 09c) sur chaque paire, une passe ; autoOpenPosition est ENREGISTRÉE
  // (rien n'est ouvert) ; les bougies réelles du backup sont décalées à maintenant (sinon périmées : la paire gèlerait), prix du backup.
  m.ouvertures = await page.evaluate(() => {
    const out = { appels: [], refus: {}, err: null };
    try {
      const dt = Date.now() - (Number(S.savedAt ? Date.parse(S.savedAt) : 0) || Date.now());
      Object.keys(S.realCandles || {}).forEach(p => Object.keys(S.realCandles[p] || {}).forEach(tf => { const arr = S.realCandles[p][tf]; if (!Array.isArray(arr) || !arr.length) return; const d = Date.now() - (arr[arr.length - 1].ts || 0) - 60000; arr.forEach(b => { if (b && b.ts) b.ts += d; }); }));
      // le dernier prix réel « reçu à l'instant » (02 _rcOutlier pose la référence) et la série de l'école marquée réelle (08 la projette ainsi en marche)
      Object.keys(S.pairStates).forEach(p => { const ps = S.pairStates[p]; try { if (ps && ps.price > 0) _rcOutlier(p, ps.price); if (ps && Array.isArray(ps.candles)) Object.defineProperty(ps.candles, '_real', { value: true, configurable: true }); } catch (e) {} });
      const o0 = window.autoOpenPosition;
      window.autoOpenPosition = function (pair, side, stake) { out.appels.push([pair, side, Math.round(Number(stake) * 100) / 100]); return null; };
      try { autoOpenPosition = window.autoOpenPosition; } catch (e) {}
      Object.keys(S.pairStates).forEach(p => { try { if ((S.openPositions || []).some(q => q.pair === p)) return; resolvePairCycle(p, S.pairStates[p]); const ps = S.pairStates[p]; out.refus[p] = { action: ps.lastAction, C: ps._bd ? Math.round((ps._bd.C || 0) * 1000) / 1000 : null, pas: ps._pas || null }; } catch (e) { out.refus[p] = { err: String(e).slice(0, 120) }; } });
      window.autoOpenPosition = o0; try { autoOpenPosition = o0; } catch (e) {}
    } catch (e) { out.err = String(e && e.stack || e).slice(0, 300); }
    return out;
  });
  console.log('ouvertures demandées par l\'école (une passe, 11 paires) : ' + m.ouvertures.appels.length + ' · ' + JSON.stringify(m.ouvertures.appels) + (m.ouvertures.err ? ' · ERREUR ' + m.ouvertures.err : ''));
  console.log('par paire : ' + Object.keys(m.ouvertures.refus).map(p => p.replace('/USDT', '') + ' ' + JSON.stringify(m.ouvertures.refus[p])).join(' · '));
  if (process.env.DETAIL) console.log('dbg10f : ' + JSON.stringify(await page.evaluate(() => window.__dbg10f || null)));
  if (process.env.DETAIL) console.log('portes : ' + JSON.stringify(await page.evaluate(() => Object.keys(S.pairStates).map(p => { try { const ps = S.pairStates[p], C = ps._bd ? ps._bd.C || 0 : 0, sd = C > 0 ? 'long' : 'short';
    const e = _pairNetExpectancy(ps, p), h = _heatGateForOpen(), n = _newsGateForOpen(p, sd), ec = _ecoGateForOpen(), cg = _corrGateForOpen(p, sd);
    return [p.replace('/USDT', ''), Math.round(C * 1000) / 1000, e ? Math.round(e.netPct * 100) / 100 : null, h.delta || 0, n.delta || 0, ec.malus || 0, cg.bonus || 0, cg.veto || false]; } catch (x) { return [p, String(x).slice(0, 80)]; } }))));
  m.perr = perr;
  const L = Object.keys(m.paires).map(p => { const x = m.paires[p]; return x.A && x.B ? [p, x.pas, x.A.C, x.B.C, x.A.votent, x.B.votent] : [p, x.pas, null, null]; });
  console.log('mode ' + m.mode + ' · AA réelle ' + m.aaReelle + ' · registre de l\'école depuis ' + new Date(m.depuis || 0).toISOString() + ' · erreurs ' + perr.length);
  console.log('paire        pas   |C| A (avant)  |C| B (étape 3)  bots qui votent A → B');
  L.forEach(r => console.log(String(r[0]).padEnd(12) + ' ' + String(r[1]).padEnd(5) + ' ' + String(r[2] === null ? '—' : Math.abs(r[2]).toFixed(3)).padStart(10) + ' ' + String(r[3] === null ? '—' : Math.abs(r[3]).toFixed(3)).padStart(15) + '   ' + r[4] + ' → ' + r[5]));
  const nA = L.filter(r => r[2] !== null && Math.abs(r[2]) >= 0.30).length, nB = L.filter(r => r[3] !== null && Math.abs(r[3]) >= 0.30).length;
  console.log('paires au-dessus du seuil 0,30 : A ' + nA + ' · B ' + nB + ' (sur ' + L.filter(r => r[2] !== null).length + ')');
  if (A.out) fs.writeFileSync(A.out, JSON.stringify(m, null, 1));
  await browser.close(); srv.close();
})();
