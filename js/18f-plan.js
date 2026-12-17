// ═══ [GO PLAN · 17/12/2026] VERSION 20261217a · LES BOTS EN EV AU PAS DU JOUR, EUR/USDT RETIRÉE (Rams 17/12 02:11 « Ok go plan ») ═══
// Le plan (proposé le 17/12, accepté par « go plan ») : l'argent réel suit le Bot Tendance (js/15 → 19e → serveur/reel.js) ; les bots « continuent en EV,
// sur un terrain où ils ont une chance : décision au jour » ; « EUR/USDT : retirée, elle perd à coup sûr ».
//   • EV au pas du jour : go recherche 1 h / 4 h (17/12, rejeu/preuve_pas.js) — à 4 h la décision des bots perd après frais Bitvavo (net −0,27 à −0,35 %/trade) ;
//     au jour, sur BTC / ETH / SOL / XRP, c'est là qu'ils sont le plus près de leur porte (z 2,56 pour 3,18, RAPPORT-PAIRES-20261217). Remplace S44 (« Passons
//     de 4 heures pour le EV », 16/12) : dit à Rams (S22).
//   • EUR/USDT : une monnaie stable contre une autre, aller-retour 0,21 % ; la décision y perd à tous les pas et horizons (z −15 à −39, RAPPORT-PAIRES).
//     Retirée de l'EV et du RE (paires actives) ; l'AA (l'école) la garde. Rien n'est effacé : une position déjà ouverte reste et se ferme comme avant.
// MIGRATION, UNE FOIS (même chemin que 18d / 18e) : marque S.paperRealConfig.plan = '20261217' (+ planAvant : le pas et les paires d'avant) ; puis, dès que la
// poche tendance existe, S.tendance.plan = 1 (marque planT) : js/15 devient le Bot Tendance du RE, 19e le remet à l'exécuteur. Une fois
// marquée, plus rien n'est forcé : ton choix ensuite reste (panneau EV « Timeframe décisions bot », paires actives des réglages). Serveur seulement.
// Lecture : `aura_lire S paperRealTimeframe`, `aura_lire S paperRealConfig` (plan, planAvant), journal 🗺.
(function () {
  'use strict';
  var MARQUE = '20261217', PAS = '1j', RETIREE = 'EUR/USDT';

  function migrer() {
    try {
      if (typeof S === 'undefined' || !S) return false;
      try { var _c = window._auraCerveau; if (_c && typeof _c.ecran === 'function' && _c.ecran() === true) return false; } catch (e) {}   // jamais sur un écran
      if (!S.paperRealConfig || typeof S.paperRealConfig !== 'object') S.paperRealConfig = {};
      var cfg = S.paperRealConfig;
      // 2 · [une fois] la poche tendance devient le Bot Tendance du RE (js/15 : S.tendance.plan = 1) — dès que la poche existe ; S.tendance.plan = 0 la rend
      //     à ce qu'elle était (paires de l'EV, 1 / n) et n'est jamais reforcé
      if (cfg.plan === MARQUE) {
        if (cfg.planT !== MARQUE && S.tendance && typeof S.tendance === 'object' && S.tendance.v === 1) {
          cfg.planT = MARQUE; if (S.tendance.plan !== 0 && S.tendance.plan !== 1) S.tendance.plan = 1;
          if (S.chainLog) { S.chainLog.push({ icon: '📈', desc: 'Go plan · la poche tendance devient le BOT TENDANCE du RE : BTC, ETH, SOL, XRP, part au risque (1 / σ28) — elle reste son jumeau de contrôle', hash: (typeof rndHash === 'function') ? rndHash() : Math.random().toString(36).slice(2, 8), time: (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); }
          return true;
        }
        return false;
      }
      if (typeof setPaperRealTimeframe !== 'function') return false;   // 02 pas chargé : retenté dans 20 s
      var avant = S.paperRealTimeframe || '15m';
      var ev = !!(S.paperRealActivePairs && S.paperRealActivePairs[RETIREE]), re = !!(S.realActivePairs && S.realActivePairs[RETIREE]);
      cfg.planAvant = { pas: avant, evEUR: ev, reEUR: re };
      cfg.plan = MARQUE;
      if (S.paperRealActivePairs && typeof S.paperRealActivePairs === 'object' && ev) S.paperRealActivePairs[RETIREE] = false;
      if (S.realActivePairs && typeof S.realActivePairs === 'object' && re) S.realActivePairs[RETIREE] = false;
      if (avant !== PAS) {
        setPaperRealTimeframe(PAS);
        ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'].forEach(function (n) { try { if (typeof window[n] === 'function') window[n](); } catch (e) {} });
      }
      if (S.chainLog) {
        S.chainLog.push({ icon: '🗺', desc: 'Go plan (Rams, 17/12) · les bots de l\'EV décident au JOUR (avant : ' + avant + ') · EUR/USDT retirée de l\'EV et du RE (elle perd à coup sûr) · l\'argent réel suit le Bot Tendance',
          hash: (typeof rndHash === 'function') ? rndHash() : Math.random().toString(36).slice(2, 8),
          time: (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
      return true;
    } catch (e) { return false; }
  }

  if (typeof window !== 'undefined') window._plan = { marque: MARQUE, pas: PAS, retiree: RETIREE, migrer: migrer };
  if (typeof setInterval === 'function') {
    var boot = setInterval(function () { if (typeof window !== 'undefined' && window._stateReady === true) { clearInterval(boot); migrer(); } }, 500);
    setInterval(function () { if (typeof window !== 'undefined' && window._stateReady === true) migrer(); }, 20000);
  }
})();
