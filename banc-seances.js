// banc-seances.js — [GO SÉANCES LECTURE · 16/12/2026] Rams (S38 étape 5 ; 16/12, son choix : « Lecture pour les bots ») : les 10 bots LISENT la
// séance (Asie, Europe, US) — leur stop et leur mise suivent l'agitation MESURÉE de l'heure ; pas de 11e votant, rien de directionnel.
// VRAIS textes de js/12f-seances.js, des lignes de 10f (bruit, objectif, stop, perte max, mise, trace), de 09b1 / 09b2 et de la page, en vm :
//   E1  la table de 12f = celle de la mesure (rejeu/mesure_seances.json : jugement 2018-07 → 2024-09), case pour case ; T1 et preuve de la mesure lues
//   E2  heures d'été : New York (classée à midi UTC, comme la mesure) et Londres (01:00 UTC) = le fuseau du système (Intl), chaque jour 2018 → 2030
//   E3  agitation = profil de la bougie en cours / moyenne des 20 d'avant, recalculée à part pour 2 000 instants et les 5 pas ; ouvertures agitées
//   E4  agitation = 1 exactement : lecture coupée (S.bdSeances.on = 0), AA sur bougies fabriquées, pas inconnu ; AA réelle et EV / RE : lue
//   E5  10f : sans 12f (ou à 1) = les formules d'avant AU BIT PRÈS (témoin) ; avec 12f : objectif, stop, perte max du trade virtuel et des deux
//       sens (entrées de la chaîne) = formules d'avant sur volCV × agitation ; volFilter et la durée de cycle sur le bruit BRUT ; mise ÷ agitation
//       au-dessus de 1 APRÈS les plafonds (AA, EV ; RE : l'exécuteur), × 1 en dessous ; la position garde ce que les bots ont lu
//   E6  sauvegarde : 09b1 sauve S.bdSeances, 09b2 le relit (v 1), le manifeste le connaît — un interrupteur coupé reste coupé
//   E7  page : 12f après 10f et 12e, au jeton de la page ; séances nommées (Asie, Europe, Europe + US, US, hors séance, week-end)
//   E8  la mesure (script Python) et 12f classent pareil : samedi-dimanche, créneaux, ordre des cases, heure d'été (relecture : 1er passage faux)
//   (la mise réelle × facteur de la séance, par l'exécuteur : banc-re-bots.js ; perte max de la bougie en cours : banc-chaine.js C4)
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const M12F = rd('js/12f-seances.js'), F10 = rd('js/10f-resolveur-cycle.js'), B1 = rd('js/09b1-build-snapshot.js'), B2 = rd('js/09b2-save-load.js'), HTML = rd('AURA8_v118.html');
const MES = JSON.parse(rd('rejeu/mesure_seances.json'));
let pass = 0, fail = 0;
function T(n, fn) { try { fn(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 4).join('\n      ')); } }
function base(extra) {
  const c = Object.assign({ console, Math, Date, JSON, Number, isFinite, Object, Array, String, Infinity, NaN, RegExp, Error }, extra || {});
  c.window = c; vm.createContext(c); return c;
}
function avec12f(extra) { const c = base(extra); vm.runInContext(M12F, c); return c; }
// une LIGNE entière de 10f (les lignes retouchées par la mission tiennent sur une ligne)
function ligne(src, debut) { const i = src.indexOf(debut); assert.ok(i >= 0, 'introuvable : ' + debut); assert.strictEqual(src.indexOf(debut, i + 1), -1, 'deux fois : ' + debut); return src.slice(i, src.indexOf('\n', i)); }
const JOUR = 86400000;

console.log('▶ banc-seances — les bots lisent la séance : stop et mise suivent l\'agitation mesurée (Rams, S38 étape 5, 16/12)');

T('E1 table de 12f = la mesure (jugement), case pour case ; T1 passe ; la preuve hors échantillon réduit l\'écart entre les heures', () => {
  const c = avec12f(), tb = c._seances.table;
  assert.deepStrictEqual(Object.keys(tb), ['5m', '15m', '1h', '4h', '1j']);
  for (const p of Object.keys(tb)) {
    assert.strictEqual(tb[p].length, MES.table[p].length, p);
    tb[p].forEach((x, i) => assert.ok(Math.abs(x - MES.table[p][i]) < 1e-9, p + '[' + i + '] ' + x + ' ≠ ' + MES.table[p][i]));
  }
  assert.deepStrictEqual([192, 192, 96, 24, 4], Object.keys(tb).map(p => tb[p].length));
  assert.strictEqual(MES.periodes.jugement, '2018-07 → 2024-09');
  assert.strictEqual(MES.pas['5m'].T1.passe, true);
  for (const p of ['5m', '15m', '1h', '4h']) {
    const pr = MES.pas[p].preuve_controle.table;
    assert.ok(pr.avec1.cv_entre_cases < pr.sans1.cv_entre_cases && pr.avec4.cv_entre_cases < pr.sans4.cv_entre_cases, p + ' : la séance réduit l\'écart entre les heures');
  }
  const h = MES.pas['5m'].preuve_controle.hasard;
  assert.ok(h.avec1.cv_entre_cases >= h.sans1.cv_entre_cases * 0.99, 'témoin : un profil au hasard ne réduit rien');
});

T('E2 heures d\'été : New York (midi UTC) et Londres (01:00 UTC) = le fuseau du système, chaque jour 2018 → 2030', () => {
  const c = avec12f();
  const nom = (tz) => new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' });
  const fNY = nom('America/New_York'), fL = nom('Europe/London');
  const zone = (f, t) => f.formatToParts(new Date(t)).find(x => x.type === 'timeZoneName').value;
  let n = 0, eteN = 0, eteL = 0;
  for (let t = Date.UTC(2018, 0, 1); t < Date.UTC(2031, 0, 1); t += JOUR) {
    const ny = zone(fNY, t + JOUR / 2) === 'EDT'; assert.strictEqual(c._seances.eteNY(t + 3 * 3600000), ny, 'New York ' + new Date(t).toISOString());
    for (const h of [0.5, 1.5]) { const tl = t + h * 3600000, lo = zone(fL, tl) !== 'GMT'; assert.strictEqual(c._seances.eteLondres(tl), lo, 'Londres ' + new Date(tl).toISOString()); if (lo) eteL++; }
    if (ny) eteN++; n++;
  }
  assert.ok(n > 4700 && eteN > 3000 && eteL > 5000, 'témoin : les deux régimes existent (' + eteN + ' / ' + n + ')');
});

T('E3 agitation = profil de la bougie en cours / moyenne des 20 d\'avant (recalculée à part) ; ouvertures agitées, nuit calme, jour ≈ 1', () => {
  const c = avec12f(), S = c._seances, MS = { '5m': 300000, '15m': 900000, '1h': 3600000, '4h': 14400000, '1j': JOUR };
  const CR = { '5m': 30, '15m': 30, '1h': 60, '4h': 240, '1j': 1440 };
  const prof = (p, t) => { const tb = MES.table[p], ns = tb.length / 4, d = new Date(t), w = d.getUTCDay() === 0 || d.getUTCDay() === 6;
    return tb[((S.eteNY(t) ? 2 : 0) + (w ? 1 : 0)) * ns + Math.floor((d.getUTCHours() * 60 + d.getUTCMinutes()) / CR[p])]; };
  let x = 20261216, vu = 0;
  const alea = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 2000; i++) {
    const t = Date.UTC(2019, 0, 1) + Math.floor(alea() * 11 * 365 * JOUR);
    for (const p of Object.keys(MS)) {
      const n = MS[p], i0 = Math.floor(t / n) * n; let s = 0; for (let k = 1; k <= 20; k++) s += prof(p, i0 - k * n);
      const att = prof(p, i0) / (s / 20); assert.ok(Math.abs(S.agitation(p, t) - att) < 1e-12, p + ' ' + new Date(t).toISOString());
      if (Math.abs(att - 1) > 0.05) vu++;
    }
  }
  assert.ok(vu > 2000, 'témoin : l\'agitation n\'est pas 1 partout (' + vu + ')');
  const ag = (iso, p) => S.agitation(p, Date.parse(iso));
  assert.ok(ag('2026-12-16T14:31:00Z', '5m') > 1.1, 'ouverture de New York (hiver) au pas de 5 min : ' + ag('2026-12-16T14:31:00Z', '5m'));
  assert.ok(ag('2026-07-15T13:31:00Z', '5m') > 1.1, 'ouverture de New York (été)');
  assert.ok(ag('2026-12-16T00:01:00Z', '5m') > 1.15, 'ouverture de Tokyo');
  assert.ok(ag('2026-12-16T05:01:00Z', '5m') < 1, 'fin de nuit asiatique, calme');
  for (const iso of ['2026-12-16T10:00:00Z', '2026-07-08T10:00:00Z']) { const a = ag(iso, '1j'); assert.ok(a > 0.95 && a < 1.12, '1 j de semaine ≈ 1 : ' + a); }
  for (const iso of ['2026-12-19T10:00:00Z', '2026-07-05T10:00:00Z']) { const a = ag(iso, '1j'); assert.ok(a < 0.9, '1 j de week-end : plus calme (mesuré) : ' + a); }
});

T('E4 agitation = 1 exactement : lecture coupée, AA sur bougies fabriquées, pas inconnu ; lue en EV, RE et AA réelle', () => {
  const t = Date.parse('2026-12-16T14:31:00Z');
  const mk = (S, tf, aaR) => avec12f({ S, _modeTf: () => tf, _aaReelle: () => aaR });
  assert.ok(mk({ tradingMode: 'real' }, '5m', true)._seanceAgit('BTC/USDT', t) > 1.1, 'RE 5 min : lue');
  assert.ok(Math.abs(mk({ tradingMode: 'paperReal' }, '4h', true)._seanceAgit('BTC/USDT', t) - 1) > 0.05, 'EV 4 h : lue');
  assert.ok(mk({ tradingMode: 'sim' }, '5m', true)._seanceAgit('BTC/USDT', t) > 1.1, 'AA réelle : lue');
  assert.strictEqual(mk({ tradingMode: 'sim' }, '5m', false)._seanceAgit('BTC/USDT', t), 1, 'AA sur bougies fabriquées : 1');
  assert.strictEqual(avec12f({ S: { tradingMode: 'sim' }, _modeTf: () => '5m' })._seanceAgit('BTC/USDT', t), 1, 'AA, 02 absent (_aaReelle illisible) : fabriquées → 1 (relecture C5)');
  assert.strictEqual(mk({ tradingMode: 'real', bdSeances: { v: 1, on: 0 } }, '5m', true)._seanceAgit('BTC/USDT', t), 1, 'lecture coupée : 1');
  assert.ok(mk({ tradingMode: 'real', bdSeances: { v: 1, on: 1 } }, '5m', true)._seanceAgit('BTC/USDT', t) > 1.1, 'on = 1 : lue');
  assert.strictEqual(mk({ tradingMode: 'real' }, '3m', true)._seanceAgit('BTC/USDT', t), 1, 'pas inconnu : 1');
  const c = avec12f({ S: { tradingMode: 'real' } });   // 18d absent : aucun pas
  assert.strictEqual(c._seanceAgit('BTC/USDT', t), 1, 'pas du mode illisible : 1');
  assert.strictEqual(c._seanceMise(1.3), 1 / 1.3); assert.strictEqual(c._seanceMise(0.8), 1); assert.strictEqual(c._seanceMise(1), 1); assert.strictEqual(c._seanceMise(NaN), 1);
});

// ── E5 : les lignes de 10f, en vm ──
const L_VOL0 = ligne(F10, 'const volCV0    ='), L_AGS = ligne(F10, 'let _agS = 1;'), L_VOL = ligne(F10, 'const volCV     ='), L_K = ligne(F10, 'const _k = ');
const L_STMT = ['const _thTp =', 'const _thSl =', 'const _thTpC =', 'const _thSlC =', 'const _thCapD =', 'const volFilter =', 'const tpPctE=', 'const _slNoise =', 'const slPctE', 'const _tpGuess =', 'const _tpFrac', 'const tpPct=', 'const slPct=', 'const _agMise =', 'const stakeRaw   ='].map(d => ligne(F10, d));
const L_FINAL = ligne(F10, 'if (_agMise < 1 && S.tradingMode'), L_THNOTE = ligne(F10, '_thNote(pair, finalSignalWithMem,'), L_TC = ligne(F10, 'const tc=Math.round('), L_TRACE = ligne(F10, 'if (_agS !== 1) {');
const OLD = {
  tpE: (c, v) => Math.max(0.6, c * 3.2 * (1 + v * 9)),
  slE: (c, v) => Math.max(0.45, Math.min((v * 100) * 1.4, OLD.tpE(c, v) / 1.4)),
  tp: (c, v) => Math.max(1.2, c * 4.5 * (1 + v * 8)),
  sl: (c, v) => Math.max(0.6, OLD.tp(c, v) * 0.35),
  cap: (sl) => Math.min(3, Math.max(1.5, 2 * sl)),
  vf: (v) => v > 0.05 ? 0.85 : v < 0.008 ? 1.10 : 1.0,
  tc: (c, v) => Math.round(Math.max(10, Math.min(300, (1 - c * 0.65) * Math.min(1.6, 1 + v * 28) * 55)) / 10) * 10,
};
function f10(conv, v, ag) {
  const notes = [];
  const c = base({ effectiveConviction: conv, conviction: conv, _thTbC: 0, pair: 'BTC/USDT', finalSignalWithMem: 0.4, raw: { stddev: { cv: v } }, _thNote: (...a) => notes.push(a),
    stakeBase: 10, maxStake: 60, convScale: 0.5, _perfMult: 0.9, _convStakeMult: 1, S: { tradingMode: 'paperReal' }, finalStake: 40 });
  if (ag !== undefined) { c._seanceAgit = () => ag; c._seanceMise = (a) => a > 1 ? 1 / a : 1; }
  const run = (s) => vm.runInContext(s.replace(/^\s*const /, 'var ').replace(/^\s*let /, 'var '), c);
  [L_VOL0, L_AGS, L_VOL, L_K].forEach(run); L_STMT.forEach(run); run(L_TC.replace(/^\s*const tc=/, 'var tc=')); vm.runInContext(L_FINAL, c);
  vm.runInContext(L_THNOTE, c); c.__notes = notes; return c;
}
T('E5 10f : sans 12f = formules d\'avant au bit près (témoin) ; avec 12f : objectif, stop, pertes max sur volCV × agitation ; volFilter et cycle sur le bruit brut ; mise ÷ agitation > 1', () => {
  let vu = 0;
  for (const conv of [0.05, 0.3, 0.55, 0.9]) for (const v of [0.002, 0.01, 0.05, 0.12]) {
    for (const ag of [undefined, 1]) {   // sans 12f, ou lecture à 1 : rien ne change
      const c = f10(conv, v, ag);
      assert.strictEqual(c.volCV, v); assert.strictEqual(c._agS, 1); assert.strictEqual(c._agMise, 1); assert.strictEqual(c.stakeRaw, 30 * 0.9 * 1, 'mise d\'avant'); assert.strictEqual(c.finalStake, 40, 'mise finale d\'avant');
      assert.strictEqual(c.tpPctE, OLD.tpE(conv, v)); assert.strictEqual(c.slPctE, OLD.slE(conv, v)); assert.strictEqual(c._thSl, OLD.slE(conv, v));
      assert.strictEqual(c.tpPct, OLD.tp(conv, v)); assert.strictEqual(c.slPct, OLD.sl(conv, v)); assert.strictEqual(c._tpFrac, OLD.tpE(conv, v) / 100);
      assert.strictEqual(c.volFilter, OLD.vf(v)); assert.strictEqual(c.tc, OLD.tc(conv, v)); assert.strictEqual(c._thCapD, OLD.cap(OLD.slE(conv, v)));
      assert.deepStrictEqual(Array.from(c.__notes[0]).slice(2), [OLD.cap(OLD.slE(conv, v)), OLD.cap(OLD.slE(conv, v))]);
    }
    for (const ag of [0.85, 1.3, 1.8]) {
      const c = f10(conv, v, ag), w = v * ag;
      assert.strictEqual(c._agS, ag); assert.strictEqual(c.volCV, w);
      assert.strictEqual(c.tpPctE, OLD.tpE(conv, w)); assert.strictEqual(c.slPctE, OLD.slE(conv, w)); assert.strictEqual(c._thSl, OLD.slE(conv, w));
      assert.strictEqual(c.tpPct, OLD.tp(conv, w)); assert.strictEqual(c.slPct, OLD.sl(conv, w)); assert.strictEqual(c._tpFrac, OLD.tpE(conv, w) / 100);
      assert.deepStrictEqual(Array.from(c.__notes[0]).slice(2), [OLD.cap(OLD.slE(conv, w)), OLD.cap(OLD.slE(conv, w))], 'perte max des entrées de la chaîne (12e) : celle de la séance');
      assert.strictEqual(c._thCapD, OLD.cap(OLD.slE(conv, w)));
      assert.strictEqual(c.volFilter, OLD.vf(v), 'volFilter : bruit brut'); assert.strictEqual(c.tc, OLD.tc(conv, v), 'durée du cycle : bruit brut');
      assert.strictEqual(c._agMise, ag > 1 ? 1 / ag : 1, 'mise ÷ agitation au-dessus de 1 seulement'); assert.strictEqual(c.stakeRaw, 30 * 0.9, 'la mise brute ne le porte pas (sinon le plafond de l\'EV l\'annule)');
      assert.strictEqual(c.finalStake, ag > 1 ? Math.round(40 / ag * 10) / 10 : 40, 'EV : APRÈS son plafond, la mise finale ÷ agitation');
      if (Math.abs(c.slPctE - OLD.slE(conv, v)) > 1e-9) vu++;
    }
  }
  assert.ok(vu >= 16, 'témoin : la séance change le stop (' + vu + ')');
  for (const [mode, att] of [['sim', 30.8], ['paperReal', 30.8], ['real', 40]]) {   // agitation 1,3 : 40 / 1,3 = 30,77 → 30,8 ; RE : l'exécuteur l'applique, pas 10f
    const c = base({ _agMise: 1 / 1.3, S: { tradingMode: mode }, finalStake: 40 }); vm.runInContext(L_FINAL, c); assert.strictEqual(c.finalStake, att, mode);
  }
  // 12f qui lève une erreur ou rend n'importe quoi : 1
  for (const bad of [() => { throw new Error('x'); }, () => NaN, () => -2, () => 'x']) {
    const c = base({ raw: { stddev: { cv: 0.01 } }, pair: 'BTC/USDT', _seanceAgit: bad });
    [L_VOL0, L_AGS, L_VOL].forEach(s => vm.runInContext(s.replace(/^\s*const /, 'var ').replace(/^\s*let /, 'var '), c));
    assert.strictEqual(c._agS, 1); assert.strictEqual(c.volCV, 0.01);
  }
  // la position garde ce que les bots ont lu (seulement quand la séance a compté)
  for (const ag of [1, 1.25]) {
    const c = base({ _agS: ag, _agMise: ag > 1 ? 1 / ag : 1, pair: 'BTC/USDT', np: {}, _seance: () => ({ nom: 'US', ouv: 1 }) });
    vm.runInContext(L_TRACE, c);
    if (ag === 1) assert.strictEqual(c.np._seance, undefined); else assert.strictEqual(JSON.stringify(c.np._seance), JSON.stringify({ n: 'US', a: 1.25, f: 0.8 }));
  }
});

T('E5b ordre réel de la chaîne : perte max de l\'entrée de la bougie en cours ; sans elle, celle de CETTE décision (formule de l\'entrée), jamais rien (relecture N3)', () => {
  const L1 = ligne(F10, 'if (Number(_reCh.cap) > 0) np._capCh'), L2 = ligne(F10, 'else np._capCh = ');
  const run = (cap, sl, k) => { const c = base({ _reCh: { cap }, np: {}, slPctE: sl, _k: k }); vm.runInContext(L1 + '\n' + L2, c); return c.np._capCh; };
  assert.strictEqual(run(2.0, 1.2, 1), 2.0, 'entrée de la bougie en cours : sa perte max');
  assert.strictEqual(run(null, 1.2, 1), 2.4, 'sans entrée : 2 × stop de la décision');
  assert.strictEqual(run(null, 0.5, 1), 1.5, 'bornée en bas (1,5 k)'); assert.strictEqual(run(null, 2.5, 1), 3, 'bornée en haut (3 k)');
  assert.ok(Math.abs(run(null, 4, 4.37) - 8) < 1e-12 && Math.abs(run(null, 3, 4.37) - 1.5 * 4.37) < 1e-12, 'à l\'échelle du pas (4 h : k = 4,37)');
});

T('E6 sauvegarde : 09b1 sauve S.bdSeances, 09b2 le relit (v 1), le manifeste le connaît', () => {
  const l1 = ligne(B1, 'bdSeances:'); assert.ok(/bdSeances:\s+S\.bdSeances\s+\|\| null,/.test(l1), l1);
  const l2 = ligne(B2, 'if (snap.bdSeances');
  for (const [snap, att] of [[{ bdSeances: { v: 1, on: 0 } }, { v: 1, on: 0 }], [{ bdSeances: { v: 2, on: 0 } }, undefined], [{}, undefined]]) {
    const c = base({ S: {}, snap }); vm.runInContext(l2, c); assert.strictEqual(JSON.stringify(c.S.bdSeances), JSON.stringify(att));
  }
  const c = base(); vm.runInContext(ligne(B2, 'window._APPLYSNAP_MANIFEST ='), c);
  assert.ok(c._APPLYSNAP_MANIFEST.includes('bdSeances') && c._APPLYSNAP_MANIFEST.includes('bdChaine'));
});

T('E7 page : 12f après 10f et 12e, au jeton ; séances nommées', () => {
  const J = require(path.join(ROOT, 'banc-fixtures', 'jeton.js'))(HTML); assert.deepStrictEqual(J.problemes, []);
  const i10 = HTML.indexOf('js/10f-resolveur-cycle.js?v='), i12e = HTML.indexOf('js/12e-chaine.js?v='), i12f = HTML.indexOf('js/12f-seances.js?v=' + J.TOK);
  assert.ok(i10 > 0 && i12e > i10 && i12f > i12e, 'ordre');
  const c = avec12f({ S: { tradingMode: 'real' }, _modeTf: () => '5m' });
  const nom = (iso) => c._seance('BTC/USDT', Date.parse(iso)).nom;
  assert.strictEqual(nom('2026-12-16T02:00:00Z'), 'Asie'); assert.strictEqual(nom('2026-12-16T09:00:00Z'), 'Europe');
  assert.strictEqual(nom('2026-12-16T15:00:00Z'), 'Europe + US'); assert.strictEqual(nom('2026-12-16T18:00:00Z'), 'US');
  assert.strictEqual(nom('2026-12-16T22:00:00Z'), 'hors séance'); assert.strictEqual(nom('2026-12-19T15:00:00Z'), 'week-end');
  assert.strictEqual(nom('2026-07-15T07:30:00Z'), 'Europe', 'été : Londres ouvre à 07:00 UTC');
  assert.strictEqual(c._seance('BTC/USDT', Date.parse('2026-12-16T14:40:00Z')).ouv, 10, 'minutes depuis l\'ouverture de New York');
});

T('E8 la mesure (script Python) et 12f classent pareil : samedi-dimanche, créneaux, ordre des cases, heure d\'été à midi UTC (relecture du 16/12 : le 1er passage comptait vendredi + samedi)', () => {
  const PY = rd('rejeu/mesure_seances.py'), c = avec12f(), S = c._seances;
  const mW = PY.match(/we = \(\(\(ts \/\/ 86400000\) \+ (\d)\) % 7 >= 5\)/); assert.ok(mW, 'week-end du script introuvable');
  let n = 0;
  for (let t = Date.UTC(2018, 6, 1); t < Date.UTC(2031, 0, 1); t += JOUR / 4) { const py = ((Math.floor(t / JOUR) + Number(mW[1])) % 7) >= 5; assert.strictEqual(S.weekEnd(t), py, new Date(t).toISOString()); n++; }
  assert.ok(n > 18000);
  const mS = PY.match(/sl = \{'5m': mod \/\/ (\d+), '15m': mod \/\/ (\d+), '1h': mod \/\/ (\d+), '4h': mod \/\/ (\d+), '1j': mod \* 0\}/); assert.ok(mS, 'créneaux du script introuvables');
  assert.strictEqual(JSON.stringify([S.creneau['5m'], S.creneau['15m'], S.creneau['1h'], S.creneau['4h']]), JSON.stringify(mS.slice(1, 5).map(Number)));
  assert.strictEqual(S.creneau['1j'], 1440, '1 j : un seul créneau');
  assert.ok(/case = \(us \* 2 \+ we\) \* ns \+ sl/.test(PY), 'ordre des cases du script : (été × 2 + week-end) × créneaux + créneau, celui de 12f');
  assert.ok(/BASE \+ d \* 86400000 \+ 43200000/.test(PY) && /ZoneInfo\('America\/New_York'\)\)\.utcoffset\(\) == datetime\.timedelta\(hours=-4\)/.test(PY), 'heure d\'été du script : New York, midi UTC');
  assert.ok(/'5m': 1, '15m': 3, '1h': 12, '4h': 48, '1j': 288/.test(PY) && JSON.stringify(Object.keys(S.pasMs)) === JSON.stringify(['5m', '15m', '1h', '4h', '1j']), 'mêmes pas');
});

console.log('\n' + (fail ? '❌' : '✅') + ' ' + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
