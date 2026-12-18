// rejeu/sonde_mise_ev.js — [GO MISE EV · 19/12/2026] la mise de l'EV au pas du jour sur la VRAIE page et l'état RÉEL du serveur (backup du pont) :
// que devient la « demi-mise » de 10f (_convStakeMult, 50 % sous 0,30, réglée le 05/07 pour 15 min) une fois passés le plafond de l'EV (02
// _checkPaperRealStakeLimit) et 09c (plancher 5 % du compte, conseil, corrélation…) ? Deux pages neuves, mêmes paires, mêmes sens :
//   « demi » = la mise que 10f calcule aujourd'hui (× 0,5) · « pleine » = la même sans la demi-mise. Mesure = la mise de la position réellement ouverte.
// Usage : node rejeu/sonde_mise_ev.js --root . --backup <aura_guardian_full_….json> [--port 8986]   (un seul navigateur à la fois — CLAUDE.md 8)
// Rien n'est écrit sur la tablette : page locale, réseau coupé hors 127.0.0.1. Un backup n'entre jamais dans le dépôt.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
const ROOT = path.resolve(A.root || '.'), PORT = Number(A.port || 8986);
if (!A.backup) { console.error('--backup <fichier> manquant'); process.exit(2); }
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];   // liste de rejeu/sonde_ecran.js

async function passe(browser, st, variante) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  await ctx.addInitScript(`(() => { try { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false });
    localStorage.setItem('aura_current_trade_mode', 'paperReal'); ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); } catch (e) {} })();`);
  const page = await ctx.newPage(); const perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  const ev = (fn, a) => page.evaluate(fn, a);
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 900; i++) { if (await ev(() => !!(window._stateReady && typeof S !== 'undefined' && S.agents && S.agents.length && S.walletStore)).catch(() => false)) break; await page.waitForTimeout(200); }
  await page.waitForTimeout(2500);
  const rest = await ev(async (etat) => {
    try {
      const db = await openDB();
      await new Promise((ok, ko) => { const tx = db.transaction(RT.STORE_STATE, 'readwrite'); tx.objectStore(RT.STORE_STATE).put(etat, RT.SAVE_KEY); tx.oncomplete = ok; tx.onerror = () => ko(tx.error); });
      await loadState();
      return { ok: true, mode: S.tradingMode, pas: S.paperRealTimeframe };
    } catch (e) { return { ok: false, err: String(e && e.stack || e).slice(0, 300) }; }
  }, st);
  await page.waitForTimeout(2500);
  // Les décisions des bots du 18/12 (12b ps._bd.C), rangées par force, celles qui ouvrent par la voie des bots (|C| ≥ 0,03)
  const out = await ev((variante) => {
    const r = { compte: S.tradingAccount, portefeuille: S.portfolio, plancher09c: _stakeFloor(), positionsAvant: (S.openPositions || []).length, paires: [] };
    const held = {}; (S.openPositions || []).forEach(p => { if (p && p.pair) held[p.pair] = 1; });
    const dec = _livePairs().map(p => ({ p, C: (S.pairStates[p] && S.pairStates[p]._bd && S.pairStates[p]._bd.C) || 0 }))
      .filter(d => Math.abs(d.C) >= 0.03).sort((a, b) => Math.abs(b.C) - Math.abs(a.C));
    dec.forEach(d => {
      const side = d.C > 0 ? 'long' : 'short', conv = Math.abs(d.C);
      // 10f, tel qu'écrit (l. 586-615), sans les filtres adx / vol / performance (× 1) : part du capital libre, Kelly, demi-mise
      const acc = S.tradingAccount || 0, capT = Math.max(0, acc - Math.max(1, acc * 0.02));
      const eng = (S.openPositions || []).reduce((a, p) => a + (Number(p.stakeUsdt) || 0), 0);
      const hold = {}; (S.openPositions || []).forEach(p => { if (p && p.pair) hold[p.pair] = 1; });
      const slots = _livePairs().filter(k => !hold[k]).length, share = Math.max(0, capT - eng) / Math.max(2, slots);
      const kelly = acc * Math.min(0.15, conv * 0.35), convScale = 0.40 + 0.60 * conv;
      const demi = conv >= 0.40 ? 1 : Math.max(0.5, 0.5 + 0.5 * (conv - 0.30) / 0.10);
      const brut = Math.max(share, kelly * convScale) * (variante === 'demi' ? demi : 1);
      const ev02 = _checkPaperRealStakeLimit(Math.round(brut * 10) / 10, d.p, side);
      const prof = (typeof _getPairAdaptiveProfile === 'function') ? _getPairAdaptiveProfile(d.p) : null;
      const n0 = (S.openPositions || []).length;
      let err = null; try { autoOpenPosition(d.p, side, ev02); } catch (e) { err = String(e).slice(0, 120); }
      const pos = (S.openPositions || []).find(x => x.pair === d.p && x.auto);
      const log = (S.brainLog || []).filter(e => e.pair === d.p).slice(0, 2).map(e => (e.event || '') + ' ' + String(e.reason || '').slice(0, 90));
      r.paires.push({ paire: d.p, sens: side, C: +d.C.toFixed(4), part: +share.toFixed(1), demi, mise10f: +brut.toFixed(1), plafondEV: prof ? +(S.portfolio * prof.stakePct / 100).toFixed(1) : null,
        apres02: +Number(ev02).toFixed(1), ouverte: !!pos && (S.openPositions || []).length > n0, miseFinale: pos ? pos.stakeUsdt : null, err, journal: log });
    });
    return r;
  }, variante);
  out.restauration = rest; out.erreursPage = perr.slice(0, 5);
  await ctx.close();
  return out;
}

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  const BK = JSON.parse(fs.readFileSync(A.backup, 'utf8')); const st = typeof BK.aura === 'string' ? JSON.parse(BK.aura) : BK.aura;
  st.tradingMode = 'paperReal';
  const R = {};
  for (const v of ['demi', 'pleine']) { R[v] = await passe(browser, JSON.parse(JSON.stringify(st)), v); console.log('═══ ' + v + ' ═══\n' + JSON.stringify(R[v], null, 1)); }
  await browser.close(); server.close();
  const d = R.demi.paires, p = R.pleine.paires;
  console.log('═══ RÉSUMÉ · mise finale de la position ouverte (demi → pleine) ═══');
  d.forEach((x, i) => console.log(`  ${x.paire} ${x.sens} C ${x.C} : 10f ${x.mise10f} → ${p[i] && p[i].mise10f} · après plafond EV ${x.apres02} → ${p[i] && p[i].apres02} · ouverte ${x.miseFinale} → ${p[i] && p[i].miseFinale}`));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
