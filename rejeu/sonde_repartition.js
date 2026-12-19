// [GO RÉPARTITION PAR MODE · 19/12/2026] VERSION 20261219a · rejeu/sonde_repartition.js — la part des gains vers la caisse PAR MODE, jouée par la VRAIE page.
//   node rejeu/sonde_repartition.js --root <dossier du code> --backup <aura_guardian_full_….json> [--port 8973] [--out <f.json>]
// Une page Chromium servie depuis --root, réseau coupé, cerveau.json servi « tablette » (la page décide : ses gestes ne partent pas en ordres), l'état
// RÉEL du backup chargé par IndexedDB → loadState (EV à l'écran, AUTO coupé pour la sonde). Les VRAIES fonctions jouent : changeProfitSplit (10g), openPosition / closePosition (02),
// saveState (09b2) puis rechargement (loadState → applySnap). Lancée sur le code d'avant (--root d'une copie du commit fc1eab9), elle montre la part
// commune (le témoin) ; sur le code livré, une part par mode. Un backup n'entre jamais dans le dépôt.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { for (const p of ['/opt/npm-tools/node_modules/playwright', '/home/claude/.npm-global/lib/node_modules/playwright']) { try { ({ chromium } = require(p)); break; } catch (e2) {} } }
const args = {}; for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
if (!chromium || !args.root || !args.backup) { console.error('usage : node rejeu/sonde_repartition.js --root <code> --backup <backup.json> [--port 8973] [--out f.json]'); process.exit(3); }
const ROOT = path.resolve(args.root), BACKUP = path.resolve(args.backup), PORT = Number(args.port || 8973);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/serveur/cerveau.json') { res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); return res.end(JSON.stringify({ cerveau: 'tablette', cles: [] })); }
  const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
});
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];   // liste de rejeu/sonde_modes.js
const res = [], R = (nom, ok, detail) => { res.push({ nom, ok: !!ok, detail }); console.log((ok ? '  OK  ' : '  !!  ') + nom + (detail !== undefined ? ' · ' + JSON.stringify(detail) : '')); };

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  const st = JSON.parse(fs.readFileSync(BACKUP, 'utf8')).aura; st.tradingMode = 'paperReal';
  const init = `(() => { try { localStorage.setItem('aura_current_trade_mode', 'paperReal'); ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); } catch (e) { window.__initErr = String(e); } })();`;
  const ctx = await browser.newContext({ viewport: { width: 686, height: 1073 } });
  await ctx.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:' + PORT) ? route.continue() : route.abort());
  await ctx.addInitScript(init);
  const page = await ctx.newPage(), perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => { (d.type() === 'confirm' ? d.accept() : d.dismiss()).catch(() => {}); });
  const pret = async () => {
    for (let i = 0; i < 900; i++) { if (await page.evaluate(() => !!(window._stateReady && typeof S !== 'undefined' && S.walletStore && S.walletStore.paperReal && S.agents && S.agents.length > 0)).catch(() => false)) break; await page.waitForTimeout(200); }
    await page.waitForTimeout(3000);
  };
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 }); await pret();
  const ev = (fn, a) => page.evaluate(fn, a);
  // l'état du backup restauré comme « Importer backup » (rejeu/sonde_appris.js) : IndexedDB → loadState (6 Mo : trop gros pour localStorage)
  const rest = await ev(async (etat) => {
    try {
      const db = await openDB();
      await new Promise((ok, ko) => { const tx = db.transaction(RT.STORE_STATE, 'readwrite'); tx.objectStore(RT.STORE_STATE).put(etat, RT.SAVE_KEY); tx.oncomplete = ok; tx.onerror = () => ko(tx.error); });
      await loadState();
      return { ok: true, mode: S.tradingMode };
    } catch (e) { return { ok: false, err: String(e && e.stack || e).slice(0, 300) }; }
  }, st);
  console.log('  restauration : ' + JSON.stringify(rest)); await page.waitForTimeout(2500);
  const parts = () => ev(() => { const w = m => S.walletStore[m] && S.walletStore[m].profitSplitCaissePct; return { AA: w('sim'), EV: w('paperReal'), RE: w('real') }; });
  const vue = m => ev(m => { const d = S.tradingMode; S.tradingMode = m; try { _syncSplitDisp(); return document.getElementById('splitDisp').textContent + ' · ' + document.getElementById('splitSub').textContent; } finally { S.tradingMode = d; _syncSplitDisp(); } }, m);
  // un réglage fait DANS un mode (comme 19b dansMode sur le serveur pour l'ordre « regler » de ton écran)
  const regle = (m, d, n) => ev(([m, d, n]) => { const s0 = S.tradingMode, b0 = window._bgResolve, f0 = window._bgFrom, sw = s0 !== m; if (sw) { window._bgFrom = s0; S.tradingMode = m; window._bgResolve = true; }
    try { for (let i = 0; i < n; i++) changeProfitSplit(d); return S.profitSplitCaissePct; } finally { if (sw) { S.tradingMode = s0; window._bgResolve = b0; window._bgFrom = f0; } } }, [m, d, n]);

  const d0 = await ev(() => { S.botAutoMode = false; return { ecran: S.tradingMode, commune: (typeof S.profitSplitCaissePct), cycle: S.cycle }; });
  R('départ : état réel du backup chargé (cycle ' + d0.cycle + '), EV à l\'écran', d0.ecran === 'paperReal', d0);
  const p0 = await parts();
  R('passage : ta part d\'avant (0 %, backup du serveur) est dans les 3 portefeuilles', p0.AA === 0 && p0.EV === 0 && p0.RE === 0, p0);

  // TON cas : 5 % en AA
  await regle('sim', 5, 1);
  const p1 = await parts(), v1 = { AA: await vue('sim'), EV: await vue('paperReal'), RE: await vue('real') };
  R('ton cas : « + » en AA → AA 5 %, EV et RE restent à 0 % (carte ⚖️ Répartition de chaque mode)', p1.AA === 5 && p1.EV === 0 && p1.RE === 0 && v1.AA === '5% · Trading 95%' && v1.EV === '0% · Trading 100%' && v1.RE === '0% · Trading 100%', { parts: p1, carte: v1 });
  await regle('paperReal', 5, 2); await regle('real', 5, 5);
  const p2 = await parts();
  R('chaque mode seul : EV 10 %, RE 25 %, AA garde 5 %', p2.AA === 5 && p2.EV === 10 && p2.RE === 25, p2);

  // une fermeture GAGNANTE dans l'EV (à l'écran) et une dans l'AA (en arrière-plan, bascule de contexte comme 10f) : chacune avec SA part
  const gagne = (m, pair, stake) => ev(([m, pair, stake]) => {
    const s0 = S.tradingMode, b0 = window._bgResolve, f0 = window._bgFrom, sw = s0 !== m;
    const dans = fn => { if (sw) { window._bgFrom = s0; S.tradingMode = m; window._bgResolve = true; } try { return fn(); } finally { if (sw) { S.tradingMode = s0; window._bgResolve = b0; window._bgFrom = f0; } } };
    return dans(() => {
      const ps = S.pairStates[pair]; if (!ps) return { err: 'paire absente ' + pair };
      const px = Number(ps.price) || 100, m0 = ps.stake, l0 = ps.pairLeverage, L0 = S.leverage; ps._targetPrice = null; ps.stake = stake; ps.pairLeverage = 1; S.leverage = 0;
      let p; try { p = openPosition(pair, 'long'); } finally { ps.stake = m0; ps.pairLeverage = l0; S.leverage = L0; }
      if (!p) return { err: 'ouverture refusée' };
      ps.price = px * 1.05; ps._targetPrice = null;
      const c0 = S.cashAccount, n0 = S.chainLog.length;
      closePosition(p.id);
      const ligne = S.chainLog.slice(n0).map(x => x.desc).find(x => /^Bénéfice /.test(x)) || null;
      ps.price = px;
      return { part: S.profitSplitCaissePct, caisse: Math.round((S.cashAccount - c0) * 1e6) / 1e6, ligne };
    });
  }, [m, pair, stake]);
  const pct = l => { const x = /\((\d+)%\)/.exec(l || ''); return x ? Number(x[1]) : null; };
  const fEV = await gagne('paperReal', 'BTC/USDT', 50);
  R('fermeture gagnante EV : « Bénéfice … Caisse +… (10%) », la caisse de l\'EV reçoit 10 % du net', !fEV.err && pct(fEV.ligne) === 10 && fEV.caisse > 0, fEV);
  const fAA = await gagne('sim', 'BTC/USDT', 50);   // l'AA du serveur tient déjà ETH (19/12)
  R('fermeture gagnante AA (en arrière-plan, EV à l\'écran) : 5 %, pas les 10 % de l\'EV', !fAA.err && pct(fAA.ligne) === 5 && fAA.caisse > 0, fAA);

  // sauvé puis rechargé (loadState → applySnap) : les 3 parts reviennent telles quelles
  await ev(() => saveState(true)); await page.waitForTimeout(2500);
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 120000 }); await pret();
  const p3 = await parts();
  R('sauvé puis rechargé : AA 5 %, EV 10 %, RE 25 % reviennent', p3.AA === 5 && p3.EV === 10 && p3.RE === 25, p3);
  R('aucune erreur de page', perr.length === 0, perr);

  const ok = res.every(r => r.ok);
  if (args.out) fs.writeFileSync(args.out, JSON.stringify({ root: ROOT, backup: path.basename(BACKUP), res }, null, 1));
  console.log(ok ? 'SONDE : tout est conforme' : 'SONDE : ' + res.filter(r => !r.ok).length + ' écart(s)');
  await browser.close(); server.close(); process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
