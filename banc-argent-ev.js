// banc-argent-ev.js — [GO ARGENT EV · 18/12/2026] Rams (18/12 22:18) : « Fo argent ev ». L'EV (libre, 21/11) décide une fois par JOUR (S47) mais
// ouvrait encore par les portes posées à la main pour 15 min (par régime 0,35 / 0,25 / 0,18 ; plancher 0,30 ; 0,15). Mesuré (*app*, backup du serveur
// 18/12 21:20 UTC, rejeu/plancher_ev.py) : 142 décisions du jour, aucune ≥ 0,30 ; au plus 125 bloquées entre 0,03 et 0,30 ; celles des seuls bots :
// net virtuel +0,56 %/trade à 1 j (n 51, 5 jours indépendants dont 3 positifs, témoin sens contraire −1,32 %) ; 17 muettes (< 0,03) : −0,74 %.
// Remède (10f) : comme l'école (13/12), à un pas autre que 15 min et quand les BOTS décident, la décision commune non muette (|C| ≥ 0,03, 12b VETO)
// suffit. Relecture séparée : 09c refusait ensuite tout par la garde « Volatilité anormale » (03 security_v1, cv20 > 0,04, réglé à 15 min ; au jour
// 420 fenêtres sur 496 au-dessus, à 15 min 0 sur 492) → en EV, cv ramené à 15 min (÷ k, 18d), comme volCV dans 10f.
//   A1 · vrai 18d + vrai 02 _getActiveRealTimeframe + la condition _evBots de 10f, évaluée telle qu'écrite : EV au jour + bots → oui ;
//        TÉMOINS : EV à 15 min, EV à 5 min (même clé que 15 min), repli des bots, pas de décision, AA, RE, débranché (voieBots = 0) → non
//   A2 · 10f : _evBots entre dans la voie des bots, qui remplace les trois portes à la main (régime, 0,15, plancher 0,30) ; le coup de pouce
//        anti-stagnation ne s'y ajoute pas ; la sortie « Signal inversé » garde les portes d'avant ; le gain net estimé reste exigé en EV
//   A3 · 10f se compile ; _evBots est posé après _dcR et avant _voieBots ; une seule définition
//   A4 · les chiffres du rejeu sont ceux du code : 0,03 = 12b VETO, 0,30 = plancher de 10f ; le pas de l'EV se lit par 18d (_tfKey)
//   A5 · le jeton de la page est le même partout (79 scripts + DOC_V), 10f compris
//   A6 · vrai 03 security_v1 (le cas tel qu'écrit) : EV au jour, cv du jour 0,113 → approuvé (0,0094 ramené à 15 min) ; 0,42 → avertit ; 0,60 → veto ;
//        TÉMOINS : AA et RE au cv 0,113 → veto ; EV à 15 min (k = 1) cv 0,05 → veto ; 18d absent → veto (comme avant)
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }

const F10 = rd('js/10f-resolveur-cycle.js');
function exprEvBots() {
  const a = F10.indexOf('const _evBots = ('); assert.ok(a > 0, '_evBots absent de 10f');
  const b = F10.indexOf(');\n', a); assert.ok(b > a, 'fin de _evBots');
  return F10.slice(a + 'const _evBots = '.length, b + 1);
}
// La condition telle qu'écrite dans 10f, dans un monde avec le VRAI 18d (_tfKey, _modeTf) et le VRAI 02 _getActiveRealTimeframe.
function evBots(S, dcR) {
  const ctx = { console: { log() {}, warn() {} }, Math, Number, Object, Array, JSON, isFinite, String, Date, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0 };
  ctx.window = ctx; ctx.S = S; ctx._aaReelle = () => !(S.aaReelle === 0);
  vm.createContext(ctx);
  const f02 = rd('js/02-state-init.js'); const i = f02.indexOf('function _getActiveRealTimeframe() {'); assert.ok(i > 0, '02 _getActiveRealTimeframe');
  const j = f02.indexOf('\n}\n', i); vm.runInContext(f02.slice(i, j + 3) + 'window._getActiveRealTimeframe = _getActiveRealTimeframe;', ctx);
  vm.runInContext(rd('js/18d-jour.js'), ctx);
  ctx._dcR = dcR;
  return vm.runInContext('(' + exprEvBots() + ')', ctx);
}
const ev = (tf, extra) => Object.assign({ tradingMode: 'paperReal', paperRealTimeframe: tf, realTimeframe: '5m', paperRealConfig: { maxConcurrentPos: 3 } }, extra || {});
const BOTS = { C: -0.11, n: 7, mode: 'bots' };

console.log('▶ banc-argent-ev — l\'EV au pas du jour ouvre sur la décision des bots, plus par les portes de 15 min');
T('A1 · EV au jour + bots → voie des bots ; TÉMOINS : 15 min, 5 min, 4 h / 1 h (oui), repli, aucune décision, AA, RE, débranché → non', () => {
  assert.strictEqual(evBots(ev('1j'), BOTS), true, 'EV au jour, les bots décident');
  assert.strictEqual(evBots(ev('4h'), BOTS), true, 'EV à 4 h (pas mesuré par 18d, portes jamais mesurées)');
  assert.strictEqual(evBots(ev('1h'), BOTS), true, 'EV à 1 h');
  assert.strictEqual(evBots(ev('15m'), BOTS), false, 'TÉMOIN : EV à 15 min — les portes y ont été mesurées, rien ne change');
  assert.strictEqual(evBots(ev('5m'), BOTS), false, 'TÉMOIN : EV à 5 min — même clé que 15 min (18d)');
  assert.strictEqual(evBots(ev(undefined), BOTS), false, 'TÉMOIN : pas non réglé = 15 min');
  assert.strictEqual(evBots(ev('1j'), null), false, 'TÉMOIN : aucune décision commune');
  assert.strictEqual(evBots(ev('1j'), { C: 0.2, n: 5 }), false, 'TÉMOIN : décision d\'avant (repli, sans mode bots)');
  assert.strictEqual(evBots(ev('1j', { tradingMode: 'sim' }), BOTS), false, 'TÉMOIN : AA (sa voie est l\'école, 13/12)');
  assert.strictEqual(evBots(ev('1j', { tradingMode: 'real', realTimeframe: '1j' }), BOTS), false, 'TÉMOIN : RE (il suit le Bot Tendance, S47 ; la chaîne seule l\'ouvre)');
  assert.strictEqual(evBots(ev('1j', { paperRealConfig: { voieBots: 0 } }), BOTS), false, 'TÉMOIN : débranché (S.paperRealConfig.voieBots = 0)');
  assert.strictEqual(evBots(ev('1j', { paperRealConfig: undefined }), BOTS), true, 'config absente : branché');
});
T('A2 · 10f : _evBots entre dans la voie des bots, qui remplace régime / 0,15 / plancher 0,30 ; pas de coup de pouce ; sortie et gain net inchangés', () => {
  [ 'const _voieBots = _ecoleBots || _reChOK || _evBots;',
    'const _boost = (_thOn || _voieBots) ? 0 : _boostHand;',
    'const _gates = _voieBots ? {conv:_VOIX_ECOLE, dir:_VOIX_ECOLE} : _thOn ? {conv:_thL, dir:_thL} : _gatesHand;',
    "if(action==='hold' || effectiveConviction < (_voieBots ? _VOIX_ECOLE : 0.15)) {",
    'const _convFloor = ((_voieBots ? _VOIX_ECOLE : (_thOn ? _thL : 0.30)) - Math.min(0.04, _boost * 0.5))',
    'const _revConv = effectiveConviction >= (_gatesHand.conv + _expPenalty + _ecoMalus + _heatDelta + _newsDelta - _corrBonus - _boostHand);',
    'const _minNetGain    = _reChOK ? -Infinity : 0.0015 * _fiscalSeuilFactor;',
    "if (_ecoleBots && (!ps._pasDepuis || ps._pasDepuis.tf !== (ps._pas || null))) ps._pasDepuis = { tf: ps._pas || null, t: Date.now() };",
    'const _VOIX_ECOLE = 0.03;   // 12b VETO'
  ].forEach(a => assert.strictEqual(F10.split(a).length, 2, a));
  assert.ok(/const _gatesHand = \(_mktReg==='calm'\) \? \{conv:0\.35, dir:0\.20\}/.test(F10), 'portes à la main intactes (15 min, AA hors école, sortie)');
});
T('A3 · 10f se compile ; _evBots après _dcR et _reChOK, avant _voieBots ; une seule définition', () => {
  new vm.Script(F10, { filename: '10f' });
  assert.strictEqual(F10.split('const _evBots = (').length, 2);
  const iD = F10.indexOf('const _dcR ='), iR = F10.indexOf('const _reChOK ='), iE = F10.indexOf('const _evBots = ('), iV = F10.indexOf('const _voieBots =');
  assert.ok(iD > 0 && iD < iR && iR < iE && iE < iV, [iD, iR, iE, iV].join(' '));
});
T('A4 · les chiffres du rejeu sont ceux du code (0,03 = 12b VETO ; 0,30 = plancher de 10f) ; le pas lu par 18d', () => {
  assert.ok(/var VETO = 0\.03;/.test(rd('js/12b-regle-disciples.js')), '12b VETO');
  const py = rd('rejeu/plancher_ev.py');
  assert.ok(py.includes('VOIX = 0.03       # 12b VETO') && py.includes('PLANCHER = 0.30   # 10f _convFloor'), 'rejeu/plancher_ev.py');
  assert.ok(F10.includes("&& _tfKey(_modeTf()) !== '15m' && !(S.paperRealConfig && S.paperRealConfig.voieBots === 0));"));
  assert.ok(/function tfKey\(tf\) \{ tf = tf \|\| '15m'; return \(tf !== '15m' && TF_ECHELLE\[tf\] && TF_ECHELLE\[tf\] !== 1\) \? tf : '15m'; \}/.test(rd('js/18d-jour.js')), '18d tfKey');
});
T('A5 · un seul jeton dans la page (scripts + DOC_V), 10f compris', () => {
  const h = rd('AURA8_v118.html'); const m = h.match(/var DOC_V = '(\d{8}[a-z])';/); assert.ok(m, 'DOC_V');
  const toks = new Set((h.match(/\.js\?v=(\d{8}[a-z])/g) || []).map(x => x.slice(-9)));
  assert.deepStrictEqual([...toks], [m[1]], 'jetons des scripts : ' + [...toks].join(','));
  assert.ok(h.includes('js/10f-resolveur-cycle.js?v=' + m[1]));
});
T('A6 · vrai 03 security_v1 : en EV le cv est ramené à 15 min (÷ k du pas) ; AA, RE, EV à 15 min, 18d absent : la garde d\'avant', () => {
  const f03 = rd('js/03-per-pair-position-buttons-controls-buid.js');
  const a = f03.indexOf("    case 'security_v1': {"), b = f03.indexOf("    case 'evolver_v1': {", a); assert.ok(a > 0 && b > a, 'cas security_v1');
  const garde = (mode, cv, k) => {
    const ctx = { Math, Number, S: { tradingMode: mode, pairStates: {} }, getTechSignals: () => ({ raw: { stddev: { cv } } }), _genomeOf: () => ({ cvVeto: 0.04, cvWarn: 0.03 }) };
    if (k !== undefined) ctx._modeTfScale = () => k;
    vm.createContext(ctx);
    return vm.runInContext('(function(pair){ switch(\'security_v1\'){\n' + f03.slice(a, b) + '  } return { status: \'hors\' }; })(\'BTC/USDT\')', ctx).status;
  };
  assert.strictEqual(garde('paperReal', 0.113, 11.99), 'approve', 'EV au jour, cv de BTC le 18/12');
  assert.strictEqual(garde('paperReal', 0.42, 11.99), 'warn');
  assert.strictEqual(garde('paperReal', 0.60, 11.99), 'veto', 'volatilité vraiment anormale : la garde tombe');
  assert.strictEqual(garde('sim', 0.113, 11.99), 'veto', 'TÉMOIN AA');
  assert.strictEqual(garde('real', 0.113, 1), 'veto', 'TÉMOIN RE');
  assert.strictEqual(garde('real', 0.113, 11.99), 'veto', 'TÉMOIN RE au jour (relecture 2) : la garde d\'avant');
  assert.strictEqual(garde('paperReal', 0.05, 1), 'veto', 'TÉMOIN EV à 15 min');
  assert.strictEqual(garde('paperReal', 0.113, undefined), 'veto', 'TÉMOIN 18d absent');
  assert.strictEqual(garde('paperReal', 0.02, 1), 'approve', 'marché calme à 15 min');
  assert.ok(/security_v1:\s+\{ cvVeto: 0\.04, cvWarn: 0\.03 \}/.test(f03), 'gènes d\'origine inchangés');
  assert.ok(/var TF_ECHELLE = \{ '15m': 1, '1h': 2\.10, '4h': 4\.37, '1j': 11\.99 \};/.test(rd('js/18d-jour.js')), 'k du jour = 11,99 (18d, mesuré)');
});
console.log((fail ? '  ❌ ' : '  ✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
