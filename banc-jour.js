// banc-jour.js — [GO JOUR · 06/12/2026] l'EV décide sur la bougie du jour et tient plusieurs jours. VRAI texte de js/18d-jour.js, 10f, 10g, 07,
// 10e6, 10i, 10c et de la page, en vm (le dépôt lu par BANC_ROOT : rejeu/mutations_jour.py y pose ses mutations).
//   J1  échelle mesurée (18d) : 15 min 1 · 1 h 2,10 · 4 h 4,37 · 1 j 11,99 ; 5 min / inconnu → 1 ; temps 1 j = 96 ; pas du mode traité
//   J2  migration unique : EV 15m → 1j par setPaperRealTimeframe (horloge EV remise à zéro), RE intact, marque + ancien pas, UNE ligne au journal ;
//       une fois marquée, un pas choisi ensuite reste ; sauvegarde d'avant (sans marque) → remigrée ; déjà 1j → marque seule ; minuteur : _stateReady
//   J3  10f, VRAI texte des formules : à 15 min (k = 1) exactement celles d'avant ; à k, nouvelles = k × anciennes(volCV / k) (TP, SL à
//       l'ouverture, TP / SL du cycle, trade virtuel, perte max du trade virtuel, gain visé de la porte des frais) ; témoin : à 1 j ≠ avant
//   J4  10f _lossCapSweep (vrai) : EV 1 j, stop à −7 % → plafond 14 % : −10 % tenue, −15 % fermée ; témoin sans 18d (k = 1) : −10 % fermée ;
//       RE à 15 min dans le même balayage : plafond 1,5–3 % comme avant
//   J5  10f _botExitSweep repli (vrai) : position du jour sans niveaux, −8 % tenue (SL 9,44 %) ; témoin 15 min : la même fermée
//   J6  10g porte EV (vraie) : 1 j — bougie close sans _r → REST redemandé, pas de cycle ; _r mais projection d'avant → refaite, pas de cycle ;
//       _r et projection à jour → cycle ; mouvement 10 % permis (× k) ; série trouée → REST ; 15 min et 1 h : ni _r exigé ni projection, 3,5 % refusé à 15 min
//   J7  07 (vrai texte) : anti-zombie 30 min × T et ±0,3 % × k, bascule du consensus −0,2 % × k, du pas de la position ; 15 min comme avant
//   J8  10e6 _expectedGainPct : sans k = avant ; avec k = k × avant(volCV / k) ; _costGateForOpen lit le pas du mode
//   J9  10i chemins : jalons × 96 et gains × 11,99 pour une position du jour ; position d'avant (chemin sans pas) → 15 min ; témoin 15 min
//   J10 10i règles : apprises sur les trades du pas actuel (t.tf), portent leur pas (hors 15 min), ne s'appliquent qu'au même pas, grille × k / × T ;
//       à 15 min : objet et décision d'avant (pas de champ tf)
//   J11 10c : le trade porte le pas de l'EV hors 15 min ; à 15 min, rien de nouveau
//   J12 page : 18d chargé après 18c et avant 19b, au jeton de la page (banc-fixtures/jeton.js)
//   J13 places prises : la paire qui tient une position se gère (garde réelle de 10f), les autres notent seulement
//   J15 RE à 5 min : pas sans échelle → clé 15 min, aucun pas posé, règles d'avant appliquées (relecture du 06/12)
//   J16 10i _capEval : emplacements appris sur le pas actuel ; la migration recalcule emplacements et règles (relecture du 06/12)
//   J14 03 _thNote / _vjNote : perte max du trade virtuel et du bilan des voix bornée × k du pas noté (avant : rebornée à 1,5–3 %)
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const M18D = rd('js/18d-jour.js'), F10 = rd('js/10f-resolveur-cycle.js'), F10G = rd('js/10g-resolveur-ev-csv.js');
const F10E6 = rd('js/10e6-frais-slippage.js'), F10I = rd('js/10i-intel-bus.js'), F10C = rd('js/10c-profil-ab-contexte.js'), HTML = rd('AURA8_v118.html');
let pass = 0, fail = 0;
function T(n, fn) { try { fn(); pass++; console.log('  ✓ ' + n); } catch (e) { fail++; console.log('  ✗ ' + n + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 3).join('\n      ')); } }
const near = (a, b, m) => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), (m || '') + ' : ' + a + ' ≠ ' + b);
function base(extra) {
  const c = Object.assign({ window: {}, console, Math, Date, JSON, Number, isFinite, Object, Array, String, Infinity, NaN, RegExp, Error,
    setInterval: () => 0, clearInterval() {}, setTimeout: () => 0, performance: { now: () => 0 },
    document: { getElementById: () => null, addEventListener() {}, readyState: 'complete' }, nowStr: () => '12:00:00', rndHash: () => 'h' }, extra || {});
  c.window = c; vm.createContext(c); return c;
}
// le pas du mode traité, comme 02 _getActiveRealTimeframe
const ACTIVE_TF = "function _getActiveRealTimeframe(){ if (S.tradingMode === 'real') return S.realTimeframe || '15m'; if (S.tradingMode === 'paperReal') return S.paperRealTimeframe || '15m'; return '15m'; }";
function avec18d(c) { vm.runInContext(ACTIVE_TF, c); vm.runInContext(M18D, c); return c; }

// ── J1 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J1 échelle mesurée et pas du mode traité', () => {
  const c = avec18d(base({ S: { tradingMode: 'paperReal', paperRealTimeframe: '1j', realTimeframe: '15m' } }));
  assert.strictEqual(c._tfScale('15m'), 1); assert.strictEqual(c._tfScale('1h'), 2.10); assert.strictEqual(c._tfScale('4h'), 4.37); assert.strictEqual(c._tfScale('1j'), 11.99);
  assert.strictEqual(c._tfScale('5m'), 1, '5 min non mesuré : comme avant'); assert.strictEqual(c._tfScale('3j'), 1); assert.strictEqual(c._tfScale(undefined), 1);
  assert.strictEqual(c._tfTime('1j'), 96); assert.strictEqual(c._tfTime('15m'), 1); assert.strictEqual(c._tfTime('5m'), 1);
  assert.strictEqual(c._modeTf(), '1j'); assert.strictEqual(c._modeTfScale(), 11.99);
  c.S.tradingMode = 'real'; assert.strictEqual(c._modeTfScale(), 1, 'RE à 15 min');
  c.S.tradingMode = 'sim'; assert.strictEqual(c._modeTfScale(), 1, 'AA : 15 min');
});

// ── J2 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function ctxMig(S) {
  const timers = [];
  const c = base({ S, setInterval: (fn) => { timers.push(fn); return timers.length; }, clearInterval() {} });
  // VRAI setPaperRealTimeframe de 02 (texte), _walletFor témoin
  const S02 = rd('js/02-state-init.js'), i = S02.indexOf('function setPaperRealTimeframe(tf) {'), j = S02.indexOf('window.setPaperRealTimeframe = setPaperRealTimeframe;');
  assert.ok(i > 0 && j > i, 'setPaperRealTimeframe introuvable');
  vm.runInContext("function _walletFor(m){ return S.walletStore[m]; }\n" + S02.slice(i, j), c);
  avec18d(c); c.__timers = timers; return c;
}
T('J2 migration unique : EV → 1j, RE intact, marque, une ligne ; un pas choisi ensuite reste ; sauvegarde d\'avant remigrée', () => {
  const S = { tradingMode: 'paperReal', paperRealTimeframe: '15m', realTimeframe: '15m', paperRealConfig: { maxConcurrentPos: 3 }, chainLog: [],
    walletStore: { paperReal: { realPairCycle: { 'BTC/USDT': 5 } }, real: { realPairCycle: { 'BTC/USDT': 7 } } } };
  const c = ctxMig(S);
  assert.strictEqual(S.paperRealTimeframe, '15m', 'rien avant que l\'état soit prêt');
  c.__timers.forEach(f => f()); assert.strictEqual(S.paperRealTimeframe, '15m', 'minuteur : attend _stateReady');
  c._stateReady = true; c.__timers[0]();
  assert.strictEqual(S.paperRealTimeframe, '1j'); assert.strictEqual(S.realTimeframe, '15m', 'RE inchangé');
  assert.strictEqual(Object.keys(S.walletStore.paperReal.realPairCycle).length, 0, 'horloge EV remise à zéro (02)'); assert.deepStrictEqual(S.walletStore.real.realPairCycle, { 'BTC/USDT': 7 });
  assert.strictEqual(S.paperRealConfig.jour, '20261206'); assert.strictEqual(S.paperRealConfig.jourAvant, '15m'); assert.strictEqual(S.paperRealConfig.maxConcurrentPos, 3);
  assert.strictEqual(S.chainLog.filter(l => l.icon === '📅').length, 1); assert.ok(/avant : 15m/.test(S.chainLog[0].desc) && /RE inchangé/.test(S.chainLog[0].desc));
  assert.strictEqual(c._jour.migrer(), false); assert.strictEqual(S.chainLog.length, 1, 'une seule fois');
  S.paperRealTimeframe = '15m'; c.__timers[1](); assert.strictEqual(S.paperRealTimeframe, '15m', 'un pas choisi ensuite reste');
  delete S.paperRealConfig.jour; c.__timers[1](); assert.strictEqual(S.paperRealTimeframe, '1j', 'sauvegarde d\'avant (sans marque) : remigrée');
  const S3 = { tradingMode: 'paperReal', paperRealTimeframe: '15m', realTimeframe: '5m', paperRealConfig: {}, chainLog: [], walletStore: { paperReal: { realPairCycle: {} } } };
  const c3 = ctxMig(S3); c3._auraCerveau = { ecran: () => true };
  assert.strictEqual(c3._jour.migrer(), false); assert.strictEqual(S3.paperRealTimeframe, '15m', 'écran (go télécommande) : pas de migration ici, la synchro apporte celle du serveur'); assert.strictEqual(S3.paperRealConfig.jour, undefined);
  const S2 = { tradingMode: 'paperReal', paperRealTimeframe: '1j', realTimeframe: '15m', chainLog: [], walletStore: { paperReal: { realPairCycle: { X: 1 } } } };
  const c2 = ctxMig(S2); assert.strictEqual(c2._jour.migrer(), true);
  assert.strictEqual(S2.paperRealConfig.jour, '20261206'); assert.strictEqual(S2.chainLog.length, 0); assert.strictEqual(S2.walletStore.paperReal.realPairCycle.X, 1, 'déjà 1j : rien remis à zéro');
});

// ── J3 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function stmt(src, debut) { const i = src.indexOf(debut); assert.ok(i >= 0, 'introuvable : ' + debut); const j = src.indexOf(';', i); return src.slice(i, j + 1); }
const K_DECL = stmt(F10, 'const _k = ');
const OLD = {
  tpE: (c, v) => Math.max(0.6, c * 3.2 * (1 + v * 9)),
  slE: (c, v) => Math.max(0.45, Math.min((v * 100) * 1.4, OLD.tpE(c, v) / 1.4)),
  tp: (c, v) => Math.max(1.2, c * 4.5 * (1 + v * 8)),
  sl: (c, v) => Math.max(0.6, OLD.tp(c, v) * 0.35),
  cap: (sl) => Math.min(3, Math.max(1.5, 2 * sl)),
  vf: (v) => v > 0.05 ? 0.85 : v < 0.008 ? 1.10 : 1.0,
};
function f10(k, conv, volCV) {
  const c = base({ effectiveConviction: conv, conviction: conv, volCV, volCV0: volCV, _thTbC: 0, _slNoise: (volCV * 100) * 1.4 });   // [GO SÉANCES LECTURE · 16/12/2026] volFilter lit le bruit brut volCV0 (sans séance : = volCV)
  if (k !== null) c._modeTfScale = () => k;
  vm.runInContext(K_DECL.replace('const ', 'var '), c);
  const get = (d) => vm.runInContext(stmt(F10, d).replace(/^const /, 'var ').replace(/^(\w+)\s*=/, 'var $1 ='), c);
  ['const tpPctE=', 'const slPctE', 'const tpPct=', 'const slPct=', 'const _thTp =', 'const _thSl =', 'const _thTpC =', 'const _thSlC =', 'const _tpGuess =', 'const _tpFrac', 'const volFilter ='].forEach(get);
  vm.runInContext(stmt(F10, 'const _thCapD =').replace(/^const /, 'var '), c);
  const call = stmt(F10, '_thNote(pair, finalSignalWithMem,');
  const args = call.slice(call.indexOf('finalSignalWithMem,') + 'finalSignalWithMem,'.length, call.lastIndexOf(')'));
  c.__caps = vm.runInContext('[' + args + ']', c);
  return c;
}
T('J3 10f : 15 min = formules d\'avant ; k : k × avant(volCV / k) ; témoin : 1 j ≠ avant', () => {
  let vuDiff = 0;
  for (const conv of [0.05, 0.3, 0.55, 0.9]) for (const v of [0.002, 0.01, 0.05, 0.12]) {
    for (const k of [null, 1]) {
      const c = f10(k, conv, v);
      assert.strictEqual(c.tpPctE, OLD.tpE(conv, v)); assert.strictEqual(c.slPctE, OLD.slE(conv, v));
      assert.strictEqual(c.tpPct, OLD.tp(conv, v)); assert.strictEqual(c.slPct, OLD.sl(conv, v));
      assert.strictEqual(c._thTp, OLD.tpE(conv, v)); assert.strictEqual(c._thSl, OLD.slE(conv, v));
      assert.strictEqual(c._tpGuess, OLD.tpE(conv, v)); assert.strictEqual(c._tpFrac, OLD.tpE(conv, v) / 100); assert.strictEqual(c.volFilter, OLD.vf(v));
      assert.deepStrictEqual(Array.from(c.__caps), [OLD.cap(OLD.slE(conv, v)), OLD.cap(OLD.slE(conv, v))]);
      assert.strictEqual(c._thCapD, OLD.cap(OLD.slE(conv, v))); assert.strictEqual(c._thCapC, OLD.cap(OLD.slE(conv, v)));
    }
    for (const k of [2.10, 4.37, 11.99]) {
      const c = f10(k, conv, v), w = v / k;
      near(c.tpPctE, k * OLD.tpE(conv, w), 'tpPctE'); near(c.slPctE, k * OLD.slE(conv, w), 'slPctE');
      near(c.tpPct, k * OLD.tp(conv, w), 'tpPct'); near(c.slPct, k * OLD.sl(conv, w), 'slPct');
      near(c._thTp, k * OLD.tpE(conv, w), '_thTp'); near(c._thSl, k * OLD.slE(conv, w), '_thSl');
      near(c._tpGuess, k * OLD.tpE(conv, w), '_tpGuess'); assert.strictEqual(c.volFilter, OLD.vf(w), 'filtre de mise sur la volatilité ramenée à 15 min'); near(c._tpFrac, k * OLD.tpE(conv, w) / 100, '_tpFrac');
      near(c.__caps[0], k * OLD.cap(OLD.slE(conv, w)), 'perte max du trade virtuel');
      near(c._thCapD, k * OLD.cap(OLD.slE(conv, w)), 'perte max du bilan aux horizons');
      if (k === 11.99 && Math.abs(c.tpPctE - OLD.tpE(conv, v)) > 0.5) vuDiff++;
    }
  }
  assert.ok(vuDiff >= 10, 'témoin : à 1 j, les sorties diffèrent d\'avant (' + vuDiff + ')');
  const ex = f10(11.99, 0.5, 0.05);   // exemple dit à Rams : conviction 0,5, volatilité 20 j de 5 %
  assert.ok(ex.tpPctE > 19 && ex.tpPctE < 21 && ex.slPctE > 6.5 && ex.slPctE < 7.5, 'TP ' + ex.tpPctE + ' SL ' + ex.slPctE);
});

// ── J4 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function sweepCtx(positions, prices, with18d, mode) {
  const S = { tradingMode: mode || 'paperReal', paperRealTimeframe: '1j', realTimeframe: '15m', chainLog: [], walletStore: {}, openPositions: positions, pairStates: {} };
  Object.keys(prices).forEach(p => { S.pairStates[p] = { price: prices[p] }; });
  const closed = [];
  const c = base({ S, showToast() {}, _posMark() {}, closePosition: (id) => { closed.push(id); S.openPositions = S.openPositions.filter(p => p.id !== id); return true; } });
  c._isModeRunning = (m) => m === S.tradingMode;
  if (with18d) avec18d(c);
  vm.runInContext(F10, c); c.__closed = closed; return c;
}
T('J4 perte max à l\'échelle du jour ; témoin sans 18d ; RE à 15 min comme avant', () => {
  const pos = (id) => ({ id, pair: 'SOL/USDT', side: 'long', auto: true, entryPrice: 100, sl: 93, _tf: '1j' });
  let c = sweepCtx([pos(1)], { 'SOL/USDT': 85 }, true); c._lossCapSweep(); assert.deepStrictEqual(c.__closed, [], '−15 % : tenue (plafond 1,5 × 11,99 = 18 %)');
  c = sweepCtx([pos(1)], { 'SOL/USDT': 81 }, true); c._lossCapSweep(); assert.deepStrictEqual(c.__closed, [1], '−19 % : fermée');
  assert.ok(/plafond 18\.0%/.test(c.S.chainLog[0].desc), c.S.chainLog[0].desc);
  c = sweepCtx([pos(1)], { 'SOL/USDT': 90 }, false); c._lossCapSweep(); assert.deepStrictEqual(c.__closed, [1], 'témoin sans 18d : −10 % fermée (plafond 3 %)');
  c = sweepCtx([{ id: 2, pair: 'BTC/USDT', side: 'long', auto: true, entryPrice: 100, sl: 99.5 }], { 'BTC/USDT': 98.4 }, true, 'real'); c._lossCapSweep();
  assert.deepStrictEqual(c.__closed, [2], 'RE 15 min : plafond 1,5 % comme avant');
  c = sweepCtx([{ id: 4, pair: 'DOGE/USDT', side: 'long', auto: true, entryPrice: 100, sl: 99.5 }], { 'DOGE/USDT': 98.4 }, true); c._lossCapSweep();
  assert.deepStrictEqual(c.__closed, [4], 'position EV d\'avant (sans pas) dans l\'EV du jour : ses 15 min (1,5 %)');
});

// ── J5 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J5 repli sans niveaux : jour −8 % tenue (SL 9,44 %) ; témoin 15 min fermée', () => {
  const mk = (tf) => { const p = { id: 3, pair: 'ETH/USDT', side: 'long', auto: true, entryPrice: 100, conviction: 0.5, _holdCycles: 0 }; if (tf) p._tf = tf; return [p]; };
  let c = sweepCtx(mk('1j'), { 'ETH/USDT': 92 }, true); c.S.botAutoMode = true; c._botExitSweep(); assert.deepStrictEqual(c.__closed, []);
  c = sweepCtx(mk(null), { 'ETH/USDT': 92 }, true); c._botExitSweep(); assert.deepStrictEqual(c.__closed, [3], 'position de 15 min : SL 0,79 %');
});

// ── J6 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function gate(tf, opts) {
  const now = Date.UTC(2026, 11, 6, 0, 1, 0), D = { '1j': 86400000, '1h': 3600000, '15m': 900000 }[tf];
  const arr = []; for (let i = 59; i >= 0; i--) { const ts = Math.floor(now / D) * D - i * D; arr.push({ ts, o: 100, h: 101, l: 99, c: 100, v: 1, n: 1, _r: 1 }); }
  const last = arr[arr.length - 1]; delete last._r; last.o = 100; last.c = 100 + (opts.move || 0);
  if (opts.closedFlux) delete arr[arr.length - 2]._r;
  if (opts.gap) arr[20]._gap = true;
  const S = { tradingMode: 'paperReal', paperRealTimeframe: tf, paperRealActivePairs: { 'BTC/USDT': true }, paperRealConfig: { maxConcurrentPos: 3, maxRecentMovePct: 3 },
    realCandles: { 'BTC/USDT': { [tf]: arr } }, realPairCycle: {}, openPositions: [], paperRealLastClose: {} };
  const ps = { price: 100 };
  if (opts.proj !== 'none') { const pr = arr.slice(-60).map(k => ({ o: k.o, h: k.h, l: k.l, c: k.c, v: k.v, ts: k.ts })); pr._real = true; pr._srcTs = last.ts; if (opts.proj === 'old') pr[pr.length - 2].h = 120; ps.candles = pr; }
  const calls = { fetch: [], core: 0 };
  const c = base({ S, Date: { now: () => now }, _fetchAndBootstrapRealCandles: (p, t) => calls.fetch.push(p + ' ' + t), _resolvePairCycleCore: () => { calls.core++; } });
  c._realCandlesHoled = (a) => a.slice(-60).some(k => k && k._gap === true);
  avec18d(c); vm.runInContext(F10G, c);
  c._resolvePaperRealCycle('BTC/USDT', ps);
  return { calls, S, ps };
}
T('J6 porte EV : 1 j exige la bougie de Binance et une projection à jour ; 15 min comme avant', () => {
  let g = gate('1j', { closedFlux: true }); assert.deepStrictEqual(g.calls.fetch, ['BTC/USDT 1j']); assert.strictEqual(g.calls.core, 0); assert.strictEqual(g.S.realPairCycle['BTC/USDT'], undefined, 'rien de consommé : retenté');
  g = gate('1j', { proj: 'old' }); assert.deepStrictEqual(g.calls.fetch, []); assert.strictEqual(g.calls.core, 0); assert.strictEqual(g.ps.candles._srcTs, -1, 'projection à refaire (08)');
  g = gate('1j', { proj: 'none' }); assert.strictEqual(g.calls.core, 0, 'pas encore de projection réelle');
  g = gate('1j', {}); assert.strictEqual(g.calls.core, 1); assert.ok(g.S.realPairCycle['BTC/USDT'] > 0);
  g = gate('1j', { move: 10 }); assert.strictEqual(g.calls.core, 1, 'jour : 10 % de mouvement permis (35,97 %)');
  g = gate('1j', { gap: true }); assert.deepStrictEqual(g.calls.fetch, ['BTC/USDT 1j'], 'série trouée'); assert.strictEqual(g.calls.core, 0);
  g = gate('15m', { closedFlux: true, proj: 'old' }); assert.strictEqual(g.calls.core, 1, '15 min : bougie du flux et projection non exigées (comme avant)'); assert.deepStrictEqual(g.calls.fetch, []);
  g = gate('1h', { closedFlux: true, proj: 'old' }); assert.strictEqual(g.calls.core, 1, '1 h : comme avant (seul le jour exige Binance)');
  g = gate('15m', { move: 3.5 }); assert.strictEqual(g.calls.core, 0, '15 min : 3,5 % refusé (comme avant)');
});

// ── J7 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function fnText(src, name) {
  const i = src.indexOf('function ' + name + '('); assert.ok(i >= 0, name);
  let d = 0; const j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (d === 0) return src.slice(i, k + 1); } }
  throw new Error('fin de ' + name);
}
const F07 = rd('js/07-v90-mode-bunker-sos.js');
function zombie(pos, px, ageMs, dcC) {
  const now = 1e12; pos.openedAt = now - ageMs;
  const S = { tradingMode: 'paperReal', chainLog: [], openPositions: [pos], pairStates: { 'ADA/USDT': { price: px, _dc: dcC === undefined ? undefined : { C: dcC } } } };
  const closed = []; const c = base({ S, Date: { now: () => now }, showToast() {}, closePosition: (id) => closed.push(id), lmsrP: () => 0.5 });
  avec18d(c); vm.runInContext(fnText(F07, '_trailStopHit') + '\n' + fnText(F07, 'learnFromOpenPositions'), c);
  c.learnFromOpenPositions(); return closed;
}
T('J7 07 anti-zombie et bascule du consensus à l\'échelle de la bougie de la position ; 15 min comme avant', () => {
  const p = (tf) => { const o = { id: 9, pair: 'ADA/USDT', side: 'long', auto: true, entryPrice: 100, tp: 120 }; if (tf) o._tf = tf; return o; };
  assert.deepStrictEqual(zombie(p('1j'), 100.2, 31 * 60000), [], 'jour : 31 min à plat → tenue');
  assert.deepStrictEqual(zombie(p('1j'), 102, 49 * 3600000), [9], 'jour : 49 h à ±3,6 % → fermée');
  assert.deepStrictEqual(zombie(p('1j'), 104, 49 * 3600000), [], 'jour : +4 % → pas à plat');
  assert.deepStrictEqual(zombie(p(null), 100.2, 31 * 60000), [9], '15 min : 31 min à plat → fermée (comme avant)');
  assert.deepStrictEqual(zombie(p('1j'), 98, 3600000, -0.6), [9], 'jour : bascule à −2 % (au-dessus de −2,4 %) → fermée');
  assert.deepStrictEqual(zombie(p(null), 99.7, 60000, -0.6), [], '15 min : bascule à −0,3 % → tenue (comme avant)');
});

// ── J8 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J8 gain visé de la porte des frais : sans k = avant ; k = k × avant(volCV / k) ; le pas du mode est lu', () => {
  const c = base({ S: { tradingMode: 'paperReal', paperRealTimeframe: '1j', feeConfig: { takerRate: 0.001, slippage: 0.000375 }, pairStates: { P: { trades: [] } } } });
  vm.runInContext(F10E6, c);
  const old = (cv, v) => Math.round(OLD.tpE(cv, isFinite(v) && v > 0 ? v : 0.015) * 1000) / 1000;
  for (const cv of [0.1, 0.5, 1]) for (const v of [0.003, 0.04]) {
    assert.strictEqual(c._expectedGainPct(cv, v), old(cv, v)); assert.strictEqual(c._expectedGainPct(cv, v, 1), old(cv, v));
    near(c._expectedGainPct(cv, v, 11.99), Math.round(11.99 * OLD.tpE(cv, v / 11.99) * 1000) / 1000);
  }
  avec18d(c); c.getTechSignals = () => ({ raw: { stddev: { cv: 0.04 } } }); c.lmsrP = () => 0.75;
  const g1 = c._costGateForOpen('P', 50, 0); c.S.paperRealTimeframe = '15m'; const g2 = c._costGateForOpen('P', 50, 0);
  near(g1.gainPct, Math.round(11.99 * OLD.tpE(0.5, 0.04 / 11.99) * 1000) / 1000); near(g2.gainPct, old(0.5, 0.04));
});

// ── J9 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function pathCtx(tfEV, positions, nowMs) {
  const S = { tradingMode: 'paperReal', paperRealTimeframe: tfEV, openPositions: positions, pairStates: { 'DOT/USDT': { price: 0 } } };
  const c = base({ S, Date: { now: () => nowMs } }); avec18d(c); vm.runInContext(F10I, c); return c;
}
T('J9 chemins : jalons × 96 et gains × 11,99 au jour ; position d\'avant → 15 min ; témoin 15 min', () => {
  const t0 = 1e12, H = 3600000;
  const jour = { pair: 'DOT/USDT', side: 'long', entryPrice: 100, openedAt: t0 };
  let c = pathCtx('1j', [jour], t0 + 61 * 60000); c.S.pairStates['DOT/USDT'].price = 100.5; c._pathRecord();
  assert.strictEqual(jour._tf, '1j'); assert.strictEqual(Object.keys(jour._path.at).length, 0, '61 min : aucun jalon (15 min × 96 = 24 h)');
  assert.strictEqual(Object.keys(jour._path.gb || {}).length, 0, '+0,5 % : sous le premier gain (0,2 × 11,99)');
  c = pathCtx('1j', [jour], t0 + 25 * H); c.S.pairStates['DOT/USDT'].price = 103; c._pathRecord();
  assert.deepStrictEqual(Object.keys(jour._path.at), ['15'], 'à 25 h : le premier jalon'); assert.strictEqual(jour._path.at[15], 3);
  assert.ok(jour._path.gb['0.2|0.3'] === undefined && jour._path.mfe === 3, 'pas encore retombé');
  const avant = { pair: 'DOT/USDT', side: 'long', entryPrice: 100, openedAt: t0, _path: { mfe: 0, mae: 0, at: {} } };
  c = pathCtx('1j', [avant], t0 + 16 * 60000); c.S.pairStates['DOT/USDT'].price = 100.1; c._pathRecord();
  assert.strictEqual(avant._tf, undefined, 'chemin sans pas : d\'avant, 15 min (rien d\'écrit)'); assert.deepStrictEqual(Object.keys(avant._path.at), ['15']);
  const q = { pair: 'DOT/USDT', side: 'long', entryPrice: 100, openedAt: t0 };
  c = pathCtx('15m', [q], t0 + 16 * 60000); c.S.pairStates['DOT/USDT'].price = 100.3; c._pathRecord();
  assert.strictEqual(q._tf, undefined, '15 min : aucun champ nouveau'); assert.deepStrictEqual(Object.keys(q._path.at), ['15'], 'témoin 15 min');
});

// ── J10 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
function trades(n, tf, mae, fin, at60) {
  const out = []; for (let i = 0; i < n; i++) { const t = { pair: 'LINK/USDT', closedAt: 1 + i, pnlPct: fin, path: { mfe: 0.1, mae, at: { 15: at60, 30: at60, 60: at60, 120: at60, 240: at60 }, gb: {} } }; if (tf) t.tf = tf; out.push(t); }
  return out;
}
T('J10 règles par pas : apprises sur leur pas, appliquées au même pas, grille à l\'échelle ; 15 min comme avant', () => {
  const c = pathCtx('1j', [], 1e12);
  // stop : 12 trades du jour, creux −6 %, fin −9 % → la case 0,4 × 11,99 = 4,8 % aurait mieux fait
  const memJ = trades(12, '1j', -6, -9, -1);
  const rJ = c._stopEvalPair('LINK/USDT', memJ); assert.ok(rJ && rJ.tf === '1j', JSON.stringify(rJ)); assert.strictEqual(rJ.d, 0.4, 'la case est lue dans la grille de 15 min');
  assert.strictEqual(c._stopEvalPair('LINK/USDT', trades(12, null, -6, -9, -1)), null, 'trades de 15 min : aucune règle pour le jour');
  c.S.paperRealTimeframe = '15m';
  const r15 = c._stopEvalPair('LINK/USDT', trades(12, null, -0.5, -0.9, -0.1)); assert.ok(r15 && r15.tf === undefined && r15.d === 0.4, '15 min : objet d\'avant (sans tf)');
  // application
  c.S.stopRules = { 'LINK/USDT': rJ };
  const pj = { pair: 'LINK/USDT', _tf: '1j' }, p15 = { pair: 'LINK/USDT' };
  assert.strictEqual(c._stopExit(pj, -4), null, 'jour : −4 % au-dessus de −4,80 %'); assert.ok(c._stopExit(pj, -5));
  assert.strictEqual(c._stopExit(p15, -5), null, 'règle du jour : pas pour une position de 15 min');
  c.S.stopRules = { 'LINK/USDT': { d: 0.4, n: 12 } }; assert.ok(c._stopExit(p15, -0.4)); assert.strictEqual(c._stopExit(pj, -5), null, 'règle de 15 min : pas pour une position du jour');
  // horizon : jalon 60 × 96 min = 96 h
  c.S.horizonRules = { 'LINK/USDT': { H: 60, n: 9, worse: 70, tf: '1j' } };
  const t0 = 1e12, hz = { pair: 'LINK/USDT', _tf: '1j', openedAt: t0 };
  assert.strictEqual(c._horizonExit(hz, -1, t0 + 2 * 3600000), null); assert.ok(c._horizonExit(hz, -1, t0 + 97 * 3600000));
  c.S.paperRealTimeframe = '1j';
  const hzJ = c._horizonEvalPair('LINK/USDT', trades(10, '1j', -2, -5, -1)); assert.ok(hzJ && hzJ.tf === '1j' && hzJ.H === 60, JSON.stringify(hzJ));
  // gain : pic ≥ m × k
  c.S.gainRules = { 'LINK/USDT': { m: 0.2, f: 0.5, n: 9, tf: '1j' } };
  assert.strictEqual(c._gainExit({ pair: 'LINK/USDT', _tf: '1j', _path: { mfe: 2 } }, 0.5), null, 'pic +2 % < 2,4 %'); assert.ok(c._gainExit({ pair: 'LINK/USDT', _tf: '1j', _path: { mfe: 3 } }, 1.2));
  // refresh : la règle porte son pas et le journal dit la case à l'échelle
  c.S.tradeContextMemory = memJ; c.S.chainLog = []; c.S.stopRules = {}; c._stopRefresh('LINK/USDT');
  assert.strictEqual(c.S.stopRules['LINK/USDT'].tf, '1j'); assert.ok(/fermer à −4\.8 %/.test(c.S.chainLog[0].desc), c.S.chainLog[0].desc);
});

// ── J11 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J11 le trade porte le pas de l\'EV (hors 15 min)', () => {
  const S = { tradingMode: 'paperReal', paperRealTimeframe: '1j', openPositions: [] };
  const c = base({ S, _computeIndicatorsForContext: () => ({}) }); avec18d(c); vm.runInContext(F10C, c); c._getPairAdaptiveProfile = () => null;
  assert.strictEqual(c._captureTradeContext('BTC/USDT', 'long', 10).tf, '1j');
  S.paperRealTimeframe = '15m'; assert.ok(!('tf' in c._captureTradeContext('BTC/USDT', 'long', 10)), '15 min : rien de nouveau');
  S.paperRealTimeframe = '5m'; assert.ok(!('tf' in c._captureTradeContext('BTC/USDT', 'long', 10)), '5 min (sans échelle mesurée) : comme 15 min');
});

// ── J13 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J13 places prises : la paire qui tient une position se gère (garde réelle de 10f), les autres notent seulement', () => {
  const g = stmt(F10, 'if (typeof window !== \'undefined\' && window.__thNoteOnly');
  const run = (noteOnly, positions, pair) => { const c = base({ S: { openPositions: positions }, pair }); c.__thNoteOnly = noteOnly;
    return vm.runInContext('(function(){ ' + g + ' return "suite"; })()', c); };
  assert.strictEqual(run(true, [{ pair: 'BTC/USDT', auto: true }], 'ETH/USDT'), undefined, 'places prises, sans position : note seulement');
  assert.strictEqual(run(true, [{ pair: 'BTC/USDT', auto: true }], 'BTC/USDT'), 'suite', 'sa position se gère');
  assert.strictEqual(run(false, [], 'ETH/USDT'), 'suite');
  const i = F10.indexOf(g), j = F10.indexOf('const botPos=S.openPositions.find', i), k = F10.indexOf('autoOpenPosition(pair, side, finalStake)', i);
  assert.ok(i > 0 && j > i && k > j, 'la garde précède la gestion de la position, qui précède l\'ouverture');
  assert.ok(/\n    return;\n  }\n\n  if\(action==='hold'/.test(F10.slice(j, k)), 'la gestion se termine par un retour (jamais d\'ouverture)');
});

// ── J14 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J14 03 : la perte max du trade virtuel et du bilan des voix est bornée à l\'échelle du pas noté (vrai texte) ; 15 min comme avant', () => {
  const S03 = rd('js/03-per-pair-position-buttons-controls-buid.js');
  const iN = S03.indexOf('function _thNote('), iV = S03.indexOf('function _vjNote(');
  const kN = stmt(S03.slice(iN), 'const kq = '), cN = stmt(S03.slice(iN), 'const tn = Date.now(), s0 = Math.floor(tn / f) * f, cap ='), cC = stmt(S03.slice(iN), 'const q0 = T.pend[T.pend.length - 1], capC =');
  const kV = stmt(S03.slice(iV), 'const kq = '), cV = stmt(S03.slice(iV), 'const tn = Date.now(), s0 = Math.floor(tn / f) * f, cur =');
  const run = (tf, capPct, capPctC, with18d) => {
    const c = base({ S: {}, tf, f: 86400000, capPct, capPctC, T: { pend: [{}] }, last: { ts: 0 } }); if (with18d) avec18d(c);
    [kN, cN, cC].forEach(x => vm.runInContext(x.replace(/^const /, 'var '), c)); const n = [c.cap, c.capC];
    [kV, cV].forEach(x => vm.runInContext(x.replace(/^const /, 'var '), c)); return n.concat([c.cp(capPct), c.cp(undefined)]);
  };
  near(run('1j', 20, 25, true)[0], 20); near(run('1j', 20, 25, true)[1], 25); near(run('1j', 2, 50, true)[0], 1.5 * 11.99); near(run('1j', 2, 50, true)[1], 3 * 11.99);
  near(run('1j', 20, 25, true)[2], 20); near(run('1j', 20, 25, true)[3], 2 * 11.99, 'sans stop connu : 2 % × k');
  assert.deepStrictEqual(run('15m', 20, 25, true), [3, 3, 3, 2], '15 min : bornes 1,5–3 % (comme avant)');
  assert.deepStrictEqual(run('1j', 20, 25, false), [3, 3, 3, 2], 'témoin sans 18d : rebornée à 3 %');
});

// ── J15 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J15 RE à 5 min (pas sans échelle mesurée) : aucun pas posé, les règles d\'avant s\'appliquent comme avant', () => {
  const t0 = 1e12, pos = { pair: 'BTC/USDT', side: 'long', entryPrice: 100, openedAt: t0 };
  const S = { tradingMode: 'real', realTimeframe: '5m', paperRealTimeframe: '1j', openPositions: [pos], pairStates: { 'BTC/USDT': { price: 99 } }, stopRules: { 'BTC/USDT': { d: 0.4, n: 12 } } };
  const c = base({ S, Date: { now: () => t0 + 16 * 60000 } }); avec18d(c); vm.runInContext(F10I, c);
  assert.strictEqual(c._tfKey('5m'), '15m'); assert.strictEqual(c._tfKey('1j'), '1j'); assert.strictEqual(c._tfKey('3j'), '15m');
  c._pathRecord(); assert.strictEqual(pos._tf, undefined, 'RE 5 min : aucun pas posé');
  assert.ok(c._stopExit(pos, -1), 'RE 5 min : la règle de 15 min s\'applique (comme avant)');
  S.paperRealTimeframe = '5m'; const r5 = c._stopEvalPair('BTC/USDT', trades(12, null, -0.5, -0.9, -0.1).map(t => Object.assign(t, { pair: 'BTC/USDT' })));
  assert.ok(r5 && r5.tf === undefined, 'EV à 5 min : règles de la clé 15 min, apprises sur les trades sans pas (comme avant)');
});

// ── J16 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J16 emplacements appris par pas : ceux de 15 min ne bornent pas l\'EV du jour ; la migration recalcule les règles (relecture du 06/12)', () => {
  const mem = []; for (let i = 0; i < 12; i++) { mem.push({ closedAt: 1 + i, pnlPct: 0.5, openTotal: 0, openSameDir: 0, side: 'long' }); mem.push({ closedAt: 100 + i, pnlPct: -0.8, openTotal: 2, openSameDir: 0, side: 'long' }); }
  const c = pathCtx('15m', [], 1e12);
  assert.strictEqual(c._capEval('total', mem, 3, 11).level, 2, '15 min : la 3e place a nui → 2 (comme avant)');
  c.S.paperRealTimeframe = '1j'; assert.strictEqual(c._capEval('total', mem, 3, 11).level, 3, 'jour : aucun trade du jour → le départ (config)');
  const memJ = mem.map(t => Object.assign({ tf: '1j' }, t)); assert.strictEqual(c._capEval('total', memJ, 3, 11).level, 2, 'jour : appris sur ses propres trades');
  const S = { tradingMode: 'paperReal', paperRealTimeframe: '15m', realTimeframe: '5m', paperRealConfig: {}, chainLog: [], walletStore: { paperReal: { realPairCycle: {} } } };
  const m = ctxMig(S), vus = []; ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'].forEach(n => { m[n] = () => vus.push(n); });
  m._jour.migrer(); assert.deepStrictEqual(vus, ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'], 'les quatre recalculées après le changement de pas');
});

// ── J12 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
T('J12 page : 18d après 18c et avant 19b, au jeton de la page', () => {
  const J = require(path.join(__dirname, 'banc-fixtures', 'jeton.js'))(HTML);
  assert.deepStrictEqual(J.problemes, []);
  const i18c = HTML.indexOf('js/18c-gains-paires.js'), i18d = HTML.indexOf('js/18d-jour.js?v=' + J.TOK), i19b = HTML.indexOf('js/19b-ordres.js');
  assert.ok(i18c > 0 && i18d > i18c && i19b > i18d, 'ordre de chargement');
  assert.ok(/VERSION 20261206c/.test(M18D.split('\n')[0]));
});

console.log((fail ? '❌' : '✅') + ' ' + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
