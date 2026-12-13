// ═══ [BOT FIBONACCI · 11/12/2026] VERSION 20261211h · LE BOT FIBONACCI EST RANGÉ AVEC LES BOTS : IL VOTE, IL ÉVOLUE ═══
// Rams (11/12 22:46) : « Je suis convaincu que le bot Fibonacci peut faire la différence s'il comptait aussi dans les décisions des bots, on peut
// le ranger avec les autres bots et évolutif en continu. » (SUIVI-RAMS.md S23)
// Avant (go Fibonacci, 21/11, js/18) : il LISAIT et MONTRAIT sur la fiche de la paire, sans vote — la mesure du 21/11 (rejeu/porte_fibonacci.py,
// 2018-2024, frais compris) ne lui donnait aucun avantage prouvé (33 versions, meilleure : 4 h / 55, z 1,34 pour un seuil de 2,84). DIT À RAMS.
// Maintenant : il est le 10e bot de la règle bots / disciples (12b) —
//  · un agent « Bot Fibonacci » (fib_bot_v1), rangé avec les autres bots : T$ payés et repris par la règle (plafond 1 800), rang parmi les bots,
//    trois sièges de disciples comme les autres (12 _ensureDisciples) — VIDES aujourd'hui : les 21 analystes sont 14 assis + 7 en pépinière,
//    et la pépinière ne descend pas sous 7 ; il aura un disciple dès qu'elle en comptera 8 ;
//  · il VOTE la décision commune : ses LECTURES = la règle exacte de la porte (18 _fibRead : impulsion, zone 38,2-61,8 %) à la dernière bougie
//    close de chaque unité que l'app garde en bougies réelles (5 min, 15 min, 1 h, 4 h, 1 j) et pour deux reculs (21 et 55 bougies ; 144 : l'app
//    ne garde pas assez de bougies) : 10 lectures. Chacune dit LONG, SHORT ou se tait (elle lit, le prix n'est pas dans la zone : elle retient le bot) ; une série courte,
//    trouée ou périmée n'est pas lue du tout (elle ne compte pas à ce battement) ;
//  · il ÉVOLUE EN CONTINU, sans réglage à la main : à chaque résultat final (12b _bdJuge, net après frais), chaque lecture qui avait parlé est
//    notée juste ou fausse ; dès FIT_MIN_N résultats une lecture pèse SON bilan auprès du bot (0 si elle se trompe autant qu'elle a raison) —
//    les unités et les reculs qui marchent prennent le vote, les autres s'éteignent, et se rallument si elles se remettent à avoir raison ;
//  · son POIDS dans la décision commune : au départ celui d'un bot moyen (la moyenne des poids de tous les autres bots) ; dès FIT_MIN_N résultats, son
//    propre bilan — comme tout bot de la règle.
// L'école (AA) : ses prix sont fabriqués, les bougies réelles n'y disent rien → il s'y tait. Le RE reste gardé par le seuil appris.
// Aucune requête réseau ici : les bougies sont celles que l'app tient déjà (S.realCandles). La fiche « 🌀 Bot Fibonacci » (18) ne change pas.
(function () {
  'use strict';
  var ID = 'fib_bot_v1';
  var UNITES = [['5m', 300000], ['15m', 900000], ['1h', 3600000], ['4h', 14400000], ['1j', 86400000]];   // les unités de S.realCandles (02)
  var RECULS = [21, 55];                                                                                // reculs de la porte lisibles sur les bougies gardées

  // L'agent, rangé avec les bots — posé au chargement du script (avant la restauration : 09b2 lui rend alors ses T$ sauvés), et revérifié
  function assure() {
    try {
      if (typeof S === 'undefined' || !S || !Array.isArray(S.agents)) return false;
      if (!S.agents.some(function (a) { return a && a.id === ID; })) {
        S.agents.push({ id: ID, name: 'Bot Fibonacci', emoji: '🌀', type: 'Fibonacci·Zones', source: 'Bougies réelles', score: 0.00, conf: 0.75, fitness: 350, color: 'var(--gold)',
          role: 'execution', domain: 'fibonacci', errors: 0, corrections: 0, streak: 0, lastPnl: 0, memory: [], isBot: true });
      }
      if (typeof _DISCIPLE_BOTS !== 'undefined' && Array.isArray(_DISCIPLE_BOTS) && _DISCIPLE_BOTS.indexOf(ID) === -1) _DISCIPLE_BOTS.push(ID);
      if (typeof _BOT_TASKS !== 'undefined' && _BOT_TASKS && !_BOT_TASKS[ID]) _BOT_TASKS[ID] = ['sens de l’impulsion', 'entrée dans la zone', 'tenue du retracement'];
      if (typeof window !== 'undefined') { if (!window._bdLectures || typeof window._bdLectures !== 'object') window._bdLectures = {}; if (window._bdLectures[ID] !== lectures) window._bdLectures[ID] = lectures; }
      return true;
    } catch (e) { return false; }
  }
  // Une lecture : +1 LONG, −1 SHORT, 0 elle lit et se tait (pas dans la zone), null = série illisible (courte, trouée, périmée) — pas de cache :
  // une série réécrite (comblement REST) est relue telle qu'elle est maintenant
  function lire(pair, iv, ms, N, now) {
    var arr = S.realCandles && S.realCandles[pair] && S.realCandles[pair][iv];
    if (!Array.isArray(arr) || arr.length < N) return null;
    var clos = []; for (var i = arr.length - 1; i >= 0 && clos.length < N; i--) { var k = arr[i]; if (k && typeof k.ts === 'number' && now >= k.ts + ms) clos.unshift(k); }
    if (clos.length < N) return null;
    var der = clos[clos.length - 1];
    if (now - (der.ts + ms) >= ms) return null;                                // la dernière bougie close manque : série périmée
    if (clos.some(function (x) { return x._gap; })) return null;               // un bouche-trou (coupure réseau) n'est pas une bougie
    var r = window._fibRead(clos.map(function (x) { return [x.ts, x.o, x.h, x.l, x.c]; }), N, ms);
    if (!r || !r.ok) return null;                                              // refusée par le lecteur (lacunaire, plate)
    return r.side ? (r.side > 0 ? 1 : -1) : 0;
  }
  // Les lectures du bot sur la paire, pour 12b : [[clé, sens], …] — rien dans l'école ni sans le lecteur de 18
  function lectures(pair) {
    try {
      if (typeof S === 'undefined' || !S || (S.tradingMode === 'sim' && !(typeof _aaReelle === 'function' && _aaReelle())) || typeof window._fibRead !== 'function') return null;   // [GO AA RÉELLE · 13/12/2026] l'école sur vraies bougies lit aussi
      var now = Date.now(), out = [];
      UNITES.forEach(function (u) { RECULS.forEach(function (N) { out.push([u[0] + '/' + N, lire(pair, u[0], u[1], N, now)]); }); });
      return out;
    } catch (e) { return null; }
  }
  assure();
  if (typeof window !== 'undefined') window._botFib = { id: ID, unites: UNITES, reculs: RECULS, assure: assure, lectures: lectures };
  if (typeof setInterval === 'function') setInterval(assure, 20000);
})();
