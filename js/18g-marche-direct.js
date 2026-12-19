// [GO MARCHÉ DIRECT · 19/12/2026] VERSION 20261219b · js/18g-marche-direct.js — L'INTERVALLE EN DIRECT EN HAUT DE MARCHÉ (Rams, S59, 19/12 10:56 :
// « j'ai envie que cela affiche directement l'intervalle … proportionné à l'écran que j'emploie » ; maquette « AURA · Marché — l'intervalle en direct »
// validée « Go » 11:33). Le moteur est celui de la fenêtre « Bougies temps réel » (02 : _renderRealCandles, _rcConnectWS, _backfillRealCandles) ; ce
// module le fait vivre dans Marché :
//  · la PAIRE = celle de Marché (S.activePair : puces, accueil 07, fiche) ;
//  · l'INTERVALLE choisi (5m → 1j) est gardé par appareil (aura_md_iv) ; la 1re fois : celui des bots ;
//  · « BOTS » marque le pas où les bots décident pour cette paire dans ce mode (AA : ps._pas de la paire, 02 _aaPas ; EV / RE : 02 _getActiveRealTimeframe)
//    — un affichage : choisir un intervalle ne change RIEN à la décision des bots (red team S59 : la décision touche l'argent, elle garde son pas prouvé) ;
//  · la HAUTEUR = la place de l'écran du moment entre le haut du graphe et la barre du bas (recalculée à chaque rotation / redimensionnement) ;
//  · le flux Binance ne vit que Marché ouvert et visible, jamais sur la page du serveur (personne ne la regarde) ; sur un écran il ne fait que dessiner
//    (02 _rcEcranPage). Rendu : 4 images / s au plus (batterie).
// Appelé par 02 drawMobileChart (entrée dans Marché, paire choisie 08 selectPair, tic de la page 08) et par sa propre veille (2 s).
(function () {
  'use strict';
  var IVS = ['5m', '15m', '1h', '4h', '1j'];
  var CLE_IV = 'aura_md_iv';
  var md = { pret: false, pair: null, hauteur: 0, bots: null, dernier: 0 };

  function role() { try { var c = window._auraCerveau; return c && typeof c.role === 'function' ? c.role() : null; } catch (e) { return null; } }
  function page2() { return document.getElementById('page2'); }
  function actif() {
    try {
      if (!document.getElementById('mdIv') || !document.getElementById('realCandlesCanvas')) return false;
      if (typeof S === 'undefined' || !S || S.currentPage !== 2) return false;
      if (document.visibilityState === 'hidden') return false;
      if (role() === 'serveur') return false;   // la page du serveur : aucun flux pour un graphe que personne ne voit
      return true;
    } catch (e) { return false; }
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function normIv(x) { x = String(x || ''); return x === '1d' ? '1j' : x; }

  // le pas des bots pour la paire dans le mode à l'écran (affichage seul)
  function pasBots(pair) {
    try {
      if (S.tradingMode === 'sim') { var ps = S.pairStates && S.pairStates[pair]; var p = ps && ps._pas ? normIv(ps._pas) : null; return IVS.indexOf(p) >= 0 ? p : null; }
      var t = (typeof _getActiveRealTimeframe === 'function') ? normIv(_getActiveRealTimeframe()) : null;
      return IVS.indexOf(t) >= 0 ? t : null;
    } catch (e) { return null; }
  }

  // les 5 boutons : celui choisi en vert, celui des bots en pointillés « BOTS »
  function marquer() {
    var bots = pasBots(S.activePair), choisi = (typeof _realCandlesState !== 'undefined') ? _realCandlesState.selectedInterval : null;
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

  // la place de l'écran du moment : du haut du graphe (page en haut) à la barre du bas, moins les indicateurs et l'aide
  function hauteur() {
    var pg = page2(), cv = document.getElementById('realCandlesCanvas');
    if (!pg || !cv) return 0;
    var r0 = pg.getBoundingClientRect(), r1 = cv.getBoundingClientRect();
    var haut = r1.top - r0.top + pg.scrollTop;                       // position du graphe dans la page, défilement remis à zéro
    var nav = document.getElementById('nav'), navH = nav ? nav.getBoundingClientRect().height : 70;
    var outils = document.getElementById('mdTools'), oH = outils ? outils.getBoundingClientRect().height + 10 : 40;
    var aide = document.querySelector('#page2 .md-aide'), aH = (aide && aide.offsetParent !== null) ? aide.getBoundingClientRect().height + 10 : 0;
    // écran bas (téléphone couché : l'en-tête d'AURA garde sa taille, règle du 13/11) : il ne reste pas la place sous le prix ; le graphe prend
    // alors une hauteur de page visible (au-dessus de la barre du bas) : un petit défilement le montre entier, les indicateurs viennent dessous
    var bas = window.innerHeight < 500;
    var h = bas ? Math.floor(pg.clientHeight - navH - 12) : Math.floor(pg.clientHeight - haut - oH - aH - navH - 12);
    return Math.max(bas ? 150 : 200, Math.min(1400, h));
  }
  function poserHauteur(force) {
    var h = hauteur();
    if (!h) return;
    if (force || Math.abs(h - md.hauteur) >= 4) {
      md.hauteur = h;
      _realCandlesState.hauteur = h;
      var cv = document.getElementById('realCandlesCanvas'); if (cv) cv.style.height = h + 'px';
      try { _renderRealCandles(); } catch (e) {}
    }
  }

  function premierIv() {
    var v = normIv(lsGet(CLE_IV));
    if (IVS.indexOf(v) >= 0) return v;
    return pasBots(S.activePair) || '15m';
  }

  function demarrer() {
    if (md.pret) return;
    md.pret = true;
    try { if (typeof _ensureRealCandlesStruct === 'function') _ensureRealCandlesStruct(); } catch (e) {}
    try {
      if (typeof _rcLoadToggles === 'function') _rcLoadToggles();
      if (lsGet('rc_toggles_v1') === null) { _realCandlesState.showMA = true; _realCandlesState.showEMA = true; _realCandlesState.showRSI = true; }   // maquette : MA20, EMA12, RSI
      if (typeof _rcApplyTogglesVisuals === 'function') _rcApplyTogglesVisuals();
    } catch (e) {}
    _realCandlesState.selectedInterval = premierIv();
    _realCandlesState.minRenderMs = 250;
    _realCandlesState.viewMode = 'candles';
  }

  // le cœur : appelé par 02 drawMobileChart et par la veille
  function sync() {
    if (!actif()) { couper(); return; }
    demarrer();
    _realCandlesState.minRenderMs = 250;
    var pair = S.activePair;
    if (!pair || !(typeof PAIRS !== 'undefined' && PAIRS[pair])) return;
    var cv = document.getElementById('realCandlesCanvas'); if (cv && md.hauteur) cv.style.height = md.hauteur + 'px';
    poserHauteur(false);
    if (_realCandlesState.selectedPair !== pair || !_realCandlesState.ws || md.pair !== pair) {
      md.pair = pair;
      try { _selectRealCandlesPair(pair); } catch (e) {}           // flux + rattrapage des bougies (REST Binance) + dessin
    } else {
      var now = Date.now();
      if (now - md.dernier > 1000) { md.dernier = now; try { _renderRealCandles(); } catch (e) {} }
    }
    marquer();
  }
  function couper() {
    try {
      if (typeof _realCandlesState !== 'undefined' && _realCandlesState.ws && !document.getElementById('realCandlesModal')) {
        _rcDisconnectWS(); md.pair = null;
      }
    } catch (e) {}
  }

  function choisirIv(iv) {
    iv = normIv(iv);
    if (IVS.indexOf(iv) < 0) return;
    lsSet(CLE_IV, iv);
    demarrer();
    try { _selectRealCandlesInterval(iv); } catch (e) {}
    marquer();
  }

  window._mdActif = actif;
  window._mdSync = sync;
  window._mdInterval = choisirIv;
  window._mdHauteur = hauteur;
  window._mdPasBots = pasBots;

  // veille : coupe le flux hors de Marché, le relance au retour ; suit la rotation et la taille de l'écran
  setInterval(function () { try { if (actif()) sync(); else couper(); } catch (e) {} }, 2000);
  document.addEventListener('visibilitychange', function () { try { if (actif()) sync(); else couper(); } catch (e) {} });
  var tRes = null;
  function redim() { clearTimeout(tRes); tRes = setTimeout(function () { try { if (actif()) poserHauteur(true); } catch (e) {} }, 200); }
  window.addEventListener('resize', redim);
  window.addEventListener('orientationchange', redim);
})();
