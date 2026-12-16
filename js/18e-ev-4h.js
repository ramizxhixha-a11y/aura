// ═══ [GO EV 4 H · 16/12/2026] VERSION 20261216a · L'EV DÉCIDE SUR LA BOUGIE DE 4 H (avant : la bougie du jour, 18d) ═══
// Rams (16/12 16:57, SUIVI S44) : « Ok, ta dernière recommandation. Passons de 4 heures pour le EV. »
// La recommandation (16/12, *app* serveur 20261214c) : la chaîne AA → EV → RE (12e) n'avance pas parce que l'EV ne pose qu'UNE décision par jour
// et par paire (0 stratégie de l'EV, ses décisions du 14 et du 15/12 encore en attente) ; une stratégie de l'EV se rejoue une position à la fois,
// tenue jusqu'à 16 bougies de son pas (12e TH_HZ) : au jour, 16 JOURS pour un seul trade rejoué. À 4 h : 6 décisions par jour et par paire, tenue
// la plus longue 64 h ; rien d'autre ne change dans la chaîne (12e lit le pas de l'EV : S.paperRealTimeframe).
// Frais : l'aller-retour de l'app (0,275 %, 18d) pèse ≈ 17 % de l'étendue d'une bougie de 4 h (0,371 % × 4,37, mesures de 18d), contre 6 % au jour
// et 74 % à 15 min. Ce n'est pas une preuve de gain : la chaîne rejoue chaque stratégie AU COÛT BITVAVO de la paire (10e6 _coutRePct) et ne
// passe au RE que ce qui y est PROUVÉ, puis vérifié sur ses décisions nouvelles (03 _thEval) — l'argent réel ne dépend pas de ce changement.
//
// 1 · MIGRATION, UNE FOIS (même chemin que 18d) : l'EV passe à « 4h » par le réglage existant (02 setPaperRealTimeframe : horloge de l'EV remise
//     à zéro → elle décide aussitôt sur la DERNIÈRE bougie de 4 h close, celle de Binance, puis à chaque clôture) ; marque S.paperRealConfig.h4 = '20261216' et l'ancien pas dans h4Avant (sauvés
//     avec la config). La marque de 18d est posée elle aussi : une sauvegarde d'avant le 06/12 ne repasse jamais par le jour. Une fois marquée,
//     plus rien n'est forcé : un pas choisi ensuite reste (panneau EV « Timeframe décisions bot », ordre signé « regler » 19b). Le RE ne bouge pas.
// 2 · Échelle des sorties au pas de 4 h : celle de 18d, MESURÉE (×4,37 ; 16 bougies de 15 min) — rien de neuf. Les règles apprises de l'EV
//     (10i : emplacements, horizon, gain, stop) sont recalculées sur le nouveau pas : sans trades de 4 h, emplacements de la config, aucune règle.
//     Rien n'est effacé : trades, clôtures et entrées de la chaîne au pas du jour restent (jugées sur leurs bougies du jour, 02 les agrège toujours).
// 3 · 10g : la bougie de 4 h close sur laquelle l'EV décide doit être CELLE DE BINANCE (marque _r), comme au jour (go jour) — sinon redemandée.
// Serveur seulement (un écran ne migre rien : la synchro 19c apporte le pas du serveur). Revenir au jour : panneau EV → 1j (ou S.paperRealTimeframe).
// Lecture : `aura_lire S paperRealTimeframe`, `aura_lire S paperRealConfig` (h4, h4Avant), journal 🕓.
(function () {
  'use strict';
  var MARQUE = '20261216', PAS = '4h', JOUR = '20261206';   // JOUR = la marque de 18d (MARQUE de js/18d-jour.js)

  function migrer() {
    try {
      if (typeof S === 'undefined' || !S) return false;
      try { var _c = window._auraCerveau; if (_c && typeof _c.ecran === 'function' && _c.ecran() === true) return false; } catch (e) {}   // jamais sur un écran
      if (!S.paperRealConfig || typeof S.paperRealConfig !== 'object') S.paperRealConfig = {};
      var cfg = S.paperRealConfig;
      if (cfg.h4 === MARQUE) return false;
      if (typeof setPaperRealTimeframe !== 'function') return false;   // 02 pas chargé : rien (retenté dans 20 s)
      var avant = S.paperRealTimeframe || '15m';
      cfg.jour = (window._jour && window._jour.marque) || JOUR;   // 18d ne reforcera jamais le jour
      cfg.h4 = MARQUE;
      if (avant === PAS) return true;
      cfg.h4Avant = avant;
      setPaperRealTimeframe(PAS);
      ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'].forEach(function (n) { try { if (typeof window[n] === 'function') window[n](); } catch (e) {} });
      if (S.chainLog) {
        var k = (typeof _tfScale === 'function') ? _tfScale(PAS) : 4.37;
        S.chainLog.push({ icon: '🕓', desc: 'Bougie de 4 h (Rams, 16/12) · l\'EV décide sur la bougie de 4 h (avant : ' + avant + ') · 6 décisions par jour et par paire pour la chaîne · sorties à l\'échelle de 4 h (×' + k + ', mesuré) · RE inchangé',
          hash: (typeof rndHash === 'function') ? rndHash() : Math.random().toString(36).slice(2, 8),
          time: (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
      return true;
    } catch (e) { return false; }
  }

  if (typeof window !== 'undefined') window._ev4h = { marque: MARQUE, pas: PAS, migrer: migrer };
  if (typeof setInterval === 'function') {
    var boot = setInterval(function () { if (typeof window !== 'undefined' && window._stateReady === true) { clearInterval(boot); migrer(); } }, 500);
    setInterval(function () { if (typeof window !== 'undefined' && window._stateReady === true) migrer(); }, 20000);
  }
})();
