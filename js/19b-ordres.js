// [GO MAN TÉLÉPHONE · 14/12/2026] VERSION 20261214c · ordre « reel » : + action « autoriser » { k, oui } — la tablette qui a lié la clé autorise (ou retire) un
//   autre appareil épinglé à ACHETER à la main en RE (Rams 14/12 : « faire la même chose avec mon GSM comme la tablette ») ; arguments relus ; le lanceur
//   revérifie le texte signé et que l'ordre vient bien de la tablette liée (serveur/reel.js autoriser).
// [GO RÉVEIL · 12/12/2026] VERSION 20261212b · + ordre « reveil » (AURA réveille Claude : brancher le jeton CHIFFRÉ de sa tâche planifiée pour le lanceur, essai,
//   oublier) : la page le vérifie comme les autres puis remet le TEXTE signé à 19h ; le lanceur (serveur/reveil.js) le revérifie — aucun geste d'argent.
// [GO MAN RÉEL · 12/12/2026] VERSION 20261212a · ordre « reel » : + action « acheter » { m, mise, tpPct, slPct, perteMaxPct, dureeMin } — l'achat à la main de Rams en
//   RE (fiche MAN → 19e acheter) ; arguments relus un par un ; le lanceur revérifie le texte signé et achète (serveur/reel.js acheterMain). resume() dit la
//   réponse d'un ordre « argent réel » (avant : « clé appairée ✓ »).
// [GO RÉEL · 07/12/2026] VERSION 20261207g · + ordre « reel » (argent réel Bitvavo : lier une clé CHIFFRÉE pour le lanceur, lire, essai, armer, désarmer, tout vendre, oublier) : la page le
//   vérifie comme les autres puis remet le TEXTE signé à 19e ; le lanceur (serveur/reel.js) le revérifie et agit — la page ne voit jamais la clé en clair.
// [BOUTON ▶ / ⏸ · 06/12/2026 21:00] VERSION 20261206i · bouton() : serveur pas encore lu → le drapeau de la copie (plus « rien ») ; appelé aussi par 01 startSim et 19
// (Rams : « le bouton play ou pause est instable quand il y a une synchronisation » — 28 bascules ▶/⏸ et 16 toasts en 8 s après une synchro, rejeu/sonde_lien.js).
// [GO SYNCHRONISATION · 06/12/2026] VERSION 20261206h · un ordre part d'abord par le LIEN DIRECT (19c, ≈ 1 s) ; sans réponse, le MÊME ordre (même id, même
// signature) part par aura-pont comme avant — le serveur ne l'exécute jamais deux fois (19b recevoir « déjà exécuté », cache des réponses du lanceur).
// + bonjour(corps) : signe le « bonjour » du lien (forme vérifiée ici : ni commande ni id, il ne peut pas servir d'ordre) ; suivreAuto(on) : la copie suit
// AUTO / MANU vus par le lien (setBotMode rejoué garde ouverte, comme une réponse d'ordre) ; bouton exporté (▶ / ⏸ repeint à chaque trame).
// [GO TÉLÉCOMMANDE · 06/12/2026] VERSION 20261206f · ordres « transferer » (caisse ↔ trading, 02 confirmTransfer) et « injecter » (fonds fiat
// → caisse, 02 confirmFiatInject) : l'ARGENT aussi part au serveur. La tablette fait tourner les contrôles de 02 sur sa copie et montre le
// texte exact de 02 (levier rendu, intérêts, index remis à ×0) dans la boîte d'envoi ; le serveur rejoue la fonction de 02 avec les valeurs
// de l'ordre, sans redemander, mais REFUSE si le levier qu'il trouve (index, dette) n'est pas celui que la tablette a fait confirmer (règle 9).
// [GO TÉLÉCOMMANDE · 06/12/2026] VERSION 20261206e · ordre « regler » : les RÉGLAGES aussi partent au serveur (liste fermée REGLAGES ci-dessous)
// [SERVEUR PHASE 2 · 05/12/2026] VERSION 20261205d · js/19b-ordres.js — ORDRES SIGNÉS : la tablette ÉCRAN commande le serveur (go serveur phase 2)
// Depuis go serveur, AURA tourne sur le serveur et la tablette est un écran (19-cerveau) : ses boutons n'agissaient plus sur rien. Ce module fait
// partir AU SERVEUR ces gestes de Rams, et eux seuls :
//   • AUTO / MANU (02 setBotMode : bouton de l'en-tête, « ⏸ Pause bot », fin des vacances)          → ordre « auto »   { on }
//   • ▶ / ⏸ du mode affiché (01 toggleSim)                                                          → ordre « play »   { mode, on }
//   • ✕ d'une position (02 closePosition avec { main: true })                                       → ordre « fermer » { mode, id, bot }
//   • ouverture par la fiche MAN (10e _openManTrade)                                                 → ordre « ouvrir » { mode, paire, sens, mise, levier, tpPct, slPct, perteMaxPct, dureeMin }
// Sur l'écran, tout AUTRE geste d'argent (02 openPosition, closePosition sans { main }) est refusé : la copie affichée ne trade pas.
// Côté serveur, chaque ordre passe par la fonction du geste lui-même : setBotMode, startSim / stopSim (drapeau du mode), closePosition(id, bot,
// { main: true }) comme le ✕, _openManTrade(paire, sens, valeurs de la fiche) — dans le portefeuille du mode visé (bascule de contexte comme 15b / 04).
// SÉCURITÉ — qui peut faire agir le serveur :
//   • un ordre n'est exécuté que SIGNÉ (ECDSA P-256, SHA-256) par une clé dont la partie publique est ÉPINGLÉE dans serveur/cerveau.json (« cles »),
//     dans le DÉPÔT DU CODE, relu à chaque ordre : ni le PAT d'aura-pont (tablette, serveur), ni la session Claude ne peuvent signer ; épingler une
//     clé = une livraison, sur le « oui » de Rams après avoir comparé le code que montre sa tablette ;
//   • la clé privée naît sur la tablette NON EXTRACTIBLE (WebCrypto) et vit dans IndexedDB « aura_ordres » : aucun export, aucun backup ne la contient ;
//   • ce qui est signé = le TEXTE EXACT de l'ordre (« corps ») : id (= nom du fichier), commande, date, validité, arguments. Le serveur vérifie la clé
//     épinglée, la signature, l'id, la date (validité ≤ 3 min, futur ≤ 5 min) et n'exécute jamais deux fois un id (« aura_ordres_faits », AVANT d'agir) ;
//   • liste FERMÉE : auto, play, fermer, ouvrir, appairer (n'agit pas : montre la clé) ; arguments relus un par un (types, listes) ;
//   • rien de ce qui vient d'aura-pont n'est exécuté comme du code : JSON relu, affiché par textContent.
//   LIMITES dites : tout script servi par la même origine (ramizxhixha-a11y.github.io) peut SE SERVIR de la clé (pas la lire), comme du PAT ;
//   tablette perdue ou changée = retirer sa clé de cerveau.json (une livraison).
// TRANSPORT : aura-pont. La tablette dépose ordres/<id>.json PAR son pont (17b _pont.ecran : chemins fermés, ce module ne voit jamais le PAT) ; le
// LANCEUR du serveur (serveur/aura-serveur.js) relève ordres/ toutes les 3 s, remet le TEXTE à la page (recevoir), écrit ordres-faits/<id>.json
// et retire l'ordre ; la tablette lit la réponse toutes les 1,5 s et la dit. [VITESSE · 05/12 22:52 « très lent »] mesuré sur aura-pont avant :
// 12 à 31 s (relèves de 10 s et 5 s, cerveau.json relu avant chaque boîte) ; visé : ≈ 5 à 8 s (chaque écriture GitHub coûte ≈ 1 s).
// [CORRECTIF 05/12 22:24 · « quand je mets play rien ne se passe »] sur l'écran, le bouton ▶ / ⏸ montrait le moteur LOCAL (toujours arrêté → ▶) : Rams a
// appuyé pour lancer EV et AA qui tournaient sur le serveur → deux PAUSES (*app*). Désormais : l'état d'un mode SUR LE SERVEUR = le plus frais de la
// réponse au dernier ordre play (heure du serveur) et d'etat.json (écrit toutes les 5 min) — joue(m) ; le bouton le montre (relu chaque seconde) ; le sens
// d'un ▶ en vient ; inconnu (etat.json pas encore lu) → rien ne part. Le bandeau de 19 lit le même joue().
// [GO TÉLÉCOMMANDE · 06/12/2026] Rams : « je dois pouvoir gérer de ma tablette et téléphone tout ce que je veux ». Ordre « regler » { mode, fn, a } : UNE
// fonction de réglage de l'app, de la liste FERMÉE REGLAGES, avec ses arguments relus un par un (pas de temps EV / RE, paires EV / RE, part des
// gains vers la caisse, levier) ; le serveur appelle la fonction elle-même, dans le portefeuille du mode visé (dansMode), sauve, relit la valeur.
// Sur l'écran, ces fonctions sont enveloppées (gardes() : window.<fn>, ce que lisent les onclick) : le geste part au serveur, la copie ne change
// qu'à la réponse (la fonction est alors rejouée ici, garde ouverte — applique). Rien d'autre : un nom hors liste est refusé des deux côtés.
(function () {
  'use strict';
  if (typeof window === 'undefined' || window._auraOrdres) return;

  var V = '20261214c';
  var CMDS = ['auto', 'play', 'fermer', 'ouvrir', 'appairer', 'regler', 'transferer', 'injecter', 'reveil', 'reel'], MODES = ['sim', 'paperReal', 'real'], LAB = { sim: 'AA', paperReal: 'EV', real: 'RE' };
  var CONF = 'serveur/cerveau.json', IDB = 'aura_ordres', LS_FAITS = 'aura_ordres_faits';
  var TTL_S = 180, TTL_MAX_S = 300, FUTUR_MS = 300000, FICHIER_MAX = 4096, CORPS_MAX = 1500, FAITS_MAX = 500;
  var PAS_MS = 5000, REP_MS = 1500, EPINGLE_MS = 300000, ATTENTE_MS = 200000, T_RESEAU = 20000, REFUS_MS = 30000;   // REP_MS : relève de la réponse d'un ordre ; EPINGLE_MS : « ma clé est épinglée » relu au plus toutes les 5 min (le SERVEUR vérifie à chaque ordre)
  var RE_ID = /^\d{8}-\d{6}-[a-z0-9]{6}$/, RE_KID = /^[0-9a-f]{16}$/, RE_B64U = /^[A-Za-z0-9_-]{43}$/, RE_SIG = /^[A-Za-z0-9_-]{86}$/, RE_POS = /^[A-Za-z0-9_-]{1,40}$/;
  var role = (window.__AURA_ROLE === 'serveur') ? 'serveur' : 'tablette';
  // [GO TÉLÉCOMMANDE · 06/12/2026] la liste FERMÉE des réglages pilotables à distance : nom → arguments permis, libellé, valeur relue après
  var TFS = ['5m', '15m', '1h', '4h', '1j'], RE_PAIRE = /^[A-Z0-9]{2,12}\/[A-Z]{3,5}$/;
  var SENS = ['cash2trade', 'trade2cash'], DEVISES = ['EUR', 'USD', 'GBP', 'CHF', 'CAD', 'AUD', 'JPY', 'CNY'], MONTANT_MAX = 1e7;   // DEVISES : la liste du choix de 02 openFiatInjectModal
  var tfOk = function (a) { return (a.length === 1 && TFS.indexOf(a[0]) >= 0) ? [a[0]] : null; };
  var paireOk = function (a) { return (a.length === 1 && RE_PAIRE.test(String(a[0]))) ? [String(a[0])] : null; };
  var pasOk = function (pas) { return function (a) { return (a.length === 1 && pas.indexOf(a[0]) >= 0) ? [a[0]] : null; }; };
  var REGLAGES = {
    setPaperRealTimeframe: { ok: tfOk, lab: function (a) { return 'pas de temps de l\'EV → ' + a[0]; }, lu: function () { return S.paperRealTimeframe; } },
    setRealTimeframe:      { ok: tfOk, lab: function (a) { return 'pas de temps du RE → ' + a[0]; }, lu: function () { return S.realTimeframe; } },
    togglePaperRealPair:   { ok: paireOk, lab: function (a) { return 'paire ' + a[0] + ' de l\'EV : marche / arrêt'; }, lu: function (a) { return !!(S.paperRealActivePairs && S.paperRealActivePairs[a[0]]); } },
    toggleRealPair:        { ok: paireOk, lab: function (a) { return 'paire ' + a[0] + ' du RE : marche / arrêt'; }, lu: function (a) { return !!(S.realActivePairs && S.realActivePairs[a[0]]); } },
    changeProfitSplit:     { ok: pasOk([-5, 5]), lab: function (a) { return 'part des gains vers la caisse ' + (a[0] > 0 ? '+' : '') + a[0] + ' %'; }, lu: function () { return S.profitSplitCaissePct; } },
    changeLeverage:        { ok: pasOk([-1, 1]), lab: function (a) { return 'levier ' + (a[0] > 0 ? '+' : '') + a[0]; }, lu: function () { return S.leverage; } }
  };

  // état PUBLIC (objet simple, peint dans le bandeau ; relu par les bancs)
  var st = { v: V, role: role, cle: null, epinglee: null, enCours: null, dernier: null, err: null, recus: 0, executes: 0, refuses: 0 };
  window._auraOrdresSt = st;

  function now() { return Date.now(); }
  function txt(x, n) { return String(x === null || x === undefined ? '' : x).slice(0, n || 200); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function toast(m, ms, niv) { try { if (typeof window.showToast === 'function') window.showToast(m, ms || 4500, niv || 'info'); } catch (e) {} }
  function ecran() { try { var c = window._auraCerveau; return role === 'tablette' && !!c && typeof c.ecran === 'function' && c.ecran() === true; } catch (e) { return false; } }
  function fmt(k) { return String(k || '').toUpperCase().replace(/(.{4})(?=.)/g, '$1-'); }
  function num(x) { var v = Number(x); return isFinite(v) ? v : NaN; }

  // ── octets, base64url, empreinte ──
  function utf8(s) { return new TextEncoder().encode(s); }
  function b64u(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function deB64u(s) { var b = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '='; var bin = atob(b), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function hex(buf) { var u = new Uint8Array(buf), s = ''; for (var i = 0; i < u.length; i++) s += (u[i] < 16 ? '0' : '') + u[i].toString(16); return s; }
  function pubValide(j) { return (j && typeof j === 'object' && j.kty === 'EC' && j.crv === 'P-256' && RE_B64U.test(String(j.x)) && RE_B64U.test(String(j.y))) ? { kty: 'EC', crv: 'P-256', x: String(j.x), y: String(j.y) } : null; }
  // identifiant d'une clé publique = 16 premiers chiffres hexa du SHA-256 de sa forme canonique (RFC 7638) : c'est le « code » que Rams compare
  function kid(pub) { return crypto.subtle.digest('SHA-256', utf8('{"crv":"P-256","kty":"EC","x":"' + pub.x + '","y":"' + pub.y + '"}')).then(function (h) { return hex(h).slice(0, 16); }); }

  // ── les clés épinglées : serveur/cerveau.json du dépôt du code, même origine (Pages pour la tablette, 127.0.0.1 pour le serveur) ──
  function epinglees() {
    var ac = null; try { ac = new AbortController(); } catch (e) {}
    var to = setTimeout(function () { try { if (ac) ac.abort(); } catch (e) {} }, T_RESEAU);
    return fetch(CONF + '?o=' + now(), { cache: 'no-store', signal: ac ? ac.signal : undefined }).then(function (r) {
      if (r.status === 404) return [];
      if (!r.ok) throw new Error('cerveau.json : HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      clearTimeout(to);
      var L = Array.isArray(j) ? [] : (j && Array.isArray(j.cles) ? j.cles : []), out = [];
      return Promise.all(L.slice(0, 8).map(function (c) {
        var p = c && pubValide(c.jwk); if (!p || !RE_KID.test(String(c.id))) return null;
        return kid(p).then(function (k) { if (k === c.id) out.push({ id: k, jwk: p, nom: txt(c.nom, 60) }); });   // une entrée dont l'id ne correspond pas à sa clé est ignorée
      })).then(function () { return out; });
    }, function (e) { clearTimeout(to); throw e; });
  }

  // ══════════ CÔTÉ SERVEUR : recevoir(id, texte) — appelé par le lanceur avec le TEXTE du fichier ordres/<id>.json ══════════
  function faits() { var m = null; try { m = JSON.parse(lsGet(LS_FAITS) || 'null'); } catch (e) {} return Array.isArray(m) ? m.filter(function (x) { return Array.isArray(x) && RE_ID.test(String(x[0])); }) : []; }
  function deja(id) { return faits().some(function (x) { return x[0] === id; }); }
  function marquer(id) { var f = faits(); f.push([id, now()]); if (f.length > FAITS_MAX) f.splice(0, f.length - FAITS_MAX); return lsSet(LS_FAITS, JSON.stringify(f)); }
  function bat() { var s = window._auraSimState; return !!(s && s.running && s.interval); }
  function wk(m) { try { return (typeof _walletKey === 'function') ? _walletKey(m) : m; } catch (e) { return m; } }
  function enJeu(m) { try { return typeof window._isModeRunning === 'function' && !!window._isModeRunning(m); } catch (e) { return false; } }
  // bascule de contexte vers le mode visé (synchrone, comme 15b inEV / 04 executePending) ; l'écran du serveur est rendu à son mode après
  function dansMode(m, fn) {
    var disp = S.tradingMode, k = wk(disp), sw = k !== m, b0 = window._bgResolve, f0 = window._bgFrom;
    if (sw) { window._bgFrom = k; S.tradingMode = m; window._bgResolve = true; }
    try { return fn(); } finally { if (sw) { S.tradingMode = disp; window._bgResolve = b0; window._bgFrom = f0; } }
  }
  // ce que l'app DIT pendant l'ordre (ses toasts) part dans la réponse : la tablette montre les mots du serveur
  function avecToasts(dit, fn) {
    var t0 = window.showToast;
    if (typeof t0 === 'function') window.showToast = function (m) { if (dit.length < 6) dit.push(txt(m, 220)); return t0.apply(this, arguments); };
    try { return fn(); } finally { window.showToast = t0; }
  }
  function sauver() { try { if (typeof saveState === 'function') saveState(true); } catch (e) {} }
  function args(cmd, a) {   // → objet relu, ou un texte (refus)
    if (a === undefined) a = {};
    if (!a || typeof a !== 'object' || Array.isArray(a)) return 'arguments : un objet est attendu';
    var mode = function () { return MODES.indexOf(a.mode) >= 0 ? a.mode : null; }, pct = function (x, max) { if (x === null || x === undefined) return null; var v = num(x); return (v > 0 && v <= max) ? v : NaN; };
    switch (cmd) {
      case 'appairer': return {};
      case 'regler': {
        var R = Object.prototype.hasOwnProperty.call(REGLAGES, a.fn) ? REGLAGES[a.fn] : null;
        if (!R) return 'réglage hors liste (' + Object.keys(REGLAGES).join(', ') + ')';
        if (!mode()) return 'réglage : mode attendu';
        var v = Array.isArray(a.a) ? R.ok(a.a) : null;
        return v ? { mode: a.mode, fn: a.fn, a: v } : 'réglage ' + a.fn + ' : arguments hors liste';
      }
      case 'transferer': {
        if (!mode()) return 'transfert : mode attendu';
        if (SENS.indexOf(a.sens) < 0) return 'transfert : sens cash2trade ou trade2cash attendu';
        var mt = num(a.montant); if (!(mt > 0 && mt <= MONTANT_MAX)) return 'transfert : montant (> 0) attendu';
        var ot = { mode: a.mode, sens: a.sens, montant: mt };
        if (a.sens === 'trade2cash') { var lv = num(a.lev), db = num(a.db), rd = num(a.rend); if (!(lv >= 0 && lv <= 1000) || !(db >= 0 && db <= 1e9) || !(rd >= 0 && rd <= 1e9)) return 'transfert vers la caisse : levier vu par la tablette (index, dette, somme rendue) attendu'; ot.lev = lv; ot.db = db; ot.rend = rd; }
        return ot;
      }
      case 'injecter': {
        if (!mode()) return 'injection : mode attendu';
        if (DEVISES.indexOf(a.devise) < 0) return 'injection : devise hors liste (' + DEVISES.join(', ') + ')';
        var mi = num(a.montant); if (!(mi > 0 && mi <= MONTANT_MAX)) return 'injection : montant (> 0) attendu';
        return { mode: a.mode, devise: a.devise, montant: mi };
      }
      case 'reel': {   // [GO RÉEL · 07/12/2026] argent réel Bitvavo : liste fermée d'actions ; la clé n'arrive que CHIFFRÉE pour le lanceur (19e, serveur/reel.js)
        if (['lire', 'essai', 'armer', 'desarmer', 'vendre_tout', 'oublier'].indexOf(a.action) >= 0) return { action: a.action };
        if (a.action === 'acheter') {   // [GO MAN RÉEL · 12/12/2026] l'achat à la main de Rams en RE : marché Bitvavo, mise en $, objectif / stop / consignes de sa fiche
          if (typeof a.m !== 'string' || !/^[A-Z0-9]{2,10}-(USDC|EUR)$/.test(a.m)) return 'reel acheter : marché hors forme';
          var mz = num(a.mise), ach = { action: 'acheter', m: a.m, mise: mz, tpPct: pct(a.tpPct, 1000), slPct: pct(a.slPct, 1000), perteMaxPct: pct(a.perteMaxPct, 100), dureeMin: pct(a.dureeMin, 525600) };
          if (typeof a.mise !== 'number' || !(mz > 0 && mz <= 1e6)) return 'reel acheter : mise (nombre > 0) attendue';
          if ([ach.tpPct, ach.slPct, ach.perteMaxPct, ach.dureeMin].some(function (v) { return v !== null && !(v > 0); })) return 'reel acheter : objectif / stop / perte max / durée hors forme';
          return ach;
        }
        if (a.action === 'autoriser') {   // [GO MAN TÉLÉPHONE · 14/12/2026] code de l'appareil (16 hex) et oui / non : rien d'autre ne passe
          if (!/^[0-9a-f]{16}$/.test(String(a.k)) || typeof a.oui !== 'boolean') return 'reel autoriser : appareil (code) et oui / non attendus';
          return { action: 'autoriser', k: String(a.k), oui: a.oui };
        }
        if (a.action !== 'cle') return 'reel : action inconnue';
        if (!a.e || !RE_B64U.test(String(a.e.x)) || !RE_B64U.test(String(a.e.y)) || !RE_B64U.test(String(a.n)) || !/^[A-Za-z0-9_-]{16}$/.test(String(a.iv)) || !/^[A-Za-z0-9_-]{40,800}$/.test(String(a.c))) return 'reel : clé chiffrée hors forme';
        return { action: 'cle', e: { x: String(a.e.x), y: String(a.e.y) }, n: String(a.n), iv: String(a.iv), c: String(a.c) };
      }
      case 'reveil': {   // [GO RÉVEIL · 12/12/2026] AURA réveille Claude : liste fermée d'actions ; le jeton n'arrive que CHIFFRÉ pour le lanceur (19h, serveur/reveil.js)
        if (a.action === 'essai' || a.action === 'oublier') return { action: a.action };
        if (a.action !== 'jeton') return 'reveil : action inconnue';
        if (!a.e || !RE_B64U.test(String(a.e.x)) || !RE_B64U.test(String(a.e.y)) || !RE_B64U.test(String(a.n)) || !/^[A-Za-z0-9_-]{16}$/.test(String(a.iv)) || !/^[A-Za-z0-9_-]{40,800}$/.test(String(a.c))) return 'reveil : jeton chiffré hors forme';
        return { action: 'jeton', e: { x: String(a.e.x), y: String(a.e.y) }, n: String(a.n), iv: String(a.iv), c: String(a.c) };
      }
      case 'auto': return typeof a.on === 'boolean' ? { on: a.on } : 'auto : on (vrai / faux) attendu';
      case 'play': return (mode() && typeof a.on === 'boolean') ? { mode: a.mode, on: a.on } : 'play : mode (sim, paperReal, real) et on attendus';
      case 'fermer': return (mode() && RE_POS.test(String(a.id))) ? { mode: a.mode, id: String(a.id), bot: a.bot === true } : 'fermer : mode et id de position attendus';
      case 'ouvrir': {
        if (!mode()) return 'ouvrir : mode attendu';
        if (typeof a.paire !== 'string' || !/^[A-Z0-9]{2,12}\/[A-Z]{3,5}$/.test(a.paire)) return 'ouvrir : paire hors forme';
        if (a.sens !== 'long' && a.sens !== 'short') return 'ouvrir : sens long ou short';
        var mise = num(a.mise), lev = num(a.levier), o = { mode: a.mode, paire: a.paire, sens: a.sens, mise: mise, levier: lev, tpPct: pct(a.tpPct, 1000), slPct: pct(a.slPct, 1000), perteMaxPct: pct(a.perteMaxPct, 100), dureeMin: pct(a.dureeMin, 525600) };
        if (!(mise > 0 && mise <= 1e7) || !(lev >= 1 && lev <= 125 && Math.round(lev) === lev)) return 'ouvrir : mise (> 0) et levier (entier ≥ 1) attendus';
        if ([o.tpPct, o.slPct, o.perteMaxPct, o.dureeMin].some(function (v) { return v !== null && !(v > 0); })) return 'ouvrir : TP / SL / perte max / durée hors forme';
        return o;
      }
    }
    return 'commande inconnue';
  }
  function jouer(a) {   // ▶ / ⏸ d'UN mode, sans toucher au mode affiché par le serveur (startSim marque le mode affiché : rendu tel qu'il était)
    var m = a.mode;
    if (a.on) {
      if (enJeu(m) && bat()) return { mode: m, play: true, moteur: true, deja: true };
      var tr = num(dansMode(m, function () { return S.tradingAccount; }));
      if (!(tr > 0)) return { _err: 'compte trading ' + LAB[m] + ' vide : rien n\'est lancé (transfère de la caisse vers le trading)' };
      try { if (window.AuraChrono && window.AuraChrono.state && window.AuraChrono.state.netStatus === 'offline') return { _err: 'le serveur est hors ligne : rien n\'est lancé' }; } catch (e) {}
      window._setModeRunning(m, true);
      if (!bat()) {
        var disp = null; try { disp = window.AuraChrono.getCurrentMode(); } catch (e) {}
        var d0 = disp ? enJeu(disp) : true;
        if (typeof window.startSim === 'function') window.startSim();
        if (disp && disp !== m && !d0) window._setModeRunning(disp, false);
      }
      if (!bat()) { window._setModeRunning(m, false); return { _err: 'le moteur du serveur ne démarre pas : ' + LAB[m] + ' reste en pause' }; }
    } else {
      window._setModeRunning(m, false);
      if (!MODES.some(enJeu) && bat() && typeof window.stopSim === 'function') window.stopSim();   // plus aucun mode en play : le battement s'arrête (comme ⏸ sur la tablette)
    }
    sauver();
    return { mode: m, play: enJeu(m), moteur: bat() };
  }
  var courant = { id: null, texte: null };
  function executer(cmd, a) {
    switch (cmd) {
      case 'reel': { var rr = (window._auraReel && typeof window._auraReel.deposer === 'function') ? window._auraReel.deposer(courant.id, courant.texte, a) : { _err: 'module argent réel absent (19e)' };
        if (rr && !rr._err && a.action === 'acheter') sauver();   // [GO MAN RÉEL] ta fiche (objectif, stop, consignes) est gardée tout de suite : une page rechargée avant l'achat ne la perd pas
        return rr; }   // [GO RÉEL · 07/12/2026] le TEXTE signé intact, revérifié par le lanceur
      case 'reveil': return (window._auraReveil && typeof window._auraReveil.deposer === 'function') ? window._auraReveil.deposer(courant.id, courant.texte, a) : { _err: 'module du réveil absent (19h)' };   // [GO RÉVEIL · 12/12/2026] le TEXTE signé intact, revérifié par le lanceur
      case 'appairer': return { appairee: true };
      case 'auto': setBotMode(a.on); return { auto: S.botAutoMode !== false };   // setBotMode sauve l'état
      case 'play': return jouer(a);
      case 'fermer': return dansMode(a.mode, function () {
        var pos = (S.openPositions || []).find(function (p) { return p && p.id === a.id; });
        if (!pos) return { _err: 'position introuvable en ' + LAB[a.mode] + ' (déjà fermée ?)' };
        var paire = pos.pair, sens = pos.side;
        closePosition(a.id, a.bot, { main: true });   // le ✕ de Rams, tel quel
        // [GO MAN RÉEL · 12/12/2026] RE : la fermeture est une VENTE demandée à Bitvavo (19g), la position reste jusqu'à la vente confirmée — ce n'est pas un
        // échec (relecture du 12/12 : la tablette lisait « le serveur n'a pas fermé BTC/USDT » alors que la vente réelle partait)
        if (pos._re && pos._re.vente) { sauver(); return { ferme: true, vente: true, paire: paire, sens: sens }; }
        if ((S.openPositions || []).some(function (p) { return p && p.id === a.id; })) return { _err: 'le serveur n\'a pas fermé ' + paire };
        sauver(); return { ferme: true, paire: paire, sens: sens };
      });
      case 'ouvrir': return dansMode(a.mode, function () {
        var pos = _openManTrade(a.paire, a.sens, a);   // la fiche MAN, avec les valeurs de la tablette
        if (!pos) return { _err: a.paire + ' ' + a.sens.toUpperCase() + ' non ouvert par le serveur' };
        sauver(); return { ouvert: true, id: txt(pos.id, 40), paire: a.paire, sens: a.sens, entree: num(pos.entryPrice), mise: num(pos.stakeUsdt) };
      });
    }
    if (cmd === 'transferer') return dansMode(a.mode, function () {   // le geste de 02, avec le sens et le montant de l'ordre
      if (typeof confirmTransfer !== 'function') return { _err: 'transfert absent de la page du serveur' };
      var L0 = (S.cashLog || [])[0];
      confirmTransfer(a.sens, a.montant, a.sens === 'trade2cash' ? { lev: a.lev, db: a.db, rend: a.rend } : {});
      var L1 = (S.cashLog || [])[0];   // 02 écrit UNE ligne de caisse quand le transfert est fait (transfer_out / transfer_in), aucune sinon
      if (!(L1 && L1 !== L0 && L1.source === (a.sens === 'cash2trade' ? 'transfer_out' : 'transfer_in') && Math.abs(Math.abs(num(L1.amount)) - a.montant) < 1e-6)) return { _err: 'transfert non fait par le serveur' };
      sauver();
      return { mode: a.mode, sens: a.sens, montant: a.montant, caisse: num(S.cashAccount), trading: num(S.tradingAccount), levier: num(S.leverage), dette: num(S.leverageBorrowed) };
    });
    if (cmd === 'injecter') return dansMode(a.mode, function () {
      if (typeof confirmFiatInject !== 'function') return { _err: 'injection absente de la page du serveur' };
      var c0 = num(S.cashAccount), r = confirmFiatInject(a.devise, a.montant, {});
      if (!(r && r.ok === true)) return { _err: 'injection non faite par le serveur' + (r && r.reason ? ' (' + txt(r.reason, 40) + ')' : '') };
      var c1 = num(S.cashAccount); sauver();
      return { mode: a.mode, devise: a.devise, montant: a.montant, net: Math.round((c1 - c0) * 1e4) / 1e4, caisse: c1 };
    });
    if (cmd === 'regler') return dansMode(a.mode, function () {
      var f = window[a.fn];
      if (typeof f !== 'function') return { _err: 'réglage ' + a.fn + ' absent de la page du serveur' };
      if (a.fn === 'togglePaperRealPair' || a.fn === 'toggleRealPair') { var P = null; try { P = (typeof PAIRS !== 'undefined') ? PAIRS : null; } catch (e) {} if (!P || !Object.prototype.hasOwnProperty.call(P, a.a[0])) return { _err: 'paire ' + a.a[0] + ' inconnue du serveur' }; }
      f.apply(null, a.a); sauver();
      var lu = null; try { lu = REGLAGES[a.fn].lu(a.a); } catch (e) {}
      return { mode: a.mode, fn: a.fn, a: a.a, lu: lu };
    });
    return { _err: 'commande inconnue' };
  }
  function verifier(pub, corps, sig) {
    return crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: pub.x, y: pub.y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
      .then(function (k) { return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, deB64u(sig), utf8(corps)); });
  }
  // → { id, cmd, ok, r | err, dit, ... } ; { attendre: true } : page pas prête, le lanceur reviendra (rien n'est marqué)
  async function recevoir(id, texte) {
    var rep = { id: txt(id, 40), cmd: null, ok: false, v: V };
    var fin = function (err) { rep.err = err; rep.t = now(); st.refuses++; st.dernier = rep; return rep; };
    st.recus++;
    if (role !== 'serveur') return fin('cette page n\'est pas le serveur');
    if (!RE_ID.test(String(id))) return fin('nom d\'ordre hors forme');
    if (typeof texte !== 'string' || texte.length > FICHIER_MAX) return fin('ordre absent ou trop long');
    var f = null; try { f = JSON.parse(texte); } catch (e) { return fin('ordre : JSON illisible'); }
    if (!f || typeof f !== 'object' || f.ordre !== 1 || typeof f.corps !== 'string' || f.corps.length > CORPS_MAX || !RE_KID.test(String(f.cle)) || !RE_SIG.test(String(f.sig))) return fin('ordre hors forme');
    rep.cle = f.cle;
    var E; try { E = await epinglees(); } catch (e) { return { attendre: true, err: 'clés épinglées illisibles : ' + txt(e && e.message, 100) }; }
    var k = E.filter(function (x) { return x.id === f.cle; })[0];
    if (!k) { var j = pubValide(f.jwk); if (j && (await kid(j)) === f.cle) rep.jwk = j; return fin('clé ' + fmt(f.cle) + ' inconnue : tablette pas (encore) appairée — rien n\'est fait'); }
    var bon = false; try { bon = await verifier(k.jwk, f.corps, f.sig); } catch (e) { bon = false; }
    if (bon !== true) return fin('signature fausse : ordre refusé, rien n\'est fait');
    var c = null; try { c = JSON.parse(f.corps); } catch (e) {}
    if (!c || typeof c !== 'object' || Array.isArray(c) || c.v !== 1) return fin('corps de l\'ordre hors forme');
    if (c.id !== id) return fin('id signé différent du nom du fichier');
    rep.cmd = CMDS.indexOf(c.cmd) >= 0 ? c.cmd : null;
    if (!rep.cmd) return fin('commande inconnue (liste fermée : ' + CMDS.join(', ') + ')');
    var t = now(), ttl = Math.min(TTL_MAX_S, Math.max(1, num(c.ttl) || TTL_S)) * 1000;
    if (typeof c.t !== 'number' || !isFinite(c.t)) return fin('date de l\'ordre absente');
    if (t - c.t > ttl) return fin('ordre périmé (' + Math.round((t - c.t) / 1000) + ' s, validité ' + ttl / 1000 + ' s) · horloge du serveur ' + new Date(t).toISOString());
    if (c.t - t > FUTUR_MS) return fin('ordre daté du futur (' + Math.round((c.t - t) / 1000) + ' s) · horloge du serveur ' + new Date(t).toISOString());
    if (deja(id)) return fin('ordre déjà exécuté : jamais deux fois');
    var a = args(rep.cmd, c.args); if (typeof a === 'string') return fin(a);
    if (window._stateReady !== true || typeof S === 'undefined' || !S) return { attendre: true, err: 'état du serveur pas prêt' };
    if (!marquer(id)) return fin('le stockage du serveur refuse d\'écrire : ordre non exécuté (il ne pourrait pas être gardé contre un 2e passage)');   // AVANT d'agir
    var dit = [], r;
    courant = { id: id, texte: texte };   // [GO RÉEL · 07/12/2026] pour « reel » : le lanceur revérifie l'ordre signé tel quel
    try { r = avecToasts(dit, function () { return executer(rep.cmd, a); }); }
    catch (e) { r = { _err: 'erreur du serveur : ' + txt(e && e.message, 160) }; }
    rep.dit = dit;
    if (r && r._err) return fin(r._err);
    rep.ok = true; rep.r = r; rep.t = now(); st.executes++; st.dernier = rep;
    return rep;
  }

  // ══════════ CÔTÉ TABLETTE ÉCRAN : la clé, la signature, l'envoi ══════════
  function idb(fn) {
    return new Promise(function (ok, ko) {
      var q; try { q = indexedDB.open(IDB, 1); } catch (e) { ko(e); return; }
      q.onupgradeneeded = function () { try { q.result.createObjectStore('cles'); } catch (e) {} };
      q.onerror = function () { ko(q.error || new Error('IndexedDB')); };
      q.onsuccess = function () { var db = q.result; Promise.resolve().then(function () { return fn(db); }).then(function (v) { try { db.close(); } catch (e) {} ok(v); }, function (e) { try { db.close(); } catch (x) {} ko(e); }); };
    });
  }
  function idbReq(db, mode, faire) { return new Promise(function (ok, ko) { var tx = db.transaction('cles', mode), r = faire(tx.objectStore('cles')); tx.oncomplete = function () { ok(r.result); }; tx.onerror = tx.onabort = function () { ko(tx.error || new Error('IndexedDB')); }; }); }
  var cle = null, epAt = 0;   // epAt : dernière lecture de l'épinglage de CETTE tablette
  function maCle(creer) {   // { prive (CryptoKey non extractible), pub, id } ou null
    if (cle) return Promise.resolve(cle);
    return idb(function (db) {
      return idbReq(db, 'readonly', function (o) { return o.get('tablette'); }).then(function (c) {
        if (c && c.prive && pubValide(c.pub) && RE_KID.test(String(c.id))) return c;
        if (!creer) return null;
        return crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']).then(function (kp) {   // privée NON extractible
          return crypto.subtle.exportKey('jwk', kp.publicKey).then(function (j) {
            var pub = pubValide(j); if (!pub) throw new Error('clé publique illisible');
            return kid(pub).then(function (k) { var n = { prive: kp.privateKey, pub: pub, id: k, cree: now() }; return idbReq(db, 'readwrite', function (o) { return o.put(n, 'tablette'); }).then(function () { return n; }); });
          });
        });
      });
    }).then(function (c) { if (c) { cle = c; st.cle = c.id; } return c; });
  }
  function signer(prive, corps) { return crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, prive, utf8(corps)).then(function (s) { return b64u(new Uint8Array(s)); }); }
  function idOrdre() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }, r = '', a = new Uint8Array(6); crypto.getRandomValues(a); for (var i = 0; i < 6; i++) r += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(a[i] % 36);
    return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + '-' + r; }
  function b64(s) { var b = utf8(s), o = ''; for (var i = 0; i < b.length; i++) o += String.fromCharCode(b[i]); return btoa(o); }
  function deB64(s) { var bin = atob(String(s).replace(/\s+/g, '')), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder().decode(u); }
  function gh(m, chemin, corps) { var P = window._pont; if (!P || typeof P.ecran !== 'function') return Promise.reject(new Error('pont absent')); return P.ecran(m, chemin, corps); }
  function attendre(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function retirer(chemin, sha) { return Promise.resolve().then(function () { return sha ? { st: 200, j: { sha: sha } } : gh('GET', chemin); }).then(function (g) { if (g.st === 200 && g.j && g.j.sha) return gh('DELETE', chemin, { message: 'ménage de la tablette (ordre)', sha: g.j.sha }); }).catch(function () {}); }
  function synchroOui() { return lsGet('aura_synchro') === 'oui'; }   // 19 LS_SYNC : l'accord de Rams à la synchro automatique
  function dollars(x) { var v = num(x); return isFinite(v) ? (Math.round(v * 100) / 100).toFixed(2) : '?'; }
  function modeAffiche() { try { return wk(S.tradingMode); } catch (e) { return null; } }
  function resume(cmd, r) {
    if (cmd === 'auto') return r.auto ? 'AUTO (le bot peut ouvrir)' : 'MANU (le bot n\'ouvre plus)';
    if (cmd === 'play') return LAB[r.mode] + (r.play ? ' en play ▶' : ' en pause ⏸') + (r.moteur ? '' : ' · moteur arrêté (aucun mode en play)');
    if (cmd === 'fermer') return r.paire + ' ' + String(r.sens || '').toUpperCase() + (r.vente === true ? ' : vente demandée à Bitvavo (close dès qu\'elle est confirmée, ≈ 5 s)' : ' fermée');
    if (cmd === 'ouvrir') return r.paire + ' ' + String(r.sens || '').toUpperCase() + ' ouverte · mise $' + (isFinite(r.mise) ? Math.round(r.mise * 100) / 100 : '?') + ' · entrée ' + r.entree;
    if (cmd === 'transferer') return '$' + dollars(r.montant) + (r.sens === 'cash2trade' ? ' caisse → trading' : ' trading → caisse') + ' (' + LAB[r.mode] + ') · caisse $' + dollars(r.caisse) + ' · trading $' + dollars(r.trading) + (r.sens === 'trade2cash' ? ' · levier ×' + r.levier : '');
    if (cmd === 'injecter') return dollars(r.montant) + ' ' + r.devise + ' → +' + dollars(r.net) + ' USDT en caisse (' + LAB[r.mode] + ') · caisse $' + dollars(r.caisse);
    if (cmd === 'regler') { var R = Object.prototype.hasOwnProperty.call(REGLAGES, r.fn) ? REGLAGES[r.fn] : null; return (R ? R.lab(r.a || []) : String(r.fn)) + ' · fait (' + LAB[r.mode] + ', valeur ' + txt(JSON.stringify(r.lu), 30) + ')'; }
    // [GO MAN RÉEL · 12/12/2026] un ordre « argent réel » : ce que la page du serveur en a fait (avant : « clé appairée ✓ » pour tous)
    if (cmd === 'reel') return r.action === 'acheter' ? 'achat à la main ' + txt(r.paire, 16) + ' · ' + dollars(r.mise) + ' $ : ' + txt(r.note, 160) : 'argent réel · ' + txt(r.action, 20) + ' : ' + txt(r.note, 160);
    if (cmd === 'reveil') return 'réveil de Claude · ' + txt(r.action, 20) + ' : ' + txt(r.note, 160);   // [GO RÉVEIL · 12/12/2026]
    return 'clé appairée ✓';
  }
  function appliquerIci(cmd, r, t) {   // la copie affichée suit ce que le serveur a fait (affichage seulement : rien ne trade ici) ; t = heure du serveur
    try {
      if (!ecran()) return;   // [GO TÉLÉCOMMANDE · 06/12/2026] relecture d4 : redevenue cerveau → la réponse ne touche pas à SON état vivant (17b refuse déjà de la lire hors écran : seconde garde)
      if (cmd === 'play' && MODES.indexOf(r.mode) >= 0) { connu[r.mode] = { play: r.play === true, t: num(t) || now() }; bouton(); }
      // [GO MAN RÉEL · 12/12/2026] ton achat à la main est remis à l'exécuteur : l'écran en suit l'issue par l'id de l'ordre (19e parti)
      if (cmd === 'reel' && r.action === 'acheter') { try { if (window._auraReel && typeof window._auraReel.parti === 'function') window._auraReel.parti(r); } catch (e) {} }
      if (cmd === 'auto') { applique = true; try { setBotMode(r.auto === true); } finally { applique = false; } }
      // [GO RÉPARTITION PAR MODE · 19/12/2026] la part caisse est PAR MODE (02) : la copie pose la valeur que le SERVEUR a relue dans le portefeuille du mode
      // de l'ordre — rejouer le ± ici l'aurait mis dans le mode affiché à l'arrivée de la réponse (Rams a pu changer d'écran entre-temps)
      if (cmd === 'regler' && r.fn === 'changeProfitSplit' && MODES.indexOf(r.mode) >= 0) {
        var luS = num(r.lu);
        if (isFinite(luS) && luS >= 0 && luS <= 100 && typeof window._walletFor === 'function') { try { window._walletFor(r.mode).profitSplitCaissePct = luS; } catch (e) {} }
        try { if (typeof window._syncSplitDisp === 'function') window._syncSplitDisp(); } catch (e) {}
      } else
      if (cmd === 'regler' && Object.prototype.hasOwnProperty.call(REGLAGES, r.fn) && Array.isArray(r.a)) { var va = REGLAGES[r.fn].ok(r.a); if (va && typeof window[r.fn] === 'function') { applique = true; try { window[r.fn].apply(null, va); } finally { applique = false; } } }   // [GO TÉLÉCOMMANDE] la copie suit — la réponse est une DONNÉE d'aura-pont : nom et arguments relus contre la liste   // le geste joué sur la copie (bouton, puce, journal, son), sans repartir au serveur
      if ((cmd === 'transferer' || cmd === 'injecter') && MODES.indexOf(r.mode) >= 0) {
        // un transfert ne change pas l'argent de Rams : les soldes que le SERVEUR rend sont posés sur la copie tout de suite. Une injection, JAMAIS
        // (relecture D2) : posée seule, elle compterait comme un gain du jour sur la copie (n° 76) — l'état complet vient du serveur (synchro ci-dessous)
        if (cmd === 'transferer') dansMode(r.mode, function () {
          var f = function (k, v) { v = num(v); if (isFinite(v) && v >= 0) S[k] = v; };
          f('cashAccount', r.caisse); f('tradingAccount', r.trading); f('leverage', r.levier); f('leverageBorrowed', r.dette);
        });
        try { if (cmd === 'transferer' && typeof window.closeTransfer === 'function') window.closeTransfer(); if (cmd === 'injecter' && typeof window.closeFiatInjectModal === 'function') window.closeFiatInjectModal(); } catch (e) {}
        try { if (typeof window.renderAll === 'function') window.renderAll(); } catch (e) {}
        var cv = window._auraCerveau;   // synchro acceptée (19, « aura_synchro ») : l'état complet du serveur (journal de caisse, bases du jour) dans la foulée
        if (synchroOui() && cv && typeof cv.afficherServeur === 'function') setTimeout(function () { try { cv.afficherServeur(true); } catch (e) {} }, 1500);
      }
      if (cmd === 'play') { if (typeof window._setModeRunning === 'function') window._setModeRunning(r.mode, r.play === true); if (r.mode === modeAffiche() && typeof window._auraUpdateBtn === 'function') window._auraUpdateBtn(r.play === true); }
      var c = window._auraCerveau; if (c && typeof c.lireServeur === 'function') setTimeout(function () { c.lireServeur(); }, 1000);
    } catch (e) {}
  }
  // envoyer : vrai si le geste est PRIS EN CHARGE ici (écran) — l'appelant ne fait alors rien sur la copie
  function envoyer(cmd, a, quoi, detail) {   // detail : montré dans la boîte d'envoi seulement (le texte exact de 02 pour un transfert)
    if (!ecran()) return false;
    if (CMDS.indexOf(cmd) < 0) return true;
    if (st.enCours) { toast('📡 un ordre est déjà en route vers le serveur (' + st.enCours + ') : attends sa réponse', 4000, 'warn'); return true; }
    st.enCours = quoi || cmd; peindre();
    (async function () {
      var id = idOrdre(), shaOrdre = null, depose = false;
      try {
        var c = await maCle(cmd === 'appairer');
        if (!c) { toast('🔐 cette tablette n\'est pas appairée au serveur : touche « Appairer » dans le bandeau du serveur', 6000, 'warn'); return; }
        if (cmd !== 'appairer') {
          if (!(st.epinglee === true && now() - epAt < EPINGLE_MS)) { var E = await epinglees(); st.epinglee = E.some(function (x) { return x.id === c.id; }); epAt = now(); }   // la boîte s'ouvre sans attendre le réseau
          if (!st.epinglee) { toast('🔐 clé ' + fmt(c.id) + ' pas encore épinglée : dis à Claude « oui ' + fmt(c.id) + ' »', 7000, 'warn'); return; }
          if (!window.confirm('Envoyer au SERVEUR : ' + (quoi || cmd) + ' ?' + (detail ? '\n\n' + txt(detail, 600) : '') + '\n\nC\'est le serveur qui le fait (' + (lienVivant() ? '≈ 1 s par le lien direct' : '5 à 10 s par GitHub') + '), dans son état à lui — pas dans la copie affichée ici.')) return;
        }
        var corps = JSON.stringify({ v: 1, id: id, cmd: cmd, t: now(), ttl: TTL_S, args: a || {} });
        var fichier = JSON.stringify({ ordre: 1, corps: corps, cle: c.id, sig: await signer(c.prive, corps), jwk: c.pub });
        var rep = null, shaRep = null, parLien = false;
        if (lienVivant() && cmd !== 'appairer') {   // [GO SYNCHRONISATION · 06/12/2026] le lien direct d'abord (19c) ; null = pas de réponse : aura-pont, MÊME ordre
          depose = true;   // parti : une erreur après ce point ne doit plus dire « non envoyé »
          var tl = null; try { tl = await window._auraLien.ordre(id, fichier); } catch (e) { tl = null; }
          if (typeof tl === 'string') { try { rep = JSON.parse(tl); } catch (e) { rep = { ok: false, err: 'réponse illisible (lien)' }; } parLien = true; }
        }
        if (!rep) {
          var w = await gh('PUT', '/contents/ordres/' + id + '.json', { message: 'ordre ' + id + ' · ' + cmd + ' (tablette)', content: b64(fichier) });
          if (w.st !== 200 && w.st !== 201) { toast(depose ? '⛔ ordre parti par le lien direct sans réponse, puis NON déposé sur GitHub (' + w.st + ') : relis l\'état du serveur AVANT de refaire le geste' : '⛔ ordre non déposé (GitHub ' + w.st + ') : rien n\'est fait', 8000, 'warn'); return; }
          shaOrdre = (w.j && w.j.content && w.j.content.sha) || null; depose = true;
          toast('📡 ordre envoyé au serveur : ' + (quoi || cmd) + '…', 4000, 'info');
        }
        var fin = now() + ATTENTE_MS;
        while (!parLien && now() < fin && !rep) {
          await attendre(REP_MS);
          var g = await gh('GET', '/contents/ordres-faits/' + id + '.json');
          if (g.st === 404) continue;
          if (g.st !== 200 || !g.j || typeof g.j.content !== 'string') continue;
          shaRep = g.j.sha || null; try { rep = JSON.parse(deB64(g.j.content)); } catch (e) { rep = { ok: false, err: 'réponse illisible' }; }
        }
        if (!rep) { retirer('/contents/ordres/' + id + '.json', shaOrdre); toast('⏳ pas de réponse du serveur en ' + Math.round(ATTENTE_MS / 60000) + ' min : l\'ordre a expiré, rien n\'est sûr — regarde le bandeau du serveur' + ((cmd === 'transferer' || cmd === 'injecter') ? ' · ARGENT : relis l\'état du serveur (↻) AVANT de refaire le geste, sinon il pourrait être fait deux fois' : ''), 8000, 'warn'); st.dernier = { id: id, cmd: cmd, ok: false, err: 'sans réponse' }; return; }
        st.dernier = { id: id, cmd: cmd, ok: rep.ok === true, err: rep.ok ? null : txt(rep.err, 200), t: now() };
        if (rep.ok === true && rep.r && typeof rep.r === 'object') { appliquerIci(cmd, rep.r, rep.t); toast('✅ serveur · ' + resume(cmd, rep.r) + ((cmd === 'transferer' || cmd === 'injecter') && synchroOui() ? ' · l\'écran se resynchronise' : (cmd === 'fermer' || cmd === 'ouvrir' || cmd === 'injecter') ? ' · « ↻ Afficher l\'état du serveur » pour la voir ici' : ''), 7000, 'win'); }
        else toast('⛔ serveur : ' + txt(rep.err || 'refusé', 220) + (Array.isArray(rep.dit) && rep.dit.length ? ' · ' + txt(rep.dit[rep.dit.length - 1], 160) : ''), 8000, 'warn');
        if (!parLien && (cmd !== 'appairer' || rep.ok === true)) retirer('/contents/ordres-faits/' + id + '.json', shaRep);   // la réponse d'un appairage refusé reste : elle porte la clé publique à épingler
      } catch (e) {   // [GO TÉLÉCOMMANDE · 06/12/2026] une erreur APRÈS le dépôt : l'ordre peut avoir été exécuté — ne pas dire « non envoyé »
        toast(depose ? '⛔ ordre DÉPOSÉ au serveur, sa réponse n\'a pas pu être lue (' + txt(e && e.message, 120) + ') : relis l\'état du serveur (↻) AVANT de refaire le geste' : '⛔ ordre non envoyé : ' + txt(e && e.message, 140), 8000, 'warn'); st.err = txt(e && e.message, 140); }
      finally { st.enCours = null; peindre(); }
    })();
    return true;
  }
  // ── [GO SYNCHRONISATION · 06/12/2026] le lien direct (19c) ──
  function lienVivant() { try { var L = window._auraLien; return ecran() && !!L && typeof L.vivant === 'function' && L.vivant() === true; } catch (e) { return false; } }
  // signe le « bonjour » du lien — et rien d'autre : { v: 1, lien: 1, n (défi du serveur), e (clé ECDH éphémère), t } ; sans id ni commande, il ne peut
  // pas passer pour un ordre (recevoir exige id = nom du fichier et une commande de la liste) ; le serveur exige n = SON défi (aucun rejeu)
  function bonjour(corps) {
    if (!ecran() || typeof corps !== 'string' || corps.length > 400) return Promise.resolve(null);
    var b = null; try { b = JSON.parse(corps); } catch (e) {}
    if (!b || typeof b !== 'object' || Array.isArray(b) || Object.keys(b).join(',') !== 'v,lien,n,e,t' || b.v !== 1 || b.lien !== 1 || !RE_B64U.test(String(b.n)) || !pubValide(b.e) || typeof b.t !== 'number' || !isFinite(b.t)) return Promise.resolve(null);
    return maCle(false).then(function (c) { return c ? signer(c.prive, corps).then(function (sig) { return { cle: c.id, sig: sig }; }) : null; }, function () { return null; });
  }
  function suivreAuto(on) {   // la copie suit AUTO / MANU du serveur, vus par le lien (comme la réponse d'un ordre « auto » : setBotMode rejoué garde ouverte)
    if (!ecran() || typeof on !== 'boolean') return;
    applique = true; try { if (typeof setBotMode === 'function') setBotMode(on); } catch (e) {} finally { applique = false; }
  }

  // les gestes (appelés par les gardes de 01, 02, 10e) — vrai = pris en charge ici
  var applique = false;   // vrai le temps que la copie applique la réponse du serveur : la garde de 02 setBotMode laisse alors passer
  function auto(on) { if (applique) return false; return envoyer('auto', { on: !!on }, on ? 'passer en AUTO' : 'passer en MANU'); }
  // l'état d'un mode SUR LE SERVEUR : le plus frais de la réponse au dernier ordre play et d'etat.json (heures du serveur) ; null = inconnu
  var connu = {};   // [mode] = { play, t } : réponse du serveur à un ordre play
  function joue(m) {
    var s = null; try { s = window._auraCerveauSt && window._auraCerveauSt.serveur; } catch (e) {}
    var e = (s && s[m] && typeof s[m].play === 'boolean') ? { play: s[m].play, t: num(s.t) || 0 } : null, k = connu[m];
    if (k && (!e || k.t >= e.t)) return k.play;
    return e ? e.play : null;
  }
  function bouton() {   // sur l'écran, le bouton ▶ / ⏸ montre le mode affiché SUR LE SERVEUR (pas le moteur local, toujours arrêté)
    try {
      if (!ecran()) return;
      var m = modeAffiche(), p = joue(m), b = el('simToggleBtn'); if (!b) return;
      if (p === null) p = enJeu(m);   // [GO SYNCHRONISATION · 06/12 21:00] serveur pas encore lu : le drapeau de la copie (synchro complète, vue du lien = l'état du serveur)
      if (b.textContent !== (p ? '⏸' : '▶') && typeof window._auraUpdateBtn === 'function') window._auraUpdateBtn(p);
    } catch (e) {}
  }
  function play() {
    if (!ecran()) return false;
    var m = modeAffiche(); if (MODES.indexOf(m) < 0) return true;
    var cur = joue(m);
    if (cur === null) { toast('🖥 état du serveur pas encore lu : réessaie dans quelques secondes (bandeau du serveur)', 5000, 'warn'); return true; }
    return envoyer('play', { mode: m, on: !cur }, (cur ? 'mettre ' + LAB[m] + ' en PAUSE ⏸ (il tourne sur le serveur)' : 'lancer ' + LAB[m] + ' ▶ (il est en pause sur le serveur)'));
  }
  function fermer(id, bot) {
    if (!ecran()) return false;
    var m = modeAffiche(), p = null; try { p = (S.openPositions || []).find(function (x) { return x && x.id === id; }); } catch (e) {}
    return envoyer('fermer', { mode: m, id: String(id), bot: bot === true }, 'fermer ' + (p ? p.pair + ' ' + String(p.side || '').toUpperCase() : 'la position ' + txt(id, 30)) + ' en ' + (LAB[m] || m));
  }
  function ouvrir(o) {
    if (!ecran()) return false;
    var m = modeAffiche(), a = { mode: m, paire: o.paire, sens: o.sens, mise: o.mise, levier: o.levier, tpPct: o.tpPct > 0 ? o.tpPct : null, slPct: o.slPct > 0 ? o.slPct : null, perteMaxPct: o.perteMaxPct > 0 ? o.perteMaxPct : null, dureeMin: o.dureeMin > 0 ? o.dureeMin : null };
    return envoyer('ouvrir', a, 'ouvrir ' + o.paire + ' ' + String(o.sens).toUpperCase() + ' en ' + (LAB[m] || m) + ' · mise $' + o.mise + ' · levier ×' + o.levier);
  }
  // [GO TÉLÉCOMMANDE · 06/12/2026] un réglage de la liste : sur l'écran, il part au serveur (vrai = pris en charge ici)
  function regler(fn, a) {
    if (!ecran() || applique) return false;
    var m = modeAffiche(), v = args('regler', { mode: m, fn: fn, a: a });
    if (typeof v === 'string') { toast('🖥 écran : ' + v, 5000, 'warn'); return true; }
    return envoyer('regler', v, REGLAGES[fn].lab(v.a) + ' (' + (LAB[m] || m) + ')');
  }
  // [GO TÉLÉCOMMANDE · 06/12/2026] l'argent : appelés par 02 confirmTransfer / confirmFiatInject sur l'écran, APRÈS leurs contrôles sur la copie
  function transferer(sens, montant, vu, q) {
    if (!ecran()) return false;
    var m = modeAffiche(), a = { mode: m, sens: sens, montant: montant };
    if (vu && typeof vu === 'object') { a.lev = vu.lev; a.db = vu.db; a.rend = vu.rend; }
    var v = args('transferer', a);
    if (typeof v === 'string') { toast('🖥 écran : ' + v, 5000, 'warn'); return true; }
    var d = String(q || '').replace(/\nContinuer \?$/, '');
    if (sens === 'trade2cash' && !d) d = 'Levier vu ici : index ×' + v.lev + ', dette $' + dollars(v.db) + ' (rien à rendre au prêteur). S\'il a changé sur le serveur, le transfert est refusé.';
    else if (d) d += '\n(si le levier du serveur n\'est plus celui-ci, le transfert est refusé)';
    return envoyer('transferer', v, 'transférer $' + dollars(v.montant) + (sens === 'cash2trade' ? ' de la caisse vers le trading' : ' du trading vers la caisse') + ' en ' + (LAB[m] || m), d);
  }
  function injecter(devise, montant) {
    if (!ecran()) return false;
    var m = modeAffiche(), v = args('injecter', { mode: m, devise: devise, montant: montant });
    if (typeof v === 'string') { toast('🖥 écran : ' + v, 5000, 'warn'); return true; }
    var est = '';
    try {
      var p = null;
      if (devise === 'USD') { var fp = Math.max(0, Math.min(0.05, S.fiatConvFeePct || 0.002)); p = { ok: true, netUSDT: v.montant * (1 - fp) }; }   // comme 02 confirmFiatInject
      else if (typeof previewFiatToUSDT === 'function') p = previewFiatToUSDT(devise, v.montant);
      if (p && p.ok && isFinite(num(p.netUSDT))) est = '≈ ' + dollars(p.netUSDT) + ' USDT nets après frais (taux de cette tablette ; le serveur prend le sien)';
    } catch (e) {}
    return envoyer('injecter', v, 'injecter ' + v.montant + ' ' + devise + ' dans la caisse ' + (LAB[m] || m), est);
  }
  function gardes() {   // enveloppe window.<fn> de la liste (idempotent) : écran → ordre ; sinon (serveur, tablette cerveau, réponse appliquée) → la fonction
    Object.keys(REGLAGES).forEach(function (fn) {
      var f = window[fn]; if (typeof f !== 'function' || f._ordre) return;
      var g = function () { var a = Array.prototype.slice.call(arguments); if (regler(fn, a)) return; return f.apply(this, arguments); };
      g._ordre = true; g._avant = f; window[fn] = g;
    });
  }
  var refusAt = 0;
  function refuse(quoi) {   // sur l'écran, un geste d'argent qui n'est pas un ordre : refusé (un mot toutes les 30 s au plus, les boucles de la copie restent muettes)
    if (!ecran()) return false;
    if (now() - refusAt > REFUS_MS) { refusAt = now(); toast('🖥 écran : ' + (quoi || 'ce geste') + ' refusée ici — vers le serveur partent AUTO / MANU, ▶ / ⏸, ✕, la fiche MAN, les réglages (pas de temps, paires, part des gains, levier), les transferts caisse ↔ trading et les injections', 5000, 'warn'); }
    return true;
  }
  function appairer() {
    if (!ecran()) return;
    maCle(true).then(function (c) {
      peindre();
      if (!window.confirm('Appairer cette tablette au serveur ?\n\nSon code : ' + fmt(c.id) + '\n\nDis à Claude « oui ' + fmt(c.id) + ' » : il épinglera cette clé dans le dépôt du code. Sans ça, le serveur refuse tout ordre.')) return;
      envoyer('appairer', {}, 'appairer la tablette ' + fmt(c.id));
    }, function (e) { toast('⛔ clé non créée : ' + txt(e && e.message, 140), 6000, 'warn'); });
  }

  // ── la ligne des ordres dans le bandeau de 19 (texte par textContent, un bouton créé par le DOM) ──
  function el(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function peindre() {
    try {
      var z = el('auraCerveauOrdres'); if (!z || !ecran()) return;
      var t = el('auraOrdresTexte'), b = el('auraOrdresAppairer');
      if (!t) { t = document.createElement('span'); t.id = 'auraOrdresTexte'; z.appendChild(t); }
      if (!b) { b = document.createElement('button'); b.id = 'auraOrdresAppairer'; b.textContent = '🔐 Appairer cette tablette'; b.style.cssText = 'margin-left:8px;padding:4px 9px;border-radius:8px;border:1.5px solid rgba(56,212,245,.5);background:rgba(56,212,245,.10);color:#38d4f5;font-weight:800;font-size:11px;'; b.onclick = function () { appairer(); }; z.appendChild(b); }
      var s;
      if (st.enCours) s = '📡 ordre en route : ' + st.enCours + '…';
      else if (!st.cle) s = '🔐 ordres vers le serveur : tablette non appairée';
      else if (st.epinglee === true) s = '🔐 ordres vers le serveur : appairée ✓ (code ' + fmt(st.cle) + ')';
      else s = '🔐 code ' + fmt(st.cle) + ' : dis à Claude « oui ' + fmt(st.cle) + ' » pour l\'appairer';
      if (st.dernier && !st.enCours) s += ' · dernier ordre ' + (st.dernier.cmd || '?') + ' : ' + (st.dernier.ok ? '✓' : '⛔ ' + txt(st.dernier.err, 80));
      t.textContent = s;
      b.style.display = (st.epinglee === true || st.enCours) ? 'none' : '';
    } catch (e) {}
  }
  function rafraichir() {   // la clé de CETTE tablette est-elle épinglée ? (sans en créer une)
    if (!ecran()) return;
    maCle(false).then(function (c) {
      if (!c) { peindre(); return; }
      return epinglees().then(function (E) { st.epinglee = E.some(function (x) { return x.id === c.id; }); epAt = now(); peindre(); });
    }).catch(function (e) { st.err = txt(e && e.message, 120); peindre(); });
  }

  window._auraOrdres = Object.freeze({ V: V, CMDS: CMDS.slice(), ecran: ecran, recevoir: recevoir, envoyer: envoyer, auto: auto, play: play, fermer: fermer, ouvrir: ouvrir, regler: regler, transferer: transferer, injecter: injecter, gardes: gardes, REGLAGES: Object.keys(REGLAGES), refuse: refuse, appairer: appairer, rafraichir: rafraichir, kid: kid, monId: function () { return maCle(false).then(function (c) { return c ? c.id : null; }); }, joue: joue, bonjour: bonjour, suivreAuto: suivreAuto, bouton: bouton });
  gardes(); setTimeout(gardes, 2000);   // [GO TÉLÉCOMMANDE] les fonctions déclarées après ce module sont enveloppées à la seconde passe
  if (role === 'tablette') {
    setTimeout(rafraichir, 4000);
    setInterval(function () { if (ecran()) { peindre(); } }, PAS_MS);
    setInterval(bouton, 1000);   // le bouton ▶ / ⏸ suit le serveur (un changement de mode affiché le remet sur le moteur local : rattrapé dans la seconde)
    setInterval(rafraichir, 300000);   // cerveau.json relu (une clé épinglée par une livraison se voit ici en 5 min au plus)
  }
})();
