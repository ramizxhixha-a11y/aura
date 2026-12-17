// [GO PLAN · 17/12/2026] VERSION 20261217a · LE RE SUIT LE BOT TENDANCE (Rams 17/12 « Ok go plan »). Quand l'exécuteur est en mode « tendance »
//   (serveur/reel.js) : les bots n'achètent plus en réel (peutOuvrir le dit, aucune demande) ; une position achetée par le Bot Tendance (statut.pos[m].tendance)
//   naît dans le RE comme une position de la voix tendance (_voix 'tendance', auto:false, comme 15b) : ni TP, ni SL, ni perte max, ni trailing, ni sortie des
//   bots — 02 closePosition et vendre() ci-dessous la leur refusent ; la ferment : sa sortie de tendance (vendue par l'exécuteur, close ici { voix } au net
//   RÉEL, sans juge), ton ✕ / « tout fermer » ({ main }), l'Urgence et le Bunker s'il est réglé pour fermer ({ urgence }, comme 15b), « jamais sous zéro »
//   ({ solvabilite }). Fiscal : spéculatif (16, la voix).
// [GO MAN RÉEL · 12/12/2026] VERSION 20261212a · TON ACHAT À LA MAIN EN RE = UN VRAI ORDRE BITVAVO, SÉPARÉ DES ACHATS D'AURA (Rams 07/12 : « les achats AUTO
//   d'AURA et mes achats manuels sont deux choses différentes » ; 12/12 « go MAN réel »). La fiche MAN de ta tablette envoie un ordre SIGNÉ « reel / acheter »
//   (19e) ; sur la page du serveur, demanderMain() note ta fiche (mise, objectif, stop, consignes) dans w._re.main — JAMAIS dans les décisions des bots remises
//   à l'exécuteur : c'est le lanceur qui revérifie TA signature et achète (serveur/reel.js acheterMain). La position naît à l'achat confirmé (statut.pos[m].main),
//   aux chiffres réels, « à toi » : auto:false (un bot ne la ferme pas : 02, vendre()), objectif / stop de ta fiche posés sur le prix réellement payé,
//   consignes (perte max, durée) surveillées par 09e, régime fiscal du trade manuel (16). Ton ✕, ton objectif, ton stop, tes consignes → vente réelle (chemin
//   de go RE bots). Rien n'est appris par les bots d'un trade qui n'est pas leur décision. Un refus de l'exécuteur est dit au journal, sans position.
// [GO RE BOTS · 11/12/2026] VERSION 20261211e · js/19g-re-bots.js — LE RE = LES BOTS D'AURA AVEC TON VRAI ARGENT, SUR BITVAVO
// Rams (11/12 02:39) : « Dans le RE je ne veux pas du virtuel, c'est le principe » ; (02:43) « tu oublies la base de la raison de création d'AURA ».
// Avant : les bots du RE comptaient sur un portefeuille VIRTUEL (1 145,42 $) et l'argent réel suivait la poche tendance. Ici :
//   • OUVRIR — quand le consensus des bots décide d'ouvrir en RE (09c autoOpenPosition, après sa porte : seuil appris après frais Bitvavo de la paire),
//     AUCUNE position n'est créée : la décision part à l'exécuteur du serveur (serveur/reel.js, par 19e pourLanceur) — demander(). La position du RE
//     n'existe qu'à la réponse de Bitvavo, avec la quantité et le coût RÉELS (frais compris) — creer(). Achat refusé ou sans réponse : rien, et c'est dit.
//   • FERMER — toute fermeture du RE (bots, protections, ton ✕ : 02 closePosition) devient une VENTE demandée à Bitvavo — vendre() ; la position n'est
//     fermée dans l'app qu'une fois vendue, au résultat RÉEL de la vente (reçu − payé, frais des deux côtés) — finir() : c'est ce résultat que les bots apprennent.
//   • LE PORTEFEUILLE DU RE = TON COMPTE BITVAVO — comptes() : trading = l'argent libre (euros au prix USDC-EUR de Bitvavo + USDC ; 1 USDC = 1 $), moins ce
//     que tes règles mettent de côté (caisse, dépôt fiscal) ; positions = celles que Bitvavo tient ; ni levier ni réserve (comptant, frais payés dans l'ordre).
//     L'ancien portefeuille virtuel est GARDÉ dans une archive (w._re.archive : rien n'est effacé), plus lu par rien.
//   • Bitvavo est au comptant : LONG seulement. Un signal baissier des bots FERME une position, il n'en ouvre pas (dit au journal, pas un refus muet).
// Ce module ne passe AUCUN ordre : il parle à l'exécuteur du lanceur (5 s), qui garde ses propres plafonds (armé + AUTO pour acheter, jamais plus que le
// solde, jamais les cryptos de Rams, 14 achats par jour). Tout se passe sur la page du SERVEUR ; les écrans (tablette, téléphone) reçoivent le
// portefeuille du RE par le lien (19c), comme les autres modes.
(function () {
  'use strict';
  if (typeof window === 'undefined' || window._reBots) return;
  var V = '20261217a', MODE = 'real';
  var role = (window.__AURA_ROLE === 'serveur') ? 'serveur' : 'ecran';
  // un statut de l'exécuteur de plus de 60 s (il arrive toutes les 5 s) : rien n'est demandé ni rapproché — même borne que la relecture du solde (reel.js SOLDE_MS)
  var STATUT_MAX_MS = 60000;
  // une décision sans achat, ni refus, ni attente : retirée après 2 × le délai au bout duquel l'exécuteur la refuse lui-même (reel.js DEMANDE_MAX_MS = 120 s)
  var SANS_REPONSE_MS = 240000;
  // un écart du compte, hors ventes d'AURA, de plus de 1 % entre deux relèves = un virement (dépôt ou retrait), neutre pour le P&L. Source : le seul
  // autre mouvement est le cours euro / dollar de tes euros libres, très en dessous de 1 % sur les 60 s qui séparent deux lectures du solde.
  var DEPOT_PCT = 1;
  var fin = false, dits = {};
  var num = function (x) { var v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
  var pos0 = function (x) { var v = num(x); return v > 0 ? v : 0; };
  var txt = function (x, n) { return String(x === undefined || x === null ? '' : x).replace(/\s+/g, ' ').slice(0, n || 200); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function table() { try { return (typeof COUT_RE_BITVAVO !== 'undefined') ? COUT_RE_BITVAVO : null; } catch (e) { return null; } }
  function marche(pair) { var T = table(), c = T ? T[pair] : null; return (c && c[0] !== 'USDC-EUR') ? c[0] : null; }
  function paireDe(m) { var T = table(), r = null; if (T) Object.keys(T).forEach(function (p) { if (T[p][0] === m && m !== 'USDC-EUR') r = p; }); return r; }
  function st() { try { var s = S.reelBitvavo; return (s && typeof s === 'object') ? s : null; } catch (e) { return null; } }
  function W() { try { return (typeof _walletFor === 'function') ? _walletFor(MODE) : null; } catch (e) { return null; } }
  function etat(w) {
    if (!w._re || typeof w._re !== 'object' || w._re.v !== 1) w._re = { v: 1, dem: {}, archive: null, base: null };
    if (!w._re.dem || typeof w._re.dem !== 'object') w._re.dem = {};
    if (!w._re.main || typeof w._re.main !== 'object') w._re.main = {};   // [GO MAN RÉEL] tes achats à la main en attente de la réponse de Bitvavo (paire → fiche)
    return w._re;
  }
  function heure() { try { return (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString(); } catch (e) { return ''; } }
  function journal(icon, desc) {
    try { if (!Array.isArray(S.chainLog)) return; S.chainLog.push({ icon: icon, desc: desc, hash: Math.random().toString(36).slice(2, 8), time: heure() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); } catch (e) {}
  }
  function dire(cle, icon, desc) { var t = Date.now(); if (t - (dits[cle] || 0) < 600000) return; dits[cle] = t; journal(icon, desc); }   // une même raison : au plus toutes les 10 min
  // bascule de contexte vers le RE (synchrone, comme 15b inEV / 19b / 10f _lossCapSweep) ; l'écran est rendu à son mode après
  function dansRE(fn) {
    var disp = S.tradingMode, sw = (disp !== MODE), b0 = window._bgResolve, f0 = window._bgFrom;
    if (sw) { window._bgFrom = disp; S.tradingMode = MODE; window._bgResolve = true; }
    try { return fn(); } finally { if (sw) { S.tradingMode = disp; window._bgResolve = b0; window._bgFrom = f0; } }
  }
  var usd = function (x, q, u) { return q === 'EUR' ? x / u : x; };   // u = prix USDC-EUR de Bitvavo (euros pour 1 USDC) ; 1 USDC = 1 $
  // l'exécuteur répond, en mode bots, clé liée, solde et prix lus
  // … et le solde a été relu APRÈS le dernier ordre (reel.js remet soldesAt à 0 à chaque ordre : un statut au solde d'avant l'ordre n'est pas rapproché)
  function pret(s) { s = s || st(); return !!(s && (s.mode === 'bots' || s.mode === 'tendance') && s.lie === true && s.soldes && typeof s.soldes === 'object' && num(s.soldesAt) > 0 && num(s.usdcEur) > 0 && Math.abs(Date.now() - num(s.t)) < STATUT_MAX_MS); }
  // le RE est-il passé sur Bitvavo ? oui dès que l'exécuteur suit les bots, et pour toujours une fois l'ancien portefeuille archivé (gardé avec le
  // portefeuille : vrai dès le rechargement de la page, avant même le 1er statut)
  function reel() { var s = st(); if (s && s.mode === 'bots') return true; try { var w = W(); return !!(w && w._re && w._re.archive); } catch (e) { return false; } }
  function reelOuTendance() { var s = st(); return !!(s && s.mode === 'tendance') || reel(); }   // [GO PLAN] le Bot Tendance tient aussi le RE sur Bitvavo

  // ══════════ LE PORTEFEUILLE DU RE = LE COMPTE BITVAVO ══════════
  function engage(w) { var e = 0; (w.openPositions || []).forEach(function (p) { if (p && p._re) e += pos0(p.stakeUsdt); }); return e; }
  function libreUsd(s) { var u = num(s.usdcEur); return pos0(s.soldes.EUR) / u + pos0(s.soldes.USDC); }
  function decaler(w, x) {   // un virement : les repères du P&L (session, jour, semaine, mois) et les fonds propres bougent du même montant
    if (typeof w._startPortfolio === 'number' && isFinite(w._startPortfolio)) w._startPortfolio += x;
    var P = w.pnlPeriod; if (P && typeof P === 'object') ['todayStartPortfolio', 'weekStartPortfolio', 'monthStartPortfolio'].forEach(function (k) { if (typeof P[k] === 'number' && isFinite(P[k])) P[k] += x; });
    w.ownFundsInjected = Math.max(0, (num(w.ownFundsInjected) || 0) + x);
  }
  function comptes(s) {
    s = s || st(); if (!pret(s)) return false;
    var w = W(); if (!w) return false;
    var E = etat(w); if (!E.archive) return false;
    var libre = libreUsd(s), eng = engage(w), pf = libre + eng;
    // dépôt ou retrait sur Bitvavo : l'écart du compte (au coût) que les ventes d'AURA n'expliquent pas. Mesuré seulement AU CALME — aucune décision en
    // attente, aucune vente demandée, aucun ordre à l'issue inconnue : pendant une vente le solde et les positions ne bougent pas au même instant
    // (relecture du 11/12 : le produit d'une vente lu avant sa confirmation passait pour un « dépôt », et le résultat du trade sortait du P&L).
    var calme = !Object.keys(E.dem).length && !Object.keys(E.main).length && !(w.openPositions || []).some(function (p) { return p && p._re && p._re.vente; }) && !(s.attente && typeof s.attente === 'object' && Object.keys(s.attente).length);
    if (calme) {
      if (E.base && isFinite(num(E.base.pf))) {
        var u = num(s.usdcEur), net = num(E.base.estime) || 0;   // estime : résultat estimé des positions closes sans vente confirmée depuis le dernier repère (finir)
        (Array.isArray(s.ventes) ? s.ventes : []).forEach(function (v) { if (v && num(v.t) > num(E.base.t)) net += usd(num(v.net) || 0, v.q, u); });
        var ext = pf - num(E.base.pf) - net;
        if (Math.abs(ext) > Math.max(1, num(E.base.pf)) * DEPOT_PCT / 100) {
          decaler(w, ext);
          journal('💶', 'RE · ' + (ext > 0 ? 'dépôt sur ton compte Bitvavo : +' : 'retrait de ton compte Bitvavo : −') + r2(Math.abs(ext)).toFixed(2) + ' $ (neutre pour le P&L du RE)');
        }
      }
      E.base = { pf: pf, t: num(s.t), estime: 0 };
    }
    if (pos0(w.leverage) > 0) dire('levier', '⚠', 'RE · levier remis à ×0 : Bitvavo est au comptant, le RE n\'emprunte pas');
    w.leverage = 0; w.leverageReserve = 0; w.leverageBorrowed = 0; w._autoLevBorrowed = 0; w._autoLevBase = 0; w.antiNegReserve = 0; w._feesDue = 0;
    if (w.fees && typeof w.fees === 'object') w.fees.feeReserveAccount = 0;
    // ce que tes règles mettent de côté (part des gains en caisse, impôt au dépôt fiscal) reste DANS l'argent libre de Bitvavo : le trading est le reste
    var cash = pos0(w.cashAccount), fisc = pos0(w.fiscalReserveAccount);
    w.tradingAccount = Math.max(0, libre - cash - fisc);
    w.portfolio = cash + w.tradingAccount + eng;
    return true;
  }
  // une seule fois : l'ancien portefeuille VIRTUEL du RE va dans l'archive (rien n'est effacé), le RE repart du compte Bitvavo
  function archiver(w, E, s) {
    var virt = (w.openPositions || []).filter(function (p) { return p && !p._re; });
    E.archive = { t: Date.now(), quoi: 'portefeuille virtuel du RE d\'avant go RE bots (11/12/2026) : gardé, plus lu par rien',
      portfolio: num(w.portfolio) || 0, tradingAccount: num(w.tradingAccount) || 0, cashAccount: num(w.cashAccount) || 0, fiscalReserveAccount: num(w.fiscalReserveAccount) || 0,
      ownFundsInjected: num(w.ownFundsInjected) || 0, antiNegReserve: num(w.antiNegReserve) || 0, leverage: num(w.leverage) || 0, leverageReserve: num(w.leverageReserve) || 0,
      leverageBorrowed: num(w.leverageBorrowed) || 0, _startPortfolio: num(w._startPortfolio) || 0, totalTrades: num(w.totalTrades) || 0, winTrades: num(w.winTrades) || 0,
      pnlPeriod: (function () { try { return JSON.parse(JSON.stringify(w.pnlPeriod || null)); } catch (e) { return null; } })(), positions: virt };
    w.openPositions = (w.openPositions || []).filter(function (p) { return p && p._re; });
    var pf = libreUsd(s) + engage(w), u = num(s.usdcEur), K = s.K && typeof s.K === 'object' ? (num(s.K.val) > 0 ? num(s.K.val) : num(s.K.eur)) : NaN;
    w.cashAccount = 0; w.fiscalReserveAccount = 0;
    w.ownFundsInjected = K > 0 ? K / u : pf;   // ce que tu as mis sur Bitvavo pour AURA (la valeur du compte à l'armement), sinon le compte d'aujourd'hui
    w._startPortfolio = pf;
    if (!w.pnlPeriod || typeof w.pnlPeriod !== 'object') w.pnlPeriod = { day: 0, week: 0, month: 0, history: [] };
    ['todayStartPortfolio', 'weekStartPortfolio', 'monthStartPortfolio'].forEach(function (k) { w.pnlPeriod[k] = pf; });
    w.pnlHistory = [pf]; w.pnl24h = 0;
    // le Bunker du RE comparait le capital à sa référence d'AVANT (le virtuel) : à la bascule il aurait crié « capital −79 % » (relecture du 11/12).
    // Référence remise à zéro : 07 checkBunker la repose sur le compte réel à son passage suivant.
    if (w.bunker && typeof w.bunker === 'object' && w.bunker.active !== true) { w.bunker.capRef = 0; w.bunker.startCapital = 0; }
    journal('💶', 'RE · le portefeuille du RE est maintenant TON COMPTE BITVAVO (' + r2(pf).toFixed(2) + ' $) — l\'ancien portefeuille virtuel (' + r2(E.archive.portfolio).toFixed(2) + ' $) est gardé en archive, plus lu par rien');
  }

  // ══════════ OUVRIR : la décision des bots part à Bitvavo ══════════
  // appelé par 09c (mode RE) avant tout calcul : false = pas d'ouverture, et pourquoi (au journal, au plus toutes les 10 min par raison)
  function peutOuvrir(pair, side) {
    var w = W(); if (!w) return false;
    if (side !== 'long') { dire('short:' + pair, '↩', 'RE · ' + pair + ' : signal baissier — Bitvavo est au comptant (LONG seulement) : il ferme une position, il n\'en ouvre pas'); return false; }
    if (!marche(pair)) { dire('marche:' + pair, '🚫', 'RE · ' + pair + ' : pas de marché Bitvavo — pas d\'ouverture'); return false; }
    if (role !== 'serveur') { dire('role', '⏳', 'RE · les achats réels passent par le serveur d\'AURA : cet appareil n\'achète rien'); return false; }
    var s = st();
    if (s && s.mode === 'tendance') { dire('tendance', '📈', 'RE · le RE suit le BOT TENDANCE (go plan) : les bots n\'achètent plus en réel tant qu\'ils n\'ont rien prouvé — ' + pair + ' : aucun achat'); return false; }   // [GO PLAN]
    if (!pret(s)) { dire('pret', '⏳', 'RE · les bots voulaient acheter ' + pair + ' : l\'exécuteur Bitvavo ne répond pas (ou aucune clé liée) — aucun achat, aucune position'); return false; }
    if (s.arme !== true) { dire('arme', '🔒', 'RE · les bots voulaient acheter ' + pair + ' : argent réel DÉSARMÉ — aucun achat (« ▶ ARMER » dans la barre « Argent réel · Bitvavo »)'); return false; }
    if (!etat(w).archive) return false;   // le 1er rapprochement n'a pas encore eu lieu
    if (etat(w).dem[pair] || etat(w).main[pair]) return false;   // cette paire attend déjà la réponse de Bitvavo (décision des bots, ou ton achat à la main)
    return true;
  }
  function enAttente() { var w = W(); return w ? Object.keys(etat(w).dem).length : 0; }
  function enDemande(pair) { var w = W(), d = w ? etat(w).dem[pair] : null; return d ? d.pos : null; }
  // appelé par 09c (mode RE) à la place de S.openPositions.push : np = la position que les bots ont décidée (mise, votes, raisons)
  function demander(np) {
    var w = W(); if (!w || !np || typeof np !== 'object') return false;
    var E = etat(w), m = marche(np.pair), mise = r2(pos0(np.stakeUsdt));
    if (!m || np.side !== 'long' || !pret() || !(mise > 0) || E.dem[np.pair]) { comptes(); return false; }
    np._reDemande = true;
    E.dem[np.pair] = { id: String(np.id), m: m, t: Date.now(), mise: mise, pos: np };
    comptes();   // 09c a débité le trading et mis des frais de côté comme pour une position de l'app : les comptes du RE sont relus sur Bitvavo
    journal('📥', 'RE · achat demandé à Bitvavo · ' + np.pair + ' LONG · mise ' + mise.toFixed(2) + ' $ (décision des bots ' + np.id + ')');
    return true;
  }
  // ══════════ [GO MAN RÉEL · 12/12/2026] TON achat à la main : noté ici, acheté par le lanceur sur TA signature ══════════
  // appelé par 19e deposer (page du serveur) pour l'ordre signé « reel / acheter », déjà vérifié par 19b : id = l'id de l'ordre, a = ses arguments relus.
  // → { _err } (rien n'est remis au lanceur) ou { paire, mise }. Les mêmes gardes sont refaites par le lanceur sur le compte réel (reel.js acheterMain).
  function pctOk(x, max) { var v = num(x); return (v > 0 && v <= max) ? v : null; }
  function demanderMain(id, a) {
    if (role !== 'serveur') return { _err: 'cette page n\'est pas le serveur' };
    var w = W(); if (!w || !a || typeof a !== 'object') return { _err: 'portefeuille du RE illisible' };
    var pair = paireDe(String(a.m)), mise = r2(pos0(a.mise));
    if (!pair || !(w.pairStates && w.pairStates[pair])) return { _err: 'marché ' + txt(a.m, 16) + ' : pas une paire du RE' };
    if (!(mise > 0)) return { _err: 'mise invalide' };
    if (!pret() || !reelOuTendance()) return { _err: 'l\'exécuteur Bitvavo du serveur ne répond pas (ou aucune clé liée) : aucun achat' };
    var E = etat(w);
    if ((w.openPositions || []).some(function (p) { return p && p.pair === pair; })) return { _err: pair + ' : une position est déjà ouverte en RE — ferme-la d\'abord (✕)' };
    if (E.dem[pair] || E.main[pair]) return { _err: pair + ' : un achat attend déjà la réponse de Bitvavo' };
    E.main[pair] = { id: String(id), m: String(a.m), t: Date.now(), mise: mise, tpPct: pctOk(a.tpPct, 1000), slPct: pctOk(a.slPct, 1000), perteMaxPct: pctOk(a.perteMaxPct, 100), dureeMin: pctOk(a.dureeMin, 525600) };
    journal('📥', 'RE · achat À LA MAIN demandé à Bitvavo · ' + pair + ' LONG · mise ' + mise.toFixed(2) + ' $ (ton ordre signé ' + txt(id, 30) + ')');
    return { paire: pair, mise: mise };
  }
  // la position d'un achat à la main (f = ta fiche, null : position à toi adoptée — état restauré) : à toi, pas aux bots
  function modeleMain(f, b, pair) {
    return { id: String(b.id), pair: pair, side: 'long', auto: false, tp: null, sl: null, conviction: 0, _openAgents: [],
      _openReason: f ? 'Achat à la main · ordre signé de ton appareil' : 'Achat à la main tenu sur Bitvavo, adopté par le RE',
      _manOpenedAt: num(b.t) > 0 ? num(b.t) : Date.now(),
      // tes consignes : celles que ton ordre signé porte — celles que la boîte d'envoi t'a montrées —, rien d'autre : aucune valeur de repli posée par le
      // serveur (rien de réel n'est vendu sur une durée ou une perte que tu n'as pas vues). Position adoptée sans fiche (état restauré) : aucune consigne
      // (09e ne surveille que les positions qui en portent ; ta fiche permet de les poser)
      _manMaxLossPct: (f && f.perteMaxPct > 0) ? f.perteMaxPct : null, _manTimeoutMin: (f && f.dureeMin > 0) ? f.dureeMin : null,
      _mainFiche: f ? { tpPct: f.tpPct || null, slPct: f.slPct || null } : null };
  }
  // [GO PLAN · 17/12/2026] la position du Bot Tendance : celle de la voix tendance (15b) — ni objectif, ni stop, ni consignes, aucun vote des bots derrière
  function modeleTendance(b, pair) {
    return { id: String(b.id), pair: pair, side: 'long', auto: false, tp: null, sl: null, conviction: 0, _openAgents: [], _votes: {}, _voix: 'tendance', _voixT0: num(b.t0) > 0 ? num(b.t0) : null,
      _manMaxLossPct: null, _manTimeoutMin: null, _openReason: 'Bot Tendance · 28 j en hausse · LONG tenu jusqu\'au retournement (go plan)' };
  }
  // l'achat est confirmé par Bitvavo (b = statut.pos[m]) : la position du RE naît, aux chiffres réels. tpl = la décision des bots (null : position adoptée)
  function creer(w, tpl, b, m, u) {
    var pair = paireDe(m), base = num(b.base), cout = usd(num(b.cout), b.q, u);
    if (!pair || !(base > 0) || !(cout > 0)) return null;
    var t = num(b.t) > 0 ? num(b.t) : Date.now();
    var main = b.main === true;   // [GO MAN RÉEL] acheté sur TA signature (reel.js acheterMain) : jamais une position des bots, même adoptée
    var tend = !main && b.tendance === true;   // [GO PLAN] acheté par le Bot Tendance : jamais une position des bots
    var p = tpl || (main ? modeleMain(null, b, pair) : tend ? modeleTendance(b, pair) : { id: String(b.id), pair: pair, side: 'long', auto: true, tp: null, sl: null, conviction: 0, _openReason: 'position tenue sur Bitvavo, adoptée par le RE', _openAgents: [] });
    if (main) p.auto = false;
    if (tend) { p.auto = false; p._voix = 'tendance'; p._votes = {}; }
    delete p._reDemande;
    p.pair = pair; p.side = 'long'; p.entryPrice = cout / base; p.amount = base; p.stakeUsdt = cout; p.totalExposure = cout; p.currentVal = cout;
    p.levBorrowed = 0; p._levCash = 0; p._reservedAmount = 0; p._twap = null; p._holdCycles = 0; p._peakPnl = 0; p.pnl = 0; p.pnlUsdt = 0;
    p.openedAt = t; p.entryTs = t; p.entryTime = heure(); p._fxIn = u;   // cours $ → € reçu à l'achat : celui de Bitvavo (registre fiscal, 16)
    p._re = { m: m, id: String(b.id), q: String(b.q), base: base, cout: num(b.cout), base0: base, cout0: cout, t: t, adoptee: !tpl };
    if (tend) p._re.tendance = true;
    if (main) {   // objectif et stop de ta fiche (en % de distance), posés sur le prix RÉELLEMENT payé (frais compris)
      p._re.main = true;
      p._votes = {};   // aucun vote des bots derrière ton achat : à sa fermeture, personne n'est jugé sur une décision qui n'est pas la sienne (02 → 03 _agentPairVote)
      var F = p._mainFiche; delete p._mainFiche;
      if (F && F.tpPct > 0) p.tp = p.entryPrice * (1 + F.tpPct / 100);
      if (F && F.slPct > 0) p.sl = p.entryPrice * (1 - F.slPct / 100);
    }
    if (!Array.isArray(w.openPositions)) w.openPositions = [];
    w.openPositions.push(p);
    var ps = w.pairStates && w.pairStates[pair];
    if (ps && Array.isArray(ps.trades)) {
      ps.trades.push({ side: 'buy', type: 'open', amount: String(base), price: p.entryPrice, pnl: 0, stakeUsdt: cout, levBorrowed: 0, totalExposure: cout, pnlUsdt: null, fee: null, ts: t, time: heure() });
      if (ps.trades.length > 100) ps.trades.splice(0, ps.trades.length - 100);
    }
    journal(main ? '🎛️' : tend ? '📈' : '🟢', 'RE · ' + (main ? (tpl ? 'TON ACHAT À LA MAIN est passé sur Bitvavo' : 'ton achat à la main tenu sur Bitvavo, adopté') : tend ? 'ACHETÉ par le BOT TENDANCE sur Bitvavo' : tpl ? 'ACHETÉ sur Bitvavo' : 'position Bitvavo adoptée') + ' · ' + pair + ' LONG · ' + base + ' pour ' + r2(num(b.cout)).toFixed(2) + ' ' + txt(b.q, 5) + ' (frais compris) · ' + r2(cout).toFixed(2) + ' $');
    if (tpl && !main) { try { dansRE(function () { if (typeof recordDecisionCascade === 'function') recordDecisionCascade(pair, 'long', cout, 'auto'); }); } catch (e) {} }
    return p;
  }

  // ══════════ FERMER : une vente demandée à Bitvavo, close au résultat réel ══════════
  // appelé par 02 closePosition (mode RE) : true = la fermeture est devenue une demande de vente (ou l'était déjà) — closePosition s'arrête là
  function vendre(pos, botClose, a3) {
    if (fin) return false;                    // la fermeture finale, vente confirmée : closePosition fait son travail (finir)
    if (!pos || !pos._re) return false;       // position d'avant (virtuelle) : fermée comme avant, puis rangée à l'archive
    if (botClose && pos.auto !== true) return true;   // la règle de 02 : un bot ne ferme pas une position de Rams
    // [GO PLAN · 17/12/2026] le Bot Tendance : AVANT le filet de 02 (qui vient après ce crochet), seules ces fermetures deviennent une vente — aucune sortie
    // automatique (perte max, trailing, TP / SL, anti-zombie, rescue…) ne vend ce qu'il tient
    var x3 = (a3 && typeof a3 === 'object') ? a3 : {};
    if (pos._voix === 'tendance' && !(x3.voix === true || x3.urgence === true || x3.solvabilite === true || x3.main === true)) return true;
    if (pos._re.vente) return true;
    a3 = (a3 && typeof a3 === 'object') ? a3 : {};
    var so = (a3.sortie && (a3.sortie.k === 'tp' || a3.sortie.k === 'sl')) ? { k: a3.sortie.k, why: txt(a3.sortie.why, 80) } : null;
    pos._re.vente = { t: Date.now(), bot: botClose === true, a3: { urgence: a3.urgence === true, main: a3.main === true, solvabilite: a3.solvabilite === true, sortie: so } };
    journal('📤', 'RE · vente demandée à Bitvavo · ' + pos.pair + (so ? ' (' + (so.k === 'tp' ? 'objectif' : 'stop') + (so.why ? ' : ' + so.why : '') + ')' : a3.main === true ? ' (ton geste)' : a3.urgence === true ? ' (urgence)' : botClose === true ? ' (décision des bots)' : ''));
    return true;
  }
  // Bitvavo ne tient plus la position : elle est fermée dans l'app par closePosition (argent, historique, impôt, juges), au résultat RÉEL des ventes
  function finir(w, p, s, u) {
    var V0 = (Array.isArray(s.ventes) ? s.ventes : []).filter(function (v) { return v && String(v.id) === String(p._re.id); }), recu = 0;
    V0.forEach(function (v) { recu += usd(num(v.recu) || 0, v.q, u); });
    // « connu » seulement si les ventes notées couvrent TOUTE la quantité achetée : une vente partielle suivie d'un reste parti sans vente notée (vendu à
    // la main, sous le minimum) donnerait sinon « reçu d'une part − coût entier » = une fausse perte, apprise par les bots (relecture du 11/12)
    var vendu = 0; V0.forEach(function (v) { vendu += pos0(v.base); });
    var c0 = pos0(p._re.cout0), connu = V0.length > 0 && recu > 0 && c0 > 0 && vendu >= pos0(p._re.base0) * 0.999, dem = p._re.vente || null, a = {}, bot = false;
    var tend = p._voix === 'tendance' && !dem && connu;   // [GO PLAN] vendue par l'exécuteur à la sortie de la tendance : la voix la ferme, au net réel, sans juge
    if (tend) a.voix = true;
    else if (!dem || !connu) a.urgence = true;   // vendue sans décision de l'app (« Tout vendre », vente à la main) ou sans vente confirmée : la décision de personne, aucun juge
    else { if (dem.a3.urgence) a.urgence = true; if (dem.a3.main) a.main = true; if (dem.a3.solvabilite) a.solvabilite = true; if (dem.a3.sortie) a.sortie = dem.a3.sortie; bot = dem.bot === true; }
    try {
      dansRE(function () {
        // la position est close telle qu'elle a été ACHETÉE (une vente partielle l'avait réduite au reste) ; le trading est remis à ce qu'il était avant
        // que l'argent de la vente n'arrive (le solde de Bitvavo le compte déjà) : closePosition rend la mise et le résultat, le compte retombe juste
        var ps = S.pairStates && S.pairStates[p.pair], px = ps ? num(ps.price) : NaN;
        var rendu = connu ? recu : (px > 0 && num(p.entryPrice) > 0 ? c0 * px / num(p.entryPrice) : c0);
        if (!connu) { var E0 = etat(w); if (E0.base) E0.base.estime = (num(E0.base.estime) || 0) + (rendu - c0); }   // ce résultat estimé n'est pas un virement (comptes)
        if (c0 > 0) { p.stakeUsdt = c0; p.totalExposure = c0; p.currentVal = c0; if (pos0(p._re.base0) > 0) p.amount = p._re.base0; }
        S.tradingAccount = Math.max(0, libreUsd(s) - rendu - pos0(w.cashAccount) - pos0(w.fiscalReserveAccount));   // le solde lu APRÈS la vente, moins ce qu'elle a rendu
        if (connu) p._forcedExitPx = num(p.entryPrice) * (recu / c0);   // closePosition rend alors mise × (sortie / entrée − 1) = reçu − payé : le net réel
        fin = true;
        try { closePosition(p.id, bot, a); } finally { fin = false; }
      });
    } catch (e) { journal('⚠', 'RE · fermeture de ' + p.pair + ' dans l\'app : ' + txt(e && e.message, 120)); }
    if ((w.openPositions || []).indexOf(p) >= 0) { w.openPositions = w.openPositions.filter(function (q) { return q !== p; }); journal('⚠', 'RE · ' + p.pair + ' retirée de l\'app (Bitvavo ne la tient plus) sans avoir pu être close normalement'); }
    if (connu) journal('💶', 'RE · VENDU sur Bitvavo' + (tend ? ' (Bot Tendance : sortie de la tendance)' : '') + ' · ' + p.pair + ' · reçu ' + r2(recu).toFixed(2) + ' $ pour ' + r2(c0).toFixed(2) + ' $ payés · net ' + (recu - c0 >= 0 ? '+' : '−') + r2(Math.abs(recu - c0)).toFixed(2) + ' $ (frais Bitvavo compris)');
    else journal('⚠', 'RE · ' + p.pair + ' n\'est plus tenue sur Bitvavo, sans vente confirmée (vendue à la main ?) — close au prix du marché, résultat estimé, rien d\'appris');
  }

  // ══════════ LE RAPPROCHEMENT : à chaque statut de l'exécuteur (5 s), sur la page du serveur ══════════
  function rapprocher(s) {
    if (role !== 'serveur' || window._stateReady !== true) return false;
    if (!pret(s)) return false;
    var w = W(); if (!w) return false;
    var E = etat(w), u = num(s.usdcEur), now = Date.now(), tenues = (s.pos && typeof s.pos === 'object') ? s.pos : {};
    if (!E.archive) archiver(w, E, s);
    // 1. ce que Bitvavo tient : la position du RE existe, aux chiffres réels
    var parM = {}; (w.openPositions || []).forEach(function (p) { if (p && p._re && p._re.m) parM[p._re.m] = p; });
    Object.keys(tenues).forEach(function (m) {
      var b = tenues[m], pair = paireDe(m); if (!pair || !b || !b.id) return;
      var p = parM[m];
      if (p) {   // tenue ; après une vente partielle, la position de l'app ne porte plus que le reste (quantité et coût réels)
        if (String(p._re.id) === String(b.id) && num(b.base) > 0 && num(b.cout) > 0 && num(b.base) < num(p._re.base) * (1 - 1e-9)) {
          p._re.base = num(b.base); p._re.cout = num(b.cout);
          var c1 = usd(num(b.cout), b.q, u); p.amount = num(b.base); p.stakeUsdt = c1; p.totalExposure = c1; p.currentVal = c1;
        }
        return;
      }
      var d = E.dem[pair], f = E.main[pair];
      if (b.main === true) {   // [GO MAN RÉEL] ton achat à la main : la position est à toi (ta fiche si elle attendait, sinon adoptée à toi)
        var mien = !!(f && String(f.id) === String(b.id));
        creer(w, mien ? modeleMain(f, b, pair) : null, b, m, u); if (mien) delete E.main[pair];
        return;
      }
      if (d && String(d.id) === String(b.id)) { creer(w, d.pos, b, m, u); delete E.dem[pair]; }
      else creer(w, null, b, m, u);   // tenue sur Bitvavo, inconnue de l'app (état restauré, achat retrouvé) : adoptée — les bots décident de sa sortie
    });
    // 2. ce que Bitvavo ne tient plus : fermé pour de bon, au résultat réel ; une position sans achat réel (d'avant) : à l'archive
    (w.openPositions || []).slice().forEach(function (p) {
      if (!p) return;
      if (!p._re) { E.archive.positions = (E.archive.positions || []).concat([p]); w.openPositions = w.openPositions.filter(function (q) { return q !== p; }); journal('📦', 'RE · position virtuelle ' + txt(p.pair, 16) + ' rangée à l\'archive (aucun achat réel derrière elle)'); return; }
      var b = tenues[p._re.m];
      if (b && String(b.id) === String(p._re.id)) return;
      finir(w, p, s, u);
    });
    // 3. les décisions en attente : refusées (dit, rien d'appris), ou sans réponse
    Object.keys(E.dem).forEach(function (pair) {
      var d = E.dem[pair], r = (s.refus && typeof s.refus === 'object') ? s.refus[d.id] : null;
      if (r) { delete E.dem[pair]; journal('🚫', 'RE · achat ' + pair + ' NON exécuté par Bitvavo : ' + txt(r.pourquoi, 140) + ' — aucune position, rien d\'appris'); return; }
      if (s.attente && typeof s.attente === 'object' && s.attente[d.m] === d.id) return;   // achat à l'issue inconnue : Bitvavo tranche (reel.js trancher)
      if (now - num(d.t) > SANS_REPONSE_MS) { delete E.dem[pair]; journal('🚫', 'RE · achat ' + pair + ' sans réponse de l\'exécuteur : décision retirée — aucune position'); }
    });
    // 3b. [GO MAN RÉEL] tes achats à la main en attente : refusés (dit, aucune position), à l'issue inconnue (Bitvavo tranche), ou sans réponse
    Object.keys(E.main).forEach(function (pair) {
      var f = E.main[pair], r = (s.refus && typeof s.refus === 'object') ? s.refus[f.id] : null;
      if (r) { delete E.main[pair]; journal('🚫', 'RE · TON achat à la main ' + pair + ' NON exécuté par Bitvavo : ' + txt(r.pourquoi, 140) + ' — aucune position'); return; }
      if (s.attente && typeof s.attente === 'object' && s.attente[f.m] === f.id) return;
      if (now - num(f.t) > SANS_REPONSE_MS) { delete E.main[pair]; journal('🚫', 'RE · ton achat à la main ' + pair + ' sans réponse de l\'exécuteur : demande retirée — aucune position'); }
    });
    comptes(s);
    return true;
  }
  // ce que la page remet à l'exécuteur (19e pourLanceur) : les décisions des bots du RE
  function pourLanceur() {
    if (role !== 'serveur' || window._stateReady !== true) return null;
    var w = W(); if (!w) return null;
    var E = etat(w), o = { ouvrir: [], fermer: [] }, s = st(), att = (s && s.attente && typeof s.attente === 'object') ? s.attente : {};
    // RE mis en pause ou passé en MANU depuis la décision : elle est retirée avant d'être remise (l'exécuteur ne voit pas le play du RE) — sauf un achat
    // déjà envoyé dont Bitvavo n'a pas encore dit l'issue
    var joue = true; try { joue = S.botAutoMode !== false && (typeof _isModeRunning !== 'function' || !!_isModeRunning(MODE)); } catch (e) {}
    Object.keys(E.dem).forEach(function (pair) {
      var d = E.dem[pair]; if (!d) return;
      if (!joue && att[d.m] !== d.id) { delete E.dem[pair]; journal('🚫', 'RE · achat ' + pair + ' retiré avant l\'envoi : RE en pause ou MANU — aucune position'); return; }
      // [GO SÉANCES LECTURE · 16/12/2026] heure agitée : le facteur de mise de la séance (12f : ÷ agitation, < 1), lu sur la décision VIVANTE (10f le pose sur
      // np._seance APRÈS 09c → demander — relecture N1) ; l'exécuteur l'applique à la mise envoyée, après la part d'une paire (serveur/reel.js) ; absent = d'avant
      if (d.m && d.id && num(d.t) > 0 && num(d.mise) > 0) { var _o = { m: d.m, id: String(d.id), t: num(d.t), mise: num(d.mise) }, _f = (d.pos && d.pos._seance) ? num(d.pos._seance.f) : 0; if (_f > 0 && _f < 1) _o.f = _f; o.ouvrir.push(_o); }
    });
    (w.openPositions || []).forEach(function (p) { if (p && p._re && p._re.vente && p._re.m && p._re.id) o.fermer.push({ m: p._re.m, id: String(p._re.id) }); });
    return o;
  }

  window._reBots = Object.freeze({ V: V, role: role, reel: reelOuTendance, pret: function () { return pret(); }, peutOuvrir: peutOuvrir, enAttente: enAttente, enDemande: enDemande, demander: demander, demanderMain: demanderMain,
    vendre: vendre, enFin: function () { return fin; }, statut: rapprocher, pourLanceur: pourLanceur, comptes: function () { return comptes(); }, marche: marche, paireDe: paireDe });
})();
