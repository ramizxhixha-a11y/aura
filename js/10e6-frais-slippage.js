// ▓▓▓ VERSION 20260906f ▓▓▓
// [GO RÉEL · 07/12/2026] VERSION 20261207d · le RE juge au coût BITVAVO de la paire (COUT_RE_BITVAVO, _coutRePct) — avant : au barème Binance de l'app (0,275 % partout)
// 10e6-frais-slippage.js — Coût aller-retour (frais taker + slippage + funding + intérêts levier)
// → gain attendu NET et expectancy NETTE de la paire → décision 09c.
// [NET · 06/09/2026] SOURCE UNIQUE de l'expectancy nette : 09c (veto RE, demi-mise) ET 10f (porte S3 +0.10,
// disjoncteur x0.25/x1.8, _perfMult, bases solides RE) lisent désormais le MÊME calcul (_pairNetExpectancy,
// _learnedNetUsd). Plus aucune décision ne lit ps.totalPnlPct / ps.totalPnlUsd (bruts de frais).
// [P6 · 06/09/2026] BRIQUE 6 DU PONT ANALYTICS→DÉCISION. Module dédié.
// Ordre de chargement OBLIGATOIRE : juste après 10e5, avant 10f (dans le HTML).
// Sources VIVANTES :
//   · S.feeConfig (02, persisté au snapshot, plancher 0,10 % appliqué au chargement par 09b2) — le MÊME
//     barème que recordFees (02) facture à la clôture : taker à l'entrée, maker/taker à la sortie,
//     slippage des deux côtés. Ici : taker des deux côtés (prudent, comme estimateTradeReserve),
//     + fundingRate × 3 cycles (comme la porte 10f), + intérêts levier S.leverageBorrowRate × 3.
//   · ps.trades de S.pairStates (multiplexé PAR MODE via _activeWallet, 02) : entrées
//     {type:'position', stakeUsdt, pnlUsdt} écrites par closePosition (02) — pnlUsdt est BRUT
//     (realisedUsd avant recordFees) : l'expectancy « apprise » du système (totalPnlPct, _perfMult 10f,
//     bases solides RE) est brute de frais. Ici : expectancy NETTE = brute − coût aller-retour.
//   · Gain attendu = TP visé, MÊME formule que 10f (tpPctE) : max(0.6, conviction × 3.2 × (1 + volCV × 9)),
//     conviction = |lmsrP(ps) − 0.5| × 2 (composante LMSR seule = estimation BASSE : 09c ne connaît pas
//     effectiveConviction de 10f, la porte est donc prudente), volCV = getTechSignals(pair).raw.stddev.cv.
//   VETO  : gain attendu − coût < COST_MIN_NET_PCT (0,15 % : même exigence que 10f _minNetGain)
//   VETO  : mode RÉEL seulement, ≥ 10 clôtures RE sur la paire et expectancy nette ≤ −2 × coût
//   MISE  : ≥ 10 clôtures (du mode courant) et expectancy nette < 0 → mise ×0.5 (stakeFactor)
// Paire sans historique (< 10 clôtures) = neutre pour l'expectancy. Le veto prime sur la mise.
const COST_MIN_NET_PCT    = 0.15;
const COST_FUNDING_CYCLES = 3;
const COST_LEV_CYCLES     = 3;
const COST_EXP_TRADES     = 20;
const COST_EXP_MIN_TRADES = 10;
const COST_STAKE_FACTOR   = 0.5;
const COST_RE_VETO_MULT   = 2;
// Coût aller-retour en % de la mise propre (pure : reçoit le barème et le ratio levier/mise).
function _roundTripCostPct(fc, levRatio, levRate) {
  const f = fc || {};
  const taker = Number(f.takerRate) || 0, slip = Number(f.slippage) || 0, fund = Number(f.fundingRate) || 0;
  const lev = Math.max(0, Number(levRatio) || 0) * (Number(levRate) || 0) * COST_LEV_CYCLES;
  const pct = ((taker + slip) * 2 + fund * COST_FUNDING_CYCLES + lev) * 100;
  return Math.round(pct * 10000) / 10000;
}
// Gain attendu (%) = TP visé, formule 10f tpPctE. [GO JOUR · 06/12/2026] k = échelle du pas du mode (18d ; absent ou 15 min : 1, comme avant).
function _expectedGainPct(conviction, volCV, k) {
  const c = Math.max(0, Math.min(1, Number(conviction) || 0));
  const v = isFinite(volCV) && volCV > 0 ? volCV : 0.015;
  const s = (isFinite(k) && k > 0) ? k : 1;
  return Math.round(Math.max(0.6 * s, c * 3.2 * (s + v * 9)) * 1000) / 1000;
}
// [GO BILAN JOUR · 13/12/2026] UN PAS DE TEMPS SE JUGE SUR SES PROPRES CLÔTURES. Constat (rejeu/bilan_jour.py, backup du serveur du 13/12 00:50) :
// depuis go jour (06/12), l'EV décide sur la bougie du jour, mais les 20 dernières clôtures de chacune de ses 11 paires étaient des trades de
// 15 min (net −0,32 à −0,97 %/trade, l'aller-retour mangeant 74 % d'une bougie de 15 min) → 10f : +0,10 sur la porte par régime et plancher
// 0,30 + 0,12 = 0,42 sur les 11 paires ; la décision du jour la plus forte de la semaine valait 0,27 (60 des 76 décisions ne pouvaient pas ouvrir,
// même avec le bonus technique maximal). Sans trade du jour, ces clôtures de 15 min n'étaient jamais remplacées : un VERROU qui ne s'ouvrait
// jamais seul (1 trade de l'EV en 6,5 jours). Même règle que 10i depuis go jour (une règle apprise ne lit que les trades du pas ACTUEL de l'EV) :
// une clôture compte pour le pas du MODE TRAITÉ seulement si elle est de ce pas — 02 closePosition écrit le pas de la position sur sa ligne
// (t.tf, hors 15 min ; absent = 15 min, toute ligne d'avant ce jour). Clé du pas : 18d _tfKey (5 min → 15 min : l'AA et une EV à 15 min lisent
// les mêmes clôtures qu'avant). EV au jour : moins de 10 clôtures du jour → neutre (comme toute paire sans historique), puis ses propres trades du
// jour la jugent. Le RE (argent réel) n'est JAMAIS filtré, quel que soit son pas : son veto « paire perdante » (09c), sa porte +0,10 (10f) et ses
// bases solides AA + EV (_learnedNetUsd) lisent toutes les clôtures, comme avant (relecture séparée du 13/12 : un RE passé au jour aurait perdu
// son veto jusqu'à 10 clôtures du jour — jamais plus lâche). Sans 18d (bancs, fonctions extraites seules) : toutes les clôtures, comme avant.
function _closeTfKey() {
  // le RE : jamais filtré (« 'real' === … » écrit dans ce sens, comme le reste du fichier : banc-p6 refuse toute affectation du mode ici)
  try { if (typeof S !== 'undefined' && S && 'real' === S.tradingMode) return null; } catch (e) {}
  try { if (typeof _tfKey === 'function' && typeof _modeTf === 'function') return _tfKey(_modeTf()); } catch (e) {}
  return null;
}
// Les COST_EXP_TRADES dernières clôtures exploitables (type 'position', mise > 0, du pas du mode traité), plus récente en premier.
function _lastCloses(trades) {
  const closes = [];
  if (!Array.isArray(trades)) return closes;
  const key = _closeTfKey();
  for (let i = trades.length - 1; i >= 0 && closes.length < COST_EXP_TRADES; i--) {
    const t = trades[i];
    if (key !== null && _tfKey((t && t.tf) || '15m') !== key) continue;   // [GO BILAN JOUR · 13/12/2026] clôture d'un autre pas
    if (t && t.type === 'position' && isFinite(t.pnlUsdt) && isFinite(t.stakeUsdt) && t.stakeUsdt > 0) closes.push(t);
  }
  return closes;
}
// Expectancy NETTE (% de la mise par trade) sur les COST_EXP_TRADES dernières clôtures ; null si < COST_EXP_MIN_TRADES.
function _netExpectancyPct(trades, costPct) {
  const closes = _lastCloses(trades);
  if (closes.length < COST_EXP_MIN_TRADES) return null;
  let gross = 0;
  for (const t of closes) gross += (t.pnlUsdt / t.stakeUsdt) * 100;
  gross /= closes.length;
  return { n: closes.length, grossPct: Math.round(gross * 1000) / 1000, netPct: Math.round((gross - costPct) * 1000) / 1000 };
}
// Coût aller-retour de la MISE PROPRE (levier 0 : le décideur 10f ne connaît pas encore l'emprunt).
function _ownStakeCostPct() { return _roundTripCostPct(S.feeConfig, 0, S.leverageBorrowRate); }
// ═══ [GO RÉEL · 07/12/2026] LE COÛT DU RE = CELUI DE BITVAVO, PAIRE PAR PAIRE ═══
// Pourquoi : Binance ne prend plus d'ordres de résidents UE depuis le 01/07/2026 (pas d'agrément MiCA) ; le RE passera ses ordres chez Bitvavo
// (agréée MiCA, AFM). Sa porte juge « gagnant APRÈS frais » : les frais sont ceux de Bitvavo, et ils changent d'une paire à l'autre — l'app
// supposait 0,275 % partout (barème Binance ci-dessus). SOURCES (CLAUDE.md 10 : aucun chiffre au feeling) :
//   · taker : barème bitvavo.com/fees, palier 0 € (lu le 06/12/2026, relu le 07/12/2026) — marchés USDC 0,05 %, marchés EUR 0,25 %, paires
//     stablecoin (USDC-EUR) 0,10 % ; on prend le marché USDC de la paire s'il existe (2 à 5 fois moins cher), sinon le marché EUR ;
//   · écart (ask − bid) / milieu : MÉDIANE de 20 relevés du meilleur prix des carnets (GET /v2/{marché}/book?depth=1, public), mesurée par
//     rejeu/mesure_bitvavo.py le dimanche 06/12/2026 ≈ 16:00 UTC et le lundi 07/12/2026 17:21–17:32 UTC — le PLUS GRAND des deux relevés (prudent).
//   Un aller-retour au marché paie le taker deux fois et l'écart entier (achat à l'ask, vente au bid) : coût = 2 × taker + écart.
//   EUR/USDT de l'app = l'euro contre le dollar → USDC-EUR chez Bitvavo. Une paire absente de la table : pas de marché Bitvavo → le RE ne la
//   trade pas (_coutRePct rend null). Pas mesuré : la profondeur au-delà du meilleur prix (mises du RE petites devant le carnet).
const COUT_RE_SOURCE = 'Bitvavo : bitvavo.com/fees (palier 0 €) + écart médian des carnets (rejeu/mesure_bitvavo.py, 06/12 et 07/12/2026)';
//                   paire de l'app : [marché Bitvavo, taker %, écart médian % 06/12, écart médian % 07/12]
const COUT_RE_BITVAVO = Object.freeze({
  'BTC/USDT':  ['BTC-USDC',  0.05, 0.050, 0.050],
  'ETH/USDT':  ['ETH-USDC',  0.05, 0.054, 0.050],
  'SOL/USDT':  ['SOL-USDC',  0.05, 0.053, 0.052],
  'XRP/USDT':  ['XRP-USDC',  0.05, 0.064, 0.053],
  'ADA/USDT':  ['ADA-USDC',  0.05, 0.159, 0.109],
  'DOGE/USDT': ['DOGE-USDC', 0.05, 0.358, 0.155],
  'PEPE/USDT': ['PEPE-USDC', 0.05, 0.543, 0.310],
  'AVAX/USDT': ['AVAX-EUR',  0.25, 0.037, 0.053],
  'LINK/USDT': ['LINK-EUR',  0.25, 0.057, 0.047],
  'BNB/USDT':  ['BNB-EUR',   0.25, 0.046, 0.053],
  'DOT/USDT':  ['DOT-EUR',   0.25, 0.122, 0.127],
  'EUR/USDT':  ['USDC-EUR',  0.10, 0.011, 0.011],
});   // gelée : rien ne la change depuis la page (relecture du 07/12)
// Coût d'un aller-retour au marché chez Bitvavo pour la paire (% de la mise) ; null = pas de marché Bitvavo (le RE ne la trade pas).
function _coutRePct(pair) {
  const c = Object.prototype.hasOwnProperty.call(COUT_RE_BITVAVO, pair) ? COUT_RE_BITVAVO[pair] : null;
  if (!c) return null;
  return Math.round((2 * c[1] + Math.max(c[2], c[3])) * 10000) / 10000;
}
// Le pas de temps du RE : ses trades virtuels (03, seuil appris) se jugent au coût Bitvavo de leur paire ; les autres au barème de l'app.
function _coutReTf(tf) { return (typeof S !== 'undefined' && S) ? tf === (S.realTimeframe || '15m') : false; }
// Coût d'une paire dans le MODE COURANT : RE → Bitvavo (null : pas de marché) ; AA / EV → barème de l'app, inchangé.
function _coutPairePct(pair) { return ('real' === S.tradingMode) ? _coutRePct(pair) : _ownStakeCostPct(); }
// Expectancy NETTE de la paire dans le mode courant (ps multiplexé) — lue par les 3 modulateurs 10f. [GO RÉEL] en RE : au coût Bitvavo de la paire
// (pair, passée par 10f ; sans elle ou sans marché Bitvavo : null = neutre — la porte 09c refuse déjà une paire sans marché).
function _pairNetExpectancy(ps, pair) {
  if ('real' === S.tradingMode) {
    const c = pair ? _coutRePct(pair) : null;
    return (c === null) ? null : _netExpectancyPct(ps && ps.trades, c);
  }
  // [GO ORGANISATION · ÉTAPE 3 · 13/12/2026] à l'école réelle, l'histoire nette d'une paire se lit sur SON terrain : les clôtures prises depuis qu'elle
  // décide sur son pas actuel (ps._pasDepuis, posé par 10f quand les bots décident ; débrancher : S.bdRegleAA.ouvre = 0). EV / RE : inchangés.
  if ('sim' === S.tradingMode && ps && ps._pasDepuis && typeof _aaReelle === 'function' && _aaReelle() === true && !(S.bdRegleAA && S.bdRegleAA.ouvre === 0)) {
    var t0 = Number(ps._pasDepuis.t) || 0;
    return _netExpectancyPct((ps.trades || []).filter(function (t) { return t && (Number(t.ts) || 0) >= t0; }), _ownStakeCostPct());
  }
  return _netExpectancyPct(ps && ps.trades, _ownStakeCostPct());
}
// Bases solides RÉEL : net cumulé en $ des dernières clôtures AA + EV de la paire (walletStore sim + paperReal,
// lu hors mode courant) ; net = brut − mise × coût. null si < COST_EXP_MIN_TRADES clôtures au total.
// [GO RÉEL · 07/12/2026] lu par le RE seul (10f, 04) : en RE, net au coût Bitvavo de la paire ; pas de marché Bitvavo → null (pas de base).
function _learnedNetUsd(pair) {
  const costPct = _coutPairePct(pair);
  if (costPct === null) return null;
  const ws = S.walletStore || {};
  let n = 0, grossUsd = 0, netUsd = 0;
  ['sim', 'paperReal'].forEach(mk => {
    const p = ws[mk] && ws[mk].pairStates && ws[mk].pairStates[pair];
    for (const t of _lastCloses(p && p.trades)) { n++; grossUsd += t.pnlUsdt; netUsd += t.pnlUsdt - t.stakeUsdt * costPct / 100; }
  });
  if (n < COST_EXP_MIN_TRADES) return null;
  return { n: n, grossUsd: Math.round(grossUsd * 1000) / 1000, netUsd: Math.round(netUsd * 1000) / 1000 };
}
// Verdict pur : {veto, reason, costPct, gainPct, netGainPct, exp, stakeFactor, stakeReason}.
// [GO RÉEL · 07/12/2026] vetoCostPct (facultatif, défaut costPct) : le coût du veto « paire perdante » du RE. 10e6 y passe le plus PETIT du coût Bitvavo
// de la paire et du barème de l'app : jamais plus lâche qu'avant (relecture séparée du 07/12 : sinon PEPE à −0,5 %/trade brut ouvrait à demi-mise).
function _costVerdict(costPct, gainPct, exp, mode, vetoCostPct) {
  const vc = (typeof vetoCostPct === 'number' && isFinite(vetoCostPct)) ? vetoCostPct : costPct;
  const netGain = Math.round((gainPct - costPct) * 1000) / 1000;
  const out = { veto: false, reason: null, costPct: costPct, gainPct: gainPct, netGainPct: netGain, exp: exp, stakeFactor: 1, stakeReason: null };
  if (netGain < COST_MIN_NET_PCT) {
    out.veto = true;
    out.reason = 'gain attendu ' + gainPct.toFixed(2) + ' % − coût aller-retour ' + costPct.toFixed(3) + ' % = ' + netGain.toFixed(2) + ' % net < ' + COST_MIN_NET_PCT.toFixed(2) + ' % (les frais mangent le trade)';
    return out;
  }
  if (exp && typeof exp.netPct === 'number') {
    if (mode === 'real' && exp.netPct <= -COST_RE_VETO_MULT * vc) {
      out.veto = true;
      out.reason = 'expectancy nette RE ' + exp.netPct.toFixed(2) + ' %/trade sur ' + exp.n + ' clôtures ≤ −' + COST_RE_VETO_MULT + '× le coût ' + vc.toFixed(3) + ' % (paire perdante nette en Réel)';
      return out;
    }
    if (exp.netPct < 0) {
      out.stakeFactor = COST_STAKE_FACTOR;
      out.stakeReason = 'expectancy nette ' + exp.netPct.toFixed(2) + ' %/trade (brute ' + (exp.grossPct >= 0 ? '+' : '') + exp.grossPct.toFixed(2) + ' % − coût ' + costPct.toFixed(3) + ' %, ' + exp.n + ' clôtures) → mise ×' + COST_STAKE_FACTOR;
    }
  }
  return out;
}
// Porte d'ouverture (consommateur unique : 09c, après le veto BETA ; mise ×0.5 avant l'anti-négatif).
// stakeUsdt = mise propre envisagée ; levBorrowed = levier envisagé (ps._leverageBonus au moment de la porte).
function _costGateForOpen(pair, stakeUsdt, levBorrowed) {
  const ps = S.pairStates && S.pairStates[pair];
  const stake = Math.max(0, Number(stakeUsdt) || 0);
  const levRatio = stake > 0 ? Math.max(0, Number(levBorrowed) || 0) / stake : 0;
  let costPct = _roundTripCostPct(S.feeConfig, levRatio, S.leverageBorrowRate);
  if ('real' === S.tradingMode) {   // [GO RÉEL · 07/12/2026] le coût Bitvavo de la paire (+ les intérêts du levier, comme avant)
    const cr = _coutRePct(pair);
    if (cr === null) return { veto: true, reason: 'pas de marché Bitvavo pour ' + pair + ' : le RE ne la trade pas en argent réel', costPct: null, gainPct: null, netGainPct: null, exp: null, stakeFactor: 1, stakeReason: null };
    costPct = Math.round((cr + _roundTripCostPct({}, levRatio, S.leverageBorrowRate)) * 10000) / 10000;
  }
  let volCV = null;
  try { const t = (typeof getTechSignals === 'function') ? getTechSignals(pair) : null; volCV = t && t.raw && t.raw.stddev ? t.raw.stddev.cv : null; } catch (e) { volCV = null; }
  const conviction = (ps && typeof lmsrP === 'function') ? Math.abs(lmsrP(ps) - 0.5) * 2 : 0;
  const gainPct = _expectedGainPct(conviction, volCV, (typeof _modeTfScale === 'function') ? _modeTfScale() : 1);   // [GO JOUR · 06/12/2026]
  const exp = _netExpectancyPct(ps && ps.trades, costPct);
  const vc = ('real' === S.tradingMode) ? Math.min(costPct, _roundTripCostPct(S.feeConfig, levRatio, S.leverageBorrowRate)) : costPct;   // [GO RÉEL] jamais plus lâche qu'avant
  return _costVerdict(costPct, gainPct, exp, S.tradingMode, vc);
}
window._roundTripCostPct = _roundTripCostPct;
window._expectedGainPct = _expectedGainPct;
window._netExpectancyPct = _netExpectancyPct;
window._ownStakeCostPct = _ownStakeCostPct;
window._pairNetExpectancy = _pairNetExpectancy;
window._learnedNetUsd = _learnedNetUsd;
window._costVerdict = _costVerdict;
window._costGateForOpen = _costGateForOpen;
window._coutRePct = _coutRePct; window._coutReTf = _coutReTf; window._coutPairePct = _coutPairePct;   // [GO RÉEL · 07/12/2026]
window.COUT_RE_BITVAVO = COUT_RE_BITVAVO; window.COUT_RE_SOURCE = COUT_RE_SOURCE;
