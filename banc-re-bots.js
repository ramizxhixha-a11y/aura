// banc-re-bots.js — [GO RE BOTS · 11/12/2026] VERSION 20261211e · LE RE = LES BOTS D'AURA AVEC LE VRAI ARGENT, SUR BITVAVO
// Rams (11/12 02:39) : « Dans le RE je ne veux pas du virtuel, c'est le principe. »
// Ce banc fait tourner ENSEMBLE le VRAI exécuteur (serveur/reel.js, mode « bots ») contre le FAUX Bitvavo de banc-reel.js (mêmes signatures, frais ajoutés),
// et la VRAIE page : js/19g-re-bots.js + les vrais closePosition / recordFees / openPosition / _addToPosition de 02 dans une vm (comptes du RE à plat).
//   A · l'exécuteur : passage en mode bots (la poche ne commande plus rien) ; un achat par décision, mise des bots bornée (minimum, solde libre, marché en
//       euros) ; refus rendus (désarmé, MANU, décision périmée, d'avant l'armement, Bitvavo refuse) ; issue inconnue tranchée, jamais rachetée ; VENTE
//       seulement sur une fermeture NOMMÉE (jamais sur une absence) ; plus de garde « 6 jours ».
//   B · la page : l'ancien portefeuille virtuel archivé, le RE = le compte Bitvavo ; aucune position avant l'achat confirmé ; position aux chiffres réels ;
//       fermeture = vente demandée, close au NET RÉEL (ce que les bots apprennent), sans frais comptés deux fois ; refus : rien, rien d'appris ; vente hors
//       de l'app : close sans juge ; état restauré : position adoptée, rien vendu ; dépôt : neutre pour le P&L ; à la main / renfort / paliers : refusés et dits.
//   C · le code : 09c ne crée aucune position en RE, 10f pose objectif / stop / votes sur la décision, 02 route toute fermeture du RE vers Bitvavo.
//   D · TÉMOINS : chaque mutant retire UNE garde (exécuteur, page, 02) — le scénario doit tous les tuer.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const subtle = crypto.webcrypto.subtle;
let pass = 0, fail = 0;
const b64u = b => Buffer.from(b).toString('base64url'), utf8 = s => new TextEncoder().encode(s);
const kidOf = j => crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + j.x + '","y":"' + j.y + '"}').digest('hex').slice(0, 16);
// le faux Bitvavo, la tablette (ordres signés) et la page 19e de banc-reel.js : repris tels quels (une seule source)
const sBR = rd('banc-reel.js'), iA = sBR.indexOf('// ── le faux Bitvavo ──'), iB = sBR.indexOf('// ── le scénario');
assert.ok(iA > 0 && iB > iA, 'banc-reel.js : repères du faux Bitvavo introuvables');
const { PX, fauxBitvavo, tablette, signe, page19e, clesServeur } = new Function('crypto', 'subtle', 'b64u', 'utf8', 'kidOf', 'rd', 'vm', 'TextEncoder',
  sBR.slice(iA, iB) + '\nreturn { PX, fauxBitvavo, tablette, signe, page19e, clesServeur };')(crypto, subtle, b64u, utf8, kidOf, rd, vm, TextEncoder);
const PX0 = Object.assign({}, PX);

function fnSrc(src, name) {
  const re = new RegExp('(^|\\n)(async )?function ' + name.replace(/\$/g, '\\$') + '\\s*\\(');
  const m = re.exec(src); assert.ok(m, 'fonction absente : ' + name);
  const start = m.index + m[1].length, st = [];
  for (let i = src.indexOf('{', src.indexOf(')', start)); i < src.length; i++) {
    const c = src[i], n2 = src[i + 1], top = st[st.length - 1];
    if (top === 't') { if (c === '\\') { i++; continue; } if (c === '`') { st.pop(); continue; } if (c === '$' && n2 === '{') { st.push('x'); i++; } continue; }
    if (c === '/' && n2 === '/') { i = src.indexOf('\n', i); continue; }
    if (c === '/' && n2 === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === '"' || c === "'") { i++; while (i < src.length && src[i] !== c) { if (src[i] === '\\') i++; i++; } continue; }
    if (c === '`') { st.push('t'); continue; }
    if (c === '{') { st.push('b'); continue; }
    if (c === '}') { st.pop(); if (!st.length) return src.slice(start, i + 1); }
  }
  throw new Error('fin introuvable : ' + name);
}
const has = (src, name) => new RegExp('(^|\\n)(async )?function ' + name + '\\s*\\(').test(src);
const pres = (a, b, tol) => typeof a === 'number' && isFinite(a) && Math.abs(a - b) <= (tol || 1e-6);

// ── la page : le RE à plat (S = son portefeuille), vrais closePosition / recordFees / openPosition / _addToPosition de 02, vrai 19g ──
const PAIRES = { 'BTC/USDT': 50000, 'ETH/USDT': 3000, 'AVAX/USDT': 30 / 0.9, 'XYZ/USDT': 1 };
function monde(SRC, t0) {
  const vu = { learn: [], toasts: [], juges: 0 };
  let clock = t0;
  class HORLOGE extends Date { constructor(...a) { super(...(a.length ? a : [clock])); } static now() { return clock; } }
  const S = { tradingMode: 'real', botAutoMode: true, cashAccount: 3, tradingAccount: 1142.42, portfolio: 1175.42, _startPortfolio: 1100, fiscalReserveAccount: 7, ownFundsInjected: 1000,
    openPositions: [{ id: 'virt1', pair: 'ETH/USDT', side: 'long', auto: true, entryPrice: 3000, stakeUsdt: 30, totalExposure: 30 }],   // une position VIRTUELLE d'avant : aucun achat réel
    pnlHistory: [1100, 1175.42], pnl24h: 12, pnlPeriod: { todayStartPortfolio: 1150, weekStartPortfolio: 1120, monthStartPortfolio: 1100, history: [] },
    chainLog: [], cashLog: [], totalTrades: 0, winTrades: 0, leverage: 2, leverageReserve: 500, leverageBorrowed: 0, leverageMaxMult: 10, _autoLevBorrowed: 0, antiNegReserve: 4,
    antiNegReserveLog: [], profitSplitCaissePct: 100, feeConfig: { takerRate: 0.001, makerRate: 0.0008, slippage: 0.0003, fundingRate: 0 }, taxConfig: { region: 'BE' },
    agents: [], botFleet: {}, currentPage: 0, realStatsByPair: {}, realKillSwitch: {}, _lossStreaks: {},
    fees: { totalTradingFees: 0, totalFunding: 0, totalSlippage: 0, totalGross: 0, totalTaxProvision: 0, totalPnlGross: 0, totalPnlNet: 0, tradeCount: 0, feeReserveAccount: 2, feeLog: [], byPair: {} },
    pairStates: {} };
  Object.keys(PAIRES).forEach(p => { S.pairStates[p] = { price: PAIRES[p], stake: 20, trades: [], totalPnlPct: 0, totalPnlUsd: 0, totalTrades: 0, winTrades: 0 }; });
  const c = { S, PAIRS: Object.fromEntries(Object.keys(PAIRES).map(p => [p, { dec: 4 }])), Math, Number, Object, Array, String, JSON, Date: HORLOGE, isFinite, isNaN, parseFloat, Error,
    console: { log() {}, warn() {}, error() {} }, showToast: (m) => vu.toasts.push(String(m)), rndHash: () => 'h', nowStr: () => '12:00:00',
    syncLeverageReserve() {}, recordTradeForHeatmap() {}, learnFromOutcome: (k, pct, pair) => { if (k === 'position') vu.learn.push([pair, pct]); }, emitVictoryParticles() {}, emitLossParticles() {},
    showMilestone() {}, checkPnlAlerts() {}, checkBadges() {}, _updateCloseAllBadge() {}, updatePairBtnStates() {}, renderPositions() {}, renderChain() {}, saveFeeRecord() {},
    addAnnualNetRealised() {}, _fiscOnClose: () => ({ movedUsd: 0, regime: 'spec', gainEur: 0 }), checkAntiRevenge: () => { vu.juges++; }, closeDecisionCascade() {}, runBotFleet() {},
    recordDecisionCascade: (p, s, m, q) => { vu.cascade = [p, s, m, q]; }, fmt$: (x) => '$' + x, fmt$2: (x) => '$' + x, notifTradeClose() {}, tgOnTrade: (i) => { vu.tg = i; },
    _manOpenWarnings: () => [], _modeBehind: () => false, setInterval: () => 0, setTimeout: () => 0, clearInterval() {}, document: { getElementById: () => null } };
  c.window = c; c.__AURA_ROLE = 'serveur'; c._stateReady = true; c._walletFor = () => S;
  vm.createContext(c); require('./banc-fixtures/px-vm.js')(c, ROOT);
  const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3;
  const noms = ['_computePortfolio', '_computePortfolioSans', 'repayLeverage', 'releaseTradeReserve', 'recordFees', '_posLatent', '_posCloseFees', '_posMark', '_posLevCash', '_repayCashDebt',
    '_levFreeDebt', '_levCashDebt', '_levNormAuto', '_addToPosition', 'openPosition', 'closePosition'].filter(n => has(SRC.s02, n));
  vm.runInContext(s10.slice(a, b) + '\n' + noms.map(n => fnSrc(SRC.s02, n)).join('\n') + '\nvar S = this.S;', c);
  vm.runInContext(SRC.s19g, c);
  return { c, S, vu, B: c._reBots, run: code => vm.runInContext(code, c), setT: (t) => { clock = t; } };
}
// la décision des bots, telle que 09c la remet à 19g (demander) : la position qu'il aurait créée
const decision = (id, pair, mise) => ({ id, pair, side: 'long', entryPrice: PAIRES[pair], openedAt: 1, amount: 1, stakeUsdt: mise, levBorrowed: 0, _levCash: 0, totalExposure: mise, auto: true, tp: null, sl: null,
  _reservedAmount: 0.05, conviction: 0.6, _openReason: 'LMSR 60%', _openAgents: [], _votes: { a1: 0.4 } });

// ── le scénario (rejoué sur chaque mutant) → [[nom, vrai/faux], …] ──
async function scenario(SRC) {
  Object.assign(PX, PX0);
  delete require.cache[require.resolve(SRC.reel)];
  const M = require(SRC.reel), C = [], ok = (n, v) => C.push([n, !!v]);
  const ETAT = fs.mkdtempSync(path.join(os.tmpdir(), 're-bots-')), CLE = 'a1b2c3' + 'd'.repeat(58), SECRET = 'e'.repeat(128);
  const srv = await clesServeur(), tab = await tablette();
  const F = fauxBitvavo(CLE, SECRET, { EUR: 110, BTC: 0.01 });   // 0,01 BTC à Rams AVANT AURA : jamais touchés
  let NOW = Date.UTC(2026, 11, 11, 4, 0, 0), auto = true;
  try {
    let panneLecture = false;   // Bitvavo ne répond plus à « quel est cet ordre ? » (GET /v2/order) : l'issue d'un achat reste inconnue
    const http = async (m, u, h, c) => { if (panneLecture && m === 'GET' && /\/v2\/order\?/.test(u)) throw new Error('plus de 15 s'); return F.http(m, u, h, c); };
    const R = M.creerReel({ ETAT, CODE: ROOT, now: () => NOW, journal: () => {}, signaler: () => {}, http, clePrivee: () => srv.priv, cles: () => [{ id: tab.id, jwk: tab.jwk }] });
    const W = monde(SRC, NOW), B = W.B, S = W.S;
    const jr = re => S.chainLog.some(l => re.test(l.desc));
    // une relève : la page remet ses décisions, l'exécuteur agit, la page rapproche son statut (comme serveur/aura-serveur.js toutes les 5 s)
    const releve = async (ordres, dt) => { NOW += dt || 5000; W.setT(NOW); const st = await R.tic({ pret: true, auto, poche: 1, voulu: { 'SOL-USDC': NOW - 1000 }, bots: B.pourLanceur(), ordres: ordres || [] }); S.reelBitvavo = st; B.statut(st); return st; };
    const achats = m => F.ordres.filter(o => o.market === m && o.side === 'buy').length, ventes = m => F.ordres.filter(o => o.market === m && o.side === 'sell').length;
    const P19 = page19e('ecran', {});

    // ── A / B : mise en route ──
    ok('B · avant l\'exécuteur : le RE des bots n\'ouvre rien (aucune clé, aucun statut), et c\'est dit', B.peutOuvrir('BTC/USDT', 'long') === false && jr(/exécuteur Bitvavo ne répond pas/));
    let s = await releve([await signe(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)), { t: NOW })]);
    ok('A · 1re relève avec « bots » : l\'exécuteur passe en mode bots, clé liée', s.mode === 'bots' && s.lie === true);
    s = await releve(null, 61000);
    ok('B · le RE = le compte Bitvavo : trading = argent libre en $ (110 € ÷ 0,9), ni levier, ni réserve, caisse et dépôt fiscal virtuels remis à zéro',
      pres(S.tradingAccount, 110 / 0.9, 1e-6) && S.cashAccount === 0 && S.fiscalReserveAccount === 0 && S.leverage === 0 && S.leverageReserve === 0 && S.antiNegReserve === 0 && S.fees.feeReserveAccount === 0 && pres(S.portfolio, 110 / 0.9, 1e-6));
    const A = S._re && S._re.archive;
    ok('B · l\'ancien portefeuille virtuel est GARDÉ en archive (1 175,42 $, sa position virtuelle), plus dans le RE', !!A && A.portfolio === 1175.42 && A.tradingAccount === 1142.42 && A.positions.length === 1 && A.positions[0].id === 'virt1' && S.openPositions.length === 0);
    ok('B · repères du P&L du RE repartis du compte Bitvavo (pas −1 000 $ de « perte »)', pres(S._startPortfolio, 110 / 0.9, 1e-6) && pres(S.pnlPeriod.todayStartPortfolio, 110 / 0.9, 1e-6) && pres(S.pnlPeriod.monthStartPortfolio, 110 / 0.9, 1e-6) && S.pnlHistory.length === 1);
    ok('A · la poche tendance ne commande plus rien : « voulu » SOL jamais acheté', achats('SOL-USDC') === 0);
    // désarmé : les bots ne peuvent pas acheter, et c'est dit ; l'exécuteur refuse aussi (double garde)
    ok('B · désarmé : pas d\'ouverture, dit au journal', B.peutOuvrir('BTC/USDT', 'long') === false && jr(/DÉSARMÉ/));
    S._re.dem['BTC/USDT'] = { id: 'bdesarme1', m: 'BTC-USDC', t: NOW, mise: 20, pos: decision('bdesarme1', 'BTC/USDT', 20) };   // une décision forcée (page fautive)
    s = await releve();
    ok('A · désarmé : la décision est REFUSÉE par l\'exécuteur (aucun ordre), rendue à la page', achats('BTC-USDC') === 0 && !S._re.dem['BTC/USDT'] && jr(/NON exécuté.*désarmé/) && S.openPositions.length === 0);
    s = await releve([await signe(tab, { action: 'armer' }, { t: NOW })]);
    ok('A · armer en mode bots : sans poche tendance, euros → USDC', s.arme === true && s.soldes.USDC > 60 && !s.err);
    const libre0 = s.soldes.EUR / s.usdcEur + s.soldes.USDC;

    // ── ouvrir : la décision des bots devient un vrai achat ──
    ok('B · SHORT en RE : pas d\'ouverture (Bitvavo au comptant), dit au journal', B.peutOuvrir('BTC/USDT', 'short') === false && jr(/signal baissier/));
    ok('B · paire sans marché Bitvavo : pas d\'ouverture', B.peutOuvrir('XYZ/USDT', 'long') === false);
    ok('B · armé, LONG, marché Bitvavo : les bots peuvent ouvrir', B.peutOuvrir('BTC/USDT', 'long') === true);
    const d1 = decision('bdec0001', 'BTC/USDT', 20);
    S.tradingAccount -= 20; S.antiNegReserve = 0.05;   // ce que 09c fait avant de remettre la décision : débit et réserve, comme pour une position de l'app
    ok('B · décision remise à l\'exécuteur', B.demander(d1) === true && B.enAttente() === 1 && B.enDemande('BTC/USDT') === d1);
    ok('B · AUCUNE position du RE avant l\'achat confirmé ; comptes relus sur Bitvavo (le débit de 09c n\'est pas resté)', S.openPositions.length === 0 && pres(S.tradingAccount, libre0, 1e-6) && S.antiNegReserve === 0);
    ok('B · une 2e décision sur la même paire n\'est pas prise tant que Bitvavo n\'a pas répondu', B.peutOuvrir('BTC/USDT', 'long') === false);
    d1.tp = 51000; d1.sl = 49500;   // 10f pose objectif et stop sur la décision (np = enDemande)
    s = await releve();
    const p1 = S.openPositions[0], o1 = F.ordres[F.ordres.length - 1];
    ok('A · UN achat réel BTC-USDC de 20 (la mise des bots)', achats('BTC-USDC') === 1 && o1.side === 'buy' && Number(o1.amountQuote) === 20 && s.pos['BTC-USDC'] && s.pos['BTC-USDC'].id === 'bdec0001');
    ok('B · la position du RE naît aux chiffres RÉELS : mise = coût frais compris (20,01), quantité 0,0004, prix moyen = coût ÷ quantité',
      S.openPositions.length === 1 && p1 === d1 && pres(p1.stakeUsdt, 20.01, 1e-9) && pres(p1.amount, 0.0004, 1e-12) && pres(p1.entryPrice, 20.01 / 0.0004, 1e-6) && p1.levBorrowed === 0 && p1._reservedAmount === 0 && p1._re.id === 'bdec0001' && p1._re.m === 'BTC-USDC' && !p1._reDemande);
    ok('B · objectif, stop et votes de la décision gardés sur la position ; historique et journal écrits', p1.tp === 51000 && p1.sl === 49500 && p1._votes.a1 === 0.4 && S.pairStates['BTC/USDT'].trades.length === 1 && S.pairStates['BTC/USDT'].trades[0].type === 'open' && jr(/ACHETÉ sur Bitvavo/) && B.enAttente() === 0);
    ok('B · portefeuille du RE = argent libre + coût des positions tenues', pres(S.tradingAccount, s.soldes.EUR / s.usdcEur + s.soldes.USDC, 1e-6) && pres(S.portfolio, S.tradingAccount + 20.01, 1e-6) && pres(S.portfolio, libre0, 0.02));
    s = await releve(); s = await releve();
    ok('A · une décision = un achat : rien de racheté aux relèves suivantes', achats('BTC-USDC') === 1);

    // ── à la main, renfort : aucun virtuel ──
    const nT = W.vu.toasts.length;
    ok('B · ouverture À LA MAIN en RE : refusée et dite, aucune position virtuelle', W.run('openPosition("ETH/USDT", "long")') === null && S.openPositions.length === 1 && /aucune position virtuelle/.test(W.vu.toasts[nT] || ''));
    ok('B · renfort d\'une position tenue sur Bitvavo : refusé (rien ajouté)', W.run('_addToPosition(S.openPositions[0], 10, 50000)') === null && pres(p1.stakeUsdt, 20.01, 1e-9));

    // ── fermer : une vente demandée, close au net réel ──
    PX['BTC-USDC'] = 51000; S.pairStates['BTC/USDT'].price = 50900;   // le prix de l'app (Binance) n'est pas celui de la vente
    W.run('closePosition("bdec0001", true, { sortie: { k: "tp", why: "TP 2 %" } })');
    ok('B · fermeture en RE = vente DEMANDÉE : la position reste ouverte, rien n\'est compté ni appris avant la vente', S.openPositions.length === 1 && !!p1._re.vente && W.vu.learn.length === 0 && S.totalTrades === 0 && jr(/vente demandée à Bitvavo/));
    const nJ = S.chainLog.length; W.run('closePosition("bdec0001", true)'); W.run('closePosition("bdec0001", false, { solvabilite: true })');
    ok('B · fermetures répétées (chaque seconde) : une seule demande, pas de bruit', S.chainLog.length === nJ && ventes('BTC-USDC') === 0);
    auto = false;   // MANU : les sorties restent suivies
    s = await releve(); auto = true;
    const v1 = s.ventes[s.ventes.length - 1], net1 = v1 ? v1.net : NaN, tr = S.pairStates['BTC/USDT'].trades;
    ok('A · UNE vente réelle BTC, même en MANU ; notée avec l\'id de la position', ventes('BTC-USDC') === 1 && !s.pos['BTC-USDC'] && v1 && v1.id === 'bdec0001' && pres(net1, 20.4 * (1 - 0.0005) - 20.01, 0.011));
    ok('B · la position est close au NET RÉEL de la vente (reçu − payé), pas au prix de l\'app', S.openPositions.length === 0 && tr.length === 2 && tr[1].type === 'position' && pres(tr[1].pnlUsdt, v1.recu - 20.01, 1e-6) && tr[1].pnlUsdt > 0.3 && tr[1].pnlUsdt < 0.4);
    ok('B · les bots apprennent le résultat réel (en % de la mise réelle)', W.vu.learn.length === 1 && W.vu.learn[0][0] === 'BTC/USDT' && pres(W.vu.learn[0][1], (v1.recu - 20.01) / 20.01 * 100, 1e-6) && S.totalTrades === 1 && S.winTrades === 1);
    ok('B · aucun frais compté deux fois : le gain net entier va en caisse (part des gains 100 %), le trading = argent libre − caisse', pres(S.cashAccount, v1.recu - 20.01, 1e-6) && pres(S.tradingAccount, s.soldes.EUR / s.usdcEur + s.soldes.USDC - S.cashAccount, 1e-6) && pres(S.portfolio, s.soldes.EUR / s.usdcEur + s.soldes.USDC, 1e-6));
    ok('B · sortie « objectif » transmise (Telegram, notifications)', W.vu.tg && W.vu.tg.sortie && W.vu.tg.sortie.k === 'tp' && W.vu.tg.mode === 'real');
    ok('A · les 0,01 BTC de Rams intacts', Math.abs(F.B.BTC - 0.01) < 1e-8);

    // ── plus de garde « 6 jours » ; mise bornée ; marché en euros ──
    PX['BTC-USDC'] = 50000;
    B.demander(decision('bdec0002', 'BTC/USDT', 3));   // mise des bots sous le minimum de revente : portée à 8
    s = await releve();
    ok('A · nouvel achat BTC quelques secondes après la vente (la garde « 6 jours » de la poche ne vaut pas pour les bots) ; mise 3 portée au minimum 8', achats('BTC-USDC') === 2 && Number(F.ordres[F.ordres.length - 1].amountQuote) === 8 && S.openPositions.length === 1);
    B.demander(decision('bdec0003', 'AVAX/USDT', 500));   // plus que le solde en euros
    s = await releve();
    const oE = F.ordres[F.ordres.length - 1], pE = S.openPositions.filter(p => p.pair === 'AVAX/USDT')[0];
    ok('A · marché en euros, mise 500 $ : bornée au solde libre en euros × 0,995', oE.market === 'AVAX-EUR' && oE.side === 'buy' && Number(oE.amountQuote) > 30 && Number(oE.amountQuote) <= 40 * 0.995 + 1e-9);
    ok('B · position AVAX : coût en euros compté en $ au prix USDC-EUR de Bitvavo', !!pE && pres(pE.stakeUsdt, s.pos['AVAX-EUR'].cout / 0.9, 1e-6) && pres(pE.entryPrice, pE.stakeUsdt / pE.amount, 1e-9));

    // ── refus : périmée, Bitvavo refuse, issue inconnue ──
    W.run('closePosition("bdec0002", true)'); s = await releve();   // libère BTC
    B.demander(decision('bdec0004', 'BTC/USDT', 10)); const nA = achats('BTC-USDC');
    s = await releve(null, 130000);
    ok('A · décision de plus de 2 min : refusée (le prix a pu changer), aucune position', achats('BTC-USDC') === nA && B.enAttente() === 0 && jr(/plus de 2 min/) && !S.openPositions.some(p => p.pair === 'BTC/USDT'));
    B.demander(decision('bdec0005', 'BTC/USDT', 10)); F.panne = '216';
    s = await releve();
    const nL = W.vu.learn.length;
    ok('B · Bitvavo refuse l\'achat : aucune position, la décision est retirée et dite, rien d\'appris', !S.openPositions.some(p => p.pair === 'BTC/USDT') && B.enAttente() === 0 && jr(/NON exécuté.*Insufficient/) && W.vu.learn.length === nL);
    s = await releve(); ok('A · une décision refusée n\'est jamais retentée', achats('BTC-USDC') === nA + 1);
    B.demander(decision('bdec0006', 'BTC/USDT', 10)); F.panne = 'perdue';
    s = await releve();
    ok('A · réponse perdue : achat à l\'issue inconnue, décision gardée en attente (ni position, ni refus)', s.attente['BTC-USDC'] === 'bdec0006' && B.enAttente() === 1 && !S.openPositions.some(p => p.pair === 'BTC/USDT'));
    // tant que Bitvavo n'a pas tranché, une AUTRE décision sur ce marché (page relancée, décision refaite) n'achète rien : jamais deux achats
    panneLecture = true; S._re.dem['BTC/USDT'] = { id: 'bdec0007', m: 'BTC-USDC', t: NOW, mise: 10, pos: decision('bdec0007', 'BTC/USDT', 10) };
    s = await releve();
    ok('A · achat à l\'issue inconnue : une autre décision sur le même marché n\'est PAS achetée', achats('BTC-USDC') === nA + 2 && s.attente['BTC-USDC'] === 'bdec0006');
    panneLecture = false;
    s = await releve(); s = await releve();
    ok('A · issue tranchée par Bitvavo : achat retrouvé, UN seul ordre, la position naît', achats('BTC-USDC') === nA + 2 && S.openPositions.some(p => p.pair === 'BTC/USDT' && p._re.id === 'bdec0006') && B.enAttente() === 0);

    // ── vendre : jamais sur une absence, jamais sur un autre id ──
    const nV = F.ordres.filter(o => o.side === 'sell').length, garde = S.openPositions.slice();
    S.openPositions = [];   // le portefeuille RE de la page est vidé / restauré d'un vieux backup
    s = await releve();
    ok('A · portefeuille RE vidé côté page : RIEN n\'est vendu', F.ordres.filter(o => o.side === 'sell').length === nV && !!s.pos['BTC-USDC'] && !!s.pos['AVAX-EUR']);
    ok('B · les positions tenues sur Bitvavo sont ADOPTÉES par le RE (chiffres réels)', S.openPositions.length === 2 && S.openPositions.every(p => p._re && p._re.adoptee === true && p.auto === true && p.stakeUsdt > 0) && jr(/adoptée/));
    const pB = S.openPositions.filter(p => p.pair === 'BTC/USDT')[0];
    pB._re.vente = { t: NOW, bot: true, a3: {} }; const vraiId = pB._re.id; pB._re.id = 'bfaux0001';
    await R.tic({ pret: true, auto, bots: B.pourLanceur(), ordres: [] });
    ok('A · fermeture nommant un AUTRE id : rien n\'est vendu', F.ordres.filter(o => o.side === 'sell').length === nV);
    pB._re.id = vraiId; delete pB._re.vente;

    // ── vente hors de l'app (« Tout vendre », signé de Rams) : close sans juge, au net réel ──
    const nL2 = W.vu.learn.length, nT2 = S.totalTrades;
    s = await releve([await signe(tab, { action: 'vendre_tout' }, { t: NOW })]);
    ok('A · « Tout vendre » : tout ce qu\'AURA a acheté est vendu, désarmé', !Object.keys(s.pos).length && s.arme === false);
    ok('B · positions closes dans l\'app au net réel, SANS juge (la décision de personne : rien d\'appris)', S.openPositions.length === 0 && W.vu.learn.length === nL2 && S.totalTrades === nT2 && S.pairStates['AVAX/USDT'].trades.slice(-1)[0].type === 'urgence' && jr(/VENDU sur Bitvavo · AVAX/));
    ok('B · après tout : portefeuille du RE = compte Bitvavo', pres(S.portfolio, s.soldes.EUR / s.usdcEur + s.soldes.USDC, 1e-6) && pres(S.portfolio, s.valeur / s.usdcEur, 0.02));

    // ── dépôt sur Bitvavo : neutre pour le P&L ──
    const st0 = S._startPortfolio, jour0 = S.pnlPeriod.todayStartPortfolio, pf0 = S.portfolio;
    F.B.USDC += 100; s = await releve(null, 61000);
    ok('A · jusqu\'au bout, armé compris : la poche tendance (« voulu » SOL) n\'a jamais rien acheté', achats('SOL-USDC') === 0);
    ok('B · dépôt de 100 USDC : le portefeuille monte, les repères du P&L montent du même montant (pas un gain), dit au journal', pres(S.portfolio, pf0 + 100, 1e-6) && pres(S._startPortfolio, st0 + 100, 1e-6) && pres(S.pnlPeriod.todayStartPortfolio, jour0 + 100, 1e-6) && jr(/dépôt sur ton compte Bitvavo/));
  } finally { try { fs.rmSync(ETAT, { recursive: true, force: true }); } catch (e) {} Object.assign(PX, PX0); }
  return C;
}

(async () => {
  const s02 = rd('js/02-state-init.js'), s19g = rd('js/19g-re-bots.js'), sReel = rd('serveur/reel.js'), s09c = rd('js/09c-auto-open.js'), s10f = rd('js/10f-resolveur-cycle.js'), s19e = rd('js/19e-reel.js');
  const SRC0 = { s02, s19g, reel: path.join(ROOT, 'serveur/reel.js') };
  console.log('── A / B · exécuteur réel + page réelle, faux Bitvavo ──');
  let C0;
  try { C0 = await scenario(SRC0); } catch (e) { console.log('  ❌ scénario interrompu\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); process.exit(1); }
  C0.forEach(([n, v]) => { if (v) { pass++; console.log('  ✅ ' + n); } else { fail++; console.log('  ❌ ' + n); } });

  console.log('── C · le code de l\'app ──');
  const T = (n, fn) => { try { fn(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.message || e).split('\n')[0]); } };
  T('09c : en RE, la décision passe par 19g (peutOuvrir avant tout calcul, demander à la place de la création) ; UNE seule création de position, après le renvoi du RE', () => {
    const f = fnSrc(s09c, 'autoOpenPosition');
    assert.ok(/if \(!window\._reBots \|\| typeof window\._reBots\.peutOuvrir !== 'function' \|\| !window\._reBots\.peutOuvrir\(pair, side\)\) return;/.test(f));
    assert.strictEqual((f.match(/openPositions\.push\(/g) || []).length, 1);
    const iD = f.indexOf("if (S.tradingMode === 'real') { try { window._reBots.demander(_np); }"), iP = f.indexOf('S.openPositions.push(_np);');
    assert.ok(iD > 0 && iP > iD && /demander\(_np\); \} catch\(e\)\{[^\n]*\} return; \}/.test(f.slice(iD, iP)));
    assert.ok(/\(S\.openPositions \|\| \[\]\)\.length \+ _reDem >= _capMax/.test(f));
  });
  T('10f : objectif, stop, votes et horizon posés sur la décision en attente (enDemande) ; une vente demandée n\'est pas un échec de fermeture', () => {
    assert.ok(/const np = S\.openPositions\.find\(p => p\.pair===pair && p\.auto===true\) \|\| \(\(S\.tradingMode === 'real' && window\._reBots[^\n]*enDemande\(pair\) : null\);/.test(s10f));
    assert.ok(/if \(gone\) return true;\n\s*if \(pos\._re && pos\._re\.vente\) return false;/.test(s10f));
  });
  T('02 : closePosition route le RE vers Bitvavo AVANT toute écriture ; recordFees ne facture rien à une position tenue sur Bitvavo ; injection refusée en RE', () => {
    const f = fnSrc(s02, 'closePosition'), iG = f.indexOf("window._reBots.vendre(pos, botClose, arguments[2])) return;");
    assert.ok(iG > 0 && iG < f.indexOf('checkAntiRevenge(') && iG < f.indexOf('ps.trades.push('));
    assert.ok(/const _reReel\s+= !!\(pos && pos\._re\);/.test(fnSrc(s02, 'recordFees')));
    assert.ok(/reason:'re_bitvavo'/.test(fnSrc(s02, 'confirmFiatInject')));
  });
  T('19e : la page remet « bots » à l\'exécuteur et rapproche chaque statut ; HTML : 19g chargé après 19e et 10e6', () => {
    assert.ok(/o\.bots = b;/.test(s19e) && /window\._reBots\.statut\(st\)/.test(s19e));
    const h = rd('AURA8_v118.html');
    assert.ok(h.indexOf('<script src="js/19g-re-bots.js') > h.indexOf('<script src="js/19e-reel.js') && h.indexOf('<script src="js/19g-re-bots.js') > h.indexOf('<script src="js/10e6-frais-sli'));
    assert.ok(!/withdraw/i.test(s19g));
  });
  T('exécuteur : la page ne peut remettre que des marchés de la liste, un id et une mise en forme (botsValide)', () => {
    const M = require(SRC0.reel); assert.strictEqual(M.DEMANDE_MAX_MS, 120000);
    assert.ok(/!\(d\.m in MARCHES\)/.test(sReel) && /RE_DEM\.test\(String\(d\.id\)\)/.test(sReel) && /d\.mise > 1e6/.test(sReel));
  });

  console.log('── D · témoins : chaque mutant retire une garde ──');
  const MUTANTS = [
    ['reel', 'vend sur une fermeture qui nomme un autre id', 'const p = E.pos[f.m]; if (!p || p.id !== f.id) continue;', 'const p = E.pos[f.m]; if (!p) continue;'],
    ['reel', 'achète désarmé ou en MANU', "if (!entrees) { refuser(d, E.arme ? 'MANU : aucun achat' : 'désarmé : aucun achat'); continue; }", ''],
    ['reel', 'achète une décision périmée', 'if (now() - d.t > DEMANDE_MAX_MS) {', 'if (false) {'],
    ['reel', 'mise non bornée au solde libre', 'const mise = Math.min(Math.max(d.mise * u, MISE_MIN), dispo(q) * MARGE_FRAIS);', 'const mise = Math.max(d.mise * u, MISE_MIN);'],
    ['reel', 'mise sous le minimum de revente', 'const mise = Math.min(Math.max(d.mise * u, MISE_MIN), dispo(q) * MARGE_FRAIS);', 'const mise = Math.min(d.mise * u, dispo(q) * MARGE_FRAIS);'],
    ['reel', 'achat incertain racheté à l\'aveugle', 'if (T0 && T0.inconnu) continue;   // un achat encore à trancher', 'if (false) continue;   //'],
    ['reel', 'la poche commande encore après le passage aux bots', 'const voulu = !bots && e && e.pret === true ? voulValide(e.voulu) : null;', 'const voulu = e && e.pret === true ? voulValide(e.voulu) : null;', "E.mode = 'bots'; E.poche = null;", "E.mode = 'bots';", 'E.poche = bots ? null : vuPoche;', 'E.poche = 1;'],
    ['reel', 'refus jamais rendu à la page', "mode: E.mode === 'bots' ? 'bots' : 'poche', refus: (E.refus && typeof E.refus === 'object') ? E.refus : {},", "mode: E.mode === 'bots' ? 'bots' : 'poche', refus: {},"],
    ['19g', 'SHORT ouvert en RE', "if (side !== 'long') { dire('short:'", "if (false) { dire('short:'"],
    ['19g', 'ouverture désarmé', "if (s.arme !== true) { dire('arme'", "if (false) { dire('arme'"],
    ['19g', 'portefeuille virtuel jamais archivé (le RE reste virtuel)', 'if (!E.archive) archiver(w, E, s);', ''],
    ['19g', 'fermeture au prix de l\'app (pas au net réel)', 'if (connu) p._forcedExitPx = num(p.entryPrice) * (recu / c0);', ''],
    ['19g', 'position créée pour un achat d\'un autre id', 'if (d && String(d.id) === String(b.id)) { creer(w, d.pos, b, m, u); delete E.dem[pair]; }', 'if (d) { creer(w, d.pos, b, m, u); }'],
    ['19g', 'position gardée alors que Bitvavo ne la tient plus', 'if (b && String(b.id) === String(p._re.id)) return;\n      finir(w, p, s, u);', 'return;'],
    ['19g', 'refus ignoré : la décision reste', "if (r) { delete E.dem[pair]; journal('🚫', 'RE · achat ' + pair + ' NON exécuté", "if (false) { delete E.dem[pair]; journal('🚫', 'RE · achat ' + pair + ' NON exécuté"],
    ['19g', 'vente hors de l\'app jugée comme une décision des bots', 'if (!dem || !connu) a.urgence = true;', 'if (!connu) a.urgence = true;'],
    ['19g', 'dépôt compté comme un gain', 'decaler(w, ext);', ''],
    ['19g', 'ouverture à la main : garde levée (statut jamais « réel »)', "function reel() { var s = st(); return !!(s && s.mode === 'bots'); }", 'function reel() { return false; }'],
    ['02', 'fermeture du RE faite dans l\'app sans vente', "window._reBots.vendre(pos, botClose, arguments[2])) return;", "false) return;"],
    ['02', 'frais de l\'app comptés en plus du net réel', 'const _reReel    = !!(pos && pos._re);', 'const _reReel    = false;'],
    ['02', 'renfort virtuel d\'une position réelle', "if (pos._re) { try { showToast('💶 ' + pos.pair + ' : position tenue sur Bitvavo — un renfort", "if (false) { try { showToast('💶 ' + pos.pair + ' : position tenue sur Bitvavo — un renfort"],
  ];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 're-bots-mut-'));
  for (let i = 0; i < MUTANTS.length; i++) {
    const [ou, nom] = MUTANTS[i], base = ou === 'reel' ? sReel : ou === '19g' ? s19g : s02;
    let src = base, pose = true;
    for (let k = 2; k < MUTANTS[i].length; k += 2) { if (src.split(MUTANTS[i][k]).length !== 2) pose = false; src = src.replace(MUTANTS[i][k], MUTANTS[i][k + 1]); }
    if (!pose) { fail++; console.log('  ❌ témoin NON POSÉ (texte de la garde introuvable ou en double) : ' + nom); continue; }
    const SRC = Object.assign({}, SRC0);
    if (ou === 'reel') { const f = path.join(tmp, 'reel-m' + i + '.js'); fs.writeFileSync(f, src); SRC.reel = f; } else if (ou === '19g') SRC.s19g = src; else SRC.s02 = src;
    let tue = false, quoi = '';
    try { const C = await scenario(SRC); const r = C.filter(x => !x[1]); tue = r.length > 0; quoi = r.length ? r[0][0] : ''; } catch (e) { tue = true; quoi = 'scénario interrompu : ' + String(e && e.message).slice(0, 80); }
    if (tue) { pass++; console.log('  ✅ témoin tué : ' + nom + ' — ' + quoi.slice(0, 90)); } else { fail++; console.log('  ❌ témoin VIVANT : ' + nom + ' (le scénario ne voit pas cette garde)'); }
  }
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
