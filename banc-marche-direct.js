// banc-marche-direct.js — [GO MARCHÉ DIRECT · 19/12/2026] VERSION 20261219c · S59 (Rams 10:56, maquette validée « Go » 11:33) + S60 go marché zoom (12:25 :
// « pas intuitif … le moins et le plus ne réagissent pas … zoomer avec mes doigts … aller avant et après ces dates … défilement ne fonctionne pas »)
// + S61 go marché fluide (15:35, capture du GSM : XRP, échelle à ±2,4 milliards — « dès que j'ouvre la paire … pas bien synchro … fluide rapide »)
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
T('M2 · (secours : l\'ancien moteur de 02 si la bibliothèque manque) le graphe prend la hauteur donnée par Marché : 488 px (ton téléphone), 696 px (ta tablette), 189 px couché, volume et RSI compris ; TÉMOIN : la fenêtre sans hauteur garde ses 200 px de prix', () => {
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
T('M4 · Marché : l\'intervalle en direct (5 boutons 5m → 1j, graphe TradingView + légende, indicateurs, − +) à la place de l\'ancien graphe ; le canvas de 02 caché (secours) ; partis : #mobileChart, boutons 5m/15m/1h, 📊, poubelle, diagnostic ; 18g chargé une fois', () => {
  const i = html.indexOf('id="candle-wrap-top"'), bloc = html.slice(i, html.indexOf('id="mkPairBar"', i));
  assert.ok(i > 0 && bloc.length < 6000, 'bloc introuvable');
  const ivs = [...bloc.matchAll(/data-rc-interval="([^"]+)"/g)].map(x => x[1]);
  assert.deepStrictEqual(ivs, ['5m', '15m', '1h', '4h', '1j']);
  ['id="realCandlesCanvas"', 'id="mdIv"', 'id="mdChart"', 'id="mdLegende"', 'id="rcVolBtn"', 'id="rcRSIBtn"', 'id="rcLastUpdate"', 'id="mktPrice"', 'id="mktPairLabel"', 'id="mktPnl24h"',
    'onclick="_mdDirect()"', 'onclick="_mdZoom(1.4)"', 'onclick="_mdZoom(1/1.4)"', "onclick=\"_mdToggle('showVolume')\"", "onclick=\"_mdToggle('showMACD')\""].forEach(x => assert.ok(bloc.includes(x), x));
  assert.ok(/<canvas id="realCandlesCanvas"[^>]*\shidden\b/.test(bloc), 'le canvas de 02 doit être caché (secours)');
  assert.ok(!/_rcToggle\(|_rcZoomChange\(|_rcZoomReset\(/.test(bloc), 'un bouton appelle encore l\'ancien moteur directement');
  assert.ok(!/mobileChart|setMobileTf|tf-pill|openRealCandlesModal|_rcResetCandles|_rcDebugDump/.test(bloc), 'reste de l\'ancien graphe');
  assert.strictEqual((html.match(/<script src="js\/18g-marche-direct\.js\?v=/g) || []).length, 1);
});

// ── 4. le pas des bots (affichage) ; jamais sur la page du serveur ──
function md(o) {
  const c = { Math, Number, Object, Array, String, JSON, Date, isFinite, console: { log() {} }, setInterval: () => 0, setTimeout: () => 0, clearTimeout() {},
    localStorage: { getItem: () => null, setItem() {} },
    document: { getElementById: id => (o.dom && (id === 'mdIv' || id === 'mdChart') ? {} : null), querySelectorAll: () => [], querySelector: () => null, addEventListener() {}, visibilityState: 'visible' } };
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


// ── 5. [GO MARCHÉ ZOOM · S60] la bibliothèque de TradingView : le fichier exact du paquet npm, hors du HTML, chargée par 18g au jeton de la page ──
T('M7 · js/18g0 = Lightweight Charts 5.4.0 octet pour octet (sha256 de rejeu/lwc/construire.sh), licence et NOTICE dans le dépôt ; aucun appel réseau dedans ; une seule globale (window.LightweightCharts) ; PAS dans le HTML (la page du serveur ne la charge pas) ; 18g la charge au jeton de la page', () => {
  const crypto = require('crypto'), lib = fs.readFileSync(path.join(ROOT, 'js/18g0-lightweight-charts-5.4.0.js'));
  const att = (rd('rejeu/lwc/construire.sh').match(/sha256 ([0-9a-f]{64})/) || [])[1];
  assert.strictEqual(crypto.createHash('sha256').update(lib).digest('hex'), att);
  assert.ok(fs.existsSync(path.join(ROOT, 'vendor/lightweight-charts-5.4.0/LICENSE')) && /TradingView/.test(rd('vendor/lightweight-charts-5.4.0/NOTICE')));
  const t = lib.toString('utf8');
  assert.ok(!/\bfetch\(|XMLHttpRequest|new WebSocket|\beval\(|new Function|sendBeacon/.test(t), 'appel réseau ou code dynamique dans la bibliothèque');
  new vm.Script(t);   // compile
  assert.ok(/^\/\*![\s\S]*?Lightweight Charts™ v5\.4\.0[\s\S]*?\*\/\n!function\(\)\{"use strict";/.test(t) && /\}\(\);\s*$/.test(t), 'un seul bloc fermé (fonction immédiate)');
  assert.deepStrictEqual([...new Set([...t.matchAll(/window\.([A-Za-z_$][\w$]*)\s*=(?!=)/g)].map(m => m[1]))], ['LightweightCharts']);
  assert.ok(/version:function\(\)\{return"5\.4\.0"\}/.test(t));
  assert.ok(!/18g0-lightweight-charts/.test(html), 'la bibliothèque ne doit pas être chargée par le HTML');
  assert.ok(s18g.includes("var LIB = 'js/18g0-lightweight-charts-5.4.0.js';") && /sc\.src = LIB \+ '\?v=' \+ jeton\(\)/.test(s18g));
  assert.ok(/layout:[\s\S]{0,300}attributionLogo: true/.test(s18g), 'le lien vers TradingView exigé par la licence');
});

// ── 6. le graphe, joué par le VRAI 18g contre une doublure de la bibliothèque (ce qu'il lui demande) ──
function scene(o) {
  o = o || {};
  const log = { create: null, setData: {}, update: [], ws: [], fetch: [], opt: [], appels: [] };
  const mkScale = () => ({ applyOptions: x => log.opt.push(['ps', x]), width: () => 60, getVisibleRange: () => ({ from: 90, to: 110 }), setVisibleRange: r => log.appels.push(['range', r]), setAutoScale: v => log.appels.push(['auto', v]), options: () => ({ autoScale: true }) });
  let nSerie = 0;
  const mkSerie = () => { const id = 's' + (nSerie++); const d = { data: [] }; return { id, applyOptions: x => log.opt.push([id, x]), setData: a => { d.data = a; log.setData[id] = a.length; }, update: x => { log.update.push([id, x]); const l = d.data[d.data.length - 1]; if (l && l.time === x.time) d.data[d.data.length - 1] = x; else d.data.push(x); }, data: () => d.data, priceScale: mkScale, createPriceLine() {} }; };
  const ts = { esp: 8, pos: 0, h: [], options() { return { barSpacing: this.esp }; }, applyOptions(x) { if (x.barSpacing) this.esp = x.barSpacing; log.opt.push(['ts', x]); }, scrollToRealTime() { this.pos = 6; }, scrollPosition() { return this.pos; }, subscribeVisibleLogicalRangeChange(f) { this.h.push(f); }, getVisibleLogicalRange: () => ({ from: 900, to: 990 }), scrollToPosition() {} };
  const panes = [0, 1, 2].map(() => ({ setStretchFactor() {}, setVisible() {}, getHeight: () => 300 }));
  const chart = { series: [], addSeries(type, opt, pane) { const s = mkSerie(); s.pane = pane; this.series.push(s); return s; }, timeScale: () => ts, panes: () => panes, subscribeCrosshairMove() {}, applyOptions() {}, remove() {} };
  const LW = { createChart: (el, opt) => { log.create = opt; return chart; }, ColorType: { Solid: 'solid' }, CrosshairMode: { Normal: 0 }, CandlestickSeries: 'C', HistogramSeries: 'H', LineSeries: 'L', version: () => '5.4.0' };
  const el = () => ({ style: {}, hidden: false, textContent: '', innerHTML: '', className: '', getBoundingClientRect: () => ({ top: 100, bottom: 800, height: 700, width: 640, left: 0 }), addEventListener() {}, appendChild() {}, setAttribute() {}, getAttribute: () => null, clientHeight: 900, scrollTop: 0 });
  const dom = { mdIv: el(), mdChart: el(), mdLegende: el(), rcLastUpdate: el(), page2: el(), nav: el(), mdTools: el(), realCandlesCanvas: el() };
  const bougies = (fin, n) => Array.from({ length: n }, (_, i) => { const t = fin - (n - 1 - i) * 864e5; const cl = 100 + Math.sin(i / 5) * 3 + i * 0.002; return [t, String(cl - 0.5), String(cl + 1), String(cl - 1), String(cl), '10']; });
  const c = { Math, Number, Object, Array, String, JSON, Date, isFinite, parseFloat, Promise, Set, Map, console: { log() {}, warn() {}, error() {} },
    setInterval: () => 0, setTimeout: (f, ms) => { if (o.timers) o.timers.push(f); return 0; }, clearTimeout() {}, requestAnimationFrame: f => 0, innerHeight: 1073, innerWidth: 686,
    localStorage: { _: {}, getItem(k) { return k in this._ ? this._[k] : null; }, setItem(k, v) { this._[k] = String(v); } },
    getComputedStyle: () => ({ getPropertyValue: () => '' }),
    fetch: url => { log.fetch.push(url); const m = /endTime=(\d+)/.exec(url), fin = m ? Number(m[1]) - 864e5 + 1 : 1797638400000; return Promise.resolve({ ok: true, json: () => Promise.resolve(m && Number(m[1]) < 1797638400000 - 2000 * 864e5 ? [] : bougies(fin, 1000)) }); },
    document: { getElementById: id => dom[id] || null, querySelectorAll: () => [], querySelector: q => (/18g-marche-direct/.test(q) ? { getAttribute: () => 'js/18g-marche-direct.js?v=20261219c' } : null), addEventListener() {}, visibilityState: 'visible', head: { appendChild() {} }, createElement: () => el(), documentElement: {} } };
  c.window = c; c.addEventListener = () => {};
  c.WebSocket = function (url) { this.url = url; this.readyState = 1; log.ws.push(this); };
  c.LightweightCharts = LW;
  c._auraCerveau = { role: () => 'tablette', ecran: () => true };
  vm.createContext(c);
  vm.runInContext('var S = { currentPage: 2, activePair: "ETH/USDT", tradingMode: "paperReal", pairStates: { "ETH/USDT": { price: 1521.66 } }, realCandles: {} }; var PAIRS = { "BTC/USDT": {}, "ETH/USDT": {}, "XRP/USDT": {} };' +
    'function pxTxt(p, v) { return "$" + v; } function selectPair(p) { S.activePair = p; _mdSync(); }' +
    'function _getActiveRealTimeframe() { return "1d"; } var _realCandlesState = { showVolume: true, showMA: true, showEMA: true, showBB: false, showRSI: true, showMACD: false };' +
    'function _rcLoadToggles() {} function _rcApplyTogglesVisuals() {} function _rcSaveToggles() {}', c);
  vm.runInContext(['_computeSMA', '_computeEMA', '_computeRSI', '_computeMACD', '_computeBB'].map(f => fnSrc(s02, f)).join('\n'), c);
  vm.runInContext(s18g, c);
  return { c, log, chart, ts, dom };
}
const tic = () => new Promise(r => setImmediate(r));
async function TA(name, fn) { try { await fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 3).join('\n     ')); } }
(async () => {
  await TA('M8 · les gestes demandés sont allumés : pincer, glisser au doigt avec élan, échelles tirables, double appui pour les remettre ; le glissé vertical reste à la page ; puis − et + changent l\'écart des bougies sur-le-champ (×1,4 / ÷1,4) ; TÉMOIN : sans appui, l\'écart ne bouge pas', async () => {
    const { c, log, ts } = scene(); c._mdSync(); await tic(); await tic();
    const o = log.create; assert.ok(o, 'graphe non créé');
    assert.deepStrictEqual([o.handleScale.pinch, o.handleScroll.horzTouchDrag, o.handleScroll.vertTouchDrag, o.kineticScroll.touch, o.handleScale.axisPressedMouseMove.price, o.handleScale.axisDoubleClickReset.price, o.autoSize], [true, true, false, true, true, true, true]);
    assert.strictEqual(typeof o.timeScale.tickMarkFormatter, 'function', 'axe du temps en français, heure de l\'écran');
    const e0 = ts.esp; c._mdSync(); assert.strictEqual(ts.esp, e0, 'témoin');
    c._mdZoom(1.4); assert.ok(Math.abs(ts.esp - e0 * 1.4) < 1e-9); c._mdZoom(1 / 1.4); c._mdZoom(1 / 1.4); assert.ok(Math.abs(ts.esp - e0 / 1.4) < 1e-9);
  });
  await TA('M9 · 1j : 1000 vraies bougies demandées à Binance (api.binance.com, intervalle 1d), dessinées ; remonter le temps (début de vue < 60) demande la page d\'avant (endTime = 1re bougie − 1 ms) et l\'ajoute devant ; au bout de l\'histoire : plus de demande', async () => {
    const { c, log, chart, ts } = scene(); c._mdSync(); await tic(); await tic(); await tic();
    assert.ok(/^https:\/\/api\.binance\.com\/api\/v3\/klines\?symbol=ETHUSDT&interval=1d&limit=1000$/.test(log.fetch[0]), log.fetch[0]);
    const bg = chart.series[0]; assert.strictEqual(bg.data().length, 1000);
    const premier = bg.data()[0].time * 1000;
    ts.h.forEach(f => f({ from: 30, to: 120 })); await tic(); await tic(); await tic();
    const fa = log.fetch.find(u => /endTime=/.test(u)) || ''; assert.ok(/symbol=ETHUSDT/.test(fa) && fa.endsWith('&endTime=' + (premier - 1)), fa);
    assert.strictEqual(bg.data().length, 2000);
    for (let k = 0; k < 4; k++) { ts.h.forEach(f => f({ from: 10, to: 100 })); await tic(); await tic(); await tic(); }
    const n = log.fetch.length; ts.h.forEach(f => f({ from: 5, to: 90 })); await tic(); await tic();
    assert.strictEqual(log.fetch.length, n, 'au bout de l\'histoire, plus de demande'); assert.strictEqual(c._mdEtat().fin, true);
  });
  await TA('M10 · UN flux pour toutes les paires (wss://stream.binance.com …/stream?streams=btcusdt@kline_1d/ethusdt@kline_1d/xrpusdt@kline_1d) fait bouger la dernière bougie de la paire montrée ; même heure → la bougie change (rien d\'ajouté), heure suivante → une bougie de plus (TÉMOIN) ; RIEN n\'entre dans S (prix de la paire, S.realCandles)', async () => {
    const { c, log, chart } = scene(); c._mdSync(); await tic(); await tic(); await tic();
    const ws = log.ws[log.ws.length - 1]; assert.strictEqual(ws.url, 'wss://stream.binance.com:9443/stream?streams=btcusdt@kline_1d/ethusdt@kline_1d/xrpusdt@kline_1d');
    const bg = chart.series[0], d = bg.data(), der = d[d.length - 1], n0 = d.length;
    ws.onmessage({ data: JSON.stringify({ stream: 'ethusdt@kline_1d', data: { e: 'kline', k: { s: 'ETHUSDT', t: der.time * 1000, o: '100', h: '120', l: '99', c: '118.5', v: '11' } } }) });
    assert.strictEqual(bg.data().length, n0); assert.strictEqual(bg.data()[n0 - 1].close, 118.5);
    ws.onmessage({ data: JSON.stringify({ stream: 'ethusdt@kline_1d', data: { e: 'kline', k: { s: 'ETHUSDT', t: der.time * 1000 + 864e5, o: '118.5', h: '119', l: '118', c: '118.9', v: '1' } } }) });
    assert.strictEqual(bg.data().length, n0 + 1, 'témoin : une heure nouvelle ajoute une bougie');
    assert.strictEqual(vm.runInContext('S.pairStates["ETH/USDT"].price', c), 1521.66);
    assert.strictEqual(vm.runInContext('JSON.stringify(S.realCandles)', c), '{}');
  });
  await TA('M11 · indicateurs = les fonctions de 02 (_computeSMA / EMA / RSI) sur les mêmes clôtures, valeur pour valeur ; TÉMOIN : sur d\'autres clôtures, la MA20 diffère', async () => {
    const { c, chart } = scene(); c._mdSync(); await tic(); await tic(); await tic();
    const bg = chart.series[0].data(), cl = bg.map(x => x.close);
    const ma = chart.series[2].data(), ref = vm.runInContext('_computeSMA(' + JSON.stringify(cl) + ', 20)', c);
    assert.strictEqual(ma.length, cl.length - 19); assert.ok(ma.every(p => Math.abs(p.value - ref[bg.findIndex(b => b.time === p.time)]) < 1e-9));
    const rs = chart.series.find(x => x.pane === 1).data(), refR = vm.runInContext('_computeRSI(' + JSON.stringify(cl) + ', 14)', c);
    assert.ok(rs.length > 900 && rs.every(p => Math.abs(p.value - refR[bg.findIndex(b => b.time === p.time)]) < 1e-9));
    const autre = vm.runInContext('_computeSMA(' + JSON.stringify(cl.map(x => x * 1.01)) + ', 20)', c); assert.notStrictEqual(autre[cl.length - 1], ma[ma.length - 1].value, 'témoin');
  });
  await TA('M12 · [S61] ouvrir une paire : ses bougies déjà en mémoire (préchauffées, tenues à jour par le flux) sont à l\'écran DANS LE MÊME APPEL, sans demande à Binance, échelle remise en auto ; un trade d\'une autre paire met SA mémoire à jour sans toucher le graphe ; TÉMOIN : une paire jamais chargée attend Binance (graphe vidé, pas les bougies d\'une autre paire)', async () => {
    const o = { timers: [] }; const { c, log, chart } = scene(o); c._mdSync(); for (let k = 0; k < 8; k++) await tic();
    for (let r = 0; r < 4; r++) { o.timers.splice(0).forEach(f => f()); for (let k = 0; k < 6; k++) await tic(); }   // le préchauffage, paire après paire
    const memo = c._mdMemo(); assert.ok(memo['BTC/USDT|1j'] === 1000 && memo['XRP/USDT|1j'] === 1000, JSON.stringify(memo));
    const ws = log.ws[log.ws.length - 1], bg = chart.series[0], t = bg.data()[bg.data().length - 1].time * 1000;
    ws.onmessage({ data: JSON.stringify({ stream: 'xrpusdt@kline_1d', data: { k: { s: 'XRPUSDT', t, o: '0.77', h: '0.81', l: '0.76', c: '0.7991', v: '5' } } }) });
    assert.strictEqual(bg.data()[bg.data().length - 1].close !== 0.7991, true, 'le graphe d\'ETH ne bouge pas');
    const nf = log.fetch.length, auto0 = log.appels.filter(a => a[0] === 'auto').length;
    vm.runInContext('selectPair("XRP/USDT")', c);
    assert.strictEqual(log.fetch.length, nf, 'aucune demande à Binance');
    assert.strictEqual(bg.data().length, 1000); assert.strictEqual(bg.data()[999].close, 0.7991, 'la bougie reçue en coulisse');
    assert.ok(log.appels.filter(a => a[0] === 'auto' && a[1] === true).length > auto0, 'échelle remise en auto');
    const o2 = { timers: [] }; const sc2 = scene(o2); sc2.c._mdSync(); for (let k = 0; k < 8; k++) await tic();
    const bg2 = sc2.chart.series[0]; const n2 = sc2.log.fetch.length;
    vm.runInContext('selectPair("XRP/USDT")', sc2.c);
    assert.strictEqual(bg2.data().length, 0, 'témoin : vidé en attendant'); assert.strictEqual(sc2.log.fetch.length, n2 + 1, 'témoin : une demande');
    for (let k = 0; k < 8; k++) await tic(); assert.strictEqual(bg2.data().length, 1000);
  });
  await TA('M13 · [S61] le prix du haut de Marché : 08 renderMarket écrit le prix de la bougie (window._mdPrix) tant que le flux est frais, sinon celui du serveur (ps.price) ; TÉMOIN : flux vieux de 16 s → le serveur', async () => {
    const r = fnSrc(rd('js/08-learning-history-render.js'), 'renderMarket'); assert.ok(/const _pv = \(typeof window\._mdPrix === 'function' && window\._mdPrix\(S\.activePair\)\) \|\| ps\.price;/.test(r) && /const priceStr = pxTxt\(S\.activePair, _pv\);/.test(r));
    const { c, log } = scene(); c._mdSync(); for (let k = 0; k < 8; k++) await tic();
    const ws = log.ws[log.ws.length - 1];
    ws.onmessage({ data: JSON.stringify({ stream: 'ethusdt@kline_1d', data: { k: { s: 'ETHUSDT', t: 1797638400000, o: '1500', h: '1580', l: '1490', c: '1568.6', v: '5' } } }) });
    assert.strictEqual(c._mdPrix('ETH/USDT'), 1568.6);
    assert.strictEqual(c._mdPrix('BTC/USDT'), null, 'pas de message BTC : le serveur');
    const vrai = Date.now; c.Date = Object.assign(function () {}, { now: () => vrai() + 16000 }); vm.runInContext('Date = this.Date', c);
    assert.strictEqual(c._mdPrix('ETH/USDT'), null, 'témoin');
  });
  await TA('M14 · [S61] la panne du GSM, dans le code : la bande de l\'échelle laisse passer un glissé rapide (touch-action pan-y, aucune action avant ' + 250 + ' ms d\'appui, instants des événements) ; étirement borné à ×20 / ÷20 de l\'auto ; l\'échelle repart en auto à chaque paire / intervalle / badge et se remet seule si elle est absurde ; la colonne bornée à 90 px', () => {
    const css = rd('css/30-marche-zones.css');
    assert.ok(/#page2 \.md-axe \{[^}]*touch-action: pan-y;/.test(css) && !/#page2 \.md-axe \{[^}]*touch-action: none/.test(css));
    assert.ok(s18g.includes('TENIR = 250, BORNE = 20') && /if \(e\.timeStamp - tire\.t0 < TENIR\) \{ tire = null; return; \}/.test(s18g));
    assert.ok(/demi = Math\.max\(lo, Math\.min\(hi, demi\)\);/.test(s18g) && /var ref = \(md\.auto\.a - md\.auto\.de\) \/ 2, lo = ref \/ BORNE, hi = ref \* BORNE;/.test(s18g));
    assert.ok(/echelleAuto\(\);\s*remplir\(\);/.test(s18g) && /function direct\(\)[\s\S]{0,500}echelleAuto\(\);/.test(s18g) && /echelleSaine\(\);\s*badge\(\);/.test(s18g));
    assert.ok(/Math\.max\(30, Math\.min\(90, w\)\)/.test(s18g));
  });
  console.log('\n' + (fail ? '❌ ' + pass + '/' + (pass + fail) + ' tests passés — ' + fail + ' ÉCHEC(S)' : '✅ ' + pass + '/' + pass + ' tests passés'));
  process.exit(fail ? 1 : 0);
})();
