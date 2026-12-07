// banc-117-plafond.js — [GO 117 · 07/12/2026] VERSION 20261207e · le plafond mémoire du seuil appris (03) devient PAR PAS DE TEMPS.
// Rams (07/12 19:09 « Go 117 ») : registre n° 117 — « 03 _thRefresh plafonne T.rec à 8 000 TOUS pas confondus : le RE en play à 5 min chasserait
// les trades virtuels du jour (EV) ; à régler avant de remettre le RE en play ». Mesure (ce banc, Q4) : au rythme du RE vu sur le serveur
// (833 décisions / jour à 5 min, 05–06/12) rien n'était perdu ; à plein rythme (une décision par bougie de 5 min sur 12 paires), les trades du
// jour de l'EV commençaient à partir au 156e jour et seuls 1 880 sur 6 120 restaient. Avec le plafond par pas de temps : aucun.
// Fonctions RÉELLES du moteur de 03 (même extrait que banc-seuil-appris.js) dans une vm ; TÉMOIN : l'ancienne règle (filtre + splice) rejouée.
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); } }
const s03 = rd('js/03-per-pair-position-buttons-controls-buid.js');
const TH = (() => { const a = s03.indexOf('var TH_MIN_N = 30,'), b = s03.indexOf('window._thNote = _thNote;'); assert.ok(a > 0 && b > a); return s03.slice(a, b); })();
const NOW = 1796600000000, J = 86400000, F5 = 300000;
function mk(mode) {
  const S = { tradingMode: mode || 'real', realTimeframe: '5m', paperRealTimeframe: '1j', chainLog: [], realPairCycle: {}, realCandles: {} };
  const c = { S, Math, Number, Object, Array, JSON, isFinite, String, console, window: {}, Date: { now: () => NOW }, nowStr: () => '12:00:00', _ownStakeCostPct: () => 0.275 };
  vm.createContext(c); vm.runInContext(TH, c);
  return { c, S, run: code => vm.runInContext(code, c) };
}
// décisions jugées (forme compacte [c, t (s), pas (min), 5 nets]) : n au pas fm, de t0 à t1 (ms), dans l'ordre
const recs = (n, fm, t0, t1) => Array.from({ length: n }, (_, i) => [0.5, Math.round((t0 + (t1 - t0) * i / Math.max(1, n - 1)) / 1000), fm, 0.1, 0.1, 0.1, 0.1, 0.1]);
const recsC = (n, fm, t0, t1) => recs(n, fm, t0, t1).map(r => [500, r[1] - 1700000000, fm, 1000, 1000, 1000, 1000, 1000]);
// l'ANCIENNE règle de 03 (jusqu'à 20261207d), rejouée : fenêtre par pas de temps puis un seul plafond, des plus anciennes, tous pas confondus
const avant = (L, now, max) => { const hmax = 16; L = L.filter(r => r[1] * 1000 >= now - 1.5 * 20 * (hmax + 1) * r[2] * 60000); if (L.length > max) L.splice(0, L.length - max); return L; };
const compte = (L, fm) => L.filter(r => r[2] === fm).length;
console.log('▶ banc-117-plafond');

T('Q1 · plein rythme du RE à 5 min (6 120 décisions dans sa fenêtre de 42,5 h) + 2 000 trades du jour de l\'EV : _thRefresh (vrai code) garde les 2 000 ; TÉMOIN : l\'ancienne règle en chassait 120', () => {
  const t = mk(), jour = recs(2000, 1440, NOW - 200 * J, NOW - 2 * J), cinq = recs(6120, 5, NOW - 42 * 3600000, NOW - F5);
  const L = jour.concat(cinq);   // ordre réel : les trades du jour, jugés depuis des mois, sont en tête
  assert.strictEqual(compte(avant(L.slice(), NOW, 8000), 1440), 1880, 'témoin : l\'ancienne règle n\'en garde que 1 880');
  t.run('_thState()'); t.S.dcThreshold.rec = L.slice(); t.run('_thRefresh()');
  const R = t.S.dcThreshold.rec; assert.strictEqual(compte(R, 1440), 2000); assert.strictEqual(compte(R, 5), 6120);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(R)), JSON.parse(JSON.stringify(L)), 'rien ne bouge, ordre gardé');
});

T('Q2 · UN pas de temps au-delà de 8 000 : ses plus anciennes partent (comme avant), les autres pas de temps ne sont pas touchés, l\'ordre est gardé', () => {
  const t = mk(), cinq = recs(9000, 5, NOW - 40 * 3600000, NOW - F5), jour = recs(50, 1440, NOW - 30 * J, NOW - J);
  const L = []; cinq.forEach((r, i) => { L.push(r); if (i % 180 === 0 && jour.length) L.push(jour.shift()); });
  const R = t.c._thPlafond(L.slice());
  assert.strictEqual(compte(R, 5), 8000); assert.strictEqual(compte(R, 1440), compte(L, 1440));
  assert.deepStrictEqual(R.filter(r => r[2] === 5), cinq.slice(1000), 'les 1 000 plus anciennes du 5 min');
  assert.deepStrictEqual(R, L.filter(r => r[2] !== 5 || cinq.indexOf(r) >= 1000), 'ordre gardé');
  const seul = recs(9000, 5, NOW - 40 * 3600000, NOW - F5); assert.deepStrictEqual(t.c._thPlafond(seul.slice()), avant(seul.slice(), NOW, 8000), 'un seul pas de temps : identique à l\'ancienne règle');
  const petit = recs(10, 5, NOW - 3600000, NOW); assert.strictEqual(t.c._thPlafond(petit), petit, 'sous le plafond : la même liste, sans copie');
});

T('Q3 · sens contraire (_thRefreshC, vrai code) : même plafond par pas de temps — 6 120 à 5 min + 2 000 du jour, tous gardés', () => {
  const t = mk(); t.run('_thState()');
  t.S.dcThreshold.recC = recsC(2000, 1440, NOW - 200 * J, NOW - 2 * J).concat(recsC(6120, 5, NOW - 42 * 3600000, NOW - F5));
  t.run('_thRefreshC(300000)');
  assert.strictEqual(compte(t.S.dcThreshold.recC, 1440), 2000); assert.strictEqual(compte(t.S.dcThreshold.recC, 5), 6120);
});

T('Q4 · 520 jours simulés (fenêtres du vrai code, plafond du vrai _thPlafond) : au rythme vu sur le serveur (833 / jour à 5 min) rien n\'était perdu ; à plein rythme (3 456 / jour) l\'ancienne règle perdait dès le 156e jour, la nouvelle jamais', () => {
  const t = mk();
  const sim = (r5, nouveau) => { let L = [], premier = null; const W5 = 42.5 / 24, WJ = 510;
    for (let d = 0; d < 520; d++) {
      for (let i = 0; i < r5; i++) L.push([0, d + i / r5, 5]); for (let i = 0; i < 12; i++) L.push([0, d + 0.5, 1440]);
      L = L.filter(x => x[1] >= d + 1 - (x[2] === 5 ? W5 : WJ)); const n0 = compte(L, 1440);
      if (nouveau) L = t.c._thPlafond(L); else if (L.length > 8000) L.splice(0, L.length - 8000);
      if (compte(L, 1440) < n0 && premier === null) premier = d;
    }
    return { premier, jour: compte(L, 1440) }; };
  assert.deepStrictEqual(sim(833, false), { premier: null, jour: 6120 }, 'rythme vu : rien de perdu, même avant');
  assert.deepStrictEqual(sim(3456, false), { premier: 156, jour: 1880 }, 'TÉMOIN plein rythme, avant : perdu dès le 156e jour');
  assert.deepStrictEqual(sim(3456, true), { premier: null, jour: 6120 }, 'plein rythme, après : rien de perdu');
});

T('Q5 · texte : plus aucun splice tous pas confondus sur rec / recC ; _thPlafond appelé par les deux recalculs ; TH_REC_MAX inchangé (8 000)', () => {
  assert.ok(!/T\.rec\.splice\(0, T\.rec\.length - TH_REC_MAX\)/.test(s03) && !/T\.recC\.splice\(0, T\.recC\.length - TH_REC_MAX\)/.test(s03));
  assert.strictEqual((s03.match(/= _thPlafond\(T\.rec\)/g) || []).length, 1); assert.strictEqual((s03.match(/= _thPlafond\(T\.recC\)/g) || []).length, 1);
  assert.ok(/TH_REC_MAX = 8000,/.test(s03));
});

console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
