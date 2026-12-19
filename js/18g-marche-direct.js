// [GO MARCHÉ DIRECT · 19/12/2026] VERSION 20261219c · js/18g-marche-direct.js — L'INTERVALLE EN DIRECT EN HAUT DE MARCHÉ (Rams, S59, 19/12 10:56 :
// « j'ai envie que cela affiche directement l'intervalle … proportionné à l'écran que j'emploie » ; maquette validée « Go » 11:33).
// [GO MARCHÉ ZOOM · 19/12/2026] (S60, Rams 12:25, capture de la tablette en 19b) : « pas intuitif … le moins et le plus ne réagissent pas en direct
// instantanément … le bas indique 21/10 19/12, les jours intermédiaires doivent s'afficher … avec mes doigts je peux zoomer ou dézoomer … aller avant et
// après ces dates … prix sur les côtés … défilement ne fonctionne pas … va voir des exemples à l'extérieur ». Le graphe est maintenant celui de
// TradingView (Lightweight Charts™ 5.4.0, Apache 2.0, js/18g0-…, rejeu/lwc/construire.sh) : pincer = zoom, glisser = remonter le temps (élan
// compris), tirer l'échelle des prix = l'étirer, double appui sur une échelle = la remettre, axe du temps avec ses jours / heures intermédiaires,
// − et + immédiats, les bougies plus anciennes se chargent quand on remonte (Binance, par 1000), la bougie en cours bouge avec chaque trade.
//  · la PAIRE = celle de Marché (S.activePair : puces, accueil 07, fiche) ; l'INTERVALLE (5m → 1j) est gardé par appareil (aura_md_iv), la 1re fois
//    celui des bots ; « BOTS » = le pas où les bots décident pour cette paire dans ce mode (AA : ps._pas ; EV / RE : 02 _getActiveRealTimeframe) —
//    un affichage : choisir un intervalle ne change RIEN à la décision des bots (red team S59) ;
//  · les bougies du graphe vivent ICI (md.bars), pas dans S : rien n'entre dans S.realCandles (les bougies des bots), ni ps.price, ni la sauvegarde ;
//  · la HAUTEUR = la place de l'écran du moment entre le haut du graphe et la barre du bas ;
//  · le flux Binance ne vit que Marché ouvert et visible, jamais sur la page du serveur (la bibliothèque n'y est même pas chargée) ;
//  · bibliothèque absente ou en échec : l'ancien moteur (02, 20261219b) reprend, sans rien perdre.
// Appelé par 02 drawMobileChart (entrée dans Marché, paire choisie 08 selectPair, tic de la page 08) et par sa propre veille (2 s).
(function () {
  'use strict';
  var IVS = ['5m', '15m', '1h', '4h', '1j'];
  var BIV = { '5m': '5m', '15m': '15m', '1h': '1h', '4h': '4h', '1j': '1d' };
  var MS = { '5m': 3e5, '15m': 9e5, '1h': 36e5, '4h': 144e5, '1j': 864e5 };
  var REST = ['https://api.binance.com', 'https://data-api.binance.vision'];          // le miroir public de Binance si l'adresse principale refuse
  var WSS = ['wss://stream.binance.com:9443/ws/', 'wss://data-stream.binance.vision/ws/'];
  var LOT = 1000, MAXB = 20000;                                                        // une page de Binance ; plafond de la mémoire du graphe
  var CLE_IV = 'aura_md_iv', CLE_ESP = 'aura_md_esp';
  var LIB = 'js/18g0-lightweight-charts-5.4.0.js';
  var COUL = { MA: '#f5c842', EMA: '#a78bfa', BB: '#5eead4', RSI: '#fb923c', MACD: '#ec4899', SIG: '#f5c842', VOL: '#38d4f5' };
  var md = { pret: false, pair: null, hauteur: 0, bots: null, dernier: 0,
    lib: 0,               // 0 pas demandée · 1 en chargement · 2 prête · -1 en échec (ancien moteur)
    chart: null, s: null, iv: null, bars: [], gen: 0, charge: false, fin: false, ws: null, wsIdx: 0, wsEssais: 0, wsT: null,
    dernierMsg: 0, restIdx: 0, prec: 2, indT: 0, indAttente: null, survol: false, ancien: false };

  function role() { try { var c = window._auraCerveau; return c && typeof c.role === 'function' ? c.role() : null; } catch (e) { return null; } }
  function page2() { return document.getElementById('page2'); }
  function actif() {
    try {
      if (!document.getElementById('mdIv') || !document.getElementById('mdChart')) return false;
      if (typeof S === 'undefined' || !S || S.currentPage !== 2) return false;
      if (document.visibilityState === 'hidden') return false;
      if (role() === 'serveur') return false;   // la page du serveur : aucun flux, aucune bibliothèque, pour un graphe que personne ne voit
      return true;
    } catch (e) { return false; }
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function normIv(x) { x = String(x || ''); return x === '1d' ? '1j' : x; }
  function L() { return window.LightweightCharts; }
  function rc() { return (typeof _realCandlesState !== 'undefined') ? _realCandlesState : null; }

  // le pas des bots pour la paire dans le mode à l'écran (affichage seul)
  function pasBots(pair) {
    try {
      if (S.tradingMode === 'sim') { var ps = S.pairStates && S.pairStates[pair]; var p = ps && ps._pas ? normIv(ps._pas) : null; return IVS.indexOf(p) >= 0 ? p : null; }
      var t = (typeof _getActiveRealTimeframe === 'function') ? normIv(_getActiveRealTimeframe()) : null;
      return IVS.indexOf(t) >= 0 ? t : null;
    } catch (e) { return null; }
  }
  function ivChoisi() { if (md.ancien) { var r = rc(); return r ? r.selectedInterval : null; } return md.iv; }

  // les 5 boutons : celui choisi en vert, celui des bots en pointillés « BOTS »
  function marquer() {
    var bots = pasBots(S.activePair), choisi = ivChoisi();
    md.bots = bots;
    var bs = document.querySelectorAll('#mdIv [data-rc-interval]');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], iv = b.getAttribute('data-rc-interval'), on = iv === choisi, isB = iv === bots;
      var html = iv + (isB ? '<span class="md-bots">BOTS</span>' : '');
      if (b.innerHTML !== html) b.innerHTML = html;
      b.style.background = on ? 'rgba(0,232,122,.15)' : 'var(--s2)';
      b.style.color = on ? 'var(--up)' : (isB ? 'var(--ice)' : 'var(--t2)');
      b.style.borderColor = on ? 'var(--up)' : (isB ? 'var(--ice)' : 'var(--border)');
      b.style.borderStyle = (isB && !on) ? 'dashed' : 'solid';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = isB ? 'le pas où les bots décident pour cette paire dans ce mode' : '';
    }
  }

  // ── la hauteur : la place de l'écran du moment, du haut du graphe (page en haut) à la barre du bas, moins les indicateurs et l'aide ──
  function boite() { return md.ancien ? document.getElementById('realCandlesCanvas') : document.getElementById('mdChart'); }
  function hauteur() {
    var pg = page2(), cv = boite();
    if (!pg || !cv) return 0;
    var r0 = pg.getBoundingClientRect(), r1 = cv.getBoundingClientRect();
    var haut = r1.top - r0.top + pg.scrollTop;                       // position du graphe dans la page, défilement remis à zéro
    var nav = document.getElementById('nav'), navH = nav ? nav.getBoundingClientRect().height : 70;
    var outils = document.getElementById('mdTools'), oH = outils ? outils.getBoundingClientRect().height + 10 : 40;
    var aide = document.querySelector('#page2 .md-aide'), aH = (aide && aide.offsetParent !== null) ? aide.getBoundingClientRect().height + 10 : 0;
    // écran bas (téléphone couché : l'en-tête d'AURA garde sa taille, règle du 13/11) : le graphe prend une page visible, un petit défilement le montre
    var bas = window.innerHeight < 500;
    var h = bas ? Math.floor(pg.clientHeight - navH - 12) : Math.floor(pg.clientHeight - haut - oH - aH - navH - 12);
    return Math.max(bas ? 150 : 200, Math.min(1400, h));
  }
  function poserHauteur(force) {
    var h = hauteur();
    if (!h) return;
    if (force || Math.abs(h - md.hauteur) >= 4) {
      md.hauteur = h;
      var el = boite(); if (el) el.style.height = h + 'px';
      if (md.chart) {   // graphe bas (téléphone couché) : le prix garde la place, RSI / MACD plus fins
        var court = h < 300;
        if (court !== md.panesCourts) { md.panesCourts = court; try { md.chart.panes()[0].setStretchFactor(court ? 7 : 4); } catch (e) {} }
        legende(null);
      }
      if (md.ancien) { var r = rc(); if (r) { r.hauteur = h; try { _renderRealCandles(); } catch (e) {} } }
      // le graphe TradingView suit sa boîte tout seul (autoSize)
    }
  }
  function premierIv() {
    var v = normIv(lsGet(CLE_IV));
    if (IVS.indexOf(v) >= 0) return v;
    return pasBots(S.activePair) || '15m';
  }

  // ── la bibliothèque : chargée à la 1re ouverture de Marché sur un écran, au jeton de la page ──
  function jeton() {
    var s = document.querySelector('script[src*="js/18g-marche-direct.js"]');
    var m = s && /[?&]v=([0-9a-z]+)/.exec(s.getAttribute('src') || '');
    return m ? m[1] : '';
  }
  function chargerLib() {
    if (L() && typeof L().createChart === 'function') { md.lib = 2; return; }
    if (md.lib !== 0) return;
    md.lib = 1;
    var sc = document.createElement('script');
    sc.src = LIB + '?v=' + jeton();
    sc.async = true;
    sc.onload = function () { md.lib = (L() && typeof L().createChart === 'function') ? 2 : -1; if (md.lib < 0) passerAncien(); else sync(); };
    sc.onerror = function () { md.lib = -1; passerAncien(); };
    document.head.appendChild(sc);
  }
  function passerAncien() {
    md.ancien = true;
    var d = document.getElementById('mdChart'), cv = document.getElementById('realCandlesCanvas');
    if (d) d.hidden = true;
    if (cv) cv.hidden = false;
    md.hauteur = 0;
    sync();
  }

  // ── formats (français, la monnaie de l'app) ──
  function precision(p) {
    p = Math.abs(Number(p) || 0);
    if (!p) return 2;
    if (p >= 1000) return 1;
    if (p >= 10) return 2;
    if (p >= 1) return 3;
    return Math.min(8, Math.ceil(-Math.log10(p)) + 3);
  }
  function fPrix(v) { try { return Number(v).toLocaleString('fr-BE', { minimumFractionDigits: md.prec, maximumFractionDigits: md.prec }); } catch (e) { return String(v); } }
  function fVol(v) { v = Number(v) || 0; return v >= 1e9 ? (v / 1e9).toFixed(2) + 'G' : v >= 1e6 ? (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(1) + 'k' : v.toFixed(v < 10 ? 2 : 0); }
  function d2(n) { return (n < 10 ? '0' : '') + n; }
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  // l'heure locale de l'écran (Bruxelles) : la bibliothèque compte en UTC, l'affichage traduit
  function tickFmt(t, type) {
    var d = new Date(t * 1000);
    if (type === 0) return String(d.getFullYear());
    if (type === 1) return MOIS[d.getMonth()];
    if (type === 2) return String(d.getDate());
    return d2(d.getHours()) + ':' + d2(d.getMinutes());
  }
  function tempsFmt(t) {
    var d = new Date(t * 1000), j = JOURS[d.getDay()] + ' ' + d2(d.getDate()) + '/' + d2(d.getMonth() + 1) + '/' + String(d.getFullYear()).slice(2);
    return md.iv === '1j' ? j : j + ' ' + d2(d.getHours()) + ':' + d2(d.getMinutes());
  }
  function couleur(v, def) { try { var c = getComputedStyle(document.documentElement).getPropertyValue(v).trim(); return c || def; } catch (e) { return def; } }

  // ── les indicateurs : les MÊMES fonctions que la fenêtre « Bougies temps réel » (02 _computeSMA / EMA / BB / RSI / MACD), rien de neuf ──
  function ligne(arr) { var o = []; for (var i = 0; i < arr.length; i++) if (arr[i] != null && isFinite(arr[i])) o.push({ time: md.bars[i].t / 1000, value: arr[i] }); return o; }

  // ── le graphe ──
  function etat() { var r = rc() || {}; return { vol: !!r.showVolume, ma: !!r.showMA, ema: !!r.showEMA, bb: !!r.showBB, rsi: !!r.showRSI, macd: !!r.showMACD }; }
  function creer() {
    var el = document.getElementById('mdChart'), Lw = L();
    if (!el || !Lw) return false;
    var UP = couleur('--up', '#00e87a'), DN = couleur('--down', '#ff3d6b'), T3 = couleur('--t3', '#7d8590');
    var esp = Number(lsGet(CLE_ESP)); if (!(esp >= 0.5 && esp <= 60)) esp = 8;
    md.chart = Lw.createChart(el, {
      autoSize: true,
      layout: { background: { type: Lw.ColorType.Solid, color: 'transparent' }, textColor: T3, fontSize: 11,
        fontFamily: "'DM Mono', ui-monospace, monospace", attributionLogo: true,   // le lien vers TradingView : exigé par la licence
        panes: { separatorColor: 'rgba(255,255,255,.10)', separatorHoverColor: 'rgba(56,212,245,.25)', enableResize: true } },
      grid: { vertLines: { color: 'rgba(255,255,255,.045)' }, horzLines: { color: 'rgba(255,255,255,.045)' } },
      rightPriceScale: { borderColor: 'rgba(255,255,255,.10)', scaleMargins: { top: 0.12, bottom: 0.08 } },
      timeScale: { borderColor: 'rgba(255,255,255,.10)', rightOffset: 6, barSpacing: esp, minBarSpacing: 0.5, maxBarSpacing: 60,
        timeVisible: true, secondsVisible: false, tickMarkFormatter: tickFmt },
      crosshair: { mode: Lw.CrosshairMode.Normal },
      localization: { locale: 'fr-BE', priceFormatter: fPrix, timeFormatter: tempsFmt },
      handleScroll: { mouseWheel: true, pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: false },   // un glissé vertical fait défiler la page
      handleScale: { axisPressedMouseMove: { time: true, price: true }, axisDoubleClickReset: { time: true, price: true }, mouseWheel: true, pinch: true },
      kineticScroll: { touch: true, mouse: false }
    });
    var c = md.chart, s = md.s = {};
    s.c = c.addSeries(Lw.CandlestickSeries, { upColor: UP, downColor: DN, borderVisible: false, wickUpColor: UP, wickDownColor: DN }, 0);
    s.v = c.addSeries(Lw.HistogramSeries, { priceScaleId: 'vol', priceFormat: { type: 'volume' }, lastValueVisible: false, priceLineVisible: false }, 0);
    s.v.priceScale().applyOptions({ scaleMargins: { top: 0.85, bottom: 0 }, visible: false });
    function ln(col, w, pane, extra) { var o = { color: col, lineWidth: w, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false }; for (var k in extra) o[k] = extra[k]; return c.addSeries(Lw.LineSeries, o, pane); }
    s.ma = ln(COUL.MA, 1, 0, {}); s.ema = ln(COUL.EMA, 1, 0, {});
    s.bbU = ln(COUL.BB, 1, 0, {}); s.bbM = ln(COUL.BB, 1, 0, { lineStyle: 2 }); s.bbL = ln(COUL.BB, 1, 0, {});
    s.rsi = ln(COUL.RSI, 1, 1, { lastValueVisible: true, priceFormat: { type: 'price', precision: 1, minMove: 0.1 },
      autoscaleInfoProvider: function () { return { priceRange: { minValue: 0, maxValue: 100 } }; } });
    s.rsi.createPriceLine({ price: 70, color: 'rgba(255,255,255,.25)', lineStyle: 2, lineWidth: 1, axisLabelVisible: false });
    s.rsi.createPriceLine({ price: 30, color: 'rgba(255,255,255,.25)', lineStyle: 2, lineWidth: 1, axisLabelVisible: false });
    s.h = c.addSeries(Lw.HistogramSeries, { lastValueVisible: false, priceLineVisible: false }, 2);
    s.m = ln(COUL.MACD, 1, 2, {}); s.sg = ln(COUL.SIG, 1, 2, {});
    var pn = c.panes(); if (pn[0]) pn[0].setStretchFactor(4); if (pn[1]) pn[1].setStretchFactor(1); if (pn[2]) pn[2].setStretchFactor(1);
    md.panesCourts = null;
    c.timeScale().subscribeVisibleLogicalRangeChange(function (r) {
      if (r && r.from < 60) plusAncien();
      badge();
      var b = c.timeScale().options().barSpacing; if (b !== md.espVu) { md.espVu = b; lsSet(CLE_ESP, String(Math.round(b * 100) / 100)); }
    });
    c.subscribeCrosshairMove(function (p) { md.survol = !!(p && p.time); legende(p && p.time ? p : null); });
    axeCreer(el);
    appliquerInd();
    return true;
  }
  // l'échelle des prix au DOIGT : la bibliothèque ne l'étire qu'à la souris (vu à l'essai : un doigt tiré sur l'échelle ne fait rien) ; une bande
  // transparente posée sur l'échelle du graphe principal l'étire (tirer vers le haut = bougies plus hautes, vers le bas = plus basses, comme
  // TradingView) ; deux appuis rapides la remettent en échelle auto. Elle ne prend que l'échelle : le graphe garde pincer et glisser.
  function axeCreer(el) {
    var ax = document.createElement('div'); ax.className = 'md-axe'; ax.id = 'mdAxe'; el.appendChild(ax); md.axe = ax;
    var tire = null, dernierLever = 0;
    ax.addEventListener('pointerdown', function (e) {
      if (!md.chart) return;
      var r = null; try { r = md.s.c.priceScale().getVisibleRange(); } catch (x) {}
      if (!r) return;
      tire = { id: e.pointerId, y0: e.clientY, de: r.from, a: r.to, bouge: false };
      try { ax.setPointerCapture(e.pointerId); } catch (x) {}
      e.preventDefault();
    });
    ax.addEventListener('pointermove', function (e) {
      if (!tire || e.pointerId !== tire.id) return;
      var dy = e.clientY - tire.y0; if (Math.abs(dy) > 3) tire.bouge = true;
      var k = Math.exp(dy / 140), mil = (tire.de + tire.a) / 2, demi = (tire.a - tire.de) / 2 * k;
      try { md.s.c.priceScale().setVisibleRange({ from: mil - demi, to: mil + demi }); } catch (x) {}
      e.preventDefault();
    });
    function lever(e) {
      if (!tire || e.pointerId !== tire.id) return;
      var t = Date.now();
      if (!tire.bouge && t - dernierLever < 350) { try { md.s.c.priceScale().setAutoScale(true); } catch (x) {} }
      dernierLever = tire.bouge ? 0 : t; tire = null;
    }
    ax.addEventListener('pointerup', lever); ax.addEventListener('pointercancel', lever);
    try { if (window.ResizeObserver) new ResizeObserver(function () { requestAnimationFrame(axePlacer); }).observe(el); } catch (x) {}
  }
  function axePlacer() {
    if (!md.chart || !md.axe) return;
    try {
      var w = md.s.c.priceScale().width(), h = md.chart.panes()[0].getHeight();
      md.axe.style.width = Math.max(30, w) + 'px'; md.axe.style.height = Math.max(0, h) + 'px';
    } catch (x) {}
  }
  function detruire() { try { if (md.chart) md.chart.remove(); } catch (e) {} md.chart = null; md.s = null; }

  // les indicateurs allumés (mêmes puces qu'avant, même mémoire rc_toggles_v1)
  function appliquerInd() {
    if (!md.chart) return;
    var e = etat(), s = md.s, pn = md.chart.panes();
    s.v.applyOptions({ visible: e.vol }); s.ma.applyOptions({ visible: e.ma }); s.ema.applyOptions({ visible: e.ema });
    s.bbU.applyOptions({ visible: e.bb }); s.bbM.applyOptions({ visible: e.bb }); s.bbL.applyOptions({ visible: e.bb });
    s.c.priceScale().applyOptions({ scaleMargins: { top: 0.12, bottom: e.vol ? 0.17 : 0.08 } });
    try { if (pn[1]) pn[1].setVisible(e.rsi); if (pn[2]) pn[2].setVisible(e.macd); } catch (x) {}
    remplir();
    requestAnimationFrame(axePlacer);
  }

  // toutes les séries depuis md.bars
  function remplir() {
    if (!md.chart || !md.bars.length) { legende(null); return; }
    var UP = couleur('--up', '#00e87a'), DN = couleur('--down', '#ff3d6b'), b = md.bars, s = md.s, e = etat();
    s.c.setData(b.map(function (x) { return { time: x.t / 1000, open: x.o, high: x.h, low: x.l, close: x.c }; }));
    s.v.setData(b.map(function (x) { return { time: x.t / 1000, value: x.v, color: x.c >= x.o ? 'rgba(0,232,122,.35)' : 'rgba(255,61,107,.35)' }; }));
    indicateurs(e, true);
    legende(null);
  }
  // les indicateurs : tout (setData) ou la dernière bougie (update) — calcul complet en O(n), au plus 4 fois / s pendant le direct
  function indicateurs(e, tout) {
    var s = md.s, b = md.bars, c = b.map(function (x) { return x.c; }), n = b.length - 1, t = b[n].t / 1000;
    var mc = e.macd ? _computeMACD(c, 12, 26, 9) : null, bd = e.bb ? _computeBB(c, 20, 2) : null;
    var calc = {
      ma: e.ma ? _computeSMA(c, 20) : null, ema: e.ema ? _computeEMA(c, 12) : null, bb: bd ? { up: bd.upper, mid: bd.mid, lo: bd.lower } : null,
      rsi: e.rsi ? _computeRSI(c, 14) : null, macd: mc ? { m: mc.macd, s: mc.signal, h: mc.histogram } : null
    };
    md.calc = calc;
    function pose(ser, arr) { if (!arr) { if (tout) ser.setData([]); return; } if (tout) ser.setData(ligne(arr)); else if (arr[n] != null) ser.update({ time: t, value: arr[n] }); }
    pose(s.ma, calc.ma); pose(s.ema, calc.ema);
    pose(s.bbU, calc.bb && calc.bb.up); pose(s.bbM, calc.bb && calc.bb.mid); pose(s.bbL, calc.bb && calc.bb.lo);
    pose(s.rsi, calc.rsi);
    pose(s.m, calc.macd && calc.macd.m); pose(s.sg, calc.macd && calc.macd.s);
    if (calc.macd) {
      var h = calc.macd.h, col = function (v) { return v >= 0 ? 'rgba(0,232,122,.5)' : 'rgba(255,61,107,.5)'; };
      if (tout) { var o = []; for (var i = 0; i < h.length; i++) if (h[i] != null) o.push({ time: b[i].t / 1000, value: h[i], color: col(h[i]) }); s.h.setData(o); }
      else if (h[n] != null) s.h.update({ time: t, value: h[n], color: col(h[n]) });
    } else if (tout) s.h.setData([]);
  }

  // la légende en haut à gauche : la bougie touchée, sinon la dernière
  function legende(p) {
    var el = document.getElementById('mdLegende');
    if (!el) return;
    if (!md.bars.length) { el.textContent = md.charge ? 'chargement des bougies Binance…' : ''; return; }
    var i = md.bars.length - 1;
    if (p && p.time != null) { var tt = p.time * 1000; i = trouver(tt); if (i < 0) i = md.bars.length - 1; }
    var x = md.bars[i], var_ = x.o ? (x.c - x.o) / x.o * 100 : 0, up = x.c >= x.o;
    var e = etat(), calc = md.calc || {}, l2 = [];
    if (e.ma && calc.ma && calc.ma[i] != null) l2.push('<span style="color:' + COUL.MA + '">MA20 ' + fPrix(calc.ma[i]) + '</span>');
    if (e.ema && calc.ema && calc.ema[i] != null) l2.push('<span style="color:' + COUL.EMA + '">EMA12 ' + fPrix(calc.ema[i]) + '</span>');
    if (e.bb && calc.bb && calc.bb.up[i] != null) l2.push('<span style="color:' + COUL.BB + '">BB ' + fPrix(calc.bb.lo[i]) + ' – ' + fPrix(calc.bb.up[i]) + '</span>');
    if (e.rsi && calc.rsi && calc.rsi[i] != null) l2.push('<span style="color:' + COUL.RSI + '">RSI ' + calc.rsi[i].toFixed(1).replace('.', ',') + '</span>');
    var cc = up ? 'var(--up)' : 'var(--down)';
    // la clôture et la variation d'abord (un écran étroit coupe la fin de la ligne, pas l'essentiel)
    el.innerHTML = '<div><b>' + tempsFmt(x.t / 1000) + '</b> · C <span style="color:' + cc + '">' + fPrix(x.c) + ' ' + (var_ >= 0 ? '+' : '') + var_.toFixed(2).replace('.', ',') + ' %</span>' +
      ' · O ' + fPrix(x.o) + ' H ' + fPrix(x.h) + ' L ' + fPrix(x.l) + (e.vol ? ' · V ' + fVol(x.v) : '') + '</div>' +
      (l2.length && md.hauteur >= 300 ? '<div>' + l2.join(' · ') + '</div>' : '');
  }
  function trouver(tms) { var a = 0, z = md.bars.length - 1; while (a <= z) { var m = (a + z) >> 1, v = md.bars[m].t; if (v === tms) return m; if (v < tms) a = m + 1; else z = m - 1; } return -1; }

  // le badge : « EN DIRECT » quand le flux arrive et que la vue suit le présent ; « AU DIRECT » pour y revenir ; « RECONNEXION » si le flux se tait
  function badge() {
    var el = document.getElementById('rcLastUpdate');
    if (!el || md.ancien) return;
    var frais = md.ws && md.ws.readyState === 1 && (Date.now() - md.dernierMsg) < 20000, passe = false;
    try { passe = md.chart && md.chart.timeScale().scrollPosition() < -2; } catch (e) {}
    var txt = passe ? '⟲ AU DIRECT' : (frais ? '● EN DIRECT' : '○ RECONNEXION');
    if (el.textContent !== txt) el.textContent = txt;
    el.className = 'md-badge' + (passe ? ' md-passe' : (frais ? '' : ' md-attente'));
    el.title = passe ? 'revenir aux dernières bougies' : (frais ? 'vraies bougies Binance, mises à jour à chaque trade' : 'le flux Binance se reconnecte');
  }

  // ── les données : Binance (adresse principale, puis le miroir public) ──
  function sym(pair) { return String(pair || '').replace('/', '').toUpperCase(); }
  function klines(pair, iv, fin) {
    var tries = 0, idx = md.restIdx;
    function un() {
      var base = REST[(idx + tries) % REST.length];
      var url = base + '/api/v3/klines?symbol=' + sym(pair) + '&interval=' + BIV[iv] + '&limit=' + LOT + (fin ? '&endTime=' + fin : '');
      var opt = {}; try { if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) opt.signal = AbortSignal.timeout(12000); } catch (e) {}
      return fetch(url, opt).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (j) {
        md.restIdx = (idx + tries) % REST.length;
        return (Array.isArray(j) ? j : []).map(function (k) { return { t: +k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5] }; })
          .filter(function (x) { return isFinite(x.t) && isFinite(x.c) && x.c > 0; });
      }).catch(function (e) { tries++; if (tries < REST.length) return un(); throw e; });
    }
    return un();
  }
  function fusion(neuves) {   // ajoute / remplace par l'heure d'ouverture, ordre croissant, plafond MAXB (les plus anciennes partent)
    if (!neuves.length) return;
    var m = {}; md.bars.forEach(function (x) { m[x.t] = x; }); neuves.forEach(function (x) { m[x.t] = x; });
    var a = Object.keys(m).map(Number).sort(function (x, y) { return x - y; }).map(function (k) { return m[k]; });
    if (a.length > MAXB) a = a.slice(a.length - MAXB);
    md.bars = a;
  }
  function charger(pair, iv) {
    var g = ++md.gen;
    md.pair = pair; md.iv = iv; md.bars = []; md.fin = false; md.charge = true; md.calc = null;
    wsFermer();
    if (md.chart) { md.chart.applyOptions({ timeScale: { timeVisible: iv !== '1j' } }); remplir(); }
    legende(null);
    klines(pair, iv, 0).then(function (b) {
      if (g !== md.gen) return;
      md.charge = false; md.bars = b;
      md.prec = precision(b.length ? b[b.length - 1].c : 0);
      md.s.c.applyOptions({ priceFormat: { type: 'price', precision: md.prec, minMove: Math.pow(10, -md.prec) } });
      remplir();
      try { md.chart.timeScale().scrollToRealTime(); } catch (e) {}
      wsOuvrir();
      badge();
    }).catch(function () {
      if (g !== md.gen) return;
      md.charge = false;
      var el = document.getElementById('mdLegende'); if (el) el.textContent = 'Binance ne répond pas — nouvel essai dans 10 s';
      setTimeout(function () { if (g === md.gen && actif()) charger(pair, iv); }, 10000);
    });
  }
  // remonter le temps : la page de 1000 bougies d'avant, quand la vue approche du début
  function plusAncien() {
    if (md.charge || md.fin || !md.bars.length || md.bars.length >= MAXB) return;
    var g = md.gen, pair = md.pair, iv = md.iv;
    md.charge = true;
    klines(pair, iv, md.bars[0].t - 1).then(function (b) {
      md.charge = false;
      if (g !== md.gen) return;
      var avant = md.bars.length;
      fusion(b.filter(function (x) { return x.t < md.bars[0].t; }));
      if (md.bars.length === avant) { md.fin = true; return; }
      remplir();   // la vue garde sa place (la bibliothèque compte depuis la droite)
    }).catch(function () { md.charge = false; });
  }
  // au retour dans Marché : rattraper les bougies manquées pendant l'absence
  function rattraper() {
    var g = md.gen;
    klines(md.pair, md.iv, 0).then(function (b) { if (g !== md.gen) return; fusion(b); remplir(); }).catch(function () {});
  }

  // ── le flux : une bougie qui bouge à chaque trade (affichage seul : rien n'entre dans S) ──
  function wsFermer() { clearTimeout(md.wsT); md.wsT = null; if (md.ws) { try { md.ws.onclose = null; md.ws.onerror = null; md.ws.onmessage = null; md.ws.close(); } catch (e) {} } md.ws = null; }
  function wsOuvrir() {
    if (md.ws || !md.pair || !md.iv || !actif()) return;
    var g = md.gen, url = WSS[md.wsIdx % WSS.length] + sym(md.pair).toLowerCase() + '@kline_' + BIV[md.iv], ws;
    try { ws = new WebSocket(url); } catch (e) { wsPlusTard(g); return; }
    md.ws = ws;
    ws.onopen = function () { md.wsEssais = 0; md.dernierMsg = Date.now(); badge(); };
    ws.onmessage = function (ev) {
      if (g !== md.gen || !md.chart) return;
      var d; try { d = JSON.parse(ev.data); } catch (e) { return; }
      var k = d && d.k; if (!k) return;
      var x = { t: +k.t, o: +k.o, h: +k.h, l: +k.l, c: +k.c, v: +k.v };
      if (!isFinite(x.t) || !(x.c > 0)) return;
      md.dernierMsg = Date.now();
      var n = md.bars.length, der = n ? md.bars[n - 1] : null;
      if (der && x.t < der.t) return;
      if (der && x.t > der.t + MS[md.iv]) { fusion([x]); remplir(); rattraper(); return; }   // un trou : on le comble
      if (der && x.t === der.t) md.bars[n - 1] = x; else md.bars.push(x);
      md.s.c.update({ time: x.t / 1000, open: x.o, high: x.h, low: x.l, close: x.c });
      md.s.v.update({ time: x.t / 1000, value: x.v, color: x.c >= x.o ? 'rgba(0,232,122,.35)' : 'rgba(255,61,107,.35)' });
      var now = Date.now();
      if (now - md.indT >= 250) { md.indT = now; indicateurs(etat(), false); if (!md.survol) legende(null); }
      else if (!md.indAttente) md.indAttente = setTimeout(function () { md.indAttente = null; if (g === md.gen && md.chart && md.bars.length) { md.indT = Date.now(); indicateurs(etat(), false); if (!md.survol) legende(null); } }, 260);
    };
    ws.onerror = function () {};
    ws.onclose = function () { if (md.ws === ws) md.ws = null; badge(); wsPlusTard(g); };
  }
  function wsPlusTard(g) {
    if (g !== md.gen || !actif()) return;
    md.wsEssais++;
    if (md.wsEssais % 2 === 0) md.wsIdx++;                                   // deux refus : le miroir public
    var att = Math.min(15000, 1000 * Math.pow(2, Math.min(4, md.wsEssais - 1)));
    clearTimeout(md.wsT);
    md.wsT = setTimeout(function () { if (g === md.gen && actif()) wsOuvrir(); }, att);
  }

  function demarrer() {
    if (md.pret) return;
    md.pret = true;
    try {
      if (typeof _rcLoadToggles === 'function') _rcLoadToggles();
      var r = rc();
      if (r && lsGet('rc_toggles_v1') === null) { r.showMA = true; r.showEMA = true; r.showRSI = true; }   // maquette : MA20, EMA12, RSI
      if (typeof _rcApplyTogglesVisuals === 'function') _rcApplyTogglesVisuals();
    } catch (e) {}
    md.iv = premierIv();
  }

  // ── l'ancien moteur (02), seulement si la bibliothèque manque ──
  function syncAncien() {
    var r = rc(); if (!r) return;
    try { if (typeof _ensureRealCandlesStruct === 'function') _ensureRealCandlesStruct(); } catch (e) {}
    if (!md.ancienPret) { md.ancienPret = true; r.selectedInterval = md.iv || premierIv(); r.viewMode = 'candles'; }
    r.minRenderMs = 250;
    var pair = S.activePair;
    poserHauteur(false);
    if (r.selectedPair !== pair || !r.ws || md.pair !== pair) { md.pair = pair; try { _selectRealCandlesPair(pair); } catch (e) {} }
    else { var now = Date.now(); if (now - md.dernier > 1000) { md.dernier = now; try { _renderRealCandles(); } catch (e) {} } }
  }

  // le cœur : appelé par 02 drawMobileChart et par la veille
  function sync() {
    if (!actif()) { couper(); return; }
    demarrer();
    var pair = S.activePair;
    if (!pair || !(typeof PAIRS !== 'undefined' && PAIRS[pair])) return;
    if (md.ancien) { syncAncien(); marquer(); return; }
    chargerLib();
    if (md.lib !== 2) { marquer(); return; }
    if (!md.chart && !creer()) { passerAncien(); return; }
    poserHauteur(false);
    axePlacer();
    if (md.pair !== pair || !md.bars.length && !md.charge) charger(pair, md.iv);
    else if (!md.ws && !md.wsT) { wsOuvrir(); if (md.coupe) { md.coupe = false; rattraper(); } }
    badge();
    marquer();
  }
  function couper() {
    if (md.ancien) {
      try { var r = rc(); if (r && r.ws && !document.getElementById('realCandlesModal')) { _rcDisconnectWS(); md.pair = null; } } catch (e) {}
      return;
    }
    if (md.ws || md.wsT) { wsFermer(); md.coupe = true; }
  }

  // ── les gestes des boutons ──
  function choisirIv(iv) {
    iv = normIv(iv);
    if (IVS.indexOf(iv) < 0) return;
    lsSet(CLE_IV, iv);
    demarrer();
    if (md.ancien) { md.iv = iv; try { _selectRealCandlesInterval(iv); } catch (e) {} marquer(); return; }
    md.iv = iv;
    if (md.chart && S.activePair) charger(S.activePair, iv);
    marquer();
  }
  function zoom(f) {   // − et + : immédiat, ancré sur la dernière bougie
    if (md.ancien) { try { _rcZoomChange(f); } catch (e) {} return; }
    if (!md.chart) return;
    var ts = md.chart.timeScale(), b = ts.options().barSpacing;
    ts.applyOptions({ barSpacing: Math.max(0.5, Math.min(60, b * f)) });
  }
  function direct() {   // le badge : revenir au présent, échelle des prix remise
    if (md.ancien) { try { _rcZoomReset(); } catch (e) {} return; }
    if (!md.chart) return;
    try { md.chart.timeScale().scrollToRealTime(); md.s.c.priceScale().setAutoScale(true); } catch (e) {}
    badge();
  }
  function basculer(key) {   // une puce d'indicateur (même mémoire que la fenêtre : rc_toggles_v1)
    if (md.ancien) { try { _rcToggle(key); } catch (e) {} return; }
    var r = rc(); if (!r || !Object.prototype.hasOwnProperty.call(r, key)) return;
    r[key] = !r[key];
    try { _rcSaveToggles(); } catch (e) {}
    try { _rcApplyTogglesVisuals(); } catch (e) {}
    appliquerInd();
  }

  window._mdActif = actif;
  window._mdSync = sync;
  window._mdInterval = choisirIv;
  window._mdHauteur = hauteur;
  window._mdPasBots = pasBots;
  window._mdZoom = zoom;
  window._mdDirect = direct;
  window._mdToggle = basculer;
  window._mdEtat = function () { return { lib: md.lib, ancien: md.ancien, pair: md.pair, iv: md.iv, n: md.bars.length, ws: md.ws ? md.ws.readyState : null, fin: md.fin, charge: md.charge, prec: md.prec, hauteur: md.hauteur }; };
  window._mdChart = function () { return md.chart; };

  // veille : coupe le flux hors de Marché, le relance au retour ; suit la rotation et la taille de l'écran ; tient le badge à jour
  setInterval(function () { try { if (actif()) sync(); else couper(); } catch (e) {} }, 2000);
  document.addEventListener('visibilitychange', function () { try { if (actif()) sync(); else couper(); } catch (e) {} });
  var tRes = null;
  function redim() { clearTimeout(tRes); tRes = setTimeout(function () { try { if (actif()) poserHauteur(true); } catch (e) {} }, 200); }
  window.addEventListener('resize', redim);
  window.addEventListener('orientationchange', redim);
})();
