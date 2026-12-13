// ═══ [GO ORGANISATION · ÉTAPE 2 · 13/12/2026] VERSION 20261213k · LA STRATÉGIE = UN OBJET, ENREGISTRÉ PAR MODE, GARDÉ PAR LE VOTE DES BOTS ═══
// Rams (13/12 17:54 et 18:13, SUIVI S38) : « AA donne ses meilleures stratégies votées, EV les compare et garde les plus pertinentes, RE compare avec
// sa stratégie votée et celles de l'AA et de l'EV, décide, tient le cycle choisi jusqu'au bout (sauf perte max), retient l'erreur ou la raison » ;
// « une organisation complète, coordonnée et évolutive ». Étape 2 du plan (REPRISE-ORGANISATION.md) : la stratégie devient un OBJET.
//
// UNE STRATÉGIE = mode · paire · pas · sens.
//   · pas = la bougie sur laquelle les bots ont décidé (AA : le pas de SA paire, 02 _aaPas ; EV, RE : le pas du mode) — lu À LA DÉCISION ;
//   · sens = l'ENTRÉE, la décision commune des bots (12b decide : C > 0 LONG, C < 0 SHORT). Un trade pris hors de leur décision (repli sur la
//     décision d'avant, sens retourné ailleurs, ouverture à la main) n'entre dans aucune stratégie.
// Elle porte ce que ses trades ont vécu :
//   · n, g (gagnants), net = somme des nets APRÈS FRAIS (ceux que 12b juge calcule : 10e6 _coutPairePct ; RE : le net réel des ventes Bitvavo), net2 ;
//   · dur = durée tenue, en bougies de SON pas ((fermeture − ouverture) ÷ durée d'une bougie : arithmétique) ;
//   · cap = perte max, celle du garde-fou 10f _lossCapSweep à l'ouverture : min(3k, max(1,5k, 2 × stop prévu)), k = échelle du pas (18d) — même formule ;
//   · c = conviction d'entrée |C| des bots ;
//   · b = pour chaque bot, les trades de la stratégie qu'il a SOUTENUS (son vote dans le sens du trade) : [nombre, net après frais, son poids W dans
//     la décision commune au dernier d'entre eux (12b voteBot)].
// LES BOTS VOTENT POUR LA GARDER : chaque bot qui en a soutenu au moins FIT_MIN_N trades (03 : 5, le seuil de tout bilan du système) vote GARDER si
// leur net après frais est positif, ÉCARTER s'il est négatif ; pesé par son poids dans la décision commune (seuls les bots qui pèsent votent, comme
// dans 12b decide). Vote > 0 : « gardée » ; < 0 : « écartée » ; aucun bot n'a assez soutenu : « à l'étude ». Un changement de statut est dit (🧭).
// RIEN NE DÉCIDE ENCORE AVEC CE REGISTRE : cette étape enregistre et fait voter ; les portes AA → EV → RE (étape 3) et le choix du RE (étape 4) le
// liront. Aucun chiffre neuf : FIT_MIN_N (03), la formule de la perte max (10f), la durée des bougies.
// Registre : S.bdStrat = { v: 1, on: 1, depuis, m: { sim: {clé: stratégie}, paperReal: {…}, real: {…} } } (sauvé : 09b1 / 09b2). Un écran n'écrit
// rien (12b ne juge que sur le serveur). Débrancher (réversible) : S.bdStrat.on = 0 — plus rien n'est noté, le registre est gardé.
// Branchement : 12b _bdPhoto (le pas et le poids de chaque bot sont ajoutés à la photo de la décision) et 12b _bdJuge (le résultat jugé est
// rangé dans sa stratégie) sont ENVELOPPÉS ici — 12b n'est pas retouché ; 10f pose np._slPct0 (le stop prévu à l'ouverture, en %).
(function () {
  'use strict';
  var MODES = ['sim', 'paperReal', 'real'];
  var NOM_MODE = { sim: 'AA', paperReal: 'EV', real: 'RE' };
  var TF_MS = { '1m': 60000, '3m': 180000, '5m': 300000, '15m': 900000, '30m': 1800000, '1h': 3600000, '2h': 7200000, '4h': 14400000, '1j': 86400000, '1d': 86400000 };
  var LAB = { '1m': '1 min', '5m': '5 min', '15m': '15 min', '30m': '30 min', '1h': '1 h', '4h': '4 h', '1j': '24 h', '1d': '24 h' };
  var STATUTS = { 'gardée': 1, 'étude': 0, 'écartée': -1 };

  function num(x) { x = Number(x); return isFinite(x) ? x : 0; }
  function r3(x) { return Math.round(num(x) * 1000) / 1000; }
  function minN() { return (typeof FIT_MIN_N !== 'undefined') ? FIT_MIN_N : 5; }
  function fenetre() { try { if (typeof _fitWindow === 'function') return _fitWindow() || 60; } catch (e) {} return 60; }   // la fenêtre des bilans (12b, 10i)
  function ecran() { try { var c = window._auraCerveau; return !!(c && typeof c.ecran === 'function' && c.ecran() === true); } catch (e) { return false; } }
  function registre() {
    if (typeof S === 'undefined' || !S) return null;
    var R = S.bdStrat;
    if (!R || typeof R !== 'object' || R.v !== 1) R = S.bdStrat = { v: 1, on: 1, depuis: Date.now(), m: {} };
    if (!R.m || typeof R.m !== 'object') R.m = {};
    MODES.forEach(function (m) { if (!R.m[m] || typeof R.m[m] !== 'object') R.m[m] = {}; });
    return R;
  }
  function actif() { var R = (typeof S !== 'undefined' && S) ? S.bdStrat : null; return !(R && R.on === 0); }
  function pasDecision() { try { if (typeof _getActiveRealTimeframe === 'function') return _getActiveRealTimeframe() || null; } catch (e) {} return null; }
  function pasMode(mode) { if (mode === 'paperReal') return S.paperRealTimeframe || '15m'; if (mode === 'real') return S.realTimeframe || '15m'; return null; }
  function cle(pair, pas, sens) { return pair + '|' + pas + '|' + sens; }
  function lab(pas) { return LAB[pas] || String(pas); }
  function journal(icon, desc, mode) {
    try {
      if (!S.chainLog) return;
      S.chainLog.push({ icon: icon, desc: desc, hash: (typeof rndHash === 'function') ? rndHash() : Math.random().toString(36).slice(2, 8), time: (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString(), m: mode });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    } catch (e) {}
  }

  // Photo de la décision (09c, à l'ouverture) : + le pas sur lequel les bots ont décidé et le poids de chaque bot à ce battement
  function enrichit(P, pair) {
    try {
      if (!P || typeof P !== 'object' || !actif()) return P;
      var pas = pasDecision(); if (pas) P.pas = pas;
      var ps = S.pairStates && S.pairStates[pair], d = ps && ps._bd;
      if (d && d.bots && P.b) Object.keys(P.b).forEach(function (b) { var r = d.bots[b]; if (r && P.b[b]) P.b[b].W = r3(Math.max(0, num(r.W))); });
    } catch (e) {}
    return P;
  }

  // Perte max de la position à l'ouverture : la formule du garde-fou 10f _lossCapSweep, sur le stop prévu à l'ouverture (np._slPct0, 10f)
  function perteMax(pos) {
    var sl = num(pos && pos._slPct0);
    if (!(sl > 0)) { var e = num(pos && pos.entryPrice), lv = num(pos && pos.sl); if (pos && !pos._beAt && e > 0 && lv > 0) sl = Math.abs(e - lv) / e * 100; }   // position d'avant cette étape : son stop, s'il n'a pas été remonté au breakeven
    if (!(sl > 0)) return null;
    var k = 1; try { if (typeof _posTfScale === 'function') k = num(_posTfScale(pos)) || 1; } catch (e) {}
    return r3(Math.min(3 * k, Math.max(1.5 * k, 2 * sl)));
  }

  // LE VOTE DES BOTS pour garder la stratégie
  function vote(s) {
    var nu = 0, den = 0, nv = 0, mn = minN();
    Object.keys(s.b || {}).forEach(function (b) {
      var x = s.b[b];
      if (!Array.isArray(x) || num(x[0]) < mn || !(num(x[2]) > 0) || !num(x[1])) return;   // pas assez soutenue par lui, ou il ne pèse pas : il ne vote pas
      den += num(x[2]); nu += num(x[2]) * (num(x[1]) > 0 ? 1 : -1); nv++;
    });
    s.V = den > 0 ? r3(nu / den) : 0; s.nv = nv;
    s.st = (nv === 0 || s.V === 0) ? 'étude' : (s.V > 0 ? 'gardée' : 'écartée');
    return s.st;
  }

  // ═══ [GO ORGANISATION · ÉTAPE 3 · 13/12/2026] LES PORTES ═══ Rams (13/12, S38) : « AA donne ses meilleures stratégies votées, EV les compare et garde
  // les plus pertinentes, RE compare avec sa stratégie votée et celles de l'AA et de l'EV, décide ». Plan : « AA → EV (gagnante après frais, Wilson) ;
  // EV compare avec ses meilleures ; EV → RE sur des trades NOUVEAUX ».
  // PROUVÉE = la loi de preuve du système (03 _fitProven : note prouvée, mise des bots, seuil appris) sur les nets APRÈS FRAIS de la stratégie :
  //   E = Σ net / Σ |net| (chaque trade pèse sa taille), p = (E + 1) / 2, effectif de Kish (Σ|net|)² / Σ net², borne basse de Wilson à 95 % > 50 %,
  //   au moins FIT_MIN_N trades (03). Aucun chiffre neuf.
  //   · PORTE 1 (AA / EV → proposée) : la stratégie est GARDÉE par le vote des bots ET PROUVÉE → « proposée » (date) ; ses trades suivants sont
  //     comptés à part (ap) : ce sont les trades NOUVEAUX. Elle perd sa preuve ou le vote des bots → retirée (dit), ses trades nouveaux repartent de 0.
  //   · PORTE 2 (proposée → prête pour le RE) : PROUVÉE aussi sur ses seuls trades NOUVEAUX (hors de l'échantillon qui l'a proposée) → « prête pour le RE ».
  //   · EV COMPARE : chaque stratégie de l'AA porte la meilleure de l'EV sur la même paire et le même sens (net moyen après frais) — liste(), comparer().
  // RIEN NE DÉCIDE ENCORE AVEC : le RE choisira parmi les « prêtes pour le RE » à l'étape 4 (son pas, sa stratégie, la durée tenue, la perte max).
  function prouvee(n, abs, net, net2) {
    n = num(n); abs = num(abs); net = num(net); net2 = num(net2);
    if (n < minN() || !(abs > 0) || !(net > 0)) return false;
    try { if (typeof _fitProven === 'function') return _fitProven(abs, net, net2, n) > 0; } catch (e) {}
    var E = net / abs, k = net2 > 0 ? (abs * abs) / net2 : n, z = 1.96, p = (E + 1) / 2;   // même formule que 03 _fitProven (si 03 n'est pas chargé : bancs)
    if (!(k > 0)) return false;
    var lo = (p + z * z / (2 * k) - z * Math.sqrt(Math.max(0, p * (1 - p) / k + z * z / (4 * k * k)))) / (1 + z * z / k);
    return lo > 0.5;
  }
  function portes(s, k, mode, now) {
    if (mode === 'real') return;                                     // les stratégies du RE sont ce qu'il fait (étape 4), pas des candidates
    var ok = s.st === 'gardée' && prouvee(s.n, s.abs, s.net, s.net2), pfx = 'Stratégie ' + NOM_MODE[mode] + ' · ' + s.pair + ' ' + lab(s.pas) + ' ' + String(s.sens).toUpperCase();
    if (ok && !s.prop) { s.prop = now; s.ap = { n: 0, abs: 0, net: 0, net2: 0 }; s.pret = 0; journal('🎓', pfx + ' · PROPOSÉE (gardée par les bots, gagnante après frais prouvée : ' + s.n + ' trades) · ses trades nouveaux la confirmeront pour le RE', mode); return; }
    if (!ok && s.prop) { journal('↩️', pfx + ' · retirée (' + (s.st !== 'gardée' ? 'plus gardée par les bots' : 'plus prouvée après frais') + ')', mode); delete s.prop; delete s.ap; s.pret = 0; return; }
    if (s.prop && s.ap) {
      var pr = prouvee(s.ap.n, s.ap.abs, s.ap.net, s.ap.net2) ? 1 : 0;
      if (pr !== (s.pret || 0)) { s.pret = pr; journal(pr ? '🎯' : '↩️', pfx + (pr ? ' · PRÊTE POUR LE RE (prouvée aussi sur ' + s.ap.n + ' trades nouveaux)' : ' · plus prête pour le RE (ses trades nouveaux ne la prouvent plus)'), mode); }
    }
  }
  // EV COMPARE : la meilleure stratégie de l'EV (net moyen après frais) sur la même paire et le même sens qu'une stratégie de l'AA
  function meilleureEV(pair, sens) {
    var R = (typeof S !== 'undefined' && S) ? S.bdStrat : null, M = R && R.m && R.m.paperReal, best = null;
    if (!M) return null;
    Object.keys(M).forEach(function (k) { var x = M[k]; if (!x || x.pair !== pair || x.sens !== sens || !(num(x.n) > 0)) return; var nm = num(x.net) / num(x.n); if (!best || nm > best.netMoyen) best = { cle: k, pas: x.pas, n: num(x.n), netMoyen: r3(nm), statut: x.st || 'étude' }; });
    return best;
  }
  // ═══ [GO ORGANISATION · ÉTAPE 4 · 13/12/2026] LE RE CHOISIT ═══ Rams (S38) : « RE compare avec sa stratégie votée et celles de l'AA et de l'EV, décide,
  // tient le cycle choisi jusqu'au bout (sauf perte max), retient l'erreur ou la raison ».
  // pourRE(pair, sens) : parmi les stratégies de l'AA et de l'EV « prêtes pour le RE » (étape 3), celles qui restent PROUVÉES AU COÛT BITVAVO de la paire
  // (10e6 _coutRePct : la garde de l'argent réel, CLAUDE.md 10) — sur leurs derniers trades ET sur leurs trades nouveaux — et que le RE n'a pas déjà vues
  // perdre (≥ FIT_MIN_N trades du RE sur elles, net ≤ 0 : l'erreur retenue). La meilleure (net moyen au coût Bitvavo) est rendue, avec son pas, sa durée
  // tenue (bougies), sa perte max et la plus basse conviction des bots parmi les trades de la preuve. Pas de marché Bitvavo : aucune.
  // [relecture séparée] LA PREUVE PORTE SUR CE QUE LE RE JOUE : chaque trade de la stratégie (entrée t0 au prix px) est REJOUÉ sur les vraies bougies closes de
  // son pas (S.realCandles) avec la politique du RE — tenue H bougies (durée moyenne de la stratégie), sortie à la clôture de la bougie de sortie, sauf perte
  // max touchée avant (−perte max) : la règle de 03 _thWalk. Bougie d'entrée : son extrême contraire compte entier (prudent : argent réel). Le rejeu est
  // fait dès que la bougie de sortie est close (à chaque trade noté de la paire, et ici) puis gardé sur le trade : x[5] = rendement à la sortie, x[6] = pire
  // excursion contraire jusqu'à la sortie incluse, x[7] = H → résultat = (pire ≥ perte max ? −perte max : rendement), juste pour TOUTE perte max ; il
  // survit aux bougies qui sortent de la série. H change (la durée moyenne passe un ,5) : rejoué si les bougies sont là, sinon le trade ne compte plus
  // (relecture séparée : jamais une preuve faite à une autre durée). Chemin troué ou bougie manquante : pas jugé (false).
  function coutRE(pair) { try { if (typeof _coutRePct === 'function') { var c = _coutRePct(pair); return (c === null || c === undefined) ? null : num(c); } } catch (e) {} return null; }
  function prouveeListe(L) { var n = 0, net = 0, abs = 0, net2 = 0; (L || []).forEach(function (v) { v = num(v); n++; net += v; abs += Math.abs(v); net2 += v * v; }); return prouvee(n, abs, net, net2); }
  function politique(s) {
    var d = num(s.nd) ? num(s.dur) / num(s.nd) : 0, cap = num(s.nc) ? num(s.cap) / num(s.nc) : 0;
    return (d > 0 && cap > 0 && TF_MS[s.pas]) ? { H: Math.max(1, Math.round(d)), duree: r3(d), cap: r3(cap) } : null;
  }
  // → { r: rendement à la clôture de la bougie de sortie (%), w: pire excursion contraire de l'entrée à la sortie incluse (%) } ; null = pas encore ; false = jamais
  function rejoue(s, x, H, now) {
    var t0 = num(x[2]), px = num(x[3]), f = TF_MS[s.pas];
    if (!(t0 > 0 && px > 0 && f > 0 && H >= 1)) return false;                             // trade sans entrée connue : jamais rejoué
    var arr = (S.realCandles && S.realCandles[s.pair] && S.realCandles[s.pair][s.pas]) || [];
    var s0 = Math.floor(t0 / f) * f, xe = Math.floor((t0 + H * f) / f) * f, d = s.sens === 'short' ? -1 : 1, i, prev = null, w = 0;
    var vieux = now > xe + 4 * f;                                                         // sortie passée depuis 4 bougies : ce qui manque ne viendra plus
    for (i = 0; i < arr.length - 1; i++) { if (arr[i] && num(arr[i].ts) >= s0) break; }
    if (i >= arr.length - 1 || num(arr[i].ts) !== s0) return (vieux || (arr.length > 1 && num(arr[0].ts) > s0)) ? false : null;   // bougie d'entrée sortie de la série / pas encore close
    for (var j = i; j < arr.length - 1; j++) {                                            // la dernière bougie est en cours : jamais lue
      var b = arr[j];
      if (!b || b._gap || (prev !== null && num(b.ts) !== prev + f) || !(num(b.l) > 0)) return vieux ? false : null;   // troué / bougie manquante : chemin inconnu
      var adv = d > 0 ? (px - num(b.l)) / px * 100 : (num(b.h) - px) / px * 100;
      if (adv > w) w = adv;                                                               // bougie d'entrée comprise, entière (prudent)
      if (num(b.ts) === xe) return num(b.c) > 0 ? { r: r3(d * (num(b.c) - px) / px * 100), w: r3(w) } : false;
      prev = num(b.ts);
    }
    return vieux ? false : null;                                                          // bougie de sortie pas encore close
  }
  function juge(pair, now) {   // rejoue, à la durée courante, les trades de toutes les stratégies AA / EV de la paire qui ne le sont pas encore
    if (ecran()) return;
    var R = (typeof S !== 'undefined' && S) ? S.bdStrat : null; if (!R || !R.m) return;
    ['sim', 'paperReal'].forEach(function (mode) {
      var M = R.m[mode] || {};
      Object.keys(M).forEach(function (k) {
        var s = M[k]; if (!s || s.pair !== pair || !Array.isArray(s.br)) return;
        var pol = politique(s); if (!pol) return;
        s.br.forEach(function (x) {
          if (!Array.isArray(x) || (x[7] === pol.H && (typeof x[5] === 'number' || x[5] === false))) return;   // déjà jugé à cette durée
          var v = rejoue(s, x, pol.H, now); if (v === null) return;
          if (v === false) { x[5] = false; x[6] = null; } else { x[5] = v.r; x[6] = v.w; }
          x[7] = pol.H;
        });
      });
    });
  }
  function netsRE(s, c, depuis, pol) {
    var out = [];
    (Array.isArray(s.br) ? s.br : []).forEach(function (x) {
      if (!Array.isArray(x) || (depuis && !(num(x[0]) > depuis))) return;               // trades NOUVEAUX : fermés APRÈS la proposition (celui qui a proposé n'en est pas)
      if (x[7] !== pol.H || typeof x[5] !== 'number') return;                            // pas (encore) rejoué À CETTE DURÉE
      out.push({ v: (num(x[6]) >= pol.cap ? -pol.cap : x[5]) - c, C: num(x[4]) });      // perte max touchée avant la sortie : −perte max
    });
    return out;
  }
  function pourRE(pair, sens) {
    var R = (typeof S !== 'undefined' && S) ? S.bdStrat : null, best = null, c = coutRE(pair), now = Date.now();
    if (!R || !R.m || c === null || !actif()) return null;
    try { juge(pair, now); } catch (e) {}
    ['sim', 'paperReal'].forEach(function (mode) {
      var M = R.m[mode] || {};
      Object.keys(M).forEach(function (k) {
        var s = M[k]; if (!s || s.pair !== pair || !s.pret || !s.prop || (sens && s.sens !== sens)) return;
        if (s.re && num(s.re.n) >= minN() && !(num(s.re.net) > 0)) return;                 // le RE l'a jouée et a perdu : l'erreur est retenue
        var pol = politique(s); if (!pol) return;                                           // durée ou perte max inconnue : le RE ne joue pas à l'aveugle
        var L = netsRE(s, c, 0, pol), Ln = netsRE(s, c, s.prop, pol), v = function (A) { return A.map(function (y) { return y.v; }); };
        if (!prouveeListe(v(L)) || !prouveeListe(v(Ln))) return;                            // pas prouvée au coût Bitvavo, sur ce que le RE jouerait (ou sur ses trades nouveaux)
        var nm = L.reduce(function (a, y) { return a + y.v; }, 0) / L.length;
        var cs = L.map(function (y) { return y.C; }).filter(function (q) { return q > 0; }), cMin = cs.length ? r3(Math.min.apply(null, cs)) : 0;
        if (!best || nm > best.netRE) best = { src: mode + ':' + k, mode: mode, cle: k, pair: s.pair, pas: s.pas, sens: s.sens, netRE: r3(nm), n: L.length, nouveaux: Ln.length,
          duree: pol.H, perteMax: pol.cap, cMin: cMin, cout: c, dureeMs: pol.H * TF_MS[s.pas] };
      });
    });
    return best;
  }
  // Le RE retient : chaque résultat d'un trade du RE pris sur une stratégie choisie est rangé sur CETTE stratégie (s.re : n, net au réel) et dit.
  function retient(pos, net) {
    try {
      var src = String(pos._strat || ''), i = src.indexOf(':'), mode = src.slice(0, i), k = src.slice(i + 1), M = S.bdStrat && S.bdStrat.m && S.bdStrat.m[mode], s = M && M[k];
      if (!s) return;
      if (!s.re || typeof s.re !== 'object') s.re = { n: 0, net: 0 };
      s.re.n = num(s.re.n) + 1; s.re.net = num(s.re.net) + net; s.re.t = Date.now();
      var why = pos._ruleExit && pos._ruleExit.kind, lib = why === 'horizon_appris' ? 'tenue jusqu\'au bout' : (pos._thX && Date.now() < num(pos._thX)) ? 'avant le terme : perte max ou sortie forcée' : (why || 'clôture');
      journal(net > 0 ? '📗' : '📕', 'RE · stratégie ' + NOM_MODE[mode] + ' ' + s.pair + ' ' + lab(s.pas) + ' ' + String(s.sens).toUpperCase() + ' · ' + (net >= 0 ? '+' : '−') + Math.abs(net).toFixed(2)
        + ' % net réel (' + lib + ') · le RE l\'a jouée ' + s.re.n + ' fois, ' + (s.re.net >= 0 ? '+' : '−') + Math.abs(s.re.net).toFixed(2) + ' % au total'
        + (s.re.n >= minN() && !(s.re.net > 0) ? ' — erreur retenue : le RE ne la choisit plus' : ''), 'real');
    } catch (e) {}
  }
  function resume(s, k, mode) {
    var n = num(s.n);
    return { cle: k, mode: mode, pair: s.pair, pas: s.pas, sens: s.sens, n: n, gagnants: num(s.g), net: r3(s.net), netMoyen: n ? r3(num(s.net) / n) : null,
      duree: num(s.nd) ? r3(num(s.dur) / num(s.nd)) : null, perteMax: num(s.nc) ? r3(num(s.cap) / num(s.nc)) : null, conviction: n ? r3(num(s.c) / n) : null,
      vote: num(s.V), bots: num(s.nv), statut: s.st || 'étude', depuis: s.t0, dernier: s.t,
      prouvee: prouvee(s.n, s.abs, s.net, s.net2), proposee: s.prop || null, nouveaux: s.ap ? num(s.ap.n) : 0, pretePourRE: !!s.pret,
      ev: mode === 'sim' ? meilleureEV(s.pair, s.sens) : undefined };
  }

  // LE RÉSULTAT JUGÉ (12b juge, au net après frais) rangé dans sa stratégie
  function note(pos, R, brut) {
    try {
      if (!actif() || !R || !pos || ecran() || typeof S === 'undefined' || !S) return null;
      var P = pos._bd; if (!P || !P.b || !P.d) return null;                // pas de photo, ou repli (la décision d'avant était en service) : pas une entrée des bots
      var mode = S.tradingMode; if (MODES.indexOf(mode) < 0) return null;
      var sd = pos.side === 'long' ? 1 : pos.side === 'short' ? -1 : 0;
      if (!sd || P.d !== sd) return null;                                  // pris contre leur décision : pas leur stratégie
      var pas = P.pas || (mode === 'sim' ? (pos._tf || null) : pasMode(mode));
      if (!pas) return null;
      var net = num(R.net), now = Date.now();
      var Rg = registre(), M = Rg.m[mode], k = cle(pos.pair, pas, pos.side);
      var s = M[k] || (M[k] = { pair: pos.pair, pas: pas, sens: pos.side, n: 0, g: 0, net: 0, net2: 0, dur: 0, nd: 0, cap: 0, nc: 0, c: 0, t0: now, b: {}, V: 0, nv: 0, st: 'étude' });
      s.n = num(s.n) + 1; if (net > 0) s.g = num(s.g) + 1;
      // sommes BRUTES (relecture séparée : arrondies à chaque ajout, Σ net² des petits nets faussait l'effectif de Kish → « prouvée » à tort) ; arrondi à la lecture
      s.net = num(s.net) + net; s.net2 = num(s.net2) + net * net; s.abs = num(s.abs) + Math.abs(net); s.c = r3(num(s.c) + Math.abs(num(P.C))); s.t = now;
      if (mode !== 'real' && isFinite(Number(brut))) { if (!Array.isArray(s.br)) s.br = []; s.br.push([now, r3(brut), num(pos.openedAt), num(pos.entryPrice), r3(Math.abs(num(P.C)))]); var fw = fenetre(); if (s.br.length > fw) s.br.splice(0, s.br.length - fw); }   // [ÉTAPE 4] le brut de chaque trade : le RE le rejuge au coût Bitvavo
      if (mode === 'real' && pos._strat) retient(pos, net);   // [ÉTAPE 4] le RE retient l'erreur ou la raison sur la stratégie qu'il a choisie
      if (s.prop && s.ap) { s.ap.n = num(s.ap.n) + 1; s.ap.net = num(s.ap.net) + net; s.ap.net2 = num(s.ap.net2) + net * net; s.ap.abs = num(s.ap.abs) + Math.abs(net); }   // [ÉTAPE 3] un trade NOUVEAU (après la proposition)
      var t0 = num(pos.openedAt), ms = TF_MS[pas];
      if (t0 > 0 && ms > 0 && now >= t0) { s.dur = r3(num(s.dur) + (now - t0) / ms); s.nd = num(s.nd) + 1; }
      var cap = perteMax(pos); if (cap !== null) { s.cap = r3(num(s.cap) + cap); s.nc = num(s.nc) + 1; }
      if (!s.b || typeof s.b !== 'object') s.b = {};
      Object.keys(P.b).forEach(function (b) {
        var pb = P.b[b]; if (!pb || pb.o !== sd) return;                   // il a soutenu CE trade (vote dans son sens)
        var x = Array.isArray(s.b[b]) ? s.b[b] : (s.b[b] = [0, 0, 0]);
        x[0] = num(x[0]) + 1; x[1] = r3(num(x[1]) + net); if (pb.W !== undefined) x[2] = r3(Math.max(0, num(pb.W)));
      });
      var avant = s.st || 'étude'; vote(s);
      if (s.st !== avant) {
        var rs = resume(s, k, mode), sg = function (x, d) { return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(d); };
        journal('🧭', 'Stratégie ' + NOM_MODE[mode] + ' · ' + s.pair + ' ' + lab(pas) + ' ' + String(s.sens).toUpperCase() + ' · '
          + (s.st === 'gardée' ? 'GARDÉE' : s.st === 'écartée' ? 'ÉCARTÉE' : 'remise à l\'étude') + ' par le vote des bots (' + s.nv + ' bot(s), ' + sg(s.V, 2) + ') · '
          + rs.n + ' trade(s), net moyen ' + sg(rs.netMoyen, 2) + ' % après frais' + (rs.duree !== null ? ', tenue ' + rs.duree.toFixed(1) + ' bougie(s)' : '')
          + (rs.perteMax !== null ? ', perte max ' + rs.perteMax.toFixed(1) + ' %' : ''), mode);
      }
      if (mode !== 'real') { try { juge(pos.pair, now); } catch (e) {} }   // [ÉTAPE 4] rejoue, à la politique du RE, les trades de la paire dont la sortie est close
      portes(s, k, mode, now);
      return s;
    } catch (e) { try { window._decErr && window._decErr(e); } catch (_e) {} return null; }
  }

  // Lecture (étapes 3 et 4, bancs, connecteur) : les stratégies d'un mode, gardées d'abord, puis par net moyen après frais
  function liste(mode) {
    var R = (typeof S !== 'undefined' && S) ? S.bdStrat : null, M = R && R.m && R.m[mode];
    if (!M || typeof M !== 'object') return [];
    return Object.keys(M).map(function (k) { return resume(M[k], k, mode); })
      .sort(function (x, y) { return (STATUTS[y.statut] - STATUTS[x.statut]) || (num(y.netMoyen) - num(x.netMoyen)) || (y.n - x.n); });
  }

  // ENVELOPPES de 12b (une fois chacune ; l'originale reste sous ._avant)
  function branche() {
    var n = 0;
    try {
      var j0 = window._bdJuge;
      if (typeof j0 === 'function' && !j0._st) {
        var j1 = function (pos, pnlUsd, pnlPct) { var R = j0.apply(this, arguments); try { if (R) note(pos, R, pnlPct); } catch (e) {} return R; };
        j1._st = true; j1._avant = j0; window._bdJuge = j1; n++;
      }
      var p0 = window._bdPhoto;
      if (typeof p0 === 'function' && !p0._st) {
        var p1 = function (pair, side) { return enrichit(p0.apply(this, arguments), pair); };
        p1._st = true; p1._avant = p0; window._bdPhoto = p1; n++;
      }
    } catch (e) {}
    return n;
  }
  branche();

  if (typeof window !== 'undefined') {
    window._strat = { V: '20261213n', amorce: amorce, prouvee: prouvee, portes: portes, meilleureEV: meilleureEV, pourRE: pourRE, retient: retient, rejoue: rejoue, juge: juge, politique: politique,
      pretes: function () { return ['sim', 'paperReal'].reduce(function (L, m) { return L.concat(liste(m).filter(function (x) { return x.pretePourRE; })); }, []); }, note: note, vote: vote, liste: liste, perteMax: perteMax, enrichit: enrichit, branche: branche, actif: actif, cle: cle };
  }
  // Le registre existe dès le chargement sur le SERVEUR (vide tant qu'aucun résultat n'est jugé) : `aura_lire S bdStrat` montre que 12d tourne ; jamais sur un écran
  function amorce() { try { if (typeof window !== 'undefined' && window._stateReady === true && !ecran() && actif()) registre(); } catch (e) {} }
  if (typeof setInterval === 'function') setInterval(function () { branche(); amorce(); }, 20000);   // 12b chargé après coup (ordre des scripts changé) : branché dès qu'il est là
})();
