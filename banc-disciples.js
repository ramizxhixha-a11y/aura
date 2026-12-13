// banc-disciples.js — [GO DISCIPLES · 11/12/2026] LA RÈGLE BOTS / DISCIPLES (Rams 11/12 20:19 → 20:40, REGLE-BOTS-DISCIPLES.md, SUIVI S20)
// Le VRAI js/12b-regle-disciples.js dans une vm, avec les vraies fonctions de 12 (pépinière) et de 03 (_dcConsensus, _fitCurrent, _fitOf…).
//   A · la décision : seuls les bots votent ; le bot pèse ses disciples (crédibilité) ; veto ; poids des bots ; repli sans poids ; signal inversé
//   B · le résultat final : net après frais, paie ≤ 50 / retrait ≤ 25 à la taille, plafonds 1 500 / 1 800, veto, « juste sans être suivi »,
//       série, échelon, préparation, remplacement (résultats positifs seuls), fin de période, école et écran muets
//   C · les T$ : 03 _fitCurrent rend la valeur en place pour un bot / un disciple assis ; l'Évolueur ne recycle pas un disciple assis ; branchements.
//       03 n'est PAS retouché : 12b enveloppe ses trois portes (_dcConsensus, _fitCurrent, _evoOk), comme 18b enveloppe _thLevel
//   D · TÉMOINS : chaque mutant retire UNE règle — le scénario doit le voir
//   E · après le battement de la décision : plus de photo (une ouverture à la main ne vaut aucun T$)
// Limite dite : les crochets de 02, 09c et 10f sont vérifiés au texte ici ; ils ne s'exécutent que sur l'app (vérification serveur après livraison).
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }
const pres = (a, b, tol) => typeof a === 'number' && isFinite(a) && Math.abs(a - b) <= (tol || 1e-9);
function fnSrc(src, name) {
  const m = new RegExp('(^|\\n)[ \\t]*function ' + name.replace(/\$/g, '\\$') + '\\s*\\(').exec(src); assert.ok(m, 'fonction absente : ' + name);
  const start = m.index + m[1].length, st = [];
  for (let i = src.indexOf('{', src.indexOf(')', start)); i < src.length; i++) {
    const c = src[i], n2 = src[i + 1], top = st[st.length - 1];
    if (top === 't') { if (c === '\\') { i++; continue; } if (c === '`') { st.pop(); continue; } if (c === '$' && n2 === '{') { st.push('x'); i++; } continue; }
    if (c === '/' && n2 === '/') { i = src.indexOf('\n', i); continue; }
    if (c === '/' && n2 === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === '"' || c === "'") { i++; while (i < src.length && src[i] !== c) { if (src[i] === '\\') i++; i++; } continue; }
    if (c === '`') { st.push('t'); continue; }
    if (c === '{') { st.push('b'); continue; }
    if (c === '}') { st.pop(); if (!st.length) return src.slice(start, i + 1); }
  }
  throw new Error('fin introuvable : ' + name);
}
const s12b = rd('js/12b-regle-disciples.js'), s12 = rd('js/12-bots-disciples.js'), s03 = rd('js/03-per-pair-position-buttons-controls-buid.js');
const s02 = rd('js/02-state-init.js'), s09c = rd('js/09c-auto-open.js'), s10f = rd('js/10f-resolveur-cycle.js'), s9b1 = rd('js/09b1-build-snapshot.js'), s9b2 = rd('js/09b2-save-load.js');
const s19c = rd('js/19c-lien.js'), html = rd('AURA8_v118.html'), s12c = rd('js/12c-bot-fibonacci.js'), s18 = rd('js/18-fibonacci-lecture.js');
const BOTS = ['exec_bot_v1', 'risk_bot_v1', 'arb_bot_v1', 'scalper_bot_v1', 'fiscal_bot_v1', 'dca_bot_v1', 'rescue_bot_v1', 'rebalance_bot_v1', 'smart_sizer_v1'];
const SRC12 = ['_assignableHybrids', '_allSeatIds', '_pepiniere'].map(n => fnSrc(s12, n)).join('\n');
const SRC03 = ['_fitWindow', '_fitScale', '_fitProven', '_fitOf', '_fitCurrent', '_dcConsensus', '_evoOk'].map(n => fnSrc(s03, n)).join('\n');

// Un monde : 9 bots, des analystes « Hybrid » (assis ou en pépinière). m = poids mesuré (03) d'un analyste ; votes = vote sur la paire.
function monde(src12b, opt) {
  opt = opt || {};
  const S = { tradingMode: 'paperReal', agents: [], botDisciples: {}, pairStates: { 'A/USDT': { price: 100 } }, chainLog: [], discipleAngles: {}, discipleTasks: {} };
  BOTS.forEach(b => { S.agents.push({ id: b, name: 'Bot ' + b, isBot: true, fitness: 350, _judgments: [] }); S.botDisciples[b] = [null, null, null]; });
  const an = (id, m, f) => { S.agents.push({ id, name: 'Hybrid ' + id, fitness: f || 350, _m: m || 0, _judgments: [] }); return id; };
  const votes = {}, env = { atr: 0.01, cout: 0.2, view: {}, mode: 'bg', hz: {} };
  const c = { S, Math, Number, Object, Array, JSON, isFinite, String, Date, Set, console, Promise, window: {}, votes, env, FIT_WINDOW: 60, FIT_MIN_N: 5, FIT_KEEP: 240,
    _DISCIPLE_BOTS: BOTS.slice(), _DC_BOTS: ['scalper_bot_v1', 'arb_bot_v1', 'dca_bot_v1'], ROSTER_TIERS: { guardians: [] },
    _dcMerit: a => (a && a._m) || 0, _dcMeritHz: id => (id in env.hz ? env.hz[id] : null), _vjMode: () => env.mode, _fjMode: () => 'bg', _fitHz: () => null,
    _botView: (b) => (env.view[b] ? { dir: env.view[b] } : null), _botAtrPct: () => env.atr, _coutPairePct: () => env.cout, _mktOn: () => false, _dcVoice: () => ({ _judgments: [] }), _evoLevels: () => null,
    nowStr: () => 'hh:mm', rndHash: () => 'h', notes: [] };
  vm.createContext(c);
  vm.runInContext(SRC12 + '\n' + SRC03 + '\nfunction _thNote(pair) { notes.push(pair); return true; }', c);
  if (src12b) vm.runInContext(src12b, c);
  const api = { S, c, votes, env, an,
    seat: (bot, ids) => { S.botDisciples[bot] = [ids[0] || null, ids[1] || null, ids[2] || null]; },
    ag: id => S.agents.find(a => a.id === id),
    voteOf: a => votes[a.id] || 0,
    decide: () => c.window._bdDecide('A/USDT', a => votes[a.id] || 0, { C: 0.111, C1: 0.1, Ch: 0.2 }),
    cons: () => vm.runInContext("_dcConsensus('A/USDT', a => votes[a.id] || 0, null)", c),
    ouvre: side => ({ id: 'p' + Math.random(), pair: 'A/USDT', side: side, _bd: c.window._bdPhoto('A/USDT', side) }),
    juge: (pos, pct) => c.window._bdJuge(pos, 0, pct),
    R: () => S.bdRegle };
  return api;
}
// un monde simple : exec a deux disciples d1 (poids 0,6) et d2 (poids 0,2) ; risk a d3 (0,4) ; pépinière p1…p7
function simple(src) {
  const w = monde(src || s12b);
  w.an('d1', 0.6); w.an('d2', 0.2); w.an('d3', 0.4); for (let i = 1; i <= 7; i++) w.an('p' + i, 0.9, 300 + i);
  w.seat('exec_bot_v1', ['d1', 'd2']); w.seat('risk_bot_v1', ['d3']);
  return w;
}
// joue n résultats : votes posés, décision, ouverture dans le sens `side`, fermeture à pct (mouvement brut en %)
function tour(w, votes, side, pct) { Object.keys(w.votes).forEach(k => delete w.votes[k]); Object.assign(w.votes, votes); const d = w.decide(); const p = w.ouvre(side); return { d, p, r: w.juge(p, pct) }; }

// ── le Bot Fibonacci (12c) : le monde simple + le vrai lecteur de 18 + des bougies réelles 1 h qui donnent LONG au recul 55 (montée 100 → 200, repli à 150) ──
function bougies(ms, fin) {
  const out = []; for (let i = 0; i < 60; i++) { const c = i <= 40 ? 100 + i * 2.5 : 200 - (i - 40) * (50 / 19); out.push({ ts: fin - (60 - i) * ms, o: c, h: c + 1, l: c - 1, c: c }); }
  return out;
}
function fibMonde(src12b, src12c) {
  const w = simple(src12b);
  vm.runInContext(fnSrc(s18, '_fibRead') + '\nwindow._fibRead = _fibRead;', w.c);
  vm.runInContext(src12c || s12c, w.c);
  w.S.realCandles = { 'A/USDT': { '1h': bougies(3600000, Date.now() - 1000) } };
  return w;
}
// période de 10 : 6 longs gagnants (d1 payé, d2 en veto), puis 4 longs perdants décidés par risk / arb / dca contre l'avis de d2 (juste sans être suivi)
function periodeRaison(src) {
  const w = simple(src); w.an('d5', 0.9); w.an('d6', 0.9); w.seat('arb_bot_v1', ['d5']); w.seat('dca_bot_v1', ['d6']); w.S.fitWindowRule = { armed: true, window: 10 };
  for (let i = 0; i < 6; i++) tour(w, { d1: 0.5, d2: 0.01, d3: 0.5, d5: 0.5, d6: 0.5 }, 'long', 2);
  for (let i = 0; i < 4; i++) tour(w, { d1: 0.01, d2: -0.5, d3: 0.5, d5: 0.5, d6: 0.5 }, 'long', -2);
  return w;
}
console.log('▶ banc-disciples');
// ── A · LA DÉCISION ──
T('A1 · SEULS LES BOTS VOTENT : un analyste en pépinière (poids 0,9, vote +1) ne pèse rien ; règle débranchée (témoin) : il pèse — vraie _dcConsensus de 03', () => {
  const w = simple(); Object.assign(w.votes, { d1: -0.5, d2: -0.5, d3: -0.5, p1: 1, p2: 1, p3: 1, p4: 1, p5: 1, p6: 1, p7: 1 });
  const r = w.cons();
  assert.strictEqual(r.mode, 'bots'); assert.ok(pres(r.C, -0.5), 'C = ' + r.C + ' : les 7 de la pépinière (+1) ne comptent pas');
  assert.ok(r.anc > 0, 'la décision d\'avant (tous les analystes) aurait été positive : ' + r.anc);
  assert.ok(w.S.pairStates['A/USDT']._dcVj && w.S.pairStates['A/USDT']._dcVj.v.length === 10, 'les votes de toutes les voix restent notés (mesure gardée)');
  w.S.bdRegle.on = 0; const r0 = w.cons();
  assert.ok(r0.mode !== 'bots' && r0.C > 0, 'témoin : règle débranchée → décision d\'avant (' + r0.C + ')');
});
T('A2 · LE BOT JUGE SES DISCIPLES : sans bilan auprès de lui, le poids mesuré (0,6 contre 0,2) ; avec ≥ 5 résultats auprès de lui, SON bilan (d2 juste, d1 faux → d2 l\'emporte)', () => {
  const w = simple(); Object.assign(w.votes, { d1: 0.5, d2: -0.5 });
  let v = w.c.window._bdRegle.voteBot('exec_bot_v1', 'A/USDT', w.voteOf);
  assert.ok(pres(v.V, (0.6 * 0.5 - 0.2 * 0.5) / 0.8) && v.o === 1, 'd1 l\'emporte au poids mesuré : ' + v.V);
  w.R().dis['exec_bot_v1|d1'] = { j: [1, 1, 1, 1, 1].map(() => ({ s: -1, w: 1 })), serie: 0, ech: 0, prep: null, veto: 0, avis: 0, gain: 0 };
  w.R().dis['exec_bot_v1|d2'] = { j: [1, 1, 1, 1, 1].map(() => ({ s: 1, w: 1 })), serie: 0, ech: 0, prep: null, veto: 0, avis: 0, gain: 0 };
  v = w.c.window._bdRegle.voteBot('exec_bot_v1', 'A/USDT', w.voteOf);
  assert.ok(pres(v.V, -0.5) && v.o === -1, 'd1 (toujours faux auprès de ce bot) ne pèse plus rien, d2 décide : ' + v.V);
  w.R().dis['exec_bot_v1|d1'].j = w.R().dis['exec_bot_v1|d1'].j.slice(0, 4);   // 4 résultats : pas encore un bilan
  assert.ok(pres(w.c.window._bdRegle.credibilite('exec_bot_v1', w.ag('d1')), 0.6), 'moins de 5 résultats : le poids mesuré');
  w.env.mode = 'hz'; w.env.hz.d1 = 0.33;
  assert.ok(pres(w.c.window._bdRegle.credibilite('exec_bot_v1', w.ag('d1')), 0.33), 'pesée vivante aux horizons : le poids aux horizons');
});
T('A3 · VETO : un disciple pas prêt (|vote| < 0,03) ne donne pas de sens et RETIENT son bot (compté au diviseur) ; tous en veto → le bot ne vote pas', () => {
  const w = simple(); Object.assign(w.votes, { d1: 0.5, d2: 0.02 });
  let v = w.c.window._bdRegle.voteBot('exec_bot_v1', 'A/USDT', w.voteOf);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v.avis)), [['d1', 1], ['d2', 0]]); assert.ok(pres(v.V, 0.6 * 0.5 / 0.8), 'veto de d2 : ' + v.V);
  w.votes.d1 = 0.01; v = w.c.window._bdRegle.voteBot('exec_bot_v1', 'A/USDT', w.voteOf);
  assert.ok(v.V === 0 && v.o === 0);
});
T('A4 · POIDS DES BOTS : sans bilan = crédibilité moyenne de son équipe ; avec bilan = son bilan ; C = Σ poids × vote / Σ poids (un bot qui s\'abstient retient) ; lecture propre du Scalper ajoutée', () => {
  const w = simple(); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: -0.5 });
  let r = w.decide();   // exec : poids (0,6+0,2)/2 = 0,4, vote +0,5 ; risk : poids 0,4, vote −0,5 → C = 0
  assert.ok(pres(r.C, 0) && r.n === 2 && pres(r.den, 0.8), JSON.stringify(r));
  w.R().bots.risk_bot_v1 = { j: [1, 1, 1, 1, 1, 1].map((x, i) => ({ s: i < 5 ? 1 : -1, w: 1 })), gagne: 0, repris: 0 };   // bilan 4/6
  r = w.decide(); assert.ok(pres(r.C, (0.4 * 0.5 - (4 / 6) * 0.5) / (0.4 + 4 / 6)), 'risk pèse son bilan : ' + r.C);
  w.votes.d3 = 0; r = w.decide(); assert.ok(pres(r.C, 0.4 * 0.5 / (0.4 + 4 / 6)) && r.n === 1, 'risk s\'abstient et retient : ' + r.C);
  const w2 = simple(); w2.an('d4', 0.5); w2.seat('scalper_bot_v1', ['d4']); w2.ag('scalper_bot_v1')._m = 0.5; w2.env.view.scalper_bot_v1 = -1; Object.assign(w2.votes, { d4: 0.4 });
  const v = w2.c.window._bdRegle.voteBot('scalper_bot_v1', 'A/USDT', w2.voteOf);
  assert.ok(pres(v.V, (0.5 * 0.4 - 0.5 * 1) / 1) && v.lu === -1, 'sa lecture (−1, bilan 0,5) pèse avec l\'avis de d4 : ' + v.V);
});
T('A5 · AUCUN BOT N\'A DE POIDS (aucun disciple avec un bilan positif) : la règle ne fait pas taire le système — la décision d\'avant reste ; les avis sont quand même photographiés et jugés (les bilans se forment), puis les bots décident', () => {
  const w = monde(s12b); w.an('d1', 0); w.an('x', 0.7); w.seat('exec_bot_v1', ['d1']); Object.assign(w.votes, { d1: 0.5, x: 0.6 });
  assert.strictEqual(w.decide(), null);
  const r = w.cons(); assert.ok(r.mode !== 'bots' && pres(r.C, 0.6), 'décision d\'avant : ' + r.C);
  assert.strictEqual(w.c.window._bdOpp('A/USDT', 1), null, 'signal inversé : 10f garde son calcul');
  for (let i = 0; i < 5; i++) { w.cons(); const p = w.ouvre('long'); assert.ok(p._bd && p._bd.b.exec_bot_v1.a[0][1] === 1, 'photo prise en repli'); w.juge(p, 2); }
  assert.ok(pres(w.ag('d1').fitness, 350) && w.R().dis['exec_bot_v1|d1'].j.length === 5 && w.R().dis['exec_bot_v1|d1'].j.every(j => j.s === 1), '5 fois juste sans être suivi par son bot (qui ne lui donnait aucun crédit) : aucun T$, 5 résultats notés');
  const r2 = w.cons(); assert.ok(r2.mode === 'bots' && pres(r2.C, 0.5), 'd1 a maintenant un bilan auprès de son bot : les bots décident (' + r2.C + ')');
});
T('A6 · SIGNAL INVERSÉ : part du poids des BOTS qui votent contre la position ; règle débranchée → null (10f garde son calcul)', () => {
  const w = simple(); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: -0.5 }); w.decide();
  assert.ok(pres(w.c.window._bdOpp('A/USDT', 1), 0.5) && pres(w.c.window._bdOpp('A/USDT', -1), 0.5));
  w.votes.d3 = 0.5; w.decide(); assert.ok(pres(w.c.window._bdOpp('A/USDT', 1), 0) && pres(w.c.window._bdOpp('A/USDT', -1), 1));
  w.S.bdRegle.on = 0; assert.strictEqual(w.c.window._bdOpp('A/USDT', 1), null);
});

// ── B · LE RÉSULTAT FINAL ──
T('B1 · PAIE : disciple juste DANS LE SENS DU VOTE → payé par son bot, à la TAILLE du net (net 0,5 % pour un ATR de 1 % → 25 T$ ; ≥ 1 ATR → 50 ; ATR inconnu → 50) ; le bot aussi', () => {
  let w = simple(); let t = tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 0.7);   // net 0,7 − 0,2 = 0,5 %
  assert.ok(pres(w.ag('d1').fitness, 375) && pres(w.ag('d2').fitness, 375) && pres(w.ag('d3').fitness, 375), 'disciples +25 : ' + w.ag('d1').fitness);
  assert.ok(pres(w.ag('exec_bot_v1').fitness, 375) && pres(w.ag('risk_bot_v1').fitness, 375), 'bots +25');
  assert.ok(pres(w.ag('arb_bot_v1').fitness, 350), 'un bot sans disciple n\'a pas voté : rien');
  assert.ok(t.r.dis.payes === 3 && t.r.bots.payes === 2 && pres(w.R().dis['exec_bot_v1|d1'].gain, 25) && w.R().per.n === 1);
  w = simple(); tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 3); assert.ok(pres(w.ag('d1').fitness, 400), 'net ≥ 1 ATR : plein tarif 50');
  w = simple(); w.env.atr = null; tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 0.21); assert.ok(pres(w.ag('d1').fitness, 400), 'ATR inconnu : plein tarif');
});
T('B2 · NET APRÈS FRAIS : un trade dans le bon sens mais perdant après frais (+0,1 % brut, coût 0,2 %) = FAUX → retrait (à la taille de la perte)', () => {
  const w = simple(); tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 0.1);   // net −0,1 % → taille 0,1 → −2,5 T$
  assert.ok(pres(w.ag('d1').fitness, 347.5) && pres(w.ag('exec_bot_v1').fitness, 347.5), 'd1 ' + w.ag('d1').fitness);
  assert.strictEqual(w.R().dis['exec_bot_v1|d1'].serie, 1);
});
T('B3 · FAUX → jusqu\'à −25 ; VETO → rien (compté) ; JUSTE SANS ÊTRE SUIVI → aucun T$, noté dans la crédibilité, série remise à zéro', () => {
  const w = simple();
  // d1 +, d2 − : exec vote + (d1 pèse plus) ; d3 veto → risk ne vote pas ; long qui PERD 1,8 % (net −2 %) : d1 faux (−25), d2 avait raison sans être suivi
  let t = tour(w, { d1: 0.5, d2: -0.5, d3: 0.01 }, 'long', -1.8);
  assert.ok(pres(w.ag('d1').fitness, 325), 'd1 faux : −25 → ' + w.ag('d1').fitness);
  assert.ok(pres(w.ag('d2').fitness, 350) && w.R().dis['exec_bot_v1|d2'].j.length === 1 && w.R().dis['exec_bot_v1|d2'].j[0].s === 1, 'd2 juste sans être suivi : 0 T$, noté +1');
  assert.ok(pres(w.ag('d3').fitness, 350) && w.R().dis['risk_bot_v1|d3'].veto === 1 && w.R().dis['risk_bot_v1|d3'].j.length === 0, 'veto : rien, compté');
  assert.ok(pres(w.ag('exec_bot_v1').fitness, 325) && pres(w.ag('risk_bot_v1').fitness, 350), 'exec a voté faux : −25 ; risk n\'a pas voté : rien');
  assert.ok(t.r.dis.nonSuivi === 1 && t.r.dis.veto === 1 && t.r.dis.repris === 1);
  // d2 était contre un long qui GAGNE : il s'est trompé au résultat final → retrait
  tour(w, { d1: 0.5, d2: -0.5, d3: 0.01 }, 'long', 1.2);
  assert.ok(pres(w.ag('d2').fitness, 325) && w.R().dis['exec_bot_v1|d2'].serie === 1, 'd2 contre un trade gagnant : −25 → ' + w.ag('d2').fitness);
  // contre un long perdant, mais le short n'aurait pas payé ses frais non plus (brut −0,1 % : long net −0,3, short net −0,1) : rien à dire pour d2
  const f2 = w.ag('d2').fitness, n2 = w.R().dis['exec_bot_v1|d2'].j.length; tour(w, { d1: 0.5, d2: -0.5, d3: 0.01 }, 'long', -0.1);
  assert.ok(pres(w.ag('d2').fitness, f2) && w.R().dis['exec_bot_v1|d2'].j.length === n2, 'ni juste ni faux');
});
T('B4 · JUSTE MAIS SON BOT A VOTÉ CONTRE LUI (la décision des autres bots est allée dans son sens) : aucun T$ pour lui ; son bot, qui avait faux : retrait', () => {
  const w = simple(); w.an('d5', 0.9); w.an('d6', 0.9); w.seat('arb_bot_v1', ['d5']); w.seat('dca_bot_v1', ['d6']);
  // exec : d1 − (0,6) contre d2 + (0,2) → exec vote − ; risk, arb, dca votent + → décision LONG, qui gagne
  const t = tour(w, { d1: -0.5, d2: 0.5, d3: 0.5, d5: 0.5, d6: 0.5 }, 'long', 2);
  assert.ok(t.d.C > 0);
  assert.ok(pres(w.ag('d2').fitness, 350) && w.R().dis['exec_bot_v1|d2'].j[0].s === 1, 'd2 juste, pas suivi par SON bot : 0 T$');
  assert.ok(pres(w.ag('d1').fitness, 325) && pres(w.ag('exec_bot_v1').fitness, 325), 'd1 et exec avaient faux : −25');
  assert.ok(pres(w.ag('d3').fitness, 400) && pres(w.ag('risk_bot_v1').fitness, 400), 'ceux qui ont voté dans le sens : +50');
  // bot juste CONTRE la décision des autres (long qui perd, exec avait voté −) : aucun T$, noté dans son poids
  const fb = w.ag('exec_bot_v1').fitness; tour(w, { d1: -0.5, d2: 0.5, d3: 0.5, d5: 0.5, d6: 0.5 }, 'long', -2);
  assert.ok(pres(w.ag('exec_bot_v1').fitness, fb) && w.R().bots.exec_bot_v1.j.slice(-1)[0].s === 1, 'exec juste contre les autres : 0 T$, +1 noté');
});
T('B5 · PLAFONDS : disciple 1 500, bot 1 800 ; plancher 50 ; tenue : un T$ au-dessus du plafond y est ramené', () => {
  const w = simple(); w.ag('d1').fitness = 1490; w.ag('exec_bot_v1').fitness = 1790; w.ag('d2').fitness = 60;
  tour(w, { d1: 0.5, d2: -0.5, d3: 0.5 }, 'long', 5);
  assert.ok(pres(w.ag('d1').fitness, 1500) && pres(w.ag('exec_bot_v1').fitness, 1800) && pres(w.ag('d2').fitness, 50), w.ag('d1').fitness + ' ' + w.ag('exec_bot_v1').fitness + ' ' + w.ag('d2').fitness);
  w.ag('d3').fitness = 1900; w.ag('risk_bot_v1').fitness = 1950; w.c.window._bdRegle.tenir();
  assert.ok(w.ag('d3').fitness === 1500 && w.ag('risk_bot_v1').fitness === 1800);
});
T('B6 · SÉRIE : 3 erreurs de suite = un échelon ; 6 = le bot PRÉPARE un remplaçant (le meilleur de la pépinière) ; la 7e : REMPLACÉ — l\'héritier ne reprend QUE les résultats positifs ; un résultat juste remet la série à zéro', () => {
  const w = simple();
  tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 2); tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 2);   // 2 résultats positifs pour d3
  for (let i = 0; i < 2; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', -2);
  assert.strictEqual(w.R().dis['risk_bot_v1|d3'].serie, 2);
  tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 2); assert.strictEqual(w.R().dis['risk_bot_v1|d3'].serie, 0, 'un juste remet à zéro');
  for (let i = 0; i < 3; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', -2);
  assert.ok(w.R().dis['risk_bot_v1|d3'].ech === 1 && !w.R().dis['risk_bot_v1|d3'].prep && w.S.chainLog.some(l => /d3 perd un échelon auprès de Bot risk_bot_v1 · 3 erreurs de suite/.test(l.desc)), 'échelon à 3');
  for (let i = 0; i < 3; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', -2);
  assert.ok(w.R().dis['exec_bot_v1|d1'].prep === 'p7' && w.R().dis['exec_bot_v1|d2'].prep === 'p6', 'préparation à 6 : le meilleur de la pépinière (p7, 307 T$), puis le suivant pour le disciple suivant');
  assert.ok(w.R().dis['risk_bot_v1|d3'].ech === 2 && w.R().dis['risk_bot_v1|d3'].prep === 'p5' && w.S.chainLog.some(l => /prépare un remplaçant pour d3 : p5/.test(l.desc)), 'd3 : ' + w.R().dis['risk_bot_v1|d3'].prep);
  assert.ok(w.S.botDisciples.risk_bot_v1[0] === 'd3', 'pas encore remplacé');
  tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', -2);
  assert.strictEqual(w.S.botDisciples.risk_bot_v1[0], 'p5', 'remplacé à la 7e, par le remplaçant préparé');
  const h = w.R().dis['risk_bot_v1|p5'];
  assert.ok(h && h.j.length === 0 && h.h.length === 3 && h.h.every(j => j.s === 1) && h.serie === 0 && h.de === 'd3', 'l\'héritier reprend les 3 résultats positifs, aucun négatif, gardés à part : ' + JSON.stringify(h && h.h.map(j => j.s)));
  assert.ok(!w.R().dis['risk_bot_v1|d3'] && w.c._pepiniere().some(a => a.id === 'd3') && !w.c.window._bdAssis('d3') && w.c.window._bdAssis('p5'), 'd3 retourne en pépinière');
  // d1 et d2 ont eu les mêmes 7 erreurs de suite : remplacés aussi, par des candidats différents
  assert.ok(w.S.botDisciples.exec_bot_v1.indexOf('d1') === -1 && new Set(w.S.botDisciples.exec_bot_v1.filter(Boolean).concat(w.S.botDisciples.risk_bot_v1.filter(Boolean))).size === 3);
});
T('B7 · MUETS : l\'école (AA) ne note pas ; un écran ne juge pas ; pas de photo → rien ; une position n\'est jugée qu\'UNE fois', () => {
  const w = simple(); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); w.decide(); const p = w.ouvre('long');
  w.S.tradingMode = 'sim'; assert.strictEqual(w.juge(p, 2), null); assert.ok(pres(w.ag('d1').fitness, 350));
  w.S.tradingMode = 'paperReal'; w.c.window._auraCerveau = { ecran: () => true }; assert.strictEqual(w.juge(p, 2), null); w.c.window._auraCerveau = null;
  assert.strictEqual(w.juge({ pair: 'A/USDT', side: 'long' }, 2), null);
  assert.ok(w.juge(p, 2)); assert.strictEqual(w.juge(p, 2), null); assert.ok(pres(w.ag('d1').fitness, 400), 'une seule fois');
});
T('B10 · L\'HÉRITAGE NE DONNE PAS LA CRÉDIBILITÉ MAXIMALE : tant que le remplaçant a moins de 5 résultats à LUI, son poids mesuré ; ensuite l\'héritage compte pour au plus autant que ses propres résultats ; il ne se transmet pas à un 2e remplaçant', () => {
  const w = simple(), cr = () => w.c.window._bdRegle.credibilite('risk_bot_v1', w.ag('p7'));
  w.R(); w.c.window._bdRegle.tenir();
  w.R().dis['risk_bot_v1|d3'].j = [1, 1, 1, 1, 1, 1, 1, 1].map(() => ({ s: 1, w: 1 })).concat([1, 1].map(() => ({ s: -1, w: 1 })));
  assert.ok(w.c.window._bdRegle.remplacer('risk_bot_v1', 'd3', 'essai') && w.S.botDisciples.risk_bot_v1[0] === 'p7');
  assert.ok(pres(cr(), 0.9), '8 résultats positifs repris, 0 à lui : son poids mesuré (0,9), pas 1 → ' + cr());
  const r = w.R().dis['risk_bot_v1|p7']; r.j = [1, 1, -1, -1, -1].map(s => ({ s, w: 1 }));
  assert.ok(pres(cr(), (2 + 2 - 3) / 7), '5 à lui (2 justes, 3 faux) + un repris par juste à lui : (4 − 3) / 7 → ' + cr());
  // un remplaçant médiocre (4 justes sur 10) ne pèse pas autant qu'un bon titulaire (7 sur 10 → 0,40)
  r.j = [1, 1, 1, 1, -1, -1, -1, -1, -1, -1].map(s => ({ s, w: 1 })); assert.ok(pres(cr(), (4 + 4 - 6) / 14) && cr() < 0.4, 'héritier 4 / 10 : ' + cr());
  r.j = [1, -1, -1, -1, -1].map(s => ({ s, w: 1 })); assert.strictEqual(cr(), 0, 'héritier 1 / 5 : aucun crédit, héritage ou non');
  r.j = [1, 1, -1, -1, -1].map(s => ({ s, w: 1 }));
  r.j = r.j.slice(0, 4); assert.ok(pres(cr(), 0.9), '4 à lui : pas encore');
  r.j = [1, 1, -1, -1, -1].map(s => ({ s, w: 1 }));
  assert.ok(w.c.window._bdRegle.remplacer('risk_bot_v1', 'p7', 'essai 2'));
  const r2 = w.R().dis['risk_bot_v1|' + w.S.botDisciples.risk_bot_v1[0]];
  assert.ok(r2.h.length === 2 && w.S.botDisciples.risk_bot_v1[0] !== 'd3', 'le 2e remplaçant reprend les 2 justes de p7, pas l\'héritage de d3 ; d3 (sortant récent) ne reprend pas le siège : ' + w.S.botDisciples.risk_bot_v1[0]);
});
T('B11 · PAS LEUR DÉCISION, PAS LEUR RÉSULTAT : une position prise CONTRE le sens décidé par les bots n\'est pas jugée ; le conseil ne retourne pas une décision des bots (_bdTient) ; la mémoire d\'un analyste non assis se tait (_bdMuet) ; en repli : ni l\'un ni l\'autre', () => {
  const w = simple(); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); const d = w.decide(); assert.ok(d.C > 0);
  const p = w.ouvre('short'); assert.strictEqual(p._bd.d, 1); assert.strictEqual(w.juge(p, 3), null); assert.ok(pres(w.ag('d1').fitness, 350), 'short ouvert contre une décision LONG : aucun T$');
  assert.strictEqual(w.c.window._bdTient('A/USDT'), true); assert.strictEqual(w.c.window._bdMuet('A/USDT', w.ag('p1')), true); assert.strictEqual(w.c.window._bdMuet('A/USDT', w.ag('d1')), false);
  const w2 = monde(s12b); w2.an('d1', 0); w2.an('x', 0.7); w2.seat('exec_bot_v1', ['d1']); Object.assign(w2.votes, { d1: 0.5, x: 0.6 }); w2.cons();
  assert.strictEqual(w2.c.window._bdTient('A/USDT'), false); assert.strictEqual(w2.c.window._bdMuet('A/USDT', w2.ag('x')), false);
  assert.ok(w2.S.chainLog.some(l => /aucun bot n'a de poids/.test(l.desc)), 'le repli est dit au journal');
});
T('B12 · RETRAIT JUSTE : un T$ au-dessus du plafond ne perd que ce qui est dû (2 000 − 2,5, pas −200) ; le SEUIL APPRIS repart des décisions des bots, une fois (notes d\'avant gardées à part)', () => {
  const w = simple(); w.ag('exec_bot_v1').fitness = 2000; tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 0.1);
  assert.ok(pres(w.ag('exec_bot_v1').fitness, 1997.5), 'bot à 2 000, retrait dû 2,5 : ' + w.ag('exec_bot_v1').fitness);
  w.S.dcThreshold = { rec: [[1, 2, 15], [2, 3, 15]], pend: [[3]], recC: [], pendC: [], rules: { 15: { open: true, level: 0.2 } }, dirty: {}, rulesC: {}, dirtyC: {} };
  w.c.window._bdRegle.tenir();
  assert.ok(w.S.dcThreshold.rec.length === 0 && w.S.dcThreshold.pend.length === 0 && w.S.dcThreshold.avantBots.rec.length === 2 && w.S.dcThreshold.avantBots.pend.length === 1 && !w.S.dcThreshold.rules[15], 'notes à part, règle « ouverte » d\'avant retirée');
  w.S.dcThreshold.rec.push([9, 9, 15]); w.c.window._bdRegle.tenir(); assert.strictEqual(w.S.dcThreshold.rec.length, 1, 'une seule fois');
  w.S.dcThreshold = { rec: [[1, 2, 15]], pend: [], rules: {} }; w.c.window._bdRegle.tenir(); assert.ok(w.S.dcThreshold.avantBots && w.S.dcThreshold.rec.length === 0, 'sauvegarde d\'avant la règle importée : remise à part');
  // le seuil ne note que les décisions des bots : en repli (décision d'avant), _thNote ne note rien ; quand les bots décident, il note
  const w2 = monde(s12b); w2.an('d1', 0); w2.an('x', 0.7); w2.seat('exec_bot_v1', ['d1']); Object.assign(w2.votes, { d1: 0.5, x: 0.6 }); w2.cons();
  assert.strictEqual(vm.runInContext("_thNote('A/USDT', 0.5, 1, 1)", w2.c), false); assert.strictEqual(w2.c.notes.length, 0, 'repli : rien noté');
  const w3 = simple(); Object.assign(w3.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); w3.cons();
  assert.strictEqual(vm.runInContext("_thNote('A/USDT', 0.5, 1, 1)", w3.c), true); assert.strictEqual(w3.c.notes.length, 1, 'bots : noté');
});
T('B8 · FIN DE PÉRIODE (fenêtre de la fitness) : chez un bot à ≥ 2 disciples, le DERNIER laisse son siège s\'il n\'a rien gagné ; s\'il a gagné, il reste ; à égalité, le plus de veto est dernier ; compteurs remis à zéro', () => {
  const w = simple(); w.S.fitWindowRule = { armed: true, window: 10 };
  // d1 toujours juste (+), d2 toujours en veto : 10 résultats → d2 dernier, 0 T$ → remplacé
  for (let i = 0; i < 10; i++) tour(w, { d1: 0.5, d2: 0.01, d3: 0.5 }, 'long', 2);
  assert.ok(w.S.botDisciples.exec_bot_v1.indexOf('d2') === -1 && w.S.botDisciples.exec_bot_v1.indexOf('d1') !== -1, 'd2 (veto permanent) laisse son siège : ' + w.S.botDisciples.exec_bot_v1);
  assert.ok(w.S.botDisciples.risk_bot_v1[0] === 'd3', 'un seul disciple : pas de classement, il reste');
  assert.ok(w.R().per.n === 0 && w.R().per.k === 1 && w.R().dis['exec_bot_v1|d1'].gain === 0 && w.R().dis['exec_bot_v1|d1'].j.length === 10, 'compteurs de période à zéro, bilans gardés');
  const w2 = simple(); w2.S.fitWindowRule = { armed: true, window: 10 };
  for (let i = 0; i < 10; i++) tour(w2, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', i < 9 ? 2 : 0.7);
  assert.ok(w2.S.botDisciples.exec_bot_v1.join() === 'd1,d2,', 'les deux ont gagné : personne ne sort');
  const cl = (() => { const w3 = simple(); w3.R(); w3.c.window._bdRegle.tenir(); w3.R().dis['exec_bot_v1|d1'].veto = 3; return w3.c.window._bdRegle.classement('exec_bot_v1'); })();
  assert.strictEqual(cl[cl.length - 1].id, 'd1', 'à T$ égaux, le plus de veto est dernier');
  // remède 4 : juste 10 fois sur 10 sans être suivi (contre un long perdant) → 0 T$ gagné, mais il a eu raison : il RESTE
  const w4 = periodeRaison(s12b);
  assert.ok(w4.R().per.k === 1 && w4.S.botDisciples.exec_bot_v1.join() === 'd1,d2,', 'd2 est dernier (0 T$ contre 300) mais il a eu raison 4 fois : il garde son siège → ' + w4.S.botDisciples.exec_bot_v1 + ' période ' + w4.R().per.k);
  // un remplaçant assis en cours de période n'est pas jugé sur une période qu'il n'a pas faite
  const w5 = simple(); w5.S.fitWindowRule = { armed: true, window: 10 };
  for (let i = 0; i < 9; i++) tour(w5, { d1: 0.5, d2: 0.01, d3: 0.5 }, 'long', 2);
  assert.ok(w5.c.window._bdRegle.remplacer('exec_bot_v1', 'd2', 'essai')); const nv = w5.S.botDisciples.exec_bot_v1[1];
  tour(w5, { d1: 0.5, d2: 0.01, d3: 0.5 }, 'long', 2);
  assert.ok(w5.R().per.k === 1 && w5.S.botDisciples.exec_bot_v1[1] === nv, 'assis au 9e résultat sur 10 : pas chassé au 10e');
});
T('B9 · RE TENU SUR BITVAVO (pos._re) : le mouvement reçu EST déjà le net réel — aucun frais retiré une 2e fois', () => {
  const w = simple(); w.S.tradingMode = 'real'; Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); w.decide(); const p = w.ouvre('long'); p._re = { id: 'x' };
  w.juge(p, 0.1);   // +0,1 % NET réel : juste (en EV, +0,1 % brut − 0,2 % = faux : B2)
  assert.ok(pres(w.ag('d1').fitness, 355), 'net réel +0,1 % → +5 T$ : ' + w.ag('d1').fitness);
});

// ── F · LE BOT FIBONACCI, RANGÉ AVEC LES BOTS (Rams 11/12 22:46) ──
T('F1 · un 10e bot « Bot Fibonacci », dans la liste des bots de la règle ; ses 10 lectures (5 unités × reculs 21 et 55) par le VRAI lecteur de 18 : 1 h / 55 dit LONG, les autres se taisent ; trou, série périmée, école → rien', () => {
  const w = fibMonde(s12b); const a = w.ag('fib_bot_v1');
  assert.ok(a && a.isBot && a.fitness === 350 && w.c._DISCIPLE_BOTS.indexOf('fib_bot_v1') === 9 && w.S.agents.filter(x => x.id === 'fib_bot_v1').length === 1);
  w.c.window._botFib.assure(); assert.strictEqual(w.S.agents.filter(x => x.id === 'fib_bot_v1').length, 1, 'une seule fois');
  const L = JSON.parse(JSON.stringify(w.c.window._botFib.lectures('A/USDT')));
  assert.strictEqual(L.length, 10); assert.deepStrictEqual(L.filter(x => x[1] !== null), [['1h/21', 0], ['1h/55', 1]], '1 h lisible (21 : lit et se tait ; 55 : LONG), les 4 autres unités sans série : illisibles (null) → ' + JSON.stringify(L));
  w.S.realCandles['A/USDT']['1h'].push({ ts: Date.now() - 500, o: 1, h: 9999, l: 0.01, c: 5000 }); assert.strictEqual(w.c.window._botFib.lectures('A/USDT').filter(x => x[0] === '1h/55')[0][1], 1, 'la bougie en cours (aberrante) n\'est pas lue');
  assert.strictEqual(w.c.window._bdGouverne(a), true, 'ses T$ sont tenus par la règle');
  w.S.realCandles['A/USDT']['1h'] = bougies(3600000, Date.now() - 1000 - 60000); w.S.realCandles['A/USDT']['1h'][30]._gap = true;
  assert.ok(w.c.window._botFib.lectures('A/USDT').filter(x => x[0] === '1h/55')[0][1] === null && w.c.window._botFib.lectures('A/USDT').filter(x => x[0] === '1h/21')[0][1] === 0, 'un bouche-trou dans la fenêtre de 55 : illisible ; la fenêtre de 21, sans trou, lit encore');
  w.S.realCandles['A/USDT']['1h'] = bougies(3600000, Date.now() - 2 * 3600000);
  assert.ok(w.c.window._botFib.lectures('A/USDT').every(x => x[1] === null), 'la dernière bougie close manque : périmé, illisible');
  w.S.realCandles['A/USDT']['1h'] = bougies(3600000, Date.now() - 1000 - 120000); w.S.tradingMode = 'sim';
  assert.strictEqual(w.c.window._botFib.lectures('A/USDT'), null, 'école : il se tait');
});
T('F2 · IL COMPTE DANS LA DÉCISION : son vote = ses lectures LISIBLES (2 lisent, 1 dit LONG → +0,5 ; les séries illisibles ne le retiennent pas) ; sans bilan il pèse comme un bot MOYEN (moyenne de TOUS les autres : 0,8 / 9) ; photographié avec ses lectures ; école : il ne pèse pas', () => {
  const w = fibMonde(s12b); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: -0.5 });
  const r = w.decide(), b = w.S.pairStates['A/USDT']._bd.bots.fib_bot_v1;
  assert.ok(pres(b.V, 0.5) && b.o === 1 && pres(b.W, 0.8 / 9), JSON.stringify({ V: b.V, W: b.W }));
  assert.ok(pres(r.C, (0.4 * 0.5 - 0.4 * 0.5 + (0.8 / 9) * 0.5) / (0.8 + 0.8 / 9)) && r.n === 3, 'exec + et risk − s\'annulent : c\'est lui qui fait pencher la décision → ' + r.C);
  { const wa = fibMonde(s12b); wa.R(); wa.c.window._bdRegle.tenir(); wa.R().bots.fib_bot_v1 = { j: [1, 1, 1, 1, 1].map(() => ({ s: 1, w: 1 })) }; wa.S.tradingMode = 'sim'; Object.assign(wa.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); const ra = wa.decide();
    assert.ok(wa.S.pairStates['A/USDT']._bd.bots.fib_bot_v1.W === 0 && pres(ra.C, 0.5), 'école : même avec un bilan gagné en EV, il ne pèse pas au diviseur → ' + ra.C); }
  const p = w.ouvre('long'); assert.deepStrictEqual(JSON.parse(JSON.stringify(p._bd.b.fib_bot_v1.l.filter(x => x[1]))), [['1h/55', 1]]);
});
T('F3 · IL ÉVOLUE EN CONTINU : payé et repris comme un bot ; après 5 résultats son poids = SON bilan ; une lecture qui se trompe autant qu\'elle a raison s\'éteint (crédibilité 0) et ne porte plus son vote', () => {
  const w = fibMonde(s12b);
  for (let i = 0; i < 5; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 2);
  assert.ok(pres(w.ag('fib_bot_v1').fitness, 600), '5 fois juste dans le sens de la décision : +250 T$ → ' + w.ag('fib_bot_v1').fitness);
  assert.ok(w.R().lect['fib_bot_v1|1h/55'].j.length === 5 && pres(w.c.window._bdRegle.credLecture('fib_bot_v1', '1h/55'), 1) && pres(w.c.window._bdRegle.credLecture('fib_bot_v1', '4h/21'), 1));
  w.decide(); assert.ok(pres(w.S.pairStates['A/USDT']._bd.bots.fib_bot_v1.W, 1), 'son propre bilan (5 justes) : poids 1');
  for (let i = 0; i < 5; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', -2);
  assert.ok(pres(w.ag('fib_bot_v1').fitness, 475), '5 fois faux : −125 T$ → ' + w.ag('fib_bot_v1').fitness);
  assert.strictEqual(w.c.window._bdRegle.credLecture('fib_bot_v1', '1h/55'), 0, 'lecture 1 h / 55 : 5 justes, 5 fausses → éteinte');
  w.decide(); const b = w.S.pairStates['A/USDT']._bd.bots.fib_bot_v1; assert.ok(b.V === 0 && b.o === 0 && b.W === 0, 'il ne porte plus ce vote, et son bilan (5 justes, 5 faux) ne pèse plus : ' + JSON.stringify({ V: b.V, W: b.W }));
});

// ── C · LES T$ ET LES BRANCHEMENTS ──
T('C1 · 03 _fitCurrent (vraie) : bot de la règle et disciple ASSIS → la valeur en place (la mesure ne la recalcule plus) ; pépinière → la mesure ; règle débranchée → la mesure', () => {
  const w = simple(), j = [1, 1, 1, 1, 1, 1].map(() => ({ s: -1, w: 1 }));
  ['d1', 'p1', 'exec_bot_v1'].forEach(id => { w.ag(id)._judgments = j.slice(); w.ag(id).fitness = 777; });
  const fc = id => vm.runInContext('_fitCurrent(S.agents.find(a => a.id === ' + JSON.stringify(id) + '))', w.c);
  assert.strictEqual(fc('d1'), 777); assert.strictEqual(fc('exec_bot_v1'), 777);
  assert.strictEqual(fc('p1'), 50, 'pépinière : 6 jugements faux → mesure (50)');
  // l'Évolueur (vraie _evoOk de 03, enveloppée) : un disciple assis n'est pas recyclable par un déclencheur automatique ; la pépinière l'est
  const eo = (id, d) => vm.runInContext('_evoOk(S.agents.find(a => a.id === ' + JSON.stringify(id) + '), ' + d + ')', w.c);
  w.ag('d1').fitness = 10; w.ag('p1').fitness = 10;
  assert.strictEqual(eo('d1', 150), false, 'disciple assis à 10 T$ : pas recyclé par l\'Évolueur'); assert.strictEqual(eo('p1', 150), true, 'pépinière à 10 T$ : recyclable');
  w.c.window._bdRegle.tenir(); w.R().on = 0; assert.strictEqual(fc('d1'), 50, 'témoin : règle débranchée → la mesure reprend'); assert.strictEqual(eo('d1', 150), true, 'témoin : règle débranchée → recyclable');
});
T('C2 · BRANCHEMENTS : 03 enveloppé sans être retouché (trois portes, une fois, l\'originale gardée), 02 (jugement hors urgence, avec le %), 09c (photo), 10f (signal inversé), sauvegarde + manifeste, écrans, page (12b après 12), libellés', () => {
  assert.ok(!/_bd[A-Z]/.test(s03), '03 ne connaît pas la règle : elle l\'enveloppe');
  { const w0 = simple(); ['_dcConsensus', '_fitCurrent', '_evoOk', '_thNote'].forEach(n => assert.ok(w0.c[n]._bd === true && typeof w0.c[n]._avant === 'function' && !w0.c[n]._avant._bd, n + ' enveloppée')); assert.strictEqual(w0.c.window._bdRegle.enveloppe(), 0, 'une seule fois'); }
  assert.ok(/if \(!_urg && typeof window\._bdJuge === 'function'\) window\._bdJuge\(pos, realisedUsd, realisedPct\);/.test(s02));
  assert.ok(/_bd:\s+\(\(typeof window\._bdPhoto === 'function'\) \? window\._bdPhoto\(pair, side\) : null\),/.test(s09c));
  assert.ok(/roster\.consensus >= 0\.6 && !\(typeof _bdTient === 'function' && _bdTient\(pair\)\)\) \{/.test(s09c), '09c : pas de retournement du sens d\'une décision des bots');
  assert.ok(/if\(recall && !\(typeof _bdMuet === 'function' && _bdMuet\(pair, a\)\)\) \{/.test(s10f), '10f : mémoire des non-assis muette');
  assert.ok(/const oppWeight=\(typeof _bdOpp==='function'&&_bdOpp\(pair,posDir\)!==null\)\?_bdOpp\(pair,posDir\):S\.agents\.filter/.test(s10f));
  assert.ok(/bdRegle:\s+S\.bdRegle\s+\|\| null,/.test(s9b1) && /snap\.bdRegle\.v === 1\) S\.bdRegle = snap\.bdRegle;/.test(s9b2));
  const man = s9b2.slice(s9b2.indexOf('window._APPLYSNAP_MANIFEST')); assert.ok(/'bdRegle'/.test(man.slice(0, man.indexOf('];'))), 'manifeste');
  assert.ok(/CLES_S\.push\('botDisciples', 'discipleTasks', 'bdRegle'\);/.test(s19c));
  const i12 = html.indexOf('js/12-bots-disciples.js'), i12b = html.indexOf('js/12b-regle-disciples.js'), i13 = html.indexOf('js/13-veille-ecran.js');
  const i12c = html.indexOf('js/12c-bot-fibonacci.js'), i18 = html.indexOf('js/18-fibonacci-lecture.js');
  assert.ok(i12 > 0 && i12b > i12 && i12c > i12b && i13 > i12c && i18 > i12c, '12b puis 12c chargés juste après 12 (12c avant la restauration de l\'état ; le lecteur de 18 est appelé à la décision, pas au chargement)');
  assert.strictEqual((s12.match(/window\._bdLigne\(a\)/g) || []).length, 2);
  const w = simple(); w.c.window._bdRegle.tenir(); w.R().dis['exec_bot_v1|d2'].serie = 2; w.R().dis['exec_bot_v1|d2'].gain = -10;
  assert.strictEqual(w.c.window._bdLigne(w.ag('d2')), ' · rang 2/2 · 2 erreurs de suite'); assert.ok(/ · \d+e? des 9 bots|1er des 9 bots/.test(w.c.window._bdLigne(w.ag('exec_bot_v1'))));
});

// ── D · TÉMOINS : chaque mutant retire UNE règle ; le scénario qui la garde doit le voir ──
const scen = {
  fibmoyen: src => { const w = fibMonde(src); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: -0.5 }); const r = w.decide(); return pres(w.S.pairStates['A/USDT']._bd.bots.fib_bot_v1.W, 0.8 / 9) && r.C > 0; },
  fibevolue: src => { const w = fibMonde(src); for (let i = 0; i < 5; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 2); for (let i = 0; i < 5; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', -2); return w.c.window._bdRegle.credLecture('fib_bot_v1', '1h/55') === 0; },
  fit: src => { const w = simple(src); w.ag('d1')._judgments = [1, 1, 1, 1, 1, 1].map(() => ({ s: -1, w: 1 })); w.ag('d1').fitness = 777; return vm.runInContext("_fitCurrent(S.agents.find(a => a.id === 'd1'))", w.c) === 777; },
  evo: src => { const w = simple(src); w.ag('d1').fitness = 10; return vm.runInContext("_evoOk(S.agents.find(a => a.id === 'd1'), 150)", w.c) === false; },
  seuilrepli: src => { const w = monde(src); w.an('d1', 0); w.an('x', 0.7); w.seat('exec_bot_v1', ['d1']); Object.assign(w.votes, { d1: 0.5, x: 0.6 }); w.cons(); vm.runInContext("_thNote('A/USDT', 0.5, 1, 1)", w.c); return w.c.notes.length === 0; },
  unephoto: src => { const w = simple(src); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); w.decide(); return !!w.c.window._bdPhoto('A/USDT', 'long') && w.c.window._bdPhoto('A/USDT', 'long') === null && w.c.window._bdTient('A/USDT') === true; },
  heritage: src => { const w = simple(src); w.R(); w.c.window._bdRegle.tenir(); w.R().dis['risk_bot_v1|d3'].j = [1, 1, 1, 1, 1, 1].map(() => ({ s: 1, w: 1 })); w.c.window._bdRegle.remplacer('risk_bot_v1', 'd3', 'x'); return pres(w.c.window._bdRegle.credibilite('risk_bot_v1', w.ag('p7')), 0.9); },
  contre: src => { const w = simple(src); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); w.decide(); const p = w.ouvre('short'); w.juge(p, 3); return pres(w.ag('d1').fitness, 350); },
  anciennete: src => { const w = simple(src); w.S.fitWindowRule = { armed: true, window: 10 }; for (let i = 0; i < 9; i++) tour(w, { d1: 0.5, d2: 0.01, d3: 0.5 }, 'long', 2); w.c.window._bdRegle.remplacer('exec_bot_v1', 'd2', 'x'); const nv = w.S.botDisciples.exec_bot_v1[1]; tour(w, { d1: 0.5, d2: 0.01, d3: 0.5 }, 'long', 2); return w.S.botDisciples.exec_bot_v1[1] === nv; },
  raison: src => { const w = periodeRaison(src); return w.R().per.k === 1 && w.S.botDisciples.exec_bot_v1.indexOf('d2') !== -1 && w.S.botDisciples.exec_bot_v1.indexOf('d1') !== -1; },
  suivi: src => { const w = simple(src); w.an('d5', 0.9); w.an('d6', 0.9); w.seat('arb_bot_v1', ['d5']); w.seat('dca_bot_v1', ['d6']); tour(w, { d1: -0.5, d2: 0.5, d3: 0.5, d5: 0.5, d6: 0.5 }, 'long', 2); return pres(w.ag('d2').fitness, 350); },
  frais: src => { const w = simple(src); tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 0.1); return w.ag('d1').fitness < 350; },
  ecole: src => { const w = simple(src); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); w.decide(); const p = w.ouvre('long'); w.S.tradingMode = 'sim'; w.juge(p, 2); return pres(w.ag('d1').fitness, 350); },
  plafond: src => { const w = simple(src); w.ag('d1').fitness = 1490; tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 5); return pres(w.ag('d1').fitness, 1500); },
  veto: src => { const w = simple(src); Object.assign(w.votes, { d1: 0.5, d2: 0.02 }); return pres(w.c.window._bdRegle.voteBot('exec_bot_v1', 'A/USDT', w.voteOf).V, 0.375); },
  pepiniere: src => { const w = simple(src); Object.assign(w.votes, { d1: -0.5, d2: -0.5, d3: -0.5, p1: 1, p2: 1 }); return pres(w.cons().C, -0.5); },
  positifs: src => { const w = simple(src); tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 2); for (let i = 0; i < 7; i++) tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', -2); const h = w.R().dis['risk_bot_v1|' + w.S.botDisciples.risk_bot_v1[0]]; return w.S.botDisciples.risk_bot_v1[0] !== 'd3' && h.j.length === 0 && h.h.length === 1 && h.h[0].s === 1; },
  taille: src => { const w = simple(src); tour(w, { d1: 0.5, d2: 0.5, d3: 0.5 }, 'long', 0.7); return pres(w.ag('d1').fitness, 375); },
  unefois: src => { const w = simple(src); Object.assign(w.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); w.decide(); const p = w.ouvre('long'); w.juge(p, 2); w.juge(p, 2); return pres(w.ag('d1').fitness, 400); },
  nonsuivi: src => { const w = simple(src); tour(w, { d1: 0.5, d2: -0.5, d3: 0.01 }, 'long', -1.8); const r = w.R().dis['exec_bot_v1|d2']; return r.j.length === 1 && r.j[0].s === 1; },
  periode: src => { const w = simple(src); w.S.fitWindowRule = { armed: true, window: 10 }; for (let i = 0; i < 10; i++) tour(w, { d1: 0.5, d2: 0.01, d3: 0.5 }, 'long', 2); return w.S.botDisciples.exec_bot_v1.indexOf('d2') === -1; }
};
const mutants = [
  ['fibmoyen', 'le Bot Fibonacci prend au départ le poids des seuls bots qui pèsent (celui du meilleur)', 'if (!r0.sansEquipe && !r0.muet) { sw += Math.max(0, r0.W); nw++; }', 'if (!r0.sansEquipe && !r0.muet && r0.W > 0) { sw += r0.W; nw++; }'],
  ['fibmoyen', 'le Bot Fibonacci ne pèse rien au départ (il ne compte pas dans la décision)', 'r1.W = nw > 0 ? sw / nw : 0;', 'r1.W = 0;'],
  ['fibevolue', 'les lectures du Bot Fibonacci ne sont jamais jugées (il n\'évolue pas)', 'if (vl) note(ligneLect(botId, String(x[0])).j, vl.s, vl.w, PJ);', ''],   // [GO ORGANISATION · ÉTAPE 3] la note porte le pas (PJ) à l'école
  ['fit', 'le T$ d\'un disciple assis est de nouveau recalculé par la mesure', 'f1._bd = true; f1._avant = f0; G._fitCurrent = f1; n++;', 'n++;'],
  ['evo', 'l\'Évolueur recycle de nouveau un disciple assis', 'if (a && assis(a.id)) return false;', ''],
  ['seuilrepli', 'le seuil appris note la décision d\'avant (repli)', 'if (d && d.repli && FRAIS[pair]) return false;', ''],
  ['unephoto', 'deux ouvertures pour une décision reçoivent la photo', 'FRAIS[pair] = 2;', ''],
  ['heritage', 'l\'héritage donne tout de suite la crédibilité maximale', "E.dis[cle(botId, heir.id)] = { j: [], h: pos,", "E.dis[cle(botId, heir.id)] = { j: pos, h: [],"],
  ['contre', 'une position prise contre la décision des bots est jugée', "if (P.d && P.d !== sd) return null;", ""],
  ['anciennete', 'un remplaçant est chassé sur une période qu\'il n\'a pas faite', "var el = cl.filter(function (x) { return x.entier; });", "var el = cl;"],
  ['raison', 'un disciple juste sans être suivi est chassé en fin de période', "&& !(d.bil > 0)) remplacer(", ") remplacer("],
  ['pepiniere', 'la décision commune n\'est plus enveloppée (tous les analystes revotent)', 'c1._bd = true; c1._avant = c0; G._dcConsensus = c1; n++;', 'n++;'],
  ['suivi', 'payé même quand son bot a voté contre lui', 'if (o === sd && pb.o === sd) { var gd', 'if (o === sd) { var gd'],
  ['frais', 'frais oubliés (brut pris pour net)', 'var net = reel ? brut : brut - cout;', 'var net = brut;'],
  ['ecole', 'l\'école (bougies inventées) note', "(S.tradingMode === 'sim' && !ecole()) || ecran()", 'ecran()'],   // [GO AA RÉELLE · 13/12/2026] ancre au texte d'aujourd'hui (l'école RÉELLE note dans son registre : banc-aa-reelle.js)
  ['plafond', 'plafond du disciple à 1 800', "var gd = EC ? 0 : tsBouge(da, PAIE_MAX * v.w, PLAFOND_DISCIPLE);", "var gd = EC ? 0 : tsBouge(da, PAIE_MAX * v.w, PLAFOND_BOT);"],
  ['veto', 'le veto ne retient plus son bot', "out.avis.push([id, 0]); den += c; return;", "out.avis.push([id, 0]); return;"],
  ['positifs', 'l\'héritier reprend tout', "var pos = ((old && old.j) || []).filter(function (j) { return j && j.s > 0; });", "var pos = ((old && old.j) || []).filter(function (j) { return !!j; });"],
  ['taille', 'paie au nombre (plein tarif toujours)', "return (atr > 0) ? Math.max(0.01, Math.min(1, Math.abs(pct) / atr)) : 1;", "return 1;"],
  ['unefois', 'jugée deux fois', "if (!P || !P.b || P.fait) return null;", "if (!P || !P.b) return null;"],
  ['nonsuivi', '« juste sans être suivi » pas noté', "return contre > 0 ? { s: 1, w: taille(contre) } : null;", "return null;"],
  ['periode', 'fin de période sans remplacement', "if (!(d.gain > 0) && !(d.bil > 0)) remplacer(botId, d.id,", "if (false) remplacer(botId, d.id,"]
];
T('D0 · les scénarios témoins passent sur le VRAI code ; la pépinière ne vote pas (mutant de 03 : crochet retiré → elle revote)', () => {
  Object.keys(scen).forEach(k => assert.strictEqual(scen[k](s12b), true, 'scénario ' + k + ' sur le vrai code'));
  const w = monde(null); w.an('d1', 0.6); w.an('p1', 0.9); w.seat('exec_bot_v1', ['d1']); Object.assign(w.votes, { d1: -0.5, p1: 1 });
  assert.ok(w.cons().C > 0, 'sans 12b (code d\'avant) : la pépinière vote');
});
mutants.forEach(([k, quoi, a, b]) => T('D · témoin « ' + quoi + ' » : vu par le scénario ' + k, () => {
  assert.strictEqual(s12b.split(a).length, 2, 'ancre du mutant unique : ' + a.slice(0, 50));
  let vu; try { vu = scen[k](s12b.replace(a, b)) !== true; } catch (e) { vu = true; }
  assert.ok(vu, 'le mutant n\'est PAS vu');
}));

// ── E · APRÈS LE BATTEMENT : une ouverture qui n'est pas dans l'appel de la décision (à la main, proposition validée…) n'a pas de photo ──
const wE = simple(); Object.assign(wE.votes, { d1: 0.5, d2: 0.5, d3: 0.5 }); wE.decide();
const pE0 = wE.c.window._bdPhoto('A/USDT', 'long');
setImmediate(() => {
  T('E1 · photo dans le battement de la décision ; au battement suivant (ouverture à la main) : pas de photo, donc aucun T$ ; le conseil peut de nouveau être lu (_bdTient faux)', () => {
    assert.ok(pE0 && pE0.b.exec_bot_v1.o === 1);
    assert.strictEqual(wE.c.window._bdPhoto('A/USDT', 'long'), null); assert.strictEqual(wE.c.window._bdTient('A/USDT'), false);
    wE.decide(); assert.ok(wE.c.window._bdPhoto('A/USDT', 'long'), 'une nouvelle décision rouvre la photo');
  });
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
});
