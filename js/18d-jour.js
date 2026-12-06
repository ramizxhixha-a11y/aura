// ═══ [GO JOUR · 06/12/2026] VERSION 20261206c · L'EV DÉCIDE SUR LA BOUGIE DU JOUR ET TIENT PLUSIEURS JOURS ═══
// Rams (06/12 11:31 « Go jour ») — ETAT § 4, mission 1 (argent). Constat (rejeu/mesure_jour.py, 11 paires de l'EV, bougies spot Binance du
// 06/12/2025 au 06/12/2026) : l'aller-retour (0,275 %) coûte 74 % de l'étendue d'une bougie de 15 min (0,371 %), 6 % de celle d'un jour (4,57 %).
// À 15 min, les bots paient presque une bougie de frais à chaque trade (> 5 000 décisions mesurées : ≈ −0,29 % net, ETAT § 1).
//
// 1 · ÉCHELLE DU PAS DE TEMPS (lue par 10f, 10g, 10e6, 10i, 07) : les sorties ont été réglées à 15 min (TP, SL, perte max, fermeture
//     préventive, mouvement max, grilles des règles apprises). Sur un autre pas, chaque % est multiplié par k = combien une bougie de ce pas
//     bouge de plus qu'une bougie de 15 min — MESURÉ (étendue vraie médiane, ATR) : 1 h 2,10 · 4 h 4,37 · 1 j 11,99 (la loi √t prédit 9,80 :
//     les jours tendent, +22 %) ; le coefficient de variation sur 20 bougies donne le même rapport (12,05). Le volume de bruit volCV de 10f est
//     ramené à 15 min (÷ k) avant d'entrer dans les formules, puis le résultat est remis à l'échelle (× k) : à 15 min, k = 1 → rien ne change
//     (RE, et l'EV si Rams la remet à 15 min). 5 min : non mesuré → k = 1 (comme avant). Les jalons de temps des chemins (10i) suivent la durée
//     de la bougie (T = pas / 15 min : 1 j = 96).
// 2 · MIGRATION, UNE FOIS : l'EV passe de son pas actuel à « 1j » par le réglage existant (02 setPaperRealTimeframe, qui remet son horloge à
//     zéro) ; marque S.paperRealConfig.jour = '20261206' et l'ancien pas dans S.paperRealConfig.jourAvant (sauvés avec la config). Une fois
//     marquée, plus rien n'est forcé : un pas choisi ensuite reste. Une sauvegarde d'avant ce jour (sans marque) est remigrée. Le RE ne bouge pas.
// 3 · L'historique journalier : la porte EV (10g) voit les bouche-trous (_gap) et redemande à Binance les 60 vraies bougies (02
//     _fetchAndBootstrapRealCandles) avant toute décision ; de plus, sur la bougie du jour, la bougie close sur laquelle on décide doit être
//     celle de Binance (marque _r, 10g) — un jour à moitié vu par le serveur n'est jamais pris pour un jour.
(function () {
  'use strict';
  var MARQUE = '20261206';
  // Mesuré : rejeu/mesure_jour.py (médiane des 11 paires, ATR 1 an). 15 min = la référence où les sorties ont été réglées.
  var TF_ECHELLE = { '15m': 1, '1h': 2.10, '4h': 4.37, '1j': 11.99 };
  // Durée d'une bougie en bougies de 15 min (arithmétique, pas une mesure) — seulement pour les pas mesurés ci-dessus.
  var TF_TEMPS = { '15m': 1, '1h': 4, '4h': 16, '1j': 96 };

  function tfScale(tf) { var r = TF_ECHELLE[tf || '15m']; return (typeof r === 'number' && isFinite(r) && r > 0) ? r : 1; }
  function tfTime(tf) { var t = TF_TEMPS[tf || '15m']; return (typeof t === 'number' && isFinite(t) && t > 0) ? t : 1; }
  // Pas du mode TRAITÉ (02 _getActiveRealTimeframe : EV → son pas, RE → le sien, AA → 15m) — les balayages basculent S.tradingMode.
  function modeTf() {
    try { if (typeof _getActiveRealTimeframe === 'function') return _getActiveRealTimeframe() || '15m'; } catch (e) {}
    return '15m';
  }
  function modeTfScale() { return tfScale(modeTf()); }
  // Clé du pas pour les positions, les trades et les règles apprises : un pas sans échelle mesurée (5 min…) compte comme 15 min — même
  // échelle, même clé, donc rien ne change pour lui (le RE vivant est à 5 min : ses positions restent « 15 min » pour les règles, comme avant).
  function tfKey(tf) { tf = tf || '15m'; return (tf !== '15m' && TF_ECHELLE[tf] && TF_ECHELLE[tf] !== 1) ? tf : '15m'; }
  // Pas d'une POSITION (pos._tf, posé à l'ouverture par 10f, ou au premier chemin par 10i ; absent = 15 min, comme toute position d'avant ce jour) :
  // ses sorties sont à l'échelle de la bougie sur laquelle elle a été prise, quel que soit le pas du mode ensuite.
  function posTfScale(pos) { return tfScale((pos && pos._tf) || '15m'); }
  function posTfTime(pos) { return tfTime((pos && pos._tf) || '15m'); }

  function migrer() {
    try {
      if (typeof S === 'undefined' || !S) return false;
      // [GO TÉLÉCOMMANDE · 06/12/2026] jamais sur un ÉCRAN (19-cerveau) : la migration est celle du serveur, la synchro l'apporte — sur l'écran, le réglage
      // partirait au serveur en ordre signé (19b gardes)
      try { var _c = window._auraCerveau; if (_c && typeof _c.ecran === 'function' && _c.ecran() === true) return false; } catch (e) {}
      if (!S.paperRealConfig || typeof S.paperRealConfig !== 'object') S.paperRealConfig = {};
      var cfg = S.paperRealConfig;
      if (cfg.jour === MARQUE) return false;
      var avant = S.paperRealTimeframe || '15m';
      cfg.jour = MARQUE;
      if (avant === '1j') return true;
      if (typeof setPaperRealTimeframe !== 'function') { delete cfg.jour; return false; }   // 02 pas chargé : rien (retenté dans 20 s)
      cfg.jourAvant = avant;
      setPaperRealTimeframe('1j');
      // les règles apprises de l'EV (10i : emplacements, horizon, gain, stop) sont recalculées sur le nouveau pas : celles de 15 min s'effacent
      // (sans trades du jour : emplacements au départ de la config, aucune règle de sortie) — rien n'est effacé de la mémoire des trades
      ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'].forEach(function (n) { try { if (typeof window[n] === 'function') window[n](); } catch (e) {} });
      if (S.chainLog) {
        S.chainLog.push({ icon: '📅', desc: 'Bougie du jour (Rams, 06/12) · l\'EV décide sur la bougie du jour (avant : ' + avant + ') et tient plusieurs jours · sorties à l\'échelle du jour (×' + tfScale('1j') + ', mesuré) · RE inchangé',
          hash: (typeof rndHash === 'function') ? rndHash() : Math.random().toString(36).slice(2, 8),
          time: (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
      return true;
    } catch (e) { return false; }
  }

  if (typeof window !== 'undefined') {
    window._tfScale = tfScale; window._tfTime = tfTime; window._modeTf = modeTf; window._modeTfScale = modeTfScale; window._posTfScale = posTfScale; window._posTfTime = posTfTime; window._tfKey = tfKey;
    window._jour = { marque: MARQUE, echelle: TF_ECHELLE, temps: TF_TEMPS, migrer: migrer };
  }
  if (typeof setInterval === 'function') {
    var boot = setInterval(function () { if (typeof window !== 'undefined' && window._stateReady === true) { clearInterval(boot); migrer(); } }, 500);
    setInterval(function () { if (typeof window !== 'undefined' && window._stateReady === true) migrer(); }, 20000);
  }
})();
