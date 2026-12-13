// banc-strategies.js — [GO ORGANISATION · ÉTAPE 2 · 13/12/2026] Rams (13/12 17:54 + 18:13, SUIVI S38) : « AA donne ses meilleures stratégies VOTÉES,
// EV les compare et garde les plus pertinentes, RE compare … décide, tient le cycle choisi jusqu'au bout (sauf perte max) ».
// Le VRAI js/12b-regle-disciples.js + le VRAI js/12d-strategies.js dans une vm (un bot b1 qui pèse, un bot b2 qui pèse, un disciple d1) :
//   S1 · la photo de la décision (09c) porte le pas sur lequel les bots ont décidé et le poids W de chaque bot
//   S2 · EV : 5 trades gagnants soutenus par b1 → la stratégie EV BTC 24 h LONG, net APRÈS FRAIS, « à l'étude » jusqu'au 5e, puis « gardée » (🧭, une fois)
//   S3 · AA réelle : rangée dans la stratégie de l'AA, au pas de SA paire (photo), jamais dans celles de l'EV / RE
//   S4 · perdante : « écartée » ; un bot qui ne l'a pas soutenue (vote contraire) ou qui ne pèse pas (W = 0) ne vote pas pour elle
//   S5 · RE : le net est celui de Bitvavo (aucun frais retranché deux fois) ; durée tenue en bougies du pas ; perte max = formule de 10f _lossCapSweep
//   S6 · TÉMOINS : repli (décision d'avant en service), trade contre la décision, registre débranché (S.bdStrat.on = 0), sans 12d → rien n'est noté
//   S7 · liste(mode) : gardées d'abord, puis par net moyen après frais
//   S9 · amorce : le registre vide existe sur le serveur dès le chargement (preuve sur l'app), jamais sur un écran
//   S10 · PORTES (étape 3) : proposée (gardée + prouvée : 03 _fitProven) → prête pour le RE (prouvée sur ses trades NOUVEAUX) → retirée ; RE jamais candidate
//   S11 · témoin de la preuve (net > 0 non prouvé : pas proposée) ; l'EV compare (meilleure de l'EV, même paire et sens)
//   S8 · au texte : 12d chargé après 12b et 12c ; sauvé (09b1 / 09b2 / manifeste) ; 10f pose np._slPct0 au stop prévu
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }

const bil = n => Array.from({ length: n }, () => ({ s: 1, w: 1, t: 0 }));
const bilp = (n, p) => Array.from({ length: n }, () => ({ s: 1, w: 1, t: 0, p }));   // [ÉTAPE 3] notes de l'école sur le pas p (12b : une leçon vaut sur son terrain)
function monde(mode, opts) {
  opts = opts || {};
  const ctx = { console: { log() {}, warn() {} }, Promise, Date, Math, Number, Object, Array, JSON, isFinite, String, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0 };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.S = { tradingMode: mode, paperRealTimeframe: '1j', realTimeframe: '5m',
    agents: [{ id: 'b1', isBot: true, fitness: 500, name: 'Bot Un' }, { id: 'b2', isBot: true, fitness: 500, name: 'Bot Deux' }, { id: 'd1', fitness: 500, name: 'Disciple' }],
    botDisciples: { b1: ['d1'], b2: [] }, pairStates: { 'BTC/USDT': { trades: [] }, 'ETH/USDT': { trades: [] } },
    bdRegle: { v: 1, on: 1, depuis: 0, bots: { b1: { j: bil(10), gagne: 0, repris: 0 }, b2: { j: bil(10), gagne: 0, repris: 0 } }, dis: { 'b1|d1': { j: bil(10), serie: 0, ech: 0, veto: 0, avis: 0, gain: 0, pj: 0, pf: 0, n0: 0, k0: 0 } }, per: { n: 0, k: 0 } },
    bdRegleAA: { v: 1, ecole: 1, depuis: 0, bots: { b1: { j: bilp(10, '1h'), gagne: 0, repris: 0 }, b2: { j: bilp(10, '1h'), gagne: 0, repris: 0 } }, dis: { 'b1|d1': { j: bilp(10, '1h'), serie: 0, ech: 0, veto: 0, avis: 0, gain: 0, pj: 0, pf: 0, n0: 0, k0: 0 } }, per: { n: 0, k: 0 } }, chainLog: [] };
  ctx._DISCIPLE_BOTS = ['b1', 'b2'];
  ctx._dcConsensus = function () { return { C: 0.1, n: 1 }; };
  ctx._aaReelle = () => true;
  ctx._coutPairePct = () => 0.3;                                   // aller-retour EV / AA (10e6) : retranché par 12b juge
  ctx._getActiveRealTimeframe = () => opts.pasAA && ctx.S.tradingMode === 'sim' ? opts.pasAA : ({ sim: '5m', paperReal: ctx.S.paperRealTimeframe, real: ctx.S.realTimeframe })[ctx.S.tradingMode];
  ctx._posTfScale = p => ({ '1h': 2.10, '4h': 4.37, '1j': 11.99 })[(p && p._tf) || '15m'] || 1;   // 18d
  vm.createContext(ctx);
  vm.runInContext(rd('js/12b-regle-disciples.js'), ctx);
  if (!opts.sans12d) vm.runInContext(rd('js/12d-strategies.js'), ctx);
  return ctx;
}
// une décision des bots puis sa photo (même battement, comme 10f → 09c) ; votes : d1 suit le sens demandé, b2 vote via sa lecture
function ouvre(c, pair, side, o) {
  o = o || {};
  const v = side === 'long' ? 0.6 : -0.6;
  c._bdLectures.b2 = () => [['l1', o.b2Contre ? -v : v]];
  c._bdDecide(pair, a => a.id === 'd1' ? v : 0, null);
  if (o.repli) { c.S.pairStates[pair]._bd.repli = 1; }
  const P = c._bdPhoto(pair, side);
  return { pair, side, openedAt: Date.now() - (o.age || 0), _slPct0: o.sl, _tf: o.tf, _aaR: c.S.tradingMode === 'sim' ? 1 : undefined, _re: o.re, _bd: P };
}
const M = (c, m) => (c.S.bdStrat && c.S.bdStrat.m && c.S.bdStrat.m[m]) || {};

console.log('▶ banc-strategies — la stratégie = un objet (mode · paire · pas · sens), enregistrée au net après frais, gardée par le vote des bots');
T('S1 · photo : le pas de la décision (EV 1j) et le poids W de chaque bot (b1 1, b2 1)', () => {
  const c = monde('paperReal'), p = ouvre(c, 'BTC/USDT', 'long');
  assert.strictEqual(p._bd.pas, '1j'); assert.strictEqual(p._bd.b.b1.W, 1); assert.strictEqual(p._bd.b.b2.W, 1); assert.strictEqual(p._bd.d, 1);
});
T('S2 · EV : 5 gagnants (+0,8 % brut → +0,5 % net) soutenus par b1 et b2 → « à l\'étude » ×4, « gardée » au 5e, 🧭 dit une fois', () => {
  const c = monde('paperReal');
  for (let i = 0; i < 5; i++) {
    const p = ouvre(c, 'BTC/USDT', 'long', { age: 2 * 86400000, sl: 1 });
    c._bdJuge(p, 8, 0.8);
    const s = M(c, 'paperReal')['BTC/USDT|1j|long'];
    assert.ok(s, JSON.stringify(c.S.bdStrat)); assert.strictEqual(s.n, i + 1);
    assert.strictEqual(s.st, i < 4 ? 'étude' : 'gardée', 'après ' + (i + 1) + ' : ' + s.st);
  }
  const s = M(c, 'paperReal')['BTC/USDT|1j|long'];
  assert.strictEqual(s.net, 2.5, 'net après frais : 5 × (0,8 − 0,3)'); assert.strictEqual(s.g, 5);
  assert.strictEqual(JSON.stringify(s.b.b1), '[5,2.5,1]'); assert.strictEqual(s.nv, 2); assert.strictEqual(s.V, 1);
  const j = c.S.chainLog.filter(l => l.icon === '🧭');
  assert.strictEqual(j.length, 1, JSON.stringify(j)); assert.ok(/Stratégie EV · BTC\/USDT 24 h LONG · GARDÉE/.test(j[0].desc) && /net moyen \+0\.50 % après frais/.test(j[0].desc), j[0].desc);
  assert.ok(!Object.keys(M(c, 'sim')).length && !Object.keys(M(c, 'real')).length, 'rien dans l\'AA ni le RE');
});
T('S3 · AA réelle : la stratégie de l\'AA au pas de SA paire (1 h, photo) — EV et RE intacts ; sans photo du pas : pos._tf', () => {
  const c = monde('sim', { pasAA: '1h' });
  const p = ouvre(c, 'ETH/USDT', 'short', { tf: '1h', sl: 0.5 });
  assert.strictEqual(p._bd.pas, '1h');
  c._bdJuge(p, 3, 0.6);
  assert.ok(M(c, 'sim')['ETH/USDT|1h|short'], JSON.stringify(c.S.bdStrat));
  assert.ok(!Object.keys(M(c, 'paperReal')).length && !Object.keys(M(c, 'real')).length);
  const q = ouvre(c, 'ETH/USDT', 'short', { tf: '4h' }); delete q._bd.pas; c._bdJuge(q, 3, 0.6);
  assert.ok(M(c, 'sim')['ETH/USDT|4h|short'], 'photo d\'avant (sans pas) : le pas de la position');
});
T('S4 · perdante → « écartée » ; b2 a voté contre : il ne vote pas pour elle ; un bot à W = 0 ne vote pas', () => {
  const c = monde('paperReal');
  c.S.bdRegle.bots.b1.j = bil(60); c.S.bdRegle.bots.b2.j = bil(6).concat(Array.from({ length: 4 }, () => ({ s: -1, w: 1, t: 0 })));   // b2 pèse 0,2 : la décision reste LONG (b1 pèse 1, sur 60 résultats : 5 pertes ne la retournent pas)
  for (let i = 0; i < 5; i++) { const p = ouvre(c, 'BTC/USDT', 'long', { b2Contre: true }); assert.strictEqual(p._bd.d, 1); c._bdJuge(p, -4, -0.4); }
  const s = M(c, 'paperReal')['BTC/USDT|1j|long'];
  assert.strictEqual(s.st, 'écartée'); assert.strictEqual(s.nv, 1, 'seul b1 l\'a soutenue'); assert.ok(!s.b.b2, JSON.stringify(s.b));
  assert.strictEqual(s.net, -3.5, '5 × (−0,4 − 0,3)');
  const w0 = monde('paperReal');
  for (let i = 0; i < 5; i++) { const p = ouvre(w0, 'BTC/USDT', 'long'); p._bd.b.b1.W = 0; p._bd.b.b2.W = 0; w0._bdJuge(p, -4, -0.4); }
  assert.strictEqual(M(w0, 'paperReal')['BTC/USDT|1j|long'].st, 'étude', 'aucun bot ne pèse : à l\'étude');
});
T('S5 · RE : net = celui de Bitvavo (pas de frais retranchés) ; tenue 6 bougies de 5 min ; perte max = min(3k, max(1,5k, 2 × stop)) (10f)', () => {
  const c = monde('real');
  const p = ouvre(c, 'BTC/USDT', 'long', { re: { m: 'BTC-EUR' }, age: 30 * 60000, sl: 1.2 });
  assert.strictEqual(p._bd.pas, '5m');
  c._bdJuge(p, 1, 0.4);
  const s = M(c, 'real')['BTC/USDT|5m|long'];
  assert.strictEqual(s.net, 0.4); assert.ok(Math.abs(s.dur - 6) < 0.01, s.dur); assert.strictEqual(s.cap, 2.4, 'k = 1 : min(3, max(1,5, 2,4))');
  const c2 = monde('paperReal'), p2 = ouvre(c2, 'BTC/USDT', 'long', { tf: '1j', sl: 0.5, age: 3 * 86400000 }); c2._bdJuge(p2, 1, 0.9);
  const s2 = M(c2, 'paperReal')['BTC/USDT|1j|long'];
  assert.strictEqual(s2.cap, 17.985, 'jour : k 11,99 → 1,5k'); assert.ok(Math.abs(s2.dur - 3) < 0.01, s2.dur);
  assert.strictEqual(c2._strat.perteMax({ entryPrice: 100, sl: 99, _beAt: 1 }), null, 'stop remonté au breakeven, sans stop d\'ouverture : inconnu');
});
T('S6 · TÉMOINS : repli, contre la décision, débranché, sans 12d → aucune stratégie', () => {
  const a = monde('paperReal'), pa = ouvre(a, 'BTC/USDT', 'long', { repli: true }); a._bdJuge(pa, 8, 0.8);
  assert.ok(!Object.keys(M(a, 'paperReal')).length, 'repli');
  const b = monde('paperReal'), pb = ouvre(b, 'BTC/USDT', 'long'); pb.side = 'short'; b._bdJuge(pb, 8, 0.8);
  assert.ok(!Object.keys(M(b, 'paperReal')).length, 'contre la décision');
  const d = monde('paperReal'); d.S.bdStrat = { v: 1, on: 0, m: { sim: {}, paperReal: {}, real: {} } }; const pd = ouvre(d, 'BTC/USDT', 'long'); d._bdJuge(pd, 8, 0.8);
  assert.ok(!Object.keys(M(d, 'paperReal')).length && pd._bd.pas === undefined, 'débranché');
  const e = monde('paperReal', { sans12d: true }), pe = ouvre(e, 'BTC/USDT', 'long'); const R = e._bdJuge(pe, 8, 0.8);
  assert.ok(R && !e.S.bdStrat, 'sans 12d : 12b juge comme avant, aucun registre');
  const f = monde('paperReal'), pf = ouvre(f, 'BTC/USDT', 'long'); f._auraCerveau = { ecran: () => true }; f._bdJuge(pf, 8, 0.8);
  assert.ok(!Object.keys(M(f, 'paperReal')).length, 'un écran ne note rien');
});
T('S9 · amorce : sur le serveur prêt, le registre vide existe (aura_lire S bdStrat le montre) ; sur un écran ou avant l\'état prêt : rien', () => {
  const c = monde('paperReal'); c._strat.amorce(); assert.ok(!c.S.bdStrat, 'état pas prêt');
  c._stateReady = true; c._auraCerveau = { ecran: () => true }; c._strat.amorce(); assert.ok(!c.S.bdStrat, 'écran');
  c._auraCerveau = { ecran: () => false }; c._strat.amorce(); assert.strictEqual(JSON.stringify(c.S.bdStrat.m), '{"sim":{},"paperReal":{},"real":{}}');
});
T('S10 · PORTES : AA gardée + prouvée (Wilson / Kish, 03 _fitProven) → PROPOSÉE 🎓 ; 5 trades NOUVEAUX gagnants → PRÊTE POUR LE RE 🎯 ; pertes → retirée ↩️ ; RE : jamais candidate', () => {
  const c = monde('sim', { pasAA: '1h' }), k = 'BTC/USDT|1h|long', S_ = () => M(c, 'sim')[k];
  for (let i = 0; i < 5; i++) { const p = ouvre(c, 'BTC/USDT', 'long', { tf: '1h', sl: 0.5 }); c._bdJuge(p, 8, 0.8); }
  assert.strictEqual(S_().st, 'gardée'); assert.ok(S_().prop > 0, 'proposée au 5e trade gagnant : ' + JSON.stringify(S_()));
  assert.ok(c.S.chainLog.some(l => l.icon === '🎓' && /Stratégie AA · BTC\/USDT 1 h LONG · PROPOSÉE/.test(l.desc)));
  assert.strictEqual(c._strat.liste('sim')[0].pretePourRE, false); assert.strictEqual(c._strat.pretes().length, 0);
  for (let i = 0; i < 5; i++) { const p = ouvre(c, 'BTC/USDT', 'long', { tf: '1h', sl: 0.5 }); c._bdJuge(p, 8, 0.8); }
  assert.strictEqual(S_().ap.n, 5); assert.strictEqual(S_().pret, 1, 'prouvée sur ses 5 trades nouveaux');
  assert.ok(c.S.chainLog.some(l => l.icon === '🎯' && /PRÊTE POUR LE RE \(prouvée aussi sur 5 trades nouveaux\)/.test(l.desc)));
  assert.strictEqual(c._strat.pretes().length, 1);
  for (let i = 0; i < 12; i++) { const p = ouvre(c, 'BTC/USDT', 'long', { tf: '1h', sl: 0.5 }); c._bdJuge(p, -8, -0.9); if (!S_().prop) break; }
  assert.ok(!S_().prop && !S_().pret, 'retirée : ' + JSON.stringify({ st: S_().st, n: S_().n, net: S_().net }));
  assert.ok(c.S.chainLog.some(l => l.icon === '↩️' && /retirée/.test(l.desc)));
  const r = monde('real'); for (let i = 0; i < 6; i++) { const p = ouvre(r, 'BTC/USDT', 'long', { re: { m: 'BTC-EUR' } }); r._bdJuge(p, 8, 0.8); }
  assert.ok(!M(r, 'real')['BTC/USDT|5m|long'].prop, 'RE : jamais proposée');
});
T('S11 · TÉMOIN de la preuve : gardée mais gains et pertes mêlés (net > 0, non prouvé) → pas proposée ; EV COMPARE : l\'AA porte la meilleure de l\'EV (même paire, même sens)', () => {
  const c = monde('sim', { pasAA: '1h' });
  [1.2, -0.5, 1.2, -0.5, 1.2, -0.5].forEach(x => { const p = ouvre(c, 'BTC/USDT', 'long', { tf: '1h' }); c._bdJuge(p, x * 10, x); });
  const s = M(c, 'sim')['BTC/USDT|1h|long'];
  assert.ok(s.net > 0 && !s.prop, JSON.stringify({ st: s.st, net: s.net, prop: s.prop }));
  assert.strictEqual(c._strat.prouvee(s.n, s.abs, s.net, s.net2), false);
  c.S.bdStrat.m.paperReal['BTC/USDT|1j|long'] = { pair: 'BTC/USDT', pas: '1j', sens: 'long', n: 4, net: 1.2, st: 'étude' };
  c.S.bdStrat.m.paperReal['BTC/USDT|1j|short'] = { pair: 'BTC/USDT', pas: '1j', sens: 'short', n: 4, net: 9, st: 'étude' };
  const L = c._strat.liste('sim'); assert.strictEqual(JSON.stringify(L[0].ev), JSON.stringify({ cle: 'BTC/USDT|1j|long', pas: '1j', n: 4, netMoyen: 0.3, statut: 'étude' }));
});
T('S7 · liste(EV) : gardée d\'abord, puis à l\'étude, puis écartée', () => {
  const c = monde('paperReal');
  for (let i = 0; i < 5; i++) { const p = ouvre(c, 'BTC/USDT', 'long'); c._bdJuge(p, 8, 0.8); }
  for (let i = 0; i < 5; i++) { const p = ouvre(c, 'ETH/USDT', 'short'); c._bdJuge(p, -4, -0.4); }
  { const p = ouvre(c, 'ETH/USDT', 'long'); c._bdJuge(p, 9, 2.0); }
  const L = c._strat.liste('paperReal');
  assert.deepStrictEqual(L.map(x => x.statut), ['gardée', 'étude', 'écartée'], JSON.stringify(L));
  assert.strictEqual(L[0].netMoyen, 0.5); assert.strictEqual(L[0].bots, 2);
});
T('S8 · au texte : 12d après 12b / 12c ; S.bdStrat sauvé et relu ; 10f pose np._slPct0 = slPctE après np.sl = slE', () => {
  const html = rd('AURA8_v118.html'), i12b = html.indexOf('js/12b-regle-disciples.js'), i12c = html.indexOf('js/12c-bot-fibonacci.js'), i12d = html.indexOf('js/12d-strategies.js');
  assert.ok(i12b > 0 && i12c > i12b && i12d > i12c, 'ordre des scripts');
  assert.ok(/bdStrat:\s+S\.bdStrat\s+\|\| null/.test(rd('js/09b1-build-snapshot.js')));
  const b2 = rd('js/09b2-save-load.js');
  assert.ok(b2.includes("if (snap.bdStrat && typeof snap.bdStrat === 'object' && snap.bdStrat.v === 1) S.bdStrat = snap.bdStrat;") && b2.includes("'bdRegleAA','bdStrat',"));
  assert.ok(/np\.tp=tpE; np\.sl=slE; np\._holdCycles=0;\n  np\._slPct0=slPctE;/.test(rd('js/10f-resolveur-cycle.js')));
});
console.log((fail ? '  ❌ ' : '  ✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
