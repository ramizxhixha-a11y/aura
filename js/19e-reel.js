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
  var V = '20261210a', INFO = 'aura8-bitvavo-cle-1';
  var role = (window.__AURA_ROLE === 'serveur') ? 'serveur' : 'ecran';
  var file = [], FILE_MAX = 8;
  var num = function (x) { var v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
  var txt = function (x, n) { return String(x === undefined || x === null ? '' : x).replace(/\s+/g, ' ').slice(0, n || 200); };
  function marche(pair) { try { var c = (typeof COUT_RE_BITVAVO !== 'undefined') ? COUT_RE_BITVAVO[pair] : null; return (c && c[0] !== 'USDC-EUR') ? c[0] : null; } catch (e) { return null; } }

  // ══════════ SERVEUR ══════════
  // appelé par 19b recevoir après TOUTES ses vérifications (clé épinglée, signature, date, jamais deux fois) ; le lanceur les refait sur le même texte
  function deposer(id, texte, a) {
    if (role !== 'serveur') return { _err: 'cette page n\'est pas le serveur' };
    if (file.length >= FILE_MAX) return { _err: 'trop d\'ordres « argent réel » en attente : réessaie dans 10 s' };
    file.push({ id: String(id), texte: String(texte) });
    return { transmis: true, action: a && a.action, note: 'remis à l\'exécuteur du serveur (≈ 5 s) : sa réponse s\'affiche dans « Argent réel · Bitvavo »' };
  }
  function voulu(t) {
    var o = {}; Object.keys(t.pos).forEach(function (p) { var q = t.pos[p], m = marche(p); if (m && q && q.side === 'long' && isFinite(num(q.t0))) o[m] = num(q.t0); });
    return o;
  }
  function pourLanceur() {
    var t = null; try { t = S.tendance; } catch (e) {}
    var ok = window._stateReady === true && !!t && typeof t === 'object' && t.v === 1 && !!t.pos && typeof t.pos === 'object' && isFinite(num(t.depuis));
    var auto = false; try { auto = S.botAutoMode !== false; } catch (e) {}
    return { v: V, pret: ok, auto: auto, poche: ok ? num(t.depuis) : null, voulu: ok ? voulu(t) : null, ordres: file.splice(0, FILE_MAX) };
  }
  function statut(st) {
    if (!st || typeof st !== 'object') return;
    try { S.reelBitvavo = st; } catch (e) {}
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
  var IP = function () { var s = st(); return (s && s.ip) || 'du serveur (affichée ici dès que le serveur répond)'; };
  var GESTES = {
    lire: function () { envoyer({ action: 'lire' }, 'Bitvavo : lire le solde', 'Le serveur lit ton solde Bitvavo. Aucun ordre.'); },
    essai: function () { var s = st(); envoyer({ action: 'essai' }, 'Bitvavo : essai ' + ((s && s.essaiEur) || 6) + ' €', 'VRAI ORDRE : achat de ' + ((s && s.essaiEur) || 6) + ' € de BTC (marché BTC-EUR) sur ton compte Bitvavo, puis revente aussitôt.\nCoût attendu : quelques centimes (frais 0,25 % × 2 + écart).'); },
    armer: function () {
      var s = st();
      envoyer({ action: 'armer' }, 'Bitvavo : ARMER', 'VRAIS ordres sur ton compte Bitvavo :\n• ACHAT quand la poche tendance entre (LONG), VENTE quand elle sort ;\n• tous les euros et USDC libres (au moins ' + ((s && s.kMin) || 88) + ' €), une part changée en USDC ;\n• mise = argent libre ÷ 11, jamais plus que le solde ;\n• seulement les entrées APRÈS l\'armement, une par paire et par semaine ;\n• achats seulement en AUTO ; sorties suivies TANT QUE l\'EV est en play ;\n• ne touche pas à la main aux cryptos qu\'AURA tient.');
    },
    desarmer: function () { envoyer({ action: 'desarmer' }, 'Bitvavo : désarmer', 'Plus aucun achat. Les positions déjà achetées restent ; leurs sorties restent suivies tant que l\'EV est en play (la poche tendance ne décide qu\'alors).'); },
    vendre_tout: function () {
      var s = st(), L = s && s.pos ? Object.keys(s.pos) : [];
      envoyer({ action: 'vendre_tout' }, 'Bitvavo : TOUT VENDRE', 'VRAIS ORDRES : vente au marché de tout ce qu\'AURA a acheté (' + (L.length ? L.join(', ') : 'rien pour l\'instant') + '), puis désarmé.\nTes autres cryptos ne sont pas touchées. Les USDC changés à l\'armement restent en USDC (à revendre en euros dans l\'appli si tu veux).');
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
    b.style.cssText = 'margin:4px 6px 4px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--border,#444);background:' + (fort ? 'var(--down,#c0392b)' : 'transparent') + ';color:inherit;font-size:12px;';
    b.onclick = function () { GESTES[geste](); }; p.appendChild(b); return b;
  }
  // la carte du vrai argent (toutes les vues) et l'étiquette « RE virtuel » de la carte du portefeuille quand l'écran montre le RE
  function peindreHero(s) {
    var q = el('qPortfolio'), lab = q ? q.querySelector('.wc-label') : null, re = false;
    try { re = S.tradingMode === 'real'; } catch (e) {}
    if (lab) { var t = re ? 'RE virtuel (simulation)' : 'Portefeuille Total'; if (lab.textContent !== t) lab.textContent = t; }
    var z = el('accArgent'); if (!z) return;
    var h = el('reelHero');
    if (!s || !s.lie) { if (h) h.style.display = 'none'; return; }
    if (!h) {
      h = document.createElement('div'); h.id = 'reelHero'; h.className = 'wallet-card';
      h.style.cssText = 'margin:0 0 10px;padding:12px 14px;border:1px solid var(--mode-real,#e74c3c);border-radius:12px;';
      var tete = z.querySelector('.acc-zone-h'); z.insertBefore(h, tete ? tete.nextSibling : z.firstChild);
    }
    h.style.display = ''; h.textContent = '';
    var a = document.createElement('div'); a.className = 'wc-label'; a.textContent = '💶 Ton vrai argent · Bitvavo' + (s.arme ? ' · armé' : ' · désarmé'); h.appendChild(a);
    var v = document.createElement('div'); v.className = 'wc-total'; v.id = 'reelHeroVal'; v.textContent = isFinite(num(s.valeur)) ? n2(s.valeur) + ' €' : '—'; h.appendChild(v);
    var k0 = s.K ? (isFinite(num(s.K.val)) ? num(s.K.val) : num(s.K.eur)) : NaN, r = isFinite(k0) && isFinite(num(s.valeur)) ? num(s.valeur) - k0 : NaN;   // val : tout le compte à l'armement (relecture I3)
    if (isFinite(r)) ligne(h, 'Résultat depuis l\'armement (' + n2(k0) + ' €, hors dépôts et retraits) : ' + (r >= 0 ? '+' : '−') + n2(Math.abs(r)) + ' €', r >= 0 ? 'var(--up)' : 'var(--down)');
    var np = s.pos ? Object.keys(s.pos).length : 0;
    ligne(h, (s.soldes ? Object.keys(s.soldes).map(function (k) { return k + ' ' + n2(s.soldes[k]); }).join(' · ') + ' · ' : '') + np + ' position' + (np > 1 ? 's' : '') + ' · lu le ' + dt(s.soldesAt), 'var(--text-muted,#999)');
  }
  function peindre() {
    try { peindreHero(st()); } catch (e) {}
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
      if (s.K) ligne(g, '🎯 Armé avec ' + n2(s.K.eur) + ' € · mise par paire : ' + (s.mises ? n2(s.mises.USDC) + ' USDC / ' + n2(s.mises.EUR) + ' €' : '—'));
      Object.keys(s.pos || {}).forEach(function (m) { var p = s.pos[m]; ligne(g, '📈 ' + m + ' : ' + txt(p.base, 20) + ' achetés ' + n2(p.cout) + ' ' + txt(p.q, 5) + ' le ' + dt(p.t)); });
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
  }
  var ouvert = false;
  function toggle() { var bar = el('reelBar'); if (!bar) return; ouvert = !bar.classList.contains('open'); if (ouvert) bar.classList.add('open'); else bar.classList.remove('open'); try { peindre(); } catch (e) {} }
  // l'écran repeint toutes les 5 s, sauf pendant la saisie de la clé (le repeint viderait les champs)
  setInterval(function () { try { var a = document.activeElement; if (a && (a.id === 'reelCle' || a.id === 'reelSecret')) return; var i = el('reelCle'), j = el('reelSecret'); if ((i && i.value) || (j && j.value)) return; peindre(); } catch (e) {} }, 5000);

  window._auraReel = Object.freeze({ V: V, role: role, faire: function (g) { if (GESTES[g]) GESTES[g](); }, deposer: deposer, pourLanceur: pourLanceur, statut: statut, chiffrer: chiffrer, voulu: voulu, peindre: peindre, toggle: toggle, GESTES: Object.keys(GESTES) });
  window._reelToggle = toggle;
})();
