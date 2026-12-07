// [GO ÉCRAN VIVANT · 07/12/2026] VERSION 20261207c · js/19d-ecran-vivant.js — CLAUDE VOIT LE TÉLÉPHONE ET LA TABLETTE EN DIRECT
// Rams (07/12 01:24) : « Comment on peut faire que tu puisses aller voir en direct tel ou tablette ? » ; 01:27 « Go écran vivant ».
// AVANT (*app*) : Claude ne voyait que le SERVEUR (pont, connecteur) ; un écran ne se voyait que par ses erreurs Sentry et ses ordres — le « −40 % »
// des cartes (07/12 00:53) n'a été vu que par la capture de Rams.
// ICI, sur un ÉCRAN seulement (19 _auraCerveau.ecran(), lien direct vivant, 19c) :
//   • FICHE chaque minute tant que l'écran est regardé : version chargée, appareil (taille, natif), état du lien et de la synchro, page et onglet ouverts,
//     AUTO / MAN et mode, TEXTE de l'en-tête et de la page affichée (ce que Rams lit, chiffres compris), dernières erreurs JS de l'écran ;
//   • sur DEMANDE (« veux » du serveur : connecteur aura_voir_ecran, rejeu/pont.js voir) : la même fiche, plus les MESURES d'affichage de la vue
//     (ce qui dépasse de l'écran, textes coupés, textes < 10 px — les règles de rejeu/sonde_ecrans.js) et le Guardian de l'écran ; avec capture :
//     la vue REDESSINÉE en image (html2canvas 1.4.1, MIT, vendor/ (hors de js/ : les bancs lisent js/), chargé à la première capture seulement, intégrité SHA-384 vérifiée), JPEG,
//     envoyée en morceaux par le lien (trame ≤ 16 Ko, serveur/lien.js ENTREE_MAX). Les champs de saisie de mot de passe / PAT ne sont jamais dessinés.
// Le serveur range fiches et captures dans aura-pont (ecrans/, dépôt PRIVÉ) ; Claude les lit par le connecteur. Rien ici ne touche à l'état,
// à l'argent ni aux ordres : lecture du DOM et de la copie, envoi par 19c (types « fiche » et « capt » seulement).
(function () {
  'use strict';
  var V = '20261207c';
  var FICHE_MS = 60000, TEXTE_MAX = 5000, ENTETE_MAX = 500, ERR_MAX = 12, MORCEAU = 11000, CAPT_MAX = 1400000, QUALITE = 0.6;
  var H2C = { src: 'vendor/html2canvas.min.js', integrite: 'sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H' };
  var DOC = (function () { try { var cs = document.currentScript, m = cs && /[?&]v=([0-9]{8}[a-z])\b/.exec(cs.src || ''); return m ? m[1] : null; } catch (e) { return null; } })();
  var PAGES = ['Home', 'Agents', 'Marché', 'DAO', 'Chain', 'Fiscal'];
  var st = { v: V, fiches: 0, veux: 0, captures: 0, captureErr: null, derniere: 0, err: null };
  window._auraEcranVivantSt = st;
  function now() { return Date.now(); }
  function txt(x, n) { return String(x === undefined || x === null ? '' : x).slice(0, n || 200); }
  function plat(s) { return String(s || '').replace(/[ \t\r\f\v]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim(); }
  function ecran() { try { var c = window._auraCerveau; return !!c && typeof c.ecran === 'function' && c.ecran() === true; } catch (e) { return false; } }
  function lien() { var L = window._auraLien; return (L && typeof L.vivant === 'function' && L.vivant() && typeof L.envoyerEcran === 'function') ? L : null; }

  // ── erreurs JS de CET écran (Guardian d'un écran montre celles du serveur) ──
  var erreurs = [];
  function noter(m, ou) { erreurs.push({ t: now(), m: txt(m, 200), ou: txt(ou, 80) }); if (erreurs.length > ERR_MAX) erreurs.shift(); }
  try {
    window.addEventListener('error', function (e) { noter(e && e.message, e && e.filename ? String(e.filename).split('/').pop().split('?')[0] + ':' + e.lineno : ''); });
    window.addEventListener('unhandledrejection', function (e) { var r = e && e.reason; noter('(promesse) ' + ((r && r.message) || r), ''); });
  } catch (e) {}

  // ── ce qui est affiché ──
  function vis(e) { try { var s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch (x) { return false; } }
  function racine() {
    var op = document.getElementById('outilsPanel'), sb = document.getElementById('settingsBackdrop');
    if (op && op.classList.contains('show')) { var ot = op.querySelector('.outils-tab.active'); return { el: op, nom: 'Outils avancés' + (ot ? ' › ' + txt(plat(ot.textContent), 30) : '') }; }
    if (sb && sb.classList.contains('active')) return { el: sb, nom: 'Réglages' };
    var p = document.querySelector('.page.active'), n = p ? Number(String(p.id).replace('page', '')) : -1;
    return { el: p, nom: PAGES[n] || (p ? p.id : '?') };
  }
  function appareil() {
    var ua = String(navigator.userAgent || ''), m = /Android [0-9.]+; ([^;)]+)/.exec(ua);
    var nat = false; try { nat = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()); } catch (e) {}
    return { w: window.innerWidth, h: window.innerHeight, dpr: Math.round((window.devicePixelRatio || 1) * 100) / 100, orient: window.innerWidth > window.innerHeight ? 'paysage' : 'portrait',
      modele: m ? txt(m[1], 40) : null, android: txt((/Android ([0-9.]+)/.exec(ua) || [])[1], 10) || null, natif: nat, visible: !document.hidden };
  }
  function lienEtat() {
    var s = window._auraLienSt || {}, cs = window._auraCerveau, sync = null;
    try { sync = Number(localStorage.getItem('aura_synchro_at')) || null; } catch (e) {}
    return { etat: txt(s.etat, 30), depuis: s.depuis || null, vueAt: s.vueAt || null, bases: s.bases || 0, desync: s.desync || 0, ordres: s.ordres || 0, err: s.err ? txt(s.err, 140) : null,
      synchroAuto: (function () { try { return localStorage.getItem('aura_synchro'); } catch (e) { return null; } })(), derniereSynchro: sync,
      cerveau: cs && typeof cs.role === 'function' ? cs.role() : null };
  }
  // mesures de la vue (mêmes règles que rejeu/sonde_ecrans.js) : dépassements de l'écran, textes coupés, textes < 10 px, cibles < 24 px
  function mesures(el) {
    var out = { depasse: [], coupes: [], petits: 0, cibles: 0, n: 0, docX: 0 };
    if (!el) return out;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    function sel(e) { if (e.id) return '#' + e.id; var c = (typeof e.className === 'string' && e.className.trim()) ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''; return e.tagName.toLowerCase() + c; }
    function defile(e) { for (var a = e.parentElement; a && a !== document.body; a = a.parentElement) { var s = getComputedStyle(a); if (/(auto|scroll)/.test(s.overflowX) && a.scrollWidth > a.clientWidth + 1) return true; } return false; }
    function rogneDedans(e) { var r = e.getBoundingClientRect(); for (var a = e.parentElement; a && a !== document.body; a = a.parentElement) { var s = getComputedStyle(a); if (s.overflowX !== 'visible') { var ra = a.getBoundingClientRect(); if (r.right > ra.right + 1) return ra.right <= vw + 1; } } return false; }
    var L = el.getElementsByTagName('*');
    for (var i = 0; i < L.length && i < 6000; i++) {
      var e = L[i]; if (!vis(e)) continue; out.n++;
      var r = e.getBoundingClientRect(), s = getComputedStyle(e);
      if (r.right > vw + 1 && r.left < vw - 1 && !defile(e) && !rogneDedans(e)) {
        var enfant = false; for (var j = 0; j < e.children.length; j++) { var c = e.children[j]; if (vis(c) && c.getBoundingClientRect().right > vw + 1) { enfant = true; break; } }
        if (!enfant && out.depasse.length < 6) out.depasse.push({ el: txt(sel(e), 60), droite: Math.round(r.right), txt: txt(plat(e.textContent), 40) });
      }
      var direct = false; for (var k = 0; k < e.childNodes.length; k++) if (e.childNodes[k].nodeType === 3 && e.childNodes[k].textContent.trim()) { direct = true; break; }
      if (direct && s.overflowX !== 'visible' && e.scrollWidth > e.clientWidth + 2 && s.textOverflow !== 'ellipsis' && out.coupes.length < 6) out.coupes.push({ el: txt(sel(e), 60), txt: txt(plat(e.textContent), 50) });
      if (direct && parseFloat(s.fontSize) < 10) out.petits++;
      if ((e.tagName === 'BUTTON' || e.hasAttribute('onclick')) && Math.min(r.width, r.height) < 24 && r.top < vh && r.bottom > 0) out.cibles++;
    }
    out.docX = Math.max(0, document.documentElement.scrollWidth - vw);
    return out;
  }
  function guardianEcran() {   // l'analyse de CETTE page (la copie de l'écran) — le serveur a la sienne (aura_guardian)
    var G = window.GuardianCore; if (!G || typeof G.runAll !== 'function') return Promise.resolve(null);
    return Promise.resolve().then(function () { return G.runAll(); }).then(function (rep) {
      var R = (rep && rep.results) || [], pb = R.filter(function (x) { return x && (x.level === 'crit' || x.level === 'warn'); });
      return { crit: R.filter(function (x) { return x && x.level === 'crit'; }).length, warn: R.filter(function (x) { return x && x.level === 'warn'; }).length, ok: R.filter(function (x) { return x && x.level === 'ok'; }).length,
        problemes: pb.slice(0, 10).map(function (x) { return txt('[' + x.level + '] ' + x.group + ' · ' + x.title, 200); }) };
    }, function () { return null; });
  }
  function fiche(complete, id) {
    var R = racine(), sb = document.getElementById('statusBar'), lbl = document.getElementById('modeLabelText');
    var f = { v: 1, t: now(), lecteur: V, doc: DOC, voirId: id || null, appareil: appareil(), lien: lienEtat(),
      vue: { nom: R.nom, page: (typeof S !== 'undefined' && S) ? S.currentPage : null, mode: (typeof S !== 'undefined' && S) ? txt(S.tradingMode, 12) : null, autoMan: lbl ? txt(lbl.textContent.trim(), 8) : null,
        defilement: R.el ? Math.round(R.el.scrollTop || 0) : 0 },
      entete: sb ? txt(plat(sb.innerText), ENTETE_MAX) : null,
      affiche: R.el ? txt(plat(R.el.innerText), TEXTE_MAX) : null,
      erreurs: erreurs.slice(-ERR_MAX) };
    if (!complete) return Promise.resolve(f);
    try { f.mesures = mesures(R.el); } catch (e) { f.mesures = { err: txt(e && e.message, 120) }; }
    return guardianEcran().then(function (g) { f.guardian = g; return f; });
  }

  // ── capture : la vue redessinée (html2canvas), JPEG ──
  var h2cCharge = null;
  function chargerH2c() {
    if (typeof window.html2canvas === 'function') return Promise.resolve(window.html2canvas);
    if (h2cCharge) return h2cCharge;
    h2cCharge = new Promise(function (ok, non) {
      var s = document.createElement('script');
      s.src = H2C.src + (DOC ? '?v=' + DOC : ''); s.integrity = H2C.integrite; s.crossOrigin = 'anonymous'; s.async = true;
      s.onload = function () { typeof window.html2canvas === 'function' ? ok(window.html2canvas) : non(new Error('html2canvas absent après chargement')); };
      s.onerror = function () { h2cCharge = null; non(new Error('html2canvas : chargement refusé (réseau ou intégrité)')); };
      document.head.appendChild(s);
    });
    return h2cCharge;
  }
  function cache(el) {   // jamais dessinés : champs de mot de passe / PAT, et le voile de veille
    try {
      if (el.tagName === 'INPUT' && (el.type === 'password' || /pat|github_pat|jeton|token|cl[ée]/i.test((el.id || '') + ' ' + (el.placeholder || '')))) return true;
      if (el.id === 'pontDirectSaisie') return true;
    } catch (e) {}
    return false;
  }
  function capture() {
    return chargerH2c().then(function (h2c) {
      var w = window.innerWidth, h = window.innerHeight;
      return h2c(document.body, { x: window.scrollX, y: window.scrollY, width: w, height: h, windowWidth: w, windowHeight: h, scale: 1, logging: false, useCORS: false, allowTaint: false,
        backgroundColor: '#06080d', ignoreElements: cache });
    }).then(function (cv) {
      var u = cv.toDataURL('image/jpeg', QUALITE), b = u.slice(u.indexOf(',') + 1);
      if (!/^data:image\/jpeg;base64,/.test(u) || b.length > CAPT_MAX) throw new Error('capture : ' + (b.length > CAPT_MAX ? 'trop lourde (' + b.length + ')' : 'pas un JPEG'));
      return { w: cv.width, h: cv.height, b64: b };
    });
  }
  function envoyerCapture(L, id, c) {   // morceaux dans l'ordre (19c chiffre et envoie dans l'ordre des compteurs)
    var n = Math.ceil(c.b64.length / MORCEAU), p = Promise.resolve(true);
    for (var i = 0; i < n; i++) (function (i) { p = p.then(function (ok) { return ok && L.envoyerEcran({ t: 'capt', id: id, i: i, n: n, w: c.w, h: c.h, d: c.b64.slice(i * MORCEAU, (i + 1) * MORCEAU) }); }); })(i);
    return p;
  }

  // ── envois ──
  var occupe = false;
  function envoyerFiche(complete, id) {
    var L = lien(); if (!L || !ecran()) return Promise.resolve(false);
    return fiche(complete, id).then(function (f) {
      // la trame chiffrée doit rester sous ENTREE_MAX (16 Ko, serveur/lien.js) : octets UTF-8 de la trame entière (guillemets échappés, accents sur 2 octets) ≤ 14 000
      var t = JSON.stringify(f), poids = function (x) { return new TextEncoder().encode(JSON.stringify({ t: 'fiche', f: x })).length; };
      for (var k = 0; k < 8 && poids(t) > 14000; k++) { f.affiche = txt(f.affiche, Math.floor(String(f.affiche || '').length * 0.7)); if (k > 3) { f.mesures = f.mesures && { petits: f.mesures.petits, cibles: f.mesures.cibles, n: f.mesures.n }; f.erreurs = f.erreurs.slice(-3); } t = JSON.stringify(f); }
      if (poids(t) > 14000) return false;
      return L.envoyerEcran({ t: 'fiche', f: t });
    }).then(function (ok) { if (ok) { st.fiches++; st.derniere = now(); } return ok; }, function (e) { st.err = txt(e && e.message, 140); return false; });
  }
  // le serveur demande (connecteur / session) : { t: 'veux', id, capture } — appelé par 19c
  function veux(o) {
    if (!o || typeof o.id !== 'string' || !/^\d{8}-\d{6}-[a-z0-9]{4,12}$/.test(o.id) || occupe) return;
    occupe = true; st.veux++;
    envoyerFiche(true, o.id).then(function () {
      if (o.capture !== true) return;
      var L = lien(); if (!L) return;
      return capture().then(function (c) { return envoyerCapture(L, o.id, c).then(function (ok) { if (ok) st.captures++; }); },
        function (e) { st.captureErr = txt(e && e.message, 140); return L.envoyerEcran({ t: 'capt', id: o.id, i: 0, n: 1, err: st.captureErr }); });
    }).then(function () { occupe = false; }, function () { occupe = false; });
  }
  setInterval(function () { try { if (!document.hidden && ecran() && lien() && !occupe && now() - st.derniere >= FICHE_MS - 1000) envoyerFiche(false, null); } catch (e) {} }, 15000);
  try { document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(function () { if (!occupe) envoyerFiche(false, null); }, 3000); }); } catch (e) {}

  window._auraEcranVivant = Object.freeze({ V: V, veux: veux, fiche: fiche, mesures: mesures, envoyerFiche: envoyerFiche, _cache: cache, _morceau: MORCEAU });
})();
