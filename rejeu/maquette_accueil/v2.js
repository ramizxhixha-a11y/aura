// MAQUETTE v2 · accueil rangé (12/12/2026) — bac à sable. Rien n'est créé à la place des briques : les mêmes éléments (mêmes id) sont
// regroupés par sujet dans l'accueil ; en RE, les briques qui montraient du $ virtuel ou un chiffre trompeur lisent Bitvavo (comme 19f).
(function () {
  'use strict';
  var p0 = document.getElementById('page0'); if (!p0 || p0._mqv2) return; p0._mqv2 = 1;
  var $ = function (id) { return document.getElementById(id); };
  var Z = function (id) { return $(id); };
  var bloc = function (id, zone) { var e = $(id); if (!e) return null; while (e.parentElement && e.parentElement !== zone) e = e.parentElement; return e.parentElement === zone ? e : null; };
  var argent = Z('accArgent'), paires = Z('accPaires'), comptes = Z('accComptes'), sante = Z('accSante'), cerveau = Z('accCerveau'), histo = Z('accHisto');

  // 1 · Mon argent = le total + le détail des comptes + les réglages qui touchent l'argent (Comptes & réglages, montés ici)
  var cAcc = comptes && comptes.querySelector('.acc-acc'), cReg = comptes && comptes.querySelector('.acc-reg'), fMini = $('fiscalMini');
  [cAcc, cReg, fMini].forEach(function (e) { if (e) argent.appendChild(e); });
  var hdr = cReg && cReg.querySelector('.acc-card-t'); if (hdr) hdr.textContent = 'Réglages de l\'argent';

  // 2 · Mes paires : les positions ouvertes d'abord, puis les 11 paires, puis les volets
  var pnl = paires && paires.querySelector('.acc-pnl'), ph = $('openPosSummaryHeader'), pc = $('openPosSummaryCards');
  if (pnl) { if (ph) paires.insertBefore(ph, pnl); if (pc) paires.insertBefore(pc, pnl); }

  // 3 · Cerveau : l'humeur du marché, les pensées des bots, le bandeau intelligence (avant dans « Santé ») et le Twin (avant dans « Historique »)
  var h3 = cerveau.querySelector('.acc-zone-h'), apres = h3 ? h3.nextSibling : cerveau.firstChild;
  ['marketMoodWrap', 'thoughtsTicker', 'intelBanner'].forEach(function (id) { var b = bloc(id, sante); if (b) cerveau.insertBefore(b, apres); });
  var twin = histo.querySelector('.acc-fold[data-fold="twin"]'); if (twin) cerveau.appendChild(twin);

  // sommaire collant : les 5 zones dans l'ordre
  var nav = $('accNav'); if (nav) [].slice.call(nav.children).forEach(function (b) { if (/accComptes/.test(b.getAttribute('onclick') || '')) b.style.display = 'none'; });

  // ── cohérence des chiffres ──
  var num = function (x) { var v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
  var f2 = function (x) { return num(x).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var sg = function (v) { return (v > 0.004 ? '+' : v < -0.004 ? '−' : '') + f2(Math.abs(v)) + ' €'; };
  var put = function (id, t, col) { var e = $(id); if (!e) return; if (e.textContent !== t) e.textContent = t; if (col !== undefined) e.style.color = col; };
  function rendre() {
    var re = false; try { re = S.tradingMode === 'real'; } catch (e) {}
    // une brique « sans objet » (valeur —) garde sa place, en petit
    [].slice.call(argent.querySelectorAll('.wc-account')).forEach(function (t) { var v = t.querySelector('.wc-acc-value'); t.classList.toggle('mq-na', !!(v && v.textContent.trim() === '—')); });
    // « Répartition » : c'est la part des GAINS envoyée en caisse (réglage de Rams, 15/11), pas la répartition de l'argent
    var rl = $('splitDisp'); rl = rl && rl.closest('.wc-acc-body'); rl = rl && rl.querySelector('.wc-acc-label'); if (rl && rl.textContent.trim() !== 'Gains → caisse') rl.textContent = 'Gains → caisse';
    var lv = $('leverageDisp'); lv = lv && lv.closest('.wc-account');
    if (lv) { lv.classList.toggle('mq-na', re); var ls = lv.querySelector('.wc-acc-sub'); if (ls) { var t = re ? 'au comptant en RE : sans effet' : '0 → ×10'; if (ls.textContent !== t) ls.textContent = t; } }
    if (!re) return;
    var s = null; try { s = S.reelBitvavo; } catch (e) {} if (!s || !s.lie) return;
    var u = num(s.usdcEur), B = s.bilan || {}, net = 0, n = 0, g = 0;
    Object.keys(B).forEach(function (m) { var b = B[m] || {}, v = num(b.net); if (isFinite(v)) net += b.q === 'USDC' ? v * u : v; n += num(b.n) || 0; g += num(b.gagnants) || 0; });
    var frais = 0; (s.journal || []).forEach(function (j) { var f = j && j.frais ? parseFloat(j.frais) : NaN; if (isFinite(f)) frais += /USDC/.test(j.frais) ? f * u : f; });
    var minuit = new Date(); minuit.setHours(0, 0, 0, 0); var jour = 0;
    (s.ventes || []).forEach(function (v) { if (v && num(v.t) >= minuit.getTime()) { var x = num(v.net); if (isFinite(x)) jour += v.q === 'USDC' ? x * u : x; } });
    // Mes paires : le total des paires = les ventes d'AURA (la variation du cours de l'USDC est déjà dans « Mon argent »)
    put('globalPnlUsd', sg(net), net < 0 ? 'var(--down)' : 'var(--up)');
    var lab = $('globalPnlUsd'); lab = lab && lab.previousElementSibling; if (lab && lab.textContent !== 'Résultat des ventes d\'AURA · Bitvavo') lab.textContent = 'Résultat des ventes d\'AURA · Bitvavo';
    put('globalPnlReel', n ? n + ' vente' + (n > 1 ? 's' : '') + ' depuis l\'armement du ' + new Date(s.armeAt).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) + ', frais compris' : 'aucune vente depuis l\'armement du ' + new Date(s.armeAt).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }));
    // Santé : les 6 chiffres du RE en euros, depuis Bitvavo (avant : P&L jour −$0.04 du RE virtuel, à côté de +0,67 €)
    put('qPnlNet', sg(net), net < 0 ? 'var(--down)' : 'var(--up)');
    put('qSessionPnl', sg(jour), jour < 0 ? 'var(--down)' : 'var(--up)');
    put('qWin', n ? Math.round(g / n * 100) + '%' : '—', n ? undefined : 'var(--t3)');
    put('qDD', '—', 'var(--t3)');
    put('qFeesTotal', frais ? '−' + f2(frais) + ' €' : '0,00 €');
    put('cycleTrades', String(n));
    // Twin : en RE, le bot principal = ses ventes réelles (avant : $-906.17 du RE virtuel)
    put('twinMainPnl', sg(net), net < 0 ? 'var(--down)' : 'var(--up)');
  }
  window._mqv2 = rendre; rendre(); setInterval(rendre, 1500);
})();
