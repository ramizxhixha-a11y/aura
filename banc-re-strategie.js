// banc-re-strategie.js — [GO ORGANISATION · ÉTAPE 4 · 13/12/2026] Rams (S38) : « RE compare avec sa stratégie votée et celles de l'AA et de l'EV, décide, tient le
// cycle choisi jusqu'au bout (sauf perte max), retient l'erreur ou la raison ». Le VRAI js/12d-strategies.js dans une vm :
//   R1 · une stratégie de l'AA « prête pour le RE », prouvée AU COÛT BITVAVO (sur ses derniers trades et ses trades nouveaux) → choisie, avec son pas,
//        sa durée tenue (bougies → ms) et sa perte max ; la meilleure (net moyen au coût Bitvavo) l'emporte
//   R2 · TÉMOIN : la même, gagnante au coût de l'app mais PAS au coût Bitvavo de la paire → aucune (la garde de l'argent réel voit la différence)
//   R3 · le RE retient : chaque résultat sur la stratégie est rangé sur elle et dit (📗 / 📕) ; ≥ FIT_MIN_N résultats, net ≤ 0 → erreur retenue, plus choisie
//   R4 · pas de marché Bitvavo, stratégie SHORT (au comptant), proposée mais pas prête, durée ou perte max inconnue, registre débranché → aucune
//   R5 · au texte : 02 rend le pas choisi au RE ; 08 fait décider la paire sur ce pas et l'y garde tant qu'une position l'utilise ; 10f : preuve de la
//        stratégie au lieu du seuil appris et des bases solides, horizon = sa durée, stop = sa perte max ; sans stratégie : rien ne change
// La vraie page (état réel du serveur, décision LONG des bots) : rejeu/sonde_re_strategie.js.
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }
function monde(coutRE) {
  const ctx = { console: { log() {}, warn() {} }, Date, Math, Number, Object, Array, JSON, isFinite, String, setInterval: () => 0 };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.S = { tradingMode: 'real', chainLog: [], bdStrat: { v: 1, on: 1, m: { sim: {}, paperReal: {}, real: {} } } };
  ctx._coutRePct = pair => (coutRE && pair in coutRE ? coutRE[pair] : null);
  vm.createContext(ctx); vm.runInContext(rd('js/12d-strategies.js'), ctx);
  return ctx;
}
// une stratégie « prête pour le RE » (étape 3) : bruts des trades, dont `nouveaux` après la proposition
function prete(c, mode, cle, o) {
  const [pair, pas, sens] = cle.split('|'), t0 = 1000, prop = 5000;
  const br = []; for (let i = 0; i < (o.n || 12); i++) br.push([i < (o.n || 12) - (o.nouveaux || 6) ? t0 + i : prop + i, o.brut === undefined ? 1.0 : (Array.isArray(o.brut) ? o.brut[i] : o.brut)]);
  c.S.bdStrat.m[mode][cle] = { pair, pas, sens, n: br.length, st: 'gardée', prop: o.pret === false ? prop : prop, pret: o.pret === false ? 0 : 1, br,
    dur: o.dur === undefined ? 3 * br.length : o.dur, nd: br.length, cap: o.cap === undefined ? 4.2 * br.length : o.cap, nc: br.length };
}
console.log('▶ banc-re-strategie — le RE choisit une stratégie prouvée au coût Bitvavo, la tient jusqu\'au bout sauf perte max, retient l\'erreur');
T('R1 · BTC 1 h LONG de l\'AA, brut +1 %, coût Bitvavo 0,5 % → choisie : net +0,5 %, 12 trades (6 nouveaux), tenue 3 bougies = 3 h, perte max 4,2 % ; la meilleure l\'emporte', () => {
  const c = monde({ 'BTC/USDT': 0.5 });
  prete(c, 'sim', 'BTC/USDT|1h|long', {});
  prete(c, 'paperReal', 'BTC/USDT|1j|long', { brut: 0.8 });
  const r = c._strat.pourRE('BTC/USDT', 'long');
  assert.ok(r, 'choisie'); assert.strictEqual(r.src, 'sim:BTC/USDT|1h|long'); assert.strictEqual(r.netRE, 0.5); assert.strictEqual(r.n, 12); assert.strictEqual(r.nouveaux, 6);
  assert.strictEqual(r.duree, 3); assert.strictEqual(r.dureeMs, 3 * 3600000); assert.strictEqual(r.perteMax, 4.2); assert.strictEqual(r.pas, '1h');
});
T('R2 · TÉMOIN : brut +0,4 % (gagnant au coût de l\'app 0,3 %) mais coût Bitvavo 0,5 % → aucune ; au coût 0,2 % → choisie', () => {
  const c = monde({ 'BTC/USDT': 0.5 }); prete(c, 'sim', 'BTC/USDT|1h|long', { brut: 0.4 });
  assert.strictEqual(c._strat.pourRE('BTC/USDT', 'long'), null);
  const d = monde({ 'BTC/USDT': 0.2 }); prete(d, 'sim', 'BTC/USDT|1h|long', { brut: 0.4 });
  assert.ok(d._strat.pourRE('BTC/USDT', 'long'), 'au coût 0,2 % : prouvée');
  const e = monde({ 'BTC/USDT': 0.2 }); prete(e, 'sim', 'BTC/USDT|1h|long', { brut: [1, 1, 1, 1, 1, 1, -2, -2, -2, 1, 1, 1] });
  assert.strictEqual(e._strat.pourRE('BTC/USDT', 'long'), null, 'ses trades nouveaux (−2, −2, −2, +1, +1, +1) ne la prouvent pas');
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
T('R4 · aucune : pas de marché Bitvavo ; SHORT ; proposée pas prête ; durée ou perte max inconnue ; registre débranché', () => {
  const a = monde({}); prete(a, 'sim', 'BTC/USDT|1h|long', {}); assert.strictEqual(a._strat.pourRE('BTC/USDT', 'long'), null);
  const b = monde({ 'BTC/USDT': 0.5 }); prete(b, 'sim', 'BTC/USDT|1h|short', {}); assert.strictEqual(b._strat.pourRE('BTC/USDT', 'long'), null);
  const c = monde({ 'BTC/USDT': 0.5 }); prete(c, 'sim', 'BTC/USDT|1h|long', { pret: false }); assert.strictEqual(c._strat.pourRE('BTC/USDT', 'long'), null);
  const d = monde({ 'BTC/USDT': 0.5 }); prete(d, 'sim', 'BTC/USDT|1h|long', { cap: 0 }); d.S.bdStrat.m.sim['BTC/USDT|1h|long'].nc = 0; assert.strictEqual(d._strat.pourRE('BTC/USDT', 'long'), null);
  const e = monde({ 'BTC/USDT': 0.5 }); prete(e, 'sim', 'BTC/USDT|1h|long', {}); e.S.bdStrat.on = 0; assert.strictEqual(e._strat.pourRE('BTC/USDT', 'long'), null);
});
T('R5 · au texte : 02, 08, 10f (preuve de la stratégie, horizon, perte max) ; EV / AA et RE sans stratégie inchangés', () => {
  assert.ok(rd('js/02-state-init.js').includes("if (S.tradingMode === 'real') return (typeof window !== 'undefined' && window._reStratCtx) || S.realTimeframe || '15m';"));
  const h = rd('js/08-learning-history-render.js');
  assert.ok(h.includes("const _op = (S.openPositions || []).find(p => p && p.pair === pair && p._stratPas);") && h.includes("const _st = window._strat.pourRE(pair, 'long');") && h.includes("const tf = _stP || S.realTimeframe || '15m';"));
  assert.ok(h.includes("if (_stP) { const _c0 = window._reStratCtx; window._reStratCtx = _stP; try { return _resolvePairCycleCore(pair, ps); } finally { window._reStratCtx = _c0; } }"));
  const f = rd('js/10f-resolveur-cycle.js');
  assert.ok(f.includes("const _reStratOK = !!(_reStrat && _reStrat.pas === window._reStratCtx && _reStrat.sens === 'long');") && f.includes("const _voieBots = _ecoleBots || _reStratOK;"));
  assert.ok(f.includes("if (!_reSolid && !_reStratOK) {"), 'les bases solides cèdent seulement à la stratégie prouvée');
  assert.ok(f.includes("np._strat = _reStrat.src; np._stratPas = _reStrat.pas; np._thH = _hS; np._thX = Math.floor((_t0s + _reStrat.dureeMs) / _fS) * _fS + _fS;") && f.includes("np.sl = ps.price * (1 - _slS / 100); np._slPct0 = _slS;"));
  assert.ok(f.includes("if(canBotClose && !botPos._thX && minHoldMet") && f.includes("var cap = Math.min(3 * _kc, Math.max(1.5 * _kc, 2 * slPct));"), 'horizon : pas de sortie du cycle ; perte max = 2 × stop');
});
console.log((fail ? '  ❌ ' : '  ✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
