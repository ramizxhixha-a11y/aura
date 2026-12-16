// ═══ [GO SÉANCES LECTURE · 16/12/2026] VERSION 20261216b · LES BOTS LISENT LA SÉANCE (Asie, Europe, US) : leur stop et leur mise suivent
// l'agitation MESURÉE de l'heure ═══
// Rams (13/12 17:54, SUIVI S38 étape 5 : « Bot Sessions … Asie / Europe / US … chevauchements, pics > 2 % ») ; 16/12, son choix à la question posée :
// « Lecture pour les bots » — les 10 bots LISENT la séance ; PAS de 11e votant, rien de directionnel dans le vote.
// Pourquoi pas un votant (dit le 16/12, S22) : la porte du 21/11 (rejeu/porte_sessions.py, PASSATION « GO SESSIONS ») — jouer le SENS à l'ouverture
// des séances PERD après frais (meilleure : New York, −0,177 % net par trade, négative chaque année). L'AGITATION, elle, est réelle.
//
// MESURE — rejeu/mesure_seances.py (règles figées AVANT les données, commit 7282884 de travail/sessions-lecture ; archives Binance 5 min des
// 11 cryptos, 2018-07 → 2026-11) : amplitude (haut − bas) / ouverture d'une bougie (la règle de la porte du 21/11), divisée par la moyenne de sa
// paire, de son pas et de son mois ; case = heure d'été de New York × samedi-dimanche × créneau UTC ; les 11 paires ensemble.
//   TABLE ci-dessous = le JUGEMENT (2018-07 → 2024-09) ; le CONTRÔLE (2024-10 → 2026-11) n'y entre jamais.
//   T1 (la mesure voit une différence) : le profil vrai s'écarte ×24 plus qu'un profil aux cases tirées au hasard.
//   T2 (stable) : corrélation jugement / contrôle, case par case : 0,85 (5 min), 0,84 (15 min), 0,82 (1 h), 0,89 (4 h), 0,94 (1 j).
//   Ouvertures (5 min, semaine) : Tokyo ×1,24 · Londres ×1,01 (hiver) / ×0,93 (été) · New York ×1,29 (le 21/11 : 1,25 / 1,01 / 1,35).
//   PREUVE, hors échantillon (contrôle) : le stop du bruit de 10f (1,4 × volCV) — l'écart entre les heures du taux de stop touché par la bougie
//   suivante (coefficient de variation entre les cases) : 5 min 0,270 → 0,183 · 15 min 0,413 → 0,246 · 1 h 0,447 → 0,257 · 4 h 0,409 → 0,222 ;
//   sur les 4 bougies suivantes : 0,115 → 0,085 · 0,176 → 0,118 · 0,200 → 0,149 · 0,196 → 0,177 ; le taux moyen ne bouge pas (5 min : 0,075 → 0,074).
//   TÉMOIN (agitation tirée d'un profil au hasard) : 0,270 → 0,270 — rien.
//   CE QUE ÇA VEUT DIRE : le stop des bots ne tombe plus dans le bruit aux heures agitées (ouvertures de Tokyo et de New York), ni trop loin aux
//   heures calmes. Le risque est égalisé entre les heures. AUCUN gain d'argent n'est prouvé par cette mesure.
//
// LECTURE — ce que les bots reçoivent à chaque décision, au pas du mode traité (18d _modeTf : EV 4 h, RE 5 min, AA le pas de la paire) :
//   agitation = profil(case de la bougie en cours) / moyenne des profils des 20 bougies d'avant (les 20 de calcStdDev, 08:1690, d'où vient volCV)
//   → 10f : volCV × agitation dans l'objectif, le stop et la perte max — donc aussi dans les entrées de la chaîne (12e, perte max d'entrée
//     notée à la décision : la même au rejeu et à l'ordre réel du RE) ;
//   → 10f : mise ÷ agitation quand l'agitation dépasse 1 (risque en $ constant) ; aux heures calmes, jamais plus que la mise des bots.
//   Le filtre de mise par la volatilité (volFilter) et la durée du cycle restent sur le volCV BRUT (sinon la séance compterait deux fois).
//   La position garde ce qu'elle a lu : pos._seance = { n: nom, a: agitation }.
// Agitation = 1 (rien ne change, au bit près) : S.bdSeances.on = 0 (sauvé, 09b1) ; AA sur bougies fabriquées (S.aaReelle = 0) ; pas inconnu.
// Heure d'été — New York : loi américaine (Energy Policy Act 2005, depuis 2007 : 2e dimanche de mars 07:00 UTC → 1er dimanche de novembre
//   06:00 UTC), jour classé à midi UTC comme la mesure ; Londres : dernier dimanche de mars → dernier dimanche d'octobre, 01:00 UTC
//   (directive 2000/84/CE, gardée au Royaume-Uni).
// Séances (heures des bourses : seulement pour le nom et les minutes depuis l'ouverture — rien ne décide avec) : Tokyo 09:00–15:30 JST
//   (00:00–06:30 UTC ; clôture 15:30 depuis le 05/11/2024), Londres 08:00–16:30 et New York 09:30–16:00, heures locales ; samedi-dimanche : week-end.
// PAS FAIT (dit à Rams) : la TENUE — les horizons sont déjà appris sur les clôtures des bots (10i, 03 _thPick) ; aucune mesure ne dit qu'une séance
//   les change. « Pics > 2 % » : non mesuré ici.
(function () {
  'use strict';
  var V = '20261216b';
  var JOUR = 86400000;
  var PAS_MS = { '5m': 300000, '15m': 900000, '1h': 3600000, '4h': 14400000, '1j': JOUR };
  var CRENEAU_MIN = { '5m': 30, '15m': 30, '1h': 60, '4h': 240, '1j': 1440 };
  // profil mesuré (1 = une bougie moyenne de ce pas) : 4 blocs dans l'ordre [hiver semaine, hiver week-end, été semaine, été week-end],
  // « été » = heure d'été de New York ; un bloc = les créneaux UTC du jour depuis 00:00 (demi-heures en 5m / 15m, heures en 1h, 4 h en 4h)
  var TABLE = {
    '5m': [ // hiver sem. | hiver w-e | été sem. | été w-e (48 créneaux chacun)
      1.24,1.08,1.07,0.97,0.97,0.91,0.9,0.87,0.91,0.83,0.84,0.84,0.86,0.84,0.89,0.85,1.01,0.96,0.99,0.98,1,0.93,0.97,0.95,1.09,1.02,1.07,1.17,1.19,1.29,1.29,1.19,1.38,1.16,1.12,1.07,1.07,1.03,1.07,1.05,1.1,1.06,1.05,1.01,0.99,0.98,1.04,0.96,
      1.21,1.1,1.08,1.02,0.98,0.88,0.88,0.81,0.84,0.81,0.88,0.84,0.84,0.83,0.89,0.86,0.98,0.94,0.98,0.9,0.99,0.92,0.92,0.88,1,0.9,0.96,1.05,1.07,1.21,1.15,1.11,1.27,1.12,1.04,0.92,0.92,0.87,0.89,0.86,0.96,0.89,0.89,0.9,0.92,0.94,0.94,0.9,
      1.23,1.1,1.07,0.99,0.96,0.89,0.91,0.84,0.89,0.83,0.85,0.85,0.9,0.9,0.93,0.9,1.01,0.92,0.93,0.93,0.97,0.93,0.95,0.94,1.09,1.15,1.12,1.29,1.3,1.23,1.24,1.16,1.33,1.15,1.12,1.04,1.09,1.03,1.05,1.01,1.09,0.98,0.98,0.93,1.03,0.95,0.99,0.94,
      1.18,1.05,1.01,0.94,0.97,0.93,0.9,0.82,0.9,0.84,0.87,0.84,0.85,0.86,0.88,0.86,0.96,0.89,0.9,0.85,0.9,0.86,0.91,0.89,0.99,1.05,0.99,1.11,1.12,1.06,1.11,1.04,1.21,1.04,1.05,0.98,1.02,0.94,0.91,0.88,0.95,0.87,0.86,0.82,0.87,0.83,0.86,0.83],
    '15m': [ // hiver sem. | hiver w-e | été sem. | été w-e (48 créneaux chacun)
      1.26,1.09,1.08,0.97,0.99,0.91,0.91,0.87,0.93,0.82,0.85,0.84,0.87,0.84,0.9,0.85,1.02,0.96,0.99,0.98,1.01,0.92,0.98,0.94,1.1,1.02,1.07,1.17,1.2,1.29,1.3,1.17,1.38,1.14,1.12,1.05,1.06,1.01,1.08,1.04,1.09,1.04,1.05,1,1.02,1,1.05,0.94,
      1.25,1.1,1.09,1.03,0.97,0.89,0.88,0.8,0.84,0.81,0.9,0.84,0.85,0.83,0.9,0.86,1,0.94,0.99,0.89,0.99,0.91,0.92,0.85,1.02,0.9,0.94,1.03,1.07,1.22,1.13,1.08,1.27,1.12,1.02,0.9,0.91,0.85,0.88,0.84,0.95,0.88,0.88,0.9,0.96,0.98,0.94,0.88,
      1.26,1.12,1.09,0.99,0.97,0.89,0.93,0.83,0.9,0.82,0.86,0.85,0.92,0.89,0.94,0.89,1.03,0.9,0.93,0.93,0.97,0.92,0.96,0.93,1.1,1.15,1.12,1.28,1.3,1.22,1.23,1.14,1.32,1.14,1.12,1.03,1.08,1.02,1.05,1,1.09,0.97,1,0.96,1.04,0.95,1.01,0.94,
      1.19,1.07,1.03,0.95,0.99,0.93,0.9,0.81,0.91,0.84,0.89,0.85,0.85,0.87,0.88,0.86,0.97,0.89,0.9,0.84,0.91,0.85,0.9,0.88,0.99,1.04,0.98,1.1,1.12,1.05,1.11,1.02,1.21,1.02,1.03,0.96,1.01,0.92,0.91,0.88,0.94,0.86,0.89,0.84,0.87,0.83,0.87,0.83],
    '1h': [ // hiver sem. | hiver w-e | été sem. | été w-e (24 créneaux chacun)
      1.19,1.03,0.96,0.9,0.87,0.85,0.85,0.87,1.01,0.99,0.96,0.95,1.06,1.14,1.23,1.24,1.25,1.07,1.03,1.06,1.06,1.04,1.03,0.98,
      1.2,1.08,0.91,0.81,0.81,0.87,0.83,0.87,0.99,0.92,0.95,0.86,0.94,0.99,1.15,1.12,1.2,0.92,0.85,0.83,0.89,0.89,1,0.89,
      1.22,1.06,0.93,0.86,0.86,0.85,0.91,0.93,0.97,0.94,0.94,0.93,1.14,1.2,1.28,1.18,1.22,1.06,1.04,1.01,1.04,1,1.01,0.97,
      1.14,1,0.96,0.83,0.88,0.87,0.84,0.87,0.93,0.86,0.86,0.87,1.02,1.02,1.09,1.05,1.1,0.98,0.96,0.87,0.89,0.88,0.83,0.83],
    '4h': [ // hiver sem. | hiver w-e | été sem. | été w-e (6 créneaux chacun)
      1.05,0.85,0.97,1.16,1.12,1.03,
      1,0.84,0.93,1.05,0.94,0.92,
      1.04,0.89,0.94,1.2,1.08,1,
      0.98,0.86,0.87,1.04,0.96,0.84],
    '1j': [ // hiver sem. | hiver w-e | été sem. | été w-e (1 créneaux chacun)
      1.03,
      0.94,
      1.03,
      0.92]
  };

  // le n-ième dimanche (n ≥ 1) du mois m (0 = janvier), ou le dernier (n = −1) : son jour du mois
  function dimanche(y, m, n) {
    if (n > 0) { var d1 = new Date(Date.UTC(y, m, 1)).getUTCDay(); return 1 + ((7 - d1) % 7) + 7 * (n - 1); }
    var der = new Date(Date.UTC(y, m + 1, 0)); return der.getUTCDate() - der.getUTCDay();
  }
  function eteNY(t) {
    var midi = Math.floor(t / JOUR) * JOUR + JOUR / 2, y = new Date(midi).getUTCFullYear();
    return midi >= Date.UTC(y, 2, dimanche(y, 2, 2), 7) && midi < Date.UTC(y, 10, dimanche(y, 10, 1), 6);
  }
  function eteLondres(t) {
    var y = new Date(t).getUTCFullYear();
    return t >= Date.UTC(y, 2, dimanche(y, 2, -1), 1) && t < Date.UTC(y, 9, dimanche(y, 9, -1), 1);
  }
  function weekEnd(t) { var d = new Date(t).getUTCDay(); return d === 0 || d === 6; }
  function profil(pas, t) {
    var tb = TABLE[pas]; if (!tb) return NaN;
    var ns = tb.length / 4, min = Math.floor((((t % JOUR) + JOUR) % JOUR) / 60000);
    return tb[((eteNY(t) ? 2 : 0) + (weekEnd(t) ? 1 : 0)) * ns + Math.floor(min / CRENEAU_MIN[pas])];
  }
  // agitation d'une décision prise pendant la bougie qui contient t, au pas donné
  function agitation(pas, t) {
    var n = PAS_MS[pas]; if (!n || !TABLE[pas] || !(t > 0)) return 1;
    var i0 = Math.floor(t / n) * n, s = 0;
    for (var k = 1; k <= 20; k++) s += profil(pas, i0 - k * n);
    var r = profil(pas, i0) / (s / 20);
    return (isFinite(r) && r > 0) ? r : 1;
  }
  function allume() { try { return !(typeof S !== 'undefined' && S && S.bdSeances && S.bdSeances.on === 0); } catch (e) { return true; } }
  // l'AA sur bougies fabriquées (S.aaReelle = 0) : leurs heures n'ont pas d'agitation de séance
  function vraiesBougies() { try { return !(typeof S !== 'undefined' && S && S.tradingMode === 'sim' && typeof _aaReelle === 'function' && !_aaReelle()); } catch (e) { return false; } }
  function pasDuMode() { try { return (typeof _modeTf === 'function') ? _modeTf() : null; } catch (e) { return null; } }
  // CE QUE LIT 10f : l'agitation de la décision en cours (mode traité, son pas, maintenant) — 1 quand la lecture est coupée
  function agitDecision(pair, t) {
    if (!allume() || !vraiesBougies()) return 1;
    var pas = pasDuMode(); if (!pas) return 1;   // pas inconnu : agitation() rend 1
    return agitation(pas, (typeof t === 'number' && t > 0) ? t : Date.now());
  }
  // mise : ÷ agitation au-dessus de 1 (risque en $ constant), jamais au-dessus de la mise des bots
  function facteurMise(ag) { return (typeof ag === 'number' && isFinite(ag) && ag > 1) ? 1 / ag : 1; }
  // la séance en cours, pour la lecture et la trace : { nom, ouv (minutes depuis l'ouverture la plus récente), agit, pas }
  function seance(pair, t) {
    t = (typeof t === 'number' && t > 0) ? t : Date.now();
    var j0 = Math.floor(t / JOUR) * JOUR, min = (t - j0) / 60000, ouv = [];
    if (!weekEnd(t)) {
      if (min >= 0 && min < 390) ouv.push(['Asie', min]);
      var lo = eteLondres(t) ? 420 : 480; if (min >= lo && min < lo + 510) ouv.push(['Europe', min - lo]);
      var ny = eteNY(t) ? 810 : 870; if (min >= ny && min < ny + 390) ouv.push(['US', min - ny]);
    }
    var nom = weekEnd(t) ? 'week-end' : !ouv.length ? 'hors séance' : ouv.map(function (o) { return o[0]; }).join(' + ');
    var der = ouv.length ? Math.min.apply(null, ouv.map(function (o) { return o[1]; })) : null;
    return { nom: nom, ouv: der === null ? null : Math.floor(der), agit: agitDecision(pair, t), pas: pasDuMode() };
  }

  if (typeof window !== 'undefined') {
    window._seanceAgit = agitDecision; window._seanceMise = facteurMise; window._seance = seance;
    window._seances = { v: V, table: TABLE, pasMs: PAS_MS, profil: profil, agitation: agitation, eteNY: eteNY, eteLondres: eteLondres, weekEnd: weekEnd };
  }
})();
