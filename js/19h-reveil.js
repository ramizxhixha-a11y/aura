// [GO RÉVEIL · 12/12/2026 20:33] VERSION 20261212c · la barre « Réveil de Claude » QUITTE L'ACCUEIL (Rams : « tu touches ma page home sans mon approbation …
//   tu dois chercher l'endroit prévu pour chaque chose ») : elle vit dans Outils Avancés › 🖥 Serveur (#outilsServeur, l'endroit prévu depuis « bandeau dans
//   Outils » du 06/12), rangée SOUS le bandeau du serveur (placer()). Textes au nom de la tâche « Réveil Aura8 ».
// [GO RÉVEIL · 12/12/2026] VERSION 20261212b · js/19h-reveil.js — AURA RÉVEILLE CLAUDE : le pont entre la page et le réveil du lanceur (serveur/reveil.js)
// Rams (12/12 15:11) : « Je veux que tu puisses avoir un accès sans restriction sur AURA en direct et le surveiller » ; 15:32 « Go reveil ».
// Claude ne tourne que quand quelque chose le réveille. Ici, c'est AURA qui le réveille : à chaque ouverture et à chaque fermeture d'une position en EV ou
// en RE, et à chaque alerte du serveur tant qu'une position est ouverte. Ce module n'appelle personne et ne voit JAMAIS le jeton en clair côté serveur :
//   • SERVEUR (page cerveau) : pourLanceur() remet au lanceur, toutes les 5 s, les positions ouvertes et les trades fermés depuis 1 h de l'EV et du RE
//     (LECTURE SEULE de S.walletStore : rien n'est écrit, aucune décision n'est touchée) et les ordres « reveil » déjà vérifiés par 19b (TEXTE signé intact) ;
//     statut() reçoit en retour l'état du réveil (S.reveilClaude : branché ou non, dernier réveil, erreur — aucun secret) ;
//   • ÉCRAN (tablette, téléphone) : barre « Réveil de Claude » d'Outils Avancés › 🖥 Serveur. Le jeton de la tâche planifiée collé ici est CHIFFRÉ pour le serveur seul (ECDH
//     P-256 avec la clé statique du serveur épinglée dans serveur/cerveau.json « lien_cle », HKDF-SHA256 « aura8-reveil-jeton-1 », AES-256-GCM) puis envoyé
//     par un ordre SIGNÉ (19b envoyer, commande « reveil ») ; le champ est vidé aussitôt. Chaque geste dit ce qui change avant de partir (règle 9).
(function () {
  'use strict';
  if (typeof window === 'undefined' || window._auraReveil) return;
  var V = '20261212c', INFO = 'aura8-reveil-jeton-1';
  var role = (window.__AURA_ROLE === 'serveur') ? 'serveur' : 'ecran';
  var file = [], FILE_MAX = 8, MODES = ['paperReal', 'real'], DER_MS = 3600000, DER_MAX = 20, FERMES = ['position', 'tendance', 'urgence'];   // FERMES : les types écrits par 02 closePosition
  var RE_JETON = /^sk-ant-[a-z0-9]{3,8}-[A-Za-z0-9_-]{20,400}$/;
  var num = function (x) { var v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
  var txt = function (x, n) { return String(x === undefined || x === null ? '' : x).replace(/\s+/g, ' ').slice(0, n || 200); };

  // ══════════ SERVEUR ══════════
  // appelé par 19b recevoir après TOUTES ses vérifications (clé épinglée, signature, date, jamais deux fois) ; le lanceur les refait sur le même texte
  function deposer(id, texte, a) {
    if (role !== 'serveur') return { _err: 'cette page n\'est pas le serveur' };
    if (file.length >= FILE_MAX) return { _err: 'trop d\'ordres « réveil » en attente : réessaie dans 10 s' };
    file.push({ id: String(id), texte: String(texte) });
    return { transmis: true, action: a && a.action, note: 'remis au lanceur du serveur (≈ 5 s) : sa réponse s\'affiche dans Outils Avancés › Serveur › « Réveil de Claude »' };
  }
  // un mode, en lecture seule : positions ouvertes et trades fermés depuis 1 h ; null = illisible (le lanceur n'en conclut rien)
  function lire(m, t) {
    var ws = S.walletStore, w = (ws && typeof ws === 'object') ? ws[m] : null;
    if (!w || typeof w !== 'object' || !Array.isArray(w.openPositions)) return null;
    var pos = [], der = [];
    w.openPositions.slice(-40).forEach(function (p) {
      if (!p || typeof p !== 'object') return;
      pos.push({ id: txt(p.id, 40), paire: txt(p.pair, 16), sens: txt(p.side, 8), auto: p.auto === true, main: !!(p._re && p._re.main === true), voix: p._voix === 'tendance', mise: num(p.stakeUsdt), entree: num(p.entryPrice) });
    });
    var ps = w.pairStates;
    if (!ps || typeof ps !== 'object') return null;
    Object.keys(ps).slice(0, 60).forEach(function (pair) {
      var L = ps[pair] && ps[pair].trades; if (!Array.isArray(L)) return;
      L.slice(-10).forEach(function (x) {
        if (!x || typeof x !== 'object' || !(num(x.ts) > t - DER_MS)) return;
        if (FERMES.indexOf(x.type) < 0) return;   // l'historique d'une paire porte aussi ses OUVERTURES (type « open », 02 / 09c / 19g) : seules les lignes de fermeture sont remises
        // « brut » : ce que la fermeture a rapporté AVANT frais, parts déjà fermées par paliers comprises (02 _closeRowUsd ; pnlUsdt est brut de frais)
        var tot = null; try { tot = (typeof window._closeRowUsd === 'function') ? window._closeRowUsd(x) : null; } catch (e) { tot = null; }
        der.push({ paire: txt(pair, 16), sens: x.side === 'buy' ? 'long' : 'short', type: txt(x.type, 12), brut: (tot && isFinite(num(tot.usd))) ? num(tot.usd) : num(x.pnlUsdt), pct: num(x.pnl), ts: num(x.ts) });
      });
    });
    der.sort(function (a, b) { return a.ts - b.ts; });
    return { pos: pos, der: der.slice(-DER_MAX) };
  }
  function pourLanceur() {
    var pret = false; try { pret = window._stateReady === true && typeof S !== 'undefined' && !!S; } catch (e) { pret = false; }
    var o = { v: V, pret: pret, ordres: file.splice(0, FILE_MAX), modes: null };
    if (pret) { try { var t = Date.now(), M = {}; MODES.forEach(function (m) { M[m] = lire(m, t); }); o.modes = M; } catch (e) { o.modes = null; } }
    return o;
  }
  function statut(st) {
    if (!st || typeof st !== 'object') return;
    try { S.reveilClaude = st; } catch (e) {}
    try { peindre(); } catch (e) {}
  }

  // ══════════ ÉCRAN ══════════
  function b64u(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function utf8(s) { return new TextEncoder().encode(s); }
  // → { e: { x, y }, n, iv, c } : rien ne permet de relire le jeton sans la clé privée du serveur (ETAT/lien-cle.json)
  // kid = la clé d'ordres de CET écran : dans le clair ET en données authentifiées — le lanceur refuse le jeton chiffré signé par un autre écran
  async function chiffrer(srv, jeton, kid) {
    var pub = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: srv.x, y: srv.y, ext: true }, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    var eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
    var bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: pub }, eph.privateKey, 256);
    var sel = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
    var hk = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
    var K = await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: sel, info: utf8(INFO) }, hk, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    var c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: utf8(INFO + '|' + kid) }, K, utf8(JSON.stringify({ j: jeton, kid: kid }))));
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
    if (!O || typeof O.envoyer !== 'function' || !O.ecran()) { toast('🔔 le réveil de Claude se règle sur le serveur : cet écran ne commande pas de serveur', 5000, 'warn'); return false; }
    return O.envoyer('reveil', args, quoi, detail);
  }
  var QUAND = 'à chaque ouverture et à chaque fermeture en EV et en RE, et à chaque alerte du serveur tant qu\'une position est ouverte';
  var GESTES = {
    essai: function () { envoyer({ action: 'essai' }, 'Réveil de Claude : essai', 'Le serveur réveille Claude une fois, tout de suite. Claude te répond par une notification (1 à 3 min).\nAucun ordre, aucun argent.'); },
    oublier: function () { envoyer({ action: 'oublier' }, 'Réveil de Claude : oublier le jeton', 'Le serveur efface le jeton : AURA ne réveille plus Claude (il reste l\'horloge, toutes les heures).\nPour le couper aussi côté Claude : supprime le jeton dans la tâche « Réveil Aura8 ».'); },
    brancher: function () {
      var ij = el('reveilJeton'), j = ij ? ij.value.trim() : '';
      if (!RE_JETON.test(j)) { toast('🔔 colle le jeton de la tâche « Réveil Aura8 » (il commence par sk-ant-)', 5000, 'warn'); return; }
      var O = window._auraOrdres; if (!O || typeof O.monId !== 'function') { toast('🔔 module des ordres absent', 4000, 'warn'); return; }
      Promise.all([cleServeur(), O.monId()]).then(function (r) { if (!r[1]) throw new Error('écran pas appairé'); return chiffrer(r[0], j, r[1]); }).then(function (blob) {
        if (ij) ij.value = '';
        envoyer(Object.assign({ action: 'jeton' }, blob), 'Réveil de Claude : brancher le jeton', 'Le jeton part CHIFFRÉ pour le serveur seul : ni la page du serveur, ni les backups, ni GitHub ne le voient en clair.\nAURA réveillera Claude ' + QUAND + ' (au plus un réveil toutes les 5 min, 60 par 24 h).\nUn premier réveil d\'essai part aussitôt : Claude te répond par une notification.\nCe jeton ne sait que réveiller Claude : il ne donne aucun droit sur AURA ni sur ton argent.');
      }, function (e) { toast('🔔 chiffrement impossible : ' + txt(e && e.message, 120), 6000, 'warn'); });
    }
  };
  function st() { try { var s = S.reveilClaude; return (s && typeof s === 'object') ? s : null; } catch (e) { return null; } }
  function el(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function dt(t) { var v = num(t); return v > 0 ? new Date(v).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—'; }
  function ligne(p, texte, couleur) { var d = document.createElement('div'); d.textContent = texte; d.style.cssText = 'font-size:12px;margin:3px 0;' + (couleur ? 'color:' + couleur + ';' : ''); p.appendChild(d); return d; }
  function bouton(p, texte, geste) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = texte; b.setAttribute('data-geste', geste);
    b.style.cssText = 'margin:4px 6px 4px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--border,#444);background:transparent;color:inherit;font-size:12px;';
    b.onclick = function () { GESTES[geste](); }; p.appendChild(b); return b;
  }
  function etat(s) { return !s ? 'statut inconnu' : !s.lie ? 'non branché' : s.refuse ? 'jeton refusé' : 'branché'; }
  // la barre reste rangée sous le bandeau du serveur (19-cerveau l'ajoute à #outilsServeur après le chargement) : elle est remise en dernier s'il le faut
  function placer(bar) { try { var zs = el('outilsServeur'); if (zs && (bar.parentNode !== zs || zs.lastElementChild !== bar)) zs.appendChild(bar); } catch (e) {} }
  function peindre() {
    var bar = el('reveilBar'); if (!bar) return;
    placer(bar);
    var s = st(), cnt = el('reveilBarCounter'), dz = el('reveilBarDernier');
    var ok = !!(s && s.lie && !s.refuse);
    if (cnt) { cnt.textContent = etat(s); cnt.style.color = ok ? 'var(--up)' : (s && s.refuse ? 'var(--down)' : ''); }
    if (dz) dz.textContent = (s && s.dernier && s.dernier.ok) ? 'réveillé ' + dt(s.dernier.t) : '—';
    if (ok) bar.classList.add('has-active'); else bar.classList.remove('has-active');
    if (!bar.classList.contains('open')) return;
    var g = el('reveilGrid'); if (!g) return;
    g.textContent = '';
    if (!s) ligne(g, role === 'serveur' ? 'Le lanceur n\'a pas encore répondu.' : 'Statut du serveur pas encore reçu (il arrive par le lien direct).');
    else {
      ligne(g, s.lie ? '🔔 Branché (jeton, empreinte ' + txt(s.fin, 8) + ') le ' + dt(s.lieAt) + (s.par ? ' depuis « ' + txt(s.par, 40) + ' »' : '') + (s.refuse ? ' · REFUSÉ par Claude : à rebrancher' : '')
        : '🔕 Non branché : Claude n\'est réveillé que par l\'horloge (toutes les heures).', s.lie ? (s.refuse ? 'var(--down)' : 'var(--up)') : '');
      if (s.dernier) ligne(g, s.dernier.ok ? '✅ Dernier réveil : ' + dt(s.dernier.t) + ' · ' + (s.dernier.n || 0) + ' événement(s)' : '⛔ Dernier appel raté : ' + dt(s.dernier.t), s.dernier.ok ? '' : 'var(--down)');
      if (s.attente > 0) ligne(g, '⏳ ' + s.attente + ' événement(s) en attente' + (s.prochain > 0 ? ' · prochain réveil vers ' + dt(s.prochain) : ''));
      if (s.pause > 0) ligne(g, '⏸ En pause jusqu\'à ' + dt(s.pause), 'var(--text-muted,#999)');
      ligne(g, '📊 ' + (s.tirs24 || 0) + ' réveil(s) réussi(s) en 24 h (plafond ' + (s.plafondJour || 60) + ' appels) · positions ouvertes : EV ' + ((s.ouvertes && s.ouvertes.EV) || 0) + ' · RE ' + ((s.ouvertes && s.ouvertes.RE) || 0), 'var(--text-muted,#999)');
      if (s.err) ligne(g, '⚠ ' + dt(s.err.t) + ' : ' + txt(s.err.m, 240), 'var(--down)');
      (s.journal || []).slice(-5).reverse().forEach(function (j) { ligne(g, '· ' + dt(j.t) + ' ' + txt(j.quoi, 120) + (j.ok === false ? ' ✗ ' + txt(j.err, 120) : ' ✓'), j.ok === false ? 'var(--down)' : 'var(--text-muted,#999)'); });
    }
    ligne(g, 'AURA réveille Claude ' + QUAND + ' — au plus un réveil toutes les 5 min (les événements proches partent ensemble). L\'école (AA) reste lue toutes les heures.', 'var(--text-muted,#999)');
    if (role === 'serveur') return;
    var z = document.createElement('div'); z.style.marginTop = '6px'; g.appendChild(z);
    var ij = document.createElement('input'); ij.id = 'reveilJeton'; ij.type = 'password'; ij.autocomplete = 'off'; ij.placeholder = 'jeton de la tâche « Réveil Aura8 » (sk-ant-…)';
    ij.style.cssText = 'width:100%;margin:3px 0;padding:6px;border-radius:6px;border:1px solid var(--border,#444);background:transparent;color:inherit;font-size:12px;'; z.appendChild(ij);
    bouton(z, '🔔 Brancher le jeton', 'brancher');
    var b = document.createElement('div'); g.appendChild(b);
    bouton(b, '🧪 Essai', 'essai'); bouton(b, '🗑 Oublier le jeton', 'oublier');
  }
  function toggle() { var bar = el('reveilBar'); if (!bar) return; if (!bar.classList.contains('open')) bar.classList.add('open'); else bar.classList.remove('open'); try { peindre(); } catch (e) {} }
  // l'écran repeint toutes les 5 s, sauf pendant la saisie du jeton (le repeint viderait le champ)
  setInterval(function () { try { var a = document.activeElement; if (a && a.id === 'reveilJeton') return; var i = el('reveilJeton'); if (i && i.value) return; peindre(); } catch (e) {} }, 5000);

  window._auraReveil = Object.freeze({ V: V, role: role, faire: function (g) { if (GESTES[g]) GESTES[g](); }, deposer: deposer, pourLanceur: pourLanceur, statut: statut, chiffrer: chiffrer, lire: lire, peindre: peindre, toggle: toggle, GESTES: Object.keys(GESTES) });
  window._reveilToggle = toggle;
})();
