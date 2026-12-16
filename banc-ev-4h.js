// banc-ev-4h.js — [GO EV 4 H · 16/12/2026] Rams (16/12 16:57, SUIVI S44) : « Ok, ta dernière recommandation. Passons de 4 heures pour le EV. »
// VRAIS textes de js/18e-ev-4h.js, js/18d-jour.js, 02 setPaperRealTimeframe, 10g, 12d, 12e et des fonctions du seuil appris de 03, en vm :
//   H1  migration sur l'état du serveur (EV « 1j », marque de 18d) : EV → 4h par 02 setPaperRealTimeframe (horloge de l'EV remise à zéro), RE intact,
//       marques h4 / h4Avant, règles 10i recalculées, UNE ligne 🕓 ; une fois marquée, un pas choisi ensuite reste ; déjà 4h : marques seules ;
//       02 absent : rien de posé ; écran : rien. TÉMOIN : 18d seul → l'EV reste au jour
//   H2  avec le VRAI 18d, dans les deux ordres de chargement, sur une sauvegarde d'avant le 06/12 (sans marque, 15m) : on finit à 4h et 18d ne
//       ramène JAMAIS le jour ensuite (20 passages de ses minuteurs) ; TÉMOIN : 18d seul → 1j
//   H3  échelle de 18d au pas de 4 h (mesurée) : ×4,37, 16 bougies de 15 min, clé « 4h » (ses clôtures, ses règles, à part du jour et du 15 min)
//   H4  10g (vrai) à 4 h : bougie close du flux (sans _r) → Binance redemandée, aucune décision ; _r mais projection d'avant → refaite ; _r et
//       projection à jour → décision ; mouvement 13 % permis (3 % × 4,37) ; 1 j, 1 h, 15 min comme avant. TÉMOIN (10g sans « 4h ») : décide sur la
//       bougie du flux
//   H5  LA CHAÎNE (vrais 12d + 12e + 03) après la migration : une décision des bots de l'EV = une entrée au pas de 4 h (f = 4 h, sorties à 4, 8,
//       16, 32, 64 h) ; la meilleure de l'EV ne lit que ses lignes de 4 h (les lignes du jour restent, ignorées) ; TÉMOIN sans 18e : entrée au jour
//   H6  page : 18e chargé après 18d et avant 19b, au jeton de la page
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const M18E = rd('js/18e-ev-4h.js'), M18D = rd('js/18d-jour.js'), F10G = rd('js/10g-resolveur-ev-csv.js'), S02 = rd('js/02-state-init.js'), HTML = rd('AURA8_v118.html');
let pass = 0, fail = 0;
function T(n, fn) { try { fn(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 4).join('\n      ')); } }
function tranche(src, debut, fin) { const i = src.indexOf(debut), j = src.indexOf(fin, i); assert.ok(i >= 0 && j > i, 'introuvable : ' + debut); return src.slice(i, j); }
const SET_TF = tranche(S02, 'function setPaperRealTimeframe(tf) {', 'window.setPaperRealTimeframe = setPaperRealTimeframe;');
const ACTIVE_TF = "function _getActiveRealTimeframe(){ if (S.tradingMode === 'real') return S.realTimeframe || '15m'; if (S.tradingMode === 'paperReal') return S.paperRealTimeframe || '15m'; return '15m'; }";
function base(extra) {
  const c = Object.assign({ console, Math, Date, JSON, Number, isFinite, Object, Array, String, Infinity, NaN, RegExp, Error,
    setInterval: () => 0, clearInterval() {}, setTimeout: () => 0, performance: { now: () => 0 },
    document: { getElementById: () => null, addEventListener() {}, readyState: 'complete' }, nowStr: () => '17:00:00', rndHash: () => 'h' }, extra || {});
  c.window = c; vm.createContext(c); return c;
}
// un monde de migration : vrai 02 setPaperRealTimeframe, minuteurs capturés par module (ordre de chargement au choix)
function monde(S, ordre) {
  const timers = { '18d': [], '18e': [] }; let cur = null;
  const c = base({ S, setInterval: (fn) => { timers[cur].push(fn); return 1; }, clearInterval() {} });
  vm.runInContext("function _walletFor(m){ return S.walletStore[m]; }\n" + ACTIVE_TF + '\n' + SET_TF, c);
  c.__refresh = []; ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'].forEach(n => { c[n] = () => c.__refresh.push(n); });
  (ordre || ['18d', '18e']).forEach(m => { cur = m; vm.runInContext(m === '18d' ? M18D : M18E, c); });
  c.__timers = timers; c.__ordre = ordre || ['18d', '18e']; c._stateReady = true; return c;
}
// les minuteurs dans l'ordre de chargement (celui de la page : 18d puis 18e ; H2 essaie aussi l'inverse)
const tout = (c) => { c.__ordre.forEach(m => (c.__timers[m] || []).forEach(f => f())); };
// l'état du serveur au 16/12 (*app* aura_lire S paperRealTimeframe = « 1j », paperRealConfig.jour = 20261206, jourAvant = 15m)
function serveur() {
  return { tradingMode: 'paperReal', paperRealTimeframe: '1j', realTimeframe: '5m', chainLog: [],
    paperRealConfig: { maxConcurrentPos: 3, jour: '20261206', jourAvant: '15m' },
    walletStore: { paperReal: { realPairCycle: { 'BTC/USDT': 5 } }, real: { realPairCycle: { 'BTC/USDT': 7 } } } };
}

console.log('▶ banc-ev-4h — l\'EV décide sur la bougie de 4 h (Rams, 16/12)');

T('H1 migration sur l\'état du serveur : EV 1j → 4h, horloge remise à zéro, RE intact, marques, règles recalculées, une ligne ; un pas choisi ensuite reste ; TÉMOIN 18d seul', () => {
  const S = serveur(), c = monde(S);
  tout(c);
  assert.strictEqual(S.paperRealTimeframe, '4h'); assert.strictEqual(S.realTimeframe, '5m', 'RE inchangé');
  assert.deepStrictEqual(Object.keys(S.walletStore.paperReal.realPairCycle), [], 'horloge EV remise à zéro (02) : elle décide à la bougie de 4 h close suivante');
  assert.deepStrictEqual(S.walletStore.real.realPairCycle, { 'BTC/USDT': 7 });
  assert.strictEqual(S.paperRealConfig.h4, '20261216'); assert.strictEqual(S.paperRealConfig.h4Avant, '1j'); assert.strictEqual(S.paperRealConfig.jour, '20261206'); assert.strictEqual(S.paperRealConfig.maxConcurrentPos, 3);
  assert.deepStrictEqual(c.__refresh, ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'], 'règles 10i recalculées sur le pas de 4 h');
  const L = S.chainLog.filter(l => l.icon === '🕓'); assert.strictEqual(L.length, 1); assert.ok(/avant : 1j/.test(L[0].desc) && /×4\.37/.test(L[0].desc) && /RE inchangé/.test(L[0].desc), L[0].desc);
  for (let i = 0; i < 20; i++) tout(c);
  assert.strictEqual(S.chainLog.length, 1, 'une seule fois'); assert.strictEqual(S.paperRealTimeframe, '4h');
  S.paperRealTimeframe = '1j'; tout(c); assert.strictEqual(S.paperRealTimeframe, '1j', 'un pas choisi ensuite (panneau EV / ordre « regler ») reste');
  // déjà à 4h : marques seules, rien remis à zéro
  const S2 = serveur(); S2.paperRealTimeframe = '4h'; const c2 = monde(S2); assert.strictEqual(c2._ev4h.migrer(), true);
  assert.strictEqual(S2.paperRealConfig.h4, '20261216'); assert.strictEqual(S2.paperRealConfig.h4Avant, undefined); assert.strictEqual(S2.walletStore.paperReal.realPairCycle['BTC/USDT'], 5); assert.strictEqual(S2.chainLog.length, 0);
  // 02 pas chargé : rien de posé (retenté)
  const S3 = serveur(), c3 = base({ S: S3 }); vm.runInContext(M18E, c3); c3._stateReady = true;
  assert.strictEqual(c3._ev4h.migrer(), false); assert.strictEqual(S3.paperRealConfig.h4, undefined); assert.strictEqual(S3.paperRealTimeframe, '1j');
  // écran : jamais (la synchro 19c apporte le pas du serveur)
  const S4 = serveur(), c4 = monde(S4); c4._auraCerveau = { ecran: () => true }; tout(c4);
  assert.strictEqual(S4.paperRealTimeframe, '1j'); assert.strictEqual(S4.paperRealConfig.h4, undefined);
  // TÉMOIN : 18d seul (le code d'avant) → l'EV reste au jour
  const S5 = serveur(), c5 = monde(S5, ['18d']); tout(c5); assert.strictEqual(S5.paperRealTimeframe, '1j', 'témoin : sans 18e, l\'EV reste au jour');
});

T('H2 avec le vrai 18d, dans les deux ordres, sauvegarde d\'avant le 06/12 (15m, sans marque) → 4h, et 18d ne ramène jamais le jour ; TÉMOIN 18d seul → 1j', () => {
  for (const ordre of [['18d', '18e'], ['18e', '18d']]) {
    const S = serveur(); S.paperRealTimeframe = '15m'; S.paperRealConfig = { maxConcurrentPos: 3 };
    const c = monde(S, ordre);
    for (let i = 0; i < 20; i++) tout(c);
    assert.strictEqual(S.paperRealTimeframe, '4h', ordre.join(' puis ') + ' : 4h');
    assert.strictEqual(S.paperRealConfig.jour, '20261206', '18d marqué : il ne forcera plus le jour'); assert.strictEqual(S.paperRealConfig.h4, '20261216');
    assert.strictEqual(S.chainLog.filter(l => l.icon === '🕓').length, 1);
  }
  const S = serveur(); S.paperRealTimeframe = '15m'; S.paperRealConfig = {}; const c = monde(S, ['18d']); tout(c);
  assert.strictEqual(S.paperRealTimeframe, '1j', 'témoin : 18d seul migre au jour');
});

T('H3 échelle de 18d au pas de 4 h : ×4,37 (mesurée), 16 bougies de 15 min, clé « 4h » à part', () => {
  const c = monde(serveur()); tout(c);
  assert.strictEqual(c._tfScale('4h'), 4.37); assert.strictEqual(c._tfTime('4h'), 16); assert.strictEqual(c._tfKey('4h'), '4h');
  assert.strictEqual(c._modeTf(), '4h'); assert.strictEqual(c._modeTfScale(), 4.37);
  assert.notStrictEqual(c._tfKey('4h'), c._tfKey('1j')); assert.notStrictEqual(c._tfKey('4h'), c._tfKey('15m'));
  c.S.tradingMode = 'real'; assert.strictEqual(c._modeTfScale(), 1, 'RE à 5 min : rien ne change');
});

// ── H4 : la porte de l'EV (vrai 10g), comme banc-jour J6 ─────────────────────────────────────────────────────────────────────────
const D = { '1j': 86400000, '4h': 14400000, '1h': 3600000, '15m': 900000 };
function gate(tf, opts, src) {
  const now = Date.UTC(2026, 11, 16, 20, 1, 0), f = D[tf];
  const arr = []; for (let i = 59; i >= 0; i--) { const ts = Math.floor(now / f) * f - i * f; arr.push({ ts, o: 100, h: 101, l: 99, c: 100, v: 1, n: 1, _r: 1 }); }
  const last = arr[arr.length - 1]; delete last._r; last.o = 100; last.c = 100 + (opts.move || 0);
  if (opts.closedFlux) delete arr[arr.length - 2]._r;
  const S = { tradingMode: 'paperReal', paperRealTimeframe: tf, paperRealActivePairs: { 'BTC/USDT': true }, paperRealConfig: { maxConcurrentPos: 3, maxRecentMovePct: 3 },
    realCandles: { 'BTC/USDT': { [tf]: arr } }, realPairCycle: {}, openPositions: [], paperRealLastClose: {} };
  const ps = { price: 100 };
  if (opts.proj !== 'none') { const pr = arr.slice(-60).map(k => ({ o: k.o, h: k.h, l: k.l, c: k.c, v: k.v, ts: k.ts })); pr._real = true; pr._srcTs = last.ts; if (opts.proj === 'old') pr[pr.length - 2].h = 120; ps.candles = pr; }
  const calls = { fetch: [], core: 0 };
  const c = base({ S, Date: { now: () => now }, _fetchAndBootstrapRealCandles: (p, t) => calls.fetch.push(p + ' ' + t), _resolvePairCycleCore: () => { calls.core++; } });
  c._realCandlesHoled = (a) => a.slice(-60).some(k => k && k._gap === true);
  vm.runInContext(ACTIVE_TF, c); vm.runInContext(M18D, c); vm.runInContext(src || F10G, c);
  c._resolvePaperRealCycle('BTC/USDT', ps);
  return { calls, S, ps };
}
T('H4 10g à 4 h : bougie de Binance et projection à jour exigées ; 13 % permis ; 1 j, 1 h, 15 min comme avant ; TÉMOIN sans « 4h » : décide sur le flux', () => {
  let g = gate('4h', { closedFlux: true }); assert.deepStrictEqual(g.calls.fetch, ['BTC/USDT 4h']); assert.strictEqual(g.calls.core, 0); assert.strictEqual(g.S.realPairCycle['BTC/USDT'], undefined, 'rien de consommé : retenté');
  g = gate('4h', { proj: 'old' }); assert.deepStrictEqual(g.calls.fetch, []); assert.strictEqual(g.calls.core, 0); assert.strictEqual(g.ps.candles._srcTs, -1, 'projection à refaire (08)');
  g = gate('4h', { proj: 'none' }); assert.strictEqual(g.calls.core, 0);
  g = gate('4h', {}); assert.strictEqual(g.calls.core, 1); assert.ok(g.S.realPairCycle['BTC/USDT'] > 0, 'décision sur la bougie de Binance');
  g = gate('4h', { move: 13 }); assert.strictEqual(g.calls.core, 1, '4 h : 13 % de mouvement permis (3 % × 4,37 = 13,11 %)');
  g = gate('4h', { move: 13.5 }); assert.strictEqual(g.calls.core, 0, '4 h : 13,5 % refusé');
  g = gate('1j', { closedFlux: true }); assert.deepStrictEqual(g.calls.fetch, ['BTC/USDT 1j'], 'jour : comme avant'); assert.strictEqual(g.calls.core, 0);
  g = gate('1h', { closedFlux: true, proj: 'old' }); assert.strictEqual(g.calls.core, 1, '1 h : comme avant');
  g = gate('15m', { closedFlux: true, proj: 'old' }); assert.strictEqual(g.calls.core, 1, '15 min : comme avant');
  const AVANT = F10G.replace("if (tf === '1j' || tf === '4h') {", "if (tf === '1j') {");
  assert.notStrictEqual(AVANT, F10G, 'témoin NON POSÉ : la condition de 10g a changé');
  g = gate('4h', { closedFlux: true }, AVANT); assert.strictEqual(g.calls.core, 1, 'témoin : le code d\'avant décide sur la bougie bâtie par le flux');
});

// ── H5 : la chaîne (vrais 12d, 12e, fonctions de 03), comme banc-chaine ─────────────────────────────────────────────────────────
const SRC03 = rd('js/03-per-pair-position-buttons-controls-buid.js');
function fonction(nom) { const i = SRC03.indexOf('\nfunction ' + nom + '('); assert.ok(i >= 0, nom); const j = SRC03.indexOf('\n}\n', i); return SRC03.slice(i + 1, j + 2); }
function ligneConst(m) { const L = SRC03.split('\n').find(l => l.startsWith(m)); assert.ok(L, m); return L; }
const PRELUDE = [ligneConst('const FIT_WINDOW = 60, FIT_MIN_N'), ligneConst('var TH_MIN_N = '), ligneConst('var TH_ALPHA = '), fonction('_thNormInv'), fonction('_thTInv'),
  ligneConst('var _thCritC = '), ligneConst('function _thCrit('), fonction('_thEval'), fonction('_fitProven'), fonction('_thCandle'), fonction('_thWalk')].join('\n');
const P = 'BTC/USDT';
function chaine(avec18e) {
  let NOW = Date.UTC(2026, 11, 16, 20, 0, 30);
  class FD extends Date { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } }
  const ws = { sim: { pairStates: { [P]: {} } }, paperReal: { pairStates: { [P]: {} }, realPairCycle: {} }, real: { pairStates: { [P]: {} } } };
  const timers = [];
  const ctx = { console: { log() {}, warn() {} }, Date: FD, Math, Number, Object, Array, JSON, isFinite, String, setInterval: (fn) => { timers.push(fn); return 1; }, clearInterval() {}, setTimeout: f => f(), nowStr: () => '20:00:30', rndHash: () => 'h' };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.S = { tradingMode: 'paperReal', paperRealTimeframe: '1j', realTimeframe: '5m', realCandles: {}, chainLog: [], walletStore: ws, paperRealConfig: { jour: '20261206', jourAvant: '15m' } };
  Object.defineProperty(ctx.S, 'pairStates', { get() { return ws[ctx.S.tradingMode].pairStates; } });
  ctx._walletFor = m => ws[m]; ctx._aaReelle = () => true; ctx._coutRePct = p => p === P ? 0.5 : null; ctx._rcLastPrice = () => 100; ctx._rcPriceAge = () => 0;
  ctx._thNote = function () { return 'orig'; }; ctx._thNote._bd = true; ctx._bdJuge = function (pos, u, pct) { return { net: pct }; }; ctx._bdJuge._st = true;
  vm.createContext(ctx);
  vm.runInContext(PRELUDE, ctx); vm.runInContext(ACTIVE_TF + '\n' + SET_TF, ctx);
  vm.runInContext(M18D, ctx); if (avec18e) vm.runInContext(M18E, ctx);
  vm.runInContext(rd('js/12d-strategies.js'), ctx); vm.runInContext(rd('js/12e-chaine.js'), ctx);
  ctx._stateReady = true; timers.forEach(f => f());
  const tf = ctx.S.paperRealTimeframe, f = D[tf], s0 = Math.floor(NOW / f) * f;
  const a = []; for (let i = 30; i >= 1; i--) a.push({ ts: s0 - i * f, o: 100, h: 100, l: 100, c: 100 }); a.push({ ts: s0, o: 100, h: 100, l: 100, c: 100 });
  ctx.S.realCandles[P] = { [tf]: a };
  ws.paperReal.pairStates[P]._bd = { t: NOW, C: 0.2 };
  assert.strictEqual(ctx._thNote(P, 0.25, 2, 1.7), 'orig');
  return { ctx, tf, f, s0 };
}
T('H5 la chaîne après la migration : une décision des bots de l\'EV = une entrée au pas de 4 h ; sa meilleure ne lit que ses lignes de 4 h ; TÉMOIN sans 18e : au jour', () => {
  const w = chaine(true), R = w.ctx.S.bdChaine, E = R.e.paperReal[P];
  assert.strictEqual(w.tf, '4h'); assert.strictEqual(E.p.length, 1);
  const q = E.p[0]; assert.strictEqual(q.tf, '4h'); assert.strictEqual(q.f, 14400000); assert.strictEqual(q.k, w.s0 - w.f, 'la bougie de 4 h close');
  assert.deepStrictEqual(Array.from(q.x).map(x => (x - w.s0) / 3600000), [4, 8, 16, 32, 64], 'sorties à 4, 8, 16, 32 et 64 h');
  // lignes jugées : 24 au jour (perdantes) + 24 à 4 h (gagnantes) — la meilleure de l'EV ne lit que celles de son pas d'aujourd'hui (4 h = 240 min)
  const t0 = Math.round(Date.UTC(2026, 10, 20) / 1000), L = [];
  for (let i = 0; i < 24; i++) L.push([t0 + i * 86400, 1440, 1, 300, 0, 0, -15000, -15000, -15000, -15000, -15000]);
  for (let i = 0; i < 24; i++) L.push([t0 + 30 * 86400 + i * 4 * 86400, 240, 1, 300, 0, 0, 20000, 20000, 20000, 20000, 20000]);
  R.e.paperReal[P] = { p: [], r: L };
  const m = w.ctx._chaine.meilleure(R, 'paperReal', P, 1, 0.5);
  assert.ok(m && m.fm === 240, 'meilleure au pas de 4 h : ' + JSON.stringify(m)); assert.ok(m.net > 0 && m.prouvee === true, 'les 24 lignes de 4 h, prouvées');
  assert.strictEqual(R.e.paperReal[P].r.filter(r => r[1] === 1440).length, 24, 'les lignes du jour restent (rien n\'est effacé)');
  const t = chaine(false); assert.strictEqual(t.tf, '1j'); assert.strictEqual(t.ctx.S.bdChaine.e.paperReal[P].p[0].tf, '1j', 'témoin : sans 18e, entrée au jour');
});

T('H6 page : 18e après 18d et avant 19b, au jeton de la page', () => {
  const J = require(path.join(__dirname, 'banc-fixtures', 'jeton.js'))(HTML);
  assert.deepStrictEqual(J.problemes, []);
  const i18d = HTML.indexOf('js/18d-jour.js?v=' + J.TOK), i18e = HTML.indexOf('js/18e-ev-4h.js?v=' + J.TOK), i19b = HTML.indexOf('js/19b-ordres.js');
  assert.ok(i18d > 0 && i18e > i18d && i19b > i18e, 'ordre de chargement');
  assert.ok(/VERSION 20261216a/.test(M18E.split('\n')[0]));
});

console.log((fail ? '❌' : '✅') + ' ' + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
