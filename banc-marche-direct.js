// banc-marche-direct.js — [GO MARCHÉ DIRECT · 19/12/2026] VERSION 20261219b · S59 (Rams 10:56, maquette validée « Go » 11:33)
// Le VRAI texte de 02 (_rcConnectWS, _rcEcranPage, _renderRealCandles), de 07 (ligne de l'accueil), du HTML et de js/18g, en vm. Chaque essai a son TÉMOIN
// (CLAUDE.md 10) : l'écran qui n'est pas un écran écrit bien le prix ; la fenêtre sans hauteur garde ses 200 px ; etc.
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 3).join('\n     ')); } }
function fnSrc(src, name) {
  const re = new RegExp('(^|\\n)(async )?function ' + name.replace(/\$/g, '\\$') + '\\s*\\(');
  const m = re.exec(src); assert.ok(m, 'fonction absente : ' + name);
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
const s02 = rd('js/02-state-init.js'), s07 = rd('js/07-v90-mode-bunker-sos.js'), html = rd('AURA8_v118.html'), s18g = rd('js/18g-marche-direct.js');
const ETAT = (s02.match(/let _realCandlesState = \{[\s\S]*?\n\};/) || [''])[0];
assert.ok(ETAT, '_realCandlesState introuvable');

// ── 1. le flux sur un ÉCRAN ne fait que dessiner ──
function flux(ecran) {
  const seen = { marge: 0, upsert: 0, ws: null };
  const c = { Math, Number, Object, Array, String, JSON, Date, isFinite, parseFloat, console: { log() {}, warn() {}, error() {} },
    document: { getElementById: () => null }, setTimeout: () => 0, clearTimeout() {} };
  c.window = c;
  c.WebSocket = function (url) { this.url = url; seen.ws = this; };
  c._auraCerveau = { ecran: () => ecran, role: () => 'tablette' };
  c._leverageMarginCheck = () => { seen.marge++; };
  vm.createContext(c);
  vm.runInContext([ETAT, 'var S = { pairStates: { "ETH/USDT": { price: 100 } } };', 'var _bnLiveTs = {};',
    'function _upsertKlineCandle() { __seen.upsert++; } function _rcRenderThrottled() {} function _trackWsConnect() {} function _trackWsDisconnect() {} function _rcUpdateWsBadge() {}',
    'function _backfillRealCandles() { return Promise.resolve(false); } function _renderRealCandles() {} function _wsAggGate() { return false; } function _aggregateRealPriceOtherIntervals() {}',
    'var _rcWsRetryDelay = 1000; var _RC_WS_MAX_RETRY = 15000;',
    fnSrc(s02, '_rcEcranPage'), fnSrc(s02, '_rcOuvert'), fnSrc(s02, '_rcDisconnectWS'), fnSrc(s02, '_rcScheduleReconnect'), fnSrc(s02, '_rcConnectWS'),
    '_realCandlesState.selectedPair = "ETH/USDT"; _realCandlesState.selectedInterval = "1h"; _rcConnectWS("ETH/USDT");'].join('\n').replace('__seen', '__seen'), Object.assign(c, { __seen: seen }));
  const ws = seen.ws; assert.ok(ws && typeof ws.onmessage === 'function', 'WebSocket non ouvert');
  ws.onmessage({ data: JSON.stringify({ stream: 'ethusdt@trade', data: { e: 'trade', p: '123.5', T: Date.now() } }) });
  const apresTrade = vm.runInContext('S.pairStates["ETH/USDT"].price', c);
  ws.onmessage({ data: JSON.stringify({ stream: 'ethusdt@kline_1h', data: { e: 'kline', E: Date.now(), k: { t: Date.now(), o: '120', h: '130', l: '110', c: '125.25', v: '5', n: 3, x: false } } }) });
  return { trade: apresTrade, kline: vm.runInContext('S.pairStates["ETH/USDT"].price', c), marge: seen.marge, upsert: seen.upsert };
}
console.log('▶ Marché en direct (S59)');
T('M1 · sur un ÉCRAN, le flux de Binance dessine (bougie gardée pour le graphe) sans écrire le prix des bots ni lancer le contrôle du levier ; TÉMOIN : sur le cerveau, il écrit et contrôle comme avant', () => {
  const e = flux(true), t = flux(false);
  assert.deepStrictEqual({ trade: e.trade, kline: e.kline, marge: e.marge }, { trade: 100, kline: 100, marge: 0 });
  assert.strictEqual(e.upsert, 1, 'la bougie reste dessinée');
  assert.deepStrictEqual({ trade: t.trade, kline: t.kline }, { trade: 123.5, kline: 125.25 }); assert.ok(t.marge >= 2, 'témoin : le contrôle tourne sur le cerveau');
});

// ── 2. la hauteur du graphe = celle que Marché donne (l'écran du moment) ──
function hauteur(h, tog) {
  const canvas = { clientWidth: 380, width: 0, height: 0, style: {}, getContext: () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => ({ width: 10 })), set: (o, k, v) => { o[k] = v; return true; } }) };
  const c = { Math, Number, Object, Array, String, JSON, Date, isFinite, parseFloat, console: { log() {}, warn() {}, error() {} },
    document: { getElementById: id => (id === 'realCandlesCanvas' ? canvas : null) }, devicePixelRatio: 1 };
  c.window = c; vm.createContext(c);
  const now = Date.now(), arr = Array.from({ length: 40 }, (_, i) => ({ ts: now - (40 - i) * 3600000, o: 100 + i, h: 102 + i, l: 99 + i, c: 101 + i, v: 10 }));
  c.__arr = arr;
  vm.runInContext([ETAT, 'var S = { pairStates: { "ETH/USDT": { price: 140, pnl24h: 1 } }, realCandles: { "ETH/USDT": { "1h": __arr } } };', 'var PAIRS = { "ETH/USDT": { color: "#7b93ff" } };',
    'function pxTxt(p, x) { return String(x); } var _lastRealPriceTs = 0;',
    'function _computeSMA(a) { return a.map(() => null); } function _computeEMA(a) { return a.map(() => null); } function _computeRSI(a) { return a.map(() => 50); } function _computeMACD(a) { return { macd: a.map(() => 0), signal: a.map(() => 0), hist: a.map(() => 0) }; } function _computeBB(a) { return { mid: a.map(() => null), up: a.map(() => null), lo: a.map(() => null) }; }',
    fnSrc(s02, '_renderRealCandles'),
    '_realCandlesState.selectedPair = "ETH/USDT"; _realCandlesState.selectedInterval = "1h";'].join('\n'), c);
  vm.runInContext('Object.assign(_realCandlesState, ' + JSON.stringify(Object.assign({ hauteur: h }, tog)) + ');', c);
  try { vm.runInContext('_renderRealCandles()', c); } catch (e) { if (!canvas.style.height) throw e; }
  return canvas.style.height;
}
T('M2 · le graphe prend la hauteur donnée par Marché : 488 px (ton téléphone), 696 px (ta tablette), 189 px couché, volume et RSI compris ; TÉMOIN : la fenêtre sans hauteur garde ses 200 px de prix', () => {
  const tog = { showVolume: true, showRSI: true, showMACD: false };
  assert.strictEqual(hauteur(488, tog), '488px'); assert.strictEqual(hauteur(696, tog), '696px'); assert.strictEqual(hauteur(189, tog), '189px');
  assert.strictEqual(hauteur(0, tog), (12 + 200 + 40 + 6 + 50 + 6 + 18) + 'px', 'témoin : 332 px comme avant');
});

// ── 3. l'accueil ouvre la paire touchée ; Marché n'a plus l'ancien graphe ──
T('M3 · une ligne de « Mes paires » ouvre Marché SUR SA PAIRE (07) ; TÉMOIN : la ligne d\'avant (goPage seul) ne la choisissait pas', () => {
  const m = s07.match(/<div data-pairbar="\$\{pair\}"[^>]*onclick="([^"]*)"/); assert.ok(m, 'ligne introuvable');
  const appels = []; const c = { pair: 'ETH/USDT', selectPair: p => appels.push(['paire', p]), goPage: p => appels.push(['page', p]), document: { getElementById: () => null } };
  vm.createContext(c); vm.runInContext(m[1].replace(/'\$\{pair\}'/g, 'pair'), c);
  assert.deepStrictEqual(appels, [['paire', 'ETH/USDT'], ['page', 2]]);
  const t = []; vm.runInContext('goPage(2);', vm.createContext({ goPage: p => t.push(p) })); assert.strictEqual(t.length, 1, 'témoin');
});
T('M4 · Marché : l\'intervalle en direct (5 boutons 5m → 1j, graphe, indicateurs) à la place de l\'ancien graphe ; partis : canvas #mobileChart, boutons 5m/15m/1h, 📊, poubelle, diagnostic ; 18g chargé une fois', () => {
  const i = html.indexOf('id="candle-wrap-top"'), bloc = html.slice(i, html.indexOf('id="mkPairBar"', i));
  assert.ok(i > 0 && bloc.length < 6000, 'bloc introuvable');
  const ivs = [...bloc.matchAll(/data-rc-interval="([^"]+)"/g)].map(x => x[1]);
  assert.deepStrictEqual(ivs, ['5m', '15m', '1h', '4h', '1j']);
  ['id="realCandlesCanvas"', 'id="mdIv"', 'id="rcVolBtn"', 'id="rcRSIBtn"', 'id="rcLastUpdate"', 'id="mktPrice"', 'id="mktPairLabel"', 'id="mktPnl24h"'].forEach(x => assert.ok(bloc.includes(x), x));
  assert.ok(!/mobileChart|setMobileTf|tf-pill|openRealCandlesModal|_rcResetCandles|_rcDebugDump/.test(bloc), 'reste de l\'ancien graphe');
  assert.strictEqual((html.match(/<script src="js\/18g-marche-direct\.js\?v=/g) || []).length, 1);
});

// ── 4. le pas des bots (affichage) ; jamais sur la page du serveur ──
function md(o) {
  const c = { Math, Number, Object, Array, String, JSON, Date, isFinite, console: { log() {} }, setInterval: () => 0, setTimeout: () => 0, clearTimeout() {},
    localStorage: { getItem: () => null, setItem() {} },
    document: { getElementById: id => (o.dom && (id === 'mdIv' || id === 'realCandlesCanvas') ? {} : null), querySelectorAll: () => [], querySelector: () => null, addEventListener() {}, visibilityState: 'visible' } };
  c.window = c; c.addEventListener = () => {};
  c._auraCerveau = { role: () => o.role || 'tablette', ecran: () => false };
  vm.createContext(c);
  vm.runInContext('var S = ' + JSON.stringify(o.S) + '; var PAIRS = { "ETH/USDT": {} }; function _getActiveRealTimeframe() { return ' + JSON.stringify(o.tf || '15m') + '; }', c);
  vm.runInContext(s18g, c);
  return c;
}
T('M5 · « BOTS » = le pas où les bots décident pour la paire dans CE mode : AA 15m (ps._pas), EV 1j, RE 5m (pas du mode) ; « 1d » lu comme 1j ; un pas inconnu : pas de marque', () => {
  assert.strictEqual(md({ S: { tradingMode: 'sim', pairStates: { 'ETH/USDT': { _pas: '15m' } } } })._mdPasBots('ETH/USDT'), '15m');
  assert.strictEqual(md({ S: { tradingMode: 'paperReal', pairStates: {} }, tf: '1j' })._mdPasBots('ETH/USDT'), '1j');
  assert.strictEqual(md({ S: { tradingMode: 'real', pairStates: {} }, tf: '5m' })._mdPasBots('ETH/USDT'), '5m');
  assert.strictEqual(md({ S: { tradingMode: 'paperReal', pairStates: {} }, tf: '1d' })._mdPasBots('ETH/USDT'), '1j');
  assert.strictEqual(md({ S: { tradingMode: 'paperReal', pairStates: {} }, tf: '30m' })._mdPasBots('ETH/USDT'), null);
});
T('M6 · le graphe en direct ne vit que Marché ouvert, et jamais sur la page du serveur (aucun flux pour personne) ; TÉMOIN : Marché ouvert sur un appareil → actif', () => {
  assert.strictEqual(md({ dom: true, S: { currentPage: 2 } })._mdActif(), true, 'témoin');
  assert.strictEqual(md({ dom: true, S: { currentPage: 0 } })._mdActif(), false);
  assert.strictEqual(md({ dom: true, role: 'serveur', S: { currentPage: 2 } })._mdActif(), false);
  assert.strictEqual(md({ dom: false, S: { currentPage: 2 } })._mdActif(), false);
});

console.log('\n' + (fail ? '❌ ' + pass + '/' + (pass + fail) + ' tests passés — ' + fail + ' ÉCHEC(S)' : '✅ ' + pass + '/' + pass + ' tests passés'));
process.exit(fail ? 1 : 0);
