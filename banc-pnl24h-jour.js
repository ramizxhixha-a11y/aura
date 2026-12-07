// banc-pnl24h-jour.js — [GO CORRECTION · 07/12/2026] VERSION 20261207a · « Ça me semble bidon les chiffres des cartes −40 % » (Rams, capture du 07/12 00:53).
// Cause (*app* serveur 07/12 00:00 UTC, pont.js lire S pairStates.BTC/USDT : pnl24h −40 ; CoinGecko : BTC +8,0 % en 24 h) : depuis go jour (EV au pas du
// jour), 08 _projectRealCandles écrivait dans ps.pnl24h la variation de ses 60 bougies = 60 JOURS, bornée à −40 % — en alternance avec le 24 h réel de
// CoinGecko (02). Lus : les cartes, le RÉGIME (02 detectMarketRegime, ±2 % « 24 h moyen ») et la volatilité de 10a (mouvement 24 h).
// Le VRAI code de 08 (_projectRealCandles extraite du fichier) et de 18d (_tfTime) dans une vm ; la vraie detectMarketRegime de 02 pour l'effet.
// Règle 10 (CLAUDE.md) : le code d'avant (54721bd) est rejoué sur le même cas et montre le défaut.
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const AVANT = '54721bd';
const avant = f => cp.execFileSync('git', ['show', AVANT + ':' + f], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
let pass = 0, fail = 0; const TESTS = []; const T = (n, f) => TESTS.push([n, f]);
function fonction(src, nom) {   // le texte d'une fonction de premier niveau (de « function nom( » à la ligne « } » qui la ferme)
  const i = src.indexOf('function ' + nom + '('); assert.ok(i >= 0, nom + ' introuvable');
  const j = src.indexOf('\n}\n', i); assert.ok(j > i); return src.slice(i, j + 2);
}
// 60 bougies qui baissent de 80 000 à 46 400 (−42 %) (deux mois au pas du jour) ; la dernière clôture = le prix du moment
function bougies(n, de, a) { const L = []; for (let i = 0; i < n; i++) { const c = de + (a - de) * i / (n - 1); L.push({ o: c, h: c * 1.01, l: c * 0.99, c, v: 1, ts: 1000 + i }); } return L; }
function monde(src08, tf, pnlReel) {
  const c = { Math, Number, Object, Array, JSON, isFinite, console };
  c.window = c; vm.createContext(c);
  vm.runInContext(rd('js/18d-jour.js'), c, { filename: 'js/18d-jour.js' });   // window._tfTime réel
  vm.runInContext('var _tfTime = window._tfTime; var S = { tradingMode: "paperReal", realCandles: {}, pairStates: {} }; function _getActiveRealTimeframe() { return ' + JSON.stringify(tf) + '; }'
    + 'function _realCandlesStale() { return false; } function _livePairEntries() { return Object.entries(S.pairStates); }', c);
  vm.runInContext(fonction(src08, '_projectRealCandles'), c, { filename: 'js/08-learning-history-render.js#_projectRealCandles' });
  vm.runInContext('S.realCandles["BTC/USDT"] = { ' + JSON.stringify(tf) + ': ' + JSON.stringify(bougies(60, 80000, 46400)) + ' }; S.pairStates["BTC/USDT"] = { price: 46400, pnl24h: ' + pnlReel + ', candles: [] };', c);
  return c;
}
const pnl = c => vm.runInContext('S.pairStates["BTC/USDT"].pnl24h', c);

T('P1 pas du JOUR (EV) : les 60 bougies couvrent 60 jours → ps.pnl24h n\'est PLUS écrasé, le 24 h réel (CoinGecko +8 %) reste ; les bougies sont bien projetées ; témoin : le 08 d\'avant écrit −40 (la capture de Rams)', () => {
  let c = monde(rd('js/08-learning-history-render.js'), '1j', 8.0);
  assert.strictEqual(vm.runInContext('_projectRealCandles()', c), 1); assert.strictEqual(vm.runInContext('S.pairStates["BTC/USDT"].candles.length', c), 60);
  assert.strictEqual(pnl(c), 8.0);
  c = monde(avant('js/08-learning-history-render.js'), '1j', 8.0); vm.runInContext('_projectRealCandles()', c);
  assert.strictEqual(pnl(c), -40, 'le banc voit le défaut d\'avant');
});

T('P2 pas de 15 min et de 5 min (fenêtre de 15 h / 5 h ≤ 24 h) : comportement IDENTIQUE à avant (variation de la fenêtre bornée ±40 %) ; 1 h (60 h) et 4 h (10 j) : plus écrasé', () => {
  for (const tf of ['15m', '5m']) {
    const a = monde(rd('js/08-learning-history-render.js'), tf, 8.0), b = monde(avant('js/08-learning-history-render.js'), tf, 8.0);
    vm.runInContext('_projectRealCandles()', a); vm.runInContext('_projectRealCandles()', b);
    assert.strictEqual(pnl(a), pnl(b), tf); assert.strictEqual(pnl(a), -40, tf + ' : la fenêtre, comme avant');
  }
  for (const tf of ['1h', '4h']) { const a = monde(rd('js/08-learning-history-render.js'), tf, 3.5); vm.runInContext('_projectRealCandles()', a); assert.strictEqual(pnl(a), 3.5, tf); }
});

T('P3 effet sur la DÉCISION : le régime (vraie detectMarketRegime de 02, ±2 % en 24 h) des 11 paires au pas du jour — avant : « bear » (−40 lu partout), après : le marché du jour (+8 % → « bull »)', () => {
  const s02 = rd('js/02-state-init.js'), det = fonction(s02, 'detectMarketRegime');
  const regime = src08 => {
    const c = monde(src08, '1j', 8.0);
    vm.runInContext('var PAIRS = {}; function _livePairStates() { return Object.values(S.pairStates); }', c);
    vm.runInContext('for (var i = 1; i <= 10; i++) { var p = "P" + i + "/USDT"; PAIRS[p] = 1; S.realCandles[p] = S.realCandles["BTC/USDT"]; S.pairStates[p] = { price: 46400, pnl24h: 8.0, candles: [] }; } PAIRS["BTC/USDT"] = 1;', c);
    vm.runInContext(det, c); vm.runInContext('_projectRealCandles()', c);
    // volatilité des bougies : la même dans les deux cas (la décision ne diffère que par pnl24h)
    return vm.runInContext('detectMarketRegime()', c);
  };
  const apres = regime(rd('js/08-learning-history-render.js')), av = regime(avant('js/08-learning-history-render.js'));
  assert.notStrictEqual(apres, av, 'le banc voit la différence de régime');
  assert.ok(/bear/.test(av), 'avant : ' + av); assert.ok(!/bear/.test(apres), 'après : ' + apres);
});

T('P5 mode EN ARRIÈRE-PLAN (CoinGecko n\'écrit ps.pnl24h que dans le mode à l\'écran) : au pas du jour, le 24 h réel vient de 02 _ref24Pct (prix d\'il y a 24 h, hors mode) sur la dernière clôture — un −40 resté du backup est remplacé ; référence absente / trop vieille (null) : rien n\'est touché', () => {
  let c = monde(rd('js/08-learning-history-render.js'), '1j', -40);
  vm.runInContext('function _ref24Pct(pair, px) { return pair === "BTC/USDT" && px === 46400 ? 7.5 : null; }', c); vm.runInContext('_projectRealCandles()', c);
  assert.strictEqual(pnl(c), 7.5);
  c = monde(rd('js/08-learning-history-render.js'), '1j', -40);
  vm.runInContext('function _ref24Pct() { return null; }', c); vm.runInContext('_projectRealCandles()', c);
  assert.strictEqual(pnl(c), -40, 'sans référence fraîche : rien n\'est inventé');
  c = monde(rd('js/08-learning-history-render.js'), '15m', 8);   // 15 min : la fenêtre, jamais la référence (comme avant)
  vm.runInContext('function _ref24Pct() { return 7.5; }', c); vm.runInContext('_projectRealCandles()', c);
  assert.strictEqual(pnl(c), -40);
});

T('P4 cartes MAN (09f2) et paires (09f3) : le % = le vrai 24 h EN DIRECT (09f1 _abChg24 : prix d\'il y a 24 h, Binance ou CoinGecko), comme les cartes « Actions » ; repli ps.pnl24h si 09f1 absent', () => {
  for (const f of ['js/09f2-bricks-man.js', 'js/09f3-bricks-pair.js']) {
    const s = rd(f); assert.strictEqual(s.split("const pnl24    = (typeof _abChg24 === 'function') ? _abChg24(pair, ps).v : (ps.pnl24h || 0);").length, 2, f);
  }
  assert.ok(/^function _abChg24\(pair, ps\) \{/m.test(rd('js/09f1-bricks-action.js')));
});

(async () => {
  console.log('▶ banc-pnl24h-jour');
  for (const [n, f] of TESTS) {
    try { await f(); pass++; console.log('  ✅ ' + n); }
    catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); }
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
