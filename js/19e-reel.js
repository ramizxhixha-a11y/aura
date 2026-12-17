// [GO ARMER PARTOUT 2 · 17/12/2026] VERSION 20261217c · ARMER et désarmer : de TOUS tes appareils (Rams 17/12 04:01) ; 📱 Autoriser ne concerne que les achats à la main.
// [GO PLAN · 17/12/2026] VERSION 20261217a · le RE suit le BOT TENDANCE (Rams 17/12 « Ok go plan ») : pourLanceur remet aussi « tendance » — ce que la poche
//   js/15 tient en LONG sur les 4 marchés du plan (marché → t0), la part du capital de chaque entrée (q = 1 / σ28 normalisé), et si le RE joue (AUTO et RE en
//   play : sinon aucun achat, les sorties restent suivies). Dès que l'exécuteur la reçoit, il passe en mode « tendance » (serveur/reel.js) et se désarme :
//   les textes d'« ARMER » / « désarmer » et le statut disent alors ce que fait le Bot Tendance (même barre « Argent réel · Bitvavo », rien d'ajouté ailleurs).
// [GO MAN TÉLÉPHONE · 14/12/2026] VERSION 20261214c · ton TÉLÉPHONE achète à la main comme ta tablette (Rams 14/12 02:39). Dans « Argent réel · Bitvavo »
//   (l'endroit de tous les gestes Bitvavo), la tablette qui a lié la clé voit tes appareils épinglés (serveur/cerveau.json) avec « 📱 Autoriser » / « Retirer » :
//   un ordre SIGNÉ « reel / autoriser » { k, oui }, revérifié par le lanceur (serveur/reel.js). Les autres appareils lisent s'ils sont autorisés ; la fiche
//   MAN d'un appareil NON autorisé ne part pas et le dit (statut du serveur : lieePar, mains).
// [GO MAN RÉEL · 12/12/2026] VERSION 20261212a · ton ACHAT À LA MAIN en RE (Rams 12/12 « go MAN réel ») : acheter(o) — appelé par la fiche MAN (10e) quand
//   l'écran montre le RE — envoie l'ordre SIGNÉ « reel / acheter » { m, mise, tpPct, slPct, perteMaxPct, dureeMin } ; la boîte d'envoi dit exactement ce
//   qui part (vrai ordre, marché, mise, objectif / stop / consignes qui VENDRONT). Sur la page du serveur, deposer() note d'abord ta fiche (19g
//   demanderMain) puis remet le TEXTE signé au lanceur, qui revérifie ta signature et achète. L'écran dit l'issue (acheté / non exécuté) dès qu'elle arrive.
// [GO RE BOTS · 11/12/2026] VERSION 20261211e · le RE = les BOTS avec le vrai argent (js/19g) : pourLanceur remet aussi « bots » (les décisions d'ouvrir et de
//   fermer des bots du RE) ; dès que l'exécuteur les suit (statut.mode « bots »), la poche tendance ne commande plus aucun ordre. Le statut reçu est
//   rapproché par 19g (positions réelles, portefeuille du RE = compte Bitvavo). Textes des gestes : ce sont les bots qui achètent et vendent.
// [GO RÉEL BRIQUES · 11/12/2026] VERSION 20261211a · la carte « Ton vrai argent » et l'étiquette « RE virtuel (simulation) » sont RETIRÉES (Rams 11/12 02:02 :
//   « aura réel est censé afficher les données de Bitvavo aux boutons et briques prévus ») : en RE, les briques de l'accueil lisent Bitvavo (js/19f).
// [GO RÉGLAGES · 10/12/2026] VERSION 20261210a · + carte « TON VRAI ARGENT · BITVAVO » en tête de « Mon argent » (valeur en € calculée par le lanceur au prix
//   Bitvavo, résultat depuis l'armement) ; sur l'écran RE, la carte du portefeuille RE dit « RE virtuel (simulation) » (Rams 10/12 : « l'écran RE montre un faux ton argent »).
// [GO RÉEL · 07/12/2026] VERSION 20261207g · js/19e-reel.js — ARGENT RÉEL · BITVAVO : le pont entre la page et l'exécuteur du lanceur (serveur/reel.js)
// Rams (07/12 21:45 « Go reel ») : AURA passe de VRAIS ordres sur son compte Bitvavo en suivant la poche tendance (js/15, LONG ou rien).
// Ce module ne passe AUCUN ordre et ne voit JAMAIS la clé en clair côté serveur :
//   • SERVEUR (page cerveau) : garde les ordres « reel » déjà vérifiés par 19b (TEXTE signé intact) jusqu'à ce que le lanceur les prenne (pourLanceur, toutes
//     les 5 s) avec ce que la poche tient (voulu : marché Bitvavo → date d'entrée, depuis S.tendance.pos, marché = table COUT_RE_BITVAVO de 10e6) ; reçoit en
//     retour le STATUT de l'exécuteur (S.reelBitvavo : lié, armé, soldes, positions, journal — aucun secret) ;
//   • ÉCRAN (tablette) : barre « Argent réel · Bitvavo » de l'accueil ; la clé et le secret tapés ici sont CHIFFRÉS pour le serveur seul (ECDH P-256 avec la
//     clé statique du serveur épinglée dans serveur/cerveau.json « lien_cle », HKDF-SHA256 « aura8-bitvavo-cle-1 », AES-256-GCM) puis envoyés par un ordre
//     SIGNÉ (19b envoyer, commande « reel ») ; les champs sont vidés aussitôt. Chaque geste montre ce qui change exactement avant de partir (règle 9).
(function () {
  'use strict';
  if (typeof window === 'undefined' || window._auraReel) return;
  var V = '20261217c', INFO = 'aura8-bitvavo-cle-1';
  var role = (window.__AURA_ROLE === 'serveur') ? 'serveur' : 'ecran';
  var file = [], FILE_MAX = 8;
  var num = function (x) { var v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
  var pcs = function (x) { return (x >= 0 ? '+' : '−') + Math.abs(x * 100).toFixed(1).replace('.', ',') + ' %'; };   // [GO PLAN]
  var txt = function (x, n) { return String(x === undefined || x === null ? '' : x).replace(/\s+/g, ' ').slice(0, n || 200); };
  function marche(pair) { try { var c = (typeof COUT_RE_BITVAVO !== 'undefined') ? COUT_RE_BITVAVO[pair] : null; return (c && c[0] !== 'USDC-EUR') ? c[0] : null; } catch (e) { return null; } }

  // ══════════ SERVEUR ══════════
  // appelé par 19b recevoir après TOUTES ses vérifications (clé épinglée, signature, date, jamais deux fois) ; le lanceur les refait sur le même texte
  function deposer(id, texte, a) {
    if (role !== 'serveur') return { _err: 'cette page n\'est pas le serveur' };
    if (file.length >= FILE_MAX) return { _err: 'trop d\'ordres « argent réel » en attente : réessaie dans 10 s' };
    // [GO MAN RÉEL · 12/12/2026] ton achat à la main : la page note ta fiche (19g) AVANT de remettre l'ordre — refusée ici (paire déjà tenue, exécuteur
    // muet), rien ne part au lanceur
    var main = null;
    if (a && a.action === 'acheter') {
      var B = window._reBots;
      if (!B || typeof B.demanderMain !== 'function') return { _err: 'module du RE absent (19g) : aucun achat' };
      main = B.demanderMain(id, a); if (!main || main._err) return { _err: (main && main._err) || 'achat à la main refusé' };
    }
    file.push({ id: String(id), texte: String(texte) });
    if (main) return { transmis: true, action: 'acheter', id: String(id), paire: main.paire, mise: main.mise, note: 'ordre remis à l\'exécuteur du serveur : l\'achat Bitvavo de ' + main.paire + ' part dans ≈ 5 s — l\'écran dit s\'il est passé' };
    return { transmis: true, action: a && a.action, note: 'remis à l\'exécuteur du serveur (≈ 5 s) : sa réponse s\'affiche dans « Argent réel · Bitvavo »' };
  }
  function voulu(t) {
    var o = {}; Object.keys(t.pos).forEach(function (p) { var q = t.pos[p], m = marche(p); if (m && q && q.side === 'long' && isFinite(num(q.t0))) o[m] = num(q.t0); });
    return o;
  }
  // [GO PLAN · 17/12/2026] le Bot Tendance : les entrées LONG de la poche sur les marchés du plan, leur part du capital ; joue = AUTO et RE en play
  function tendance(t) {
    var L = (window._tl && Array.isArray(window._tl.PLAN)) ? window._tl.PLAN : null;
    if (!L || !t || t.plan !== 1 || !t.pos || typeof t.pos !== 'object') return null;   // plan = 1 : posé par js/18f
    var o = { voulu: {}, poids: {}, joue: false };
    L.forEach(function (p) { var q = t.pos[p], m = marche(p); if (m && q && q.side === 'long' && isFinite(num(q.t0)) && num(q.q) > 0 && num(q.q) <= 1) { o.voulu[m] = num(q.t0); o.poids[m] = num(q.q); } });
    try { o.joue = S.botAutoMode !== false && (typeof _isModeRunning !== 'function' || !!_isModeRunning('real')); } catch (e) { o.joue = false; }
    return o;
  }
  function pourLanceur() {
    var t = null; try { t = S.tendance; } catch (e) {}
    var ok = window._stateReady === true && !!t && typeof t === 'object' && t.v === 1 && !!t.pos && typeof t.pos === 'object' && isFinite(num(t.depuis));
    var auto = false; try { auto = S.botAutoMode !== false; } catch (e) {}
    var o = { v: V, pret: ok, auto: auto, poche: ok ? num(t.depuis) : null, voulu: ok ? voulu(t) : null, ordres: file.splice(0, FILE_MAX) };
    // [GO RE BOTS · 11/12/2026] les décisions des bots du RE (19g) ; l'exécuteur qui les reçoit ne suit plus « poche » ni « voulu »
    try { var b = (window._reBots && typeof window._reBots.pourLanceur === 'function') ? window._reBots.pourLanceur() : null; if (b) { o.bots = b; o.pret = window._stateReady === true; } } catch (e) {}
    try { if (ok) { var td = tendance(t); if (td) o.tendance = td; } } catch (e) {}   // [GO PLAN]
    return o;
  }
  function statut(st) {
    if (!st || typeof st !== 'object') return;
    try { S.reelBitvavo = st; } catch (e) {}
    try { if (window._reBots && typeof window._reBots.statut === 'function') window._reBots.statut(st); } catch (e) {}   // [GO RE BOTS] positions réelles, portefeuille du RE = compte Bitvavo
    try { peindre(); } catch (e) {}
  }

  // ══════════ ÉCRAN ══════════
  function b64u(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function utf8(s) { return new TextEncoder().encode(s); }
  // → { e: { x, y }, n, iv, c } : rien ne permet de relire la clé sans la clé privée du serveur (ETAT/lien-cle.json)
  // kid = la clé d'ordres de CETTE tablette : dans le clair ET en données authentifiées — le lanceur refuse le blob signé par une autre tablette (relecture N1)
  async function chiffrer(srv, k, s, kid) {
    var pub = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: srv.x, y: srv.y, ext: true }, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    var eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
    var bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: pub }, eph.privateKey, 256);
    var sel = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
    var hk = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
    var K = await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: sel, info: utf8(INFO) }, hk, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    var c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: utf8(INFO + '|' + kid) }, K, utf8(JSON.stringify({ k: k, s: s, kid: kid }))));
    var e = await crypto.subtle.exportKey('jwk', eph.publicKey);
    return { e: { x: e.x, y: e.y }, n: b64u(sel), iv: b64u(iv), c: b64u(c) };
  }
  function cleServeur() {
    return fetch('serveur/cerveau.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('cerveau.json : HTTP ' + r.status); return r.json(); })
      .then(function (j) { var c = j && j.lien_cle; if (!c || !/^[A-Za-z0-9_-]{43}$/.test(String(c.x)) || !/^[A-Za-z0-9_-]{43}$/.test(String(c.y))) throw new Error('clé du serveur non épinglée'); return { x: c.x, y: c.y }; });
  }
  function toast(m, ms, niv) { try { if (typeof showToast === 'function') showToast(m, ms || 4000, niv || 'info'); } catch (e) {} }
  function envoyer(args, quoi, detail) {
    var O = window._auraOrdres;
    if (!O || typeof O.envoyer !== 'function' || !O.ecran()) { toast('💶 l\'argent réel passe par le serveur : cet écran ne commande pas de serveur', 5000, 'warn'); return false; }
    return O.envoyer('reel', args, quoi, detail);
  }
  // [GO MAN RÉEL · 12/12/2026] la fiche MAN, écran sur le RE (10e _openManTrade) : o = { paire, sens, mise, levier, tpPct, slPct, perteMaxPct, dureeMin }.
  // → vrai : pris en charge ici (ordre envoyé, ou refus dit) ; faux : pas le RE sur Bitvavo (la fiche suit son chemin d'avant).
  var suivis = [];   // tes achats remis à l'exécuteur, dont l'écran attend l'issue : { id, m, paire, t }
  function enRE() { try { return S.tradingMode === 'real' && !!window._reBots && window._reBots.reel(); } catch (e) { return false; } }
  function acheter(o) {
    if (!enRE()) return false;
    if (!o || typeof o !== 'object') return true;
    var m = marche(o.paire), mise = num(o.mise), s = st();
    if (o.sens !== 'long') { toast('💶 RE : Bitvavo est au comptant — tu peux ACHETER (LONG) ou vendre ce que tu tiens, pas vendre à découvert (SHORT)', 6000, 'warn'); return true; }
    if (!m) { toast('💶 RE : ' + txt(o.paire, 16) + ' n\'a pas de marché Bitvavo — aucun achat', 5000, 'warn'); return true; }
    if (!(mise > 0)) { toast('⚠ Mise invalide', 2500, 'warn'); return true; }
    if (!s) { toast('💶 RE : le statut de l\'argent réel n\'est pas encore reçu du serveur — réessaie dans quelques secondes (aucun achat)', 6000, 'warn'); return true; }
    if (s.lie !== true) { toast('💶 RE : aucune clé Bitvavo liée (barre « Argent réel · Bitvavo ») — aucun achat', 6000, 'warn'); return true; }
    // [GO MAN TÉLÉPHONE · 14/12/2026] cet appareil n'a pas lié la clé et la tablette ne l'a pas autorisé : rien ne part (le lanceur refuserait), et c'est dit
    var moi = monIdConnu();
    if (moi && typeof s.lieePar === 'string' && moi !== s.lieePar && !(Array.isArray(s.mains) && s.mains.indexOf(moi) >= 0)) { toast('📱 RE : cet appareil (code ' + moi + ') n\'est pas autorisé à acheter avec ton vrai argent — sur la tablette qui a lié la clé : barre « Argent réel · Bitvavo » › 📱 Autoriser. Aucun achat.', 9000, 'warn'); return true; }
    var min = num(s.miseMin) > 0 ? num(s.miseMin) : 8, q = m.split('-')[1] === 'EUR' ? 'euros' : 'USDC';
    var pause = false; try { pause = (typeof _isModeRunning === 'function') && !_isModeRunning('real'); } catch (e) {}
    // la boîte dit TOUT ce qui vendra (19b la coupe à 600 caractères : banc-man-reel le mesure). Les protections d'AURA valent aussi pour ta position (ta
    // règle : « le bot surveille et stoppe si nécessaire ») : 10f _lossCapSweep (perte du trade plafonnée entre 1,5 et 3 % — elle passe AVANT un stop plus
    // large), 07 trailing, « Tout vendre », Urgence / Bunker.
    var d = 'VRAI ORDRE Bitvavo : achat au marché de ' + n2(mise) + ' $ de ' + txt(o.paire, 16).split('/')[0] + ' (' + m + '), frais compris.'
      + '\nTON achat, séparé de ceux d\'AURA : les bots ne le ferment pas ; il part même désarmé ou en MANU.'
      + '\nVENDU par : ton ✕' + (o.tpPct > 0 ? ' · objectif +' + n2(o.tpPct) + ' %' : '') + (o.slPct > 0 ? ' · stop −' + n2(o.slPct) + ' %' : '')
      + (o.perteMaxPct > 0 ? ' · perte max ' + n2(o.perteMaxPct) + ' % du compte' : '') + (o.dureeMin > 0 ? ' · durée max ' + Math.round(o.dureeMin) + ' min' : '')
      + ' · protections d\'AURA (perte du trade de 1,5 à 3 %, AVANT un stop plus large ; trailing ; Tout vendre ; Urgence).'
      + (pause ? '\n⚠ RE en PAUSE : rien n\'est surveillé tant qu\'il n\'est pas en play ▶ (ton ✕ marche).' : '\nSurveillé tant que le RE est en play.')
      + (num(o.levier) > 1 ? '\nLevier ×' + Math.round(num(o.levier)) + ' ignoré (comptant).' : '')
      + '\nMise prise sur tes ' + q + ' libres (au moins ' + n2(min) + ') ; une position par paire.';
    envoyer({ action: 'acheter', m: m, mise: mise, tpPct: o.tpPct > 0 ? o.tpPct : null, slPct: o.slPct > 0 ? o.slPct : null, perteMaxPct: o.perteMaxPct > 0 ? o.perteMaxPct : null, dureeMin: o.dureeMin > 0 ? o.dureeMin : null },
      'ACHETER ' + txt(o.paire, 16) + ' à la main en RE · ' + n2(mise) + ' $ (vrai ordre Bitvavo)', d);
    return true;
  }
  // la page du serveur a noté ta fiche et remis l'ordre au lanceur (réponse de l'ordre, 19b appliquerIci) : r = { id, paire, mise }
  function parti(r) {
    if (role === 'serveur' || !r || typeof r !== 'object' || !/^[A-Za-z0-9_-]{4,40}$/.test(String(r.id))) return;
    var m = marche(String(r.paire)); if (!m) return;
    suivis.push({ id: String(r.id), m: m, paire: txt(r.paire, 16), t: Date.now() }); if (suivis.length > 8) suivis.shift();
  }
  // l'issue de tes achats, dite sur l'écran dès que le statut du serveur la porte : la position achetée ou le refus, à l'ID de TON ordre
  function suivre() {
    if (role === 'serveur' || !suivis.length) return;
    var s = st(); if (!s) return;
    suivis = suivis.filter(function (x) {
      var p = s.pos && s.pos[x.m];
      if (p && p.main === true && String(p.id) === x.id) { toast('🎛️ RE · ' + x.paire + ' ACHETÉ sur Bitvavo : ' + txt(p.base, 20) + ' pour ' + n2(p.cout) + ' ' + txt(p.q, 5) + ' (frais compris)', 8000, 'win'); return false; }
      var r = (s.refus && typeof s.refus === 'object') ? s.refus[x.id] : null;
      if (r) { toast('⛔ RE · achat ' + x.paire + ' NON exécuté : ' + txt(r.pourquoi, 160) + ' — rien n\'a été acheté', 9000, 'warn'); return false; }
      if (Date.now() - x.t > 300000) { toast('⏳ RE · achat ' + x.paire + ' : pas d\'issue reçue en 5 min — regarde « Argent réel · Bitvavo » avant de refaire le geste', 8000, 'warn'); return false; }
      return true;
    });
  }
  // ══════════ [GO MAN TÉLÉPHONE · 14/12/2026] qui achète à la main : la tablette qui a lié la clé, et les appareils qu'elle autorise ══════════
  var monId = null, monIdAt = 0;
  function monIdConnu() {   // le code d'appareil de CET écran (19b) — lu une fois par minute, jamais bloquant (inconnu : le lanceur décide)
    var O = window._auraOrdres;
    if (Date.now() - monIdAt > 60000 && O && typeof O.monId === 'function') { monIdAt = Date.now(); try { O.monId().then(function (k) { if (typeof k === 'string' && /^[0-9a-f]{16}$/.test(k)) monId = k; }, function () {}); } catch (e) {} }
    return monId;
  }
  var apps = null, appsAt = 0;
  function appareils() {   // tes appareils épinglés (serveur/cerveau.json « cles ») : { id, nom } — relus toutes les 10 min
    if (Date.now() - appsAt > 600000) {
      appsAt = Date.now();
      try { fetch('serveur/cerveau.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (j && Array.isArray(j.cles)) { apps = j.cles.filter(function (c) { return c && /^[0-9a-f]{16}$/.test(String(c.id)); }).slice(0, 8).map(function (c) { return { id: String(c.id), nom: txt(c.nom || 'appareil', 40) }; }); try { peindre(); } catch (e) {} }
      }, function () { appsAt = 0; }); } catch (e) { appsAt = 0; }
    }
    return apps;
  }
  function autoriser(k, oui, nom) {
    if (!/^[0-9a-f]{16}$/.test(String(k)) || typeof oui !== 'boolean') return false;
    return oui
      ? envoyer({ action: 'autoriser', k: String(k), oui: true }, '📱 Autoriser « ' + txt(nom, 40) + ' » à acheter à la main', 'Cet appareil (code ' + k + ') pourra ACHETER à la main avec ton vrai argent Bitvavo, par sa fiche MAN en RE, comme cette tablette.\nMêmes gardes : mise d\'au moins ' + n2((st() && st().miseMin) || 8) + ', jamais plus que le solde libre, une position par paire, 14 achats à la main par jour.\nEssai, Tout vendre, lier et oublier restent à cette tablette (armer et désarmer : tous tes appareils). Retirable ici à tout moment.')
      : envoyer({ action: 'autoriser', k: String(k), oui: false }, '📱 Retirer les achats de « ' + txt(nom, 40) + ' »', 'Cet appareil (code ' + k + ') ne pourra plus acheter à la main. Ses positions déjà achetées restent ; il peut toujours les fermer (✕) et désarmer.');
  }
  var IP = function () { var s = st(); return (s && s.ip) || 'du serveur (affichée ici dès que le serveur répond)'; };
  var GESTES = {
    lire: function () { envoyer({ action: 'lire' }, 'Bitvavo : lire le solde', 'Le serveur lit ton solde Bitvavo. Aucun ordre.'); },
    essai: function () { var s = st(); envoyer({ action: 'essai' }, 'Bitvavo : essai ' + ((s && s.essaiEur) || 6) + ' €', 'VRAI ORDRE : achat de ' + ((s && s.essaiEur) || 6) + ' € de BTC (marché BTC-EUR) sur ton compte Bitvavo, puis revente aussitôt.\nCoût attendu : quelques centimes (frais 0,25 % × 2 + écart).'); },
    armer: function () {
      var s = st();
      if (s && s.mode === 'tendance') envoyer({ action: 'armer', mode: 'tendance' }, 'Bitvavo : ARMER le Bot Tendance', 'VRAIS ordres sur ton compte Bitvavo, décidés par le BOT TENDANCE (go plan) :\n• BTC, ETH, SOL, XRP en USDC : ACHAT quand leur tendance 28 j monte (décidée le lundi), VENTE quand elle se retourne — positions tenues des semaines ;\n• tous tes euros libres sont changés en USDC à l\'armement ;\n• mise = part du risque de la paire (1 / agitation des 28 derniers jours) × le capital, jamais plus que le solde ; une part sous ' + ((s && s.miseMin) || 8) + ' USDC n\'est pas achetée ;\n• seulement les entrées APRÈS l\'armement ; achats seulement en AUTO et RE en play ; sorties suivies chaque semaine, modes en play ou non ;\n• ARRÊT des achats si ton compte Bitvavo tombe sous 51 % de sa valeur à l\'armement (−49 % : la pire baisse jamais mesurée ; un retrait compte aussi : ré-arme après un retrait ou un dépôt) ;\n• les bots n\'achètent plus en réel tant qu\'ils n\'ont rien prouvé ; ne touche pas à tes autres cryptos.\nRejeu 2018-2026 au coût Bitvavo : +408 % (2018-24), pire baisse −41 % ; une année à −27 %. Pas un conseil financier : ta décision.');
      else if (s && s.mode === 'bots') envoyer({ action: 'armer' }, 'Bitvavo : ARMER', 'VRAIS ordres sur ton compte Bitvavo, décidés par les BOTS du RE :\n• ACHAT quand le consensus des bots ouvre un LONG en RE (seuil appris, après les frais Bitvavo de la paire), VENTE quand ils ferment ;\n• tous les euros et USDC libres (au moins ' + ((s && s.kMin) || 88) + ' €), une part changée en USDC ;\n• mise = celle des bots, entre ' + ((s && s.miseMin) || 8) + ' et la part d\'une paire (argent libre ÷ 11 à l\'armement), jamais plus que le solde libre ;\n• seulement les décisions APRÈS l\'armement ; 14 achats par jour au plus ;\n• achats seulement en AUTO et RE en play ; ventes décidées par les bots tant que le RE est en play (ton ✕ et « Tout vendre » : toujours) ;\n• ne touche pas à la main aux cryptos qu\'AURA tient.');
      else envoyer({ action: 'armer' }, 'Bitvavo : ARMER', 'VRAIS ordres sur ton compte Bitvavo :\n• ACHAT quand la poche tendance entre (LONG), VENTE quand elle sort ;\n• tous les euros et USDC libres (au moins ' + ((s && s.kMin) || 88) + ' €), une part changée en USDC ;\n• mise = argent libre ÷ 11, jamais plus que le solde ;\n• seulement les entrées APRÈS l\'armement, une par paire et par semaine ;\n• achats seulement en AUTO ; sorties suivies TANT QUE l\'EV est en play ;\n• ne touche pas à la main aux cryptos qu\'AURA tient.');
    },
    desarmer: function () { envoyer({ action: 'desarmer' }, 'Bitvavo : désarmer', (st() && st().mode === 'tendance') ? 'Plus aucun achat. Les positions du Bot Tendance restent ; leur vente suit la tendance (sortie au retournement), ton ✕ et « Tout vendre » : toujours.' : (st() && st().mode === 'bots') ? 'Plus aucun achat. Les positions déjà achetées restent ; les bots du RE continuent de décider leur vente (RE en play).' : 'Plus aucun achat. Les positions déjà achetées restent ; leurs sorties restent suivies tant que l\'EV est en play (la poche tendance ne décide qu\'alors).'); },
    vendre_tout: function () {
      var s = st(), L = s && s.pos ? Object.keys(s.pos) : [];
      envoyer({ action: 'vendre_tout' }, 'Bitvavo : TOUT VENDRE', 'VRAIS ORDRES : vente au marché de tout ce qu\'AURA a acheté, tes achats à la main passés par AURA compris (' + (L.length ? L.join(', ') : 'rien pour l\'instant') + '), puis désarmé.\nTes autres cryptos ne sont pas touchées. Les USDC changés à l\'armement restent en USDC (à revendre en euros dans l\'appli si tu veux).');
    },
    oublier: function () { envoyer({ action: 'oublier' }, 'Bitvavo : oublier la clé', 'Le serveur efface ta clé et désarme. Supprime-la aussi dans Bitvavo (Paramètres → API).\nLes positions restent sur ton compte (tu peux les vendre dans l\'appli Bitvavo).'); },
    lier: function () {
      var ik = el('reelCle'), is = el('reelSecret'), k = ik ? ik.value.trim() : '', s = is ? is.value.trim() : '';
      if (!/^[A-Za-z0-9]{32,128}$/.test(k) || !/^[A-Za-z0-9]{32,256}$/.test(s)) { toast('💶 colle la clé API et le secret de Bitvavo (lettres et chiffres)', 5000, 'warn'); return; }
      var O = window._auraOrdres; if (!O || typeof O.monId !== 'function') { toast('💶 module des ordres absent', 4000, 'warn'); return; }
      Promise.all([cleServeur(), O.monId()]).then(function (r) { if (!r[1]) throw new Error('tablette pas appairée'); return chiffrer(r[0], k, s, r[1]); }).then(function (blob) {
        if (ik) ik.value = ''; if (is) is.value = '';
        envoyer(Object.assign({ action: 'cle' }, blob), 'Bitvavo : lier la clé ' + k.slice(0, 6) + '…', 'La clé part CHIFFRÉE pour le serveur seul : ni la page du serveur, ni les backups, ni GitHub ne la voient en clair. Seule CETTE tablette pourra ensuite armer, désarmer ou tout vendre.\nAvant, dans Bitvavo : droits « Voir » + « Trader » seulement, « Retrait » DÉSACTIVÉ, liste blanche d\'IP = ' + IP() + '.');
      }, function (e) { toast('💶 chiffrement impossible : ' + txt(e && e.message, 120), 6000, 'warn'); });
    }
  };
  function st() { try { var s = S.reelBitvavo; return (s && typeof s === 'object') ? s : null; } catch (e) { return null; } }
  function el(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function n2(x) { var v = num(x); return isFinite(v) ? v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'; }
  function dt(t) { var v = num(t); return v > 0 ? new Date(v).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—'; }
  function ligne(p, texte, couleur) { var d = document.createElement('div'); d.textContent = texte; d.style.cssText = 'font-size:12px;margin:3px 0;' + (couleur ? 'color:' + couleur + ';' : ''); p.appendChild(d); return d; }
  function bouton(p, texte, geste, fort) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = texte; b.setAttribute('data-geste', geste);
    b.style.cssText = 'margin:4px 6px 4px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--border,#444);background:' + (fort === true ? 'var(--down,#c0392b)' : 'transparent') + ';color:inherit;font-size:12px;';
    b.onclick = typeof fort === 'function' ? fort : function () { GESTES[geste](); }; p.appendChild(b); return b;
  }
  function peindre() {
    var bar = el('reelBar'); if (!bar) return;
    var s = st(), cnt = el('reelBarCounter'), pz = el('reelBarPos');
    var etat = !s ? 'statut inconnu' : !s.lie ? 'non lié' : s.arme ? 'ARMÉ' : 'lié · désarmé';
    if (cnt) { cnt.textContent = etat; cnt.style.color = s && s.arme ? 'var(--up)' : ''; }
    var np = s && s.pos ? Object.keys(s.pos).length : 0;
    if (pz) pz.textContent = np + ' position' + (np > 1 ? 's' : '');
    if (s && s.arme) bar.classList.add('has-active'); else bar.classList.remove('has-active');
    if (!bar.classList.contains('open')) return;
    var g = el('reelGrid'); if (!g) return;
    g.textContent = '';
    if (!s) ligne(g, role === 'serveur' ? 'L\'exécuteur du lanceur n\'a pas encore répondu.' : 'Statut du serveur pas encore reçu (il arrive par le lien direct).');
    else {
      ligne(g, s.lie ? '🔑 Clé liée (' + txt(s.empreinte, 8) + '…) · ' + (s.arme ? 'ARMÉ depuis le ' + dt(s.armeAt) + (s.auto === false ? ' · MANU : achats suspendus' : '') : 'désarmé') : '🔑 Aucune clé liée.', s.arme ? 'var(--up)' : '');
      if (s.soldes) ligne(g, '💶 Solde libre : ' + Object.keys(s.soldes).map(function (k) { return k + ' ' + n2(s.soldes[k]); }).join(' · ') + ' (lu le ' + dt(s.soldesAt) + ')');
      if (s.mode === 'tendance') ligne(g, '📈 Le RE suit le BOT TENDANCE (go plan) : BTC, ETH, SOL, XRP — achat au lundi où la tendance 28 j monte, vente au retournement' + (num(s.Kq) > 0 ? ' · capital ' + n2(s.Kq) + ' USDC' : ' · ré-arme pour lui donner le capital'), 'var(--up)');
      if (s.mode === 'tendance' && s.K && num(s.K.val) > 0 && num(s.valeur) > 0 && num(s.K.btcEur) > 0 && num(s.btcEur) > 0) ligne(g, '📊 Depuis l\'armement : ton compte ' + pcs(num(s.valeur) / num(s.K.val) - 1) + ' · BTC gardé ' + pcs(num(s.btcEur) / num(s.K.btcEur) - 1) + ' (le chiffre de la semaine du plan)');
      if (s.arret) ligne(g, '⛔ ARRÊT des achats le ' + dt(s.arret.t) + ' : compte ' + n2(s.arret.val) + ' € pour ' + n2(s.arret.ref) + ' € à l\'armement (plus de −49 %) — à réexaminer ; ré-armer le lève', 'var(--down)');
      if (s.K) ligne(g, '🎯 Armé avec ' + n2(s.K.eur) + ' € · ' + (s.mode === 'tendance' ? 'part par paire = 1 / agitation 28 j × le capital' : s.mode === 'bots' ? 'les BOTS du RE décident achats et ventes · mise par paire : de ' + n2(s.miseMin || 8) + ' à ' + (s.mises ? n2(s.mises.USDC) + ' USDC / ' + n2(s.mises.EUR) + ' €' : '—') : 'mise par paire : ' + (s.mises ? n2(s.mises.USDC) + ' USDC / ' + n2(s.mises.EUR) + ' €' : '—')));
      Object.keys(s.pos || {}).forEach(function (m) { var p = s.pos[m]; ligne(g, (p.main === true ? '🎛️ à la main · ' : p.tendance === true ? '📈 Bot Tendance · ' : '🤖 bots · ') + m + ' : ' + txt(p.base, 20) + ' achetés ' + n2(p.cout) + ' ' + txt(p.q, 5) + ' le ' + dt(p.t)); });
      if (s.essai) ligne(g, s.essai.ok ? '🧪 Essai du ' + dt(s.essai.t) + ' : acheté ' + n2(s.essai.achat) + ' €, revendu ' + n2(s.essai.revente) + ' € (coût ' + n2(s.essai.cout) + ' €)' : '🧪 Essai raté : ' + txt(s.essai.err, 160), s.essai.ok ? 'var(--up)' : 'var(--down)');
      if (s.err) ligne(g, '⚠ ' + dt(s.err.t) + ' : ' + txt(s.err.m, 240), 'var(--down)');
      if (s.errReseau) ligne(g, '⏳ passager, ' + dt(s.errReseau.t) + ' : ' + txt(s.errReseau.m, 160) + ' (s\'efface au prochain appel réussi)', 'var(--text-muted,#999)');
      (s.journal || []).slice(-6).reverse().forEach(function (j) { ligne(g, '· ' + dt(j.t) + ' ' + txt(j.quoi, 60) + (j.m ? ' ' + txt(j.m, 12) : '') + (j.ok === false ? ' ✗ ' + txt(j.err, 120) : ' ✓'), j.ok === false ? 'var(--down)' : 'var(--text-muted,#999)'); });
    }
    ligne(g, 'Liste blanche Bitvavo : IP ' + IP() + ' · droits « Voir » + « Trader », « Retrait » désactivé.', 'var(--text-muted,#999)');
    if (role === 'serveur') return;
    var z = document.createElement('div'); z.style.marginTop = '6px'; g.appendChild(z);
    var ik = document.createElement('input'); ik.id = 'reelCle'; ik.type = 'password'; ik.autocomplete = 'off'; ik.placeholder = 'clé API Bitvavo';
    var is = document.createElement('input'); is.id = 'reelSecret'; is.type = 'password'; is.autocomplete = 'off'; is.placeholder = 'secret API Bitvavo';
    [ik, is].forEach(function (i) { i.style.cssText = 'width:100%;margin:3px 0;padding:6px;border-radius:6px;border:1px solid var(--border,#444);background:transparent;color:inherit;font-size:12px;'; z.appendChild(i); });
    bouton(z, '🔑 Lier la clé', 'lier');
    var b = document.createElement('div'); g.appendChild(b);
    bouton(b, '👁 Lire le solde', 'lire'); bouton(b, '🧪 Essai 6 €', 'essai');
    if (s && s.arme) bouton(b, '⏹ Désarmer', 'desarmer'); else bouton(b, '▶ ARMER', 'armer', true);
    bouton(b, '💥 Tout vendre', 'vendre_tout', true); bouton(b, '🗑 Oublier la clé', 'oublier');
    peindreAppareils(g, s);
  }
  // [GO MAN TÉLÉPHONE · 14/12/2026] « 📱 Achats à la main » : la tablette liée autorise ou retire ; un autre appareil lit s'il est autorisé
  function peindreAppareils(g, s) {
    if (!s || s.lie !== true || typeof s.lieePar !== 'string') return;
    var moi = monIdConnu(), L = appareils(), M = Array.isArray(s.mains) ? s.mains : [];
    var z = document.createElement('div'); z.style.marginTop = '8px'; g.appendChild(z);
    ligne(z, '📱 Achats à la main avec ton vrai argent', '');
    if (!moi) { ligne(z, 'Code de cet appareil pas encore lu…', 'var(--text-muted,#999)'); return; }
    if (moi !== s.lieePar) { ligne(z, M.indexOf(moi) >= 0 ? '✅ Cet appareil achète à la main (autorisé par ta tablette).' : '⛔ Cet appareil n\'achète pas à la main : autorise-le ici, sur la tablette qui a lié la clé (code ' + s.lieePar + ').', M.indexOf(moi) >= 0 ? 'var(--up)' : 'var(--text-muted,#999)'); return; }
    ligne(z, '✅ Cette tablette (elle a lié la clé).', 'var(--up)');
    if (!L) { ligne(z, 'Liste de tes appareils en cours de lecture…', 'var(--text-muted,#999)'); return; }
    L.filter(function (a) { return a.id !== moi; }).forEach(function (a) {
      var oui = M.indexOf(a.id) >= 0, r = document.createElement('div'); z.appendChild(r);
      ligne(r, (oui ? '✅ ' : '⛔ ') + a.nom + ' (' + a.id + ')' + (oui ? ' : achète à la main' : ' : n\'achète pas'), oui ? 'var(--up)' : '');
      bouton(r, oui ? 'Retirer' : '📱 Autoriser', 'autoriser', function () { autoriser(a.id, !oui, a.nom); });
    });
  }
  var ouvert = false;
  function toggle() { var bar = el('reelBar'); if (!bar) return; ouvert = !bar.classList.contains('open'); if (ouvert) bar.classList.add('open'); else bar.classList.remove('open'); try { peindre(); } catch (e) {} }
  // l'écran repeint toutes les 5 s, sauf pendant la saisie de la clé (le repeint viderait les champs)
  setInterval(function () { try { suivre(); } catch (e) {} try { var a = document.activeElement; if (a && (a.id === 'reelCle' || a.id === 'reelSecret')) return; var i = el('reelCle'), j = el('reelSecret'); if ((i && i.value) || (j && j.value)) return; peindre(); } catch (e) {} }, 5000);

  window._auraReel = Object.freeze({ V: V, role: role, faire: function (g) { if (GESTES[g]) GESTES[g](); }, acheter: acheter, autoriser: autoriser, parti: parti, suivre: suivre, deposer: deposer, pourLanceur: pourLanceur, statut: statut, chiffrer: chiffrer, voulu: voulu, peindre: peindre, toggle: toggle, GESTES: Object.keys(GESTES) });
  window._reelToggle = toggle;
  if (role !== 'serveur') { try { monIdConnu(); } catch (e) {} }   // [GO MAN TÉLÉPHONE] le code de cet écran lu dès le chargement (la fiche MAN le connaît avant le 1er geste)
})();
