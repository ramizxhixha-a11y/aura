// rejeu/sonde_chaine.js — [GO CHAÎNE · 14/12/2026] Rams (S40, 14/12 01:08) : « 4. Quand cette procédure est prouvée, améliorée et vérifiée, le RE peut alors
// commencer des trades réels sur Bitvavo. » Usage : node rejeu/sonde_chaine.js --root . --backup <aura_guardian_full_….json> [--port 8822] [--pair BTC/USDT]
// La VRAIE page (rôle serveur, tous ses scripts dont 12e), réseau coupé (aucun ordre ne peut partir : l'exécuteur Bitvavo vit dans serveur/reel.js, hors de
// la page), l'état RÉEL du serveur (backup du pont) en RE, bougies réelles ramenées à maintenant d'un nombre entier de bougies, exécuteur « lié, ARMÉ ».
// La décision des bots est fixée LONG sur la paire, puis la VRAIE boucle du RE (08 resolvePairCycle → 10f → 09c → 19g demande d'achat) tourne une fois.
//   A · état réel, AUCUNE stratégie vérifiée : aucune demande d'achat (point 4) ; le RE INVENTE : une entrée notée dans S.bdChaine.e.real (12e) ; le
//       portefeuille, les positions et les trades du RE sont IDENTIQUES avant / après (aucun virtuel dans le RE)
//   B · une chaîne VÉRIFIÉE posée à la main pour la paire (sonde de CÂBLAGE : la preuve, ses fusions et ses témoins sont dans banc-chaine.js), accord de l'EV
//       exigé, EV d'accord : la demande d'achat existe, LONG, marquée de la clé de la stratégie, tenue 4 bougies de 5 min (np._thX), journal 🎯 — sur l'état
//       réel du 14/12 00:26 UTC, le conseil votait HOLD sur BTC (09c « Conseil HOLD + LMSR neutre ») : sans l'exemption de 09c, l'ordre prouvé était sauté
//   C · TÉMOIN : même chaîne, décision des bots à 0,05 (sous la conviction de la stratégie, 0,10) → aucune demande
//   D · TÉMOIN : même chaîne, l'EV ne dit pas oui → aucune demande
//   E · sauvé : buildSnapshot() porte S.bdChaine ; 12e juge les entrées en attente sur les vraies bougies sans erreur ; 0 erreur de page
// Un backup n'entre jamais dans le dépôt.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
if (!A.backup) { console.error('--backup requis'); process.exit(2); }
const ROOT = path.resolve(A.root || '.'), PORT = Number(A.port || 8822);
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
  const cas = async (chaine, CB, evOui) => {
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
    const r = await page.evaluate(({ PAIR, chaine, CB, evOui }) => {
      const out = { mode: S.tradingMode, err: null };
      try {
        Object.keys(S.realCandles || {}).forEach(p => Object.keys(S.realCandles[p] || {}).forEach(tf => { const a = S.realCandles[p][tf]; if (!Array.isArray(a) || !a.length) return; const fm = ({ '5m': 300000, '15m': 900000, '1h': 3600000, '4h': 14400000, '1j': 86400000 })[tf] || 60000, d = Math.floor(Date.now() / fm) * fm - (a[a.length - 1].ts || 0); a.forEach(b => { if (b && b.ts) b.ts += d; }); }));
        Object.keys(S.pairStates).forEach(p => { try { if (S.pairStates[p].price > 0) _rcOutlier(p, S.pairStates[p].price); } catch (e) {} });
        if (!S.realActivePairs) S.realActivePairs = {}; S.realActivePairs[PAIR] = true;
        if (S.realPairCycle) S.realPairCycle[PAIR] = 0;
        if (S.realKillSwitch && S.realKillSwitch[PAIR]) S.realKillSwitch[PAIR].paused = false;
        S.reelBitvavo = Object.assign({}, S.reelBitvavo || {}, { mode: 'bots', lie: true, arme: true, soldes: (S.reelBitvavo && S.reelBitvavo.soldes) || { EUR: 76, USDC: 151.99 }, soldesAt: Date.now(), usdcEur: (S.reelBitvavo && S.reelBitvavo.usdcEur) || 0.9275, t: Date.now() });
        const k = PAIR + '|long';
        out.chaineAvant = !!(S.bdChaine && S.bdChaine.f && S.bdChaine.f.real && Object.keys(S.bdChaine.f.real).length);
        if (chaine) {
          S.bdChaine = S.bdChaine && S.bdChaine.v === 1 ? S.bdChaine : { v: 1, on: 1, seul: 1, depuis: Date.now() };
          window._chaine.calcule(Date.now());   // le registre complet (vide hors de ce qui est posé)
          const now = Date.now();
          S.bdChaine.s.sim[k] = { mode: 'sim', pair: PAIR, sens: 'long', fm: 60, i: 1, h: 2, L: 0.1, acc: false, n: 9, net: 2, netMoyen: 0.22, prouvee: true, env: now - 7200000, depuis: now - 7200000 };
          S.bdChaine.f.paperReal[k] = { mode: 'paperReal', pair: PAIR, sens: 'long', fm: 1440, i: 0, h: 1, L: 0.1, acc: false, n: 7, net: 3, netMoyen: 0.43, prouvee: true, prop: now - 3600000, src: (now - 7200000) + '|60:1:0' };
          S.bdChaine.f.real[k] = { mode: 'real', pair: PAIR, sens: 'long', fm: 5, i: 2, h: 4, L: 0.1, acc: true, LE: 0.1, accA: false, n: 12, net: 2.4, netMoyen: 0.2, prouvee: true, prop: now - 1800000, src: now - 3600000, ver: 1, nouveaux: 30 };
          // la décision des bots de l'EV sur la paire (fraîche : moins de 2 bougies de son pas) : d'accord, ou muette (témoin D)
          const wE = _walletFor('paperReal'); wE.pairStates[PAIR] = wE.pairStates[PAIR] || {}; wE.pairStates[PAIR]._bd = { t: now, C: evOui ? 0.3 : 0.0, n: 3, den: 1, bots: {} };
          out.pourRE = window._chaine.pourRE(PAIR, CB);
        }
        const w = _walletFor('real'), avant = JSON.stringify({ pf: w.portfolio, tr: w.tradingAccount, n: (w.openPositions || []).length, t: w.totalTrades, w: w.winTrades });
        const nE0 = (S.bdChaine && S.bdChaine.e && S.bdChaine.e.real && S.bdChaine.e.real[PAIR] && S.bdChaine.e.real[PAIR].p) ? S.bdChaine.e.real[PAIR].p.length : 0;
        const dc0 = window._dcConsensus;
        const fixe = function (pair, voteOf, comp) { const R = dc0 ? dc0.apply(this, arguments) : null; if (pair !== PAIR) return R; const ps = S.pairStates[pair]; if (ps) { ps._bd = ps._bd || { bots: {} }; ps._bd.C = CB; ps._bd.t = Date.now(); delete ps._bd.repli; } return { C: CB, n: 3, den: 1, top: [], C1: CB, Ch: CB, mode: 'bots', anc: null }; };
        window._dcConsensus = fixe; try { _dcConsensus = fixe; } catch (e) {}
        const log0 = S.chainLog.length; out.appels = [];
        const pr0 = window._chaine.pourRE; window._chaine.pourRE = function (p, c) { const x = pr0.apply(this, arguments); out.appels.push([p, c, !!(x && x.ok)]); return x; };
        out.gates = { pause: typeof _isPairPaused === 'function' ? _isPairPaused(PAIR) : null, manu: typeof _isPairManual === 'function' ? _isPairManual(PAIR) : null, deja: !!(S.openPositions || []).find(p => p.pair === PAIR), n: (S.openPositions || []).length };
        const RB = window._reBots; out.rb = RB ? { pret: RB.pret(), peut: RB.peutOuvrir(PAIR, 'long') } : null;
        resolvePairCycle(PAIR, S.pairStates[PAIR]);
        out.brain0 = (S.brainLog || []).slice(0, 2).map(x => JSON.stringify(x).slice(0, 300));   // le brainLog s'écrit EN TÊTE (unshift)
        window._chaine.pourRE = pr0;
        out.lastAction = S.pairStates[PAIR].lastAction; out.cyc = S.realPairCycle && S.realPairCycle[PAIR]; out.auto = S.botAutoMode; out.run = typeof _isModeRunning === 'function' ? _isModeRunning('real') : null;
        window._dcConsensus = dc0; try { _dcConsensus = dc0; } catch (e) {}
        const np = (window._reBots && typeof window._reBots.enDemande === 'function') ? window._reBots.enDemande(PAIR) : null;
        out.demande = np ? { side: np.side, chaine: np._chaine || null, sig: np._chaineSig || null, cap: np._capCh || null, thH: np._thH || null, thX_min: np._thX ? Math.round((np._thX - Date.now()) / 6000) / 10 : null } : null;
        out.journal = S.chainLog.slice(log0).map(l => (l.icon || '') + ' ' + String(l.desc).slice(0, 220)).slice(-6);
        out.entreesRE = ((S.bdChaine && S.bdChaine.e && S.bdChaine.e.real && S.bdChaine.e.real[PAIR] && S.bdChaine.e.real[PAIR].p) || []).length - nE0;
        out.reIdentique = avant === JSON.stringify({ pf: w.portfolio, tr: w.tradingAccount, n: (w.openPositions || []).length, t: w.totalTrades, w: w.winTrades });
        out.snap = (typeof buildSnapshot === 'function') ? !!(buildSnapshot() || {}).bdChaine : null;
        out.juge = window._chaine.juge(Date.now());
        out.etat = window._chaine.etat() ? window._chaine.etat().entrees : null;
      } catch (e) { out.err = String(e && e.stack || e).slice(0, 400); }
      return out;
    }, { PAIR, chaine, CB: CB === undefined ? 0.2 : CB, evOui: evOui !== false });
    r.perr = perr; await ctx.close(); return r;
  };
  const res = []; const R = (nom, ok, det) => { res.push(!!ok); console.log((ok ? '  OK ' : '  !! ') + nom + (ok ? '' : '  → ' + JSON.stringify(det).slice(0, 900))); };
  try {
    const a = await cas(false);
    if (process.env.DETAIL) console.log(JSON.stringify(a));
    R('A · état réel, aucune stratégie vérifiée : AUCUNE demande d\'achat (point 4)', !a.chaineAvant && !a.demande && !a.err, a);
    R('A · le RE invente : 1 entrée notée (12e) sur la vraie décision LONG', a.entreesRE === 1, a);
    R('A · aucun virtuel dans le RE : portefeuille, trading, positions, trades identiques', a.reIdentique === true, a);
    const b = await cas(true);
    if (process.env.DETAIL) console.log(JSON.stringify(b));
    R('B · chaîne VÉRIFIÉE (accord de l\'EV oui) : pourRE accepte', b.pourRE && b.pourRE.ok === true, b.pourRE);
    R('B · la vraie boucle du RE demande l\'achat LONG, marqué de la stratégie et de ses réglages, tenue 4 bougies de 5 min, perte max de l\'entrée', b.demande && b.demande.side === 'long' && b.demande.chaine === PAIR + '|long' && b.demande.sig === '5:2:1' && b.demande.cap > 0 && b.demande.thH === 4 && b.demande.thX_min > 15 && b.demande.thX_min <= 25.01, b);
    R('B · journal 🎯 « RE · chaîne AA → EV → RE »', (b.journal || []).some(x => /🎯 RE · chaîne AA → EV → RE/.test(x)), b.journal);
    const c = await cas(true, 0.05);
    R('C · TÉMOIN : décision des bots 0,05 < 0,10 de la stratégie → aucune demande', !c.pourRE && !c.demande && !c.err, c);
    const d = await cas(true, 0.2, false);
    R('D · TÉMOIN : l\'EV ne dit pas oui → aucune demande', !d.pourRE && !d.demande && !d.err, d);
    R('E · sauvé (buildSnapshot porte bdChaine), juge sur les vraies bougies sans erreur, 0 erreur de page', a.snap === true && b.snap === true && typeof a.juge === 'number' && !a.perr.length && !b.perr.length && !c.perr.length && !d.perr.length, { a: a.perr, b: b.perr, c: c.perr, d: d.perr, snap: [a.snap, b.snap], juge: a.juge });
  } finally { await browser.close(); srv.close(); }
  const ko = res.filter(x => !x).length; console.log((ko ? '  ❌ ' : '  ✅ ') + (res.length - ko) + '/' + res.length); process.exit(ko ? 1 : 0);
})();
