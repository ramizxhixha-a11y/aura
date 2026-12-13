// banc-aa-reelle.js — [GO AA RÉELLE · 13/12/2026] Rams (13/12 16:17, SUIVI S37) : « pourquoi bougies inventées, pourquoi pas des bougies réelles, et que
// les bots puissent apprendre en permanence » · « une pause de 15 min doit être une leçon pour les bots et non juste une pause ».
// Le VRAI js/12b-regle-disciples.js dans une vm (monde de banc-cartes-aa : un bot b1, un disciple d1) :
//   R1 · AA sur vraies bougies : une perte JUGE le bot et son disciple dans le registre de l'ÉCOLE (S.bdRegleAA) — ni le registre de l'EV / RE
//        (S.bdRegle), ni les T$, ni les sièges ne bougent ; journal 🎓 — TÉMOIN : AA sur bougies inventées (_aaReelle faux) : rien n'est noté (17/09)
//   R2 · EV : la même perte est jugée dans le registre principal, avec T$ (inchangé)
//   R3 · l'AA décide avec SES bilans : après 5 leçons fausses à l'école, le poids du bot y tombe à 0 alors qu'il reste plein en EV (bilan EV +1)
//   R4 · la leçon de la paire (_bdLecon) : dite pendant la pause qui suit la perte (09c l'ajoute au refus) ; vide pour un gain ou après 30 min
//   R5 · les sièges et la fin de période restent ceux du registre principal (tenir, classement) — l'école n'y touche pas
// Puis, au texte (les branchements ne s'exécutent que sur l'app ; écran : rejeu/sonde_aa_reelle.js) : 02 / 08 / 12c / 09c / 09f1.
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }

function monde(mode, aaReelle) {
  const ctx = { console: { log() {}, warn() {} }, Promise, Date, Math, Number, Object, Array, JSON, isFinite, String, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0 };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.localStorage = { getItem: () => '1000', setItem() {} };
  ctx.S = { tradingMode: mode, agents: [{ id: 'b1', isBot: true, fitness: 500, name: 'Bot Un' }, { id: 'd1', fitness: 500, name: 'Disciple' }], botDisciples: { b1: ['d1'] },
    pairStates: { 'BTC/USDT': { trades: [] } }, bdRegle: { v: 1, on: 1, depuis: 0, bots: { b1: { j: Array.from({ length: 10 }, () => ({ s: 1, w: 1, t: 0 })), gagne: 0, repris: 0 } }, dis: {}, per: { n: 0, k: 0 } }, chainLog: [] };
  ctx._DISCIPLE_BOTS = ['b1'];
  ctx._dcConsensus = function () { return { C: 0.1, n: 1 }; };
  ctx._aaReelle = () => aaReelle;
  vm.createContext(ctx);
  vm.runInContext(rd('js/12b-regle-disciples.js'), ctx);
  return ctx;
}
const pos = (aaR) => ({ pair: 'BTC/USDT', side: 'long', _aaR: aaR === false ? undefined : 1, _bd: { d: 1, b: { b1: { o: 1, a: [['d1', 1]] } } } });
const fit = c => c.S.agents.map(a => a.fitness).join(',');

console.log('▶ banc-aa-reelle — l\'école sur vraies bougies note dans SON registre ; la pause dit la leçon');
T('R1 · AA réelle : la perte juge b1 et d1 dans S.bdRegleAA (1 note fausse chacun), S.bdRegle et les T$ inchangés, journal 🎓 — TÉMOIN : AA inventée → rien', () => {
  const c = monde('sim', true), avantMain = JSON.stringify(c.S.bdRegle), f0 = fit(c);
  const R = c._bdJuge(pos(), -1, -0.5);
  assert.ok(R && R.bots.repris === 1 && R.dis.repris === 1, JSON.stringify(R));
  assert.strictEqual(c.S.bdRegleAA.bots.b1.j.length, 1); assert.strictEqual(c.S.bdRegleAA.bots.b1.j[0].s, -1);
  assert.strictEqual(c.S.bdRegleAA.dis['b1|d1'].j.length, 1);
  assert.strictEqual(JSON.stringify(c.S.bdRegle), avantMain, 'le registre de l\'EV / RE ne bouge pas');
  assert.strictEqual(fit(c), f0, 'aucun T$ ne bouge à l\'école');
  assert.ok(c.S.chainLog.some(l => l.icon === '🎓' && /École/.test(l.desc)), JSON.stringify(c.S.chainLog));
  const t = monde('sim', false), rt = t._bdJuge(pos(), -1, -0.5);
  assert.strictEqual(rt, null); assert.ok(!t.S.bdRegleAA, 'école inventée : aucun registre');
});
T('R2 · EV : la même perte est jugée dans S.bdRegle avec ses T$ (−25 au bot, −25 au disciple), journal ⚖️', () => {
  const c = monde('paperReal', true);
  const R = c._bdJuge(pos(), -1, -0.5);
  assert.ok(R && R.bots.repris === 1);
  assert.strictEqual(c.S.bdRegle.bots.b1.j.length, 11);
  assert.strictEqual(c.S.agents[0].fitness, 475); assert.strictEqual(c.S.agents[1].fitness, 475);
  assert.ok(!c.S.bdRegleAA);
  assert.ok(c.S.chainLog.some(l => l.icon === '⚖️'));
});
T('R3 · l\'AA décide avec SES bilans : 5 leçons fausses → poids de b1 à 0 dans l\'AA ; en EV il garde son bilan (+1)', () => {
  const c = monde('sim', true);
  for (let i = 0; i < 5; i++) c._bdJuge(pos(), -1, -0.5);
  const dAA = c._bdDecide('BTC/USDT', () => 0.5, null);
  const wAA = c.S.pairStates['BTC/USDT']._bd.bots.b1.W;
  c.S.tradingMode = 'paperReal';
  c._bdDecide('BTC/USDT', () => 0.5, null);
  const wEV = c.S.pairStates['BTC/USDT']._bd.bots.b1.W;
  assert.strictEqual(wAA, 0, 'AA : ' + wAA + ' ' + JSON.stringify(dAA));
  assert.strictEqual(wEV, 1, 'EV : ' + wEV);
});
T('R4 · la leçon de la paire : dite après une perte (« 1 bot(s) et 1 disciple(s) notés faux »), vide après un gain ou passé 30 min', () => {
  const c = monde('paperReal', true);
  c._bdJuge(pos(), -1, -0.5);
  const l = c._bdLecon('BTC/USDT');
  assert.ok(/🎓 leçon : 1 bot\(s\) et 1 disciple\(s\) notés faux/.test(l) && /T\$/.test(l), l);
  c.S.bdRegle.lecons['paperReal|BTC/USDT'].t = Date.now() - 31 * 60000; assert.strictEqual(c._bdLecon('BTC/USDT'), '');
  const re = monde('paperReal', true); re._bdJuge(pos(), -1, -0.5); re.S.tradingMode = 'real'; assert.strictEqual(re._bdLecon('BTC/USDT'), '', 'la leçon de l\'EV n\'est pas celle du RE (rangée par mode)');
  const g = monde('sim', true); g._bdJuge(pos(), 1, 0.5); assert.strictEqual(g._bdLecon('BTC/USDT'), '');
  const a = monde('sim', true); a._bdJuge(pos(), -1, -0.5); assert.ok(/leçon/.test(a._bdLecon('BTC/USDT')) && !/T\$/.test(a._bdLecon('BTC/USDT')), a._bdLecon('BTC/USDT'));
});
T('R5 · les sièges restent ceux du registre principal : 7 leçons fausses à l\'école ne remplacent pas d1 (sièges inchangés)', () => {
  const c = monde('sim', true);
  for (let i = 0; i < 7; i++) c._bdJuge(pos(), -1, -0.5);
  assert.deepStrictEqual(c.S.botDisciples.b1, ['d1']);
  assert.strictEqual(c.S.bdRegleAA.dis['b1|d1'].serie, 7);
  assert.ok(!c.S.bdRegle.dis['b1|d1'], 'rien dans le registre principal');
});
T('R7 · une position de l\'AA ouverte sur un prix FABRIQUÉ (avant l\'AA réelle, sans marque _aaR) n\'est pas une leçon : rien noté', () => {
  const c = monde('sim', true), R = c._bdJuge(pos(false), -1, -0.5);
  assert.strictEqual(R, null); assert.ok(!c.S.bdRegleAA || !c.S.bdRegleAA.bots.b1 || !c.S.bdRegleAA.bots.b1.j.length);
});
T('R8 · 10e6 bases solides du RE : de l\'AA, seules les clôtures marquées aaR (vraies bougies) comptent — vrai 10e6 en vm', () => {
  const src = rd('js/10e6-frais-slippage.js');
  const ctx = { S: { tradingMode: 'real', walletStore: {} }, Math, Number, isFinite, Object, Array, JSON, console: { log() {}, warn() {} }, window: {} };
  ctx.window = ctx; vm.createContext(ctx); vm.runInContext(src, ctx);
  ctx._coutRePct = () => 0.3;
  const cl = (n, aaR) => Array.from({ length: n }, (_, i) => ({ type: 'position', pnlUsdt: 1, stakeUsdt: 20, ts: i, aaR: aaR ? 1 : undefined }));
  ctx.S.walletStore = { sim: { pairStates: { 'BTC/USDT': { trades: cl(20, false) } } }, paperReal: { pairStates: { 'BTC/USDT': { trades: [] } } } };
  assert.strictEqual(ctx._learnedNetUsd('BTC/USDT'), null, '20 clôtures fabriquées : aucune base');
  ctx.S.walletStore.sim.pairStates['BTC/USDT'].trades = cl(20, true);
  const b = ctx._learnedNetUsd('BTC/USDT'); assert.ok(b && b.n === 20, JSON.stringify(b));
});
T('R6 · branchements (texte) : 02 _aaReelle + pas du RE ; 08 projection AA, plus de bougie fabriquée, prix réel ; 12c lit à l\'école réelle ; 09c dit la leçon ; 09f1 vrai 24 h', () => {
  const s02 = rd('js/02-state-init.js'), s08 = rd('js/08-learning-history-render.js');
  assert.ok(/function _aaReelle\(\) \{ try \{ return !\(typeof S !== 'undefined' && S && S\.aaReelle === 0\); \}/.test(s02));
  assert.ok(s02.includes("if (S.tradingMode === 'sim' && typeof _aaReelle === 'function' && _aaReelle()) return S.realTimeframe || '15m';"));
  assert.ok(s08.includes("(S.tradingMode === 'sim' && typeof _aaReelle === 'function' && _aaReelle()))) return 0;"));
  assert.ok(s08.includes("function _simCandleStep() {\n  if (typeof _aaReelle === 'function' && _aaReelle()) return;"));
  assert.ok(rd('js/12c-bot-fibonacci.js').includes("(S.tradingMode === 'sim' && !(typeof _aaReelle === 'function' && _aaReelle()))"));
  assert.ok(rd('js/09c-auto-open.js').includes("window._bdLecon(pair)"));
  assert.strictEqual(rd('js/09c-auto-open.js').split('\n').length, 1092);
  assert.ok(rd('js/09f1-bricks-action.js').includes("(S.tradingMode !== 'sim' || (typeof _aaReelle === 'function' && _aaReelle()))"));
});
console.log('\n' + (fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
