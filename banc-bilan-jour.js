// banc-bilan-jour.js — [GO BILAN JOUR · 13/12/2026] VERSION 20261213a · un pas de temps se juge sur SES clôtures (10e6 _lastCloses, 02 closePosition).
// Rams (13/12 00:46 « Go bilan jour ») — ETAT § 4, mission 3. Constat (rejeu/bilan_jour.py sur le backup du serveur, 12/12 23:50 UTC) : depuis go jour
// (06/12) l'EV décide sur la bougie du jour mais 1 seul trade en 6,5 jours ; ses 20 dernières clôtures par paire étaient toutes de 15 min (net −0,32 à
// −0,97 %/trade) → 10f : plancher 0,30 + 0,12 = 0,42 sur les 11 paires (+0,10 sur la porte par régime), la décision du jour la plus forte valait 0,27 ;
// sans trade du jour, rien ne remplaçait ces clôtures : un verrou permanent.
// Fonctions RÉELLES de 10e6 et de 18d dans une vm ; la ligne de clôture RÉELLE de 02 (texte extrait). Données : banc-fixtures/bilan-jour-20261213.json
// (lignes ps.trades du serveur). Règle 10 (CLAUDE.md) : chaque changement à côté de son TÉMOIN (le code d'avant, a3da08a, voit la différence).
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const AVANT = 'a3da08a';   // main avant go bilan jour (20261212e)
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); } }
const s10e6 = rd('js/10e6-frais-slippage.js'), s18d = rd('js/18d-jour.js'), s02 = rd('js/02-state-init.js');
let s10e6Avant = null;
try { s10e6Avant = cp.execFileSync('git', ['show', AVANT + ':js/10e6-frais-slippage.js'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { s10e6Avant = null; }
const FX = JSON.parse(rd('banc-fixtures/bilan-jour-20261213.json'));
const EV11 = FX.paperRealActivePairs;
const clone = o => JSON.parse(JSON.stringify(o));
// une page : 10e6 (+ 18d si demandé) ; mode et pas comme sur le serveur (EV 1j, RE 5m, AA 15m)
function mk(code10e6, o) {
  o = o || {};
  const S = Object.assign({ tradingMode: 'paperReal', realTimeframe: '5m', paperRealTimeframe: '1j', pairStates: {}, walletStore: clone(FX.walletStore),
    feeConfig: { makerRate: 0.001, takerRate: 0.001, fundingRate: 0.00005, slippage: 0.0003 }, leverageBorrowRate: 0 }, o.S || {});
  const c = { S, Math, Number, Object, Array, JSON, isFinite, String, console, lmsrP: () => 0.5, getTechSignals: () => null };
  c.window = c;
  c._getActiveRealTimeframe = function () { if (S.tradingMode === 'real') return S.realTimeframe || '15m'; if (S.tradingMode === 'paperReal') return S.paperRealTimeframe || '15m'; return '15m'; };   // 02:2829, mot pour mot
  vm.createContext(c);
  if (o.j18 !== false) vm.runInContext(s18d, c);
  vm.runInContext(code10e6, c);
  return { c, S, run: x => vm.runInContext(x, c) };
}
const ps = (m, p) => FX.walletStore[m].pairStates[p];
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
console.log('▶ banc-bilan-jour');

T('J1 · EV au jour, sur les VRAIES lignes du serveur : les 11 paires redeviennent NEUTRES (aucune clôture du jour → null) ; TÉMOIN : le code d\'avant les jugeait toutes sur leurs 15 min, net < −0,15 %/trade → plancher 0,42 (+0,10 sur la porte)', () => {
  assert.ok(s10e6Avant, 'code d\'avant lisible (git show ' + AVANT + ')');
  const n = mk(s10e6), a = mk(s10e6Avant);
  assert.strictEqual(EV11.length, 11);
  for (const p of EV11) {
    assert.strictEqual(n.c._pairNetExpectancy(ps('paperReal', p), p), null, p + ' : neutre au jour');
    const x = a.c._pairNetExpectancy(ps('paperReal', p), p);
    assert.ok(x && x.n >= 10 && x.netPct < -0.15, p + ' témoin : ' + JSON.stringify(x));
  }
  // conséquence en 10f (formules lues dans 10f, inchangées) : plancher 0,30 + 0,12 si net < −0,15 ; +0,10 sur la porte par régime si net < 0
  const s10f = rd('js/10f-resolveur-cycle.js');
  assert.ok(/const _netExp\s+= _pairNetExpectancy\(ps, pair\);/.test(s10f) && /const _expPenalty = \(_netExp && _netExp\.netPct < 0\) \? 0\.10 : 0;/.test(s10f), '10f : porte +0,10 lue sur _pairNetExpectancy');
  assert.ok(/_pairWatch = _pairExp < -0\.15;/.test(s10f) && /\(_thOn \? _thL : 0\.30\)/.test(s10f) && /\(_pairWatch \? 0\.12 : 0\)/.test(s10f), '10f : plancher 0,30 + 0,12 en surveillance');
  const plancher = x => 0.30 + ((x && x.netPct < -0.15) ? 0.12 : 0);
  assert.deepStrictEqual(EV11.map(p => plancher(n.c._pairNetExpectancy(ps('paperReal', p), p))), EV11.map(() => 0.30));
  assert.deepStrictEqual(EV11.map(p => Math.round(plancher(a.c._pairNetExpectancy(ps('paperReal', p), p)) * 100) / 100), EV11.map(() => 0.42));
});

T('J2 · TÉMOINS D\'IDENTITÉ : RE (5 min → clé 15 min), AA (15 min) et une EV remise à 15 min lisent EXACTEMENT les mêmes clôtures qu\'avant, sur les vraies lignes ; porte des frais 09c et bases solides du RE (_learnedNetUsd) identiques', () => {
  for (const [mode, tfEV] of [['real', '1j'], ['sim', '1j'], ['paperReal', '15m']]) {
    const n = mk(s10e6, { S: { tradingMode: mode, paperRealTimeframe: tfEV } }), a = mk(s10e6Avant, { S: { tradingMode: mode, paperRealTimeframe: tfEV } });
    for (const m of ['sim', 'paperReal', 'real']) for (const p of Object.keys(FX.walletStore[m].pairStates)) {
      const t = ps(m, p).trades;
      assert.ok(eq(n.c._lastCloses(t), a.c._lastCloses(t)), mode + '/' + m + ' ' + p + ' : _lastCloses');
      assert.ok(eq(n.c._pairNetExpectancy(ps(m, p), p), a.c._pairNetExpectancy(ps(m, p), p)), mode + '/' + m + ' ' + p + ' : _pairNetExpectancy');
      n.S.pairStates = { [p]: ps(m, p) }; a.S.pairStates = { [p]: ps(m, p) };
      assert.ok(eq(n.c._costGateForOpen(p, 100, 0), a.c._costGateForOpen(p, 100, 0)), mode + '/' + m + ' ' + p + ' : _costGateForOpen');
    }
    for (const p of EV11) assert.ok(eq(n.c._learnedNetUsd(p), a.c._learnedNetUsd(p)), mode + ' ' + p + ' : _learnedNetUsd');
  }
  const re = mk(s10e6, { S: { tradingMode: 'real' } });
  assert.ok(re.c._learnedNetUsd('BTC/USDT') && re.c._learnedNetUsd('BTC/USDT').n >= 10, 'le RE garde ses bases AA + EV de 15 min');
});

T('J3 · EV au jour avec des clôtures DU JOUR (ligne marquée tf « 1j ») : seules elles comptent — 12 clôtures du jour à +1 % brut parmi 19 de 15 min à −0,4 % → net +0,725 %/trade, plus de surveillance ; 9 seulement → neutre ; le RE lit tout, comme avant', () => {
  const quinze = Array.from({ length: 19 }, () => ({ type: 'position', stakeUsdt: 100, pnlUsdt: -0.4 }));
  const jour = Array.from({ length: 12 }, () => ({ type: 'position', stakeUsdt: 100, pnlUsdt: 1.0, tf: '1j' }));
  const n = mk(s10e6), a = mk(s10e6Avant);
  const x = n.c._pairNetExpectancy({ trades: quinze.concat(jour) }, 'BTC/USDT');
  assert.deepStrictEqual(JSON.parse(JSON.stringify(x)), { n: 12, grossPct: 1, netPct: 0.725 });
  const y = n.c._pairNetExpectancy({ trades: jour.slice(0, 3).concat(quinze, jour.slice(3, 9)) }, 'BTC/USDT');
  assert.strictEqual(y, null, '9 clôtures du jour seulement : neutre (moins de 10)');
  const w = a.c._pairNetExpectancy({ trades: quinze.concat(jour) }, 'BTC/USDT');
  assert.strictEqual(w.n, 20, 'témoin : l\'ancien code mêlait les pas (20 dernières, toutes)');
  const r = mk(s10e6, { S: { tradingMode: 'real' } });
  r.S.walletStore = { sim: { pairStates: {} }, paperReal: { pairStates: { 'BTC/USDT': { trades: quinze.concat(jour) } } } };
  const b = r.c._learnedNetUsd('BTC/USDT'), b0 = mk(s10e6Avant, { S: { tradingMode: 'real' } }); b0.S.walletStore = r.S.walletStore;
  assert.ok(eq(b, b0.c._learnedNetUsd('BTC/USDT')) && b.n === 20, 'RE : ses bases AA + EV lisent toutes les clôtures, comme avant (' + JSON.stringify(b) + ')');
  const cinq = Array.from({ length: 4 }, () => ({ type: 'position', stakeUsdt: 100, pnlUsdt: 0.2, tf: '5m' }));   // pas sans échelle mesurée : même clé que 15 min (18d _tfKey)
  const e = mk(s10e6, { S: { paperRealTimeframe: '15m' } });
  assert.strictEqual(e.c._pairNetExpectancy({ trades: quinze.slice(0, 8).concat(cinq) }, 'BTC/USDT').n, 12, 'EV à 15 min : une ligne « 5m » compte avec celles de 15 min (18d _tfKey)');
});

T('J4 · sans 18d (fonctions de 10e6 extraites seules, comme dans les autres bancs) : aucune clôture filtrée, comme avant', () => {
  const n = mk(s10e6, { j18: false }), a = mk(s10e6Avant, { j18: false });
  const t = Array.from({ length: 15 }, (_, i) => ({ type: 'position', stakeUsdt: 100, pnlUsdt: i % 3 - 1, tf: i % 2 ? '1j' : undefined }));
  assert.ok(eq(n.c._lastCloses(t), a.c._lastCloses(t)) && n.c._lastCloses(t).length === 15);
  for (const p of EV11) assert.ok(eq(n.c._pairNetExpectancy(ps('paperReal', p), p), a.c._pairNetExpectancy(ps('paperReal', p), p)), p);
});

T('J5 · 02 closePosition (ligne réelle) : une position du jour écrit tf « 1j » sur sa ligne ; une position de 15 min ou sans pas : AUCUN champ tf (ligne identique à avant une fois sauvée)', () => {
  const a = s02.indexOf('if (!_part) ps.trades.push({'), b = s02.indexOf('});', a);
  assert.ok(a > 0 && b > a, 'ligne de clôture trouvée dans 02');
  const code = s02.slice(a, b + 3);
  assert.ok(/tf:\s+\(pos\._tf && pos\._tf !== '15m'\) \? pos\._tf : undefined/.test(code), 'champ tf écrit');
  const ligne = (pos) => { const c = { ps: { trades: [] }, pos, amount: '1', cur: 101, realisedPct: 1, realisedUsd: 1, cfg: { dec: 2 }, _vxPos: false, _urg: false, _part: false, nowStr: () => '01:00:00', Date, Array, String, Math };
    vm.createContext(c); vm.runInContext(code, c); return JSON.parse(JSON.stringify(c.ps.trades[0])); };
  const base = { side: 'long', stakeUsdt: 100, entryPrice: 100, amount: '1', entryTs: 1, entryTime: '00:00' };
  assert.strictEqual(ligne(Object.assign({ _tf: '1j' }, base)).tf, '1j');
  const l15 = ligne(Object.assign({ _tf: '15m' }, base)), l0 = ligne(base);
  assert.ok(!('tf' in l15) && !('tf' in l0), 'pas de champ tf hors du jour');
  delete l0.ts; const k = Object.keys(l0).sort();
  assert.deepStrictEqual(k, ['amount', 'entryPrice', 'entryTime', 'entryTs', 'pnl', 'pnlUsdt', 'price', 'side', 'stakeUsdt', 'time', 'type'], 'mêmes champs sauvés qu\'avant');
  // 10f pose le pas de la position (hors 15 min) à l'ouverture, 10i au premier chemin : la ligne le reprend
  assert.ok(/if \(_ntf !== '15m'\) np\._tf = _ntf;/.test(rd('js/10f-resolveur-cycle.js')) && /pos\._tf = _ptf;/.test(rd('js/10i-intel-bus.js')));
});

T('J6 · RE passé au jour ou à 1 h / 4 h (réglage possible par ordre signé, 19b) : AUCUN changement — veto « paire perdante », porte des frais et bases solides identiques au code d\'avant, sur les vraies lignes (relecture séparée du 13/12)', () => {
  for (const tf of ['1j', '1h', '4h']) {
    const n = mk(s10e6, { S: { tradingMode: 'real', realTimeframe: tf } }), a = mk(s10e6Avant, { S: { tradingMode: 'real', realTimeframe: tf } });
    for (const m of ['sim', 'paperReal', 'real']) for (const p of Object.keys(FX.walletStore[m].pairStates)) {
      assert.ok(eq(n.c._pairNetExpectancy(ps(m, p), p), a.c._pairNetExpectancy(ps(m, p), p)), tf + ' ' + m + ' ' + p);
      n.S.pairStates = { [p]: ps(m, p) }; a.S.pairStates = { [p]: ps(m, p) };
      assert.ok(eq(n.c._costGateForOpen(p, 100, 0), a.c._costGateForOpen(p, 100, 0)), tf + ' ' + m + ' ' + p + ' : porte');
    }
    for (const p of EV11) assert.ok(eq(n.c._learnedNetUsd(p), a.c._learnedNetUsd(p)), tf + ' ' + p + ' : bases');
  }
  const t = mk(s10e6, { S: { tradingMode: 'real', realTimeframe: '1j' } }), cl = Array.from({ length: 12 }, () => ({ type: 'position', stakeUsdt: 100, pnlUsdt: -1 }));
  t.S.pairStates = { 'BTC/USDT': { trades: cl } };
  assert.strictEqual(t.c._costGateForOpen('BTC/USDT', 100, 0).veto, true, 'RE au jour : le veto « paire perdante » tombe toujours sur ses clôtures de 15 min');
});

console.log(fail ? '  ❌ ' + pass + '/' + (pass + fail) + ' tests passés' : '  ✅ ' + pass + '/' + pass + ' tests passés');
process.exit(fail ? 1 : 0);
