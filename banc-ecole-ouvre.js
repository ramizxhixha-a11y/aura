// banc-ecole-ouvre.js — [GO ORGANISATION · ÉTAPE 3 · 13/12/2026] l'école (AA sur vraies bougies) n'ouvrait plus rien depuis 17:15 UTC (*app*) : 5 premières
// leçons prises sur 5 min avaient éteint la crédibilité de ses disciples, l'histoire nette de chaque paire venait de 5 min et des bougies fabriquées, et les
// portes posées à la main (0,35 / 0,30 / 0,15) étaient loin de la décision des bots (|C| 0,005 à 0,10). Rejeu sur l'état réel du serveur (backup 13/12
// 21:11 UTC, vraie page, rejeu/mesure_ecole_pas.js) : l'école demande 0 ouverture avant, 5 après (BTC, SOL, ADA, DOT, BNB).
//   E1 · vrai 12b : à l'école, les notes d'AVANT (sans pas = 5 min) ne jugent pas une paire qui décide sur 1 h — le disciple garde son poids mesuré, son bot
//        vote ; TÉMOIN S.bdRegleAA.parPas = 0 : la règle d'avant éteint le vote (la sonde VOIT la différence) ; EV : rien ne change
//   E2 · vrai 12b : un jugement à l'école note le pas du trade (photo 12d, sinon la position)
//   E3 · 10f : école + bots → portes 0,03 (12b VETO) au lieu de 0,35 / 0,30 / 0,15 ; histoire nette sur le terrain de la paire (ps._pasDepuis) ;
//        EV / RE : les portes d'avant, mot pour mot ; débrancher : S.bdRegleAA.ouvre = 0
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }
const faux = (n, p) => Array.from({ length: n }, () => (p ? { s: -1, w: 1, t: 0, p } : { s: -1, w: 1, t: 0 }));
function monde(mode, pas) {
  const ctx = { console: { log() {}, warn() {} }, Promise, Date, Math, Number, Object, Array, JSON, isFinite, String, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0 };
  ctx.window = ctx; ctx.globalThis = ctx;
  const reg = () => ({ v: 1, on: 1, ecole: 1, depuis: 0, bots: { b1: { j: [], gagne: 0, repris: 0 } }, dis: { 'b1|d1': { j: faux(5), serie: 5, ech: 0, veto: 0, avis: 5, gain: 0, pj: 0, pf: 5, n0: 0, k0: 0 } }, per: { n: 0, k: 0 } });
  ctx.S = { tradingMode: mode, realTimeframe: '5m', paperRealTimeframe: '1j', agents: [{ id: 'b1', isBot: true, fitness: 500, name: 'B1' }, { id: 'd1', fitness: 500, name: 'D1' }],
    botDisciples: { b1: ['d1'] }, pairStates: { 'BTC/USDT': { trades: [], _pas: pas } }, bdRegle: reg(), bdRegleAA: reg(), chainLog: [] };
  delete ctx.S.bdRegle.ecole;
  ctx._DISCIPLE_BOTS = ['b1']; ctx._aaReelle = () => true; ctx._dcMerit = () => 0.5;   // le poids mesuré du disciple (03), hors registre
  ctx._dcConsensus = () => ({ C: 0.1, n: 1 }); ctx._coutPairePct = () => 0.3; ctx._getActiveRealTimeframe = () => pas;
  vm.createContext(ctx); vm.runInContext(rd('js/12b-regle-disciples.js'), ctx);
  return ctx;
}
console.log('▶ banc-ecole-ouvre — l\'école ouvre sur la décision des bots, ses leçons valent sur leur terrain');
T('E1 · école, paire sur 1 h, 5 notes fausses d\'AVANT (5 min) : le disciple garde son poids mesuré, le bot vote LONG ; TÉMOIN parPas = 0 : vote éteint ; EV : notes comptées', () => {
  const c = monde('sim', '1h'); c._bdDecide('BTC/USDT', a => (a.id === 'd1' ? 0.6 : 0), null);
  const d = c.S.pairStates['BTC/USDT']._bd; assert.strictEqual(d.bots.b1.o, 1, JSON.stringify(d)); assert.ok(d.C > 0.5, JSON.stringify(d));
  const t = monde('sim', '1h'); t.S.bdRegleAA.parPas = 0; t._bdDecide('BTC/USDT', a => (a.id === 'd1' ? 0.6 : 0), null);
  const dt = t.S.pairStates['BTC/USDT']._bd; assert.ok(!dt.bots || dt.bots.b1.o === 0 || dt.repli, 'règle d\'avant : crédibilité 0 → vote éteint : ' + JSON.stringify(dt));
  const s5 = monde('sim', '5m'); s5._bdDecide('BTC/USDT', a => (a.id === 'd1' ? 0.6 : 0), null);
  const d5 = s5.S.pairStates['BTC/USDT']._bd; assert.ok(!d5.bots || d5.bots.b1.o === 0 || d5.repli, 'paire revenue à 5 min : ses leçons de 5 min la jugent : ' + JSON.stringify(d5));
  const ev = monde('paperReal', '1j'); ev._bdDecide('BTC/USDT', a => (a.id === 'd1' ? 0.6 : 0), null);
  const de = ev.S.pairStates['BTC/USDT']._bd; assert.ok(!de.bots || de.bots.b1.o === 0 || de.repli, 'EV : notes sans pas comptées comme avant : ' + JSON.stringify(de));
});
T('E2 · un jugement à l\'école note le pas du trade (photo), l\'EV n\'en met pas', () => {
  const c = monde('sim', '1h'); c.S.bdRegleAA.dis['b1|d1'].j = []; c._bdDecide('BTC/USDT', a => (a.id === 'd1' ? 0.6 : 0), null);
  const P = c._bdPhoto('BTC/USDT', 'long'); P.pas = '1h';
  c._bdJuge({ pair: 'BTC/USDT', side: 'long', _aaR: 1, _bd: P }, 5, 0.9);
  const j = c.S.bdRegleAA.dis['b1|d1'].j; assert.ok(j.length === 1 && j[0].p === '1h', JSON.stringify(j));
  const e = monde('paperReal', '1j'); e.S.bdRegle.dis['b1|d1'].j = []; e._bdDecide('BTC/USDT', a => (a.id === 'd1' ? 0.6 : 0), null);
  const P2 = e._bdPhoto('BTC/USDT', 'long'); e._bdJuge({ pair: 'BTC/USDT', side: 'long', _bd: P2 }, 5, 0.9);
  const j2 = e.S.bdRegle.dis['b1|d1'].j; assert.ok(j2.length === 1 && j2[0].p === undefined, JSON.stringify(j2));
});
T('E3 · 10f : école + bots → portes 0,03 ; terrain de la paire pour son histoire nette ; EV / RE : portes d\'avant intactes', () => {
  const f = rd('js/10f-resolveur-cycle.js');
  assert.ok(f.includes("const _ecoleBots = (S.tradingMode === 'sim' && typeof _aaReelle === 'function' && _aaReelle() === true && !!_dcR && _dcR.mode === 'bots' && !(S.bdRegleAA && S.bdRegleAA.ouvre === 0));"));
  assert.ok(f.includes("const _VOIX_ECOLE = 0.03;   // 12b VETO") && /var VETO = 0\.03;/.test(rd('js/12b-regle-disciples.js')), 'la valeur vient de 12b VETO');
  assert.ok(f.includes("const _gates = _ecoleBots ? {conv:_VOIX_ECOLE, dir:_VOIX_ECOLE} : _thOn ? {conv:_thL, dir:_thL} : _gatesHand;"));
  assert.ok(f.includes("if(action==='hold' || effectiveConviction < (_ecoleBots ? _VOIX_ECOLE : 0.15)) {"));
  assert.ok(f.includes("const _convFloor = ((_ecoleBots ? _VOIX_ECOLE : _thOn ? _thL : 0.30) - Math.min(0.04, _boost * 0.5))"));
  assert.ok(f.includes("if (_ecoleBots && (!ps._pasDepuis || ps._pasDepuis.tf !== (ps._pas || null))) ps._pasDepuis = { tf: ps._pas || null, t: Date.now() };"));
  assert.ok(f.includes(": _pairNetExpectancy(ps, pair);"), 'EV / RE : histoire nette comme avant');
  assert.ok(/const _gatesHand = \(_mktReg==='calm'\) \? \{conv:0\.35, dir:0\.20\}/.test(f) && f.includes("const _revConv = effectiveConviction >= (_gatesHand.conv"), 'portes à la main et sortie « signal inversé » inchangées');
  assert.ok(f.indexOf('const _dcR =') < f.indexOf('const _ecoleBots ='), '_dcR existe avant');
});
console.log((fail ? '  ❌ ' : '  ✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
