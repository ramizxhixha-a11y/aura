// MAQUETTE · accueil en 3 questions (12/12/2026) — bac à sable seulement. Lit l'état de l'app (S, S.reelBitvavo) et ce que 07/19f
// ont déjà rendu ; n'écrit rien dans S. Les anciennes zones ne sont pas effacées : rangées dans #accRange (cachée), elles continuent
// d'être rendues par leurs fonctions (mêmes id) — dans le code, chacune ira dans l'écran prévu pour elle.
(function () {
  'use strict';
  var p0 = document.getElementById('page0'); if (!p0 || document.getElementById('accNow')) return;
  var $ = function (id) { return document.getElementById(id); };
  var txt = function (id) { var e = $(id); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var num = function (x) { var v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
  var f2 = function (x) { return num(x).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var eur = function (x) { return isFinite(num(x)) ? f2(x) + ' €' : '—'; };
  var usd = function (x) { return isFinite(num(x)) ? f2(x) + ' $' : '—'; };
  var sg = function (x, u) { var v = num(x); if (!isFinite(v)) return '—'; return (v > 0.004 ? '+' : v < -0.004 ? '−' : '') + f2(Math.abs(v)) + ' ' + u; };
  var cls = function (x) { var v = num(x); return !isFinite(v) || Math.abs(v) < 0.005 ? 'flat' : v > 0 ? 'up' : 'down'; };
  var d2 = function (n) { return ('0' + n).slice(-2); };
  var jj = function (t) { var d = new Date(t); return d2(d.getDate()) + '/' + d2(d.getMonth() + 1); };
  var hm = function (t) { var d = new Date(t); return d2(d.getHours()) + ':' + d2(d.getMinutes()); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // ── les anciennes zones : rangées, pas effacées ──
  var range = document.createElement('div'); range.id = 'accRange';
  [].slice.call(p0.querySelectorAll(':scope > .acc-zone')).forEach(function (z) { range.appendChild(z); });
  var outils = range.querySelector('.btn-outils'); outils = outils && outils.parentElement;
  var box = document.createElement('div'); box.id = 'accNow';
  var pend = $('pendingBanner');
  (pend ? pend.parentNode.insertBefore(box, pend.nextSibling) : p0.insertBefore(box, p0.firstChild));
  if (outils) box.parentNode.insertBefore(outils, box.nextSibling);
  p0.appendChild(range);

  function mode() { try { return S.tradingMode || 'paperReal'; } catch (e) { return 'paperReal'; } }
  function nPaires() { try { return Object.keys(PAIRS).length; } catch (e) { return NaN; } }
  function auto() { try { return S.botAutoMode !== false; } catch (e) { return true; } }
  function enMarche(m) { try { return !!(S.walletStore[m] && S.walletStore[m].running); } catch (e) { return false; } }
  function signal() { var s = txt('qBotSignal').replace(/[→↑↓⇢➜]/g, '').trim(); var p = txt('moodPct'); return s ? s.toLowerCase() + (p ? ' (' + p + ')' : '') : ''; }
  function sante() { var v = txt('trustScoreVal'), l = txt('trustScoreLabel').replace(/[✅🟡🟠🔴]/g, '').trim(); return v ? { v: v, l: l.toLowerCase(), n: num(v) } : null; }

  // ── RE : tout vient de Bitvavo (S.reelBitvavo, statut de l'exécuteur du serveur) ──
  function carteRE() {
    var s = null; try { s = S.reelBitvavo; } catch (e) {}
    if (!s || !s.lie) return '<div class="an-card an-money" style="--mode-col:var(--mode-real)"><div class="an-head"><span class="an-q">Ton argent sur Bitvavo</span></div>' +
      '<div class="an-txt" style="margin-top:8px">' + (s ? 'Bitvavo n\'est pas lié.' : 'Statut Bitvavo pas encore reçu du serveur.') + '</div></div>';
    var u = num(s.usdcEur), so = s.soldes || {}, e = num(so.EUR) || 0, c = num(so.USDC) || 0, cE = c * u;
    var val = num(s.valeur), k0 = s.K ? (isFinite(num(s.K.val)) ? num(s.K.val) : num(s.K.eur)) : NaN, res = val - k0;
    var B = s.bilan || {}, net = 0, nv = 0;
    Object.keys(B).forEach(function (m) { var b = B[m] || {}; var v = num(b.net); if (isFinite(v)) net += (b.q === 'USDC' ? v * u : v); nv += num(b.n) || 0; });
    var P = s.pos || {}, np = Object.keys(P).length, lat = 0, eng = Math.max(0, val - e - cE);
    Object.keys(P).forEach(function (m) { var l = num(P[m] && (P[m].latentEur != null ? P[m].latentEur : P[m].latent)); if (isFinite(l)) lat += l; });
    var change = res - net - lat, tot = Math.max(val, 0.01);
    var h = '<div class="an-card an-money" style="--mode-col:var(--mode-real)">' +
      '<div class="an-head"><span class="an-q">Ton argent sur Bitvavo</span><span class="an-when">lu à ' + hm(s.soldesAt || s.t) + '</span></div>' +
      '<div class="an-big">' + eur(val) + '<small>' + usd(val / u) + '</small></div>' +
      '<div class="an-delta ' + cls(res) + '">' + sg(res, '€') + ' <span>depuis l\'armement du ' + jj(s.armeAt) + '</span></div>' +
      '<div class="an-rows">' +
        '<div class="an-row"><span>Trades d\'AURA<br><em>' + (nv ? nv + ' vente' + (nv > 1 ? 's' : '') : 'aucune vente encore') + '</em></span><b class="' + cls(net) + '">' + sg(net, '€') + '</b></div>' +
        (np ? '<div class="an-row"><span>Positions ouvertes<br><em>non vendues</em></span><b class="' + cls(lat) + '">' + sg(lat, '€') + '</b></div>' : '') +
        '<div class="an-row"><span>Cours de l\'USDC<br><em>tes USDC valent plus ou moins en euros</em></span><b class="' + cls(change) + '">' + sg(change, '€') + '</b></div>' +
      '</div>' +
      '<div class="an-split"><i style="width:' + (e / tot * 100) + '%;background:var(--ice)"></i><i style="width:' + (cE / tot * 100) + '%;background:var(--up)"></i><i style="width:' + (eng / tot * 100) + '%;background:var(--gold)"></i></div>' +
      '<div class="an-legend"><span style="--c:var(--ice)">' + eur(e) + ' en euros</span><span style="--c:var(--up)">' + f2(c) + ' USDC (' + eur(cE) + ')</span><span style="--c:var(--gold)">' + eur(eng) + ' en positions</span></div>' +
      '</div>';
    // AURA maintenant
    var run = enMarche('real'), last = null;
    (s.journal || []).forEach(function (j) { if (j && j.m && j.side && j.ok) last = j; });
    var etat = !run ? ['pause', 'En pause'] : np ? ['live', np + ' position' + (np > 1 ? 's' : '') + ' ouverte' + (np > 1 ? 's' : '')] : ['live', 'En veille, aucune position'];
    h += '<div class="an-card"><div class="an-head"><span class="an-q">AURA maintenant</span><span class="an-chip ' + (auto() ? 'auto' : '') + '">' + (auto() ? 'AUTO' : 'MANU') + (s.arme ? ', armé' : ', désarmé') + '</span></div>' +
      '<div class="an-state"><span class="an-dot ' + etat[0] + '"></span>' + etat[1] + '</div>' +
      '<div class="an-txt">Les bots surveillent ' + nPaires() + ' paires' + (signal() ? '. Signal commun : ' + esc(signal()) : '') + '.</div>' +
      Object.keys(P).map(function (m) { var p = P[m] || {}; return '<div class="an-pos"><span>' + esc(m) + '</span><b>' + eur(p.miseEur != null ? p.miseEur : p.mise) + '</b></div>'; }).join('') +
      (last ? '<div class="an-last">Dernier ordre Bitvavo, le ' + jj(last.t) + ' à ' + hm(last.t) + ' :<br><b>' + (last.side === 'buy' ? 'achat' : 'vente') + ' ' + esc(last.m) + '</b>, ' +
        (last.m === 'USDC-EUR' ? f2(last.quote) + ' € → ' + f2(last.base) + ' USDC' : eur(last.quote)) + '</div>' : '') +
      '<button class="an-go" onclick="goPage(2,null,document.getElementById(\'nav2\'))">Voir mes ' + nPaires() + ' paires</button></div>';
    // tout va bien ?
    var t = sante(), age = (Date.now() - num(s.soldesAt || s.t)) / 60000;
    h += '<div class="an-card"><div class="an-head"><span class="an-q">Tout va bien ?</span></div>' +
      '<div class="an-check' + (s.err ? ' ko' : '') + '">' + (s.err ? 'Bitvavo : ' + esc(String(s.err).slice(0, 80)) : 'Bitvavo lié et ' + (s.arme ? 'armé' : 'désarmé') + ', aucune erreur') + '</div>' +
      '<div class="an-check' + (age > 10 ? ' att' : '') + '">' + (age > 10 ? 'Soldes lus il y a ' + Math.round(age) + ' min' : 'Soldes à jour (lus à ' + hm(s.soldesAt || s.t) + ')') + '</div>' +
      (t ? '<div class="an-check' + (t.n < 60 ? ' ko' : t.n < 80 ? ' att' : '') + '">Santé du système ' + esc(t.v) + '/100, ' + esc(t.l) + '</div>' : '') +
      '</div>';
    return h;
  }

  // ── AA / EV : le même écran, avec l'argent virtuel du mode (en $, dit virtuel) ──
  function carteVirtuel(m) {
    var nom = m === 'sim' ? 'Ton portefeuille AA (école, virtuel)' : 'Ton portefeuille EV (virtuel)', col = m === 'sim' ? 'var(--mode-sim)' : 'var(--mode-paper)';
    var pf = NaN, tr = NaN, ca = NaN, pos = []; try { pf = num(S.portfolio); tr = num(S.tradingAccount); ca = num(S.cashAccount); pos = (S.openPositions || []).slice(); } catch (e) {}
    var eng = 0; pos.forEach(function (p) { eng += num(p.size || p.stake || p.amount) || 0; });
    var badge = txt('heroPnlBadge'), tot = Math.max(pf, 0.01), pn = num(txt('qPnlNet').replace(/[^0-9.\-−+]/g, '').replace('−', '-'));
    var h = '<div class="an-card an-money" style="--mode-col:' + col + '"><div class="an-head"><span class="an-q">' + nom + '</span></div>' +
      '<div class="an-big">' + usd(pf) + '</div>' +
      '<div class="an-delta ' + (/[−-]/.test(badge) ? 'down' : 'up') + '">' + esc(badge.replace(/[↑↓]/g, '').trim()) + ' <span>aujourd\'hui</span></div>' +
      '<div class="an-rows"><div class="an-row"><span>Résultat net des trades</span><b class="' + cls(pn) + '">' + sg(pn, '$') + '</b></div>' +
      '<div class="an-row"><span>Trades fermés<br><em>' + esc(txt('qWin')) + ' gagnants</em></span><b>' + esc(txt('cycleTrades')) + '</b></div></div>' +
      '<div class="an-split"><i style="width:' + (ca / tot * 100) + '%;background:var(--ice)"></i><i style="width:' + (Math.max(0, tr - eng) / tot * 100) + '%;background:var(--up)"></i><i style="width:' + (eng / tot * 100) + '%;background:var(--gold)"></i></div>' +
      '<div class="an-legend"><span style="--c:var(--ice)">' + usd(ca) + ' en caisse</span><span style="--c:var(--up)">' + usd(tr - eng) + ' libres</span><span style="--c:var(--gold)">' + usd(eng) + ' en positions</span></div></div>';
    var run = enMarche(m), np = pos.length, etat = !run ? ['pause', 'En pause'] : np ? ['live', np + ' position' + (np > 1 ? 's' : '') + ' ouverte' + (np > 1 ? 's' : '')] : ['live', 'En veille, aucune position'];
    var dern = null; try { Object.keys(S.pairStates || {}).forEach(function (pr) { ((S.pairStates[pr] || {}).trades || []).forEach(function (t) {
      if ((t.type === 'position' || t.type === 'urgence' || t.type === 'tendance') && (!dern || (t.ts || 0) > (dern.ts || 0))) dern = Object.assign({ pair: pr }, t); }); }); } catch (e) {}
    var first = dern ? esc(dern.pair) + ' ' + (dern.side === 'buy' ? 'long' : 'short') + ', fermé le ' + jj(dern.ts) + ' à ' + hm(dern.ts) + ' : <span class="' + cls(dern.pnl) + '">' + sg(dern.pnl, '$') + '</span>' : '';
    h += '<div class="an-card"><div class="an-head"><span class="an-q">AURA maintenant</span><span class="an-chip ' + (auto() ? 'auto' : '') + '">' + (auto() ? 'AUTO' : 'MANU') + '</span></div>' +
      '<div class="an-state"><span class="an-dot ' + etat[0] + '"></span>' + etat[1] + '</div>' +
      '<div class="an-txt">Les bots surveillent ' + nPaires() + ' paires' + (signal() ? '. Signal commun : ' + esc(signal()) : '') + '.</div>' +
      pos.slice(0, 5).map(function (p) { var pl = num(p.pnl != null ? p.pnl : p.unrealizedPnl); return '<div class="an-pos"><span>' + esc(p.pair || p.symbol) + ' ' + esc(p.side || '') + '</span><b class="' + cls(pl) + '">' + sg(pl, '$') + '</b></div>'; }).join('') +
      (first ? '<div class="an-last">Dernier trade :<br><b>' + first + '</b></div>' : '') +
      '<button class="an-go" onclick="goPage(2,null,document.getElementById(\'nav2\'))">Voir mes ' + nPaires() + ' paires</button></div>';
    var t = sante();
    h += '<div class="an-card"><div class="an-head"><span class="an-q">Tout va bien ?</span></div>' +
      '<div class="an-check' + (run ? '' : ' att') + '">' + (m === 'sim' ? 'AA' : 'EV') + (run ? ' en marche' : ' en pause') + '</div>' +
      (t ? '<div class="an-check' + (t.n < 60 ? ' ko' : t.n < 80 ? ' att' : '') + '">Santé du système ' + esc(t.v) + '/100, ' + esc(t.l) + '</div>' : '') + '</div>';
    return h;
  }

  function rendre() { var m = mode(); var h = m === 'real' ? carteRE() : carteVirtuel(m); if (box._h !== h) { box.innerHTML = h; box._h = h; } }
  window._accNowRender = rendre; rendre(); setInterval(rendre, 2000);
})();
