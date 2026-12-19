// [DÉGEL DES VOIX · 02/10/2026] VERSION 20261002a · série trouée = périmée : un bouche-trou de coupure (_gap) parmi les 60 bougies que lisent les voix → _realCandlesStale vrai (_realCandlesHoled) : vraies bougies redemandées à Binance, projection gelée sur les dernières vraies, portes en attente ; bougies REST marquées _r (volume en monnaie de base), marque retirée quand le flux retouche la bougie
// [HORLOGE PAR MODE · 01/10/2026] VERSION 20261001a · la dernière bougie close vue par paire (S.realPairCycle) est rangée dans le portefeuille de CHAQUE mode (accesseur, comme pairStates) : EV et RE ont chacun leur cycle à chaque bougie close — avant, une seule horloge pour les deux, la première porte prenait la bougie ; remise à zéro de l'horloge d'un mode quand son pas de temps change (setPaperRealTimeframe / setRealTimeframe) et, pour EV et RE, au retour pré-réel
// [MARCHÉ RÉPARÉ · 30/09/2026] VERSION 20260930a · lmsrP : en EV / RE, le vrai prix LMSR de la manche ouverte de la paire (03 _mktP : 1 / (1 + e^((qNo − qYes) / 100))), 50 % hors manche — AA garde l'ancien rapport qYes / (qYes + qNo)
// [DÉCISION COMMUNE · 27/09/2026] VERSION 20260927g · à la fermeture, les agents (et le composite) sont jugés sur leurs votes À L'OUVERTURE (pos._votes, pos._comp), plus sur ceux de la fin qui avaient vu tout le trajet
// [MISE AU MÉRITE · 27/09/2026] VERSION 20260927b · le trade d'un bot est jugé en % de résultat (même unité que ses affirmations) — la mise au mérite lit une seule unité
// [SURVEILLANCE PERMANENTE · 27/09/2026] VERSION 20260927a · goPage(0) ne fait plus tourner la flotte (le battement s'en charge) ; closePosition juge le bot qui a ouvert la position (pos._bot) sur son résultat réel
// [MASQUE CORRIGÉ · 26/09/2026] VERSION 20260926p · juge caché « v6.0 » de la clôture retiré : il retrouvait l'agent par le préfixe « Hybrid » et créditait toujours le premier hybride (macro_v1) pour les avis des autres — fitness, erreurs, série, souvenirs
// [TOUTE PAIRE AUTOMATIQUE · 26/09/2026] VERSION 20260926m · symbole futures découvert pour toute paire (sans préfixe → avec « 1000 » → aucun contrat), mis en cache 24 h — la liste des pièces à préfixe 1000 était figée
// [PRIX 12 PAIRES · 26/09/2026] VERSION 20260926l · CoinGecko et le secours Binance couvrent les paires ACTIVES (listes figées de 10 avec MATIC : BNB, PEPE, EUR jamais mis à jour) ; EUR/GBP par l'USDT ; symbole inconnu résolu par la recherche CoinGecko ; CoinGecko ne touche plus prix ni bougies d'une paire dont Binance est vivant (< 60 s)
// [CONTEXTE 1 H / 4 H · 26/09/2026] VERSION 20260926e · lecture des horizons 1 h et 4 h (_ctxHorizonRead : EMA et pente en unités d'ATR, séries courtes/périmées/trouées refusées), rafraîchissement REST des séries 1 h/4 h (_ctxCandlesRefresh), _rcLastPrice, siège geopolitic_v1 renommé Contexte 1h·4h
// [LIQUIDATIONS · 26/09/2026] VERSION 20260926d · flux des liquidations (!forceOrder@arr) → S.liqStats par paire et par minute, résumé _liqSummary
// [POSITIONNEMENT · 26/09/2026] VERSION 20260926c · flux positionnement (financement, open interest, ratio long/short) des futures Binance → S.positioning ; siège fundamental_v1 renommé Positionnement
// [STOP CÔTÉ EXCHANGE SIMULÉ · 26/09/2026] VERSION 20260926a · closePosition : prix de sortie imposé (_forcedExitPx) pour le stop côté exchange simulé
// [PRIX FIGÉ + PREUVE D'ACTION · 25/09/2026] VERSION 20260925a · _rcPriceAge : âge du dernier prix réel accepté par paire
// [MÉNAGE · 23/09/2026] VERSION 20260923g · l'« auto-compound » (_totalCompounded) n'est plus écrit : il faussait le P&L des panneaux Miroir et Jumeau
// [VÉRITÉ DES RÈGLES · 23/09/2026] VERSION 20260923f · closePosition transmet la sortie par règle apprise à la mémoire des trades
// [MÉMOIRE DE LA BLACKLIST · 22/09/2026] VERSION 20260922c · fenêtre de la blacklist nourrie par EV/RE seulement, et sauvegardée
// [MÉMOIRE DES CHEMINS · 22/09/2026] VERSION 20260922a · closePosition transmet le chemin de la position à la mémoire des trades
// [PLAFOND DE SENS · 21/09/2026] VERSION 20260921a · journal : refus = vetos (comptés, pas gardés), vraies ouvertures reconnues
// [JOURNAL DES ÉVÉNEMENTS · 20/09/2026] VERSION 20260920b · journal des événements : relais sur le push de chainLog (_installChainTap), S.eventLog (400) + S.eventStats (7 jours)
// [ATTRIBUTION PAR SOURCE · 17/09/2026] VERSION 20260917f · closePosition enregistre l'attribution par source (10i _attributionRecord)
// [FLUX BINANCE · 17/09/2026] VERSION 20260917d · flux réel : _recordTrade (quantité + côté preneur du @trade), _flowSummary, carnet REST depth 20 niveaux en tournante (_pollOrderBook, _parseDepth)
// [RETRAIT REDISTRIBUTION · 16/09/2026] VERSION 20260916e · redistributeFitness retirée (sans effet depuis la fitness glissante)
// [SONDE RÉSEAU · 15/09/2026] VERSION 20260915a · gardien des WS : rien hors ligne (window._auraNetOffline), remplacement d'un WS fermé seulement après le backoff partagé _bgNextTry (fin de la tempête ~130 connexions/min)
// [1b-a · 14/09/2026] VERSION 20260914a · bougies réelles vivantes : filtre outlier non auto-bloquant (_rcOutlier, référence = dernier prix accepté < 5 min, plus jamais le close 5m), bootstrap REST au boot pour toute série périmée (_realCandlesStale, limiteur 90 s), référence rafraîchie après bootstrap
// [PHASE 1 · 12/09/2026] VERSION 20260912c · appel _cgT('liveTrainAgents') retiré du traitement CoinGecko (fonction retirée de 03, archivée)
// [P0 RÉGIME UNIFIÉ · 05/09/2026] detectMarketRegime() = SOURCE UNIQUE du régime, consommée partout (header, portes S2, risque, grâce, cockpit, exports). S._paperRealCurrentRegime (photo périmée des cycles EV) supprimé de tout le code chargé. Correctif interne : volatilité moyennée sur volCount (paires avec bougies) et non plus sur countValid (paires avec pnl24h). Mode Démo : force le régime via S._regimeOverride (posé/retiré par enterDemoMode/exitDemoMode dans 05).
// [FRAIS REELS BINANCE · 28/07/2026] recordFees facture desormais l ALLER-RETOUR (entree taker + sortie maker/taker + slippage x2) au lieu d un seul cote ; taux feeConfig alignes sur Binance spot VIP 0 (0,10 % par cote, maker=taker) au lieu de 0,02/0,05 % — le cout reel d un aller-retour passe de 0,080 % a 0,260 %
// [DECISION AU BOT · regle Rams 27/07/2026] aucun seuil ni plafond impose : le bot gere ses cloture comme il l entend ; le systeme n intervient qu a la limite physique (solde net a zero) pour que le compte ne passe jamais en negatif · [SOLVABILITE EN TEMPS REEL · regle Rams 27/07/2026] le controle se declenche A CHAQUE CHANGEMENT DE PRIX (flux WebSocket trade + kline), plus sur une horloge de 3 s — cout nul sans dette, garde anti-reentrance · frais/taxes/frais d emprunt imputes a la reserve anti-negatif (deja provisionnes en continu) : seule la dette NETTE pese sur le compte trading, le coussin ne couvre que le risque de marche · cloture totale immediate (positions, frais, impots, restitution du levier) des que le reste net ne couvre plus les couts : le compte trading s arrete a ZERO, jamais negatif · [BASE EMPRUNT = CAPITAL TRADING · regle Rams 27/07/2026] capacite calculee sur le capital de trading du debut (compte + mises engagees - dette), caisse verrouillee EXCLUE · [NETTOYAGE PERF 26/07/2026] health-check collecteur 1 s -> 5 s, dispatch taxes 1 min -> 10 min · [BASE LEVIER = CAPITAL PROPRE 26/07/2026] la capacite d emprunt suit le capital REELLEMENT possede (detenu - dette) au lieu d un instantane fige a 40.64$ qui bloquait tout a 100 % : suit les injections, immunise contre la spirale emprunt->capacite · [POLITIQUE CAPITAL volet B · Rams 06/07, livre 07/07] taxes des gains provisionnees dans la reserve ANTI-NEGATIF au fil de la session (part taxes tracee via antiNegTaxPart) puis dispatchees vers la reserve FISCALE au changement de jour (_dispatchSessionTaxes, 60s, rattrapage au boot) · [SIMULTANE · ETAPE 3] le collecteur de bougies reelles sert les modes EN PLAY (walletStore.running), plus seulement le mode affiche : EV et RE recoivent leurs prix en continu meme ecran sur AA — helper _bgPairsToWatch + health-check sans verrou d ecran + gardien des connexions a 1 s (demande Rams)

// ═══ BASE DE LA CAPACITE D'EMPRUNT (regle Rams, 27/07/2026) ═══
// La capacite d'emprunt se calcule sur le CAPITAL DE TRADING DU DEBUT, avant
// que les mises soient engagees — et non sur le capital total :
//   base = (compte trading + mises deja engagees) - dette
// Trois choix explicites :
//  · la CAISSE est EXCLUE : elle est verrouillee (bot lock), ce n'est pas du
//    capital de trading, elle n'ouvre donc aucun droit a emprunter ;
//  · la DETTE est deduite : l'argent emprunte n'est pas a nous. C'est ce qui
//    empeche la spirale (emprunter -> compte plus gros -> emprunter plus),
//    a l'origine des 62 $ de dette orpheline constatee le 27/07 ;
//  · les MISES ENGAGEES sont reintegrees : elles proviennent du compte
//    trading, les ignorer ferait retrecir la base a chaque ouverture.
// ═══ GARDE-FOU DE SOLVABILITE DU LEVIER (regle Rams, 27/07/2026) ═══
// "Pendant le trading, si les pertes arrivent, le levier est cloture
//  immediatement, frais / taxes / impots calcules en temps reel et restitution
//  totale du levier : le pire des cas c'est ZERO au compte trading, jamais -0."
//
// A chaque controle, on calcule ce qui resterait VRAIMENT si on soldait tout
// a l'instant : valeur de liquidation des positions + compte trading, moins
// les frais de sortie, moins l'impot du sur les gains, moins la dette. Des que
// ce reste net tombe au niveau du coussin de securite, on solde AVANT que le
// compte ne puisse passer sous zero — on ne descend jamais en negatif parce
// qu'on ferme pendant qu'il reste de quoi payer.
// [GO LEVIER · 18/10/2026] (ETAT n° 29) Le reste net se mesure comme closePosition le réaliserait : chaque position vaut sa mise + son résultat
// sur l'EXPOSITION (perte bornée à la mise), les frais dus sont l'aller-retour que recordFees prendra (sur l'exposition, couvert d'abord par la
// réserve anti-négatif), et la dette retranchée est celle versée en ARGENT (au trading ou comme mise) — la part « exposition » d'une position
// (02 borrowLeverage) est rendue par la position elle-même à sa fermeture. Avant : résultat et frais sur la MISE, et TOUTE la dette retranchée
// d'une valeur où la part « exposition » n'était pas comptée : avec un levier ×3 (mise 30, exposition 90, compte trading vide) le reste net
// tombait sous zéro dès l'ouverture et tout était soldé. Ne tourne que s'il y a une dette (02 _leverageMarginCheck) : sans levier, rien ne change.
// [GO NETTOYAGE · 19/10/2026] (ETAT n° 52, règle Rams du 18/10 : « le trade est clôturé avant de perdre plus que la capacité du compte trading — frais,
// taxes, dettes ») l'impôt est celui que le registre légal (16 _fiscLatentTaxUsd) verserait si tout fermait maintenant — avant : gains × taux de base
// de la région (10 % en Belgique, alors qu'un trade AUTO ou à levier est spéculatif, 33 %) ; et les frais restés dus (n° 54, w._feesDue) comptent
// comme une dette. Il tourne désormais dès qu'une position est ouverte, avec ou sans levier, dans chaque mode en play.
function _leverageSolvency() {
  var out = { equity: 0, debt: 0, debtTotal: 0, fees: 0, tax: 0, net: 0, hasLev: false, feesDue: 0 };
  try {
    var taxReg   = (S.taxConfig && S.taxConfig.regions && S.taxConfig.regions[S.taxConfig.region]) || null;
    var taxRate  = taxReg ? ((taxReg.inclusion || 0) * (taxReg.rate || 0)) : 0;
    var debtTotal = Number(S.leverageBorrowed || 0);
    var liq = 0, fees = 0, gains = 0;
    (S.openPositions || []).forEach(function(pos){
      var ps = S.pairStates && S.pairStates[pos.pair], px = ps ? Number(ps.price) : NaN;
      var lt = _posLatent(pos, px > 0 ? px : NaN);           // prix absent ou nul : la position compte pour sa mise (comme avant)
      liq  += lt.val;                                   // mise + résultat réalisable (valeur de liquidation immédiate)
      fees += _posCloseFees(pos, lt.pct).total;         // aller-retour que recordFees prendra
      if (lt.usd > 0) gains += lt.usd;                  // seuls les gains sont imposés
    });
    var feesDue = (typeof _feesDueOf === 'function') ? _feesDueOf(null) : 0;   // [GO NETTOYAGE · 19/10/2026] (n° 54) frais d'une fermeture que le trading n'a pas pu payer
    var debt = _levCashDebt(S, null) + feesDue;          // la part « exposition » est rendue par la position elle-même
    out.debtTotal = debtTotal;
    out.debt   = debt;
    out.feesDue = feesDue;
    out.hasLev = debtTotal > 0;
    out.equity = (S.tradingAccount || 0) + liq;
    out.fees   = fees;
    out.tax    = gains * taxRate;
    if (gains > 0 && S.taxConfig && S.taxConfig.region === 'BE' && typeof _fiscLatentTaxUsd === 'function' && typeof _walletKey === 'function') {
      // ce qui irait au dépôt fiscal (un impôt rendu sur une perte n'est pas compté : prudence). Son propre essai : une erreur du registre garde l'estimation
      // ci-dessus (relecture du 19/10 : sinon la mesure entière échouait et la position n'était plus protégée). Gardé 1 s par mode tant que les positions et le
      // registre ne changent pas (clé : identifiants des positions + révision du registre) : ce contrôle part à chaque prix reçu, le registre coûte ~0,2 ms ;
      // une fermeture (impôt versé, position partie) vide la clé — sinon l'impôt déjà versé était retranché une 2e fois (2e relecture du 19/10).
      try {
        var _mk = _walletKey(), _nowT = Date.now(), _c = window._solvTaxCache || (window._solvTaxCache = {});
        var _L = (typeof _fiscLedger === 'function') ? _fiscLedger(_mk, false) : null;
        var _key = (S.openPositions || []).map(function (p) { return p.id; }).join(',') + '|' + (_L ? _L.rev : '');
        var _hit = _c[_mk] && _c[_mk].k === _key && _nowT - _c[_mk].t < 1000;
        var _lt = _hit ? _c[_mk].v : Number(_fiscLatentTaxUsd(_mk));
        if (!_hit) _c[_mk] = { t: _nowT, k: _key, v: _lt };
        if (isFinite(_lt)) out.tax = Math.max(0, _lt);
      } catch (_e) {}
    }
    out.net    = out.equity - out.fees - out.tax - debt;
    out.ok     = true;   // [GO NETTOYAGE · 19/10/2026] (n° 52) mesure complète : un calcul qui échoue ne vaut plus « reste net 0 » (qui soldait tout)
  } catch(e) {}
  return out;
}

// Solde total : ferme tout, paie, restitue le levier en entier.
function _forceCloseAllForSolvency(reason) {
  try {
    var ids = (S.openPositions || []).map(function(p){ return p.id; });
    var _hadLev = Number(S.leverageBorrowed || 0) > 0;   // [GO NETTOYAGE · 19/10/2026] (n° 52) le journal ne parle du levier que s'il y en avait un
    ids.forEach(function(id){
      try { closePosition(id, false, { solvabilite: true }); } catch(e) {}   // [GO TENDANCE RÉELLE · 12/11/2026] « jamais sous zéro » ferme aussi la voix
    });
    // [GO LEVIER · 18/10/2026] (ETAT n° 25) la dette qui reste (index du levier, reste d'une fermeture) a été versée en ARGENT au trading : elle
    // est rendue au prêteur SUR le trading. Avant : repayLeverage effaçait la dette sans rien prendre — l'emprunt devenait de l'argent.
    var _rc = { paid: 0, left: 0 };
    try { _rc = _repayCashDebt(_levFreeDebt()); } catch(e) {}
    // le compte ne descend jamais sous zero
    if ((S.tradingAccount || 0) < 0) S.tradingAccount = 0;
    if (_hadLev && typeof S.leverage !== 'undefined') S.leverage = 0;   // [GO NETTOYAGE · 19/10/2026] (n° 52) l'index n'est rabattu que s'il y avait une dette du levier
    try {
      if (S.chainLog) {
        S.chainLog.push({ icon:'\uD83D\uDED1', desc:'Cl\u00f4ture de solvabilit\u00e9 \u00b7 ' + reason + ' \u2014 ' + ids.length + ' position(s) sold\u00e9e(s), frais et imp\u00f4ts r\u00e9gl\u00e9s' + (_hadLev ? ', levier rendu au pr\u00eateur' : '') + (_rc.paid > 0.005 ? ' (' + _rc.paid.toFixed(2) + ' $ pris au trading)' : '') + (_rc.left > 0.005 ? ' \u00b7 reste d\u00fb ' + _rc.left.toFixed(2) + ' $' : ''), hash: Math.random().toString(36).slice(2,8), time: new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
    } catch(e) {}
    // [GO NETTOYAGE · 19/10/2026] (n° 52) le contrôle tourne aussi sans levier : le message ne parle plus seulement du levier
    try { if (typeof showToast === 'function') showToast('\uD83D\uDED1 Positions cl\u00f4tur\u00e9es \u2014 le compte ne passe pas sous z\u00e9ro (frais, imp\u00f4t, dettes couverts)', 6000, 'warn'); } catch(e) {}
    try { if (typeof saveState === 'function') saveState(true); } catch(e) {}
  } catch(e) {}
}

// Controle appele par le battement (aucune minuterie supplementaire).
window._leverageMarginCheck = function _leverageMarginCheck() {
  try {
    // [GO NETTOYAGE · 19/10/2026] (ETAT n° 52, règle Rams du 18/10) plus seulement avec une dette du levier : dès qu'une position est ouverte, avec ou
    // sans levier — une position perdante sans levier peut aussi laisser des frais que le trading ne paie plus (n° 54). Avant : sortie immédiate sans dette.
    if (!S) return;
    // [GO LEVIER · 18/10/2026] rien à solder sans position ouverte : ce contrôle ferme des positions AVANT que le compte passe sous zéro. Une dette
    // sans position (index du levier) se rend au transfert vers la caisse ou à la baisse du levier. Avant : une dette restée sans position (et le
    // trading à 0) relançait une « clôture » vide — journal, toast et sauvegarde — à CHAQUE prix reçu (relecture adverse du 18/10).
    if (!((S.openPositions || []).length)) return;
    // anti-reentrance : la cloture ferme des positions, ce qui peut relancer
    // des mises a jour de prix — on ne veut pas la declencher deux fois.
    if (window._solvencyClosing) return;
    var sv = _leverageSolvency();
    if (!sv.ok) return;   // [GO NETTOYAGE · 19/10/2026] (n° 52) mesure qui a échoué (état abîmé) : on ne solde pas sur des zéros — le contrôle tourne désormais sans levier aussi
    // ★ LA DECISION APPARTIENT AU BOT (regle Rams 27/07) · plus aucun seuil
    // en pourcentage, plus aucun plafond choisi a sa place : tant que le compte
    // est solvable, c'est le bot qui juge s'il ferme ou s'il laisse courir,
    // avec ses propres signaux. Ce controle n'est plus un arbitre de strategie.
    //
    // Il ne subsiste qu'une LIMITE PHYSIQUE, celle que tu as posee toi-meme :
    // "le pire des cas c'est zero de solde, jamais -0". On n'intervient donc
    // qu'au point de rupture reel — quand ce qui reste apres remboursement de
    // la dette et paiement de ce qui n'est pas couvert par la reserve
    // anti-negatif tombe a zero. Ce n'est pas un choix de risque : c'est le
    // moment ou une seconde de plus creerait une dette impayable.
    var due       = sv.fees + sv.tax;
    var provision = Math.max(0, Number(S.antiNegReserve || 0));
    var uncovered = Math.max(0, due - provision);   // part que la reserve ne couvre pas
    var netReal   = sv.equity - sv.debt - uncovered;
    if (netReal <= 0) {
      window._solvencyClosing = true;
      try { _forceCloseAllForSolvency('solde \u00e0 z\u00e9ro atteint (net ' + netReal.toFixed(2) + ' $) \u2014 protection du compte'); }
      finally { window._solvencyClosing = false; }
    }
  } catch(e) {}
};

// [PORTEFEUILLE CANONIQUE · 23/08/2026, ordre Rams « plus jamais ce problème »]
// LA seule définition du portefeuille dans tout le système : caisse + trading +
// CAPITAL ENGAGÉ dans les positions ouvertes. Avant : six sites calculaient
// cash+trading en comptant l'argent des positions comme disparu → « P&L jour −33$ »
// fantôme à chaque ouverture. Toute évolution future passe par CETTE fonction.
// [S1 · 25/08/2026] Mon moteur funding du 23/08 est RETIRÉ : l'audit S1 a prouvé
// qu'un circuit complet préexistait (applyFundingFees 30s sur les positions +
// applyLeverageBorrowFees sur la dette, intérêts routés en réserve fiscale) — le
// mien aurait DOUBLE-prélevé la dette au premier emprunt. La règle de Rams (funding
// réaliste) est déjà servie par l'existant, mieux intégré.

function _computePortfolio(w) {
  const o = w || S;
  const eng = (o.openPositions || []).reduce((a, p) => a + (Number(p.stakeUsdt) || 0), 0);
  return (o.cashAccount || 0) + (o.tradingAccount || 0) + eng;
}
window._computePortfolio = _computePortfolio;
// [GO LEVIER · 18/10/2026] La dette versée en argent d'un portefeuille (o) : dette totale moins la part « exposition » des positions ouvertes (sans
// exceptPos). Retranchée par la solvabilité, le « net en poche » (07), le Bunker (07) et le mode vacances (06). PAS par le portefeuille canonique
// ci-dessus, qui compte encore l'argent emprunté : la décision le lit (plafond de mise 5 %, gardien de risque) — registre, porte TALENT d'abord.
function _levCashDebt(o, exceptPos) {
  const expo = (o.openPositions || []).reduce((a, p) => a + ((p && p !== exceptPos) ? Math.max(0, (Number(p.levBorrowed) || 0) - _posLevCash(p)) : 0), 0);
  return Math.max(0, (Number(o.leverageBorrowed) || 0) - expo);
}
window._levCashDebt = _levCashDebt;
// [GO NETTOYAGE · 19/10/2026] (ETAT n° 54) Les frais d'une fermeture que le trading n'a pas pu payer (il ne passe jamais sous zéro) : avant, la part
// manquante DISPARAISSAIT (argent créé). Elle est désormais gardée DUE dans le portefeuille du mode (w._feesDue, sauvegardé avec walletStore), dite au
// journal, comptée comme une dette par le contrôle de solvabilité (_leverageSolvency) et le « net en poche » (07), et reprise sur le trading à la
// fermeture suivante (recordFees). Elle n'arrive qu'après un saut de prix que le contrôle de solvabilité n'a pas pu devancer (coupure, tablette hors réseau).
function _feesDueOf(w) {
  const o = w || ((typeof _activeWallet === 'function') ? _activeWallet() : null);
  return o ? Math.max(0, Number(o._feesDue) || 0) : 0;
}
window._feesDueOf = _feesDueOf;
// [GO LEVIER 56 · 27/10/2026] L'ARGENT À TOI d'un portefeuille (w, sinon le mode à l'écran) : le portefeuille canonique moins la dette du levier versée en
// argent (_levCashDebt) et les frais restés dus (_feesDueOf). C'est la base du P&L jour / semaine / mois (09d1 _computePnlByPeriod, 10c, 09b2, 09j, 07) :
// avant, ces P&L lisaient le portefeuille canonique, qui compte l'argent emprunté — un emprunt du levier y était un GAIN, un remboursement une PERTE (AA du
// 27/10 : levier ×10, 6 282,96 $ empruntés, semaine « +5 694 $ », mois « +522 % »). Ici emprunter et rembourser ne changent rien ; les intérêts, les frais et
// les pertes, si. LA DÉCISION N'EN LIT RIEN : règle de Rams (27/10 « Mon argent plus l'emprunt ») — les mises du bot restent calculées sur le portefeuille
// canonique, argent emprunté compris (_computePortfolio, _tradingCapitalBase, gardien de risque, plafond 5 %, Rescue Bot et _startPortfolio inchangés).
// Pendant une fermeture (02 closePosition), la position qui ferme est encore dans la liste, sa mise déjà rendue et sa dette déjà remboursée : closePosition
// la nomme dans window._pnlSansPos le temps des alertes P&L, et elle est retirée des deux comptes (comme _computePortfolioSans).
// Portefeuille et dette sont lus EN MÊME TEMPS, en direct (relecture adverse du 27/10 : S.portfolio, mis en cache, avec la dette lue en direct, donnait
// « Perte session −1 062 $ » sur Telegram quand le bot montait le levier — 02 setLeverageByBot emprunte puis rend l'accueil sans recalculer S.portfolio).
// Les frais dus : ceux du portefeuille donné ; pour S (mode à l'écran, w absent ou S lui-même), ceux de _activeWallet() — _feesDue n'a pas d'accesseur.
function _pnlBasis(w) {
  const o = w || S;
  const sans = (typeof window !== 'undefined' && window._pnlSansPos && (o.openPositions || []).indexOf(window._pnlSansPos) >= 0) ? window._pnlSansPos : null;
  const pf = sans ? _computePortfolioSans(sans, o) : _computePortfolio(o);
  const debt = ((Number(o.leverageBorrowed) || 0) > 0) ? _levCashDebt(o, sans) : 0;
  const due = _feesDueOf((w && w !== S) ? w : null);
  return pf - debt - due;
}
window._pnlBasis = _pnlBasis;
// [PORTEFEUILLE JUSTE · 10/10/2026] Le même, SANS une position en cours de fermeture. closePosition rend la mise au trading, règle les frais, partage le gain,
// et ne retire la position de S.openPositions qu'à la toute fin (les juges ont besoin d'elle entre-temps) : pendant ce temps _computePortfolio() comptait sa
// mise DEUX fois — rendue au trading ET encore « engagée ». Ce portefeuille gonflé d'une mise était écrit dans S.portfolio, poussé sur la courbe, lu par les
// alertes (« 🎯 Objectif session atteint ! +$50 » pour un trade à −0,7 %, sonde du 10/10 : 4 fermetures sur 4) et laissé tel quel dans le portefeuille d'un mode
// qui n'est pas à l'écran (AA au backup du 10/10 15:38 : 1 113,19 $ écrits pour 1 062,40 $ réels). La position est reconnue par IDENTITÉ (l'objet lui-même).
function _computePortfolioSans(pos, w) {
  const o = w || S;
  const eng = (o.openPositions || []).reduce((a, p) => a + (p === pos ? 0 : (Number(p && p.stakeUsdt) || 0)), 0);
  return (o.cashAccount || 0) + (o.tradingAccount || 0) + eng;
}
window._computePortfolioSans = _computePortfolioSans;

function _tradingCapitalBase() {
  try {
    var eng = (S.openPositions || []).reduce(function(a, p){ return a + (Number(p.stakeUsdt) || 0); }, 0);
    var base = (S.cashAccount || 0) + (S.tradingAccount || 0) + eng - (S.leverageBorrowed || 0);   // [23/08 · règle Rams] la CAISSE compte dans le capital : MAX levier = (caisse+trading+trades en cours)×10
    return Math.max(0, base);
  } catch(e) { return Math.max(0, S.tradingAccount || 0); }
}
// [REGLES REEL v2 · edictees par Rams 05/07/2026] fermetures de PROTECTION (stop/TP/perte excessive) PERMISES en Reel, en MANU comme en AUTO — le bot surveille et stoppe si necessaire
// [FIX] injection = NEUTRE pour le P&L : les bases session/jour montent du montant injecte (avant : l'injection etait comptee comme un benefice au boot suivant — cumul EV +32.50 = l'injection de 30 EUR) · 05/07/2026
// [SEPARATION COMPLETE 3 MODES · 02/07/2026] openPositions + pnlHistory + pnl24h + pnlPeriod + etat bunker PAR MODE (accesseurs) · garde fermeture auto en 'real' · migration one-shot (dette orpheline purgee) · purge copies mortes du wallet
// [FIX] transfert MAX (100%) : vide la caisse au centime pres + nettoyage residu (avant : Math.floor laissait la partie <1$) · 01/07/2026
// [ETAPE 5 · SEPARATION 3 MODES] journal de bord (dreamJournal) PAR MODE + reset auto · 01/07/2026
// [ETAPE 4 · SEPARATION 3 MODES] pairStates + fees PAR MODE (trades/P&L/frais separes, reset auto) · 01/07/2026
// [ETAPE 2 · SEPARATION 3 MODES] aiguillage argent par accesseurs (mode actif) · 01/07/2026
// [ETAPE 1 · SEPARATION 3 MODES] walletStore additif dormant · 01/07/2026
// ════════════════════════════════════════════════════════════
// ── 07/06/2026 : nettoyage — logs [DIAGNOSTIC closePosition] + _scheduleBgRetry (morte) retirés.
// AURA8 — module consolidé 02/10
// Contient : state-init, v7-12-livraison-3-calcul-des-indicateurs-a, v7-12-livraison-8-mode-reel-utilitaires, moteur-de-frais-taxes, open-positions-render
// ════════════════════════════════════════════════════════════
// ============================================================
// STATE — MULTI-PAIR
// ============================================================
const PAIRS = {
  'BTC/USDT': { sym:'BTC',  color:'#f7931a', startPrice:84000,  vol:500,    minP:54000,  maxP:130000, dec:0 },
  'ETH/USDT': { sym:'ETH',  color:'#627eea', startPrice:1600,   vol:25,     minP:900,    maxP:5000,   dec:0 },
  'XRP/USDT': { sym:'XRP',  color:'#00aae4', startPrice:0.575,  vol:0.010,  minP:0.20,   maxP:2.00,   dec:4 },
  'SOL/USDT': { sym:'SOL',  color:'#9945ff', startPrice:130.0,  vol:2.5,    minP:50,     maxP:400,    dec:2 },
  // v7.12 · Priorité 2 — 4 nouvelles paires ajoutées
  'DOGE/USDT':{ sym:'DOGE', color:'#c3a634', startPrice:0.15,   vol:0.004,  minP:0.03,   maxP:0.50,   dec:4 },
  'ADA/USDT': { sym:'ADA',  color:'#0033ad', startPrice:0.45,   vol:0.012,  minP:0.15,   maxP:1.50,   dec:4 },
  'AVAX/USDT':{ sym:'AVAX', color:'#e84142', startPrice:22.0,   vol:0.7,    minP:8,      maxP:80,     dec:2 },
  'LINK/USDT':{ sym:'LINK', color:'#2a5ada', startPrice:14.0,   vol:0.45,   minP:5,      maxP:40,     dec:2 },
};

function genCandlesFor(p0, vol, n) {
  let p=p0; const out=[];
  for(let i=0;i<n;i++){
    const o=p, ch=(Math.random()-.48)*vol;
    const h=o+Math.abs(ch)+Math.random()*vol*.4;
    const l=o-Math.abs(ch)-Math.random()*vol*.4;
    const c=o+ch;
    out.push({o,h,l,c}); p=c;
  }
  return out;
}

function makePairState(cfg) {
  const candles = genCandlesFor(cfg.startPrice, cfg.vol, 50);
  // v6.5: clamp initial price to startPrice ±10% to avoid stale chart display
  const initPrice = Math.max(cfg.startPrice * 0.90, Math.min(cfg.startPrice * 1.10, candles[candles.length-1].c));
  return {
    price:        initPrice,
    candles,
    // [AUDIT VÉRITÉ · 09/08/2026] pnl24h démarrait sur un nombre inventé (écrasé plus
    // tard par CoinGecko) → 0 jusqu'à la vraie donnée. qYes/qNo démarraient à
    // 100+aléa(60) chacun : le penchant LMSR initial de chaque paire (qui nourrit les
    // DÉCISIONS via lmsrP) était tiré au sort, jusqu'à ±23% de biais directionnel de
    // naissance. Seed symétrique 130/130 : même liquidité, penchant neutre — le biais
    // se GAGNE par l'apprentissage. Paires existantes intactes (création uniquement).
    pnl24h:       0,
    qYes:         130,
    qNo:          130,
    trades:       [], totalTrades:0, winTrades:0,
    totalPnlPct:  0,  totalPnlUsd: 0,
    bestTrade:    null, worstTrade: null,
    capital:      10000,
    stake:        10,  // v6.9: mise min $10   userStake: false,
    pairLeverage: 1,
    threshold:    0.65,
    cycleMax:     30,  cycleTimer: 30,
    userCycleSet: false,
    holdStartTs:  0,
    lastAction:   'hold',
    userStake:    false,
  };
}

const S = {
  cycle:42, cycleTimer:30, cycleMax:30,
  portfolio:0, pnl24h:0,    // v7.4 · défaut 0 USDT · l'utilisateur choisit le montant à injecter
  cashAccount:    0,        // v7.4 · défaut 0 (était 50) · injection manuelle via modal Fiat
  tradingAccount: 0,        // v7.4 · défaut 0 (était 50) · transfert depuis caisse après injection
  leverage:       0,        // v7.2 Phase 14b: 0 = levier désactivé par défaut (modifiable 0→×10)

  // ── v7.5 · PORTEFEUILLE AFFICHÉ (EUR) ────────────────────
  // Formule: portfolioTotal = (cashAccount + tradingAccount + fiscalReserveAccount) × usdEurRate
  // Exclu: leverageBorrowed (dette, pas actif)
  portfolioTotal:   0,      // calculé par computePortfolioTotal()
  usdEurRate:       0.92,   // cours USD→EUR live, fallback 0.92 si fetch KO
  _usdEurLastFetch: 0,      // timestamp du dernier fetch réussi

  // ── v7.1 PHASE 9 · TAUX FIAT LIVE (multi-devises) ────────
  // Rempli par fetchFiatRates() depuis open.er-api.com (même endpoint que usdEurRate).
  // Clés = code ISO 3 lettres. Valeur = taux 1 USD → X devise.
  fiatRates: { EUR: 0.92, GBP: 0.79, CHF: 0.88, CAD: 1.36, AUD: 1.52, JPY: 152.0, CNY: 7.25 },
  fiatConvFeePct: 0.002,    // frais conversion réels moyens (0.2% ~ Kraken/Binance fiat on-ramp)

  // ── v7.1 PHASE 1 · COMPTE RÉSERVE FISCALE ────────────────
  // (séparé de feeReserveAccount — alimenté en Phase 2 par les transferts trading→caisse)
  fiscalReserveAccount: 0,  // cumul des taxes prélevées (USDT)
  fiscalReserveLog:    [],  // historique des dépôts {amount, source, ts}
  cashLog:             [],  // historique mouvements caisse {amount, source, ts, time}

  // ── RÉSERVE ANTI-NÉGATIF (livraison trading · juin 2026) ──
  // Coût garanti d'aller-retour mis de côté à l'ouverture de chaque trade
  // (frais entrée+sortie+slippage+intérêts levier estimés). Puisée à la clôture.
  // Garantit que le compte ne devient jamais négatif, même perte + coupure navigateur.
  antiNegReserve:    0,     // montant actuellement réservé (USDT)
  antiNegReserveLog: [],    // historique {amount, source, pair, ts}
  // Suivi fiscal annuel pour appliquer la franchise (compensation gains/pertes nets)
  fiscalYear: { year: 0, netRealisedEur: 0 },

  // ── v7.1 PHASE 8 · FONDS PROPRES RÉELS INJECTÉS ──────────
  // Spec v7.4: défaut = 0 USDT. L'utilisateur choisit le montant via le modal Fiat→USDT.
  // Les sommes venant de conversion Fiat→Crypto sont exonérées d'impôt (traçage distinct).
  ownFundsInjected: 0,      // v7.4 · cumul USDT d'origine Fiat exonéré (0 au 1er lancement)
  ownFundsLog:      [],     // historique des injections {amount, fiatType, fiatAmount, rate, fee, ts}

  // ── COMPTE LEVIER (Réserve d'emprunt) ────────────────────
  leverageReserve:  0,      // sera calculé = tradingAccount × 10 au démarrage
  leverageMaxMult:  10,     // maximum 10× le compte trading
  leverageBorrowRate: 0,    // v7.1 P1: défaut 0% (était 0.0008) · modifiable manuel/auto
  leverageBorrowed: 0,      // montant actuellement emprunté (actif)
  leverageTotalFees:0,      // cumul des frais d'emprunt payés

  // ── v7.2 PHASE 14c · EMPRUNT AUTOMATIQUE (confirmed A=OUI) ──
  // Snapshot du solde trading AVANT activation du levier (pour calcul emprunt × index)
  // et montant emprunté automatiquement (séparé de leverageBorrowed si besoin de tracking fin)
  _autoLevBase:      0,     // solde trading au moment d'activer le levier (index passe de 0 à ≥1)
  _autoLevBorrowed:  0,     // montant emprunté automatiquement via l'index (sous-ensemble de leverageBorrowed)

  // ── v7.2 PHASE 16a · MARGIN-CALL ─────────────────────────
  _marginCallFired: false,  // verrou 1-shot (se déverrouille quand ratio remonte ≥ warn)

  // ── v7.2 PHASE 18 · MONITORING PERF ──────────────────────
  perf: { tickDurations: [], avgMs: 0, maxMs: 0, samples: 0, lastMs: 0 },

  totalTrades:0, winTrades:0,
  botAutoMode: false,
  toastVerbose: false,  // v7.0: silent mode ON par défaut
  // 🤖 true = bot gère tout (AUTO) / false = manuel (MAN)
  pnlHistory:[], b:100,
  chainLog:[], eventLog:[], eventStats:{},   // [JOURNAL DES ÉVÉNEMENTS · 20/09/2026] journal filtré + compteurs par jour
  evoLog:[], alerts:[],
  learningHistory: [],
  agentLessons: [],       // v7.3 OPT · mémoire inter-agents — leçons collectives des trades significatifs
  // v7.12 LIVRAISON 4 · MODE TRADING (sim/real)
  tradingMode: 'sim',           // 'sim' | 'real'
  realTimeframe: '15m',         // intervalle décisions bot en mode real
  realActivePairs: {},          // { 'BTC/USDT': true, ... }  paires actives en mode real
  agentLessonsReal: [],         // mémoire d'apprentissage SÉPARÉE en mode real
  realPairCycle: {},            // { 'BTC/USDT': lastTsClosed }  pour détecter nouvelles bougies — [HORLOGE PAR MODE · 01/10/2026] devient un accesseur PAR MODE (_WALLET_ACCESSOR_FIELDS, plus bas) : cette valeur de départ est remplacée par celle du portefeuille du mode
  realKillSwitch: {},           // { 'BTC/USDT': { paused:false, lossStreak:0, reason:'' } }
  realModeStartedAt: 0,         // timestamp d'activation du mode real
  // v7.12 LIVRAISON 6 · STATS PAR PAIRE EN MODE REAL
  // Format: { 'BTC/USDT': { wins, losses, pnlNet, trades, lastTrades:[+1,-1,...], lastUpdate:ts } }
  realStatsByPair: {},
  // v7.12 LIVRAISON 6 · SAFETY · snapshot pris automatiquement avant chaque activation
  // du mode réel. Permet de rollback en 1 clic si quelque chose tourne mal.
  preRealSnapshot: null,        // { snap:{...}, takenAt: timestamp, mode: 'auto-pre-real' }

  // ── SEPARATION DES 3 MODES · FONDATION (etape 1 · additif, dormant) ──────
  // Chaque mode — AA='sim', EV='paperReal', RE='real' — recoit un portefeuille
  // financier COMPLET et independant (caisse, trading, reserve fiscale propre,
  // fonds injectes, levier, portefeuille, _startPortfolio, stats par paire,
  // W/L, historique P&L jour/semaine/mois, logs, kill-switch, paires actives,
  // timeframe, pertes consecutives, play/pause). Tout a ZERO. Cree/complete par
  // _ensureWalletStore() au chargement. DORMANT en etape 1 : les comptes plats
  // ci-dessus pilotent encore l'app a l'identique ; l'aiguillage argent = etape 2.
  // Le cerveau (agents, lecons, memoire) et cycle/generations restent PARTAGES.
  walletStore: null,          // { sim:{...}, paperReal:{...}, real:{...} } — cree au load

  // Utilise vraies bougies Binance MAIS avec règles de sécurité strictes
  agentLessonsPaperReal: [],    // mémoire séparée pour ce mode
  paperRealStats: {},           // { 'BTC/USDT': { wins, losses, pnlNet, trades, lastTrades:[] } }
  paperRealActivePairs: {},     // paires actives en mode Réel
  paperRealTimeframe: '15m',    // intervalle décisions
  paperRealStartedAt: 0,        // timestamp d'activation
  paperRealKillSwitch: {},      // pauses individuelles par paire
  paperRealLastClose: {},       // { 'BTC/USDT': ts_last_close } pour la règle pause 30min
  paperRealConsecLosses: 0,     // pertes consécutives toutes paires confondues
  paperRealGlobalPauseUntil: 0, // pause globale 2h après 3 pertes consécutives
  paperRealConfig: {            // règles modifiables (défaut conservateur)
    maxConcurrentPos: 3,        // [ÉTAGE 1 · 09/08/2026, décision Rams] 3 positions simultanées
                                // ⚠ ce DÉFAUT ne s'applique qu'aux états neufs : la config est
                                // persistée dans le snapshot — la migration _etage1Migration
                                // (ci-dessous) convertit les états existants restés à 1.
                                // en AA/EV (paires différentes, garde anti-corrélation + cumul 65%
                                // actives). RE reste verrouillé à 1 EN DUR au point d'application
                                // (10g) tant que l'étage 1 n'a pas fait ses preuves sur backup.
    stopLossPct: 3.0,           // arrêt de perte fallback à -3% (si ATR pas calculable)
    takeProfitPct: 2.0,         // prise bénéfice fallback à +2%
    cooldownMs: 30 * 60 * 1000, // 30 min pause de référence (auto-ajustée)
    maxConsecLosses: 3,         // 3 pertes consécutives de référence (auto-ajustée)
    globalPauseMs: 2 * 60 * 60 * 1000, // 2h de pause globale
    maxStakePct: 5.0,           // 5% du capital max par trade (référence)
    maxRecentMovePct: 3.0,      // refuser si bougie a bougé > 3%
    slAtrMultiplier: 2.0,       // v7.12 LIVRAISON 16 · SL = 2 × ATR (standard pro)
    // v7.12 LIVRAISON 17 · PHASE 1 · Auto-réglage des paramètres
    tpAtrMultiplier: 1.5,       // 1.3 · TP = 1.5 × ATR (ratio risk/reward 0.75)
    bonusMultiplierMax: 1.5,    // 1.4 · Bonus max sur paires gagnantes (jusqu'à 1.5×)
    adaptiveCooldown: true,     // 1.2 · Cooldown ajusté selon volatilité globale
    adaptiveStopLosses: true,   // 1.1 · Seuil pertes consécutives ajusté selon WR
    // v8.0 PHASE 3 · Apprentissage actif
    contextRefusalEnabled: true,    // 2.3 · Refuser les contextes <30% WR
    contextRefusalMinTrades: 20,    // Minimum de trades pour qu'un contexte soit "jugé"
    contextRefusalMaxWR: 0.30,      // WR max pour qu'un contexte soit refusé
    agentVotingAdaptive: true,      // 2.2 · Pondération adaptative des agents
    agentVoteBoostMax: 1.6,         // Boost max sur agents excellents
    agentVoteReduceMin: 0.4,        // Réduction min sur agents médiocres
    // v8.0 PHASE 4a · A/B testing automatique
    abTestingEnabled: true,         // 3.1 · Active le test A/B en parallèle
    abTestingTradesPerArm: 50,      // Nombre de trades par variante avant verdict
    abTestingMutationStrength: 0.3, // Amplitude de mutation lors d'une nouvelle variante (±30%)
    // v8.0 PHASE 4b · Mémoire transférable entre modes
    transferLearningEnabled: true,  // 3.3 · Active le transfert de mémoire entre modes
    transferWeightSim: 0.3,
    transferWeightPaperReal: 0.7,   // Poids de la mémoire Réel (réelle mais sans risque)
    transferWeightReal: 1.0,        // Poids de la mémoire réelle (référence absolue)
    // v8.0 PHASE 5 · Intelligence prédictive
    volatilityForecastEnabled: true,    // 4.1 · Prédiction de volatilité (GARCH simplifié)
    volatilityForecastBlockSpike: true, // Bloque ouverture si pic de volatilité prévu
    volatilitySpikeMultiplier: 1.8,     // Si volatilité prévue > 1.8 × moyenne → blocage
    reversalDetectionEnabled: true,     // 4.2 · Détection retournements
    reversalRsiDivergenceThreshold: 8,  // Écart RSI vs prix pour détecter divergence
    reversalEarlyCloseProfit: 0.5,      // Fermeture préventive si déjà en profit > 0.5%
    // v8.0 PHASE 6a · Corrélation entre paires
    correlationLimitEnabled: true,      // 5.1 · Active la limite de positions corrélées
    correlationThreshold: 0.7,          // Au-delà → considéré comme "fortement corrélé"
    correlationDecimateFactor: 0.5,     // Si corrélé, mise réduite à 50% (au lieu de bloquer)
    // v8.0 PHASE 6b · Allocation dynamique + Hedging
    sharpeAllocationEnabled: true,      // 5.2 · Allocation pondérée par Sharpe par paire
    sharpeAllocationMaxBoost: 1.5,      // Boost max sur paires excellentes
    sharpeAllocationMinReduce: 0.4,     // Réduction min sur paires médiocres
    hedgingEnabled: false,              // 5.3 · Hedging défensif (DÉSACTIVÉ par défaut, opt-in)
    hedgingTriggerBearStreak: 3,        // 3 régimes BEAR consécutifs → trigger
    hedgingMaxAllocPct: 2.0             // Max 2% du capital sur le hedge (petit)
  },
  // v8.0 LIVRAISON 25 · RECALIBRAGE P&L PAR PÉRIODE
  // Le P&L de session se réinitialise tous les jours à minuit pour éviter
  // les chiffres absurdes cumulés sur de longues sessions.
  pnlPeriod: {
    todayStartPortfolio: null,    // valeur au début de la journée (00:00 locale)
    todayDate: null,              // 'YYYY-MM-DD' courant
    weekStartPortfolio: null,     // valeur au début de la semaine
    weekStart: null,              // 'YYYY-WW' courant
    monthStartPortfolio: null,    // valeur au début du mois
    monthStart: null,             // 'YYYY-MM' courant
    history: []                   // [{ date: 'YYYY-MM-DD', start, end, pnlPct, pnlUsd }]
  },

  // v8.0 PHASE 4a · A/B TESTING AUTOMATIQUE
  // Le bot teste 2 variantes de paramètres en parallèle.
  // Chaque trade est étiqueté 'A' ou 'B' (alterné).
  // Au bout de N trades par variante, comparaison + sélection.
  abTesting: {
    armA: {
      params: { slAtrMult: 2.0, tpAtrMult: 1.5, stakeFactor: 1.0 },  // référence
      trades: 0, wins: 0, losses: 0, pnl: 0,
      label: 'A (référence)'
    },
    armB: {
      params: { slAtrMult: 2.5, tpAtrMult: 1.8, stakeFactor: 1.0 },  // mutation
      trades: 0, wins: 0, losses: 0, pnl: 0,
      label: 'B (challenger)'
    },
    nextAssign: 'A',          // alternance simple
    generation: 0,             // nb de cycles complétés
    history: [],               // log des verdicts passés
    lastVerdict: null          // { winner, loser, params, ts }
  },

  // v8.0 PHASE 2 · MÉMOIRE DES CONTEXTES DE TRADES
  // Pour chaque trade fermé en mode Réel, stocke un snapshot complet :
  // - Conditions de marché à l'ouverture
  // - Indicateurs techniques au moment de l'entrée
  // - Régime, heure, paire, agents votants
  // - Résultat (gain/perte) — enrichi à la fermeture
  // Limite : 500 entrées (FIFO), suffisant pour identifier des patterns
  tradeContextMemory: [],

  // v7.12 LIVRAISON 17 · MÉMOIRE DES PARAMÈTRES AUTO-AJUSTÉS (pour panneau diagnostic)
  adaptiveState: {
    lastTpUsed: null,           // dernier TP calculé (pour traçabilité)
    lastSlUsed: null,           // dernier SL calculé
    lastCooldownMs: null,       // dernier cooldown effectif
    lastConsecLossThresh: null, // dernier seuil pertes consécutives
    lastEffectiveWR: null,      // WR effectif observé
    lastMarketVolatility: null, // volatilité globale observée
    lastBonusMultipliers: {},   // { 'BTC/USDT': 1.2, ... }
    // v8.0 PHASE 3
    lastContextRefusalCount: 0,    // nb de refus de contexte récents
    lastContextRefusalReason: null, // dernier refus + raison
    lastAgentBoosts: {},           // { 'agent_name': 1.4, ... }
    // v8.0 PHASE 4b
    lastTransferLearning: null,    // info dernier transfert
    lastEvolutionGen: 0,           // dernière génération d'agent observée
    // v8.0 PHASE 5
    lastVolForecast: null,         // { pair, currentVol, forecastVol, ratio, blocked }
    lastReversalDetection: null,   // { pair, type, score, action }
    volForecastBlocks: 0,          // nb de blocages préventifs
    reversalEarlyCloses: 0,        // nb de fermetures préventives
    // v8.0 PHASE 6a
    correlationMatrix: {},         // { 'BTC|ETH': 0.85, ... } cache corrélations
    correlationMatrixTs: 0,        // timestamp dernier calcul (cache 5 min)
    correlationLimitActions: 0,    // nb de mises réduites pour cause de corrélation
    lastCorrelationDecision: null, // { pair, correlatedWith, value, action }
    // v8.0 PHASE 6b
    sharpeByPair: {},              // { 'BTC/USDT': 0.85, ... } Sharpe par paire
    sharpeAllocations: {},         // { 'BTC/USDT': 1.3, ... } multiplicateurs alloc
    sharpeAllocTs: 0,              // timestamp dernier calcul
    hedgeActive: false,            // hedge ouvert actuellement ?
    hedgeOpenedAt: 0,              // timestamp ouverture
    hedgePositionId: null,         // ID de la position hedge
    bearStreak: 0,                 // compteur de régimes BEAR consécutifs
    lastHedgeAction: null          // dernière action de hedging
  },
  preRealSnapshotPaperReal: null, // snapshot avant activation Réel
  currentPage:0, tf:'5m',
  activePair:'BTC/USDT',
  pairStates:{},
  openPositions:[],
  proposals:[],   // [RESTAURÉ 05/08] propositions « position » retirées : le bot agit en autonome

  // ── AGENT MEMORY & METAPHORS ─────────────────────────────
  globalMemoryPool: [],   // Shared cross-agent knowledge base (metaphors)

  // ── DREAM SEQUENCES ──────────────────────────────────────
  dreams: [],             // Log of completed dream cycles
  dreamActive: false,     // Is a dream currently running?
  dreamProgress: 0,       // 0-100%
  currentDream: null,     // Active dream scenario object
  _holdConsecutive: {},   // Per-pair hold counters for dream trigger

  // ── VERSION AUTO-INCREMENT ───────────────────────────────
  vMajor: 8, vMinor: 92,

  // ── MODE AUTO / MANUEL ───────────────────────────────────
  mode: 'auto',   // 'auto' | 'manual'

  // ── DYNAMIC PAIR CANDIDATES ──────────────────────────────
  pairCandidates: [
    { sym:'DOGE', name:'Dogecoin',     color:'#c3a634', startPrice:0.165,  vol:0.004, minP:0.05,  maxP:0.80,  dec:4, emoji:'🐕', corr:'LOW',   rationale:'Capitalisation top-10, corrélation BTC ~0.72, fort signal sentiment communautaire. Diversifie l\'exposition meme-coin.' },
    { sym:'AVAX', name:'Avalanche',    color:'#e84142', startPrice:28.5,   vol:0.9,   minP:10,    maxP:120,   dec:2, emoji:'🔺', corr:'MED',   rationale:'Écosystème DeFi croissant, corrélation ETH ~0.81. Agent On-Chain détecte activité smart-contract en hausse.' },
    { sym:'LINK', name:'Chainlink',    color:'#375bd2', startPrice:14.2,   vol:0.4,   minP:5,     maxP:50,    dec:2, emoji:'⛓', corr:'LOW',   rationale:'Infrastructure oracle critique, décorrélé des majeurs. Signal fondamental très fort — adoption institutionnelle.' },
    { sym:'ADA',  name:'Cardano',      color:'#0033ad', startPrice:0.44,   vol:0.012, minP:0.15,  maxP:2.5,   dec:4, emoji:'🔵', corr:'MED',   rationale:'Volume trading élevé, forte activité on-chain. Complète l\'exposition smart-contract sans doublon ETH.' },
    { sym:'BNB',  name:'BNB Chain',    color:'#f3ba2f', startPrice:580,    vol:12,    minP:200,   maxP:1200,  dec:0, emoji:'🟡', corr:'HIGH',  rationale:'Liquidité maximale exchange natif, frais réduits. Corrélation BTC utilisable comme couverture implicite.' },
    { sym:'DOT',  name:'Polkadot',     color:'#e6007a', startPrice:6.8,    vol:0.25,  minP:3,     maxP:30,    dec:2, emoji:'🔴', corr:'LOW',   rationale:'Interopérabilité parachain — exposition future Web3 orthogonale aux assets actuels du portefeuille.' },
  ],
  activePairProposal: null,  // Current proposed pair sym

  // ── FRAIS & TAXES ────────────────────────────────────────────
  feeConfig: {
    // Taux Binance spot VIP 0, verifies le 28/07/2026 : 0,10 % PAR COTE,
    // maker comme taker (le spot n'a pas d'ecart maker/taker au palier 0).
    // Le rabais BNB (0,075 %) exige de detenir du BNB : on ne le presuppose pas.
    // Aucun palier VIP n'est atteignable au capital actuel.
    makerRate:   0.001,    // 0,10 % maker
    takerRate:   0.001,    // 0,10 % taker
    fundingRate: 0.00005,  // taux de financement, interprete PAR 8h (comme un perp reel)
    slippage:    0.0003,   // 0,03 % de slippage PAR COTE (paires majeures liquides)
  },
  taxConfig: {
    region:     'BE',     // Belgique par défaut
    // ── Table fiscale crypto · révisée juin 2026 (sources publiques) ──
    // rateNormal  : taux gestion normale du patrimoine privé
    // rateSpec    : taux régime spéculatif / gestion anormale (levier, haute fréquence)
    // franchise   : exonération annuelle en EUR sur plus-values nettes (0 = aucune)
    // longTermMonths : durée de détention au-delà de laquelle le gain est exonéré (0 = sans effet)
    // inclusion   : part du gain incluse dans la base imposable
    // rate / inclusion restent exposés (compat lecteurs existants) = régime applicable courant
    lastReviewed: '2026-10',   // [GO FISCAL · 07/10/2026] BE relue : loi 03/04/2026, circulaire 2026/C/74 — le calcul légal vit dans js/16-fiscal.js
    regions: {
      BE: { label:'🇧🇪 Belgique',    rate:0.10, inclusion:1.0, rateNormal:0.10, rateSpec:0.33, franchise:10000, longTermMonths:0, method:'Normal 10% / Spéc. 33%', note:'Loi du 03/04/2026 (plus-values depuis le 01/01/2026, crypto comprises) : gestion normale 10% au-delà de 10 000 €/an (+ report de la part non utilisée, ≤ 1 000 €/an) ; spéculatif (CIR art. 90 1°) 33% + additionnels communaux, sans exonération. AURA : MANU LONG sans levier = normal ; AUTO, SHORT ou levier = spéculatif (registre js/16-fiscal.js).' },
      FR: { label:'🇫🇷 France',      rate:0.314, inclusion:1.0, rateNormal:0.314, rateSpec:0.314, franchise:0, longTermMonths:0, method:'PFU ~31.4%', note:'PFU 30% + charges sociales ≈ 31.4% effectif (2026) sur gains nets. Traders pro : barème progressif.' },
      US: { label:'🇺🇸 États-Unis',  rate:0.20, inclusion:1.0, rateNormal:0.20, rateSpec:0.37, franchise:0, longTermMonths:12, method:'CGT 20% LT / 37% CT', note:'Long terme (>12 mois) ~20%, court terme jusqu’à 37%. Combiné fédéral+État peut dépasser 50%.' },
      CA: { label:'🇨🇦 Canada',      rate:0.53, inclusion:1.0, rateNormal:0.267, rateSpec:0.53, franchise:0, longTermMonths:0, method:'Capital 50% incl. / Business ~53%', note:'Trading occasionnel : 50% du gain imposable (~26.7%). Trading actif = revenu d’entreprise, jusqu’à ~53%.' },
      DE: { label:'🇩🇪 Allemagne',   rate:0.26, inclusion:1.0, rateNormal:0.26, rateSpec:0.26, franchise:1000, longTermMonths:12, method:'0% si >1 an', note:'Exonéré si détention >12 mois. Sinon imposé au taux personnel (~26% avec surtaxe). Franchise ~1000€.' },
      PT: { label:'🇵🇹 Portugal',    rate:0.28, inclusion:1.0, rateNormal:0.28, rateSpec:0.28, franchise:0, longTermMonths:12, method:'28% si <1 an, 0% si >1 an', note:'28% sur plus-values détenues <1 an ; exonéré au-delà d’1 an.' },
      IT: { label:'🇮🇹 Italie',      rate:0.33, inclusion:1.0, rateNormal:0.33, rateSpec:0.33, franchise:0, longTermMonths:0, method:'Substitut 33%', note:'Taxe substitutive 33% (budget 2026). Stablecoins EUR : 26%.' },
      CH: { label:'🇨🇭 Suisse',      rate:0.00, inclusion:0.0, rateNormal:0.00, rateSpec:0.20, franchise:0, longTermMonths:0, method:'Exonéré privé', note:'Plus-values exonérées pour investisseur privé. Trader professionnel : imposé comme revenu.' },
      SG: { label:'🇸🇬 Singapour',   rate:0.00, inclusion:0.0, rateNormal:0.00, rateSpec:0.00, franchise:0, longTermMonths:0, method:'Exonéré', note:'Pas d’impôt sur plus-values crypto pour les particuliers.' },
      EU: { label:'🇪🇺 Europe (moy)', rate:0.18, inclusion:1.0, rateNormal:0.18, rateSpec:0.18, franchise:0, longTermMonths:0, method:'Variable ~18%', note:'Taux moyen orientatif ~18% (moyenne UE plus-values), varie fortement par pays.' },
    }
  },
  fees: {
    // ── Totaux globaux ──
    totalTradingFees: 0,    // frais exchange accumulés ($)
    totalFunding:     0,    // frais de financement ($)
    totalSlippage:    0,    // slippage estimé ($)
    totalGross:       0,    // total frais bruts ($)
    totalTaxProvision:0,    // provision fiscale totale ($)
    totalPnlGross:    0,    // P&L brut avant frais/taxes ($)
    totalPnlNet:      0,    // P&L net après frais+taxes ($)
    tradeCount:       0,    // nombre de trades avec frais
    // ── Compte séparé provisions ──
    feeReserveAccount: 0,   // MONTANT MIS EN RÉSERVE (frais + taxes, compte séparé)
    feeLog:           [],   // max 50 entrées détaillées
    // ── Par paire ──
    byPair: {}              // {pair: {tradingFees, funding, slippage, gross, tax, pnlGross, pnlNet, trades, netPct}}
  },
  agents:[
    // ── Agents d'Analyse Fondamentale ──────────────────────────────────────
    { id:'macro_v1',     name:'Macro-Économie',     emoji:'📊', type:'Indices·Marché', source:'F&G·CoinGecko',    score:-0.30, conf:0.70, fitness:878,  color:'var(--ice)',   // [CONTEXTE 1 H / 4 H · 26/09/2026] étiquette vraie (lisait déjà Fear & Greed + cap 24 h depuis 20260926b)
      role:'fundamental', domain:'macro',      errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    { id:'fundamental_v1',name:'Positionnement',    emoji:'💹', type:'Futures·Levier', source:'Binance Futures',  score:0.25,  conf:0.65, fitness:620,  color:'var(--up)',   // [POSITIONNEMENT · 26/09/2026] ex « EPS·P/E·EV » (finance d'entreprise, jamais alimenté)
      role:'fundamental', domain:'positioning',  errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    { id:'nlp_v1',       name:'Sentiment NLP',      emoji:'🧠', type:'NLP·BERT-fin',   source:'News/Earnings',    score:0.40,  conf:0.72, fitness:730,  color:'var(--pur)',
      role:'fundamental', domain:'nlp',        errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    // ── Agents d'Analyse de Marché ──────────────────────────────────────────
    { id:'sentiment_v2', name:'Sentiment Social',   emoji:'💬', type:'NLP·BERT',       source:'Twitter/Reddit',   score:0.65,  conf:0.82, fitness:1200, color:'var(--up)',
      role:'sentiment',   domain:'social',     errors:0, corrections:0, streak:2, lastPnl:0.65, memory:[] },
    { id:'volume_v1',    name:'Volume·Flux',        emoji:'📦', type:'Stat·OBV',       source:'Binance/OB',       score:0.15,  conf:0.68, fitness:540,  color:'var(--gold)',
      role:'technical',   domain:'volume',     errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    { id:'volatility_v1',name:'Volatilité·ATR',     emoji:'📐', type:'Stat·GARCH',     source:'Price/Options',    score:-0.10, conf:0.75, fitness:660,  color:'var(--gold)',
      role:'technical',   domain:'risk',       errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    { id:'corr_v1',      name:'Corrélation·Cross',  emoji:'🔗', type:'Stat·PCA',       source:'Multi-Asset',      score:0.30,  conf:0.63, fitness:480,  color:'var(--ice)',
      role:'technical',   domain:'correlation',errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    // ── Agents de Contexte Global ───────────────────────────────────────────
    { id:'geopolitic_v1',name:'Contexte 1h·4h',    emoji:'🔭', type:'Multi·Horizon',  source:'Binance 1h·4h',    score:0.20,  conf:0.65, fitness:572,  color:'var(--pur)',   // [CONTEXTE 1 H / 4 H · 26/09/2026] ex « Géopolitique » (LLM·GPT-4 / GDELT : lisait la volatilité 15 min)
      role:'context',     domain:'contexte',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    { id:'onchain_v1',   name:'On-Chain Analytics', emoji:'⛓️', type:'Graph·Anomaly',  source:'Etherscan/Glassn', score:0.10,  conf:0.78, fitness:810,  color:'var(--ice)',
      role:'context',     domain:'onchain',    errors:0, corrections:0, streak:1, lastPnl:0, memory:[] },
    { id:'security_v1',  name:'Sécurité·Risque',   emoji:'🔒', type:'Anomaly·Forta',  source:'Forta/CertiK',     score:0.05,  conf:0.60, fitness:400,  color:'var(--gold)',
      role:'context',     domain:'security',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[] },
    // ── Bots d'Exécution Spécialisés ────────────────────────────────────────
    { id:'exec_bot_v1',  name:'Bot Exécution',      emoji:'⚡', type:'TWAP·VWAP',      source:'Exchange·CCXT',    score:0.00,  conf:0.95, fitness:950,  color:'var(--up)',
      role:'execution',   domain:'orders',     errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true },
    { id:'risk_bot_v1',  name:'Bot Gestion Risque', emoji:'🛡️', type:'VaR·Kelly',      source:'Portfolio·VaR',    score:0.00,  conf:0.90, fitness:900,  color:'var(--down)',
      role:'execution',   domain:'risk_mgmt',  errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true },
    { id:'arb_bot_v1',   name:'Bot Arbitrage',      emoji:'⚖️', type:'Stat·Arb',       source:'Multi-Exchange',   score:0.00,  conf:0.80, fitness:750,  color:'var(--gold)',
      role:'execution',   domain:'arbitrage',  errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true },
    { id:'scalper_bot_v1',name:'Bot Scalper·HF',    emoji:'🎯', type:'HFT·OrderFlow',  source:'L2·OrderBook',     score:0.00,  conf:0.85, fitness:820,  color:'var(--pur)',
      role:'execution',   domain:'scalping',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true },
    // ── Agent Évolueur (Méta) ───────────────────────────────────────────────
    { id:'evolver_v1',   name:'Évolueur·Méta-IA',   emoji:'🧬', type:'GenAlgo·LLM',    source:'All·Agents',       score:0.00,  conf:0.70, fitness:500,  color:'var(--pur)',
      role:'meta',        domain:'evolution',  errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isMeta:true },
    // ── v5.5 · Agents Spécialistes Additionnels ───────────────────────────
    { id:'whale_v1',     name:'Whale Watcher',      emoji:'🐋', type:'On-Chain·L2',    source:'Mempool·DEX',      score:0.00,  conf:0.75, fitness:650,  color:'var(--ice)',
      role:'scout',       domain:'whale',      errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isScout:true },
    { id:'breakout_v1',  name:'Breakout Sniper',    emoji:'🎯', type:'Range·ATR',      source:'Price·Structure',  score:0.00,  conf:0.70, fitness:580,  color:'var(--gold)',
      role:'scout',       domain:'breakout',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isScout:true },
    { id:'harmonic_v1',  name:'Harmonic Analyst',   emoji:'🎼', type:'Multi·Align',    source:'Tech·Indicators',  score:0.00,  conf:0.68, fitness:510,  color:'var(--pur)',
      role:'scout',       domain:'harmonic',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isScout:true },
    { id:'flow_v1',      name:'Order Flow',         emoji:'📡', type:'L2·Microstruct', source:'OrderBook·Depth',  score:0.00,  conf:0.72, fitness:620,  color:'var(--up)',
      role:'scout',       domain:'flow',       errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isScout:true },
    { id:'momentum_v1',  name:'Momentum Core',      emoji:'🚀', type:'RSI·MACD·EMA',   source:'Price·Candles',    score:0.00,  conf:0.80, fitness:740,  color:'var(--up)',
      role:'council',     domain:'momentum',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isCouncil:true },
    { id:'mean_rev_v1',  name:'Mean Reversion',     emoji:'🔄', type:'Z-Score·Bands',  source:'Price·Variance',   score:0.00,  conf:0.66, fitness:490,  color:'var(--gold)',
      role:'council',     domain:'mean_rev',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isCouncil:true },
    // ── v5.5 · Conseil Principal (5 voteurs décisionnaires) ─────────────────
    { id:'scalper_v2',    name:'Scalper·Council',    emoji:'⚡', type:'Momentum·5min',  source:'LMSR·Price',       score:0.00,  conf:0.78, fitness:720,  color:'var(--up)',
      role:'council',     domain:'scalping',   errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isCouncil:true },
    { id:'swing_v2',      name:'Swing·Council',      emoji:'🌊', type:'Cycles·1h-4h',   source:'MACD·ADX',         score:0.00,  conf:0.74, fitness:680,  color:'var(--ice)',
      role:'council',     domain:'swing',      errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isCouncil:true },
    { id:'contrarian_v2', name:'Contrarian·Council', emoji:'🔥', type:'Fade·Extremes',  source:'RSI·Sentiment',    score:0.00,  conf:0.70, fitness:595,  color:'var(--down)',
      role:'council',     domain:'contrarian', errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isCouncil:true },
    { id:'trend_v2',      name:'Trend·Council',      emoji:'📈', type:'ADX·EMA·Cross',  source:'Price·Structure',  score:0.00,  conf:0.82, fitness:780,  color:'var(--up)',
      role:'council',     domain:'trend',      errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isCouncil:true },
    { id:'hedge_v2',      name:'Hedge·Council',      emoji:'🛡️', type:'Risk·Off·Defender',source:'Vol·Macro',       score:0.00,  conf:0.76, fitness:655,  color:'var(--gold)',
      role:'council',     domain:'hedge',      errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isCouncil:true },
    // ── v5.6 · Flotte de Bots d'Exécution Étendue ───────────────────────────
    { id:'fiscal_bot_v1',  name:'Bot Optimiseur Fiscal', emoji:'💎', type:'Tax·Harvest',   source:'Portfolio·Fees',   score:0.00,  conf:0.88, fitness:810,  color:'var(--gold)',
      role:'execution',   domain:'fiscal',     errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true, isFleet:true },
    { id:'dca_bot_v1',     name:'Bot DCA·Grid',          emoji:'🧲', type:'Accumulation',  source:'Vol·Trend',        score:0.00,  conf:0.75, fitness:620,  color:'var(--ice)',
      role:'execution',   domain:'dca',        errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true, isFleet:true },
    { id:'rescue_bot_v1',  name:'Bot Sauvetage',         emoji:'🛟', type:'Emergency·Flat',source:'Drawdown·VaR',     score:0.00,  conf:0.92, fitness:950,  color:'var(--down)',
      role:'execution',   domain:'rescue',     errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true, isFleet:true },
    { id:'rebalance_bot_v1',name:'Bot Rééquilibrage',    emoji:'🔀', type:'Portfolio·Skew',source:'Allocation',       score:0.00,  conf:0.80, fitness:700,  color:'var(--pur)',
      role:'execution',   domain:'rebalance',  errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true, isFleet:true },
    { id:'smart_sizer_v1', name:'Bot Smart Sizer',       emoji:'📊', type:'Kelly·VaR',     source:'Win-rate·Streak',  score:0.00,  conf:0.85, fitness:770,  color:'var(--up)',
      role:'execution',   domain:'sizing',     errors:0, corrections:0, streak:0, lastPnl:0, memory:[], isBot:true, isFleet:true }
  ]
};

Object.keys(PAIRS).forEach(k=>{ S.pairStates[k]=makePairState(PAIRS[k]); });

// ── MIGRATION TABLE FISCALE ──────────────────────────────────────
// Les taux d'imposition sont des LOIS, pas des données utilisateur :
// ils doivent toujours refléter la table courante, même si une vieille
// sauvegarde restaure une table périmée. _ensureTaxRegions() réimpose
// la table de référence sur S.taxConfig.regions (le choix de région de
// l'utilisateur, S.taxConfig.region, est préservé). Idempotent.
const TAX_REGIONS_REF = {
  BE: { label:'🇧🇪 Belgique',    rate:0.10, inclusion:1.0, rateNormal:0.10, rateSpec:0.33, franchise:10000, longTermMonths:0, method:'Normal 10% / Spéc. 33%', note:'Loi du 03/04/2026 (plus-values depuis le 01/01/2026, crypto comprises) : gestion normale 10% au-delà de 10 000 €/an (+ report de la part non utilisée, ≤ 1 000 €/an) ; spéculatif (CIR art. 90 1°) 33% + additionnels communaux, sans exonération. AURA : MANU LONG sans levier = normal ; AUTO, SHORT ou levier = spéculatif (registre js/16-fiscal.js).' },
  FR: { label:'🇫🇷 France',      rate:0.314, inclusion:1.0, rateNormal:0.314, rateSpec:0.314, franchise:0, longTermMonths:0, method:'PFU ~31.4%', note:'PFU 30% + charges sociales ≈ 31.4% effectif (2026) sur gains nets. Traders pro : barème progressif.' },
  US: { label:'🇺🇸 États-Unis',  rate:0.20, inclusion:1.0, rateNormal:0.20, rateSpec:0.37, franchise:0, longTermMonths:12, method:'CGT 20% LT / 37% CT', note:'Long terme (>12 mois) ~20%, court terme jusqu’à 37%. Combiné fédéral+État peut dépasser 50%.' },
  CA: { label:'🇨🇦 Canada',      rate:0.53, inclusion:1.0, rateNormal:0.267, rateSpec:0.53, franchise:0, longTermMonths:0, method:'Capital 50% incl. / Business ~53%', note:'Trading occasionnel : 50% du gain imposable (~26.7%). Trading actif = revenu d’entreprise, jusqu’à ~53%.' },
  DE: { label:'🇩🇪 Allemagne',   rate:0.26, inclusion:1.0, rateNormal:0.26, rateSpec:0.26, franchise:1000, longTermMonths:12, method:'0% si >1 an', note:'Exonéré si détention >12 mois. Sinon imposé au taux personnel (~26% avec surtaxe). Franchise ~1000€.' },
  PT: { label:'🇵🇹 Portugal',    rate:0.28, inclusion:1.0, rateNormal:0.28, rateSpec:0.28, franchise:0, longTermMonths:12, method:'28% si <1 an, 0% si >1 an', note:'28% sur plus-values détenues <1 an ; exonéré au-delà d’1 an.' },
  IT: { label:'🇮🇹 Italie',      rate:0.33, inclusion:1.0, rateNormal:0.33, rateSpec:0.33, franchise:0, longTermMonths:0, method:'Substitut 33%', note:'Taxe substitutive 33% (budget 2026). Stablecoins EUR : 26%.' },
  CH: { label:'🇨🇭 Suisse',      rate:0.00, inclusion:0.0, rateNormal:0.00, rateSpec:0.20, franchise:0, longTermMonths:0, method:'Exonéré privé', note:'Plus-values exonérées pour investisseur privé. Trader professionnel : imposé comme revenu.' },
  SG: { label:'🇸🇬 Singapour',   rate:0.00, inclusion:0.0, rateNormal:0.00, rateSpec:0.00, franchise:0, longTermMonths:0, method:'Exonéré', note:'Pas d’impôt sur plus-values crypto pour les particuliers.' },
  EU: { label:'🇪🇺 Europe (moy)', rate:0.18, inclusion:1.0, rateNormal:0.18, rateSpec:0.18, franchise:0, longTermMonths:0, method:'Variable ~18%', note:'Taux moyen orientatif ~18% (moyenne UE plus-values), varie fortement par pays.' }
};
function _ensureTaxRegions() {
  if (!S.taxConfig) S.taxConfig = { region:'BE', regions:{} };
  S.taxConfig.regions = JSON.parse(JSON.stringify(TAX_REGIONS_REF));
  S.taxConfig.lastReviewed = '2026-10';
  if (!S.taxConfig.regions[S.taxConfig.region]) S.taxConfig.region = 'BE';
}
window._ensureTaxRegions = _ensureTaxRegions;

function AP()   { return S.pairStates[S.activePair]; }
function ACFG() { return PAIRS[S.activePair]; }
// ═══ [PAIRES VIVANTES · 10/10/2026] UNE PAIRE RETIRÉE NE COMPTE PLUS DANS LE MARCHÉ NI DANS LA DÉCISION (go Rams 10/10 20:01 : « Go pour tout ») ═══
// Retirer une paire (11 removePair) la sort de PAIRS mais GARDE son pairState dans chaque portefeuille — sa mémoire : trades, P&L, marché LMSR ; la ré-ajouter
// la retrouve. La règle écrite le 11/08 (« toutes les boucles Object.keys(PAIRS) l'ignorent naturellement ») oubliait les boucles sur S.pairStates : 128 dans le
// code. Backup du 10/10 18:38 : GBP/USDT, retirée le 22/09, garde en EV une variation figée à +21,53 ; elle entrait dans la moyenne du régime de marché (3,38
// avec elle : « bull » ; 1,87 sans elle : « calm »), comptait pour un emplacement dans le partage de la mise (13 au lieu de 12), et ses cycles tournaient encore
// (sonde navigateur, 1 h : 50 passages en AA avec l'analyse complète des voix, 30 en EV).
// Deux lectures, à ne plus confondre :
//  · le MARCHÉ et la DÉCISION — régime, cycles, emplacements, mises, humeur, chiffres du moment — lisent les paires VIVANTES : _livePairs / _livePairEntries /
//    _livePairStates ;
//  · l'HISTOIRE du portefeuille — totaux de trades, P&L réalisé, rapports, exports, sauvegarde, remises à zéro — lit S.pairStates en entier : une paire
//    retirée a existé, ses trades comptent.
// Vivante = présente dans PAIRS (elle a un réglage) ET dans le portefeuille du mode en cours de traitement. L'ordre est celui de S.pairStates, comme avant.
// banc-paires-vivantes.js tient l'inventaire de TOUTES les boucles sur pairStates du code : une boucle nouvelle doit y être classée, sinon le banc bloque.
function _livePairs() {
  const ps = (typeof S !== 'undefined' && S && S.pairStates) || {};
  return Object.keys(ps).filter(p => !!PAIRS[p] && !!ps[p]);
}
function _livePairEntries() { const ps = (typeof S !== 'undefined' && S && S.pairStates) || {}; return _livePairs().map(p => [p, ps[p]]); }
function _livePairStates()  { const ps = (typeof S !== 'undefined' && S && S.pairStates) || {}; return _livePairs().map(p => ps[p]); }
window._livePairs = _livePairs; window._livePairEntries = _livePairEntries; window._livePairStates = _livePairStates;

// v7.0: MARKET REGIME DETECTION — détecte le contexte actuel du marché
// Classifie en: 'bull' (hausse forte), 'bear' (baisse forte), 'volatile' (agité), 'calm' (stable)
function detectMarketRegime() {
  // [P0 · 05/09/2026] SOURCE UNIQUE du régime. [GO DÉMO · 12/10/2026 · VERSION 20261012a] le régime forcé (S._regimeOverride) appartenait au Mode Démo : retiré avec lui —
  // plus rien ne peut imposer un régime à la décision, il se lit toujours sur le marché.
  if(!S.pairStates) return 'calm';
  const pairs = _livePairStates();   // [PAIRES VIVANTES · 10/10/2026] avant : Object.values(S.pairStates), paire retirée comprise (sa variation figée entrait dans la moyenne)
  if(pairs.length === 0) return 'calm';

  // Agrégats cross-paires
  let avgPnl24 = 0, avgVol = 0, countValid = 0, volCount = 0;
  pairs.forEach(ps => {
    if(typeof ps.pnl24h === 'number' && !isNaN(ps.pnl24h)) {
      avgPnl24 += ps.pnl24h;
      countValid++;
    }
    // Volatilité = σ des dernières bougies
    if(ps.candles && ps.candles.length >= 10) {
      const closes = ps.candles.slice(-20).map(k => k.c);
      const mean = closes.reduce((a,b)=>a+b,0) / closes.length;
      const variance = closes.reduce((a,b)=>a+(b-mean)**2,0) / closes.length;
      const cv = mean > 0 ? Math.sqrt(variance) / mean : 0;
      avgVol += cv;
      volCount++;
    }
  });
  if(countValid === 0) return 'calm';
  avgPnl24 /= countValid;
  avgVol = volCount > 0 ? avgVol / volCount : 0;

  // Classification
  const isVolatile = avgVol > 0.02;   // >2% de variance relative
  const isBull     = avgPnl24 > 2;     // +2% 24h moyen
  const isBear     = avgPnl24 < -2;    // -2% 24h moyen

  if(isVolatile && isBull) return 'volatile_bull';
  if(isVolatile && isBear) return 'volatile_bear';
  if(isVolatile)           return 'volatile';
  if(isBull)               return 'bull';
  if(isBear)               return 'bear';
  return 'calm';
}

// v7.0: PER-REGIME FITNESS — chaque agent accumule sa performance par régime
function updateRegimeFitness(agent, regime, pnlPct) {
  if(!agent || !regime) return;  // v7.0: null safety
  if(!agent.regimeFitness) agent.regimeFitness = {};
  if(!agent.regimeFitness[regime]) agent.regimeFitness[regime] = { wins:0, total:0, sumPnl:0 };
  const rf = agent.regimeFitness[regime];
  rf.total++;
  if(pnlPct > 0) rf.wins++;
  rf.sumPnl += pnlPct;
}

// ════════════════════════════════════════════════════════════════════
// REDISTRIBUTION DE FITNESS — anti-saturation + apprentissage des faibles
// ════════════════════════════════════════════════════════════════════
// Appelée périodiquement (depuis simTick). Principe convenu :
//  1. On érode une petite part de la fitness des agents SATURÉS (>= 1700).
//  2. Ce qu'on retire est REDISTRIBUÉ aux agents FAIBLES (<= 300) — rien n'est
//     perdu, la fitness totale de l'essaim reste stable (conservation).
//  3. Apprentissage DOUX : le faible glisse de ~10% vers le comportement moyen
//     des forts (score), sans se cloner — la diversité de l'essaim est préservée
//     (pas d'ADN unique). Les bots et le méta sont exclus.
// [RETRAIT REDISTRIBUTION · 16/09/2026] redistributeFitness retirée (décision Rams 16/09 : « retire si tu juges inutile »).
// Elle érodait les agents saturés, redistribuait aux faibles (toutes les 40 s) et versait le surplus des bots > 1 600 à
// leurs disciples (économie bots 15/08). Depuis la fitness glissante (20260916c) aucun siège ne dépasse 1 350 et toute
// écriture directe de fitness est écrasée au jugement suivant : la fonction n'avait plus d'effet. Retirée avec son
// appel (08) et le hook _payBotSurplus (12). Le plafond unique 1 600 (règle 03/09) reste vrai par construction.

// v7.0: CONTEXT-AWARE WEIGHT — booster les agents spécialistes du régime actuel
function getContextualWeight(agent, currentRegime) {
  if(!agent) return 500;  // v7.0: null safety
  const base = agent.fitness || 500;
  if(!agent.regimeFitness || !agent.regimeFitness[currentRegime]) return base;
  const rf = agent.regimeFitness[currentRegime];
  if(rf.total < 3) return base; // pas assez d'historique
  const winRate = rf.wins / rf.total;
  // Bonus: agent avec >60% win rate dans ce régime reçoit boost x1.3
  // Malus: agent avec <30% win rate dans ce régime perd 30%
  let mult = 1.0;
  if(winRate >= 0.6) mult = 1 + Math.min(0.5, (winRate - 0.6) * 1.0);
  else if(winRate <= 0.3) mult = Math.max(0.5, 0.7 + winRate);
  return base * mult;
}

function lmsrP(ps){ ps=ps||AP(); if (typeof _mktOn === 'function' && _mktOn()) return _mktP(ps); return ps.qYes/(ps.qYes+ps.qNo); }   // [MARCHÉ RÉPARÉ · 30/09/2026] EV / RE : le vrai prix LMSR de la manche ouverte de la paire (03 _mktP), 50 % hors manche — AA : l'ancien rapport, inchangé
// [GO CSS FINITIONS · 14/11/2026] (ETAT n° 86) LE texte du prix d'une paire, partout à l'écran : « $ » + format français, au moins les décimales de la paire
// (PAIRS[p].dec) et assez pour 5 chiffres significatifs (au plus 8, comme les pas de prix de Binance) : BTC « $65 264 », BNB « $654,76 », DOT « $0,761 », PEPE « $0,0000041 ». Avant : quatre
// formats selon l'écran, dont l'entier tronqué sous dec 4 (fmtPrice et ses copies : DOT « $0 », AVAX « $7 »), « 71,653 » à l'anglaise, « 0.000004410 » sans $.
// Affichage seul : rien de ce qui décide ne lit ce texte ; un champ de saisie (input number) garde ses chiffres à point. fmtPrice (sans appelant) est retiré.
const _pxFmt = {};
function pxTxt(pair, v) {
  v = Number(v); if (!isFinite(v)) return '—';
  const cfg = (typeof PAIRS !== 'undefined' && PAIRS) ? PAIRS[pair] : null;
  let lo = (cfg && cfg.dec != null) ? Math.round(Number(cfg.dec)) : 2; if (!(lo >= 0)) lo = 2; if (lo > 8) lo = 8;
  const a = Math.abs(v); let hi = a > 0 ? 4 - Math.floor(Math.log10(a)) : lo; hi = Math.min(8, Math.max(lo, hi));
  const k = lo + '-' + hi, f = _pxFmt[k] || (_pxFmt[k] = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: lo, maximumFractionDigits: hi }));
  return (v < 0 ? '−' : '') + '$' + f.format(a);
}
// chiffres d'un champ de saisie de prix (input number : point décimal, sans $) — mêmes décimales que pxTxt
function pxIn(pair, v) {
  v = Number(v); if (!isFinite(v)) return '';
  const cfg = (typeof PAIRS !== 'undefined' && PAIRS) ? PAIRS[pair] : null;
  let lo = (cfg && cfg.dec != null) ? Math.round(Number(cfg.dec)) : 2; if (!(lo >= 0)) lo = 2; if (lo > 8) lo = 8;
  const a = Math.abs(v); const hi = Math.min(8, Math.max(lo, a > 0 ? 4 - Math.floor(Math.log10(a)) : lo));
  return String(parseFloat(v.toFixed(hi)));
}
// Safe DOM text setter — never throws on missing element
function setEl(id, val) { const e = document.getElementById(id); if(e) e.textContent = val; }

// ============================================================

// ============================================================
// [PRIX 12 PAIRES · 26/09/2026] Rams : « prix réels mis à jour : 9 paires via CoinGecko — pourquoi pas 12 ? ». La liste était FIGÉE (10 paires
// du 07/2026, dont MATIC — retiré de Binance en 09/2024 au profit de POL) : les paires ajoutées depuis (BNB, PEPE, EUR) n'étaient
// jamais demandées → ni variation 24 h, ni calibrage, ni prix de secours quand le flux Binance tombe. Désormais la demande est
// construite à chaque fois depuis les paires ACTIVES : table symbole → identifiant CoinGecko (vérifiée sur l'API le 26/09, 40/40),
// devises (EUR, GBP) déduites du prix de l'USDT dans cette devise, symbole inconnu résolu une fois par la recherche CoinGecko.
const CG_IDS_BY_SYM = {
  BTC: 'bitcoin', ETH: 'ethereum', XRP: 'ripple', SOL: 'solana', DOGE: 'dogecoin', DOT: 'polkadot', ADA: 'cardano',
  AVAX: 'avalanche-2', LINK: 'chainlink', MATIC: 'matic-network', POL: 'polygon-ecosystem-token', BNB: 'binancecoin',
  PEPE: 'pepe', SHIB: 'shiba-inu', TRX: 'tron', LTC: 'litecoin', BCH: 'bitcoin-cash', UNI: 'uniswap', ATOM: 'cosmos',
  NEAR: 'near', APT: 'aptos', ARB: 'arbitrum', OP: 'optimism', SUI: 'sui', TON: 'the-open-network', FIL: 'filecoin',
  ICP: 'internet-computer', ETC: 'ethereum-classic', XLM: 'stellar', HBAR: 'hedera-hashgraph', INJ: 'injective-protocol',
  AAVE: 'aave', RENDER: 'render-token', FET: 'fetch-ai', WIF: 'dogwifcoin', BONK: 'bonk', FLOKI: 'floki', SEI: 'sei-network',
  TIA: 'celestia'
};
const CG_FIAT = { EUR: 'eur', GBP: 'gbp' };   // EUR/USDT = 1 / (prix d'un USDT en EUR)
var _cgIdsCache = null;   // symboles résolus par la recherche (cache de l'appareil, recalculable)
function _cgCacheGet() {
  if (_cgIdsCache) return _cgIdsCache;
  try { _cgIdsCache = JSON.parse(localStorage.getItem('aura_cg_ids') || '{}') || {}; } catch (e) { _cgIdsCache = {}; }
  return _cgIdsCache;
}
function _cgIdFor(pair) {
  const b = String(pair || '').split('/')[0].toUpperCase();
  if (!b) return null;
  if (CG_FIAT[b]) return 'tether';
  if (CG_IDS_BY_SYM[b]) return CG_IDS_BY_SYM[b];
  const c = _cgCacheGet()[b];
  return (typeof c === 'string' && c) ? c : null;
}
// Prix et variation 24 h d'une paire depuis la réponse CoinGecko (pure) ; null si la réponse ne la contient pas.
function _cgQuote(pair, data) {
  const b = String(pair || '').split('/')[0].toUpperCase();
  if (CG_FIAT[b]) {
    const t = data && data.tether, cur = CG_FIAT[b], px = t ? Number(t[cur]) : NaN;
    if (!(px > 0)) return null;
    const c = t ? Number(t[cur + '_24h_change']) : NaN;
    return { price: 1 / px, change: (typeof c === 'number' && isFinite(c)) ? (1 / (1 + c / 100) - 1) * 100 : 0 };
  }
  const id = _cgIdFor(pair), it = (id && data) ? data[id] : null;
  const usd = it ? Number(it.usd) : NaN;
  if (!(usd > 0)) return null;
  const ch = Number(it.usd_24h_change);
  return { price: usd, change: (typeof ch === 'number' && isFinite(ch)) ? ch : 0 };
}
// Symbole absent de la table : une recherche CoinGecko (1er résultat au symbole EXACT, classés par capitalisation), mise en cache ;
// au plus une recherche par passage, un essai par symbole et par 24 h, jamais hors ligne.
var _cgResolveAt = {};
async function _cgResolveUnknown() {
  try {
    if (typeof window !== 'undefined' && window._auraNetOffline) return 0;
    const now = Date.now();
    for (const pair of Object.keys(PAIRS || {})) {
      const b = pair.split('/')[0].toUpperCase();
      if (_cgIdFor(pair)) continue;
      if (_cgResolveAt[b] && now - _cgResolveAt[b] < 86400000) continue;
      _cgResolveAt[b] = now;
      const r = await fetch('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(b), { signal: AbortSignal.timeout(8000) });
      if (!r || !r.ok) return 0;
      const d = await r.json();
      const hit = (d && Array.isArray(d.coins) ? d.coins : []).find(c => c && String(c.symbol || '').toUpperCase() === b);
      if (!hit || !hit.id) return 0;
      const cache = _cgCacheGet(); cache[b] = hit.id;
      try { localStorage.setItem('aura_cg_ids', JSON.stringify(cache)); } catch (e) {}
      return 1;
    }
    return 0;
  } catch (e) { return 0; }
}
// Dernier prix reçu du flux Binance (WS) par paire : quand il a moins de 60 s, CoinGecko (agrégé, en retard jusqu'à ~1 min) ne
// touche ni au prix ni aux bougies de cette paire — il ne sert que de variation 24 h, de calibrage et de SECOURS.
var _bnLiveTs = {};
function _bnLive(pair) { return (Date.now() - (_bnLiveTs[pair] || 0)) < 60000; }
window._cgIdFor = _cgIdFor; window._cgQuote = _cgQuote; window._bnLive = _bnLive;

let _lastPriceFetch   = 0;
let _pricesFetched    = false;
let _fetchInProgress  = false;

// Fetch real prices from CoinGecko (free, no key needed)
// v7.0: Prix live BULLETPROOF — retry auto, cache, watchdog
let _priceRetryDelay = 2000;  // Backoff exponentiel: 2s, 4s, 8s, 16s, 32s max
const _PRICE_RETRY_MAX = 32000;

function _setLiveIndicator(state, label) {
  const indicator = document.getElementById('livePriceIndicator');
  if(!indicator) return;
  // v7.12 · STABILITÉ · texte court et fixe (pas d'horodatage variable)
  const states = {
    fetching: { text:'↻ SYNC',   bg:'rgba(245,200,66,.12)', border:'rgba(245,200,66,.3)', color:'var(--gold)' },
    live:     { text:'● LIVE',   bg:'rgba(0,232,122,.12)',  border:'rgba(0,232,122,.3)',  color:'var(--up)' },
    live_bn:  { text:'● LIVE BN', bg:'rgba(56,212,245,.12)', border:'rgba(56,212,245,.3)', color:'var(--ice)' },
    sim:      { text:'~ SIM',    bg:'rgba(167,139,250,.12)', border:'rgba(167,139,250,.3)', color:'var(--pur)' },
    stale:    { text:'◐ STALE',  bg:'rgba(245,200,66,.12)', border:'rgba(245,200,66,.3)', color:'var(--gold)' },
    error:    { text:'~ SIM',    bg:'rgba(167,139,250,.12)', border:'rgba(167,139,250,.3)', color:'var(--pur)' }
  };
  const s = states[state] || states.error;
  indicator.textContent = s.text;
  indicator.style.background = s.bg;
  indicator.style.borderColor = s.border;
  indicator.style.color = s.color;
  // titre pour hover (garde l'info horodatage si le label fourni)
  if (label) indicator.title = label;
}

// ═══ v7.12 · PRICE SOURCE TIER ═══

let _priceSource = 0;  // current tier
let _cgFailCount = 0;  // consecutive CG failures
const _CG_FAIL_THRESHOLD = 2;  // after 2 consecutive fails, switch to Binance

// [PRIX 12 PAIRES · 26/09/2026] symboles Binance des paires ACTIVES (la liste figée contenait MATICUSDT, retiré de Binance, et pas BNB / PEPE / EUR)
function _bnSymbolMap() {
  const m = {};
  Object.keys(PAIRS || {}).forEach(p => { const sym = String(p).replace('/', '').toUpperCase(); if (/^[A-Z0-9]{5,20}$/.test(sym)) m[p] = sym; });
  return m;
}

// [CARTES · 05/10/2026] Référence 24 h RÉELLE par paire, en RAM et hors mode (le marché est le même pour AA, EV et RE) : le prix d'il y a
// 24 h donné par le ticker Binance (openPrice) ou déduit de CoinGecko (prix ÷ (1 + variation 24 h)). Les cartes « Actions en cours »
// calculent la variation EN DIRECT sur ps.price à chaque battement. ps.pnl24h reste tel quel : le régime le lit, et en EV / RE il vaut la
// variation des 60 bougies de la tf du mode (08 _projectRealCandles : 15 h en 15 min), écrasée toutes les ~8 s par le 24 h de CoinGecko —
// c'est ce chiffre qui sautait sur les cartes. Une référence de plus de 15 min n'est plus lue.
const _ref24 = {};
function _ref24Set(pair, open, src) { open = Number(open); if (pair && isFinite(open) && open > 0) _ref24[pair] = { open: open, t: Date.now(), src: src }; }
function _ref24Pct(pair, px) {
  const r = _ref24[pair]; px = Number(px);
  if (!r || !(px > 0) || (Date.now() - r.t) > 900000) return null;
  return (px / r.open - 1) * 100;
}
window._ref24Set = _ref24Set; window._ref24Pct = _ref24Pct;

async function fetchBinancePrices() {
  try {
    const BINANCE_SYMBOLS = _bnSymbolMap();
    const symbols = Object.values(BINANCE_SYMBOLS).filter(s => s).map(s => `"${s}"`).join(',');
    const url = `https://api.binance.com/api/v3/ticker/24hr?symbols=[${symbols}]`;
    const resp = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if(!resp.ok) throw new Error('Binance HTTP '+resp.status);
    const data = await resp.json();
    if(!Array.isArray(data)) throw new Error('Binance malformed response');

    let updated = 0;
    const symToPair = Object.fromEntries(Object.entries(BINANCE_SYMBOLS).map(([p,s])=>[s,p]));
    data.forEach(item => {
      const pair = symToPair[item.symbol];
      if(!pair) return;
      const ps = S.pairStates[pair];
      const cfg = PAIRS[pair];
      if(!ps || !cfg) return;
      const realPrice = parseFloat(item.lastPrice);
      const change24h = parseFloat(item.priceChangePercent);
      if(!realPrice || isNaN(realPrice)) return;

      if(!ps._targetPrice && Math.abs(realPrice - ps.price) / ps.price > 0.005) {
        ps.price = realPrice;
        if(ps.candles.length > 0) ps.candles[ps.candles.length-1].c = realPrice;
      }
      ps._targetPrice = realPrice;
      if (typeof _schoolBgAnchor === 'function') _schoolBgAnchor(pair, realPrice);   // [ÉCOLE VIVANTE · 10/10/2026] l'AA derrière un autre écran : même ancrage (plus bas)
      ps.pnl24h = change24h;
      if (typeof _ref24Set === 'function') _ref24Set(pair, parseFloat(item.openPrice), 'binance');   // [CARTES · 05/10/2026]

      // v7.12 LIVRAISON 1 · agrège dans les bougies temps réel (5m/15m/1h)
      try { _aggregateRealPrice(pair, realPrice); } catch(e) { /* silent */ }

      cfg.minP = realPrice * 0.65;
      cfg.maxP = realPrice * 1.55;
      const dailyRange = realPrice * Math.abs(change24h) / 100;
      if (dailyRange > 0) cfg.vol = Math.max(((cfg.vol > 0 && isFinite(cfg.vol)) ? cfg.vol : 0) * 0.3, dailyRange / 9.8);   // [MODES SÉPARÉS · 10/10/2026] même garde que pour CoinGecko (plus bas) : ici une variation illisible (NaN) rendait cfg.vol NaN
      updated++;
    });

    if(updated > 0) {
      _lastPriceFetch = Date.now();
      if (typeof markRealPriceReceived === 'function') markRealPriceReceived();
      _pricesFetched = true;
      _priceSource = 1;
      const t = new Date().toLocaleTimeString('fr',{hour:'2-digit',minute:'2-digit'});
      _setLiveIndicator('live_bn', `● LIVE BN ${t}`);
      return true;
    }
    return false;
  } catch(err) {
    console.warn('[Binance fetch failed]', err.message);
    return false;
  }
}


function _simulationTickAll() {
  // v7.12 LIVRAISON 4 · en mode real OU Réel, le prix vient du WS Binance
  if (_isRealLike() || (S.tradingMode === 'sim' && typeof _aaReelle === 'function' && _aaReelle())) {   // [GO AA RÉELLE · 13/12/2026] l'AA ne fabrique plus de prix (marche GBM) : elle lit le vrai
    _lastPriceFetch = Date.now();
    _priceSource = 1;  // marqué comme prix "live" (vient du WS)
    return;
  }
  Object.entries(S.pairStates).forEach(([pair, ps]) => {
    const cfg = PAIRS[pair];
    if(!cfg || !ps || !ps.price) return;
    // GBM: dS = S * (μ*dt + σ*sqrt(dt)*Z)
    const dt = 1/96;  // 1 tick = ~1/96 of day
    const mu = 0;  // no drift in sim
    const sigma = Math.max(0.005, (cfg.vol / cfg.startPrice) || 0.01);  // relative vol
    const Z = (Math.random() + Math.random() + Math.random() + Math.random() - 2) * Math.sqrt(3);  // ~N(0,1)
    const change = mu*dt + sigma*Math.sqrt(dt)*Z;
    ps.price = ps.price * (1 + change);
    // Update last candle close
    if(ps.candles && ps.candles.length > 0) {
      const last = ps.candles[ps.candles.length-1];
      last.c = ps.price;
      last.h = Math.max(last.h, ps.price);
      last.l = Math.min(last.l, ps.price);
      last.t = Date.now();  // Touch timestamp to avoid STALE detection
    }
  });
  _lastPriceFetch = Date.now();  // Prevent STALE flag
  _priceSource = 2;
  _setLiveIndicator('sim');
}



// ═══════════════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 2 · MODAL BOUGIES TEMPS RÉEL
// ═══════════════════════════════════════════════════════════════════════

let _realCandlesState = {
  selectedPair: 'BTC/USDT',
  selectedInterval: '5m',
  refreshTimer: null,
  zoomLevel: 1.0,        // 0.5 = beaucoup de bougies fines, 2.0 = peu de bougies épaisses
  scrollOffset: 0,        // décalage en bougies depuis la fin (0 = bougies les plus récentes)
  isDragging: false,
  dragStartX: 0,
  dragStartOffset: 0,
  viewMode: 'candles',    // 'candles' ou 'line'
  pulsePhase: 0,           // animation de la bougie live
  animFrameId: null,
  // v7.12 LIVRAISON 2 · ajouts
  crosshairX: -1,        // position X souris/touch (px CSS) — -1 = pas de crosshair
  crosshairY: -1,
  showVolume: true,      // D · barres de volume sous les bougies
  showMA: false,         // E · moyenne mobile 20 périodes
  showEMA: false,        // E · EMA 12 périodes
  // v7.12 LIVRAISON 3 · indicateurs avancés
  showBB: false,         // Bollinger Bands (overlay)
  showRSI: false,        // RSI 14 (panel séparé)
  showMACD: false,       // MACD (panel séparé)
  // v7.12 LIVRAISON 2 · WebSocket Binance pour prix temps réel
  ws: null,              // WebSocket actif (null si fermé)
  wsConnected: false,    // état de la connexion (vert si connecté)
  wsLastTradeTs: 0,      // timestamp du dernier trade reçu
  wsPair: null,          // paire actuellement souscrite (pour détecter changement)
  // v7.12 LIVRAISON 3 · throttle du rendu (60fps max)
  _renderPending: false,
  _lastRenderTs: 0,
  // v7.12 LIVRAISON 3 · cache des indicateurs (clé: pair+iv+len, valeur: { ma, ema, rsi, macd, bb })
  _indicCache: {}
};

function openRealCandlesModal() {
  // [GO MARCHÉ DIRECT · 19/12/2026] (S59) le graphe en direct est EN HAUT DE MARCHÉ : l'entrée « 📊 Bougies temps réel » (04, Réglages) y mène
  if (document.getElementById('mdIv') && typeof goPage === 'function') { try { goPage(2, null, document.getElementById('nav2')); } catch (e) {} return; }
  _ensureRealCandlesStruct();

  // [GO NETTOYAGE · 18/10/2026] (ETAT n° 28) AMORCE RETIRÉE — avant : à l'ouverture, ps.price de CHAQUE paire (figé hors réseau, prix de l'école en AA)
  // passait par _aggregateRealPrice : l'âge du prix réel (_rcPriceAge / _rcSeenAge, lu par les gardes « prix figé » 07, 10f, 10i), le témoin réseau
  // (markRealPriceReceived) et les bougies réelles en sortaient « frais ». La fenêtre montre les vraies bougies ; seul un vrai prix Binance / CoinGecko les nourrit.

  // Construire le modal
  const existing = document.getElementById('realCandlesModal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'realCandlesModal';
  modal.style.cssText = `
    position:fixed;inset:0;z-index:5000;background:rgba(0,0,0,.85);
    display:flex;align-items:center;justify-content:center;padding:12px;
  `;
  modal.onclick = (e) => { if (e.target === modal) closeRealCandlesModal(); };

  const pairList = Object.keys(PAIRS || {});
  const intervals = ['5m', '15m', '1h', '4h', '1j'];

  modal.innerHTML = `
    <div style="background:var(--s1);border:1px solid var(--border);border-radius:16px;
                width:100%;max-width:420px;max-height:92vh;overflow-y:auto;display:flex;flex-direction:column;">

      <!-- Header -->
      <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 14px 8px;border-bottom:1px solid var(--border);">
        <div style="font-size:14px;font-weight:800;color:var(--up);">📊 Bougies temps réel</div>
        <button onclick="closeRealCandlesModal()" style="background:var(--s3);border:1px solid var(--border);border-radius:8px;color:var(--t2);padding:4px 12px;font-size:13px;cursor:pointer;">✕</button>
      </div>

      <!-- Sélecteur Paire -->
      <div style="padding:10px 14px 6px;">
        <div style="font-size:9px;color:var(--t3);letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px;">Paire</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${pairList.map(p => `
            <button onclick="_selectRealCandlesPair('${p}')" data-rc-pair="${p}"
                    style="padding:6px 9px;font-size:10px;font-weight:700;font-family:var(--font-mono);
                           background:${p === _realCandlesState.selectedPair ? 'rgba(0,232,122,.15)' : 'var(--s2)'};
                           color:${p === _realCandlesState.selectedPair ? 'var(--up)' : 'var(--t2)'};
                           border:1px solid ${p === _realCandlesState.selectedPair ? 'var(--up)' : 'var(--border)'};
                           border-radius:6px;cursor:pointer;">
              ${p.split('/')[0]}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Sélecteur Intervalle -->
      <div style="padding:6px 14px 10px;">
        <div style="font-size:9px;color:var(--t3);letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px;">Intervalle</div>
        <div style="display:flex;gap:5px;">
          ${intervals.map(iv => `
            <button onclick="_selectRealCandlesInterval('${iv}')" data-rc-interval="${iv}"
                    style="flex:1;padding:8px;font-size:11px;font-weight:700;font-family:var(--font-mono);
                           background:${iv === _realCandlesState.selectedInterval ? 'rgba(0,232,122,.15)' : 'var(--s2)'};
                           color:${iv === _realCandlesState.selectedInterval ? 'var(--up)' : 'var(--t2)'};
                           border:1px solid ${iv === _realCandlesState.selectedInterval ? 'var(--up)' : 'var(--border)'};
                           border-radius:6px;cursor:pointer;">
              ${iv}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Info prix actuel -->
      <div id="rcInfoBar" style="margin:0 14px;padding:8px 10px;background:var(--s2);border:1px solid var(--border);border-radius:8px;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:11px;">
        <span id="rcCurrentPrice" style="color:var(--t1);font-weight:700;">— $—</span>
        <span id="rcLastUpdate" style="color:var(--t3);font-size:9px;">MAJ il y a —</span>
      </div>

      <!-- Contrôles zoom et scroll -->
      <div style="padding:6px 14px 0;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
        <div style="display:flex;gap:4px;">
          <button onclick="_rcSetView('candles')" id="rcViewBtnCandles" style="padding:0 8px;height:24px;background:rgba(0,232,122,.15);border:1px solid var(--up);border-radius:6px;color:var(--up);cursor:pointer;font-size:10px;font-weight:700;">📊 Bougies</button>
          <button onclick="_rcSetView('line')" id="rcViewBtnLine" style="padding:0 8px;height:24px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-size:10px;font-weight:700;">📈 Ligne</button>
        </div>
        <div style="display:flex;gap:4px;">
          <button onclick="_rcZoomChange(0.7)" style="width:28px;height:24px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-weight:700;font-size:14px;line-height:1;">−</button>
          <button onclick="_rcZoomReset()" style="padding:0 8px;height:24px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-size:9px;">FIT</button>
          <button onclick="_rcZoomChange(1.4)" style="width:28px;height:24px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-weight:700;font-size:14px;line-height:1;">+</button>
        </div>
      </div>
      <!-- v7.12 LIVRAISON 2 · Toggles indicateurs + reset -->
      <div style="padding:6px 14px 0;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          <button onclick="_rcToggle('showVolume')" id="rcVolBtn" style="padding:0 8px;height:22px;background:rgba(56,212,245,.15);border:1px solid var(--ice);border-radius:6px;color:var(--ice);cursor:pointer;font-size:9px;font-weight:700;">VOL</button>
          <button onclick="_rcToggle('showMA')" id="rcMABtn" style="padding:0 8px;height:22px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-size:9px;font-weight:700;">MA20</button>
          <button onclick="_rcToggle('showEMA')" id="rcEMABtn" style="padding:0 8px;height:22px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-size:9px;font-weight:700;">EMA12</button>
          <button onclick="_rcToggle('showBB')" id="rcBBBtn" style="padding:0 8px;height:22px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-size:9px;font-weight:700;">BB</button>
          <button onclick="_rcToggle('showRSI')" id="rcRSIBtn" style="padding:0 8px;height:22px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-size:9px;font-weight:700;">RSI</button>
          <button onclick="_rcToggle('showMACD')" id="rcMACDBtn" style="padding:0 8px;height:22px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--t2);cursor:pointer;font-size:9px;font-weight:700;">MACD</button>
        </div>
        <div style="display:flex;gap:4px;">
          <button onclick="_rcDebugDump()" title="Diagnostic" style="padding:0 8px;height:22px;background:var(--s2);border:1px solid rgba(56,212,245,.4);border-radius:6px;color:var(--ice);cursor:pointer;font-size:9px;font-weight:700;">🔍</button>
          <button onclick="_rcResetCandles()" style="padding:0 8px;height:22px;background:var(--s2);border:1px solid rgba(255,61,107,.3);border-radius:6px;color:var(--down);cursor:pointer;font-size:9px;font-weight:700;">🗑</button>
        </div>
      </div>
      <div style="padding:2px 14px 0;font-size:8.5px;color:var(--t3);text-align:center;">Glisse ←→ pour explorer · tap pour détails</div>

      <!-- Canvas -->
      <div style="padding:6px 14px 0;">
        <canvas id="realCandlesCanvas" width="380" height="260"
                style="width:100%;height:260px;background:var(--s2);border:1px solid var(--border);border-radius:10px;touch-action:pan-y;cursor:grab;"
                onmousedown="_rcDragStart(event)" onmousemove="_rcDragMove(event)" onmouseup="_rcDragEnd()" onmouseleave="_rcMouseLeave()"
                ontouchstart="_rcDragStart(event)" ontouchmove="_rcDragMove(event)" ontouchend="_rcDragEnd()"></canvas>
      </div>

      <!-- Stats -->
      <div id="rcStats" style="padding:0 14px 10px;display:flex;justify-content:space-between;font-size:10px;color:var(--t3);font-family:var(--font-mono);">
        <span id="rcCount">— bougies</span>
        <span id="rcOldest">—</span>
      </div>

      <!-- Footer note -->
      <div style="padding:8px 14px 14px;font-size:9px;color:var(--t3);line-height:1.5;border-top:1px solid var(--border);">
        💡 Les bougies se construisent au fil du temps. Une bougie 5m est complète après 5 minutes de collecte.
        Le bot continue avec sa moteur interne pour son entraînement.
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  _renderRealCandles();

  // Démarrer l'animation pulse continue (Q1:A · bougie live qui pulse)
  if (_realCandlesState.animFrameId) cancelAnimationFrame(_realCandlesState.animFrameId);
  _rcAnimateLive();

  // v7.12 LIVRAISON 3 · charger les toggles persistés et appliquer visuels
  _rcLoadToggles();
  setTimeout(_rcApplyTogglesVisuals, 0);  // après que le DOM des boutons soit prêt

  // v7.12 LIVRAISON 2 · Connexion WebSocket Binance pour prix temps réel
  _rcConnectWS(_realCandlesState.selectedPair);

  // [GO NETTOYAGE · 18/10/2026] (ETAT n° 28) « Fallback polling 1s » RETIRÉ — avant : sans trade WS depuis 3 s, _aggregateRealPrice(paire affichée, ps.price)
  // chaque seconde : hors réseau l'âge du prix retombait à 0 chaque seconde (la garde « prix figé » voyait un prix frais) et une bougie « réelle » se
  // fabriquait sur le prix figé (ou celui de l'école en AA). Les vrais prix (WS de la fenêtre, collecteur, REST Binance / CoinGecko) passent par leur
  // propre chemin ; le dessin suit déjà à chaque image (_rcAnimateLive).
  if (_realCandlesState.refreshTimer) clearInterval(_realCandlesState.refreshTimer);
  _realCandlesState.refreshTimer = null;
}

// ═══════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 2 · WEBSOCKET BINANCE (prix temps réel < 100ms)
// Stream "trade" — envoie chaque transaction exécutée sur le marché
// Format : { e:'trade', s:'BTCUSDT', p:'67234.5', T:timestamp, ... }
// Reconnexion auto avec backoff exponentiel en cas de perte de connexion
// ═══════════════════════════════════════════════════════════════
let _rcWsRetryDelay = 1000;        // ms · backoff initial
const _RC_WS_MAX_RETRY = 15000;    // 15s max entre tentatives (réduit pour reco rapide)
// v7.12 LIVRAISON 9 · TRACKING STABILITÉ CONNEXION
// Permet de mesurer la qualité du réseau et d'éviter les pauses pour micro-glitches
const _wsStability = {
  disconnects: [],          // timestamps des dernières déconnexions (1h fenêtre)
  lastDisconnectTs: 0,      // dernière déco
  lastConnectTs: Date.now(), // dernière (re)connexion
  totalDowntimeMs: 0        // cumul total temps offline sur 1h
};
function _trackWsDisconnect() {
  const now = Date.now();
  _wsStability.lastDisconnectTs = now;
  _wsStability.disconnects.push(now);
  // Garder seulement la dernière heure
  const oneHourAgo = now - 3600000;
  _wsStability.disconnects = _wsStability.disconnects.filter(ts => ts > oneHourAgo);
}
function _trackWsConnect() {
  const now = Date.now();
  if (_wsStability.lastDisconnectTs > 0) {
    const downtime = now - _wsStability.lastDisconnectTs;
    if (downtime < 600000) _wsStability.totalDowntimeMs += downtime;
  }
  _wsStability.lastConnectTs = now;
}
// Renvoie le % de uptime sur la dernière heure
function _getWsUptimePct() {
  const now = Date.now();
  const oneHourMs = 3600000;
  // Limiter le downtime à 1h max
  const downtime = Math.min(_wsStability.totalDowntimeMs, oneHourMs);
  const uptime = oneHourMs - downtime;
  return Math.round((uptime / oneHourMs) * 100);
}
// Reset partiel toutes les heures pour ne pas accumuler éternellement
setInterval(() => {
  const now = Date.now();
  // On garde juste les déco récentes
  _wsStability.disconnects = _wsStability.disconnects.filter(ts => ts > now - 3600000);
  // Reset progressif du downtime pour ne pas garder une trace permanente
  _wsStability.totalDowntimeMs = Math.max(0, _wsStability.totalDowntimeMs - 60000);
}, 60000);
window._getWsUptimePct = _getWsUptimePct;

function _rcConnectWS(pair) {
  // Fermer toute connexion existante (changement de paire ou reconnect)
  _rcDisconnectWS();
  _realCandlesState.wsPair = pair;
  // v7.12 LIVRAISON 6 · Stream KLINE officiel Binance pour la timeframe courante
  // Avantage : OHLCV officiels, volume précis, alignés avec Binance.com
  const symbol = pair.replace('/','').toLowerCase();
  // Mapping intervalle UI → Binance kline interval
  const ivMap = { '5m':'5m', '15m':'15m', '1h':'1h', '4h':'4h', '1j':'1d' };
  const binanceIv = ivMap[_realCandlesState.selectedInterval] || '15m';
  // On souscrit aussi à @trade pour avoir le prix tick-by-tick (sinon le close
  // de la bougie en cours ne se met à jour qu'à chaque "k" event ~1s).
  // Stream multi : kline + trade
  const url = 'wss://stream.binance.com:9443/stream?streams=' + symbol + '@kline_' + binanceIv + '/' + symbol + '@trade';
  let ws;
  try {
    ws = new WebSocket(url);
  } catch(e) {
    _rcScheduleReconnect();
    return;
  }
  _realCandlesState.ws = ws;
  ws.onopen = () => {
    _realCandlesState.wsConnected = true;
    _rcWsRetryDelay = 1000;   // reset backoff
    _trackWsConnect();
    _rcUpdateWsBadge();
    // v7.12 LIVRAISON 5 · re-backfill auto à chaque (re)connexion pour combler tout gap
    // (le backfill a un check "déjà couvert" donc ça ne duplique pas les bougies existantes,
    //  mais ça remplit les bougies manquantes après une déconnexion silencieuse)
    try {
      const iv = _realCandlesState.selectedInterval;
      const p  = _realCandlesState.wsPair || _realCandlesState.selectedPair;
      _backfillRealCandles(p, iv, 30).then(ok => {
        if (ok && _realCandlesState.selectedPair === p) _renderRealCandles();
      });
    } catch(e) {}
  };
  ws.onmessage = (evt) => {
    try {
      const wrap = JSON.parse(evt.data);
      // Stream multi : { stream: 'btcusdt@kline_15m', data: {...} }
      const msg = wrap.data || wrap;  // compat solo-stream
      const streamName = wrap.stream || '';

      if (msg.e === 'kline' && msg.k) {
        // ═══ STREAM KLINE ═══ : OHLCV officiels Binance
        const k = msg.k;
        const ts = +k.t;
        const ohlc = {
          ts: ts,
          o: +k.o, h: +k.h, l: +k.l, c: +k.c,
          v: +k.v, n: +k.n,
          isClosed: !!k.x
        };
        _realCandlesState.wsLastTradeTs = msg.E || Date.now();
        if (_realCandlesState.wsPair === _realCandlesState.selectedPair) {
          // Sync ps.price avec le close officiel
          // [GO MARCHÉ DIRECT · 19/12/2026] sur un ÉCRAN (le serveur décide) le flux ne fait que DESSINER : ni ps.price ni le contrôle du levier
          // (la valeur d'un écran vient du serveur ; avant, la fenêtre ouverte sur un écran écrivait le prix des bots de la copie et lançait la clôture de solvabilité)
          if (!(typeof _rcEcranPage === 'function' && _rcEcranPage())) try {
            const ps = (S && S.pairStates) ? S.pairStates[_realCandlesState.selectedPair] : null;
            if (ps) ps.price = ohlc.c;
            // ★ TEMPS REEL · meme controle sur le close officiel Binance
            if (window._leverageMarginCheck) window._leverageMarginCheck();
          } catch(e) {}
          // Insérer/mettre à jour la bougie correspondante dans S.realCandles
          _upsertKlineCandle(_realCandlesState.selectedPair, _realCandlesState.selectedInterval, ohlc);
          if (typeof _rcRenderThrottled === 'function') _rcRenderThrottled();
        }
      } else if (msg.p && msg.T) {
        // ═══ STREAM TRADE ═══ : prix tick-by-tick (pour ps.price uniquement)
        const price = parseFloat(msg.p);
        if (isFinite(price) && price > 0) {
          _realCandlesState.wsLastTradeTs = msg.T;
          try { if (_realCandlesState.wsPair) _bnLiveTs[_realCandlesState.wsPair] = Date.now(); } catch(e) {}   // [PRIX 12 PAIRES · 26/09/2026]
          if (_realCandlesState.wsPair === _realCandlesState.selectedPair) {
            if (!(typeof _rcEcranPage === 'function' && _rcEcranPage())) try {   // [GO MARCHÉ DIRECT · 19/12/2026] écran : dessin seul (voir le stream kline ci-dessus)
              const ps = (S && S.pairStates) ? S.pairStates[_realCandlesState.selectedPair] : null;
              if (ps) ps.price = price;
              // ★ TEMPS REEL (regle Rams 27/07) · la solvabilite du levier est
              // verifiee A CHAQUE CHANGEMENT DE PRIX, pas sur une horloge :
              // c'est le prix qui cree le risque, c'est donc lui qui doit
              // declencher le controle. Cout nul sans dette (sortie immediate).
              if (window._leverageMarginCheck) window._leverageMarginCheck();
            } catch(e) {}
            // Pour les autres timeframes (pas la sélectionnée), on continue d'aggréger via trades
            // (le stream kline ne couvre que la timeframe courante) — porté par la porte 250 ms/paire
            if (_wsAggGate(_realCandlesState.selectedPair)) _aggregateRealPriceOtherIntervals(_realCandlesState.selectedPair, price, msg.T);
            if (typeof _rcRenderThrottled === 'function') _rcRenderThrottled();
          }
        }
      }
    } catch(e) { /* silent */ }
  };
  ws.onerror = () => {
    _realCandlesState.wsConnected = false;
    _rcUpdateWsBadge();
  };
  ws.onclose = () => {
    _realCandlesState.wsConnected = false;
    _trackWsDisconnect();
    _rcUpdateWsBadge();
    // Reconnect uniquement si le modal est toujours ouvert — [GO MARCHÉ DIRECT] ou le graphe en direct de Marché (_rcOuvert)
    if ((typeof _rcOuvert === 'function' ? _rcOuvert() : !!document.getElementById('realCandlesModal'))) {
      _rcScheduleReconnect();
    }
  };
}

function _rcDisconnectWS() {
  if (_realCandlesState.ws) {
    try { _realCandlesState.ws.onclose = null; _realCandlesState.ws.close(); } catch(e) {}
    _realCandlesState.ws = null;
  }
  _realCandlesState.wsConnected = false;
}

function _rcScheduleReconnect() {
  setTimeout(() => {
    // Reconnect uniquement si modal encore ouvert et même paire — [GO MARCHÉ DIRECT] ou le graphe en direct de Marché
    if (!(typeof _rcOuvert === 'function' ? _rcOuvert() : !!document.getElementById('realCandlesModal'))) return;
    _rcConnectWS(_realCandlesState.selectedPair);
  }, _rcWsRetryDelay);
  _rcWsRetryDelay = Math.min(_RC_WS_MAX_RETRY, _rcWsRetryDelay * 2);
}

// MAJ visuelle du badge "MAJ il y a Xs" — passe en vert "● LIVE WS" quand WS connecté
function _rcUpdateWsBadge() {
  const updEl = document.getElementById('rcLastUpdate');
  if (!updEl) return;
  if (_realCandlesState.wsConnected) {
    updEl.textContent = '● EN DIRECT';   // [GO MARCHÉ DIRECT · 19/12/2026] maquette (avant : « ● LIVE WS »)
    updEl.style.color = 'var(--up)';
  }
  // Sinon _renderRealCandles écrit "MAJ il y a Xs" comme avant
}

window._rcConnectWS = _rcConnectWS;
window._rcDisconnectWS = _rcDisconnectWS;

// [GO MARCHÉ DIRECT · 19/12/2026] (S59) le graphe en direct vit dans Marché (js/18g) : « ouvert » = la fenêtre OU ce graphe, page Marché visible
function _rcOuvert() {
  if (document.getElementById('realCandlesModal')) return true;
  try { return typeof window._mdActif === 'function' && window._mdActif() === true; } catch (e) { return false; }
}
// un ÉCRAN (le serveur décide : 19 _auraCerveau.ecran) : le flux de la fenêtre ne fait que dessiner
function _rcEcranPage() {
  try { const c = window._auraCerveau; return !!(c && typeof c.ecran === 'function' && c.ecran() === true); } catch (e) { return false; }
}
window._rcOuvert = _rcOuvert; window._rcEcranPage = _rcEcranPage;

function closeRealCandlesModal() {
  const modal = document.getElementById('realCandlesModal');
  if (modal) modal.remove();
  if (_realCandlesState.refreshTimer) {
    clearInterval(_realCandlesState.refreshTimer);
    _realCandlesState.refreshTimer = null;
  }
  if (_realCandlesState.animFrameId) {
    cancelAnimationFrame(_realCandlesState.animFrameId);
    _realCandlesState.animFrameId = null;
  }
  // v7.12 LIVRAISON 2 · fermer la connexion WebSocket
  _rcDisconnectWS();
}

function _selectRealCandlesPair(pair) {
  _realCandlesState.selectedPair = pair;
  _realCandlesState.scrollOffset = 0;
  // v7.12 LIVRAISON 2 · changer la souscription WebSocket vers la nouvelle paire
  _rcConnectWS(pair);
  // [GO NETTOYAGE · 18/10/2026] (ETAT n° 28) amorce retirée — avant : _aggregateRealPrice(pair, ps.price) remettait à 0 l'âge du prix réel de la paire choisie
  // v7.12 LIVRAISON 2 · backfill historique Binance si moins de 5 bougies
  try {
    const iv = _realCandlesState.selectedInterval;
    const arr = (S.realCandles && S.realCandles[pair] && S.realCandles[pair][iv]) || [];
    if (arr.length < 5) {
      _backfillRealCandles(pair, iv, 100).then(ok => {
        if (ok && _realCandlesState.selectedPair === pair && _realCandlesState.selectedInterval === iv) {
          _renderRealCandles();
        }
      });
    }
  } catch(e) {}
  // Update buttons styles
  document.querySelectorAll('[data-rc-pair]').forEach(btn => {
    const isActive = btn.getAttribute('data-rc-pair') === pair;
    btn.style.background = isActive ? 'rgba(0,232,122,.15)' : 'var(--s2)';
    btn.style.color = isActive ? 'var(--up)' : 'var(--t2)';
    btn.style.borderColor = isActive ? 'var(--up)' : 'var(--border)';
  });
  _renderRealCandles();
}

function _selectRealCandlesInterval(interval) {
  _realCandlesState.selectedInterval = interval;
  _realCandlesState.scrollOffset = 0;
  // v7.12 LIVRAISON 6 · re-souscrire le WS sur la nouvelle timeframe (stream kline)
  try { _rcConnectWS(_realCandlesState.selectedPair); } catch(e) {}
  // [GO NETTOYAGE · 18/10/2026] (ETAT n° 28) amorce retirée — avant : _aggregateRealPrice(paire, ps.price) remettait à 0 l'âge du prix réel à chaque intervalle choisi
  // v7.12 LIVRAISON 2 · backfill historique si moins de 5 bougies pour cet intervalle
  try {
    const pair = _realCandlesState.selectedPair;
    const arr = (S.realCandles && S.realCandles[pair] && S.realCandles[pair][interval]) || [];
    if (arr.length < 5) {
      _backfillRealCandles(pair, interval, 100).then(ok => {
        if (ok && _realCandlesState.selectedPair === pair && _realCandlesState.selectedInterval === interval) {
          _renderRealCandles();
        }
      });
    }
  } catch(e) {}
  document.querySelectorAll('[data-rc-interval]').forEach(btn => {
    const isActive = btn.getAttribute('data-rc-interval') === interval;
    btn.style.background = isActive ? 'rgba(0,232,122,.15)' : 'var(--s2)';
    btn.style.color = isActive ? 'var(--up)' : 'var(--t2)';
    btn.style.borderColor = isActive ? 'var(--up)' : 'var(--border)';
  });
  _renderRealCandles();
}

// ════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 3 · CALCUL DES INDICATEURS (avec cache)
// ════════════════════════════════════════════════════════════
// Tous les calculs prennent un tableau de closes (et highs/lows pour BB)
// et renvoient un tableau aligné de mêmes longueur (null pour les positions
// où l'indicateur n'a pas assez de données — typiquement les N premières).

// SMA (Simple Moving Average) de période N
function _computeSMA(closes, period) {
  const out = new Array(closes.length).fill(null);
  let sum = 0;
  for (let i = 0; i < closes.length; i++) {
    sum += closes[i];
    if (i >= period) sum -= closes[i - period];
    if (i >= period - 1) out[i] = sum / period;
  }
  return out;
}

// EMA (Exponential Moving Average) de période N
function _computeEMA(closes, period) {
  const out = new Array(closes.length).fill(null);
  if (closes.length === 0) return out;
  const k = 2 / (period + 1);
  let prev = closes[0];
  out[0] = prev;
  for (let i = 1; i < closes.length; i++) {
    prev = closes[i] * k + prev * (1 - k);
    out[i] = prev;
  }
  return out;
}

// RSI (Relative Strength Index) de période N (Wilder's smoothing)
// Renvoie des valeurs entre 0 et 100
function _computeRSI(closes, period) {
  const out = new Array(closes.length).fill(null);
  if (closes.length < period + 1) return out;
  let gain = 0, loss = 0;
  // Première moyenne sur N périodes
  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gain += diff; else loss -= diff;
  }
  let avgGain = gain / period;
  let avgLoss = loss / period;
  out[period] = avgLoss === 0 ? 100 : (100 - 100 / (1 + avgGain / avgLoss));
  // Wilder smoothing pour les suivants
  for (let i = period + 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    const g = diff > 0 ? diff : 0;
    const l = diff < 0 ? -diff : 0;
    avgGain = (avgGain * (period - 1) + g) / period;
    avgLoss = (avgLoss * (period - 1) + l) / period;
    out[i] = avgLoss === 0 ? 100 : (100 - 100 / (1 + avgGain / avgLoss));
  }
  return out;
}

// MACD (12, 26, 9) — renvoie { macd, signal, histogram } chacun aligné
function _computeMACD(closes, fast, slow, signal) {
  const emaFast = _computeEMA(closes, fast || 12);
  const emaSlow = _computeEMA(closes, slow || 26);
  const macd = closes.map((_, i) => {
    if (emaFast[i] == null || emaSlow[i] == null) return null;
    return emaFast[i] - emaSlow[i];
  });
  // EMA(9) sur la ligne MACD pour la signal
  // On filtre les nulls : on commence à calculer la signal seulement après le 1er macd valide
  const signalArr = new Array(macd.length).fill(null);
  const sigPeriod = signal || 9;
  const k = 2 / (sigPeriod + 1);
  let prev = null;
  let count = 0;
  for (let i = 0; i < macd.length; i++) {
    if (macd[i] == null) continue;
    if (prev === null) {
      prev = macd[i];
      count = 1;
      // signal disponible seulement après sigPeriod valeurs valides
      if (count >= sigPeriod) signalArr[i] = prev;
      continue;
    }
    prev = macd[i] * k + prev * (1 - k);
    count++;
    if (count >= sigPeriod) signalArr[i] = prev;
  }
  const histogram = macd.map((m, i) => (m == null || signalArr[i] == null) ? null : m - signalArr[i]);
  return { macd, signal: signalArr, histogram };
}

// Bollinger Bands (20, 2) — renvoie { mid, upper, lower }
function _computeBB(closes, period, mult) {
  const N = period || 20;
  const M = mult || 2;
  const mid = _computeSMA(closes, N);
  const upper = new Array(closes.length).fill(null);
  const lower = new Array(closes.length).fill(null);
  for (let i = N - 1; i < closes.length; i++) {
    const m = mid[i];
    if (m == null) continue;
    let sumSq = 0;
    for (let j = i - N + 1; j <= i; j++) {
      const d = closes[j] - m;
      sumSq += d * d;
    }
    const std = Math.sqrt(sumSq / N);
    upper[i] = m + M * std;
    lower[i] = m - M * std;
  }
  return { mid, upper, lower };
}

// Cache des indicateurs : invalidé quand pair/iv change ou que la longueur du tableau change
// (Pour le streaming live où on ne fait qu'ajouter à la dernière bougie, le cache est ré-invalide
//  uniquement si la longueur change — sinon on recalcule la dernière valeur seulement)
function _getIndicators(arr, pair, iv) {
  if (!arr || arr.length === 0) return null;
  const key = pair + '_' + iv;
  const cache = _realCandlesState._indicCache[key];
  const len = arr.length;
  // Cache hit si même longueur ET le close de la dernière bougie n'a pas changé
  // (on accepte un recalcul si le close live a bougé)
  const lastClose = arr[len - 1].c;
  if (cache && cache.len === len && cache.lastClose === lastClose) {
    return cache.data;
  }
  // Re-calcul complet
  const closes = new Array(len);
  for (let i = 0; i < len; i++) closes[i] = arr[i].c;
  const data = {
    ma20: _computeSMA(closes, 20),
    ema12: _computeEMA(closes, 12),
    rsi14: _computeRSI(closes, 14),
    macd: _computeMACD(closes, 12, 26, 9),
    bb: _computeBB(closes, 20, 2)
  };
  _realCandlesState._indicCache[key] = { len, lastClose, data };
  return data;
}

// Throttle du rendu à 60fps max (16.7ms)
function _rcRenderThrottled() {
  if (_realCandlesState._renderPending) return;
  const now = Date.now();
  const since = now - (_realCandlesState._lastRenderTs || 0);
  const minMs = Number(_realCandlesState.minRenderMs) || 16;   // [GO MARCHÉ DIRECT · 19/12/2026] Marché : 250 ms (batterie), la fenêtre : 16 ms comme avant
  if (since >= minMs) {
    _realCandlesState._lastRenderTs = now;
    _renderRealCandles();
  } else {
    _realCandlesState._renderPending = true;
    setTimeout(() => {
      _realCandlesState._renderPending = false;
      _realCandlesState._lastRenderTs = Date.now();
      _renderRealCandles();
    }, minMs - since);
  }
}
window._rcRenderThrottled = _rcRenderThrottled;

function _renderRealCandles() {
  const pair = _realCandlesState.selectedPair;
  const interval = _realCandlesState.selectedInterval;
  const canvas = document.getElementById('realCandlesCanvas');
  if (!canvas) return;

  // Update info bar
  const ps = (S.pairStates || {})[pair];
  const cfg = (PAIRS || {})[pair];
  const priceEl = document.getElementById('rcCurrentPrice');
  const updEl = document.getElementById('rcLastUpdate');
  if (priceEl && ps && cfg) {
    const priceStr = pxTxt(pair, ps.price);
    const pnl = ps.pnl24h || 0;
    const pnlCol = pnl >= 0 ? 'var(--up)' : 'var(--down)';
    priceEl.innerHTML = `<span style="color:${cfg.color}">${pair}</span> ${priceStr} <span style="color:${pnlCol};font-size:9px;">${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}%</span>`;
  }
  if (updEl) {
    if (_realCandlesState.wsConnected) {
      updEl.textContent = '● EN DIRECT';   // [GO MARCHÉ DIRECT · 19/12/2026] maquette (avant : « ● LIVE WS »)
      updEl.style.color = 'var(--up)';
    } else {
      const ageMs = Date.now() - (typeof _lastRealPriceTs !== 'undefined' ? _lastRealPriceTs : 0);
      const ageSec = Math.floor(ageMs / 1000);
      if (ageSec < 60) updEl.textContent = `MAJ il y a ${ageSec}s`;
      else if (ageSec < 3600) updEl.textContent = `MAJ il y a ${Math.floor(ageSec/60)}min`;
      else updEl.textContent = `MAJ > 1h`;
      updEl.style.color = ageSec < 30 ? 'var(--up)' : ageSec < 90 ? 'var(--gold)' : 'var(--down)';
    }
  }

  // Get candles
  const arr = (S.realCandles && S.realCandles[pair] && S.realCandles[pair][interval]) || [];

  // Update stats
  const countEl = document.getElementById('rcCount');
  const oldestEl = document.getElementById('rcOldest');
  if (countEl) countEl.textContent = arr.length + ' bougies';
  if (oldestEl) {
    if (arr.length > 0) {
      const ageMin = Math.floor((Date.now() - arr[0].ts) / 60000);
      if (ageMin < 60) oldestEl.textContent = `Plus ancienne il y a ${ageMin} min`;
      else if (ageMin < 1440) oldestEl.textContent = `Plus ancienne il y a ${Math.floor(ageMin/60)}h`;
      else oldestEl.textContent = `Plus ancienne il y a ${Math.floor(ageMin/1440)}j`;
    } else {
      oldestEl.textContent = 'Aucune donnée';
    }
  }

  // ═══ DPR + dimensions de base ═══
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || 380;

  // ═══ LAYOUT DYNAMIQUE selon les toggles actifs ═══
  // Zones empilées : Price chart · Volume · RSI · MACD · Time labels
  const padTop = 12, padBottomTime = 18, padLeft = 4, padRight = 56;
  const showVolume = !!_realCandlesState.showVolume;
  const showRSI    = !!_realCandlesState.showRSI;
  const showMACD   = !!_realCandlesState.showMACD;
  // [GO MARCHÉ DIRECT · 19/12/2026] (S59) _realCandlesState.hauteur (px CSS, posée par js/18g = la place de l'écran du moment) : le graphe la remplit,
  // volume et panneaux en proportion ; sans elle (la fenêtre) : 40 / 50 / 50 et 200 px de prix, comme avant
  const _hC = Number(_realCandlesState.hauteur) || 0, _bas = _hC > 0 && _hC < 320;   // écran bas (téléphone couché) : panneaux plus fins pour tenir
  const volH  = showVolume ? (_hC ? Math.max(_bas ? 24 : 40, Math.round(_hC * 0.09)) : 40) : 0;
  const rsiH  = showRSI    ? (_hC ? Math.max(_bas ? 32 : 50, Math.round(_hC * 0.12)) : 50) : 0;
  const macdH = showMACD   ? (_hC ? Math.max(_bas ? 32 : 50, Math.round(_hC * 0.12)) : 50) : 0;
  const gap = 6;
  // Hauteur de la zone bougies (priorité : ce qui reste après volume/rsi/macd)
  const minPriceH = _bas ? 70 : 100;
  const subTotal = (showVolume ? volH + gap : 0) + (showRSI ? rsiH + gap : 0) + (showMACD ? macdH + gap : 0);
  const priceH = _hC ? Math.max(minPriceH, _hC - padTop - subTotal - padBottomTime) : Math.max(minPriceH, 200);   // hauteur du chart prix
  const cssH = padTop + priceH + subTotal + padBottomTime;

  // Adapter le canvas
  if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
    canvas.width  = cssW * dpr;
    canvas.height = cssH * dpr;
  }
  canvas.style.height = cssH + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const W = cssW;
  const H = cssH;

  // Clear
  ctx.fillStyle = '#0a0e15';
  ctx.fillRect(0, 0, W, H);

  if (arr.length === 0) {
    ctx.fillStyle = '#5a6172';
    ctx.font = '12px ui-sans-serif, system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Pas encore de bougies pour ' + pair, W/2, H/2 - 8);
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = '#3a4152';
    ctx.fillText('Patience · 1ère bougie ' + interval + ' dans quelques minutes', W/2, H/2 + 12);
    return;
  }

  // ═══ Coordonnées Y des panels ═══
  const priceTop = padTop;
  const priceBot = priceTop + priceH;
  const volTop  = showVolume ? priceBot + gap : null;
  const volBot  = showVolume ? volTop + volH : null;
  const rsiTop  = showRSI    ? (showVolume ? volBot + gap : priceBot + gap) : null;
  const rsiBot  = showRSI    ? rsiTop + rsiH : null;
  const macdTop = showMACD   ? (rsiBot ?? volBot ?? priceBot) + gap : null;
  const macdBot = showMACD   ? macdTop + macdH : null;

  const chartW = W - padLeft - padRight;
  const rightMargin = Math.floor(chartW * 0.18);
  const candleAreaW = chartW - rightMargin;

  // ═══ Largeur des bougies + nombre visible (cap 2 mm) ═══
  const PX_PER_MM = 96 / 25.4;
  const MAX_CANDLE_PX = Math.round(2 * PX_PER_MM);   // ≈ 8 px
  const targetCandleW = 3;
  const baseFitCount = Math.floor(candleAreaW / (targetCandleW + 1));
  const visibleCount = Math.max(3, Math.min(arr.length, Math.floor(baseFitCount / _realCandlesState.zoomLevel)));
  const candleW = Math.max(1, Math.min(MAX_CANDLE_PX, Math.floor(candleAreaW / visibleCount) - 1));

  // ═══ Scroll horizontal ═══
  const maxOffset = Math.max(0, arr.length - visibleCount);
  if (_realCandlesState.scrollOffset > maxOffset) _realCandlesState.scrollOffset = maxOffset;
  if (_realCandlesState.scrollOffset < 0) _realCandlesState.scrollOffset = 0;

  const endIdx = arr.length - _realCandlesState.scrollOffset;
  const startIdx = Math.max(0, endIdx - visibleCount);
  const visible = arr.slice(startIdx, endIdx);
  if (visible.length === 0) return;

  // ═══ INDICATEURS (cache global) ═══
  const indic = _getIndicators(arr, pair, interval);
  // Slices alignées avec la fenêtre visible
  const maPoints   = (_realCandlesState.showMA   && indic) ? indic.ma20.slice(startIdx, endIdx)  : null;
  const emaPoints  = (_realCandlesState.showEMA  && indic) ? indic.ema12.slice(startIdx, endIdx) : null;
  const bbPoints   = (_realCandlesState.showBB   && indic) ? {
    mid:   indic.bb.mid.slice(startIdx, endIdx),
    upper: indic.bb.upper.slice(startIdx, endIdx),
    lower: indic.bb.lower.slice(startIdx, endIdx)
  } : null;
  const rsiPoints  = (_realCandlesState.showRSI  && indic) ? indic.rsi14.slice(startIdx, endIdx) : null;
  const macdData   = (_realCandlesState.showMACD && indic) ? {
    macd:  indic.macd.macd.slice(startIdx, endIdx),
    sig:   indic.macd.signal.slice(startIdx, endIdx),
    hist:  indic.macd.histogram.slice(startIdx, endIdx)
  } : null;

  // ═══ Échelle des prix (autoscale, inclut MA/EMA/BB si visibles) ═══
  let minP = Infinity, maxP = -Infinity;
  visible.forEach(k => {
    if (k.l < minP) minP = k.l;
    if (k.h > maxP) maxP = k.h;
  });
  const extendRange = (v) => { if (v != null && isFinite(v)) { if (v < minP) minP = v; if (v > maxP) maxP = v; } };
  if (maPoints)  maPoints.forEach(extendRange);
  if (emaPoints) emaPoints.forEach(extendRange);
  if (bbPoints) {
    bbPoints.upper.forEach(extendRange);
    bbPoints.lower.forEach(extendRange);
  }
  let range = maxP - minP;
  if (range === 0 || range / minP < 0.001) {
    range = Math.max(minP * 0.002, 1e-9);
    const center = (minP + maxP) / 2;
    minP = center - range / 2;
    maxP = center + range / 2;
  }
  const vPad = range * 0.06;
  minP -= vPad;
  maxP += vPad;
  range = maxP - minP;

  const startX = padLeft;
  const priceToY = (p) => priceTop + priceH * (1 - (p - minP) / range);
  const yToPrice = (y) => maxP - ((y - priceTop) / priceH) * range;

  // ═══ Grille horizontale du chart prix (4 lignes) ═══
  ctx.strokeStyle = 'rgba(120,130,150,.08)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const y = priceTop + (priceH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(W - padRight, y);
    ctx.stroke();
  }
  // Bordure droite (séparateur prix)
  ctx.strokeStyle = 'rgba(120,130,150,.15)';
  ctx.beginPath();
  ctx.moveTo(W - padRight, priceTop);
  ctx.lineTo(W - padRight, H - padBottomTime);
  ctx.stroke();

  // ═══ Étiquettes des prix (5 niveaux) ═══
  ctx.fillStyle = '#7a8192';
  ctx.font = '9px ui-monospace, monospace';
  ctx.textAlign = 'left';
  for (let i = 0; i <= 4; i++) {
    const y = priceTop + (priceH / 4) * i;
    const p = maxP - (range / 4) * i;
    const lbl = pxTxt(pair, p);
    ctx.fillText(lbl, W - padRight + 4, y + 3);
  }

  // ═══ AFFICHAGE selon mode ═══
  if (_realCandlesState.viewMode === 'line') {
    ctx.beginPath();
    visible.forEach((k, i) => {
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = priceToY(k.c);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#38d4f5';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    const grad = ctx.createLinearGradient(0, priceTop, 0, priceBot);
    grad.addColorStop(0, 'rgba(56,212,245,.18)');
    grad.addColorStop(1, 'rgba(56,212,245,.01)');
    ctx.fillStyle = grad;
    ctx.lineTo(startX + (visible.length - 1) * (candleW + 1) + candleW / 2, priceBot);
    ctx.lineTo(startX, priceBot);
    ctx.closePath();
    ctx.fill();
  } else {
    visible.forEach((k, i) => {
      const x = startX + i * (candleW + 1);
      const xCenter = x + candleW / 2;
      const yHigh  = priceToY(k.h);
      const yLow   = priceToY(k.l);
      const yOpen  = priceToY(k.o);
      const yClose = priceToY(k.c);
      const isUp = k.c >= k.o;
      const color = isUp ? '#00e87a' : '#ff3d6b';
      const isLast = (i === visible.length - 1) && (_realCandlesState.scrollOffset === 0);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(xCenter, yHigh);
      ctx.lineTo(xCenter, yLow);
      ctx.stroke();
      const bodyTop = Math.min(yOpen, yClose);
      const bodyH = Math.max(1, Math.abs(yClose - yOpen));
      if (isLast) {
        const phase = (Math.sin(_realCandlesState.pulsePhase) + 1) / 2;
        ctx.fillStyle = color;
        ctx.fillRect(x, bodyTop, candleW, bodyH);
        ctx.strokeStyle = isUp ? `rgba(0,232,122,${0.4 + phase*0.6})` : `rgba(255,61,107,${0.4 + phase*0.6})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 0.5, bodyTop - 0.5, candleW + 1, bodyH + 1);
        ctx.shadowBlur = 8 + phase * 6;
        ctx.shadowColor = color;
        ctx.fillRect(x, bodyTop, candleW, bodyH);
        ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = color;
        ctx.fillRect(x, bodyTop, candleW, bodyH);
      }
    });
  }

  // ═══ OVERLAY · Bollinger Bands (avant MA/EMA pour qu'elles passent au-dessus) ═══
  if (bbPoints) {
    // Aire entre upper et lower
    ctx.save();
    ctx.beginPath();
    let started = false;
    visible.forEach((k, i) => {
      const v = bbPoints.upper[i];
      if (v == null) return;
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = priceToY(v);
      if (!started) { ctx.moveTo(x, y); started = true; }
      else ctx.lineTo(x, y);
    });
    // Retour par lower (à l'envers)
    for (let i = visible.length - 1; i >= 0; i--) {
      const v = bbPoints.lower[i];
      if (v == null) continue;
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = priceToY(v);
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(94,234,212,.06)';
    ctx.fill();
    // Ligne supérieure
    const drawBBLine = (key, opacity) => {
      ctx.beginPath();
      let st = false;
      visible.forEach((k, i) => {
        const v = bbPoints[key][i];
        if (v == null) return;
        const x = startX + i * (candleW + 1) + candleW / 2;
        const y = priceToY(v);
        if (!st) { ctx.moveTo(x, y); st = true; }
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = `rgba(94,234,212,${opacity})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };
    drawBBLine('upper', 0.7);
    drawBBLine('lower', 0.7);
    drawBBLine('mid',   0.4);
    ctx.restore();
  }

  // ═══ OVERLAY · MA20 ═══
  if (maPoints) {
    ctx.strokeStyle = '#f5c842';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    let started = false;
    visible.forEach((k, i) => {
      const v = maPoints[i];
      if (v == null) return;
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = priceToY(v);
      if (!started) { ctx.moveTo(x, y); started = true; }
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  // ═══ OVERLAY · EMA12 ═══
  if (emaPoints) {
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    let started = false;
    visible.forEach((k, i) => {
      const v = emaPoints[i];
      if (v == null) return;
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = priceToY(v);
      if (!started) { ctx.moveTo(x, y); started = true; }
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  // ═══ ZONE VOLUME ═══
  if (showVolume) {
    ctx.fillStyle = 'rgba(120,130,150,.04)';
    ctx.fillRect(padLeft, volTop, chartW, volH);
    let maxV = 0;
    visible.forEach(k => {
      const v = (typeof k.v === 'number' && isFinite(k.v) && k.v > 0) ? k.v : Math.abs((k.c||0)-(k.o||0));
      if (v > maxV) maxV = v;
    });
    if (maxV > 0) {
      visible.forEach((k, i) => {
        const v = (typeof k.v === 'number' && isFinite(k.v) && k.v > 0) ? k.v : Math.abs((k.c||0)-(k.o||0));
        const x = startX + i * (candleW + 1);
        const barH = Math.max(1, (v / maxV) * (volH - 2));
        const isUp = k.c >= k.o;
        ctx.fillStyle = isUp ? 'rgba(0,232,122,.45)' : 'rgba(255,61,107,.45)';
        ctx.fillRect(x, volBot - barH, candleW, barH);
      });
    }
    ctx.fillStyle = '#5a6172';
    ctx.font = '8px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Vol', padLeft + 2, volTop + 8);
  }

  // ═══ ZONE RSI ═══
  if (showRSI && rsiPoints) {
    ctx.fillStyle = 'rgba(120,130,150,.04)';
    ctx.fillRect(padLeft, rsiTop, chartW, rsiH);
    // Lignes 30 et 70 (zones surachat/survente)
    const yLine = (val) => rsiTop + rsiH * (1 - val / 100);
    ctx.strokeStyle = 'rgba(245,200,66,.25)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(padLeft, yLine(70)); ctx.lineTo(W - padRight, yLine(70)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(padLeft, yLine(30)); ctx.lineTo(W - padRight, yLine(30)); ctx.stroke();
    ctx.setLineDash([]);
    // Ligne RSI
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    let st = false;
    visible.forEach((k, i) => {
      const v = rsiPoints[i];
      if (v == null) return;
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = yLine(v);
      if (!st) { ctx.moveTo(x, y); st = true; }
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    // Étiquettes 30/70 + valeur courante
    ctx.fillStyle = '#7a8192';
    ctx.font = '8px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('70', W - padRight + 4, yLine(70) + 3);
    ctx.fillText('30', W - padRight + 4, yLine(30) + 3);
    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 8px ui-monospace, monospace';
    ctx.fillText('RSI', padLeft + 2, rsiTop + 8);
    const lastRsi = rsiPoints.filter(v => v != null).slice(-1)[0];
    if (lastRsi != null) ctx.fillText(lastRsi.toFixed(1), padLeft + 28, rsiTop + 8);
  }

  // ═══ ZONE MACD ═══
  if (showMACD && macdData) {
    ctx.fillStyle = 'rgba(120,130,150,.04)';
    ctx.fillRect(padLeft, macdTop, chartW, macdH);
    // Échelle dynamique : centre = 0, range = max(|hist|, |macd|, |sig|) sur la fenêtre
    let maxAbs = 0;
    for (let i = 0; i < visible.length; i++) {
      const a = macdData.macd[i], b = macdData.sig[i], c = macdData.hist[i];
      [a, b, c].forEach(v => { if (v != null && Math.abs(v) > maxAbs) maxAbs = Math.abs(v); });
    }
    if (maxAbs === 0) maxAbs = 1;
    const macdY = (v) => macdTop + macdH/2 - (v / maxAbs) * (macdH/2 - 4);
    // Ligne 0
    ctx.strokeStyle = 'rgba(120,130,150,.25)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(padLeft, macdTop + macdH/2); ctx.lineTo(W - padRight, macdTop + macdH/2); ctx.stroke();
    ctx.setLineDash([]);
    // Histogramme
    visible.forEach((k, i) => {
      const h = macdData.hist[i];
      if (h == null) return;
      const x = startX + i * (candleW + 1);
      const yMid = macdTop + macdH/2;
      const y = macdY(h);
      ctx.fillStyle = h >= 0 ? 'rgba(0,232,122,.55)' : 'rgba(255,61,107,.55)';
      ctx.fillRect(x, Math.min(y, yMid), candleW, Math.abs(y - yMid) || 1);
    });
    // Ligne MACD
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    let st = false;
    visible.forEach((k, i) => {
      const v = macdData.macd[i];
      if (v == null) return;
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = macdY(v);
      if (!st) { ctx.moveTo(x, y); st = true; }
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    // Ligne Signal
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    st = false;
    visible.forEach((k, i) => {
      const v = macdData.sig[i];
      if (v == null) return;
      const x = startX + i * (candleW + 1) + candleW / 2;
      const y = macdY(v);
      if (!st) { ctx.moveTo(x, y); st = true; }
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    // Label
    ctx.fillStyle = '#ec4899';
    ctx.font = 'bold 8px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('MACD(12,26,9)', padLeft + 2, macdTop + 8);
  }

  // ═══ Ligne horizontale du prix actuel ═══
  const lastVisible = visible[visible.length - 1];
  if (lastVisible) {
    const lastClose = lastVisible.c;
    const lastY = priceToY(lastClose);
    const isLastUp = lastVisible.c >= lastVisible.o;
    const lineCol = isLastUp ? '#00e87a' : '#ff3d6b';
    ctx.save();
    ctx.strokeStyle = lineCol + 'aa';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(padLeft, lastY);
    ctx.lineTo(W - padRight, lastY);
    ctx.stroke();
    ctx.restore();
    const priceLbl = pxTxt(pair, lastClose);
    ctx.font = 'bold 10px ui-monospace, monospace';
    const lblW = Math.max(50, ctx.measureText(priceLbl).width + 8);
    const lblH = 14;
    const lblY = Math.max(priceTop, Math.min(priceBot - lblH, lastY - lblH/2));
    ctx.fillStyle = lineCol;
    ctx.fillRect(W - padRight, lblY, lblW, lblH);
    ctx.fillStyle = '#0a0e15';
    ctx.textAlign = 'left';
    ctx.fillText(priceLbl, W - padRight + 4, lblY + 10);
    if (_realCandlesState.scrollOffset === 0) {
      const lastCandleX = startX + (visible.length - 1) * (candleW + 1) + candleW / 2;
      const phase = (Math.sin(_realCandlesState.pulsePhase) + 1) / 2;
      ctx.fillStyle = lineCol;
      ctx.shadowBlur = 6 + phase * 8;
      ctx.shadowColor = lineCol;
      ctx.beginPath();
      ctx.arc(lastCandleX, lastY, 2 + phase * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // ═══ CROSSHAIR + TOOLTIP (avec prix exact à la position Y) ═══
  const cx = _realCandlesState.crosshairX;
  const cy = _realCandlesState.crosshairY;
  const inChart = cx >= padLeft && cx <= W - padRight && cy >= padTop && cy <= H - padBottomTime;
  if (inChart) {
    const relX = cx - startX;
    const idx = Math.max(0, Math.min(visible.length - 1, Math.floor(relX / (candleW + 1))));
    const k = visible[idx];
    if (k) {
      const xC = startX + idx * (candleW + 1) + candleW / 2;
      ctx.save();
      ctx.strokeStyle = 'rgba(200,210,230,.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      // Verticale (traverse tous les panels)
      ctx.beginPath();
      ctx.moveTo(xC, priceTop);
      ctx.lineTo(xC, H - padBottomTime);
      ctx.stroke();
      // Horizontale (seulement dans le panel survolé)
      let activePanelTop = null, activePanelBot = null, activePanelLabel = null;
      if (cy >= priceTop && cy <= priceBot) {
        activePanelTop = priceTop; activePanelBot = priceBot;
        // Prix exact à la position Y
        const priceAtY = yToPrice(cy);
        activePanelLabel = pxTxt(pair, priceAtY);
      } else if (showVolume && cy >= volTop && cy <= volBot) {
        activePanelTop = volTop; activePanelBot = volBot;
      } else if (showRSI && cy >= rsiTop && cy <= rsiBot) {
        activePanelTop = rsiTop; activePanelBot = rsiBot;
        const rsiVal = (1 - (cy - rsiTop) / rsiH) * 100;
        activePanelLabel = rsiVal.toFixed(1);
      } else if (showMACD && cy >= macdTop && cy <= macdBot) {
        activePanelTop = macdTop; activePanelBot = macdBot;
      }
      if (activePanelTop != null) {
        ctx.beginPath();
        ctx.moveTo(padLeft, cy);
        ctx.lineTo(W - padRight, cy);
        ctx.stroke();
      }
      ctx.restore();
      // Badge prix Y dans la marge droite
      if (activePanelLabel) {
        ctx.font = 'bold 10px ui-monospace, monospace';
        const lblW = Math.max(50, ctx.measureText(activePanelLabel).width + 8);
        const lblH = 14;
        const lblY = Math.max(activePanelTop, Math.min(activePanelBot - lblH, cy - lblH/2));
        ctx.fillStyle = 'rgba(200,210,230,.85)';
        ctx.fillRect(W - padRight, lblY, lblW, lblH);
        ctx.fillStyle = '#0a0e15';
        ctx.textAlign = 'left';
        ctx.fillText(activePanelLabel, W - padRight + 4, lblY + 10);
      }
      // Tooltip OHLC (toujours sur le chart prix)
      const fmtP = (v) => pxTxt(pair, v);
      const tipLines = [
        new Date(k.ts).toLocaleString('fr', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }),
        'O ' + fmtP(k.o),
        'H ' + fmtP(k.h),
        'L ' + fmtP(k.l),
        'C ' + fmtP(k.c)
      ];
      if (typeof k.v === 'number' && isFinite(k.v)) tipLines.push('V ' + (k.v >= 1000 ? (k.v/1000).toFixed(1)+'k' : k.v.toFixed(0)));
      // Ajouter MA/EMA/RSI à la valeur de la bougie hover
      if (maPoints && maPoints[idx] != null)  tipLines.push('MA ' + fmtP(maPoints[idx]));
      if (emaPoints && emaPoints[idx] != null) tipLines.push('EMA ' + fmtP(emaPoints[idx]));
      if (rsiPoints && rsiPoints[idx] != null) tipLines.push('RSI ' + rsiPoints[idx].toFixed(1));
      ctx.font = 'bold 9px ui-monospace, monospace';
      let tipW = 0;
      tipLines.forEach(l => { const w = ctx.measureText(l).width; if (w > tipW) tipW = w; });
      tipW += 10;
      const tipH = tipLines.length * 11 + 6;
      let tipX = xC + 8;
      if (tipX + tipW > W - padRight - 2) tipX = xC - tipW - 8;
      let tipY = priceTop + 4;
      ctx.fillStyle = 'rgba(15,20,30,.92)';
      ctx.strokeStyle = 'rgba(120,130,150,.4)';
      ctx.lineWidth = 1;
      ctx.fillRect(tipX, tipY, tipW, tipH);
      ctx.strokeRect(tipX, tipY, tipW, tipH);
      const isUp = k.c >= k.o;
      ctx.textAlign = 'left';
      tipLines.forEach((l, i) => {
        if (i === 0) ctx.fillStyle = '#c0c8d8';
        else if (l.startsWith('C ')) ctx.fillStyle = isUp ? '#00e87a' : '#ff3d6b';
        else if (l.startsWith('MA ')) ctx.fillStyle = '#f5c842';
        else if (l.startsWith('EMA ')) ctx.fillStyle = '#a78bfa';
        else if (l.startsWith('RSI ')) ctx.fillStyle = '#fb923c';
        else ctx.fillStyle = '#8895a8';
        ctx.fillText(l, tipX + 5, tipY + 11 + i * 11);
      });
    }
  }

  // ═══ Étiquettes temporelles ═══
  ctx.fillStyle = '#5a6172';
  ctx.font = '9px ui-monospace, monospace';
  if (visible.length > 0) {
    const fmtT = (ts) => {
      const d = new Date(ts);
      if (interval === '1j') {
        return d.getDate().toString().padStart(2,'0') + '/' + (d.getMonth()+1).toString().padStart(2,'0');
      }
      if (interval === '4h') {
        return d.getDate().toString().padStart(2,'0') + '/' + (d.getMonth()+1).toString().padStart(2,'0') + ' ' + d.getHours().toString().padStart(2,'0') + 'h';
      }
      return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
    };
    ctx.textAlign = 'left';
    ctx.fillText(fmtT(visible[0].ts), startX, H - 4);
    ctx.textAlign = 'right';
    const lastX = startX + (visible.length - 1) * (candleW + 1) + candleW;
    ctx.fillText(fmtT(visible[visible.length - 1].ts), lastX, H - 4);
  }

  // ═══ Indicateurs de scroll ═══
  if (_realCandlesState.scrollOffset > 0) {
    ctx.fillStyle = 'rgba(0,232,122,.7)';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('→ +' + _realCandlesState.scrollOffset, W - padRight - 2, priceTop + 8);
  }
  if (startIdx === 0 && arr.length > visibleCount) {
    ctx.fillStyle = 'rgba(245,166,35,.7)';
    ctx.font = 'bold 9px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('|◄ DÉBUT', startX + 2, priceTop + 8);
  }

  // ═══ Légende des indicateurs actifs (chart prix uniquement) ═══
  const legend = [];
  if (_realCandlesState.showMA)  legend.push(['#f5c842', 'MA20']);
  if (_realCandlesState.showEMA) legend.push(['#a78bfa', 'EMA12']);
  if (_realCandlesState.showBB)  legend.push(['#5eead4', 'BB(20,2)']);
  if (legend.length) {
    ctx.font = 'bold 9px ui-monospace, monospace';
    ctx.textAlign = 'left';
    let lx = padLeft + 60;
    legend.forEach(([col, lbl]) => {
      ctx.fillStyle = col;
      ctx.fillText('— ' + lbl, lx, priceTop + 8);
      lx += ctx.measureText('— ' + lbl).width + 10;
    });
  }
}

// ═══ Toggle vue Bougies / Ligne ═══
function _rcSetView(mode) {
  _realCandlesState.viewMode = mode;
  // MAJ visuel des boutons
  const btnC = document.getElementById('rcViewBtnCandles');
  const btnL = document.getElementById('rcViewBtnLine');
  if (btnC) {
    const active = (mode === 'candles');
    btnC.style.background = active ? 'rgba(0,232,122,.15)' : 'var(--s2)';
    btnC.style.borderColor = active ? 'var(--up)' : 'var(--border)';
    btnC.style.color = active ? 'var(--up)' : 'var(--t2)';
  }
  if (btnL) {
    const active = (mode === 'line');
    btnL.style.background = active ? 'rgba(0,232,122,.15)' : 'var(--s2)';
    btnL.style.borderColor = active ? 'var(--up)' : 'var(--border)';
    btnL.style.color = active ? 'var(--up)' : 'var(--t2)';
  }
  _renderRealCandles();
}

// ═══ Animation pulse continue (Q1:A) ═══
function _rcAnimateLive() {
  // Tick sur le canvas seulement si modal ouvert
  const modal = document.getElementById('realCandlesModal');
  if (!modal) {
    _realCandlesState.animFrameId = null;
    return;
  }
  _realCandlesState.pulsePhase += 0.08;  // vitesse de pulsation
  // On redessine seulement si pas en train de drag (pour éviter conflit)
  if (!_realCandlesState.isDragging) _renderRealCandles();
  _realCandlesState.animFrameId = requestAnimationFrame(_rcAnimateLive);
}

// ═══ Contrôles zoom ═══
function _rcZoomChange(factor) {
  _realCandlesState.zoomLevel = Math.max(0.3, Math.min(4.0, _realCandlesState.zoomLevel * factor));
  _renderRealCandles();
}
function _rcZoomReset() {
  _realCandlesState.zoomLevel = 1.0;
  _realCandlesState.scrollOffset = 0;
  _renderRealCandles();
}

// ═══ Drag horizontal ═══
function _rcDragStart(e) {
  _realCandlesState.isDragging = true;
  const x = (e.touches ? e.touches[0].clientX : e.clientX);
  _realCandlesState.dragStartX = x;
  _realCandlesState.dragStartOffset = _realCandlesState.scrollOffset;
  const canvas = document.getElementById('realCandlesCanvas');
  if (canvas) canvas.style.cursor = 'grabbing';
}
function _rcDragMove(e) {
  // v7.12 LIVRAISON 2 · met à jour la position du crosshair systématiquement
  const canvas = document.getElementById('realCandlesCanvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const clientX = (e.touches ? e.touches[0].clientX : e.clientX);
  const clientY = (e.touches ? e.touches[0].clientY : e.clientY);
  _realCandlesState.crosshairX = clientX - rect.left;
  _realCandlesState.crosshairY = clientY - rect.top;

  if (_realCandlesState.isDragging) {
    if (e.cancelable) e.preventDefault();
    const dx = clientX - _realCandlesState.dragStartX;
    const cssW = canvas.clientWidth || 380;
    const chartW = cssW - 4 - 56;
    const candleAreaW = chartW - Math.floor(chartW * 0.18);
    // v7.12 LIVRAISON 2 · même plafond 2 mm que dans _renderRealCandles
    const PX_PER_MM = 96 / 25.4;
    const MAX_CANDLE_PX = Math.round(2 * PX_PER_MM);
    const targetCandleW = 3;
    const baseFitCount = Math.floor(candleAreaW / (targetCandleW + 1));
    const visibleCount = Math.max(3, Math.floor(baseFitCount / _realCandlesState.zoomLevel));
    const candleW = Math.max(1, Math.min(MAX_CANDLE_PX, Math.floor(candleAreaW / visibleCount) - 1));
    const dxCandles = Math.round(dx / (candleW + 1));
    _realCandlesState.scrollOffset = Math.max(0, _realCandlesState.dragStartOffset + dxCandles);
  }
  _renderRealCandles();
}
function _rcDragEnd() {
  _realCandlesState.isDragging = false;
  const canvas = document.getElementById('realCandlesCanvas');
  if (canvas) canvas.style.cursor = 'grab';
}

// v7.12 LIVRAISON 2 · efface le crosshair quand la souris quitte le canvas
function _rcMouseLeave() {
  _realCandlesState.isDragging = false;
  _realCandlesState.crosshairX = -1;
  _realCandlesState.crosshairY = -1;
  const canvas = document.getElementById('realCandlesCanvas');
  if (canvas) canvas.style.cursor = 'grab';
  _renderRealCandles();
}
window._rcMouseLeave = _rcMouseLeave;

// v7.12 LIVRAISON 2 · D/E · toggle pour VOL / MA / EMA
function _rcToggle(key) {
  if (!_realCandlesState.hasOwnProperty(key)) return;
  _realCandlesState[key] = !_realCandlesState[key];
  // MAJ visuel des boutons
  const map = {
    showVolume:'rcVolBtn', showMA:'rcMABtn', showEMA:'rcEMABtn',
    showBB:'rcBBBtn', showRSI:'rcRSIBtn', showMACD:'rcMACDBtn'
  };
  const palette = {
    showVolume:['#38d4f5','rgba(56,212,245,.15)'],
    showMA:['#f5c842','rgba(245,200,66,.15)'],
    showEMA:['#a78bfa','rgba(167,139,250,.15)'],
    showBB:['#5eead4','rgba(94,234,212,.15)'],
    showRSI:['#fb923c','rgba(251,146,60,.15)'],
    showMACD:['#ec4899','rgba(236,72,153,.15)']
  };
  const btn = document.getElementById(map[key]);
  if (btn) {
    const on = _realCandlesState[key];
    const [col, bg] = palette[key];
    btn.style.background = on ? bg : 'var(--s2)';
    btn.style.borderColor = on ? col : 'var(--border)';
    btn.style.color = on ? col : 'var(--t2)';
  }
  // Persister les toggles à chaque changement
  _rcSaveToggles();
  _renderRealCandles();
}
window._rcToggle = _rcToggle;

// ════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 3 · PERSISTANCE des toggles d'indicateurs
// ════════════════════════════════════════════════════════════
const _RC_TOGGLE_KEYS = ['showVolume','showMA','showEMA','showBB','showRSI','showMACD'];
function _rcSaveToggles() {
  try {
    const obj = {};
    _RC_TOGGLE_KEYS.forEach(k => obj[k] = !!_realCandlesState[k]);
    localStorage.setItem('rc_toggles_v1', JSON.stringify(obj));
  } catch(e) {}
}
function _rcLoadToggles() {
  try {
    const raw = localStorage.getItem('rc_toggles_v1');
    if (!raw) return;
    const obj = JSON.parse(raw);
    _RC_TOGGLE_KEYS.forEach(k => {
      if (typeof obj[k] === 'boolean') _realCandlesState[k] = obj[k];
    });
  } catch(e) {}
}
// Appliquer le visuel des boutons selon l'état chargé
function _rcApplyTogglesVisuals() {
  const map = {
    showVolume:'rcVolBtn', showMA:'rcMABtn', showEMA:'rcEMABtn',
    showBB:'rcBBBtn', showRSI:'rcRSIBtn', showMACD:'rcMACDBtn'
  };
  const palette = {
    showVolume:['#38d4f5','rgba(56,212,245,.15)'],
    showMA:['#f5c842','rgba(245,200,66,.15)'],
    showEMA:['#a78bfa','rgba(167,139,250,.15)'],
    showBB:['#5eead4','rgba(94,234,212,.15)'],
    showRSI:['#fb923c','rgba(251,146,60,.15)'],
    showMACD:['#ec4899','rgba(236,72,153,.15)']
  };
  _RC_TOGGLE_KEYS.forEach(k => {
    const btn = document.getElementById(map[k]);
    if (!btn) return;
    const on = _realCandlesState[k];
    const [col, bg] = palette[k];
    btn.style.background = on ? bg : 'var(--s2)';
    btn.style.borderColor = on ? col : 'var(--border)';
    btn.style.color = on ? col : 'var(--t2)';
  });
}
window._rcSaveToggles = _rcSaveToggles;
window._rcLoadToggles = _rcLoadToggles;
window._rcApplyTogglesVisuals = _rcApplyTogglesVisuals;

// v7.12 LIVRAISON 2 · G · reset des bougies de la paire/intervalle courants
// v7.12 LIVRAISON 5 · DIAGNOSTIC · affiche un overlay avec tout l'état pour debug
function _rcDebugDump() {
  const pair = _realCandlesState.selectedPair;
  const iv = _realCandlesState.selectedInterval;
  const arr = (S.realCandles && S.realCandles[pair] && S.realCandles[pair][iv]) || [];
  const ps = (S.pairStates || {})[pair] || {};
  const last = arr.length > 0 ? arr[arr.length - 1] : null;
  const prev = arr.length > 1 ? arr[arr.length - 2] : null;
  const wsConn = !!_realCandlesState.wsConnected;
  const wsAge = _realCandlesState.wsLastTradeTs ? Math.round((Date.now() - _realCandlesState.wsLastTradeTs)/1000) : '?';
  // Trouver les bougies aberrantes (h ou l hors range raisonnable)
  let aberrant = 0;
  if (arr.length >= 2) {
    const closes = arr.slice(-20).map(k => k.c).filter(v => isFinite(v));
    const avg = closes.reduce((s,v)=>s+v,0) / Math.max(1, closes.length);
    arr.forEach(k => {
      if (Math.abs(k.h - avg) / avg > 0.20 || Math.abs(k.l - avg) / avg > 0.20) aberrant++;
    });
  }
  const fmt = (v) => v == null ? '—' : (typeof v === 'number' ? v.toFixed(2) : String(v));
  const fmtTs = (t) => t ? new Date(t).toLocaleTimeString('fr') : '—';
  const dec = (PAIRS[pair] || {}).dec || 2;

  // Vérifier la cohérence : la bougie en cours doit avoir close ≈ ps.price
  const drift = (last && ps.price) ? ((last.c - ps.price) / ps.price * 100).toFixed(2) : '?';

  const text =
    'PAIRE : ' + pair + ' · ' + iv + '\n' +
    '──────────────────────\n' +
    'ps.price (state) : ' + fmt(ps.price) + '\n' +
    'Dernière bougie close : ' + fmt(last?.c) + '\n' +
    '★ DRIFT : ' + drift + '% (devrait être ~0)\n' +
    '──────────────────────\n' +
    'Bougies totales : ' + arr.length + '\n' +
    'Aberrantes (>20% écart) : ' + aberrant + '\n' +
    '──────────────────────\n' +
    'WS connecté : ' + (wsConn ? 'OUI' : 'NON') + '\n' +
    'Dernier trade WS il y a : ' + wsAge + 's\n' +
    'WS pair souscrite : ' + (_realCandlesState.wsPair || '—') + '\n' +
    '──────────────────────\n' +
    'Bougie EN COURS :\n' +
    '  ts : ' + fmtTs(last?.ts) + '\n' +
    '  o : ' + fmt(last?.o) + '\n' +
    '  h : ' + fmt(last?.h) + ' ← max\n' +
    '  l : ' + fmt(last?.l) + ' ← min\n' +
    '  c : ' + fmt(last?.c) + ' ← close (devrait = ps.price)\n' +
    '  v : ' + fmt(last?.v) + '\n' +
    '──────────────────────\n' +
    'Bougie PRÉCÉDENTE :\n' +
    '  ts : ' + fmtTs(prev?.ts) + '\n' +
    '  o : ' + fmt(prev?.o) + '\n' +
    '  h : ' + fmt(prev?.h) + '\n' +
    '  l : ' + fmt(prev?.l) + '\n' +
    '  c : ' + fmt(prev?.c) + '\n' +
    '  v : ' + fmt(prev?.v);

  // Afficher dans un overlay scrollable
  const old = document.getElementById('rcDebugOverlay');
  if (old) old.remove();
  const overlay = document.createElement('div');
  overlay.id = 'rcDebugOverlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.92);z-index:99999;padding:20px;overflow:auto;backdrop-filter:blur(8px);';
  overlay.innerHTML = `
    <div style="max-width:500px;margin:auto;background:#0f1420;border:1px solid var(--ice);border-radius:14px;padding:18px;box-shadow:0 8px 40px rgba(56,212,245,.2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <div style="font-size:13px;font-weight:800;color:var(--ice);">🔍 DIAGNOSTIC BOUGIES</div>
        <button onclick="document.getElementById('rcDebugOverlay').remove()" style="background:var(--s2);border:1px solid var(--border);color:var(--t1);width:30px;height:30px;border-radius:8px;font-size:14px;cursor:pointer;">✕</button>
      </div>
      <pre style="font-family:ui-monospace,monospace;font-size:11px;color:#e0e6f0;line-height:1.5;background:#0a0e15;border:1px solid var(--border);border-radius:8px;padding:12px;white-space:pre-wrap;word-break:break-word;margin:0;">${text.replace(/</g,'&lt;')}</pre>
      <div style="margin-top:12px;display:flex;gap:8px;">
        <button onclick="_rcCopyDebug()" style="flex:1;background:rgba(56,212,245,.15);border:1px solid var(--ice);color:var(--ice);padding:10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">📋 Copier</button>
        <button onclick="_rcFixCandles()" style="flex:1;background:rgba(245,200,66,.15);border:1px solid var(--gold);color:var(--gold);padding:10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">🔧 Réparer auto</button>
      </div>
      <div style="margin-top:8px;font-size:9px;color:var(--t3);text-align:center;line-height:1.4;">Réparer = supprimer bougies aberrantes + resync close avec prix live</div>
    </div>
  `;
  document.body.appendChild(overlay);
  // Stocker pour copy
  _realCandlesState._lastDebugText = text;
}
window._rcDebugDump = _rcDebugDump;

function _rcCopyDebug() {
  const txt = _realCandlesState._lastDebugText || '';
  if (!txt) {
    if (typeof showToast === 'function') showToast('Rien à copier', 2000, 'warn');
    return;
  }
  // Méthode legacy execCommand : marche dans tous les contextes (file://, content://, http)
  let success = false;
  try {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    ta.setAttribute('readonly', '');
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, txt.length);
    success = document.execCommand('copy');
    document.body.removeChild(ta);
  } catch(e) { success = false; }

  // Fallback : essayer aussi navigator.clipboard si le legacy a échoué
  if (!success && navigator.clipboard) {
    navigator.clipboard.writeText(txt).then(() => {
      if (typeof showToast === 'function') showToast('✅ Diagnostic copié', 2000, 'win');
    }).catch(() => {
      _rcShowCopyFallback(txt);
    });
    return;
  }

  if (success) {
    if (typeof showToast === 'function') showToast('✅ Diagnostic copié', 2000, 'win');
  } else {
    _rcShowCopyFallback(txt);
  }
}
window._rcCopyDebug = _rcCopyDebug;

// Fallback ultime : si la copie ne marche pas, afficher le texte dans un textarea
// que l'utilisateur peut sélectionner manuellement
function _rcShowCopyFallback(txt) {
  const old = document.getElementById('rcCopyFallback');
  if (old) old.remove();
  const overlay = document.createElement('div');
  overlay.id = 'rcCopyFallback';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.95);z-index:99999;padding:20px;overflow:auto;';
  overlay.innerHTML = `
    <div style="max-width:500px;margin:auto;background:#0f1420;border:1px solid var(--gold);border-radius:14px;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <div style="font-size:13px;font-weight:800;color:var(--gold);">📋 Sélectionne tout puis copie</div>
        <button onclick="document.getElementById('rcCopyFallback').remove()" style="background:var(--s2);border:1px solid var(--border);color:var(--t1);width:30px;height:30px;border-radius:8px;font-size:14px;cursor:pointer;">✕</button>
      </div>
      <textarea readonly onclick="this.select()" id="rcCopyFallbackTa" style="width:100%;min-height:300px;background:#0a0e15;color:#e0e6f0;border:1px solid var(--border);border-radius:8px;padding:10px;font-family:ui-monospace,monospace;font-size:11px;line-height:1.5;resize:vertical;"></textarea>
      <div style="margin-top:8px;font-size:9px;color:var(--t3);text-align:center;line-height:1.4;">Tape sur la zone, "Tout sélectionner" puis "Copier" depuis le menu Android</div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.getElementById('rcCopyFallbackTa').value = txt;
  setTimeout(() => {
    const ta = document.getElementById('rcCopyFallbackTa');
    if (ta) { ta.focus(); ta.select(); }
  }, 100);
}
window._rcShowCopyFallback = _rcShowCopyFallback;

// Réparation : supprime bougies aberrantes + clamp wicks aberrants + resync close avec ps.price
function _rcFixCandles() {
  const pair = _realCandlesState.selectedPair;
  const iv = _realCandlesState.selectedInterval;
  if (!S.realCandles || !S.realCandles[pair] || !S.realCandles[pair][iv]) return;
  const arr = S.realCandles[pair][iv];
  if (arr.length === 0) return;
  // Calcule moyenne mobile pour détecter aberrations (sur les 20 dernières)
  const recent = arr.slice(-20).map(k => k.c).filter(v => isFinite(v));
  const avg = recent.reduce((s,v)=>s+v,0) / Math.max(1, recent.length);
  let removed = 0;
  let clamped = 0;
  // Étape 1 : enlever les bougies vraiment cassées (NaN ou écart énorme >15%)
  const cleaned = arr.filter(k => {
    if (!isFinite(k.o) || !isFinite(k.c)) return false;
    if (Math.abs(k.c - avg) / avg > 0.15) { removed++; return false; }
    return true;
  });
  // Étape 2 : pour chaque bougie restante, clamp les wicks (h/l) qui s'écartent
  // de plus de 2% de leur propre body — ces wicks sont presque sûrement des bad ticks
  cleaned.forEach(k => {
    const bodyMax = Math.max(k.o, k.c);
    const bodyMin = Math.min(k.o, k.c);
    const tolerance = bodyMax * 0.02;  // 2% du prix
    if (k.h > bodyMax + tolerance) {
      // High aberrant → on le ramène au max acceptable
      k.h = bodyMax + tolerance;
      clamped++;
    }
    if (k.l < bodyMin - tolerance) {
      k.l = bodyMin - tolerance;
      clamped++;
    }
  });
  // Étape 3 : resync close de la dernière bougie avec ps.price (LIVE)
  const ps = S.pairStates[pair];
  if (cleaned.length > 0 && ps && isFinite(ps.price) && ps.price > 0) {
    const last = cleaned[cleaned.length - 1];
    last.c = ps.price;
    if (ps.price > last.h) last.h = ps.price;
    if (ps.price < last.l) last.l = ps.price;
  }
  S.realCandles[pair][iv] = cleaned;
  const msg = removed > 0 || clamped > 0
    ? `🔧 ${removed} bougie(s) supprimée(s), ${clamped} mèche(s) clampée(s)`
    : '🔧 Rien à réparer · tout est sain';
  if (typeof showToast === 'function') showToast(msg, 3000, 'win');
  document.getElementById('rcDebugOverlay')?.remove();
  _renderRealCandles();
}
window._rcFixCandles = _rcFixCandles;


function _rcResetCandles() {
  const pair = _realCandlesState.selectedPair;
  const iv = _realCandlesState.selectedInterval;
  if (!confirm('Effacer l\'historique des bougies ' + pair + ' · ' + iv + ' ?')) return;
  if (S.realCandles && S.realCandles[pair] && S.realCandles[pair][iv]) {
    S.realCandles[pair][iv] = [];
  }
  _realCandlesState.scrollOffset = 0;
  _renderRealCandles();
  // Backfill auto après reset
  _backfillRealCandles(pair, iv, 100).then(ok => {
    if (ok && _realCandlesState.selectedPair === pair && _realCandlesState.selectedInterval === iv) {
      _renderRealCandles();
    }
  });
}
window._rcResetCandles = _rcResetCandles;

window._rcSetView = _rcSetView;
window._rcZoomChange = _rcZoomChange;
window._rcZoomReset = _rcZoomReset;
window._rcDragStart = _rcDragStart;
window._rcDragMove = _rcDragMove;
window._rcDragEnd = _rcDragEnd;

window.openRealCandlesModal  = openRealCandlesModal;
window.closeRealCandlesModal = closeRealCandlesModal;
window._selectRealCandlesPair = _selectRealCandlesPair;
window._selectRealCandlesInterval = _selectRealCandlesInterval;

// ═══════════════════════════════════════════════════════════════════════
// v7.12 · LIVRAISON 1 · SYSTÈME DE BOUGIES TEMPS RÉEL
// ═══════════════════════════════════════════════════════════════════════

// on construit ici des bougies réelles basées sur les prix CoinGecko réels.
// Intervalles supportés : 5min, 15min, 1h
// Stockage : S.realCandles[pair][interval] = [{ ts, o, h, l, c, n }, ...]
//   ts = timestamp de début de bougie (ms)
//   o, h, l, c = open / high / low / close
//   n = nombre de prix agrégés dans cette bougie
// Limite : 200 bougies max par couple paire/intervalle (rotation FIFO)
// ═══════════════════════════════════════════════════════════════════════

const REAL_CANDLE_INTERVALS = {
  '5m':  5  * 60 * 1000,
  '15m': 15 * 60 * 1000,
  '1h':  60 * 60 * 1000,
  '4h':  4  * 60 * 60 * 1000,
  '1j':  24 * 60 * 60 * 1000
};
const REAL_CANDLES_MAX = 200;  // max par couple paire/intervalle

/**
 * Initialise la structure S.realCandles si absente
 */
// ════════════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 4 · MODE TRADING (sim/real) — UTILITAIRES
// ════════════════════════════════════════════════════════════════════

// MAJ visuelle du bandeau MODE RÉEL et infos d'état
// ════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 8 · MODE Réel · UTILITAIRES
// ════════════════════════════════════════════════════════════
// Le mode Réel utilise les vraies bougies Binance comme le mode réel,
// mais avec des règles de protection strictes (1 trade, arrêts élargis,
// pause obligatoire après pertes, mémoire d'apprentissage séparée).

// Renvoie true si on est en mode "qui utilise les vraies bougies"

function _isRealLike() {
  return S.tradingMode === 'real' || S.tradingMode === 'paperReal';
}
window._isRealLike = _isRealLike;

// Renvoie les paires actives selon le mode (depuis le bon objet)
function _getActiveRealPairs() {
  if (S.tradingMode === 'real') {
    return Object.keys(S.realActivePairs || {}).filter(p => S.realActivePairs[p]);
  }
  if (S.tradingMode === 'paperReal') {
    return Object.keys(S.paperRealActivePairs || {}).filter(p => S.paperRealActivePairs[p]);
  }
  return [];
}
window._getActiveRealPairs = _getActiveRealPairs;

// Renvoie le timeframe actif selon le mode
// [GO AA RÉELLE · 13/12/2026] Rams (13/12 16:17) : « pourquoi bougies inventées, pourquoi pas des bougies réelles, et que les bots puissent apprendre en
// permanence avec les bougies ». L'AA (l'école) tournait sur des bougies FABRIQUÉES (08 _simCandleStep, une marche aléatoire ancrée au prix réel) — c'est
// pour ça qu'elle ne notait personne (17/09). Désormais l'AA tourne sur les VRAIES bougies Binance, au pas du RE (les bots y décident des trades de ton
// argent : 5 min) — l'AA devient l'école du RE, en argent fictif. Ses leçons vont dans SON registre (12b S.bdRegleAA) : elles ne touchent ni les bilans
// de l'EV / RE ni les T$ (règle du 10/12 : le cerveau apprend à UN pas de temps, celui de l'EV). Débrancher (jusqu'au rechargement) : S.aaReelle = 0.
function _aaReelle() { try { return !(typeof S !== 'undefined' && S && S.aaReelle === 0); } catch (e) { return false; } }
window._aaReelle = _aaReelle;
// [GO INTERVALLE · 13/12/2026] Rams (13/12 17:32) : « on laisse les bots en AA décider sur l'intervalle de volatilité … de 5 min à 1 jour » — pour que
// l'AA ne soit pas un doublon du RE. LE PAS D'UNE PAIRE SE CHOISIT PAR SA VOLATILITÉ : le pas le plus COURT (5 min, 15 min, 1 h, 4 h, 24 h) où le
// mouvement typique d'une bougie de la paire paie l'aller-retour et laisse le gain net minimum que le système exige déjà de tout trade —
// étendue moyenne (haut − bas) ÷ clôture des 20 dernières bougies CLOSES ≥ coût aller-retour + COST_MIN_NET_PCT (10e6, 0,15 % : la porte des frais).
// Mesuré le 06/12 (go jour) : l'aller-retour mange 74 % d'une bougie de 15 min et 6 % d'un jour — une paire agitée descend à 5 / 15 min, une paire
// calme monte à 1 h, 4 h ou 24 h. Aucun chiffre neuf. Série du pas périmée ou trouée (02 _realCandlesStale) : ce pas est sauté ; aucun pas ne paie :
// le plus long pas frais. Relu toutes les 60 s par paire. Renvoie { tf, lu: { pas: étendue % | 'périmé' } } ou null (aucune série fraîche).
var PAS_VOLATIL = ['5m', '15m', '1h', '4h', '1j'];
var _pasVolCache = {};
// [GO ORGANISATION · 13/12/2026] Rams (18:13) : « les modes AA et EV n'étudient pas les mêmes bougies (pour éviter les doublons) » ; (17:26) l'AA au
// pas du RE « ne me plaît pas » — exclus : les pas qu'on lui retire (celui de l'EV et celui du RE) ; ils ne sont ni lus ni choisis.
function _pasVolatil(pair, coutPct, exclus) {
  try {
    if (!pair || !(coutPct >= 0)) return null;
    exclus = Array.isArray(exclus) ? exclus : [];
    var k = pair + '|' + coutPct + '|' + exclus.join(','), c = _pasVolCache[k], now = Date.now();
    if (c && now - c.t < 60000) return c.r;
    var min = (typeof COST_MIN_NET_PCT === 'number') ? COST_MIN_NET_PCT : null;
    var lu = {}, choix = null, dernier = null;
    for (var i = 0; i < PAS_VOLATIL.length; i++) {
      var tf = PAS_VOLATIL[i];
      if (exclus.indexOf(tf) >= 0) { lu[tf] = 'autre mode'; continue; }
      if (typeof _realCandlesStale !== 'function' || _realCandlesStale(pair, tf)) { lu[tf] = 'périmé'; continue; }
      var arr = S.realCandles[pair][tf].slice(-21, -1), sum = 0, n = 0;   // les 20 dernières bougies CLOSES (la dernière est en cours)
      arr.forEach(function (b) { var h = Number(b && b.h), l = Number(b && b.l), cl = Number(b && b.c); if (cl > 0 && h >= l && !(b && b._gap)) { sum += (h - l) / cl * 100; n++; } });
      if (n < 10) { lu[tf] = 'périmé'; continue; }
      var et = Math.round(sum / n * 1000) / 1000; lu[tf] = et; dernier = tf;
      if (min !== null && et >= coutPct + min) { choix = tf; break; }
    }
    if (!choix) choix = dernier;
    var r = choix ? { tf: choix, lu: lu, cout: coutPct } : null;
    if (r) _pasVolCache[k] = { t: now, r: r };   // aucun pas frais : pas gardé en cache — la paire repart dès qu'une série arrive
    return r;
  } catch (e) { return null; }
}
window._pasVolatil = _pasVolatil;
// Le pas de l'AA pour une paire (AA réelle seulement) ; null = pas de choix (on garde le pas du RE)
function _aaPas(pair) {
  if (!(typeof _aaReelle === 'function' && _aaReelle())) return null;
  // [GO ORGANISATION · 13/12/2026] relecture séparée : une paire qui a une position ouverte à l'école GARDE son pas jusqu'à la fermeture (cibles, durée
  // tenue et échelle restent celles de l'ouverture ; pas de bascule près du seuil pendant un trade)
  try { var ps0 = S.pairStates && S.pairStates[pair]; if (S.tradingMode === 'sim' && ps0 && ps0._pas && (S.openPositions || []).some(function (q) { return q && q.pair === pair; })) return ps0._pas; } catch (e) {}
  var ex = [S.paperRealTimeframe || '15m', S.realTimeframe || '15m'];   // [GO ORGANISATION · 13/12/2026] ni le pas de l'EV ni celui du RE
  var r = _pasVolatil(pair, (typeof _ownStakeCostPct === 'function') ? Number(_ownStakeCostPct()) : NaN, ex);
  try {   // le choix d'une paire qui change est dit au journal (📐), une fois
    if (r && r.tf) {
      if (!S._aaPasDit || typeof S._aaPasDit !== 'object') S._aaPasDit = {};
      if (S._aaPasDit[pair] !== r.tf && Array.isArray(S.chainLog)) {
        var lab = function (t) { return ({ '5m': '5 min', '15m': '15 min', '1h': '1 h', '4h': '4 h', '1j': '24 h' })[t] || t; };
        var det = Object.keys(r.lu).map(function (t) { var v = r.lu[t]; return lab(t) + ' ' + (typeof v === 'number' ? v.toFixed(2) + ' %' : v); }).join(' · ');
        S.chainLog.push({ icon: '📐', desc: 'École (AA) · ' + pair + ' décide sur des bougies de ' + lab(r.tf) + ' (le pas le plus court dont le mouvement d\'une bougie paie l\'aller-retour ' + Number(r.cout).toFixed(2) + ' % + ' + ((typeof COST_MIN_NET_PCT === 'number') ? COST_MIN_NET_PCT : 0.15).toFixed(2) + ' % net) · ' + det, hash: Math.random().toString(16).slice(2, 12), time: (typeof nowStr === 'function') ? nowStr() : '', m: 'sim' });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        S._aaPasDit[pair] = r.tf;
      }
    }
  } catch (e) {}
  return r ? r.tf : null;
}
window._aaPas = _aaPas;
function _getActiveRealTimeframe() {
  if (S.tradingMode === 'real') return S.realTimeframe || '15m';
  if (S.tradingMode === 'paperReal') return S.paperRealTimeframe || '15m';
  if (S.tradingMode === 'sim' && typeof _aaReelle === 'function' && _aaReelle()) return (typeof window !== 'undefined' && window._aaPasCtx) || S.realTimeframe || '15m';   // [GO AA RÉELLE · 13/12/2026] l'école au pas du RE ; [GO INTERVALLE · 13/12/2026] pendant la décision d'une paire : SON pas (08 resolvePairCycle)
  return '15m';
}
window._getActiveRealTimeframe = _getActiveRealTimeframe;

// Renvoie le kill switch actif selon le mode
function _getActiveKillSwitch() {
  if (S.tradingMode === 'real') return S.realKillSwitch || {};
  if (S.tradingMode === 'paperReal') return S.paperRealKillSwitch || {};
  return {};
}
window._getActiveKillSwitch = _getActiveKillSwitch;

// Renvoie la cible de mémoire d'apprentissage selon le mode
function _getLessonsTarget() {
  if (S.tradingMode === 'real') return 'agentLessonsReal';
  if (S.tradingMode === 'paperReal') return 'agentLessonsPaperReal';
  return 'agentLessons';
}
window._getLessonsTarget = _getLessonsTarget;

function _updateRealModeBanner() {
  const banner = document.getElementById('realModeBanner');
  const infoEl = document.getElementById('realModeBannerInfo');
  if (!banner) return;
  const isReal = S.tradingMode === 'real';
  const isPaperReal = S.tradingMode === 'paperReal';

  if (isReal || isPaperReal) {
    banner.style.display = 'block';
    document.body.classList.add('real-mode-active');
    if (isReal) {
      // Bandeau ROUGE (mode réel)
      banner.style.background = 'linear-gradient(90deg,rgba(255,61,107,.20),rgba(255,61,107,.34),rgba(255,61,107,.20))';
      banner.style.borderBottomColor = 'var(--down)';
      banner.style.color = 'var(--down)';
      banner.style.boxShadow = '0 1px 6px rgba(255,61,107,.25)';
      const active = Object.keys(S.realActivePairs || {}).filter(p => S.realActivePairs[p]);
      const tf = S.realTimeframe || '15m';
      const dot = banner.querySelector('span:first-child');
      if (dot) dot.style.background = 'var(--down)';
      // Texte principal
      const mainSpan = banner.querySelectorAll('span')[1];
      if (mainSpan) mainSpan.textContent = '📋 Réel';
      if (infoEl) infoEl.textContent = '· ' + active.length + ' paire(s) · ' + tf;
    } else {
      // Bandeau ORANGE (Réel)
      banner.style.background = 'linear-gradient(90deg,rgba(245,166,35,.20),rgba(245,166,35,.34),rgba(245,166,35,.20))';
      banner.style.borderBottomColor = 'var(--gold)';
      banner.style.color = 'var(--gold)';
      banner.style.boxShadow = '0 1px 6px rgba(245,166,35,.25)';
      const active = Object.keys(S.paperRealActivePairs || {}).filter(p => S.paperRealActivePairs[p]);
      const tf = S.paperRealTimeframe || '15m';
      const dot = banner.querySelector('span:first-child');
      if (dot) dot.style.background = 'var(--gold)';
      const mainSpan = banner.querySelectorAll('span')[1];
      if (mainSpan) mainSpan.textContent = 'Réel';
      if (infoEl) infoEl.textContent = '· ' + active.length + ' paire(s) · ' + tf;
    }
  } else {
    banner.style.display = 'none';
    document.body.classList.remove('real-mode-active');
  }
}
window._updateRealModeBanner = _updateRealModeBanner;

// Vérifie si une paire est éligible au mode real (assez de bougies pour calcul fiable)
// Renvoie { ok: true } ou { ok: false, reason: '...' }
function _isPairRealEligible(pair, tf) {
  tf = tf || S.realTimeframe || '15m';
  if (!S.realCandles || !S.realCandles[pair] || !S.realCandles[pair][tf]) {
    return { ok: false, reason: 'Aucune bougie collectée' };
  }
  const arr = S.realCandles[pair][tf];
  if (arr.length < 30) {
    return { ok: false, reason: 'Pas assez de bougies (' + arr.length + '/30 min)' };
  }
  return { ok: true };
}
window._isPairRealEligible = _isPairRealEligible;

// Backfill 200 bougies pour TOUTES les paires (pour préparer le mode real)
async function _prepareRealMode(tf) {
  tf = tf || S.realTimeframe || '15m';
  const pairs = Object.keys(PAIRS || {});
  const results = {};
  for (const pair of pairs) {
    try {
      const ok = await _backfillRealCandles(pair, tf, 200);
      results[pair] = ok;
    } catch(e) {
      results[pair] = false;
    }
  }
  return results;
}
window._prepareRealMode = _prepareRealMode;

// Toggle activation d'une paire en mode real
function toggleRealPair(pair) {
  if (!S.realActivePairs) S.realActivePairs = {};
  S.realActivePairs[pair] = !S.realActivePairs[pair];
  // Reset kill switch si on réactive manuellement
  if (S.realActivePairs[pair] && S.realKillSwitch && S.realKillSwitch[pair]) {
    S.realKillSwitch[pair] = { paused:false, lossStreak:0, reason:'' };
  }
  // Refresh UI Réglages
  if (typeof renderSettingsPanel === 'function') {
    try { renderSettingsPanel(); } catch(e) {}
  }
  _updateRealModeBanner();
  // v7.12 LIVRAISON 4 · réajuster les WS Binance selon paires actives
  try { _startBgCollector(); } catch(e) {}
}
window.toggleRealPair = toggleRealPair;

// v7.12 LIVRAISON 8 · Handlers MODE Réel
function togglePaperRealPair(pair) {
  if (!S.paperRealActivePairs) S.paperRealActivePairs = {};
  S.paperRealActivePairs[pair] = !S.paperRealActivePairs[pair];
  // Reset kill switch si on réactive manuellement
  if (S.paperRealActivePairs[pair] && S.paperRealKillSwitch && S.paperRealKillSwitch[pair]) {
    S.paperRealKillSwitch[pair] = { paused:false, lossStreak:0, reason:'' };
  }
  if (typeof renderSettingsPanel === 'function') {
    try { renderSettingsPanel(); } catch(e) {}
  }
  if (typeof _updateRealModeBanner === 'function') _updateRealModeBanner();
  try { _startBgCollector(); } catch(e) {}
}
window.togglePaperRealPair = togglePaperRealPair;

function setPaperRealTimeframe(tf) {
  if (S.paperRealTimeframe !== tf) { try { _walletFor('paperReal').realPairCycle = {}; } catch (e) {} }   // [HORLOGE PAR MODE · 01/10/2026] l'horloge d'EV comptait les bougies de l'ancien pas de temps (sinon : pas de cycle jusqu'à ce qu'une bougie du nouveau la dépasse — jusqu'à 37 h en 1 jour)
  S.paperRealTimeframe = tf;
  if (typeof renderSettingsPanel === 'function') {
    try { renderSettingsPanel(); } catch(e) {}
  }
  if (typeof _updateRealModeBanner === 'function') _updateRealModeBanner();
}
window.setPaperRealTimeframe = setPaperRealTimeframe;

async function confirmSwitchToPaperReal() {
  // Vérifier qu'au moins une paire est activée
  const activeCount = Object.values(S.paperRealActivePairs || {}).filter(v => v).length;
  if (activeCount === 0) {
    if (typeof showToast === 'function') showToast('⚠ Active au moins une paire d\'abord', 3500, 'warn');
    return;
  }
  // Vérifier qu'on n'est pas déjà en mode réel (incompatible)
  if (S.tradingMode === 'real') {
    if (typeof showToast === 'function') showToast('⚠ Désactive d\'abord le mode RÉEL', 3500, 'warn');
    return;
  }
  const tf = S.paperRealTimeframe || '15m';
  const cfg = S.paperRealConfig || {};
  const msg = '📋 ACTIVER LE MODE Réel\n\n' +
    'Le bot va trader sur les vraies bougies Binance (' + tf + ') avec ces règles strictes :\n' +
    '· 1 position ouverte maximum\n' +
    '· Stake max ' + (cfg.maxStakePct || 5) + '% du capital\n' +
    '· Arrêt perte -' + (cfg.stopLossPct || 3) + '% / Gain +' + (cfg.takeProfitPct || 2) + '%\n' +
    '· Cooldown ' + Math.round((cfg.cooldownMs || 1800000) / 60000) + ' min après perte\n' +
    '· Pause globale ' + Math.round((cfg.globalPauseMs || 7200000) / 3600000) + 'h après ' + (cfg.maxConsecLosses || 3) + ' pertes consécutives\n' +
    '· Refus si bougie volatile (>' + (cfg.maxRecentMovePct || 3) + '%)\n\n' +
    'Les agents apprendront dans une mémoire séparée (Réel).\n\n' +
    'Avant le démarrage : 200 bougies vont être téléchargées par paire.\n\n' +
    'Continuer ?';
  if (!confirm(msg)) return;

  if (typeof showToast === 'function') showToast('📡 Préparation Réel · backfill…', 4000, 'info');
  const activePairs = Object.keys(S.paperRealActivePairs || {}).filter(p => S.paperRealActivePairs[p]);
  for (const pair of activePairs) {
    try { await _backfillRealCandles(pair, tf, 200); } catch(e) {}
  }

  // Auto-snapshot avant activation (pour rollback)
  try {
    const snap = (typeof buildSnapshot === 'function') ? buildSnapshot() : null;
    if (snap) {
      // v114 FIX · anti-récursion : un snapshot ne doit jamais contenir un autre snapshot
      delete snap.preRealSnapshot;
      delete snap.preRealSnapshotPaperReal;
      S.preRealSnapshotPaperReal = {
        snap: snap,
        takenAt: Date.now(),
        mode: 'auto-real',
        meta: {
          totalUsd: snap.b || 0,
          activePairs: activePairs.slice()
        }
      };
    }
  } catch(e) {}

  // Activer
  S.tradingMode = 'paperReal';
  S.paperRealStartedAt = Date.now();
  S.paperRealConsecLosses = 0;
  S.paperRealGlobalPauseUntil = 0;
  // Reset kill switches
  S.paperRealKillSwitch = {};
  activePairs.forEach(p => { S.paperRealKillSwitch[p] = { paused:false, lossStreak:0, reason:'' }; });

  if (typeof _updateRealModeBanner === 'function') _updateRealModeBanner();
  if (typeof renderSettingsPanel === 'function') renderSettingsPanel();
  try { _startBgCollector(); } catch(e) {}
  if (typeof showToast === 'function') showToast('✅ Mode Réel actif · ' + activePairs.length + ' paire(s) · ' + tf, 5000, 'win');
}
window.confirmSwitchToPaperReal = confirmSwitchToPaperReal;

// Choix du timeframe pour les décisions du bot en mode real
function setRealTimeframe(tf) {
  if (S.realTimeframe !== tf) { try { _walletFor('real').realPairCycle = {}; } catch (e) {} }   // [HORLOGE PAR MODE · 01/10/2026] idem pour RE
  S.realTimeframe = tf;
  if (typeof renderSettingsPanel === 'function') {
    try { renderSettingsPanel(); } catch(e) {}
  }
  _updateRealModeBanner();
}
window.setRealTimeframe = setRealTimeframe;

// Confirmation bidirectionnelle pour les switchs sim ↔ real
async function confirmSwitchToReal() {
  // Vérifier qu'au moins une paire est activée
  const activeCount = Object.values(S.realActivePairs || {}).filter(v => v).length;
  if (activeCount === 0) {
    showToast('⚠ Active au moins une paire d\'abord', 3500, 'warn');
    return;
  }
  const tf = S.realTimeframe || '15m';
  if (!confirm('⚠ ACTIVER LE MODE RÉEL\n\nLe bot prendra ses décisions sur les bougies Binance live (' + tf + ') au lieu de la trading.\n\nAvant le démarrage, 200 bougies seront téléchargées pour chaque paire active. Cela peut prendre quelques secondes.\n\nLes agents apprendront dans une mémoire séparée.\n\nContinuer ?')) {
    return;
  }
  showToast('📡 Préparation du mode réel · backfill en cours…', 4000, 'info');
  // Backfill 200 bougies pour les paires actives
  const activePairs = Object.keys(S.realActivePairs || {}).filter(p => S.realActivePairs[p]);
  let okCount = 0;
  for (const pair of activePairs) {
    try {
      const ok = await _backfillRealCandles(pair, tf, 200);
      if (ok) okCount++;
    } catch(e) {}
  }
  // Vérifier éligibilité
  const ineligible = activePairs.filter(p => !_isPairRealEligible(p, tf).ok);
  if (ineligible.length > 0) {
    showToast('⚠ Certaines paires manquent de données : ' + ineligible.join(', '), 5000, 'warn');
    if (!confirm('Certaines paires ne sont pas prêtes :\n' + ineligible.join('\n') + '\n\nActiver quand même le mode réel ? Les paires non prêtes seront ignorées par le bot tant qu\'elles n\'ont pas assez de bougies.')) {
      return;
    }
  }
  // [GO ARGENT · 13/10/2026] plus d'« auto-snapshot avant activation » : il ne servait qu'au bouton « ↶ Restaurer état pré-réel », retiré
  // (voir confirmRollbackPreReal, plus bas). Les backups (Guardian, 3 h) gardent l'état d'avant, sans rien réécrire.

  // Activer
  S.tradingMode = 'real';
  S.realModeStartedAt = Date.now();
  // Reset kill switches au démarrage
  S.realKillSwitch = {};
  activePairs.forEach(p => { S.realKillSwitch[p] = { paused:false, lossStreak:0, reason:'' }; });
  _updateRealModeBanner();
  if (typeof renderSettingsPanel === 'function') {
    try { renderSettingsPanel(); } catch(e) {}
  }
  // v7.12 LIVRAISON 4 · démarrer les WS Binance pour les paires actives
  try { _startBgCollector(); } catch(e) {}
  showToast('✅ MODE RÉEL activé · ' + activePairs.length + ' paire(s) · ' + tf, 5000, 'win');
}
window.confirmSwitchToReal = confirmSwitchToReal;

// [GO ARGENT · 13/10/2026] « ↶ RESTAURER L'ÉTAT PRÉ-RÉEL » RETIRÉ (ETAT n° 7). Il réécrivait pairStates / fees / pnlHistory / agents / cycle
// pendant que le mode était encore RE : les accesseurs (02) envoyaient l'historique et les frais d'un AUTRE mode dans le portefeuille RE, la
// population d'agents entière était remplacée et les stats EV effacées — sous une confirmation qui disait « la mémoire SIMULATION sera préservée ».
// Le RE n'envoie aucun ordre réel (aucun appel /api/v3/order) : il n'y a rien à « annuler ». Le bouton n'est plus dessiné (04) ; cette fonction
// reste pour un ancien bouton encore affiché et ne touche à rien.
function confirmRollbackPreReal() {
  if (typeof showToast === 'function') showToast('↶ Restauration pré-réel retirée : elle réécrivait le portefeuille RE et les agents. Utilise un backup si besoin.', 4500, 'warn');
}
window.confirmRollbackPreReal = confirmRollbackPreReal;

function confirmSwitchMode() {
  const lessons = (S.agentLessonsPaperReal || []).length;
  const msg = '↩ MODE RÉEL\n\n' +
    'Le bot reprendra le moteur interne.\n\n' +
    'La mémoire d\'apprentissage Réel (' + lessons + ' leçons) sera CONSERVÉE pour de futurs tests.\n\n' +
    'Continuer ?';
  if (!confirm(msg)) return;
  S.tradingMode = 'sim';
  // v114 FIX · purge des snapshots devenus inutiles au retour en sim (libère le stockage)
  S.preRealSnapshot = null;
  S.preRealSnapshotPaperReal = null;
  if (typeof _updateRealModeBanner === 'function') _updateRealModeBanner();
  if (typeof renderSettingsPanel === 'function') {
    try { renderSettingsPanel(); } catch(e) {}
  }
  // v7.12 LIVRAISON 4 · réduire les WS à juste la paire principale
  try { _startBgCollector(); } catch(e) {}
  if (typeof showToast === 'function') showToast('↩ Retour', 3000, 'info');
}
window.confirmSwitchMode = confirmSwitchMode;

function _ensureRealCandlesStruct() {
  if (typeof S === 'undefined' || !S) return;
  if (!S.realCandles) S.realCandles = {};
  Object.keys(PAIRS).forEach(pair => {
    if (!S.realCandles[pair]) S.realCandles[pair] = {};
    Object.keys(REAL_CANDLE_INTERVALS).forEach(interval => {
      if (!S.realCandles[pair][interval]) S.realCandles[pair][interval] = [];
    });
  });
}

/**
 * Calcule le timestamp de début de bougie pour un prix donné
 * Ex : pour 5m, à 22:07:34 → renvoie le timestamp de 22:05:00
 */
function _candleStartTs(now, intervalMs) {
  return Math.floor(now / intervalMs) * intervalMs;
}

/**
 * v7.12 LIVRAISON 2 · BACKFILL HISTORIQUE
 * Récupère N bougies historiques depuis Binance (gratuit, sans clé API)
 * pour une paire et un intervalle donnés. Appelé une seule fois
 * à la première sélection (si aucune bougie présente).
 * @param {string} pair - ex: 'BTC/USDT'
 * @param {string} interval - ex: '5m'
 * @param {number} limit - nombre de bougies à récupérer (def: 100, max: 500)
 */
const _backfillInProgress = {};   // { 'BTC/USDT_5m': true } pour éviter requêtes parallèles
async function _backfillRealCandles(pair, interval, limit) {
  if (!pair || !interval) return false;
  const key = pair + '_' + interval;
  if (_backfillInProgress[key]) return false;
  _backfillInProgress[key] = true;
  try {
    _ensureRealCandlesStruct();
    // Mapping intervalle UI → Binance
    const ivMap = { '5m':'5m', '15m':'15m', '1h':'1h', '4h':'4h', '1j':'1d' };
    const binanceIv = ivMap[interval] || '5m';
    const symbol = pair.replace('/','');
    const lim = Math.max(10, Math.min(500, limit || 100));
    const url = 'https://api.binance.com/api/v3/klines?symbol=' + symbol + '&interval=' + binanceIv + '&limit=' + lim;
    const resp = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error('empty');
    // Format Binance : [openTime, open, high, low, close, volume, closeTime, ...]
    const arr = S.realCandles[pair][interval];
    // v7.12 LIVRAISON 5 · FUSION INTELLIGENTE : on couvre tous les gaps (avant, milieu, après)
    // On construit un index par timestamp pour détecter les bougies déjà présentes
    const existingTs = new Set(arr.map(k => k.ts));
    let added = 0;
    let updated = 0;
    data.forEach(k => {
      const ts = +k[0];
      const candle = {
        ts: ts,
        o: +k[1], h: +k[2], l: +k[3], c: +k[4],
        v: +k[5],
        n: 1
      };
      if (existingTs.has(ts)) {
        // La bougie existe déjà : on met à jour SI elle n'est pas la bougie en cours (live)
        // (la bougie live ne doit pas être écrasée par le backfill car elle est plus à jour côté close)
        const idx = arr.findIndex(x => x.ts === ts);
        if (idx >= 0 && idx < arr.length - 1) {
          // Pas la dernière → on rafraîchit avec données Binance officielles
          // (utile si la bougie a été remplie par gap-fill avec doji)
          if (arr[idx]._gap || (arr[idx].n || 0) === 0) {
            arr[idx] = candle;
            updated++;
          }
        }
      } else {
        // Nouvelle : on l'ajoute
        arr.push(candle);
        added++;
      }
    });
    // Re-trier chronologiquement (au cas où on aurait inséré au milieu)
    arr.sort((a, b) => a.ts - b.ts);
    if (added === 0 && updated === 0) return false;
    // Cap à REAL_CANDLES_MAX
    if (arr.length > REAL_CANDLES_MAX) {
      S.realCandles[pair][interval] = arr.slice(-REAL_CANDLES_MAX);
    }
    return true;
  } catch(e) {
    return false;
  } finally {
    _backfillInProgress[key] = false;
  }
}
window._backfillRealCandles = _backfillRealCandles;

// ═══ [JOURNAL DES ÉVÉNEMENTS · 20/09/2026] CE QUI COMPTE SURVIT AU BRUIT (« go journal », Rams 20/09) ═══
// Le journal S.chainLog est plafonné à 100 lignes en RAM et 50 dans la sauvegarde, et 105 endroits y écrivent, dont
// des lignes à haute fréquence (prix CoinGecko, cadence des bots, Learn[cycle], recalibrages). Backup du 20/09 :
// les 50 lignes gardées couvraient TROIS MINUTES — impossible de compter les sorties d'une nuit, de savoir combien
// de trailing, d'anti-zombie ou de bascules de consensus ont eu lieu, ni de relire une coupure réseau.
// Ici : un second journal, filtré et durable. Aucun des 105 appelants n'est touché — on pose un relais sur le push
// de S.chainLog (_installChainTap), qui classe chaque ligne et garde les événements qui comptent dans S.eventLog
// (anneau de 400, 250 sauvegardés) + des compteurs par jour et par nature dans S.eventStats (7 jours).
// Le comportement de chainLog est inchangé : même contenu, même plafond, même affichage.
const EVENT_KINDS = [
  // [VOIX TENDANCE LONGUE · 07/10/2026] la poche à part (15) écrit « Tendance longue · … fermé / liquidation » : sa nature à elle, jamais comptée
  // comme une fermeture des bots dans S.eventStats (écran « Ce que le système a appris », 11b)
  ['tendance',         /^Tendance longue \u00b7 /],
  ['sortie_trailing',  /Trailing stop/i],
  ['sortie_zombie',    /anti-zombie/i],
  ['sortie_consensus', /Consensus switch/i],
  ['sortie_tp',        /\bTP [0-9]|TP atteint|TP \+/i],
  ['sortie_sl',        /\bSL [0-9]|SL \u2212|SL -/i],
  ['fermeture',        /Ferm\u00e9|Liquidation|Plafond de perte|Signal invers\u00e9|Timeout/i],
  // [21/09/2026] les refus AVANT les ouvertures : « Ouverture X refusée · plafond » était compté comme une ouverture
  ['veto',             /Veto|BLACKLIST|bloqu\u00e9|refus\u00e9|Anti-doublon|Plafond de sens/i],
  // [21/09/2026] une vraie ouverture bot écrit « Position 2/3 · SOL/USDT · … » (09c) — l'ancien motif ne la voyait pas
  ['ouverture',        /^Position \d+\/(\d+|\u221e) \u00b7 |Position ouverte|Pari plac\u00e9/i],
  ['argent',           /B\u00e9n\u00e9fice|Perte nette|Caisse|D\u00e9p\u00f4t|Retrait|Injection|R\u00e9serve fiscale/i],
  ['evolution',        /G\u00e9nome|\u00c9volueur|Evolueur|H\u00e9ritage|revigoration|R\u00eave|recalibr\u00e9/i],
  ['reseau',           /Connexion|R\u00e9seau|hors ligne|reconnect|\uD83D\uDCF5|\uD83D\uDCF6/i],
  // [GO NETTOYAGE · 18/10/2026] (ETAT G4 n° 22) motif « Mode démo » retiré avec le module 18 (sa ligne « Compte … rendu · faux chiffres du Mode démo
  // effacés ») — avant : /Bunker|SOS|Mode d\u00e9mo|sauvegarde suspendue/i
  ['bunker',           /Bunker|SOS|sauvegarde suspendue/i]
];
const EVENT_KEEP = 400, EVENT_SAVE = 250, EVENT_DAYS = 7;
// [MODES SÉPARÉS · 10/10/2026] La ligne du journal porte le mode qui l'a écrite (m : 'sim' / 'paperReal' / 'real') quand ce mode n'est pas à l'écran, ou quand
// elle parle d'un trade (ouverture, fermeture, sortie, refus, argent, bunker) : 08 renderChain l'affiche avec son nom (AA / EV / RE) dès que ce mode n'est pas
// celui de l'écran. Avant, rien ne distinguait « Fermé PEPE/USDT … » de l'école de la même ligne de l'EV (sonde du 10/10 : 17 lignes de l'AA en une heure sous
// l'écran EV, aucune marquée). desc n'est PAS retouché : les natures ci-dessus se lisent sur son début. La poche « tendance longue » (15) n'est pas marquée
// par sa nature : elle dit son nom et bat sur sa propre minuterie, hors de tout mode. Ni « bunker » (SOS, sauvegarde suspendue : l'app entière).
const EVENT_MODE_KINDS = { sortie_trailing: 1, sortie_zombie: 1, sortie_consensus: 1, sortie_tp: 1, sortie_sl: 1, fermeture: 1, veto: 1, ouverture: 1, argent: 1 };
function _chainStamp(entry) {
  if (!entry || typeof entry !== 'object' || entry.m) return;
  if (_modeBehind() || EVENT_MODE_KINDS[_eventKind(entry)]) entry.m = _walletKey(S.tradingMode);
}
function _eventKind(entry) {
  const d = String((entry && entry.desc) || '');
  for (let i = 0; i < EVENT_KINDS.length; i++) if (EVENT_KINDS[i][1].test(d)) return EVENT_KINDS[i][0];
  return null;   // bruit : compté nulle part, gardé nulle part
}
function _eventNote(entry) {
  const kind = _eventKind(entry);
  if (!kind) return null;
  const now = new Date();
  const day = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  if (!S.eventStats) S.eventStats = {};
  const st = S.eventStats[day] || (S.eventStats[day] = {});
  st[kind] = (st[kind] || 0) + 1;
  // [MODES SÉPARÉS · 10/10/2026] le même compte, PAR MODE, pour les lignes marquées (st._m[mode][nature]) : l'écran « Ce que le système a appris » (11b) montre
  // les ouvertures et les sorties du mode AFFICHÉ — depuis que l'école trade derrière l'EV (10/10), le total seul mêlait ses trades à ceux de l'EV.
  if (entry && entry.m) { const bm = st._m || (st._m = {}); const sm = bm[entry.m] || (bm[entry.m] = {}); sm[kind] = (sm[kind] || 0) + 1; }
  const days = Object.keys(S.eventStats).sort();
  while (days.length > EVENT_DAYS) delete S.eventStats[days.shift()];
  // [21/09/2026] les vetos sont COMPTÉS mais pas gardés dans l'anneau : backup 21/09, 226 des 250 lignes gardées
  // étaient le même veto (SOL long à RSI 99, répété à chaque cycle) — ils chassaient les vrais événements.
  if (kind === 'veto') return kind;
  if (!Array.isArray(S.eventLog)) S.eventLog = [];
  const _ev = { t: Date.now(), k: kind, i: (entry && entry.icon) || '', d: String((entry && entry.desc) || '').slice(0, 160) };
  if (entry && entry.m) _ev.m = entry.m;   // [MODES SÉPARÉS · 10/10/2026] le mode de la ligne, gardé dans le journal durable (lecture d'un backup : quel mode a fait quoi)
  S.eventLog.push(_ev);
  if (S.eventLog.length > EVENT_KEEP) S.eventLog.splice(0, S.eventLog.length - EVENT_KEEP);
  return kind;
}
// Relais sur le push : le tableau garde son comportement, on observe au passage. Réinstallé après chaque
// remplacement de S.chainLog (chargement d'une sauvegarde) — 08 le vérifie à chaque battement.
function _installChainTap() {
  try {
    const arr = S && S.chainLog;
    if (!Array.isArray(arr) || arr._tapped) return false;
    Object.defineProperty(arr, '_tapped', { value: true, enumerable: false, writable: true, configurable: true });
    Object.defineProperty(arr, 'push', {
      value: function () {
        for (let i = 0; i < arguments.length; i++) { try { _chainStamp(arguments[i]); } catch (e) {} }   // [MODES SÉPARÉS · 10/10/2026] avant le rangement : la ligne gardée porte son mode
        const n = Array.prototype.push.apply(this, arguments);
        for (let i = 0; i < arguments.length; i++) { try { _eventNote(arguments[i]); } catch (e) {} }
        return n;
      }, enumerable: false, writable: true, configurable: true
    });
    return true;
  } catch (e) { return false; }
}
// Lecture : { jours: {…}, total: {…}, dernier: [n dernières lignes gardées] }
function _eventSummary(n) {
  const out = { jours: (S && S.eventStats) || {}, total: {}, dernier: [] };
  Object.keys(out.jours).forEach(d => Object.keys(out.jours[d]).forEach(k => { if (k === '_m') return; out.total[k] = (out.total[k] || 0) + out.jours[d][k]; }));   // [MODES SÉPARÉS · 10/10/2026] _m = le détail par mode, pas une nature
  out.dernier = ((S && S.eventLog) || []).slice(-(n || 20));
  return out;
}
window._eventKind = _eventKind; window._eventNote = _eventNote; window._installChainTap = _installChainTap; window._eventSummary = _eventSummary; window._chainStamp = _chainStamp;

// ═══ [FLUX BINANCE · 17/09/2026] DONNÉES RÉELLES POUR WHALE / FLOW / VOLUME (A14, « go whale et binance » Rams) ═══
// Jusqu'ici les scouts whale_v1 et flow_v1 lisaient des « gros corps » et des « bougies vertes » — des proxys de prix,
// jamais un ordre ni un volume réel (audit #5). Le flux @trade que le collecteur reçoit déjà porte pour chaque trade
// la quantité (q) et le côté preneur (m = true → le preneur VEND) : c'est le vrai flux d'ordres, sans connexion en plus.
// S.flowStats[pair] = seaux d'une minute (30 derniers, RAM) : quantité achetée/vendue par les preneurs, nombre de
// trades, notionnel, et les GROS trades (notionnel > 8 × la moyenne mobile du notionnel de la paire, plancher 500 $).
// S.orderBook[pair] (RAM) = carnet REST /api/v3/depth?limit=20, une paire toutes les 5 s en tournante (≈ 1 tour/min),
// seulement en ligne : déséquilibre bid/ask des 20 niveaux, murs (niveau > 5 × la moyenne des niveaux), spread.
var _flowEmaNotional = {};   // { pair: notionnel moyen (EMA) }
const FLOW_BUCKET_MS = 60000, FLOW_KEEP = 30, FLOW_WHALE_MULT = 8, FLOW_WHALE_FLOOR_USD = 500;
function _recordTrade(pair, price, qty, buyerIsMaker, ts) {
  if (!isFinite(price) || !isFinite(qty) || price <= 0 || qty <= 0) return;
  if (!S.flowStats) S.flowStats = {};
  const arr = S.flowStats[pair] || (S.flowStats[pair] = []);
  const t0 = Math.floor((ts || Date.now()) / FLOW_BUCKET_MS) * FLOW_BUCKET_MS;
  let b = arr[arr.length - 1];
  if (!b || b.t !== t0) {
    if (b && t0 < b.t) return;                      // trade en retard : ignoré
    b = { t: t0, buyQ: 0, sellQ: 0, buyN: 0, sellN: 0, notional: 0, n: 0, bigBuy: 0, bigSell: 0, bigBuyUsd: 0, bigSellUsd: 0 };
    arr.push(b); if (arr.length > FLOW_KEEP) arr.splice(0, arr.length - FLOW_KEEP);
  }
  const usd = price * qty, sell = buyerIsMaker === true;
  if (sell) { b.sellQ += qty; b.sellN++; } else { b.buyQ += qty; b.buyN++; }
  b.notional += usd; b.n++;
  const ema = _flowEmaNotional[pair];
  if (ema && usd > FLOW_WHALE_MULT * ema && usd >= FLOW_WHALE_FLOOR_USD) { if (sell) { b.bigSell++; b.bigSellUsd += usd; } else { b.bigBuy++; b.bigBuyUsd += usd; } }
  _flowEmaNotional[pair] = ema ? ema + (usd - ema) * 0.02 : usd;
}
window._recordTrade = _recordTrade;
// Résumé des N dernières minutes : { n, buyQ, sellQ, imb (−1..+1, flux preneur), bigBuy, bigSell, bigNet (−1..+1), minutes }
function _flowSummary(pair, minutes) {
  const arr = (S.flowStats && S.flowStats[pair]) || [];
  const since = Math.floor(Date.now() / FLOW_BUCKET_MS) * FLOW_BUCKET_MS - (Math.max(1, minutes | 0) - 1) * FLOW_BUCKET_MS;
  const o = { n: 0, buyQ: 0, sellQ: 0, imb: 0, bigBuy: 0, bigSell: 0, bigBuyUsd: 0, bigSellUsd: 0, bigNet: 0, minutes: 0 };
  arr.forEach(b => { if (b.t < since) return; o.minutes++; o.n += b.n; o.buyQ += b.buyQ; o.sellQ += b.sellQ; o.bigBuy += b.bigBuy; o.bigSell += b.bigSell; o.bigBuyUsd += b.bigBuyUsd; o.bigSellUsd += b.bigSellUsd; });
  const tot = o.buyQ + o.sellQ; o.imb = tot > 0 ? (o.buyQ - o.sellQ) / tot : 0;
  const bt = o.bigBuyUsd + o.bigSellUsd; o.bigNet = bt > 0 ? (o.bigBuyUsd - o.bigSellUsd) / bt : 0;
  return o;
}
window._flowSummary = _flowSummary;
// Carnet : déséquilibre et murs sur 20 niveaux
function _parseDepth(pair, bids, asks) {
  const lv = a => (Array.isArray(a) ? a : []).map(x => [Number(x[0]), Number(x[1])]).filter(x => x[0] > 0 && x[1] > 0);
  const B = lv(bids), A = lv(asks);
  const bq = B.reduce((t, x) => t + x[1], 0), aq = A.reduce((t, x) => t + x[1], 0);
  const all = B.concat(A); const avg = all.length ? all.reduce((t, x) => t + x[1], 0) / all.length : 0;
  const wall = a => a.find(x => avg > 0 && x[1] > 5 * avg) || null;
  const bw = wall(B), aw = wall(A);
  const best = (B[0] && A[0]) ? { bid: B[0][0], ask: A[0][0] } : null;
  const ob = { t: Date.now(), imb: (bq + aq) > 0 ? (bq - aq) / (bq + aq) : 0, bidQ: bq, askQ: aq, bidWall: bw ? { p: bw[0], q: bw[1] } : null, askWall: aw ? { p: aw[0], q: aw[1] } : null, spreadPct: best ? (best.ask - best.bid) / best.bid * 100 : null };
  if (!S.orderBook) S.orderBook = {};
  S.orderBook[pair] = ob;
  return ob;
}
window._parseDepth = _parseDepth;
var _obCursor = 0;
function _pollOrderBook() {
  try {
    if (window._auraNetOffline) return;
    const pairs = (typeof _bgPairsToWatch === 'function') ? _bgPairsToWatch() : [];
    if (!pairs.length) return;
    const pair = pairs[_obCursor % pairs.length]; _obCursor++;
    const sym = String(pair).replace('/', '').toUpperCase();
    const ctl = (typeof AbortController === 'function') ? new AbortController() : null;
    const to = ctl ? setTimeout(function(){ try { ctl.abort(); } catch(e) {} }, 5000) : null;
    fetch('https://api.binance.com/api/v3/depth?symbol=' + sym + '&limit=20', ctl ? { signal: ctl.signal, cache: 'no-store' } : { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (to) clearTimeout(to); if (d && d.bids && d.asks) _parseDepth(pair, d.bids, d.asks); })
      .catch(() => { if (to) clearTimeout(to); });
  } catch(e) {}
}
window._pollOrderBook = _pollOrderBook;
setInterval(_pollOrderBook, 5000);   // une paire toutes les 5 s → 11 paires en ≈ 1 min, poids Binance négligeable

// ═══ [POSITIONNEMENT · 26/09/2026] FINANCEMENT + OPEN INTEREST + RATIO LONG/SHORT (lot 2 des sources, Rams « je les veux toutes ») ═══
// Les futures USDT-M de Binance exposent, sans clé, le positionnement des traders à levier : le taux de financement
// (positif = les longs paient les shorts = longs surpeuplés), l'open interest et son évolution (des positions s'ouvrent ou
// se ferment), et le ratio de comptes long/short. Une paire toutes les 20 s en tournante (≈ 4 min pour les 11 paires
// négociées en futures ; EUR/USDT n'a pas de contrat), jamais hors ligne, en RAM : S.positioning[pair].
var _posCursor = 0;
// [TOUTE PAIRE AUTOMATIQUE · 26/09/2026] symbole futures VÉRIFIÉ par paire : base → { sym ('' = aucun contrat), t } — la liste des pièces cotées « 1000… »
// était figée (PEPE, SHIB, FLOKI, BONK) : une nouvelle pièce cotée ainsi (ou sans contrat) restait « en attente » pour toujours.
var _futSymCache = {};
function _futSymbol(pair) {
  var base = String(pair || '').split('/')[0];
  if (!base || base === 'EUR' || base === 'GBP') return null;          // pas de contrat perpétuel
  var c = _futSymCache[base];
  if (c && (Date.now() - c.t) < 86400000) return c.sym || null;        // vérifié il y a moins de 24 h
  if (base === 'PEPE' || base === 'SHIB' || base === 'FLOKI' || base === 'BONK') return '1000' + base + 'USDT';
  return base + 'USDT';
}
// Sonde : 'ok' (le contrat existe), 'invalid' (HTTP 400 : symbole inconnu des futures), 'error' (réseau : rien n'est conclu).
async function _futProbe(sym) {
  try {
    var r = await fetch('https://fapi.binance.com/fapi/v1/premiumIndex?symbol=' + sym, { cache: 'no-store', signal: (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) ? AbortSignal.timeout(6000) : undefined });
    return r.ok ? 'ok' : (r.status === 400 ? 'invalid' : 'error');
  } catch (e) { return 'error'; }
}
// Pas de réponse pour le symbole supposé : on le sonde, puis la variante (avec / sans « 1000 ») ; le résultat est mis en cache 24 h.
async function _futDiscover(pair, sym) {
  var base = String(pair || '').split('/')[0];
  var c = _futSymCache[base];
  if (c && (Date.now() - c.t) < 86400000) return c.sym;
  var p1 = await _futProbe(sym);
  if (p1 === 'ok') { _futSymCache[base] = { sym: sym, t: Date.now() }; return sym; }
  if (p1 !== 'invalid') return null;
  var alt = /^1000/.test(sym) ? sym.slice(4) : '1000' + sym;
  var p2 = await _futProbe(alt);
  if (p2 === 'ok') { _futSymCache[base] = { sym: alt, t: Date.now() }; return alt; }
  if (p2 === 'invalid') _futSymCache[base] = { sym: '', t: Date.now() };
  return null;
}
// Interprète les trois réponses (pure, testée) : { funding (%/8 h), oiNow, oiChg2h (%), lsRatio, t } ou null
function _positioningParse(premium, oiHist, ls) {
  var out = { funding: null, oiNow: null, oiChg2h: null, lsRatio: null, t: Date.now() }, any = false;
  if (premium && isFinite(Number(premium.lastFundingRate))) { out.funding = Math.round(Number(premium.lastFundingRate) * 100 * 1e5) / 1e5; any = true; }
  if (Array.isArray(oiHist) && oiHist.length >= 2) {
    var first = Number(oiHist[0].sumOpenInterest), last = Number(oiHist[oiHist.length - 1].sumOpenInterest);
    if (isFinite(first) && first > 0 && isFinite(last)) { out.oiNow = last; out.oiChg2h = Math.round((last - first) / first * 100 * 100) / 100; any = true; }
  }
  if (Array.isArray(ls) && ls.length && isFinite(Number(ls[ls.length - 1].longShortRatio))) { out.lsRatio = Math.round(Number(ls[ls.length - 1].longShortRatio) * 1000) / 1000; any = true; }
  return any ? out : null;
}
async function _positioningRefresh() {
  try {
    if (window._auraNetOffline) return null;
    var pairs = (typeof _bgPairsToWatch === 'function') ? _bgPairsToWatch().filter(_futSymbol) : [];
    if (!pairs.length) return null;
    var pair = pairs[_posCursor % pairs.length]; _posCursor++;
    var sym = _futSymbol(pair);
    var opt = { cache: 'no-store', signal: (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) ? AbortSignal.timeout(6000) : undefined };
    var get = function (url) { return fetch(url, opt).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
    var res = await Promise.all([
      get('https://fapi.binance.com/fapi/v1/premiumIndex?symbol=' + sym),
      get('https://fapi.binance.com/futures/data/openInterestHist?symbol=' + sym + '&period=15m&limit=9'),
      get('https://fapi.binance.com/futures/data/globalLongShortAccountRatio?symbol=' + sym + '&period=15m&limit=1')
    ]);
    var parsed = _positioningParse(res[0], res[1], res[2]);
    if (parsed) { if (!S.positioning) S.positioning = {}; S.positioning[pair] = parsed; }
    else if (!res[0]) { try { await _futDiscover(pair, sym); } catch (e) {} }   // [TOUTE PAIRE AUTOMATIQUE · 26/09/2026] symbole à vérifier (préfixe 1000, pas de contrat)
    return parsed;
  } catch (e) { return null; }
}
window._futSymbol = _futSymbol; window._positioningParse = _positioningParse; window._positioningRefresh = _positioningRefresh; window._futDiscover = _futDiscover;
setTimeout(_positioningRefresh, 25000);
setInterval(_positioningRefresh, 20000);

// ═══ [LIQUIDATIONS · 26/09/2026] LE FLUX DES LIQUIDATIONS (lot 3 des sources, Rams « je les veux toutes ») ═══
// Les futures Binance diffusent chaque ordre de liquidation forcée du marché entier sur UN seul flux public
// (!forceOrder@arr). Une liquidation de long est une vente forcée (pression baissière, capitulation) ; une liquidation
// de short est un achat forcé (squeeze haussier). On les range par paire et par minute (30 dernières, RAM) :
// S.liqStats[pair] = [{ t, longUsd, shortUsd, n }]. Lu par whale_v1 (03). Une connexion, réouverte avec backoff
// 30 s → 5 min, jamais hors ligne. Symboles futures → paires : BTCUSDT → BTC/USDT, 1000PEPEUSDT → PEPE/USDT.
var _liqWs = null, _liqRetryMs = 30000, _liqNextTry = 0;
var LIQ_BUCKET_MS = 60000, LIQ_KEEP = 30;
function _liqPairOf(symbol) {
  var m = /^(1000)?([A-Z0-9]+?)USDT$/.exec(String(symbol || ''));
  if (!m) return null;
  var pair = m[2] + '/USDT';
  return (typeof PAIRS !== 'undefined' && PAIRS && PAIRS[pair]) ? pair : null;
}
// Une liquidation (objet `o` du message forceOrder) : S = 'SELL' → un LONG est liquidé ; 'BUY' → un SHORT. Pure, testée.
function _liqRecord(o, now) {
  if (!o) return null;
  var pair = _liqPairOf(o.s); if (!pair) return null;
  var px = Number(o.ap || o.p), q = Number(o.q), usd = px * q;
  if (!(px > 0) || !(q > 0) || !isFinite(usd)) return null;
  if (!S.liqStats) S.liqStats = {};
  var arr = S.liqStats[pair] || (S.liqStats[pair] = []);
  var t0 = Math.floor((now || Date.now()) / LIQ_BUCKET_MS) * LIQ_BUCKET_MS;
  var b = arr[arr.length - 1];
  if (!b || b.t !== t0) { if (b && t0 < b.t) return null; b = { t: t0, longUsd: 0, shortUsd: 0, n: 0 }; arr.push(b); if (arr.length > LIQ_KEEP) arr.splice(0, arr.length - LIQ_KEEP); }
  if (String(o.S).toUpperCase() === 'SELL') b.longUsd += usd; else b.shortUsd += usd;
  b.n++;
  return { pair: pair, usd: usd, side: String(o.S).toUpperCase() === 'SELL' ? 'long' : 'short' };
}
// Résumé des N dernières minutes : { longUsd, shortUsd, n, net (−1 = que des longs liquidés … +1 = que des shorts), minutes }
function _liqSummary(pair, minutes, now) {
  var arr = (S.liqStats && S.liqStats[pair]) || [];
  var since = Math.floor((now || Date.now()) / LIQ_BUCKET_MS) * LIQ_BUCKET_MS - (Math.max(1, minutes | 0) - 1) * LIQ_BUCKET_MS;
  var o = { longUsd: 0, shortUsd: 0, n: 0, net: 0, minutes: 0 };
  arr.forEach(function (b) { if (b.t < since) return; o.minutes++; o.longUsd += b.longUsd; o.shortUsd += b.shortUsd; o.n += b.n; });
  var tot = o.longUsd + o.shortUsd; o.net = tot > 0 ? (o.shortUsd - o.longUsd) / tot : 0;
  return o;
}
function _openLiqWs() {
  try {
    if (window._auraNetOffline) return false;
    if (_liqWs && (_liqWs.readyState === 0 || _liqWs.readyState === 1)) return false;
    if (Date.now() < _liqNextTry) return false;
    var ws = new WebSocket('wss://fstream.binance.com/ws/!forceOrder@arr');
    _liqWs = ws;
    ws.onopen = function () { _liqRetryMs = 30000; };
    ws.onmessage = function (evt) { try { var m = JSON.parse(evt.data); if (m && m.o) _liqRecord(m.o, Number(m.E) || Date.now()); } catch (e) {} };
    ws.onerror = function () {};
    ws.onclose = function () { _liqWs = null; _liqNextTry = Date.now() + _liqRetryMs; _liqRetryMs = Math.min(300000, _liqRetryMs * 2); };
    return true;
  } catch (e) { _liqNextTry = Date.now() + _liqRetryMs; _liqRetryMs = Math.min(300000, _liqRetryMs * 2); return false; }
}
window._liqPairOf = _liqPairOf; window._liqRecord = _liqRecord; window._liqSummary = _liqSummary; window._openLiqWs = _openLiqWs;
setTimeout(_openLiqWs, 12000);
setInterval(_openLiqWs, 15000);   // gardien : rouvre si fermé, après le backoff, jamais hors ligne

// ═══ [CONTEXTE 1 H / 4 H · 26/09/2026] LECTURE DES HORIZONS SUPÉRIEURS (lot 4 des sources, Rams « Go 4 ») ═══
// Chaque siège lisait sa propre bougie de 15 min et rien au-dessus. Les séries 1 h et 4 h existent déjà (S.realCandles,
// agrégées en direct depuis le flux @trade, 100 gardées en sauvegarde) mais personne ne les lisait, et elles se remplissaient
// de dojis (_gap) à chaque coupure. Ici : (1) une lecture PURE et bornée d'un horizon — EMA courte moins EMA longue, et pente
// de la longue, mesurées en unités d'ATR (sans échelle : la même règle vaut pour BTC et PEPE, pour 1 h et 4 h) ; une série
// courte, périmée (> 2 bougies) ou trouée (> 25 % de dojis) est REFUSÉE (ok:false + motif) — jamais un chiffre inventé ;
// (2) un rafraîchissement REST des deux séries (klines officielles Binance, 60 bougies) qui remplace les dojis et garde les
// horizons vrais : une série toutes les 10 s au plus, chaque série au plus toutes les 10 min, et au moins une fois par bougie
// (1 h / 4 h), jamais hors ligne. Le siège geopolitic_v1 (03) lit _ctxHorizonRead ; l'attribution (10i) le mesure sous « contexte ».
var CTX_TFS = ['1h', '4h'];
var CTX_REST_MIN_MS = 600000;   // deux appels REST pour la même série : ≥ 10 min, même en échec
function _ctxEmaSeries(vals, n) {
  var k = 2 / (n + 1), out = [], e = null;
  for (var i = 0; i < vals.length; i++) { e = (e === null) ? vals[i] : vals[i] * k + e * (1 - k); out.push(e); }
  return out;
}
// Lecture d'un horizon. G : gènes du siège (emaF, emaS, slopeN, atrN, minBars, kGap, kSlope). Retour :
// { ok:true, t (−1…+1), gapAtr, slopeAtr, atrPct, bars, gaps } ou { ok:false, why:'court'|'périmé'|'lacunaire'|'plat', bars }.
function _ctxHorizonRead(pair, tf, G, now) {
  var tfMs = REAL_CANDLE_INTERVALS[tf]; if (!tfMs) return null;
  G = G || {}; now = (typeof now === 'number') ? now : Date.now();
  var arr = (typeof S !== 'undefined' && S && S.realCandles && S.realCandles[pair] && S.realCandles[pair][tf]) || [];
  var minBars = Math.max(12, Math.round(Number(G.minBars) || 24));
  if (arr.length < minBars) return { ok: false, why: 'court', bars: arr.length };
  var last = arr[arr.length - 1];
  if (!last || !(typeof last.ts === 'number') || !(now - last.ts < 2 * tfMs)) return { ok: false, why: 'périmé', bars: arr.length };
  var win = arr.slice(-Math.min(arr.length, 60)), gaps = 0, i;
  for (i = 0; i < win.length; i++) if (win[i]._gap === true) gaps++;
  if (gaps / win.length > 0.25) return { ok: false, why: 'lacunaire', bars: win.length, gaps: gaps };
  var closes = [];
  for (i = 0; i < win.length; i++) { var cc = Number(win[i].c); if (!(cc > 0)) return { ok: false, why: 'plat', bars: win.length, gaps: gaps }; closes.push(cc); }
  var eF = Math.max(2, Math.round(Number(G.emaF) || 8)), eS = Math.max(eF + 2, Math.round(Number(G.emaS) || 21));
  var sN = Math.max(1, Math.round(Number(G.slopeN) || 3)), aN = Math.max(2, Math.round(Number(G.atrN) || 14));
  var emaF = _ctxEmaSeries(closes, eF), emaS = _ctxEmaSeries(closes, eS), L = win.length - 1;
  var tr = 0, cnt = 0;
  for (i = Math.max(1, win.length - aN); i < win.length; i++) {
    var c = win[i], p = win[i - 1], hi = Number(c.h), lo = Number(c.l), pc = Number(p.c);
    if (!(hi >= lo) || !(pc > 0)) continue;
    tr += Math.max(hi - lo, Math.abs(hi - pc), Math.abs(lo - pc)); cnt++;
  }
  var atr = cnt ? tr / cnt : 0;
  if (!(atr > 0)) return { ok: false, why: 'plat', bars: win.length, gaps: gaps };
  var kGap = (typeof G.kGap === 'number') ? G.kGap : 0.5, kSlope = (typeof G.kSlope === 'number') ? G.kSlope : 0.5;
  var gapAtr = (emaF[L] - emaS[L]) / atr, slopeAtr = (emaS[L] - emaS[Math.max(0, L - sN)]) / atr;
  var t = Math.max(-1, Math.min(1, gapAtr * kGap + slopeAtr * kSlope));
  return { ok: true, t: Math.round(t * 1000) / 1000, gapAtr: Math.round(gapAtr * 1000) / 1000, slopeAtr: Math.round(slopeAtr * 1000) / 1000,
           atrPct: Math.round(atr / closes[L] * 10000) / 100, bars: win.length, gaps: gaps };
}
// Une série de contexte a-t-elle besoin d'un rafraîchissement REST ? courte (< 30), périmée (> 2 bougies), trouée (un doji
// de coupure dans les 30 dernières), ou simplement pas rafraîchie depuis une bougie entière (les klines officielles valent
// mieux que l'agrégation du flux).
var _ctxRestAt = {}, _ctxCursor = 0;
function _ctxSeriesNeedsRest(pair, tf, now) {
  var tfMs = REAL_CANDLE_INTERVALS[tf] || 3600000;
  var arr = (S.realCandles && S.realCandles[pair] && S.realCandles[pair][tf]) || [];
  if (arr.length < 30) return 'court';
  if (now - (arr[arr.length - 1].ts || 0) > 2 * tfMs) return 'périmé';
  for (var i = Math.max(0, arr.length - 30); i < arr.length; i++) if (arr[i]._gap === true) return 'lacunaire';
  if (now - (_ctxRestAt[pair + '_' + tf] || 0) > tfMs) return 'bougie';
  return null;
}
// Une série (paire·tf) par appel, en tournante, jamais hors ligne. Retourne la clé rafraîchie ou null.
function _ctxCandlesRefresh() {
  try {
    if (window._auraNetOffline) return null;
    if (typeof _fetchAndBootstrapRealCandles !== 'function') return null;
    var pairs = (typeof _bgPairsToWatch === 'function') ? _bgPairsToWatch() : [];
    if (!pairs.length) return null;
    var now = Date.now(), slots = [];
    pairs.forEach(function (p) { CTX_TFS.forEach(function (tf) { slots.push([p, tf]); }); });
    for (var i = 0; i < slots.length; i++) {
      var s = slots[(_ctxCursor + i) % slots.length], key = s[0] + '_' + s[1];
      if (now - (_ctxRestAt[key] || 0) < CTX_REST_MIN_MS) continue;
      if (!_ctxSeriesNeedsRest(s[0], s[1], now)) continue;
      _ctxRestAt[key] = now; _ctxCursor = (_ctxCursor + i + 1) % slots.length;
      _fetchAndBootstrapRealCandles(s[0], s[1], true);
      return key;
    }
    return null;
  } catch (e) { return null; }
}
window._ctxHorizonRead = _ctxHorizonRead; window._ctxSeriesNeedsRest = _ctxSeriesNeedsRest; window._ctxCandlesRefresh = _ctxCandlesRefresh;
setTimeout(_ctxCandlesRefresh, 30000);
setInterval(_ctxCandlesRefresh, 10000);   // 12 paires × 2 horizons : tour complet en 4 min au boot, puis ≈ 15 appels/h

// ═══ [1b-a · 14/09/2026] FILTRE OUTLIER NON AUTO-BLOQUANT ═══
// Avant : chaque prix WS était comparé au dernier close 5m (jamais re-bootstrappé) — dès que cette série datait
// (pause, veille, coupure, mouvement > 2 %), 100 % des prix étaient rejetés pour TOUTES les timeframes, à vie
// (audit 14/09 : ETH 5m à 1 919 du 19/08 pour un prix à 2 501 ; 7 paires EV sans bougie 15m pendant 17 h).
// Désormais : référence = dernier prix RÉEL accepté de la paire (WS, kline ou bootstrap REST) s'il a moins de
// 5 min ; > 2 % d'écart → rejet (glitch). Sans référence fraîche, le prix est accepté et DEVIENT la référence :
// le filtre se répare seul en 5 min au lieu de se verrouiller. Source unique pour @trade, @kline et le modal.
var _rcLastPx = {};   // { 'BTC/USDT': { px, ts } }
var _rcLastJump = {}; // [GO ARGENT · 13/10/2026] { 'BTC/USDT': ts } dernier prix REÇU mais écarté pour un saut de plus de 2 % (le flux vit)
function _rcOutlier(pair, price, ts) {
  if (!isFinite(price) || price <= 0) return true;
  var now = ts || Date.now();
  var ref = _rcLastPx[pair];
  if (ref && (now - ref.ts) < 300000 && Math.abs(price - ref.px) / ref.px > 0.02) { _rcLastJump[pair] = now; return true; }
  _rcLastPx[pair] = { px: price, ts: now };
  return false;
}
window._rcOutlier = _rcOutlier;
// [GO ARGENT · 13/10/2026] âge du dernier prix RÉEL REÇU (accepté, ou écarté pour un saut > 2 % : le marché bouge, le flux vit) — Infinity si aucun.
// Lu par les gardes « aucune sortie sur un prix figé » (07 learnFromOpenPositions, 10f _botExitSweep) : un saut de prix ne doit pas couper les sorties
// pendant les 5 min où le filtre l'écarte (revue du 13/10, 2e passage). _rcPriceAge (prix ACCEPTÉ) reste celui de la mémoire des chemins.
function _rcSeenAge(pair) { var a = _rcPriceAge(pair), j = _rcLastJump[pair]; return j ? Math.min(a, Date.now() - j) : a; }
window._rcSeenAge = _rcSeenAge;
// [PRIX FIGÉ · 25/09/2026] âge (ms) du dernier prix RÉEL accepté pour la paire — Infinity si aucun. Lu par la mémoire des chemins :
// pendant une coupure, ps.price ne bouge plus et un chemin enregistré sur ce prix figé est faux (PEPE 24/09 : P&L figé à −0,699 %
// à 15, 30 et 60 min pendant que le marché filait vers −5 %).
function _rcPriceAge(pair) { var ref = _rcLastPx[pair]; return ref ? (Date.now() - ref.ts) : Infinity; }
window._rcPriceAge = _rcPriceAge;
// [CONTEXTE 1 H / 4 H · 26/09/2026] le dernier prix réel ACCEPTÉ (celui dont _rcPriceAge mesure l'âge) — 0 si aucun.
function _rcLastPrice(pair) { var ref = _rcLastPx[pair]; return (ref && typeof ref.px === 'number' && isFinite(ref.px) && ref.px > 0) ? ref.px : 0; }
window._rcLastPrice = _rcLastPrice;

/**
 * Agrège un prix réel dans les bougies de toutes les granularités
 * Appelé à chaque arrivée d'un vrai prix CoinGecko/Binance
 * @param {string} pair - ex: 'BTC/USDT'
 * @param {number} price - prix en USDT
 * @param {number} ts - timestamp en ms (defaults to Date.now())
 */
// v7.12 LIVRAISON 6 · Insère/met à jour une bougie reçue via stream @kline
// (données OHLCV officielles Binance, plus précises que l'agrégation depuis @trade)
function _upsertKlineCandle(pair, interval, k) {
  if (!pair || !interval || !k) return;
  _bnLiveTs[pair] = Date.now();   // [PRIX 12 PAIRES · 26/09/2026] kline Binance reçue

  // v7.12 LIVRAISON 11 · Signaler au watchdog réseau (kline est un prix réel reçu)
  if (typeof markRealPriceReceived === 'function') markRealPriceReceived();

  _ensureRealCandlesStruct();
  if (!S.realCandles[pair] || !S.realCandles[pair][interval]) return;
  const arr = S.realCandles[pair][interval];

  // [1b-a · 14/09/2026] référence = dernier prix réel accepté de la paire (< 5 min), plus jamais le dernier close
  // de la série (une série figée rejetait toute kline à vie). La cohérence h/l vs close reste vérifiée ci-dessous.
  if (_rcOutlier(pair, k.c, Date.now())) return;

  // Sanity intra-bougie : rejeter aussi si h/l s'écartent de >2% du close
  // (cas où la bougie elle-même est cohérente avec ref mais a une mèche corrompue)
  if (isFinite(k.c) && k.c > 0) {
    if (Math.abs(k.h - k.c) / k.c > 0.02) return;
    if (Math.abs(k.l - k.c) / k.c > 0.02) return;
  }

  // Chercher si la bougie existe déjà (même ts)
  const idx = arr.findIndex(c => c.ts === k.ts);
  const candleObj = {
    ts: k.ts, o: k.o, h: k.h, l: k.l, c: k.c, v: k.v,
    n: k.n || 1
  };
  if (idx >= 0) {
    arr[idx] = candleObj;
  } else {
    arr.push(candleObj);
    arr.sort((a, b) => a.ts - b.ts);
    if (arr.length > REAL_CANDLES_MAX) arr.splice(0, arr.length - REAL_CANDLES_MAX);
  }
}
window._upsertKlineCandle = _upsertKlineCandle;

// v7.12 LIVRAISON 6 · Agrège un prix dans toutes les granularités SAUF la sélectionnée
// (la timeframe sélectionnée reçoit les klines officielles via _upsertKlineCandle)
// [ANTI-FLOOD WS · 05/08/2026] correction prescrite par la sonde Gel de Guardian
// (« Flood WebSocket @trade · 1434 messages/gel ») : l'AGRÉGATION BOUGIES est limitée à
// 1 passage / 250 ms / paire. En marché actif, les 8 flux @trade délivrent des centaines de
// transactions/s ; agréger chacune (boucle sur tous les intervalles + allocations) créait le
// churn → pauses GC → gels ~10 s. 4 échantillons/s suffisent largement pour des bougies.
// NE THROTTLE PAS : ps.price ni _leverageMarginCheck — la solvabilité du levier reste
// vérifiée À CHAQUE tick de prix (règle du 27/07, intouchée).
var _wsAggLastByPair = {};
function _wsAggGate(pair){
  const _n = Date.now();
  if (_wsAggLastByPair[pair] && (_n - _wsAggLastByPair[pair]) < 250) return false;
  _wsAggLastByPair[pair] = _n;
  return true;
}

function _aggregateRealPriceOtherIntervals(pair, price, ts) {
  if (!pair || !isFinite(price) || price <= 0) return;
  if (!ts) ts = Date.now();

  // v7.12 LIVRAISON 11 · Signaler au watchdog (couvre les WS multi-paires en BG)
  if (typeof markRealPriceReceived === 'function') markRealPriceReceived();

  _ensureRealCandlesStruct();
  if (!S.realCandles[pair]) return;
  // [1b-a · 14/09/2026] filtre unique en tête (référence = dernier prix accepté < 5 min), plus de comparaison au
  // dernier close de chaque intervalle : un intervalle figé se verrouillait pour toujours.
  if (_rcOutlier(pair, price, ts)) return;
  const skipInterval = (typeof _realCandlesState !== 'undefined') ? _realCandlesState.selectedInterval : null;
  Object.entries(REAL_CANDLE_INTERVALS).forEach(([interval, intervalMs]) => {
    if (interval === skipInterval) return;
    const arr = S.realCandles[pair][interval];
    if (!arr) return;
    const candleStart = _candleStartTs(ts, intervalMs);
    const lastCandle = arr[arr.length - 1];
    if (!lastCandle || lastCandle.ts < candleStart) {
      arr.push({ ts: candleStart, o: price, h: price, l: price, c: price, v: 0, n: 1 });
      if (arr.length > REAL_CANDLES_MAX) arr.splice(0, arr.length - REAL_CANDLES_MAX);
    } else if (lastCandle.ts === candleStart) {
      if (price > lastCandle.h) lastCandle.h = price;
      if (price < lastCandle.l) lastCandle.l = price;
      lastCandle.c = price;
      lastCandle.n = (lastCandle.n || 0) + 1;
      if (typeof lastCandle.v !== 'number') lastCandle.v = 0;
    }
  });
}
window._aggregateRealPriceOtherIntervals = _aggregateRealPriceOtherIntervals;

function _aggregateRealPrice(pair, price, ts) {
  if (!pair || !isFinite(price) || price <= 0) return;
  if (!ts) ts = Date.now();

  // v7.12 LIVRAISON 11 · Signaler au watchdog réseau qu'on reçoit un prix réel
  // (sinon le watchdog déclenche "Connexion instable · bot en pause" à tort
  //  car en mode Réel les prix viennent du WS, pas de CoinGecko)
  if (typeof markRealPriceReceived === 'function') markRealPriceReceived();

  _ensureRealCandlesStruct();
  if (!S.realCandles[pair]) return;

  // [1b-a · 14/09/2026] filtre outlier : référence = dernier prix réel accepté de la paire (< 5 min), voir
  // _rcOutlier. Le close 5m n'est plus jamais la référence (série jamais re-bootstrappée = verrou à vie).
  if (_rcOutlier(pair, price, ts)) return;

  Object.entries(REAL_CANDLE_INTERVALS).forEach(([interval, intervalMs]) => {
    const arr = S.realCandles[pair][interval];
    if (!arr) return;

    const candleStart = _candleStartTs(ts, intervalMs);
    const lastCandle = arr[arr.length - 1];

    if (!lastCandle || lastCandle.ts < candleStart) {
      // ═══ v7.12 LIVRAISON 5 · GAP-FILL ═══
      // Si plusieurs bougies se sont écoulées sans trade (ex: WS coupé 15min sur 5m),
      // on remplit les buckets manquants avec des bougies "doji" (o=h=l=c=lastClose, v=0)
      // pour préserver la chronologie temporelle continue
      if (lastCandle && lastCandle.ts < candleStart) {
        const lastClose = lastCandle.c;
        let nextTs = lastCandle.ts + intervalMs;
        let gapFilled = 0;
        while (nextTs < candleStart && gapFilled < 50) {  // limite sécurité 50 bougies
          arr.push({
            ts: nextTs,
            o: lastClose, h: lastClose, l: lastClose, c: lastClose,
            v: 0, n: 0,
            _gap: true   // marqueur pour debug
          });
          nextTs += intervalMs;
          gapFilled++;
        }
      }
      // Nouvelle bougie courante
      arr.push({
        ts: candleStart,
        o: price,
        h: price,
        l: price,
        c: price,
        v: 0,           // v7.12 LIVRAISON 5 · init volume à 0
        n: 1
      });
      // Rotation FIFO si trop de bougies
      if (arr.length > REAL_CANDLES_MAX) {
        arr.splice(0, arr.length - REAL_CANDLES_MAX);
      }
    } else if (lastCandle.ts === candleStart) {
      // Même bougie : on met à jour
      if (price > lastCandle.h) lastCandle.h = price;
      if (price < lastCandle.l) lastCandle.l = price;
      lastCandle.c = price;
      if (lastCandle._r) delete lastCandle._r;   // [DÉGEL DES VOIX · 02/10/2026] retouchée par le flux : plus une bougie REST (v devient un compte de messages, plus bas) — _aggregateRealPriceOtherIntervals, qui ne touche pas v, garde la marque
      lastCandle.n = (lastCandle.n || 0) + 1;
      // v7.12 LIVRAISON 5 · accumulation du volume estimé
      // Sur le stream "trade" Binance on n'a pas la qty trade par trade
      // (sauf via msg.q), mais on compte le nombre de trades comme proxy de volume
      // Si v existait déjà (du backfill), on l'incrémente; sinon on initialise
      if (typeof lastCandle.v !== 'number') lastCandle.v = 0;
      // n compte les trades, on garde v = nb_trades comme volume relatif
      // (sera plus précis si on switche au stream @kline plus tard)
      lastCandle.v = lastCandle.n;
    }
  });

  // ═══ Redessin instantané si modal ouvert et que ça concerne la paire affichée ═══
  if (typeof _realCandlesState !== 'undefined' && _realCandlesState.selectedPair === pair) {
    const modal = (typeof _rcOuvert === 'function' ? _rcOuvert() : !!document.getElementById('realCandlesModal'));   // [GO MARCHÉ DIRECT · 19/12/2026] la fenêtre ou le graphe en direct de Marché
    if (modal && typeof _renderRealCandles === 'function') {
      try { _renderRealCandles(); } catch(e) { /* silent */ }
    }
  }
}

/**
 * Hook public pour agréger plusieurs prix d'un coup (depuis CG/BN)
 * @param {Object} pricesByPair - { 'BTC/USDT': 67000, 'ETH/USDT': 3500, ... }
 */
function _aggregateRealPrices(pricesByPair) {
  const ts = Date.now();
  Object.entries(pricesByPair || {}).forEach(([pair, price]) => {
    _aggregateRealPrice(pair, price, ts);
  });
}

// API publique
window._aggregateRealPrice  = _aggregateRealPrice;
window._aggregateRealPrices = _aggregateRealPrices;
window._ensureRealCandlesStruct = _ensureRealCandlesStruct;
window.REAL_CANDLE_INTERVALS = REAL_CANDLE_INTERVALS;

// Init au chargement
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(_ensureRealCandlesStruct, 1000));
} else {
  setTimeout(_ensureRealCandlesStruct, 1000);
}

// Helper de diagnostic (utilisable dans la console pour vérifier)
window._dumpRealCandles = function(pair, interval) {
  if (!S.realCandles || !S.realCandles[pair] || !S.realCandles[pair][interval]) {
    console.log('Aucune bougie pour', pair, interval);
    return [];
  }
  const arr = S.realCandles[pair][interval];
  console.log(`[Bougies réelles] ${pair} · ${interval} · ${arr.length} bougies`);
  arr.slice(-5).forEach(k => {
    const date = new Date(k.ts).toLocaleString('fr');
    console.log(`  ${date} · O:${k.o.toFixed(2)} H:${k.h.toFixed(2)} L:${k.l.toFixed(2)} C:${k.c.toFixed(2)} (${k.n} prix)`);
  });
  return arr;
};

async function fetchLivePrices(force = false) {
  if(_fetchInProgress) return;
  const now = Date.now();
  if(!force && now - _lastPriceFetch < 8000) return;

  _fetchInProgress = true;
  _setLiveIndicator('fetching');

  try {
    // [PRIX 12 PAIRES · 26/09/2026] demande construite depuis les paires ACTIVES (identifiants uniques, devises si EUR / GBP)
    const _cgPairs = Object.keys(PAIRS || {}), _cgIdSet = new Set(), _cgVs = new Set(['usd']);
    _cgPairs.forEach(p => { const id = _cgIdFor(p); if (id) _cgIdSet.add(id); const b = p.split('/')[0].toUpperCase(); if (CG_FIAT[b]) _cgVs.add(CG_FIAT[b]); });
    if (_cgPairs.some(p => !_cgIdFor(p))) { try { _cgResolveUnknown(); } catch(e) {} }
    const ids   = Array.from(_cgIdSet).join(',');
    const url   = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=${Array.from(_cgVs).join(',')}&include_24hr_change=true`;
    const resp  = await fetch(url, { signal: AbortSignal.timeout(10000) });  // v7.0: 10s timeout

    if(!resp.ok) throw new Error('HTTP '+resp.status);
    const data  = await resp.json();
    try { if (typeof window !== 'undefined' && window._perfOp) window._perfOp('traitement CoinGecko'); } catch(e) {}   // [16/08] continuation réseau marquée pour la sonde

    let updated = 0, _cgFallback = 0;
    const _cgMissing = [];
    _cgPairs.forEach(pair => {
      const _q = _cgQuote(pair, data);
      if(!_q) { _cgMissing.push(pair.split('/')[0]); return; }

      const realPrice   = _q.price;
      const change24h   = _q.change;
      const ps          = S.pairStates[pair];
      const cfg         = PAIRS[pair];
      if(!ps || !cfg) return;

      const prevPrice   = ps.price;
      const priceDelta  = Math.abs(realPrice - prevPrice);
      // [PRIX 12 PAIRES · 26/09/2026] Binance vivant pour cette paire (< 60 s) : CoinGecko (agrégé, jusqu'à ~1 min de retard, EUR déduit de l'USDT)
      // ne touche ni au prix des modes réels ni aux bougies réelles — il créait de fausses mèches. L'école (AA) garde son ancrage.
      const _bnOk = _bnLive(pair);

      // Smooth transition: blend real price over 3 ticks to avoid jarring jumps
      // v6.9: first fetch = prix immédiat, suivants = blend doux
      if((S.tradingMode === 'sim' && !(typeof _aaReelle === 'function' && _aaReelle())) || !_bnOk) {   // [GO AA RÉELLE · 13/12/2026] l'AA réelle comme l'EV / RE
        if(!ps._targetPrice && Math.abs(realPrice - ps.price) / ps.price > 0.005) {
          ps.price = realPrice;  // premier sync: immédiat
          if(ps.candles.length > 0) ps.candles[ps.candles.length-1].c = realPrice;
        }
        ps._targetPrice   = realPrice;
      }
      // [ÉCOLE VIVANTE · 10/10/2026] l'AA en play derrière un autre écran reçoit le même ancrage, au même moment, du même prix (_schoolBgAnchor, plus bas)
      if (typeof _schoolBgAnchor === 'function') _schoolBgAnchor(pair, realPrice);
      ps.pnl24h         = change24h;
      if (typeof _ref24Set === 'function' && isFinite(change24h) && change24h > -99 && realPrice > 0) _ref24Set(pair, realPrice / (1 + change24h / 100), 'coingecko');   // [CARTES · 05/10/2026]

      // v7.12 LIVRAISON 1 · agrège dans les bougies temps réel (5m/15m/1h) — [PRIX 12 PAIRES] seulement en secours de Binance
      if(!_bnOk) { _cgFallback++; try { _aggregateRealPrice(pair, realPrice); } catch(e) { /* silent */ } }

      // Update dynamic min/max around real price (±35% — never locked)
      cfg.minP          = realPrice * 0.65;
      cfg.maxP          = realPrice * 1.55;


      // vol = typical tick-move ≈ daily_range / sqrt(96) tick_periods
      const dailyRange  = realPrice * Math.abs(change24h) / 100;
      // [MODES SÉPARÉS · 10/10/2026] variation 24 h exactement nulle ou absente (02 _cgQuote rend alors 0) : l'amplitude d'avant est GARDÉE. Avant, chaque
      // réception la multipliait par 0,3 (toutes les 15 s) : le hasard de la paire s'éteignait en quelques minutes dans l'école, puis son volume devenait
      // « x / 0 » (piège de la première sonde du 10/10). Dès qu'une vraie variation revient, la formule reprend, inchangée — et une amplitude déjà éteinte ou
      // illisible en mémoire (0, NaN : état hérité d'avant) est réparée par cette même réception (relecture adverse du 10/10 soir).
      if (dailyRange > 0) cfg.vol = Math.max(((cfg.vol > 0 && isFinite(cfg.vol)) ? cfg.vol : 0) * 0.3, dailyRange / 9.8);

      updated++;
    });

    _lastPriceFetch  = Date.now();
    if (typeof markRealPriceReceived === 'function') markRealPriceReceived();
    _pricesFetched   = true;
    _priceRetryDelay = 2000;  // v7.0: reset backoff on success
    _cgFailCount     = 0;     // v7.12: reset CG fail counter
    _priceSource     = 0;     // back to primary source

    // v7.0: Affichage "LIVE HH:MM" persistant (pas de retour à ● LIVE)
    const t = new Date().toLocaleTimeString('fr',{hour:'2-digit',minute:'2-digit'});
    _setLiveIndicator('live', `● LIVE CG ${t}`);

    if(updated > 0) {
      // v7.0: ChainLog silencieux — pas d'affichage toast inutile
      // [RESTAURÉ 05/08 · régression du 04/08] battement prix journalisé 1×/2min max :
      // à ~15 s il noyait le journal plafonné (l'indicateur ● LIVE reste la preuve continue).
      const _nowPx = Date.now();
      if (!S._lastPriceChainLog || _nowPx - S._lastPriceChainLog >= 120000) {
        S._lastPriceChainLog = _nowPx;
        S.chainLog.push({ icon:'📡', desc:`Prix réels mis à jour: ${updated}/${_cgPairs.length} paires via CoinGecko` + (_cgFallback ? ` · secours de Binance pour ${_cgFallback}` : '') + (_cgMissing.length ? ` · manque : ${_cgMissing.join(', ')}` : ''), hash:rndHash(), time:nowStr() });   // [PRIX 12 PAIRES · 26/09/2026]
      }
      // Save live prices to localStorage pour restore rapide au prochain load
      try {
        const priceCache = {};
        Object.entries(S.pairStates).forEach(([pair, ps]) => {
          priceCache[pair] = { price: ps.price, pnl24h: ps.pnl24h, ts: Date.now() };
        });
        localStorage.setItem('nexus_price_cache', JSON.stringify(priceCache));
      } catch(e) {}
      // [CHRONO · 16/08] les deux derniers suspects du gel « traitement CoinGecko » (3.1s),
      // chronométrés au chiffre : ligne ⏱ LENT au-delà de 1 s.
      const _cgT = (n, fn) => {
        const t0 = performance.now();
        try { fn(); } catch(e){}
        const ms = performance.now() - t0;
        if (ms > 1000 && S.chainLog) {
          S.chainLog.push({ icon:'⏱', desc:'LENT: ' + n + ' ' + (ms/1000).toFixed(1) + 's', hash:rndHash(), time:nowStr() });
          if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        }
      };
      _cgT('syncPairPresets', () => syncPairPresets());
      // [PHASE 1 · 12/09/2026] _cgT('liveTrainAgents') RETIRÉ : la fonction (03) est archivée (archive/liveTrainAgents-03-retire-phase1.js) — doublon de l'AT, écrasait le score appris.
    }

  } catch(err) {

    _cgFailCount++;
    // Log silencieux : seulement après 3 échecs consécutifs (évite spam console sur échecs passagers)
    if (_cgFailCount >= 3 && _cgFailCount % 5 === 3) {
      console.info('[CoinGecko] temporarily unavailable · using fallback · err#' + _cgFailCount);
    }

    if(_cgFailCount >= _CG_FAIL_THRESHOLD) {
      // Try Binance backup
      _setLiveIndicator('fetching');
      const bnOk = await fetchBinancePrices();
      if(bnOk) {
        // Binance worked — stay on tier 1
      } else {

        _simulationTickAll();
      }
    } else {
      _setLiveIndicator('stale');
    }

    // Schedule retry with backoff (will try CG again)
    setTimeout(() => {
      if(!_fetchInProgress) fetchLivePrices(true);
    }, _priceRetryDelay);
    _priceRetryDelay = Math.min(_priceRetryDelay * 2, _PRICE_RETRY_MAX);
  } finally {
    _fetchInProgress = false;
  }
}

// ═══ [ÉCOLE VIVANTE · 10/10/2026] L'ANCRAGE DE L'ÉCOLE QUAND ELLE N'EST PAS À L'ÉCRAN ═══
// Le prix reçu (CoinGecko ci-dessus, secours Binance plus haut) n'est écrit que dans S.pairStates : celui du mode À L'ÉCRAN. L'AA en play derrière l'EV
// ne recevait donc ni ancrage ni bougie (08 : le générateur ne tournait que pour le mode affiché) : son marché était figé, elle ouvrait et refermait au
// même prix (backup 10/10). Ici, la règle d'ancrage de l'école — la même, au mot près, que les lignes ci-dessus pour l'AA à l'écran : premier écart de
// plus de 0,5 % sans cible en cours → prix posé tout de suite, sinon cible que 08 rejoint par blendRealPrices — est appliquée à la paire du portefeuille
// de l'AA quand l'AA est en play et qu'un AUTRE mode est à l'écran. AA en pause : rien. AA à l'écran : rien ici (les lignes d'origine s'en chargent).
// N'écrit que dans le portefeuille de l'AA (walletStore.sim.pairStates) : ni l'EV, ni le RE, ni les bougies réelles, ni les agents.
function _schoolBgPs(pair) {
  try {
    if (typeof S === 'undefined' || !S || S.tradingMode === 'sim') return null;
    if (typeof _isModeRunning !== 'function' || typeof _walletFor !== 'function' || !_isModeRunning('sim')) return null;
    const w = _walletFor('sim');
    return (w && w.pairStates && w.pairStates[pair]) || null;
  } catch (e) { return null; }
}
function _schoolBgAnchor(pair, realPrice) {
  try {   // un portefeuille d'école abîmé ne doit jamais interrompre le lot de prix du mode à l'écran (l'appelant)
    if (typeof _aaReelle === 'function' && _aaReelle()) return false;   // [GO AA RÉELLE · 13/12/2026] l'AA sur vraies bougies reçoit le dernier prix réel (08), plus d'ancrage
    const sp = _schoolBgPs(pair);
    if (!sp || !(realPrice > 0)) return false;
    if(!sp._targetPrice && Math.abs(realPrice - sp.price) / sp.price > 0.005) {
      sp.price = realPrice;  // premier sync: immédiat
      if(Array.isArray(sp.candles) && sp.candles.length > 0 && sp.candles[sp.candles.length-1]) sp.candles[sp.candles.length-1].c = realPrice;
    }
    sp._targetPrice = realPrice;
    return true;
  } catch (e) { return false; }
}
// Ce qui se passe maintenant est-il fait par l'AA pendant qu'un AUTRE mode est à l'écran ? Le mode en cours de traitement est sim (bascule du multiplexeur de 08,
// de 10f _lossCapSweep ou de 04 executePending) et l'écran, tel que le battement l'a vu en commençant (08 window._auraScreenMode), montre l'EV ou le RE ; le drapeau
// du multiplexeur (window._bgResolve) le dit aussi. Lu par closePosition : une fermeture de l'AA derrière l'EV ne touche ni aux gardes communes ni à l'écran.
// La photo du battement vieillit quand plus rien ne bat (tous les modes en pause) ou dans la seconde qui suit une bascule d'écran : il faut donc que l'horloge de 01
// (AuraChrono, maître du mode affiché, à jour dès la bascule) montre AUSSI un mode réel. Dans le doute la réponse est non : la fermeture est traitée comme à l'écran.
function _schoolBehind() {
  try {
    if (typeof S === 'undefined' || !S || S.tradingMode !== 'sim') return false;
    if (window._bgResolve === true) return true;
    const scr = window._auraScreenMode;
    if (!(scr === 'paperReal' || scr === 'real')) return false;
    const ch = (window.AuraChrono && typeof window.AuraChrono.getCurrentMode === 'function') ? window.AuraChrono.getCurrentMode() : scr;
    return ch === 'paperReal' || ch === 'real';
  } catch (e) { return false; }
}
window._schoolBgPs = _schoolBgPs; window._schoolBgAnchor = _schoolBgAnchor; window._schoolBehind = _schoolBehind;

// ═══ [MODES SÉPARÉS · 10/10/2026] QUEL MODE AGIT, QUEL MODE EST À L'ÉCRAN (go Rams 10/10 20:01 : « Go pour tout ») ═══
// S.tradingMode dit quel portefeuille les accesseurs servent : le mode à l'écran — sauf pendant une BASCULE DE CONTEXTE, où l'on traite un mode en play derrière
// l'écran. Trois bascules, toutes synchrones (rien n'attend au milieu) : le multiplexeur du battement (08 simTick), le garde-fou de perte max (10f
// _lossCapSweep) et l'exécution d'une proposition de bot dans son mode (04 executePending). Chacune pose window._bgResolve = true et garde le mode de l'écran
// dans window._bgFrom le temps de la bascule.
//  · _modeBehind()  : ce qui se passe maintenant est-il fait par un mode qui n'est PAS à l'écran ?
//  · _screenMode()  : le mode à l'écran, d'où que l'on soit
//  · _modeLab(mode) : AA / EV / RE
// Sert à trois choses : (1) ce qu'un mode fait derrière l'écran est DIT avec son nom (journal : marque m sur la ligne, 02 _chainStamp, affichée par 08
// renderChain ; toasts : 08 showToast) ; (2) les effets d'écran d'une fermeture (alertes, badges, jalons, rendus) ne partent que pour le mode affiché (02
// closePosition) ; (3) l'anti-revenge tient un état par mode (06) et ne pose son refroidissement à l'écran que pour le mode affiché.
function _modeBehind() { try { return window._bgResolve === true; } catch (e) { return false; } }
function _screenMode() { try { const f = window._bgFrom; return (window._bgResolve === true && (f === 'sim' || f === 'paperReal' || f === 'real')) ? f : _walletKey(S.tradingMode); } catch (e) { return 'sim'; } }
function _modeLab(mode) { const k = _walletKey(mode); return k === 'paperReal' ? 'EV' : (k === 'real' ? 'RE' : 'AA'); }
window._modeBehind = _modeBehind; window._screenMode = _screenMode; window._modeLab = _modeLab;

// v7.0: Watchdog — si pas de fetch réussi depuis 45s, force un retry
function _priceWatchdog() {
  const age = Date.now() - (_lastPriceFetch || 0);
  if(age > 45000 && !_fetchInProgress) {
    _priceRetryDelay = 2000;  // reset backoff
    fetchLivePrices(true);
  }
}

// v7.0: Listener visibilité — refetch quand user revient sur l'app
if(typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if(document.visibilityState === 'visible') {
      const age = Date.now() - (_lastPriceFetch || 0);
      if(age > 20000) fetchLivePrices(true);
    }
  });
}


function blendRealPrices() {
  Object.entries(S.pairStates).forEach(([pair, ps]) => {
    if(ps._targetPrice && typeof ps._targetPrice === 'number') {
      const diff = ps._targetPrice - ps.price;
      if(Math.abs(diff) > 0.0001) {
        // Blend 25% toward target each tick — smooth but not instant
        ps.price = ps.price + diff * 0.90;  // v6.8: blend 90% vers prix live
        // Sync last candle close to blended price
        if(ps.candles.length > 0) ps.candles[ps.candles.length-1].c = ps.price;
      } else {
        ps._targetPrice = null;
      }
    }
  });
}


// Règle : on alloue le capital de trading équitablement entre les paires actives,
// pondéré par la confiance LMSR de chaque paire (plus le signal est fort → plus on mise).
// ============================================================
// INITIALISATION DU COMPTE LEVIER
// ============================================================
function initLeverageReserve() {
  S.leverageReserve = _tradingCapitalBase() * S.leverageMaxMult;
}

function syncLeverageReserve() {
  // v7.8 · Formule confirmée utilisateur :
  //   Capacité totale = base × 10 × indexMax (= base × 100, indexMax = 10)
  //   Utilisé         = base × 10 × indexCourant
  //   Disponible      = Capacité totale − Utilisé (= base × 10 × (indexMax − indexCourant))
  // Exemple avec base $49.70 :
  //   index 0  → disponible $4,970 (100% disponible)
  //   index 1  → disponible $4,473 ($497 utilisés, reste la marge pour monter jusqu'à ×10)
  //   index 5  → disponible $2,485
  //   index 10 → disponible $0 (tout consommé)
  const index    = S.leverage || 0;
  const maxIdx   = S.leverageMaxMult || 10;
  const base = _tradingCapitalBase();
  const totalCapacity = base * 10;   // [FIX BOUCLE LEVIER 18/08] fonds propres RÉELS ×10 — l'ancien ×10×maxIdx (=×100) alimentait la boucle dette→richesse
  S.leverageReserve   = Math.max(0, totalCapacity - (S.leverageBorrowed || 0));
}

// ── v7.2 PHASE 14c · Emprunt automatique quand l'index change ─────
// Spec: "la somme du solde du compte trading × l'index est déduite de la réserve
// et transférée au compte trading momentanément jusqu'à la fin des trades".
// Interprétation confirmée par l'utilisateur (A=OUI):
//   - targetBorrow = tradingAtLeverageStart × (index - 1)  (net au-delà du capital propre)
//   - index passe 0→N : snapshot du trading ACTUEL, emprunter la somme cible
//   - index monte (N→M>N) : emprunter la différence additionnelle
//   - index descend (M→N<M) : rembourser la différence (depuis trading courant)
//   - index → 0 : tout rembourser + reset snapshot
// Les positions ouvertes restent intouchées — leur pos.levBorrowed est indépendant.
function applyAutoLeverageBorrow(newIndex, prevIndex) {
  newIndex  = Math.max(0, newIndex  || 0);
  prevIndex = Math.max(0, prevIndex || 0);
  if(newIndex === prevIndex) return { ok:true, action:'noop' };

  const mult = S.leverageMaxMult || 10;  // plafond système (10)

  // Cas désactivation complète (N>0 → 0)
  if(newIndex === 0) {
    const toRepay = S._autoLevBorrowed || 0;
    if(toRepay > 0) {
      // v7.12 · FIX BUG DETTE ORPHELINE · tentative de remboursement complet depuis trading
      // Si trading insuffisant, la différence reste en dette orpheline
      // → elle sera résorbée par P2 (à la clôture des positions) ou P4 (watchdog 60s)
      const canRepay = Math.min(toRepay, S.tradingAccount || 0);
      S.tradingAccount   = Math.max(0, S.tradingAccount - canRepay);
      S.leverageBorrowed = Math.max(0, (S.leverageBorrowed || 0) - canRepay);
      S._autoLevBorrowed = Math.max(0, toRepay - canRepay);

      // v7.12 · Si dette résiduelle, marquer explicitement (pour les watchdogs)
      if (S._autoLevBorrowed > 0) {
        S._orphanDebtSince = Date.now();
        console.warn('[NEXUS] Dette orpheline créée: $' + S._autoLevBorrowed.toFixed(2) + ' · sera résorbée par P2/P4');
      } else {
        S._orphanDebtSince = 0;
      }

      S.chainLog.push({
        icon:'↩',
        desc:`Levier désactivé · réserve retirée de trading: ${fmt$2(canRepay)}${S._autoLevBorrowed>0?' (reste dû '+fmt$2(S._autoLevBorrowed)+' · auto-résorption activée)':''}`,
        hash:rndHash(), time:nowStr()
      });
    }
    S._autoLevBase = 0;
    // [RÈGLE RAMS 15/08] le Plein Régime allumé PAR LE BOT s'éteint avec le levier.
    // Un FP allumé par Rams (bouton) n'est jamais touché ici.
    try {
      if (S._fpByBot && S.fullPowerMode && typeof disableFullPowerMode === 'function') {
        disableFullPowerMode();
        S._fpByBot = false;
        S.chainLog.push({ icon:'↩', desc:'Plein Régime éteint : le levier bot est retombé à zéro', hash:rndHash(), time:nowStr() });
      }
    } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
    return { ok:true, action:'disable', repaid:toRepay };
  }

  // [FIX LEVIER · 15/08/2026, prouvé par le log « ×1 activé · 638$ · capital 63$ »]
  // L'ancienne formule cachait un ×10 : targetBorrow = capital × 10 × index — « ×1 »
  // empruntait 10× le capital propre (exposition 11×), « ×3 » aurait fait 30×. En RE,
  // ruine mécanique. Sémantique honnête : « ×N » = emprunt de N× le capital propre
  // (exposition N+1). leverageMaxMult (10) redevient le PLAFOND de l'index, plus un
  // multiplicateur caché. La dette existante est réalignée par le one-shot ci-dessous.
  if(prevIndex === 0 && newIndex > 0) {
    S._autoLevBase = S.tradingAccount || 0;
    const targetBorrow = _tradingCapitalBase() * Math.min(newIndex, mult);
    if(targetBorrow > 0) {
      S.tradingAccount    += targetBorrow;
      S.leverageBorrowed  = (S.leverageBorrowed || 0) + targetBorrow;
      S._autoLevBorrowed  = targetBorrow;
      S.chainLog.push({
        icon:'⚡',
        desc:`Levier ×${newIndex} activé · ${fmt$2(targetBorrow)} transférés de la réserve vers trading (capital propre ${fmt$2(_tradingCapitalBase())})`,
        hash:rndHash(), time:nowStr()
      });
    } else {
      S._autoLevBorrowed = 0;
      S.chainLog.push({
        icon:'⚡', desc:`Levier ×${newIndex} activé · trading à zéro, aucun transfert`,
        hash:rndHash(), time:nowStr()
      });
    }
    return { ok:true, action:'activate', borrowed:S._autoLevBorrowed };
  }

  // Cas ajustement (N>0 → M>0) : diff par rapport à la base initiale
  const base = _tradingCapitalBase();
  const targetBorrow = base * Math.min(newIndex, mult);   // [fix levier 15/08] N× le capital, plus ×10 caché
  let delta = targetBorrow - (S._autoLevBorrowed || 0);
  // [GO NETTOYAGE · 19/10/2026] (ETAT n° 58) BAISSER l'index n'emprunte jamais : la dette suivie a pu baisser (remboursements) ou la base monter depuis
  // l'activation, et « ×3 → ×2 » versait alors de l'argent emprunté au trading. Avant : delta > 0 → emprunt, quel que soit le sens.
  if (newIndex < prevIndex && delta > 0) delta = 0;

  if(delta > 0) {
    // Monter d'un cran → transférer delta supplémentaire
    S.tradingAccount    += delta;
    S.leverageBorrowed  = (S.leverageBorrowed || 0) + delta;
    S._autoLevBorrowed  = (S._autoLevBorrowed || 0) + delta;
    S.chainLog.push({
      icon:'⬆', desc:`Levier ×${newIndex} (↑) · +${fmt$2(delta)} transférés (cumul ${fmt$2(S._autoLevBorrowed)})`,
      hash:rndHash(), time:nowStr()
    });
    return { ok:true, action:'increase', delta };
  }
  if(delta < 0) {
    // Descendre d'un cran → retirer |delta| du trading
    const toRepay = Math.abs(delta);
    const canRepay = Math.min(toRepay, S.tradingAccount || 0);
    S.tradingAccount   = Math.max(0, S.tradingAccount - canRepay);
    S.leverageBorrowed = Math.max(0, (S.leverageBorrowed || 0) - canRepay);
    S._autoLevBorrowed = Math.max(0, (S._autoLevBorrowed || 0) - canRepay);
    S.chainLog.push({
      icon:'⬇', desc:`Levier ×${newIndex} (↓) · ${fmt$2(canRepay)} retirés du trading (reste emprunté ${fmt$2(S._autoLevBorrowed)})`,
      hash:rndHash(), time:nowStr()
    });
    return { ok:true, action:'decrease', repaid:canRepay };
  }
  return { ok:true, action:'noop' };
}

// v7.6 · Fonction exposée pour que les bots puissent activer/désactiver le levier
// Usage: setLeverageByBot(nouvelIndex, 'raison optionnelle')
// Retour: { ok, action, prevIndex, newIndex, ...info }
function setLeverageByBot(newIndex, reason) {
  newIndex = Math.max(0, Math.min(S.leverageMaxMult || 10, Math.floor(newIndex || 0)));
  const prevIndex = S.leverage || 0;
  if(newIndex === prevIndex) return { ok:true, action:'noop', prevIndex, newIndex };

  // ═══ v7.12 · PROTECTION P6 · Bot ne peut pas créer de dette orpheline ═══
  // Même logique que P1 mais appliquée aux actions du bot
  if (newIndex < prevIndex) {
    const posWithLev = (S.openPositions || []).filter(p => (p.levBorrowed || 0) > 0);
    if (posWithLev.length > 0) {
      const totalLev = posWithLev.reduce((s, p) => s + (p.levBorrowed || 0), 0);
      if (newIndex === 0) {
        // Bot veut désactiver mais dette active → refuser
        S.chainLog.push({
          icon: '🛑',
          desc: `Bot bloqué · désactivation levier refusée · ${posWithLev.length} position(s) avec $${totalLev.toFixed(0)} empruntés`,
          hash: rndHash(), time: nowStr()
        });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        return { ok:false, action:'blocked_by_P6', prevIndex, newIndex, reason:'positions_with_leverage' };
      }
      // Baisse partielle → vérifier la faisabilité
      const mult = S.leverageMaxMult || 10;
      const base = _tradingCapitalBase();
      const targetBorrow = base * Math.min(newIndex, mult);   // [fix levier 15/08] N× le capital, plus ×10 caché
      const needsRepay = (S._autoLevBorrowed || 0) - targetBorrow;
      if (needsRepay > 0 && needsRepay > (S.tradingAccount || 0)) {
        S.chainLog.push({
          icon: '⚠',
          desc: `Bot bloqué · baisse levier ×${prevIndex}→×${newIndex} · trading insuffisant pour $${needsRepay.toFixed(0)}`,
          hash: rndHash(), time: nowStr()
        });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        return { ok:false, action:'blocked_by_P6', prevIndex, newIndex, reason:'trading_insufficient' };
      }
    }
  }

  const result = applyAutoLeverageBorrow(newIndex, prevIndex);
  S.leverage = newIndex;
  if(typeof syncLeverageReserve === 'function') syncLeverageReserve();
  // Log bot-initiated
  S.chainLog.push({
    icon:'🤖',
    desc:`Bot: levier ${prevIndex} → ${newIndex}${reason?' ('+reason+')':''}`,
    hash:rndHash(), time:nowStr()
  });
  // Refresh UI if on home
  try {
    const el = document.getElementById('leverageDisp');
    if(el) el.textContent = '×'+newIndex;
    const lrvEl = document.getElementById('levReserveVal');
    if(lrvEl) lrvEl.textContent = fmt$(S.leverageReserve || 0);
    if(typeof renderHome === 'function' && S.currentPage === 0) renderHome();
  } catch(e) {}
  return Object.assign({ prevIndex, newIndex }, result);
}
window.setLeverageByBot = setLeverageByBot;

// ── v7.2 PHASE 14c-revised · Emprunt juste-à-temps à l'ouverture d'un trade ──
// Spec utilisateur: "si en mode auto le bot applique levier et n'a pas assez de fond,
// la procédure est engagée; idem en mode manuel, idem en semi-auto."
// Le stepper ne déclenche plus d'emprunt — c'est CETTE fonction qui le fait, seulement
// quand un trade va s'ouvrir et que le trading disponible est insuffisant.
function ensureLeverageCoverForTrade(neededStake, pair) {
  neededStake = Math.max(0, neededStake || 0);
  if(neededStake <= 0) return { ok:true, action:'noop' };
  // Si trading suffit → rien à faire (emprunt n'est pas "nécessaire")
  const shortfall = neededStake - (S.tradingAccount || 0);
  if(shortfall <= 0) return { ok:true, action:'noop' };
  // Si levier désactivé → impossible de couvrir
  const index = S.leverage || 0;
  if(index < 1) return { ok:false, action:'disabled', shortfall, reason:'leverage_off' };
  // v7.2 Phase 14c-revised FIX: capacité max basée sur la BASE initiale (snapshot au 1er emprunt)
  // sinon après un trade qui vide trading, maxBorrow deviendrait ≤ 0 à cause du recalcul.
  // Si pas encore de base (1er emprunt), on prend le trading courant (qui sera figé en snapshot).
  const base = _tradingCapitalBase();
  // [GO NETTOYAGE · 19/10/2026] (ETAT n° 58, règle Rams du 15/08 : « ×N = emprunt de N× le capital propre ») la capacité est base × index — le ×10 caché
  // que le 15/08 avait retiré de l'index (applyAutoLeverageBorrow) et le 18/08 de la réserve (syncLeverageReserve) restait ICI : à ×1, une mise pouvait
  // emprunter 10× le capital (AA, 18/10 : mises de 30 000 $ sur ~1 000 $ à soi). L'emprunt de l'index (déjà au trading) est compté dans la dette retranchée.
  // Le bot n'arrive pas ici dans les faits (09c borne sa mise au trading avant d'appeler — code relu) : c'est l'ouverture MANUELLE (02 openPosition).
  const maxBorrow = base * Math.min(index, S.leverageMaxMult || 10) - (S.leverageBorrowed || 0);
  if(maxBorrow <= 0) return { ok:false, action:'capped', shortfall, reason:'reserve_empty' };

  // ═══ v7.12 · PROTECTION P9 · Q1:D · Auto-stop emprunt si capacité > 95% ═══
  // Empêche de dépasser 95% de la capacité totale (garde-fou avant liquidation)
  const maxCapacityAbs = base * (S.leverageMaxMult || 10);  // capacité absolue (tous les niveaux confondus)
  const currentUsagePct = maxCapacityAbs > 0 ? ((S.leverageBorrowed || 0) / maxCapacityAbs) * 100 : 0;
  if (currentUsagePct >= 95) {
    // Log discret + toast (pas à chaque tentative, 1 fois sur 10)
    if (Math.random() < 0.1) {
      S.chainLog.push({
        icon: '🛑',
        desc: `P9 · Emprunt bloqué · capacité levier ${currentUsagePct.toFixed(0)}% (>95%) · risque liquidation`,
        hash: typeof rndHash==='function' ? rndHash() : '',
        time: typeof nowStr==='function' ? nowStr() : ''
      });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
    return { ok:false, action:'blocked_by_P9', shortfall, reason:'capacity_exceeded', currentUsagePct };
  }

  // Emprunter ce qu'il faut pour couvrir le shortfall, capé par la réserve disponible
  const actualBorrow = Math.min(shortfall, maxBorrow);
  // Snapshot base si 1ère activation effective (cohérent avec applyAutoLeverageBorrow)
  if(!S._autoLevBase || S._autoLevBase <= 0) S._autoLevBase = S.tradingAccount || 0;
  S.tradingAccount    = (S.tradingAccount || 0) + actualBorrow;
  S.leverageBorrowed  = (S.leverageBorrowed || 0) + actualBorrow;
  S._autoLevBorrowed  = (S._autoLevBorrowed || 0) + actualBorrow;
  // v7.12 · P7 · Track l'emprunt pour le lier à la position à la prochaine ouverture
  S._pendingPositionBorrow = (S._pendingPositionBorrow || 0) + actualBorrow;
  S.chainLog.push({
    icon:'⚡',
    desc:`Emprunt auto (levier ×${index}) · +${fmt$2(actualBorrow)} pour trade ${pair||''} (besoin ${fmt$2(neededStake)})`,
    hash: typeof rndHash==='function' ? rndHash() : '',
    time: typeof nowStr==='function' ? nowStr() : ''
  });
  return { ok:true, action:'borrow', borrowed:actualBorrow, coveredShortfall: actualBorrow >= shortfall };
}

// ============================================================
// DISTRIBUTION INTELLIGENTE DES MISES — Kelly fractionnel
// + Levier conditionnel selon conviction
// ============================================================
function estimateStakes() {
  const pairs   = _livePairs();   // [PAIRES VIVANTES · 10/10/2026] avant : Object.keys(S.pairStates) — la conviction LMSR d'une paire retirée entrait dans le total qui partage le budget
  const trading = Math.max(10, S.tradingAccount);  // v6.8: min $10 pour démarrer
  // REGLE ABSOLUE : le bot n\'utilise JAMAIS cashAccount

  // 1. Signaux LMSR par paire
  const signals = pairs.map(pair => {
    const ps   = S.pairStates[pair];
    const prob = lmsrP(ps);
    const conviction = Math.abs(prob - 0.5) * 2;
    return { pair, ps, prob, conviction };
  });

  // 2. Score total pour ponderation proportionnelle
  const totalConv = signals.reduce((s,sg) => s + Math.max(0.1, sg.conviction), 0);

  // 3. Budget bot : max 80% du tradingAccount
  const botBudget  = trading * 0.80;
  const maxPerPair = trading * 0.30;

  // 4. Levier disponible (reserve - emprunte)
  const levAvailable = Math.max(0, S.leverageReserve);

  // v7.6 · Seuil d'engagement : seules les paires avec conviction suffisante reçoivent une mise.
  // Les autres sont mises à 0 (pas de pré-allocation d'argent sur des paires non ciblées).
  const ENGAGE_THRESHOLD = 0.22;  // conviction minimum pour que le bot mette de l'argent

  signals.forEach(sg => {
    if(!sg.ps) return;
    if(sg.ps.userStake) return;

    // v7.6 · Si le bot n'a pas d'intention claire sur cette paire ET pas de position ouverte → stake 0
    const hasOpenPos = S.openPositions.some(p => p.pair === sg.pair);
    if(sg.conviction < ENGAGE_THRESHOLD && !hasOpenPos) {
      sg.ps.stake = 0;
      sg.ps._leverageBonus = 0;
      return;
    }

    const weight    = Math.max(0.1, sg.conviction) / totalConv;
    const baseStake = botBudget * weight;
    let   kelly     = Math.min(maxPerPair, Math.max(10, baseStake));

    // v7.1 PHASE 5 · Cap proactif selon règle utilisateur (sinon validateTotalExposure rejetterait)
    try {
      const _p5 = validateInvestmentCapProvisioned(kelly);
      if(!_p5.ok && _p5.cap >= 10) {
        kelly = Math.max(10, _p5.cap);  // on respecte quand même le min 10
      } else if(!_p5.ok && _p5.cap < 10) {
        // Plafond sous le seuil minimum: on laisse tel quel, validateTotalExposure bloquera
      }
    } catch(e) {}

    // 5. Levier conditionnel · DIRECTIVE juin 2026 : conviction > 75% ET vote consensus favorable
    // ═══ v7.12 · PROTECTION P11 · Pas de bonus levier si levier désactivé (×0) ═══
    // Le levier n'est PAS interdit, mais réservé aux configurations très favorables :
    // probabilité de gain > 75% + accord majoritaire des agents (consensus directionnel).
    let leverageBonus = 0;
    // Consensus directionnel : part de fitness des agents alignés avec le sens du signal LMSR
    let _favConsensus = false;
    try {
      const _sigDir = (sg.prob - 0.5);  // >0 = hausse, <0 = baisse
      if (Math.abs(_sigDir) > 0.001) {
        const _agents = (S.agents || []).filter(a => !a.isBot && !a.isMeta);
        const _totFit = _agents.reduce((s,a) => s + (a.fitness||1), 0) || 1;
        const _alignedFit = _agents.reduce((s,a) => {
          const ad = (a.score||0) > 0.05 ? 1 : (a.score||0) < -0.05 ? -1 : 0;
          return s + ((ad !== 0 && Math.sign(ad) === Math.sign(_sigDir)) ? (a.fitness||1) : 0);
        }, 0);
        _favConsensus = (_alignedFit / _totFit) >= 0.60;  // accord majoritaire pondéré ≥ 60%
      }
    } catch(e) {}
    const LEV_CONV_MIN = 0.75;  // seuil de conviction relevé (était 0.60)
    if(sg.conviction > LEV_CONV_MIN
       && _favConsensus                 // ← vote consensus favorable exigé
       && (S.leverage || 0) >= 1        // ← P11 · garde-fou levier actif
       && levAvailable > 100
       && S.leverageBorrowed < trading * 3) {
      const maxBorrow  = Math.min(levAvailable * 0.25, kelly * 2, trading);
      leverageBonus    = maxBorrow * (sg.conviction - LEV_CONV_MIN) / (1 - LEV_CONV_MIN);
      leverageBonus    = Math.round(leverageBonus / 10) * 10;
    }

    sg.ps.stake          = Math.max(10, Math.round(kelly / 10) * 10);
    sg.ps._leverageBonus = leverageBonus;
  });
}

function borrowLeverage(amount, pair) {
  // [FIX BOUCLE LEVIER · 18/08/2026] dette totale JAMAIS > 10× les fonds propres réels.
  try {
    var _cap10 = _tradingCapitalBase() * 10;
    if (((S.leverageBorrowed || 0) + (amount || 0)) > _cap10) {
      if (S.chainLog) { S.chainLog.push({ icon:'🛡️', desc:'Emprunt refusé : dette ' + Math.round(S.leverageBorrowed||0) + '$ + ' + Math.round(amount||0) + '$ > plafond 10× fonds propres (' + Math.round(_cap10) + '$)', hash:rndHash(), time:nowStr() }); if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100); }
      return 0;
    }
  } catch(e) {}
  if(amount <= 0) return 0;
  // ═══ v7.12 · PROTECTION P10 · Pas d'emprunt si levier désactivé ═══
  // Sans ça, le bot pouvait emprunter des "bonus" depuis leverageReserve
  // même quand l'utilisateur avait mis levier à ×0 → dette orpheline.
  if((S.leverage || 0) === 0) {
    if (Math.random() < 0.05) {  // log discret
      S.chainLog.push({
        icon: '🛑',
        desc: `P10 · Emprunt bloqué pour ${pair} · levier ×0 (désactivé)`,
        hash: rndHash(), time: nowStr()
      });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
    return 0;
  }
  const available = Math.min(S.leverageReserve, amount);
  if(available < 10) return 0;
  S.leverageReserve  -= available;
  S.leverageBorrowed += available;
  // [GO LEVIER · 18/10/2026] la part « exposition » n'entre plus dans _autoLevBorrowed, qui ne compte désormais que la dette versée en ARGENT (index,
  // JIT, mise de la réserve) : c'est elle que la baisse ou l'arrêt du levier rend sur le trading (applyAutoLeverageBorrow). Avant : un bonus de 60 $
  // y était compté — baisser le levier en prenait 60 $ au trading, et la position les rendait encore à sa fermeture (−20 $ perdus, relecture du 18/10).
  // Un refus d'ouverture après l'emprunt laissait aussi ce suivi gonflé (repayLeverage ne le touchait pas). P4 / P5, pour qui il était tenu, n'ont aucun appelant.
  S.chainLog.push({
    icon:'\u26A1',
    desc:`Levier emprunte +${fmt$(available)} pour ${pair} - Taux: ${(S.leverageBorrowRate*100).toFixed(3)}%/cycle`,
    hash:rndHash(), time:nowStr()
  });
  return available;
}

// [GO N° 99 · 15/11/2026] (ETAT n° 99) Pourquoi une ouverture À LA MAIN (02 openPosition) n'a pas reçu tout le levier de paire demandé — LECTURE seule,
// juste après borrowLeverage, dans l'ordre de ses refus : index ×0 (P10 : à ×0 aucun emprunt, plafond ou pas), plafond « dette ≤ 10× fonds propres »,
// minimum de 10 $, réserve courte (emprunt partiel). Rend null si tout le levier a été pris. N'écrit rien : l'argent reste celui de borrowLeverage.
function _pairLevShortWhy(asked, got) {
  const a = Math.max(0, Number(asked) || 0), g = Math.max(0, Number(got) || 0);
  if (!(a > 0) || g >= a - 0.005) return null;
  if ((Number(S.leverage) || 0) === 0) return 'levier général ×0 : aucun emprunt';
  if (!(g > 0)) {
    let cap = Infinity; try { cap = _tradingCapitalBase() * 10; } catch (e) {}
    if ((Number(S.leverageBorrowed) || 0) + a > cap) return 'dette du levier au plafond (10× tes fonds propres)';
    if (a < 10) return 'part à emprunter sous le minimum de 10 $';
    return 'réserve du levier sous 10 $';
  }
  return 'réserve du levier insuffisante (' + fmt$2(g) + ' empruntés sur ' + fmt$2(a) + ')';
}
// ×2 · ×1,5 · ×2,25 (levier réellement pris = exposition / mise, au centième). `sous` = le levier demandé quand il n'a PAS été pris en entier :
// le texte reste alors SOUS lui (tronqué, au plus sous − 0,01) — jamais « ouvert en ×2 au lieu de ×2 » pour un manque de quelques cents (relecture du 15/11).
function _levTxt(x, sous) {
  const n = Number(x) || 0, s = Number(sous) || 0;
  const v = s > 0 ? Math.min(Math.floor(n * 100 + 1e-6) / 100, Math.round((s - 0.01) * 100) / 100) : Math.round(n * 100) / 100;
  return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, '').replace('.', ',');
}

// repayLeverage rend au compteur une dette dont l'argent n'est JAMAIS entré dans le trading : la part « exposition » d'une position (borrowLeverage :
// l'exposition dépasse la mise, la position la rend elle-même à sa fermeture) ou un emprunt annulé avant l'ouverture. Pour une dette versée en
// ARGENT (au trading, ou comme mise), c'est _repayCashDebt.
function repayLeverage(amount) {
  if(amount <= 0) return;
  const repaid = Math.min(S.leverageBorrowed, amount);
  S.leverageBorrowed  = Math.max(0, S.leverageBorrowed - repaid);
  S.leverageReserve  += repaid;
  const maxReserve = S.tradingAccount * S.leverageMaxMult;
  S.leverageReserve = Math.min(maxReserve, S.leverageReserve);
}

// [GO LEVIER · 18/10/2026] (ETAT n° 25) Trois emprunts versent de l'ARGENT : l'emprunt « juste à temps » quand la mise dépasse le trading
// (ensureLeverageCoverForTrade → trading), la mise empruntée du bot quand le trading est presque vide (09c, la mise vient de la réserve) et
// l'index du levier (applyAutoLeverageBorrow → trading). Les deux premiers étaient effacés à la fermeture par repayLeverage, sans rien reprendre :
// mise 50 $ avec 20 $ au trading, fermée au prix d'entrée → 50 $ au trading et plus aucune dette (+30 $ venus de nulle part). Le troisième, de
// même, à la restitution du transfert trading → caisse et à la clôture de solvabilité. Ici la dette est rendue au prêteur SUR le trading ;
// ce que le trading ne couvre pas reste dû (compteurs gardés), jamais effacé. Retour : { paid, left } (left = ce qui reste dû de la demande).
function _repayCashDebt(amount) {
  const want = Math.max(0, Number(amount) || 0);
  const pay  = Math.min(want, Math.max(0, Number(S.tradingAccount) || 0), Math.max(0, Number(S.leverageBorrowed) || 0));
  if (pay > 0) {
    S.tradingAccount   = Math.max(0, (S.tradingAccount || 0) - pay);
    S.leverageBorrowed = Math.max(0, (S.leverageBorrowed || 0) - pay);
    S._autoLevBorrowed = Math.max(0, (S._autoLevBorrowed || 0) - pay);
  }
  return { paid: pay, left: Math.min(Math.max(0, want - pay), Math.max(0, Number(S.leverageBorrowed) || 0)) };
}
// _autoLevBorrowed (dette versée en argent) ≤ la dette totale moins la part « exposition » des positions encore ouvertes (exceptPos : celle qu'on ferme)
function _levNormAuto(exceptPos) {
  const cap = _levCashDebt(S, exceptPos);
  if ((Number(S._autoLevBorrowed) || 0) > cap) S._autoLevBorrowed = cap;
}
// La dette qu'aucune position ouverte ne porte : l'index du levier et ce qu'une fermeture n'a pas pu rendre. Tout son argent a été versé au trading.
function _levFreeDebt() {
  const att = (S.openPositions || []).reduce((s, p) => s + Math.max(0, Number(p && p.levBorrowed) || 0), 0);
  return Math.max(0, (Number(S.leverageBorrowed) || 0) - att);
}
// La part de l'emprunt d'une position versée en ARGENT (au trading, ou comme mise) — le reste de pos.levBorrowed est la part « exposition ».
// Posée à l'ouverture (02 openPosition, 09c) ; pour une position ouverte avant le 18/10 : ce que l'emprunt dépasse de l'exposition ajoutée à la mise.
function _posLevCash(pos) {
  const tot = Math.max(0, Number(pos && pos.levBorrowed) || 0);
  if (!(tot > 0)) return 0;
  if (pos._levCash !== undefined && pos._levCash !== null && isFinite(Number(pos._levCash))) return Math.min(tot, Math.max(0, Number(pos._levCash)));
  const stake = Number(pos.stakeUsdt) || 0, expo = Number(pos.totalExposure) || stake;
  return Math.min(tot, Math.max(0, tot - Math.max(0, expo - stake)));
}

// ── v7.1 PHASE 3 · Restitution du levier au moment d'un transfert trading→caisse ──
// Spec utilisateur: "restituer la somme empruntée au compte levier / index levier défaut x1
// à chaque recommencement du processus / réévaluer réserve sur trading disponible"
// Conservateur: ne rembourse que le levier LIBRE (non engagé dans des positions ouvertes).
// Les positions ouvertes gardent leur pos.levBorrowed jusqu'à leur clôture naturelle.
// [GO LEVIER · 18/10/2026] (ETAT n° 25) la dette « libre » (index du levier, reste d'une fermeture) a été versée au trading : elle est rendue au
// prêteur SUR le trading (_repayCashDebt) ; ce que le trading ne couvre pas reste dû. Avant : effacée par repayLeverage sans rien prendre — levier ×1
// sur 100 $ (trading 200 $, dette 100 $), puis un transfert de 50 $ vers la caisse : 150 $ au trading, 50 $ en caisse, plus aucune dette (+100 $).
function restoreLeverageAtCashout() {
  const committed = (S.openPositions || []).reduce((s,p) => s + (p.levBorrowed || 0), 0);
  const free      = Math.max(0, (S.leverageBorrowed || 0) - committed);
  let _rc = { paid: 0, left: 0 };
  if(free > 0) {
    _rc = _repayCashDebt(free);
    S.chainLog.push({
      icon: '\u21A9',  // ↩
      desc: `Levier libre rendu au prêteur : ${fmt$(_rc.paid)} pris au trading${_rc.left > 0.005 ? ' · reste dû ' + fmt$(_rc.left) : ''} (engagé sur positions : ${fmt$(committed)})`,
      hash: rndHash(), time: nowStr()
    });
  }
  // v7.5 · Reset index levier à 0 (désactivé) au recommencement, conforme au défaut
  const _prevLev = S.leverage || 0;
  S.leverage = 0;
  // Réévaluer la réserve sur le trading disponible courant
  if(typeof syncLeverageReserve === 'function') syncLeverageReserve();
  return { freeRepaid: _rc.paid, left: _rc.left, committed, prevLev: _prevLev };
}

function applyLeverageBorrowFees() {
  if(S.leverageBorrowed <= 0) return;
  const fee0 = S.leverageBorrowed * S.leverageBorrowRate;
  if(fee0 <= 0) return;
  // [GO LEVIER · 18/10/2026] l'intérêt pris au trading ne dépasse pas le trading ; ce qu'il ne couvre pas s'ajoute à la dette (en argent). Avant : le
  // trading était borné à 0 mais la réserve recevait l'intérêt entier (de l'argent créé). Taux à 0 par défaut : inactif aujourd'hui.
  const fee = Math.min(fee0, Math.max(0, Number(S.tradingAccount) || 0));
  if (fee0 > fee) { S.leverageBorrowed = (S.leverageBorrowed || 0) + (fee0 - fee); S._autoLevBorrowed = (S._autoLevBorrowed || 0) + (fee0 - fee); }
  S.tradingAccount    = Math.max(0, S.tradingAccount - fee);
  S.leverageTotalFees = (S.leverageTotalFees || 0) + fee;
  S.fees.totalFunding = (S.fees.totalFunding || 0) + fee;
  S.fees.totalGross   = (S.fees.totalGross   || 0) + fee;
  // v7.1 P2: intérêt levier → fiscalReserveAccount (dû au prêteur, mis en réserve comme les taxes)
  S.fiscalReserveAccount = (S.fiscalReserveAccount || 0) + fee;
  if(!S.fiscalReserveLog) S.fiscalReserveLog = [];
  S.fiscalReserveLog.unshift({
    amount: fee,
    source: 'leverage_interest',
    borrowed: S.leverageBorrowed,
    rate: S.leverageBorrowRate,
    ts: Date.now(),
    time: nowStr()
  });
  if(S.fiscalReserveLog.length > 200) S.fiscalReserveLog.pop();
  S.portfolio = _computePortfolio();   // [23/08] canonique : engagé inclus
}

// ============================================================
// MOTEUR DE FRAIS & TAXES
// ============================================================

// [GO FISCAL · 07/10/2026] _computeMarginalTax (09/08) RETIRÉE : elle taxait au taux d'un régime DEVINÉ par
// detectFiscalRegime, avec une franchise appliquée aussi au 33 % (la loi l'interdit), en dollars contre une franchise en
// euros, sur un cumul annuel jamais sauvegardé (remis à zéro à chaque relance) et commun aux trois modes. L'impôt vient
// maintenant du registre légal par mode (js/16-fiscal.js _fiscOnClose) ; ses lecteurs (03 botFiscal, 07 taxe anticipée)
// lisent ce registre.

// Appelé à chaque fermeture de position/trade. Calcule frais + provision fiscale.
// [GO FISCAL · 07/10/2026] pos et exitPx : le registre légal classe le trade (MANU + LONG + sans levier = normal 10 %,
// sinon spéculatif 33 %) et remet le dépôt fiscal au dû de l'année. Ordre : frais réglés d'abord (réserve puis manque),
// impôt ensuite, sur le compte trading tel qu'il est vraiment — le mouvement est fait par le registre (trading ↔ dépôt),
// rien n'est débité deux fois. Retourne aussi feeShortfall : ce que les frais ont pris au trading (lu par closePosition).
function recordFees(pair, notionalUsdt, pnlUsd, tradeType, reservedAmount, pos, exitPx) {
  const fc  = S.feeConfig;
  const tc  = S.taxConfig;

  // ── Frais de trading · ALLER-RETOUR COMPLET ──────────────────────────
  // recordFees est le SEUL point de debit reel (appele une fois, a la
  // fermeture). Il ne facturait qu'un seul cote, alors que la decision
  // d'entree (03-...buid.js) et estimateTradeReserve modelisent tous deux
  // l'aller-retour : le bot validait ses trades contre un cout ~2x superieur
  // a celui que sa comptabilite lui facturait ensuite. Tout le P&L appris
  // etait donc biaise dans le sens optimiste.
  // Ouverture : le bot ouvre au marche -> toujours taker.
  // Fermeture : maker ou taker selon le type de sortie.
  // [GO RE BOTS · 11/12/2026] une position du RE tenue sur Bitvavo (pos._re) : son résultat est le NET réel de la vente (reçu − payé), frais et
  // glissement de Bitvavo déjà dedans — rien n'est facturé une 2e fois ici : le barème de l'app s'applique à un notionnel de 0 le temps du calcul des
  // frais, puis le notionnel est rendu (journal des frais, plus bas). L'impôt, lui, reste calculé plus bas (registre 16).
  const _reReel = !!(pos && pos._re), _notionnelReel = notionalUsdt;
  if (_reReel) notionalUsdt = 0;
  const entryFee   = notionalUsdt * fc.takerRate;
  const exitFee    = notionalUsdt * (tradeType === 'maker' ? fc.makerRate : fc.takerRate);
  const tradingFee = entryFee + exitFee;
  // Slippage subi des deux cotes
  const slipFee    = notionalUsdt * fc.slippage * 2;
  // Total frais du trade
  const totalFee   = tradingFee + slipFee;
  if (_reReel) notionalUsdt = _notionnelReel;

  // ── Frais réglés : d'abord la réserve anti-négatif mise de côté à l'ouverture, le manque sur le trading ──
  const _reservedForThis = (typeof reservedAmount === 'number' && reservedAmount >= 0) ? reservedAmount : totalFee;
  let _feeShortfall = totalFee;
  if (typeof releaseTradeReserve === 'function') {
    const _rel = releaseTradeReserve(_reservedForThis, totalFee, pair);
    _feeShortfall = _rel.shortfall;  // part des frais non couverte par la réserve
  }
  // [GO NETTOYAGE · 19/10/2026] (ETAT n° 54) la part des frais que le trading ne couvre pas reste DUE (w._feesDue), elle ne disparaît plus ; des frais
  // restés dus d'une fermeture précédente sont repris d'abord sur ce que le trading tient maintenant. Avant : Math.max(0, trading − manque), le reste perdu.
  const _w54 = (typeof _activeWallet === 'function') ? _activeWallet() : null;
  const _tr54 = Math.max(0, Number(S.tradingAccount) || 0);
  const _unpaid54 = Math.max(0, _feeShortfall - _tr54);
  S.tradingAccount = Math.max(0, _tr54 - _feeShortfall);
  if (_w54) {
    const _due0 = Math.max(0, Number(_w54._feesDue) || 0), _pay54 = Math.min(_due0, Math.max(0, Number(S.tradingAccount) || 0));
    if (_pay54 > 0) {
      S.tradingAccount = Math.max(0, (S.tradingAccount || 0) - _pay54);
      _w54._feesDue = _due0 - _pay54;
      S.chainLog.push({ icon: '\u21A9', desc: `Frais restés dus repris sur le trading : ${fmt$2(_pay54)}${_w54._feesDue > 0.005 ? ' · reste dû ' + fmt$2(_w54._feesDue) : ''}`, hash: rndHash(), time: nowStr() });
    }
    if (_unpaid54 > 1e-9) {
      _w54._feesDue = Math.max(0, Number(_w54._feesDue) || 0) + _unpaid54;
      S.chainLog.push({ icon: '\u26A0', desc: `Frais ${pair} non couverts par le trading : ${fmt$2(_unpaid54)} restent dus (repris à la prochaine fermeture)`, hash: rndHash(), time: nowStr() });
    }
    if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
  }

  // ── Impôt : registre légal belge (16). Mouvement signé : + versé au dépôt fiscal, − rendu (perte du même régime) ──
  const netGain    = pnlUsd - totalFee;
  let taxAmount = 0, fisc = null;
  if (tc && tc.region === 'BE' && pos && typeof _fiscOnClose === 'function') {
    try { fisc = _fiscOnClose(pos, pnlUsd, { tradingFee, slipFee }, exitPx); taxAmount = (fisc && fisc.movedUsd) || 0; }
    catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  }
  // Cumul de l'ESTIMATEUR de la décision (10f / 10 : detectFiscalRegime + fiscalBotAdvicePerPair, lu avant ouverture) :
  // gardé tel quel — le brancher sur le registre changerait les ouvertures (porte TALENT d'abord).
  // [GO ARGENT · 13/10/2026] fermeture d'urgence (02 pos._urgence) : frais payés, impôt au registre légal (16), totaux de frais — mais rien dans ce que lit
  // la DÉCISION : ni ce cumul, ni le journal des 50 derniers frais (detectFiscalRegime : durées, fréquence, mises). Avant, l'urgence n'y laissait rien non plus.
  const _urgF = !!(pos && pos._urgence);
  if (!_urgF && typeof addAnnualNetRealised === 'function') addAnnualNetRealised(netGain);

  // P&L net final (après frais + impôt provisionné)
  const pnlNet = pnlUsd - totalFee - taxAmount;

  // Init par paire si nécessaire
  if(!S.fees.byPair[pair]) {
    S.fees.byPair[pair] = { tradingFees:0, slippage:0, gross:0,
                             tax:0, net:0, pnlGross:0, pnlNet:0, trades:0 };
  }

  // Accumulation globale
  S.fees.totalTradingFees  += tradingFee;
  S.fees.totalSlippage     += slipFee;
  S.fees.totalGross        += totalFee;
  S.fees.totalTaxProvision += taxAmount;
  S.fees.totalPnlGross     += pnlUsd;
  S.fees.totalPnlNet       += pnlNet;
  S.fees.tradeCount++;
  // ── v7.1 P2: feeReserveAccount = FRAIS D'ÉCHANGE uniquement (taker/maker + slippage) ──
  S.fees.feeReserveAccount += totalFee;

  // Accumulation par paire
  const bp  = S.fees.byPair[pair];
  bp.tradingFees += tradingFee;
  bp.slippage    += slipFee;
  bp.gross       += totalFee;
  bp.tax         += taxAmount;
  bp.pnlGross    += pnlUsd;
  bp.pnlNet      += pnlNet;
  bp.trades++;
  // Taux net effectif pour ce pair (P&L net / P&L brut)
  bp.netPct = bp.pnlGross !== 0 ? (bp.pnlNet / Math.abs(bp.pnlGross) * 100) : 0;

  // Log (max 50 entrées)
  // [GO ARGENT · 13/10/2026] closePosition passe maintenant l'EXPOSITION (frais justes avec levier) : le journal garde la MISE dans « notional »,
  // le champ que lit l'estimateur du régime fiscal de la décision (detectFiscalRegime, indice 4 « mises disproportionnées » → 10f gain net exigé) —
  // il lit donc la même chose qu'avant ; l'exposition est écrite à part (« exposure »). Sans levier, les deux valent la mise.
  const cfg = PAIRS[pair] || {};
  const _miseJ = (pos && Number(pos.stakeUsdt) > 0) ? Number(pos.stakeUsdt) : notionalUsdt;
  if (!_urgF) S.fees.feeLog.unshift({
    pair,
    sym:        cfg.sym || pair,
    notional:   _miseJ,
    exposure:   notionalUsdt,
    tradingFee, slipFee, totalFee, taxAmount,
    pnlGross:   pnlUsd,
    pnlNet,
    region:     tc.region,
    regime:     fisc ? fisc.regime : null,
    holdMs:     (typeof S._lastTradeHoldMs === 'number') ? S._lastTradeHoldMs : 0,
    ts:         Date.now(),
    time:       nowStr()
  });
  if(S.fees.feeLog.length > 50) S.fees.feeLog.pop();

  // Le portfolio reflète la réalité comptable (frais payés, impôt mis de côté au dépôt fiscal) :
  // [PORTEFEUILLE JUSTE · 10/10/2026] recordFees est appelé par closePosition APRÈS la restitution de la mise, la position encore dans S.openPositions :
  // elle n'est plus comptée une seconde fois.
  S.portfolio = pos ? _computePortfolioSans(pos) : _computePortfolio();

  // Auto-persist to IndexedDB
  // [GO FISCAL · 07/10/2026] + mode, régime, gain légal en € : la base IndexedDB garde CHAQUE fermeture sans limite (le registre en garde 1 500 en RE)
  saveFeeRecord({ pair, notional: _miseJ, exposure: notionalUsdt, urgence: (_urgF && !(pos && pos._partiel)) || undefined, partiel: (pos && pos._partiel) || undefined, pnlGross: pnlUsd,   // [GO NETTOYAGE · 19/10/2026] (n° 55)
    tradingFee, slipFee, totalFee, taxAmount, pnlNet, time: nowStr(), cycle: S.cycle,
    mode: S.tradingMode, regime: fisc ? fisc.regime : null, gainEur: fisc ? fisc.gainEur : null, ts: Date.now() });
  return { tradingFee, slipFee, totalFee, taxAmount, pnlNet, feeShortfall: _feeShortfall, fisc };
}

// Frais de financement sur positions ouvertes (appelé chaque cycle)
function applyFundingFees() {
  // Funding REALISTE : fundingRate est interprete "par periode de 8h" (comme un
  // perp Binance). Cette fonction tourne toutes les 30 s, donc on ne facture que
  // la fraction de temps ecoulee (30s / 8h). Avant, on facturait fundingRate PLEIN
  // toutes les 30 s (= 0.6%/h, ~500x le reel) : -109$ de funding sur 1537 trades
  // alors que le gain brut n'etait que de +62$. Pour des trades de 5-15 min, le
  // funding reel est quasi nul.
  const _FUNDING_FRACTION = 30 / (8 * 3600);
  S.openPositions.forEach(pos => {
    if (pos && pos._re) return;   // [GO RE BOTS · 11/12/2026] position du RE tenue au comptant sur Bitvavo : aucun financement (ce frais est celui d'un contrat à terme)
    const fundFee = (pos.stakeUsdt || 0) * S.feeConfig.fundingRate * _FUNDING_FRACTION;
    if(fundFee <= 0) return;
    S.fees.totalFunding += fundFee;
    S.fees.totalGross   += fundFee;
    if(!S.fees.byPair[pos.pair]) S.fees.byPair[pos.pair] =
      { tradingFees:0, slippage:0, gross:0, tax:0, net:0, pnlGross:0, pnlNet:0, trades:0 };
    S.fees.byPair[pos.pair].gross += fundFee;
    S.portfolio      = Math.max(0, S.portfolio - fundFee);
    S.tradingAccount = Math.max(0, S.tradingAccount - fundFee);
  });
}

// Recalcul live de la provision fiscale totale (pour affichage)
// [GO FISCAL · 07/10/2026] = l'impôt dû de l'ANNÉE EN COURS à ce jour, registre légal du mode actif (16), en $ au cours
// du moment. Avant : 10 % ou 33 % (régime deviné) sur tout le P&L cumulé depuis l'origine du mode, moins 10 000 « € »
// comptés en dollars. Hors Belgique : 0 (le registre n'applique que la loi belge, la page le dit).
function calcTaxProvision() {
  if (typeof _ensureTaxRegions === 'function') _ensureTaxRegions();
  if (!S.taxConfig || S.taxConfig.region !== 'BE' || typeof _fiscDueNowUsd !== 'function') return 0;
  try { return _fiscDueNowUsd((typeof _walletKey === 'function') ? _walletKey() : 'sim'); }
  catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} return 0; }
}

// [GO ALERTES 2 · 14/11/2026] (ETAT n° 96) LE résultat net du mode, celui de l'écran Fiscal (08 renderFiscalGlobal / _fzBref : brut − tous les frais − impôt du
// registre) : S.fees.totalPnlNet n'a pas le funding ni les intérêts du levier (02 applyFundingFees / applyLeverageBorrowFees écrivent totalGross et totalFunding,
// pas le net) — les rapports, l'Excel, le CSV, le calculateur et l'indice de confiance disaient un net plus haut que l'écran (EV : −79,85 $ contre −80,20 $).
// Par paire : brut − frais de la paire (exchange + glissement + funding pris pendant la tenue) − impôt versé au dépôt pour elle. Lecteurs : affichage seul.
function _feesNetTotal() {
  const f = S.fees || {}, n = v => (typeof v === 'number' && isFinite(v)) ? v : 0;
  let tax = 0; try { tax = n(calcTaxProvision()); } catch (e) {}
  return n(f.totalPnlGross) - n(f.totalGross) - tax;
}
function _feesNetPair(bp) {
  if (!bp || typeof bp !== 'object') return null;
  const n = v => (typeof v === 'number' && isFinite(v)) ? v : 0;
  return n(bp.pnlGross) - n(bp.gross) - n(bp.tax);
}
window._feesNetTotal = _feesNetTotal; window._feesNetPair = _feesNetPair;

// ════════════════════════════════════════════════════════════════════════
// RÉSERVE ANTI-NÉGATIF + OPTIMISATION FISCALE (livraison trading · juin 2026)
// ════════════════════════════════════════════════════════════════════════
// Objectif : le compte ne devient JAMAIS négatif, même perte + coupure navigateur.
// Principe : à l'ouverture on réserve le COÛT GARANTI d'un aller-retour (frais
// entrée + frais sortie + slippage + intérêts levier estimés). La TAXE n'est pas
// réservée à l'ouverture (gain inconnu) — elle est provisionnée à la clôture sur
// le gain net réel, au-delà de la franchise annuelle.

// Détecte le régime fiscal réellement applicable selon le comportement du bot.
// La loi belge n'a PAS de seuil chiffré : le caractère spéculatif s'apprécie
// par un FAISCEAU D'INDICES (intention, risque). Le bot s'auto-évalue sur ses
// données réelles via un score composite ; le résultat évolue dans le temps.
// Indices retenus (sources publiques BE 2026) :
//   - recours à l'emprunt (levier)            → indice fort
//   - périodes de détention courtes           → indice
//   - fréquence réelle rapportée aux jours     → indice
//   - disproportion montant investi / capital  → indice
// Retourne { regime, rate, franchise, reg, longTermMonths, reason, specScore, isSpec }
function detectFiscalRegime() {
  if (typeof _ensureTaxRegions === 'function') _ensureTaxRegions();
  const reg = S.taxConfig.regions[S.taxConfig.region] || {};
  const rateNormal = (typeof reg.rateNormal === 'number') ? reg.rateNormal : (reg.rate || 0);
  const rateSpec   = (typeof reg.rateSpec   === 'number') ? reg.rateSpec   : (reg.rate || 0);

  const fl = (S.fees && S.fees.feeLog) || [];
  const indices = [];
  let score = 0;

  // ── Indice 1 : recours à l'emprunt (levier) — le plus déterminant en droit BE ──
  // ATTENTION : seul l'emprunt RÉELLEMENT ENGAGÉ compte (leverageBorrowed > 0).
  // Régler le curseur levier (S.leverage) sans qu'aucun trade ne dépasse le compte
  // trading n'engage AUCUN emprunt (logique JIT, cf. 09c) → ce n'est pas un recours
  // à l'emprunt au sens fiscal. Le curseur = capacité dispo, pas une dette.
  const usesLeverage = (S.leverageBorrowed || 0) > 0;
  if (usesLeverage) { score += 2; indices.push('levier'); }

  // ── Indice 2 : durée de détention moyenne courte ──
  // Le bot calcule la moyenne réelle des durées de détention (holdMs des trades fermés).
  try {
    const durs = fl.map(e => e.holdMs).filter(d => typeof d === 'number' && d > 0);
    if (durs.length >= 5) {
      const avgMs = durs.reduce((s,d)=>s+d,0) / durs.length;
      const avgMin = avgMs / 60000;
      if (avgMin < 60)       { score += 2; indices.push('détention <1h'); }   // très court terme
      else if (avgMin < 360) { score += 1; indices.push('détention <6h'); }   // court terme
    }
  } catch(e) {}

  // ── Indice 3 : fréquence réelle rapportée aux jours d'activité ──
  // trades ÷ jours écoulés depuis le 1er trade horodaté. Un jour calme compte autant
  // qu'un jour intense : c'est la fréquence soutenue dans le temps qui est un indice.
  try {
    const stamps = fl.map(e => e.ts).filter(t => typeof t === 'number' && t > 0);
    if (stamps.length >= 5) {
      const oldest = Math.min.apply(null, stamps);
      const days = Math.max(1, (Date.now() - oldest) / 86400000);
      const perDay = stamps.length / days;
      if (perDay >= 20)      { score += 2; indices.push('≥20 trades/j'); }
      else if (perDay >= 8)  { score += 1; indices.push('≥8 trades/j'); }
    }
  } catch(e) {}

  // ── Indice 4 : disproportion montant investi vs capital propre ──
  try {
    const capital = (S.ownFundsInjected || 0) + (S.cashAccount || 0);
    const notionals = fl.map(e => e.notional).filter(n => typeof n === 'number' && n > 0);
    if (capital > 0 && notionals.length >= 5) {
      const avgNotional = notionals.reduce((s,n)=>s+n,0) / notionals.length;
      if (avgNotional > capital * 0.5) { score += 1; indices.push('mises disproportionnées'); }
    }
  } catch(e) {}

  // Seuil : score ≥ 2 → spéculatif. Le levier seul (score 2) suffit ; sinon il faut
  // au moins deux indices faibles convergents. Score évolutif, recalculé en continu.
  const isSpec = score >= 2;
  const reason = isSpec
    ? (indices.length ? indices.join(' · ') : 'profil spéculatif')
    : 'gestion normale';

  return {
    regime: isSpec ? 'spec' : 'normal',
    rate: isSpec ? rateSpec : rateNormal,
    rateNormal, rateSpec,
    franchise: reg.franchise || 0,
    longTermMonths: reg.longTermMonths || 0,
    inclusion: (typeof reg.inclusion === 'number') ? reg.inclusion : 1.0,
    reg, reason, isSpec, specScore: score, specIndices: indices
  };
}

// Cumul annuel des plus-values nettes réalisées (pour appliquer la franchise).
// Stocké dans S.fiscalYear = { year, netRealisedEur }.
function _fiscalYearKey() { return new Date().getFullYear(); }
// [MODES SÉPARÉS · 10/10/2026] Le cumul lu par l'estimateur est celui DU MODE en cours de traitement (S.fiscalYear.byMode). Avant : un seul cumul, nourri par
// les fermetures des trois modes — l'école comprise (sonde du 10/10 : +0,34 puis −0,89 après des fermetures de l'AA seule) — et lu par la décision de l'EV.
// Aujourd'hui sans effet sur une ouverture : l'estimateur ne compte l'impôt qu'au-dessus de la franchise (10 000), très loin des deux lectures. netRealisedEur
// reste le total des modes (aucun lecteur). Toujours non sauvegardé, comme avant : il repart de zéro à chaque relance (le registre légal, lui, est dans 16).
function _fiscalYearBox() {
  const y = _fiscalYearKey();
  if (!S.fiscalYear || S.fiscalYear.year !== y) S.fiscalYear = { year: y, netRealisedEur: 0, byMode: {} };
  if (!S.fiscalYear.byMode || typeof S.fiscalYear.byMode !== 'object') S.fiscalYear.byMode = {};
  return S.fiscalYear;
}
function getAnnualNetRealised() {
  const fy = _fiscalYearBox();
  return Number(fy.byMode[_walletKey(S.tradingMode)]) || 0;
}
// Ajoute un gain/perte net réalisé au cumul annuel (en USDT ≈ base de calcul).
function addAnnualNetRealised(pnlNetUsd) {
  const fy = _fiscalYearBox(), k = _walletKey(S.tradingMode), v = (pnlNetUsd || 0);
  fy.netRealisedEur += v;
  fy.byMode[k] = (Number(fy.byMode[k]) || 0) + v;
  return fy.byMode[k];
}

// Estime le COÛT GARANTI d'un aller-retour pour un stake donné (hors taxe).
// notionalUsdt = exposition (stake + levier). levBorrowed = part empruntée.
// Retourne { entryFee, exitFee, slippage, leverageInterest, total }.
function estimateTradeReserve(notionalUsdt, levBorrowed) {
  const fc = S.feeConfig || {};
  const n  = Math.max(0, notionalUsdt || 0);
  const taker = fc.takerRate || 0.0005;
  const slip  = fc.slippage  || 0.0003;
  // Entrée + sortie au taux taker (prudent : on suppose ordre marché des deux côtés)
  const entryFee = n * taker;
  const exitFee  = n * taker;
  const slippage = n * slip * 2; // aller + retour
  // Intérêts de levier estimés sur quelques cycles de détention (prudent : 3 cycles)
  const lev = Math.max(0, levBorrowed || 0);
  const leverageInterest = lev * (S.leverageBorrowRate || 0) * 3;
  const total = entryFee + exitFee + slippage + leverageInterest;
  return { entryFee, exitFee, slippage, leverageInterest, total: Math.max(0, total) };
}

// ════════════════════════════════════════════════════════════════════════
// VALIDATION ANTI-NÉGATIF (au pire stop-loss estimé)
// ════════════════════════════════════════════════════════════════════════
// Principe (décidé avec l'utilisateur) : au pire, le bot ne peut JAMAIS perdre
// plus que son DISPONIBLE RÉEL — c.-à-d. ce qui reste dans le compte trading
// APRÈS avoir mis de côté tout ce qui est dû (frais + intérêts + taxe). Le
// négatif est interdit. Le SL n'est pas figé : le bot l'estime selon la
// volatilité du moment (ATR), avec une marge car un stop peut sauter (gap,
// flash-crash, coupure réseau). On prend donc le pire SL plausible.
//   ok=true  → la perte max plausible tient dans le disponible
//   ok=false → réduire l'exposition (l'appelant ajuste, sinon s'abstient)
// Retourne { ok, worstLoss, costs, available, slPct, totalExposure }.
function validateAntiNegative(baseStake, levTotal, ps) {
  const stake = Math.max(0, baseStake || 0);
  const borrowed = Math.max(0, levTotal || 0);
  const totalExposure = stake + borrowed;

  // ── SL estimé selon la volatilité réelle (pas figé) ──
  // Base : SL configuré (défaut 3%). Le bot le compare à une estimation ATR :
  // si la volatilité actuelle implique un SL plus large, on retient le plus
  // large (prudent). Marge ×1.5 car un stop peut ne pas tenir (gap/crash).
  let slPct = (S.feeConfig && S.feeConfig.stopLossPct) || 3.0;
  try {
    if (ps && Array.isArray(ps.candles) && ps.candles.length >= 15 && ps.price > 0) {
      const candles = ps.candles.slice(-20);
      const ranges = candles.map(c => (c.h && c.l) ? (c.h - c.l) : 0).filter(v => v > 0);
      if (ranges.length >= 10) {
        const avgATR = ranges.reduce((a, b) => a + b, 0) / ranges.length;
        const atrPct = (avgATR / ps.price) * 100;     // volatilité moyenne en %
        // SL plausible = ~2× l'ATR (un mouvement adverse typique), borné bas par
        // le SL configuré. Marge de sécurité ×1.5 pour le risque de saut de stop.
        const volSL = atrPct * 2;
        slPct = Math.max(slPct, volSL) * 1.5;
      }
    } else {
      // Sans données fiables : marge prudente sur le SL configuré
      slPct = slPct * 1.5;
    }
  } catch (e) { slPct = slPct * 1.5; }
  // Borne haute raisonnable : on ne provisionne pas au-delà de 25% (au-delà,
  // c'est l'exposition elle-même qu'il faut réduire, pas la provision).
  slPct = Math.min(25, slPct);

  // Perte au pire cas, sur l'exposition TOTALE (le levier amplifie).
  const worstLoss = totalExposure * (slPct / 100);

  // ── Coûts dus à mettre de côté (frais + slippage + intérêts + taxe) ──
  let costs = 0;
  try {
    if (typeof estimateTradeReserve === 'function') {
      costs += estimateTradeReserve(totalExposure, borrowed).total || 0;
    }
  } catch (e) {}
  try {
    const reg = (S.taxConfig && S.taxConfig.regions && S.taxConfig.regions[S.taxConfig.region]) || {};
    const rateSpec = (typeof reg.rateSpec === 'number') ? reg.rateSpec : (reg.rate || 0);
    // Si emprunt → régime spéculatif : on provisionne la taxe sur un gain
    // hypothétique (symétrie prudente avec la perte au SL), au taux spéculatif.
    if (borrowed > 0) costs += worstLoss * rateSpec;
  } catch (e) {}

  // ── Disponible réel risquable = compte trading − tout ce qui est dû ──
  const available = (S.tradingAccount || 0) - costs;

  // Contrainte absolue : la perte max plausible ne dépasse pas le disponible.
  return {
    ok: worstLoss <= available,
    worstLoss, costs, available, slPct, totalExposure
  };
}

// Provisionne la part garantie dans le compte réserve anti-négatif.
// Appelé à l'OUVERTURE. Déplace `amount` depuis tradingAccount vers S.antiNegReserve.
// Retourne le montant réellement réservé (peut être < amount si fonds insuffisants).
function holdTradeReserve(amount, pair) {
  const want = Math.max(0, amount || 0);
  if (want <= 0) return 0;
  const avail = Math.max(0, S.tradingAccount || 0);
  const held  = Math.min(want, avail);
  if (held <= 0) return 0;
  S.tradingAccount = avail - held;
  S.antiNegReserve = (S.antiNegReserve || 0) + held;
  if (!S.antiNegReserveLog) S.antiNegReserveLog = [];
  S.antiNegReserveLog.unshift({ amount: held, source: 'hold', pair: pair || '', ts: Date.now(), time: (typeof nowStr==='function'?nowStr():'') });
  if (S.antiNegReserveLog.length > 200) S.antiNegReserveLog.pop();
  return held;
}

// Libère/consomme la réserve à la CLÔTURE. `feesPaid` = frais réels à couvrir.
// Puise d'abord dans la réserve, restitue le surplus au trading.
// Retourne { fromReserve, shortfall } (shortfall = part non couverte par la réserve).
function releaseTradeReserve(reservedAmount, feesPaid, pair) {
  const res = Math.max(0, reservedAmount || 0);
  const fee = Math.max(0, feesPaid || 0);
  const pool = Math.max(0, S.antiNegReserve || 0);
  const takeBack = Math.min(res, pool);          // ce qu'on récupère de cette position
  const fromReserve = Math.min(takeBack, fee);   // part des frais couverte par la réserve
  const surplus = Math.max(0, takeBack - fromReserve); // reliquat rendu au trading
  S.antiNegReserve = pool - takeBack;
  S.tradingAccount = (S.tradingAccount || 0) + surplus;
  if (!S.antiNegReserveLog) S.antiNegReserveLog = [];
  S.antiNegReserveLog.unshift({ amount: -takeBack, source: 'release', feeCovered: fromReserve, surplus, pair: pair || '', ts: Date.now(), time: (typeof nowStr==='function'?nowStr():'') });
  if (S.antiNegReserveLog.length > 200) S.antiNegReserveLog.pop();
  return { fromReserve, shortfall: Math.max(0, fee - fromReserve) };
}

// Avis du BOT FISCAL pour une paire donnée — consulté par le décisionnaire AVANT ouverture.
// Optimise (ne bloque pas) : si frais+taxes rongent trop le gain attendu sur cette paire,
// le bot fiscal renvoie un facteur de durcissement du seuil de conviction (> 1).
// expectedGainPct = gain attendu en % (TP visé). Retour :
//   { advice:'favorable'|'neutre'|'défavorable', seuilFactor, costPct, gainPct, reason }
function fiscalBotAdvicePerPair(pair, expectedGainPct) {
  const fc = S.feeConfig || {};
  // Coût d'un aller-retour en % du notional (entrée+sortie+slippage + qq cycles funding)
  const feePct = (fc.takerRate + fc.slippage) * 2 + (fc.fundingRate || 0) * 3;
  // Coût fiscal marginal en % du gain (régime détecté)
  const fr = (typeof detectFiscalRegime === 'function') ? detectFiscalRegime() : { rate:0, inclusion:1, franchise:0 };
  // Si on est sous la franchise annuelle, le coût fiscal marginal est nul.
  let taxMarginalPct = 0;
  try {
    const annual = (typeof getAnnualNetRealised === 'function') ? getAnnualNetRealised() : 0;
    const aboveFranchise = annual >= (fr.franchise || 0);
    taxMarginalPct = aboveFranchise ? (fr.inclusion * fr.rate) : 0;
  } catch(e) {}
  const gainPct = Math.max(0.0001, (expectedGainPct || 0) / 100); // en fraction
  // Coût total ramené au gain : frais fixes + part fiscale du gain
  const costOnGain = (feePct / gainPct) + taxMarginalPct;
  // Pénalité bot fiscal par paire (mémorisée pour affichage)
  let advice = 'favorable', seuilFactor = 1.0, reason = 'frais faibles vs gain';
  if (costOnGain >= 0.55)      { advice = 'défavorable'; seuilFactor = 1.30; reason = 'frais+taxes rongent >55% du gain'; }
  else if (costOnGain >= 0.35) { advice = 'neutre';      seuilFactor = 1.12; reason = 'frais+taxes ~35-55% du gain'; }
  // Trace par paire (réveille le bot fiscal sur l'axe décisionnel, pas seulement harvest)
  if (!S._fiscalPairAdvice) S._fiscalPairAdvice = {};
  S._fiscalPairAdvice[pair] = { advice, seuilFactor, costPct: +(costOnGain*100).toFixed(1), gainPct: expectedGainPct, taxMarginalPct, ts: Date.now() };
  return { advice, seuilFactor, costPct: costOnGain, gainPct: expectedGainPct, taxMarginalPct, reason };
}

let navBtns = document.querySelectorAll('.nav-btn');

function goPage(idx, tabEl, navEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  navBtns.forEach(n => n.classList.remove('active'));

  // v5 · stop brain network if leaving page 0
  if(S.currentPage === 0 && idx !== 0) {
    try { stopBrainAnim(); } catch(e) {}
  }
  document.getElementById('page' + idx).classList.add('active');

  if (navEl) navEl.classList.add('active');
  else document.getElementById('nav' + idx).classList.add('active');

  S.currentPage = idx;
  if(idx === 2) { setTimeout(()=>{ drawMobileChart(); drawMiniCharts(); renderAnalysis(); renderCorrMatrix();
    // v20 · Veille Marché
    try { if(typeof _initVeilleOnPageChange === 'function') _initVeilleOnPageChange(2); } catch(e) {}
  }, 50); }
  if(idx === 3) { setTimeout(()=>{
    // v6.5 FIX: always rebuild DAO page on navigate so T$ ranking + proposals show
    try { buildGovCards(); renderDAO(); } catch(e) {}
  }, 50); }
  if(idx === 5) { setTimeout(()=>{ renderFiscal(); }, 30); }   // [GO FISCAL · 07/10/2026] l'onglet affiché (⚖ Impôt par défaut)
  if(idx === 0) { setTimeout(()=>{
    try {
      buildPairPosButtons(); buildPairBricks(); buildActionBricks(); buildManBricks();
      updatePairBricks(); updateActionBricks(); updateManBricks();
      if (typeof _restoreAutoBarState === 'function') _restoreAutoBarState();
      if (typeof _updateAutoBarCounters === 'function') _updateAutoBarCounters();
      if (typeof _attachLongPressToBricks === 'function') setTimeout(_attachLongPressToBricks, 50); updatePairAnalysisPanels(); updateIntelBanner(); updateStreakBadge(); startBrainAnim(); updateMarketMood(); updateBotThoughts(); updateFiscalMini(); renderAnalyticsPanel(); if(typeof renderPendingActions === 'function') renderPendingActions(); } catch(e) { console.warn('page 0 render:', e); }
    // [SURVEILLANCE PERMANENTE · 27/09/2026] plus de runBotFleet('tick') à l'ouverture de l'accueil : la flotte tourne au battement (03 _fleetHeartbeat)
    // v18 · Twin Live — [GO NETTOYAGE · 18/10/2026] (ETAT n° 34) l'accueil l'AFFICHE seulement : il avance au battement (08 simTick) — avant : tickTwinLive() ici, seul appelant
    try { if(typeof renderTwinLive === 'function') renderTwinLive(); } catch(e) {}
  // v6.2 · Expire stale pending actions (older than 10 minutes)
  if(S.pendingActions && S.pendingActions.length > 0) {
    const now = Date.now();
    const before = S.pendingActions.length;
    S.pendingActions = S.pendingActions.filter(a => (now - (a.ts||0)) < 600000);
    if(S.pendingActions.length !== before && typeof renderPendingActions === 'function') {
      try { renderPendingActions(); } catch(e) {}
    }
  }
  }, 20); }
  if(idx === 1) { setTimeout(()=>{ renderAgentHeatmap(); try { if (typeof _agBrefRender === 'function') _agBrefRender(); } catch(e) {} }, 30); }   // [GO CSS · écran 2 · 14/11/2026] En bref dès l'arrivée sur Agents (09i)
}

// ============================================================
// CLOCK
// ============================================================
function updateClock() {
  const n = new Date();
  const _ce = document.getElementById('clockEl'); if(_ce) _ce.textContent =
    String(n.getHours()).padStart(2,'0') + ':' + String(n.getMinutes()).padStart(2,'0');
}
setInterval(updateClock, 1000); updateClock();

// ════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 3 · COLLECTION DE BOUGIES EN ARRIÈRE-PLAN
// Connecte un WebSocket léger sur la paire principale (1ère de PAIRS)
// pour continuer à collecter les bougies même quand le modal est fermé.
// Quand le modal s'ouvre sur cette paire, le foreground WS prend le relais
// (le background WS reste actif mais ses trades sont ignorés pour cette paire).
// ════════════════════════════════════════════════════════════
// v7.12 LIVRAISON 4 · BG collector multi-paires
//   - Mode SIM : 1 WS sur la paire principale (passive collection)
//   - Mode REAL : 1 WS par paire active (alimente le bot trading)
let _bgCollectorWSMap = {};   // { 'BTC/USDT': WebSocket, ... }
let _bgCollectorRetryByPair = {};  // { 'BTC/USDT': delay }

// Legacy compat — gardés pour ne rien casser
let _bgCollectorWS = null;
let _bgCollectorPair = null;
let _bgCollectorRetryDelay = 1000;

function _openBgWs(pair) {
  const symbol = pair.replace('/','').toLowerCase();
  const url = 'wss://stream.binance.com:9443/ws/' + symbol + '@trade';
  let ws;
  try { ws = new WebSocket(url); } catch(e) { _scheduleBgRetryFor(pair); return; }
  ws._createdAt = Date.now();   // v7.12 LIVRAISON 10 · pour détecter WS fantômes
  _bgCollectorWSMap[pair] = ws;
  ws.onopen = () => { _bgCollectorRetryByPair[pair] = 1000; };
  ws.onmessage = (evt) => {
    // [ANTI-FLOOD @trade · 23/08/2026, carte Guardian « 1775 msg/gel »] max 4 messages
    // traités par seconde et par paire — les excédents sont jetés AVANT tout parsing
    // (coût ≈ 0 même en rafale de reconnexion). Rien de perdu : l'affichage tick lit
    // les prix 3×/s et les bougies s'agrègent déjà par 250 ms (fix du 08/08).
    const _nowT = Date.now();
    if (ws._lastMsgT && (_nowT - ws._lastMsgT) < 250) return;
    ws._lastMsgT = _nowT;
    try {
      try { window._auraWsMsgCount = (window._auraWsMsgCount || 0) + 1; } catch(e) {}
      const msg = JSON.parse(evt.data);
      if (!msg || !msg.p || !msg.T) return;
      const price = parseFloat(msg.p);
      if (!isFinite(price) || price <= 0) return;
      _bnLiveTs[pair] = Date.now();   // [PRIX 12 PAIRES · 26/09/2026] Binance vivant pour cette paire
      if (_realCandlesState && _realCandlesState.wsConnected && _realCandlesState.wsPair === pair) return;
      try { if (_wsAggGate(pair)) _aggregateRealPrice(pair, price, msg.T); } catch(e) {}
      try { _recordTrade(pair, price, parseFloat(msg.q), msg.m === true, msg.T); } catch(e) {}   // [FLUX BINANCE · 17/09/2026] flux réel : quantité + côté preneur
      try {
        const ps = (S && S.pairStates) ? S.pairStates[pair] : null;
        if (ps) ps.price = price;
      } catch(e) {}
    } catch(e) {}
  };
  ws.onerror = () => {};
  ws.onclose = () => {
    delete _bgCollectorWSMap[pair];
    _scheduleBgRetryFor(pair);
  };
}

var _bgNextTry = {};   // [SONDE RÉSEAU · 15/09/2026] prochain essai autorisé par paire — backoff PARTAGÉ entre le retry onclose et le gardien 5 s
function _scheduleBgRetryFor(pair) {
  const delay = _bgCollectorRetryByPair[pair] || 1000;
  _bgNextTry[pair] = Date.now() + delay;
  setTimeout(() => {
    let stillNeed = false;
    if (S.tradingMode === 'real') {
      stillNeed = !!(S.realActivePairs && S.realActivePairs[pair]);
    } else if (S.tradingMode === 'paperReal') {
      stillNeed = !!(S.paperRealActivePairs && S.paperRealActivePairs[pair]);
    } else {
      try {
        const keys = Object.keys(PAIRS || {});
        stillNeed = (keys[0] === pair);
      } catch(e) {}
    }
    if (stillNeed) _openBgWs(pair);
  }, delay);
  _bgCollectorRetryByPair[pair] = Math.min(60000, delay * 2);
}

// ★ SIMULTANE E3 (06/07) · les bougies reelles sont collectees pour les modes
// EN PLAY, plus seulement pour le mode a l'ecran : EV et RE recoivent leur
// carburant en continu meme quand tu regardes AA. (Si real ET EV sont en play
// sur une meme paire, le flux prend le timeframe real — identiques en pratique.)
function _bgModesNeeded() {
  const _wsS = S.walletStore || {};
  return {
    re: (S.tradingMode === 'real')      || !!(_wsS.real && _wsS.real.running),
    ev: (S.tradingMode === 'paperReal') || !!(_wsS.paperReal && _wsS.paperReal.running)
  };
}
function _bgPairsToWatch() {
  const _need = _bgModesNeeded();
  let out = [];
  if (_need.re) out = out.concat(Object.keys(S.realActivePairs || {}).filter(p => S.realActivePairs[p]));
  if (_need.ev) out = out.concat(Object.keys(S.paperRealActivePairs || {}).filter(p => S.paperRealActivePairs[p]));
  return Array.from(new Set(out));
}
function _startBgCollector() {
  // Construire la liste des paires à surveiller (modes en play + mode affiché)
  let pairsToWatch = _bgPairsToWatch();
  if (pairsToWatch.length === 0) {
    try {
      const keys = Object.keys(PAIRS || {});
      if (keys.length > 0) pairsToWatch = [keys[0]];
    } catch(e) {}
  }
  if (pairsToWatch.length === 0) return;

  // Fermer les WS qui ne servent plus
  Object.keys(_bgCollectorWSMap).forEach(p => {
    if (!pairsToWatch.includes(p)) {
      try { _bgCollectorWSMap[p].onclose = null; _bgCollectorWSMap[p].close(); } catch(e) {}
      delete _bgCollectorWSMap[p];
    }
  });
  // Ouvrir ceux qui manquent + bootstrap REST pour les paires pausées/nouvelles
  const _bgNeed = _bgModesNeeded();
  const _bgTf = _bgNeed.re ? (S.realTimeframe || '15m') : (S.paperRealTimeframe || '15m');
  pairsToWatch.forEach(pair => {
    const _bgKs = _bgNeed.re
      ? (S.realKillSwitch && S.realKillSwitch[pair])
      : (S.paperRealKillSwitch && S.paperRealKillSwitch[pair]);
    const _isStalePaused = _bgKs && _bgKs.paused && _bgKs.reason === 'Données obsolètes';
    if (!_bgCollectorWSMap[pair]) _openBgWs(pair);
    // [1b-a · 14/09/2026] bootstrap REST pour TOUTE paire dont la série de la tf du mode est absente, courte ou
    // périmée — plus seulement « nouvelle ou pausée » : EV ne pause plus (il attend), donc après une relance seules
    // les paires au flux encore vivant recevaient des bougies (14/09 : BTC, ADA, EUR sur 12). Le limiteur vit dans
    // _fetchAndBootstrapRealCandles (1 appel / 90 s / paire·tf, tous appelants confondus).
    if (!_bgCollectorWSMap[pair] || _isStalePaused || _realCandlesStale(pair, _bgTf)) {
      try { _fetchAndBootstrapRealCandles(pair, _bgTf); } catch(e) {}
    }
  });
  _bgCollectorPair = pairsToWatch[0];
}

function _stopBgCollector() {
  Object.keys(_bgCollectorWSMap).forEach(p => {
    try { _bgCollectorWSMap[p].onclose = null; _bgCollectorWSMap[p].close(); } catch(e) {}
  });
  _bgCollectorWSMap = {};
}

// v118 FIX · Bootstrap bougies via REST Binance
// Évite la détection "Données obsolètes" au démarrage quand les bougies sauvegardées sont anciennes.
// Fetch les 60 dernières bougies et réveille la paire si elle était pausée pour données périmées.
// [1b-a · 14/09/2026] série absente, courte (< 30) ou dont la bougie en cours a plus de max(2,5 tf, 2 min) —
// le MÊME critère que les portes EV (10g) et RE (08) ; source unique pour le boot (02) et les portes.
// [DÉGEL DES VOIX · 02/10/2026] SÉRIE TROUÉE. Après une coupure (écran éteint, réseau), l'agrégation du flux (_aggregateRealPrice) bouche chaque
// bougie manquante par une bougie plate (o = h = l = c = dernier prix, _gap). Les séries 1 h / 4 h étaient redemandées à Binance dès le premier
// bouche-trou (_ctxSeriesNeedsRest) ; celle du pas de temps du mode, seulement quand elle était périmée — or le flux qui repart la remet à jour
// tout de suite : les bouche-trous restaient jusqu'à 15 h dans les 60 bougies que lisent les voix (29/09 13:15 : 35 sur 60 pour 7 paires ;
// cassure +0,85 partout pour breakout_v1 ; %B de 1,07 à 1,34 sur les paires trouées, que l'harmonique et mean_rev_v1 auraient lu une fois leur
// lecture du Bollinger corrigée, 03). Désormais un bouche-trou parmi ces 60 bougies rend la série
// « périmée » : les portes EV (10g) et RE (08) redemandent les vraies bougies (REST, 1 appel / 90 s / paire) et attendent, la projection (08)
// garde les dernières vraies, le collecteur (_startBgCollector) les redemande aussi. Aucune décision, aucun jugement sur un prix inventé.
var RC_HOLE_WIN = 60;   // les bougies que lisent les voix (08 _projectRealCandles en projette 60) — une fenêtre de lecture, pas une limite de marché
function _realCandlesHoled(arr) {
  if (!Array.isArray(arr)) return false;
  for (var i = Math.max(0, arr.length - RC_HOLE_WIN); i < arr.length; i++) if (arr[i] && arr[i]._gap === true) return true;
  return false;
}
window._realCandlesHoled = _realCandlesHoled;
function _realCandlesStale(pair, tf) {
  tf = tf || '15m';
  const arr = (S.realCandles && S.realCandles[pair] && S.realCandles[pair][tf]) || [];
  if (arr.length < 30) return true;
  const tfMs = REAL_CANDLE_INTERVALS[tf] || 900000;
  if ((Date.now() - (arr[arr.length - 1].ts || 0)) > Math.max(tfMs * 2.5, 120000)) return true;
  return _realCandlesHoled(arr);   // [DÉGEL DES VOIX · 02/10/2026] série trouée : on attend les vraies bougies
}
window._realCandlesStale = _realCandlesStale;
var _rcBootstrapAt = {};   // { 'BTC/USDT_15m': ms } — [1b-a] 1 appel REST / 90 s / paire·tf, tous appelants confondus
// [CONTEXTE 1 H / 4 H · 26/09/2026] quiet = rafraîchissement d'une série de contexte (1 h / 4 h) : on remplace la série et la référence
// de prix, sans réveiller les paires pausées « Données obsolètes » (affaire de la tf du mode) ni toucher au bandeau.
async function _fetchAndBootstrapRealCandles(pair, tf, quiet) {
  const _bk = pair + '_' + (tf || '15m');
  const _bn = Date.now();
  if (_rcBootstrapAt[_bk] && (_bn - _rcBootstrapAt[_bk]) < 90000) return;
  _rcBootstrapAt[_bk] = _bn;
  const ivMap = { '5m':'5m', '15m':'15m', '1h':'1h', '4h':'4h', '1j':'1d' };
  const binanceIv = ivMap[tf || '15m'] || '15m';
  const sym = pair.replace('/','');   // 'BTC/USDT' → 'BTCUSDT'
  const url = 'https://api.binance.com/api/v3/klines?symbol=' + sym + '&interval=' + binanceIv + '&limit=60';
  try {
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    // [MESURE CONTINUATION · 16/08/2026] le traitement post-réseau tourne hors timers
    // et hors boot : invisible pour toutes les sondes. La chronologie des gels de boot
    // (2,5-6,5 s APRÈS le boot, en deux vagues = deux lots de réponses) le désigne.
    // Marqué pour la ligne de gel (fenêtre 5 s) + chrono direct si > 1 s.
    const _kt0 = performance.now();
    try { if (typeof window !== 'undefined' && window._perfOp) window._perfOp('bootstrap:' + pair); } catch(e) {}   // [1b-a] nom sans espace (la sonde Guardian tronque au 1er espace)
    if (!Array.isArray(data) || data.length === 0) return;
    if (!S.realCandles) S.realCandles = {};
    if (!S.realCandles[pair]) S.realCandles[pair] = {};
    S.realCandles[pair][tf || '15m'] = data.map(k => ({
      ts: k[0], o: parseFloat(k[1]), h: parseFloat(k[2]),
      l: parseFloat(k[3]), c: parseFloat(k[4]),
      v: parseFloat(k[5]), n: parseInt(k[8]) || 0, _r: 1   // [DÉGEL DES VOIX · 02/10/2026] bougie REST : v = volume en monnaie de base (le flux, lui, compte des messages)
    }));
    // [1b-a] le dernier close REST devient la référence fraîche du filtre outlier (le flux WS repart sur du vrai)
    try { const _lc = S.realCandles[pair][tf || '15m']; const _lk = _lc[_lc.length - 1]; if (_lk && isFinite(_lk.c) && _lk.c > 0) _rcLastPx[pair] = { px: _lk.c, ts: Date.now() }; } catch(e) {}
    if (quiet) return;   // [CONTEXTE 1 H / 4 H · 26/09/2026] série de contexte : pas de réveil, pas de bandeau
    // Réveiller la paire si pausée uniquement pour "Données obsolètes"
    const ks = S.realKillSwitch && S.realKillSwitch[pair];
    if (ks && ks.paused && ks.reason === 'Données obsolètes') {
      S.realKillSwitch[pair] = { paused:false, lossStreak: ks.lossStreak || 0, reason:'' };
    }
    const ksPr = S.paperRealKillSwitch && S.paperRealKillSwitch[pair];
    if (ksPr && ksPr.paused && ksPr.reason === 'Données obsolètes') {
      S.paperRealKillSwitch[pair] = { paused:false, lossStreak: ksPr.lossStreak || 0, reason:'' };
    }
    try { if (typeof _updateRealModeBanner === 'function') _updateRealModeBanner(); } catch(e) {}
  } catch(e) {}  try {
    const _ktMs = performance.now() - _kt0;
    if (_ktMs > 1000 && S && S.chainLog) {
      S.chainLog.push({ icon:'⏱', desc:'LENT: bootstrap candles ' + pair + ' ' + (_ktMs/1000).toFixed(1) + 's', hash:Math.random().toString(36).slice(2,8), time:new Date().toLocaleTimeString() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
  } catch(e) {}
}
window._fetchAndBootstrapRealCandles = _fetchAndBootstrapRealCandles;

// v7.12 LIVRAISON 10 · HEALTH CHECK ACTIF DES WEBSOCKETS DE FOND
// Vérifie toutes les 10 secondes que les WS sont en état OPEN (readyState=1)
// Si un WS est dans un autre état (CONNECTING=0, CLOSING=2, CLOSED=3) depuis trop
// longtemps, on le force à se reconnecter. Évite les WS "endormis" sur Android.
function _bgCollectorHealthCheck() {
  // ★ SIMULTANE E3 · le gardien des flux sert les modes EN PLAY, plus l'ecran :
  // il repare/ouvre les WS d'EV et de RE meme quand AA est affiche.
  let pairsToWatch = _bgPairsToWatch();
  if (pairsToWatch.length === 0) return;
  // v7.12 LIVRAISON 12 · Si aucun WS actif alors qu'on devrait en avoir, démarrer
  if (Object.keys(_bgCollectorWSMap || {}).length === 0) {
    try { _startBgCollector(); } catch(e) {}
    return;  // _startBgCollector va faire le travail, on revérifiera au prochain tick
  }
  // [SONDE RÉSEAU · 15/09/2026] TEMPÊTE DE RECONNEXIONS ÉTEINTE : ce gardien remplaçait chaque WS fermé toutes les
  // 5 s, pour 11 paires, en plus du retry onclose (qui, lui, doublait jusqu'à 60 s) → ~130 connexions/min pendant
  // une coupure, au-delà de la limite Binance (300 connexions / 5 min / IP). Désormais : rien tant que le garde
  // réseau (01) dit hors ligne, et un remplacement seulement après le délai de backoff de la paire (_bgNextTry).
  if (window._auraNetOffline) return;
  const _nowHC = Date.now();
  let revived = 0;
  pairsToWatch.forEach(pair => {
    const ws = _bgCollectorWSMap[pair];
    // Cas 1 : pas de WS du tout pour cette paire → en créer un (après le backoff)
    if (!ws) {
      if (_nowHC < (_bgNextTry[pair] || 0)) return;
      _bgNextTry[pair] = _nowHC + (_bgCollectorRetryByPair[pair] || 1000);
      _bgCollectorRetryByPair[pair] = Math.min(60000, (_bgCollectorRetryByPair[pair] || 1000) * 2);
      _openBgWs(pair);
      revived++;
      return;
    }
    if (ws.readyState === 1) { _bgCollectorRetryByPair[pair] = 1000; }
    // Cas 2 : WS existe mais pas OPEN (peut être CONNECTING, CLOSING, CLOSED)
    // readyState : 0=CONNECTING, 1=OPEN, 2=CLOSING, 3=CLOSED
    if (ws.readyState !== 1) {
      // Si en état CLOSED ou CLOSING, on le remplace
      if (ws.readyState === 2 || ws.readyState === 3) {
        if (_nowHC < (_bgNextTry[pair] || 0)) return;   // [SONDE RÉSEAU] le retry onclose est déjà programmé, ou backoff en cours
        try { ws.onclose = null; ws.close(); } catch(e) {}
        delete _bgCollectorWSMap[pair];
        _bgNextTry[pair] = _nowHC + (_bgCollectorRetryByPair[pair] || 1000);
        _bgCollectorRetryByPair[pair] = Math.min(60000, (_bgCollectorRetryByPair[pair] || 1000) * 2);
        _openBgWs(pair);
        revived++;
      }
      // Si en CONNECTING depuis plus de 15s, c'est probablement un fantôme
      // On enregistre le moment de création et on force la reconnexion
      else if (ws.readyState === 0) {
        const createdAt = ws._createdAt || 0;
        if (createdAt > 0 && (Date.now() - createdAt) > 15000) {
          if (_nowHC < (_bgNextTry[pair] || 0)) return;   // [SONDE RÉSEAU] backoff
          try { ws.onclose = null; ws.close(); } catch(e) {}
          delete _bgCollectorWSMap[pair];
          _bgNextTry[pair] = _nowHC + (_bgCollectorRetryByPair[pair] || 1000);
          _bgCollectorRetryByPair[pair] = Math.min(60000, (_bgCollectorRetryByPair[pair] || 1000) * 2);
          _openBgWs(pair);
          revived++;
        }
      }
    }
  });
  if (revived > 0) {
    if (typeof showToast === 'function') {
      showToast('🔌 Reconnexion · ' + revived + ' WS Binance', 2000, 'info');
    }
  }
}
window._bgCollectorHealthCheck = _bgCollectorHealthCheck;
// v7.12 LIVRAISON 13 · Health check plus rapide (toutes les 5s)
// ★ (06/07, demande Rams) gardien des connexions : 5 s -> 1 s, aligne sur le
// battement du moteur (1 tick/s). Une coupure de flux est detectee et reparee
// dans la seconde. Descendre sous 1 s n'apporterait rien : le moteur lui-meme
// ne consomme les prix qu'une fois par seconde — et les PRIX, eux, arrivent
// deja en TEMPS REEL (chaque transaction Binance, des qu'elle a lieu).
// ★ 26/07 perf : 1 s -> 5 s. Ce gardien ne fait que verifier que les flux de
// prix sont vivants ; les prix eux-memes arrivent en TEMPS REEL par WebSocket,
// independamment de lui. A 1 s il se reveillait 86 400 fois par jour pour ne
// rien faire dans l'immense majorite des cas.
setInterval(_bgCollectorHealthCheck, 5000);

// v7.12 LIVRAISON 13 · REFRESH PRÉVENTIF toutes les 30 minutes
// Ferme et recrée TOUS les WS pour éviter la dégradation lente
// (certains routeurs ou pare-feu coupent les connexions long-duration)
setInterval(function() {
  if (!_isRealLike()) return;
  try {
    const wsCount = Object.keys(_bgCollectorWSMap || {}).length;
    if (wsCount === 0) return;
    // Fermer tous les WS proprement
    Object.keys(_bgCollectorWSMap).forEach(p => {
      try {
        _bgCollectorWSMap[p].onclose = null;
        _bgCollectorWSMap[p].close();
      } catch(e) {}
    });
    _bgCollectorWSMap = {};
    // Redémarrer tout de suite
    setTimeout(function() {
      try { _startBgCollector(); } catch(e) {}
    }, 500);
    if (typeof showToast === 'function') {
      showToast('🔄 Refresh préventif WS Binance', 1500, 'info');
    }
  } catch(e) {}
}, 30 * 60 * 1000);  // 30 minutes

// v7.12 LIVRAISON 10 · Reconnexion immédiate quand l'utilisateur revient sur l'app
// (Android gèle souvent les WS quand l'écran s'éteint)
document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === 'visible') {
    // Page revient visible : forcer un health check immédiat
    setTimeout(_bgCollectorHealthCheck, 500);
  }
});



// Démarrage différé pour laisser PAIRS s'initialiser ET loadState terminer
setTimeout(_startBgCollector, 3000);
// v7.12 LIVRAISON 12 · Re-tentative à 6s pour gérer le cas où loadState

setTimeout(function() {
  if (_isRealLike()) {
    try { _startBgCollector(); } catch(e) {}
  }
}, 6000);
// v7.12 LIVRAISON 12 · Re-tentative finale à 12s (sécurité)
setTimeout(function() {
  if (_isRealLike() && Object.keys(_bgCollectorWSMap || {}).length === 0) {
    try { _startBgCollector(); } catch(e) {}
  }
}, 12000);
window._startBgCollector = _startBgCollector;
window._stopBgCollector  = _stopBgCollector;

// ============================================================
// LMSR — per pair state
// ============================================================
function lmsrBuyYes(ps, delta) {
  const b=S.b, ey=Math.exp(ps.qYes/b), en=Math.exp(ps.qNo/b), ey2=Math.exp((ps.qYes+delta)/b);
  const cost=b*Math.log(ey2+en)-b*Math.log(ey+en);
  ps.qYes+=delta; return cost;
}
function lmsrBuyNo(ps, delta) {
  const b=S.b, ey=Math.exp(ps.qYes/b), en=Math.exp(ps.qNo/b), en2=Math.exp((ps.qNo+delta)/b);
  const cost=b*Math.log(ey+en2)-b*Math.log(ey+en);
  ps.qNo+=delta; return cost;
}

// old genCandles stub (kept for safety — not used)
function genCandles(n){ return genCandlesFor(67000,400,n); }

// v8.0 LIVRAISON 30 · FIX #1 · Seed pnlHistory supprimé
// L'ancien seed injectait 40 valeurs random ~490000 qui polluaient le calcul
// du Sharpe et du drawdown. Maintenant pnlHistory commence vide et se remplit
// avec les vraies valeurs au fur et à mesure des trades.
// Sharpe affichera '—' tant qu'il n'y a pas 15 valeurs réelles.
// loadState() restaure pnlHistory depuis le snapshot si disponible.

// ============================================================
// SPARKLINE CHART
// ============================================================
function drawSparkline() {
  const canvas = document.getElementById('sparkline');
  if(!canvas) return;
  const parent = canvas.parentElement;
  const dpr = window.devicePixelRatio || 1;
  const cW = parent?.offsetWidth || 360;
  const cH = 36;
  canvas.width  = cW * dpr;
  canvas.height = cH * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const W = cW, H = cH;
  const data = S.pnlHistory;
  if(data.length < 2) { ctx.clearRect(0,0,W,H); return; }

  const mn = Math.min(...data), mx = Math.max(...data), rng = mx-mn||1;
  const pts = data.map((v,i)=>({ x:(i/(data.length-1))*W, y:H-((v-mn)/rng)*(H-8)-4 }));

  const isUp = pts[pts.length-1].y <= pts[0].y;
  const lineColor = isUp ? '#00e87a' : '#ff3d6b';

  const grad = ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0, isUp ? 'rgba(0,232,122,.35)' : 'rgba(255,61,107,.32)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');

  // Smooth bezier fill
  ctx.beginPath(); ctx.moveTo(0,H);
  ctx.lineTo(pts[0].x, pts[0].y);
  for(let i=1;i<pts.length;i++){
    const cx=(pts[i-1].x+pts[i].x)/2;
    ctx.bezierCurveTo(cx,pts[i-1].y,cx,pts[i].y,pts[i].x,pts[i].y);
  }
  ctx.lineTo(W,H); ctx.closePath();
  ctx.fillStyle=grad; ctx.fill();

  // Smooth bezier line
  ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
  for(let i=1;i<pts.length;i++){
    const cx=(pts[i-1].x+pts[i].x)/2;
    ctx.bezierCurveTo(cx,pts[i-1].y,cx,pts[i].y,pts[i].x,pts[i].y);
  }
  ctx.strokeStyle=lineColor; ctx.lineWidth=2.5; ctx.stroke();

  // Last point dot
  const last = pts[pts.length-1];
  ctx.beginPath(); ctx.arc(last.x,last.y,2.5,0,Math.PI*2);
  ctx.fillStyle=lineColor; ctx.fill();
}

// ============================================================
// MOBILE MAIN CHART (Candles) — multi-pair
// ============================================================
function drawMobileChart() {
  // [GO MARCHÉ DIRECT · 19/12/2026] (S59) tous ses appels (entrée dans Marché, paire choisie, tic de la page) font vivre le graphe en direct (js/18g) ;
  // l'ancien graphe (les bougies des bots sous l'étiquette S.tf, figées entre deux clôtures) n'a plus de canvas dans la page
  if (typeof window._mdSync === 'function') { try { window._mdSync(); } catch (e) {} return; }
  const canvas = document.getElementById('mobileChart');
  if(!canvas) return;
  const W = canvas.parentElement?.offsetWidth || 360; const H = 210;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  const ps  = AP();
  const cfg = ACFG();
  const data = ps.candles;
  if(!data || data.length < 2) return;  // v6.8: guard — no crash on empty candles

  // v6.5 FIX: always sync mktPrice with live ps.price (was showing stale startPrice)
  const mktEl = document.getElementById('mktPrice');
  if(mktEl && ps.price > 0) {
    mktEl.textContent = pxTxt(S.activePair, ps.price);   // [GO CSS FINITIONS · 14/11/2026] (n° 86) 02 pxTxt
    mktEl.style.color = cfg.color;
  }

  if(!data.length) return;

  const mn=Math.min(...data.map(c=>c.l)), mx=Math.max(...data.map(c=>c.h));
  const rng=mx-mn||1;
  const pad={t:10,b:24,l:4,r:62};

  function yy(p){ return pad.t+((mx-p)/rng)*(H-pad.t-pad.b); }

  ctx.clearRect(0,0,W,H);

  // Grid lines
  [0,.25,.5,.75,1].forEach(f=>{
    const y=pad.t+f*(H-pad.t-pad.b);
    ctx.beginPath(); ctx.moveTo(pad.l,y); ctx.lineTo(W-pad.r,y);
    ctx.strokeStyle='rgba(255,255,255,.04)'; ctx.stroke();
    const priceVal = mx-(f*(mx-mn));
    const label = pxTxt(S.activePair, priceVal);
    ctx.fillStyle='rgba(136,153,187,.5)'; ctx.font='8px DM Mono';
    ctx.fillText(label, W-pad.r+4, y+3);
  });

  const cw=(W-pad.l-pad.r)/data.length;
  const bw=Math.max(2,cw*.65);

  data.forEach((c,i)=>{
    const x=pad.l+i*cw+cw/2;
    const up=c.c>=c.o;
    const col=up?'#00e87a':'#ff3d6b';
    ctx.beginPath(); ctx.moveTo(x,yy(c.h)); ctx.lineTo(x,yy(c.l));
    ctx.strokeStyle=col; ctx.lineWidth=1; ctx.stroke();
    const by=yy(Math.max(c.o,c.c)), bh=Math.max(1,yy(Math.min(c.o,c.c))-by);
    ctx.fillStyle=up?'rgba(0,232,122,.85)':'rgba(255,61,107,.85)';
    ctx.fillRect(x-bw/2,by,bw,bh);
  });

  // Current price line with pair accent color
  const curP = ps.price;
  const py=yy(curP);
  const hexColor = cfg.color;
  ctx.setLineDash([3,3]);
  ctx.beginPath(); ctx.moveTo(pad.l,py); ctx.lineTo(W-pad.r,py);
  ctx.strokeStyle=hexColor+'66'; ctx.lineWidth=1; ctx.stroke();
  ctx.setLineDash([]);

  // Price tag
  ctx.fillStyle=hexColor+'22';
  ctx.fillRect(W-pad.r+2,py-8,58,16);
  ctx.fillStyle=hexColor;
  ctx.font='bold 9px DM Mono';
  const priceTag = pxTxt(S.activePair, curP);
  ctx.fillText(priceTag, W-pad.r+5, py+3);

  // Label bottom
  ctx.fillStyle='rgba(136,153,187,.4)'; ctx.font='8px DM Mono';
  ctx.fillText(S.activePair+' · '+S.tf, pad.l+4, H-6);
}

// ============================================================
// RENDERERS
// ============================================================
function fmt$(n){ return '$'+Math.trunc(n).toLocaleString(); }   // [23/08] floor→trunc : floor(-0.11)=-1 faisait mentir de 1$ TOUT montant négatif affiché (le « ($-1) » du header pour -0,11$ réel)

// ── v7.2 · Format USD avec 2 décimales (locale fr-FR pour virgule décimale) ──
// Utilisé pour les balances wallet où la précision centime compte (trading, caisse,
// réserves) — ces comptes accumulent fréquemment des fractions après intérêts/taxes.
function fmt$2(n){
  if (typeof n === 'number' && Math.abs(n) < 0.005) n = 0;   // [23/08] tue le -$0.00 (zéro négatif) PARTOUT d'un coup

  return '$' + (n||0).toLocaleString('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
}

// [RESTAURÉ 05/08 · régression du 04/08] Date + heure compacte (JJ/MM HH:MM:SS) — utilisé par
// la modale (02), Derniers Trades (07) et l'onglet Trades (08). Exporté sur window pour être
// garanti visible depuis tous les fichiers quel que soit le scope d'ici.
function fmtDT(ts){
  if(!ts) return '—';
  const d = new Date(ts), p = n => String(n).padStart(2,'0');
  return p(d.getDate())+'/'+p(d.getMonth()+1)+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds());
}
window.fmtDT = fmtDT;

// ── v7.1 PHASE 1 · Affichage portefeuille en EUR + live rate fetch ──
function fmtEUR(n){
  return (Math.round((n||0)*100)/100).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' €';
}
function computePortfolioTotal(){
  // v7.5 · Formule mise à jour: (caisse + trading + réserve fiscale) × USD/EUR
  // [GO LEVIER 56 · 27/10/2026] FAUX depuis le levier en argent (go levier 18/10) : « le levier emprunté reste exclu » — l'argent emprunté est versé au trading
  // ou dans une mise, il est donc COMPTÉ ici (AA du 27/10 18:01 : « Portefeuille Total » 7 703,66 $, dont 6 282,96 $ empruntés et 1 006,47 $ de « réserve
// frais » — le cumul des frais déjà payés, registre n° 77 ; 414,23 $ à Rams). Valeur inchangée (règle de Rams du 27/10 : les mises du bot se
  // calculent sur son argent + l'emprunt) ; l'écran dit maintenant « dont X $ empruntés » (07 _heroDebtNote) et le P&L se mesure sur l'argent à Rams (_pnlBasis).
  // [23/08] canonique + fiscale : l'engagé des positions COMPTE (le hero affichait
  // trading seul dès qu'une position ouvrait — la faute du grand chiffre 86$ vs 111$)
  // [GO ALERTES 2 · 14/11/2026] (ETAT n° 77) SANS la « réserve frais » (S.fees.feeReserveAccount) : c'est le CUMUL des frais déjà payés (02 recordFees l'augmente
  // de chaque frais pris au trading, rien ne la débite jamais) — de l'argent parti, compté une seconde fois (AA du 27/10 : 1 006,47 $ sur 7 703,66 $). Lu par
  // l'accueil (« Portefeuille Total », détail Σ Total) seulement ; aucun lecteur dans la décision.
  const baseUSD = ((typeof _computePortfolio==='function') ? _computePortfolio() : ((S.cashAccount||0)+(S.tradingAccount||0))) + (S.fiscalReserveAccount || 0) + (S.antiNegTaxPart || 0);   // [23/08 · Rams] + provisions taxes
  S.portfolioTotal = baseUSD;  // v8 · USD (tout en $) — l'affichage € est géré séparément (ownFundsEUR)
  return S.portfolioTotal;
}

// ── v8 · Fonds Propres en € RÉEL injecté (figé, indépendant du taux courant) ──
// = euros réellement tapés lors des injections fiat EUR (somme des fiatAmount du journal)
//   + capital "legacy" (présent mais hors journal) figé UNE seule fois en € au taux du moment.
function ownFundsEUR(){
  const log = S.ownFundsLog || [];
  let eurInjected   = 0;   // vrais euros entrés lors des injections EUR
  let loggedEurUSDT = 0;   // leur contre-valeur USDT déjà comptée dans ownFundsInjected
  for (let i = 0; i < log.length; i++){
    const e = log[i];
    if (e && e.fiatType === 'EUR'){
      eurInjected   += (+e.fiatAmount || 0);
      loggedEurUSDT += (+e.amount     || 0);
    }
  }
  if (S._ownFundsLegacyEUR == null){
    const legacyUSDT = Math.max(0, (S.ownFundsInjected || 0) - loggedEurUSDT);
    S._ownFundsLegacyEUR = legacyUSDT * (S.usdEurRate || 0.92);
  }
  return (S._ownFundsLegacyEUR || 0) + eurInjected;
}
window.ownFundsEUR = ownFundsEUR;

// ── v7.2 PHASE 15 · Santé du solde trading vs dettes dues au fisc ──
// Spec utilisateur:
//   100-35% = vert stable (sain)
//   34-15%  = orange clignotant (attention)
//   14-1%   = rouge clignotant (critique)
//   0%      = rouge stable + "SEUIL À DÉCOUVERT ATTEINT"
// Ratio = tradingAccount / (taxes provisionnées + intérêts levier dus)
// Si dettes nulles ou négligeables → état "healthy" par défaut (on n'inquiète pas l'utilisateur
// quand il n'y a rien à devoir).
function computeTradingHealth() {
  const trading = S.tradingAccount || 0;
  // Dettes en attente de règlement:
  //   - provisions fiscales déjà calculées (S.fees.totalTaxProvision reflète le cumul des trades
  //     passés — mais déjà alloué à fiscalReserveAccount. Ici on utilise plutôt calcTaxProvision()
  //     qui donne les taxes DUES sur les positions encore ouvertes non clôturées).
  //   - intérêts levier à régler = leverageBorrowed × leverageBorrowRate (1 cycle futur)
  //     Approximation conservatrice: on prend les intérêts cumulés non encore transférés au fisc.
  //     leverageTotalFees est le cumul historique (déjà réglé). Donc la "dette courante" levier =

  let taxDue = 0;
  try {
    // [GO FISCAL · 07/10/2026] en Belgique, l'impôt de l'année EST au dépôt fiscal (registre 16, remis au dû à chaque fermeture) :
    // ce n'est pas une dette du trading. Le compter ici déclenchait l'appel de marge sur un simple écart de cours € entre deux
    // réajustements (ferme les positions des bots, levier à 0) — chemin qui ne s'ouvrait jamais avant (impôt toujours 0).
    if (S.taxConfig && S.taxConfig.region === 'BE') { /* taxDue reste 0 */ }
    else if(typeof calcTaxProvision === 'function') {
      const taxLive = calcTaxProvision();
      const taxAlreadyReserved = S.fiscalReserveAccount || 0;
      taxDue = Math.max(0, taxLive - taxAlreadyReserved);
    }
  } catch(e) {}
  const leverageInterestDue = (S.leverageBorrowed || 0) * (S.leverageBorrowRate || 0);
  const totalDue = taxDue + leverageInterestDue;

  // Pas de dette significative → état sain par défaut
  if(totalDue < 0.01) {
    return { state: 'healthy', ratio: 1, trading, totalDue, taxDue, leverageInterestDue,
             pct: 100, label: 'Aucune dette fisc./levier' };
  }

  // Ratio = capacité de couverture. >= 1 signifie "trading couvre 100%+"
  const ratio = trading / totalDue;
  const pct = Math.round(ratio * 100);

  if(trading <= 0 || ratio <= 0) {
    return { state: 'breached', ratio, trading, totalDue, taxDue, leverageInterestDue,
             pct: 0, label: 'SEUIL À DÉCOUVERT ATTEINT' };
  }
  if(pct >= 35) {
    return { state: 'healthy', ratio, trading, totalDue, taxDue, leverageInterestDue,
             pct: Math.min(999, pct), label: `Couvre ${pct}% des dettes` };
  }
  if(pct >= 15) {
    return { state: 'warn', ratio, trading, totalDue, taxDue, leverageInterestDue,
             pct, label: `Attention · ${pct}% dettes` };
  }
  // 1-14%
  return { state: 'critical', ratio, trading, totalDue, taxDue, leverageInterestDue,
           pct, label: `Critique · ${pct}% dettes` };
}

// ── v7.2 PHASE 16a · MARGIN-CALL automatique au seuil à découvert ──
// Spec: "0% → clôturer le ou les trades, témoins lumineux rouge stables"
// Déclenchée 1 seule fois par situation de découvert (flag S._marginCallFired) pour éviter
// les boucles. Se déverrouille quand le ratio remonte ≥ 15% (retour à zone warn ou mieux).
function triggerMarginCall(healthSnapshot) {
  if(S._marginCallFired) return { ok:true, action:'already_fired' };
  S._marginCallFired = true;

  const positionsClosed = [];
  const positionsCopy = [...(S.openPositions || [])];
  positionsCopy.forEach(pos => {
    try {
      if(typeof closePosition === 'function') {
        closePosition(pos.id, true);  // botClose=true (clôture automatique)
        positionsClosed.push(pos.id);
      }
    } catch(e) { console.warn('margin-call close:', e); }
  });

  // Transférer ce qui reste du trading vers fiscalReserveAccount (couvre au mieux les dettes)
  const remainingTrading = Math.max(0, S.tradingAccount || 0);
  const taxDue = healthSnapshot ? (healthSnapshot.taxDue || 0) : 0;
  const leverageDue = healthSnapshot ? (healthSnapshot.leverageInterestDue || 0) : 0;
  const totalToTransfer = Math.min(remainingTrading, taxDue + leverageDue);
  if(totalToTransfer > 0) {
    S.tradingAccount -= totalToTransfer;
    S.fiscalReserveAccount = (S.fiscalReserveAccount || 0) + totalToTransfer;
    if(!S.fiscalReserveLog) S.fiscalReserveLog = [];
    S.fiscalReserveLog.unshift({
      amount: totalToTransfer,
      source: 'margin_call',
      taxDue, leverageDue,
      ts: Date.now(),
      time: typeof nowStr==='function' ? nowStr() : ''
    });
    if(S.fiscalReserveLog.length > 200) S.fiscalReserveLog.pop();
  }

  // Désactiver levier pour éviter re-emprunt immédiat
  S.leverage = 0;
  S._autoLevBase = 0;
  // Note: _autoLevBorrowed et leverageBorrowed peuvent rester > 0 si positions n'ont pas
  // tout couvert — c'est une dette qui se réglera à la prochaine injection/restitution

  // Notification visuelle + log
  if(typeof showToast === 'function') {
    showToast(`🚨 MARGIN CALL · ${positionsClosed.length} position(s) fermée(s) · ${fmt$2(totalToTransfer)} transféré réserve fisc.`, 5000, 'critical');
  }
  if(S.chainLog) {
    S.chainLog.push({
      icon: '🚨',
      desc: `MARGIN CALL automatique · seuil à découvert · ${positionsClosed.length} positions fermées, ${fmt$2(totalToTransfer)} vers réserve fiscale · levier désactivé`,
      hash: typeof rndHash==='function' ? rndHash() : '',
      time: typeof nowStr==='function' ? nowStr() : ''
    });
  }

  return { ok:true, action:'fired', positionsClosed: positionsClosed.length, transferred: totalToTransfer };
}

// Déverrouillage automatique quand la situation se normalise
function clearMarginCallLockIfRecovered(healthSnapshot) {
  if(!S._marginCallFired) return;
  if(!healthSnapshot) return;
  // Re-permet un déclenchement futur si on est remonté au-dessus de la zone critique
  if(healthSnapshot.state === 'healthy' || healthSnapshot.state === 'warn') {
    S._marginCallFired = false;
  }
}
async function fetchUsdEurRate(){
  // API publique gratuite, sans clé. Si KO → on garde la dernière valeur connue.
  // v7.1 P9: remplit aussi S.fiatRates (multi-devises) d'un seul appel.
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-store' });
    if(!r || !r.ok) return;
    const j = await r.json();
    const rates = j && j.rates;
    if(!rates) return;
    // USD→EUR pour affichage portefeuille (Phase 1)
    const eur = rates.EUR;
    if(typeof eur === 'number' && eur > 0.5 && eur < 1.5) {
      S.usdEurRate = eur;
      S._usdEurLastFetch = Date.now();
      computePortfolioTotal();
    }
    // v7.1 P9: mise à jour des autres fiats pour le modal de conversion
    ['EUR','GBP','CHF','CAD','AUD','JPY','CNY'].forEach(c => {
      const v = rates[c];
      if(typeof v === 'number' && v > 0.001 && v < 10000) {
        if(!S.fiatRates) S.fiatRates = {};
        S.fiatRates[c] = v;
      }
    });
  } catch(e) { /* silencieux — fallback à la dernière valeur connue */ }
}

// [GO ALERTES 2 · 14/11/2026] (ETAT n° 81) une ligne de l'historique d'une paire est-elle une FERMETURE ? Pour l'AFFICHAGE des résultats : la fermeture d'une
// position (« position » : bot ou toi), d'urgence (« urgence ») ou de la voix tendance (« tendance », 02 closePosition). Les lecteurs de la DÉCISION (gardes,
// mises, refroidissements, espérance — 03, 06, 09e, 10e4, 10e6…) gardent « position » seul, exprès : ils ne passent pas par ici.
function _isCloseRow(t) { return !!t && (t.type === 'position' || t.type === 'urgence' || t.type === 'tendance'); }
window._isCloseRow = _isCloseRow;
// [GO AFFICHAGE 3 · 15/11/2026] (ETAT n° 64) ce qu'une fermeture a rapporté EN TOUT, pour les rapports : sa ligne (pnlUsdt, brut de frais) + les parts déjà fermées
// par paliers (champ « paliers » de la même ligne, 05 closePartial : g = brut, comme la ligne ; une part notée avant go affichage 3 n'a que son net, pris à défaut).
// Rend { usd, stake } (la mise totale : celle de la ligne + celle des parts). Affichage seul : les lecteurs de la décision lisent la ligne, pas ceci.
function _closeRowUsd(t) {
  let usd = Number(t && t.pnlUsdt) || 0, stake = Number(t && t.stakeUsdt) || 0;
  ((t && Array.isArray(t.paliers)) ? t.paliers : []).forEach(p => {
    if (!p) return;
    const g = Number(p.g), net = Number(p.pnlUsdt);
    usd += isFinite(g) ? g : (isFinite(net) ? net : 0);
    stake += Number(p.stake) || 0;
  });
  return { usd, stake };
}
window._closeRowUsd = _closeRowUsd;

// [GO ALERTES 2 · 14/11/2026] (ETAT n° 76) une injection n'est pas un gain : les bases du P&L jour / semaine / mois (09d1 _computePnlByPeriod, lues par
// l'accueil, le panneau « P&L par période » et les alertes P&L) montent du montant injecté. Avant : l'injection en devises ne déplaçait que le jour (la semaine
// et le mois la comptaient comme un gain) ; l'injection en USD ne déplaçait RIEN. Affichage seul : _startPortfolio (lu par le Rescue Bot) n'est pas touché ici.
function _injShiftPeriods(net) {
  const n = Number(net);
  if (!(n > 0) || !S.pnlPeriod || typeof S.pnlPeriod !== 'object') return;
  ['todayStartPortfolio', 'weekStartPortfolio', 'monthStartPortfolio'].forEach(k => { if (typeof S.pnlPeriod[k] === 'number' && isFinite(S.pnlPeriod[k])) S.pnlPeriod[k] += n; });
}
window._injShiftPeriods = _injShiftPeriods;

// ── v7.1 PHASE 9 · Conversion Fiat → USDT (fonds propres réels injectés) ──
// Spec utilisateur: "les sommes convertie de tout types de Fiat en USDT sont indexées
// avec le cours et frais réels du moment réel d'échange déduit directement de la somme
// qu'on veut injecter."
// Formule: usdtNet = (fiatAmount / rate_fiat_per_USD) × (1 − fee%)
// Les fonds injectés sont exonérés d'impôt → tracés dans S.ownFundsInjected/Log (Phase 8).
function previewFiatToUSDT(fiatType, fiatAmount){
  if(!fiatType || !fiatAmount || fiatAmount <= 0) {
    return { ok:false, reason:'invalid_amount' };
  }
  const rate = (S.fiatRates||{})[fiatType];
  if(typeof rate !== 'number' || rate <= 0) {
    return { ok:false, reason:'no_rate', fiatType };
  }
  // rate = 1 USD → X fiat (ex: 1 USD = 0.92 EUR)
  // Donc: 1 fiat = (1/rate) USD, et ~1 USD ≈ 1 USDT
  const grossUSDT = fiatAmount / rate;
  const feePct    = Math.max(0, Math.min(0.05, S.fiatConvFeePct || 0.002));
  const fee       = grossUSDT * feePct;
  const netUSDT   = Math.max(0, grossUSDT - fee);
  return { ok:true, fiatType, fiatAmount, rate, grossUSDT, fee, feePct, netUSDT };
}

function injectFundsFromFiat(fiatType, fiatAmount){
  const p = previewFiatToUSDT(fiatType, fiatAmount);
  if(!p.ok) {
    if(typeof showToast === 'function') {
      showToast(p.reason === 'no_rate'
        ? `⚠ Taux ${fiatType} indisponible — relancer fetchFiatRates`
        : '⚠ Montant invalide', 2800, 'critical');
    }
    return { ok:false, reason:p.reason };
  }
  if(p.netUSDT <= 0) {
    if(typeof showToast === 'function') showToast('⚠ Montant net nul après frais', 2800, 'critical');
    return { ok:false, reason:'net_zero' };
  }
  // Injection dans cashAccount (fonds propres → caisse, pas trading)
  S.cashAccount   = (S.cashAccount   || 0) + p.netUSDT;
  S.portfolio     = _computePortfolio();   // [23/08] canonique
  // Spec: ces sommes sont exonérées d'impôt → on trace dans ownFundsInjected
  S.ownFundsInjected = (S.ownFundsInjected || 0) + p.netUSDT;
  // ★ INJECTION NEUTRE POUR LE P&L (05/07/2026) · une injection n'est PAS un gain.
  // Les bases de session et du jour montent du meme montant, sinon le recalage au
  // boot suivant comptait l'injection comme un benefice de session (preuve backup :
  // cumul EV +32.50 = l'injection de 30 EUR, cumul RE +44.11 = les transferts).
  if (typeof S._startPortfolio === 'number' && S._startPortfolio > 0) S._startPortfolio += p.netUSDT;
  _injShiftPeriods(p.netUSDT);   // [GO ALERTES 2 · 14/11/2026] (ETAT n° 76) jour, semaine ET mois — avant : le jour seulement, la semaine et le mois la comptaient comme un gain
  if(!S.ownFundsLog) S.ownFundsLog = [];
  S.ownFundsLog.unshift({
    amount:    p.netUSDT,
    fiatType:  p.fiatType,
    fiatAmount:p.fiatAmount,
    rate:      p.rate,
    fee:       p.fee,
    feePct:    p.feePct,
    ts:        Date.now(),
    time:      (typeof nowStr === 'function' ? nowStr() : new Date().toISOString())
  });
  if(S.ownFundsLog.length > 200) S.ownFundsLog.pop();
  // Recalcul portfolioTotal (Phase 1) pour que le hero hero display refresh
  if(typeof computePortfolioTotal === 'function') computePortfolioTotal();
  if(typeof syncLeverageReserve === 'function') syncLeverageReserve();
  // Log chaîne
  if(S.chainLog) {
    S.chainLog.push({
      icon:'💶',
      desc:`Injection ${p.fiatAmount.toFixed(2)} ${p.fiatType} → ${p.netUSDT.toFixed(2)} USDT (taux ${p.rate.toFixed(4)}, frais ${(p.feePct*100).toFixed(2)}%)`,
      hash: typeof rndHash==='function' ? rndHash() : Math.random().toString(36).slice(2),
      time: typeof nowStr==='function' ? nowStr() : new Date().toISOString()
    });
  }
  if(typeof showToast === 'function') {
    showToast(`✅ +${p.netUSDT.toFixed(2)} USDT (de ${p.fiatAmount} ${p.fiatType}) · exonéré`, 3200, 'user');
  }
  return { ok:true, injected: p.netUSDT, preview: p };
}

// Modal léger injecté dynamiquement (pas besoin de toucher le HTML body)
function openFiatInjectModal(){
  let modal = document.getElementById('fiatInjectModal');
  if(!modal) {
    modal = document.createElement('div');
    modal.id = 'fiatInjectModal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
    modal.innerHTML = `
      <div style="background:#151922;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px;max-width:420px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.6);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div style="font-size:16px;font-weight:700;color:#fff;">💶 Injecter des fonds Fiat → USDT</div>
          <button onclick="closeFiatInjectModal()" style="background:none;border:none;color:#888;font-size:24px;cursor:pointer;line-height:1;">⊗</button>
        </div>
        <div style="font-size:11px;color:#888;margin-bottom:14px;line-height:1.45;">
          Conversion avec taux live + frais réels (${(( S.fiatConvFeePct||0.002 )*100).toFixed(2)}%). Les fonds injectés alimentent la caisse et sont <span style="color:var(--up);">exonérés d'impôt</span>.
        </div>
        <label style="display:block;font-size:10px;color:#aaa;margin-bottom:4px;">Devise Fiat</label>
        <select id="fiatInjSelect" style="width:100%;background:#0f1319;border:1px solid rgba(255,255,255,.1);color:#fff;padding:10px;border-radius:8px;margin-bottom:12px;font-size:14px;">
          <option value="EUR">EUR · Euro</option>
          <option value="USD">USD · Dollar US</option>
          <option value="GBP">GBP · Livre sterling</option>
          <option value="CHF">CHF · Franc suisse</option>
          <option value="CAD">CAD · Dollar canadien</option>
          <option value="AUD">AUD · Dollar australien</option>
          <option value="JPY">JPY · Yen japonais</option>
          <option value="CNY">CNY · Yuan chinois</option>
        </select>
        <label style="display:block;font-size:10px;color:#aaa;margin-bottom:4px;">Montant à convertir</label>
        <input id="fiatInjAmount" type="number" min="1" step="0.01" placeholder="Ex: 100" style="width:100%;background:#0f1319;border:1px solid rgba(255,255,255,.1);color:#fff;padding:10px;border-radius:8px;margin-bottom:12px;font-size:14px;box-sizing:border-box;" oninput="refreshFiatInjectPreview()">
        <div id="fiatInjPreview" style="background:rgba(0,232,122,.05);border:1px solid rgba(0,232,122,.15);border-radius:10px;padding:12px;margin-bottom:14px;font-size:12px;color:#ccc;min-height:40px;">
          Saisis un montant pour voir la conversion…
        </div>
        <div style="display:flex;gap:8px;">
          <button onclick="closeFiatInjectModal()" style="flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#ccc;padding:11px;border-radius:10px;cursor:pointer;font-size:13px;">Annuler</button>
          <button onclick="confirmFiatInject()" style="flex:1;background:linear-gradient(135deg,#00e87a,#00c866);border:none;color:#000;padding:11px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:700;">Injecter</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }
  modal.style.display = 'flex';
  // Rafraîchir taux live au passage (si pas fait depuis >2min)
  try {
    if(!S._usdEurLastFetch || (Date.now() - S._usdEurLastFetch) > 120000) fetchUsdEurRate();
  } catch(e) {}
  refreshFiatInjectPreview();
}
function closeFiatInjectModal(){
  const m = document.getElementById('fiatInjectModal');
  if(m) m.style.display = 'none';
}
function refreshFiatInjectPreview(){
  const sel = document.getElementById('fiatInjSelect');
  const amtEl = document.getElementById('fiatInjAmount');
  const prevEl = document.getElementById('fiatInjPreview');
  if(!sel || !amtEl || !prevEl) return;
  const fiatType = sel.value;
  const fiatAmount = parseFloat(amtEl.value) || 0;
  if(!fiatAmount) {
    prevEl.innerHTML = `<span style="color:#888;">Saisis un montant pour voir la conversion…</span>`;
    return;
  }
  // USD n'a pas de rate dans fiatRates (c'est la base) → traitement spécial
  let p;
  if(fiatType === 'USD') {
    const feePct = Math.max(0, Math.min(0.05, S.fiatConvFeePct || 0.002));
    const fee = fiatAmount * feePct;
    p = { ok:true, fiatType:'USD', fiatAmount, rate:1, grossUSDT:fiatAmount, fee, feePct, netUSDT:fiatAmount - fee };
  } else {
    p = previewFiatToUSDT(fiatType, fiatAmount);
  }
  if(!p.ok) {
    prevEl.innerHTML = `<span style="color:var(--down);">Taux ${fiatType} indisponible — lance fetchUsdEurRate().</span>`;
    return;
  }
  prevEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Taux live</span><span style="color:#fff;">1 USD = ${p.rate.toFixed(4)} ${p.fiatType}</span></div>
    <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Brut</span><span style="color:#fff;">${p.grossUSDT.toFixed(4)} USDT</span></div>
    <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Frais (${(p.feePct*100).toFixed(2)}%)</span><span style="color:var(--down);">−${p.fee.toFixed(4)} USDT</span></div>
    <div style="display:flex;justify-content:space-between;padding-top:6px;border-top:1px solid rgba(255,255,255,.1);font-weight:700;"><span>Net injecté</span><span style="color:var(--up);">+${p.netUSDT.toFixed(4)} USDT</span></div>`;
}
function confirmFiatInject(_devise, _montant, _ordre){
  // [GO TÉLÉCOMMANDE · 06/12/2026] _ordre (objet) : le SERVEUR exécute l'ordre signé de la tablette (19b « injecter ») — devise et montant
  // viennent de l'ordre ; sur la tablette ÉCRAN (19-cerveau), le geste part au serveur (19b injecter). Rend { ok } (avant : rien).
  const _parOrdre = !!(_ordre && typeof _ordre === 'object');
  let fiatType, fiatAmount;
  if(_parOrdre) { fiatType = String(_devise); fiatAmount = Number(_montant) || 0; }
  else {
    const sel = document.getElementById('fiatInjSelect');
    const amtEl = document.getElementById('fiatInjAmount');
    if(!sel || !amtEl) return;
    fiatType = sel.value;
    fiatAmount = parseFloat(amtEl.value) || 0;
  }
  if(fiatAmount <= 0) { showToast('⚠ Montant invalide', 2800, 'critical'); return { ok:false, reason:'montant' }; }
  // [GO RE BOTS · 11/12/2026] en RE, l'argent est celui du compte Bitvavo : rien ne s'injecte dans l'app (un virement vers Bitvavo apparaît ici tout seul, 19g comptes)
  if (S.tradingMode === 'real' && window._reBots && typeof window._reBots.reel === 'function' && window._reBots.reel()) {
    showToast('💶 En RE, ton argent est celui de ton compte Bitvavo : pour en ajouter, fais un virement vers Bitvavo — il apparaît ici tout seul', 6500, 'warn');
    return { ok:false, reason:'re_bitvavo' };
  }
  if(!_parOrdre) { try { const _o = window._auraOrdres; if(_o && _o.ecran() && _o.injecter(fiatType, fiatAmount)) return { ok:false, reason:'ordre' }; } catch(e) {} }
  let result;
  if(fiatType === 'USD') {
    // USD direct (rate=1) — pas dans S.fiatRates, on injecte manuellement via preview
    const feePct = Math.max(0, Math.min(0.05, S.fiatConvFeePct || 0.002));
    const fee = fiatAmount * feePct;
    const netUSDT = fiatAmount - fee;
    if(netUSDT <= 0) { showToast('⚠ Montant net nul', 2800, 'critical'); return { ok:false, reason:'net_zero' }; }
    S.cashAccount = (S.cashAccount||0) + netUSDT;
    S.portfolio = _computePortfolio();   // [23/08] canonique : engagé inclus
    S.ownFundsInjected = (S.ownFundsInjected||0) + netUSDT;
    _injShiftPeriods(netUSDT);   // [GO ALERTES 2 · 14/11/2026] (ETAT n° 76) avant : aucune base déplacée, l'injection en USD était un gain du jour, de la semaine et du mois
    if(!S.ownFundsLog) S.ownFundsLog = [];
    S.ownFundsLog.unshift({ amount:netUSDT, fiatType:'USD', fiatAmount, rate:1, fee, feePct, ts:Date.now(), time:nowStr() });
    if(S.ownFundsLog.length > 200) S.ownFundsLog.pop();
    if(typeof computePortfolioTotal === 'function') computePortfolioTotal();
    if(typeof syncLeverageReserve === 'function') syncLeverageReserve();
    S.chainLog.push({ icon:'💶', desc:`Injection ${fiatAmount.toFixed(2)} USD → ${netUSDT.toFixed(2)} USDT (frais ${(feePct*100).toFixed(2)}%)`, hash:rndHash(), time:nowStr() });
    showToast(`✅ +${netUSDT.toFixed(2)} USDT (de ${fiatAmount} USD) · exonéré`, 3200, 'user');
    result = { ok:true };
  } else {
    result = injectFundsFromFiat(fiatType, fiatAmount);
  }
  if(result && result.ok) {
    closeFiatInjectModal();
    // Rafraîchir le hero + carte wallet
    try { if(typeof renderHomePrices === 'function') renderHomePrices(); } catch(e){}
    try { if(typeof renderHome === 'function') renderHome(); } catch(e){}
  }
  return result;
}
function fmtPct(n){ return (n>=0?'+':'')+n.toFixed(2)+'%'; }
function nowStr(){ const d=new Date(); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0'); }
function rndHash(){ let h='0x'; for(let i=0;i<10;i++) h+='0123456789abcdef'[Math.floor(Math.random()*16)]; return h+'...'; }

// ============================================================
// OPEN POSITIONS — render
// ============================================================
// [GO LEVIER · 18/10/2026] (ETAT n° 29) LA mesure d'une position ouverte : ce que closePosition réaliserait au prix px — même formule, même ordre
// des calculs (% borné à [−100, +500], résultat sur l'EXPOSITION, perte bornée à la mise). pct = variation brute du prix (non bornée, affichée),
// usd = résultat réalisable, val = ce que la position rendrait au trading avant frais (mise + usd). Avant, chaque écran avait sa formule :
// le P&L latent (pos.pnlUsdt, lu par le garde-fou de tes consignes 09e, le Bunker, les cartes) était tantôt sur la MISE (10f, 07), tantôt sur
// l'exposition sans borne (02, 07, 08), et la « valeur » comptait l'argent emprunté. Sans levier (exposition = mise), mêmes nombres qu'avant.
function _posLatent(pos, px) {
  const stake = Number(pos && pos.stakeUsdt) || 0;
  const expo  = Number(pos && pos.totalExposure) || stake;
  const e = Number(pos && pos.entryPrice), p = Number(px);
  // un prix à 0 se mesure comme closePosition le réaliserait (−100 % en LONG) ; prix absent, négatif ou illisible : aucune mesure (valeur = la mise)
  if (!(e > 0) || !isFinite(p) || p < 0) return { pct: 0, usd: 0, val: stake, stake: stake, expo: expo };
  const pct = pos.side === 'long' ? ((p - e) / e) * 100 : ((e - p) / e) * 100;
  const usd = Math.max(-stake, expo * (Math.max(-100, Math.min(500, pct)) / 100));
  return { pct: pct, usd: usd, val: stake + usd, stake: stake, expo: expo };
}
window._posLatent = _posLatent;
// Les frais que recordFees prendrait si la position fermait maintenant à pct % : aller-retour sur l'EXPOSITION (entrée taker, sortie maker ou taker
// comme closePosition la choisit, glissement des deux côtés). Le funding, lui, est prélevé pendant la tenue (applyFundingFees, sur la mise).
function _posCloseFees(pos, pct) {
  const fc = S.feeConfig || {};
  const n  = Number(pos && pos.totalExposure) || Number(pos && pos.stakeUsdt) || 0;
  const rp = Math.max(-100, Math.min(500, Number(pct) || 0));
  const exitMaker = !!(pos && pos.auto && rp > 0.3);
  const tradingFee = n * (Number(fc.takerRate) || 0) + n * (exitMaker ? (Number(fc.makerRate) || 0) : (Number(fc.takerRate) || 0));
  const slipFee    = n * (Number(fc.slippage) || 0) * 2;
  return { tradingFee: tradingFee, slipFee: slipFee, total: tradingFee + slipFee };
}
window._posCloseFees = _posCloseFees;
// Écrit sur la position son P&L latent (pos.pnl %, pos.pnlUsdt, pos.currentVal) par _posLatent — un seul calcul pour tous les écrans et gardes.
function _posMark(pos, px) {
  const lt = _posLatent(pos, px);
  pos.pnl = lt.pct; pos.pnlUsdt = lt.usd; pos.currentVal = lt.val;
  return lt;
}
window._posMark = _posMark;

function renderPositions() {
  // Les positions s'affichent inline sous chaque carte d'action (renderInlinePosForPair)
  // Cette fonction met à jour uniquement le compteur global
  const countEl = document.getElementById('posCount');

  // Update unrealised PnL + USDT value for all positions — sur exposition totale
  // [GO LEVIER · 18/10/2026] par _posMark (02) : la valeur est mise + résultat réalisable (avant : exposition + résultat, l'emprunt compté)
  S.openPositions.forEach(pos => {
    const ps = S.pairStates[pos.pair];
    if(!ps) return;
    _posMark(pos, ps.price);
  });

  if(countEl) countEl.textContent = S.openPositions.length + ' POSITIONS';
}

// v7.12 LIVRAISON 16 · Limite stake adaptative universelle (sizing CONTINU)
// v8.0 PHASE 6a · Décimation supplémentaire si corrélation détectée
function _checkPaperRealStakeLimit(stakeUsdt, pair, side) {
  if (S.tradingMode !== 'paperReal') return stakeUsdt;
  // v8.0 LIVRAISON 39 · FIX BUG S.b inexistant - utiliser portfolio
  const totalCapital = (S.portfolio || S.tradingAccount || 0);
  if (totalCapital <= 0) return stakeUsdt;
  let maxPct = 5.0;
  if (pair && typeof _getPairAdaptiveProfile === 'function') {
    const profile = _getPairAdaptiveProfile(pair);
    maxPct = profile.stakePct;
  } else {
    const cfg = S.paperRealConfig || {};
    maxPct = cfg.maxStakePct || 5.0;
  }
  const maxStake = totalCapital * maxPct / 100;
  let finalStake = Math.min(stakeUsdt, maxStake);

  // v8.0 PHASE 6a · Si corrélation forte avec position ouverte → réduire la mise
  if (pair && side && typeof _checkCorrelationLimit === 'function') {
    const corrCheck = _checkCorrelationLimit(pair, side);
    if (corrCheck && corrCheck.decimate < 1.0) {
      finalStake *= corrCheck.decimate;
    }
  }

  // v8.0 PHASE 6b · Modulation par Sharpe (alloc dynamique selon performance historique)
  if (pair && typeof _getSharpeAllocMult === 'function') {
    const sharpeMult = _getSharpeAllocMult(pair);
    if (sharpeMult !== 1.0) {
      finalStake *= sharpeMult;
    }
  }

  return finalStake;
}
window._checkPaperRealStakeLimit = _checkPaperRealStakeLimit;

// [MANU · 05/10/2026] Les trois refus EV qui ouvraient openPosition (sens contre le régime, contexte perdant, pic de volatilité prévu) étaient
// MUETS : dans la fiche MAN, « SHORT » en régime haussier ne faisait rien, sans un mot (sonde du 05/10 : vraie app, backup du 04/10 21:04,
// régime bull → ETH et XRP SHORT jamais ouverts). Tous les appelants de openPosition sont des ouvertures MANUELLES (fiche MAN, LONG/SHORT,
// suggestion appliquée, inverser) et la règle est « les ouvertures manuelles de Rams ne sont jamais bloquées » : ces avis du système sont
// désormais DITS (toast + journal) et le trade s'ouvre. La fiche MAN les affiche avant le clic. Mêmes règles qu'avant, EV seulement.
function _manOpenWarnings(pair, side) {
  const w = [];
  if (S.tradingMode !== 'paperReal') return w;
  try {
    const regime = detectMarketRegime(); // [P0] source unique, en direct
    if (side === 'long'  && (regime === 'bear' || regime === 'volatile_bear')) w.push('contre le régime baissier');
    if (side === 'short' && (regime === 'bull' || regime === 'volatile_bull')) w.push('contre le régime haussier');
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  try {
    if (typeof _checkContextAllowance === 'function') {   // v8.0 PHASE 3 · 2.3 · contexte systématiquement perdant
      const ck = _checkContextAllowance(pair, side);
      if (ck && !ck.allow) w.push('contexte perdant' + (ck.signature ? ' (' + ck.signature + ')' : ''));
    }
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  try {
    const cfg5 = S.paperRealConfig || {};   // v8.0 PHASE 5 · 4.1 · pic de volatilité prévu
    if (cfg5.volatilityForecastEnabled && cfg5.volatilityForecastBlockSpike && typeof _forecastVolatility === 'function') {
      const fc = _forecastVolatility(pair);
      if (fc && fc.isSpike) w.push('pic de volatilité prévu');
    }
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  return w;
}
window._manOpenWarnings = _manOpenWarnings;

// [CONSIGNES · 06/10/2026] Tes consignes de la paire (perte max en % du compte trading, durée en min), réglées dans la fiche MAN ; à défaut
// celles que la fiche propose depuis toujours (2 % / 60 min, éditables). Une seule source pour toutes les ouvertures manuelles.
function _manConsigneOf(pair) {
  const c = (S._manConsignes && S._manConsignes[pair]) || {};
  return { maxLossPct: Number(c.maxLossPct) > 0 ? Number(c.maxLossPct) : 2.0, timeoutMin: Number(c.timeoutMin) > 0 ? Number(c.timeoutMin) : 60 };
}
window._manConsigneOf = _manConsigneOf;

// Renvoie la position ouverte, ou null (rien ouvert : la raison est toujours affichée).
// [CONSIGNES · 06/10/2026] Sonde du 06/10 (vraie app, backup du 06/10 19:46, MANU) : seule la fiche MAN (10e) équipait son trade de consignes ;
// « ✓ Appliquer » (02), le panneau par paire (03) et « ↓ Inverser » (07) ouvraient sans perte max ni durée — 95 min plus tard, aucun fermé par
// le garde-fou (09e) — avec un TP / SL d'une vieille règle fixe (+1,05 % / −0,70 %) au lieu de la règle des bots que la fiche affiche ; Inverser
// perdait en plus la mise (80 $ → 30 $), le TP / SL et les consignes. Désormais TOUTE ouverture manuelle passe ici et reçoit : tes consignes de
// la paire (ou opts), son heure d'ouverture, et un TP / SL du bon côté — opts.tpPct / opts.slPct (distances en %) sinon la règle des bots pour
// CE sens (07 _calcBotTpSl → 10h _manPlan). La fiche MAN (10e) les remplace ensuite par ses champs, comme avant. Rien ne change pour les bots
// (ils n'ouvrent jamais par openPosition).
function openPosition(pair, side, opts) {
  // [SERVEUR PHASE 2 · 05/12/2026] tablette ÉCRAN (19-cerveau) : rien ne s'ouvre sur la copie affichée ; la fiche MAN envoie son ouverture au serveur (10e → 19b « ouvrir »)
  try { const _o = window._auraOrdres; if (_o && _o.ecran()) { _o.refuse('ouverture'); return null; } } catch(e) {}
  const _o = (opts && typeof opts === 'object') ? opts : {};
  // [GO RE BOTS · 11/12/2026] en RE, aucune position sans achat réel sur Bitvavo (Rams 11/12 : « dans le RE je ne veux pas du virtuel »).
  // [GO MAN RÉEL · 12/12/2026] l'achat À LA MAIN en RE est un vrai ordre Bitvavo SIGNÉ de ta tablette : il part de ta fiche MAN (10e → 19e acheter →
  // serveur/reel.js) et la position naît à l'achat confirmé (19g). Rien ne s'ouvre donc par ICI en RE : tout autre chemin est refusé et dit.
  if (S.tradingMode === 'real' && window._reBots && typeof window._reBots.reel === 'function' && window._reBots.reel()) {
    showToast('💶 RE : aucune position virtuelle — ton achat à la main part de ta fiche MAN (↑ LONG) sur ta tablette : un vrai ordre Bitvavo signé', 6500, 'warn');
    return null;
  }
  // [GO TENDANCE RÉELLE · 12/11/2026] { voix: true, stakeUsdt, voixT0 } : ouverture de la voix tendance longue (15b, l'EV suit la poche de 15) — mise donnée
  // par 15b (règle de la porte POIDS : 1/n de la valeur de l'EV, jamais plus que le trading), SANS levier, sans TP / SL ni consignes (la voix
  // n'a ni stop, ni objectif, ni durée : seul le retournement la ferme), sans avis des bots ni toast par position. Le reste (1 position par
  // paire, mise ≤ trading, débit, historique, notification) comme toute ouverture.
  const _vx = _o.voix === true;
  const _warn = _vx ? [] : _manOpenWarnings(pair, side);   // [MANU · 05/10/2026] dits, plus jamais un refus muet

  const ps  = S.pairStates[pair];
  const cfg = PAIRS[pair];
  if(!ps) { showToast('⚠ ' + pair + ' : paire inconnue'); return null; }

  // Max 1 position par paire.
  // [GO ARGENT · 13/10/2026] une position déjà ouverte n'est plus fermée en silence AVANT les contrôles : la fermeture était faite, puis
  // l'ouverture pouvait être refusée (capital, levier) — position perdue, aucune nouvelle (ETAT n° 20) ; elle pouvait aussi être celle d'un bot.
  // Désormais l'ouverture est refusée et dit pourquoi : « ✕ Fermer » ou « ↓ Inverser » (07 manuInvert : ferme, vérifie, rouvre) restent là.
  const existing = S.openPositions.find(p => p.pair === pair);
  if(existing) {
    showToast('⚠ ' + pair + ' : une position ' + String(existing.side || '').toUpperCase() + (existing.auto === true ? ' du bot est déjà ouverte — ferme-la d\'abord (✕)' : ' est déjà ouverte — ferme-la (✕) ou inverse-la (↓) d\'abord'), 3500, 'warn');
    return null;
  }

  const id        = 'p'+Date.now().toString(36) + (_vx ? pair.split('/')[0].toLowerCase() : '');   // [GO TENDANCE RÉELLE · 12/11/2026] 11 ouvertures dans la même milliseconde : ids distincts
  const stakeUsdt = _vx ? Number(_o.stakeUsdt) : (ps.stake || 10);
  if (_vx && !(isFinite(stakeUsdt) && stakeUsdt > 0)) return null;
  const pairLev   = _vx ? 1 : (ps.pairLeverage || 1);   // [GO TENDANCE RÉELLE · 12/11/2026] la voix ne prend jamais de levier

  // Levier manuel : emprunter la part leveragée de la réserve
  const leverageBonus = stakeUsdt * (pairLev - 1);
  const levBorrowed   = leverageBonus > 0 ? borrowLeverage(leverageBonus, pair) : 0;
  const totalExposure = stakeUsdt + levBorrowed;
  // [GO N° 99 · 15/11/2026] (ETAT n° 99) le levier demandé (fiche MAN, « ✓ Appliquer », Inverser, panneau) n'est plus réduit EN SILENCE : borrowLeverage rend 0 à
  // l'index ×0 (P10), au plafond 10×, sous 10 $, ou moins que demandé — la position s'ouvrait en ×1 (ou ×1,5) avec pour seul mot un toast « info » masqué
  // et un journal « ×N ». L'argent est le même qu'avant (même emprunt) ; le levier RÉELLEMENT pris et la raison sont dits (plus bas, après l'ouverture).
  let _levWhy = null;   // après l'emprunt : rien ici ne doit lever (une exception laisserait l'emprunt sans position)
  try { _levWhy = (typeof _pairLevShortWhy === 'function') ? _pairLevShortWhy(leverageBonus, levBorrowed) : null; } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  const _levEff = _levWhy ? _levTxt(totalExposure / Math.max(1e-9, stakeUsdt), pairLev) : null;

  // ── Validation capital avant ouverture manuelle ──────────
  // [GO TENDANCE RÉELLE · 12/11/2026] la voix : exposition = mise ≤ trading (contrôlé plus bas) — le plafond « conviction » des bots ne la concerne pas
  // [GO N° 61 · 15/11/2026] (ETAT n° 61) ouverture à la main : 09j validateManualExposure (la phase 5 sans levier ne retranche plus deux fois les mises)
  const capCheck = _vx ? { ok: true, available: Infinity } : validateManualExposure(stakeUsdt, levBorrowed);
  if(!capCheck.ok && capCheck.available < stakeUsdt * 0.5) {
    showToast('⚠ Capital max atteint · ' + fmt$(Math.max(0,capCheck.available)) + ' libre', 2800, 'critical');
    if(levBorrowed > 0) repayLeverage(levBorrowed);
    return null;
  }

  // v7.2 Phase 14c-revised · Emprunt automatique JIT si levier ≥ 1 et trading insuffisant
  // S'applique en mode manuel, auto, et semi-auto (bot pré-remplit, user valide).
  let _jitBorrowedManual = 0;  // v7.12 · P7 · track JIT borrow for manual trade
  try {
    if(!_vx && (S.leverage || 0) >= 1 && stakeUsdt > (S.tradingAccount || 0)) {   // [GO TENDANCE RÉELLE · 12/11/2026] jamais d'emprunt pour la voix
      const r = ensureLeverageCoverForTrade(stakeUsdt, pair);
      if(!r.ok) {
        showToast('⚠ Trading insuffisant · levier ' + (r.reason==='leverage_off'?'désactivé':'réserve vide') + ' · '+fmt$2(r.shortfall)+' manquant', 3200, 'critical');
        if(levBorrowed > 0) repayLeverage(levBorrowed);
        return null;
      }
      if (r.borrowed > 0) _jitBorrowedManual = r.borrowed;
    }
  } catch(e) { console.warn('auto-leverage cover:', e); }
  // v7.12 · P7 · Consommer le pending
  if (!_vx && S._pendingPositionBorrow) {
    _jitBorrowedManual = Math.max(_jitBorrowedManual, S._pendingPositionBorrow);
    S._pendingPositionBorrow = 0;
  }
  // [GO LEVIER · 18/10/2026] (ETAT n° 25) la mise ne dépasse jamais ce que le trading tient VRAIMENT (emprunt « juste à temps » compris) : le débit
  // ci-dessous était borné à zéro — une mise de 124 $ avec 73 $ au trading (levier ×0 : le contrôle de capital laisse passer jusqu'au double du
  // disponible ; levier ×1+ : emprunt JIT plafonné) ouvrait 124 $ et créait les 51 $ manquants. Refus dit ; les emprunts de cette ouverture sont rendus.
  if (stakeUsdt > (S.tradingAccount || 0) + 1e-9) {
    if (_jitBorrowedManual > 0) _repayCashDebt(_jitBorrowedManual);
    if (levBorrowed > 0) repayLeverage(levBorrowed);
    showToast('⚠ ' + pair + ' : mise ' + fmt$2(stakeUsdt) + ' > trading ' + fmt$2(S.tradingAccount || 0) + ((S.leverage || 0) >= 1 ? ' (emprunt du levier insuffisant)' : ' (levier ×0)') + ' · rien ouvert', 3500, 'critical');
    return null;
  }

  // Déduire la mise propre du compte trading
  // [GO NETTOYAGE · 19/10/2026] (ETAT n° 58) S.portfolio n'est plus écrit ICI, entre le débit de la mise et l'ajout de la position (la mise n'était comptée
  // nulle part : portefeuille trop bas d'une mise jusqu'au calcul suivant) — il l'est juste après l'ajout, plus bas.
  S.tradingAccount = Math.max(0, S.tradingAccount - stakeUsdt);
  syncLeverageReserve();

  const amount  = (totalExposure / Math.max(0.0001, ps.price)).toFixed(cfg.dec>=4?4:6);
  const priceTag= pxTxt(pair, ps.price);   // [GO AFFICHAGE 3 · 15/11/2026] (n° 86b) le texte du prix de l'écran (pxTxt) — avant : l'entier tronqué sous dec 4 (DOT « @$0 »)

  // [CONSIGNES · 06/10/2026] niveaux du bon côté pour le sens ouvert, consignes de la paire
  const _d = side === 'long' ? 1 : -1, _px = Number(ps.price);
  const _okPct = (v) => isFinite(v) && v > 0 && v < 100;
  let _tp = (_okPct(Number(_o.tpPct)) && _px > 0) ? _px * (1 + _d * Number(_o.tpPct) / 100) : null;
  let _sl = (_okPct(Number(_o.slPct)) && _px > 0) ? _px * (1 - _d * Number(_o.slPct) / 100) : null;
  if (!_vx && (_tp === null || _sl === null)) {   // [GO TENDANCE RÉELLE · 12/11/2026] la voix : ni TP ni SL
    let _b = null; try { _b = (typeof _calcBotTpSl === 'function') ? _calcBotTpSl(pair, side) : null; } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
    if (_tp === null && _b && _b.tp > 0) _tp = _b.tp;
    if (_sl === null && _b && _b.sl > 0) _sl = _b.sl;
  }
  const _cons = _manConsigneOf(pair);

  S.openPositions.push({
    id, pair, side,
    entryPrice:   ps.price, openedAt:Date.now(),
    amount:       parseFloat(amount),
    stakeUsdt,
    levBorrowed: (levBorrowed || 0) + _jitBorrowedManual,  // v7.12 · P7 · inclure JIT
    _levCash:    _jitBorrowedManual,                        // [GO LEVIER · 18/10/2026] part versée en ARGENT au trading (JIT) : rendue sur le trading à la fermeture
    totalExposure,
    entryTime:    nowStr(),
    entryTs:      Date.now(),
    _fxIn:        ((Number(S._usdEurLastFetch) > 0 && Number(S.usdEurRate) > 0) ? Number(S.usdEurRate) : null),   // [GO FISCAL · 07/10/2026] cours USD→EUR reçu, à l'achat (16)
    pnl:          0, pnlUsdt: 0,
    currentVal:   stakeUsdt,   // [GO LEVIER · 18/10/2026] ce que la position rendrait au trading (02 _posMark) — avant : l'exposition, l'emprunt compté
    auto:         false,
    tp:           _tp,
    sl:           _sl,
    _manOpenedAt:   Date.now(),                                                           // [CONSIGNES · 06/10/2026] lu par 09e
    _manMaxLossPct: Number(_o.maxLossPct) > 0 ? Number(_o.maxLossPct) : _cons.maxLossPct,
    _manTimeoutMin: Number(_o.timeoutMin) > 0 ? Number(_o.timeoutMin) : _cons.timeoutMin,
    conviction:   lmsrP(ps),
    _peakPnl:     0,
    _openReason:  `Ouverture manuelle · LMSR ${(lmsrP(ps)*100).toFixed(0)}%`,
    _openAgents:  [...S.agents].filter(a => !a.isBot && !a.isMeta && Math.abs(a.score||0) > 0.1)
                    .sort((a,b) => Math.abs(b.score||0)*b.fitness - Math.abs(a.score||0)*a.fitness)
                    .slice(0,5)
                    .map(a => ({ emoji:a.emoji, name:a.name.split(' ')[0].split('·')[0].trim(), score:a.score||0 }))
  });
  if (_vx) {   // [GO TENDANCE RÉELLE · 12/11/2026] marque de la voix (lue par closePosition, les sorties automatiques, l'écran, le fiscal) ; consignes MAN effacées
    const _vp = S.openPositions[S.openPositions.length - 1];
    _vp._voix = 'tendance'; _vp._voixT0 = Number(_o.voixT0) || null;
    _vp._manMaxLossPct = null; _vp._manTimeoutMin = null; _vp._openAgents = [];
    _vp._openReason = 'Voix tendance longue · ' + String(side).toUpperCase() + ' tenu jusqu\'au retournement';
  }
  S.portfolio = _computePortfolio();   // [23/08] canonique · [GO NETTOYAGE · 19/10/2026] (n° 58) après l'ajout de la position : sa mise y est comptée
  if (typeof _updateCloseAllBadge === 'function') _updateCloseAllBadge();

  ps.trades.push({
    side:          side === 'long' ? 'buy' : 'sell',
    type:          'open',
    amount:        String(amount),
    price:         ps.price,
    pnl:           0,
    stakeUsdt,
    levBorrowed,
    totalExposure,
    pnlUsdt:       null,
    ts:            Date.now(),
    time:          nowStr()
  });
  if(ps.trades.length > 100) ps.trades.splice(0, ps.trades.length - 100);

  const levStr = levBorrowed > 0 ? ` (×${_levWhy ? _levEff : pairLev} lev → $${totalExposure})` : '';   // [GO N° 99] le levier pris, pas le demandé
  S.chainLog.push({
    icon: side==='long'?'🟢':'🔴',
    desc: `Position ${side.toUpperCase()} ${pair} | $${stakeUsdt}${levStr} @${priceTag}`,
    hash: rndHash(), time: nowStr()
  });
  if(!existing && !_vx) showToast('📈 '+side.toUpperCase()+' '+pair+' — $'+totalExposure+' USDT'+levStr);   // [GO TENDANCE RÉELLE · 12/11/2026] la voix dit ses ouvertures en un seul toast (15b)
  // v19 · #38 Notification trade ouvert
  try { if(typeof notifTradeOpen === 'function') notifTradeOpen(pair, side, totalExposure); } catch(e) {}
  if (_levWhy) {   // [GO N° 99 · 15/11/2026] (ETAT n° 99) levier réduit : dit (avertissement, visible même sans le mode verbeux) et journalisé
    try {
      S.chainLog.push({ icon: '⚠', desc: `Levier ${pair} ${side.toUpperCase()} : ×${pairLev} demandé, ×${_levEff} pris (exposition $${totalExposure}) · ${_levWhy}`, hash: rndHash(), time: nowStr() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      showToast('⚠ ' + pair + ' ' + side.toUpperCase() + ' ouvert en ×' + _levEff + ' au lieu de ×' + pairLev + ' · ' + _levWhy, 4500, 'warn');
    } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  }
  // [MANU · 05/10/2026] l'avis du système est dit, le trade est le tien
  if (_warn.length) {
    try {
      S.chainLog.push({ icon: '\u26A0', desc: `Ouverture manuelle ${pair} ${side.toUpperCase()} · ${_warn.join(' · ')} · ouverte à ta demande`, hash: rndHash(), time: nowStr() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      showToast('\u26A0 ' + pair + ' ' + side.toUpperCase() + ' ouvert ' + _warn.join(' · '), 3500, 'warn');
    } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  }
  // [MODES SÉPARÉS · 10/10/2026] rendus immédiats pour le mode affiché seulement (voir closePosition, plus bas) : une ouverture faite derrière l'écran
  // (04 executePending dans son mode, bot du multiplexeur) ne peint plus ses positions sur l'écran d'un autre mode.
  if (!((typeof _modeBehind === 'function') && _modeBehind())) {
    updatePairBtnStates();
    renderPositions();
    if(S.currentPage===4) renderChain();
  }
  return S.openPositions.find(p => p.id === id) || null;
}

// botClose=true means called from bot — MUST NOT close manual positions
// [GO ARGENT · 13/10/2026] opts.urgence (06 urgenceCloseAll : bouton Urgence, Bunker) : l'argent, l'historique, les frais et l'impôt comme toute
// fermeture, mais AUCUN juge ni aucune porte — ni agents, ni bots, ni anti-revenge, ni stats / pauses / cooldown EV, ni kill switch RE, ni série de
// pertes / blacklist, ni heatmap, ni attribution : une fermeture d'urgence n'est la décision de personne (même règle que la sortie de page, ETAT
// n° 8). Avant « go argent », l'urgence ne passait par rien de tout cela non plus : la décision d'ouvrir reste celle d'avant après une urgence.
function closePosition(id, botClose = false) {
  // [SERVEUR PHASE 2 · 05/12/2026] tablette ÉCRAN (19-cerveau) : la copie affichée ne ferme rien. Ton ✕ ({ main: true }) part au serveur en ordre SIGNÉ
  // (19b « fermer » : le serveur appelle closePosition(id, botClose, { main: true }), ce même geste) ; toute autre fermeture est refusée ici.
  try { const _o = window._auraOrdres; if (_o && _o.ecran()) { if (arguments[2] && arguments[2].main === true) _o.fermer(id, botClose === true); else _o.refuse('fermeture'); return; } } catch(e) {}
  // [GO NETTOYAGE · 19/10/2026] (ETAT n° 55) 3e argument { partiel: true } : la part fermée d'une sortie par paliers (05 closePartial, découpée en une
  // position à part) passe par ICI — frais sur l'exposition et réserve anti-négatif (recordFees), impôt au registre légal (16) —, mais comme une urgence
  // pour tout ce qui nourrit la décision (statistiques, juges, apprentissage, journal des frais lu par la décision) et SANS ligne d'historique (voir plus
  // bas) : la sortie par paliers n'y touchait pas avant, elle n'y touche toujours pas. Avant : 05 créditait le trading lui-même (frais sur la mise, sans
  // slippage, ni réserve, ni impôt).
  const _part = !!(arguments[2] && arguments[2].partiel);
  let _urg = !!(arguments[2] && arguments[2].urgence) || _part;   // [GO ARGENT · 13/10/2026] 3e argument { urgence: true } (06), voir ci-dessus
  // [GO ALERTES · 15/10/2026] 3e argument { sortie: { k: 'tp' | 'sl', why } } : posé par les sorties « objectif » ou « stop » (07 TP / SL / trailing /
  // garde-fou −90 %, 05 trailing, 09e perte max de tes consignes, 10f niveaux ATR, gain et stop appris, stop sur coupure, perte max) — lu SEULEMENT par
  // les notifications (« 🎯 TP / SL atteint ») et le message Telegram du trade. Aucune règle d'argent ni de décision ne le lit.
  const _sortie = (arguments[2] && arguments[2].sortie && (arguments[2].sortie.k === 'tp' || arguments[2].sortie.k === 'sl'))
    ? { k: arguments[2].sortie.k, why: String(arguments[2].sortie.why || '') } : null;
  // ★ REGLES REEL v2 (Rams 05/07) · les fermetures de PROTECTION (stop-loss,
  // TP, perte excessive) sont PERMISES en Reel, en MANU comme en AUTO :
  // "le bot surveille et stoppe si necessaire, meme si je l'ai oublie".
  // v7.12 · PACK RÉSILIENCE · sauvegarde avant fermeture
  try { if (typeof _p5PreActionSave === 'function') _p5PreActionSave('close'); } catch(e) {}

  const pos = S.openPositions.find(p=>p.id===id);
  if(!pos) {
    console.error('[closePosition] Position non trouvée pour id=' + id);
    if (typeof showToast === 'function') showToast('❌ Position introuvable: ' + id, 4000, 'critical');
    return;
  }

  // [GO RE BOTS · 11/12/2026] en RE, une position est tenue sur BITVAVO : toute fermeture (bots, protections, ton ✕) devient une VENTE demandée à
  // l'exécuteur (19g vendre) et s'arrête ici ; la position n'est close — argent, historique, impôt, juges, plus bas — qu'une fois vendue, par 19g finir,
  // au résultat RÉEL de la vente (pos._forcedExitPx = entrée × reçu / payé). Aucun virtuel dans le RE (Rams 11/12).
  if (S.tradingMode === 'real' && window._reBots && typeof window._reBots.vendre === 'function' && window._reBots.vendre(pos, botClose, arguments[2])) return;

  // [GO TENDANCE RÉELLE · 12/11/2026] une position de la voix tendance longue (15b) n'est fermée QUE par : la voix ({ voix }, retournement / liquidation),
  // l'Urgence et le Bunker ({ urgence }), la règle de Rams « jamais sous zéro » ({ solvabilite }) et TON geste (✕, fiche, « tout fermer » :
  // { main }). Aucune sortie automatique des bots (perte max, trailing, TP / SL appris, anti-zombie, consignes, rescue, plein régime…) : la voix
  // n'a ni stop, ni objectif, ni durée. Refus muet ici (filet) : chaque sortie automatique saute déjà ces positions avant d'écrire quoi que ce soit.
  // Sa fermeture se fait sans juge (comme l'urgence) : ni agents, ni bots, ni seuil appris, ni statistiques de la décision ne la notent.
  const _a3 = arguments[2] || {};
  const _vxPos = pos._voix === 'tendance';
  if (_vxPos && !(_a3.voix === true || _a3.urgence === true || _a3.solvabilite === true || _a3.main === true)) return;
  if (_vxPos) _urg = true;

  // ABSOLUTE RULE: bot cannot close a manual position
  if(botClose && pos.auto !== true) return;

  const ps  = S.pairStates[pos.pair];
  const cfg = PAIRS[pos.pair];
  // [STOP CÔTÉ EXCHANGE SIMULÉ · 26/09/2026] prix de sortie IMPOSÉ, posé par 10f uniquement quand une coupure a fait traverser
  // le stop : l'exchange aurait exécuté AU stop, pas au prix de retour (décision Rams 26/09 : « oui aux deux »). Consommé une fois.
  const _forced = (isFinite(pos._forcedExitPx) && pos._forcedExitPx > 0) ? pos._forcedExitPx : null;
  if (_forced !== null) delete pos._forcedExitPx;
  const cur = _forced !== null ? _forced : (ps ? ps.price : pos.entryPrice);

  // ═══ v7.12 · QUANTFURY B · Règle "liquidation nette" ═══
  // - Clamp : une perte ne peut JAMAIS dépasser -100% (impossible de devoir plus que la marge)
  // - Cap haut : +500% max (protège contre bugs de prix irréalistes)
  // - Coté USD : la perte USD est limitée au stake propre (pas de dette résiduelle)
  const rawPct = pos.side === 'long'
    ? ((cur - pos.entryPrice) / pos.entryPrice) * 100
    : ((pos.entryPrice - cur) / pos.entryPrice) * 100;
  const realisedPct = Math.max(-100, Math.min(500, rawPct));
  if (rawPct < -100 || rawPct > 500) {
    console.warn('[closePosition] pct clamped (Quantfury B):', pos.pair, pos.side, 'raw:', rawPct.toFixed(1), '→', realisedPct.toFixed(1));
  }

  // PnL calculé sur l'exposition totale (stake propre + levier emprunté)
  const totalExp    = pos.totalExposure || pos.stakeUsdt;
  const rawUsd = totalExp * (realisedPct / 100);
  // Quantfury B · La perte USD ne peut JAMAIS dépasser le stake propre engagé
  // (si levier, le système "liquide" la position à -100% de la marge, pas plus)
  const realisedUsd = Math.max(-pos.stakeUsdt, rawUsd);

  // ANTI-REVENGE : à chaque fermeture, on signale le résultat au système qui décide
  // de bloquer le bot après une grosse perte ou une série de pertes (cooldown).
  // Branché ici pour que la protection s'active réellement (avant, jamais appelée).
  // [ÉCOLE VIVANTE · 10/10/2026, matin] l'anti-revenge était UN SEUL état pour les trois modes : armé, il refusait 15 min toute ouverture des bots en EV et en
  // RE (09c). Une fermeture de l'AA derrière un autre écran ne lui était donc plus signalée (une perte d'école de 1 % l'aurait armé contre l'EV : relecture
  // adverse, 2 déclenchements en 6 h) — mais l'AA À L'ÉCRAN l'armait toujours contre l'EV.
  // [MODES SÉPARÉS · 10/10/2026] L'anti-revenge tient maintenant UN ÉTAT PAR MODE (06) : chaque fermeture le signale au sien, que le mode soit à l'écran ou
  // derrière — une perte de l'école n'arrête plus que l'école (sonde du 10/10, AA à l'écran : sa perte de 2,7 % refusait 15 min toute ouverture en EV et en RE).
  // L'exception du matin (pas de signal pour l'AA derrière l'écran) n'a donc plus lieu d'être : derrière ou à l'écran, un mode suit la même règle.
  // Les effets d'ÉCRAN, eux (alertes, badges, jalons, rendus — plus bas), ne partent que pour le mode affiché : _behind est vrai pour TOUT mode traité derrière
  // l'écran (avant : seulement l'AA).
  const _behind = ((typeof _modeBehind === 'function') && _modeBehind()) || ((typeof _schoolBehind === 'function') && _schoolBehind());
  if (!_urg && typeof checkAntiRevenge === 'function') {
    try { checkAntiRevenge(realisedUsd, realisedPct, pos.pair); } catch(e) {}
  }

  // v7.12 LIVRAISON 8 · STATS + RÈGLES en mode Réel
  if (!_urg && S.tradingMode === 'paperReal' && pos.auto === true) {
    if (!S.paperRealStats) S.paperRealStats = {};
    if (!S.paperRealStats[pos.pair]) {
      S.paperRealStats[pos.pair] = { wins:0, losses:0, pnlNet:0, trades:0, lastTrades:[], lastUpdate:0 };
    }
    const st = S.paperRealStats[pos.pair];
    st.trades += 1;
    st.pnlNet += realisedUsd;
    // v8.0 LIVRAISON 27 FIX · critère unifié > 0 (trade neutre = pas un win)
    if (realisedPct > 0) st.wins += 1; else st.losses += 1;
    st.lastTrades.push(realisedPct > 0 ? 1 : -1);
    if (st.lastTrades.length > 10) st.lastTrades.shift();
    st.lastUpdate = Date.now();

    // Règle : enregistrer dernière fermeture pour cooldown 30min (uniquement si perte)
    if (realisedPct < 0) {
      if (!S.paperRealLastClose) S.paperRealLastClose = {};
      S.paperRealLastClose[pos.pair] = Date.now();
    }

    // Règle : pertes consécutives globales (toutes paires) - ADAPTATIF (Phase 1.1)
    const cfg = S.paperRealConfig || {};
    let maxConsec;
    if (typeof _getAdaptiveConsecLossThreshold === 'function') {
      maxConsec = _getAdaptiveConsecLossThreshold();
    } else {
      maxConsec = cfg.maxConsecLosses || 3;
    }
    const globalPauseMs = cfg.globalPauseMs || 2 * 60 * 60 * 1000;
    if (realisedPct < 0) {
      S.paperRealConsecLosses = (S.paperRealConsecLosses || 0) + 1;
      if (S.paperRealConsecLosses >= maxConsec) {
        S.paperRealGlobalPauseUntil = Date.now() + globalPauseMs;
        const hours = Math.round(globalPauseMs / 3600000);
        try { showToast('🛑 Réel · ' + maxConsec + ' pertes · pause globale ' + hours + 'h', 6000, 'critical'); } catch(e) {}
        try { _updateRealModeBanner(); } catch(e) {}
      }
    } else {
      // Reset au moindre trade gagnant
      S.paperRealConsecLosses = 0;
    }

    // v8.0 PHASE 2 · Enrichir le contexte mémorisé avec le résultat du trade
    if (pos._contextId && typeof _enrichTradeContextOnClose === 'function') {
      try {
        const holdMs = (pos.openedAt) ? (Date.now() - pos.openedAt) : 0;
        _enrichTradeContextOnClose(pos._contextId, realisedPct, realisedUsd, holdMs, pos._path, pos._ruleExit);   // [MÉMOIRE DES CHEMINS · 22/09/2026] · [VÉRITÉ DES RÈGLES · 23/09/2026]
      } catch(e) {}
    }

    // v8.0 PHASE 4a · A/B testing : enregistrer le résultat dans l'arm correspondant
    if (pos._abArm && typeof _abRecordResult === 'function') {
      try {
        _abRecordResult(pos._abArm, realisedPct, realisedUsd);
      } catch(e) {}
    }
  }

  // v7.12 LIVRAISON 6 · STATS PAR PAIRE en mode real (avant kill switch)
  if (!_urg && S.tradingMode === 'real' && pos.auto === true) {
    if (!S.realStatsByPair) S.realStatsByPair = {};
    if (!S.realStatsByPair[pos.pair]) {
      S.realStatsByPair[pos.pair] = { wins:0, losses:0, pnlNet:0, trades:0, lastTrades:[], lastUpdate:0 };
    }
    const st = S.realStatsByPair[pos.pair];
    st.trades += 1;
    st.pnlNet += realisedUsd;
    // v8.0 LIVRAISON 27 FIX · critère unifié > 0 (trade neutre = pas un win)
    if (realisedPct > 0) st.wins += 1; else st.losses += 1;
    st.lastTrades.push(realisedPct > 0 ? 1 : -1);
    if (st.lastTrades.length > 10) st.lastTrades.shift();
    st.lastUpdate = Date.now();

    // v7.12 LIVRAISON 6 · AUTO-PAUSE sous-performance
    // Si 10 derniers trades dispos ET WR < 30% → pause auto cette paire
    if (st.lastTrades.length >= 10) {
      const recentWins = st.lastTrades.filter(v => v > 0).length;
      const recentWR = recentWins / 10;
      if (recentWR < 0.30) {
        if (!S.realKillSwitch) S.realKillSwitch = {};
        const ks = S.realKillSwitch[pos.pair] || { paused:false, lossStreak:0, reason:'' };
        if (!ks.paused) {
          ks.paused = true;
          ks.reason = 'WR<30% sur 10 derniers (' + recentWins + 'W)';
          S.realKillSwitch[pos.pair] = ks;
          try { showToast('🛑 Auto-pause · ' + pos.pair + ' · WR ' + (recentWR*100).toFixed(0) + '%', 5500, 'critical'); } catch(e) {}
          try { _updateRealModeBanner(); } catch(e) {}
        }
      }
    }
  }

  // v7.12 LIVRAISON 4 · KILL SWITCH en mode real
  // Si 3 pertes consécutives sur une paire (trades AUTO uniquement) → pause auto cette paire
  if (!_urg && S.tradingMode === 'real' && pos.auto === true) {
    if (!S.realKillSwitch) S.realKillSwitch = {};
    if (!S.realKillSwitch[pos.pair]) S.realKillSwitch[pos.pair] = { paused:false, lossStreak:0, reason:'' };
    const ks = S.realKillSwitch[pos.pair];
    if (realisedPct < 0) {
      ks.lossStreak = (ks.lossStreak || 0) + 1;
      if (ks.lossStreak >= 3 && !ks.paused) {
        ks.paused = true;
        ks.reason = '3 pertes consécutives';
        try { showToast('🛑 Kill switch · ' + pos.pair + ' en pause auto (3 pertes)', 5500, 'critical'); } catch(e) {}
        try { _updateRealModeBanner(); } catch(e) {}
      }
    } else {
      ks.lossStreak = 0;   // reset au moindre trade gagnant
    }
  }

  if(ps) {
    // ── Enregistrer dans l'historique des trades de la paire ──
    // [GO ARGENT · 13/10/2026] urgence : la ligne est écrite (le compte garde sa trace) mais avec le type « urgence » — tous les lecteurs de l'historique
    // qui nourrissent la décision ne lisent que « position » (10e4 refroidissement après perte, 06 pertes consécutives, 10e6 espérance nette, 09e…) :
    // ils voient ce qu'ils voyaient avant, quand l'urgence ne laissait aucune ligne (revue du 13/10, 2e passage). Les compteurs de la paire non plus.
    const amount = pos.amount || (pos.stakeUsdt / Math.max(0.0001, pos.entryPrice)).toFixed(cfg.dec>=4?4:6);
    // [GO NETTOYAGE · 19/10/2026] (n° 55) la part fermée d'une sortie par paliers n'écrit AUCUNE ligne ici : l'historique est coupé à 40 lignes par paire
    // (09b2) et les lecteurs de la décision (10e6 espérance nette, 10e4, 06…) y comptent leurs clôtures — des lignes en plus les privaient des plus anciennes
    // (relecture du 19/10 : 10 clôtures lues au lieu de 20, veto de la porte des frais en RE). Son résultat va sur la ligne de la fermeture finale (« paliers »).
    if (!_part) ps.trades.push({
      side:      pos.side === 'long' ? 'buy' : 'sell',
      type:      _vxPos ? 'tendance' : (_urg ? 'urgence' : 'position'),   // [GO TENDANCE RÉELLE · 12/11/2026] ligne « tendance » : lue par les rapports, l'historique et l'hebdo, par aucun juge
      amount:    String(amount),
      price:     cur,
      pnl:       realisedPct,
      stakeUsdt: pos.stakeUsdt,
      pnlUsdt:   realisedUsd,
      entryPrice: pos.entryPrice,
      entryTs:   pos.entryTs || pos.openedAt || null,
      entryTime: pos.entryTime || null,
      ts:        Date.now(),
      time:      nowStr(),
      paliers:   Array.isArray(pos._paliers) && pos._paliers.length ? pos._paliers : undefined,   // [GO NETTOYAGE · 19/10/2026] (n° 55) parts déjà fermées par paliers (05)
      tf:        (pos._tf && pos._tf !== '15m') ? pos._tf : undefined, aaR: pos._aaR ? 1 : undefined   // [GO AA RÉELLE · 13/12/2026] aaR : clôture de l'AA sur VRAIES bougies (10e6 ne compte qu'elles) ; [GO BILAN JOUR · 13/12/2026] le pas de la position (10f / 10i, hors 15 min) : 10e6 juge un pas sur SES clôtures
    });
    if(ps.trades.length > 100) ps.trades.splice(0, ps.trades.length - 100);
    if (!_urg) {
      ps.totalPnlPct += realisedPct;
      ps.totalPnlUsd += realisedUsd;
      ps.totalTrades++;
      if(realisedPct > 0) ps.winTrades++;
    }

    // v7.12 MOD 5+ · Track loss streak + fenêtre glissante pour blacklist
    // [MÉMOIRE DE LA BLACKLIST · 22/09/2026] (1) seuls les résultats RÉELS (EV/RE) nourrissent la fenêtre : l'AA (bougies
    // fabriquées, 12 paires en continu) la remplissait de bruit — même règle que « l'école ne note plus » (17/09) ;
    // (2) S._lossStreaks est désormais sauvegardé (09b1/09b2) : chaque relance l'effaçait, et il fallait 10 nouveaux
    // trades avant que la blacklist puisse agir — BTC (27 % de réussite) n'a jamais été mis en pause (backup 21/09).
    if (!_urg && pos.auto === true && S.tradingMode !== 'sim') {
      if (!S._lossStreaks) S._lossStreaks = {};
      const streak = S._lossStreaks[pos.pair] || {
        count: 0, pausedAt: 0,
        recentTrades: [],   // fenêtre glissante des 15 derniers résultats (true=win, false=loss)
        blacklistedUntil: 0 // timestamp fin de blacklist
      };

      // Fenêtre glissante des derniers résultats
      if (!streak.recentTrades) streak.recentTrades = [];
      streak.recentTrades.push(realisedPct > 0);
      if (streak.recentTrades.length > 15) streak.recentTrades.shift();

      // Streak classique
      if (realisedPct <= 0) {
        streak.count = (streak.count || 0) + 1;
        if (streak.count >= 3) {
          streak.pausedAt = Date.now();
          S.chainLog.push({
            icon: '⏸',
            desc: `Pause streak · ${pos.pair} · 3 pertes consécutives · pause 30min`,
            hash: rndHash(), time: nowStr()
          });
          if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        }
      } else {
        streak.count = 0;
        streak.pausedAt = 0;
      }

      // v7.12 BLACKLIST DYNAMIQUE · si < 30% WR sur 10+ trades récents → blacklist 2h
      if (streak.recentTrades.length >= 10) {
        const wins = streak.recentTrades.filter(w => w).length;
        const wr = wins / streak.recentTrades.length;
        if (wr < 0.30 && streak.blacklistedUntil < Date.now()) {
          streak.blacklistedUntil = Date.now() + 2 * 60 * 60 * 1000;  // 2h
          S.chainLog.push({
            icon: '🚫',
            desc: `BLACKLIST · ${pos.pair} · ${wins}/${streak.recentTrades.length} gains (${Math.round(wr*100)}% WR) · pause 2h`,
            hash: rndHash(), time: nowStr()
          });
          if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
          if (typeof showToast === 'function') {
            showToast('🚫 ' + pos.pair + ' blacklisté (WR ' + Math.round(wr*100) + '%) · 2h', 4000, 'critical');
          }
        }
      }

      S._lossStreaks[pos.pair] = streak;
    }
    // Return original stake to trading account, then apply net P&L
    // 🔒 RÈGLE: on retourne au tradingAccount (jamais vers cashAccount)
    const totalExp  = pos.totalExposure || pos.stakeUsdt;
    // [GO ARGENT · 13/10/2026] le compte reçoit le MÊME résultat que l'historique : realisedUsd (P&L sur l'exposition, perte bornée à la mise —
    // règle « liquidation nette », plus haut). Avant : le compte prenait totalExp × % NON borné — levier ×10, prix −15 % : −45 $ au compte,
    // −30 $ écrits à l'historique (ETAT n° 5). Sans levier ou sans dépassement de la mise, la valeur est identique à l'ancienne.
    const netPnl    = realisedUsd;

    // Rembourser le levier emprunté AVANT de créditer le trading
    // [GO LEVIER · 18/10/2026] (ETAT n° 25) SEULE la part « exposition » (borrowLeverage : l'exposition dépasse la mise) est rendue ici au compteur :
    // son argent n'est jamais entré au trading, la position la rend elle-même (le compte ne reçoit que la mise + le résultat). La part versée en
    // ARGENT (JIT, mise empruntée de 09c : _posLevCash) est rendue SUR le trading plus bas, après les frais. Avant : tout pos.levBorrowed était effacé
    // ici — l'argent emprunté restait au trading. Sans part en argent, ce bloc est celui d'avant.
    const _levCash = _posLevCash(pos), _levExpo = Math.max(0, (Number(pos.levBorrowed) || 0) - _levCash);
    if(_levExpo > 0) {
      repayLeverage(_levExpo);
      // Les frais d'emprunt ont déjà été prélevés cycle par cycle
      // (_autoLevBorrowed ne compte plus la part « exposition » : 02 borrowLeverage)
    }

    // ═══ v7.12 · PROTECTION P2 · Auto-remboursement dette orpheline ═══
    // Si levier = 0 ET dette orpheline > 0 ET trading vient d'être libéré,
    // rembourser automatiquement ce qu'on peut depuis trading.
    if ((S.leverage || 0) === 0 && (S._autoLevBorrowed || 0) > 0) {
      const availableForRepay = (S.tradingAccount || 0) + (pos.stakeUsdt || 0);  // inclut ce qu'on va restituer
      const toRepay = Math.min(S._autoLevBorrowed, availableForRepay);
      if (toRepay > 0) {
        // On va décrémenter trading après la restitution de stake plus bas
        // Ici on réserve le remboursement
        pos._p2RepayPending = toRepay;
      }
    }

    // Restituer la mise propre au tradingAccount (toujours)
    S.tradingAccount = Math.max(0, S.tradingAccount + pos.stakeUsdt);

    // ═══ v7.12 · PRIORITÉ 1 · SPLIT BÉNÉFICES (Option B — net d'impôts/taxes) ═══
    // [GO FISCAL · 07/10/2026] ORDRE RÉEL : le résultat entre au trading, recordFees règle les frais (réserve puis manque)
    // et l'impôt (registre légal 16 : trading ↔ dépôt fiscal), PUIS la caisse reçoit sa part de ce qui reste vraiment.
    // Avant : le gain était crédité amputé d'une ESTIMATION de frais de sortie et d'impôt, puis recordFees débitait encore
    // les frais réels — un trade gagnant payait deux fois sa sortie (et l'impôt l'aurait été deux fois).
    // Si trade perdant : perte absorbée par tradingAccount (comportement normal), l'impôt peut en revenir (même régime).
    S.tradingAccount = Math.max(0, S.tradingAccount + netPnl);
    // ── Frais de sortie uniquement (l'entrée a déjà été facturée à l'ouverture) ──
    // Maker si la position a été ouverte avec forte conviction, sinon taker
    const exitType = (pos.auto && realisedPct > 0.3) ? 'maker' : 'taker';
    // Durée de détention réelle (pour le score fiscal composite — indice de spéculation)
    S._lastTradeHoldMs = (pos.entryTs && Date.now() > pos.entryTs) ? (Date.now() - pos.entryTs) : 0;
    // [GO ARGENT · 13/10/2026] frais et glissement sur l'EXPOSITION (ce que l'exchange achète et revend), plus sur la seule mise : avec levier ×N
    // ils étaient sous-comptés d'un facteur N (ETAT n° 21). Sans levier, exposition = mise : rien ne change.
    if (_part) pos._partiel = true;   // [GO NETTOYAGE · 19/10/2026] (n° 55) recordFees l'écrit au registre des frais sous son nom
    if (_urg) pos._urgence = true;   // lu par recordFees : ni journal des frais lu par la décision, ni cumul de l'estimateur fiscal de la décision
    const _rf = recordFees(pos.pair, totalExp, realisedUsd, exitType, pos._reservedAmount, pos, cur) || {};
    // [GO LEVIER · 18/10/2026] (ETAT n° 25) l'emprunt versé en ARGENT pour cette mise est rendu au prêteur SUR le trading, après les frais (un frais
    // non couvert disparaîtrait, une dette non couverte reste due) et avant le partage caisse / trading (la caisse ne prend que le gain, pas le capital
    // emprunté). Ce que le trading ne couvre pas reste dû : compteurs gardés, dit au journal (le trading, lui, ne passe jamais sous zéro).
    if (_levCash > 0) {
      const _rc = _repayCashDebt(_levCash);
      S.chainLog.push({ icon: '\u21A9', desc: `Levier ${pos.pair} · ${fmt$2(_rc.paid)} empruntés pour la mise rendus au prêteur (pris au trading)${_rc.left > 0.005 ? ' · reste dû ' + fmt$2(_rc.left) : ''}`, hash: rndHash(), time: nowStr() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
    if (netPnl > 0) {
      const _taxAmount = Number(_rf.taxAmount) || 0;
      const _trulyNet = Math.max(0, netPnl - (Number(_rf.totalFee) || 0) - _taxAmount);

      // Split du net restant
      const _splitPct = (typeof S.profitSplitCaissePct === 'number' ? S.profitSplitCaissePct : 30) / 100;
      const _toCaisse = Math.min(_trulyNet * _splitPct, Math.max(0, S.tradingAccount || 0));
      const _toTrading = _trulyNet - _toCaisse;

      // Appliquer les mouvements (le net est déjà au trading : la part caisse en sort)
      S.cashAccount = (S.cashAccount || 0) + _toCaisse;
      S.tradingAccount = Math.max(0, (S.tradingAccount || 0) - _toCaisse);
      if(!S.cashLog) S.cashLog = [];
      S.cashLog.unshift({ amount:_toCaisse, source:'profit_split', ts:Date.now(), time:nowStr() });
      if(S.cashLog.length > 200) S.cashLog.pop();

      // Log discret dans chainLog
      const _fz = _rf.fisc;
      S.chainLog.push({
        icon: '💰',
        desc: `Bénéfice ${pos.pair} · Net +$${_trulyNet.toFixed(2)} · Caisse +$${_toCaisse.toFixed(2)} (${(_splitPct*100).toFixed(0)}%) · Trading +$${_toTrading.toFixed(2)}${_taxAmount > 0.005 ? ' · Impôt $'+_taxAmount.toFixed(2)+' → dépôt fiscal' : ''}${_fz ? ' · ' + (_fz.regime === 'normal' ? 'régime normal 10 %' : 'régime spéculatif 33 %') : ''}`,
        hash: rndHash(), time: nowStr()
      });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    } else if ((Number(_rf.taxAmount) || 0) < -0.005) {
      S.chainLog.push({ icon: '🏦', desc: `Perte ${pos.pair} · impôt de l'année rendu au trading +$${(-_rf.taxAmount).toFixed(2)} (même régime, même année)`, hash: rndHash(), time: nowStr() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }

    S.portfolio      = _computePortfolioSans(pos);   // [23/08] canonique · [PORTEFEUILLE JUSTE · 10/10/2026] sans la position qu'on ferme (mise déjà rendue, 02 _computePortfolioSans)

    // ═══ v7.12 · PROTECTION P2 · Appliquer le remboursement dette orpheline ═══
    if (pos._p2RepayPending && pos._p2RepayPending > 0) {
      // [GO LEVIER · 18/10/2026] seulement la dette qu'aucune AUTRE position ouverte ne porte (celle de cette position est déjà réglée plus haut) :
      // avant, _autoLevBorrowed comptait aussi la part « exposition » d'autres positions ouvertes — payée ici sur le trading, puis rendue encore par
      // ces positions à leur fermeture (de l'argent perdu). Possible après une restitution au transfert (index à ×0, positions à levier ouvertes).
      const _freeP2 = Math.max(0, (Number(S.leverageBorrowed) || 0) - (S.openPositions || []).reduce((s2, p2) => s2 + (p2 === pos ? 0 : Math.max(0, Number(p2 && p2.levBorrowed) || 0)), 0));
      const repay = Math.min(pos._p2RepayPending, S.tradingAccount || 0, S._autoLevBorrowed || 0, _freeP2);
      if (repay > 0) {
        S.tradingAccount   = Math.max(0, (S.tradingAccount || 0) - repay);
        S.leverageBorrowed = Math.max(0, (S.leverageBorrowed || 0) - repay);
        S._autoLevBorrowed = Math.max(0, (S._autoLevBorrowed || 0) - repay);
        S.portfolio        = _computePortfolioSans(pos);   // [23/08] canonique · [PORTEFEUILLE JUSTE · 10/10/2026]
        S.chainLog.push({
          icon: '↩',
          desc: `Auto-remboursement dette orpheline · $${repay.toFixed(2)} (reste $${(S._autoLevBorrowed||0).toFixed(2)})`,
          hash: rndHash(), time: nowStr()
        });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
      delete pos._p2RepayPending;
    }
    // [GO LEVIER · 18/10/2026] le suivi de la dette en argent ne dépasse jamais la dette en argent (une position ouverte avant le 18/10 y avait mis sa
    // part « exposition »)
    _levNormAuto(pos);

    syncLeverageReserve();  // recalculer la réserve disponible
    // [MÉNAGE · 23/09/2026] « auto-compound » retiré : il ajoutait 70 % de chaque gain brut à _totalCompounded, que les panneaux
    // Miroir (03) et Jumeau (07) AJOUTAIENT au P&L de session alors que les gains sont déjà dans le portefeuille — double comptage,
    // et le compteur valait −112,37 $ dans le backup 23/09 (aucune écriture ne le rendait négatif : fossile de plusieurs époques).
    // Le champ reste dans les sauvegardes (manifest) mais n'est plus ni écrit ni lu.
    // Track best/worst trade
    const tradeRecord = { pnl: realisedPct, pnlUsd: realisedUsd, price: cur, side: pos.side, time: nowStr() };
    if(!_urg && (!ps.bestTrade  || realisedPct > ps.bestTrade.pnl))   ps.bestTrade  = tradeRecord;
    if(!_urg && (!ps.worstTrade || realisedPct < ps.worstTrade.pnl))  ps.worstTrade = tradeRecord;
    // Update pnlHistory on every significant close
    S.pnlHistory.push(S.portfolio);
    if(S.pnlHistory.length > 80) S.pnlHistory.shift();
    // [GO FISCAL · 07/10/2026] recordFees est appelé plus haut, avant le partage caisse / trading
    S.totalTrades = Object.values(S.pairStates).reduce((s,p)=>s+p.totalTrades,0);
    // v7.12 · PACK RÉSILIENCE · notifier export auto + snapshot silencieux
    try { if (typeof _notifyTradeForExport === 'function') _notifyTradeForExport(); } catch(e) {}
    try { if (typeof _autoSnapshotOnTradeClose === 'function') _autoSnapshotOnTradeClose(); } catch(e) {}
    if (!_urg) recordTradeForHeatmap(realisedUsd, pos.pair); /* v5.3+v24 */
    /* v5.4 + v5.6 · post-close hooks (v6.0 · agent learning) */
    try {
      if(!_urg && typeof recordShadowFromClose === 'function') recordShadowFromClose(realisedUsd, realisedPct, pos.pair, pos.side);
      if(!_urg && typeof generateDreamEntry    === 'function') generateDreamEntry(pos.pair, pos.side, realisedPct, realisedUsd);
      // v19 · #38 Notification trade fermé — [GO ALERTES · 15/10/2026] avec la raison (« 🎯 TP / SL atteint ») et le mode
      try { if(typeof notifTradeClose === 'function') notifTradeClose(pos.pair, pos.side, realisedUsd, realisedPct, _sortie, S.tradingMode); } catch(e) {}
      // [GO ALERTES · 15/10/2026] Telegram « 📊 Chaque trade » (06 tgOnTrade : EV et RE seulement) — avant, rien ne l'appelait
      try { if(typeof tgOnTrade === 'function') tgOnTrade({ pair: pos.pair, side: pos.side, pnlUsd: realisedUsd, pnlPct: realisedPct, mode: S.tradingMode, auto: pos.auto === true, urgence: _urg && !_part && !_vxPos, voix: _vxPos || undefined, partiel: _part || undefined, sortie: _sortie }); } catch(e) {}
      // v23 · #5 Vérifier alertes après chaque trade
      // [ÉCOLE VIVANTE · 10/10/2026] pas pour l'AA derrière un autre écran : ces alertes et ces badges s'affichent devant l'utilisateur et leurs drapeaux
      // (S.pnlAlerts, une fois par session) sont communs aux modes — l'écran les vérifie lui-même pour le mode affiché (renderHome)
      // [GO LEVIER 56 · 27/10/2026] le P&L des alertes se mesure sur l'argent à Rams (_pnlBasis) : la position qui ferme est encore dans la liste, sa dette déjà
      // remboursée — elle est nommée le temps des alertes pour sortir de la dette comme du portefeuille (sinon : faux gain = sa part « exposition »).
      try { window._pnlSansPos = pos; if(!_behind && typeof checkPnlAlerts === 'function') checkPnlAlerts(); } catch(e) {} finally { window._pnlSansPos = null; }   // [MODES SÉPARÉS · 10/10/2026] tout mode derrière l'écran, plus seulement l'AA
      try { if(!_behind && typeof checkBadges === 'function') checkBadges(); } catch(e) {}
      if(!_urg && typeof closeDecisionCascade  === 'function') closeDecisionCascade(pos.pair, pos.side, pos.currentPrice || pos.entryPrice, realisedUsd, realisedPct);
      if(!_urg && typeof runBotFleet           === 'function') runBotFleet('post_trade', { pnlUsd: realisedUsd, sizerMult: pos._sizerMult });
      // [SPÉCIALISATION · 15/08/2026] les trois juges notent les réponses du jury
      // capturé à l'ouverture — mérite par tâche des disciples (module 12).
      try { if (!_urg && typeof window._judgeDisciples === 'function') window._judgeDisciples(pos, realisedUsd); } catch(e) {}
      // [GO DISCIPLES · 11/12/2026] la règle bots / disciples au résultat FINAL de la décision commune (12b _bdJuge : paie, retrait, série,
      // échelon, remplacement) — EV et RE, au net après frais ; pas une urgence ni une sortie par paliers (comme les autres juges)
      try { if (!_urg && typeof window._bdJuge === 'function') window._bdJuge(pos, realisedUsd, realisedPct); } catch(e) {}

      // [MASQUE CORRIGÉ · 26/09/2026] « v6.0 · AGENT LEARNING » RETIRÉ — un second juge, caché. Il retrouvait l'agent par le PRÉFIXE de son
      // nom (_openAgents garde name.split(' ')[0] = « Hybrid ») : S.agents.find(name.includes('Hybrid')) = toujours le PREMIER
      // hybride — macro_v1 dans tous les backups du 14 au 21/09 —, crédité ou puni jusqu'à 5 fois par clôture pour les avis des
      // AUTRES : fitness ±5 × mode « accéléré » (masque), erreurs (→ « auto-recalibré »), série perdante (→ poids ÷ 2), souvenirs.
      // Le juge unique est learnFromOutcome (03), juste après : chaque agent sur SON vote de la paire. _openAgents reste affiché.
    } catch(e) { console.warn('post-close hooks:', e); }
    S.winTrades   = Object.values(S.pairStates).reduce((s,p)=>s+p.winTrades,0);
  }

  // [DÉCISION COMMUNE · 27/09/2026] jugés sur ce qu'ils disaient À L'OUVERTURE (10f pos._votes) — avant : sur le vote de la fin, qui avait vu tout le trajet
  if (!_urg) try { window.__voteOverride = (pos._votes && typeof pos._votes === 'object') ? { pair: pos.pair, votes: pos._votes } : null; learnFromOutcome('position', realisedPct, pos.pair); } finally { window.__voteOverride = null; }
  if (!_urg) try { if (typeof _dcJudgeComposite === 'function') _dcJudgeComposite(pos._comp, realisedPct, 1.3); } catch(e) {}
  // [SURVEILLANCE PERMANENTE · 27/09/2026] la position a été ouverte par un bot : il est jugé sur SON résultat réel (en $), comme l'économie du TWAP
  // [MISE AU MÉRITE · 27/09/2026] poids en % (realisedPct), la même unité que ses affirmations (mouvement en %) : sa mise se règle sur UNE mesure
  if (!_urg) try { if (pos._bot && typeof _botJudgeMeasured === 'function') { _botJudgeMeasured(pos._bot, realisedPct, 'trade'); if (S.botFleet && S.botFleet[pos._bot]) S.botFleet[pos._bot].pnlContrib = (S.botFleet[pos._bot].pnlContrib || 0) + (Number(realisedUsd) || 0); } } catch(e) {}
  // [ATTRIBUTION PAR SOURCE · 17/09/2026] A5 : crédite chaque source de données selon ce qu'elle disait à l'OUVERTURE
  // de cette position (10i, lecture seule — aucune décision n'utilise S.attribution).
  if (!_urg) try { if (typeof _attributionRecord === 'function') _attributionRecord(pos, realisedPct); } catch(e) {}

  S.openPositions = S.openPositions.filter(p=>p.id!==id);
  if (!_behind && typeof _updateCloseAllBadge === 'function') _updateCloseAllBadge();   // [MODES SÉPARÉS · 10/10/2026] le badge ⊗ compte les positions du mode AFFICHÉ
  const pnlStr  = (realisedPct>=0?'+':'')+realisedPct.toFixed(2)+'%';
  const usdtStr = (realisedUsd>=0?'+':'−')+'$'+Math.abs(realisedUsd).toFixed(1);
  if(S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
  S.chainLog.push({
    icon: realisedPct>=0?'✅':'❌',
    desc: `${_part ? 'Sortie partielle' : 'Fermé'} ${pos.pair} ${pos.side.toUpperCase()} | ${pnlStr} (${usdtStr} USDT)`,   // [GO NETTOYAGE · 19/10/2026] (n° 55)
    hash: rndHash(), time: nowStr()
  });
  const levTag = pos.levBorrowed > 0 ? ` ⚡$${Math.round(pos.levBorrowed * 100) / 100}` : '';   // [GO N° 103 · 15/11/2026] arrondi au cent (avant : « ⚡$39.99999999999999 », le nombre brut)
  showToast((_part ? 'Sortie partielle ' : 'Fermé ')+pos.pair+levTag+' · '+pnlStr+' · '+usdtStr);   // [GO NETTOYAGE · 19/10/2026] (n° 55)

  // ═══ v5.1 — Milestones & Particles ═══
  // [ÉCOLE VIVANTE · 10/10/2026] rien de tout cela pour une fermeture de l'AA derrière un autre écran : un jalon « VICTOIRE » ou « Perte » en plein écran EV
  // pour un trade d'école serait faux. Le toast « Fermé … » ci-dessus et la ligne du journal restent, comme avant.
  if (_behind) { /* un mode derrière l'écran : ni jalon ni particules ([MODES SÉPARÉS · 10/10/2026] l'EV derrière l'AA comme l'AA derrière l'EV) */ }
  else if(realisedPct >= 5.0) {
    // Big win: 🎉 celebration
    emitVictoryParticles(55);
    showMilestone('🎉', 'VICTOIRE · '+pos.pair+' +'+realisedPct.toFixed(1)+'% · '+usdtStr);
  } else if(realisedPct >= 2.0) {
    // Decent win: subtle particles
    emitVictoryParticles(22);
    showMilestone('💰', 'Gain '+pos.pair+' · '+pnlStr+' · '+usdtStr, false, 2400);
  } else if(realisedPct <= -5.0) {
    // Big loss: warning milestone
    emitLossParticles(15);
    showMilestone('⚠️', 'Perte '+pos.pair+' '+pnlStr+' · '+usdtStr, true, 3000);
  }
  // [MODES SÉPARÉS · 10/10/2026] les rendus immédiats lisent S.openPositions et S.pairStates : pendant une bascule de contexte ce sont ceux du mode derrière
  // l'écran — ils peignaient un instant SES positions sur l'écran d'un autre. Le battement repeint l'écran du mode affiché (2 s au plus).
  if (!_behind) {
    updatePairBtnStates();
    renderPositions();
    if(S.currentPage===4) renderChain();
  }
}

// [GO ARGENT · 13/10/2026] AJOUT À UNE POSITION OUVERTE — une seule règle pour la pyramide (05 pyramidPosition) et « ↑ Renforcer » (07 manuReinforce).
// Avant : la mise ajoutée entrait dans stakeUsdt mais le prix d'entrée restait celui de la 1re entrée — closePosition comptait toute la mise depuis
// ce prix (pyramide LONG 30 $ @100 + 20 $ @97, fermée @99 : +0,11 $ réel, −0,50 $ crédité, ETAT n° 4) — et la pyramide remettait l'exposition
// à la mise (levier effacé). Ici : chaque entrée achète au prix du moment ; le prix d'entrée devient la moyenne pondérée par les QUANTITÉS
// (exposition ÷ prix), le seul avec lequel closePosition rend exactement Σ exposition_i × (prix − prix_i) ÷ prix_i, en LONG comme en SHORT ;
// l'exposition s'ajoute à l'existante (levier de la 1re entrée gardé). La mise ajoutée est retirée du trading par l'appelant, comme avant.
function _addToPosition(pos, addStake, price) {
  const add = Number(addStake), px = Number(price);
  if (!pos || !(add > 0) || !isFinite(px) || !(px > 0)) return null;
  if (pos._voix === 'tendance') { try { showToast('📈 ' + pos.pair + ' : position de la voix tendance — sa mise ne change pas (ferme-la avec ✕)', 3500, 'warn'); } catch(e) {} return null; }   // [GO TENDANCE RÉELLE · 12/11/2026]
  if (pos._re) { try { showToast('💶 ' + pos.pair + ' : position tenue sur Bitvavo — un renfort serait un 2e achat réel, pas encore branché (rien n\'est ajouté)', 4500, 'warn'); } catch(e) {} return null; }   // [GO RE BOTS · 11/12/2026] aucun virtuel dans le RE
  const e0 = Number(pos.entryPrice), exp0 = Number(pos.totalExposure) || Number(pos.stakeUsdt) || 0;
  if (!isFinite(e0) || !(e0 > 0) || !(exp0 > 0)) return null;
  // un remplissage TWAP en cours (09c _twapSweep) réécrit pos.entryPrice à chaque morceau : un ajout pendant ce temps serait écrasé — refusé
  if (pos._twap && Number(pos._twap.filled) < Number(pos._twap.n)) return null;
  if (!pos._pyFirst) pos._pyFirst = { price: e0, stake: Number(pos.stakeUsdt) || exp0 };   // la 1re entrée, pour la pyramide (05) et l'écran
  const qty = exp0 / e0 + add / px, expo = exp0 + add;
  // cours USD → EUR de l'entrée (registre fiscal 16 : valeur en € payée = exposition × _fxIn) : moyenne des entrées pondérée par leur exposition
  const fxNow = (Number(S._usdEurLastFetch) > 0 && Number(S.usdEurRate) > 0) ? Number(S.usdEurRate) : null;
  if (Number(pos._fxIn) > 0 && fxNow) pos._fxIn = (exp0 * Number(pos._fxIn) + add * fxNow) / expo;
  pos.entryPrice    = expo / qty;
  pos.stakeUsdt     = (Number(pos.stakeUsdt) || 0) + add;
  pos.totalExposure = expo;
  const cfg = (typeof PAIRS !== 'undefined' && PAIRS) ? PAIRS[pos.pair] : null;
  pos.amount = parseFloat(qty.toFixed(cfg && cfg.dec >= 4 ? 4 : 6));
  // les repères mesurés depuis l'ANCIEN prix d'entrée repartent de l'ajout : pic du trailing (07 _trailStopHit : sinon il fermait au prix même du
  // renforcement — revue du 13/10), pic affiché, chemin (10i : pic / creux / repères de rendu lus par la règle de gain 10f) ; l'anti-zombie (07) compte
  // ses 30 min depuis l'ajout. Les jalons d'âge du chemin (at) sont ré-exprimés sur la nouvelle entrée (même prix, nouvelle base).
  delete pos._peakPct; delete pos._peakProg; pos._peakPnl = 0;
  if (pos._path && typeof pos._path === 'object') {
    const isL = pos.side === 'long', e1 = pos.entryPrice, rb = (v) => { const x = isL ? e0 * (1 + v / 100) : e0 * (1 - v / 100); return Math.round((isL ? (x - e1) / e1 : (e1 - x) / e1) * 100000) / 1000; };
    const at = {}; Object.keys(pos._path.at || {}).forEach(k => { const v = Number(pos._path.at[k]); if (isFinite(v)) at[k] = rb(v); });
    pos._path = { mfe: 0, mae: 0, at: at };
  }
  pos._addedAt = Date.now();
  return pos.entryPrice;
}

function quickOpen(side) {
  openPosition(S.activePair, side);
}

// Met à jour l'état des boutons LONG/SHORT pour refléter la position ouverte
// ══ v4.1 — Global AUTO/MAN toggle ══
function applyBotSuggestion(pair, side, stake) {
  // Apply bot suggestion as a manual position (respects MAN mode).
  // Uses openPosition() which is the manual path.
  const ps = S.pairStates[pair];
  if(!ps) { showToast('Paire introuvable'); return; }

  // Cap stake to free capital
  const cap = getCapitalSummary();
  // [GO N° 61 · 15/11/2026] (ETAT n° 87) le libre compte maintenant la caisse (09j getCapitalSummary), qu'openPosition ne dépense pas : la mise demandée
  // ne dépasse jamais ce qu'openPosition peut ouvrir — le trading, plus l'emprunt « juste à temps » du levier d'index (02 ensureLeverageCoverForTrade,
  // base × index − dette), comme 07 manuInvert. Sans cette borne, 30 % d'une grosse caisse dépassaient le trading : « rien ouvert » là où l'ancien
  // libre (− les mises) ouvrait (relecture adverse du 15/11 : caisse 2 500 $, trading 1 000 $ → avant 930 $ ouverts, sans la borne refus).
  const _ix = Number(S.leverage) || 0;
  const _ouvrable = Math.max(0, Number(S.tradingAccount) || 0) + (_ix >= 1 ? Math.max(0, _tradingCapitalBase() * Math.min(_ix, S.leverageMaxMult || 10) - (Number(S.leverageBorrowed) || 0)) : 0);
  const safeStake = Math.min(Math.floor(cap.free * 0.3), stake, Math.floor(_ouvrable));
  if(safeStake < 5) { showToast('Capital libre insuffisant'); return; }

  // Haptic feedback if available
  try { navigator.vibrate && navigator.vibrate(12); } catch(e) {}

  // Use the pair's current stake setting for the manual open
  const _origStake = ps.stake;
  ps.stake = safeStake;
  try {
    // [CONSIGNES · 06/10/2026] « appliquée » seulement si la position existe (openPosition dit déjà pourquoi sinon) ; consignes et TP / SL posés par openPosition
    const _np = openPosition(pair, side);
    if (_np) showToast('✓ Suggestion appliquée · '+pair+' '+(side==='long'?'↑ LONG':'↓ SHORT')+' · $'+safeStake, 2800, 'user');
  } finally {
    ps.stake = _origStake;   // restore user's stake setting
  }
}

// ========================================================================
// SEPARATION DES 3 MODES · HELPERS DE FONDATION (etape 1 · additif)
// ------------------------------------------------------------------------
// Portefeuilles financiers independants par mode (AA/EV/RE), tous a zero.
// DORMANTS en etape 1 : rien ne les lit encore, l'app tourne sur les comptes
// plats existants. L'etape 2 branchera lecture/ecriture argent vers
// _activeWallet(). Le cerveau (agents/lecons/memoire) et cycle/generations
// ne sont PAS dupliques : ils restent partages a la racine de S.
// ========================================================================
function _freshWallet() {
  return {
    // — comptes —
    cashAccount:0, tradingAccount:0, fiscalReserveAccount:0, ownFundsInjected:0,
    // — portefeuille & base P&L de session —
    portfolio:0, _startPortfolio:0,
    // — levier —
    leverage:0, leverageReserve:0, leverageBorrowed:0, leverageTotalFees:0,
    // — reserve anti-negatif —
    antiNegReserve:0, antiNegReserveLog:[],
    // — cumul P&L realise, internes levier & legacy EUR (par mode) —
    _totalCompounded:0, _autoLevBase:0, _autoLevBorrowed:0, _ownFundsLegacyEUR:0,
    // — compteurs de perf (par mode, a zero) —
    totalTrades:0, winTrades:0,
    // — ETAPE 4 : etat de trading par-paire PAR MODE (price, candles, trades, P&L, capital...) —
    //   rempli par _ensureWalletStore pour toutes les paires courantes —
    pairStates:{},
    // — ETAPE 4 : frais + reserve frais PAR MODE (feeReserveAccount = le compte separe) —
    fees:{ totalTradingFees:0, totalFunding:0, totalSlippage:0, totalGross:0, totalTaxProvision:0, totalPnlGross:0, totalPnlNet:0, tradeCount:0, feeReserveAccount:0, feeLog:[], byPair:{} },
    // — SEPARATION COMPLETE : positions ouvertes PAR MODE —
    openPositions:[],
    // — [HORLOGE PAR MODE · 01/10/2026] dernière bougie close vue, par paire ({ 'BTC/USDT': ts }) : chaque mode (EV, RE) a son cycle à chaque bougie close —
    realPairCycle:{},
    // — SEPARATION COMPLETE : etat bunker PAR MODE (la config reste dans S.bunkerCfg) —
    bunker:{ active:false, capRef:0, startCapital:0, triggerTs:0, pausedByBunker:false },
    // — execution —
    running:false,        // play/pause INDEPENDANT de ce mode
    // — historique P&L —
    pnlPeriod:{ day:0, week:0, month:0, history:[] },
    // — SEPARATION COMPLETE : courbe portefeuille + P&L 24h PAR MODE —
    pnlHistory:[], pnl24h:0,
    // — journaux —
    cashLog:[], fiscalReserveLog:[], ownFundsLog:[],
    // — ETAPE 5 : journal de bord (trades affiches) PAR MODE —
    dreamJournal:[]
  };
}
function _freshWalletStore() {
  return { sim:_freshWallet(), paperReal:_freshWallet(), real:_freshWallet() };
}
// normalise vers une cle de wallet valide ('sim' par defaut)
function _walletKey(mode) {
  var m = mode || ((typeof S!=='undefined' && S) ? S.tradingMode : 'sim') || 'sim';
  return (m === 'paperReal' || m === 'real') ? m : 'sim';
}
// wallet d'un mode donne (cree le store/mode si absent)
function _walletFor(mode) {
  if (typeof S==='undefined' || !S) return _freshWallet();
  if (!S.walletStore) S.walletStore = _freshWalletStore();
  var k = _walletKey(mode);
  if (!S.walletStore[k]) S.walletStore[k] = _freshWallet();
  return S.walletStore[k];
}
// wallet du mode ACTIF
function _activeWallet() { return _walletFor((typeof S!=='undefined' && S) ? S.tradingMode : 'sim'); }
// play/pause par mode
function _isModeRunning(mode) { return !!_walletFor(mode).running; }
function _setModeRunning(mode, on) { _walletFor(mode).running = !!on; }
// garantit 3 wallets a zero + complete les champs manquants, SANS toucher au cerveau
function _ensureWalletStore() {
  if (typeof S==='undefined' || !S) return null;
  if (!S.walletStore || typeof S.walletStore !== 'object') S.walletStore = _freshWalletStore();
  ['sim','paperReal','real'].forEach(function(k){
    if (!S.walletStore[k] || typeof S.walletStore[k] !== 'object') {
      S.walletStore[k] = _freshWallet();
    } else {
      var _wm = S.walletStore[k];
      // MIGRATION SEPARATION COMPLETE (07/2026) · one-shot par wallet existant :
      // openPositions devient PAR MODE. Les positions du flat global legacy sont
      // abandonnees ; les emprunts qui les couvraient deviendraient des dettes
      // orphelines -> remis a zero avec elles.
      if (!('openPositions' in _wm)) { _wm.openPositions = []; _wm.leverageBorrowed = 0; _wm._autoLevBorrowed = 0; }
      // Purge des copies mortes du wallet (jamais branchees sur un accesseur) :
      ['consecLosses','statsByPair','killSwitch','activePairs','timeframe','startedAt'].forEach(function(fd){ if (fd in _wm) delete _wm[fd]; });
      var base = _freshWallet();               // complete les champs ajoutes en montee de version
      for (var f in base) if (!(f in S.walletStore[k])) S.walletStore[k][f] = base[f];
    }
    // ETAPE 4 : garantir que pairStates de CE wallet couvre toutes les paires
    // courantes (base + dynamiques), SANS ecraser les etats deja charges.
    try {
      var _w = S.walletStore[k];
      if (!_w.pairStates || typeof _w.pairStates !== 'object') _w.pairStates = {};
      if (typeof PAIRS !== 'undefined' && typeof makePairState === 'function') {
        Object.keys(PAIRS).forEach(function(pk){
          if (!_w.pairStates[pk]) _w.pairStates[pk] = makePairState(PAIRS[pk]);
        });
      }
    } catch(e) {}
  });
  return S.walletStore;
}
try {
  window._freshWallet       = _freshWallet;
  window._freshWalletStore  = _freshWalletStore;
  window._walletKey         = _walletKey;
  window._walletFor         = _walletFor;
  window._activeWallet      = _activeWallet;
  window._isModeRunning     = _isModeRunning;
  window._setModeRunning    = _setModeRunning;
  window._ensureWalletStore = _ensureWalletStore;
} catch(e){}
// creation immediate au chargement du module (idempotent ; loadState re-complete)
try { _ensureWalletStore(); } catch(e){}

// ========================================================================
// ETAPE 2 · AIGUILLAGE ARGENT PAR ACCESSEURS
// ------------------------------------------------------------------------
// Chaque champ argent de S ci-dessous devient un accesseur (get/set) branche
// sur le wallet du mode ACTIF (_activeWallet, base sur S.tradingMode). Effet :
// TOUTE lecture/ecriture/injection de S.cashAccount, S.tradingAccount, etc. va
// automatiquement dans le portefeuille du bon mode, SANS changer une ligne du
// code consommateur (des centaines de references restent telles quelles).
// Basculer de mode => _activeWallet() change => les champs refletent l'autre
// portefeuille. Balances de depart a ZERO (walletStore neuf). Le cerveau et
// cycle/generations ne passent PAS par ici : ils restent partages.
// ========================================================================
var _WALLET_ACCESSOR_FIELDS = [
  'portfolio','cashAccount','tradingAccount','fiscalReserveAccount','ownFundsInjected',
  '_ownFundsLegacyEUR','_startPortfolio','_totalCompounded',
  'leverage','leverageReserve','leverageBorrowed','leverageTotalFees',
  '_autoLevBase','_autoLevBorrowed','antiNegReserve','totalTrades','winTrades',
  'cashLog','fiscalReserveLog','ownFundsLog','antiNegReserveLog',
  'pairStates','fees','dreamJournal',
  'openPositions','pnlHistory','pnl24h','pnlPeriod','bunker',
  // [HORLOGE PAR MODE · 01/10/2026] la dernière bougie close vue par paire : PAR MODE (avant : une seule pour EV et RE — la première porte qui
  // la voyait prenait la bougie, l'autre mode n'avait pas de cycle ; 03 en-tête de _dcFwdFirst). Les portes 10g (EV) et 08 (RE) et les
  // lecteurs de 03 (_thNote, _vjNote, _mktOpen) lisent S.realPairCycle comme avant : c'est désormais celui du mode traité.
  'realPairCycle',
  // [GO RÉPARTITION PAR MODE · 19/12/2026] la part des gains vers la caisse (carte ⚖️ Répartition) : PAR MODE. Rams : « si je fais 5 % en AA c'est pareil
  // en même temps sur les autres modes, je ne veux pas ça, je veux pouvoir le faire pourcentages indépendamment sur chaque mode ». Avant : une seule
  // valeur pour AA, EV et RE. Les lecteurs (02 closePosition, 07 _invApres, 10g changeProfitSplit, 09m, 19b) lisent S.profitSplitCaissePct comme avant :
  // c'est désormais celle du mode traité (la fermeture d'une position d'un autre mode bascule déjà le contexte, comme pour la caisse et le trading).
  'profitSplitCaissePct'
];
// [GO RÉPARTITION PAR MODE · 19/12/2026] migration : un portefeuille sans sa part prend l'ancienne part COMMUNE (rien ne change au passage) ; aucune
// ancienne part → rien n'est écrit (les lecteurs gardent leur repli de 30 %, comme avant). Jamais une part déjà posée par mode n'est remplacée.
function _splitParMode(ancienne) {
  if (typeof S === 'undefined' || !S || !S.walletStore || typeof S.walletStore !== 'object') return;
  var v = (typeof ancienne === 'number' && isFinite(ancienne)) ? Math.min(100, Math.max(0, ancienne)) : null;
  if (v === null) return;
  ['sim', 'paperReal', 'real'].forEach(function (k) {
    var w = S.walletStore[k];
    if (!w || typeof w !== 'object') return;
    if (!(typeof w.profitSplitCaissePct === 'number' && isFinite(w.profitSplitCaissePct))) w.profitSplitCaissePct = v;
  });
}
function _installWalletAccessors() {
  if (typeof S === 'undefined' || !S) return;
  _WALLET_ACCESSOR_FIELDS.forEach(function(f){
    var d = Object.getOwnPropertyDescriptor(S, f);
    if (d && typeof d.get === 'function') return;   // deja un accesseur
    Object.defineProperty(S, f, {
      configurable: true,
      enumerable: true,
      get: function(){ return _activeWallet()[f]; },
      set: function(v){ _activeWallet()[f] = v; }
    });
    // [GO RÉPARTITION PAR MODE] une part commune déjà posée sur S (avant l'accesseur) passe aux 3 portefeuilles qui n'en ont pas
    if (f === 'profitSplitCaissePct' && d && ('value' in d) && typeof _splitParMode === 'function') _splitParMode(d.value);
  });
}
try { window._WALLET_ACCESSOR_FIELDS = _WALLET_ACCESSOR_FIELDS; } catch(e){}
try { window._splitParMode = _splitParMode; } catch(e){}
try { window._installWalletAccessors = _installWalletAccessors; } catch(e){}
try { _installWalletAccessors(); } catch(e){}

function setBotMode(isAuto) {
  // [SERVEUR PHASE 2 · 05/12/2026] tablette ÉCRAN (19-cerveau) : AUTO / MANU part au serveur en ordre SIGNÉ (19b) ; cette copie ne change qu'à sa réponse
  try { const _o = window._auraOrdres; if (_o && _o.ecran() && _o.auto(isAuto)) return; } catch(e) {}
  const prev = S.botAutoMode;
  S.botAutoMode = !!isAuto;
  if(prev === S.botAutoMode) return;

  // Haptic feedback (mobile)
  try { navigator.vibrate && navigator.vibrate([8, 30, 8]); } catch(e) {}
  // v5 · mode switch tone
  playTone(isAuto ? 523 : 392, 140, 0.05, 'triangle');

  // Safety hint when switching with open bot positions
  const openBotPositions = S.openPositions.filter(p => p.auto === true).length;
  if(!isAuto && openBotPositions > 0) {
    setTimeout(() => {
      showToast('⚠ '+openBotPositions+' position(s) bot ouverte(s) · à vous de les fermer');
    }, 700);
  }

  // v8.0 LIVRAISON 40 · FIX BUG #1 : Utiliser modeToggleBtn (vrai élément) au lieu des IDs obsolètes
  const modeBtn = document.getElementById('modeToggleBtn');
  const modeLabel = document.getElementById('modeLabelText');
  if(modeBtn) {
    modeBtn.className = isAuto ? 'auto' : 'manual';
  }
  if(modeLabel) {
    modeLabel.textContent = isAuto ? 'AUTO' : 'MANU';
  }
  const chip = document.getElementById('heroModeChip');
  if(chip) {
    chip.className = 'mode-indicator-chip ' + (isAuto?'auto':'manual');
    chip.innerHTML = isAuto ? '🤖 AUTO' : '🎛️ MAN';
  }

  // Log to chain + toast
  const msg = isAuto
    ? '🤖 Mode AUTO activé · bot autorisé à trader'
    : '🎛️ Mode MANUEL activé · bot en observation · vos actions uniquement';
  showToast(msg);
  S.chainLog.push({ icon: isAuto?'🤖':'🎛️', desc: msg, hash: rndHash(), time: nowStr() });
  if(S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);

  // Refresh all action cards (they'll show dimmed in MAN mode)
  renderActionsGrid();
  updateIntelBanner();

  // Persist immediately (silent)
  try { typeof saveState === 'function' && saveState(true); } catch(e) {}
  // v6.3 · Sync header mode button
  try { if(typeof updateModeButton === 'function') updateModeButton(); } catch(e) {}
}

function updatePairBtnStates() {
  Object.keys(PAIRS).forEach(pair => {
    const pairKey = pair.replace('/','_');
    const pos     = S.openPositions.find(p => p.pair === pair);
    const ps      = S.pairStates[pair];
    const cfg     = PAIRS[pair];
    const lBtn    = document.querySelector(`#pcrow_${pairKey} .pair-pos-btn.long`);
    const sBtn    = document.querySelector(`#pcrow_${pairKey} .pair-pos-btn.short`);
    if(lBtn && sBtn) {
      if(pos && pos.side === 'long') {
        lBtn.classList.add('active-pos');
        sBtn.classList.remove('active-pos');
      } else if(pos && pos.side === 'short') {
        sBtn.classList.add('active-pos');
        lBtn.classList.remove('active-pos');
      } else {
        lBtn.classList.remove('active-pos');
        sBtn.classList.remove('active-pos');
      }
    }
    // Live price under pair name
    const pxe = document.getElementById('ppos_px_'+pairKey);
    if(pxe && ps && cfg) {
      const priceStr = pxTxt(pair, ps.price);
      const posStr   = pos ? (pos.side === 'long' ? ' ↑ LONG' : ' ↓ SHORT') : '';
      pxe.textContent = priceStr + posStr;
      pxe.style.color = pos ? (pos.side === 'long' ? 'var(--up)' : 'var(--down)') : 'var(--t3)';
    }
  });
}

// ============================================================
// CYCLE TIME CONTROLS
// ============================================================
// Tranches de cycle : 10s 30s 1m 2m 5m 10m 15m 30m 1h 2h 4h 8h 1d 1w
const CYCLE_STEPS = [10,30,60,120,300,600,900,1800,3600,7200,14400,28800,86400,604800];

function fmtDur(sec) {
  sec = Math.abs(Math.round(sec));
  if(sec < 60)       return sec+'s';
  if(sec < 3600)     { const m=Math.floor(sec/60),s=sec%60; return s?m+'m'+s+'s':m+'m'; }
  if(sec < 86400)    { const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60); return m?h+'h'+m+'m':h+'h'; }
  if(sec < 604800)   return Math.floor(sec/86400)+'j';
  return Math.floor(sec/604800)+'sem';
}

// Countdown display with leading zeros for seconds
function fmtCountdown(sec) {
  sec = Math.max(0, Math.round(sec));
  if(sec < 60)  return sec+'s';
  if(sec < 3600){ const m=Math.floor(sec/60),s=sec%60; return m+'m'+(s<10?'0':'')+s+'s'; }
  const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60);
  return h+'h'+(m<10?'0':'')+m+'m';
}

// Duration since a timestamp (for position hold time)
function fmtSince(ts) {
  if(!ts) return '—';
  const sec = Math.floor((Date.now() - ts) / 1000);
  return fmtDur(sec);
}

function _nextStep(cur, dir) {
  // Find closest tranche then move up/down
  let idx = 0;
  for(let i=0;i<CYCLE_STEPS.length;i++) { if(CYCLE_STEPS[i] >= cur) { idx=i; break; } idx=i; }
  const next = idx + dir;
  if(next < 0) return CYCLE_STEPS[0];
  if(next >= CYCLE_STEPS.length) return CYCLE_STEPS[CYCLE_STEPS.length-1];
  return CYCLE_STEPS[next];
}

// Reset a pair's cycle to bot auto-management
function resetCycleToAuto(pair) {
  const ps = S.pairStates[pair];
  if(!ps) return;
  ps.userCycleSet = false;
  const k = pair.replace('/','_');
  const autoLbl = document.getElementById('ac2_autoind_'+k);
  const freqEl  = document.getElementById('ac2_freq_'+k);
  if(autoLbl) { autoLbl.textContent = '\u{1F916} Auto'; autoLbl.style.color = 'var(--t3)'; }
  if(freqEl)  { freqEl.style.color = 'var(--pur)'; }
  showToast('\u{1F916} ' + pair + ' cycle \u2192 contr\u00f4le bot IA');
}

function changePairCycle(pair, dir) {
  // dir is +1 or -1 (step up/down through CYCLE_STEPS)
  const ps = S.pairStates[pair];
  if(!ps) return;
  const step = Math.sign(dir) || 1;
  ps.cycleMax      = _nextStep(ps.cycleMax, step);
  ps.cycleTimer    = Math.min(ps.cycleTimer, ps.cycleMax);
  ps.userCycleSet  = true;   // user took manual control — bot won't auto-adjust

  const pairKey = pair.replace('/','_');
  const el      = document.getElementById('pcycle_'+pairKey);
  if(el) el.textContent = fmtDur(ps.cycleMax);

  // Sync action card freq label + flash
  const freqEl = document.getElementById('ac2_freq_'+pairKey);
  if(freqEl) {
    freqEl.textContent = fmtDur(ps.cycleMax);
    freqEl.style.color = 'var(--ice)';
    freqEl.style.textShadow = '0 0 8px rgba(56,212,245,.6)';
    setTimeout(()=>{ if(freqEl){freqEl.style.textShadow='';} }, 800);
  }
  // Update manual/auto indicator
  const autoLbl = document.getElementById('ac2_autoind_'+pairKey);
  if(autoLbl) { autoLbl.textContent = '🔒 Manuel · tap auto'; autoLbl.style.color = 'var(--gold)'; }

  // Sync threshold bar label — threshold independent but show cycle next to it
  const thrLbl = document.getElementById('ac2_thrlbl_'+pairKey);
  if(thrLbl) thrLbl.textContent = ((ps.threshold||0.65)*100).toFixed(0)+'% · '+fmtDur(ps.cycleMax);

  showToast('⏱ '+pair+' cycle → '+fmtDur(ps.cycleMax));
}

// Global cycle display only — does NOT override per-pair cycles
function changeCycleTime(dir) {
  // Global reference cycle: step through tranches
  const step = Math.sign(dir) || 1;
  S.cycleMax = _nextStep(S.cycleMax, step);
  // Do NOT set S.cycleTimer or per-pair timers — purely display
  updateCycleDurLabel();
  showToast('Cycle référence → '+fmtDur(S.cycleMax));
}

// Global cycle display reference (no-op — element removed from home)
function updateCycleDurLabel() {}

// ============================================================
// LEVERAGE CONTROLS
// ============================================================
function changeLeverage(delta) {
  // v7.12 · PACK RÉSILIENCE · sauvegarde + snapshot avant changement levier
  try { if (typeof _p5PreActionSave === 'function') _p5PreActionSave('leverage'); } catch(e) {}
  try { if (typeof _autoSnapshotBeforeLeverage === 'function') _autoSnapshotBeforeLeverage(); } catch(e) {}
  // v7.6 · Le stepper transfère maintenant la réserve vers trading à chaque transition
  //   - 0 → N   : transfert initial (base × 10 × N)
  //   - N → M   : ajustement (transfert du delta)
  //   - N → 0   : remboursement complet
  const prevIndex = S.leverage || 0;
  const newIndex  = Math.max(0, Math.min(10, prevIndex + delta));
  if(newIndex === prevIndex) return;

  // ═══════════════════════════════════════════════════════════════
  // v7.12 · PROTECTION P1 : Bloquer la baisse du levier si positions avec emprunt
  // ═══════════════════════════════════════════════════════════════
  // Si on descend le levier ET qu'il y a des positions ouvertes avec levBorrowed > 0,
  // on BLOQUE l'action pour empêcher la création d'une dette orpheline.
  if (newIndex < prevIndex) {
    const posWithLev = (S.openPositions || []).filter(p => (p.levBorrowed || 0) > 0);
    if (posWithLev.length > 0) {
      const totalLev = posWithLev.reduce((s, p) => s + (p.levBorrowed || 0), 0);
      // Cas 1 : désactivation complète (N → 0) avec positions leveragées → BLOQUER
      if (newIndex === 0) {
        showToast('🛑 Impossible désactiver · ' + posWithLev.length + ' position(s) utilisent $' + totalLev.toFixed(0) + ' emprunté · fermez-les d\'abord', 5000, 'critical');
        S.chainLog.push({
          icon: '🛑',
          desc: `Désactivation levier bloquée · ${posWithLev.length} position(s) avec $${totalLev.toFixed(0)} empruntés`,
          hash: rndHash(), time: nowStr()
        });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        return;  // ← BLOQUE l'action
      }
      // Cas 2 : baisse partielle (N → M, M > 0) → calculer si trading suffit
      // Vérifier que le remboursement partiel ne va pas créer une dette orpheline
      const mult = S.leverageMaxMult || 10;
      const base = _tradingCapitalBase();
      const targetBorrow = base * Math.min(newIndex, mult);   // [fix levier 15/08] N× le capital, plus ×10 caché
      const needsRepay = (S._autoLevBorrowed || 0) - targetBorrow;
      if (needsRepay > 0 && needsRepay > (S.tradingAccount || 0)) {
        showToast('⚠ Baisse levier risquée · trading insuffisant ($' + (S.tradingAccount||0).toFixed(0) + ') pour rembourser $' + needsRepay.toFixed(0) + ' · fermez des positions', 5000, 'critical');
        S.chainLog.push({
          icon: '⚠',
          desc: `Baisse levier ×${prevIndex}→×${newIndex} bloquée · trading insuffisant pour remboursement ($${needsRepay.toFixed(0)})`,
          hash: rndHash(), time: nowStr()
        });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        return;  // ← BLOQUE l'action
      }
    }
  }

  // Appliquer le transfert AVANT de mettre à jour S.leverage (la fonction compare les deux)
  try { applyAutoLeverageBorrow(newIndex, prevIndex); } catch(e) { console.warn('auto-lev:', e); }
  S.leverage = newIndex;
  const el = document.getElementById('leverageDisp');
  if(el) el.textContent = '×'+S.leverage;
  // Recalculer la réserve (disponible après emprunt)
  if(typeof syncLeverageReserve === 'function') syncLeverageReserve();
  // Sync portefeuille affiché
  S.portfolio = (typeof _computePortfolio==='function') ? _computePortfolio() : ((S.cashAccount||0)+(S.tradingAccount||0));   // [23/08] canonique
  // Refresh UI levier
  if(typeof renderHome === 'function') { try { renderHome(); } catch(e){} }
  // Le régime fiscal dépend du levier → rafraîchir immédiatement les cartes portefeuille
  if(typeof _renderWalletCards === 'function') { try { _renderWalletCards(); } catch(e){} }
  else if(typeof window !== 'undefined' && typeof window._renderWalletCards === 'function') { try { window._renderWalletCards(); } catch(e){} }
  const lbl = S.leverage === 0
    ? 'désactivé'
    : `trading +${fmt$2(S._autoLevBorrowed||0)} (emprunté cumul ${fmt$2(S.leverageBorrowed||0)})`;
  showToast('Levier ×'+S.leverage+' · '+lbl, 2800, 'user');
}

// ============================================================
// TRANSFER MODAL
// ============================================================
let transferDir = 'cash2trade'; // 'cash2trade' | 'trade2cash'

function openTransferModal() {
  transferDir = 'cash2trade';
  updateTransferUI();
  document.getElementById('transferInput').value = '';
  // Update leverage info in modal
  const lrm  = document.getElementById('levReserveModalVal');
  const lbm  = document.getElementById('levBorrowedModalVal');
  if(lrm) lrm.textContent = fmt$(S.leverageReserve || 0);
  if(lbm) {
    lbm.textContent = fmt$(S.leverageBorrowed || 0);
    lbm.style.color = (S.leverageBorrowed||0) > 0 ? 'var(--down)' : 'var(--up)';
  }
  document.getElementById('transferModal').classList.add('show');
}

function closeTransfer() {
  document.getElementById('transferModal').classList.remove('show');
}

function swapTransfer() {
  transferDir = transferDir === 'cash2trade' ? 'trade2cash' : 'cash2trade';
  updateTransferUI();
}

function updateTransferUI() {
  const isCash2Trade = transferDir === 'cash2trade';
  document.getElementById('trFromLabel').textContent = isCash2Trade ? 'Caisse' : 'Trading';
  document.getElementById('trToLabel').textContent   = isCash2Trade ? 'Trading' : 'Caisse';
  document.getElementById('trFromVal').textContent   = fmt$2(isCash2Trade ? S.cashAccount : S.tradingAccount);
  document.getElementById('trToVal').textContent     = fmt$2(isCash2Trade ? S.tradingAccount : S.cashAccount);
  document.getElementById('transferSub').textContent = isCash2Trade ? 'Caisse → Trading' : 'Trading → Caisse';
}

function setTransferPct(pct) {
  const src = (transferDir==='cash2trade' ? S.cashAccount : S.tradingAccount) || 0;
  // MAX (100%) = tout transferer AU CENTIME pres. Avant : Math.floor arrondissait
  // au dollar entier, donc 22.77 -> 22 et il restait 0.77 en caisse. Pour 100% on
  // plafonne au centime inferieur (jamais au-dessus du solde) ; sinon dollar entier.
  const val = pct >= 100 ? Math.floor(src*100)/100 : Math.floor(src * pct/100);
  document.getElementById('transferInput').value = val;
}

function confirmTransfer(_sens, _montant, _ordre) {
  // [GO TÉLÉCOMMANDE · 06/12/2026] _ordre (objet) : le SERVEUR exécute l'ordre signé de la tablette (19b « transferer ») — sens et montant
  // viennent de l'ordre, la confirmation a eu lieu sur la tablette, et le levier qu'elle a vu (_ordre.lev, _ordre.db) est revérifié ici (règle 9).
  // Sur la tablette ÉCRAN (19-cerveau), les mêmes contrôles tournent sur la copie affichée, puis le geste part au serveur (19b transferer).
  const _parOrdre = !!(_ordre && typeof _ordre === 'object');
  const _dir = _parOrdre ? _sens : transferDir;
  if(_parOrdre && _dir !== 'cash2trade' && _dir !== 'trade2cash') return;
  const amount = _parOrdre ? (Number(_montant) || 0) : (parseFloat(document.getElementById('transferInput').value) || 0);
  if(amount <= 0) { showToast('⚠ Montant invalide', 2800, 'critical'); return; }
  let _ecr = null; if(!_parOrdre) { try { const _o = window._auraOrdres; if(_o && _o.ecran()) _ecr = _o; } catch(e) {} }

  if(_dir === 'cash2trade') {
    if(amount > S.cashAccount) { showToast('⚠ Fonds insuffisants en caisse', 2800, 'critical'); return; }
    if(_ecr) { _ecr.transferer(_dir, amount, null, ''); return; }
    S.cashAccount    -= amount;
    S.tradingAccount += amount;
    if(S.cashAccount < 0.01) S.cashAccount = 0;   // MAX : pas de residu de centimes en caisse
    if(!S.cashLog) S.cashLog = [];
    S.cashLog.unshift({ amount:-amount, source:'transfer_out', ts:Date.now(), time:nowStr() });
    if(S.cashLog.length > 200) S.cashLog.pop();
    // Recalculer la réserve de levier après injection de capital
    syncLeverageReserve();
    showToast('✅ +' + fmt$(amount) + ' → Trading · Levier mis à jour');
  } else {
    if(amount > S.tradingAccount) { showToast('⚠ Fonds insuffisants en trading', 2800, 'critical'); return; }
    // [GO LEVIER · 18/10/2026] Avant le transfert, les intérêts du levier sont réglés et la dette « libre » (index) est rendue au prêteur SUR le trading,
    // l'index revient à ×0 (02 restoreLeverageAtCashout). Tout se vérifie AVANT de toucher à quoi que ce soit, et ce qui change est dit et confirmé
    // (règle 9) : avant, un transfert refusé APRÈS coup avait déjà remboursé et remis l'index à ×0, sans rien demander.
    {
      const _tr = Math.max(0, Number(S.tradingAccount) || 0), _db = Number(S.leverageBorrowed) || 0;
      const _int0 = _db > 0 ? _db * (Number(S.leverageBorrowRate) || 0) : 0, _int = Math.min(_int0, _tr);
      const _att = (S.openPositions || []).reduce((a, p) => a + (Number(p && p.levBorrowed) || 0), 0);
      const _free = Math.max(0, _db + (_int0 - _int) - _att), _rend = Math.min(_free, _tr - _int), _dispo = _tr - _int - _rend;
      if (amount > _dispo + 1e-9) {
        showToast('⚠ Transfert non fait : après le remboursement du levier (' + fmt$2(_rend) + ')' + (_int > 0 ? ' et de ses intérêts (' + fmt$2(_int) + ')' : '') + ', il resterait ' + fmt$2(_dispo) + ' au trading', 4000, 'critical');
        return;
      }
      // [GO TÉLÉCOMMANDE · 06/12/2026] par ordre : le levier du serveur doit être celui que la tablette a montré et fait confirmer, sinon rien
      const _levVu = Number(S.leverage) || 0, _avecLev = _levVu > 0 || _free > 0;
      if (_parOrdre && !(Number(_ordre.lev) === _levVu && Math.abs((Number(_ordre.db) || 0) - _db) < 0.01 && Math.abs((Number(_ordre.rend) || 0) - _rend) < 0.01)) {   // rend : la somme rendue au prêteur que la boîte a dite (relecture d3)
        showToast('⚠ Transfert non fait : le levier du serveur a changé depuis ta confirmation (index ×' + _levVu + ', dette ' + fmt$2(_db) + ') · rafraîchis l\'écran et refais le geste', 6000, 'critical');
        return;
      }
      const _q = !_avecLev ? '' : 'Transférer ' + fmt$2(amount) + ' vers la caisse :\n— rend d\'abord au prêteur ' + fmt$2(_rend) + ' pris au trading (dette du levier)' + (_int > 0 ? '\n— règle ' + fmt$2(_int) + ' d\'intérêts' : '')
          + (_free > _rend + 0.005 ? '\n— il restera ' + fmt$2(_free - _rend) + ' dus' : '') + '\n— remet le levier à ×0 (il est à ×' + _levVu + ')\nContinuer ?';
      if (_ecr) { _ecr.transferer(_dir, amount, { lev: _levVu, db: _db, rend: _rend }, _q); return; }
      if (_avecLev && !_parOrdre) {
        let _ok = false; try { _ok = (typeof confirm === 'function') ? confirm(_q) : false; } catch(e) { _ok = false; }
        if (!_ok) { showToast('Transfert annulé · rien n\'a changé', 2500, 'warn'); return; }
      }
    }
    // v7.1 P2: Règlement des intérêts levier en attente AVANT transfert trading→caisse
    // (les taxes sur gains ont déjà été provisionnées à la clôture de chaque trade)
    const _fiscalBefore = S.fiscalReserveAccount || 0;
    if((S.leverageBorrowed || 0) > 0) {
      try { applyLeverageBorrowFees(); } catch(e) {}
    }
    const _fiscalJustDeducted = (S.fiscalReserveAccount || 0) - _fiscalBefore;
    // v7.1 P3: Restitution du levier libre + reset index à x1 (spec utilisateur)
    let _levRestoreInfo = { freeRepaid:0, left:0, committed:0, prevLev: S.leverage||0 };
    try { _levRestoreInfo = restoreLeverageAtCashout(); } catch(e) {}
    // Revérification après prélèvement intérêts
    // [GO LEVIER · 18/10/2026] et après le remboursement du levier libre, pris au trading (02 restoreLeverageAtCashout) : il est fait, le transfert non
    // [GO TÉLÉCOMMANDE · 06/12/2026] relecture D1 : même tolérance que le contrôle d'avant (_dispo + 1e-9) — sans elle, 7,78 $ tapés au centime contre un
    // solde de 7,779999… passaient le 1er contrôle puis échouaient ICI, APRÈS le remboursement du levier (dette rendue, index ×0, transfert non fait)
    if(amount > S.tradingAccount + 1e-9) {
      showToast('⚠ Solde insuffisant après remboursement du levier et de ses intérêts (' + fmt$(S.tradingAccount) + ' dispo) · transfert non fait', 2800, 'critical');
      try{renderAll();}catch(e){}
      try{saveState();}catch(e){}
      return;
    }
    // v7.1: Permettre vidage total trading → caisse même avec positions ouvertes
    // Le levier sera utilisé par le bot automatiquement pour continuer à trader
    const exposed = S.openPositions.reduce((s,p) => s + (p.stakeUsdt||0), 0);
    const remainingTrading = S.tradingAccount - amount;
    // Warning seulement si positions exposées (informatif, pas bloquant)
    let warnMsg = '';
    if(exposed > 0 && remainingTrading < exposed * 0.5) {
      warnMsg = ' · Levier activé pour couvrir positions';
    }
    if(_fiscalJustDeducted > 0) {
      warnMsg += ' · ' + fmt$(_fiscalJustDeducted) + ' → réserve fiscale';
    }
    // [GO LEVIER · 18/10/2026] l'index revient à ×0 (02 restoreLeverageAtCashout) — l'ancien texte disait « ×1 », et s'affichait à chaque transfert même sans levier
    if(_levRestoreInfo.freeRepaid > 0 || _levRestoreInfo.prevLev > 0) {
      warnMsg += ' · Levier rendu au prêteur (' + fmt$(_levRestoreInfo.freeRepaid || 0) + ' pris au trading' + ((_levRestoreInfo.left || 0) > 0.005 ? ', reste dû ' + fmt$(_levRestoreInfo.left) : '') + '), index ×0';
    }
    S.tradingAccount -= amount;
    S.cashAccount    += amount;
    if(S.tradingAccount < 0.01) S.tradingAccount = 0;   // MAX : pas de residu de centimes en trading
    if(!S.cashLog) S.cashLog = [];
    S.cashLog.unshift({ amount:amount, source:'transfer_in', ts:Date.now(), time:nowStr() });
    if(S.cashLog.length > 200) S.cashLog.pop();
    syncLeverageReserve();
    showToast('✅ +' + fmt$(amount) + ' → Caisse' + warnMsg, 2800, 'user');
  }
  S.portfolio = _computePortfolio();   // [23/08] canonique : engagé inclus
  try{renderAll();}catch(e){}
  try{saveState();}catch(e){} // v105
  closeTransfer();
  S.chainLog.push({ icon:'💸', desc:`Transfert manuel ${_dir} ${fmt$(amount)} · approuvé utilisateur` + (_parOrdre ? ' (ordre signé de la tablette)' : ''), hash:rndHash(), time:nowStr() });
}


// v7.1: FERMETURE POSITIONS — modal avec choix par paire
function openClosePositionsModal() {
  const modal = document.getElementById('closePositionsModal');
  if(!modal) return;
  renderClosePositionsList();
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeClosePositionsModal() {
  const modal = document.getElementById('closePositionsModal');
  if(!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

function renderClosePositionsList() {
  const list = document.getElementById('closePositionsList');
  if(!list) return;
  const positions = S.openPositions || [];
  if(positions.length === 0) {
    list.innerHTML = '<div style="padding:24px;text-align:center;color:var(--t3);font-size:11px;">Aucune position ouverte</div>';
    const btn = document.getElementById('closeAllConfirmBtn');
    if(btn) btn.style.display = 'none';
    return;
  }
  const btn = document.getElementById('closeAllConfirmBtn');
  if(btn) btn.style.display = '';

  list.innerHTML = positions.map(pos => {
    const ps = S.pairStates[pos.pair];
    const cfg = PAIRS[pos.pair];
    const cur = ps?.price || pos.entryPrice;
    const pnlPct = pos.side === 'long'
      ? ((cur - pos.entryPrice) / pos.entryPrice) * 100
      : ((pos.entryPrice - cur) / pos.entryPrice) * 100;
    const pnlUsd = _posLatent(pos, cur).usd;   // [GO LEVIER · 18/10/2026] (ETAT n° 29) ce que closePosition réaliserait (perte bornée à la mise)
    const pnlCol = pnlUsd >= 0 ? 'var(--up)' : 'var(--down)';
    const sideLabel = pos.side === 'long' ? '↑ LONG' : '↓ SHORT';
    const sideCol = pos.side === 'long' ? 'var(--up)' : 'var(--down)';
    const modeLabel = pos._voix === 'tendance' ? '📈 TENDANCE' : pos.auto ? '🤖 BOT' : '🔒 MAN';   // [GO CSS FINITIONS · 14/11/2026] (n° 88) la voix
    return `<div style="display:flex;align-items:center;gap:10px;padding:10px;margin-bottom:6px;background:var(--s2);border:1px solid var(--border);border-radius:10px;">
      <div style="flex:1;min-width:0;">
        <div style="display:flex;gap:6px;align-items:center;margin-bottom:3px;">
          <span style="font-size:11px;font-weight:700;color:${cfg?.color || 'var(--t1)'};">${pos.pair}</span>
          <span style="font-size:8px;padding:1px 5px;border-radius:4px;background:rgba(120,130,150,.15);color:var(--t2);font-weight:600;">${modeLabel}</span>
          <span style="font-size:9px;font-weight:700;color:${sideCol};">${sideLabel}</span>
        </div>
        <div style="font-size:9px;color:var(--t3);margin-bottom:2px;">Ouvert: ${fmtDT(pos.entryTs || pos.openedAt)}</div>
        <div style="display:flex;gap:8px;font-size:9px;color:var(--t3);">
          <span>Mise: $${Number(pos.stakeUsdt||0).toFixed(4)}</span>
          <span style="color:${pnlCol};font-weight:700;">${pnlUsd >= 0 ? '+' : '−'}$${Math.abs(pnlUsd).toFixed(2)} (${pnlPct.toFixed(2)}%)</span>
        </div>
      </div>
      <button onclick="confirmCloseOne('${pos.id}')" style="padding:8px 14px;background:rgba(255,61,107,.12);border:1px solid rgba(255,61,107,.35);border-radius:8px;color:var(--down);font-weight:700;font-size:10px;cursor:pointer;">Fermer</button>
    </div>`;
  }).join('');
}

function confirmCloseOne(id) {
  const pos = (S.openPositions || []).find(p => p.id === id);
  if(!pos) return;
  const ps = S.pairStates[pos.pair];
  const cur = ps?.price || pos.entryPrice;
  const pnlPct = pos.side === 'long'
    ? ((cur - pos.entryPrice) / pos.entryPrice) * 100
    : ((pos.entryPrice - cur) / pos.entryPrice) * 100;
  const pnlUsd = _posLatent(pos, cur).usd;   // [GO LEVIER · 18/10/2026] (ETAT n° 29) ce que closePosition réaliserait (perte bornée à la mise)
  // Appeler closePosition — botClose=false donc l'utilisateur peut fermer aussi les positions bot
  closePosition(id, false, { main: true });   // [GO TENDANCE RÉELLE · 12/11/2026] ton geste ferme aussi une position de la voix
  showToast(`⊗ ${pos.pair} ${pos.side.toUpperCase()} fermé · ${pnlUsd >= 0 ? '+' : ''}${fmt$(pnlUsd)}`, 2800, 'user');
  renderClosePositionsList();
  _updateCloseAllBadge();
  if(!S.openPositions.length) setTimeout(closeClosePositionsModal, 400);
}

function confirmCloseAll() {
  const positions = [...(S.openPositions || [])];
  if(positions.length === 0) { closeClosePositionsModal(); return; }
  let totalPnl = 0;
  positions.forEach(pos => {
    const ps = S.pairStates[pos.pair];
    const cur = ps?.price || pos.entryPrice;
    const pnlPct = pos.side === 'long'
      ? ((cur - pos.entryPrice) / pos.entryPrice) * 100
      : ((pos.entryPrice - cur) / pos.entryPrice) * 100;
    totalPnl += _posLatent(pos, cur).usd;   // [GO LEVIER · 18/10/2026] (ETAT n° 29) ce que closePosition réaliserait
    closePosition(pos.id, false, { main: true });   // [GO TENDANCE RÉELLE · 12/11/2026]
  });
  showToast(`⊗ ${positions.length} position(s) fermée(s) · ${totalPnl >= 0 ? '+' : ''}${fmt$(totalPnl)}`, 3500, 'user');
  S.chainLog.unshift({ icon:'⊗', desc:`Fermeture manuelle globale · ${positions.length} position(s) · ${totalPnl >= 0 ? '+' : ''}${fmt$(totalPnl)}`, hash:rndHash(), time:nowStr() });
  _updateCloseAllBadge();
  closeClosePositionsModal();
}

function _updateCloseAllBadge() {
  // [RESTAURÉ 05/08] Le badge ⊗ reflète UNIQUEMENT le mode affiché : pendant le multiplexeur
  // (window._bgResolve=true), une ouverture d'un mode de fond ne doit pas poser SON compteur.
  if (window._bgResolve === true) return;
  const btn   = document.getElementById('closeAllBtn');
  const glyph = document.getElementById('closeAllGlyph');
  const badge = document.getElementById('closeAllBadge');
  if(!badge) return;
  const n = (S.openPositions || []).length;
  if(n > 0) {
    // positions ouvertes : chiffre blanc centré + cercle rouge (classe active)
    badge.textContent = n;
    badge.style.display = 'flex';
    if(glyph) glyph.style.display = 'none';
    if(btn) { btn.classList.remove('empty'); btn.classList.add('active'); }
  } else {
    // aucune position : croix grise neutre (classe empty)
    badge.textContent = '0';   // reset : sinon l'ancien compteur restait lisible (Guardian) même masqué
    badge.style.display = 'none';
    if(glyph) glyph.style.display = 'flex';
    if(btn) { btn.classList.remove('active'); btn.classList.add('empty'); }
  }
}

// Expose globally
window.openClosePositionsModal = openClosePositionsModal;
window.closeClosePositionsModal = closeClosePositionsModal;
window.confirmCloseOne = confirmCloseOne;
window.confirmCloseAll = confirmCloseAll;

// ═══ POLITIQUE CAPITAL volet B (Rams 06/07) · DISPATCH DE FIN DE SESSION ═══
// Chaque minute, si le jour a change : la part "taxes" accumulee dans la
// reserve anti-negatif est transferee vers la reserve fiscale, correctement
// dispatchee (bornee a la reserve disponible), journalisee des deux cotes et
// signee dans le chainLog. Couvre aussi le rattrapage au boot si l'app etait
// fermee a minuit.
function _dispatchSessionTaxes() {
  try {
    if (typeof S === 'undefined' || !S) return;
    var _day = new Date().toDateString();
    if (S._taxDispatchDay === undefined) { S._taxDispatchDay = _day; return; }
    if (S._taxDispatchDay === _day) return;
    S._taxDispatchDay = _day;
    var part = Number(S.antiNegTaxPart || 0);
    if (!(part > 0)) return;
    var avail = Number(S.antiNegReserve || 0);
    var amount = Math.min(part, avail);
    if (!(amount > 0)) { S.antiNegTaxPart = 0; return; }
    S.antiNegReserve = avail - amount;
    S.antiNegTaxPart = part - amount;
    S.fiscalReserveAccount = (S.fiscalReserveAccount || 0) + amount;
    if(!S.fiscalReserveLog) S.fiscalReserveLog = [];
    S.fiscalReserveLog.unshift({ amount: amount, source: 'tax_session_dispatch', ts: Date.now() });
    if(S.fiscalReserveLog.length > 50) S.fiscalReserveLog.length = 50;
    if(!S.antiNegReserveLog) S.antiNegReserveLog = [];
    S.antiNegReserveLog.unshift({ amount: -amount, source: 'tax_session_dispatch', ts: Date.now() });
    if(S.antiNegReserveLog.length > 50) S.antiNegReserveLog.length = 50;
    try {
      if (S.chainLog) {
        S.chainLog.push({ icon: '\uD83C\uDFE6', desc: 'Fin de session \u00b7 taxes dispatch\u00e9es : ' + amount.toFixed(2) + ' $ \u2192 r\u00e9serve fiscale', hash: Math.random().toString(36).slice(2,8), time: new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
    } catch(e) {}
  } catch(e) {}
}
// ★ 26/07 perf : 1 min -> 10 min. Le dispatch ne se declenche qu'au CHANGEMENT
// DE JOUR : le verifier 1 440 fois par jour n'avait aucun sens.
setInterval(_dispatchSessionTaxes, 600000);

// [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) GARDE SUR L'ÉTAT des migrations « une fois » qui écrivent l'argent, l'historique ou les agents (02 ci-dessous,
// 03 _fleetTruthPurge, 09b2 _clearOrphanDebt et _fitnessRestore20260805). Avant : leur seul drapeau localStorage ; un localStorage perdu avec l'IndexedDB
// gardée → au démarrage elles tournaient sur le VRAI état relu (backup du 18/10 en vm : AA, EV et RE à 0 $, frais, journal et 10 fitness de bots réécrits).
// Désormais elles ne tournent que sur un état NEUF. État vécu = (1) relu du stockage : S._restoredSavedAt n'est posé que par loadState (09b2), après le choix
// d'un snapshot — une installation neuve sort avant (rien en IDB ni en LS, ou remise à zéro d'usine) ; ou (2) des données réelles : un trade clos, une
// position, un apport, de l'argent dans l'un des 3 portefeuilles, ou un agent jugé — tout est à zéro dans S (plus haut) et _freshWallet, moteur en pause.
function _oneShotEtatVecu() {
  try {
    if (typeof S === 'undefined' || !S) return '';
    if (S._restoredSavedAt !== undefined) return 'état relu du stockage' + (S._restoredSavedAt ? ' (sauvegardé le ' + String(S._restoredSavedAt).slice(0, 16).replace('T', ' ') + ')' : '');
    var ws = S.walletStore || {}, m, w, i, MODES = ['sim', 'paperReal', 'real'], NOM = { sim: 'AA', paperReal: 'EV', real: 'RE' };
    for (i = 0; i < MODES.length; i++) {
      m = MODES[i]; w = ws[m]; if (!w) continue;
      if ((Number(w.totalTrades) || 0) > 0 || (w.fees && (Number(w.fees.tradeCount) || 0) > 0)) return NOM[m] + ' a des trades';
      if ((w.openPositions || []).length) return NOM[m] + ' a une position';
      if ((Number(w.ownFundsInjected) || 0) > 0 || (w.ownFundsLog || []).length) return NOM[m] + ' a des apports';
      if ((Number(w.tradingAccount) || 0) > 0 || (Number(w.cashAccount) || 0) > 0) return NOM[m] + ' a de l\'argent';
    }
    if ((S.agents || []).some(function (a) { return a && Array.isArray(a._judgments) && a._judgments.length; })) return 'des agents ont déjà été jugés';
  } catch (e) {}
  return '';
}
// Vrai = la migration NE tourne PAS : l'état est vécu (drapeau posé, une ligne au journal). Faux = installation neuve : la migration fait ce qu'elle faisait.
function _oneShotEpargne(flag, nom) {
  var why = _oneShotEtatVecu();
  if (!why) return false;
  try { localStorage.setItem(flag, '1'); } catch (e) {}
  try { if (S.chainLog) { S.chainLog.push({ icon: '🛡', desc: 'Migration unique « ' + nom + ' » non rejouée : ' + why + ' — rien n\'est touché', hash: rndHash(), time: nowStr() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); } } catch (e) {}
  return true;
}
window._oneShotEtatVecu = _oneShotEtatVecu; window._oneShotEpargne = _oneShotEpargne;


// ════════════════════════════════════════════════════════════════════════
// [MIGRATION ÉTAGE 1 · 13/08/2026] Le backup du 13/08 a prouvé (ligne « 📊 Position
// 4/1 ») que le maxConcurrentPos=1 PERSISTÉ dans les snapshots écrasait le nouveau
// défaut 3 à chaque boot : l'étage 1 (décision Rams du 09/08) n'a jamais été actif
// en EV. Migration one-shot : après restauration, si la config restaurée vaut encore
// 1, elle passe à 3 — une fois, flag localStorage, journalisée. Un futur réglage
// manuel de Rams ne sera plus jamais écrasé.
(function _etage1Migration(){
  var FLAG = 'aura_etage1_maxpos3_20260813';
  var _t = 0;
  var _iv = setInterval(function(){
    _t++;
    var ready = false;
    try { ready = !!window._stateReady; } catch(e) {}
    if (!ready && _t < 240) return;
    clearInterval(_iv);
    try {
      // [GO TALENT · 20/10/2026] (ETAT n° 65) garde sur l'état comme les autres migrations « une fois » (n° 27) : un localStorage perdu avec l'IndexedDB
      // gardée ne réécrit plus un réglage VÉCU (un « 1 » choisi par Rams repassait à 3). État neuf : inchangé.
      if (localStorage.getItem(FLAG) || _oneShotEpargne(FLAG, 'étage 1 · positions simultanées · 13/08')) return;
      if (S && S.paperRealConfig && (S.paperRealConfig.maxConcurrentPos || 1) <= 1) {
        S.paperRealConfig.maxConcurrentPos = 3;
        if (S.chainLog) {
          S.chainLog.push({ icon:'📊', desc:'Étage 1 activé : maxConcurrentPos 1→3 (AA/EV) — la config persistée écrasait le défaut depuis le 09/08. RE reste verrouillé à 1.', hash:Math.random().toString(36).slice(2,8), time:new Date().toLocaleTimeString() });
          if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        }
        try { if (typeof showToast === 'function') showToast('📊 Étage 1 actif : 3 positions simultanées en AA/EV', 5000); } catch(e) {}
        try { if (typeof saveState === 'function') saveState(true); } catch(e) {}
      }
      localStorage.setItem(FLAG, '1');
    } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  }, 500);
})();


// ════════════════════════════════════════════════════════════════════════
// [RÉALIGNEMENT LEVIER · one-shot 15/08/2026] La dette auto-levier contractée sous
// l'ancienne formule (×10 caché) est réalignée sur la sémantique honnête : cible =
// capital propre × index. L'excédent est remboursé immédiatement dans la limite du
// trading disponible ; le reste est marqué dette orpheline (résorbée par P2/P4).
(function _levRealign(){
  var FLAG = 'aura_lev_realign_20260815';
  var _t = 0;
  var _iv = setInterval(function(){
    _t++;
    var ready = false;
    try { ready = !!window._stateReady; } catch(e) {}
    if (!ready && _t < 240) return;
    clearInterval(_iv);
    try {
      if (localStorage.getItem(FLAG) || _oneShotEpargne(FLAG, 'réalignement du levier · 15/08')) return;   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu : rien — avant : le drapeau seul
      localStorage.setItem(FLAG, '1');
      var idx = S.leverage || 0;
      var borrowed = S._autoLevBorrowed || 0;
      if (!(borrowed > 0)) return;
      var target = _tradingCapitalBase() * idx;
      var excess = borrowed - target;
      if (excess > 0.01) {
        var canRepay = Math.min(excess, S.tradingAccount || 0);
        S.tradingAccount   = Math.max(0, (S.tradingAccount || 0) - canRepay);
        S.leverageBorrowed = Math.max(0, (S.leverageBorrowed || 0) - canRepay);
        S._autoLevBorrowed = Math.max(0, borrowed - canRepay);
        if (S._autoLevBorrowed > target + 0.01) S._orphanDebtSince = Date.now();
        if (S.chainLog) {
          S.chainLog.push({ icon:'↩', desc:'Réalignement levier : ancienne formule ×10 corrigée · ' + canRepay.toFixed(2) + '$ remboursés (cible ×' + idx + ' = ' + target.toFixed(2) + '$' + (S._autoLevBorrowed > target + 0.01 ? ' · reste ' + (S._autoLevBorrowed - target).toFixed(2) + '$ en résorption' : '') + ')', hash:Math.random().toString(36).slice(2,8), time:new Date().toLocaleTimeString() });
          if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        }
        try { if (typeof syncLeverageReserve === 'function') syncLeverageReserve(); } catch(e) {}
        try { if (typeof saveState === 'function') saveState(true); } catch(e) {}
      }
    } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  }, 500);
})();

// [RÈGLE PERMANENTE, apprise 3 fois · 18/08] TOUT fix d'état s'applique PAR MODE sur
// walletStore (sim/paperReal/real) ET sur l'état vivant — jamais l'un sans l'autre.
(function _delev1808v2(){var F='aura_delev_20260818_v2',t=0;var iv=setInterval(function(){t++;
 var r=false;try{r=!!window._stateReady;}catch(e){}
 if(!r&&t<240)return;clearInterval(iv);
 try{if(localStorage.getItem(F)||_oneShotEpargne(F,'déleveraging v2 · 18/08'))return;localStorage.setItem(F,'1');   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu : rien — avant : le drapeau seul
  function fix(w,nom){if(!w)return null;var deb=w.leverageBorrowed||0;if(!(deb>0))return null;
   var pay=Math.min(deb,w.tradingAccount||0);
   w.tradingAccount=Math.max(0,(w.tradingAccount||0)-pay);
   w.leverageBorrowed=Math.max(0,deb-pay);w._autoLevBorrowed=w.leverageBorrowed;
   w.leverage=0;
   var eng=(w.openPositions||[]).reduce(function(a,p){return a+(Number(p.stakeUsdt)||0);},0);
   var eq=Math.max(0,(w.tradingAccount||0)+eng-(w.leverageBorrowed||0));
   w.leverageReserve=eq*10;
   return nom+': '+pay.toFixed(0)+'$ remboursés, fonds propres '+eq.toFixed(2)+'$';}
  var lignes=[];
  Object.keys(S.walletStore||{}).forEach(function(m){var L=fix(S.walletStore[m],m);if(L)lignes.push(L);});
  var Lv=fix(S,'mode courant');if(Lv)lignes.push(Lv);
  try{syncLeverageReserve();}catch(e){}
  if(S.chainLog&&lignes.length){S.chainLog.push({icon:'\u21a9',desc:'DÉLEVERAGING v2 (TOUS les modes) : '+lignes.join(' \u00b7 '),hash:rndHash(),time:nowStr()});if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100);}
  try{saveState(true);}catch(e){}
 }catch(e){try{window._decErr&&window._decErr(e)}catch(_e){}}},500);})();

// [SEED v4 · 23/08/2026, décision Rams] ZÉRO ABSOLU sur les TROIS modes — comptes,
// dettes, réserves, positions ET fonds propres (injections effacées). Rams réinjecte
// lui-même via le bouton FONDS PROPRES : tout capital futur naît de ses injections,
// circuit propre et traçable depuis le premier centime. Apprentissage conservé.
(function _seed2308v4(){var F='aura_seed_20260823_v4',t=0;var iv=setInterval(function(){t++;
 var r=false;try{r=!!window._stateReady;}catch(e){}
 if(!r&&t<240)return;clearInterval(iv);
 try{if(localStorage.getItem(F)||_oneShotEpargne(F,'SEED v4 · zéro absolu · 23/08'))return;localStorage.setItem(F,'1');   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu : rien — avant : le drapeau seul (les 3 portefeuilles à 0)
  function zero(w,nom){if(!w)return null;
   w.openPositions=[];w.cashAccount=0;w.tradingAccount=0;w.portfolio=0;w._startPortfolio=0;
   w.leverageBorrowed=0;w._autoLevBorrowed=0;w.leverage=0;w._autoLevBase=0;w.leverageReserve=0;
   w.antiNegReserve=0;w.antiNegTaxPart=0;w.fiscalReserveAccount=0;
   w.ownFundsInjected=0;w._ownFundsLegacyEUR=0;w.ownFundsLog=[];
   return nom+': zéro absolu';}
  var lignes=[];
  ['sim','paperReal','real'].forEach(function(m){var L=zero((S.walletStore||{})[m],m);if(L)lignes.push(L);});
  var Lv=zero(S,'mode courant');if(Lv)lignes.push(Lv);
  try{syncLeverageReserve();}catch(e){}
  if(S.chainLog){S.chainLog.push({icon:'\ud83c\udf31',desc:'SEED v4 · ZÉRO ABSOLU sur les 3 modes (fonds propres compris) \u00b7 injecte ton capital via FONDS PROPRES \u00b7 apprentissage conservé',hash:rndHash(),time:nowStr()});if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100);}
  try{if(typeof renderAll==='function')renderAll();}catch(e){}
  try{saveState(true);}catch(e){}
 }catch(e){try{window._decErr&&window._decErr(e)}catch(_e){}}},500);})();

// [RESET FEES · 23/08/2026] Les boutons du panneau ne couvrent pas le circuit des
// frais (S.fees : cumuls de frais, économies, P&L brut) — d'où les −107$ survivants
// et l'efficacité absurde après le reset manuel. Remise à zéro GÉNÉRIQUE de toute la
// structure fees (nombres→0, tableaux→vides, sous-objets parcourus), sur l'état
// vivant ET chaque mode du walletStore (règle par-mode).
(function _resetFees2308(){var F='aura_resetfees_20260823',t=0;var iv=setInterval(function(){t++;
 var r=false;try{r=!!window._stateReady;}catch(e){}
 if(!r&&t<240)return;clearInterval(iv);
 try{if(localStorage.getItem(F)||_oneShotEpargne(F,'remise à zéro des frais · 23/08'))return;localStorage.setItem(F,'1');   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu : rien — avant : le drapeau seul
  function zap(o,depth){if(!o||typeof o!=='object'||depth>3)return;
   Object.keys(o).forEach(function(k){var v=o[k];
    if(typeof v==='number')o[k]=0;
    else if(Array.isArray(v))o[k]=[];
    else if(v&&typeof v==='object')zap(v,(depth||0)+1);});}
  var n=0;
  if(S.fees){zap(S.fees,0);n++;}
  Object.keys(S.walletStore||{}).forEach(function(m){var w=S.walletStore[m];
   if(w&&w.fees){zap(w.fees,0);n++;}});
  if(S.chainLog&&n){S.chainLog.push({icon:'\ud83e\uddf9',desc:'Circuit frais remis à zéro ('+n+' structure(s), tous modes) — les cartes Frais/Rés. frais/P&L net/Efficacité repartent de zéro',hash:rndHash(),time:nowStr()});if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100);}
  try{if(typeof renderAll==='function')renderAll();}catch(e){}
  try{saveState(true);}catch(e){}
 }catch(e){try{window._decErr&&window._decErr(e)}catch(_e){}}},500);})();

// [RECALAGE BASELINE · 23/08/2026] Les points de départ (jour/semaine/_startPortfolio)
// avaient été mesurés SANS l'engagé (ancienne formule) → « +47% / +35$ » fantômes après
// l'unification. One-shot : recalés sur le portefeuille canonique, les 3 modes.
(function _rebase2308(){var F='aura_rebase_20260823',t=0;var iv=setInterval(function(){t++;
 var r=false;try{r=!!window._stateReady;}catch(e){}
 if(!r&&t<240)return;clearInterval(iv);
 try{if(localStorage.getItem(F)||_oneShotEpargne(F,'recalage des points de départ · 23/08'))return;localStorage.setItem(F,'1');   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu : rien — avant : le drapeau seul
  function rb(w){if(!w)return;var v=_computePortfolio(w);
   w._startPortfolio=v;if(w.pnlPeriod){w.pnlPeriod.todayStartPortfolio=v;w.pnlPeriod.weekStartPortfolio=v;}}
  Object.keys(S.walletStore||{}).forEach(function(m){rb(S.walletStore[m]);});
  rb(S);
  if(S.chainLog){S.chainLog.push({icon:'\ud83d\udccf',desc:'Baselines recalées sur le portefeuille canonique (3 modes) — les % du jour disent vrai',hash:rndHash(),time:nowStr()});if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100);}
  try{if(typeof renderAll==='function')renderAll();}catch(e){}
  try{saveState(true);}catch(e){}
 }catch(e){try{window._decErr&&window._decErr(e)}catch(_e){}}},500);})();

// [PURGE JOURNAL · 23/08/2026, ordre Rams] Les récits du journal de bord de l'ère
// boucle (juillet) avaient survécu à tous les resets (magasin dreamJournal jamais
// couvert). Purge one-shot des 3 modes + vivant ; le bouton reset le couvre désormais.
(function _purgeJournal2308(){var F='aura_purgejournal_20260823',t=0;var iv=setInterval(function(){t++;
 var r=false;try{r=!!window._stateReady;}catch(e){}
 if(!r&&t<240)return;clearInterval(iv);
 try{if(localStorage.getItem(F)||_oneShotEpargne(F,'purge du journal de bord · 23/08'))return;localStorage.setItem(F,'1');   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu : rien — avant : le drapeau seul
  var n=0;
  Object.keys(S.walletStore||{}).forEach(function(m){var w=S.walletStore[m];
   if(w&&w.dreamJournal&&w.dreamJournal.length){n+=w.dreamJournal.length;w.dreamJournal=[];}});
  if(S.dreamJournal&&S.dreamJournal.length){n+=S.dreamJournal.length;S.dreamJournal=[];}
  if(S.chainLog&&n){S.chainLog.push({icon:'\ud83e\uddf9',desc:'Journal de bord purgé ('+n+' récits de l\'ère boucle, 3 modes) — seuls les trades de l\'ère propre s\'y écriront',hash:rndHash(),time:nowStr()});if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100);}
  try{saveState(true);}catch(e){}
 }catch(e){try{window._decErr&&window._decErr(e)}catch(_e){}}},500);})();
