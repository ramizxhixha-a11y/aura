// ═══ [GO DISCIPLES · 11/12/2026] VERSION 20261211g · LA RÈGLE BOTS / DISCIPLES ═══
// Rams (11/12 20:19 → 20:40 ; texte entier, ses mots et la lecture : REGLE-BOTS-DISCIPLES.md ; SUIVI-RAMS.md S20 ; « Go disiples » 20:42).
// Avant (03 _dcConsensus, 27/09) : TOUS les analystes votaient en direct la décision commune, pesés par leur bilan ; trois bots seulement
// (Scalper, Arbitrage, DCA) avaient une voix ; le composite et le marché aussi ; aucun bot ne payait personne depuis le 16/09.
// Maintenant :
//  1. SEULS LES BOTS VOTENT la décision commune (ouvrir, fermer) — les 9 bots de la flotte et, depuis 20261211h, le Bot Fibonacci (12c). Un analyste ne vote plus : assis auprès d'un bot, il le CONSEILLE ; en
//     pépinière, il attend son tour (l'Évolueur y prépare la relève).
//  2. LE BOT JUGE SES DISCIPLES AVANT DE VOTER : son vote = l'avis de chacun de SES disciples sur la paire, pesé par la crédibilité qu'il lui
//     donne (son bilan auprès de CE bot ; tant qu'il a moins de FIT_MIN_N résultats auprès de lui : le poids mesuré de sa voix, 03) ; un bot
//     qui a sa propre lecture de la paire (Scalper, Arbitrage, DCA : 03 _botView) l'ajoute, pesée par son propre bilan, comme avant.
//  3. VETO : un disciple pas prêt (|vote| < 0,03 : le seuil d'abstention de la décision commune) répond veto — ni paie ni retrait ; il retient
//     son bot (il compte au diviseur, comme une voix prouvée qui s'abstient dans 03) et il est compté au classement.
//  4. AU RÉSULTAT FINAL (fermeture d'une position prise sur la décision commune, EV et RE — pas l'AA : l'école ne note pas, 17/09), au NET
//     après frais (10e6 _coutPairePct ; RE tenu sur Bitvavo : le net réel des ventes) :
//       · disciple juste, dans le sens du vote de son bot et de la décision : son bot le paie, jusqu'à 50 T$ (plafond 1 500) ;
//       · disciple qui s'est trompé : son bot lui retire jusqu'à 25 T$ ;
//       · veto : rien ; « avait raison sans être suivi » : aucun T$ (Rams 20:34), mais noté dans sa crédibilité (remède 4) ;
//       · le bot lui-même : juste → jusqu'à +50 T$ (plafond 1 800) ; faux → jusqu'à −25 T$ ; juste contre la décision des autres : aucun T$,
//         noté dans son poids (même règle que pour un disciple — lecture de Claude, à corriger par Rams).
//     REMÈDE 1 : la paie et le retrait suivent la TAILLE du résultat net — plein tarif quand le net atteint 1 ATR de la paire au pas du mode
//     (03 _botAtrPct : la borne déjà en service pour juger une affirmation de bot) ; ATR inconnu → plein tarif (la règle de départ).
//  5. ÉCHELON = 75 T$ = 3 erreurs de suite. Un 2e échelon perdu à la suite (6 erreurs) : le bot PRÉPARE un remplaçant dans la pépinière. La
//     7e erreur : le disciple est REMPLACÉ ; le remplaçant ne reprend QUE ses résultats positifs. Un résultat juste remet la série à zéro.
//     L'HÉRITAGE (relecture séparée du 11/12 : repris tels quels, 5 résultats positifs donnaient au remplaçant, jamais jugé par ce bot, la
//     crédibilité maximale) : les résultats positifs repris sont gardés à part (ligne.h) ; ils ne comptent qu'une fois que le remplaçant a
//     FIT_MIN_N résultats à LUI auprès de ce bot, et un repris par résultat JUSTE à lui (2e passe de la relecture : un par résultat propre
//     faisait encore peser un remplaçant médiocre autant qu'un bon titulaire) ; ils sortent de la fenêtre
//     à mesure qu'il la remplit ; ils ne se transmettent pas à un 2e remplaçant.
//  6. COMPÉTITION : entre disciples d'un bot, classement sur les T$ gagnés auprès de CE bot dans la période, puis ses justes moins ses faux
//     (« juste sans être suivi » compris : remède 4), puis le moins de veto (remède 3) ; REMÈDE 2 : en fin de période (la fenêtre de la
//     fitness, 03 _fitWindow — résultats jugés), le dernier laisse son siège s'il a été assis toute la période, n'y a rien gagné et n'a pas eu
//     raison plus souvent que tort ; le sortant ne peut pas reprendre ce siège avant la fin de la période suivante ;
//     entre bots : le poids d'un bot dans la décision commune = son bilan (justes − faux, pesés par la taille) ; le bot le plus riche choisit
//     le premier dans la pépinière (12 _ensureDisciples, inchangé).
// LES T$ : pour un bot de la règle et pour un disciple ASSIS, a.fitness (le T$ affiché partout) n'est plus recalculée par la mesure (03
// _fitCurrent rend la valeur en place) : seule la règle y touche. Un analyste en pépinière garde sa note mesurée, comme avant. L'Évolueur
// ne recycle plus un disciple assis par un déclencheur automatique (03 _evoOk) : c'est son bot qui décide de le garder ou de le remplacer.
// 03 N'EST PAS RETOUCHÉ : ses trois portes (_dcConsensus, _fitCurrent, _evoOk) sont ENVELOPPÉES ici, comme 18b enveloppe _thLevel — les
// bancs qui épinglent le texte de 03 restent vrais, et débrancher la règle rend chaque porte telle qu'elle est écrite dans 03.
// Chiffres : 50, 25, 75, 3, 1 500, 1 800 = ceux de Rams (REGLE-BOTS-DISCIPLES.md). 0,03, FIT_MIN_N, la fenêtre : règles déjà en service (03).
// CE QUI DÉCIDE ENCORE À CÔTÉ DES BOTS, et ce que la règle en fait : le conseil ne retourne plus le sens d'une décision des bots (09c « SIDE
// FLIP » : _bdTient) ; la mémoire d'un analyste qui n'est pas assis ne pousse plus le signal (10f : _bdMuet). Restent (registre ETAT) : le veto
// des gardiens et le multiplicateur de mise du conseil (09c).
// LE SEUIL APPRIS (la porte du RE) repart des décisions des BOTS : les notes prises sur la décision d'avant sont mises à part une fois
// (S.dcThreshold.avantBots, rien n'est effacé) — un niveau ne peut pas être « prouvé » sur un mélange de deux décideurs.
// Débrancher (réversible) : S.bdRegle.on = 0 → la décision revient à 03 telle qu'avant ; les T$ redeviennent la note mesurée au jugement suivant.
(function () {
  'use strict';
  var PAIE_MAX = 50, RETRAIT_MAX = 25, ECHELON = 75, SERIE_ECHELON = 3, PLAFOND_DISCIPLE = 1500, PLAFOND_BOT = 1800;   // Rams, 11/12
  var VETO = 0.03;        // 03 _dcConsensus : |vote| < 0,03 = la voix ne dit rien
  var PLANCHER = 50;      // 03 _fitScale : aucune note sous 50 T$
  var J_GARDE = 240;      // 03 FIT_KEEP : jugements gardés (mémoire, pas une limite de marché)
  var PHOTO_MAX_MS = 60000;   // garde de temps de la lecture « Signal inversé » (même cycle)
  // La photo d'une ouverture = la décision du battement QUI OUVRE : la paire n'est « fraîche » que pendant l'appel synchrone qui l'a décidée
  // (10f décide puis ouvre dans le même appel). Une ouverture à la main (proposition validée, trade forcé, couverture) arrive dans un autre
  // battement : pas de photo, donc aucun T$ pour un trade que les bots n'ont pas décidé.
  var FRAIS = {}, fraisArme = false;
  function fraiche(pair) {
    FRAIS[pair] = 1;
    if (fraisArme) return; fraisArme = true;
    try { Promise.resolve().then(function () { FRAIS = {}; fraisArme = false; }); } catch (e) { FRAIS = {}; fraisArme = false; }
  }

  function num(x) { x = Number(x); return isFinite(x) ? x : 0; }
  function bots() { return (typeof _DISCIPLE_BOTS !== 'undefined' && Array.isArray(_DISCIPLE_BOTS)) ? _DISCIPLE_BOTS : []; }
  function agent(id) { var A = (typeof S !== 'undefined' && S && S.agents) || []; for (var i = 0; i < A.length; i++) if (A[i] && A[i].id === id) return A[i]; return null; }
  function ecran() { try { var c = window._auraCerveau; return !!(c && typeof c.ecran === 'function' && c.ecran() === true); } catch (e) { return false; } }
  function etatPrincipal() {
    if (typeof S === 'undefined' || !S) return null;
    var E = S.bdRegle;
    if (!E || typeof E !== 'object' || E.v !== 1) E = S.bdRegle = { v: 1, on: 1, depuis: Date.now(), bots: {}, dis: {}, per: { n: 0, k: 0 } };
    if (!E.bots || typeof E.bots !== 'object') E.bots = {};
    if (!E.dis || typeof E.dis !== 'object') E.dis = {};
    if (!E.per || typeof E.per !== 'object') E.per = { n: 0, k: 0 };
    return E;
  }
  // [GO AA RÉELLE · 13/12/2026] Rams (13/12 16:17) : « que les bots puissent apprendre en permanence avec les [vraies] bougies » et « la pause doit être
  // une leçon ». L'AA tourne désormais sur les VRAIES bougies, au pas du RE (02 _aaReelle) : l'école NOTE de nouveau — mais dans SON registre
  // (S.bdRegleAA : mêmes bots, mêmes disciples, même règle), pour que ses nombreux trades de 5 min ne réécrivent ni les bilans de l'EV / RE (règle de Rams
  // du 10/12 : le cerveau apprend à UN pas de temps, celui de l'EV) ni les T$ ni les sièges : à l'école, un résultat est une NOTE (crédibilité, poids du
  // bot dans les décisions de l'AA), pas une paie ; personne n'y est remplacé. L'AA décide avec SES bilans. Registre d'école sur bougies inventées : aucun.
  function ecole() { try { return typeof S !== 'undefined' && !!S && S.tradingMode === 'sim' && typeof _aaReelle === 'function' && _aaReelle() === true; } catch (e) { return false; } }
  // [GO ORGANISATION · ÉTAPE 3 · 13/12/2026] À L'ÉCOLE, UNE LEÇON VAUT SUR SON TERRAIN : depuis 20261213j chaque paire de l'AA décide sur SON pas (02 _aaPas :
  // le plus court pas dont la bougie paie l'aller-retour). Une note de l'école porte le pas du trade jugé (p) ; la crédibilité d'un disciple, d'une lecture
  // et le poids d'un bot ne se lisent, à l'école, que sur les notes du pas où la paire décide. Mesuré (*app* 13/12 21:11 UTC, backup) : les 5 premières
  // leçons de l'école, prises sur 5 min (un pas qui ne paie pas ses frais : étape 1), avaient mis à zéro la crédibilité de ses disciples ; sur 1 h et
  // 15 min, la décision des bots restait près de 0 — l'école n'a plus ouvert un trade de 17:15 à 21:11 UTC, donc plus rien appris (deadlock).
  // Les notes d'AVANT ce marquage (sans p) ont été prises sur 5 min (AA réelle sur bougies de 5 min, 20261213i → 20261213j) : PAS_ECOLE_AVANT.
  // Rien n'est effacé : une note sur 5 min reste au registre et compte si la paire revient à 5 min. EV et RE (un seul pas chacun) : inchangés.
  // Débrancher (réversible) : S.bdRegleAA.parPas = 0.
  var PAS_ECOLE_AVANT = '5m';
  function parPas() { try { return ecole() && !(S.bdRegleAA && S.bdRegleAA.parPas === 0); } catch (e) { return false; } }
  function pasEcole(pair) { try { var ps = S.pairStates && S.pairStates[pair]; if (ps && ps._pas) return ps._pas; if (typeof _getActiveRealTimeframe === 'function') return _getActiveRealTimeframe() || null; } catch (e) {} return null; }
  function surPas(js, pas) { if (!pas || !Array.isArray(js)) return js; return js.filter(function (j) { return j && (j.p || PAS_ECOLE_AVANT) === pas; }); }
  function etat() {
    if (!ecole()) return etatPrincipal();
    var E = S.bdRegleAA;
    if (!E || typeof E !== 'object' || E.v !== 1) E = S.bdRegleAA = { v: 1, ecole: 1, depuis: Date.now(), bots: {}, dis: {}, per: { n: 0, k: 0 } };
    if (!E.bots || typeof E.bots !== 'object') E.bots = {};
    if (!E.dis || typeof E.dis !== 'object') E.dis = {};
    if (!E.per || typeof E.per !== 'object') E.per = { n: 0, k: 0 };
    return E;
  }
  function actif() { var E = (typeof S !== 'undefined' && S) ? S.bdRegle : null; return !(E && E.on === 0); }
  function sieges(botId) { var s = (typeof S !== 'undefined' && S && S.botDisciples && S.botDisciples[botId]) || []; return s.filter(Boolean); }
  function maitre(id) {
    var B = (typeof S !== 'undefined' && S && S.botDisciples) || {}, r = null;
    Object.keys(B).forEach(function (b) { if ((B[b] || []).indexOf(id) !== -1) r = b; });
    return r;
  }
  function assis(id) { return actif() && !!id && maitre(id) !== null; }
  // Le T$ de cet agent est-il tenu par la règle ? (un bot de la règle, un disciple assis) — lu par 03 _fitCurrent
  function gouverne(a) { return !!(a && actif() && ((a.isBot && bots().indexOf(a.id) !== -1) || (!a.isBot && !a.isMeta && assis(a.id)))); }
  function fenetre() { try { if (typeof _fitWindow === 'function') return _fitWindow(); } catch (e) {} return 60; }
  function minN() { return (typeof FIT_MIN_N !== 'undefined') ? FIT_MIN_N : 5; }
  function cle(botId, id) { return botId + '|' + id; }
  function ligneBot(botId) { var E = etat(); return E.bots[botId] || (E.bots[botId] = { j: [], gagne: 0, repris: 0 }); }
  function ligneDis(botId, id, E0) { var E = E0 || etat(), k = cle(botId, id);   // [GO AA RÉELLE · 13/12/2026] E0 : un registre imposé (sièges, période : le principal)
  return E.dis[k] || (E.dis[k] = { j: [], serie: 0, ech: 0, prep: null, veto: 0, avis: 0, gain: 0, pj: 0, pf: 0, n0: num(E.per.n), k0: num(E.per.k) }); }
  // Bilan d'une liste de jugements {s: ±1, w: taille} sur la fenêtre : (justes − faux) pesés ; null = moins de FIT_MIN_N (pas encore de bilan)
  function bilan(js) {
    js = Array.isArray(js) ? js.slice(-fenetre()) : [];
    if (js.length < minN()) return null;
    var sw = 0, se = 0;
    js.forEach(function (j) { var w = Math.max(0.01, num(j && j.w)); sw += w; se += ((j && j.s) >= 0 ? 1 : -1) * w; });
    return sw > 0 ? se / sw : 0;
  }
  // Poids mesuré d'une voix avant la règle (03) : aux horizons quand la pesée vivante est celle-là et que la voix y est jugée, sinon à la bougie
  function poidsMesure(a) {
    try {
      if ((typeof _vjMode === 'function') && _vjMode() === 'hz' && typeof _dcMeritHz === 'function') { var h = _dcMeritHz(a.id); if (h !== null) return Math.max(0, num(h)); }
      if (typeof _dcMerit === 'function') return Math.max(0, num(_dcMerit(a)));
    } catch (e) {}
    return 0;
  }
  // Crédibilité qu'un bot donne à son disciple : son bilan auprès de CE bot (suivi ou non : remède 4) ; pas encore de bilan → son poids mesuré
  function credibilite(botId, a, pas) {
    var E = etat(), r = E.dis[cle(botId, a.id)], rj = r ? surPas(r.j, pas) : null;   // [ÉTAPE 3] à l'école : les notes du pas où la paire décide
    if (!r || !Array.isArray(rj) || rj.length < minN()) return poidsMesure(a);
    var nj = rj.slice(-fenetre()).filter(function (j) { return j && j.s > 0; }).length;
    var rh = surPas(r.h, pas), h = (Array.isArray(rh) && nj > 0) ? rh.slice(-Math.min(rh.length, nj)) : [];   // l'héritage : un résultat repris par résultat JUSTE à lui (il confirme ce qu'il reprend), devant les siens (il sort de la fenêtre le premier)
    var b = bilan(h.concat(rj));
    return b !== null ? Math.max(0, b) : poidsMesure(a);
  }
  function ligneLect(botId, k) { var E = etat(); if (!E.lect || typeof E.lect !== 'object') E.lect = {}; var c = cle(botId, k); return E.lect[c] || (E.lect[c] = { j: [] }); }
  function credLecture(botId, k, pas) { var E = etat(), r = E.lect && E.lect[cle(botId, k)], b = r ? bilan(surPas(r.j, pas)) : null; return b !== null ? Math.max(0, b) : 1; }
  // Vote d'UN bot sur la paire : il pèse les avis de ses disciples, ajoute sa propre lecture s'il en a une, et décide seul
  function voteBot(botId, pair, voteOf) {
    var out = { V: 0, o: 0, W: 0, avis: [] }, numr = 0, den = 0, sc = 0, nc = 0, pe = parPas() ? pasEcole(pair) : null;   // [ÉTAPE 3] pe : le terrain de la paire à l'école
    sieges(botId).forEach(function (id) {
      var a = agent(id); if (!a) return;
      var c = credibilite(botId, a, pe), v = num(voteOf(a));
      sc += c; nc++;
      if (Math.abs(v) < VETO) { out.avis.push([id, 0]); den += c; return; }   // veto : pas prêt — il retient son bot
      out.avis.push([id, v > 0 ? 1 : -1]); numr += c * v; den += c;
    });
    var ba = agent(botId), wb = null;
    try {   // sa propre lecture (Scalper, Arbitrage, DCA), pesée par son bilan d'actes — comme dans 03 avant la règle
      var vw = (typeof _botView === 'function') ? _botView(botId, pair) : null;
      if (vw && vw.dir && ba && typeof _dcMerit === 'function') { var c0 = Math.max(0, num(_dcMerit(ba))); numr += c0 * (vw.dir > 0 ? 1 : -1); den += c0; out.lu = vw.dir > 0 ? 1 : -1; }
    } catch (e) {}
    // [BOT FIBONACCI · 11/12/2026] un bot peut avoir ses LECTURES (12c : une par unité de temps et par recul) : chacune donne un sens ou se tait ;
    // il les pèse comme des disciples — crédibilité = le bilan de la lecture auprès de lui (≥ FIT_MIN_N résultats), égale entre elles avant.
    try {
      var fl = window._bdLectures && window._bdLectures[botId], L = (typeof fl === 'function') ? fl(pair) : null;
      if (Array.isArray(L) && L.length) {
        out.l = []; out.sansEquipe = (nc === 0);
        L.forEach(function (x) {
          if (x[1] === null || x[1] === undefined) return;         // série illisible (courte, trouée, périmée) : cette lecture n'existe pas à ce battement — elle ne retient pas le bot
          var k = String(x[0]), s = x[1] > 0 ? 1 : x[1] < 0 ? -1 : 0, c = credLecture(botId, k, pe);
          out.l.push([k, s]); den += c; if (s) numr += c * s;      // une lecture qui LIT et se tait (pas dans la zone) retient le bot, comme un veto
        });
      } else if (typeof fl === 'function' && nc === 0) out.muet = 1;   // bot à lectures qui ne lit rien ici (école) et sans disciple : il ne pèse pas
    } catch (e) {}
    out.V = den > 0 ? Math.max(-1, Math.min(1, numr / den)) : 0;
    out.o = Math.abs(out.V) >= VETO ? (out.V > 0 ? 1 : -1) : 0;
    // Poids du bot dans la décision commune : son bilan (résultats finals) ; pas encore de bilan → la crédibilité moyenne de son équipe
    wb = bilan(surPas(ligneBot(botId).j, pe));
    out.W = out.muet ? 0 : (wb !== null ? Math.max(0, wb) : (nc > 0 ? sc / nc : 0));
    return out;
  }
  // LA DÉCISION COMMUNE : seuls les bots votent. Appelée à la fin de 03 _dcConsensus (anc = la décision d'avant, gardée pour mesure).
  function decide(pair, voteOf, anc) {
    try {
      if (!actif() || typeof S === 'undefined' || !S || !bots().length) return null;
      var numr = 0, den = 0, n = 0, top = [], B = {}, sw = 0, nw = 0;
      bots().forEach(function (botId) { if (agent(botId)) { var r0 = voteBot(botId, pair, voteOf); B[botId] = r0; if (!r0.sansEquipe && !r0.muet) { sw += Math.max(0, r0.W); nw++; } } });
      // [BOT FIBONACCI · 11/12/2026] un bot à lectures, sans disciple ni bilan encore : il pèse comme un bot MOYEN (la moyenne des poids de TOUS les autres
      // bots, ceux qui ne pèsent rien compris — relecture séparée : la moyenne des seuls bots qui pèsent lui aurait donné le poids du meilleur) —
      // il compte dès le départ, sans chiffre posé à la main ; dès FIT_MIN_N résultats, son propre bilan (0 s'il se trompe autant qu'il a raison)
      Object.keys(B).forEach(function (b) { var r1 = B[b]; if (r1.sansEquipe && bilan(surPas(ligneBot(b).j, parPas() ? pasEcole(pair) : null)) === null) r1.W = nw > 0 ? sw / nw : 0; });
      bots().forEach(function (botId) {
        var r = B[botId]; if (!r) return;
        if (!(r.W > 0)) return;
        den += r.W;
        if (r.o) { numr += r.W * r.V; n++; top.push({ id: botId, c: r.W * r.V }); }
      });
      top.sort(function (x, y) { return Math.abs(y.c) - Math.abs(x.c); });
      var C = den > 0 ? Math.max(-1, Math.min(1, numr / den)) : 0;
      var ps = S.pairStates && S.pairStates[pair];
      // Aucun bot n'a de poids (aucun disciple assis n'a de bilan positif) : la règle ne fait pas taire le système — la décision d'avant (03) reste.
      // Les votes des bots et les avis de leurs disciples sont quand même photographiés et jugés au résultat : c'est ainsi que les bilans se
      // forment ; dès qu'un bot pèse, ce sont les bots qui décident.
      fraiche(pair);
      var E = etat(), rp = (den > 0) ? 0 : 1;
      if (!E.repli || typeof E.repli !== 'object') E.repli = {};
      var kr = parPas() ? 'sim|' + (pasEcole(pair) || '-') : S.tradingMode;   // [ÉTAPE 3] à l'école, le repli se dit PAR TERRAIN (relecture séparée : sinon 1 h / 15 min alternent et chaque décision écrit ⚖️)
      if (E.repli[kr] !== rp && !ecran()) { E.repli[kr] = rp; journal('⚖️', rp ? 'Bots / disciples · aucun bot n\'a de poids (aucun disciple assis avec un bilan positif) : la décision d\'avant reste en service ; les avis sont jugés quand même' : 'Bots / disciples · les bots décident (' + n + ' sur cette paire)'); }
      if (!(den > 0)) { if (ps) ps._bd = { t: Date.now(), C: null, anc: anc ? num(anc.C) : null, n: 0, den: 0, repli: 1, bots: B }; return null; }
      if (ps) ps._bd = { t: Date.now(), C: C, anc: anc ? num(anc.C) : null, n: n, den: den, bots: B };
      return { C: C, n: n, den: den, top: top.slice(0, 3), C1: anc ? anc.C1 : C, Ch: anc ? anc.Ch : C, mode: 'bots', anc: anc ? anc.C : null };
    } catch (e) { try { window._decErr && window._decErr(e); } catch (_e) {} return null; }
  }
  // Sortie « Signal inversé » (10f) : part du poids des bots qui votent CONTRE la position ; null = règle débranchée ou repli (10f garde son calcul)
  function oppose(pair, posDir) {
    try {
      if (!actif()) return null;
      var ps = S.pairStates && S.pairStates[pair], d = ps && ps._bd;
      if (d && d.repli) return null;                              // aucun bot n'a de poids : la décision d'avant est en service, 10f garde son calcul
      if (!d || !d.bots || !(Date.now() - num(d.t) < PHOTO_MAX_MS)) return 0;
      var den = 0, opp = 0;
      Object.keys(d.bots).forEach(function (b) { var r = d.bots[b]; if (!(r && r.W > 0)) return; den += r.W; if (r.o && r.o !== posDir) opp += r.W; });
      return den > 0 ? opp / den : 0;
    } catch (e) { return 0; }
  }
  // Les bots tiennent-ils la décision de cette paire, à ce battement ? (09c : le conseil ne retourne pas leur sens)
  function tient(pair) {
    try { var ps = actif() && S.pairStates && S.pairStates[pair], d = ps && ps._bd; return !!(d && d.bots && !d.repli && FRAIS[pair]); } catch (e) { return false; }
  }
  // La mémoire de cet analyste se tait-elle sur cette paire ? (10f : quand les bots décident, seul un disciple assis pousse le signal)
  function muet(pair, a) { try { return !!(a && tient(pair) && !assis(a.id)); } catch (e) { return false; } }
  // Photo de la décision à l'OUVERTURE (09c) : le vote de chaque bot et l'avis de chacun de ses disciples — jugés au résultat final
  function photo(pair, side) {
    try {
      if (!actif()) return null;
      var ps = S.pairStates && S.pairStates[pair], d = ps && ps._bd;
      if (!d || !d.bots || FRAIS[pair] !== 1) return null;      // pas la décision de CE battement, ou photo déjà prise (une ouverture par décision) : pas de photo
      FRAIS[pair] = 2;
      var P = { t: d.t, C: d.C, d: d.repli ? 0 : (d.C > 0 ? 1 : d.C < 0 ? -1 : 0), b: {} };
      Object.keys(d.bots).forEach(function (b) { var r = d.bots[b]; P.b[b] = { o: r.o, a: (r.avis || []).map(function (x) { return [x[0], x[1]]; }) }; if (r.l) P.b[b].l = r.l.map(function (x) { return [x[0], x[1]]; }); });
      return P;
    } catch (e) { return null; }
  }
  function journal(icon, desc) {
    try {
      if (!S.chainLog) return;
      S.chainLog.push({ icon: icon, desc: desc, hash: (typeof rndHash === 'function') ? rndHash() : Math.random().toString(36).slice(2, 8), time: (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    } catch (e) {}
  }
  function nom(id) { var a = agent(id); return a ? String(a.name || id).replace('Hybrid ', '') : String(id); }
  function note(js, s, w, p) { var n = { s: s, w: Math.round(num(w) * 1000) / 1000, t: Math.round(Date.now() / 1000) * 1000 }; if (p) n.p = p; js.push(n); if (js.length > J_GARDE) js.splice(0, js.length - J_GARDE); }   // [ÉTAPE 3] p : le pas du trade jugé (école)
  // Écrit le T$ d'un agent (a.fitness), borné ; rend ce qui a réellement bougé
  function tsBouge(a, delta, plafond) {
    if (!a) return 0;
    var f0 = num(a.fitness), f1 = f0;
    if (delta > 0) f1 = (f0 >= plafond) ? f0 : Math.min(plafond, f0 + delta);      // le plafond borne la paie (déjà au-dessus : rien de plus)
    else if (delta < 0) f1 = (f0 <= PLANCHER) ? f0 : Math.max(PLANCHER, f0 + delta);   // le retrait retire ce qui est dû, pas plus
    a.fitness = Math.round(f1 * 100) / 100;
    try { if (typeof _lmsrRefill === 'function') _lmsrRefill(a); } catch (e) {}
    return a.fitness - f0;
  }
  function pepiniere() { try { return (typeof _pepiniere === 'function') ? _pepiniere().slice().sort(function (x, y) { return num(y.fitness) - num(x.fitness); }) : []; } catch (e) { return []; } }
  function prepares() { var E = etatPrincipal(), o = {}; Object.keys(E.dis).forEach(function (k) { if (E.dis[k] && E.dis[k].prep) o[E.dis[k].prep] = 1; }); return o; }
  function candidat(row, botId) {
    var E = etatPrincipal(), so = (botId && E.bots[botId] && E.bots[botId].sortis) || {}, k0 = num(E.per.k);
    // le sortant de CE bot ne reprend pas son siège avant la fin de la période suivante (son T$, payé par la règle, le mettrait en tête de la pépinière)
    var pep = pepiniere().filter(function (a) { return !(a.id in so) || k0 - num(so[a.id]) > 1; });
    if (!pep.length) return null;
    if (row && row.prep) { for (var i = 0; i < pep.length; i++) if (pep[i].id === row.prep) return pep[i]; }
    var pris = prepares();
    for (var k = 0; k < pep.length; k++) if (!pris[pep[k].id]) return pep[k];
    return pep[0];
  }
  // REMPLACEMENT : le remplaçant prend le siège et ne reprend QUE les résultats positifs du sortant ; le sortant retourne en pépinière
  function remplacer(botId, id, pourquoi) {
    var E = etatPrincipal(), seats = S.botDisciples && S.botDisciples[botId], idx = seats ? seats.indexOf(id) : -1;
    if (idx < 0) return false;
    var old = E.dis[cle(botId, id)] || null, heir = candidat(old, botId);
    if (!heir || heir.id === id) { if (old) old.prep = null; return false; }   // pépinière vide : il garde le siège
    var pos = ((old && old.j) || []).filter(function (j) { return j && j.s > 0; });
    seats[idx] = heir.id;
    delete E.dis[cle(botId, id)];
    var lb = ligneBot(botId); if (!lb.sortis || typeof lb.sortis !== 'object') lb.sortis = {}; lb.sortis[id] = num(E.per.k);
    E.dis[cle(botId, heir.id)] = { j: [], h: pos, serie: 0, ech: 0, prep: null, veto: 0, avis: 0, gain: 0, pj: 0, pf: 0, n0: num(E.per.n), k0: num(E.per.k), de: id };
    if (num(heir.fitness) > PLAFOND_DISCIPLE) heir.fitness = PLAFOND_DISCIPLE;
    try { if (S.discipleAngles && S.discipleAngles[id]) { S.discipleAngles[heir.id] = S.discipleAngles[id]; delete S.discipleAngles[id]; } } catch (e) {}
    try { if (S.discipleTasks && S.discipleTasks[id]) { S.discipleTasks[heir.id] = S.discipleTasks[id]; delete S.discipleTasks[id]; } } catch (e) {}
    journal('🎓', 'Remplacement · ' + nom(heir.id) + ' remplace ' + nom(id) + ' auprès de ' + nom(botId) + ' (' + pourquoi + ') · ' + pos.length + ' résultat(s) positif(s) repris · ' + nom(id) + ' retourne en pépinière');
    return true;
  }
  // Classement des disciples d'un bot sur la période : T$ gagnés auprès de lui, puis le moins de veto (remède 3)
  function classement(botId) {
    var E = etatPrincipal();
    return sieges(botId).map(function (id) { var r = ligneDis(botId, id, E); return { id: id, gain: num(r.gain), bil: num(r.pj) - num(r.pf), veto: num(r.veto), avis: num(r.avis), entier: !(num(r.k0) === num(E.per.k) && num(r.n0) > 0) }; })
      .sort(function (x, y) { return (y.gain - x.gain) || (y.bil - x.bil) || (x.veto - y.veto) || (y.avis - x.avis); });
  }
  function classementBots() {
    return bots().map(function (b) { var a = agent(b); return a ? { id: b, ts: num(a.fitness) } : null; }).filter(Boolean).sort(function (x, y) { return y.ts - x.ts; });
  }
  // Fin de période (remède 2) : chez chaque bot qui a au moins deux disciples, le dernier laisse son siège s'il n'y a rien gagné
  function finPeriode() {
    var E = etatPrincipal();
    bots().forEach(function (botId) {
      var cl = classement(botId);
      // le dernier sort s'il a été assis TOUTE la période, n'y a rien gagné et n'a pas eu raison plus souvent que tort (remède 4 : « juste sans être suivi » compte)
      var el = cl.filter(function (x) { return x.entier; });
      if (cl.length >= 2 && el.length) { var d = el[el.length - 1]; if (!(d.gain > 0) && !(d.bil > 0)) remplacer(botId, d.id, 'dernier du classement, ' + (d.avis ? Math.round(d.gain) + ' T$ gagnés' : 'aucun avis') + ' sur la période'); }
      sieges(botId).forEach(function (id) { var r = ligneDis(botId, id, E); r.gain = 0; r.veto = 0; r.avis = 0; r.pj = 0; r.pf = 0; r.n0 = 0; });
    });
    E.per.n = 0; E.per.k = num(E.per.k) + 1;
    Object.keys(E.dis).forEach(function (k) { if (E.dis[k]) { E.dis[k].n0 = 0; E.dis[k].k0 = E.per.k; } });
  }
  // LE JUGEMENT AU RÉSULTAT FINAL (02 closePosition) : pnlPct = mouvement de la position en % (RE tenu sur Bitvavo : déjà le net réel)
  function juge(pos, pnlUsd, pnlPct) {
    try {
      if (!actif() || typeof S === 'undefined' || !S || (S.tradingMode === 'sim' && !ecole()) || ecran()) return null;   // l'école sur bougies inventées ne note pas ; un écran ne juge pas (le serveur le fait)
      var EC = ecole();   // [GO AA RÉELLE · 13/12/2026] l'école réelle : des NOTES dans son registre, ni T$ ni remplacement
      if (EC && !pos._aaR) return null;   // position ouverte sur un prix FABRIQUÉ (avant l'AA réelle) : pas une leçon (relecture séparée du 13/12)
      var P = pos && pos._bd; if (!P || !P.b || P.fait) return null;
      if (pos.side !== 'long' && pos.side !== 'short') return null;
      var sd = pos.side === 'long' ? 1 : -1, brut = num(pnlPct), reel = !!pos._re, cout = 0;
      if (P.d && P.d !== sd) return null;                           // position prise CONTRE la décision des bots (sens retourné ailleurs) : pas leur résultat
      try { cout = Math.max(0, num((typeof _coutPairePct === 'function') ? _coutPairePct(pos.pair) : 0)); } catch (e) {}
      var net = reel ? brut : brut - cout;                          // net après frais du trade pris
      var contre = reel ? -brut - 2 * cout : -brut - cout;          // net qu'aurait eu le trade CONTRAIRE (mêmes frais)
      if (!(Math.abs(net) > 0)) return null;
      var atr = null; try { atr = (typeof _botAtrPct === 'function') ? num(_botAtrPct(pos.pair)) * 100 : null; } catch (e) {}
      var taille = function (pct) { return (atr > 0) ? Math.max(0.01, Math.min(1, Math.abs(pct) / atr)) : 1; };
      var gagne = net > 0, R = { pair: pos.pair, side: pos.side, net: net, bots: { payes: 0, repris: 0, ts: 0 }, dis: { payes: 0, repris: 0, veto: 0, nonSuivi: 0, ts: 0 }, faits: [] };
      // verdict d'un avis o (±1) : +1 juste, −1 faux, 0 rien à dire ; w = taille du résultat qui le juge
      var verdict = function (o) {
        if (o === sd) return gagne ? { s: 1, w: taille(net) } : { s: -1, w: taille(net) };
        if (gagne) return { s: -1, w: taille(net) };               // il était contre un trade qui a gagné
        return contre > 0 ? { s: 1, w: taille(contre) } : null;    // contre un trade perdant : juste seulement si son sens aurait payé ses frais
      };
      P.fait = 1;
      var PJ = EC ? (P.pas || pos._tf || pasEcole(pos.pair) || null) : null;   // [ÉTAPE 3] à l'école, chaque note porte le pas du trade (photo 12d, sinon la position)
      Object.keys(P.b).forEach(function (botId) {
        var pb = P.b[botId], ba = agent(botId); if (!pb || !ba || bots().indexOf(botId) === -1) return;
        // le bot
        if (pb.o) {
          var vb = verdict(pb.o), lb = ligneBot(botId);
          if (vb) {
            note(lb.j, vb.s, vb.w, PJ);
            if (vb.s > 0 && pb.o === sd) { var g = EC ? 0 : tsBouge(ba, PAIE_MAX * vb.w, PLAFOND_BOT); lb.gagne = num(lb.gagne) + g; R.bots.payes++; R.bots.ts += g; }
            else if (vb.s < 0) { var p = EC ? 0 : tsBouge(ba, -RETRAIT_MAX * vb.w, PLAFOND_BOT); lb.repris = num(lb.repris) - p; R.bots.repris++; R.bots.ts += p; }
          }
        }
        // ses lectures (12c) : chacune jugée sur le sens qu'elle donnait — sa crédibilité auprès de son bot évolue à chaque résultat
        (pb.l || []).forEach(function (x) { if (!x[1]) return; var vl = verdict(x[1]); if (vl) note(ligneLect(botId, String(x[0])).j, vl.s, vl.w, PJ); });
        // ses disciples (ceux qui sont encore assis auprès de lui)
        (pb.a || []).forEach(function (x) {
          var id = x[0], o = x[1], da = agent(id);
          if (!da || sieges(botId).indexOf(id) === -1) return;
          var r = ligneDis(botId, id);
          if (!o) { r.veto = num(r.veto) + 1; R.dis.veto++; return; }
          r.avis = num(r.avis) + 1;
          var v = verdict(o); if (!v) return;
          note(r.j, v.s, v.w, PJ);
          if (v.s > 0) r.pj = num(r.pj) + 1; else r.pf = num(r.pf) + 1;
          if (v.s > 0) {
            r.serie = 0; r.ech = 0; r.prep = null;
            if (o === sd && pb.o === sd) { var gd = EC ? 0 : tsBouge(da, PAIE_MAX * v.w, PLAFOND_DISCIPLE); r.gain = num(r.gain) + gd; R.dis.payes++; R.dis.ts += gd; }
            else R.dis.nonSuivi++;                                  // il avait raison, son bot ou la décision ne l'a pas suivi : aucun T$, noté (crédibilité)
            return;
          }
          var pd = EC ? 0 : tsBouge(da, -RETRAIT_MAX * v.w, PLAFOND_DISCIPLE); r.gain = num(r.gain) + pd; R.dis.repris++; R.dis.ts += pd;
          r.serie = num(r.serie) + 1;
          if (EC) return;   // l'école note la série ; les échelons et les remplacements restent ceux de l'EV / RE
          if (r.serie > 2 * SERIE_ECHELON) { if (remplacer(botId, id, (r.serie) + ' erreurs de suite')) R.faits.push('remplacé ' + nom(id)); return; }
          if (r.serie % SERIE_ECHELON === 0) {
            r.ech = num(r.ech) + 1;
            journal('📉', nom(id) + ' perd un échelon auprès de ' + nom(botId) + ' · ' + r.serie + ' erreurs de suite');
            if (r.ech >= 2) { var c = candidat(r, botId); r.prep = c ? c.id : null; journal('🌱', nom(botId) + ' prépare un remplaçant pour ' + nom(id) + (c ? ' : ' + nom(c.id) : ' (pépinière vide)')); R.faits.push('remplaçant préparé pour ' + nom(id)); }
          }
        });
      });
      var E = etat(); E.per.n = num(E.per.n) + 1;
      var sg = function (x) { return (x >= 0 ? '+' : '−') + Math.abs(Math.round(x)); };
      if (EC) {   // [GO AA RÉELLE · 13/12/2026] la leçon de l'école, dite au journal
        journal('🎓', 'École (AA, vraies bougies) · ' + pos.pair + ' ' + pos.side + ' net ' + (net >= 0 ? '+' : '−') + Math.abs(net).toFixed(2) + ' % · bots : ' + R.bots.payes + ' juste(s), ' + R.bots.repris + ' faux · disciples : ' + R.dis.payes + ' juste(s), ' + R.dis.repris + ' faux, ' + R.dis.veto + ' veto');
        E.dernier = { t: Date.now(), pair: pos.pair, side: pos.side, net: Math.round(net * 1000) / 1000, bots: R.bots, dis: R.dis, ecole: 1 };
        if (!E.lecons || typeof E.lecons !== 'object') E.lecons = {}; E.lecons['sim|' + pos.pair] = E.dernier;
        return R;
      }
      journal('⚖️', 'Bots / disciples · ' + pos.pair + ' ' + pos.side + ' net ' + (net >= 0 ? '+' : '−') + Math.abs(net).toFixed(2) + ' % · bots : ' + R.bots.payes + ' payé(s), ' + R.bots.repris + ' repris (' + sg(R.bots.ts) + ' T$) · disciples : ' + R.dis.payes + ' payé(s), ' + R.dis.repris + ' repris (' + sg(R.dis.ts) + ' T$), ' + R.dis.veto + ' veto, ' + R.dis.nonSuivi + ' juste(s) sans être suivi(s)');
      if (E.per.n >= fenetre()) finPeriode();
      E.dernier = { t: Date.now(), pair: pos.pair, side: pos.side, net: Math.round(net * 1000) / 1000, bots: R.bots, dis: R.dis };
      if (!E.lecons || typeof E.lecons !== 'object') E.lecons = {}; E.lecons[String(S.tradingMode) + '|' + pos.pair] = E.dernier;   // [GO AA RÉELLE · 13/12/2026] la dernière leçon de la paire DANS ce mode (lue par _bdLecon)
      return R;
    } catch (e) { try { window._decErr && window._decErr(e); } catch (_e) {} return null; }
  }
  // Tenue : plafonds (1 500 / 1 800) et lignes des sièges ; lignes d'un disciple qui n'est plus assis auprès de ce bot : retirées
  function tenir() {
    try {
      if (!actif() || ecran() || typeof S === 'undefined' || !S || !Array.isArray(S.agents) || !S.botDisciples) return;
      var E = etatPrincipal();
      bots().forEach(function (b) {
        var a = agent(b); if (a && num(a.fitness) > PLAFOND_BOT) { journal('⚖️', 'Bots / disciples · ' + nom(b) + ' ramené au plafond des bots (' + Math.round(num(a.fitness)) + ' → ' + PLAFOND_BOT + ' T$)'); a.fitness = PLAFOND_BOT; }
        sieges(b).forEach(function (id) { var d = agent(id); if (d && num(d.fitness) > PLAFOND_DISCIPLE) { journal('⚖️', 'Bots / disciples · ' + nom(id) + ' ramené au plafond des disciples (' + Math.round(num(d.fitness)) + ' → ' + PLAFOND_DISCIPLE + ' T$)'); d.fitness = PLAFOND_DISCIPLE; } ligneDis(b, id); });
      });
      {   // une fois par état : le seuil appris repart des décisions des bots (les notes d'avant sont gardées à part) — aussi après l'import d'une sauvegarde d'avant la règle
        var T = S.dcThreshold;
        if (T && typeof T === 'object' && !T.avantBots) {
          var nb = (Array.isArray(T.rec) ? T.rec.length : 0) + (Array.isArray(T.pend) ? T.pend.length : 0);
          T.avantBots = { t: Date.now(), rec: T.rec || [], pend: T.pend || [], recC: T.recC || [], pendC: T.pendC || [] };
          T.rec = []; T.pend = []; T.recC = []; T.pendC = [];
          T.rules = {}; T.rulesC = {};   // une règle « ouverte » calculée sur les notes d'avant n'est plus servie (03 _thRule la recalcule : fermée tant que rien n'est prouvé)
          journal('🧮', 'Seuil appris · il repart des décisions des BOTS (règle bots / disciples) : ' + nb + ' note(s) prise(s) sur la décision d\'avant mises à part, rien n\'est effacé');
        }
        E.seuil = Date.now();
      }
      Object.keys(E.dis).forEach(function (k) { var p = k.split('|'); if (sieges(p[0]).indexOf(p[1]) === -1) delete E.dis[k]; });
    } catch (e) {}
  }
  // [GO AA RÉELLE · 13/12/2026] Rams : « une pause de 15 min doit être une leçon pour les bots et non juste une pause ». La perte qui ouvre la pause a
  // été JUGÉE à sa fermeture (juge, ci-dessus) : les bots et les disciples qui avaient voté pour elle sont notés faux (EV / RE : leur T$ et leur poids
  // baissent ; AA : leur note d'école). Le refus pendant la pause (09c) dit cette leçon — texte vide si la paire n'a pas de leçon de moins de 30 min.
  function lecon(pair) {
    try {
      if (!actif()) return '';
      var E = etat(), L = E && E.lecons && E.lecons[String(S.tradingMode) + '|' + pair];
      if (!L || !(Date.now() - num(L.t) < 30 * 60000) || !(num(L.net) < 0)) return '';
      var t = ' · 🎓 leçon : ' + num(L.bots && L.bots.repris) + ' bot(s) et ' + num(L.dis && L.dis.repris) + ' disciple(s) notés faux';
      if (!L.ecole && L.bots && num(L.bots.ts) < 0) t += ' (' + Math.round(num(L.bots.ts)) + ' T$ aux bots)';
      return t + ', leur poids baisse';
    } catch (e) { return ''; }
  }
  // Ligne de la page Agents (12 _filiationLabel) : rang, série, remplaçant
  function ligne(a) {
    try {
      if (!a || !actif() || !S.bdRegle) return '';
      if (a.isBot && bots().indexOf(a.id) !== -1) {
        var cb = classementBots(), rb = -1; cb.forEach(function (x, i) { if (x.id === a.id) rb = i + 1; });
        return rb > 0 ? ' · ' + rb + (rb === 1 ? 'er' : 'e') + ' des ' + cb.length + ' bots' : '';
      }
      var m = maitre(a.id); if (!m) return '';
      var cl = classement(m), rg = -1; cl.forEach(function (x, i) { if (x.id === a.id) rg = i + 1; });
      var r = S.bdRegle.dis && S.bdRegle.dis[cle(m, a.id)], t = '';
      if (cl.length > 1 && rg > 0) t += ' · rang ' + rg + '/' + cl.length;
      if (r && r.serie > 0) t += ' · ' + r.serie + ' erreur' + (r.serie > 1 ? 's' : '') + ' de suite';
      if (r && r.prep) t += ' · remplaçant prêt';
      return t;
    } catch (e) { return ''; }
  }

  // ENVELOPPES des trois portes de 03 (une fois chacune ; l'originale reste sous ._avant)
  var G = (typeof globalThis !== 'undefined') ? globalThis : window;
  function enveloppe() {
    var n = 0;
    try {
      var c0 = G._dcConsensus;   // la décision commune : celle des bots ; les pesées d'avant restent calculées et notées par l'originale (ps._dcVj)
      if (typeof c0 === 'function' && !c0._bd) {
        var c1 = function (pair, voteOf, composite) {
          var anc = c0.apply(this, arguments);
          try { var B = decide(pair, voteOf, anc); if (B) return B; } catch (e) { try { window._decErr && window._decErr(e); } catch (_e) {} }
          return anc;
        };
        c1._bd = true; c1._avant = c0; G._dcConsensus = c1; n++;
      }
      var f0 = G._fitCurrent;    // la fitness « telle qu'elle doit être » d'un bot de la règle ou d'un disciple assis = la valeur en place (son T$)
      if (typeof f0 === 'function' && !f0._bd) {
        var f1 = function (a) {
          try { if (gouverne(a) && isFinite(Number(a.fitness))) return Number(a.fitness); } catch (e) {}
          return f0.apply(this, arguments);
        };
        f1._bd = true; f1._avant = f0; G._fitCurrent = f1; n++;
      }
      var t0 = G._thNote;        // le seuil appris ne note que les décisions des BOTS : en repli (décision d'avant en service), rien n'est noté — jamais deux décideurs dans la même liste
      if (typeof t0 === 'function' && !t0._bd) {
        var t1 = function (pair) {
          try { var ps = actif() && S.pairStates && S.pairStates[pair], d = ps && ps._bd; if (d && d.repli && FRAIS[pair]) return false; } catch (e) {}
          return t0.apply(this, arguments);
        };
        t1._bd = true; t1._avant = t0; G._thNote = t1; n++;
      }
      var e0 = G._evoOk;         // un disciple assis n'est pas recyclé par un déclencheur automatique de l'Évolueur (A à E) ; « Faire évoluer » de Rams ne passe pas par ici
      if (typeof e0 === 'function' && !e0._bd) {
        var e1 = function (a, dflt) {
          try { if (a && assis(a.id)) return false; } catch (e) {}
          return e0.apply(this, arguments);
        };
        e1._bd = true; e1._avant = e0; G._evoOk = e1; if (typeof window !== 'undefined') window._evoOk = e1; n++;
      }
    } catch (e) {}
    return n;
  }
  enveloppe();

  if (typeof window !== 'undefined') {
    window._bdDecide = decide; window._bdPhoto = photo; window._bdJuge = juge; window._bdGouverne = gouverne; window._bdAssis = assis;
    window._bdOpp = oppose; window._bdLigne = ligne; window._bdTient = tient; window._bdMuet = muet; window._bdLecon = lecon;
    if (!window._bdLectures || typeof window._bdLectures !== 'object') window._bdLectures = {};   // lectures propres d'un bot : { botId: function (pair) → [[clé, sens], …] } (12c)
    window._bdRegle = { PAIE_MAX: PAIE_MAX, RETRAIT_MAX: RETRAIT_MAX, ECHELON: ECHELON, SERIE_ECHELON: SERIE_ECHELON, PLAFOND_DISCIPLE: PLAFOND_DISCIPLE, PLAFOND_BOT: PLAFOND_BOT,
      enveloppe: enveloppe, voteBot: voteBot, credibilite: credibilite, credLecture: credLecture, classement: classement, classementBots: classementBots, remplacer: remplacer, finPeriode: finPeriode, tenir: tenir, actif: actif, bilan: bilan };
  }
  if (typeof setInterval === 'function') {
    var boot = setInterval(function () { if (typeof window !== 'undefined' && window._stateReady === true) { clearInterval(boot); tenir(); } }, 500);
    setInterval(function () { enveloppe(); if (typeof window !== 'undefined' && window._stateReady === true) tenir(); }, 20000);
  }
})();
