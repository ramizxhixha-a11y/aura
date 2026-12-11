// [GO RÉEL BRIQUES · 11/12/2026] VERSION 20261211a · js/19f-reel-briques.js — L'ÉCRAN RE = TON ARGENT BITVAVO, DANS LES BRIQUES DE L'ACCUEIL
// Rams (11/12 02:02, capture de la tablette, écran RE) : « aura réel est censé afficher les données de Bitvavo aux boutons et briques prévus … tu reviens
//   ajouter 222 euro et les disques et boutons servent à quoi comme portefeuille ? ». Go réglages (10/12) avait AJOUTÉ une carte à part et laissé toutes les
//   briques du RE sur le portefeuille virtuel (1 145 $, « RE virtuel (simulation) »). Ici, quand l'écran montre le RE, les briques EXISTANTES lisent le statut de
//   l'exécuteur du serveur (S.reelBitvavo, serveur/reel.js) — jamais un chiffre du RE virtuel :
//   • Mon argent : « Ton argent · Bitvavo » (valeur du compte en €, calculée par le serveur au prix Bitvavo) ; « En $ » (au prix USDC-EUR) ; badge = résultat
//     depuis l'armement ; « lu à HH:MM » à la place du cycle ; Capital engagé : engagé = positions d'AURA, libre = euros + USDC, max = tout le compte (au
//     comptant, sans levier) ; détail au toucher (EUR, USDC, positions) ; courbe du RE virtuel cachée ;
//   • Mes paires : résultat réel Bitvavo ; par paire, le résultat NET des ventes d'AURA sur son marché Bitvavo (reçu − coût, frais compris, en €), la mise et le
//     latent d'une position tenue, « auj. » ; une paire sans marché Bitvavo le dit ;
//   • Comptes : euros libres, USDC libres, levier / anti-négatif « au comptant », impôt « non provisionné », fonds = l'armement ;
//   • Historique › Derniers trades : les ordres Bitvavo (journal de l'exécuteur).
//   Sans statut Bitvavo (non lié, pas encore reçu) : « — » et la raison, jamais le virtuel. AA et EV : rien ne change.
// Affichage SEUL : rien n'est écrit dans S. Enveloppe les rendus de 07 (renderHomePrices, renderHome, renderPairPnl — après 18c —, _toggleHeroBk) comme 18c :
// la brique est repeinte dans la MÊME tâche que le rendu d'origine (aucun clignotement). Hors RE, ce qui a été changé ici est rendu (étiquettes, affichages).
(function () {
  'use strict';
  if (typeof window === 'undefined' || window._reelBriques) return;
  var V = '20261211a';
  var num = function (x) { var v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
  function el(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function n2(x) { var v = num(x); return isFinite(v) ? v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'; }
  function eur(x) { return isFinite(num(x)) ? n2(x) + ' €' : '—'; }
  function sgn(x) { var v = num(x); return isFinite(v) ? (v >= 0 ? '+' : '−') + n2(Math.abs(v)) + ' €' : '—'; }
  function pc(a, b) { var x = num(a), y = num(b); return isFinite(x) && y > 0 ? (x / y * 100) : NaN; }
  function deux(n) { return ('0' + n).slice(-2); }
  function jj(t) { var v = num(t); if (!(v > 0)) return '—'; var d = new Date(v); return deux(d.getDate()) + '/' + deux(d.getMonth() + 1); }
  function hm(t) { var v = num(t); if (!(v > 0)) return '—'; var d = new Date(v); return deux(d.getHours()) + ':' + deux(d.getMinutes()); }
  function minuit(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function esc(x) { return String(x === undefined || x === null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(x, n) { return String(x === undefined || x === null ? '' : x).replace(/\s+/g, ' ').slice(0, n || 120); }
  function enRE() { try { return S.tradingMode === 'real'; } catch (e) { return false; } }
  function st() { try { var s = S.reelBitvavo; return (s && typeof s === 'object') ? s : null; } catch (e) { return null; } }
  function marche(pair) { try { var c = (typeof COUT_RE_BITVAVO !== 'undefined') ? COUT_RE_BITVAVO[pair] : null; return (c && c[0] !== 'USDC-EUR') ? c[0] : null; } catch (e) { return null; } }
  function enEur(x, q, u) { var v = num(x); if (!isFinite(v)) return NaN; return q === 'USDC' ? (num(u) > 0 ? v * num(u) : NaN) : v; }

  // ── les chiffres du compte, tirés du statut du serveur (aucun calcul de prix ici : valeur et prix viennent du serveur, datés) ──
  function compte(s) {
    var o = { s: s, lie: !!(s && s.lie), ok: false };
    if (!o.lie) { o.pourquoi = s ? 'Bitvavo non lié (barre « Argent réel · Bitvavo »)' : 'statut Bitvavo pas encore reçu du serveur'; return o; }
    var so = s.soldes && typeof s.soldes === 'object' ? s.soldes : null;
    o.u = num(s.usdcEur);
    o.eur = so ? (num(so.EUR) || 0) : NaN; o.usdc = so ? (num(so.USDC) || 0) : NaN;
    o.usdcE = !so ? NaN : o.usdc > 0 ? (o.u > 0 ? o.usdc * o.u : NaN) : 0;
    o.libre = o.eur + o.usdcE;                                                   // NaN si un solde ou le prix USDC-EUR manque
    o.valeur = num(s.valeur);                                                    // serveur : euros + USDC + positions d'AURA au prix Bitvavo (null si un prix date)
    o.engage = isFinite(o.valeur) && isFinite(o.libre) ? Math.max(0, o.valeur - o.libre) : NaN;
    o.k0 = s.K ? (isFinite(num(s.K.val)) ? num(s.K.val) : num(s.K.eur)) : NaN;   // tout le compte à l'armement (K.val, depuis le 10/12), sinon les euros armés
    o.res = isFinite(o.valeur) && isFinite(o.k0) ? o.valeur - o.k0 : NaN;
    o.usd = isFinite(o.valeur) && o.u > 0 ? o.valeur / o.u : NaN;               // USDC ≈ $
    o.ok = isFinite(o.valeur);
    if (!o.ok) o.pourquoi = so ? 'valeur Bitvavo indisponible (prix de plus de 5 min)' : 'solde Bitvavo pas encore lu';
    return o;
  }
  // ── par marché Bitvavo : ventes d'AURA (bilan du serveur), position tenue, ventes du jour — en € au prix USDC-EUR du moment ──
  function parMarche(s, u, now) {
    var M = {}, B = (s && s.bilan && typeof s.bilan === 'object') ? s.bilan : {}, P = (s && s.pos) || {}, X = (s && s.prix) || {};
    var a = function (m) { return M[m] || (M[m] = { net: 0, n: 0, g: 0, jour: 0, nj: 0, pos: null }); };
    Object.keys(B).forEach(function (m) { var b = B[m] || {}, x = a(m); x.net = enEur(b.net, b.q, u); x.n = num(b.n) || 0; x.g = num(b.gagnants) || 0; });
    Object.keys(P).forEach(function (m) {
      var p = P[m] || {}, px = num(X[m]), cout = enEur(p.cout, p.q, u), val = px > 0 ? enEur(num(p.base) * px, p.q, u) : NaN;
      a(m).pos = { mise: num(p.cout), q: txt(p.q, 5), latent: val - cout, t: num(p.t) };
    });
    var m0 = minuit(now);
    ((s && Array.isArray(s.ventes)) ? s.ventes : []).forEach(function (v) { if (!v || !(num(v.t) >= m0)) return; var x = a(v.m), e = enEur(v.net, v.q, u); if (isFinite(e)) { x.jour += e; x.nj++; } });
    return M;
  }

  // une étiquette fixe de la page : changée en RE, rendue hors RE
  function etiquette(e, texte) {
    if (!e) return;
    if (texte !== null) { if (e._reAvant === undefined) e._reAvant = e.textContent; if (e.textContent !== texte) e.textContent = texte; }
    else if (e._reAvant !== undefined) { e.textContent = e._reAvant; e._reAvant = undefined; }
  }
  function cacher(e, oui) {
    if (!e) return;
    if (oui) { if (e._reDisp === undefined) e._reDisp = e.style.display; e.style.display = 'none'; }
    else if (e._reDisp !== undefined) { e.style.display = e._reDisp; e._reDisp = undefined; }
  }
  function ecrire(id, t, couleur) { var e = el(id); if (!e) return null; if (e.textContent !== t) e.textContent = t; if (couleur !== undefined) e.style.color = couleur; return e; }

  // ══════════ MON ARGENT ══════════
  function argent() {
    var re = enRE(), hv = el('heroVal'), hu = el('heroUsd');
    etiquette(hv && hv.previousElementSibling, re ? 'Ton argent · Bitvavo' : null);
    etiquette(hu && hu.previousElementSibling, re ? 'En $ (prix USDC)' : null);
    cacher(el('sparkline'), re);                                               // la courbe est celle du portefeuille virtuel
    cacher(el('streakBadge'), re);                                             // la série est celle des trades virtuels
    if (!re) return;
    var C = compte(st()), s = C.s;
    var dn = el('heroDebtNote'); if (dn) dn.style.display = 'none';          // dette du levier VIRTUEL ; 07 _heroDebtNote la repose à chaque rendu hors RE
    ecrire('heroVal', C.ok ? eur(C.valeur) : '—');
    ecrire('heroUsd', isFinite(C.usd) ? '$' + n2(C.usd) : '—');
    var pb = el('heroPnlBadge');
    if (pb) {
      var p = pc(C.res, C.k0), up = !(C.res < 0);
      pb.textContent = isFinite(C.res) ? (up ? '↑ +' : '↓ −') + (isFinite(p) ? Math.abs(p).toFixed(2) : '—') + '% (' + sgn(C.res) + ')' : '— ' + (C.pourquoi || 'pas de donnée');
      pb.className = 'pnl-badge ' + (up ? 'up' : 'down');
      pb.title = isFinite(C.res) ? 'Bitvavo : depuis l\'armement du ' + jj(s.armeAt) + ' (' + eur(C.k0) + '), hors dépôts et retraits' : (C.pourquoi || '');
    }
    ecrire('qCycleBadge', s && s.soldesAt ? 'lu ' + hm(s.soldesAt) : 'Bitvavo');
    // Capital engagé — au comptant : on n'engage jamais plus que le compte (max = tout le compte)
    var pct = C.ok && isFinite(C.engage) ? Math.min(100, Math.max(0, pc(C.engage, C.valeur) || 0)) : NaN;
    var f = el('capBarFill');
    if (f) { var w = isFinite(pct) ? ((pct > 0 && pct < 2) ? 2 : pct) : 0; f.style.width = w + '%'; f.style.background = pct > 90 ? 'var(--down)' : pct > 70 ? 'var(--gold)' : 'var(--up)'; f._lastPct = NaN; f._lastBg = NaN; }   // 07 repeint au retour hors RE
    ecrire('capBarPct', isFinite(pct) ? pct.toFixed(2) + '%' : '—');
    ecrire('capStaked', eur(C.engage));
    var fr = ecrire('capFree', eur(C.libre), 'var(--up)'); if (fr) fr._lastColor = null;
    var mx = ecrire('capMax', eur(C.valeur)); if (mx) mx.title = 'au comptant, sans levier : tout le compte Bitvavo';
    var gT = el('heroBkTotal'), gU = el('heroBkUsd');
    if (gT && gT.style.display === 'grid') gT.innerHTML = tuiles('total', C);
    if (gU && gU.style.display === 'grid') gU.innerHTML = tuiles('usd', C);
  }
  // le détail au toucher (07 _toggleHeroBk) : en RE, le compte Bitvavo
  function tuiles(which, C) {
    var T = (typeof _tile === 'function') ? _tile : function (ic, lb, val, sub) { return '<div>' + ic + ' ' + lb + ' : ' + val + (sub ? ' · ' + sub : '') + '</div>'; };
    if (!C.lie || !C.s.soldes) return T('💶', 'Bitvavo', '—', esc(C.pourquoi || ''));
    var h = T('💶', 'Euros libres', esc(eur(C.eur)), '') + T('🪙', 'USDC libres', esc(n2(C.usdc)) + ' USDC', isFinite(C.usdcE) ? '≈ ' + esc(eur(C.usdcE)) : 'prix USDC-EUR indisponible', 'cy');
    var P = C.s.pos || {}, X = C.s.prix || {};
    Object.keys(P).forEach(function (m) { var p = P[m] || {}, px = num(X[m]); h += T('📈', esc(m), esc(n2(p.cout)) + ' ' + esc(txt(p.q, 5)), 'mise · ' + esc(txt(p.base, 16)) + ' achetés' + (px > 0 ? ' · prix ' + esc(px) : '')); });
    if (which === 'usd') h += T('💱', 'Prix USDC-EUR', C.u > 0 ? esc(C.u.toFixed(4)) + ' €' : '—', '$ = USDC (Bitvavo n\'a pas de dollar)');
    h += T('🎯', 'Résultat depuis l\'armement', esc(sgn(C.res)), 'armé le ' + esc(jj(C.s.armeAt)) + ' avec ' + esc(eur(C.k0)), C.res < 0 ? 'neg' : 'cy');
    h += T('Σ', which === 'usd' ? 'En $' : 'Total', which === 'usd' ? (isFinite(C.usd) ? '$' + esc(n2(C.usd)) : '—') : esc(eur(C.valeur)), 'au prix Bitvavo', 'sum');
    return h;
  }
  function toggleRE(which) {
    var gT = el('heroBkTotal'), gU = el('heroBkUsd'); if (!gT || !gU) return;
    var tgt = which === 'total' ? gT : gU, oth = which === 'total' ? gU : gT;
    oth.style.display = 'none';
    if (tgt.style.display === 'grid') { tgt.style.display = 'none'; return; }
    tgt.innerHTML = tuiles(which, compte(st())); tgt.style.display = 'grid';
  }

  // ══════════ MES PAIRES ══════════
  function paires() {
    var re = enRE(), gUsd = el('globalPnlUsd'), lab = gUsd && gUsd.previousElementSibling, sub = el('globalPnlReel');
    etiquette(lab, re ? 'Résultat réel · Bitvavo' : null);
    if (!re) { if (sub && sub._reTxt !== undefined) { if (sub.textContent === sub._reTxt) sub.textContent = ''; sub._reTxt = undefined; } return; }   // 18c a pu y réécrire son texte : on n'efface que le nôtre
    var C = compte(st()), s = C.s, now = Date.now(), M = parMarche(s, C.u, now);
    if (gUsd) { gUsd.textContent = isFinite(C.res) ? sgn(C.res) : '—'; gUsd.style.color = C.res < 0 ? 'var(--down)' : 'var(--up)'; }
    if (gUsd && gUsd.parentNode && !sub) { sub = document.createElement('div'); sub.id = 'globalPnlReel'; sub.style.cssText = 'font-size:var(--fs-9);color:var(--t3);margin-top:2px;'; gUsd.parentNode.appendChild(sub); }
    if (sub) { sub.textContent = isFinite(C.res) ? 'Ton argent ' + eur(C.valeur) + ' − armement ' + eur(C.k0) + ' du ' + jj(s.armeAt) + ' · hors dépôts et retraits · au prix Bitvavo' : (C.pourquoi || ''); sub._reTxt = sub.textContent; }
    var nV = 0, jour = 0, nj = 0; Object.keys(M).forEach(function (m) { nV += M[m].n; if (M[m].nj) { jour += M[m].jour; nj += M[m].nj; } });
    var gTr = ecrire('globalPnlTrades', !C.lie ? 'Bitvavo' : nV ? 'Bitvavo : ' + nV + ' vente' + (nV > 1 ? 's' : '') + ' d\'AURA depuis l\'armement · net, frais compris' : 'Bitvavo : aucune vente d\'AURA depuis l\'armement');
    var g = el('globalPnlToday');
    if (!g && gTr && gTr.parentNode) { g = document.createElement('div'); g.id = 'globalPnlToday'; g.style.cssText = 'font-size:var(--fs-11);font-weight:700;margin-top:3px;'; gTr.parentNode.insertBefore(g, gTr); }
    if (g) { g.textContent = nj ? 'Aujourd\'hui ' + sgn(jour) + ' · ' + nj + ' vente' + (nj > 1 ? 's' : '') : 'Aujourd\'hui : aucune vente'; g.style.color = !nj ? 'var(--t3)' : (jour >= 0 ? 'var(--up)' : 'var(--down)'); }
    var L = []; try { L = Object.keys(PAIRS); } catch (e) {}
    var vals = L.map(function (pair) { var m = marche(pair), x = m ? (M[m] || { net: 0, n: 0, g: 0, jour: 0, nj: 0, pos: null }) : null; return { pair: pair, k: pair.replace('/', '_'), m: m, x: x, v: x && isFinite(x.net) ? x.net : 0 }; });
    var max = Math.max.apply(null, [1e-9].concat(vals.map(function (o) { return Math.abs(o.v); })));
    vals.forEach(function (o) {
      var x = o.x, u = el('pb_usd_' + o.k), meta = el('pb_meta_' + o.k), fill = el('pb_fill_' + o.k), bd = el('pb_badge_' + o.k), lv = el('pb_live_' + o.k), td = el('pb_today_' + o.k);
      if (u) { u.textContent = !x ? '—' : sgn(isFinite(x.net) ? x.net : NaN); u.style.color = o.v < 0 ? 'var(--down)' : 'var(--up)'; }
      if (meta) { meta.textContent = !x ? 'pas sur Bitvavo' : x.n + 't · ' + (x.n ? Math.round(x.g / x.n * 100) : 0) + '%'; meta.title = o.m ? 'marché Bitvavo ' + o.m : ''; }   // le nom du marché ferait passer la ligne à deux (capture 800 px)
      if (fill) { var up = o.v >= 0; fill.style.width = (o.v ? Math.min(100, Math.abs(o.v) / max * 100) : 0) + '%'; fill.style.background = up ? '#00e87a' : '#ff3d6b'; fill.style.left = up ? '0' : 'auto'; fill.style.right = up ? 'auto' : '0'; }
      var ps = x && x.pos;
      if (bd) { if (ps) { bd.textContent = '📈 ↑ mise ' + n2(ps.mise) + ' ' + ps.q; bd.style.display = ''; } else bd.style.display = 'none'; }
      if (lv) { if (ps && isFinite(ps.latent)) { lv.textContent = '● ' + n2(Math.abs(ps.latent)) + ' €'; lv.style.color = ps.latent >= 0 ? 'var(--up)' : 'var(--down)'; lv.style.display = ''; } else lv.style.display = 'none'; }
      if (td) { if (x && x.nj) { td.textContent = 'auj. ' + sgn(x.jour); td.style.color = x.jour >= 0 ? 'var(--up)' : 'var(--down)'; td.style.display = ''; } else td.style.display = 'none'; }
    });
    var bars = el('pairPnlBars');                                                // l'ordre : résultat Bitvavo, meilleur d'abord (les paires hors Bitvavo à la fin)
    if (bars && bars.children) {
      var rows = vals.slice().sort(function (a, b) { return (b.x ? 1 : 0) - (a.x ? 1 : 0) || b.v - a.v; })
        .map(function (o) { var f = el('pb_fill_' + o.k); return f && f.parentNode ? f.parentNode.parentNode : null; }).filter(function (r) { return r && r.parentNode === bars; });
      var cur = Array.prototype.slice.call(bars.children);
      if (!(rows.length === cur.length && rows.every(function (r, i) { return r === cur[i]; }))) rows.forEach(function (r) { bars.appendChild(r); });
    }
  }

  // ══════════ COMPTES + DERNIERS TRADES ══════════
  function comptes() {
    if (!enRE()) return;                                                       // 07 renderHome réécrit tout hors RE
    var C = compte(st()), s = C.s, has = C.lie && s.soldes;
    var p = function (x) { var v = pc(x, C.valeur); return isFinite(v) ? v.toFixed(1) + '%' : '—'; };
    ecrire('cashVal', has ? eur(C.eur) : '—'); ecrire('cashPct', has ? 'euros libres · ' + p(C.eur) : (C.pourquoi || ''));
    ecrire('tradVal', has ? n2(C.usdc) + ' USDC' : '—'); ecrire('tradPct', has ? (isFinite(C.usdcE) ? '≈ ' + eur(C.usdcE) + ' · ' : '') + p(C.usdcE) : '');
    ecrire('tradHealthSub', has ? 'USDC libres sur Bitvavo' : '');
    ecrire('levReserveVal', '—'); ecrire('levBorrowedSub', 'au comptant : pas de levier au réel');
    ecrire('fiscalResVal', '—'); ecrire('fiscalResSub', 'Bitvavo : impôt non provisionné par AURA');
    ecrire('ownFundsVal', C.lie ? eur(C.k0) : '—'); ecrire('ownFundsSub', C.lie && s.armeAt ? 'armé le ' + jj(s.armeAt) : (C.pourquoi || ''));
    ecrire('antiNegReserveVal', '—'); ecrire('antiNegReserveSub', 'au comptant : jamais sous zéro');
    [['wAllocCash', C.eur], ['wAllocTrade', C.usdcE], ['wAllocPos', C.engage]].forEach(function (a) { var b = el(a[0]); if (!b) return; var v = pc(a[1], C.valeur); b.style.width = (isFinite(v) ? Math.round(v) : 0) + '%'; b._lastW = NaN; });
    // Historique › Derniers trades : les ordres passés sur Bitvavo (journal de l'exécuteur, 15 derniers), plus récents d'abord
    var J = (s && Array.isArray(s.journal) ? s.journal : []).filter(function (j) { return j && j.side; }).slice().reverse();
    ecrire('tradeCountMobile', J.length + ' ORDRE' + (J.length > 1 ? 'S' : '') + ' BITVAVO');
    var tl = el('mobileTradeList'); if (!tl) return;
    tl.textContent = '';
    var ligne = function (t, c) { var d = document.createElement('div'); d.textContent = t; d.style.cssText = 'font-size:12px;padding:7px 2px;border-bottom:1px solid var(--border,#222);' + (c ? 'color:' + c + ';' : ''); tl.appendChild(d); };
    if (!J.length) ligne(C.lie ? 'Aucun ordre Bitvavo dans le journal du serveur.' : (C.pourquoi || ''), 'var(--t3)');
    J.forEach(function (j) {
      var mm = txt(j.m, 16), qb = mm.split('-'), ach = j.side === 'buy';
      var detail = j.ok === false ? '✗ ' + txt(j.err, 100)
        : ach ? n2(j.quote) + ' ' + (qb[1] || '') + ' → ' + txt(j.base, 16) + ' ' + (qb[0] || '') : txt(j.base, 16) + ' ' + (qb[0] || '') + ' → ' + n2(j.quote) + ' ' + (qb[1] || '');
      ligne(jj(j.t) + ' ' + hm(j.t) + ' · ' + mm + ' · ' + (ach ? 'ACHAT' : 'VENTE') + ' · ' + detail + (j.ok === false ? '' : ' ✓') + (j.quoi ? ' · ' + txt(j.quoi, 40) : ''), j.ok === false ? 'var(--down)' : (ach ? 'var(--up)' : 'var(--t1)'));
    });
  }

  // ══════════ ENVELOPPES (comme 18c) ══════════
  function envelopper(nom, apres) {
    var o = window[nom];
    if (typeof o !== 'function' || o._reelBriques) return false;
    var f = function () { var r = o.apply(this, arguments); try { apres(); } catch (e) {} return r; };
    f._reelBriques = true; f._avant = o; window[nom] = f; return true;
  }
  var ok = {
    renderHomePrices: envelopper('renderHomePrices', argent),
    renderHome: envelopper('renderHome', function () { argent(); comptes(); }),
    renderPairPnl: envelopper('renderPairPnl', paires)
  };
  (function () {
    var o = window._toggleHeroBk;
    if (typeof o !== 'function' || o._reelBriques) return;
    var f = function (which) { if (enRE()) { try { toggleRE(which); } catch (e) {} return; } return o.apply(this, arguments); };
    f._reelBriques = true; f._avant = o; window._toggleHeroBk = f; ok._toggleHeroBk = true;
  })();
  window._reelBriques = Object.freeze({ V: V, compte: compte, parMarche: parMarche, argent: argent, paires: paires, comptes: comptes, tuiles: tuiles, enveloppes: ok });
})();
