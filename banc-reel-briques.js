// banc-reel-briques.js — [GO RÉEL BRIQUES · 11/12/2026] VERSION 20261211a · Rams (11/12 02:02, capture de l'écran RE) : « aura réel est censé afficher les
// données de Bitvavo aux boutons et briques prévus … tu reviens ajouter 222 euro ». Le VRAI js/19f-reel-briques.js (et le vrai 18c qu'il suit) sur un petit
// DOM de l'accueil, avec des rendus d'origine qui écrivent le portefeuille VIRTUEL comme 07 (1 145,42 $) :
//   B1 écran RE, statut réel lu sur l'app le 11/12 (*app*) : les briques EXISTANTES disent Bitvavo (222,15 €…), aucun chiffre virtuel ; TÉMOIN : la page de
//      main (20261210a : sans 19f, 18c « RE virtuel ») montre 1 145,42 $ dans ces mêmes briques — la mesure voit la différence
//   B2 statut du nouveau serveur (prix USDC-EUR, prix tenus, bilan, ventes) : $, libre / engagé / max, Mes paires par marché (net en €, mise, latent, auj.),
//      paire sans marché Bitvavo dite, ordre des barres ; Comptes ; Derniers trades = ordres Bitvavo
//   B3 sans statut / non lié : « — » et la raison, jamais le virtuel ; B4 retour en EV : étiquettes, courbe, série rendues, caches de 07 invalidés, virtuel affiché
//   B5 détail au toucher (07 _toggleHeroBk) : Bitvavo en RE, l'original hors RE ; B6 Guardian : la sonde « Portfolio affiché » compare Bitvavo en RE
//   B7 la carte à part (19e #reelHero) et « RE virtuel » (18c) retirés ; HTML : 19f après 07, 18c, 19e
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const AVANT = '2ce90c2';   // main avant go réel briques (20261210a)
const avant = f => cp.execSync('git show ' + AVANT + ':' + f, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
let pass = 0, fail = 0;
async function T(name, fn) { try { await fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); } }

// ── un DOM minuscule (ce que 07, 18c et 19f touchent) ──
class El {
  constructor(tag, doc) { this.tagName = tag; this.doc = doc; this.children = []; this.parentNode = null; this.style = { cssText: '', display: '' }; this._id = ''; this.className = ''; this._t = ''; this.title = ''; this._html = ''; }
  get id() { return this._id; } set id(v) { this._id = v; if (this.doc) this.doc.ids[v] = this; }
  get textContent() { return this._t + this._html + this.children.map(c => c.textContent).join(''); }
  set textContent(v) { this._t = String(v); this._html = ''; this.children = []; }
  get innerHTML() { return this._html; } set innerHTML(v) { this._html = String(v); this._t = ''; this.children = []; }
  appendChild(c) { if (c.parentNode) c.parentNode.children.splice(c.parentNode.children.indexOf(c), 1); c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { c.parentNode = this; const i = ref ? this.children.indexOf(ref) : -1; if (i < 0) this.children.push(c); else this.children.splice(i, 0, c); return c; }
  get previousElementSibling() { const p = this.parentNode; if (!p) return null; const i = p.children.indexOf(this); return i > 0 ? p.children[i - 1] : null; }
  getAttribute() { return null; }
  querySelector(sel) { const cls = sel.replace(/^\./, ''); for (const c of this.children) { if (String(c.className).split(' ').indexOf(cls) >= 0) return c; const r = c.querySelector(sel); if (r) return r; } return null; }
}
function page(S, opts) {
  opts = opts || {};
  const doc = { ids: {} }, mk = (tag, id, txt, parent) => { const e = new El(tag, doc); if (id) e.id = id; if (txt !== undefined) e.textContent = txt; if (parent) parent.appendChild(e); return e; };
  doc.getElementById = id => doc.ids[id] || null; doc.createElement = t => mk(t); doc.activeElement = null;
  const body = mk('body');
  const argent = mk('section', 'accArgent', undefined, body); mk('div', '', 'Mon argent', argent).className = 'acc-zone-h';
  const q = mk('div', 'qPortfolio', undefined, argent);
  const c1 = mk('div', '', undefined, q); mk('div', '', 'Portefeuille Total', c1).className = 'wc-label'; mk('div', 'heroVal', '$0', c1); mk('div', 'heroDebtNote', '', c1);
  const c2 = mk('div', '', undefined, q); mk('div', '', 'Portefeuille en $', c2).className = 'wc-label'; mk('div', 'heroUsd', '$0', c2);
  ['heroBkTotal', 'heroBkUsd'].forEach(i => { mk('div', i, '', q).style.display = 'none'; });
  ['heroPnlBadge', 'qCycleBadge', 'streakBadge', 'heroModeChip', 'capBarFill', 'capBarPct', 'capStaked', 'capFree', 'capMax'].forEach(i => mk('div', i, '', q));
  mk('canvas', 'sparkline', undefined, q).style.display = 'block';
  const pa = mk('section', 'accPaires', undefined, body), h1 = mk('div', '', undefined, pa);
  mk('div', '', 'P&L Cumulé · Toutes Paires', h1); mk('div', 'globalPnlUsd', '$0', h1);
  const h2 = mk('div', '', undefined, pa); mk('div', 'globalPnlTrades', '0 trades', h2);
  mk('div', 'pairPnlBars', undefined, pa);
  ['cashVal', 'cashPct', 'tradVal', 'tradPct', 'tradHealthSub', 'levReserveVal', 'levBorrowedSub', 'fiscalResVal', 'fiscalResSub', 'ownFundsVal', 'ownFundsSub', 'antiNegReserveVal', 'antiNegReserveSub',
    'wAllocCash', 'wAllocTrade', 'wAllocPos', 'tradeCountMobile', 'mobileTradeList'].forEach(i => mk('div', i, '', body));
  const appels = { toggle: 0 };
  const W = { __AURA_ROLE: 'ecran' };
  const ctx = { window: W, S, document: doc, setInterval: () => 0, Object, JSON, String, Math, isFinite, parseFloat, Number, Array, Date, Promise, console };
  vm.createContext(ctx);
  const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3;
  vm.runInContext(s10.slice(a, b) + "\nconst PAIRS = { 'BTC/USDT': {}, 'AVAX/USDT': {}, 'ETH/USDT': {}, 'EUR/USDT': {} };", ctx);
  // les rendus d'origine (comme 07) : le portefeuille VIRTUEL du mode, en $ — fonctions globales, appelées par leur nom (comme 08)
  vm.runInContext(`
    function _set(id, t) { var e = document.getElementById(id); if (e) e.textContent = t; }
    function renderHomePrices() {
      _set('heroVal', '$1 145,42'); _set('heroUsd', '$1 145,42'); _set('heroPnlBadge', '↑ +0.00%'); _set('qCycleBadge', '#2454687');
      var dn = document.getElementById('heroDebtNote'); dn.style.display = 'none';
      var f = document.getElementById('capBarFill'); if (f._lastPct !== 0) { f._lastPct = 0; f.style.width = '0%'; } if (f._lastBg !== 'var(--up)') { f._lastBg = 'var(--up)'; f.style.background = 'var(--up)'; }
      _set('capBarPct', '0.00%'); _set('capStaked', '$0,00'); _set('capMax', '$11 454,20');
      var fr = document.getElementById('capFree'); fr.textContent = '$1 145,42'; if (fr._lastColor !== 'var(--up)') { fr._lastColor = 'var(--up)'; fr.style.color = 'var(--up)'; }
    }
    function renderHome() {
      renderHomePrices();
      _set('cashVal', '$0,00'); _set('cashPct', '0.0%'); _set('tradVal', '$1 145,42'); _set('tradPct', '100.0%'); _set('ownFundsVal', '1 000,00 €'); _set('ownFundsSub', 'Capital initial');
      ['wAllocCash', 'wAllocTrade', 'wAllocPos'].forEach(function (i) { var e = document.getElementById(i); if (e._lastW !== 50) { e._lastW = 50; e.style.width = '50%'; } });
      _set('tradeCountMobile', '0 TRADES'); document.getElementById('mobileTradeList').innerHTML = '<div>virtuel</div>';
    }
    function renderPairPnl() {
      var bars = document.getElementById('pairPnlBars');
      if (!bars.children.length) Object.keys(PAIRS).forEach(function (p) {
        var k = p.replace('/', '_'), r = document.createElement('div'); r.id = 'row_' + k; bars.appendChild(r);
        var n = document.createElement('div'); r.appendChild(n); var bd = document.createElement('span'); bd.id = 'pb_badge_' + k; bd.style.display = 'none'; n.appendChild(bd);
        var bar = document.createElement('div'); r.appendChild(bar); var f = document.createElement('div'); f.id = 'pb_fill_' + k; bar.appendChild(f);
        var rt = document.createElement('div'); r.appendChild(rt);
        ['pb_usd_', 'pb_live_', 'pb_meta_'].forEach(function (x) { var e = document.createElement('div'); e.id = x + k; rt.appendChild(e); });
      });
      Object.keys(PAIRS).forEach(function (p) { var k = p.replace('/', '_'); _set('pb_usd_' + k, '+$0.00'); _set('pb_meta_' + k, '0t · 0%'); document.getElementById('pb_live_' + k).style.display = 'none'; });
      _set('globalPnlUsd', '+$0.00'); _set('globalPnlTrades', '0 trades');
    }
    function _tile(ic, lb, val, sub) { return '[' + lb + ' = ' + val + (sub ? ' · ' + sub : '') + ']'; }
    window._toggleHeroBk = function (w) { window._appelsToggle = (window._appelsToggle || 0) + 1; var g = document.getElementById(w === 'total' ? 'heroBkTotal' : 'heroBkUsd'); g.innerHTML = 'virtuel'; g.style.display = 'grid'; };
    window.renderHomePrices = renderHomePrices; window.renderHome = renderHome; window.renderPairPnl = renderPairPnl;`, ctx);
  // les vraies fonctions sont des propriétés du global (scripts classiques) : la vm les relit par window
  Object.defineProperty(ctx, 'window', { value: W }); W.document = doc;
  ['renderHomePrices', 'renderHome', 'renderPairPnl'].forEach(n => { Object.defineProperty(W, n, { get: () => ctx[n], set: v => { ctx[n] = v; }, configurable: true }); });
  vm.runInContext(opts.c18 || rd('js/18c-gains-paires.js'), ctx);
  if (opts.c19e !== null) vm.runInContext(opts.c19e || rd('js/19e-reel.js'), ctx);
  if (!opts.sans19f) vm.runInContext(rd('js/19f-reel-briques.js'), ctx);
  const rendre = () => { vm.runInContext('renderHome(); renderPairPnl();', ctx); };
  return { ctx, doc, W, rendre, t: id => { const e = doc.getElementById(id); return e ? e.textContent : null; }, el: id => doc.getElementById(id), body, appels };
}
function etatS(mode, reel) {
  return { tradingMode: mode, reelBitvavo: reel, pairStates: { 'BTC/USDT': { trades: [] }, 'AVAX/USDT': { trades: [] }, 'ETH/USDT': { trades: [] }, 'EUR/USDT': { trades: [] } },
    walletStore: { real: { ownFundsInjected: 1000, fiscal: { hist: [] } }, paperReal: { ownFundsInjected: 1000, fiscal: { hist: [] } } }, cashAccount: 0, tradingAccount: 1145.42 };
}
// le statut réel lu sur l'app le 11/12/2026 01:06 UTC (aura_lire S reelBitvavo, *app*) — serveur 20261210a : ni usdcEur, ni prix, ni bilan
const LIVE = { v: '20261210a', t: 1796951181547, lie: true, empreinte: '49f496', arme: true, armeAt: 1796688388306, K: { eur: 220, t: 1796688388306 }, mises: { USDC: 21.6, EUR: 19.9 },
  soldes: { EUR: 81, USDC: 151.988698 }, soldesAt: 1796951161448, valeur: 222.15, pos: {},
  journal: [{ quoi: 'clé liée', ok: true, empreinte: '49f496', t: 1796688307666 }, { quoi: 'armer : euros → USDC', m: 'USDC-EUR', side: 'buy', montant: '140.00', ok: true, base: 151.988698, quote: 140, frais: '0.1400001004 EUR', statut: 'filled', id: '00000000-0000-0590-0100-000d96c758d3', t: 1796688388240 }, { quoi: 'armé', ok: true, K: 220, t: 1796688388306 }],
  err: null, errReseau: null, essai: null, jour: { d: '2026-12-08', ordres: 1, achats: 1 }, auto: true, ip: '5.222.69.110', kMin: 88, essaiEur: 6 };
const VIRTUEL = /1\s?145|11\s?454|#2454687|RE virtuel|simulation/i;
const BRIQUES = ['heroVal', 'heroUsd', 'heroPnlBadge', 'qCycleBadge', 'capBarPct', 'capStaked', 'capFree', 'capMax', 'globalPnlUsd', 'globalPnlTrades', 'cashVal', 'tradVal', 'ownFundsVal', 'tradeCountMobile', 'mobileTradeList'];
const lab = (P, id) => P.el(id).previousElementSibling.textContent;

(async () => {
  await T('B1 · écran RE, statut RÉEL du 11/12 : « Ton argent · Bitvavo » 222,15 € dans la brique existante, résultat +2,15 € depuis l\'armement, aucun chiffre virtuel ; pas de carte à part', () => {
    const P = page(etatS('real', JSON.parse(JSON.stringify(LIVE)))); P.rendre();
    assert.strictEqual(lab(P, 'heroVal'), 'Ton argent · Bitvavo'); assert.strictEqual(P.t('heroVal'), '222,15 €');
    assert.strictEqual(P.t('heroUsd'), '—', 'serveur 20261210a : pas de prix USDC-EUR → pas de $ inventé');
    assert.ok(/^↑ \+0\.98% \(\+2,15 €\)$/.test(P.t('heroPnlBadge')), P.t('heroPnlBadge'));
    assert.ok(/^lu \d\d:\d\d$/.test(P.t('qCycleBadge')), P.t('qCycleBadge'));
    assert.strictEqual(P.t('capMax'), '222,15 €'); assert.strictEqual(P.t('globalPnlUsd'), '+2,15 €'); assert.strictEqual(lab(P, 'globalPnlUsd'), 'Résultat réel · Bitvavo');
    assert.strictEqual(P.t('cashVal'), '81,00 €'); assert.strictEqual(P.t('tradVal'), '151,99 USDC'); assert.strictEqual(P.t('ownFundsVal'), '220,00 €');
    assert.strictEqual(P.t('tradeCountMobile'), '1 ORDRE BITVAVO'); assert.ok(/USDC-EUR · ACHAT · 140,00 EUR → 151\.988698 USDC ✓/.test(P.t('mobileTradeList')), P.t('mobileTradeList'));
    BRIQUES.forEach(id => assert.ok(!VIRTUEL.test(P.t(id)), id + ' montre du virtuel : ' + P.t(id)));
    assert.strictEqual(P.el('sparkline').style.display, 'none'); assert.strictEqual(P.el('streakBadge').style.display, 'none');
    assert.strictEqual(P.el('reelHero'), null, 'la carte à part « Ton vrai argent » ne doit plus exister');
  });
  await T('B1 · TÉMOIN : la page de main (' + AVANT + ', sans 19f, 18c et 19e d\'avant) montre le VIRTUEL dans ces briques en RE (1 145,42 $, « RE virtuel »)', () => {
    const P = page(etatS('real', JSON.parse(JSON.stringify(LIVE))), { sans19f: true, c18: avant('js/18c-gains-paires.js'), c19e: avant('js/19e-reel.js') });
    P.rendre(); try { P.W._auraReel.peindre(); } catch (e) {}
    assert.strictEqual(P.t('heroVal'), '$1 145,42'); assert.ok(/RE virtuel/.test(lab(P, 'globalPnlUsd')));
    assert.ok(P.el('reelHero') && /222,15 €/.test(P.t('reelHero')), 'main avait la carte à part');
    assert.strictEqual(P.t('tradVal'), '$1 145,42');
  });
  const AUJ = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return Math.max(d.getTime() + 1000, Date.now() - 60000); })();   // une vente « d'aujourd'hui », même juste après minuit
  const NEUF = () => Object.assign(JSON.parse(JSON.stringify(LIVE)), { v: '20261211a', usdcEur: 0.92, prixAt: Date.now(), valeur: 241.5,
    soldes: { EUR: 61.1, USDC: 151.988698, AVAX: 0.6 }, pos: { 'AVAX-EUR': { base: 0.6, cout: 19.9, q: 'EUR', t0: 1, t: Date.now() - 3600000 } }, prix: { 'AVAX-EUR': 35 },
    bilan: { 'BTC-USDC': { n: 2, gagnants: 1, net: 3.5, q: 'USDC' }, 'ETH-USDC': { n: 1, gagnants: 0, net: -1.2, q: 'USDC' } },
    ventes: [{ m: 'BTC-USDC', t: Date.now() - 86400000 * 3, net: 4, q: 'USDC' }, { m: 'BTC-USDC', t: AUJ, net: -0.5, q: 'USDC' }, { m: 'ETH-USDC', t: AUJ - 1, net: -1.2, q: 'USDC' }],
    journal: LIVE.journal.concat([{ quoi: 'poche : entrée', m: 'AVAX-EUR', side: 'buy', ok: true, base: 0.6, quote: 19.9, t: Date.now() - 3600000 }, { quoi: 'poche : sortie', m: 'ETH-USDC', side: 'sell', ok: false, err: 'Insufficient balance.', t: Date.now() - 1000 }]) });
  await T('B2 · statut du nouveau serveur : $ au prix USDC, Capital engagé (engagé = positions d\'AURA, libre = euros + USDC, max = tout le compte), Comptes', () => {
    const s = NEUF(), P = page(etatS('real', s)); P.rendre();
    const libre = 61.1 + 151.988698 * 0.92, eng = 241.5 - libre, fr = x => x.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    assert.strictEqual(P.t('heroVal'), '241,50 €'); assert.strictEqual(P.t('heroUsd'), '$' + fr(241.5 / 0.92));
    assert.strictEqual(P.t('capFree'), fr(libre) + ' €'); assert.strictEqual(P.t('capStaked'), fr(eng) + ' €'); assert.strictEqual(P.t('capBarPct'), (eng / 241.5 * 100).toFixed(2) + '%');
    assert.strictEqual(P.el('capBarFill').style.width, (eng / 241.5 * 100) + '%');
    assert.ok(/^↑ \+9\.77% \(\+21,50 €\)$/.test(P.t('heroPnlBadge')), P.t('heroPnlBadge'));
    assert.strictEqual(P.t('cashVal'), '61,10 €'); assert.ok(/^≈ 139,83 € · 57\.9%$/.test(P.t('tradPct')), P.t('tradPct'));
    assert.strictEqual(P.t('levReserveVal'), '—'); assert.ok(/comptant/.test(P.t('levBorrowedSub'))); assert.ok(/non provisionné/.test(P.t('fiscalResSub')));
    assert.strictEqual(P.el('wAllocCash').style.width, Math.round(61.1 / 241.5 * 100) + '%');
  });
  await T('B2 · Mes paires : net des ventes en € par marché Bitvavo, mise et latent d\'une position, « auj. », paire sans marché dite, barres triées ; Derniers trades = ordres Bitvavo', () => {
    const s = NEUF(), P = page(etatS('real', s)); P.rendre();
    assert.strictEqual(P.t('pb_usd_BTC_USDT'), '+3,22 €'); assert.strictEqual(P.t('pb_meta_BTC_USDT'), '2t · 50%'); assert.strictEqual(P.el('pb_meta_BTC_USDT').title, 'marché Bitvavo BTC-USDC');
    assert.strictEqual(P.t('pb_usd_ETH_USDT'), '−1,10 €'); assert.strictEqual(P.t('pb_meta_ETH_USDT'), '1t · 0%');
    assert.strictEqual(P.t('pb_usd_AVAX_USDT'), '+0,00 €'); assert.strictEqual(P.t('pb_badge_AVAX_USDT'), '📈 ↑ mise 19,90 EUR'); assert.strictEqual(P.el('pb_badge_AVAX_USDT').style.display, '');
    assert.strictEqual(P.t('pb_live_AVAX_USDT'), '● 1,10 €'); assert.strictEqual(P.el('pb_live_AVAX_USDT').style.color, 'var(--up)');
    assert.strictEqual(P.t('pb_usd_EUR_USDT'), '—'); assert.strictEqual(P.t('pb_meta_EUR_USDT'), 'pas sur Bitvavo');
    assert.strictEqual(P.t('pb_today_BTC_USDT'), 'auj. −0,46 €'); assert.strictEqual(P.t('globalPnlToday'), 'Aujourd\'hui −1,56 € · 2 ventes');
    assert.strictEqual(P.t('globalPnlTrades'), 'Bitvavo : 3 ventes d\'AURA depuis l\'armement · net, frais compris');
    assert.deepStrictEqual(P.el('pairPnlBars').children.map(r => r.id), ['row_BTC_USDT', 'row_AVAX_USDT', 'row_ETH_USDT', 'row_EUR_USDT']);
    assert.strictEqual(P.el('pb_fill_BTC_USDT').style.width, '100%');
    const tl = P.t('mobileTradeList'); assert.strictEqual(P.t('tradeCountMobile'), '3 ORDRES BITVAVO');
    assert.ok(tl.indexOf('ETH-USDC · VENTE · ✗ Insufficient balance.') < tl.indexOf('AVAX-EUR · ACHAT · 19,90 EUR → 0.6 AVAX ✓') && tl.indexOf('AVAX-EUR') < tl.indexOf('USDC-EUR'), tl);
    BRIQUES.forEach(id => assert.ok(!VIRTUEL.test(P.t(id)), id + ' montre du virtuel : ' + P.t(id)));
  });
  await T('B3 · sans statut, ou Bitvavo non lié : « — » et la raison — jamais le portefeuille virtuel', () => {
    [[undefined, /pas encore reçu/], [{ lie: false }, /non lié/], [Object.assign(JSON.parse(JSON.stringify(LIVE)), { valeur: null }), /prix de plus de 5 min/]].forEach(([r, raison]) => {
      const P = page(etatS('real', r)); P.rendre();
      assert.strictEqual(P.t('heroVal'), '—'); assert.ok(raison.test(P.t('heroPnlBadge')), P.t('heroPnlBadge')); assert.strictEqual(P.t('globalPnlUsd'), '—');
      BRIQUES.forEach(id => assert.ok(!VIRTUEL.test(P.t(id)), JSON.stringify(r) + ' : ' + id + ' montre du virtuel : ' + P.t(id)));
    });
  });
  await T('B4 · retour en EV : étiquettes, courbe et série rendues ; caches de 07 invalidés → le virtuel du mode revient en entier ; rien d\'écrit dans S', () => {
    const S = etatS('real', NEUF()), avantS = JSON.stringify(S), P = page(S); P.rendre();
    S.tradingMode = 'paperReal'; P.rendre();
    assert.strictEqual(lab(P, 'heroVal'), 'Portefeuille Total'); assert.strictEqual(lab(P, 'heroUsd'), 'Portefeuille en $');
    assert.strictEqual(P.t('heroVal'), '$1 145,42'); assert.strictEqual(P.t('capFree'), '$1 145,42'); assert.strictEqual(P.el('capBarFill').style.width, '0%'); assert.strictEqual(P.el('wAllocCash').style.width, '50%');
    assert.strictEqual(P.el('sparkline').style.display, 'block'); assert.strictEqual(P.el('streakBadge').style.display, '');
    assert.strictEqual(lab(P, 'globalPnlUsd'), 'Résultat réel · ton argent'); assert.ok(/tes versements/.test(P.t('globalPnlReel')) && !/Bitvavo/.test(P.t('globalPnlReel')), P.t('globalPnlReel'));
    assert.strictEqual(P.t('pb_meta_EUR_USDT'), '0t · 0%'); assert.strictEqual(P.t('mobileTradeList'), '<div>virtuel</div>');
    assert.strictEqual(JSON.stringify(Object.assign({}, S, { tradingMode: 'real' })), avantS, '19f ne doit rien écrire dans S (seul le mode a changé, par le banc)');
  });
  await T('B5 · détail au toucher (07 _toggleHeroBk) : en RE le compte Bitvavo (euros, USDC, positions, résultat, total), l\'original n\'est pas appelé ; hors RE : l\'original', () => {
    const S = etatS('real', NEUF()), P = page(S); P.rendre();
    P.W._toggleHeroBk('total'); const g = P.el('heroBkTotal');
    assert.strictEqual(g.style.display, 'grid'); assert.ok(/Euros libres = 61,10 €/.test(g.innerHTML) && /AVAX-EUR = 19,90 EUR/.test(g.innerHTML) && /Total = 241,50 €/.test(g.innerHTML), g.innerHTML);
    assert.ok(!P.W._appelsToggle); P.W._toggleHeroBk('total'); assert.strictEqual(g.style.display, 'none');
    P.W._toggleHeroBk('usd'); assert.ok(/Prix USDC-EUR = 0\.9200 €/.test(P.el('heroBkUsd').innerHTML));
    S.tradingMode = 'paperReal'; P.W._toggleHeroBk('total'); assert.strictEqual(P.W._appelsToggle, 1); assert.strictEqual(P.el('heroBkTotal').innerHTML, 'virtuel');
  });
  await T('B6 · Guardian « Portfolio affiché » : en RE il compare Bitvavo (222 = 222, cohérent) ; hors RE, inchangé (portfolioTotal) ; « — » : rien à comparer', () => {
    const P = page(etatS('real', JSON.parse(JSON.stringify(LIVE)))); P.rendre();
    vm.runInContext(rd('guardian-config.js'), P.ctx);
    const c = P.W.GUARDIAN_CONFIG.coherenceChecks.find(x => x.id === 'portfolio'), S = P.ctx.S;
    assert.strictEqual(c.stateRead(S), 222); assert.strictEqual(c.uiRead(), 222);
    S.tradingMode = 'paperReal'; S.portfolioTotal = 1145.42; assert.strictEqual(c.stateRead(S), 1145);
    S.tradingMode = 'real'; S.reelBitvavo.valeur = null; P.rendre(); assert.strictEqual(c.stateRead(S), null); assert.strictEqual(c.uiRead(), null);
  });
  await T('B7 · la carte à part et « RE virtuel » retirés (19e, 18c) ; HTML : 19f chargé après 07, 18c et 19e, au jeton de la page', () => {
    const e = rd('js/19e-reel.js'), c = rd('js/18c-gains-paires.js'), h = rd('AURA8_v118.html');
    assert.ok(!/reelHero|peindreHero/.test(e) && !/'RE virtuel/.test(e)); assert.ok(!/'RE virtuel/.test(c) && !/\breV\b/.test(c));
    const i = s => h.indexOf('<script src="' + s); assert.ok(i('js/19f-reel-briques.js') > i('js/19e-reel.js') && i('js/19e-reel.js') > i('js/18c-gains-paires.js') && i('js/18c-gains-paires.js') > i('js/07-v90-mode-bunker-sos.js') && i('js/07-v90-mode-bunker-sos.js') > 0);
    const J = require('./banc-fixtures/jeton.js')(h); assert.deepStrictEqual(J.problemes, []);
    assert.ok(/VERSION 20261211a/.test(rd('js/19f-reel-briques.js')));
  });
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
