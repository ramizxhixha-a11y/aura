// rejeu/sonde_re_strategie.js — [GO ORGANISATION · ÉTAPE 4 · 13/12/2026] le RE choisit une stratégie « prête pour le RE », la tient jusqu'au bout sauf perte max.
// Usage : node rejeu/sonde_re_strategie.js --root . --backup <aura_guardian_full_….json> [--port 8821] [--pair BTC/USDT]
// La VRAIE page (rôle serveur), réseau coupé (aucun ordre ne peut partir : l'exécuteur Bitvavo vit dans serveur/reel.js, hors de la page), l'état RÉEL du
// serveur (backup du pont) en RE, bougies réelles ramenées à maintenant d'un nombre entier de bougies. Sur BTC : une stratégie de l'AA « prête pour le RE »
// POSÉE À LA MAIN (trades entrés aux bougies 1 h réelles ; 12d les REJOUE à la politique du RE — tenue 3 h, perte max 4,2 % — et ne garde ici que les
// gagnants : sonde de CÂBLAGE, la preuve et ses témoins sont dans banc-re-strategie.js), la décision des bots fixée LONG (|C| 0,2 : sous les 0,40 des
// « bases solides »), puis la VRAIE boucle du RE (08 resolvePairCycle → 10f → 09c → 19g demande d'achat) tourne une fois. Mesures : la demande d'achat existe,
// au pas de la stratégie, marquée de sa clé, de son horizon et de son stop (perte max / 2) ; journal 🎯. TÉMOINS : décision des bots à 0,02 (sous la plus
// basse conviction de la preuve) → aucune demande ; même état SANS la stratégie → aucune demande.
// Le reste de l'en-tête vient de rejeu/mesure_ecole_pas.js (chargement du backup).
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
const ROOT = path.resolve(A.root || '.'), PORT = Number(A.port || 8821);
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
  const st = JSON.parse(fs.readFileSync(path.resolve(A.backup), 'utf8')).aura; st.tradingMode = 'real';
  const PAIR = A.pair || 'BTC/USDT';
  const browser = await chromium.launch();
  const cas = async (avecStrategie, CB) => {
    const ctx = await browser.newContext({ viewport: { width: 686, height: 1073 } });
    await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
    await ctx.addInitScript(`(() => { try { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false });
      localStorage.setItem('aura_current_trade_mode', 'real'); ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); } catch (e) { window.__initErr = String(e); } })();`);
    const page = await ctx.newPage(); const perr = [];
    page.on('pageerror', e => { if (perr.length < 10) perr.push(String(e && e.message || e).slice(0, 200)); });
    page.on('dialog', d => d.dismiss().catch(() => {}));
    await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
    for (let i = 0; i < 900; i++) { if (await page.evaluate(() => !!(window._stateReady && typeof S !== 'undefined' && S.agents && S.agents.length && S.walletStore)).catch(() => false)) break; await page.waitForTimeout(200); }
    await page.waitForTimeout(2000);
    await page.evaluate(async (etat) => { const db = await openDB(); await new Promise((ok, ko) => { const tx = db.transaction(RT.STORE_STATE, 'readwrite'); tx.objectStore(RT.STORE_STATE).put(etat, RT.SAVE_KEY); tx.oncomplete = ok; tx.onerror = () => ko(tx.error); }); await loadState(); }, st);
    await page.waitForTimeout(2500);
    const r = await page.evaluate(({ PAIR, avecStrategie, CB }) => {
      const out = { mode: S.tradingMode, actif: !!(S.realActivePairs && S.realActivePairs[PAIR]), cout: (typeof _coutRePct === 'function') ? _coutRePct(PAIR) : null, err: null };
      try {
        // séries réelles du backup ramenées à maintenant d'un nombre ENTIER de bougies (alignées sur leur pas) (sinon périmées : le RE attend), dernier prix réel « reçu à l'instant », bougie close nouvelle
        Object.keys(S.realCandles || {}).forEach(p => Object.keys(S.realCandles[p] || {}).forEach(tf => { const a = S.realCandles[p][tf]; if (!Array.isArray(a) || !a.length) return; const fm = ({ '5m': 300000, '15m': 900000, '1h': 3600000, '4h': 14400000, '1j': 86400000 })[tf] || 60000, d = Math.floor(Date.now() / fm) * fm - (a[a.length - 1].ts || 0); a.forEach(b => { if (b && b.ts) b.ts += d; }); }));
        if (avecStrategie) {
          // stratégie de l'AA « prête pour le RE » POSÉE À LA MAIN (sonde de câblage) : des trades entrés aux bougies 1 h RÉELLES du backup (ramenées à
          // maintenant), au plus bas de leur bougie d'entrée ; 12d les REJOUE lui-même à la politique du RE (tenue 3 bougies, perte max 4,2 %) au coût Bitvavo
          const a = S.realCandles[PAIR]['1h'], br = [], prop = Date.now() - 600000, nE = Math.min(40, a.length - 5);
          for (let i = 0; i < nE; i++) { const b = a[a.length - 5 - i]; br.unshift([i < nE / 2 ? prop + 1 + i : 1000 + i, 1.0, b.ts + 60000, Number(b.l), 0.05]); }
          S.bdStrat = S.bdStrat || { v: 1, on: 1, m: { sim: {}, paperReal: {}, real: {} } };
          S.bdStrat.m.sim[PAIR + '|1h|long'] = { pair: PAIR, pas: '1h', sens: 'long', n: nE, g: nE, net: nE, st: 'gardée', prop, pret: 1, ap: { n: nE / 2 }, br, dur: 3 * nE, nd: nE, cap: 4.2 * nE, nc: nE, b: {} };
        }
        if (avecStrategie) {
          // les trades GAGNANTS une fois rejoués par 12d gardés (sonde de CÂBLAGE : la preuve elle-même, avec ses témoins, est dans banc-re-strategie R1/R2) ;
          // tous rejoués : out.rejoue. La moitié la plus récente = trades « nouveaux » (fermés après la proposition)
          window._strat.pourRE(PAIR, 'long');
          const _s = S.bdStrat.m.sim[PAIR + '|1h|long'], tous = _s.br.slice(), g = tous.filter(x => typeof x[5] === 'number' && x[5] > 0.45), h = Math.floor(g.length / 2);
          out.rejoue = tous.map(x => x[5]);
          g.forEach((x, i) => { x[0] = i >= g.length - h ? _s.prop + 1 + i : 1000 + i; });
          const m = g.length; Object.assign(_s, { br: g, n: m, g: m, net: m, ap: { n: h }, dur: 3 * m, nd: m, cap: 4.2 * m, nc: m });
          out.gardes = m;
        }
        out.choix = window._strat.pourRE(PAIR, 'long');
        Object.keys(S.pairStates).forEach(p => { try { if (S.pairStates[p].price > 0) _rcOutlier(p, S.pairStates[p].price); } catch (e) {} });
        if (!S.realActivePairs) S.realActivePairs = {}; S.realActivePairs[PAIR] = true;
        if (S.realPairCycle) S.realPairCycle[PAIR] = 0;
        if (S.realKillSwitch && S.realKillSwitch[PAIR]) S.realKillSwitch[PAIR].paused = false;
        // statut de l'exécuteur Bitvavo tel que le serveur le pose (S.reelBitvavo) : lié, ARMÉ, soldes du backup relus « maintenant » — 19g enregistre alors la
        // DEMANDE d'achat (E.dem) ; l'achat, lui, n'est fait que par le lanceur du serveur (serveur/reel.js), absent de cette page : aucun ordre ne peut partir
        S.reelBitvavo = Object.assign({}, S.reelBitvavo || {}, { mode: 'bots', lie: true, arme: true, soldes: (S.reelBitvavo && S.reelBitvavo.soldes) || { EUR: 81, USDC: 151.99 }, soldesAt: Date.now(), usdcEur: (S.reelBitvavo && S.reelBitvavo.usdcEur) || 0.928, t: Date.now() });
        out.archive = !!(typeof _walletFor === 'function' && _walletFor('real') && _walletFor('real')._re && _walletFor('real')._re.archive);
        // la décision des bots fixée LONG sur cette paire (le reste de la boucle est le vrai code)
        const dc0 = window._dcConsensus;
        const fixe = function (pair, voteOf, comp) { const R = dc0 ? dc0.apply(this, arguments) : null; if (pair !== PAIR) return R; const ps = S.pairStates[pair]; if (ps) { ps._bd = ps._bd || { bots: {} }; ps._bd.C = CB; ps._bd.t = Date.now(); delete ps._bd.repli; } return { C: CB, n: 3, den: 1, top: [], C1: CB, Ch: CB, mode: 'bots', anc: null }; };
        window._dcConsensus = fixe; try { _dcConsensus = fixe; } catch (e) {}
        const log0 = S.chainLog.length;
        resolvePairCycle(PAIR, S.pairStates[PAIR]);
        window._dcConsensus = dc0; try { _dcConsensus = dc0; } catch (e) {}
        const np = (window._reBots && typeof window._reBots.enDemande === 'function') ? window._reBots.enDemande(PAIR) : null;
        out.demande = np ? { side: np.side, strat: np._strat || null, pas: np._stratPas || null, tf: np._tf || null, thH: np._thH || null, thX_h: np._thX ? Math.round((np._thX - Date.now()) / 36000) / 100 : null,
          slPct: np.sl && S.pairStates[PAIR].price ? Math.round((S.pairStates[PAIR].price - np.sl) / S.pairStates[PAIR].price * 10000) / 100 : null } : null;
        out.journal = S.chainLog.slice(log0).filter(l => /RE ·|choisit|refus|bloqu|Veto|⊗/.test(l.desc || '')).map(l => (l.icon || '') + ' ' + String(l.desc).slice(0, 200)).slice(-6);
        out.action = S.pairStates[PAIR].lastAction;
      } catch (e) { out.err = String(e && e.stack || e).slice(0, 400); }
      return out;
    }, { PAIR, avecStrategie, CB: CB === undefined ? 0.2 : CB });
    r.perr = perr; await ctx.close(); return r;
  };
  const res = []; const R = (nom, ok, det) => { res.push(!!ok); console.log((ok ? '  OK ' : '  !! ') + nom + (ok ? '' : '  → ' + JSON.stringify(det).slice(0, 900))); };
  try {
    const a = await cas(true);
    if (process.env.DETAIL) console.log(JSON.stringify(a));
    R('stratégie choisie au coût Bitvavo (' + PAIR + ', 1 h, LONG)', a.choix && a.choix.pas === '1h' && a.choix.netRE > 0, a.choix);
    R('la vraie boucle du RE demande l\'achat, marqué de la stratégie, de son pas, de son horizon (3 bougies de 1 h) et de son stop (perte max 4,2 % / 2)', a.demande && a.demande.side === 'long' && a.demande.strat === 'sim:' + PAIR + '|1h|long' && a.demande.pas === '1h' && a.demande.thH === 3 && a.demande.thX_h > 2.9 && a.demande.thX_h <= 4.01 && Math.abs(a.demande.slPct - 2.1) < 0.05, a);
    R('journal 🎯 « RE · choisit la stratégie AA »', (a.journal || []).some(x => /🎯 RE · choisit la stratégie AA/.test(x)), a.journal);
    R('0 erreur de page', !a.err && !a.perr.length, { err: a.err, perr: a.perr });
    const u = await cas(true, 0.02);
    R('TÉMOIN 2 : même stratégie, décision des bots LONG à 0,02 (sous la plus basse conviction de la preuve, 0,05) → aucune demande', u.choix && !u.demande && !u.err, u);
    const t = await cas(false);
    R('TÉMOIN : même état, même décision LONG, SANS stratégie → aucune demande d\'achat (seuil appris et bases solides gardent l\'argent réel)', !t.choix && !t.demande && !t.err, t);
  } finally { await browser.close(); srv.close(); }
  const ko = res.filter(x => !x).length; console.log((ko ? '  ❌ ' : '  ✅ ') + (res.length - ko) + '/' + res.length); process.exit(ko ? 1 : 0);
})();
