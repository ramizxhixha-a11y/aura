// banc-re-strategie.js — [GO ORGANISATION · ÉTAPE 4 · 13/12/2026] Rams (S38) : « RE compare avec sa stratégie votée et celles de l'AA et de l'EV, décide, tient le
// cycle choisi jusqu'au bout (sauf perte max), retient l'erreur ou la raison ». Le VRAI js/12d-strategies.js dans une vm, sur des bougies 1 h fabriquées :
//   R1 · une stratégie de l'AA « prête pour le RE » dont chaque trade, REJOUÉ à la politique du RE (tenue H bougies, sortie à la clôture, perte max), gagne au
//        COÛT BITVAVO → choisie (pas, durée, perte max, conviction mini) ; la meilleure l'emporte
//   R2 · TÉMOINS : la même aux bruts AA gagnants (+1 %) mais dont le chemin touche la perte max → aucune (la preuve voit ce que le RE jouerait, pas les sorties
//        de l'AA) ; rejouée +0,4 % au coût 0,5 % → aucune, au coût 0,2 % → choisie ; trades nouveaux perdants → aucune ; celui qui a proposé n'est pas « nouveau »
//   R3 · le RE retient : 📗 / 📕 ; ≥ FIT_MIN_N résultats, net ≤ 0 → erreur retenue, plus choisie
//   R4 · aucune : pas de marché Bitvavo ; SHORT ; pas prête ; perte max inconnue ; registre débranché ; trades sans entrée ; sortie pas encore close
//   R5 · la chaîne vraie : 12b juge (simulé) → 12d note → s.br [t, brut, t0, px, |C|] → rejoué dès la sortie close ; en RE : retient UNE fois, pas de br
//   R6 · au texte : 02, 08 (pas de la stratégie, jamais pour une position SANS stratégie), 10f (sens des BOTS, conviction mini, pas de trade virtuel hors pas,
//        horizon, perte max exacte, libellé)
// La vraie page (état réel du serveur, décision LONG des bots) : rejeu/sonde_re_strategie.js.
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }
const F = 3600000, NOW = Math.floor(Date.now() / F) * F + 600000, NB = 120, T0 = NOW - (NB - 1) * F - 600000;   // 120 bougies de 1 h, la dernière en cours
function bougies(closes, lows) {   // o = h = 100 ; c = closes[i] ; l = min(100, c, lows[i])
  const a = []; for (let i = 0; i < NB; i++) { const c = closes[i] || 100; a.push({ ts: T0 + i * F, o: 100, h: Math.max(100, c), l: Math.min(100, c, lows[i] || 100), c, v: 1 }); }
  return a;
}
function monde(coutRE, mode) {
  const ctx = { console: { log() {}, warn() {} }, Date, Math, Number, Object, Array, JSON, isFinite, String, setInterval: () => 0 };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.S = { tradingMode: mode || 'real', chainLog: [], realCandles: { 'BTC/USDT': {} }, bdStrat: { v: 1, on: 1, m: { sim: {}, paperReal: {}, real: {} } } };
  ctx._coutRePct = pair => (coutRE && pair in coutRE ? coutRE[pair] : null);
  vm.createContext(ctx); vm.runInContext(rd('js/12d-strategies.js'), ctx);
  return ctx;
}
// une stratégie « prête » : n trades entrés à la bougie e = 2 + 8i (1 min après son ouverture), au prix 100, sortie (tenue 3) à la bougie e + 3 = close voulu
function prete(c, mode, cle, o) {
  o = o || {};
  const [pair, pas, sens] = cle.split('|'), n = o.n || 12, nouveaux = o.nouveaux === undefined ? 6 : o.nouveaux, prop = T0 + 500 * F, off = o.off || 0;
  const closes = o.closes || [], lows = o.lows || [], br = [];
  for (let i = 0; i < n; i++) {
    const e = (o.dernier && i === n - 1) ? NB - 4 : 2 + 8 * i + off, x = e + 3, g = o.sortie === undefined ? 1.0 : (Array.isArray(o.sortie) ? o.sortie[i] : o.sortie);
    closes[x] = 100 * (1 + g / 100);
    if (o.chute) lows[e + 1] = 100 * (1 - o.chute / 100);
    const tc = i < n - nouveaux ? T0 + i : (o.propAt === i ? prop : prop + 1 + i);
    br.push(o.sansEntree ? [tc, 1.0] : [tc, o.brut === undefined ? 1.0 : o.brut, T0 + e * F + 60000, 100, o.C === undefined ? 0.05 + 0.01 * i : o.C]);
  }
  c.S.realCandles[pair][pas] = bougies(closes, lows);
  c.S.bdStrat.m[mode][cle] = { pair, pas, sens, n, st: 'gardée', prop, pret: o.pret === false ? 0 : 1, br, dur: 3 * n, nd: n, cap: (o.cap === undefined ? 4.2 : o.cap) * n, nc: n };
  return { closes, lows };
}
console.log('▶ banc-re-strategie — le RE choisit une stratégie prouvée À SA POLITIQUE au coût Bitvavo, la tient jusqu\'au bout sauf perte max, retient l\'erreur');
T('R1 · BTC 1 h LONG de l\'AA : 12 trades rejoués (tenue 3 h) +1 %, coût Bitvavo 0,5 % → choisie : net +0,5 %, 6 nouveaux, 3 h, perte max 4,2 %, conviction mini 0,05 ; la meilleure l\'emporte', () => {
  const c = monde({ 'BTC/USDT': 0.5 });
  const k = prete(c, 'sim', 'BTC/USDT|1h|long', {});
  const r = c._strat.pourRE('BTC/USDT', 'long');
  assert.ok(r, 'choisie'); assert.strictEqual(r.src, 'sim:BTC/USDT|1h|long'); assert.strictEqual(r.netRE, 0.5); assert.strictEqual(r.n, 12); assert.strictEqual(r.nouveaux, 6);
  assert.strictEqual(r.duree, 3); assert.strictEqual(r.dureeMs, 3 * F); assert.strictEqual(r.perteMax, 4.2); assert.strictEqual(r.pas, '1h'); assert.strictEqual(r.cMin, 0.05);
  assert.ok(c.S.bdStrat.m.sim['BTC/USDT|1h|long'].br.every(x => x[5] === 1 && x[6] === 0 && x[7] === 3), 'rejeu gardé sur chaque trade : rendement, pire excursion, durée');
  // la meilleure : une stratégie EV sur les mêmes bougies, sorties +1,5 % (entrées décalées de 4 bougies)
  const d = monde({ 'BTC/USDT': 0.5 });
  const a = prete(d, 'sim', 'BTC/USDT|1h|long', {});
  prete(d, 'paperReal', 'BTC/USDT|1h|long', { off: 4, sortie: 1.5, closes: a.closes, lows: a.lows });
  const q = d._strat.pourRE('BTC/USDT', 'long');
  assert.ok(q && q.src === 'paperReal:BTC/USDT|1h|long' && q.netRE === 1, JSON.stringify(q));
});
T('R2 · TÉMOINS : bruts AA +1 % mais le chemin touche la perte max → aucune ; rejouée +0,4 % : coût 0,5 % → aucune, 0,2 % → choisie ; nouveaux perdants → aucune ; le trade qui a proposé n\'est pas nouveau', () => {
  const c = monde({ 'BTC/USDT': 0.5 }); prete(c, 'sim', 'BTC/USDT|1h|long', { chute: 5 });
  assert.strictEqual(c._strat.pourRE('BTC/USDT', 'long'), null, 'sorties de l\'AA gagnantes, politique du RE perdante');
  assert.ok(c.S.bdStrat.m.sim['BTC/USDT|1h|long'].br.every(x => x[5] === 1 && x[6] === 5), 'sortie +1 % mais pire excursion 5 % ≥ perte max 4,2 % → compté −4,2 %');
  const d = monde({ 'BTC/USDT': 0.5 }); prete(d, 'sim', 'BTC/USDT|1h|long', { sortie: 0.4 }); assert.strictEqual(d._strat.pourRE('BTC/USDT', 'long'), null);
  const e = monde({ 'BTC/USDT': 0.2 }); prete(e, 'sim', 'BTC/USDT|1h|long', { sortie: 0.4 }); assert.ok(e._strat.pourRE('BTC/USDT', 'long'), 'au coût 0,2 % : prouvée');
  const f = monde({ 'BTC/USDT': 0.2 }); prete(f, 'sim', 'BTC/USDT|1h|long', { sortie: [1, 1, 1, 1, 1, 1, -2, -2, -2, 1, 1, 1] });
  assert.strictEqual(f._strat.pourRE('BTC/USDT', 'long'), null, 'ses trades nouveaux (−2, −2, −2, +1, +1, +1) ne la prouvent pas');
  const g = monde({ 'BTC/USDT': 0.5 }); prete(g, 'sim', 'BTC/USDT|1h|long', { n: 13, nouveaux: 7, propAt: 6 });
  const r = g._strat.pourRE('BTC/USDT', 'long'); assert.ok(r && r.n === 13 && r.nouveaux === 6, 'fermé à l\'instant de la proposition : pas compté nouveau — ' + JSON.stringify(r));
});
T('R3 · le RE retient : 📗 au gain, 📕 à la perte ; 5 résultats nets ≤ 0 → « erreur retenue », plus choisie', () => {
  const c = monde({ 'BTC/USDT': 0.5 }); prete(c, 'sim', 'BTC/USDT|1h|long', {});
  const pos = { pair: 'BTC/USDT', side: 'long', _strat: 'sim:BTC/USDT|1h|long', _ruleExit: { kind: 'horizon_appris' } };
  c._strat.retient(pos, 0.7);
  assert.ok(c.S.chainLog.some(l => l.icon === '📗' && /RE · stratégie AA BTC\/USDT 1 h LONG · \+0\.70 % net réel \(tenue jusqu'au bout\)/.test(l.desc)), JSON.stringify(c.S.chainLog));
  [-0.9, -0.9, -0.9, -0.9].forEach(x => c._strat.retient(Object.assign({}, pos, { _ruleExit: null, _thX: Date.now() + 3600000 }), x));
  const s = c.S.bdStrat.m.sim['BTC/USDT|1h|long'];
  assert.strictEqual(s.re.n, 5); assert.ok(Math.abs(s.re.net + 2.9) < 1e-9);
  assert.ok(c.S.chainLog.some(l => l.icon === '📕' && /avant le terme : perte max ou sortie forcée/.test(l.desc) && /erreur retenue : le RE ne la choisit plus/.test(l.desc)));
  assert.strictEqual(c._strat.pourRE('BTC/USDT', 'long'), null);
});
T('R4 · aucune : pas de marché Bitvavo ; SHORT ; pas prête ; perte max inconnue ; registre débranché ; trades sans entrée ; sortie pas encore close', () => {
  const a = monde({}); prete(a, 'sim', 'BTC/USDT|1h|long', {}); assert.strictEqual(a._strat.pourRE('BTC/USDT', 'long'), null);
  const b = monde({ 'BTC/USDT': 0.5 }); prete(b, 'sim', 'BTC/USDT|1h|short', {}); assert.strictEqual(b._strat.pourRE('BTC/USDT', 'long'), null);
  const c = monde({ 'BTC/USDT': 0.5 }); prete(c, 'sim', 'BTC/USDT|1h|long', { pret: false }); assert.strictEqual(c._strat.pourRE('BTC/USDT', 'long'), null);
  const d = monde({ 'BTC/USDT': 0.5 }); prete(d, 'sim', 'BTC/USDT|1h|long', { cap: 0 }); d.S.bdStrat.m.sim['BTC/USDT|1h|long'].nc = 0; assert.strictEqual(d._strat.pourRE('BTC/USDT', 'long'), null);
  const e = monde({ 'BTC/USDT': 0.5 }); prete(e, 'sim', 'BTC/USDT|1h|long', {}); e.S.bdStrat.on = 0; assert.strictEqual(e._strat.pourRE('BTC/USDT', 'long'), null);
  const g = monde({ 'BTC/USDT': 0.5 }); prete(g, 'sim', 'BTC/USDT|1h|long', { sansEntree: true }); assert.strictEqual(g._strat.pourRE('BTC/USDT', 'long'), null, 'bruts d\'avant (sans entrée) : jamais rejoués');
  const h = monde({ 'BTC/USDT': 0.5 }); prete(h, 'sim', 'BTC/USDT|1h|long', { dernier: true });   // la sortie du 12e trade est la bougie EN COURS
  const s = h.S.bdStrat.m.sim['BTC/USDT|1h|long'];
  assert.strictEqual(h._strat.pourRE('BTC/USDT', 'long').n, 11, 'le 12e attend sa bougie de sortie');
  assert.ok(s.br[11][5] === undefined || s.br[11][5] === null, 'en attente, pas jugé');
});
T('R5 · la chaîne vraie : 12b juge → 12d note → s.br [t, brut, t0, px, |C|] → rejoué dès la sortie close ; en RE : retient UNE fois, pas de br', () => {
  const c = monde({ 'BTC/USDT': 0.15 }, 'sim');
  c._bdJuge = function (pos, usd, pct) { return { net: c.S.tradingMode === 'real' ? pct : pct - 0.1 }; };
  vm.runInContext(rd('js/12d-strategies.js'), c);   // 12d enveloppe le juge de 12b
  const t0 = Date.now() - 2 * F + 60000, xe = Math.floor((t0 + 2 * F) / F) * F, ser = [];   // tenue 2 bougies ; série jusqu'à la bougie APRÈS la sortie
  for (let ts = Math.floor(t0 / F) * F - 40 * F; ts <= xe + F; ts += F) { const cl = ts === xe ? 101 : 100; ser.push({ ts, o: 100, h: Math.max(100, cl), l: 100, c: cl, v: 1 }); }
  c.S.realCandles['BTC/USDT']['1h'] = ser;
  const pos = { pair: 'BTC/USDT', side: 'long', openedAt: t0, entryPrice: 100, _slPct0: 1, _tf: '1h', _bd: { b: { b1: { o: 1, W: 1 } }, d: 1, C: 0.12, pas: '1h' } };
  c._bdJuge(pos, 1, 0.8);
  const s = c.S.bdStrat.m.sim['BTC/USDT|1h|long'];
  assert.ok(s && s.br.length === 1, 'un trade noté');
  const x = s.br[0]; assert.ok(x[1] === 0.8 && x[2] === pos.openedAt && x[3] === 100 && x[4] === 0.12, JSON.stringify(x));
  assert.ok(x[5] === 1 && x[6] === 0 && x[7] === 2, 'rejoué à la politique du RE (tenue 2 bougies) : sortie +1 %, pire excursion 0 — ' + JSON.stringify(x));
  const r = monde({ 'BTC/USDT': 0.15 }, 'real');
  r._bdJuge = function (pos, usd, pct) { return { net: pct }; };
  vm.runInContext(rd('js/12d-strategies.js'), r);
  r.S.bdStrat.m.sim['BTC/USDT|1h|long'] = JSON.parse(JSON.stringify(s));
  r._bdJuge(Object.assign({}, pos, { _strat: 'sim:BTC/USDT|1h|long', _thX: 1, _ruleExit: { kind: 'horizon_appris' } }), 1, -0.4);
  const sr = r.S.bdStrat.m.sim['BTC/USDT|1h|long'];
  assert.ok(sr.re && sr.re.n === 1 && sr.re.net === -0.4 && sr.br.length === 1, JSON.stringify(sr.re));
  assert.strictEqual(r.S.chainLog.filter(l => l.icon === '📕').length, 1, 'retient une fois');
  assert.ok(!(r.S.bdStrat.m.real['BTC/USDT|1h|long'] || {}).br, 'aucun brut du RE dans la preuve');
});
T('R7 · TÉMOIN durée : prouvée tenue 2 h (+1,5 %) ; la durée moyenne passe à 3 h (−1,5 % à la sortie) → rejouée à 3 h : aucune ; bougies parties : ses trades ne comptent plus (jamais une preuve faite à une autre durée)', () => {
  const mk = () => { const c = monde({ 'BTC/USDT': 0.5 }); prete(c, 'sim', 'BTC/USDT|1h|long', { sortie: -1.5 });
    const s = c.S.bdStrat.m.sim['BTC/USDT|1h|long'], arr = c.S.realCandles['BTC/USDT']['1h'];
    for (let i = 0; i < 12; i++) { const b = arr[2 + 8 * i + 2]; b.c = 101.5; b.h = 101.5; }
    s.dur = 2 * s.nd; return c; };
  const a = mk(), ra = a._strat.pourRE('BTC/USDT', 'long');
  assert.ok(ra && ra.duree === 2 && ra.netRE === 1, 'tenue 2 h : prouvée — ' + JSON.stringify(ra));
  const s = a.S.bdStrat.m.sim['BTC/USDT|1h|long']; s.dur = 3 * s.nd;
  assert.strictEqual(a._strat.pourRE('BTC/USDT', 'long'), null, 'rejouée à 3 h : −1,5 % − 0,5 %');
  assert.ok(s.br.every(x => x[7] === 3 && x[5] === -1.5), JSON.stringify(s.br[0]));
  const b = mk(); b._strat.pourRE('BTC/USDT', 'long'); const t = b.S.bdStrat.m.sim['BTC/USDT|1h|long']; t.dur = 3 * t.nd;
  b.S.realCandles['BTC/USDT']['1h'] = [];
  assert.strictEqual(b._strat.pourRE('BTC/USDT', 'long'), null, 'bougies parties : le rejeu à 2 h ne prouve pas 3 h');
});
T('R6 · au texte : 02, 08, 10f — sens des bots, conviction mini, pas de trade virtuel hors pas du RE, horizon, perte max exacte ; sans stratégie : rien ne change', () => {
  assert.ok(rd('js/02-state-init.js').includes("if (S.tradingMode === 'real') return (typeof window !== 'undefined' && window._reStratCtx) || S.realTimeframe || '15m';"));
  const h = rd('js/08-learning-history-render.js');
  assert.ok(h.includes("if (_op || _dm) _stP = (_op && _op._stratPas) || (!_op && _dm && _dm._stratPas) || null;"), 'une position ou une demande SANS stratégie garde le pas du RE');
  assert.ok(h.includes("const _st = window._strat.pourRE(pair, 'long');") && h.includes("const tf = _stP || S.realTimeframe || '15m';"));
  assert.ok(h.includes("if (_stP) { const _c0 = window._reStratCtx; window._reStratCtx = _stP; try { return _resolvePairCycleCore(pair, ps); } finally { window._reStratCtx = _c0; } }"));
  const f = rd('js/10f-resolveur-cycle.js');
  assert.ok(f.includes("_dcR.mode === 'bots' && Number(_dcR.C) > 0 && finalSignalWithMem > 0"), 'le sens est celui des bots, pas de la mémoire');
  assert.ok(f.includes("Math.abs(Number(_dcR.C)) >= Number(_reStrat.cMin || 0));") && f.includes("const _voieBots = _ecoleBots || _reStratOK;"));
  assert.ok(f.includes("if (typeof _thNote === 'function' && !_horsPasRE) {"), 'pas de trade virtuel du RE au pas d\'une stratégie');
  assert.ok(f.includes("if (!_reSolid && !_reStratOK) {"), 'les bases solides cèdent seulement à la stratégie prouvée');
  assert.ok(f.includes("np._strat = _reStrat.src; np._stratPas = _reStrat.pas; np._thH = _hS; np._thX = Math.floor((_t0s + _reStrat.dureeMs) / _fS) * _fS + _fS;"));
  assert.ok(f.includes("if (pos._strat && Number(pos._slPct0) > 0) slPct = Number(pos._slPct0);") && f.includes("var cap = Math.min(3 * _kc, Math.max(1.5 * _kc, 2 * slPct));"), 'perte max = 2 × stop, mesurée sur le prix payé');
  assert.ok(f.includes("if(canBotClose && !botPos._thX && minHoldMet") && f.includes("if (pos._thX) {\n        if (Date.now() < pos._thX) return;"), 'horizon : aucune autre sortie avant');
});
console.log((fail ? '  ❌ ' : '  ✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
