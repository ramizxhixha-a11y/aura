// banc-memoire-apprise.js — [GO MÉMOIRE · 06/12/2026] js/03m-memoire-apprise.js : la mémoire des analystes s'apprend (Rams 05/12 « go mémoire »).
// VRAI texte en vm : le module entier, le bloc « mémoire » de 10f (avant / après), 03 enrichMemory / recallMemory / generateMetaphor /
// _dcForwardJudge, la purge de 09b2 (_auraRotatePurge).
//   M1  module : longueurs essayées, avance, plafond de garde (départ 20 → 40 ; jamais au-delà de FIT_KEEP)
//   M2  10f EV : sans preuve la mémoire ne pèse RIEN ; prédictions de TOUTES les longueurs posées sur la photo des votes AVANT le jugement ;
//       avec preuve : poussée = force × avance × vote ; un souvenir FAUX sur un vote vendeur pousse vers l'achat (témoin : l'ancienne formule
//       poussait vers la vente) ; avance négative → poussée inversée
//   M3  10f RE : poussée IDENTIQUE à l'ancien 10f sur les 20 derniers souvenirs (même nombre, mêmes compteurs « rappelé ») ; module absent → ancien
//       10f à l'identique
//   M4  jugement : VRAI 03 _dcForwardJudge passe les prédictions de la photo à learnFromOutcome ; learnFromOutcome appelle _memJudged après
//       enrichMemory (deux branches) ; notes par longueur, longueur retenue apprise (monde où seule la longueur 64 prédit → 64 ; égalité → on
//       garde) ; avance hors échantillon (prédictions réellement faites) ; monde sans information → poids ≈ 0
//   M5  garde : VRAI 03 enrichMemory : 20 → 40 puis stable ; longueur retenue qui baisse → rien d'effacé ; au plus FIT_KEEP ; sauvegarde (09b1
//       agentMemories jusqu'à FIT_KEEP, agents[]._mem) et rechargement (09b2) ; purge : le texte entier reste aux 5 plus RÉCENTS (témoin : avant,
//       aux 5 plus vieux)
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path'), cp = require('child_process');
const ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const MOD = rd('js/03m-memoire-apprise.js'), S03 = rd('js/03-per-pair-position-buttons-controls-buid.js'), S10F = rd('js/10f-resolveur-cycle.js');
const S9B1 = rd('js/09b1-build-snapshot.js'), S9B2 = rd('js/09b2-save-load.js'), HTML = rd('AURA8_v118.html');
let pass = 0, fail = 0;
function T(n, fn) { try { fn(); pass++; console.log('  ✓ ' + n); } catch (e) { fail++; console.log('  ✗ ' + n + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 4).join('\n      ')); } }
function fnText(src, name) {
  const i = src.indexOf('function ' + name + '('); assert.ok(i >= 0, name);
  let d = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (d === 0) return src.slice(i, k + 1); } }
  throw new Error('fin de ' + name);
}
const between = (s, a, b) => { const i = s.indexOf(a); assert.ok(i >= 0, a.slice(0, 50)); const j = s.indexOf(b, i); assert.ok(j > i, b.slice(0, 50)); return s.slice(i, j); };
// le 10f d'AVANT go mémoire (témoin) : le texte du commit de départ si git le connaît, sinon reconstruit par la retouche inverse
let S10F_AVANT = null;
try { S10F_AVANT = cp.execSync('git show ecf56f6:js/10f-resolveur-cycle.js', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString(); } catch (e) {}
if (!S10F_AVANT) { try { S10F_AVANT = require('./banc-fixtures/sans-memoire.js')(S10F, 'js/10f-resolveur-cycle.js'); } catch (e) {} }
const BLOC = src => between(src, '  let memBias = 0, memBiasCnt = 0;', '  const memBiasFinal');
const KEEP = 240;

// contexte : le module, recallMemory / enrichMemory / generateMetaphor RÉELS de 03, FIT_KEEP de 03
function ctx(mode, opts) {
  opts = opts || {};
  const ps = { candles: Array.from({ length: 8 }, (_, i) => ({ c: 100 + i })), qYes: 60, qNo: 40 };
  const S = { tradingMode: mode, cycle: 1000, pairStates: { 'BTC/USDT': ps }, agents: [], globalMemoryPool: [] };
  const c = { S, ps, pair: 'BTC/USDT', tick: 1, Math, Date, JSON, Number, Object, Array, String, isFinite, console, Infinity,
    document: { getElementById: () => null }, setTimeout: () => 0, nowStr: () => '00:00:00',
    lmsrP: p => p.qYes / (p.qYes + p.qNo), _agentPairVote: (a, pr, fb) => (c.__votes && typeof c.__votes[a.id] === 'number') ? c.__votes[a.id] : fb };
  c.window = c; vm.createContext(c);
  vm.runInContext('const FIT_KEEP = 240;\nfunction _fitWindow(){ return 60; }\n' + fnText(S03, 'recallMemory') + '\n' + between(S03, 'const METAPHOR_TEMPLATES', 'function recallMemory('), c);
  if (opts.module !== false) vm.runInContext(MOD, c);
  return c;
}
// un souvenir au contexte du moment (lmsr 0,6 ; tendance up) : ressemblance forte
const ep = (won, v, cyc, extra) => Object.assign({ won, pnl: won ? 0.5 : -0.5, pair: 'BTC/USDT', cycle: cyc, time: 't', metaphor: 'm', recalled: 0,
  context: { lmsrProb: 0.6, agentScore: v, agentConf: 0.6, fitness: 400, pairTrend: 'up' } }, extra || {});
// souvenir lointain (contexte différent) : rappelé seulement s'il n'y a rien de mieux
const epLoin = (won, cyc) => ({ won, pnl: 0, pair: 'ETH/USDT', cycle: cyc, time: 't', metaphor: 'm', recalled: 0, context: { lmsrProb: 0.1, agentScore: -1, agentConf: 0.5, fitness: 350, pairTrend: 'down' } });
function run10f(c, src, votes) {
  c._votes = votes; vm.runInContext('var _voteOf = a => (typeof _votes[a.id] === "number") ? _votes[a.id] : 0;\n(function(){\n' + BLOC(src) + '\n  globalThis.__out = { memBias, memBiasCnt };\n})();', c);
  return c.__out;
}

console.log('── M1 · module ──');
T('M1 longueurs, avance, plafond de garde', () => {
  const c = ctx('paperReal'), M = c._mem;
  assert.deepStrictEqual(Array.from(M.rungs(0)), []); assert.deepStrictEqual(Array.from(M.rungs(1)), [1]);
  assert.deepStrictEqual(Array.from(M.rungs(20)), [1, 2, 4, 8, 16]); assert.deepStrictEqual(Array.from(M.rungs(40)), [1, 2, 4, 8, 16, 32]);
  assert.deepStrictEqual(Array.from(M.rungs(239)), [1, 2, 4, 8, 16, 32, 64, 128]); assert.deepStrictEqual(Array.from(M.rungs(240)), [1, 2, 4, 8, 16, 32, 64, 128, 240]);
  assert.strictEqual(M.edge('', 60), 0); assert.strictEqual(M.edge('1|1|1|1', 60), 4 / 6); assert.strictEqual(M.edge('1111', 60), 1 / 3, 'une bougie = une preuve'); assert.strictEqual(M.edge('1100', 60), 0);
  assert.strictEqual(M.edge('0|'.repeat(100).slice(0, -1), 60), -60 / 62, 'lue sur la fenêtre de jugement'); assert.ok(Math.abs(M.edge('110|1|0000', 60) - ((1 / 3) + 1 - 1) / 5) < 1e-12, 'par bougie : moyenne de ses notes');
  const a = { id: 'x', memory: [] };
  assert.strictEqual(M.state(a).k, 20, 'départ : la longueur d\'avant'); assert.strictEqual(M.cap(a), 40);
  a._mem.k = 1; assert.strictEqual(M.cap(a), 2); a._mem.k = 128; assert.strictEqual(M.cap(a), KEEP); a._mem.k = 240; assert.strictEqual(M.cap(a), KEEP);
  assert.strictEqual(M.weight({ id: 'y' }), 0, 'sans preuve : poids 0');
  assert.ok(/<script src="js\/03m-memoire-apprise\.js\?v=/.test(HTML) && HTML.indexOf('js/03m-memoire-apprise.js') > HTML.indexOf('js/03-per-pair-position-buttons-controls-buid.js'), 'chargé par la page, après 03');
});

console.log('── M2 · 10f en EV ──');
T('M2a sans preuve : la mémoire ne pèse rien ; prédictions de toutes les longueurs posées sur la photo', () => {
  const c = ctx('paperReal');
  const mem = []; for (let i = 0; i < 20; i++) mem.push(epLoin(i % 2 === 0, 500 + i)); mem.push(ep(true, 0.4, 990));
  const a = { id: 'macro_v1', fitness: 900, memory: mem };
  c.S.agents = [a, { id: 'bot', isBot: true, memory: [ep(true, 0.4, 999)] }]; c.ps._voteSnap = { px: 100, votes: { macro_v1: 0.4 } };
  const o = run10f(c, S10F, { macro_v1: 0.4 });
  assert.strictEqual(o.memBiasCnt, 1, 'le souvenir proche est rappelé'); assert.strictEqual(o.memBias, 0, 'sans preuve : poussée nulle');
  const p = c.ps._voteSnap.mem.macro_v1;
  assert.deepStrictEqual(Object.keys(p.p).map(Number), [1, 2, 4, 8, 16]); assert.strictEqual(p.p[1], 1, 'le plus récent (juste) rappelé dès la longueur 1');
  assert.strictEqual(p.k, 20); assert.strictEqual(p.l, 1); assert.strictEqual(p.c, null, 'photo sans bougie (AA) : bougie inconnue');
  assert.ok(!c.ps._voteSnap.mem.bot, 'les bots n\'ont pas de mémoire de décision');
  assert.strictEqual(mem[20].recalled, 1, 'le rappel appliqué est compté'); assert.strictEqual(mem[0].recalled, 0);
  c.ps._voteSnap = { px: 100, votes: {}, k: 1796513400000 }; run10f(c, S10F, { macro_v1: 0.4 }); assert.strictEqual(c.ps._voteSnap.mem.macro_v1.c, 1796513400000, 'la bougie de la photo (EV / RE)');
});
T('M2b avec preuve : poussée = force × avance × vote ; souvenir FAUX sur vote vendeur → vers l\'achat (témoin : l\'ancienne formule vendait) ; avance négative → inversée', () => {
  const mk = (won, v, live) => { const c = ctx('paperReal'); const a = { id: 'm', fitness: 1500, memory: [ep(won, v, 990)], _mem: { v: 1, k: 20, rec: {}, live, n: live.length } }; c.S.agents = [a]; c.ps._voteSnap = {}; return c; };
  const sim1 = (v) => { const lm = 1 - Math.abs(0.6 - 0.6), tr = 1, sg = 1 - Math.abs(v - v) / 2, rec = Math.min(1, 990 / 1000) * 0.3 + 0.7; return (lm * 0.4 + tr * 0.35 + sg * 0.25) * rec; };
  const e40 = 40 / 42, L1 = '1|'.repeat(40).slice(0, -1), L0 = '0|'.repeat(40).slice(0, -1);
  let c = mk(true, 0.5, L1); let o = run10f(c, S10F, { m: 0.5 });
  assert.ok(Math.abs(o.memBias - sim1(0.5) * e40 * 0.5) < 1e-12, 'juste, vote acheteur → achat : ' + o.memBias);
  c = mk(false, -0.5, L1); o = run10f(c, S10F, { m: -0.5 });
  assert.ok(o.memBias > 0 && Math.abs(o.memBias - sim1(-0.5) * e40 * 0.5) < 1e-12, 'faux, vote vendeur → vers l\'achat : ' + o.memBias);
  if (S10F_AVANT) { const c0 = ctx('paperReal', { module: false }); c0.S.agents = [{ id: 'm', fitness: 1500, memory: [ep(false, -0.5, 990)] }]; const o0 = run10f(c0, S10F_AVANT, { m: -0.5 }); assert.ok(o0.memBias < 0, 'témoin : l\'ancien 10f poussait vers la VENTE : ' + o0.memBias); }
  c = mk(true, 0.5, L0); o = run10f(c, S10F, { m: 0.5 });
  assert.ok(o.memBias < 0 && Math.abs(o.memBias + sim1(0.5) * e40 * 0.5) < 1e-12, 'mémoire qui se trompe → poussée inversée : ' + o.memBias);
  c = mk(true, 0.5, L1); c.S.tradingMode = 'sim'; o = run10f(c, S10F, { m: 0.5 }); assert.ok(o.memBias > 0, 'AA : même règle que l\'EV');
});

T('M2c le rappel de la longueur retenue = VRAI 03 recallMemory sur ses K derniers souvenirs (égalité : le plus ancien ; plus récent lointain)', () => {
  const R = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(5);
  let diff = 0;
  for (let s = 0; s < 60; s++) {
    const c = ctx('paperReal'), n = 1 + Math.floor(R() * 50), mem = [];
    for (let i = 0; i < n; i++) mem.push({ won: R() < 0.5, pnl: 0, pair: 'BTC/USDT', cycle: 500 + i * 9, time: 't', metaphor: 'm', recalled: 0, context: { lmsrProb: R(), agentScore: R() * 2 - 1, agentConf: 0.5, fitness: 300, pairTrend: R() < 0.5 ? 'up' : 'down' } });
    if (s % 3 === 0 && n > 2) { mem[n - 1].context = { lmsrProb: 0.0, agentScore: -1, agentConf: 0.5, fitness: 300, pairTrend: 'down' }; }   // le plus récent : lointain
    const v = R() * 2 - 1, K = [1, 4, 20, 240][s % 4];
    const a = { id: 'a', memory: mem, _mem: { v: 1, k: K, rec: {}, live: '', n: 0 } };
    c.ps._voteSnap = {};
    const r = c._mem.decide(a, 'BTC/USDT', v, c.ps);
    const ref = vm.runInContext('recallMemory', c)({ memory: JSON.parse(JSON.stringify(mem.slice(-Math.min(K, n)))) }, 'BTC/USDT', v);
    if (!ref) assert.strictEqual(r, null, 'scénario ' + s);
    else { assert.ok(r, 'scénario ' + s); assert.strictEqual(r.strength, ref.strength); assert.strictEqual(r.memory.cycle, ref.memory.cycle, 'même souvenir'); }
    if (ref && mem[n - 1].cycle !== ref.memory.cycle) diff++;
    assert.ok(mem.every(e => e.recalled === 0), 'decide ne compte pas « rappelé »');
  }
  assert.ok(diff >= 10, 'témoin : le souvenir rappelé n\'est souvent pas le plus récent (' + diff + ')');
  // égalité exacte : deux souvenirs identiques, l'ancien juste, le récent faux → l'ancien, comme 03 recallMemory
  const c = ctx('paperReal'); c.ps._voteSnap = {};
  const a = { id: 'a', memory: [ep(true, 0.3, 900), ep(false, 0.3, 900)] };
  const r = c._mem.decide(a, 'BTC/USDT', 0.3, c.ps);
  assert.strictEqual(r.memory.won, true); assert.strictEqual(c.ps._voteSnap.mem.a.l, 1); assert.strictEqual(c.ps._voteSnap.mem.a.p[1], -1, 'longueur 1 : le seul récent');
});
console.log('── M3 · 10f en RE : inchangé ──');
T('M3 RE : poussée identique à l\'ancien 10f sur les 20 derniers souvenirs ; module absent → ancien 10f à l\'identique', () => {
  assert.ok(S10F_AVANT, '10f d\'avant introuvable (git ou banc-fixtures/sans-memoire.js)');
  const R = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(7);
  let vus = 0;
  for (let s = 0; s < 40; s++) {
    const n = 20 + Math.floor(R() * 60), votes = {}, agents = [], agents0 = [];
    for (let j = 0; j < 6; j++) {
      const id = 'a' + j, mem = [];
      for (let i = 0; i < n; i++) mem.push({ won: R() < 0.5, pnl: 0, pair: 'BTC/USDT', cycle: 400 + i * 7, time: 't', metaphor: 'm', recalled: 0, context: { lmsrProb: R(), agentScore: R() * 2 - 1, agentConf: 0.5, fitness: 300, pairTrend: R() < 0.5 ? 'up' : 'down' } });
      votes[id] = R() * 2 - 1;
      agents.push({ id, fitness: 100 + Math.floor(R() * 1200), memory: mem, _mem: { v: 1, k: [1, 4, 64, 240][j % 4], rec: {}, live: '1'.repeat(30), n: 30 } });
      agents0.push({ id, fitness: agents[j].fitness, memory: JSON.parse(JSON.stringify(mem.slice(-20))) });
    }
    const c = ctx('real'); c.S.agents = agents; c.ps._voteSnap = {};
    const c0 = ctx('real', { module: false }); c0.S.agents = agents0;
    const o = run10f(c, S10F, votes), o0 = run10f(c0, S10F_AVANT, votes);
    assert.strictEqual(o.memBias, o0.memBias, 'scénario ' + s); assert.strictEqual(o.memBiasCnt, o0.memBiasCnt); if (o0.memBias !== 0) vus++;
    agents.forEach((a, j) => assert.deepStrictEqual(a.memory.slice(-20).map(e => e.recalled), agents0[j].memory.map(e => e.recalled), 'compteurs « rappelé »'));
    assert.ok(Object.keys(c.ps._voteSnap.mem).length === 6, 'RE : prédictions quand même posées (mesure)');
    // module absent : le nouveau 10f = l'ancien, sur la même mémoire
    const c1 = ctx('paperReal', { module: false }), c2 = ctx('paperReal', { module: false });
    c1.S.agents = JSON.parse(JSON.stringify(agents0)); c2.S.agents = JSON.parse(JSON.stringify(agents0));
    assert.strictEqual(run10f(c1, S10F, votes).memBias, run10f(c2, S10F_AVANT, votes).memBias);
  }
  assert.ok(vus >= 30, 'témoin : la comparaison voit une poussée non nulle (' + vus + '/40 scénarios)');
});

console.log('── M4 · jugement et apprentissage ──');
T('M4a VRAI 03 _dcForwardJudge passe les prédictions de la photo ; learnFromOutcome appelle _memJudged après enrichMemory (deux branches)', () => {
  const seen = [];
  const c = { S: { realPairCycle: {} }, window: {}, Math, Number, isFinite, console };
  c.window = c; vm.createContext(c);
  c._thRealLike = () => false; c._dcJudgeComposite = () => {}; c.learnFromOutcome = (src, mv, pair) => seen.push([src, mv, pair, c.window.__voteOverride]);
  vm.runInContext(fnText(S03, '_dcForwardJudge'), c);
  const mem = { macro_v1: { p: { 1: 1 }, l: 1, k: 20 } };
  const ps = { price: 101, _voteSnap: { px: 100, votes: { macro_v1: 0.4 }, comp: 0.1, mem } };
  assert.strictEqual(c._dcForwardJudge('BTC/USDT', ps), 1);
  assert.strictEqual(seen.length, 1); assert.strictEqual(seen[0][0], 'cycle'); assert.strictEqual(seen[0][3].mem, mem); assert.strictEqual(c.window.__voteOverride, null, 'posé le temps du jugement');
  const L = fnText(S03, 'learnFromOutcome');
  assert.strictEqual(L.split("enrichMemory(a, true, pnlPct, pair);\n      if (typeof _memJudged === 'function') _memJudged(a, aligned); else if(a.memory.length > 20) a.memory.shift();").length, 2);
  assert.strictEqual(L.split("enrichMemory(a, false, pnlPct, pair);\n      if (typeof _memJudged === 'function') _memJudged(a, aligned); else if(a.memory.length > 20) a.memory.shift();").length, 2);
  assert.strictEqual((L.match(/a\.memory\.length > 20\) a\.memory\.shift\(\)/g) || []).length, 2, 'repli sans module : l\'ancienne coupe');
});
T('M4b la longueur retenue s\'apprend (seule la longueur 64 prédit → 64) ; égalité → on garde ; avance = prédictions réellement faites', () => {
  const c = ctx('paperReal'), M = c._mem, a = { id: 'a', memory: [] };
  const R = (seed => () => (seed = (seed * 48271) % 2147483647) / 2147483647)(3);
  for (let t = 0; t < 200; t++) {
    const aligned = R() < 0.5, p = {}; [1, 2, 4, 8, 16, 32, 64, 128].forEach(k => { p[k] = (k === 64) ? (aligned ? 1 : -1) : (R() < 0.5 ? 1 : -1); });
    const K = M.state(a).k, live = (K === 64) ? p[64] : (R() < 0.5 ? 1 : -1);
    c.window.__voteOverride = { pair: 'BTC/USDT', votes: {}, mem: { a: { p, l: live, k: K } } };
    M.judged(a, aligned);
  }
  c.window.__voteOverride = null;
  assert.strictEqual(a._mem.k, 64, 'retenue : ' + a._mem.k); assert.strictEqual(M.cap(a), 128);
  assert.ok(M.weight(a) > 0.9, 'avance hors échantillon : ' + M.weight(a)); assert.strictEqual(a._mem.rec['64'].replace(/\|/g, '').length, 200, 'bougie inconnue : chaque note est la sienne');
  // égalité : on garde la longueur en place
  const b = { id: 'b', memory: [], _mem: { v: 1, k: 8, rec: { 8: '1100', 2: '1100' }, live: '', n: 0 } };
  c.window.__voteOverride = { mem: { b: { p: { 2: 1, 8: 1 }, l: 1, k: 8 } } }; M.judged(b, true); assert.strictEqual(b._mem.k, 8, 'égalité : gardée');
  const d = { id: 'd', memory: [], _mem: { v: 1, k: 2, rec: { 2: '1100', 8: '1100' }, live: '', n: 0 } };
  c.window.__voteOverride = { mem: { d: { p: { 2: 1, 8: 1 }, l: 1, k: 2 } } }; M.judged(d, true); assert.strictEqual(d._mem.k, 2, 'égalité avec une plus longue : gardée');
  const e = { id: 'e', memory: [], _mem: { v: 1, k: 20, rec: { 4: '1', 16: '1', 1: '0' }, live: '', n: 0 } };
  c.window.__voteOverride = { mem: { e: { p: { 4: 1, 16: 1, 1: -1 }, l: 1, k: 20 } } }; M.judged(e, true); assert.strictEqual(e._mem.k, 4, 'longueur en place sans note : la plus courte des meilleures');
  // pas de rappel (0) : pas de note
  c.window.__voteOverride = { mem: { b: { p: { 2: 0, 8: 0 }, l: 0, k: 8 } } }; M.judged(b, true); assert.strictEqual(b._mem.rec['8'], '1100|1'); assert.strictEqual(b._mem.live, '1');
  // jugement hors photo (fermeture de position) : rien noté
  c.window.__voteOverride = { pair: 'BTC/USDT', votes: {} }; M.judged(b, false); assert.strictEqual(b._mem.live, '1');
});
T('M4c monde sans information : le poids reste proche de 0 (moyenne de 30 analystes) ; monde à l\'envers : négatif', () => {
  const c = ctx('paperReal'), M = c._mem;
  const R = (seed => () => (seed = (seed * 48271) % 2147483647) / 2147483647)(11);
  const run = (fn) => { let tot = 0; for (let n = 0; n < 30; n++) { const a = { id: 'z' + n, memory: [] }; for (let t = 0; t < 120; t++) { const al = R() < 0.5, p = {}; [1, 2, 4, 8, 16].forEach(k => { p[k] = fn(al); }); c.window.__voteOverride = { mem: { [a.id]: { p, l: p[Math.min(16, M.state(a).k)] || p[16], k: M.state(a).k } } }; M.judged(a, al); } tot += M.weight(a); } c.window.__voteOverride = null; return tot / 30; };
  const w0 = run(() => (R() < 0.5 ? 1 : -1)); assert.ok(Math.abs(w0) < 0.06, 'sans information : ' + w0);
  const w1 = run(al => (R() < 0.8 ? (al ? -1 : 1) : (al ? 1 : -1))); assert.ok(w1 < -0.4, 'à l\'envers : ' + w1);
});

T('M4d une bougie = une preuve (constat app 06/12 : 11 paires fausses d\'une bougie → −0,85) : 11 fausses de la même bougie → −1/3 ; une bougie juste ensuite → 0 ; notes d\'avant sans séparateur = une bougie', () => {
  const c = ctx('paperReal'), M = c._mem, a = { id: 'a', memory: [] };
  const jug = (cand, ok, n) => { for (let i = 0; i < n; i++) { c.window.__voteOverride = { mem: { a: { p: { 1: 1, 2: 1 }, l: 1, k: 20, c: cand } } }; M.judged(a, ok); } };
  jug(1796513400000, false, 11);
  assert.strictEqual(a._mem.live, '00000000000'); assert.ok(Math.abs(M.weight(a) + 1 / 3) < 1e-12, 'une bougie : ' + M.weight(a));
  assert.ok(Math.abs(M.edge('00000000000', 60) - (-11 / 13)) > 0.4, 'témoin : compté par note, −0,85');
  jug(1796514300000, true, 11);
  assert.strictEqual(a._mem.live, '00000000000|11111111111'); assert.strictEqual(M.weight(a), 0);
  assert.strictEqual(a._mem.rec['1'], '00000000000|11111111111');
  const q = M.summary(a); assert.strictEqual(q.bougies, 2); assert.strictEqual(q.n, 22); assert.strictEqual(q.justes, 11);
  const b = { id: 'b', memory: [], _mem: { v: 1, k: 20, rec: {}, live: '00000000000', n: 11 } };   // notes de 20261206a (sans séparateur)
  assert.ok(Math.abs(M.weight(b) + 1 / 3) < 1e-12);
  c.window.__voteOverride = { mem: { b: { p: { 1: 1 }, l: 1, k: 20, c: 1796514300000 } } }; M.judged(b, true); assert.strictEqual(b._mem.live, '00000000000|1');
  c.window.__voteOverride = null;
});
console.log('── M5 · garde, sauvegarde, purge ──');
T('M5a VRAI 03 enrichMemory : 20 → 40 puis stable ; retenue qui baisse → rien d\'effacé ; au plus FIT_KEEP', () => {
  const c = ctx('paperReal');
  const a = { id: 'a', name: 'A', type: 'x·y', domain: 'd', source: 's/t', score: 0.2, conf: 0.6, fitness: 400, memory: [] };
  c.S.agents = [a];
  for (let i = 0; i < 20; i++) a.memory.push(ep(true, 0.1, i));
  const add = n => { for (let i = 0; i < n; i++) { vm.runInContext('enrichMemory(S.agents[0], true, 0.3, "BTC/USDT")', c); c._mem.judged(a, true); } };
  add(30); assert.strictEqual(a.memory.length, 40, 'départ 20 : grandit jusqu\'à 40');
  a._mem.k = 1; add(10); assert.strictEqual(a.memory.length, 40, 'retenue 1 : rien d\'effacé');
  a._mem.k = 128; add(300); assert.strictEqual(a.memory.length, KEEP, 'au plus FIT_KEEP');
  a.memory = a.memory.concat(a.memory.slice(0, 50)); c._mem.judged(a, true); assert.strictEqual(a.memory.length, KEEP, 'trop long (import) : ramené à FIT_KEEP');
  assert.strictEqual(c.S.globalMemoryPool.length <= 80, true);
});
T('M5b sauvegarde et rechargement : agentMemories jusqu\'à FIT_KEEP, agents[]._mem ; purge : texte entier aux 5 plus RÉCENTS (témoin : avant, aux 5 plus vieux)', () => {
  assert.ok(S9B1.includes("(S.agents || []).map(a => [a.id, (a.memory || []).slice(-((typeof _memKeepMax === 'function') ? _memKeepMax() : 30))])"));
  assert.ok(S9B1.includes("_mem:           (a._mem && typeof a._mem === 'object') ? a._mem : null,"));
  assert.ok(S9B1.includes("memory:         (a.memory         || []).slice(-20),"), 'agents[].memory : inchangé (la copie longue est agentMemories)');
  assert.ok(S9B2.includes("a._mem           = (sa._mem && typeof sa._mem === 'object' && sa._mem.v === 1) ? sa._mem : null;"));
  assert.ok(S9B2.includes('if (snap.agentMemories[a.id]) a.memory = snap.agentMemories[a.id];'), 'la mémoire longue est relue');
  const purge = src => { const S = { agents: [{ memory: Array.from({ length: 30 }, (_, i) => ({ metaphor: 'x'.repeat(200) + i })) }], agentMemories: {}, walletStore: {} };
    const c = { S, Array, Object, Math, console, window: {} }; vm.createContext(c); vm.runInContext(between(src, 'var _TRADES_GARDES_PAR_PAIRE', 'function _auraRotatePurge') + fnText(src, '_auraRotatePurge') + '\n_auraRotatePurge();', c); return S.agents[0].memory.map(e => e.metaphor.length); };
  const L = purge(S9B2); assert.deepStrictEqual(L.slice(-5), [202, 202, 202, 202, 202], 'les 5 plus récents gardent leur texte'); assert.ok(L.slice(0, 25).every(n => n === 61));
  const avant = (() => { try { return cp.execSync('git show ecf56f6:js/09b2-save-load.js', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString(); } catch (e) { try { return require('./banc-fixtures/sans-memoire.js')(S9B2, 'js/09b2-save-load.js'); } catch (e2) { return null; } } })();
  if (avant) { const L0 = purge(avant); assert.deepStrictEqual(L0.slice(0, 5), [201, 201, 201, 201, 201], 'témoin : avant, les 5 plus VIEUX gardaient le texte'); assert.strictEqual(L0[29], 61); }
});

console.log('\n' + (fail ? '❌' : '✅') + ' ' + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
