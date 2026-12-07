// banc-cout-bitvavo.js — [GO RÉEL · 07/12/2026] VERSION 20261207d · le RE juge au coût BITVAVO de la paire (go réel, étape 2).
// Rams (06/12 16:47 « Go réel » ; 07/12 18:06 « Go reel ») : le RE passera de vrais ordres chez Bitvavo (Binance fermé aux résidents UE, MiCA) ;
// sa porte « gagnant APRÈS frais » doit compter les frais de Bitvavo, paire par paire (0,15 % BTC-USDC … 0,6 % PEPE, l'app supposait 0,275 %).
// Fonctions RÉELLES de 10e6 et du moteur du seuil appris de 03 (même extrait que banc-seuil-appris.js), dans une vm.
// Règle 10 (CLAUDE.md) : chaque changement est montré à côté de son TÉMOIN (le même calcul hors RE, inchangé).
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); } }
const s03 = rd('js/03-per-pair-position-buttons-controls-buid.js'), s10e6 = rd('js/10e6-frais-slippage.js');
const TH = (() => { const a = s03.indexOf('var TH_MIN_N = 30,'), b = s03.indexOf('window._thNote = _thNote;'); assert.ok(a > 0 && b > a); return s03.slice(a, b); })();
const RE12 = ['BTC/USDT', 'ETH/USDT', 'XRP/USDT', 'SOL/USDT', 'DOGE/USDT', 'ADA/USDT', 'AVAX/USDT', 'LINK/USDT', 'DOT/USDT', 'PEPE/USDT', 'BNB/USDT', 'EUR/USDT'];   // S.realActivePairs du serveur (backup du 06/12 23:15)
function mk(o) {
  o = o || {};
  const S = Object.assign({ tradingMode: 'real', realTimeframe: '5m', paperRealTimeframe: '1j', chainLog: [], realPairCycle: {}, realCandles: {}, pairStates: {}, walletStore: {},
    feeConfig: { makerRate: 0.001, takerRate: 0.001, fundingRate: 0.00005, slippage: 0.0003 }, leverageBorrowRate: 0.0001 }, o.S || {});
  const c = { S, Math, Number, Object, Array, JSON, isFinite, String, console, window: {}, Date: { now: () => c.__now }, __now: o.now || 0, nowStr: () => '12:00:00',
    lmsrP: () => 0.9, getTechSignals: () => ({ raw: { stddev: { cv: 0.01 } } }) };
  vm.createContext(c); vm.runInContext(s10e6, c); vm.runInContext(TH, c);
  return { c, S, run: code => vm.runInContext(code, c) };
}
const r4 = x => Math.round(x * 10000) / 10000;
console.log('▶ banc-cout-bitvavo');

T('B1 · table Bitvavo : les 12 paires du RE ont un marché ; coût = 2 × taker + le plus grand des deux écarts médians mesurés ; taker = barème du marché (USDC 0,05 %, EUR 0,25 %, USDC-EUR 0,10 %) ; paire absente ou clé piégée → null', () => {
  const t = mk(), tab = t.run('COUT_RE_BITVAVO');
  assert.deepStrictEqual(Object.keys(tab).sort(), RE12.slice().sort());
  for (const p of RE12) {
    const [m, tk, e1, e2] = tab[p]; const q = m.split('-')[1];
    assert.ok(/^[A-Z]+-(USDC|EUR)$/.test(m), m); assert.strictEqual(tk, m === 'USDC-EUR' ? 0.10 : (q === 'USDC' ? 0.05 : 0.25), p + ' taker');
    assert.strictEqual(m.split('-')[0], p === 'EUR/USDT' ? 'USDC' : p.split('/')[0], p + ' : le marché de la même crypto');
    assert.ok(e1 > 0 && e1 < 2 && e2 > 0 && e2 < 2, p + ' écarts mesurés');
    assert.strictEqual(t.c._coutRePct(p), r4(2 * tk + Math.max(e1, e2)), p);
  }
  assert.ok(t.c._coutRePct('BTC/USDT') < 0.275 && t.c._coutRePct('PEPE/USDT') > 0.275, 'BTC moins cher, PEPE plus cher que le barème Binance de l\'app');
  for (const p of ['GBP/USDT', 'constructor', '__proto__', 'toString', undefined, null, '']) assert.strictEqual(t.c._coutRePct(p), null, String(p));
  assert.ok(/bitvavo\.com\/fees/.test(t.run('COUT_RE_SOURCE')) && /mesure_bitvavo\.py/.test(t.run('COUT_RE_SOURCE')), 'source écrite (CLAUDE.md 10)');
});

T('B2 · porte des frais (09c) : en RE, coût Bitvavo de la paire + intérêts du levier ; pas de marché → veto dit ; TÉMOIN : en EV, le barème de l\'app (0,275 %) inchangé', () => {
  const t = mk(); t.S.pairStates = { 'BTC/USDT': { trades: [] }, 'PEPE/USDT': { trades: [] }, 'GBP/USDT': { trades: [] } };
  const b = t.c._costGateForOpen('BTC/USDT', 100, 0), p = t.c._costGateForOpen('PEPE/USDT', 100, 0);
  assert.strictEqual(b.costPct, t.c._coutRePct('BTC/USDT')); assert.strictEqual(p.costPct, t.c._coutRePct('PEPE/USDT'));
  const l = t.c._costGateForOpen('BTC/USDT', 100, 100); assert.strictEqual(l.costPct, r4(t.c._coutRePct('BTC/USDT') + 1 * 0.0001 * 3 * 100), 'levier ×1 : + intérêts × 3 cycles, comme avant');
  const g = t.c._costGateForOpen('GBP/USDT', 100, 0); assert.strictEqual(g.veto, true); assert.ok(/pas de marché Bitvavo pour GBP\/USDT/.test(g.reason), g.reason);
  t.S.tradingMode = 'paperReal'; const e = t.c._costGateForOpen('BTC/USDT', 100, 0); assert.strictEqual(e.costPct, 0.275, 'EV : barème de l\'app');
  assert.strictEqual(t.c._costGateForOpen('GBP/USDT', 100, 0).veto, false, 'EV : GBP ouvre comme avant (le veto Bitvavo est au RE seul)');
});

T('B3 · bases solides du RE (_learnedNetUsd, 10f / 04) : nettes au coût Bitvavo de la paire — mêmes clôtures AA + EV à +0,20 %/trade : BTC positif (coût 0,15 %), PEPE négatif ; TÉMOIN : hors RE, barème 0,275 % → négatif ; pas de marché → null', () => {
  const t = mk(), cl = Array.from({ length: 12 }, () => ({ type: 'position', stakeUsdt: 100, pnlUsdt: 0.20 }));
  t.S.walletStore = { sim: { pairStates: { 'BTC/USDT': { trades: cl }, 'PEPE/USDT': { trades: cl }, 'GBP/USDT': { trades: cl } } }, paperReal: { pairStates: {} } };
  const b = t.c._learnedNetUsd('BTC/USDT'), p = t.c._learnedNetUsd('PEPE/USDT');
  assert.strictEqual(b.n, 12); assert.ok(Math.abs(b.netUsd - r4(12 * (0.20 - t.c._coutRePct('BTC/USDT')))) < 1e-9 && b.netUsd > 0, JSON.stringify(b));
  assert.ok(p.netUsd < 0, JSON.stringify(p)); assert.strictEqual(t.c._learnedNetUsd('GBP/USDT'), null);
  t.S.tradingMode = 'paperReal'; const e = t.c._learnedNetUsd('BTC/USDT'); assert.ok(Math.abs(e.netUsd - 12 * (0.20 - 0.275)) < 1e-9 && e.netUsd < 0, 'témoin : ' + JSON.stringify(e));
});

T('B4 · espérance nette de la paire (10f la passe avec la paire) : en RE au coût Bitvavo de CETTE paire ; TÉMOIN : en EV, barème de l\'app', () => {
  const t = mk(), cl = Array.from({ length: 10 }, () => ({ type: 'position', stakeUsdt: 50, pnlUsdt: 0.1 }));   // +0,20 % brut
  const ps = { trades: cl };
  const x = t.c._pairNetExpectancy(ps, 'BTC/USDT'); assert.strictEqual(x.netPct, Math.round((0.2 - t.c._coutRePct('BTC/USDT')) * 1000) / 1000); assert.ok(x.netPct > 0);
  assert.ok(t.c._pairNetExpectancy(ps, 'PEPE/USDT').netPct < 0, 'PEPE : négatif');
  assert.strictEqual(t.c._pairNetExpectancy(ps, 'GBP/USDT'), null, 'pas de marché Bitvavo : neutre (la porte 09c refuse déjà la paire)');
  assert.strictEqual(t.c._pairNetExpectancy(ps), null, 'sans paire : neutre');
  t.S.tradingMode = 'paperReal'; assert.strictEqual(t.c._pairNetExpectancy(ps).netPct, Math.round((0.2 - 0.275) * 1000) / 1000, 'témoin EV (la paire n\'y change rien)');
  assert.ok(/_pairNetExpectancy\(ps, pair\)/.test(rd('js/10f-resolveur-cycle.js')), '10f passe la paire');
});

// trades virtuels : entrée 100, toutes les bougies closes à 100,5 (+0,5 %), aucune perte max touchée
function virtuels(t, tf, f, paires) {
  const s0 = 1796600000000 - (1796600000000 % f), tn = s0 + 1000;
  t.c.__now = s0 + 40 * f;
  const T0 = t.run('_thState()');
  for (const p of paires) {
    t.S.realCandles[p] = { [tf]: Array.from({ length: 30 }, (_, i) => ({ ts: s0 + i * f, o: 100, h: 100.6, l: 100, c: 100.5 })) };
    const q = { p, k: s0 - f, t: tn, px: 100, d: 1, c: 0.5, f, tf, cap: 2, x: [1, 2, 4, 8, 16].map(h => Math.floor((tn + h * f) / f) * f), n: [null, null, null, null, null], s: s0 - f, s0, el: 100, eh: 100, hit: 0 };
    T0.pend.push(q); T0.pendC.push(Object.assign({}, q, { d: -1, x: q.x.slice(), n: q.n.slice() }));
  }
  t.run('_thJudge()');
  return T0;
}
T('B5 · seuil appris (03) : au pas du RE (5 min), chaque trade virtuel (décidé ET contraire) net du coût Bitvavo de SA paire ; GBP (pas de marché) pas jugé ; TÉMOIN : au pas de l\'EV (1 j), les mêmes trades au barème de l\'app', () => {
  const t = mk(), T0 = virtuels(t, '5m', 300000, ['BTC/USDT', 'PEPE/USDT', 'GBP/USDT']);
  assert.strictEqual(T0.rec.length, 2, 'BTC et PEPE jugés, GBP retiré sans jugement'); assert.strictEqual(T0.pend.length, 0);
  const [b, p] = T0.rec; for (let i = 3; i < 8; i++) { assert.strictEqual(b[i], r4(0.5 - t.c._coutRePct('BTC/USDT'))); assert.strictEqual(p[i], r4(0.5 - t.c._coutRePct('PEPE/USDT'))); }
  assert.strictEqual(T0.recC.length, 2); assert.strictEqual(T0.recC[0][3], Math.round((-0.5 - t.c._coutRePct('BTC/USDT')) * 10000), 'contraire : même coût (forme compacte ×10 000)');
  assert.strictEqual(T0.rules[5].cost, 'bitvavo', 'le seuil du RE dit son coût');
  const e = mk({ S: { tradingMode: 'paperReal' } }), E0 = virtuels(e, '1j', 86400000, ['BTC/USDT', 'PEPE/USDT', 'GBP/USDT']);
  assert.strictEqual(E0.rec.length, 3, 'témoin : au pas de l\'EV, GBP jugé comme avant');
  E0.rec.forEach(r => { for (let i = 3; i < 8; i++) assert.strictEqual(r[i], r4(0.5 - 0.275)); });
  assert.strictEqual(E0.rules[1440].cost, 0.275);
});

T('B8 · porte « gain net » de 10f (TP − frais − impôt ≥ 0,15 %) : en RE, frais = coût Bitvavo de la paire ; pas de marché → coût infini (jamais d\'ouverture) ; TÉMOIN : en EV, barème de l\'app (0,275 %)', () => {
  const s10f = rd('js/10f-resolveur-cycle.js'), a = s10f.indexOf('  const _cRe     ='), b = s10f.indexOf('\n', s10f.indexOf('  const _feePct  =')), code = s10f.slice(a, b);
  assert.ok(a > 0 && b > a && /_feePct/.test(code));
  const run = (mode, pair) => { const t = mk({ S: { tradingMode: mode } }); t.c.pair = pair; t.c._fc = t.S.feeConfig; return vm.runInContext(code + '\n_feePct', t.c); };
  assert.strictEqual(run('real', 'BTC/USDT'), mk().c._coutRePct('BTC/USDT') / 100);
  assert.strictEqual(run('real', 'PEPE/USDT'), mk().c._coutRePct('PEPE/USDT') / 100);
  assert.strictEqual(run('real', 'GBP/USDT'), Infinity);
  assert.ok(Math.abs(run('paperReal', 'BTC/USDT') - 0.00275) < 1e-12, 'témoin EV'); assert.ok(Math.abs(run('sim', 'GBP/USDT') - 0.00275) < 1e-12, 'témoin AA');
});

T('B9 · veto « paire perdante » du RE (≥ 10 clôtures RE, net ≤ −2 × coût) : jamais plus lâche qu\'avant — coût du veto = le plus petit du coût Bitvavo et du barème de l\'app (relecture du 07/12) ; TÉMOIN : sans ce minimum, PEPE à −0,5 % brut passait', () => {
  const t = mk(), cl = g => Array.from({ length: 10 }, () => ({ type: 'position', stakeUsdt: 100, pnlUsdt: g }));
  t.S.pairStates = { 'PEPE/USDT': { trades: cl(-0.5) }, 'BTC/USDT': { trades: cl(-0.2) } };
  t.c.lmsrP = () => 1;   // conviction pleine : le gain attendu passe, seul le veto « paire perdante » juge
  const p = t.c._costGateForOpen('PEPE/USDT', 100, 0); assert.strictEqual(p.veto, true, JSON.stringify(p)); assert.ok(/≤ −2× le coût 0\.275 %/.test(p.reason), p.reason);
  const pTemoin = t.c._costVerdict(p.costPct, p.gainPct, p.exp, 'real'); assert.strictEqual(pTemoin.veto, false, 'témoin : au seul coût Bitvavo (−2 × 0,643), PEPE passait');
  const b = t.c._costGateForOpen('BTC/USDT', 100, 0); assert.strictEqual(b.veto, true, 'BTC à −0,2 % brut (net −0,35) : refusé (plus strict qu\'avant : −2 × 0,15)');
  t.S.tradingMode = 'paperReal'; assert.strictEqual(t.c._costGateForOpen('BTC/USDT', 100, 0).veto, false, 'EV : pas de veto « paire perdante » (RE seul), comme avant');
  assert.ok(Object.isFrozen(t.run('COUT_RE_BITVAVO')), 'table gelée');
  assert.ok(/th\.cost === 'bitvavo' \? 'coût Bitvavo de chaque paire'/.test(rd('js/11b-ecran-appris.js')), '🧠 Appris : plus de « coût NaN % »');
});

T('B6 · sans 10e6 (ordre de chargement, bancs plus anciens) : 03 garde le barème passé en argument — rien ne casse', () => {
  const c = { S: { tradingMode: 'real', realTimeframe: '5m' }, Math, Number, Object, Array, JSON, isFinite, String, console, window: {}, Date: { now: () => 0 } };
  vm.createContext(c); vm.runInContext(TH, c);
  assert.strictEqual(c._thCout({ p: 'BTC/USDT', tf: '5m' }, 0.275), 0.275);
});

T('B7 · les seuls endroits qui changent : 10e6 (_coutRePct et ses 4 lecteurs) et 03 (_thCout, 2 appels, rule.cost) ; recordFees (02, facturation) et le bilan des voix (03 _vjJudge : le coût s\'y annule) inchangés', () => {
  assert.strictEqual((s03.match(/const cq = _thCout\(q, cost\)/g) || []).length, 2, 'sens décidé et sens contraire');
  const vj = s03.slice(s03.indexOf('function _vjJudge(T)'), s03.indexOf('function _vjJudge(T)') + 2500); assert.ok(/_thWalk\(q\.L, cost, now\); _thWalk\(q\.S, cost, now\)/.test(vj), 'bilan des voix : coût de l\'app (D = (long − short) / 2, il s\'annule)');
  assert.ok(!/_coutRePct|_coutPairePct/.test(rd('js/02-state-init.js')), '02 facture comme avant');
  assert.strictEqual((s10e6.match(/_coutRePct\(/g) || []).length, 4, '10e6 : définition + _coutPairePct (→ _learnedNetUsd) + _pairNetExpectancy + _costGateForOpen');
});

console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
