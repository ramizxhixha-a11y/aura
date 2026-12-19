// [DÉGEL DES VOIX · 02/10/2026] VERSION 20261002a · flux macro : chaque source a son heure (tFng, tCap) — une source muette ne passe plus pour fraîche parce que l'autre a répondu
// [MARCHÉ RÉPARÉ · 30/09/2026] VERSION 20260930a · à la naissance d'un génome : T$ du marché = fitness de naissance, gain et manches à zéro, génération suivante (une mise encore ouverte du génome retiré n'est ni payée ni rendue au nouveau-né, 03 _mktSettle)
// [OPÉRATEUR APPRIS · 28/09/2026] VERSION 20260928d · la naissance du génome prend la source choisie par la règle apprise pour CE siège (_evoOpPick, 03 : recombinaison + mutation / retour à la meilleure version passée / mutation seule) ; la source réellement appliquée est transmise à l'essai (et « forcée » : source nuisible appliquée faute d'autre choix sur ce siège) et écrite au journal
// [ÉVOLUTION APPRISE · 28/09/2026] VERSION 20260928c · triggerEvolution transmet à l'essai la fitness du siège À l'évolution, le déclencheur (opts.trig : A B C D E M) et si l'évolution est manuelle — l'observation de la règle apprise (03)
// [MARCHÉ LMSR À PART · 28/09/2026] VERSION 20260928b · à la naissance d'un génome (triggerEvolution) : portefeuille de marché = fitness de naissance, dépense de marché remise à zéro (a.lmsrWallet, a.lmsrSpent — 08)
// [BILAN AUX HORIZONS · 27/09/2026] VERSION 20260927k · évolution d'un siège : son bilan aux horizons (03 _vjReset) repart de zéro avec sa fenêtre de fitness
// [HORIZONS APPRIS · 27/09/2026] VERSION 20260927i · learnFromOpenPositions : une position ouverte sur un horizon prouvé (np._thX) n'est fermée ni par le trailing, ni par l'anti-zombie, ni par la bascule avant son horizon
// [DÉCISION COMMUNE · 27/09/2026] VERSION 20260927g · sortie « bascule » : relit la décision commune de la paire (10f ps._dc) au lieu du LMSR — mêmes seuils (≤ −0,30 contre un long, ≥ +0,30 contre un short)
// [SURVEILLANCE PERMANENTE · 27/09/2026] VERSION 20260927a · bandeau d'un bot sans acte jugé : affirmations en cours et trades ouverts (plus de « 30 min après »)
// [MASQUE CORRIGÉ · 26/09/2026] VERSION 20260926p · triggerEvolution(weak, opts) : opts.manual (« Faire évoluer maintenant », décision de Rams) passe outre le délai d'1 h, qui repart de là ; opts.quiet : pas de toast par évolution
// [MÉRITE DE L'ÉVOLUEUR · 26/09/2026] VERSION 20260926k · triggerEvolution ouvre un essai (ancien génome capturé AVANT la mutation) ; bandeau de l'Évolueur sans évolution jugée
// [MÉRITE DES BOTS · 26/09/2026] VERSION 20260926j · bandeau d'un bot sans acte vérifié : « aucun acte vérifié encore » + bilan des actes (S.botMerit)
// [PAGE AGENTS STABLE · 26/09/2026] VERSION 20260926i · page Agents stable : la liste n'est plus reconstruite toutes les 5 s (signature), une reconstruction garde barres, bandeaux, filtre et défilement ; badges et bandeau à place fixe ; historique de fitness sur changement ; sparklines redessinées seulement si la série change ; journal d'évolution et bannière de rêve réécrits seulement s'ils changent
// [MÉMOIRE DES BOTS · 26/09/2026] VERSION 20260926h · la carte d'un bot / du méta affiche sa VRAIE mémoire (fenêtre de jugements, interventions et apport de la flotte) à la place du bandeau vide (_botMemorySummary)
// [CONTEXTE 1 H / 4 H · 26/09/2026] VERSION 20260926e · _SEAT_DEF vrai pour macro / positionnement / contexte ; _seatLabelsSync au boot : type/source/nom des sièges convertis rétablis malgré l'instantané (09b2 recopie les anciens)
// [MACRO RÉEL · 26/09/2026] VERSION 20260926b · flux macro permanent (_macroFeedRefresh → S.macroFeed) : Fear & Greed, dominance BTC, cap 24 h
// [PRIX FIGÉ + PREUVE D'ACTION · 25/09/2026] VERSION 20260925a · l'anti-zombie s'efface devant une règle de gain armée ; sa sortie est marquée (zombie)
// [MÉNAGE · 23/09/2026] VERSION 20260923g · panneau Jumeau sans _totalCompounded ; reset EV/RE vide aussi la mémoire de la blacklist
// [MÉMOIRE DE LA BLACKLIST · 22/09/2026] VERSION 20260922c · retrait de l'apprentissage doux (écriture directe de fitness, écrasée par la fitness glissante)
// [PORTE DE SORTIE + PLANCHER TRAILING · 20/09/2026] VERSION 20260920a · l'escalier de sortie n'est plus derrière la porte des 0,5 % (le timer anti-zombie ne pouvait jamais se déclencher) ; plancher du trailing à la moitié du chemin
// [TRAILING PROPORTIONNEL · 19/09/2026] VERSION 20260919b · trailing stop proportionnel au TP ATR (_trailStopHit) : armé à 60 % du chemin, rend au plus 40 % du gain ou un quart de la distance
// [P&L AFFICHAGE · 17/09/2026] VERSION 20260917c · renderPairPnl : noms 18px (même police/couleurs), colonne 100px, mise 2 décimales + 🤖/👤, latent live coloré sous le cumul (spec Rams 13/09)
// [FITNESS GLISSANTE · 16/09/2026] VERSION 20260916c · fenêtre de jugements remise à zéro à la fusion
// [GÉNOME · 16/09/2026] VERSION 20260916b · triggerEvolution fait évoluer le GÉNOME du siège (_genomeEvolve) et pose la probation (_probationUntil)
// [1c-FULL · 16/09/2026] VERSION 20260916a · héritage complet : mémoire, agentPairSkill, discipleTaskSkill et regimeFitness restent avec le siège à la fusion ; fitness de naissance = max(350, moyenne des parents / 2) ; _onAgentEvolved(id, nom) sans copie
// [BUNKER EQUITY · 15/09/2026] VERSION 20260915d · le bunker mesure compte trading + valeur des positions ouvertes (_bkCapital), plus le compte seul : fin des fausses alertes « −15 % » à chaque fois que 3 positions sont ouvertes
// [1c-LITE · 15/09/2026] VERSION 20260915b · évolution 1/h (était 1/min), type/source du siège restaurés (_SEAT_DEF), regimeFitness du siège conservée (plus clonée des parents), rêve 1/jour (était 4 min)
// [1c-LITE · 15/09/2026] type/source d'origine des 21 sièges signal (littéral initial de 02) — la logique de vote est par id (03)
const _SEAT_DEF = {
  'macro_v1': { type: 'Indices·Marché', source: 'F&G·CoinGecko' },   // [CONTEXTE 1 H / 4 H · 26/09/2026] lit Fear & Greed + cap 24 h depuis 20260926b
  'fundamental_v1': { type: 'Futures·Levier', source: 'Binance Futures' },   // [CONTEXTE 1 H / 4 H · 26/09/2026] Positionnement depuis 20260926c
  'nlp_v1': { type: 'NLP·BERT-fin', source: 'News/Earnings' },
  'sentiment_v2': { type: 'NLP·BERT', source: 'Twitter/Reddit' },
  'volume_v1': { type: 'Stat·OBV', source: 'Binance/OB' },
  'volatility_v1': { type: 'Stat·GARCH', source: 'Price/Options' },
  'corr_v1': { type: 'Stat·PCA', source: 'Multi-Asset' },
  'geopolitic_v1': { type: 'Multi·Horizon', source: 'Binance 1h·4h' },   // [CONTEXTE 1 H / 4 H · 26/09/2026] Contexte 1h·4h depuis 20260926e
  'onchain_v1': { type: 'Graph·Anomaly', source: 'Etherscan/Glassn' },
  'security_v1': { type: 'Anomaly·Forta', source: 'Forta/CertiK' },
  'whale_v1': { type: 'On-Chain·L2', source: 'Mempool·DEX' },
  'breakout_v1': { type: 'Range·ATR', source: 'Price·Structure' },
  'harmonic_v1': { type: 'Multi·Align', source: 'Tech·Indicators' },
  'flow_v1': { type: 'L2·Microstruct', source: 'OrderBook·Depth' },
  'momentum_v1': { type: 'RSI·MACD·EMA', source: 'Price·Candles' },
  'mean_rev_v1': { type: 'Z-Score·Bands', source: 'Price·Variance' },
  'scalper_v2': { type: 'Momentum·5min', source: 'LMSR·Price' },
  'swing_v2': { type: 'Cycles·1h-4h', source: 'MACD·ADX' },
  'contrarian_v2': { type: 'Fade·Extremes', source: 'RSI·Sentiment' },
  'trend_v2': { type: 'ADX·EMA·Cross', source: 'Price·Structure' },
  'hedge_v2': { type: 'Risk·Off·Defender', source: 'Vol·Macro' }
};
window._SEAT_DEF = _SEAT_DEF;
// [MÉMOIRE DES BOTS · 26/09/2026] Les 10 bots et le méta n'ont jamais eu d'épisodes : learnFromOutcome (03) les juge (fitness glissante) et sort
// AVANT enrichMemory, et le chemin « top 5 à l'ouverture » les exclut. Leur carte montrait donc une mémoire vide (Rams 26/09 :
// « la mémoire des bots me semble quasi vide ») alors que leur vraie mémoire existe : la fenêtre de jugements (celle qui fait leur
// fitness) et, pour la flotte, les interventions réelles comptées et l'apport mesuré. Résumé PUR, affiché dans le bandeau mémoire.
function _botMemorySummary(a) {
  if (!a || !(a.isBot || a.isMeta)) return null;
  var js = Array.isArray(a._judgments) ? a._judgments : [];
  var W = (typeof _fitWindow === 'function') ? _fitWindow() : 60;
  var win = js.slice(-W), n = win.length, fav = 0, sw = 0, se = 0;
  win.forEach(function (j) { var up = !!(j && j.s > 0); if (up) fav++; var w = Number(j && j.w) || 0; sw += w; se += (up ? 1 : -1) * w; });
  var fb = (typeof S !== 'undefined' && S && S.botFleet) ? S.botFleet[a.id] : null;
  return { n: n, fav: fav, pct: n ? Math.round(100 * fav / n) : null, weighted: sw > 0 ? Math.round(100 * se / sw) / 100 : null, window: W,
           interventions: fb ? (Number(fb.contributions) || 0) : null, contrib: fb ? (Math.round((Number(fb.pnlContrib) || 0) * 100) / 100) : null };
}
window._botMemorySummary = _botMemorySummary;
// [CONTEXTE 1 H / 4 H · 26/09/2026] Les étiquettes d'un siège (type / source) décrivent SA LOGIQUE, qui est par id (03). Mais 09b2
// recopie name/emoji/type/source depuis l'instantané à chaque boot : les trois sièges convertis depuis le 26/09 (macro,
// positionnement, contexte) gardaient donc au DAO leurs anciennes étiquettes mensongères (« Linear·FRED / Fed/BCE/FMI »,
// « Quant·Alpha / Bloomberg », « LLM·GPT-4 / GDELT »). Après la restauration : type / source depuis _SEAT_DEF pour tout siège
// connu ; nom, emoji et domaine seulement si le siège porte encore l'ANCIEN nom littéral (un hybride garde son nom).
var _SEAT_RENAMES = {
  'EPS·P/E·EV':   { id: 'fundamental_v1', name: 'Positionnement', emoji: '💹', domain: 'positioning' },
  'Géopolitique': { id: 'geopolitic_v1',  name: 'Contexte 1h·4h', emoji: '🔭', domain: 'contexte' }
};
function _seatLabelsSync() {
  try {
    if (typeof S === 'undefined' || !S || !Array.isArray(S.agents)) return 0;
    var n = 0;
    S.agents.forEach(function (a) {
      if (!a || !a.id) return;
      var d = _SEAT_DEF[a.id];
      if (d && (a.type !== d.type || a.source !== d.source)) { a.type = d.type; a.source = d.source; n++; }
      var r = _SEAT_RENAMES[a.name];
      if (r && r.id === a.id) { a.name = r.name; a.emoji = r.emoji; a.domain = r.domain; n++; }
    });
    return n;
  } catch (e) { return 0; }
}
window._seatLabelsSync = _seatLabelsSync;
setTimeout(_seatLabelsSync, 15000);   // après la restauration de l'instantané (comme _migrateGbpToBnb, 11)
setTimeout(_seatLabelsSync, 60000);   // filet si la restauration a été lente (IndexedDB > 15 s vu au Guardian)
// [SKILL BORNÉ · 06/09/2026] VERSION 20260906i — triggerEvolution : reset agentPairSkill + discipleTaskSkill du siège recyclé après copie à l'héritier (fin de l'explosion exponentielle)
// [P0 RÉGIME UNIFIÉ · 05/09/2026] lectures de régime en direct via detectMarketRegime() (source unique, 02) ; fantôme S.regime (jamais écrit) supprimé.
// [PRIX HOLD FLUIDES · 02/08/2026] tous les prix affiches a 2 decimales (priceStr HOLD 3447, priceStr2, curStr badge, priceStr trades) au lieu de Math.floor -> SOL $73 devient $73.14 et les mouvements <$1 redeviennent visibles (avant "bloque a 73") · updater mort ac2_price_ (id inexistant) retire, le prix HOLD passe par ac2_px_
// [STABILITE CARTE ANALYSE · 02/08/2026] VALEUR & G/P NET : 2e setter concurrent (format -0.38%(-$0.0)) retire -> plus de clignotement toutes les sec ; setter unique a 2 decimales (VALEUR $x.xx, G/P "% net $") · prix (fmtP x3) affiches a 2 decimales au lieu de floores (ex $1 869 -> $1,869.50)
// [RENDU HOME RESILIENT · 05/08/2026] _qhErr : toute exception d'une section du rendu HOME
// est SIGNALEE dans le journal (⚠️ Rendu HOME · section : message, anti-spam 60 s) au lieu de
// mourir en silence — c'est ce silence qui a fait « disparaitre » chips + Derniers Trades.
function _qhErr(where, e){
  try{
    window.__qhErrLast = window.__qhErrLast || {};
    const k = where + ':' + (e && e.message);
    const now = Date.now();
    if(window.__qhErrLast[k] && now - window.__qhErrLast[k] < 60000) return;
    window.__qhErrLast[k] = now;
    if(typeof S !== 'undefined' && S && S.chainLog){
      S.chainLog.push({ icon:'\u26a0\ufe0f', desc:'Rendu HOME · '+where+' : '+((e&&e.message)||e), hash:Math.random().toString(36).slice(2,8), time:new Date().toLocaleTimeString() });
      if(S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
  }catch(_){}
}
// [MISE CARTE = ENGAGE REEL · 02/08/2026] la carte Analyse affiche la mise reellement engagee de la position ouverte (pos.stakeUsdt, ex 2.7496$) au lieu de la mise de base configuree (ps.stake, ex 10$) -> coherent avec la modale Fermer positions ; base affichee seulement si aucune position ouverte
// [FLOATS BRUTS WIDGET POSITION · 02/08/2026] mise/exposition affichees a 4 decimales (avant float brut 16 chiffres ex '$2.7495971107009507') dans ops-stake-val, total expose, ac-pos-stake et levStr ; levier a 2 decimales
// [REWARD MORT -> STREAK · 02/08/2026] page Agents : 'Reward'(totalReward, jamais incremente = mort) remplace par la serie 'streak' (vivante) · aligne/derive -> serie gagnante/perdante
// [DERNIERS TRADES · 01/08/2026] mise affichee a 4 decimales (avant t.stakeUsdt brut -> '$2.7555188052979953')
// [COHERENCE DECIMALES CARTES HOME · 31/07/2026] ENGAGE (capStaked, avant fmt$ floore -> '$2' vs exposition '$2.7563'), RES. FRAIS (qReserve, avant toFixed(0)) et P&L JOUR (qSessionPnl, avant toFixed(1) -> '-$0.0') passes a 2 decimales · MAX/LIBRE laisses entiers (plafonds en milliers)
// [AFFICHAGE P&L CUMULE · 31/07/2026] barres par paire : valeur P&L a 2 decimales (avant fmt$ arrondissait -0.05$ en '$-1' par Math.floor) + mise/exposition a 4 decimales (avant float brut a 16 chiffres)
// [OPTION A · 31/07/2026] bunker ne met PLUS le bot en pause (pauseBot supprime : config, action, garde 09c, toggle UI) -> reduit seulement les mises et continue en AUTO ; un mode en arriere-plan (EV/RE) ne peut plus rester bloque actif+paused sans etre leve · corrige EV mort depuis le 26/07
// [FIX] sortie auto du bunker : timer PERMANENT (avant : perdu au reload -> bunker AA coince actif+paused depuis le 02/07, bot bloque en ouverture) · 05/07/2026
// [SEPARATION COMPLETE 3 MODES · 02/07/2026] bunker PAR MODE : active/capRef/startCapital/pausedByBunker vivent dans le wallet du mode actif · plus de faux declenchement au switch · cle LS globale legacy supprimee
// [FIX] badge levier 'EMPRUNT BLOQUE' : cache par defaut a chaque rendu (ne reste plus affiche dans un mode sans emprunt) · 02/07/2026
// [FIX] bunker : pas de declenchement sans capital (evite le faux -100% apres reset) · 01/07/2026
// ════════════════════════════════════════════════════════════
// AURA8 — module consolidé 07/10 · maj 10/06/2026 (sync boutons répartition + total en $ + fonds propres €)
// Contient : v90-mode-bunker-sos, veille-news-sociale, v5-1-brain-network-interactivity-tap-toolt, all-pairs-lmsr-gauges, open-positions-summary-home-page-v3-4
// ════════════════════════════════════════════════════════════
// ═══ v90 · MODE BUNKER SOS ═══
// Se déclenche automatiquement quand le capital chute de X%
// Passe en mode ultra-conservateur : mises minimales, bots en veille,
// positions réduites au strict minimum, alerte Telegram

// ★ Timer de sortie auto PERMANENT (05/07/2026) · avant, le setInterval de
// _bkAutoCheck n'etait cree QUE dans activateBunker : apres un reload, un bunker
// actif restauré n'avait PLUS de timer -> il ne se levait JAMAIS (bunker AA
// coince actif+paused depuis le 02/07 malgre un capital remonte a +112%, et le
// bot bloque en ouverture). Le timer tourne desormais en continu ; _bkAutoCheck
// sort immediatement si aucun bunker n'est actif dans le mode courant.
// ★ ETAT BUNKER PAR MODE · vit dans le wallet du mode actif (accesseur S.bunker) :
// active / capRef / startCapital / triggerTs / pausedByBunker sont PAR MODE.
// -> un bunker declenche en AA ne s'affiche plus en EV/RE, et la reference de
//    capital d'un mode ne provoque plus de faux -90% dans un autre mode.
// La CONFIG (enabled, triggerDropPct, actions, seuils) reste globale (S.bunkerCfg).
function _bkState() {
  if (!S.bunker || typeof S.bunker !== 'object') S.bunker = { active:false, capRef:0, startCapital:0, triggerTs:0, pausedByBunker:false };
  return S.bunker;
}
try { localStorage.removeItem('aura_bunker_cap_ref_v90'); } catch(e) {}  // cle legacy GLOBALE supprimee (remplacee par S.bunker.capRef par mode)

// [GO RÉGLAGES · 14/10/2026] ETAT n° 13 et 14.
//  · « 📉 Réduire les mises » (action ON d'usine) et « Mises réduites à 5 % » RETIRÉS : activateBunker écrivait S.stakeConfig.defaultStake (objet jamais
//    créé), S.stakeUsdt et a.stake (champ qu'aucun agent n'a) — l'ouvreur (09c) ne lit aucun des trois (vm de l'audit du 13/10 : mise lue avant et après
//    identique). Le bunker annonçait « Mises réduites » sans rien réduire. Le brancher, ce serait un seuil posé à la main (−10 % → mises à 5 %) sur la
//    taille des mises de l'ouvreur : non fait, dit à Rams. Restent : l'alerte, le backup, Telegram, et « Fermer les positions » (OFF d'usine, par closePosition).
//  · Le réglage est SAUVEGARDÉ (09b1 → 09b2 _reglagesRelus) : avant, un bunker désactivé se réactivait à chaque relance. L'interrupteur écrit un booléen
//    (toggleBkEnabled) : updateBkParam en faisait 1 / 0.
//  · « 🧪 Simuler un déclenchement (test) » RETIRÉ : il déclenchait le VRAI bunker (backup, Telegram, et la fermeture de TOUTES les positions si l'action
//    était ON), avec un seuil lu dans une variable globale de passage.
function _bkGet() {
  if(!S.bunkerCfg) S.bunkerCfg = {
    enabled:        true,
    triggerDropPct: 10,   // % de chute pour déclencher
    actions: {
      closePositions: false,  // risqué — off par défaut
      sendTelegram: true,
      saveBackup:   true,
    },
    recoveryPct:    3,    // % de remontée pour sortir auto
  };
  return S.bunkerCfg;
}

// Initialiser la référence de capital
// ═══ [BUNKER EQUITY · 15/09/2026] LE BUNKER MESURE L'EQUITY, PAS LE COMPTE SEUL ═══
// Jusqu'ici la « chute de capital » était (référence − S.tradingAccount) / référence. Or la mise d'une position
// SORT du compte trading à l'ouverture et n'y revient qu'à la clôture : trois positions ouvertes = −27 $ « perdus »
// → « BUNKER : capital −15,2 % » le 15/09 23:00 avec une equity intacte (117 $), et l'action reduceMises appliquée
// sur une perte qui n'existait pas. Même défaut que le « portfolio » de l'accueil (AUDIT #23). Désormais le capital
// surveillé = compte trading + valeur courante des positions ouvertes du mode (repli : la mise). La référence, le
// seuil de déclenchement, la récupération et la bannière lisent tous cette même valeur.
// [GO LEVIER · 18/10/2026] … MOINS la dette versée en argent (02 _levCashDebt) : l'argent emprunté au trading n'est pas du capital — avant, rendre un
// emprunt au prêteur faisait « chuter » le capital et déclenchait le Bunker (−60 % sur une fermeture à l'équilibre, relecture du 18/10). Une position qui
// ne vaut plus rien compte 0 (avant : sa mise). Sans dette et sans position à 0 : inchangé.
function _bkCapital() {
  var acc = Number(S.tradingAccount) || 0, pos = 0;
  try { (S.openPositions || []).forEach(function(p){ if (!p) return; var v = Number(p.currentVal); pos += isFinite(v) && v >= 0 ? v : (Number(p.stakeUsdt) || 0); }); } catch(e) {}
  var debt = 0; try { debt = ((Number(S.leverageBorrowed) || 0) > 0 && typeof _levCashDebt === 'function') ? _levCashDebt(S, null) : 0; } catch(e) {}
  return debt > 0 ? acc + pos - debt : acc + pos;
}
window._bkCapital = _bkCapital;

function _bkInitCapRef() {
  const cap = _bkCapital();
  if(cap>0) {
    // v118 FIX · Toujours réinitialiser la référence au démarrage
    // Évite les déclenchements parasites basés sur des anciens highs de sessions précédentes
    // La référence repart du capital actuel → le bunker ne peut déclencher que sur une chute FUTURE
    _bkState().capRef = cap;
  }
}

function _bkGetCapRef() {
  return _bkState().capRef || 0;
}

// Vérifier si le bunker doit se déclencher
function checkBunker() {
  const cfg = _bkGet();

  // FIX · PAS DE CAPITAL => PAS DE BUNKER.
  // Sans argent sur le compte trading, le calcul (capRef-cap)/capRef donne un
  // faux -100% et declenche le bunker a tort (ex: juste apres un reset). On
  // leve un bunker eventuellement actif et on efface la reference perimee pour
  // qu'une future injection reparte proprement.
  const cap = _bkCapital();
  if(cap <= 0) {
    if(_bkState().active) { try { exitBunker(); } catch(e){} }
    _bkState().capRef = 0;
    return;
  }

  if(!cfg.enabled || _bkState().active) return;

  let capRef = _bkGetCapRef();
  if(capRef <= 0) {
    // Premiere reference de CE mode : on la pose au capital courant.
    // La chute ne peut se mesurer qu'a partir du prochain passage (chute FUTURE).
    _bkState().capRef = cap;
    return;
  }

  const dropPct = (capRef-cap)/capRef*100;

  if(dropPct >= cfg.triggerDropPct) {
    activateBunker(dropPct);
  }
  // Mettre à jour la référence si le capital monte (nouveau high) — du mode actif
  if(cap > capRef) {
    _bkState().capRef = cap;
  }
}
window.checkBunker = checkBunker;

function activateBunker(dropPct) {
  const cfg = _bkGet();
  var _bst = _bkState();
  if(_bst.active) return;
  _bst.active      = true;
  _bst.triggerTs   = Date.now();
  _bst.startCapital= _bkCapital();
  const dropStr   = (dropPct||0).toFixed(1);

  // Actions immédiates — le bunker ne met JAMAIS le bot en pause (Option A) et laisse le bot continuer en AUTO, avec ses mises habituelles
  // ([GO RÉGLAGES · 14/10/2026] la « réduction des mises » n'a jamais agi : retirée). Il ne peut donc pas piéger un mode en arrière-plan (EV/RE).
  if(cfg.actions.closePositions) {
    try { urgenceCloseAll?.(); } catch(e) {}
  }
  if(cfg.actions.saveBackup) {
    // [GO RÉGLAGES · 14/10/2026] « 💾 Sauvegarder un backup » : un VRAI backup dans l'historique (Réglages › HISTORIQUE DES BACKUPS, RESTAURER).
    // Avant : _abExecute (06) ne faisait qu'une sauvegarde ordinaire (saveState) — aucun point de retour (relecture adverse du 14/10).
    // Rangé avec les AUTO (7 gardés) : il ne chasse ni tes 5 backups manuels ni les 3 « avant import ».
    try { if (typeof _buildFullBackup === 'function' && typeof _saveBackupToDB === 'function') _saveBackupToDB(_buildFullBackup('Bunker · capital -' + dropStr + '% · ' + new Date().toLocaleString('fr-FR'), 'auto')); } catch(e) {}
  }
  if(cfg.actions.sendTelegram) {
    try { tgOnUrgence?.(`🚨 BUNKER : capital chute de ${dropStr}% · $${(_bkCapital()).toFixed(2)} (compte + positions)`); } catch(e) {}
  }

  // Bannière
  document.getElementById('bunkerBanner')?.classList.add('show');
  document.getElementById('pages')?.style.setProperty('padding-top','28px');
  _bkUpdateBanner();

  // Vibration et son
  try { navigator.vibrate?.([500,100,500,100,500]); } catch(e) {}
  try { if(typeof playSound==='function') playSound('urgence'); } catch(e) {}

  // Toast
  showToast(`🚨 BUNKER activé — Capital -${dropStr}%`, 5000, 'warn');
  S.chainLog = S.chainLog||[];
  S.chainLog.push({icon:'🚨',desc:`BUNKER: capital -${dropStr}% ($${(_bkCapital()).toFixed(2)} compte + positions) · actions ${Object.entries(cfg.actions).filter(([,v])=>v).map(([k])=>k).join(',')}`,hash:Math.random().toString(36).slice(2,8),time:new Date().toLocaleTimeString()});

  renderBunkerSection();
}
window.activateBunker = activateBunker;
setInterval(function(){ try { _bkAutoCheck(); } catch(e) {} }, 60000);

// Check auto sortie
function _bkAutoCheck() {
  const cfg    = _bkGet();
  if(!_bkState().active) return;
  _bkUpdateBanner();
  const cap    = _bkCapital();
  const start  = _bkState().startCapital||cap;
  if(start>0 && (cap-start)/start*100 >= cfg.recoveryPct) {
    showToast(`✅ Capital récupéré +${cfg.recoveryPct}% — Bunker levé automatiquement`, 3500, 'win');
    exitBunker();
  }
}

function _bkUpdateBanner() {
  const cfg    = _bkGet();
  const capRef = _bkGetCapRef();
  const cap    = _bkCapital();
  const drop   = capRef>0?(capRef-cap)/capRef*100:0;
  const infoEl = document.getElementById('bunkerInfo');
  if(infoEl) infoEl.textContent = `Capital -${drop.toFixed(1)}% depuis la référence · $${cap.toFixed(0)}`;
}

function exitBunker() {
  const cfg = _bkGet();

  // Restaurer mises
  (S.agents||[]).forEach(a=>{
    if(a._bunkerOrigStake) { a.stake=a._bunkerOrigStake; delete a._bunkerOrigStake; }
    delete a._bunkerPaused;
  });

  // Nouvelle référence = capital actuel (du mode actif)
  const cap = _bkCapital();
  if(cap>0) _bkState().capRef = cap;

  var _bstx = _bkState();
  _bstx.active = false;
  document.getElementById('bunkerBanner')?.classList.remove('show');
  document.getElementById('pages')?.style.removeProperty('padding-top');
  showToast('🏳️ Mode Bunker levé — Capital référence réinitialisé', 3000, 'win');
  renderBunkerSection();
}
window.exitBunker = exitBunker;

function toggleBkAction(key) {
  const cfg = _bkGet();
  cfg.actions[key] = !cfg.actions[key];
  renderBunkerSection();
}
window.toggleBkAction = toggleBkAction;

function updateBkParam(key, val) {
  const cfg = _bkGet();
  cfg[key] = parseFloat(val)||0;
  renderBunkerSection();
}
window.updateBkParam = updateBkParam;

function toggleBkEnabled() {   // [GO RÉGLAGES · 14/10/2026] un booléen (updateBkParam écrivait 1 / 0)
  const cfg = _bkGet();
  cfg.enabled = !cfg.enabled;
  renderBunkerSection();
}
window.toggleBkEnabled = toggleBkEnabled;

// Vérification automatique toutes les 2min
setInterval(()=>{ try { checkBunker(); } catch(e){}; }, 120000);
// Init référence au démarrage
setTimeout(()=>{ _bkInitCapRef(); _bkGet(); if(_bkState().active){ document.getElementById('bunkerBanner')?.classList.add('show'); document.getElementById('pages')?.style.setProperty('padding-top','28px'); } }, 2000);

function renderBunkerSection() {
  const el  = document.getElementById('bunkerSection');
  if(!el) return;
  const cfg = _bkGet();
  const _bact = _bkState().active;   // etat PAR MODE (le badge ACTIF ne concerne que le mode courant)
  const capRef = _bkGetCapRef();
  const cap    = _bkCapital();   // [GO RÉGLAGES · 14/10/2026] le même capital que le déclencheur : compte et positions ouvertes ; avant : le compte seul
  const dropPct= capRef>0?(capRef-cap)/capRef*100:0;
  const trigColor = dropPct >= cfg.triggerDropPct ? 'var(--down)' : dropPct >= cfg.triggerDropPct*0.7 ? 'var(--gold)' : 'var(--up)';

  el.innerHTML = `
    <div class="bk-section">
      <div class="bk-title">🚨 Mode Bunker SOS
        <span style="font-size:8px;color:${_bact?'var(--down)':'var(--t3)'};font-weight:400;">${_bact?'ACTIF':'En veille'}</span>
      </div>

      <!-- Status -->
      <div class="bk-status">
        <div style="font-size:28px;margin-bottom:6px;">${_bact?'🚨':(cfg.enabled?'🛡️':'⏸')}</div>
        <div style="font-size:${_bact?14:11}px;font-weight:900;color:${_bact?'var(--down)':'var(--t1)'};">${_bact?'BUNKER ACTIVÉ':(cfg.enabled?'Protection active':'Protection désactivée')}</div>
        <div style="font-size:9px;color:var(--t3);margin-top:4px;">
          Référence capital : $${capRef.toFixed(0)} · Actuel : $${cap.toFixed(0)}
        </div>
        <div style="font-size:11px;font-weight:700;margin-top:4px;color:${trigColor};">
          Chute actuelle : ${dropPct.toFixed(1)}% / seuil ${cfg.triggerDropPct}%
        </div>
        ${_bact?`
        <button onclick="exitBunker()" style="margin-top:8px;padding:6px 16px;border-radius:7px;background:rgba(255,61,107,.12);border:1px solid rgba(255,61,107,.3);color:var(--down);font-size:10px;font-weight:700;cursor:pointer;font-family:inherit;">🏳️ Lever le bunker</button>`:''}
      </div>

      <!-- Toggle principal -->
      <div style="display:flex;align-items:center;gap:10px;background:var(--s2);border-radius:8px;padding:8px 10px;margin-bottom:10px;">
        <div style="flex:1;">
          <div style="font-size:11px;font-weight:700;color:var(--t1);">Activation automatique</div>
          <div style="font-size:8px;color:var(--t3);">Déclenché si capital chute de ${cfg.triggerDropPct}%</div>
        </div>
        <button onclick="toggleBkEnabled();"
          style="padding:5px 12px;border-radius:7px;font-size:10px;font-weight:700;cursor:pointer;font-family:inherit;
                 background:${cfg.enabled?'rgba(255,61,107,.12)':'rgba(255,255,255,.06)'};
                 border:1px solid ${cfg.enabled?'rgba(255,61,107,.3)':'var(--border)'};
                 color:${cfg.enabled?'var(--down)':'var(--t3)'};">
          ${cfg.enabled?'✅ Actif':'Activer'}
        </button>
      </div>

      <!-- Paramètres -->
      <div style="font-size:9px;color:var(--t3);margin-bottom:5px;">Paramètres</div>
      ${[
        {k:'triggerDropPct', lbl:'Seuil déclenchement', unit:'%', min:3, max:50, step:1},
        {k:'recoveryPct',    lbl:'Remontée auto-sortie', unit:'%', min:1, max:20, step:1},
      ].map(p=>`<div class="bk-trigger-row">
        <span style="color:var(--t2);min-width:110px;">${p.lbl}</span>
        <input type="range" class="bk-slider" min="${p.min}" max="${p.max}" step="${p.step}"
          value="${cfg[p.k]||0}" oninput="updateBkParam('${p.k}',this.value);document.getElementById('bkV_${p.k}').textContent=this.value+' ${p.unit}';">
        <span id="bkV_${p.k}" style="font-size:9px;font-family:var(--font-mono);min-width:38px;text-align:right;color:var(--down);">${cfg[p.k]} ${p.unit}</span>
      </div>`).join('')}

      <!-- Actions -->
      <div style="font-size:9px;color:var(--t3);margin:8px 0 5px;">Actions au déclenchement</div>
      ${[
        {k:'closePositions', lbl:'🛑 Fermer les positions (risqué)'},
        {k:'sendTelegram',   lbl:'📲 Alerter via Telegram'},
        {k:'saveBackup',     lbl:'💾 Sauvegarder un backup'},
      ].map(a=>`<div class="bk-action">
        <span style="flex:1;color:var(--t2);">${a.lbl}</span>
        <button onclick="toggleBkAction('${a.k}')"
          style="padding:3px 10px;border-radius:6px;font-size:9px;font-weight:700;cursor:pointer;font-family:inherit;
                 background:${cfg.actions[a.k]?'rgba(255,61,107,.12)':'rgba(255,255,255,.06)'};
                 border:1px solid ${cfg.actions[a.k]?'rgba(255,61,107,.3)':'var(--border)'};
                 color:${cfg.actions[a.k]?'var(--down)':'var(--t3)'};">
          ${cfg.actions[a.k]?'✅ ON':'OFF'}
        </button>
      </div>`).join('')}

      <div style="font-size:8px;color:var(--t3);margin-top:6px;text-align:center;">
        Vérification automatique toutes les 2min · Sortie auto si capital remonte ${cfg.recoveryPct}%
      </div>
    </div>`;
}
window.renderBunkerSection = renderBunkerSection;



// Fermer le mode cinéma si touche Escape
document.addEventListener('keydown', e=>{ if(e.key==='Escape'&&_cinActive) closeCinema(); });



// Auto-sync au démarrage
setTimeout(()=>{ try { memRecordSession(); } catch(e){}; }, 3000);






// Vérifier au démarrage si les vacances sont actives
setTimeout(()=>{
  const cfg = _vacGet();
  if(cfg.active) {
    document.getElementById('vacancesBanner')?.classList.add('show');
    document.getElementById('pages')?.style.setProperty('padding-top','28px');
    _vacUpdateBanner();
    _vacTimer = setInterval(_vacDailyCheck, 3600000);
  }
}, 500);


// Auto-fetch au premier rendu
setTimeout(()=>{ try { _lbFetchBenchmarks().then(renderLeaderboardSection); } catch(e){} }, 1500);


// Hook dans renderHome pour mettre à jour le widget si ouvert







// Auto-fetch au premier chargement de l'onglet Analytics
setTimeout(()=>{ try { refreshPriceHist(false); } catch(e){} }, 2000);








// ═══ v64 · AVATAR PERSONNALISÉ ═══
// Emoji + couleur + pseudo + rang basé sur les performances réelles
// Affiché dans l'en-tête, les exports, le dashboard public

const _AV_EMOJIS = [
  '🦁','🐯','🦅','🦊','🐺','🦋','🦄','🐉','🤖','👾',
  '🎯','⚡','🔥','💎','🚀','🌙','⭐','🏆','💀','🎭',
  '🧠','🌊','🎮','🎪','🦸','🕵️','🧙','🥷','🤺','🎲',
];

const _AV_COLORS = [
  '#38d4f5','#00e87a','#ff3d6b','#f5c842','#a855f7',
  '#f97316','#ec4899','#06b6d4','#84cc16','#ef4444',
  '#8b5cf6','#14b8a6',
];

// Rang automatique basé sur les performances
function _avComputeRank() {
  const n  = S.totalTrades||0;
  const wr = n>0?Math.round((S.winTrades||0)/n*100):0;
  const totalPnl = Object.values(S.pairStates||{}).reduce((s,ps)=>s+(ps.totalPnlUsd||0),0);
  const m  = typeof computeAdvancedMetrics==='function'?computeAdvancedMetrics():null;
  const sharpe = m?.sharpe||0;

  // Score combiné
  const score = (wr*0.4) + (Math.min(n,200)/200*100*0.2) + (Math.min(Math.max(totalPnl,0),1000)/1000*100*0.2) + (Math.min(Math.max(sharpe,0),3)/3*100*0.2);

  if(score>=85) return {rank:'LÉGENDE',emoji:'👑',col:'#f5c842',next:'Tu es au sommet.'};
  if(score>=70) return {rank:'MAÎTRE',emoji:'💎',col:'#a855f7',next:`${Math.ceil(85-score)} pts pour LÉGENDE`};
  if(score>=55) return {rank:'EXPERT',emoji:'🔥',col:'#f97316',next:`${Math.ceil(70-score)} pts pour MAÎTRE`};
  if(score>=40) return {rank:'AVANCÉ',emoji:'⚡',col:'#38d4f5',next:`${Math.ceil(55-score)} pts pour EXPERT`};
  if(score>=25) return {rank:'INTERMÉDIAIRE',emoji:'🌱',col:'#00e87a',next:`${Math.ceil(40-score)} pts pour AVANCÉ`};
  return {rank:'DÉBUTANT',emoji:'🐣',col:'#9ca3af',next:`${Math.ceil(25-score)} pts pour INTERMÉDIAIRE`};
}

function _avGet() {
  if(!S.avatar) S.avatar = {
    emoji: _AV_EMOJIS[0],
    color: _AV_COLORS[0],
    pseudo: 'AURA Trader',
    showInHeader: true,
  };
  return S.avatar;
}

function setAvEmoji(emoji) {
  const av = _avGet();
  av.emoji = emoji;
  _avUpdateHeader();
  renderAvatarSection();
}
window.setAvEmoji = setAvEmoji;

function setAvColor(color) {
  const av = _avGet();
  av.color = color;
  _avUpdateHeader();
  renderAvatarSection();
}
window.setAvColor = setAvColor;

function updateAvPseudo() {
  const av  = _avGet();
  const el  = document.getElementById('avPseudoInput');
  if(el) av.pseudo = el.value.trim().slice(0,25)||'AURA Trader';
  _avUpdateHeader();
  // Sync avec dashboard public
  if(S.dashPublic) S.dashPublic.nickname = av.pseudo;
}
window.updateAvPseudo = updateAvPseudo;

function _avUpdateHeader() {
  const av = _avGet();
  // Mettre à jour le logo si possible
  const logo = document.querySelector('.logo-text, #logoArea, .header-logo');
  if(logo) logo.title = av.pseudo;
  // Mettre à jour versionDisplay avec le pseudo
  const vd = document.getElementById('versionDisplay');
  if(vd && av.showInHeader) vd.title = av.emoji+' '+av.pseudo;
}

function renderAvatarSection() {
  const el  = document.getElementById('avatarSection');
  if(!el) return;
  const av  = _avGet();
  const rank= _avComputeRank();
  const n   = S.totalTrades||0;
  const wr  = n>0?Math.round((S.winTrades||0)/n*100):0;
  const totalPnl = Object.values(S.pairStates||{}).reduce((s,ps)=>s+(ps.totalPnlUsd||0),0);

  // Hall of fame (top agents comme "compagnons")
  const topAgents = [...(S.agents||[])].sort((a,b)=>(b.fitness||0)-(a.fitness||0)).slice(0,3);

  el.innerHTML = `
    <div class="av-section">
      <div class="av-title">🎭 Avatar Personnalisé</div>

      <!-- Aperçu -->
      <div class="av-preview">
        <div class="av-circle" style="background:${av.color}22;border-color:${av.color};">
          ${av.emoji}
          <div style="position:absolute;bottom:-4px;right:-4px;font-size:14px;">${rank.emoji}</div>
        </div>
        <div class="av-name" style="color:${av.color};">${av.pseudo}</div>
        <span class="av-badge" style="background:${rank.col}18;color:${rank.col};">
          ${rank.rank}
        </span>
        <div style="font-size:8px;color:var(--t3);margin-top:6px;">
          ${n} trades · ${wr}% WR · ${totalPnl>=0?'+':''}$${totalPnl.toFixed(2)} net
        </div>
        <div style="font-size:8px;color:var(--t3);margin-top:2px;">${rank.next}</div>
      </div>

      <!-- Pseudo -->
      <div style="font-size:9px;color:var(--t3);margin-bottom:4px;">Ton pseudo</div>
      <input class="av-input" id="avPseudoInput" type="text" maxlength="25"
        value="${av.pseudo}" onchange="updateAvPseudo()" placeholder="Ton nom de trader">

      <!-- Choix emoji -->
      <div style="font-size:9px;color:var(--t3);margin-bottom:6px;">Ton emoji</div>
      <div class="av-grid">
        ${_AV_EMOJIS.map(e=>`
          <button class="av-emoji-btn ${e===av.emoji?'active':''}" onclick="setAvEmoji('${e}')"
            style="${e===av.emoji?'background:rgba(56,212,245,.12);':''}">
            ${e}
          </button>`).join('')}
      </div>

      <!-- Choix couleur -->
      <div style="font-size:9px;color:var(--t3);margin-bottom:6px;">Ta couleur</div>
      <div class="av-color-grid">
        ${_AV_COLORS.map(col=>`
          <div class="av-color-btn ${col===av.color?'active':''}"
            style="background:${col};${col===av.color?'border-color:var(--t1);':''}"
            onclick="setAvColor('${col}')"></div>`).join('')}
      </div>

      <!-- Rang & progression -->
      <div style="font-size:9px;color:var(--t3);margin-bottom:6px;">Rangs disponibles</div>
      ${[
        {r:'DÉBUTANT',e:'🐣',c:'#9ca3af',req:'Commencer à trader'},
        {r:'INTERMÉDIAIRE',e:'🌱',c:'#00e87a',req:'Score ≥ 25'},
        {r:'AVANCÉ',e:'⚡',c:'#38d4f5',req:'Score ≥ 40'},
        {r:'EXPERT',e:'🔥',c:'#f97316',req:'Score ≥ 55'},
        {r:'MAÎTRE',e:'💎',c:'#a855f7',req:'Score ≥ 70'},
        {r:'LÉGENDE',e:'👑',c:'#f5c842',req:'Score ≥ 85'},
      ].map(rk=>`<div class="av-hof">
        <span style="font-size:18px;">${rk.e}</span>
        <div style="flex:1;">
          <span style="font-weight:700;color:${rk.c};">${rk.r}</span>
          <div style="font-size:8px;color:var(--t3);">${rk.req}</div>
        </div>
        ${rk.r===rank.rank?`<span class="av-rank-badge" style="background:${rk.c}18;color:${rk.c};">ACTIF</span>`:''}
      </div>`).join('')}

      <!-- Top agents compagnons -->
      ${topAgents.length>0?`
      <div style="font-size:9px;color:var(--t3);margin:8px 0 5px;">Tes agents compagnons</div>
      ${topAgents.map(a=>`<div style="display:flex;align-items:center;gap:8px;padding:5px 0;font-size:10px;">
        <span style="font-size:18px;">${a.emoji||'🤖'}</span>
        <span style="font-weight:700;color:var(--t1);">${a.name||'—'}</span>
        <span style="flex:1;"></span>
        <span style="font-family:var(--font-mono);font-size:9px;color:var(--ice);">${Math.floor(a.fitness||0)} T$</span>
      </div>`).join('')}`:''}
    </div>`;
}
window.renderAvatarSection = renderAvatarSection;
// ═══ v65 · CITATIONS MOTIVATIONNELLES ═══
// 50 citations triées par contexte (victoire, défaite, discipline, risk, patience)
// Citation du jour déterministe + aléatoire + adaptée au contexte AURA

const _CITATIONS = [
  // 🏆 Victoire / Performance
  {text:"Le secret du succès, c'est de savoir quelque chose que personne d'autre ne sait.",author:"Aristote Onassis",cat:"victoire"},
  {text:"Chaque trade gagnant est la preuve que ton système fonctionne. Fais-lui confiance.",author:"AURA ∞",cat:"victoire"},
  {text:"La confiance se construit un trade à la fois.",author:"Mark Douglas",cat:"victoire"},
  {text:"Les marchés récompensent la patience et punissent l'impatience.",author:"Warren Buffett",cat:"victoire"},
  {text:"Une série de victoires ne vient pas du talent, elle vient du process.",author:"AURA ∞",cat:"victoire"},
  {text:"Le succès est la somme de petits efforts répétés jour après jour.",author:"Robert Collier",cat:"victoire"},
  {text:"Gagne avec humilité. Chaque marché peut te surprendre demain.",author:"AURA ∞",cat:"victoire"},

  // 💪 Discipline / Méthode
  {text:"Les amateurs espèrent. Les professionnels travaillent.",author:"Garry Kasparov",cat:"discipline"},
  {text:"Un plan sans exécution est un rêve. Une exécution sans plan est un cauchemar.",author:"AURA ∞",cat:"discipline"},
  {text:"La discipline est le pont entre les objectifs et les résultats.",author:"Jim Rohn",cat:"discipline"},
  {text:"Suis ton système même quand tu n'en as pas envie. C'est exactement là que les profits se cachent.",author:"AURA ∞",cat:"discipline"},
  {text:"Les marchés ne bougent pas selon tes émotions. Adapte-toi.",author:"George Soros",cat:"discipline"},
  {text:"Chaque règle de trading que tu brises coûte de l'argent.",author:"Alexander Elder",cat:"discipline"},
  {text:"La consistance est plus précieuse que la perfection.",author:"AURA ∞",cat:"discipline"},
  {text:"La patience n'est pas passive. C'est la forme la plus haute d'action.",author:"Lao Tseu",cat:"discipline"},

  // 📉 Après une perte
  {text:"Une perte n'est qu'un coût d'apprentissage que tu ne payeras pas deux fois.",author:"AURA ∞",cat:"perte"},
  {text:"Il n'existe pas de trader gagnant qui n'ait jamais perdu.",author:"Paul Tudor Jones",cat:"perte"},
  {text:"Ce n'est pas combien tu perds qui compte, c'est combien tu gardes.",author:"Warren Buffett",cat:"perte"},
  {text:"Après chaque tempête, le soleil revient. Reste dans le jeu.",author:"AURA ∞",cat:"perte"},
  {text:"Un professionnel accepte la perte. Un amateur la nie.",author:"Mark Douglas",cat:"perte"},
  {text:"La résilience est le vrai edge du trader.",author:"AURA ∞",cat:"perte"},
  {text:"Protège ton capital. Il te permettra de trader un autre jour.",author:"Jesse Livermore",cat:"perte"},
  {text:"La perte fait partie du jeu. Ce qui compte, c'est ton espérance mathématique sur mille trades.",author:"AURA ∞",cat:"perte"},

  // ⚖️ Gestion du risque
  {text:"La règle n°1 : ne jamais perdre d'argent. Règle n°2 : ne jamais oublier la règle n°1.",author:"Warren Buffett",cat:"risque"},
  {text:"Le risque vient de ne pas savoir ce que tu fais.",author:"Warren Buffett",cat:"risque"},
  {text:"Size your position like you know you might be wrong.",author:"Ray Dalio",cat:"risque"},
  {text:"Survivre est la priorité. Les profits viennent ensuite.",author:"AURA ∞",cat:"risque"},
  {text:"Ne risque jamais ce que tu ne peux pas te permettre de perdre.",author:"Nick Leeson",cat:"risque"},
  {text:"Un bon risk management permet de revenir jouer demain.",author:"AURA ∞",cat:"risque"},
  {text:"La différence entre un trader et un joueur : la gestion du risque.",author:"AURA ∞",cat:"risque"},

  // 🧠 Psychologie / Mindset
  {text:"Tes émotions sont les meilleurs indicateurs à contre-suivre.",author:"AURA ∞",cat:"mindset"},
  {text:"Le marché est un transfert d'argent des impatients vers les patients.",author:"Warren Buffett",cat:"mindset"},
  {text:"Ton pire ennemi en trading, c'est toi-même.",author:"Jesse Livermore",cat:"mindset"},
  {text:"Quand tu veux forcer un trade, c'est souvent le signal de ne rien faire.",author:"AURA ∞",cat:"mindset"},
  {text:"Le calme est l'arme secrète du trader.",author:"AURA ∞",cat:"mindset"},
  {text:"L'ego est le plus grand ennemi du trading.",author:"Ray Dalio",cat:"mindset"},
  {text:"Trade ce que tu vois, pas ce que tu crois.",author:"AURA ∞",cat:"mindset"},
  {text:"Un trader sans journal est un médecin sans dossier patient.",author:"AURA ∞",cat:"mindset"},

  // 🚀 Crypto / Innovation
  {text:"Bitcoin est l'internet de l'argent.",author:"Andreas Antonopoulos",cat:"crypto"},
  {text:"Le crypto ne dort jamais. Mais toi, tu devrais.",author:"AURA ∞",cat:"crypto"},
  {text:"La volatilité n'est pas un bug, c'est une feature.",author:"AURA ∞",cat:"crypto"},
  {text:"Dans le crypto, la patience est mesurée en cycles de halving.",author:"AURA ∞",cat:"crypto"},
  {text:"Le marché crypto amplifie tout : les gains, les pertes et les émotions.",author:"AURA ∞",cat:"crypto"},
  {text:"HODLer sans comprendre, c'est parier. Trader avec un système, c'est investir.",author:"AURA ∞",cat:"crypto"},

  // ✨ Inspirationnelles
  {text:"Ce que tu répètes chaque jour devient ce que tu es.",author:"AURA ∞",cat:"inspiration"},
  {text:"Le meilleur moment pour commencer était hier. Le deuxième meilleur moment, c'est maintenant.",author:"Proverbe chinois",cat:"inspiration"},
  {text:"La route du succès est toujours en construction.",author:"Lily Tomlin",cat:"inspiration"},
  {text:"Chaque expert était un jour un débutant.",author:"Helen Hayes",cat:"inspiration"},
  {text:"Les opportunités ne se perdent pas. Elles vont simplement à quelqu'un d'autre.",author:"AURA ∞",cat:"inspiration"},
];

let _citCurrentIdx = 0;
let _citFilter     = 'all';

// Citation du jour (déterministe par date)
function _citOfDay() {
  const dayNum = Math.floor(Date.now()/86400000);
  return _CITATIONS[dayNum % _CITATIONS.length];
}

// Citation adaptée au contexte AURA
function _citContextual() {
  const n  = S.totalTrades||0;
  const wr = n>0?Math.round((S.winTrades||0)/n*100):0;
  const lastTrades = Object.values(S.pairStates||{}).flatMap(ps=>
    (ps.trades||[]).filter(t=>_isCloseRow(t)&&t.ts).sort((a,b)=>b.ts-a.ts).slice(0,3)   // [GO ALERTES 2 · 14/11/2026] (n° 81) toutes les fermetures, voix et urgence comprises (02 _isCloseRow)
  );
  const recentLoss = lastTrades.filter(t=>(t.pnlUsdt||0)<0).length;

  // Choisir la catégorie selon le contexte
  let cat = 'mindset';
  if(n===0)          cat = 'inspiration';
  else if(recentLoss>=2) cat = 'perte';
  else if(wr>=65)        cat = 'victoire';
  else if(wr<45&&n>10)   cat = 'discipline';
  else                   cat = ['mindset','risque','crypto','discipline'][Math.floor(Math.random()*4)];

  const pool = _CITATIONS.filter(c=>c.cat===cat);
  return pool[Math.floor(Math.random()*pool.length)] || _CITATIONS[0];
}

function nextCitation() {
  const pool = _citFilter==='all' ? _CITATIONS : _CITATIONS.filter(c=>c.cat===_citFilter);
  _citCurrentIdx = (_citCurrentIdx+1) % pool.length;
  renderCitationSection();
}
window.nextCitation = nextCitation;

function prevCitation() {
  const pool = _citFilter==='all' ? _CITATIONS : _CITATIONS.filter(c=>c.cat===_citFilter);
  _citCurrentIdx = (_citCurrentIdx-1+pool.length) % pool.length;
  renderCitationSection();
}
window.prevCitation = prevCitation;

function setCitFilter(f) {
  _citFilter    = f;
  _citCurrentIdx= 0;
  renderCitationSection();
}
window.setCitFilter = setCitFilter;

function shareCitation() {
  const pool = _citFilter==='all' ? _CITATIONS : _CITATIONS.filter(c=>c.cat===_citFilter);
  const cit  = pool[_citCurrentIdx]||pool[0];
  const text = `"${cit.text}"\n— ${cit.author}\n\n📊 AURA ∞ Trading`;
  if(navigator.share) {
    navigator.share({text}).catch(()=>{});
  } else if(navigator.clipboard) {
    navigator.clipboard.writeText(text).then(()=>_showCitToast('📋 Citation copiée !'));
  }
}
window.shareCitation = shareCitation;

function _showCitToast(msg) {
  const el = document.getElementById('citToast');
  const tx = document.getElementById('citToastText');
  if(!el||!tx) return;
  tx.textContent = msg;
  el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'), 2500);
}

// Afficher citation aléatoire comme toast (appelable depuis partout)
function showMotivationalQuote() {
  const cit = _citContextual();
  _showCitToast(`"${cit.text.slice(0,80)}${cit.text.length>80?'…':''}" — ${cit.author}`);
}
window.showMotivationalQuote = showMotivationalQuote;

// Afficher une citation après chaque trade gagnant
const _origCheckBadges = typeof checkBadges==='function' ? checkBadges : null;
function renderCitationSection() {
  const el = document.getElementById('citationSection');
  if(!el) return;

  const pool = _citFilter==='all' ? _CITATIONS : _CITATIONS.filter(c=>c.cat===_citFilter);
  const idx  = _citCurrentIdx % pool.length;
  const cit  = pool[idx] || _CITATIONS[0];
  const daily= _citOfDay();
  const ctx  = _citContextual();

  const catColors = {victoire:'var(--up)',discipline:'var(--ice)',perte:'var(--t3)',risque:'var(--down)',mindset:'var(--pur)',crypto:'var(--gold)',inspiration:'#ec4899'};
  const catEmojis = {victoire:'🏆',discipline:'⚖️',perte:'💪',risque:'🛡️',mindset:'🧠',crypto:'₿',inspiration:'✨',all:'📖'};
  const col  = catColors[cit.cat]||'var(--t1)';

  el.innerHTML = `
    <div class="cit-section">
      <div class="cit-title">💬 Citations Motivationnelles
        <span style="font-size:8px;color:var(--t3);font-weight:400;">${_CITATIONS.length} citations</span>
      </div>

      <!-- Citation du jour pour le contexte -->
      <div class="cit-daily-card">
        <div style="font-size:8px;color:var(--pur);font-weight:700;margin-bottom:6px;">🌟 Pour toi en ce moment</div>
        <div style="font-size:11px;font-style:italic;color:var(--t1);line-height:1.5;margin-bottom:4px;">"${ctx.text}"</div>
        <div style="font-size:8px;color:var(--t3);">— ${ctx.author}</div>
      </div>

      <!-- Filtres catégories -->
      <div class="cit-filter-row">
        ${['all','victoire','discipline','perte','risque','mindset','crypto','inspiration'].map(f=>`
          <button class="cit-filter ${_citFilter===f?'active':''}" onclick="setCitFilter('${f}')">
            ${catEmojis[f]||'📖'} ${f==='all'?'Toutes':f.charAt(0).toUpperCase()+f.slice(1)}
          </button>`).join('')}
      </div>

      <!-- Citation principale -->
      <div class="cit-main">
        <span class="cit-category" style="background:${col}18;color:${col};">${catEmojis[cit.cat]} ${cit.cat}</span>
        <div class="cit-text">"${cit.text}"</div>
        <div class="cit-author">— ${cit.author}</div>
      </div>

      <!-- Navigation + partage -->
      <div class="cit-btn-row">
        <button class="cit-btn" onclick="prevCitation()">◀ Préc.</button>
        <button class="cit-btn" onclick="shareCitation()" style="background:rgba(167,139,250,.08);border-color:rgba(167,139,250,.25);color:var(--pur);">📤 Partager</button>
        <button class="cit-btn" onclick="nextCitation()">Suiv. ▶</button>
      </div>

      <!-- Citation du jour -->
      <div style="background:rgba(56,212,245,.04);border:1px solid rgba(56,212,245,.1);border-radius:8px;padding:8px 10px;">
        <div style="font-size:8px;color:var(--ice);font-weight:700;margin-bottom:4px;">📅 Citation du jour</div>
        <div style="font-size:10px;font-style:italic;color:var(--t2);line-height:1.4;">"${daily.text}"</div>
        <div style="font-size:8px;color:var(--t3);margin-top:3px;">— ${daily.author}</div>
      </div>

      <div style="font-size:8px;color:var(--t3);text-align:center;margin-top:8px;">
        ${idx+1}/${pool.length} · Une citation apparaît aussi après chaque trade gagnant 🏆
      </div>
    </div>`;
}
window.renderCitationSection = renderCitationSection;











// Init : afficher bouton PiP
setTimeout(()=>{ document.getElementById('pipBtnOpen')?.classList.add('show'); }, 1000);







// ═══ v48 · THEME SWITCHER ═══
let _tsOpen = false;

function toggleTsSwitcher() {
  _tsOpen = !_tsOpen;
  const menu = document.getElementById('themeSwitcherMenu');
  if(menu) menu.classList.toggle('show', _tsOpen);
  if(_tsOpen) _updateTsMenu();
}
window.toggleTsSwitcher = toggleTsSwitcher;

function closeTsSwitcher() {
  _tsOpen = false;
  const menu = document.getElementById('themeSwitcherMenu');
  if(menu) menu.classList.remove('show');
}
window.closeTsSwitcher = closeTsSwitcher;

function _updateTsMenu() {
  const cur    = S.uiSettings?.theme || 'nuit';
  const autoOn = S.uiSettings?.themeAuto || false;
  // Marquer le thème actif
  ['nuit','aube','jour','deep'].forEach(k=>{
    const el = document.getElementById('ts-'+k);
    if(el) el.classList.toggle('active', cur===k);
  });
  const autoEl = document.getElementById('ts-auto');
  if(autoEl) {
    autoEl.classList.toggle('active', autoOn);
    autoEl.textContent = (autoOn ? '✅ ' : '') + '🌓 Auto';
  }
  // Emoji bouton selon thème actuel
  const icons = { nuit:'🌙', aube:'🌆', jour:'☀️', deep:'🌑' };
  const btn = document.getElementById('themeSwitcherBtn');
  if(btn) btn.textContent = icons[cur] || '🎨';
}
window._updateTsMenu = _updateTsMenu;

// Fermer si clic en dehors
document.addEventListener('click', e=>{
  if(_tsOpen && !document.getElementById('themeSwitcher')?.contains(e.target)) closeTsSwitcher();
});

// Hook dans applyTheme pour mettre à jour le bouton
const _origApplyTheme = typeof applyTheme==='function' ? applyTheme : null;
if(_origApplyTheme) {
  window.applyTheme = function(key, save) {
    _origApplyTheme(key, save);
    setTimeout(_updateTsMenu, 50);
  };
}

// Init bouton au démarrage
setTimeout(_updateTsMenu, 500);




// [GO OUTILS · 18/10/2026] ETAT n° 33 · avant : ~100 lignes de DOM de l'APPLI collées dans le gabarit (widget compact, bannière vacances,
// « Moment de grâce », écran anti-revenge, mode cinéma, bannière bunker avec des boutons vers des fonctions absentes de la fenêtre) s'imprimaient
// sous le rapport ; « P&L Net » était brut ; table par paire « undefined » (corrigé à la source : 05 _getWeekTrades joint la paire) ; et
// window.open + print() dans l'app Android. Désormais : gabarit seul, libellés vrais, écriture par 05 _outilsPrintable.
// [GO NETTOYAGE · 18/10/2026] (ETAT n° 39) une fermeture d'urgence est marquée « 🆘 URGENCE » au détail des trades (05 _outilsClosedTrades la compte) ; avant : absente
function exportHebdoPdf(offset) {
  const { trades, monday, sunday, oldest } = _getWeekTrades(offset);
  const stats = _analyzeWeek(trades, monday, sunday);
  const fmtDate = d => d.toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'});
  const now = new Date();

  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">
<title>AURA — Résumé semaine ${fmtDate(monday)}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Segoe UI',Arial,sans-serif;color:#111;background:#fff;padding:15mm;font-size:10pt;}
h1{font-size:18pt;font-weight:900;color:#0a0a1a;margin-bottom:4px;}
h2{font-size:11pt;font-weight:700;color:#1a1a2e;margin:14px 0 6px;border-bottom:2px solid #e5e7eb;padding-bottom:3px;}
.kpi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0;}
.kpi{background:#f8fafc;border:1px solid #e5e7eb;border-radius:8px;padding:8px;text-align:center;}
.kpi-val{font-size:15pt;font-weight:800;display:block;}
.kpi-lbl{font-size:7pt;color:#6b7280;text-transform:uppercase;letter-spacing:.06em;margin-top:2px;}
table{width:100%;border-collapse:collapse;margin:8px 0;font-size:9pt;}
th{background:#1a1a2e;color:#fff;padding:5px 8px;text-align:left;font-size:8pt;}
td{padding:4px 8px;border-bottom:1px solid #f1f5f9;}
tr:nth-child(even) td{background:#f8fafc;}
.win{color:#16a34a;font-weight:700;} .loss{color:#dc2626;font-weight:700;}
.insight{background:#f0f9ff;border:1px solid #bae6fd;border-radius:6px;padding:8px 10px;font-size:9pt;margin:8px 0;line-height:1.6;}
.footer{margin-top:20px;padding-top:8px;border-top:1px solid #e5e7eb;font-size:7pt;color:#9ca3af;display:flex;justify-content:space-between;}
@media print{body{padding:8mm;}}
</style></head><body>
<h1>AURA ∞ — Résumé hebdomadaire</h1>
<p style="color:#6b7280;font-size:9pt;margin-bottom:16px;">
  Semaine du ${fmtDate(monday)} au ${fmtDate(sunday)} · mode ${_outilsModeName(S.tradingMode)} · P&L BRUT (avant frais) · Généré le ${now.toLocaleDateString('fr-FR')}
  ${isFinite(oldest) && oldest > monday.getTime() ? `<br>⚠ Semaine incomplète : l'historique est coupé paire par paire ; toutes les paires ne sont complètes qu'à partir du ${new Date(oldest).toLocaleDateString('fr-FR')}.` : ''}
</p>
<h2>📊 Performance de la semaine</h2>
<div class="kpi-grid">
  <div class="kpi"><span class="kpi-val" style="color:${stats.totalPnl>=0?'#16a34a':'#dc2626'};">${stats.totalPnl>=0?'+':''}$${stats.totalPnl.toFixed(2)}</span><span class="kpi-lbl">P&L brut</span></div>
  <div class="kpi"><span class="kpi-val" style="color:${(stats.wr||0)>=0.55?'#16a34a':'#dc2626'};">${stats.wr!==null?Math.round(stats.wr*100)+'%':'—'}</span><span class="kpi-lbl">Win Rate</span></div>
  <div class="kpi"><span class="kpi-val">${stats.n}</span><span class="kpi-lbl">Trades</span></div>
  <div class="kpi"><span class="kpi-val" style="color:#16a34a;">+$${stats.avgWin.toFixed(2)}</span><span class="kpi-lbl">Gain moyen</span></div>
  <div class="kpi"><span class="kpi-val" style="color:#dc2626;">-$${stats.avgLoss.toFixed(2)}</span><span class="kpi-lbl">Perte moyenne</span></div>
  <div class="kpi"><span class="kpi-val">${stats.avgWin>0&&stats.avgLoss>0?(stats.avgWin/stats.avgLoss).toFixed(2):'—'}</span><span class="kpi-lbl">R/R Ratio</span></div>
</div>
<h2>₿ Par paire</h2>
<table><tr><th>Paire</th><th>Trades</th><th>WR%</th><th>P&L brut $</th></tr>
${stats.pairRanked.map(([pair,p])=>`<tr><td><b>${pair}</b></td><td>${p.count}</td><td class="${p.count>0&&p.wins/p.count>=0.55?'win':'loss'}">${p.count>0?Math.round(p.wins/p.count*100)+'%':'—'}</td><td class="${p.pnl>=0?'win':'loss'}">${p.pnl>=0?'+':''}$${p.pnl.toFixed(2)}</td></tr>`).join('')}
</table>
<h2>💡 Insights automatiques</h2>
<div class="insight">${stats.insights.map(i=>`<div>▸ ${i}</div>`).join('')}</div>
<h2>📈 Détail des trades</h2>
<table><tr><th>#</th><th>Date</th><th>Paire</th><th>Côté</th><th>P&L brut $</th><th>Résultat</th></tr>
${trades.map((t,i)=>`<tr><td>${i+1}</td><td>${t.ts?new Date(t.ts).toLocaleString('fr-FR'):(t.time||'—')}</td><td>${t.pair||'—'}</td><td>${t.side==='buy'?'LONG':'SHORT'}</td><td class="${(t.pnlUsdt||0)>=0?'win':'loss'}">${(t.pnlUsdt||0)>=0?'+':''}$${(t.pnlUsdt||0).toFixed(2)}</td><td class="${(t.pnlUsdt||0)>=0?'win':'loss'}">${(t.pnlUsdt||0)>=0?'✅ WIN':'❌ LOSS'}${t.urgence?' · 🆘 URGENCE':''}</td></tr>`).join('')}
</table>
<div class="footer"><span>AURA ∞ — Adaptive Universal Risk Architect</span><span>Rapport automatique</span></div>
</body></html>`;

  return _outilsPrintable(html, 'AURA_hebdo_' + _modeLab(S.tradingMode), 'Résumé hebdo');
}
window.exportHebdoPdf = exportHebdoPdf;


// ═══ PANNEAU OUTILS AVANCÉS ═══
let _outilsTab = 'ui';

const _OUTILS_TABS = {
  ui: {
    label: '🎨 UI',
    sections: [
      { id:'nightModeSection', render:'renderNightModeSection', init:null },
      { id:'zenSection',       render:'renderZenSection',       init:null },
      { id:'badgesSection',     render:'renderBadgesSection',     init:null },
      { id:'avatarSection',      render:'renderAvatarSection',      init:null },
      { id:'cinemaSection',     render:'renderCinemaSection',     init:null },
      { id:'vacancesSection',    render:'renderVacancesSection',    init:null },
      { id:'compactWidgetSection', render:'renderCompactWidgetSection', init:null },
      { id:'soundSection',      render:'renderSoundSection',      init:null },
      { id:'citationSection',    render:'renderCitationSection',    init:null },
      // (GO DÉMO · 12/10/2026 · VERSION 20261012a) « Mode Démo » (demoSection) et, plus haut, « Multi-compte » (multiCompteSection) sont retirés de cet onglet avec leur code (05) : l'un écrivait un compte fictif, l'autre un compte vierge, dans le vrai portefeuille
      { id:'dashPublicSection',  render:'renderDashPublicSection',  init:null },
      { id:'fundManagerSection',  render:'renderFundManagerSection',  init:null },
      { id:'widgetSection',       render:'renderWidgetSection',       init:null },
      { id:'pipSection',          render:'renderPipSection',          init:null },
      { id:'aodSection',          render:'renderAodSection',          init:null },
      { id:'gsSection',           render:'renderGsSection',           init:null },
      { id:'apiSection',          render:'renderApiSection',          init:null },
    ]
  },
  analytics: {
    label: '📊 Analytics',
    sections: [
      { id:'riskScoreSection',  render:'renderRiskScoreSection',  init:null },
      { id:'graceSection',      render:'renderGraceSection',      init:null },
      { id:'weatherSection',    render:'renderWeatherSection',    init:null },
      { id:'memorySection',     render:'renderMemorySection',     init:null },
      { id:'conscienceSection',  render:'renderConscienceSection',  init:null },
      { id:'leaderboardSection', render:'renderLeaderboardSection', init:null },
      { id:'priceHistSection',  render:'renderPriceHistSection',  init:null },
      // [GO NETTOYAGE · 18/10/2026] (registre G4 n° 21) 2e entrée « riskScoreSection » retirée — avant : même id deux fois (1re div rendue deux fois, 2e vide)
      { id:'btcImpactSection',  render:'renderBtcImpactSection',  init:null },
      { id:'corrSection',         render:'renderCorrSection',         init:null },
      { id:'calSection',          render:'renderCalSection',          init:null },
      { id:'newsScoreSection',    render:'renderNewsScoreSection',    init:null },
      { id:'feeAnalysisSection',  render:'renderFeeAnalysisSection',  init:null },
      { id:'patternSection',      render:'renderPatternSection',      init:null },
      { id:'fiscalSection',       render:'renderFiscalSection',       init:null },
      { id:'coachSection',        render:'renderCoachSection',        init:null },
      { id:'pairScoreSection',    render:'renderPairScoreSection',    init:null },
      { id:'heatmapSection',      render:'renderHeatmapSection',      init:null },
      { id:'drawdownSection',     render:'renderDrawdownSection',     init:null },
      { id:'mlPredSection',       render:'renderMlPredSection',       init:null },
      { id:'sentimentNewsSection',render:'renderSentimentNewsSection',init:null },
      { id:'replaySection',       render:'renderReplaySection',       init:null },
      { id:'whatifSection',       render:'renderWhatifSection',        init:null },
      { id:'agentLetterSection',  render:'renderAgentLetterSection',   init:null },
    ]
  },
  agents: {
    label: '🤖 Agents',
    sections: [
      { id:'agentHistorySection', render:'renderAgentHistorySection', init:null },
      { id:'learningAccelSection',render:'renderLearningAccelSection',init:null },
      { id:'stratCompSection',    render:'renderStratCompSection',    init:null },
    ]
  },
  trading: {
    label: '⚡ Trading',
    sections: [
      { id:'timingOptSection',    render:'renderTimingOptSection',    init:null },
      { id:'pyramideSection',     render:'renderPyramideSection',     init:null },
      { id:'sortiePartiSection',  render:'renderSortiePartiSection',  init:null },
      { id:'trailingStopSection', render:'renderTrailingStopSection', init:null },
      { id:'hedgeAutoSection',    render:'renderHedgeAutoSection',    init:null },
    ]
  },
  alertes: {
    label: '🔔 Alertes',
    sections: [
      { id:'priceAlertSection',    render:'renderPriceAlertSection',   init:null },
      { id:'alertsSection2',      render:'renderAlertsSection',       init:null },
      { id:'anomalySection2',     render:'renderAnomalySection',      init:null },
      { id:'bunkerSection',     render:'renderBunkerSection',     init:null },
      { id:'antiRevengeSection',  render:'renderAntiRevengeSection',  init:null },
      { id:'telegramSection',   render:'renderTelegramSection',   init:null },
      { id:'fatigueBotSection',   render:'renderFatigueBotSection',   init:null },
    ]
  },
  // [GO OUTILS · 18/10/2026] ETAT n° 33 · onglet rouvert (bouton dans AURA8_v118.html) après correction de ses outils (banc-outils.js,
  // rejeu/sonde_outils.js). RETIRÉS de l'onglet (leur code, laissé sans appelant, est retiré à son tour par [GO NETTOYAGE · 18/10/2026] — avant : « leur code reste en place sans appelant ») :
  //  · « Paper Ultra » (paperUltraSection) : interrupteur absent, curseurs désactivés, frictions appliquées à AUCUN trade (seul appelant :
  //    l'aperçu 06 simulateRealisticTrade). Les brancher sur les ouvertures changerait les trades → porte TALENT / SOURCE (CLAUDE.md règle 10) ;
  //  · « Coffre » (vaultSection) : le chiffrement de l'état réel plante (RangeError dès ~200 Ko, l'état fait plusieurs Mo) et ses deux
  //    restaurations faisaient Object.assign(S, …) — les 3 portefeuilles, AUTO / MANU, les agents remplacés sans la liste blanche des imports ;
  //  · « Auto-backup » (autoBackupSection) : emplacements effacés à chaque rendu, interrupteur et heure lus par rien, « backup manuel » = la
  //    sauvegarde ordinaire. Les vraies sauvegardes : Guardian (toutes les 3 h, Download/AURA) et Réglages › « 📦 Sauvegardes & Restauration » ;
  //  · la 2e entrée « calcSection » (même id deux fois : la 1re div rendue deux fois, la 2e vide).
  // [BANDEAU DANS OUTILS · 06/12/2026] onglet « 🖥 Serveur » (écran seulement, 19-cerveau) : le bandeau du serveur est dans #outilsServeur, hors de #outilsContent
  serveur: {
    label: '🖥 Serveur',
    sections: []
  },
  outils: {
    label: '🛠 Outils',
    sections: [
      { id:'whatifSection',       render:null, init:'initWhatIfSection' },
      { id:'backtestSection',     render:null, init:'initBacktestSection' },
      { id:'replaySection',       render:null, init:'initReplaySection' },
      { id:'urgenceSection',       render:'renderUrgenceSection',      init:null },
      { id:'stressTestSection',    render:'renderStressTestSection',   init:null },
      { id:'adnSection',         render:'renderAdnSection',         init:null },
      { id:'calcSection',       render:'renderCalcSection',       init:null },
      { id:'diffSection',       render:'renderDiffSection',       init:null },
      { id:'pdfReportSection2',   render:'renderPdfReportSection',    init:null },
      { id:'xlExportSection',      render:'renderXlExportSection',      init:null },
      { id:'hebdoSection',          render:'renderHebdoSection',          init:null },
    ]
  },
};

function openOutils(tab) {
  _outilsTab = tab || 'analytics';
  const panel = document.getElementById('outilsPanel');
  if(panel) panel.classList.add('show');
  try { if (typeof window._outilsLisible === 'function') window._outilsLisible(); } catch(e) {}   // [GO CORRECTION · 06/12/2026] le contenu déjà là (panneau rouvert)
  // [BANDEAU DANS OUTILS · 06/12/2026] l'onglet marqué = l'onglet ouvert (avant : le dernier touché restait marqué à la réouverture)
  try { document.querySelectorAll('.outils-tab').forEach(b => b.classList.toggle('active', (b.getAttribute('onclick') || '').indexOf("'" + _outilsTab + "'") >= 0)); } catch(e) {}
  _renderOutilsTab();
}
window.openOutils = openOutils;

function closeOutils() {
  const panel = document.getElementById('outilsPanel');
  if(panel) panel.classList.remove('show');
}
window.closeOutils = closeOutils;

function switchOutilsTab(tab, btn) {
  _outilsTab = tab;
  // Mettre à jour les boutons
  document.querySelectorAll('.outils-tab').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  _renderOutilsTab();
}
window.switchOutilsTab = switchOutilsTab;

// [GO CORRECTION · 06/12/2026] LISIBILITÉ des Outils Avancés (Rams 06/12 : « affichages tablette et GSM » ; 13/11 : « affichages faciles et reposants à
// lire ») — sonde_ecrans (backup du jour) : 514 textes sous 10 px dans 📊 Analytics, 247 dans 🛠 Outils, 222 dans 🎨 UI (7 à 9 px, tailles écrites EN DUR
// dans les gabarits de chaque section), 433 dans les Réglages à 412 px (échelle --fs-7/8/9 : 7 à 9 px sur un téléphone). Plancher : 10 px = le plus petit corps de l'échelle de l'app (--fs-10 = clamp(0,625 rem…), css/01-base.css).
// Une passe quand une section s'affiche : toutes les tailles LUES d'abord, puis les écritures (pas d'aller-retour de style par élément) ; chaque
// élément vu une fois (data-lisible). Rien d'autre ne change (couleurs, mise en page, contenus).
(function _outilsLisible(){
  var MIN_PX = 10, t = 0, obs = null;
  // les deux panneaux denses : Outils Avancés (#outilsContent, panneau ouvert) et Réglages (#settingsBackdrop, 03 openSettingsModal : 433 textes sous 10 px à 412 px)
  function racines() {
    var r = [], p = document.getElementById('outilsPanel'), c = document.getElementById('outilsContent'), b = document.getElementById('settingsBackdrop');
    if (p && c && p.classList.contains('show')) r.push(c);
    if (b && b.classList.contains('active')) r.push(b);
    return r;
  }
  function passe() {
    t = 0;
    var R = racines(), a = [];
    for (var j = 0; j < R.length; j++) { var L = R[j].getElementsByTagName('*');
      for (var i = 0; i < L.length; i++) { var e = L[i]; if (e.getAttribute('data-lisible')) continue; var f = parseFloat(getComputedStyle(e).fontSize); a.push([e, f > 0 && f < MIN_PX]); } }
    for (var k = 0; k < a.length; k++) { if (a[k][1]) a[k][0].style.fontSize = MIN_PX + 'px'; a[k][0].setAttribute('data-lisible', '1'); }
  }
  function bientot() { if (!t) t = setTimeout(passe, 120); }
  function brancher() {
    var c = document.getElementById('outilsContent'), b = document.getElementById('settingsBackdrop');
    if (!c || !b || obs || typeof MutationObserver !== 'function') return !!obs;
    obs = new MutationObserver(bientot); obs.observe(c, { childList: true, subtree: true }); obs.observe(b, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); return true;
  }
  window._outilsLisible = function () { brancher(); bientot(); };
  if (!brancher()) { var n = 0, iv = setInterval(function () { if (brancher() || ++n > 40) clearInterval(iv); }, 500); }
})();

function _renderOutilsTab() {
  const content = document.getElementById('outilsContent');
  if(!content) return;
  try { const _zs = document.getElementById('outilsServeur'); if (_zs) _zs.style.display = _outilsTab === 'serveur' ? '' : 'none'; } catch(e) {}   // [BANDEAU DANS OUTILS · 06/12/2026]
  // [GO CORRECTION · 06/12/2026] l'onglet ouvert, posé sur le panneau : les barres « Export pour Claude » (10h) et « Pont direct » (17b) ne se montrent plus
  // qu'aux onglets 🖥 Serveur et 🛠 Outils (26-outils-generic.css) — avant : en tête de CHAQUE onglet, ≈ 1/4 de l'écran du téléphone (sonde_ecrans 412 px)
  try { const _op = document.getElementById('outilsPanel'); if (_op) _op.setAttribute('data-onglet', _outilsTab); } catch(e) {}

  const tab = _OUTILS_TABS[_outilsTab];
  if(!tab) return;

  // Créer les divs pour chaque section de cet onglet
  content.innerHTML = tab.sections.map(s =>
    `<div id="${s.id}" style="margin-bottom:0;"></div>`
  ).join('');

  // Rendre chaque section
  tab.sections.forEach(s => {
    try {
      if(s.render && typeof window[s.render] === 'function') {
        // Mapper les IDs de section vers les bons éléments
        const el = document.getElementById(s.id);
        if(el) {
          // Sections avec suffixe '2' (ex: alertsSection2) qui partagent une
          // fonction de rendu cherchant l'ID sans suffixe : on prête l'ID le temps
          // du rendu. try/finally garantit la restauration même si le rendu plante.
          const origId = s.id.replace(/2$/, '');
          if(origId !== s.id) {
            const orig = document.getElementById(origId);
            try {
              if(orig) orig.id = s.id + '_bak';
              el.id = origId;
              window[s.render]();
            } finally {
              el.id = s.id;
              if(orig) orig.id = origId;
            }
          } else {
            window[s.render]();
          }
        }
      }
      if(s.init && typeof window[s.init] === 'function') {
        window[s.init]();
      }
    } catch(e) { console.warn('Outils render error:', s.id, e); }
  });

  // Scroll en haut
  const body = document.getElementById('outilsBody');
  if(body) body.scrollTop = 0;
}
window._renderOutilsTab = _renderOutilsTab;

















function _showReplayEvent(ev) {
  const stream = document.getElementById('rpStream');
  if(!stream) return;
  const div = document.createElement('div');
  div.className = 'rp-event ' + ev.type;
  div.innerHTML = `
    <div class="rp-event-icon">${ev.icon}</div>
    <div class="rp-event-body">
      <div class="rp-event-time">${ev.time}${ev.pair?' · '+ev.pair:''}</div>
      <div class="rp-event-text">${ev.text}</div>
    </div>`;
  stream.insertBefore(div, stream.firstChild);
  // Garder max 30 événements affichés
  while(stream.children.length > 30) stream.removeChild(stream.lastChild);
}

function _updateReplayUI() {
  const n = _RP.events.length;
  const i = _RP.idx;

  // Progress bar
  const fill = document.getElementById('rpFill');
  if(fill) fill.style.width = n>0 ? (i/n*100).toFixed(1)+'%' : '0%';

  const posLbl = document.getElementById('rpPosLbl');
  if(posLbl) posLbl.textContent = i+' / '+n;

  // P&L cumulé jusqu'à l'index actuel
  const cumPnl = _RP.events.slice(0,i).reduce((s,e)=>s+(e.pnlUsd||0),0);
  const pnlLbl = document.getElementById('rpPnlLbl');
  if(pnlLbl) {
    pnlLbl.textContent = 'P&L brut : '+(cumPnl>=0?'+':'−')+'$'+Math.abs(cumPnl).toFixed(2);
    pnlLbl.style.color = cumPnl>=0?'var(--up)':'var(--down)';
  }

  // Clock
  const clk = document.getElementById('rpClock');
  if(clk && i>0 && _RP.events[i-1]) {
    clk.textContent = new Date(_RP.events[i-1].ts).toLocaleTimeString();
  }

  // Stats mini
  const statsEl = document.getElementById('rpStats');
  if(statsEl) {
    const done = _RP.events.slice(0,i);
    const trades = done.filter(e=>e.type.startsWith('trade'));
    const wins   = done.filter(e=>e.type==='trade-win').length;
    const wr     = trades.length>0 ? Math.round(wins/trades.length*100) : 0;
    statsEl.innerHTML = [
      {val:trades.length, lbl:'Trades', col:'var(--t1)'},
      {val:wr+'%', lbl:'Win Rate', col:wr>=55?'var(--up)':'var(--down)'},
      // [GO OUTILS · 18/10/2026] pnlUsdt est BRUT de frais (02 closePosition) : « P&L brut » ; et le signe moins s'affiche (avant : Math.abs sans « − »)
      {val:(cumPnl>=0?'+':'−')+'$'+Math.abs(cumPnl).toFixed(2), lbl:'P&L brut', col:cumPnl>=0?'var(--up)':'var(--down)'},
    ].map(m=>`<div style="background:var(--s2);border:1px solid var(--border);border-radius:8px;padding:6px;text-align:center;">
      <span style="font-size:14px;font-weight:800;font-family:var(--font-mono);color:${m.col};display:block;">${m.val}</span>
      <span style="font-size:8px;color:var(--t3);">${m.lbl}</span>
    </div>`).join('');
  }
}






// ═══════════════════════════════════════════════════════════════════
// v20 · VEILLE MARCHÉ — Phase 1 : Sources + Affichage
// Sources : alternative.me (Fear&Greed) + CoinGecko (global + trending)
// Tout gratuit, pas de clé API requise, pas de backend
// ═══════════════════════════════════════════════════════════════════

const _VEILLE_CACHE = {
  fearGreed:  null,
  global:     null,
  trending:   null,
  lastFetch:  0,
  isFetching: false,
};
const _VEILLE_TTL = 5 * 60 * 1000; // 5 minutes de cache

// ── Fetch Fear & Greed Index (alternative.me) ──
async function _fetchFearGreed() {
  try {
    const res = await fetch('https://api.alternative.me/fng/?limit=2&format=json', {
      signal: AbortSignal.timeout(8000)
    });
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return data.data || [];
  } catch(e) {
    console.warn('[Veille] Fear&Greed fetch error:', e.message);
    return null;
  }
}

// ── Fetch Global Market Data (CoinGecko) ──
async function _fetchGlobal() {
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/global', {
      signal: AbortSignal.timeout(8000)
    });
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return data.data || null;
  } catch(e) {
    console.warn('[Veille] CoinGecko global fetch error:', e.message);
    return null;
  }
}

// ── Fetch Trending (CoinGecko) ──
async function _fetchTrending() {
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/search/trending', {
      signal: AbortSignal.timeout(8000)
    });
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return data.coins || [];
  } catch(e) {
    console.warn('[Veille] CoinGecko trending fetch error:', e.message);
    return null;
  }
}

// ── Rafraîchir toutes les sources ──
// ═══ [MACRO RÉEL · 26/09/2026] FLUX MACRO PERMANENT (« je les veux toutes », Rams 26/09) ═══
// Fear & Greed (alternative.me) et le marché global CoinGecko (dominance BTC, capitalisation 24 h) étaient interrogés toutes
// les 5 min… pour l'écran de veille seulement. Ils nourrissent désormais S.macroFeed (RAM), lu par le scout macro_v1 (03)
// — la tuile « Macro » vide depuis le 12/09 (S3) a enfin une donnée réelle. Rafraîchi toutes les 10 min, jamais hors ligne.
async function _macroFeedRefresh() {
  try {
    if (window._auraNetOffline) return null;
    if (S._macroFeedFetching) return null;
    S._macroFeedFetching = true;
    const [fg, global] = await Promise.all([_fetchFearGreed(), _fetchGlobal()]);
    S._macroFeedFetching = false;
    const feed = Object.assign({}, S.macroFeed || {});
    if (fg && fg[0] && isFinite(Number(fg[0].value))) { feed.fng = Number(fg[0].value); feed.fngPrev = (fg[1] && isFinite(Number(fg[1].value))) ? Number(fg[1].value) : feed.fngPrev; feed.fngLabel = fg[0].value_classification || ''; feed.tFng = Date.now(); }   // [DÉGEL DES VOIX · 02/10/2026] heure de CETTE source
    if (global) {
      const dom = global.market_cap_percentage && Number(global.market_cap_percentage.btc);
      const cap24 = Number(global.market_cap_change_percentage_24h_usd);
      if (isFinite(dom)) feed.btcDominance = dom;
      if (isFinite(cap24)) { feed.cap24h = cap24; feed.tCap = Date.now(); }   // [DÉGEL DES VOIX · 02/10/2026] heure de CETTE source (macro_v1 ne prend que ce qui a moins de 30 min)
    }
    if (fg || global) { feed.t = Date.now(); S.macroFeed = feed; }
    return feed;
  } catch (e) { S._macroFeedFetching = false; return null; }
}
window._macroFeedRefresh = _macroFeedRefresh;
setTimeout(_macroFeedRefresh, 20000);
setInterval(_macroFeedRefresh, 10 * 60 * 1000);

async function refreshVeilleMarche(force) {
  const now = Date.now();
  if(!force && _VEILLE_CACHE.lastFetch > 0 && (now - _VEILLE_CACHE.lastFetch) < _VEILLE_TTL) {
    renderVeilleMarche(); // Juste re-render depuis le cache
    return;
  }
  if(_VEILLE_CACHE.isFetching) return;
  _VEILLE_CACHE.isFetching = true;

  // Afficher loading
  ['veilleFeGrBody','veilleNewsBody','veilleDomBody','veilleTrendBody'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.innerHTML = '<div class="veille-loading">⏳ Chargement…</div>';
  });

  const [fg, global, trending] = await Promise.all([
    _fetchFearGreed(),
    _fetchGlobal(),
    _fetchTrending(),
  ]);

  if(fg)       _VEILLE_CACHE.fearGreed = fg;
  if(global)   _VEILLE_CACHE.global    = global;
  if(trending) _VEILLE_CACHE.trending  = trending;
  _VEILLE_CACHE.lastFetch   = Date.now();
  _VEILLE_CACHE.isFetching  = false;

  renderVeilleMarche();

  // Stocker dans S pour persistance session
  if(!S.veilleCache) S.veilleCache = {};
  S.veilleCache.fearGreed = _VEILLE_CACHE.fearGreed;
  S.veilleCache.global    = _VEILLE_CACHE.global;
  S.veilleCache.trending  = _VEILLE_CACHE.trending;
  S.veilleCache.lastFetch = _VEILLE_CACHE.lastFetch;
}
window.refreshVeilleMarche = refreshVeilleMarche;

// ── Rendu Veille Marché ──
function renderVeilleMarche() {
  _renderFearGreed();
  _renderNews();
  _renderDominance();
  _renderTrending();
  // v21 · Phase 2 : Sentiment global
  _renderSentiment();

  const el = document.getElementById('veilleLastUpdate');
  if(el && _VEILLE_CACHE.lastFetch > 0) {
    const ago = Math.floor((Date.now() - _VEILLE_CACHE.lastFetch) / 60000);
    el.textContent = ago === 0 ? 'Mis à jour il y a moins d\'1 min'
                   : `Mis à jour il y a ${ago} min`;
  }
}
window.renderVeilleMarche = renderVeilleMarche;

// ── Rendu Fear & Greed ──
function _renderFearGreed() {
  const el = document.getElementById('veilleFeGrBody');
  if(!el) return;
  const data = _VEILLE_CACHE.fearGreed;
  if(!data || data.length === 0) {
    el.innerHTML = '<div class="veille-loading">⚠ Données indisponibles</div>'; return;
  }
  const now  = data[0];
  const prev = data[1];
  const val  = parseInt(now.value);
  const color = val <= 25 ? '#ef4444'   // Extreme Fear
              : val <= 45 ? '#f97316'   // Fear
              : val <= 55 ? '#eab308'   // Neutral
              : val <= 75 ? '#84cc16'   // Greed
              :             '#22c55e';  // Extreme Greed
  const label = now.value_classification;
  const prevVal = prev ? parseInt(prev.value) : null;
  const delta = prevVal !== null ? val - prevVal : 0;
  const deltaStr = delta === 0 ? '' : (delta > 0 ? `▲${delta}` : `▼${Math.abs(delta)}`);

  // Alerte si Extreme Fear ou Extreme Greed
  const alert = (val <= 20 || val >= 80)
    ? `<div class="veille-alert-warn">⚠ ${val <= 20 ? 'Peur extrême — opportunité potentielle' : 'Cupidité extrême — risque de correction'}</div>`
    : '';

  el.innerHTML = `
    ${alert}
    <div class="veille-fg-gauge">
      <div class="veille-fg-number" style="color:${color};">${val}</div>
      <div class="veille-fg-bar-wrap">
        <div class="veille-fg-bar">
          <div class="veille-fg-bar-fill" style="width:${val}%;background:${color};"></div>
        </div>
        <div class="veille-fg-label" style="color:${color};">${label}</div>
        <div class="veille-fg-sub">${deltaStr ? `Hier: ${prevVal} (${deltaStr})` : 'Mis à jour quotidiennement'}</div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:8px;color:var(--t3);padding-top:4px;border-top:1px solid rgba(255,255,255,.05);">
      <span>0 = Peur extrême</span>
      <span>50 = Neutre</span>
      <span>100 = Cupidité extrême</span>
    </div>`;

  // Stocker dans S pour les bots
  if(!S.veilleData) S.veilleData = {};
  S.veilleData.fearGreedValue = val;
  S.veilleData.fearGreedLabel = label;
}

// ── Rendu News (via CoinGecko trending comme proxy actualité) ──
function _renderNews() {
  const el = document.getElementById('veilleNewsBody');
  if(!el) return;
  const global = _VEILLE_CACHE.global;
  if(!global) {
    el.innerHTML = '<div class="veille-loading">⚠ Données indisponibles</div>'; return;
  }
  // On utilise les données globales pour générer un résumé de l'état du marché
  const mktCap = global.total_market_cap?.usd;
  const mktCapStr = mktCap ? (mktCap / 1e12).toFixed(2) + 'T$' : '—';
  const mktChange = global.market_cap_change_percentage_24h_usd?.toFixed(2) || '0';
  const vol24h = global.total_volume?.usd;
  const volStr = vol24h ? (vol24h / 1e9).toFixed(1) + 'Md$' : '—';
  const activeCryptos = global.active_cryptocurrencies?.toLocaleString() || '—';
  const mktChangeColor = parseFloat(mktChange) >= 0 ? 'var(--up)' : 'var(--down)';

  el.innerHTML = `
    <div class="veille-news-item">
      <div class="veille-news-title">Capitalisation totale du marché crypto</div>
      <div style="font-size:14px;font-weight:800;font-family:var(--font-mono);color:var(--t1);">${mktCapStr}
        <span style="font-size:11px;color:${mktChangeColor};margin-left:6px;">${parseFloat(mktChange)>=0?'+':''}${mktChange}% 24h</span>
      </div>
    </div>
    <div class="veille-news-item">
      <div class="veille-news-title">Volume 24h global</div>
      <div style="font-size:13px;font-weight:700;font-family:var(--font-mono);color:var(--ice);">${volStr}</div>
    </div>
    <div class="veille-news-item">
      <div class="veille-news-title">Cryptomonnaies actives</div>
      <div style="font-size:13px;font-weight:700;font-family:var(--font-mono);color:var(--t1);">${activeCryptos}</div>
    </div>
  `;
}

// ── Rendu Dominance BTC / ETH ──
function _renderDominance() {
  const el = document.getElementById('veilleDomBody');
  if(!el) return;
  const global = _VEILLE_CACHE.global;
  if(!global) {
    el.innerHTML = '<div class="veille-loading">⚠ Données indisponibles</div>'; return;
  }
  const dom = global.market_cap_percentage || {};
  const btc = (dom.btc || 0).toFixed(1);
  const eth = (dom.eth || 0).toFixed(1);
  const others = (100 - (dom.btc||0) - (dom.eth||0)).toFixed(1);

  // Alerte si dominance BTC > 60% (risque altcoins)
  const alert = parseFloat(btc) > 60
    ? '<div class="veille-alert-warn">⚠ Dominance BTC élevée — altcoins sous pression</div>'
    : parseFloat(btc) < 40
    ? '<div class="veille-alert-warn">⚠ Dominance BTC faible — saison altcoins possible</div>'
    : '';

  el.innerHTML = `
    ${alert}
    <div class="veille-dom-row">
      <span class="veille-dom-label">₿ Bitcoin</span>
      <span class="veille-dom-val" style="color:#f7931a;">${btc}%</span>
    </div>
    <div class="veille-dom-bar">
      <div style="height:100%;width:${btc}%;background:#f7931a;border-radius:100px;"></div>
    </div>
    <div class="veille-dom-row">
      <span class="veille-dom-label">Ξ Ethereum</span>
      <span class="veille-dom-val" style="color:#627eea;">${eth}%</span>
    </div>
    <div class="veille-dom-bar">
      <div style="height:100%;width:${eth}%;background:#627eea;border-radius:100px;"></div>
    </div>
    <div class="veille-dom-row">
      <span class="veille-dom-label">🌐 Autres</span>
      <span class="veille-dom-val" style="color:var(--t2);">${others}%</span>
    </div>
    <div class="veille-dom-bar">
      <div style="height:100%;width:${others}%;background:var(--t3);border-radius:100px;"></div>
    </div>`;

  // Stocker dans S pour les bots
  if(!S.veilleData) S.veilleData = {};
  S.veilleData.btcDominance = parseFloat(btc);
  S.veilleData.ethDominance = parseFloat(eth);
}

// ── Rendu Trending ──
function _renderTrending() {
  const el = document.getElementById('veilleTrendBody');
  if(!el) return;
  const trending = _VEILLE_CACHE.trending;
  if(!trending || trending.length === 0) {
    el.innerHTML = '<div class="veille-loading">⚠ Données indisponibles</div>'; return;
  }
  const items = trending.slice(0, 7);
  el.innerHTML = items.map((c, i) => {
    const coin = c.item;
    const score = (coin.score || 0);
    const priceChange = coin.data?.price_change_percentage_24h?.usd;
    const pctStr = priceChange !== undefined
      ? `<span class="veille-trend-pct" style="color:${priceChange>=0?'var(--up)':'var(--down)'};">${priceChange>=0?'+':''}${priceChange.toFixed(1)}%</span>`
      : '';
    return `
      <div class="veille-trend-item">
        <span class="veille-trend-rank">#${i+1}</span>
        <span class="veille-trend-name">${coin.thumb ? `<img src="${coin.thumb}" style="width:14px;height:14px;border-radius:50%;margin-right:4px;vertical-align:middle;">` : ''}${coin.symbol}</span>
        ${pctStr}
      </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════════════════════════
// v21 · VEILLE MARCHÉ PHASE 2 — Analyse sentiment basique
// Combine Fear&Greed + Dominance BTC + Régime marché interne
// → Score de sentiment global -100 à +100
// → Signal : HAUSSIER / NEUTRE / BAISSIER + recommandation
// ═══════════════════════════════════════════════════════════════════

function computeVeilleSentiment() {
  let score = 0;
  const factors = [];

  // 1. Fear & Greed (poids 40%)
  const fg = _VEILLE_CACHE.fearGreed;
  if(fg && fg.length > 0) {
    const val = parseInt(fg[0].value);
    // 0-100 → -40 à +40 (centré sur 50)
    const fgScore = ((val - 50) / 50) * 40;
    score += fgScore;
    if(val <= 25)       factors.push({ emoji:'😨', text:`Peur extrême (${val})`, impact: fgScore, col:'var(--down)' });
    else if(val <= 45)  factors.push({ emoji:'😟', text:`Peur (${val})`, impact: fgScore, col:'#f97316' });
    else if(val <= 55)  factors.push({ emoji:'😐', text:`Neutre (${val})`, impact: fgScore, col:'var(--gold)' });
    else if(val <= 75)  factors.push({ emoji:'😊', text:`Appétit (${val})`, impact: fgScore, col:'#84cc16' });
    else                factors.push({ emoji:'🤑', text:`Euphorie (${val})`, impact: fgScore, col:'var(--up)' });
  }

  // 2. Dominance BTC (poids 20%)
  const global = _VEILLE_CACHE.global;
  if(global) {
    const btcDom = global.market_cap_percentage?.btc || 50;
    const mktChange = global.market_cap_change_percentage_24h_usd || 0;
    // Marché en hausse = haussier
    const mktScore = Math.min(20, Math.max(-20, mktChange * 2));
    score += mktScore;
    factors.push({
      emoji: mktChange >= 0 ? '📈' : '📉',
      text: `Marché global ${mktChange >= 0 ? '+' : ''}${mktChange.toFixed(1)}% 24h`,
      impact: mktScore,
      col: mktChange >= 0 ? 'var(--up)' : 'var(--down)'
    });
    // Dominance BTC > 55% = risque altcoins
    if(btcDom > 55) {
      score -= 10;
      factors.push({ emoji:'₿', text:`Dominance BTC élevée ${btcDom.toFixed(0)}%`, impact:-10, col:'var(--gold)' });
    } else if(btcDom < 45) {
      score += 5;
      factors.push({ emoji:'🌐', text:`Saison altcoins ${btcDom.toFixed(0)}%`, impact:5, col:'var(--up)' });
    }
  }

  // 3. Régime marché interne AURA (poids 40%)
  const regime = typeof detectMarketRegime === 'function' ? detectMarketRegime() : 'calm'; // [P0] source unique
  const regimeScores = {
    bull:          { score: 40, label: '▲ BULL interne',     col: 'var(--up)' },
    volatile_bull: { score: 20, label: '▲▲ Volatile+',       col: '#84cc16' },
    calm:          { score:  0, label: '◌ CALM interne',     col: 'var(--t2)' },
    volatile:      { score:-10, label: '◈ Volatile neutre',  col: 'var(--gold)' },
    volatile_bear: { score:-30, label: '▼▼ Volatile−',       col: '#f97316' },
    bear:          { score:-40, label: '▼ BEAR interne',     col: 'var(--down)' },
  };
  const rs = regimeScores[regime] || regimeScores.calm;
  score += rs.score;
  factors.push({ emoji: '🤖', text: rs.label, impact: rs.score, col: rs.col });

  // Clamp -100 à +100
  score = Math.max(-100, Math.min(100, Math.round(score)));

  // Signal global
  const signal = score >=  30 ? { label:'HAUSSIER',  emoji:'🟢', col:'var(--up)',   advice:'Conditions favorables. Les bots peuvent trader normalement.' }
               : score >= -30 ? { label:'NEUTRE',     emoji:'🟡', col:'var(--gold)', advice:'Marché indécis. Réduire les mises, attendre confirmation.' }
               :                { label:'BAISSIER',   emoji:'🔴', col:'var(--down)', advice:'Conditions défavorables. Privilégier les positions courtes ou HOLD.' };

  // Stocker dans S pour les bots (Phase 3)
  if(!S.veilleData) S.veilleData = {};
  S.veilleData.sentimentScore  = score;
  S.veilleData.sentimentSignal = signal.label;
  S.veilleData.sentimentTs     = Date.now();

  return { score, signal, factors };
}
window.computeVeilleSentiment = computeVeilleSentiment;

// ── Rendu Sentiment ──
function _renderSentiment() {
  const el = document.getElementById('veilleSentimentBody');
  if(!el) return;

  // Si pas encore de données fetchées
  if(!_VEILLE_CACHE.fearGreed && !_VEILLE_CACHE.global) {
    el.innerHTML = '<div class="veille-loading">Données en attente — rafraîchis la Veille Marché.</div>';
    return;
  }

  const { score, signal, factors } = computeVeilleSentiment();
  const barPct = ((score + 100) / 200 * 100).toFixed(1); // 0-100%

  el.innerHTML = `
    <!-- Score principal -->
    <div style="text-align:center;margin-bottom:12px;">
      <div style="font-size:32px;font-weight:900;font-family:var(--font-mono);color:${signal.col};">
        ${score >= 0 ? '+' : ''}${score}
      </div>
      <div style="font-size:14px;font-weight:800;color:${signal.col};letter-spacing:.05em;margin:3px 0;">
        ${signal.emoji} ${signal.label}
      </div>
    </div>

    <!-- Barre -100 à +100 -->
    <div style="position:relative;height:10px;background:linear-gradient(90deg,var(--down),var(--gold),var(--up));border-radius:100px;margin-bottom:4px;">
      <div style="position:absolute;top:-2px;left:calc(${barPct}% - 7px);width:14px;height:14px;background:#fff;border-radius:50%;box-shadow:0 0 6px rgba(0,0,0,.5);border:2px solid ${signal.col};"></div>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:8px;color:var(--t3);margin-bottom:10px;">
      <span>-100 Très baissier</span>
      <span>0 Neutre</span>
      <span>+100 Très haussier</span>
    </div>

    <!-- Conseil -->
    <div style="background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 10px;margin-bottom:10px;font-size:10px;color:var(--t2);line-height:1.5;">
      💡 ${signal.advice}
    </div>

    <!-- Facteurs -->
    <div style="font-size:9px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px;">Facteurs analysés</div>
    ${factors.map(f => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-bottom:1px solid rgba(255,255,255,.04);font-size:10px;">
        <span>${f.emoji} <span style="color:${f.col};">${f.text}</span></span>
        <span style="font-family:var(--font-mono);font-weight:700;color:${f.impact>=0?'var(--up)':'var(--down)'};">${f.impact>=0?'+':''}${f.impact.toFixed(0)}</span>
      </div>`).join('')}

    <!-- v22 · Impact sur les bots -->
    <div style="margin-top:10px;padding:8px 10px;background:rgba(56,212,245,.06);border:1px solid rgba(56,212,245,.2);border-radius:8px;">
      <div style="font-size:9px;font-weight:700;color:var(--ice);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px;">🤖 Impact sur les bots (Phase 3)</div>
      ${(function() {
        const sent = score;
        const rows = [];
        if(sent <= -60) rows.push({ col:'var(--down)', text:'LONG bloqués automatiquement (sentiment < -60)' });
        else if(sent >= 60) rows.push({ col:'var(--down)', text:'SHORT bloqués automatiquement (sentiment > +60)' });
        else rows.push({ col:'var(--up)', text:'Aucun blocage actif' });

        let multStr = 'Mises normales (×1.0)';
        if(sent >= 50)       multStr = 'Mises augmentées ×1.3 (marché haussier)';
        else if(sent >= 20)  multStr = 'Mises augmentées ×1.1';
        else if(sent <= -50) multStr = 'Mises réduites ×0.6 (marché baissier)';
        else if(sent <= -20) multStr = 'Mises réduites ×0.8';
        rows.push({ col: sent >= 20 ? 'var(--up)' : sent <= -20 ? 'var(--gold)' : 'var(--t2)', text: multStr });

        return rows.map(r => `
          <div style="font-size:10px;color:${r.col};display:flex;align-items:center;gap:5px;margin-bottom:3px;">
            <span>▸</span><span>${r.text}</span>
          </div>`).join('');
      })()}
    </div>
  `;
}
function _initVeilleOnPageChange(page) {
  if(page !== 2) return;
  // Restaurer depuis S si disponible
  if(S.veilleCache) {
    if(S.veilleCache.fearGreed) _VEILLE_CACHE.fearGreed = S.veilleCache.fearGreed;
    if(S.veilleCache.global)    _VEILLE_CACHE.global    = S.veilleCache.global;
    if(S.veilleCache.trending)  _VEILLE_CACHE.trending  = S.veilleCache.trending;
    if(S.veilleCache.lastFetch) _VEILLE_CACHE.lastFetch = S.veilleCache.lastFetch;
  }
  refreshVeilleMarche();
}

// ═══════════════════════════════════════════════════════════════════
// v19 · #38 NOTIFICATIONS PUSH ANDROID
// Web Notifications API — fonctionne en PWA installée
// ═══════════════════════════════════════════════════════════════════

// Config notifications (persistée dans S)
function _initNotifConfig() {
  if(!S.notifConfig) S.notifConfig = {
    enabled:        false,
    tradeOpen:      true,   // trade ouvert
    tradeClose:     true,   // trade fermé (avec P&L)
    tpSl:           true,   // TP ou SL atteint
    drawdownAlert:  true,   // drawdown > 10%
    twinAlert:      false,  // Twin Live alerte
    regimeChange:   false,  // changement de régime marché
    lastNotifTs:    0,      // [GO NETTOYAGE · 18/10/2026] (ETAT n° 36) champ mort, gardé pour la forme du réglage (snapshots, backups) : plus écrit ni lu — avant : « timestamp dernière notif »
  };
}

// Demander la permission
async function requestNotifPermission() {
  if(!('Notification' in window)) {
    showToast('⚠ Notifications non supportées sur ce navigateur', 3000, 'warn');
    return;
  }
  try {
    const result = await Notification.requestPermission();
    if(result === 'granted') {
      _initNotifConfig();
      S.notifConfig.enabled = true;
      showToast('🔔 Notifications activées !', 2500, 'win');
      // Notification de test
      setTimeout(() => {
        sendNotif('🎉 AURA ∞ — Notifications actives !',
          'Tu recevras des alertes pour tes trades et événements importants.', '🔔', 'test');
      }, 500);
    } else {
      showToast('⚠ Permission refusée — active les notifs dans les réglages Chrome', 4000, 'warn');
    }
    renderNotifSettings();
  } catch(e) {
    showToast('⚠ Erreur notifications : ' + e.message, 3000, 'warn');
  }
}
window.requestNotifPermission = requestNotifPermission;

// Envoyer une notification
// [GO ALERTES · relecture adverse du 18/10/2026] (1) `Notification` était lu NU : dans l'app Android (WebView, pas de notifications du système) le
// moindre appel levait une ReferenceError dès que le réglage « activé » avait été restauré d'un snapshot fait au navigateur — tous les appelants sont
// sous try, donc rien ne cassait, mais les quatre interrupteurs se taisaient sans laisser de trace. (2) L'anti-spam de 30 s était GLOBAL : avec les
// quatre producteurs branchés par cette livraison, une notification de régime avalait le « 🎯 Objectif atteint » du trade qui suivait. Il est désormais
// PAR GENRE. Le genre « trade » n'en a pas : chaque fermeture est annoncée, comme le dit son interrupteur — le bandeau Android porte le même tag
// (« aura-notif ») et se remplace donc lui-même au lieu de s'empiler.
// [2e passage] les genres « trade:… » gardent une petite fenêtre de 3 s : une fermeture d'urgence ou un Bunker ferment onze positions dans la même
// seconde — onze vibrations pour un seul bandeau (les notifications portent le même tag et se remplacent). La liste complète reste dans Telegram et au
// journal. Ouverture et fermeture ont leur propre genre : une ouverture ne peut pas cacher la fermeture qui suit (vu à la sonde du 18/10).
const _NF_FEN = 30000, _NF_FEN_TRADE = 3000;
const _nfLast = {};   // { genre : date } — en mémoire, jamais sauvegardé
function sendNotif(title, body, icon, genre) {
  _initNotifConfig();
  if(!S.notifConfig.enabled) return;
  if(typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const now = Date.now(), g = String(genre || 'autre');
  if(now - (_nfLast[g] || 0) < (g.indexOf('trade') === 0 ? _NF_FEN_TRADE : _NF_FEN)) return;
  _nfLast[g] = now;
  // [GO NETTOYAGE · 18/10/2026] (ETAT n° 36) plus d'écriture de S.notifConfig.lastNotifTs — avant : écrit ici, lu par rien (l'anti-spam est _nfLast, en mémoire)
  try {
    const n = new Notification(title, {
      body,
      icon: icon || '🤖',
      badge: '🤖',
      tag: 'aura-notif',
      renotify: true,
      vibrate: [200, 100, 200],
    });
    n.onclick = () => { window.focus(); n.close(); };
    setTimeout(() => n.close(), 8000);
  } catch(e) { console.warn('Notif error:', e); }
}
window.sendNotif = sendNotif;

// Notification : trade ouvert
// [GO ALERTES · relecture adverse du 18/10/2026, 2e passage] l'AA est exclue, comme pour Telegram : elle trade sur des bougies FABRIQUÉES et des milliers
// de fois (2 054 trades contre 354 en EV) — mesuré sur l'historique du 15/10 : 520 des 1 015 événements d'une journée venaient d'elle, jusqu'à quatre
// notifications dans la même seconde. Le mode est celui du trade (S.tradingMode l'est au moment de l'appel : 02 openPosition / closePosition).
function notifTradeOpen(pair, side, stake) {
  _initNotifConfig();
  if(!S.notifConfig.tradeOpen) return;
  if(S.tradingMode === 'sim') return;
  const sideStr = side === 'long' ? '↑ LONG' : '↓ SHORT';
  sendNotif(
    `🤖 AURA — Position ouverte`,
    `${pair} ${sideStr} · $${(stake||0).toFixed(0)}`,
    side === 'long' ? '📈' : '📉',
    'trade:ouverture'
  );
}
window.notifTradeOpen = notifTradeOpen;

// Notification : trade fermé
// [GO ALERTES · 15/10/2026] « 🎯 TP / SL atteint » n'était lu par rien. closePosition (02) passe maintenant la raison de la fermeture quand c'est un
// objectif ou un stop ({ k: 'tp' | 'sl', why }) et le mode du trade : avec l'interrupteur TP / SL, CETTE fermeture est annoncée comme « Objectif atteint »
// ou « Stop atteint » (une seule notification par fermeture : l'anti-spam de 30 s de sendNotif aurait mangé la seconde) ; sinon « Trade clôturé » si
// son interrupteur est mis. Avant, une perte s'affichait « −$x (+−y %) » : le signe du % est maintenant le sien.
function notifTradeClose(pair, side, pnlUsd, pnlPct, sortie, mode) {
  _initNotifConfig();
  const c = S.notifConfig;
  if((mode || S.tradingMode) === 'sim') return;   // [2e passage] AA exclue, comme pour Telegram (bougies fabriquées, des milliers de trades)
  const usd = Number(pnlUsd) || 0, pct = Number(pnlPct) || 0, win = usd >= 0;
  const lab = ({ sim: ' · AA', paperReal: ' · EV', real: ' · RE' })[mode] || '';
  const pnlStr = (win ? '+' : '−') + '$' + Math.abs(usd).toFixed(2) + ' (' + (pct >= 0 ? '+' : '') + pct.toFixed(2) + ' %)';
  if (sortie && (sortie.k === 'tp' || sortie.k === 'sl') && c.tpSl) {
    sendNotif(sortie.k === 'tp' ? '🎯 AURA — Objectif atteint' : '🛑 AURA — Stop atteint',
      `${pair}${lab} · ${sortie.why || (sortie.k === 'tp' ? 'objectif' : 'stop')} · ${pnlStr}`, sortie.k === 'tp' ? '🎯' : '🛑', 'trade:fermeture');
    return;
  }
  if(!c.tradeClose) return;
  sendNotif(
    `${win ? '✅' : '❌'} AURA — Trade clôturé`,
    `${pair}${lab} · ${pnlStr}`,
    win ? '💰' : '📉',
    'trade:fermeture'
  );
}
window.notifTradeClose = notifTradeClose;

// Notification : drawdown critique
function notifDrawdown(ddPct) {
  _initNotifConfig();
  if(!S.notifConfig.drawdownAlert) return;
  sendNotif(
    '⚠️ AURA — Drawdown critique',
    `Drawdown ${ddPct.toFixed(1)}% — surveille tes positions`,
    '⚠️',
    'drawdown'
  );
}
window.notifDrawdown = notifDrawdown;

// Notification : changement de régime
// [GO ALERTES · 15/10/2026] notifRegimeChange n'avait aucun appelant. _notifRegimeWatch le reçoit du battement (08), avec le régime que le badge de
// l'en-tête vient d'afficher (detectMarketRegime, mode à l'écran) : un changement → une notification. Changer de mode à l'écran n'en est pas un
// (chaque mode a ses prix : le régime de référence repart du nouveau mode, sans notification). Rien n'est calculé quand l'interrupteur est coupé.
const _NR_LAB = { bull:'🟢 BULL', bear:'🔴 BEAR', volatile:'🟡 VOLATILE', volatile_bull:'🟢🟡 VOLATILE haussier', volatile_bear:'🔴🟡 VOLATILE baissier', calm:'⚪ CALM' };
function notifRegimeChange(newRegime, oldRegime) {
  _initNotifConfig();
  if(!S.notifConfig.regimeChange) return;
  const lb = r => _NR_LAB[r] || String(r || '?').toUpperCase();
  const lab = ({ sim: 'AA', paperReal: 'EV', real: 'RE' })[S.tradingMode] || '';
  sendNotif(
    '📊 AURA — Régime marché changé',
    `${lab ? lab + ' · ' : ''}${oldRegime ? lb(oldRegime) + ' → ' : 'Nouveau régime : '}${lb(newRegime)}`,
    '📊',
    'regime'
  );
}
window.notifRegimeChange = notifRegimeChange;
// [GO ALERTES · relecture adverse du 18/10/2026] le nouveau régime doit TENIR _NR_TENUE lectures de suite avant d'être annoncé. Le battement appelle
// cette veille une fois par seconde avec le régime du badge, et detectMarketRegime (02) compare une moyenne à des bornes sèches (± 2 %) : une moyenne
// qui frôle une borne basculait à chaque seconde → une notification toutes les 30 s en boucle (mesuré : 119 bascules sur 120 battements). Un vrai
// changement de régime tient bien plus d'une minute ; un frôlement, jamais. Ce délai ne touche QUE l'annonce : ni la décision, ni les mises, ni le badge.
// [2e passage] la tenue se compte par FAMILLE (hausse / baisse / volatile / calme), pas sur le sous-type : la volatilité a elle aussi une borne sèche
// (2 %), et un vrai passage à la hausse dont le sous-type papillonne entre « bull » et « volatile_bull » n'aurait JAMAIS été annoncé. Un frôlement de
// la borne ± 2 % change de famille à chaque lecture : toujours rien d'annoncé. L'annonce dit le régime précis du moment.
const _NR_TENUE = 60;
const _NR_FAM = { bull: 'hausse', volatile_bull: 'hausse', bear: 'baisse', volatile_bear: 'baisse', volatile: 'volatile', calm: 'calme' };
function _nrFam(r) { return _NR_FAM[r] || String(r || '?'); }
let _nrLast = null;   // { mode, regime, fam } — en mémoire seulement
let _nrCand = null;   // { fam, regime, n } — famille candidate, en attente de confirmation
function _notifRegimeWatch(regime) {
  try {
    if (typeof S === 'undefined' || !S) return;
    _initNotifConfig();
    const c = S.notifConfig;
    if (!c.enabled || !c.regimeChange || !regime) { _nrLast = null; _nrCand = null; return; }
    const mode = S.tradingMode, fam = _nrFam(regime);
    if (!_nrLast || _nrLast.mode !== mode) { _nrLast = { mode: mode, regime: regime, fam: fam }; _nrCand = null; return; }
    if (fam === _nrLast.fam) { _nrLast.regime = regime; _nrCand = null; return; }
    if (!_nrCand || _nrCand.fam !== fam) { _nrCand = { fam: fam, regime: regime, n: 1 }; return; }
    _nrCand.regime = regime;
    if (++_nrCand.n < _NR_TENUE) return;
    const avant = _nrLast.regime;
    _nrLast = { mode: mode, regime: regime, fam: fam };
    _nrCand = null;
    notifRegimeChange(regime, avant);
  } catch(e) {}
}
window._notifRegimeWatch = _notifRegimeWatch;

// Notification Twin Live
function notifTwinAlert(msg) {
  _initNotifConfig();
  if(!S.notifConfig.twinAlert) return;
  sendNotif('👯 AURA Twin Live', msg, '👯', 'twin');
}
window.notifTwinAlert = notifTwinAlert;

// Toggle un type de notification
function toggleNotifType(type) {
  _initNotifConfig();
  S.notifConfig[type] = !S.notifConfig[type];
  renderNotifSettings();
}
window.toggleNotifType = toggleNotifType;

// Rendu de la section Notifications dans les Réglages
function renderNotifSettings() {
  const el = document.getElementById('notifSettingsSection');
  if(!el) return;
  _initNotifConfig();
  const perm = ('Notification' in window) ? Notification.permission : 'unsupported';
  const cfg  = S.notifConfig;
  const permLabel = perm === 'granted' ? '✅ Accordée'
                  : perm === 'denied'  ? '❌ Refusée'
                  : perm === 'unsupported' ? '⚠ Non supporté'
                  : '⏳ En attente';
  const permClass = perm === 'granted' ? 'granted'
                  : perm === 'denied'  ? 'denied'
                  : 'default';

  const types = [
    { key:'tradeOpen',     label:'Trade ouvert',        emoji:'📥', sub:'À chaque ouverture en EV / RE (l\'AA, bougies fabriquées, n\'en envoie pas)' },
    { key:'tradeClose',    label:'Trade fermé',          emoji:'📤', sub:'Avec résultat P&L, en EV / RE · une au plus par salve de 3 s (urgence, Bunker)' },
    { key:'tpSl',          label:'TP / SL atteint',      emoji:'🎯', sub:'Objectif ou stop (TP, SL, trailing, perte max) — remplace « Trade fermé » pour cette fermeture' },
    { key:'drawdownAlert', label:'Drawdown critique',    emoji:'⚠️', sub:'Au seuil de l\'alerte « Drawdown » (Alertes P&L)' },
    { key:'twinAlert',     label:'Twin Live alerte',     emoji:'👯', sub:'Quand le Twin passe devant le bot — il avance au battement (toutes les ~4 s), quelle que soit la page' },   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 34) avant : « il n'avance qu'à l'ouverture de l'accueil »
    { key:'regimeChange',  label:'Changement de régime', emoji:'📊', sub:'Régime du badge de l\'en-tête (mode à l\'écran)' },
  ];

  el.innerHTML = `
    <div class="notif-section">
      <div class="notif-section-title">🔔 Notifications Push</div>

      <!-- Permission -->
      <div class="notif-permission-bar">
        <div>
          <div class="notif-permission-label">Permission navigateur</div>
          <div style="font-size:8px;color:var(--t3);margin-top:2px;">Requis pour recevoir des alertes</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="notif-permission-status ${permClass}">${permLabel}</span>
          ${perm !== 'granted' && perm !== 'denied' && perm !== 'unsupported' ? `
            <button class="notif-request-btn" onclick="requestNotifPermission()">Activer</button>
          ` : ''}
          ${perm === 'granted' ? `
            <button class="notif-request-btn" onclick="sendNotif('🔔 Test AURA','Notifications fonctionnelles !','🔔','test')">Test</button>
          ` : ''}
        </div>
      </div>

      ${perm === 'unsupported' ? `
        <div style="font-size:9px;color:var(--t3);text-align:center;padding:8px;line-height:1.5;">
          L'app Android (WebView) n'a pas de notifications du système : ces réglages n'agissent que dans un navigateur.<br>
          Pour être prévenu hors de l'app : <strong>Telegram</strong> (accueil › 🔧 Outils Avancés › 🔔 Alertes) — trades EV / RE, alertes prix, objectif P&L, Bunker, résumé de la semaine.
        </div>
      ` : perm !== 'granted' ? `
        <div style="font-size:9px;color:var(--t3);text-align:center;padding:8px;line-height:1.5;">
          Appuie sur "Activer" puis autorise les notifications dans Chrome.<br>
          Fonctionne mieux si AURA est installée en PWA.
        </div>
      ` : `
        <!-- Types de notifications -->
        <div>
          ${types.map(t => `
            <div class="notif-row">
              <div class="notif-row-label">
                <span>${t.emoji}</span>
                <div>
                  <span>${t.label}</span>
                  <span class="notif-row-sub">${t.sub}</span>
                </div>
              </div>
              <button
                class="notif-toggle ${cfg[t.key] ? 'on' : ''}"
                onclick="toggleNotifType('${t.key}')"
                title="${cfg[t.key] ? 'Désactiver' : 'Activer'}"
              ></button>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
}
window.renderNotifSettings = renderNotifSettings;

// ═══════════════════════════════════════════════════════════════════
// v18 · #52 TWIN LIVE BOT — Bot observateur parallèle
// Stratégie alternative : seuils LMSR + 10%, stakes réduits à 60%
// Aucun capital réel engagé — observation pure
// ═══════════════════════════════════════════════════════════════════

// [GO ALERTES 2 · 14/11/2026] (ETAT n° 34b) un Twin PAR MODE : S.twinByMode = { sim, paperReal, real }, S.twin = celui du mode traité (chaque fonction du Twin
// appelle _initTwin d'abord). Avant : un seul S.twin pour les 3 modes — une position virtuelle ouverte sur les prix fabriqués de l'AA était fermée sur ceux de
// l'EV après une bascule d'écran, et son P&L comparé à celui d'un autre portefeuille. Sauvé (09b1 twinByMode → 09b2 _twinSane) : avant, jamais sauvegardé,
// le Twin redevenait inactif et vide à chaque relance.
function _initTwin() {
  if (!S.twinByMode || typeof S.twinByMode !== 'object' || Array.isArray(S.twinByMode)) S.twinByMode = {};
  const m = (typeof _walletKey === 'function') ? _walletKey(S.tradingMode) : (S.tradingMode || 'sim');
  const t0 = S.twinByMode[m];
  // un Twin mal formé (import « MAX permissif » qui copie le champ brut, relecture adverse du 14/11) est relu par _twinSane — sinon chaque tick levait
  if (!t0 || typeof t0 !== 'object' || !Array.isArray(t0.trades) || !t0.openPos || typeof t0.openPos !== 'object' || Array.isArray(t0.openPos)) S.twinByMode[m] = _twinSane({ [m]: t0 })[m] || _twinFresh();
  S.twin = S.twinByMode[m];
}
function _twinFresh() {
  return {
    active:     false,
    virtualPnl: 0,
    wins:       0,
    losses:     0,
    trades:     [],       // { ts, pair, side, virtualPnl, realPnl, stake }
    openPos:    {},       // { pair: { side, entryPrice, stake, ts } }
    // Paramètres stratégie alternative
    lmsrThreshold: 0.55,  // moins sélectif que le bot (0.60)
    stakeMultiplier: 0.6,  // 60% du stake du bot principal
    maxConcurrent: 3,      // max 3 positions simultanées
  };
}
// Relecture d'un Twin venu d'un fichier (09b2) : champs connus, du bon type ; 50 trades au plus ; positions virtuelles sur des paires connues seulement
function _twinSane(src) {
  const out = {};
  if (!src || typeof src !== 'object' || Array.isArray(src)) return out;
  const num = (v, d) => (typeof v === 'number' && isFinite(v)) ? v : d;
  ['sim', 'paperReal', 'real'].forEach(m => {
    const t = src[m]; if (!t || typeof t !== 'object' || Array.isArray(t)) return;
    const f = _twinFresh();
    f.active = t.active === true;
    f.virtualPnl = num(t.virtualPnl, 0); f.wins = Math.max(0, Math.round(num(t.wins, 0))); f.losses = Math.max(0, Math.round(num(t.losses, 0)));
    f.lmsrThreshold = num(t.lmsrThreshold, f.lmsrThreshold); f.stakeMultiplier = num(t.stakeMultiplier, f.stakeMultiplier); f.maxConcurrent = Math.max(0, Math.round(num(t.maxConcurrent, f.maxConcurrent)));
    if (t._devant === true) f._devant = true;
    if (typeof t.botBase === 'number' && isFinite(t.botBase)) { f.botBase = t.botBase; f.botInj = num(t.botInj, 0); }
    f.trades = (Array.isArray(t.trades) ? t.trades : []).filter(x => x && typeof x === 'object' && typeof x.pair === 'string' && isFinite(Number(x.virtualPnl))).slice(-50)
      .map(x => ({ ts: num(x.ts, 0), pair: x.pair, side: x.side === 'short' ? 'short' : 'long', virtualPnl: Number(x.virtualPnl), realPnl: null, stake: num(x.stake, 0), pnlPct: num(x.pnlPct, 0) }));
    const op = (t.openPos && typeof t.openPos === 'object' && !Array.isArray(t.openPos)) ? t.openPos : {};
    Object.keys(op).forEach(p => {
      const o = op[p];
      if (typeof PAIRS === 'undefined' || !PAIRS[p] || !o || typeof o !== 'object' || !(Number(o.entryPrice) > 0)) return;
      f.openPos[p] = { side: o.side === 'short' ? 'short' : 'long', entryPrice: Number(o.entryPrice), stake: num(o.stake, 0), ts: num(o.ts, 0) };
    });
    out[m] = f;
  });
  return out;
}
// [GO ALERTES 2 · 14/11/2026] (relecture adverse du 14/11) le P&L du BOT comparé au Twin se mesure depuis l'ACTIVATION du Twin (base posée par toggleTwinLive,
// sauvée avec lui), sur l'argent à Rams (02 _pnlBasis), injection retranchée. Avant : S.portfolio − S._startPortfolio, recalé à chaque chargement (09b2) —
// un Twin sauvé et relu aurait comparé son cumul depuis l'activation à un bot remis à 0 par la relance (« Twin devant » faux, notifié).
function _twinBotPnl(tw) {
  tw = tw || S.twin;
  const now = (typeof _pnlBasis === 'function') ? Number(_pnlBasis()) : (Number(S.portfolio) || 0);
  const inj = Number(S.ownFundsInjected) || 0;
  if (!tw || !isFinite(now)) return 0;
  if (!(typeof tw.botBase === 'number' && isFinite(tw.botBase))) { tw.botBase = now; tw.botInj = inj; }
  if (inj < (Number(tw.botInj) || 0)) tw.botInj = inj;
  return (now - tw.botBase) - (inj - (Number(tw.botInj) || 0));
}
window._initTwin = _initTwin; window._twinSane = _twinSane; window._twinBotPnl = _twinBotPnl;

// Le Twin "décide" en parallèle — [GO NETTOYAGE · 18/10/2026] (ETAT n° 34) appelé par le battement (08 simTick, 1 tick sur 4), plus par l'ouverture de l'accueil
function tickTwinLive() {
  _initTwin();
  if(!S.twin.active) return;

  const pairs = Object.keys(PAIRS || {});
  pairs.forEach(pair => {
    const ps  = S.pairStates[pair];
    if(!ps || !ps.price) return;

    const openPos = S.twin.openPos[pair];

    // ── Clôture virtuelle : si position ouverte > 2 cycles ou TP/SL atteint ──
    if(openPos) {
      const price = ps.price;
      const pnlPct = openPos.side === 'long'
        ? (price - openPos.entryPrice) / openPos.entryPrice * 100
        : (openPos.entryPrice - price) / openPos.entryPrice * 100;

      const shouldClose = Math.abs(pnlPct) > 2.5  // TP/SL 2.5%
                       || (Date.now() - openPos.ts) > (ps.cycleMax || 120) * 2000;

      if(shouldClose) {
        const virtualPnl = openPos.stake * pnlPct / 100;
        S.twin.virtualPnl += virtualPnl;
        if(virtualPnl >= 0) S.twin.wins++; else S.twin.losses++;
        S.twin.trades.push({
          ts: Date.now(), pair,
          side: openPos.side,
          virtualPnl,
          realPnl: null,  // on n'a pas le vrai P&L en parallèle
          stake: openPos.stake,
          pnlPct
        });
        if(S.twin.trades.length > 50) S.twin.trades.shift();
        delete S.twin.openPos[pair];
      }
      return;
    }

    // ── Ouverture virtuelle : seuil LMSR différent ──
    const concurrentCount = Object.keys(S.twin.openPos).length;
    if(concurrentCount >= S.twin.maxConcurrent) return;

    const prob  = typeof lmsrP === 'function' ? lmsrP(ps) : 0.5;
    const thr   = S.twin.lmsrThreshold;
    const side  = prob > (1 - thr + 0.5) ? 'long' : prob < (thr - 0.5 + (1-thr)) ? 'short' : null;

    // Seuil simplifié : long si > 0.55, short si < 0.45
    const goLong  = prob > thr;
    const goShort = prob < (1 - thr);

    if(goLong || goShort) {
      const realStake = ps.stake || 10;
      const twinStake = realStake * S.twin.stakeMultiplier;
      S.twin.openPos[pair] = {
        side:       goLong ? 'long' : 'short',
        entryPrice: ps.price,
        stake:      twinStake,
        ts:         Date.now(),
      };
    }
  });

  // [GO ALERTES · 15/10/2026] « 👯 Twin Live alerte · quand le Twin passe devant le bot » : notifTwinAlert n'avait aucun appelant. Même lecture que
  // l'encart (_twinVerdict, aussi utilisé par renderTwinLive) : une notification quand le verdict DEVIENT « Twin devant », pas à chaque tick.
  // [GO ALERTES 2 · 14/11/2026] (ETAT n° 34b) hystérésis : l'alerte n'est réarmée que quand le BOT repasse devant (ou Twin coupé / moins de 3 trades) — avant,
  // un écart qui oscillait autour de 1 $ (« Twin devant » ↔ « égal ») renvoyait la notification à chaque passage. Le message dit le mode (« EV · Twin … »).
  const _behindTw = (typeof _modeBehind === 'function') && _modeBehind() === true;
  try {
    const v = _twinVerdict();
    const lab = (typeof _modeLab === 'function') ? _modeLab(S.tradingMode) + ' · ' : '';
    if (v.etat === 'twin' && S.twin._devant !== true) { S.twin._devant = true; if (!(_behindTw && S.tradingMode === 'sim')) notifTwinAlert(lab + `Twin +$${v.delta.toFixed(2)} devant le bot sur ${v.n} trades`); }
    else if (v.etat === 'bot' || v.etat === 'attente' || v.etat === 'inactif') S.twin._devant = false;
  } catch(e) {}

  // Rafraîchir UI si sur la page HOME — [GO ALERTES 2] seulement pour le mode à l'écran (un mode derrière l'écran fait avancer SON Twin, 08 _bgModeWatch)
  if(S.currentPage === 0 && !_behindTw) {
    try { renderTwinLive(); } catch(e) {}
  }
}
window.tickTwinLive = tickTwinLive;
// Verdict Twin / bot — celui que l'encart affiche (seuils de l'encart d'origine : 3 trades, écart de 1 $)
function _twinVerdict() {
  _initTwin();
  const twin = S.twin, n = twin.trades.length;
  const mainPnl = _twinBotPnl(twin);   // [GO ALERTES 2 · 14/11/2026] depuis l'activation du Twin — avant : portefeuille − _startPortfolio (recalé à chaque chargement)
  const delta = twin.virtualPnl - mainPnl;
  if (!twin.active && n === 0) return { etat: 'inactif', n: n, delta: delta, mainPnl: mainPnl };
  if (n < 3) return { etat: 'attente', n: n, delta: delta, mainPnl: mainPnl };
  if (Math.abs(delta) < 1) return { etat: 'egal', n: n, delta: delta, mainPnl: mainPnl };
  return { etat: twin.virtualPnl > mainPnl ? 'twin' : 'bot', n: n, delta: delta, mainPnl: mainPnl };
}
window._twinVerdict = _twinVerdict;

function toggleTwinLive() {
  _initTwin();
  S.twin.active = !S.twin.active;
  // [GO ALERTES 2 · 14/11/2026] une activation ouvre une observation neuve : le Twin et le bot partent du même instant (base du bot posée ici, réglages gardés)
  if (S.twin.active) {
    const k = _twinFresh(); ['virtualPnl', 'wins', 'losses', 'trades', 'openPos'].forEach(f => { S.twin[f] = k[f]; });
    delete S.twin._devant; delete S.twin.botBase; _twinBotPnl(S.twin);
  }
  renderTwinLive();
  const btn = document.querySelector('.twin-toggle');
  if(btn) btn.textContent = S.twin.active ? 'Désactiver' : 'Activer';
  showToast(S.twin.active ? '👯 Twin Live activé' : '👯 Twin Live désactivé', 1800, S.twin.active ? 'win' : 'user');
}
window.toggleTwinLive = toggleTwinLive;

function renderTwinLive() {
  _initTwin();
  const twin = S.twin;
  const badgeEl   = document.getElementById('twinBadge');
  const mainPnlEl = document.getElementById('twinMainPnl');
  const altPnlEl  = document.getElementById('twinAltPnl');
  const mainWrEl  = document.getElementById('twinMainWr');
  const altWrEl   = document.getElementById('twinAltWr');
  const insightEl = document.getElementById('twinInsight');
  const tradesEl  = document.getElementById('twinTrades');
  const toggleBtn = document.querySelector('.twin-toggle');

  if(badgeEl) {
    badgeEl.textContent = twin.active ? 'ACTIF' : 'INACTIF';
    badgeEl.className = 'twin-badge ' + (twin.active ? 'on' : 'off');
  }
  if(toggleBtn) toggleBtn.textContent = twin.active ? 'Désactiver' : 'Activer';

  // P&L bot principal
  const mainPnl = _twinBotPnl(twin);   // [GO ALERTES 2 · 14/11/2026] depuis l'activation du Twin (avant : portefeuille − _startPortfolio, recalé à chaque chargement)
  const mainWr  = S.totalTrades > 0 ? Math.round(S.winTrades / S.totalTrades * 100) : 0;
  const twinWr  = (twin.wins + twin.losses) > 0 ? Math.round(twin.wins / (twin.wins + twin.losses) * 100) : 0;

  if(mainPnlEl) {
    mainPnlEl.textContent = (mainPnl >= 0 ? '+' : '') + '$' + mainPnl.toFixed(2);
    mainPnlEl.style.color = mainPnl >= 0 ? 'var(--up)' : 'var(--down)';
  }
  if(altPnlEl) {
    altPnlEl.textContent = twin.active || twin.trades.length > 0
      ? (twin.virtualPnl >= 0 ? '+' : '') + '$' + twin.virtualPnl.toFixed(2)
      : '—';
    altPnlEl.style.color = twin.virtualPnl >= 0 ? 'var(--up)' : 'var(--down)';
  }
  if(mainWrEl) mainWrEl.textContent = S.totalTrades > 0 ? `WR ${mainWr}% · ${S.totalTrades} trades` : '—';
  if(altWrEl)  altWrEl.textContent  = twin.trades.length > 0 ? `WR ${twinWr}% · ${twin.trades.length} trades` : '—';

  // Insight — [GO ALERTES · 15/10/2026] verdict partagé avec la notification Twin (_twinVerdict)
  if(insightEl) {
    const _v = _twinVerdict();
    if(_v.etat === 'inactif') {
      insightEl.textContent = 'Activez le Twin pour démarrer l\'observation parallèle.';
    } else {
      const delta = _v.delta;
      const n = _v.n;
      if(_v.etat === 'attente') {
        insightEl.textContent = `⏳ ${n}/3 trades nécessaires pour l'analyse comparative…`;
      } else if(_v.etat === 'egal') {
        insightEl.textContent = `⚖️ Performances équivalentes sur ${n} trades. Les deux stratégies convergent.`;
      } else if(_v.etat === 'twin') {
        insightEl.textContent = `🔵 Twin +$${Math.abs(delta).toFixed(2)} devant sur ${n} trades. Stratégie moins sélective plus rentable ici.`;
        insightEl.style.color = 'var(--pur)';
      } else {
        insightEl.textContent = `✅ Bot principal +$${Math.abs(delta).toFixed(2)} devant sur ${n} trades. Sélectivité payante.`;
        insightEl.style.color = 'var(--up)';
      }
    }
  }

  // Derniers trades Twin
  if(tradesEl) {
    const recent = twin.trades.slice().reverse().slice(0, 8);
    if(recent.length === 0) {
      tradesEl.innerHTML = '';
    } else {
      tradesEl.innerHTML = recent.map(t => {
        const win = t.virtualPnl >= 0;
        const ago = Math.floor((Date.now() - t.ts) / 60000);
        return `<div class="twin-trade-row">
          <span>${t.pair} ${t.side === 'long' ? '↑' : '↓'}</span>
          <span style="color:${win?'var(--up)':'var(--down)'}">
            ${win?'+':''}$${t.virtualPnl.toFixed(2)} (${t.pnlPct?.toFixed(2)||'?'}%)
          </span>
          <span>il y a ${ago}m</span>
        </div>`;
      }).join('');
    }
  }
}
window.renderTwinLive = renderTwinLive;

// ═══════════════════════════════════════════════════════════════
// v15 · #24 TRUST SCORE GLOBAL — Santé du système 0-100
// ═══════════════════════════════════════════════════════════════

function computeTrustScore() {
  let score = 100;
  const reasons = [];

  // 1. Win Rate (max -25 pts)
  const totalTrades = S.totalTrades || 0;
  const winRate = totalTrades > 0 ? (S.winTrades || 0) / totalTrades : null;
  if (winRate !== null) {
    if (winRate < 0.30)      { score -= 25; reasons.push('WR critique ' + Math.round(winRate*100) + '%'); }
    else if (winRate < 0.50) { score -= 15; reasons.push('WR faible ' + Math.round(winRate*100) + '%'); }
    else if (winRate < 0.60) { score -= 5; }
  } else {
    score -= 5; // pas encore de trades
  }

  // 2. Drawdown (max -20 pts)
  const dd = S.perf?.maxDrawdown || 0;
  if (dd < -0.20)      { score -= 20; reasons.push('Drawdown sévère ' + (dd*100).toFixed(1) + '%'); }
  else if (dd < -0.10) { score -= 10; reasons.push('Drawdown élevé ' + (dd*100).toFixed(1) + '%'); }
  else if (dd < -0.05) { score -= 5; }

  // 3. Sharpe ratio (max -15 pts)
  const sharpe = S.perf?.sharpe || 0;
  if (sharpe < -0.5)  { score -= 15; reasons.push('Sharpe négatif ' + sharpe.toFixed(2)); }
  else if (sharpe < 0) { score -= 8; }
  else if (sharpe < 0.5) { score -= 3; }

  // 4. P&L net (max -15 pts)
  const pnlNet = (typeof _feesNetTotal === 'function') ? _feesNetTotal() : (S.fees?.totalPnlNet || 0);   // [GO ALERTES 2 · 14/11/2026] (n° 96) le net de l'écran Fiscal
  const portfolio = S.portfolio || 0;
  if (portfolio > 0 && pnlNet < 0) {
    const pnlPct = Math.abs(pnlNet) / portfolio;
    if (pnlPct > 0.05)      { score -= 15; reasons.push('P&L net négatif'); }
    else if (pnlPct > 0.02) { score -= 8; }
    else                    { score -= 3; }
  }

  // 5. Agents actifs et sains (max -10 pts)
  const agents = S.agents || [];
  const brokenAgents = agents.filter(a => (a.fitness || 0) <= 80).length;
  const brokenPct = agents.length > 0 ? brokenAgents / agents.length : 0;
  if (brokenPct > 0.5)      { score -= 10; reasons.push(brokenAgents + ' agents cassés'); }
  else if (brokenPct > 0.3) { score -= 5; }

  // 6. Capital engagé (max -10 pts)
  const cap = typeof getCapitalSummary === 'function' ? getCapitalSummary() : null;
  if (cap && cap.maxAllowed > 0) {
    const engagePct = cap.staked / cap.maxAllowed;
    if (engagePct > 0.90) { score -= 10; reasons.push('Surexposition capital'); }
    else if (engagePct > 0.75) { score -= 5; }
  }

  // 7. Régime marché défavorable (max -5 pts)
  const regime = typeof detectMarketRegime === 'function' ? detectMarketRegime() : 'calm'; // [P0] source unique (S.regime : fantôme jamais écrit, supprimé)
  if (regime === 'volatile_bear' || regime === 'bear') {
    score -= 5; reasons.push('Régime baissier');
  }

  // 8. v21 · Score sentiment Veille Marché (max -10 pts)
  if(S.veilleData && typeof S.veilleData.sentimentScore === 'number') {
    const sentTs = S.veilleData.sentimentTs || 0;
    const sentFresh = (Date.now() - sentTs) < 30 * 60 * 1000; // < 30 min
    if(sentFresh) {
      const sent = S.veilleData.sentimentScore;
      if(sent <= -50)       { score -= 10; reasons.push('Sentiment très baissier'); }
      else if(sent <= -20)  { score -= 5; reasons.push('Sentiment baissier'); }
      else if(sent >= 50)   { score += 5; } // bonus si très haussier
    }
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  // Label
  const label = score >= 80 ? '✅ Optimal'
              : score >= 60 ? '🟡 Surveillance'
              : score >= 40 ? '🟠 Attention'
              : '🔴 Critique';

  // Couleur barre
  const color = score >= 80 ? 'var(--up)'
              : score >= 60 ? '#f59e0b'
              : score >= 40 ? '#f97316'
              : 'var(--down)';

  return { score, label, color, reasons };
}
window.computeTrustScore = computeTrustScore;

function updateTrustScore() {
  const ts = computeTrustScore();
  const barEl    = document.getElementById('trustScoreBar');
  const valEl    = document.getElementById('trustScoreVal');
  const lblEl    = document.getElementById('trustScoreLabel');
  const detailEl = document.getElementById('trustScoreDetail');
  if(barEl) {
    barEl.style.width      = ts.score + '%';
    barEl.style.background = ts.color;
  }
  if(valEl) {
    valEl.textContent = ts.score;
    valEl.style.color = ts.color;
  }
  if(lblEl) lblEl.textContent = ts.label;
  if(detailEl) {
    detailEl.textContent = ts.reasons.length > 0
      ? '⚠ ' + ts.reasons.slice(0, 3).join(' · ')
      : '✓ Tous les indicateurs sont sains';
    detailEl.style.color = ts.reasons.length > 0 ? 'var(--gold)' : 'var(--up)';
  }
}
window.updateTrustScore = updateTrustScore;

// ═══════════════════════════════════════════════════════════════
// v11quater · MODE MANU ENRICHI — TP/SL + Boutons + Capital
// ═══════════════════════════════════════════════════════════════

// Calcule les propositions TP/SL du bot selon RSI/Régime/ATR
// [CONSIGNES · 06/10/2026] La règle ci-dessous lit ps.atr, qui n'existe nulle part (go manu, 05/10) : elle donnait toujours la même
// distance fixe (+1,05 % / −0,70 % en régime calme), pas la règle des bots que la fiche MAN affiche. Désormais : la règle de sortie des bots
// pour CE sens (10h _manPlan, = 10f tpPctE / slPctE : force de la décision commune + signaux techniques du sens + volatilité), en prix sur le
// prix courant, sans arrondi (comme la fiche MAN, 10e). L'ancienne règle ne sert plus qu'à défaut. Lu par 02 openPosition (toute ouverture manuelle) et « ↻ Réinitialiser propositions bot ».
function _calcBotTpSl(pair, side) {
  const ps  = S.pairStates[pair];
  const cfg = PAIRS[pair];
  if(!ps || !cfg) return { tp: null, sl: null };

  try {
    const px = Number(ps.price), d = side === 'long' ? 1 : -1;
    const pl = (typeof _manPlan === 'function' && px > 0) ? _manPlan(pair) : null;
    const L  = pl && pl.lv ? pl.lv[side === 'short' ? 'short' : 'long'] : null;
    if (L && L.tp > 0 && L.sl > 0 && L.tp < 100 && L.sl < 100) {
      return { tp: px * (1 + d * L.tp / 100), sl: px * (1 - d * L.sl / 100), tpPct: L.tp, slPct: L.sl, src: 'bots' };
    }
  } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }

  const price  = ps.price;
  const atr    = ps.atr || (price * 0.005);   // fallback 0.5%
  const regime = ps.regime || 'calm';
  const rsi    = ps.rsi14 || 50;

  // Facteurs selon régime
  const mult = regime === 'volatile' ? 2.2
             : regime === 'calm'     ? 1.4
             : regime === 'bear'     ? 1.1
             : 1.6;

  const tpDist = atr * mult * 1.5;   // TP plus loin que SL
  const slDist = atr * mult;

  let tp, sl;
  if(side === 'long') {
    tp = price + tpDist;
    sl = price - slDist;
  } else {
    tp = price - tpDist;
    sl = price + slDist;
  }

  const dec = cfg.dec >= 4 ? cfg.dec : 2;
  return {
    tp: parseFloat(tp.toFixed(dec)),
    sl: parseFloat(sl.toFixed(dec))
  };
}
window._calcBotTpSl = _calcBotTpSl;

// Formater prix selon la paire

// Renforcer position existante (augmenter la mise de 20%)
function manuReinforce(pair) {
  const pos = S.openPositions.find(p => p.pair === pair);
  if(!pos) { showToast('⚠ Pas de position ouverte sur '+pair, 2000, 'warn'); return; }
  const ps = S.pairStates[pair];
  if(!ps) return;
  const addStake = Math.max(5, Math.round((pos.stakeUsdt || 0) * 0.2));
  if(S.tradingAccount < addStake) {
    showToast('⚠ Capital insuffisant pour renforcer', 2000, 'warn'); return;
  }
  // [GO ARGENT · 13/10/2026] la mise ajoutée achète au prix DU MOMENT : prix d'entrée effectif, mise et exposition par la règle commune (02
  // _addToPosition). Avant : la mise montait mais le prix d'entrée restait le 1er — la fermeture comptait l'ajout depuis ce prix (même défaut que
  // la pyramide, ETAT n° 4) : un renforcement fait après une hausse était crédité de la hausse qu'il n'a pas vécue.
  const _px = Number(ps.price);
  if (!(_px > 0) || typeof _addToPosition !== 'function' || _addToPosition(pos, addStake, _px) === null) {
    showToast('⚠ '+pair+' : renforcement impossible (pas de prix, position illisible ou exécution TWAP en cours)', 2500, 'warn'); return;
  }
  S.tradingAccount -= addStake;
  S.portfolio = (typeof _computePortfolio==='function') ? _computePortfolio() : ((S.cashAccount||0)+(S.tradingAccount||0));   // [23/08] canonique
  showToast('✅ '+pair+' renforcé +$'+addStake+' · entrée moyenne '+pos.entryPrice.toPrecision(6), 2000, 'win');
  if(typeof renderActionsGrid === 'function') try { renderActionsGrid(); } catch(e) {}
  if(typeof renderOpenPosSummary === 'function') try { renderOpenPosSummary(); } catch(e) {}
}
window.manuReinforce = manuReinforce;

// Inverser position (fermer et ouvrir dans l'autre sens)
// [CONSIGNES · 06/10/2026] Sonde du 06/10 (clic réel) : ETH LONG mise 80 $, TP 1,5 %, SL 0,7 %, consignes 3 % / 90 min → inversé en SHORT
// mise 30 $ (la mise par défaut de la paire), TP 1,05 % (règle fixe), consignes perdues ; « inversé » dit même si rien ne rouvrait.
// Désormais la nouvelle position garde ta mise, ton levier, les MÊMES distances de TP et de SL (posées du bon côté pour le nouveau sens) et
// tes consignes (perte max, durée — la durée repart de zéro : c'est un nouveau trade). Résultat vérifié avant d'être dit.
// [GO N° 62 · 15/11/2026] (ETAT n° 62) « Inverser » fermait la position PUIS cherchait à combien la rouvrir, sans rien demander : mise réduite ou rien
// rouvert, appris après coup ; levier arrondi (×1,4 rouvert en ×1, ×1,5 en ×2) ; avec un levier de paire, la mise était cherchée SANS l'emprunt de la part
// à levier, qu'openPosition (02) prend AVANT son contrôle de capital (branche « levier » : plafond = dette − mises engagées) → « fermé, mais … non rouvert ».
// Désormais, AVANT de fermer : _invPlan calcule l'état d'après la fermeture (_invApres : la même suite d'argent que closePosition) et ce qu'openPosition y
// accepterait (_invPasse : son emprunt, son contrôle, son emprunt « juste à temps », sans rien écrire) ; une question dit la fermeture et la réouverture
// (mise, levier exact, et pourquoi si moins). Rien ne peut être rouvert → rien n'est fermé. Après la fermeture, la réouverture annoncée est revérifiée sur
// l'état réel : différente → nouvelle question avec les vrais montants (rien n'est rouvert sans ton accord). Aucun chemin du bot n'appelle ces fonctions.
// État modifié le temps d'un calcul (le portefeuille du mode à l'écran), remis au centime dans finally : rien d'autre ne tourne entre les deux (synchrone).
function _invAvec(o, fn) {
  const keep = {};
  Object.keys(o).forEach(k => { keep[k] = S[k]; });
  try { Object.keys(o).forEach(k => { S[k] = o[k]; }); return fn(); }
  finally { Object.keys(keep).forEach(k => { S[k] = keep[k]; }); }
}
// Ce que 02 borrowLeverage prêterait pour la part à levier (mêmes refus, même ordre), sans rien écrire.
function _invEmprunt(a) {
  a = Number(a) || 0;
  let cap10 = Infinity; try { cap10 = _tradingCapitalBase() * 10; } catch (e) {}
  if ((Number(S.leverageBorrowed) || 0) + a > cap10) return 0;
  if (a <= 0 || (Number(S.leverage) || 0) === 0) return 0;
  const v = Math.min(Number(S.leverageReserve), a);
  return v < 10 ? 0 : v;
}
// openPosition (02, ouverture à la main) accepterait-elle la mise x au levier L ? Sa suite exacte : emprunt de la part à levier, contrôle de capital
// (09j validateManualExposure) AVEC cet emprunt, emprunt « juste à temps » de l'index (02 ensureLeverageCoverForTrade), mise ≤ trading. Rien n'est écrit.
function _invPasse(x, L) {
  const bonus = x * (L - 1), b = bonus > 0 ? _invEmprunt(bonus) : 0;
  return _invAvec({ leverageBorrowed: (Number(S.leverageBorrowed) || 0) + b, leverageReserve: (Number(S.leverageReserve) || 0) - b }, () => {
    const c = validateManualExposure(x, b);
    if (!c.ok && c.available < x * 0.5) return { ok: false, b, why: 'cap', c };
    const T = S.tradingAccount || 0, ix = S.leverage || 0;
    let jit = 0, tient = T;
    if (ix >= 1) {
      const base = _tradingCapitalBase(), Bn = S.leverageBorrowed || 0, mm = S.leverageMaxMult || 10;
      const maxB = base * Math.min(ix, mm) - Bn, abs = base * mm, p9 = (abs > 0 ? Bn / abs * 100 : 0) >= 95;
      if (maxB > 0 && !p9) { tient = T + maxB; if (x > T) jit = Math.min(x - T, maxB); }
    }
    if (x > T + jit + 1e-9) return { ok: false, b, why: 'trading', tient, ix: ix >= 1 };
    return { ok: true, b };
  });
}
// La plus grande mise ≤ stake qu'openPosition accepterait au levier lev, sinon à ×1 si c'est le levier qui bloque. { x, L, b, why, levWhy } — x = 0 : rien.
function _invChoix(pair, stake, lev) {
  const meilleur = (L) => {
    const r0 = _invPasse(stake, L);
    if (r0.ok) return { x: stake, L, b: r0.b, r0 };
    let lo = 0, hi = stake;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (_invPasse(m, L).ok) lo = m; else hi = m; }
    const x = Math.floor(lo * 100) / 100, r = x >= 0.01 ? _invPasse(x, L) : null;
    return r && r.ok ? { x, L, b: r.b, r0 } : { x: 0, L, b: 0, r0 };
  };
  const A = meilleur(lev), U = lev > 1 + 1e-9 ? meilleur(1) : A, c = U.x > A.x + 0.005 ? U : A;
  const pourquoi = (r) => r.why === 'trading' ? 'le trading' + (r.ix ? ' (emprunt du levier compris)' : '') + ' ne tiendra que ' + fmt$2(Math.max(0, r.tient)) + ' après la fermeture'
    : 'contrôle de capital : ' + (r.c && r.c.phase5 && r.c.phase5Mode === 'leverage' ? 'avec une dette de levier, plafond = dette − mises engagées (' + fmt$2(Math.max(0, r.c.phase5Cap)) + ')'
      : r.c && r.c.phase5 ? 'mise ≤ trading (' + fmt$2(Math.max(0, r.c.available)) + ')'
      : 'exposition ≤ ' + (r.c && r.c.autoCap ? '80 % de ' : '') + 'trading + réserve du levier');
  c.why = c.x < stake - 0.005 ? pourquoi(c.r0) : '';
  if (c.L < lev) c.levWhy = 'à ×' + _levTxt(lev) + ', ' + pourquoi(A.r0);
  else if (c.x > 0 && c.b < c.x * (lev - 1) - 0.005) { try { c.levWhy = _pairLevShortWhy(c.x * (lev - 1), c.b); } catch (e) { c.levWhy = 'emprunt du levier réduit'; } }
  c.eff = c.x > 0 ? (c.x + c.b) / c.x : 1;
  return c;
}
// L'état du portefeuille du mode à l'écran juste APRÈS closePosition(pos) au prix du moment — même suite que 02 closePosition / recordFees : part à levier
// « exposition » rendue au compteur, mise rendue, résultat (perte bornée à la mise), frais (réserve anti-négatif d'abord), frais restés dus, impôt (16,
// estimé par _fiscLatentTaxUsd sur cette seule position), emprunt versé en argent rendu, part caisse du gain, dette orpheline (P2), réserve du levier
// recalculée la position encore comptée (comme closePosition), puis la position retirée. Rien n'est écrit. { etat, usd, frais, impot }
function _invApres(pos) {
  const ps = S.pairStates[pos.pair], fx = Number(pos._forcedExitPx);
  const px = (isFinite(fx) && fx > 0) ? fx : (ps ? ps.price : pos.entryPrice);
  const lt = _posLatent(pos, px), usd = lt.usd, F = _posCloseFees(pos, lt.pct).total, stake = Number(pos.stakeUsdt) || 0;
  let T = S.tradingAccount || 0, B = S.leverageBorrowed || 0, auto = S._autoLevBorrowed || 0, A = Math.max(0, S.antiNegReserve || 0), C = S.cashAccount || 0;
  const cash = _posLevCash(pos), expo = Math.max(0, (Number(pos.levBorrowed) || 0) - cash);
  B -= Math.min(B, expo);
  const p2 = ((S.leverage || 0) === 0 && auto > 0) ? Math.min(auto, T + stake) : 0;
  T = Math.max(0, T + stake); T = Math.max(0, T + usd);
  const res = Math.max(0, (typeof pos._reservedAmount === 'number' && pos._reservedAmount >= 0) ? pos._reservedAmount : F), pris = Math.min(res, A), couvert = Math.min(pris, F);
  T += pris - couvert; A -= pris; T = Math.max(0, T - (F - couvert));
  const w = (typeof _activeWallet === 'function') ? _activeWallet() : null;
  T -= Math.min(Math.max(0, Number(w && w._feesDue) || 0), Math.max(0, T));
  let impot = 0;
  if (S.taxConfig && S.taxConfig.region === 'BE' && typeof _fiscOnClose === 'function' && typeof _fiscLatentTaxUsd === 'function') {
    try { impot = Number(_invAvec({ openPositions: [pos] }, () => _fiscLatentTaxUsd(_walletKey()))) || 0; } catch (e) { impot = 0; }
  }
  T = impot > 0 ? T - Math.min(impot, Math.max(0, T)) : T + Math.min(-impot, Math.max(0, S.fiscalReserveAccount || 0));
  if (cash > 0) { const pay = Math.min(cash, Math.max(0, T), Math.max(0, B)); T -= pay; B -= pay; auto = Math.max(0, auto - pay); }
  if (usd > 0) {
    const split = (typeof S.profitSplitCaissePct === 'number' ? S.profitSplitCaissePct : 30) / 100;
    const toC = Math.min(Math.max(0, usd - F - impot) * split, Math.max(0, T)); T -= toC; C += toC;
  }
  if (p2 > 0) {
    const libre = Math.max(0, B - (S.openPositions || []).reduce((s, p) => s + (p === pos ? 0 : Math.max(0, Number(p && p.levBorrowed) || 0)), 0));
    const rp = Math.min(p2, Math.max(0, T), auto, libre);
    if (rp > 0) { T -= rp; B -= rp; auto -= rp; }
  }
  const eng = (S.openPositions || []).reduce((s, p) => s + (Number(p && p.stakeUsdt) || 0), 0);
  const R = Math.max(0, Math.max(0, C + T + eng - B) * 10 - B);
  return { etat: { tradingAccount: T, leverageBorrowed: B, leverageReserve: R, cashAccount: C, _autoLevBorrowed: auto, antiNegReserve: A,
    openPositions: (S.openPositions || []).filter(p => p !== pos) }, usd, frais: F, impot };
}
// Le plan d'« Inverser » : la fermeture estimée et la réouverture que l'état d'après accepterait (_invChoix sur _invApres). Lecture seule.
function _invPlan(pos) {
  const stake = Number(pos.stakeUsdt) || 0;
  const lev = stake > 0 ? Math.max(1, Math.round((Number(pos.totalExposure) || stake) / stake * 1e6) / 1e6) : 1;   // le levier EXACT de la position (avant : arrondi)
  const ap = _invApres(pos);
  const ch = _invAvec(ap.etat, () => _invChoix(pos.pair, stake, lev));
  return { stake, lev, ap, ch };
}
function _invQuestion(pair, side, newSide, p) {
  const c = p.ch, lt = (L, b, x) => L > 1 + 1e-9 || b > 0 ? ' · ×' + _levTxt((x + b) / x, b < x * (L - 1) - 0.005 ? L : 0) + ' (exposition ' + fmt$2(x + b) + ')' : '';
  const net = p.ap.usd - p.ap.frais;
  return '↓ Inverser ' + pair + '\n\n'
    + '1. Fermer le ' + side.toUpperCase() + ' · mise ' + fmt$2(p.stake) + ' · résultat ≈ ' + (net >= 0 ? '+' : '−') + fmt$2(Math.abs(net)) + ' (frais compris)'
    + (Math.abs(p.ap.impot) >= 0.005 ? ' · impôt ≈ ' + fmt$2(Math.abs(p.ap.impot)) + (p.ap.impot > 0 ? ' au dépôt fiscal' : ' rendu') : '') + '\n'
    + '2. Ouvrir un ' + newSide.toUpperCase() + ' · mise ' + fmt$2(c.x) + lt(c.L, c.b, c.x) + '\n'
    + '   TP / SL aux mêmes distances, mêmes consignes.'
    + (c.why ? '\n\n⚠ Mise ' + fmt$2(c.x) + ' au lieu de ' + fmt$2(p.stake) + ' : ' + c.why : '')
    + (c.levWhy ? '\n⚠ ×' + _levTxt(c.eff, c.eff < p.lev - 0.005 ? p.lev : 0) + ' au lieu de ×' + _levTxt(p.lev) + ' : ' + c.levWhy : '');
}
function manuInvert(pair) {
  const pos = S.openPositions.find(p => p.pair === pair);
  if(!pos) { showToast('⚠ Pas de position ouverte sur '+pair, 2000, 'warn'); return; }
  if (pos._voix === 'tendance') { showToast('📈 ' + pos.pair + ' : position de la voix tendance — ni TP, ni SL, ni inversion (elle se retourne seule) ; ✕ pour la fermer', 3500, 'warn'); return; }   // [GO TENDANCE RÉELLE · 12/11/2026]
  const newSide = pos.side === 'long' ? 'short' : 'long';
  const e0 = Number(pos.entryPrice);
  const dist = (x) => (Number(x) > 0 && e0 > 0) ? Math.abs(Number(x) / e0 - 1) * 100 : null;
  const keep = { tpPct: dist(pos.tp), slPct: dist(pos.sl), maxLossPct: pos._manMaxLossPct, timeoutMin: pos._manTimeoutMin };
  const ps = S.pairStates[pair];
  // [GO N° 62 · 15/11/2026] le plan AVANT de fermer, la question, puis la fermeture
  let plan = null;
  try { plan = _invPlan(pos); } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  if (!plan || !ps) { showToast('⚠ ' + pair + ' : inversion impossible à calculer · rien n\'est fermé', 3500, 'warn'); return; }
  if (!(plan.ch.x >= 0.01)) {
    showToast('⚠ ' + pair + ' : rien ne pourrait être rouvert en ' + newSide.toUpperCase() + ' (' + (plan.ch.why || '—') + ') · rien n\'est fermé — ✕ pour seulement fermer', 5000, 'warn');
    return;
  }
  if (typeof confirm === 'function' && !confirm(_invQuestion(pair, pos.side, newSide, plan))) { showToast('↓ Inverser ' + pair + ' annulé · rien n\'a changé', 2000, 'info'); return; }
  closePosition(pos.id);
  if (S.openPositions.some(p => p && p.id === pos.id)) { showToast('⚠ '+pair+' : fermeture non aboutie · pas d\'inversion', 3000, 'warn'); return; }
  // la réouverture annoncée, revérifiée sur l'état RÉEL d'après la fermeture ; différente → nouvelle question avec les vrais montants
  let ch = plan.ch;
  try {
    const r = _invPasse(ch.x, ch.L);
    if (!(r.ok && Math.abs(r.b - ch.b) < 0.005)) {
      const c2 = _invChoix(pair, plan.stake, plan.lev);
      if (!(c2.x >= 0.01)) { showToast('⚠ ' + pair + ' : ' + pos.side.toUpperCase() + ' fermé, mais ' + newSide.toUpperCase() + ' non rouvert · ' + (c2.why || '—'), 5000, 'warn'); return; }
      const q2 = '↓ Inverser ' + pair + ' : le ' + pos.side.toUpperCase() + ' est fermé.\n\nLa réouverture annoncée n\'est plus possible telle quelle. Ouvrir le ' + newSide.toUpperCase()
        + ' avec mise ' + fmt$2(c2.x) + ' · ×' + _levTxt(c2.eff, c2.eff < plan.lev - 0.005 ? plan.lev : 0) + ' (au lieu de ' + fmt$2(ch.x) + ' · ×' + _levTxt(ch.eff, ch.eff < plan.lev - 0.005 ? plan.lev : 0) + ' annoncés) ?'
        + (c2.why ? '\n⚠ ' + c2.why : '') + (c2.levWhy ? '\n⚠ ' + c2.levWhy : '') + '\n\nAnnuler = rien n\'est rouvert.';
      if (typeof confirm === 'function' && !confirm(q2)) { showToast('⚠ ' + pair + ' : ' + pos.side.toUpperCase() + ' fermé · ' + newSide.toUpperCase() + ' non rouvert (annulé)', 3500, 'warn'); return; }
      ch = c2;
    }
  } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  let np = null;
  const prevStake = ps.stake, prevLev = ps.pairLeverage;
  ps.stake = ch.x; ps.pairLeverage = ch.L;
  try { np = openPosition(pair, newSide, keep); }
  catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  finally { ps.stake = prevStake; ps.pairLeverage = prevLev; }
  if (np) showToast('🔄 '+pair+' inversé → '+newSide.toUpperCase()+' · mise '+fmt$2(np.stakeUsdt)+(np.totalExposure > np.stakeUsdt + 0.005 ? ' · ×'+_levTxt(np.totalExposure / np.stakeUsdt) : ''), 2500, 'win');
  else showToast('⚠ '+pair+' : '+pos.side.toUpperCase()+' fermé, mais '+newSide.toUpperCase()+' non rouvert (refusé à l\'ouverture)', 4000, 'warn');
  if(typeof renderActionsGrid === 'function') try { renderActionsGrid(); } catch(e) {}
}
window.manuInvert = manuInvert;

// Fermer position MANU
function manuClose(pair) {
  const pos = S.openPositions.find(p => p.pair === pair);
  if(!pos) { showToast('⚠ Pas de position ouverte sur '+pair, 2000, 'warn'); return; }
  closePosition(pos.id, false, { main: true });   // [GO TENDANCE RÉELLE · 12/11/2026] ton geste ferme aussi la voix
  if ((S.openPositions || []).some(p => p.id === pos.id)) return;   // [GO TENDANCE RÉELLE · 12/11/2026] « fermée » n'est dit que si elle l'est
  showToast('✅ '+pair+' — position fermée', 2000, 'win');
}
window.manuClose = manuClose;

// Modifier TP d'une position (clic sur cellule)
function manuEditTp(pair) {
  const pos = S.openPositions.find(p => p.pair === pair);
  if(!pos) return;
  if (pos._voix === 'tendance') { showToast('📈 ' + pos.pair + ' : position de la voix tendance — ni TP, ni SL, ni inversion (elle se retourne seule) ; ✕ pour la fermer', 3500, 'warn'); return; }   // [GO TENDANCE RÉELLE · 12/11/2026]
  const ps  = S.pairStates[pair];
  const cfg = PAIRS[pair];
  if(!ps || !cfg) return;
  const dec  = cfg.dec >= 4 ? cfg.dec : 2;
  const curr = pos.tp ? pxIn(pair, pos.tp) : '';   // [GO AFFICHAGE 3 · 15/11/2026] (n° 86c) prix par 02 pxTxt ; champ : pxIn
  const val  = prompt('🎯 Target (TP) pour '+pair+' :\nPrix actuel : '+pxTxt(pair, ps.price)+'\nEntrez le prix cible :', curr);
  if(val === null) return;
  const n = parseFloat(val);
  if(!isFinite(n) || n <= 0) { showToast('⚠ Prix invalide', 1500, 'warn'); return; }
  pos.tp = n;
  showToast('🎯 TP '+pair+' → '+pxTxt(pair, n), 1800, 'win');
  if(typeof renderActionsGrid === 'function') try { renderActionsGrid(); } catch(e) {}
}
window.manuEditTp = manuEditTp;

// Modifier SL d'une position (clic sur cellule)
function manuEditSl(pair) {
  const pos = S.openPositions.find(p => p.pair === pair);
  if(!pos) return;
  if (pos._voix === 'tendance') { showToast('📈 ' + pos.pair + ' : position de la voix tendance — ni TP, ni SL, ni inversion (elle se retourne seule) ; ✕ pour la fermer', 3500, 'warn'); return; }   // [GO TENDANCE RÉELLE · 12/11/2026]
  const ps  = S.pairStates[pair];
  const cfg = PAIRS[pair];
  if(!ps || !cfg) return;
  const dec  = cfg.dec >= 4 ? cfg.dec : 2;
  const curr = pos.sl ? pxIn(pair, pos.sl) : '';   // [GO AFFICHAGE 3 · 15/11/2026] (n° 86c) prix par 02 pxTxt ; champ : pxIn
  const val  = prompt('🛑 Stop Loss (SL) pour '+pair+' :\nPrix actuel : '+pxTxt(pair, ps.price)+'\nEntrez le prix stop :', curr);
  if(val === null) return;
  const n = parseFloat(val);
  if(!isFinite(n) || n <= 0) { showToast('⚠ Prix invalide', 1500, 'warn'); return; }
  pos.sl = n;
  showToast('🛑 SL '+pair+' → '+pxTxt(pair, n), 1800, 'win');
  if(typeof renderActionsGrid === 'function') try { renderActionsGrid(); } catch(e) {}
}
window.manuEditSl = manuEditSl;

// Réinitialiser TP/SL aux valeurs proposées par le bot
function manuResetTpSl(pair) {
  const pos = S.openPositions.find(p => p.pair === pair);
  if(!pos) return;
  if (pos._voix === 'tendance') { showToast('📈 ' + pos.pair + ' : position de la voix tendance — ni TP, ni SL, ni inversion (elle se retourne seule) ; ✕ pour la fermer', 3500, 'warn'); return; }   // [GO TENDANCE RÉELLE · 12/11/2026]
  const proposal = _calcBotTpSl(pair, pos.side);
  pos.tp = proposal.tp;
  pos.sl = proposal.sl;
  showToast('↻ '+pair+' TP/SL réinitialisés par bot', 1800, 'win');
  if(typeof renderActionsGrid === 'function') try { renderActionsGrid(); } catch(e) {}
}
window.manuResetTpSl = manuResetTpSl;









// ════════════════════════════════════════════════════════════
// OVERRIDE switchAnalyticsTab + renderAnalyticsPanel for v5.4
// ════════════════════════════════════════════════════════════
// v5.8 FIX — _V54_TABS declaration moved to top of v5.4 block (avoid TDZ)
_analyticsTab = 'debate';  // default to new feature

function switchAnalyticsTab(tab, btn) {
  _analyticsTab = tab;
  _V54_TABS.forEach(t => {
    const panel = document.getElementById('apanel-'+t);
    const tabEl = document.getElementById('atab-'+t);
    if(panel) panel.style.display = t === tab ? '' : 'none';
    if(tabEl) tabEl.classList.toggle('active', t === tab);
  });
  renderAnalyticsPanel();
}

function renderAnalyticsPanel() {
  // v7.11 FIX · Intelligence est affichée sur HOME (page 0), pas Agents (page 1)
  if(S.currentPage !== 0) return;
  if     (_analyticsTab === 'debate')    renderDebatePanel();
  else if(_analyticsTab === 'swarm')     renderSwarmPanel();
  else if(_analyticsTab === 'fleet')     renderFleetPanel();
  else if(_analyticsTab === 'mirror')    renderMirrorPanel();
  else if(_analyticsTab === 'resonance') renderResonancePanel();
  else if(_analyticsTab === 'cascade')   renderCascadePanel();
  else if(_analyticsTab === 'dreams')    renderDreamsPanel();
  else if(_analyticsTab === 'perf')      renderPerfMetricsPanel();
  else if(_analyticsTab === 'horizon')   renderHorizonPanel();
  else if(_analyticsTab === 'heatmap')   renderHeatmapPanel();
  else if(_analyticsTab === 'whatif')    renderWhatIfPanel();
  else if(_analyticsTab === 'leadlag')   renderLeadLagPanel();
}







// ════════════════════════════════════════════════════════════
// v5.0 — HERO COUNT-UP animation
// ════════════════════════════════════════════════════════════
let _lastHeroVal = null;
function animateHeroValue(newVal) {
  const el = document.getElementById('heroVal');
  if(!el) return;
  if(_lastHeroVal === null) { _lastHeroVal = newVal; return; }

  const delta = newVal - _lastHeroVal;
  if(Math.abs(delta) < 0.01) return;

  // Trigger beat animation
  el.classList.add('beat');
  setTimeout(() => el.classList.remove('beat'), 1250);

  // Color flash
  if(delta > 0) {
    el.classList.add('count-up');
    setTimeout(() => el.classList.remove('count-up'), 800);
  } else {
    el.classList.add('count-down');
    setTimeout(() => el.classList.remove('count-down'), 800);
  }

  _lastHeroVal = newVal;
}

// ════════════════════════════════════════════════════════════
// v5.0 — SOUND SYSTEM (subtle, toggleable)
// ════════════════════════════════════════════════════════════
let _soundEnabled = false;
let _audioCtx = null;

function toggleSound() {
  _soundEnabled = !_soundEnabled;
  const btn = document.getElementById('soundToggle');
  if(btn) {
    btn.classList.toggle('muted', !_soundEnabled);
    btn.innerHTML = _soundEnabled ? '\u{1F50A}' : '\u{1F507}';
  }
  if(_soundEnabled && !_audioCtx) {
    try { _audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
  }
  showToast(_soundEnabled ? 'Son activ\u00e9' : 'Son d\u00e9sactiv\u00e9');
  try { navigator.vibrate && navigator.vibrate(8); } catch(e) {}
  try { localStorage.setItem('nexus_sound', _soundEnabled ? '1' : '0'); } catch(e) {}
}

function playTone(freq = 440, duration = 80, volume = 0.05, type = 'sine') {
  if(!_soundEnabled || !_audioCtx) return;
  try {
    const osc = _audioCtx.createOscillator();
    const gain = _audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, _audioCtx.currentTime);
    gain.gain.setValueAtTime(0, _audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, _audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + duration/1000);
    osc.connect(gain); gain.connect(_audioCtx.destination);
    osc.start();
    osc.stop(_audioCtx.currentTime + duration/1000);
  } catch(e) {}
}

// Init sound from storage
try {
  if(localStorage.getItem('nexus_sound') === '1') {
    _soundEnabled = true;
    setTimeout(() => {
      const btn = document.getElementById('soundToggle');
      if(btn) { btn.classList.remove('muted'); btn.innerHTML = '\u{1F50A}'; }
    }, 500);
  }
} catch(e) {}

// ════════════════════════════════════════════════════════════
// v5.1 — VICTORY PARTICLES · Celebration on big wins
// ════════════════════════════════════════════════════════════
function emitVictoryParticles(count, emojis) {
  count = count || 40;
  emojis = emojis || ['\u{1F4B0}','\u{2728}','\u{1F389}','\u{1F4B8}','\u{2B50}','\u{1F4B5}'];
  let container = document.querySelector('.victory-particles');
  if(!container) {
    container = document.createElement('div');
    container.className = 'victory-particles';
    document.body.appendChild(container);
  }
  const W = window.innerWidth, H = window.innerHeight;
  for(let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'vp-particle';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = (W/2) + 'px';
    p.style.top  = (H/2 - 50) + 'px';
    p.style.setProperty('--dx', (Math.random() * W - W/2).toFixed(0) + 'px');
    p.style.setProperty('--dy', (Math.random() * 80 - 40).toFixed(0) + 'px');
    p.style.animationDelay = (Math.random() * 0.2).toFixed(2) + 's';
    container.appendChild(p);
    setTimeout(() => p.remove(), 2800);
  }
  setTimeout(() => { if(container && container.children.length === 0) container.remove(); }, 3500);
}

function emitLossParticles(count) {
  count = count || 20;
  let container = document.querySelector('.victory-particles');
  if(!container) {
    container = document.createElement('div');
    container.className = 'victory-particles';
    document.body.appendChild(container);
  }
  const W = window.innerWidth, H = window.innerHeight;
  const emojis = ['\u{1F4A7}','\u{1F4A5}','\u{2744}'];
  for(let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'vp-particle';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = (W/2) + 'px';
    p.style.top  = (H/2 - 30) + 'px';
    p.style.setProperty('--dx', (Math.random() * W*.5 - W*.25).toFixed(0) + 'px');
    p.style.setProperty('--dy', '100px');
    p.style.animationDelay = (Math.random() * 0.15).toFixed(2) + 's';
    container.appendChild(p);
    setTimeout(() => p.remove(), 2800);
  }
  setTimeout(() => { if(container && container.children.length === 0) container.remove(); }, 3500);
}

// ════════════════════════════════════════════════════════════
// v5.1 — MILESTONE BANNER · Big event notifications
// ════════════════════════════════════════════════════════════
function showMilestone(icon, text, isLoss, duration) {
  isLoss = !!isLoss;
  duration = duration || 3200;
  // FIX toast collé : si un milestone est déjà affiché, on ignore les nouveaux pendant son
  // affichage (sinon des milestones qui s'enchaînent réarment le timer en boucle → banner figé).
  const now = Date.now();
  if (window._msShownUntil && now < window._msShownUntil) return;
  window._msShownUntil = now + duration;
  let banner = document.querySelector('.milestone-banner');
  if(!banner) {
    banner = document.createElement('div');
    banner.className = 'milestone-banner';
    document.body.appendChild(banner);
  }
  banner.className = 'milestone-banner' + (isLoss ? ' loss' : '');
  banner.innerHTML = '<span class="ms-icon">' + icon + '</span>' + text;
  requestAnimationFrame(() => banner.classList.add('show'));
  clearTimeout(window._msTimeout);
  window._msTimeout = setTimeout(() => {
    banner.classList.remove('show');
    window._msShownUntil = 0;
  }, duration);
  try { navigator.vibrate && navigator.vibrate(isLoss ? [20,40,20] : [15,30,15,30,15]); } catch(e) {}
  if(!isLoss) {
    playTone(523.25, 120, 0.05, 'triangle');
    setTimeout(() => playTone(659.25, 120, 0.05, 'triangle'), 100);
    setTimeout(() => playTone(783.99, 200, 0.05, 'triangle'), 220);
  } else {
    playTone(329.63, 180, 0.04, 'sine');
    setTimeout(() => playTone(261.63, 220, 0.04, 'sine'), 180);
  }
}

// ════════════════════════════════════════════════════════════
// v5.1 — BRAIN NETWORK INTERACTIVITY (tap = tooltip)
// ════════════════════════════════════════════════════════════
function initBrainInteraction() {
  const canvas = document.getElementById('brainCanvas');
  const wrap   = document.querySelector('.brain-canvas-wrap');
  const tip    = document.getElementById('brainTooltip');
  if(!canvas || !tip || !wrap) return;
  if(window._brainInteractionHooked) return;
  window._brainInteractionHooked = true;

  const handleTap = (e) => {
    if(!_brainNodes) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] && e.touches[0].clientX) || 0;
    const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0] && e.touches[0].clientY) || 0;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    let closest = null, minDist = 22;
    _brainNodes.nodes.forEach(n => {
      const dx = n.x - x, dy = n.y - y;
      const d = Math.sqrt(dx*dx + dy*dy);
      if(d < minDist) { minDist = d; closest = n; }
    });

    if(closest) {
      const a = closest.a;
      const nameEl = document.getElementById('brainTtName');
      const scEl   = document.getElementById('brainTtScore');
      const fitEl  = document.getElementById('brainTtFitness');
      if(nameEl) nameEl.innerHTML = (a.emoji || '') + ' ' + (a.name || '?');
      const sc = a.score || 0;
      if(scEl) {
        scEl.innerHTML = 'Score: ' + (sc>=0?'+':'') + sc.toFixed(2) +
                         ' &middot; Conf: ' + Math.round((a.conf||0)*100) + '%';
        scEl.style.color = sc > 0.1 ? 'var(--up)' : sc < -0.1 ? 'var(--down)' : 'var(--t2)';
      }
      if(fitEl) fitEl.textContent = 'Fitness: ' + (a.fitness||0).toFixed(0) + ' T$ · Rôle: ' + (a.type || a.source || '—');

      const wrapRect = wrap.getBoundingClientRect();
      const tipW = 170;
      let left = closest.x - tipW/2;
      if(left < 4) left = 4;
      if(left + tipW > wrapRect.width - 4) left = wrapRect.width - tipW - 4;
      tip.style.left = left + 'px';
      tip.style.top  = Math.max(2, closest.y - 60) + 'px';
      tip.style.width = tipW + 'px';
      tip.classList.add('show');
      clearTimeout(window._brainTipTimeout);
      window._brainTipTimeout = setTimeout(() => tip.classList.remove('show'), 2500);
      try { navigator.vibrate && navigator.vibrate(6); } catch(e) {}
    } else {
      tip.classList.remove('show');
    }
  };

  canvas.addEventListener('click', handleTap);
  canvas.addEventListener('touchstart', (e) => { e.preventDefault(); handleTap(e); }, { passive: false });
}

function bumpVersion(reason) {
  // v6.6: version figée — plus d'auto-incrément
  // La version affichée reste v6.5 (fixée dans le code)
}

// ── Évolution d'un agent sous-performant ──────────────────────
function triggerEvolution(weak, opts) {
  // [ANTI-CHURN GC · 03/08/2026] limiteur temporel UNIQUE, ici à la source pour couvrir
  // TOUS les sites d'appel (08: évolution continue x2 ; 03: remplacement immédiat,
  // évolution cyclique, amélioration continue — c'est de là que venaient les rafales de
  // 2 fusions/seconde) : 1 fusion / 60 s MAX. Avant ~19/min → allocations ADN + agents +
  // journal en continu → churn → pauses GC de plusieurs secondes (diagnostic Guardian).
  // 60 fusions/h suffisent largement — intelligence par la PROFONDEUR, pas le volume.
  // [1c-LITE · 15/09/2026] 60 s → 1 h. Audit 14/09 : 95 013 générations, ~60 fusions/h, chaque siège recyclé toutes
  // les ~5 h → fitness 350, mémoire et compétence-paire perdues avant d'avoir servi (loi 4). Or la logique de vote
  // est PAR SIÈGE (switch sur l'id, 03) : la « fusion » ne change que nom/score/conf. 1 fusion/h = 24/jour, assez.
  const _EVO_COOLDOWN_MS = 3600000;
  // [MASQUE CORRIGÉ · 26/09/2026] opts.manual : « Faire évoluer maintenant » (03 _evolveBrokenNow, décision de Rams) passe outre le délai ;
  // il repart de cette évolution. opts.quiet : pas de toast par évolution (un seul résumé).
  if(!(opts && opts.manual) && S._lastEvolutionAt && (Date.now() - S._lastEvolutionAt) < _EVO_COOLDOWN_MS) return;
  const candidates = [...S.agents].filter(a=>!a.isBot&&!a.isMeta&&a.id!==weak.id)
                                   .sort((a,b)=>b.fitness-a.fitness);
  if(candidates.length < 2) return;
  S._lastEvolutionAt = Date.now();
  const _fitOld = Number(weak.fitness) || 0;   // [ÉVOLUTION APPRISE · 28/09/2026] la fitness du siège À l'évolution (lue avant la naissance) : l'observation de la règle apprise

  // ── ÉVOLUEUR ADAPTATIF ──────────────────────────────────────────────
  // Le nombre de parents (2 à 6) et la mutation s'adaptent à la DIVERSITÉ de
  // l'essaim, pour éviter à la fois la stagnation (ADN unique) et le chaos.
  //  - essaim uniforme (agents qui pensent tous pareil) → beaucoup de parents
  //    + forte mutation : on brasse large pour recréer de la diversité.
  //  - essaim varié et sain → peu de parents (2) + mutation douce : on consolide
  //    le meilleur ADN sans casser ce qui marche.
  // Le croisement n'utilise plus le top1×top2 figé (qui clonait toujours les
  // mêmes champions) mais une sélection par TOURNOI → parents variés.
  const _scores = candidates.map(a => a.score || 0);
  const _mean   = _scores.reduce((s,v)=>s+v,0) / _scores.length;
  const _diversity = Math.sqrt(_scores.reduce((s,v)=>s+(v-_mean)**2,0) / _scores.length);
  const _divFactor = 1 - Math.min(1, _diversity / 0.5);   // 0 (varié) → 1 (uniforme)
  const _nbParents = Math.round(2 + _divFactor * 4);        // 2 à 6 parents
  const _mutation  = 0.04 + _divFactor * 0.12;             // 0.04 à 0.16

  // Sélection par tournoi : pour chaque parent, on tire 3 candidats au hasard
  // (biais vers les bons via fitness²) et on garde le meilleur.
  const _pickTournament = () => {
    let best = null;
    for(let i=0;i<3;i++){
      const c = candidates[Math.floor(Math.random()*candidates.length)];
      if(!best || (c.fitness||0) > (best.fitness||0)) best = c;
    }
    return best;
  };
  const parents = [];
  for(let i=0;i<_nbParents;i++) parents.push(_pickTournament());
  const p1 = parents[0], p2 = parents[1] || parents[0];

  // Fusion pondérée dégressive : le 1er parent pèse le plus, les suivants moins.
  let _wSum=0, _scoreMix=0, _confMix=0;
  parents.forEach((p,idx)=>{ const w=1/(idx+1); _scoreMix+=(p.score||0)*w; _confMix+=(p.conf||0.5)*w; _wSum+=w; });
  _scoreMix /= _wSum; _confMix /= _wSum;

  const genNum = (S._genCount = (S._genCount||1) + 1);
  const prevName = weak.name;
  const _parentNames = parents.map(p=>p.name).join(' × ');

  S.evoLog.push({ type:'removed', title:'⚰ '+prevName+' retraité', desc:`Fitness: ${Math.floor(weak.fitness)} T$ · ${weak.errors||0} erreurs`, time:nowStr() });

  // Croisement génétique adaptatif
  weak.name    = `Hybrid Gen-${genNum}`;
  weak.emoji   = '🧬';
  // [1c-LITE · 15/09/2026] type/source = ceux de la logique du siège (02, littéral initial), plus la concaténation
  // des parents qui convergeait vers « Fade·Fade / RSI·Sentiment » pour les 21 sièges (la logique de vote n'a
  // jamais changé : c'est l'id qui décide, 03). Siège inconnu de la carte : ancien comportement.
  const _sd = (typeof _SEAT_DEF !== 'undefined') ? _SEAT_DEF[weak.id] : null;
  weak.type    = _sd ? _sd.type   : (p1.type.split('·')[0].trim()+'·'+p2.type.split('·')[0].trim());
  weak.source  = _sd ? _sd.source : (p1.source.split('/')[0]+'/'+p2.source.split('/')[0]);
  weak.role    = 'hybrid';
  // Fitness de départ 350 (au-dessus du seuil d'élimination de 300) + marqueur de
  // naissance : sans ça, l'hybride naissait à 120 (sous le seuil) et était retraité
  // au tick suivant → boucle d'évolution infinie (40 000 générations en boucle).
  // _bornCycle donne une période de grâce pour qu'il fasse ses preuves avant jugement.
  // [1c-FULL · 16/09/2026] fitness de naissance = moitié de la moyenne des parents, plancher 350 (règle Rams 16/09 :
  // « continuer l'évolution à l'infini et augmenter la performance en continu ») — le nouveau-né n'est plus
  // automatiquement le plus faible, mais ne porte pas non plus la réputation entière de ses parents.
  weak.fitness = Math.max(350, Math.round(parents.reduce((t, p) => t + (Number(p.fitness) || 0), 0) / parents.length / 2));   // moyenne des parents du tournoi / 2
  weak._bornCycle = (typeof S !== 'undefined' && S.cycle) ? S.cycle : 0;
  // [GÉNOME · 16/09/2026] la version courante du siège est archivée avec sa fitness de pointe, puis un nouveau
  // génome naît (recombinaison avec la meilleure version passée DU MÊME SIÈGE + mutation ±_mutation, 03 _genomeEvolve).
  // Probation : le nouveau-né pèse moitié dans le roster pendant 30 résolutions (03).
  weak._probationUntil = weak._bornCycle + 30;
  weak._judgments = [];   // [FITNESS GLISSANTE · 16/09/2026] la fenêtre repart de zéro : elle mesure le génome courant
  try { if (typeof _vjReset === 'function') _vjReset(weak.id); } catch(e) {}   // [BILAN AUX HORIZONS · 27/09/2026] son bilan aux horizons aussi (03)
  weak.lmsrWallet = weak.fitness; weak.lmsrSpent = 0;   // [MARCHÉ LMSR À PART · 28/09/2026] le portefeuille de marché naît avec la fitness de naissance (avant : même variable) ; la dépense est celle du génome
  weak.mktWallet = weak.fitness; weak.mktGain = 0; weak.mktN = 0; weak.mktGen = (Number(weak.mktGen) || 0) + 1;   // [MARCHÉ RÉPARÉ · 30/09/2026] les T$ du nouveau génome : sa fitness de naissance ; génération suivante : une mise encore ouverte du génome retiré ne lui est ni payée ni rendue (03 _mktSettle)
  try {
    const _peakPrev = Math.max.apply(null, (Array.isArray(weak.fitnessHistory) && weak.fitnessHistory.length ? weak.fitnessHistory : [0]).map(Number).filter(isFinite).concat([0]));
    const _oldG = (typeof _genomeOf === 'function') ? JSON.parse(JSON.stringify(_genomeOf(weak.id) || {})) : null;   // [MÉRITE DE L'ÉVOLUEUR · 26/09/2026] capturé AVANT la mutation
    const _op = (typeof _evoOpPick === 'function') ? _evoOpPick(weak.id) : 'R';   // [OPÉRATEUR APPRIS · 28/09/2026] la source de cette naissance (pour CE siège)
    const _ge = (typeof _genomeEvolve === 'function') ? _genomeEvolve(weak.id, _mutation, _peakPrev, _op) : null;
    const _forced = (_ge && typeof _evoOpPlan === 'function') ? (function () { try { var P = _evoOpPlan(null); return !!(P.harm[_ge.op || 'R'] && !P.allHarm); } catch (e2) { try { window._decErr && window._decErr(e2); } catch (_e) {} return false; } })() : false;   // [OPÉRATEUR APPRIS · 28/09/2026] naissance forcée : source nuisible (tenue) appliquée faute d'autre choix sur ce siège — ne lève pas la tenue
    if (_ge && _ge.changed > 0 && _oldG && Object.keys(_oldG).length && typeof _evoTrialStart === 'function') _evoTrialStart(weak.id, _oldG, { gen: genNum, name: weak.name, prev: prevName, fit: _fitOld, trig: (opts && opts.trig) || '?', man: !!(opts && opts.manual), op: _ge.op || 'R', forced: _forced });   // essai : nouveau génome contre ancien · [ÉVOLUTION APPRISE · 28/09/2026] + fitness à l'évolution, déclencheur, manuelle
    if (_ge && S.chainLog) {   // [OPÉRATEUR APPRIS · 28/09/2026] la source au journal
      S.chainLog.push({ icon: '\uD83E\uDDEC', desc: 'G\u00e9nome ' + weak.id + ' : ' + (_ge.op === 'B' ? ('retour \u00e0 la meilleure version pass\u00e9e (pointe ' + Math.round(Number(_ge.peak) || 0) + ' T$), ' + _ge.changed + '/' + _ge.genes + ' g\u00e8nes chang\u00e9s') : (_ge.changed + '/' + _ge.genes + ' g\u00e8nes mut\u00e9s (\u00b1' + Math.round(_mutation * 100) + ' %' + (_ge.op === 'M' ? ', mutation seule' : (_ge.self ? ', recombinaison sans rien \u00e0 prendre de la meilleure version pass\u00e9e : mutation seule, de fait' : ', recombinaison avec la meilleure version pass\u00e9e')) + ')')) + (_ge.archived ? ' \u00b7 version pr\u00e9c\u00e9dente archiv\u00e9e (pointe ' + Math.round(_peakPrev) + ' T$)' : ''), hash: Math.random().toString(36).slice(2, 8), time: new Date().toLocaleTimeString() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
  } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  weak.score   = _scoreMix + (Math.random() - 0.5) * _mutation * 2;
  weak.conf    = Math.min(0.80, _confMix);
  weak.color   = p1.color;
  // ═══ [1c-FULL · 16/09/2026] LE SAVOIR RESTE AVEC LE SIÈGE — remplace la règle du 06/09 (décision Rams 16/09) ═══
  // La logique de vote est PAR SIÈGE (switch sur l'id, 03) : la « fusion » ne change que nom, score et confiance.
  // La compétence par paire, la mémoire, les notes par tâche et la fitness par régime décrivent donc CETTE logique
  // sur CE marché : elles ne sont ni effacées ni copiées à un autre siège (une autre logique). La succession auprès
  // des bots (12) ne déplace plus que l'affectation du siège. Fin de l'explosion de masse du 06/09 par construction :
  // rien n'est jamais dupliqué ; le plafond 500 par cellule (03, 12) reste.
  try {
    if (typeof window._onAgentEvolved === 'function') window._onAgentEvolved(weak.id, prevName);
  } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  weak.streak = 0;                                   // une série est une séquence : nouveau score, nouvelle séquence
  weak.fitnessHistory = (Array.isArray(weak.fitnessHistory) ? weak.fitnessHistory : []).concat([weak.fitness]).slice(-50);
  // v7.3 OPT · Hériter le regimeFitness du meilleur parent (fusion pondérée 60/40)
  const mergeRegimeFit = (rf1, rf2) => {
    const merged = {};
    const keys = new Set([...Object.keys(rf1||{}), ...Object.keys(rf2||{})]);
    keys.forEach(k => {
      const a = rf1?.[k] || {wins:0,total:0,sumPnl:0};
      const b = rf2?.[k] || {wins:0,total:0,sumPnl:0};
      merged[k] = {
        wins:   Math.round(a.wins   * 0.6 + b.wins   * 0.4),
        total:  Math.round(a.total  * 0.6 + b.total  * 0.4),
        sumPnl: a.sumPnl * 0.6 + b.sumPnl * 0.4
      };
    });
    return merged;
  };
  // [1c-LITE · 15/09/2026] la fitness par régime reste celle DU SIÈGE (son vécu, même logique de vote) — plus la
  // copie pondérée des parents : les 21 sièges affichaient « calm 282/498 » identique, une mémoire clonée, pas vécue.
  weak.regimeFitness = (weak.regimeFitness && typeof weak.regimeFitness === 'object') ? weak.regimeFitness : {};
  void mergeRegimeFit;

  if(S.evoLog.length > 50) S.evoLog.splice(0, S.evoLog.length - 50);
  S.evoLog.push({ type:'new', title:'🧬 '+weak.name+' déployé', desc:`${_nbParents} parents (div ${_diversity.toFixed(2)}) : ${_parentNames} | Gen-${genNum}`, time:nowStr() });
  S.chainLog.push({ icon:'🧬', desc:`Évolueur: ${weak.name} ← ${_nbParents} ADN fusionnés · mut ${_mutation.toFixed(2)} | remplace ${prevName}`, hash:rndHash(), time:nowStr() });
  if (!(opts && opts.quiet)) showToast('🧬 '+weak.name+' évolué · '+_nbParents+' parents fusionnés');
  bumpVersion(`Évolution Gen-${genNum} · ${weak.name}`);
  buildAgentCards(); patchAgentCards();
}

// ============================================================
// DREAM SEQUENCES — Feature #2
// L'Évolueur génère des scénarios synthétiques quand le marché
// stagne (hold consécutifs). Les agents votent, les seuils
// de risque sont recalibrés, les résultats stockés dans S.dreams.
// ============================================================

const DREAM_SCENARIOS = [
  { id:'flash_crash',    icon:'💥', name:'Flash Crash',       sub:'-18% en 4 minutes',      direction:-1, magnitude:0.18, vol:3.5, duration:8  },
  { id:'parabolic_run',  icon:'🚀', name:'Parabolic Run',     sub:'+22% en 6 minutes',       direction: 1, magnitude:0.22, vol:2.8, duration:10 },
  { id:'liquidity_void', icon:'🌑', name:'Void de Liquidité', sub:'Spread ×8, order book vide', direction:-1, magnitude:0.09, vol:5.0, duration:6  },
  { id:'regulatory_ban', icon:'⚖️', name:'Choc Réglementaire',sub:'-28% ouverture gap',      direction:-1, magnitude:0.28, vol:4.2, duration:5  },
  { id:'whale_pump',     icon:'🐋', name:'Whale Pump',        sub:'+14% en 2 minutes',       direction: 1, magnitude:0.14, vol:2.2, duration:7  },
  { id:'sideways_grind', icon:'😴', name:'Consolidation',     sub:'±0.3% pendant 2h',        direction: 0, magnitude:0.003,vol:0.3, duration:15 },
];

let _dreamTimeout = null;

function shouldTriggerDream(pair) {
  if(S.dreamActive) return false;
  if(!S._holdConsecutive) S._holdConsecutive = {};
  const h = S._holdConsecutive[pair] || 0;
  // Trigger after 5+ consecutive holds on any pair, roughly every 90 cycles max
  return h >= 5 && (S.cycle % 90 === 0 || h === 5);
}

function triggerDreamCycle() {
  if(S.dreamActive) return;
  // [ANTI-CHURN GC · 03/08/2026] limiteur temporel : 1 Dream Cycle / 4 min MAX (avant
  // redéclenché dès 5 holds consécutifs ≈ toutes les ~40 s en régime CALM : 3 scénarios
  // simulés + allocations à chaque fois → churn → pauses GC). Le garde vit ICI pour couvrir
  // tous les chemins d'appel.
  // [1c-LITE · 15/09/2026] 4 min → 24 h. En EV « hold » est l'état normal entre deux bougies : le rêve repartait
  // toutes les 4 min (15/h, id figé #11), inondait evoLog (50/50 = rêves, généalogie effacée en 1 h) et ratchetait
  // ps.threshold à 0,82. Un rêve par jour suffit à ce qu'il fait (3 scénarios de stress).
  const _DREAM_COOLDOWN_MS = 86400000;
  if(S._lastDreamAt && (Date.now() - S._lastDreamAt) < _DREAM_COOLDOWN_MS) return;
  S._lastDreamAt  = Date.now();
  S.dreamActive   = true;
  S.dreamProgress = 0;

  // Pick 3 random scenarios
  const shuffled = [...DREAM_SCENARIOS].sort(() => Math.random() - 0.5).slice(0, 3);
  const dreamRun = {
    id:        S.dreams.length + 1,
    startCycle:S.cycle,
    time:      nowStr(),
    scenarios: shuffled.map(sc => ({ ...sc, agentVotes: 0, agentAgainst: 0, outcome: null, calibration: null })),
    complete:  false,
    insight:   ''
  };
  S.currentDream = dreamRun;

  S.chainLog.push({ icon:'💤', desc:`Évolueur déclenche Dream Cycle #${dreamRun.id} · ${shuffled.length} scénarios`, hash:rndHash(), time:nowStr() });
  showToast('💤 Dream Cycle #' + dreamRun.id + ' — stress-test en cours…');

  let scIdx = 0;
  function runNextScenario() {
    if(scIdx >= dreamRun.scenarios.length) {
      finalizeDream(dreamRun);
      return;
    }
    runDreamScenario(dreamRun, scIdx, () => {
      scIdx++;
      S.dreamProgress = Math.round((scIdx / dreamRun.scenarios.length) * 100);
      _dreamTimeout = setTimeout(runNextScenario, 1200);
    });
  }
  runNextScenario();
}

function runDreamScenario(dreamRun, idx, onDone) {
  const sc  = dreamRun.scenarios[idx];
  const ref = S.pairStates['BTC/USDT'] || Object.values(S.pairStates)[0];
  if(!ref) { onDone(); return; }

  // Simulate synthetic price path (shadow — no real impact on S.pairStates)
  const basePrice = ref.price;
  const shadowCandles = [];
  let p = basePrice;
  for(let i = 0; i < sc.duration; i++) {
    const trend = sc.direction * sc.magnitude * (1 - i / sc.duration) * basePrice / sc.duration;
    const noise = (Math.random() - 0.5) * PAIRS['BTC/USDT'].vol * sc.vol;
    const c = p + trend + noise;
    shadowCandles.push({ o: p, c, h: Math.max(p,c)*1.002, l: Math.min(p,c)*0.998 });
    p = c;
  }
  const priceDelta = (shadowCandles[shadowCandles.length-1].c - basePrice) / basePrice;

  // Agents vote on the scenario
  let forVotes = 0, againstVotes = 0;
  S.agents.filter(a => !a.isBot && !a.isMeta).forEach(a => {
    const expectedDir = sc.direction;
    const agentDir    = a.score > 0.1 ? 1 : a.score < -0.1 ? -1 : 0;
    const aligned     = agentDir === expectedDir || expectedDir === 0;
    const weight      = (a.fitness || 1) * (a.conf || 0.5);
    if(aligned) forVotes    += weight;
    else        againstVotes += weight;

    // Soft learning from the dream: agents who were "wrong" get nudged
    if(!aligned && Math.abs(a.score) > 0.15) {
      a.conf  = Math.max(0.35, a.conf - 0.006);
      a.score = Math.max(-1, Math.min(1, a.score * 0.97));
    }
  });

  // Calibration output: adjust thresholds based on extreme scenario severity
  let calibration = null;
  if(Math.abs(priceDelta) > 0.10) {
    // Extreme event — tighten stop-losses across all pairs
    calibration = { type: 'tighten_sl', factor: 0.85, reason: sc.name };
    Object.values(S.pairStates).forEach(ps => {
      ps.threshold = Math.min(0.82, (ps.threshold || 0.65) + 0.03);
    });
  } else if(sc.id === 'sideways_grind') {
    // Low vol regime — widen cycle timers
    calibration = { type: 'widen_cycles', factor: 1.2, reason: sc.name };
  }

  sc.agentVotes   = Math.round(forVotes);
  sc.agentAgainst = Math.round(againstVotes);
  sc.outcome      = { priceDelta, shadowCandles: shadowCandles.length, survived: Math.abs(priceDelta) < 0.25 };
  sc.calibration  = calibration;

  onDone();
}

function finalizeDream(dreamRun) {
  dreamRun.complete = true;
  S.dreamActive     = false;
  S.dreamProgress   = 100;
  S.currentDream    = null;
  if(_dreamTimeout) { clearTimeout(_dreamTimeout); _dreamTimeout = null; }

  // Generate insight
  const extremes = dreamRun.scenarios.filter(s => s.outcome && Math.abs(s.outcome.priceDelta) > 0.08);
  const survived = dreamRun.scenarios.every(s => !s.outcome || s.outcome.survived);
  dreamRun.insight = survived
    ? `Système résilient sur les ${dreamRun.scenarios.length} scénarios testés. Paramètres de risque stables.`
    : `${extremes.length} scénario(s) critique(s) détecté(s). Seuils TP/SL recalibrés sur toutes les paires.`;

  S.dreams.unshift(dreamRun);
  if(S.dreams.length > 10) S.dreams.pop();
  if(S.evoLog.length > 50) S.evoLog.splice(0, S.evoLog.length - 50);

  S.evoLog.push({
    type: 'dream',
    title: `💤 Dream #${dreamRun.id} terminé`,
    desc:  dreamRun.insight,
    time:  nowStr(),
    dreamId: dreamRun.id
  });
  S.chainLog.push({ icon:'💤', desc:`Dream #${dreamRun.id} · ${dreamRun.insight.slice(0,60)}`, hash:rndHash(), time:nowStr() });
  showToast('✅ Dream #' + dreamRun.id + (survived ? ' · Système résilient' : ' · Seuils recalibrés'));
  bumpVersion(`Dream #${dreamRun.id} · ${survived ? 'résilient' : 'recalibré'}`);
  updateIntelBanner();
}

// ============================================================
// DYNAMIC PAIR via DAO — Feature #3
// L'Évolueur évalue la diversification. Si insuffisante,
// il propose une nouvelle paire via une DAO proposal.
// Quand le vote passe, la paire est instanciée dynamiquement.
// ============================================================

let _pairProposalCooldown = 0;  // Minimum cycles between proposals

function evaluatePairDiversity() {
  const nPairs = Object.keys(S.pairStates).length;
  // Simple heuristic: propose when <6 pairs and after cooldown
  if(nPairs >= 6) return false;
  if(S.cycle < _pairProposalCooldown) return false;
  if(S.activePairProposal) return false;
  // Also require min portfolio size to justify diversification
  if(S.portfolio < 15000) return false;
  return true;
}

function proposeDynamicPair() {
  if(!evaluatePairDiversity()) return;

  // Filter out already-active pairs and already-proposed
  const activeSyms = new Set(Object.keys(PAIRS).map(k => k.split('/')[0]));
  const candidates = S.pairCandidates.filter(c => !activeSyms.has(c.sym));
  if(candidates.length === 0) return;

  // Score candidates: prefer low-corr and high-relevance to current market
  const avgAgentScore = S.agents.reduce((s,a)=>s+a.score,0)/S.agents.length;
  const scored = candidates.map(c => {
    let score = c.corr === 'LOW' ? 1.0 : c.corr === 'MED' ? 0.65 : 0.3;
    score += Math.random() * 0.2; // slight randomness
    return { ...c, _score: score };
  }).sort((a,b) => b._score - a._score);

  const chosen = scored[0];
  S.activePairProposal = chosen.sym;
  _pairProposalCooldown = S.cycle + 120;


  const totalFit = S.agents.reduce((s,a)=>s+(a.fitness||1),0);
  const forVotes = Math.round(
    S.agents.filter(a => a.score > 0 || a.role === 'fundamental')
      .reduce((s,a)=>s+(a.fitness||1),0) / totalFit * 3800 + Math.random()*400
  );
  const againstVotes = Math.round(
    S.agents.filter(a => a.score <= 0 && a.role !== 'fundamental')
      .reduce((s,a)=>s+(a.fitness||1),0) / totalFit * 1200 + Math.random()*200
  );

  const proposal = {
    id:            100 + S.dreams.length + S.proposals.length,
    desc:          `Ajouter ${chosen.sym}/USDT au portefeuille actif`,
    forVotes,
    againstVotes,
    status:        'active',
    userVoted:     false,
    isPairProposal:true,
    pairSym:       chosen.sym,
    pairCfg:       chosen,
    rationale:     chosen.rationale,
    autoPassAt:    S.cycle + 30,  // Auto-pass if not acted on
  };
  S.proposals.unshift(proposal);

  S.chainLog.push({ icon:'🌐', desc:`Évolueur propose ${chosen.sym}/USDT · corrélation ${chosen.corr} · diversification portefeuille`, hash:rndHash(), time:nowStr() });
  showToast('🌐 Nouvelle paire proposée: ' + chosen.sym + '/USDT');
}

function activateDynamicPair(sym) {
  const candidate = S.pairCandidates.find(c => c.sym === sym);
  if(!candidate) return;
  const pairKey = sym + '/USDT';
  if(PAIRS[pairKey]) { showToast('⚠️ ' + pairKey + ' déjà active', 2800, 'critical'); return; }

  // Register in PAIRS
  PAIRS[pairKey] = {
    sym:        candidate.sym,
    color:      candidate.color,
    startPrice: candidate.startPrice,
    vol:        candidate.vol,
    minP:       candidate.minP,
    maxP:       candidate.maxP,
    dec:        candidate.dec
  };
  S.pairStates[pairKey] = makePairState(PAIRS[pairKey]);
  try { if (typeof _ensureWalletStore === 'function') _ensureWalletStore(); } catch (e) {}   // [GO RÉGLAGES · 14/10/2026] les 3 portefeuilles reçoivent la paire (ETAT n° 10)

  // Mark proposal as executed
  const prop = S.proposals.find(p => p.isPairProposal && p.pairSym === sym);
  if(prop) prop.status = 'executed';
  S.activePairProposal = null;

  // Remove from candidates
  const idx = S.pairCandidates.findIndex(c => c.sym === sym);
  if(idx >= 0) S.pairCandidates.splice(idx, 1);

  // Add fiscal entry for new pair
  if(!S.fees.byPair[pairKey]) {
    S.fees.byPair[pairKey] = { tradingFees:0, funding:0, slippage:0, gross:0, tax:0, pnlGross:0, pnlNet:0, trades:0, netPct:0 };
  }

  S.chainLog.push({ icon:'🌐', desc:`${pairKey} activée · DAO vote exécuté · portefeuille élargi à ${Object.keys(PAIRS).length} paires`, hash:rndHash(), time:nowStr() });
  S.evoLog.push({ type:'pair', title:'🌐 ' + pairKey + ' activée', desc:`DAO vote · corrélation ${candidate.corr} · capital alloué automatiquement`, time:nowStr() });
  showToast('✅ ' + pairKey + ' activée — trading en cours !');
  bumpVersion(`Paire ${pairKey} activée · ${Object.keys(PAIRS).length} paires actives`);
  updateIntelBanner();

  // Rebuild UI to include new pair
  buildPairPosButtons?.();
  renderActionsGrid?.();
  renderAll?.();
}

// Auto-resolve pair proposals
function rejectPairProposal(sym) {
  const prop = S.proposals.find(p => p.isPairProposal && p.pairSym === sym && p.status === 'active');
  if(!prop) return;
  prop.status = 'rejected';
  S.activePairProposal = null;
  _pairProposalCooldown = S.cycle + 60;  // wait 60 cycles before proposing again
  // Remove from candidates permanently for this session
  const idx = S.pairCandidates.findIndex(c => c.sym === sym);
  if(idx >= 0) S.pairCandidates.splice(idx, 1);
  S.chainLog.push({ icon:'✕', desc:`Paire ${sym}/USDT rejetée par utilisateur`, hash:rndHash(), time:nowStr() });
  showToast('✕ ' + sym + '/USDT rejeté · prochain candidat dans 60 cycles');
  renderDAO();
}

function checkPairProposalAutoPass() {
  S.proposals.forEach(p => {
    if(p.isPairProposal && p.status === 'active' && p.autoPassAt && S.cycle >= p.autoPassAt) {
      // Pair proposals require user approval — auto-pass disabled
      // User must click "Activer" button in DAO tab
      // But we mark as "ready" after vote threshold
      p._readyToActivate = (p.forVotes > p.againstVotes * 1.3);
      if(p._readyToActivate) {
        showToast('🌐 ' + p.pairSym + '/USDT prêt · en attente de votre accord');
      }
    }
  });
}

// Called every tick to apply unrealised position PnL as a soft signal to agents
// ═══ [TRAILING PROPORTIONNEL · 19/09/2026] LE GAGNANT RESPIRE JUSQU'À SON OBJECTIF (décision Rams 19/09) ═══
// Constat du backup 19/09 : 106 trades, 59 gagnants (56 %), P&L −8,37 $ — les pertes sont plus grosses que les gains.
// Cause : le trailing v7.12 fermait TOUTE position retombée de 0,5 point sous un pic ≥ +1 %, quel que soit l'objectif
// (AVAX : pic +1,25 % → sortie +0,58 %). Les gagnants étaient donc plafonnés vers +0,5 à +1 % pendant que les perdants
// allaient jusqu'au SL ATR (≈ 2 ATR), et les bras A/B ne pouvaient pas mesurer leur TP puisqu'il n'était jamais atteint.
// Nouvelle règle, proportionnelle à l'objectif de LA position (TP ATR posé par 09d1, exécuté par A13) :
//   · tant que la position n'a pas fait 60 % du chemin entrée → TP, AUCUN trailing : elle va au TP ou au SL ;
//   · au-delà, le stop suit le pic et déclenche au plus serré des deux : 40 % du gain acquis rendu, ou un quart de la
//     distance à l'objectif rendu (jamais plus) ;
//   · sans niveau TP (position manuelle sans objectif), la règle v7.12 s'applique telle quelle — rien ne régresse.
// Fonction pure et testable : elle ne ferme rien, elle dit s'il faut fermer (banc-trailing-proportionnel.js).
function _trailStopHit(pos, cur) {
  if (!pos) return null;
  var entry = Number(pos.entryPrice), px = Number(cur);
  if (!isFinite(entry) || entry <= 0 || !isFinite(px) || px <= 0) return null;
  var isLong = pos.side === 'long';
  var pct = (isLong ? (px - entry) / entry : (entry - px) / entry) * 100;
  if (!isFinite(pos._peakPct)) pos._peakPct = 0;
  if (pct > pos._peakPct) pos._peakPct = pct;
  var tp = Number(pos.tp), dist = isFinite(tp) && tp > 0 ? Math.abs(tp - entry) : 0;
  if (dist > 0) {
    var prog = (isLong ? (px - entry) : (entry - px)) / dist;
    if (!isFinite(pos._peakProg)) pos._peakProg = 0;
    if (prog > pos._peakProg) pos._peakProg = prog;
    if (pos._peakProg < 0.6) return null;                                  // pas armé : le gagnant respire
    // [20/09/2026] PLANCHER : une fois armé (60 % du chemin fait), le stop ne redescend JAMAIS sous la MOITIÉ du
    // chemin vers l'objectif. Sans lui, un pic à peine armé rendait 40 % aussitôt : seuil 0,6 × 0,62 = 0,37 du chemin,
    // soit ≈ +0,47 % pour un objectif à +1,3 %. Backup 20/09 : les gains se groupaient à +0,52 / +0,53 / +0,60 / +0,63 /
    // +0,70 / +0,75 / +0,76 — exactement cette signature, pour une perte moyenne de −0,86 %.
    var thr = Math.max(0.6 * pos._peakProg, pos._peakProg - 0.25, 0.5);    // le plus serré des trois
    if (prog > thr) return null;
    return { pct: pct, why: 'pic ' + Math.round(pos._peakProg * 100) + ' % du chemin \u2192 sortie @' + (pct >= 0 ? '+' : '') + pct.toFixed(2) + ' %' };
  }
  if (pos._peakPct >= 1.0 && (pos._peakPct - pct) >= 0.5) {                // repli : règle v7.12 inchangée
    return { pct: pct, why: 'pic +' + pos._peakPct.toFixed(2) + ' % \u2192 sortie @' + (pct >= 0 ? '+' : '') + pct.toFixed(2) + ' %' };
  }
  return null;
}
window._trailStopHit = _trailStopHit;

function learnFromOpenPositions() {
  if(S.openPositions.length === 0) return;
  S.openPositions.forEach(pos => {
    if (pos && pos._voix === 'tendance') return;   // [GO TENDANCE RÉELLE · 12/11/2026] aucune de ces sorties (trailing, anti-zombie, bascule, TP / SL, −90 %) sur la voix
    const ps  = S.pairStates[pos.pair];
    if(!ps) return;
    // [GO ARGENT · 13/10/2026] EV / RE : aucune sortie (trailing, anti-zombie, bascule du consensus, TP / SL manuels) sur un prix réel vieux de plus
    // de 2 min — coupure, ou app relancée sans réseau : les positions ne sont plus fermées à la sortie de page (09b2) et l'anti-zombie les fermait au
    // boot, en MANU comme en AUTO, au prix sauvegardé (revue du 13/10 : « 120min flat », aucun prix reçu). Même règle que 10f. Prix frais : inchangé.
    if ((S.tradingMode === 'paperReal' || S.tradingMode === 'real') && typeof _rcSeenAge === 'function' && _rcSeenAge(pos.pair) > 120000) return;
    // [GO MAN RÉEL · 12/12/2026] RE : la vente de cette position est déjà demandée à Bitvavo (19g) — elle reste ouverte jusqu'à la vente confirmée ; sans cela
    // « TP atteint », « SL déclenché » ou « Trailing stop » étaient réécrits au journal à chaque passage (relecture du 12/12 : 3 lignes pour une vente)
    if (pos._re && pos._re.vente) return;
    const cur = ps.price;
    const unrealisedPct = pos.side === 'long'
      ? ((cur - pos.entryPrice) / pos.entryPrice) * 100
      : ((pos.entryPrice - cur) / pos.entryPrice) * 100;

    // [PORTE DE SORTIE · 20/09/2026] La porte « |P&L| < 0,5 % → on sort » ne couvre plus que l'apprentissage doux.
    // Elle était placée AVANT tout l'escalier de sortie : le timer anti-zombie (30 min à plat, |P&L| < 0,3 %) ne
    // pouvait donc JAMAIS se déclencher — il exige moins de 0,3 % et n'était atteint qu'à partir de 0,5 %. Preuve
    // (backup 20/09) : EUR/USDT tenu 43 h à −0,27 %, une autre 28 h, une troisième 15 h, pendant que l'EV n'a que
    // 3 emplacements. Le trailing, la bascule du consensus et le TP/SL manuel étaient bornés de la même façon.
    // Conséquence assumée : la bascule du consensus et le TP/SL manuel deviennent atteignables sous ±0,5 % — à
    // surveiller au prochain backup (nombre de sorties « Consensus switch » et frais).
    // [MÉMOIRE DE LA BLACKLIST · 22/09/2026] L'« apprentissage doux » (v6.9) qui vivait ici écrivait a.fitness EN DIRECT à
    // chaque tick pour toute position au-delà de ±0,5 % — dans tous les modes, AA compris. Depuis la fitness glissante
    // (20260916c) cette écriture était écrasée au jugement suivant : du bruit d'affichage qui contredisait la vraie fitness
    // entre deux jugements. Retiré (règle 4 : pas de code sans effet). La porte des 0,5 % n'a plus rien à garder.

    // ═══ v7.12 · PACK RÉSILIENCE · 3 nouvelles stratégies de sortie ═══
    // Applicables à TOUTES les positions (auto et manuelles)

    // Calculer le P&L % courant
    const _cExitPct = pos.side === 'long'
      ? ((cur - pos.entryPrice) / pos.entryPrice) * 100
      : ((pos.entryPrice - cur) / pos.entryPrice) * 100;

    // Mémoriser le peak P&L pour trailing stop
    if (!pos._peakPct) pos._peakPct = 0;
    if (_cExitPct > pos._peakPct) pos._peakPct = _cExitPct;

    // [HORIZONS APPRIS · 27/09/2026] position ouverte sur un horizon prouvé (10f np._thX) : tenue jusqu'à sa bougie de sortie, comme le trade
    // virtuel qui l'a prouvée (sortie en 10f _botExitSweep ; la perte max _lossCapSweep reste) — trailing, anti-zombie et bascule attendent l'horizon.
    if (pos.auto === true && pos._thX) return;

    // ── A. TRAILING STOP PROPORTIONNEL ── [19/09/2026] voir _trailStopHit ci-dessus (armé à 60 % du chemin vers le
    // TP ATR, rend au plus 40 % du gain acquis ou un quart de la distance ; règle v7.12 conservée sans niveau TP).
    const _trail = (typeof _trailStopHit === 'function') ? _trailStopHit(pos, cur) : null;
    if (_trail) {
      closePosition(pos.id, pos.auto === true, { sortie: { k: 'sl', why: 'trailing stop' } });   // [GO ALERTES · 15/10/2026] raison lue par les notifications seulement
      S.chainLog.push({
        icon: '🎯',
        desc: `Trailing stop · ${pos.pair} ${pos.side.toUpperCase()} · ${_trail.why}`,
        hash: rndHash(), time: nowStr()
      });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      if (typeof showToast === 'function') showToast('🎯 Trailing stop · ' + pos.pair + ' ' + (_trail.pct >= 0 ? '+' : '') + _trail.pct.toFixed(2) + '% verrouillé', 3000, 'user');
      return;
    }

    // ── C. TIMER ANTI-ZOMBIE ── (positions des bots seulement depuis le 06/10/2026)
    // Si position ouverte > 30 min ET P&L entre -0.3% et +0.3% (flat) → fermer
    const posAgeMs = Date.now() - (pos._addedAt || pos.openedAt || Date.now());   // [GO ARGENT · 13/10/2026] après un ajout (pyramide), la fenêtre repart de l'ajout
    // [PREUVE D'ACTION · 25/09/2026] backup 25/09 : DOT pic +0,89 → +0,01 à 30 min, ETH +0,40 → −0,18, SOL +0,32 → −0,08 — l'anti-zombie
    // fermait à plat des positions qui avaient respiré. Quand la paire a une règle de gain ARMÉE (prouvée sur ses chemins), c'est
    // elle qui décide de la sortie : l'anti-zombie s'efface. Sans règle armée, il garde son rôle.
    const _gainArmed = !!(S.gainRules && S.gainRules[pos.pair]);
    // [ZOMBIE · 06/10/2026] go Rams (« Go zombie ») : sur une position MANUELLE, ce sont SES consignes qui décident (TP / SL posés par la fiche,
    // perte max et durée surveillées par 09e _manConsignesWatchdog — 60 min par défaut, éditables). Backup 06/10 19:46 : 15 de ses 28 trades
    // manuels des 05/10 fermés ici à 30 min (|P&L| < 0,3 %, deux chiffres posés à la main), AVANT sa durée, entre −0,24 et +0,27 %, où les frais
    // mangent tout ; sonde (vraie app, ce backup) : ETH LONG et DOGE SHORT ouverts par la fiche, consigne 60 min, fermés « 31min flat ». Le minuteur ne
    // touche plus que les positions des bots (pos.auto === true), inchangé pour elles ; le trailing, le TP / SL, la perte max et le −90 % restent.
    // [GO JOUR · 06/12/2026] à l'échelle de la bougie de la position (18d : k mesuré, T = sa durée en bougies de 15 min ; sans pas : 15 min → 30 min et
    // 0,3 % comme avant) — sur la bougie du jour : 48 h à plat (±3,6 %), au lieu de fermer après 30 min une position prise pour plusieurs jours
    const _zk = (typeof _posTfScale === 'function') ? _posTfScale(pos) : 1, _zt = (typeof _posTfTime === 'function') ? _posTfTime(pos) : 1;
    if (pos.auto === true && !_gainArmed && posAgeMs > 30 * 60 * 1000 * _zt && Math.abs(_cExitPct) < 0.3 * _zk) {
      pos._ruleExit = { kind: 'zombie', at: Math.round(_cExitPct * 1000) / 1000, t: Date.now() };   // [VÉRITÉ DES RÈGLES] la sortie reste avec le trade
      closePosition(pos.id, pos.auto === true);
      S.chainLog.push({
        icon: '⏱',
        desc: `Timer anti-zombie · ${pos.pair} · ${Math.round(posAgeMs/60000)}min flat (${_cExitPct>=0?'+':''}${_cExitPct.toFixed(2)}%)`,
        hash: rndHash(), time: nowStr()
      });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      if (typeof showToast === 'function') showToast('⏱ ' + pos.pair + ' fermé (30min flat)', 2500, 'user');
      return;
    }

    // ── D. CONSENSUS SWITCH ──
    // Si le consensus du Brain bascule à l'opposé de notre side
    // (LONG détient, Brain vote SHORT fortement → fermer)
    // On utilise LMSR (prob de LONG) : < 0.35 = strong SHORT, > 0.65 = strong LONG
    if (pos.auto === true && typeof lmsrP === 'function') {
      // [DÉCISION COMMUNE · 27/09/2026] la décision commune de la paire (10f ps._dc.C), ramenée sur la même échelle (0 = SHORT, 1 = LONG) ; le LMSR seulement
      // si elle n'a pas encore été calculée. Avant : le LMSR seul — le 27/09 il fermait en 2 s les longs du DCA et de l'Arbitrage.
      const _dcC = (ps._dc && typeof ps._dc.C === 'number') ? ps._dc.C : null;
      const brainProb = _dcC !== null ? (0.5 + _dcC / 2) : lmsrP(ps);  // 0 = SHORT, 1 = LONG
      const conflict = (pos.side === 'long' && brainProb < 0.35) ||
                       (pos.side === 'short' && brainProb > 0.65);
      if (conflict && _cExitPct > -0.2 * _zk) {  // seulement si pas trop en perte (éviter sell au pire moment) · [GO JOUR · 06/12/2026] × k de la position
        closePosition(pos.id, true);
        S.chainLog.push({
          icon: '🔄',
          desc: `Consensus switch · ${pos.pair} ${pos.side.toUpperCase()} · ` + (_dcC !== null ? `décision commune ${_dcC >= 0 ? '+' : ''}${_dcC.toFixed(2)}` : `Brain bascule (LMSR ${(brainProb*100).toFixed(0)}%)`),
          hash: rndHash(), time: nowStr()
        });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        if (typeof showToast === 'function') showToast('🔄 ' + pos.pair + ' fermé (Brain a basculé)', 2800, 'user');
        return;
      }
    }

    // ── TP/SL monitoring for manual positions ──────────────
    if(pos.auto !== true) {
      // Take Profit
      if(pos.tp !== null) {
        const tpHit = pos.side==='long' ? cur >= pos.tp : cur <= pos.tp;
        if(tpHit) {
          closePosition(pos.id, false, { sortie: { k: 'tp', why: 'TP' } });  // user-set TP — always allowed · [GO ALERTES] raison pour les notifications
          S.chainLog.push({ icon:'🎯', desc:`TP atteint ${pos.pair} ${pos.side.toUpperCase()} @${pxTxt(pos.pair, cur)}`, hash:rndHash(), time:nowStr() });
          showToast('🎯 TP atteint — '+pos.pair+' fermé');
          return;
        }
      }
      // v7.12 · BUG FIX ADA · Liquidation automatique à -90%
      // Comme un vrai exchange : si la perte approche -100%, on ferme avant pour protéger
      {
        const rawLossPct = pos.side === 'long'
          ? ((cur - pos.entryPrice) / pos.entryPrice) * 100
          : ((pos.entryPrice - cur) / pos.entryPrice) * 100;
        if (rawLossPct <= -90) {
          closePosition(pos.id, false, { sortie: { k: 'sl', why: 'garde-fou −90 %' } });
          S.chainLog.push({ icon:'💥', desc:`LIQUIDATION ${pos.pair} ${pos.side.toUpperCase()} @${pxTxt(pos.pair, cur)} · perte extrême évitée`, hash:rndHash(), time:nowStr() });
          showToast('💥 Liquidation — '+pos.pair+' (garde-fou -90%)', 4000, 'critical');
          return;
        }
      }
      // Stop Loss
      if(pos.sl !== null) {
        const slHit = pos.side==='long' ? cur <= pos.sl : cur >= pos.sl;
        if(slHit) {
          closePosition(pos.id, false, { sortie: { k: 'sl', why: 'SL' } });  // user-set SL — always allowed · [GO ALERTES] raison pour les notifications
          S.chainLog.push({ icon:'🛑', desc:`SL déclenché ${pos.pair} ${pos.side.toUpperCase()} @${pxTxt(pos.pair, cur)}`, hash:rndHash(), time:nowStr() });
          showToast('🛑 Stop Loss — '+pos.pair+' fermé', 2800, 'critical');
          return;
        }
      }
    }
  });
}
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  setTimeout(()=>{ document.getElementById('installBanner').classList.add('show'); }, 3000);
});

window.addEventListener('appinstalled', () => {
  document.getElementById('installBanner').classList.remove('show');
  showToast('✓ NEXUS ajouté à l\'écran d\'accueil');
});

function triggerInstall() {
  dismissInstall();
  if(deferredPrompt) {
    // Android/Chrome native prompt
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(r => {
      if(r.outcome==='accepted') showToast('✓ NEXUS installé !');
      deferredPrompt = null;
    });
  } else {
    // Show modal with OS-specific steps
    const modal = document.getElementById('installModal');
    const inner = document.getElementById('installModalInner');
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    document.getElementById('iosGuide').style.display     = isIOS ? 'block' : 'none';
    document.getElementById('androidGuide').style.display = isIOS ? 'none' : 'block';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
    inner.style.transform = 'translateY(0)';
  }
}

function closeInstallModal() {
  const modal = document.getElementById('installModal');
  const inner = document.getElementById('installModalInner');
  modal.style.opacity = '0';
  modal.style.pointerEvents = 'none';
  inner.style.transform = 'translateY(40px)';
}

function dismissInstall() {
  document.getElementById('installBanner').classList.remove('show');
}

// Inject PWA manifest dynamically
(function injectManifest(){
  const manifest = {
    name:'AURA ∞',
    short_name:'AURA ∞',
    description:'AURA ∞ — Adaptive Universal Risk Architect',
    start_url:'/aura/AURA_v8_complet.html',
    display:'standalone',
    background_color:'#050709',
    theme_color:'#f5b800',
    orientation:'portrait',
    icons:[{
      src:"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><defs><linearGradient id='g1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' stop-color='%23ffe066'/><stop offset='50%25' stop-color='%23f5b800'/><stop offset='100%25' stop-color='%23d4661a'/></linearGradient><linearGradient id='g2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' stop-color='%237dd3fc'/><stop offset='50%25' stop-color='%230ea5e9'/><stop offset='100%25' stop-color='%231e3a8a'/></linearGradient></defs><rect width='512' height='512' rx='112' fill='%23050709'/><text y='280' font-size='130' x='50%25' text-anchor='middle' fill='url(%23g1)' font-family='sans-serif' font-weight='900'>AURA</text><text y='420' font-size='160' x='50%25' text-anchor='middle' fill='url(%23g2)' font-family='sans-serif' font-weight='700'>∞</text></svg>",
      sizes:'512x512',type:'image/svg+xml',purpose:'any maskable'
    }]
  };
  // [ICÔNE GSM · 12/12/2026] la page porte un VRAI manifeste (aura.webmanifest, HTML) : il n'est plus remplacé par celui-ci, fabriqué en mémoire — Chrome ne
  // peut pas installer une app depuis un manifeste en mémoire (adresse de départ en 404, icône SVG) et posait un raccourci avec le badge Chrome (Rams 12/12).
  // Ce manifeste-ci ne sert plus que si la balise n'a pas d'adresse.
  const link = document.getElementById('pwaManifest');
  if(link && !link.getAttribute('href')) link.href = URL.createObjectURL(new Blob([JSON.stringify(manifest)],{type:'application/manifest+json'}));

  // Show iOS banner after 4s if not standalone
  if(!window.navigator.standalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
    setTimeout(()=>document.getElementById('installBanner').classList.add('show'), 4000);
  }
})();

// ============================================================
// PAIR P&L RENDERING
// ============================================================
function renderPairPnl() {
  // [GO RÉGLAGES · 14/10/2026] une paire sans état dans le portefeuille à l'écran est sautée (avant : TypeError → le reste du battement sautait, ETAT n° 10)
  const pairs = Object.keys(PAIRS).filter(pair => !!S.pairStates[pair]).map(pair => {
    const ps = S.pairStates[pair];
    return { pair, ps, cfg: PAIRS[pair], usd: ps.totalPnlUsd, pct: ps.totalPnlPct, trades: ps.totalTrades, wr: ps.totalTrades > 0 ? Math.round(ps.winTrades/ps.totalTrades*100) : 0 };
  }).sort((a, b) => b.usd - a.usd);  // best first

  const totalUsd    = pairs.reduce((s, p) => s + p.usd, 0);
  const totalTrades = pairs.reduce((s, p) => s + p.trades, 0);
  const maxAbs      = Math.max(1, ...pairs.map(p => Math.abs(p.usd)));

  // Global header
  const gUsd = document.getElementById('globalPnlUsd');
  const gTr  = document.getElementById('globalPnlTrades');
  const col  = totalUsd >= 0 ? 'var(--up)' : 'var(--down)';
  if(gUsd) { gUsd.textContent = (totalUsd>=0?'+':'-')+'$'+Math.abs(totalUsd).toFixed(2); gUsd.style.color = col; }
  if(gTr)  { gTr.textContent  = totalTrades+' trades'; }

  // Stacked bars
  const barsEl = document.getElementById('pairPnlBars');
  if(!barsEl) return;
  // Patch or build bars — build once, patch values
  // [GO MARCHÉ DIRECT · 19/12/2026] (S59) un appui ouvre Marché SUR CETTE PAIRE (avant : goPage(2) seul → la dernière paire choisie, souvent BTC)
  const existBars = barsEl.querySelectorAll('[data-pairbar]');
  if(existBars.length !== pairs.length) {
    // Build scaffold
    barsEl.innerHTML = pairs.map(({ pair, cfg }) => `
    <div data-pairbar="${pair}" style="display:grid;grid-template-columns:100px 1fr 60px;gap:8px;align-items:center;cursor:pointer;" onclick="selectPair('${pair}');goPage(2,null,document.getElementById('nav2'));">
      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
        <div style="width:6px;height:6px;border-radius:50%;background:${cfg.color};flex-shrink:0;"></div>
        <span class="pb-name" style="font-size:18px;font-weight:700;color:${cfg.color};">${pair.replace('/USDT','')}</span>
        <span class="pb-open-badge" id="pb_badge_${pair.replace('/','_')}" style="display:none;font-size:8px;color:var(--ice);background:rgba(56,212,245,.1);padding:1px 5px;border-radius:4px;"></span>
      </div>
      <div style="position:relative;height:8px;background:var(--s3);border-radius:100px;overflow:hidden;">
        <div class="pb-fill" id="pb_fill_${pair.replace('/','_')}" style="position:absolute;left:0;height:100%;width:0%;background:#00e87a;border-radius:100px;transition:width .5s;"></div>
      </div>
      <div style="text-align:right;">
        <div class="pb-usd" id="pb_usd_${pair.replace('/','_')}" style="font-size:11px;font-weight:700;color:var(--up);">$0</div>
        <div class="pb-live" id="pb_live_${pair.replace('/','_')}" style="display:none;font-size:11px;font-weight:700;"><span class="pb-dot">●</span> $0.00</div>
        <div class="pb-meta" id="pb_meta_${pair.replace('/','_')}" style="font-size:8px;color:var(--t3);">0t</div>
      </div>
    </div>`).join('');
  }
  // Patch values
  pairs.forEach(({ pair, ps, cfg, usd, trades, wr }) => {
    const k    = pair.replace('/','_');
    const up   = usd >= 0;
    const bcol = up ? '#00e87a' : '#ff3d6b';
    const barPct = Math.min(100, (Math.abs(usd) / maxAbs) * 100);
    const fillEl  = document.getElementById('pb_fill_'+k);
    const usdEl   = document.getElementById('pb_usd_'+k);
    const metaEl  = document.getElementById('pb_meta_'+k);
    const badgeEl = document.getElementById('pb_badge_'+k);
    const liveEl  = document.getElementById('pb_live_'+k);
    const pos     = S.openPositions.find(p => p.pair === pair);
    if(fillEl)  { fillEl.style.width = barPct+'%'; fillEl.style.background = bcol; fillEl.style.left = up?'0':'auto'; fillEl.style.right = up?'auto':'0'; }
    if(usdEl)   { usdEl.textContent = (up?'+':'-')+'$'+Math.abs(usd).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); usdEl.style.color = up?'var(--up)':'var(--down)'; }
    if(metaEl)  metaEl.textContent = trades+'t · '+wr+'%';
    // [P&L AFFICHAGE · 17/09/2026 — spec Rams 13/09] sous le nom : la MISE (2 décimales) avec qui a ouvert (🤖 bot / 👤 man) ;
    // sous le cumul réalisé (qui ne bouge pas) : le latent LIVE de la position, sans signe, la couleur dit le sens, point qui bat.
    if(badgeEl) {
      if(pos) {
        // [GO NETTOYAGE · 19/10/2026] (ETAT n° 59, accord de Rams du 18/10) la MISE (ce qui est sorti du trading), le levier à côté s'il y en a un — avant :
        // l'exposition (mise × levier) affichée comme « mise » (mise 30 $ ×5 → « mise $150.00 »).
        const _st = Number(pos.stakeUsdt) || 0, exp = Number(pos.totalExposure) || _st;
        const _lx = _st > 0 ? exp / _st : 1;
        badgeEl.textContent = (pos._voix === 'tendance' ? '\uD83D\uDCC8' : pos.auto === true ? '\uD83E\uDD16' : '\uD83D\uDC64') + ' ' + (pos.side==='long'?'\u2191':'\u2193') + ' mise $' + _st.toFixed(2) + (_lx > 1.005 ? ' \u00b7 \u00d7' + (Math.round(_lx * 10) / 10) : '');
        badgeEl.style.display = '';
      } else { badgeEl.style.display = 'none'; }
    }
    if(liveEl) {
      if(pos) {
        let lat = Number(pos.pnlUsdt);
        if (!isFinite(lat)) {
          const px = Number(ps && ps.price), en = Number(pos.entryPrice), st = Number(pos.stakeUsdt) || 0;
          lat = (px > 0 && en > 0) ? ((pos.side === 'long' ? (px - en) / en : (en - px) / en) * st) : 0;
        }
        liveEl.innerHTML = '<span class="pb-dot">\u25CF</span> $' + Math.abs(lat).toFixed(2);
        liveEl.style.color = lat >= 0 ? 'var(--up)' : 'var(--down)';
        liveEl.style.display = '';
      } else { liveEl.style.display = 'none'; }
    }
  });

}

// v8.0 LIVRAISON 37 · Wrapper de confirmation propre pour Reset P&L cumulé
// v8.0 LIVRAISON 38 · Wrapper de confirmation pour Factory Reset
function _confirmFactoryReset() {
  const msg = 'Reset complet ? Toutes les données seront effacées.\n\nAction IRRÉVERSIBLE.\n\nContinuer ?';
  if (confirm(msg)) {
    if (typeof factoryReset === 'function') {
      factoryReset();
    } else {
      alert('Erreur : factoryReset introuvable');
    }
  }
}
window._confirmFactoryReset = _confirmFactoryReset;

// v8.0 LIVRAISON 41 · Wrapper RESET COMPLET COHÉRENT

function _confirmFullCoherentReset() {
  // [RÉPARÉ À LA SOURCE · 23/08/2026, audit demandé par Rams] L'ancien bouton avait
  // trois trous prouvés : (1) il ne remettait que 3 champs de S.fees (feesSaved,
  // totalTaxProvision et les autres survivaient — les −107$ du 23/08) ; (2) il ne
  // traitait QUE le mode affiché, jamais les walletStore des deux autres modes ;
  // (3) il ignorait realStatsByPair et les compteurs cumulés des bots.
  // Désormais : zap GÉNÉRIQUE de fees (rien ne peut survivre), application PAR MODE,
  // et tous les magasins de stats couverts. Règle : un reset est complet ou n'est pas.
  const msg = 'RESET COMPLET COHÉRENT (LES 3 MODES) ?\n\n' +
    'Remet à zéro sur sim + paperReal + real :\n' +
    '\u2022 TOUTES les stats de trades (paires, heatmap, streaks, contexte)\n' +
    '\u2022 TOUT le circuit frais/P&L/provisions (g\u00e9n\u00e9rique, rien ne survit)\n' +
    '\u2022 realStatsByPair + compteurs cumul\u00e9s des bots\n\n' +
    'NE TOUCHE PAS \u00c0 : comptes/portfolio, fonds propres, agents, m\u00e9rites, param\u00e8tres.\n\nContinuer ?';
  if (!confirm(msg)) return;
  try {
    // zap générique : nombres→0, tableaux→vides, sous-objets parcourus (profondeur ≤3)
    function _zap(o, depth) {
      if (!o || typeof o !== 'object' || depth > 3) return;
      Object.keys(o).forEach(function(k) {
        const v = o[k];
        if (typeof v === 'number') o[k] = 0;
        else if (Array.isArray(v)) o[k] = [];
        else if (v && typeof v === 'object') _zap(v, (depth || 0) + 1);
      });
    }
    // nettoyage d'UN conteneur d'état (le S vivant OU un wallet du store)
    function _clean(w) {
      if (!w) return;
      w.paperRealStats = {};
      w.realStatsByPair = {};
      w.heatmap = { byHour: {}, byWeekday: {} };
      w._lossStreaks = {};
      // [MÉNAGE · 23/09/2026] la fenêtre de la blacklist vit sur S (EV/RE, sauvegardée depuis 20260922c) : un reset du
      // portefeuille EV ou RE doit aussi la vider, sinon la paire repart avec ses pertes d'avant le reset.
      try { if (S.walletStore && (w === S.walletStore.paperReal || w === S.walletStore.real)) S._lossStreaks = {}; } catch (e) {}
      w.paperRealKillSwitch = {};
      w.tradeContextMemory = [];
      w.totalTrades = 0; w.winTrades = 0; w.paperRealConsecLosses = 0;
      if (w.fees) _zap(w.fees, 0);
      w.pnlHistory = [];
      w.dreamJournal = [];   // [23/08 · Rams] le journal de bord aussi — ses récits de l'ère boucle avaient survécu à tous les resets
      const _now = (typeof _computePortfolio==='function') ? _computePortfolio(w) : ((w.cashAccount||0)+(w.tradingAccount||0));   // [23/08] baseline CANONIQUE (ma v1 reproduisait le bug : start sans l'engagé → % du jour faux)
      w._startPortfolio = _now;
      if (w.pnlPeriod) { const _b = (typeof _pnlBasis === 'function') ? _pnlBasis(w) : _now; w.pnlPeriod.todayStartPortfolio = _b; w.pnlPeriod.weekStartPortfolio = _b; }   // [GO LEVIER 56 · 27/10/2026] l'argent à Rams
      Object.keys(w.pairStates || {}).forEach(function(pair) {
        const ps = w.pairStates[pair];
        if (ps.trades) ps.trades = [];
        if (ps.totalTrades !== undefined) ps.totalTrades = 0;
        if (ps.winTrades !== undefined) ps.winTrades = 0;
        if (ps.totalPnlUsd !== undefined) ps.totalPnlUsd = 0;
      });
    }
    // PAR MODE (règle permanente) : les trois wallets du store + l'état vivant
    Object.keys(S.walletStore || {}).forEach(function(m) { _clean(S.walletStore[m]); });
    _clean(S);
    // compteurs cumulés des bots (globaux)
    Object.keys(S.botFleet || {}).forEach(function(k) {
      const b = S.botFleet[k];
      if (b) { if (b.pnlContrib !== undefined) b.pnlContrib = 0; if (b.contributions !== undefined) b.contributions = 0; }
    });
    if (typeof saveState === 'function') saveState(true);
    if (S.chainLog) { S.chainLog.push({ icon: '\ud83e\uddf9', desc: 'Reset complet coh\u00e9rent : 3 modes, stats + circuit frais g\u00e9n\u00e9rique + bots \u2014 z\u00e9ro int\u00e9gral', hash: (Math.random().toString(36).slice(2,8)), time: new Date().toLocaleTimeString() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); }
    if (typeof showToast === 'function') showToast('\u2705 Reset complet (3 modes) effectu\u00e9', 4000, 'user');
    if (typeof renderAll === 'function') renderAll();
    if (typeof renderHome === 'function') renderHome();
    if (typeof renderSettingsPanel === 'function') renderSettingsPanel();
  } catch(e) {
    alert('Erreur lors du reset : ' + e.message);
  }
}
window._confirmFullCoherentReset = _confirmFullCoherentReset;


function _detectPaperRealStatsCorruption() {
  if (!S.paperRealStats) return false;
  let corrupted = false;
  Object.entries(S.paperRealStats).forEach(([pair, stats]) => {
    const trades = stats.trades || 0;
    const wins = stats.wins || 0;
    const losses = stats.losses || 0;
    // Anomalies : trades > 1000, ou wins+losses != trades, ou 100% WR sur >100 trades
    if (trades > 1000) {
      console.warn('[CORRUPTION] paperRealStats.' + pair + ' : ' + trades + ' trades (anormal)');
      corrupted = true;
    }
    if (wins + losses !== trades && trades > 10) {
      console.warn('[CORRUPTION] paperRealStats.' + pair + ' : wins(' + wins + ') + losses(' + losses + ') != trades(' + trades + ')');
      corrupted = true;
    }
    if (trades > 100 && wins === trades) {
      console.warn('[CORRUPTION] paperRealStats.' + pair + ' : 100% WR sur ' + trades + ' trades (impossible)');
      corrupted = true;
    }
  });
  return corrupted;
}
window._detectPaperRealStatsCorruption = _detectPaperRealStatsCorruption;

function _confirmResetPnlCumule() {
  const msg = 'Remettre à zéro le P&L cumulé de toutes les paires ?\n\nCette action n\'efface PAS tes trades, juste les compteurs P&L cumulés affichés sur l\'écran d\'accueil.';
  if (confirm(msg)) {
    if (typeof resetPairPnl === 'function') {
      resetPairPnl();
      if (typeof showToast === 'function') {
        showToast('✅ P&L cumulé remis à zéro', 2800, 'user');
      }
    } else {
      alert('❌ Erreur : fonction resetPairPnl introuvable');
    }
  }
}
window._confirmResetPnlCumule = _confirmResetPnlCumule;

function resetPairPnl() {
  Object.values(S.pairStates).forEach(ps => {
    ps.totalPnlUsd = 0; ps.totalPnlPct = 0;
    ps.totalTrades = 0; ps.winTrades   = 0;
    ps.bestTrade   = null; ps.worstTrade = null;
  });
  S.totalTrades = 0; S.winTrades = 0;
  renderPairPnl();
  showToast('↺ P&L remis à zéro · toutes paires', 2800, 'user');
  S.chainLog.push({ icon:'↺', desc:'P&L reset · toutes paires · cycle #'+S.cycle, hash:rndHash(), time:nowStr() });
}

// ============================================================
// ALL-PAIRS LMSR GAUGES
// ============================================================


// v7.12 · restauré — version originale qui remplit les cartes classiques
// [GO VOTE CARTE · 13/12/2026] Rams (13/12 13:32) « Go » sur le remède de go carte pastilles : la pastille jaune d'une carte paire montrait la moyenne
// de TOUS les agents (même chiffre sur les 11 cartes, registre n° 146) ; elle montre désormais LA DÉCISION COMMUNE DES BOTS sur CETTE paire, dans
// le mode affiché : ps._bd.C (12b decide, de −1 à +1 ; c'est le C que 10f prend comme signal), calculée par le serveur et portée aux écrans par la
// vue (walletStore → pairStates) — l'écran ne calcule rien. Couleur = le sens du vote (> 0 vert, < 0 rouge, 0 ou sans vote jaune) : aucun seuil
// posé à la main. « — » : règle bots / disciples débranchée (S.bdRegle.on = 0), pas encore de décision, ou repli (aucun bot n'a de poids : la
// décision d'avant reste en service, 12b).
function _acVoteBots(pair, ps) {
  const lab = ({ sim: 'AA', paperReal: 'EV', real: 'RE' })[S.tradingMode] || '';
  const d = ps && ps._bd, off = !!(S.bdRegle && S.bdRegle.on === 0);
  if (off || !d || d.C === null || d.C === undefined || !isFinite(Number(d.C))) {
    const why = off ? 'règle bots / disciples débranchée' : (d && d.repli) ? 'aucun bot n\'a encore de poids : la décision d\'avant reste en service' : 'pas encore de décision des bots sur cette paire';
    return { txt: '—', cls: 'pill pill-gold', title: 'Décision commune des bots (' + lab + ') : ' + why };
  }
  const C = Number(d.C), nb = d.bots ? Object.keys(d.bots).length : 0;
  let h = ''; try { h = new Date(Number(d.t)).toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' }); } catch (e) {}
  // [GO AA RÉELLE · 13/12/2026] Rams (16:17) : « un 0 vert … je préfère jaune quand c'est neutre » — la couleur et le signe suivent la valeur AFFICHÉE :
  // une décision qui s'arrondit à 0.00 est neutre (jaune, « 0.00 »), plus un « +0.00 » vert
  const Cr = Math.round(C * 100) / 100;
  return { txt: Cr === 0 ? '0.00' : (Cr > 0 ? '+' : '') + Cr.toFixed(2), cls: 'pill ' + (Cr > 0 ? 'pill-up' : Cr < 0 ? 'pill-down' : 'pill-gold'),
    title: 'Décision commune des bots sur cette paire (' + lab + ') : ' + (C >= 0 ? '+' : '') + C.toFixed(2) + ' (de −1 vente à +1 achat) · ' + (d.n || 0) + ' bot(s) sur ' + nb + ' donnent un sens' + (h ? ' · décidée à ' + h : '') };
}

// [GO SIGMA CARTE · 13/12/2026] Rams (13/12 13:57) : « ~0.00 % σ … pourquoi c'est dans toutes les cartes figé pareil ? vérifie et corrige dans
// toutes les cartes ». Cause (*code*) : la pastille lisait ps.atr, que rien n'écrit (déjà vu le 05/10 : 10h, 07 _calcBotTpSl) → 0,00 % partout, toujours.
// Désormais : la VOLATILITÉ de la paire que les bots lisent — σ / prix moyen des 20 dernières clôtures (08 calcStdDev, = getTechSignals().raw.stddev.cv,
// lu par 09c, 10e6 et le régime faible / normal / élevé), sur les bougies du mode affiché que le serveur porte aux écrans (ps.candles). « — σ » sans
// bougies (moins de 3). Rien d'autre ne change : ps.atr reste tel quel pour ses autres lecteurs (07 _calcBotTpSl, 04 : replis).
function _acSigma(ps) {
  try {
    const sd = (ps && Array.isArray(ps.candles) && typeof calcStdDev === 'function') ? calcStdDev(ps.candles) : null;
    const cv = sd ? Number(sd.cv) : NaN;
    if (!isFinite(cv) || cv < 0) return { txt: '— σ', title: 'Volatilité : pas assez de bougies pour la mesurer' };
    const n = Math.min(20, ps.candles.length);
    const pc = cv * 100;   // [20261213g] sous 0,1 % (bougies courtes de l'AA, paires calmes) : 3 décimales — sinon « 0.00 » cachait une vraie mesure
    return { txt: '~' + (pc >= 0.1 ? pc.toFixed(2) : pc.toFixed(3)) + '% σ', title: 'Volatilité de la paire : écart-type des ' + n + ' dernières clôtures ÷ prix moyen (σ / μ), sur les bougies du mode affiché · régime ' + (sd.regime || '—') };
  } catch (e) { return { txt: '— σ', title: 'Volatilité : non mesurée' }; }
}

// [GO CARTES AA · 13/12/2026] Rams (13/12 15:15) : « Top 3 agents, pourquoi pas plus, et ils sont figés et indiquent 0.00 tout à droite ? ».
// Cause (*code*) : la barre « Top » prenait les 3 ANALYSTES de S.agents au plus fort |score × fitness| — la même liste sur les 11 cartes (rien de la
// paire), des analystes qui ne votent plus depuis le 11/12 (12b : seuls les bots votent) et dont le score moyen tombait à +0.00. Désormais : LES BOTS
// de la décision commune de CETTE paire, dans le mode affiché — tous (la flotte + Fibonacci), lus dans ps._bd.bots (12b decide, écrit par le serveur,
// porté aux écrans par la vue : l'écran ne calcule rien). Rangés par ce qu'ils pèsent dans la décision (poids × vote), couleur = leur sens (vert achat,
// rouge vente, gris : ne donne pas de sens), pâle = ne pèse pas encore (pas de bilan). À droite : ▲ bots qui achètent · ▼ bots qui vendent (ceux qui
// pèsent). Aucun seuil posé à la main.
function _acBotsBar(pair, ps) {
  const lab = ({ sim: 'AA', paperReal: 'EV', real: 'RE' })[S.tradingMode] || '';
  const d = ps && ps._bd, off = !!(S.bdRegle && S.bdRegle.on === 0);
  const B = (d && d.bots && typeof d.bots === 'object') ? d.bots : null;
  if (off || !B) return { html: '', txt: '—', score: '<span style="color:var(--gold);">—</span>', col: 'var(--gold)', title: 'Bots de la décision commune (' + lab + ') : ' + (off ? 'règle bots / disciples débranchée' : 'pas encore de décision des bots sur cette paire') };
  const ids = (typeof _DISCIPLE_BOTS !== 'undefined' && Array.isArray(_DISCIPLE_BOTS) && _DISCIPLE_BOTS.length) ? _DISCIPLE_BOTS.filter(id => B[id]) : Object.keys(B);
  const rows = ids.map(id => {
    const r = B[id] || {}, a = (S.agents || []).find(x => x && x.id === id) || {};
    const W = Number(r.W) || 0, V = Number(r.V) || 0, o = Number(r.o) || 0;
    return { id, W: isFinite(W) ? W : 0, V: isFinite(V) ? V : 0, o, emoji: a.emoji || '🤖', name: String(a.name || id).replace(/"/g, ''), muet: !!r.muet };
  });
  rows.sort((x, y) => (Math.abs(y.W * y.V) - Math.abs(x.W * x.V)) || (y.W - x.W));
  let up = 0, dn = 0;
  rows.forEach(r => { if (r.W > 0 && r.o > 0) up++; else if (r.W > 0 && r.o < 0) dn++; });
  const html = rows.map(r => {
    // [GO AA RÉELLE · 13/12/2026] Rams : neutre = JAUNE (avant : gris)
    const col = r.o > 0 ? 'var(--up)' : r.o < 0 ? 'var(--down)' : 'var(--gold)';
    const bg  = r.o > 0 ? 'rgba(0,232,122,.15)' : r.o < 0 ? 'rgba(255,61,107,.15)' : 'rgba(245,200,66,.12)';
    const sens = r.o > 0 ? 'achat' : r.o < 0 ? 'vente' : (r.muet ? 'ne lit rien ici' : 'pas de sens');
    const t = r.name + ' · ' + sens + ' · vote ' + (r.V >= 0 ? '+' : '') + r.V.toFixed(2) + ' · poids ' + r.W.toFixed(2) + (r.W > 0 ? '' : ' (ne pèse pas encore)');
    return '<span class="ac-agent-dot' + (r.W > 0 ? '' : ' ac-bot-leger') + '" style="background:' + bg + ';color:' + col + ';border-color:' + col + ';" title="' + t + '">' + r.emoji + '</span>';
  }).join('');
  const pesent = rows.filter(r => r.W > 0).length;
  // [GO AA RÉELLE · 13/12/2026] Rams : « un 0 vert avec flèche verte vers le bas ? » — avant, « ▲1 ▼0 » était tout vert (une couleur pour les deux) :
  // ▲ en vert et ▼ en rouge, chacun en JAUNE quand il vaut 0 (personne dans ce sens)
  const cpt = (fl, n, c) => '<span style="color:' + (n > 0 ? c : 'var(--gold)') + ';">' + fl + n + '</span>';
  return { html, txt: '▲' + up + ' ▼' + dn, score: cpt('▲', up, 'var(--up)') + ' ' + cpt('▼', dn, 'var(--down)'), col: up > dn ? 'var(--up)' : dn > up ? 'var(--down)' : 'var(--gold)',
    title: 'Bots de la décision commune sur cette paire (' + lab + ') : ' + up + ' achètent, ' + dn + ' vendent, sur ' + pesent + ' qui pèsent (' + rows.length + ' bots)' + (d.repli ? ' · aucun bot n\'a encore de poids : la décision d\'avant reste en service' : '') };
}

function renderActionsGrid() {
  const grid = document.getElementById('actionsGrid');
  if(!grid) return;

  Object.entries(PAIRS).forEach(([pair, cfg]) => {
    const ps   = S.pairStates[pair];
    const prob = lmsrP(ps);
    const pct  = prob * 100;
    let action='hold', actionLabel='HOLD';
    if(prob > .6)  { action='buy';  actionLabel='🤖 BUY';  }
    else if(prob < .4) { action='sell'; actionLabel='🤖 SELL'; }

    // If user has a manual position, show that instead of bot signal
    const manualPos = S.openPositions.find(p => p.pair===pair && p.auto!==true);
    const botPos    = S.openPositions.find(p => p.pair===pair && p.auto===true);
    const dispLabel = manualPos
      ? (manualPos.side==='long' ? '🔒 LONG' : '🔒 SHORT')
      : botPos
      ? (botPos.side==='long' ? '🟢 LONG ●' : '🔴 SHORT ●')
      : actionLabel;
    const dispAction = (manualPos || botPos)
      ? ((manualPos||botPos).side==='long' ? 'buy' : 'sell')
      : action;
    const pairKey  = pair.replace('/','_');
    const priceStr = pxTxt(pair, ps.price);   // [GO CSS FINITIONS · 14/11/2026] (n° 86) 02 pxTxt
    const probCol  = dispAction==='buy'?'var(--up)':dispAction==='sell'?'var(--down)':'var(--gold)';

    // ── Wrapper colonne (carte + positions dessous) ──
    let wrapper = document.getElementById('acwrap_'+pairKey);
    if(!wrapper) {
      wrapper = document.createElement('div');
      wrapper.id = 'acwrap_'+pairKey;
      wrapper.className = 'ac-pair-wrap';
      grid.appendChild(wrapper);
    }

    // ── Carte action ──
    let el = document.getElementById('ac2_'+pairKey);
    if(!el) {
      el = document.createElement('div');
      el.id = 'ac2_'+pairKey;
      el.className = 'action-card '+dispAction + (S.botAutoMode === false ? ' manual-mode-dim' : ''); el.setAttribute('data-pair', pair);
      // Compute pair stats for header
      const pWin = ps.totalTrades > 0 ? Math.round(ps.winTrades/ps.totalTrades*100) : null;
      const p24 = ps.pnl24h || 0;
      const pVolAtr = ps.atr || 0;
      el.innerHTML = `
        <div class="action-glow"></div>
        <!-- (la pastille 24 h n'est plus posée ici en absolu : elle est dans la ligne du nom, ci-dessous — go carte pastilles) -->

        <!-- Ligne 1 : Nom de la paire · à droite, côte à côte : vote des bots sur la paire (go vote carte) et variation du prix sur 24 h.
             [GO CARTE PASTILLES · 13/12/2026] Rams : « les chiffres superposés rouge et jaune … à voir aussi à mieux les disposer ».
             Avant : la pastille 24 h était posée en absolu en haut à droite (05/19/21b) et le score des agents, poussé au bout
             de cette ligne, tombait dessous (les deux superposés, 24 h coupée « −1.5… »). Maintenant les deux sont dans la ligne,
             étiquetées (css/34-finitions.css), jamais coupées ; mêmes id, mêmes setters (07 l. ~4250, ~4648, ~5171). -->
        <div class="action-card-pair">
          <span class="ac-pair-name" style="color:${cfg.color};">${pair}</span>
          <span class="ac-pair-badges">
            <span id="ac2_sig_${pairKey}" class="${_acVoteBots(pair, ps).cls}" title="${_acVoteBots(pair, ps).title}">${_acVoteBots(pair, ps).txt}</span>
            <span class="ac-change24"
                  id="ac2_pnl24_${pairKey}"
                  title="Variation du prix sur 24 h"
                  style="background:${p24>=0?'rgba(0,232,122,.12)':'rgba(255,61,107,.12)'};color:${p24>=0?'var(--up)':'var(--down)'};">${p24>=0?'+':''}${p24.toFixed(2)}%</span>
          </span>
        </div>

        <!-- Ligne 2 : WR · trades · σ -->
        <div class="ac-header-stats">
          <span class="ac-stat-pill ${pWin>=60?'win':pWin!==null&&pWin<40?'loss':'neutral'}" id="ac2_wr_${pairKey}">
            ${pWin!==null?pWin+'%':'—'}<span style="opacity:.6;font-size:7px;"> WR</span>
          </span>
          <span class="ac-stat-pill ice" id="ac2_trc_${pairKey}">
            ${ps.totalTrades}<span style="opacity:.6;font-size:7px;"> tr</span>
          </span>
          <span class="ac-volatility" id="ac2_vol_${pairKey}" title="${_acSigma(ps).title}">${_acSigma(ps).txt}</span>
        </div>

        <!-- Ligne 3 : État principal + live dot -->
        <div class="action-card-action" id="ac2_act_${pairKey}">
          ${dispLabel}
        </div>
        <!-- Prix courant -->
        <div class="action-card-price" id="ac2_px_${pairKey}">${priceStr}</div>

        <!-- [GO CARTES AA · 13/12/2026] les BOTS de la décision commune de CETTE paire (avant : « Top » = 3 analystes, mêmes sur toutes les cartes, +0.00) — 07 _acBotsBar -->
        <div class="ac-agents-bar" id="ac2_agbar_${pairKey}" title="${_acBotsBar(pair, ps).title}">
          <span class="ac-agents-bar-label">Bots</span>
          <span id="ac2_agdots_${pairKey}" style="display:flex;flex-wrap:wrap;gap:3px;flex:1;min-width:0;">${_acBotsBar(pair, ps).html}</span>
          <span id="ac2_agscore_${pairKey}" style="font-family:var(--font-mono);font-size:8px;font-weight:700;white-space:nowrap;">${_acBotsBar(pair, ps).score}</span>
        </div>

        <!-- Suggestion bot (mode MANUEL uniquement) -->
        <div id="ac2_suggest_${pairKey}" style="display:none;"></div>

        <!-- v7.12 · SPARKLINE prix récent — [GO CARTES AA · 13/12/2026] « 20P » (= 20 points, posé sur le bout de la courbe) remplacé par une ligne en clair
             au-dessus : ce que montre la courbe et sa variation ; la courbe est peinte par 09f3 _ac2Spark (prix en direct au bout, à chaque trame) -->
        <div class="ac-spark-top">
          <span class="ac-volbar-lbl" id="ac2_sparklbl_${pairKey}">Prix · 20 bougies</span>
          <span class="ac-volbar-val" id="ac2_sparkchg_${pairKey}">—</span>
        </div>
        <div class="ac-sparkline">
          <canvas id="ac2_spark_${pairKey}"></canvas>
        </div>

        <!-- v7.12 · VOLUME 24H bar -->
        <div class="ac-volbar-wrap">
          <div class="ac-volbar-top">
            <span class="ac-volbar-lbl">Volume 24h</span>
            <span class="ac-volbar-val" id="ac2_volval_${pairKey}">—</span>
          </div>
          <div class="ac-volbar-track">
            <div class="ac-volbar-fill" id="ac2_volfill_${pairKey}" style="width:0%;"></div>
          </div>
        </div>

        <!-- v7.12 · RANGÉE D'INDICATEURS -->
        <div class="ac-xind-row">
          <div class="ac-xind">
            <span class="ac-xind-lbl">RSI 14</span>
            <span class="ac-xind-val" id="ac2_rsi_${pairKey}" style="color:var(--gold);">—</span>
          </div>
          <div class="ac-xind">
            <span class="ac-xind-lbl">Momentum</span>
            <span class="ac-xind-val" id="ac2_mom_${pairKey}" style="color:var(--ice);">—</span>
          </div>
          <div class="ac-xind">
            <span class="ac-xind-lbl">Régime</span>
            <span class="ac-xind-val" id="ac2_regmini_${pairKey}" style="color:var(--ice);font-size:8px;">—</span>
          </div>
          <div class="ac-xind">
            <span class="ac-xind-lbl">Streak</span>
            <span class="ac-xind-val" id="ac2_streak_${pairKey}" style="color:var(--t3);">—</span>
          </div>
        </div>

        <!-- Données : mise / timer / cycle / frais -->
        <div class="ac-pnl-block" id="ac2_pnl_${pairKey}">
          <!-- Mise engagée -->
          <div class="ac-pnl-row">
            <span class="ac-pnl-label">Mise</span>
            <span class="ac-pnl-stake" id="ac2_st_${pairKey}">$${ps.stake||'—'}</span>
          </div>
          <!-- Timer arc + countdown -->
          <div class="ac-pnl-row" id="ac2_timerrow_${pairKey}" style="gap:6px;margin:2px 0;">
            <svg width="22" height="22" viewBox="0 0 40 40" style="flex-shrink:0;transform:rotate(-90deg);">
              <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="4"/>
              <circle cx="20" cy="20" r="16" fill="none" stroke-width="4"
                stroke-linecap="round" stroke-dasharray="100 100"
                id="ac2_arc_${pairKey}"
                style="transition:stroke-dasharray .9s linear,stroke .4s;"/>
            </svg>
            <div style="flex:1;min-width:0;overflow:hidden;">
              <div id="ac2_timelbl_${pairKey}" style="font-size:8px;color:var(--t3);line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Scan...</div>
              <div id="ac2_timer_${pairKey}" style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--ice);line-height:1.2;">—</div>
            </div>
            <!-- Cycle durée à droite -->
            <div style="text-align:right;flex-shrink:0;">
              <div style="font-size:7px;color:var(--t3);margin-bottom:1px;">Cycle</div>
              <div style="display:flex;align-items:center;gap:2px;">
                <span id="ac2_freq_${pairKey}" style="font-family:var(--font-mono);font-size:9px;font-weight:600;color:${ps.userCycleSet?'var(--ice)':'var(--pur)'};">${fmtDur(ps.cycleMax)}</span>
                <span id="ac2_autoind_${pairKey}" style="font-size:8px;cursor:pointer;opacity:.7;" onclick="resetCycleToAuto('${pair}')" title="Remettre cycle en auto">${ps.userCycleSet?'🔒':'🤖'}</span>
              </div>
            </div>
          </div>
          <div class="ac-divider"></div>
          <!-- Frais + Net/trade -->
          <div class="ac-pnl-row">
            <span class="ac-pnl-label">Frais est.</span>
            <span class="ac-pnl-fee" id="ac2_fee_${pairKey}" style="color:var(--down);">—</span>
          </div>
          <div class="ac-pnl-row">
            <span class="ac-pnl-label">Net/trade</span>
            <span id="ac2_netpt_${pairKey}" style="font-size:9px;font-weight:600;color:var(--t3);">—</span>
          </div>
          <!-- Valeur live position (masqué si pas de position) -->
          <div class="ac-pnl-row" id="ac2_liverow_${pairKey}" style="display:none;">
            <span class="ac-pnl-label">Valeur</span>
            <span class="ac-pnl-val" id="ac2_val_${pairKey}">—</span>
          </div>
          <div class="ac-pnl-row" id="ac2_gprow_${pairKey}" style="display:none;">
            <span class="ac-pnl-label">G/P net</span>
            <span class="ac-pnl-gp" id="ac2_gp_${pairKey}">—</span>
          </div>
        </div>

        <!-- Mini sparkline -->
        <div class="ac-mini-chart">
          <canvas id="ac2_chart_${pairKey}" style="width:100%;height:34px;display:block;"></canvas>
        </div>

        <!-- P&L cumulatif total -->
        <div class="ac-cum-pnl ${ps.totalPnlUsd>0?'up':ps.totalPnlUsd<0?'down':''}" id="ac2_cumwrap_${pairKey}">
          <span class="ac-cum-lbl">P&L cumul.</span>
          <span class="ac-cum-val" id="ac2_cum_${pairKey}" style="color:${ps.totalPnlUsd>=0?'var(--up)':'var(--down)'};">
            ${ps.totalPnlUsd>=0?'+':''}${fmt$(ps.totalPnlUsd||0)}
          </span>
        </div>

        <!-- Barre LMSR interactive (probabilité prédictive) -->
        <div class="ac-lmsr-wrap">
          <div class="ac-lmsr-track" id="ac2_track_${pairKey}"
               style="cursor:ew-resize;touch-action:none;"
               onpointerdown="startThresholdDrag(event,'${pair}')">
            <div class="ac-lmsr-fill"        id="ac2_lbar_${pairKey}"  style="left:${pct}%"></div>
            <div class="ac-lmsr-center"></div>
            <div class="ac-lmsr-threshold-l" id="ac2_thr_l_${pairKey}" style="left:${(1-(ps.threshold||0.65))*100}%;"></div>
            <div class="ac-lmsr-threshold-r" id="ac2_thr_r_${pairKey}" style="left:${(ps.threshold||0.65)*100}%;"></div>
            <div class="ac-lmsr-zone"         id="ac2_zone_${pairKey}"  style="left:${(1-(ps.threshold||0.65))*100}%;width:${((ps.threshold||0.65)*2-1)*100}%;"></div>
          </div>
          <div class="ac-lmsr-labels">
            <span style="color:var(--down);font-size:7px;">S ${((1-(ps.threshold||0.65))*100).toFixed(0)}%</span>
            <span id="ac2_prob_${pairKey}" style="color:${probCol};font-size:9px;font-weight:700;">${pct>=50?'↑':'↓'}${pct.toFixed(0)}%</span>
            <span style="color:var(--up);font-size:7px;">${((ps.threshold||0.65)*100).toFixed(0)}% B</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:3px;align-items:center;">
            <span style="font-size:7px;color:var(--t3);">⟵ seuil déclench. ⟶</span>
            <span id="ac2_thrlbl_${pairKey}" style="font-size:8px;font-weight:600;color:var(--gold);">${((ps.threshold||0.65)*100).toFixed(0)}% · ${fmtDur(ps.cycleMax)}</span>
          </div>
          <!-- Barre de conviction -->
          <div style="margin-top:4px;height:3px;background:rgba(255,255,255,.06);border-radius:3px;overflow:hidden;">
            <div id="ac2_conv_${pairKey}" style="height:100%;width:${Math.min(100,Math.abs(pct-50)*4)}%;background:${probCol};border-radius:3px;transition:width .6s;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:3px;">
            <span id="ac2_regime_${pairKey}" style="font-size:7px;color:var(--t3);">—</span>
            <span id="ac2_pnlsum_${pairKey}" style="font-size:7px;color:var(--t3);">—</span>
          </div>
        </div>`;
      wrapper.appendChild(el);
      setTimeout(()=>{try{ac2UpdateXInd(pair);}catch(e){}},100);

      // ── Bloc positions pour cette paire (sous la carte) ──
      const posBlock = document.createElement('div');
      posBlock.id = 'ac2_poslist_'+pairKey;
      posBlock.className = 'ac-pos-block';
      wrapper.appendChild(posBlock);
    } else {
      // Patch carte existante
      const _isMan = S.botAutoMode === false;
      const _wantClass = 'action-card '+dispAction + (_isMan ? ' manual-mode-dim' : '');
      if(el.className !== _wantClass) el.className = _wantClass;
      const actEl  = document.getElementById('ac2_act_'+pairKey);
      const probEl = document.getElementById('ac2_prob_'+pairKey);
      const pxEl   = document.getElementById('ac2_px_'+pairKey);
      const sigEl  = document.getElementById('ac2_sig_'+pairKey);
      const lbar   = document.getElementById('ac2_lbar_'+pairKey);
      if(actEl)  actEl.textContent  = dispLabel;
      if(probEl) { probEl.textContent = (pct>=50?'↑':'↓')+pct.toFixed(0)+'%'; probEl.style.color = probCol; }
      if(pxEl)   pxEl.textContent   = priceStr;
      if(lbar)   lbar.style.left    = pct+'%';

      // Patch new v4.0 elements: stats pills, 24h badge, agents bar, cum P&L
      const wrEl     = document.getElementById('ac2_wr_'+pairKey);
      const trcEl    = document.getElementById('ac2_trc_'+pairKey);
      const volEl    = document.getElementById('ac2_vol_'+pairKey);
      const p24El    = document.getElementById('ac2_pnl24_'+pairKey);
      const cumEl    = document.getElementById('ac2_cum_'+pairKey);
      const cumWrap  = document.getElementById('ac2_cumwrap_'+pairKey);
      const agDotsEl = document.getElementById('ac2_agdots_'+pairKey);
      const agScEl   = document.getElementById('ac2_agscore_'+pairKey);

      const pWin = ps.totalTrades > 0 ? Math.round(ps.winTrades/ps.totalTrades*100) : null;
      if(wrEl) {
        wrEl.innerHTML = (pWin!==null?pWin+'%':'—') + ' <span style="font-size:7px;opacity:.7;">WR</span>';
        wrEl.className = 'ac-stat-pill ' + (pWin>=60?'win':pWin!==null&&pWin<40?'loss':'neutral');
      }
      if(trcEl) trcEl.innerHTML = ps.totalTrades + ' <span style="font-size:7px;opacity:.7;">trades</span>';
      if(volEl) { const _sg = _acSigma(ps); if (volEl.textContent !== _sg.txt) volEl.textContent = _sg.txt; if (volEl.title !== _sg.title) volEl.title = _sg.title; }   // [GO SIGMA CARTE · 13/12/2026] la volatilité mesurée de la paire (avant : ps.atr, jamais écrit → 0,00 % partout)

      const p24 = ps.pnl24h || 0;
      if(p24El) {
        p24El.textContent = (p24>=0?'+':'') + p24.toFixed(2) + '%';
        p24El.style.background = p24>=0 ? 'rgba(0,232,122,.12)' : 'rgba(255,61,107,.12)';
        p24El.style.color      = p24>=0 ? 'var(--up)' : 'var(--down)';
      }

      if(cumEl) {
        cumEl.textContent = (ps.totalPnlUsd>=0?'+':'') + fmt$(ps.totalPnlUsd||0);
        cumEl.style.color = ps.totalPnlUsd>=0 ? 'var(--up)' : 'var(--down)';
      }
      if(cumWrap) {
        cumWrap.className = 'ac-cum-pnl ' + (ps.totalPnlUsd>0?'up':ps.totalPnlUsd<0?'down':'');
      }

      // ═══ v4.2 + v11quater — Bot suggestion + MANU enrichi ═══
      const sugEl = document.getElementById('ac2_suggest_'+pairKey);
      if(sugEl) {
        const isManMode = S.botAutoMode === false;
        const hasPos    = !!(manualPos || botPos);
        const activePos = S.openPositions.find(p => p.pair === pair);
        const isManPos  = activePos && activePos.auto === false;

        if(isManMode && hasPos && isManPos) {
          // ─── Position MANU ouverte : bloc enrichi TP/SL + boutons ───
          const p      = activePos;
          const dec    = cfg.dec >= 4 ? cfg.dec : 2;
          const price  = ps.price;

          // TP
          const tpPrice  = p.tp;
          const tpPct    = tpPrice ? (p.side==='long' ? (tpPrice-p.entryPrice)/p.entryPrice*100 : (p.entryPrice-tpPrice)/p.entryPrice*100) : null;
          // [GO LEVIER · 18/10/2026] (ETAT n° 29) gain au TP et perte au SL = ce que closePosition réaliserait à ces prix (02 _posLatent : exposition,
          // perte bornée à la mise) — avant : sur la mise (avec levier ×N, N fois trop petits)
          const tpGain   = tpPrice ? Math.abs(_posLatent(p, tpPrice).usd) : null;

          // SL
          const slPrice  = p.sl;
          const slPct    = slPrice ? (p.side==='long' ? (p.entryPrice-slPrice)/p.entryPrice*100 : (slPrice-p.entryPrice)/p.entryPrice*100) : null;
          const slLoss   = slPrice ? Math.abs(_posLatent(p, slPrice).usd) : null;

          // Capital restant
          const capRestant = (S.tradingAccount || 0);

          const fmtP  = v => v != null ? pxTxt(pair, v) : '—';   // [GO CSS FINITIONS · 14/11/2026] (n° 86) 02 pxTxt
          const fmtPct= v => v != null ? (v>=0?'+':'')+v.toFixed(2)+'%' : '—';
          const fmtUsd= v => v != null ? (v>=0?'+':'-')+'$'+Math.abs(v).toFixed(2) : '—';

          sugEl.style.display = '';
          sugEl.innerHTML = `
            <div class="ac-manu-block">
              <div class="ac-manu-capital">
                <span class="lbl">Capital disponible</span>
                <span class="val">$${capRestant.toFixed(2)}<span class="sub">(${(capRestant/(S.portfolio||1)*100).toFixed(1)}% total)</span></span>
              </div>
              <div class="ac-tpsl-row">
                <span class="ac-tpsl-label tp">🎯 TP</span>
                <div class="ac-tpsl-formats">
                  <div class="ac-tpsl-cell tp" onclick="manuEditTp('${pair}')">
                    <span class="cell-lbl">Prix</span>
                    <span class="cell-val">${fmtP(tpPrice)}</span>
                  </div>
                  <div class="ac-tpsl-cell tp" onclick="manuEditTp('${pair}')">
                    <span class="cell-lbl">% écart</span>
                    <span class="cell-val">${fmtPct(tpPct)}</span>
                  </div>
                  <div class="ac-tpsl-cell tp" onclick="manuEditTp('${pair}')">
                    <span class="cell-lbl">$ gain</span>
                    <span class="cell-val">${tpGain != null ? '+$'+tpGain.toFixed(2) : '—'}</span>
                  </div>
                </div>
              </div>
              <div class="ac-tpsl-row">
                <span class="ac-tpsl-label sl">🛑 SL</span>
                <div class="ac-tpsl-formats">
                  <div class="ac-tpsl-cell sl" onclick="manuEditSl('${pair}')">
                    <span class="cell-lbl">Prix</span>
                    <span class="cell-val">${fmtP(slPrice)}</span>
                  </div>
                  <div class="ac-tpsl-cell sl" onclick="manuEditSl('${pair}')">
                    <span class="cell-lbl">% écart</span>
                    <span class="cell-val">${slPct != null ? '-'+slPct.toFixed(2)+'%' : '—'}</span>
                  </div>
                  <div class="ac-tpsl-cell sl" onclick="manuEditSl('${pair}')">
                    <span class="cell-lbl">$ perte</span>
                    <span class="cell-val">${slLoss != null ? '-$'+slLoss.toFixed(2) : '—'}</span>
                  </div>
                </div>
              </div>
              <div class="ac-tpsl-bot-hint">⚡ valeurs proposées par bot · cliquer pour modifier</div>
              <div class="ac-manu-actions">
                <button class="ac-manu-btn reinforce" onclick="manuReinforce('${pair}')">↑ Renforcer</button>
                <button class="ac-manu-btn invert"    onclick="manuInvert('${pair}')">↓ Inverser</button>
                <button class="ac-manu-btn close-pos" onclick="manuClose('${pair}')">✕ Fermer</button>
              </div>
              <div class="ac-manu-reset" onclick="manuResetTpSl('${pair}')">↻ Réinitialiser propositions bot</div>
            </div>`;

        } else if(isManMode && !hasPos) {
          // Pas de position : suggestion bot habituelle
          const prob2    = lmsrP(ps);
          const wouldAct = prob2 > 0.60 ? 'buy' : prob2 < 0.40 ? 'sell' : 'hold';
          const sugStake = Math.max(10, Math.floor((ps.stake||20)));
          const priceStr2 = pxTxt(pair, ps.price);
          const convPct  = Math.round(Math.abs(prob2-0.5)*200);
          if(wouldAct === 'hold') {
            sugEl.style.display = '';
            sugEl.innerHTML = `
              <div class="ac-suggest-bar" style="background:linear-gradient(90deg,rgba(245,200,66,.12) 0%,rgba(56,212,245,.04) 100%);border-color:rgba(245,200,66,.25);">
                <span class="ac-suggest-text" style="color:var(--gold);">💡 Bot suggère <strong>HOLD</strong> · LMSR ${(prob2*100).toFixed(0)}% (attente)</span>
                <button class="ac-suggest-apply hold" disabled style="cursor:default;opacity:.6;">—</button>
              </div>`;
          } else {
            const sideLbl = wouldAct==='buy'?'LONG':'SHORT';
            sugEl.style.display = '';
            sugEl.innerHTML = `
              <div class="ac-suggest-bar">
                <span class="ac-suggest-text">💡 Bot suggère <strong>${sideLbl}</strong> @ ${priceStr2} · mise $${sugStake} · conv. ${convPct}%</span>
                <button class="ac-suggest-apply ${wouldAct}" onclick="applyBotSuggestion('${pair}','${wouldAct==='buy'?'long':'short'}',${sugStake})">✓ Appliquer</button>
              </div>`;
          }
        } else if(isManMode && hasPos && botPos && !manualPos) {
          sugEl.style.display = '';
          sugEl.innerHTML = `<div class="ac-man-mode-hint">🎛️ Position bot active · vous seul pouvez fermer (bouton ✕)</div>`;
        } else {
          sugEl.style.display = 'none';
          sugEl.innerHTML = '';
        }
      }

      // [GO CARTES AA · 13/12/2026] les bots de la décision commune de CETTE paire (07 _acBotsBar) — avant : les 3 analystes au plus fort |score × fitness|,
      // les mêmes sur les 11 cartes, moyenne +0.00 ; repeint seulement quand ça change (pas de DOM réécrit à chaque trame)
      if(agDotsEl && agScEl) {
        const _bb = _acBotsBar(pair, ps), _bar = document.getElementById('ac2_agbar_'+pairKey), _lbl = _bar && _bar.querySelector('.ac-agents-bar-label');
        if (agDotsEl._auraSig !== _bb.html) { agDotsEl.innerHTML = _bb.html; agDotsEl._auraSig = _bb.html; }
        if (agScEl._auraSig !== _bb.score) { agScEl.innerHTML = _bb.score; agScEl._auraSig = _bb.score; }   // [GO AA RÉELLE · 13/12/2026] ▲ vert / ▼ rouge, 0 en jaune
        if (agScEl.style.color) agScEl.style.color = '';
        if (_bar && _bar.title !== _bb.title) _bar.title = _bb.title;
        if (_lbl && _lbl.textContent !== 'Bots') _lbl.textContent = 'Bots';
        if (agDotsEl.style.flexWrap !== 'wrap') { agDotsEl.style.flexWrap = 'wrap'; agDotsEl.style.overflow = ''; agDotsEl.style.minWidth = '0'; }
      }

      // ── Live countdown timer — based on ps.lastAction (last BOT decision) ──
      const timerEl  = document.getElementById('ac2_timer_'+pairKey);
      const timeLbl  = document.getElementById('ac2_timelbl_'+pairKey);
      const arcEl    = document.getElementById('ac2_arc_'+pairKey);

      if(timerEl && timeLbl) {
        const ct       = Math.max(1, ps.cycleTimer || 1);
        const maxT     = ps.cycleMax || 30;
        const fracLeft = ct / maxT;
        const pos      = S.openPositions.find(p => p.pair === pair);
        const isManual = pos ? pos.auto !== true : false;
        const lastAct  = ps.lastAction || 'hold';

        // Manual position — bot is locked out
        if(isManual) {
          const _vx = pos && pos._voix === 'tendance';   // [GO CSS FINITIONS · 14/11/2026] (n° 88) la voix tendance (15b) n'est pas « 🔒 Manuel »
          timeLbl.textContent = _vx ? '📈 Tendance' : '🔒 Manuel';
          timeLbl.style.color = _vx ? 'var(--up)' : 'var(--gold)';
          const holdSec = ps.holdStartTs ? Math.floor((Date.now()-ps.holdStartTs)/1000) : 0;
          timerEl.textContent = fmtDur(holdSec) + (_vx ? ' · tenue par la voix' : ' · bot pause');
          timerEl.style.color = _vx ? 'var(--up)' : 'var(--gold)';
          if(arcEl) {
            const CIRC = 2*Math.PI*16  // v7.12 · r=16;
            arcEl.style.strokeDasharray = `${(fracLeft*CIRC).toFixed(1)} ${CIRC.toFixed(1)}`;
            arcEl.style.stroke = '#f5c842';
          }
          // Frequency label sync
          const freqEl2m = document.getElementById('ac2_freq_'+pairKey);
          if(freqEl2m) freqEl2m.textContent = fmtDur(ps.cycleMax);
        } else {
          const dispState = pos
            ? (pos.side === 'long' ? 'long' : 'short')
            : lastAct;
          const justFired = ct >= maxT - 1;

        if(dispState === 'long' || dispState === 'buy') {
          // v7.11 · Distinction claire : "LONG actif" si position ouverte,
          // "Signal ↑ LONG" si c'est une prédiction (pas encore de position)
          timeLbl.textContent = pos ? '🟢 LONG actif' : '↗ Signal LONG';
          timeLbl.style.color = 'var(--up)';
          timerEl.style.color = justFired ? 'var(--up)' : ct<=5?'var(--down)':ct<=Math.ceil(maxT*0.2)?'var(--gold)':'var(--up)';
        } else if(dispState === 'short' || dispState === 'sell') {
          timeLbl.textContent = pos ? '🔴 SHORT actif' : '↘ Signal SHORT';
          timeLbl.style.color = 'var(--down)';
          timerEl.style.color = justFired ? 'var(--down)' : ct<=5?'var(--down)':ct<=Math.ceil(maxT*0.2)?'var(--gold)':'var(--ice)';
        } else {
          // HOLD — affiche l'âge du hold + mention "prochain scan"
          const holdSec = ps.holdStartTs
            ? Math.floor((Date.now() - ps.holdStartTs) / 1000) : 0;
          timeLbl.textContent = holdSec > 0 ? '⏸ Hold ' + fmtDur(holdSec) : '🔍 Scan...';
          timeLbl.style.color = 'var(--gold)';
          timerEl.style.color = 'var(--gold)';
        }

        // Countdown text — show "⚡" flash on just-fired
        timerEl.textContent = justFired
          ? '⚡ ' + fmtCountdown(ct)
          : fmtCountdown(ct);

        // ── Cycle progress arc update ──
        if(arcEl) {
          const CIRC = 2 * Math.PI * 16;  // v7.12 · r=16
          const dash = fracLeft * CIRC;
          const col  = dispState==='long'||dispState==='buy' ? '#00e87a'
                     : dispState==='short'||dispState==='sell' ? '#ff3d6b'
                     : '#f5c842';
          arcEl.style.strokeDasharray  = `${dash.toFixed(1)} ${CIRC.toFixed(1)}`;
          arcEl.style.stroke           = col;
        }
        } // end else (non-manual)
      }

      // Frequency label sync
      const freqEl2 = document.getElementById('ac2_freq_'+pairKey);
      if(freqEl2) freqEl2.textContent = fmtDur(ps.cycleMax);

      // Threshold markers
      const thrL    = document.getElementById('ac2_thr_l_'+pairKey);
      const thrR    = document.getElementById('ac2_thr_r_'+pairKey);
      const zone    = document.getElementById('ac2_zone_'+pairKey);
      const thrLbl  = document.getElementById('ac2_thrlbl_'+pairKey);
      const thr     = ps.threshold || 0.65;
      const thrPct  = thr * 100;
      const lthrPct = (1 - thr) * 100;
      if(thrL)   thrL.style.left  = lthrPct+'%';
      if(thrR)   thrR.style.left  = thrPct+'%';
      if(zone)   { zone.style.left = lthrPct+'%'; zone.style.width = (thrPct - lthrPct)+'%'; }
      if(thrLbl) thrLbl.textContent = thrPct.toFixed(0)+'% · '+fmtDur(ps.cycleMax);
      // Update labels
      if(probEl) {
        const lLbl = probEl.parentNode?.querySelector('span:first-child');
        const rLbl = probEl.parentNode?.querySelector('span:last-child');
        if(lLbl) lLbl.textContent = 'S '+lthrPct.toFixed(0)+'%';
        if(rLbl) rLbl.textContent = thrPct.toFixed(0)+'% B';
      }

      // Conviction bar update
      const convBar = document.getElementById('ac2_conv_'+pairKey);
      const convPct = Math.min(100, Math.abs(pct-50)*4);
      if(convBar) { convBar.style.width = convPct+'%'; convBar.style.background = probCol; }

      // ── Market regime indicator ──────────────────────────────
      const regimeEl  = document.getElementById('ac2_regime_'+pairKey);
      const pnlSumEl  = document.getElementById('ac2_pnlsum_'+pairKey);
      if(regimeEl) {
        const candles = ps.candles || [];
        if(candles.length >= 10) {
          const closes  = candles.map(c=>c.c);
          const recent  = closes.slice(-10);
          const mn = Math.min(...recent), mx = Math.max(...recent);
          const rangePct = (mx - mn) / mn * 100;
          const ma5  = recent.slice(-5).reduce((s,v)=>s+v,0)/5;
          const ma10 = recent.reduce((s,v)=>s+v,0)/10;
          const trending = Math.abs(ma5-ma10)/ma10 > 0.003;  // >0.3% divergence
          const volatile = rangePct > 3.0;
          if(trending && ma5 > ma10) {
            regimeEl.textContent = '📈 Tendance haussière';
            regimeEl.style.color = 'var(--up)';
          } else if(trending && ma5 < ma10) {
            regimeEl.textContent = '📉 Tendance baissière';
            regimeEl.style.color = 'var(--down)';
          } else if(volatile) {
            regimeEl.textContent = '⚡ Volatil';
            regimeEl.style.color = '#ff9500';
          } else {
            regimeEl.textContent = '↔ Consolidation';
            regimeEl.style.color = 'var(--gold)';
          }
        } else {
          regimeEl.textContent = '⏳ Données…';
          regimeEl.style.color = 'var(--t3)';
        }
      }
      if(pnlSumEl) {
        const pnlUsd = ps.totalPnlUsd || 0;
        const wr     = ps.totalTrades > 0 ? Math.round(ps.winTrades/ps.totalTrades*100) : null;
        pnlSumEl.textContent = (pnlUsd>=0?'+':'')+pnlUsd.toFixed(1)+'$ '+(wr!==null?wr+'%win':'');
        pnlSumEl.style.color = pnlUsd >= 0 ? 'rgba(0,232,122,.7)' : 'rgba(255,61,107,.7)';
      }

      // ── Live stake + P&L ──
      const stEl      = document.getElementById('ac2_st_'+pairKey);
      const valEl     = document.getElementById('ac2_val_'+pairKey);
      const gpEl      = document.getElementById('ac2_gp_'+pairKey);
      const liveRow   = document.getElementById('ac2_liverow_'+pairKey);
      const gpRow     = document.getElementById('ac2_gprow_'+pairKey);
      const pos       = S.openPositions.find(p=>p.pair===pair);

      // ── Stake display ──
      // Position ouverte : afficher la mise RÉELLEMENT engagée (identique à la modale et au
      // badge du widget), pas la mise de base configurée — l'allocateur qualité (×0.25 sur
      // paire perdante) ou le bunker peut l'avoir réduite (ex : base $10 mais position $2.7496).
      if(stEl) {
        if(pos) {
          const realStk = Number(pos.stakeUsdt || 0);
          if(pos.levBorrowed > 0) {
            stEl.innerHTML = `$${realStk.toFixed(4)}<span style="color:var(--up);font-size:9px;font-weight:700;"> =$${Number(pos.totalExposure||realStk).toFixed(4)}</span>`;
          } else {
            stEl.textContent = '$'+realStk.toFixed(4);
          }
        } else {
          const lev     = ps.pairLeverage || 1;
          const baseStk = ps.stake || 0;
          const effStk  = baseStk * lev;
          if(lev > 1 && (Number(S.leverage) || 0) === 0) {   // [GO N° 99 · 15/11/2026] (ETAT n° 99) index ×0 : aucun emprunt, le ×N de la paire ne s'applique pas — dit, plus « =$mise×N »
            stEl.innerHTML = `$${baseStk}<span style="color:var(--t3);font-size:9px;"> ×${lev} inactif · levier ×0</span>`;
          } else if(lev > 1) {
            stEl.innerHTML = `$${baseStk}<span style="color:var(--gold);font-size:9px;"> ×${lev}</span><span style="color:var(--up);font-size:9px;font-weight:700;"> =$${effStk}</span>`;
          } else {
            stEl.textContent = '$'+baseStk;
          }
        }
      }

      // ── Frais estimés + net par trade ──
      const feeEl   = document.getElementById('ac2_fee_'+pairKey);
      const netPtEl = document.getElementById('ac2_netpt_'+pairKey);
      if(feeEl || netPtEl) {
        const fc    = S.feeConfig;
        const reg   = S.taxConfig.regions[S.taxConfig.region];
        // v11quinquies · BUG FIX : utiliser la position réelle si ouverte, sinon le stake configuré
        const _activePos = S.openPositions ? S.openPositions.find(p => p.pair === pair) : null;
        // [GO LEVIER · 18/10/2026] (ETAT n° 29) frais d'aller-retour et mouvement attendu sur l'EXPOSITION (ce que l'exchange achète : recordFees),
        // funding sur la MISE (applyFundingFees le prélève sur elle). Avant : la mise d'une position ouverte (sans son levier), mais la mise × levier
        // quand aucune n'était ouverte. Sans levier : mêmes nombres.
        const stake = _activePos ? (Number(_activePos.totalExposure) || _activePos.stakeUsdt || ps.stake || 0) : (ps.stake||0) * ((Number(S.leverage) || 0) === 0 ? 1 : (ps.pairLeverage||1));   // [GO N° 99] index ×0 : ×1
        const _own  = _activePos ? (_activePos.stakeUsdt || ps.stake || 0) : (ps.stake||0);
        if(stake > 0) {
          const roundTripFee = stake * (fc.takerRate * 2 + fc.slippage * 2);
          const fundFee      = _own * fc.fundingRate;
          const totalFeeEst  = roundTripFee + fundFee;
          if(feeEl) feeEl.textContent = '−$'+totalFeeEst.toFixed(2);
          // Expected net: conviction-based expected move − fees − tax provision
          const conviction  = Math.abs(lmsrP(ps) - 0.5) * 2;
          const taxPct      = (reg?.inclusion||0)*(reg?.rate||0);
          const expectedMove= stake * conviction * 0.015;  // 1.5% per unit conviction
          const taxProv     = expectedMove > totalFeeEst ? (expectedMove-totalFeeEst)*taxPct : 0;
          const netExpect   = expectedMove - totalFeeEst - taxProv;
          if(netPtEl) {
            netPtEl.textContent = (netExpect>=0?'+':'')+'$'+netExpect.toFixed(2);
            netPtEl.style.color = netExpect >= 0 ? 'var(--up)' : 'var(--down)';
          }
        } else {
          if(feeEl)   feeEl.textContent   = 'En attente…';
          if(netPtEl) netPtEl.textContent = '—';
        }
      }

      if(pos) {
        // Position ouverte — calcul P&L live brut
        // [GO LEVIER · 18/10/2026] (ETAT n° 29) résultat et frais = ce que closePosition et recordFees prendraient maintenant (02 _posLatent,
        // _posCloseFees : sur l'EXPOSITION, perte bornée à la mise) ; funding sur la mise (applyFundingFees). Avant : résultat et frais sur la mise.
        // La valeur affichée est ce que la position rendrait au trading (mise + résultat). Sans levier : mêmes nombres.
        const _lt        = _posLatent(pos, ps.price);
        const pnlPct     = _lt.pct;
        const pnlUsdGross = _lt.usd;

        // Frais déjà courus (aller) + frais sortie estimés
        const fc         = S.feeConfig;
        const reg        = S.taxConfig.regions[S.taxConfig.region];
        const fundCost   = pos.stakeUsdt * fc.fundingRate;
        const totalFee   = _posCloseFees(pos, pnlPct).total + fundCost;
        // Provision fiscale sur gain brut - frais
        const netGain    = pnlUsdGross - totalFee;
        const taxProv    = netGain > 0 ? netGain * reg.inclusion * reg.rate : 0;
        const pnlUsdNet  = pnlUsdGross - totalFee - taxProv;

        const curVal     = _lt.val;
        const up         = pnlUsdNet >= 0;
        const col        = up ? 'var(--up)' : 'var(--down)';

        if(liveRow) liveRow.style.display = '';
        if(gpRow)   gpRow.style.display   = '';
        if(valEl) {
          valEl.textContent = '$'+curVal.toFixed(2);
          valEl.style.color = pnlUsdGross>=0 ? 'var(--up)' : 'var(--down)';
        }
        if(gpEl) {
          // % net + $ net après frais+tax — format UNIQUE et stable, 2 décimales
          gpEl.innerHTML = `<span style="color:${col};">${(pnlPct>=0?'+':'')+pnlPct.toFixed(2)}%</span>`
            + `<span style="color:var(--t3);font-size:8px;"> · net </span>`
            + `<span style="color:${col};">${(pnlUsdNet>=0?'+':'−')}$${Math.abs(pnlUsdNet).toFixed(2)}</span>`;
          gpEl.style.color = col;
        }
        // Update pos object
        pos.pnl        = pnlPct;
        pos.pnlUsdt    = pnlUsdGross;
        pos.currentVal = curVal;
      } else {
        if(liveRow) liveRow.style.display = 'none';
        if(gpRow)   gpRow.style.display   = 'none';
      }

      if(sigEl) {   // [GO VOTE CARTE · 13/12/2026] la décision commune des bots sur CETTE paire (avant : moyenne de tous les agents, même chiffre partout)
        const _vb = _acVoteBots(pair, ps);
        if (sigEl.textContent !== _vb.txt) sigEl.textContent = _vb.txt;
        if (sigEl.className !== _vb.cls) sigEl.className = _vb.cls;
        if (sigEl.title !== _vb.title) sigEl.title = _vb.title;
      }
    }

    // ── Positions inline sous la carte — toujours rerendu ──
    renderInlinePosForPair(pair, pairKey, cfg, ps);
  });
}

// Affiche les positions ouvertes de la paire sous sa carte d'action
function renderInlinePosForPair(pair, pairKey, cfg, ps) {
  const wrapper = document.getElementById('acwrap_'+pairKey);
  const block   = document.getElementById('ac2_poslist_'+pairKey);
  if(!block || !wrapper) return;

  const positions = S.openPositions.filter(p=>p.pair===pair);

  // Update PnL live for all positions of this pair — sur l'exposition totale
  // [GO LEVIER · 18/10/2026] par 02 _posMark (ce que closePosition réaliserait) — avant : exposition × % sans borne, valeur = exposition + résultat
  positions.forEach(pos => {
    if(!ps) return;
    _posMark(pos, ps.price);
  });

  if(positions.length === 0) {
    wrapper.classList.remove('has-pos');
    block.innerHTML = '';
    return;
  }

  wrapper.classList.add('has-pos');

  block.innerHTML = positions.map(pos => {
    const up      = pos.pnl >= 0;
    const pnlCls  = up ? 'up' : 'down';
    const pnlStr  = (up?'+':'')+pos.pnl.toFixed(2)+'%';
    const usdtStr = (up?'+':'−')+'$'+Math.abs(pos.pnlUsdt).toFixed(1);
    const curStr  = pxTxt(pos.pair, ps.price), entStr = pxTxt(pos.pair, pos.entryPrice);   // [GO CSS FINITIONS · 14/11/2026] (n° 86) 02 pxTxt
    const barW    = Math.min(100, Math.abs(pos.pnl) * 8);
    const durStr  = pos.entryTs ? fmtSince(pos.entryTs) : pos.entryTime||'—';
    const ctClamped = Math.max(1, ps.cycleTimer || 1);
    const justFiredPos = ctClamped >= (ps.cycleMax||30) - 1;
    const nextStr = justFiredPos ? '⚡ ' + fmtCountdown(ctClamped) : fmtCountdown(ctClamped);
    const nextCol = justFiredPos ? 'var(--up)' : ctClamped<=5 ? 'var(--down)' : ctClamped<=Math.ceil((ps.cycleMax||30)*0.2) ? 'var(--gold)' : 'var(--ice)';
    const isManual = pos.auto !== true;
    const sideLabel = pos.side==='long' ? '↑ LONG' : '↓ SHORT';
    const sideCls   = pos.side==='long' ? 'long' : 'short';

    // TP/SL distance from current price
    const tpDistPct = pos.tp ? (pos.side==='long'
      ? ((pos.tp - ps.price) / ps.price * 100)
      : ((ps.price - pos.tp) / ps.price * 100)) : null;
    const slDistPct = pos.sl ? (pos.side==='long'
      ? ((ps.price - pos.sl) / ps.price * 100)
      : ((pos.sl - ps.price) / ps.price * 100)) : null;

    const manualBadge = pos._voix === 'tendance'   // [GO TENDANCE RÉELLE · 12/11/2026] la voix tendance longue : ni manuelle, ni bot
      ? `<span style="font-size:8px;font-weight:600;background:rgba(0,232,122,.1);color:var(--up);border:1px solid rgba(0,232,122,.3);padding:2px 7px;border-radius:5px;margin-left:4px;">📈 Tendance</span>`
      : isManual
      ? `<span style="font-size:8px;font-weight:600;background:rgba(245,200,66,.15);color:var(--gold);border:1px solid rgba(245,200,66,.3);padding:2px 7px;border-radius:5px;margin-left:4px;">🔒 Manuel</span>`
      : `<span style="font-size:8px;font-weight:600;background:rgba(56,212,245,.1);color:var(--ice);border:1px solid rgba(56,212,245,.25);padding:2px 7px;border-radius:5px;margin-left:4px;">🤖 Bot IA</span>`;

    const botStatus = pos._voix === 'tendance'   // [GO CSS FINITIONS · 14/11/2026] (n° 88)
      ? `<span style="font-size:7px;color:var(--up);">Tenue par la voix · se retourne seule</span>`
      : isManual
      ? `<span style="font-size:7px;color:var(--gold);">Bot en pause · surveille</span>`
      : `<div style="display:flex;gap:5px;align-items:center;">
           ${tpDistPct!==null ? `<span style="font-size:9px;font-weight:600;color:var(--up);">🎯 ${tpDistPct>=0?'+':''}${tpDistPct.toFixed(2)}%</span>` : ''}
           ${slDistPct!==null ? `<span style="font-size:9px;font-weight:600;color:var(--down);">🛑 −${Math.abs(slDistPct).toFixed(2)}%</span>` : ''}
           <span style="font-size:7px;color:var(--t3);">${fmtDur(pos._holdCycles||0)} cycles</span>
         </div>`;

    const tpLine = pos.tp ? `<span style="font-size:7px;color:var(--up);margin-left:4px;">🎯${pxTxt(pos.pair, pos.tp)}</span>` : '';
    const slLine = pos.sl ? `<span style="font-size:7px;color:var(--down);margin-left:4px;">🛑${pxTxt(pos.pair, pos.sl)}</span>` : '';

    // Bot positions: close button visible but shows warning; manual: full edit
    const editBtn = isManual
      ? `<button onclick="openPosEdit('${pos.id}')" style="background:rgba(245,200,66,.1);color:var(--gold);border:1px solid rgba(245,200,66,.25);border-radius:6px;padding:3px 8px;font-size:9px;cursor:pointer;margin-left:4px;">✏️</button>`
      : `<button onclick="if(confirm('Forcer la clôture du bot sur ${pair}?'))closePosition('${pos.id}',false,{main:true})" style="background:rgba(56,212,245,.07);color:var(--ice);border:1px solid rgba(56,212,245,.2);border-radius:6px;padding:3px 7px;font-size:8px;cursor:pointer;margin-left:3px;">⏹</button>`;
    // v16 · #25 Bouton Pourquoi ?
    const whyBtn = `<button onclick="openWhyModal('${pos.id}')" title="Pourquoi cette position ?" style="background:rgba(167,139,250,.1);color:var(--pur);border:1px solid rgba(167,139,250,.3);border-radius:6px;padding:3px 7px;font-size:9px;cursor:pointer;margin-left:3px;font-weight:700;">?</button>`;
    return `
    <div class="ac-pos-item${pos._voix==='tendance'?' ac-pos-voix':isManual?' ac-pos-manual':''}">
      <div class="ac-pos-row1">
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
          <span class="ac-pos-side ${sideCls}">${sideLabel}</span>
          <span class="ac-pos-stake">${pos.levBorrowed > 0 ? `<span style="font-size:11px;font-weight:800;color:var(--gold);">$${Number(pos.totalExposure||pos.stakeUsdt).toFixed(4)}</span> <span style="font-size:8px;color:var(--t3);">($${Number(pos.stakeUsdt).toFixed(4)}+$${Number(pos.levBorrowed).toFixed(2)} lev)</span>` : `<span style="font-size:12px;font-weight:700;color:var(--gold);">$${Number(pos.stakeUsdt).toFixed(4)}</span>`}</span>
          ${manualBadge}
          ${editBtn}
          ${whyBtn}
        </div>
        <button class="ac-pos-close" onclick="closePosition('${pos.id}',false,{main:true})">✕</button>
      </div>
      ${(tpLine||slLine) ? `<div style="display:flex;gap:2px;margin-top:3px;flex-wrap:wrap;">${tpLine}${slLine}</div>` : ''}
      <div class="ac-pos-row2">
        <span style="font-size:10px;color:var(--t2);font-family:var(--font-mono);">${entStr}<span style="color:var(--t3);margin:0 3px;">→</span>${curStr}</span>
        <div style="display:flex;gap:5px;align-items:center;">
          <span class="ac-pos-pnl-pct ${pnlCls}">${pnlStr}</span>
          <span class="ac-pos-usd ${pnlCls}">${usdtStr}</span>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
        <span style="font-size:9px;color:var(--t3);">⏱ <span style="color:var(--t2);font-family:var(--font-mono);">${durStr}</span></span>
        ${botStatus}
      </div>
      <div class="ac-pos-bar">
        <div class="ac-pos-bar-fill" style="width:${barW}%;background:${up?'var(--up)':'var(--down)'};"></div>
      </div>
    </div>`;
  }).join('');
}

// ============================================================
// OPEN POSITIONS SUMMARY — Home page (v3.4)
// ============================================================
function renderOpenPosSummary() {
  const header = document.getElementById('openPosSummaryHeader');
  const cards  = document.getElementById('openPosSummaryCards');
  if(!header || !cards) return;

  const positions = S.openPositions;
  if(positions.length === 0) {
    header.style.display = 'none';
    cards.innerHTML = '';
    return;
  }

  header.style.display = '';
  const countEl = document.getElementById('openPosCount');
  if(countEl) countEl.textContent = positions.length;
  // Count badge colored by overall health
  const totalUnrPnl = positions.reduce((s,p) => {
    const ps2 = S.pairStates[p.pair];
    if(!ps2) return s;
    const exp2 = p.totalExposure || p.stakeUsdt;
    const pct2 = p.side==='long' ? ((ps2.price - p.entryPrice)/p.entryPrice*100) : ((p.entryPrice - ps2.price)/p.entryPrice*100);
    return s + (exp2 * pct2/100);
  }, 0);
  if(countEl) {
    countEl.textContent = positions.length + ' · ' + (totalUnrPnl>=0?'+':'−') + '$' + Math.abs(totalUnrPnl).toFixed(1);
    countEl.className = 'pill ' + (totalUnrPnl>=0?'pill-up':'pill-down');
  }
  // Total exposure + leverage
  const totalExp = positions.reduce((s,p)=>s+(p.totalExposure||p.stakeUsdt), 0);
  const totalLev = positions.reduce((s,p)=>s+(p.levBorrowed||0), 0);
  const expEl = document.getElementById('openPosExposure');
  if(expEl) {
    expEl.textContent = totalLev > 0 ? `$${totalExp} exposé · ⚡$${totalLev} lev` : `$${totalExp} exposé`;
  }

  cards.innerHTML = positions.map(pos => {
    const ps      = S.pairStates[pos.pair];
    const cfg     = PAIRS[pos.pair];
    if(!ps || !cfg) return '';

    const exp     = pos.totalExposure || pos.stakeUsdt;
    _posMark(pos, ps.price);   // [GO LEVIER · 18/10/2026] ce que closePosition réaliserait (02) — avant : exposition × % sans borne, valeur = exposition + résultat
    // Track peak P&L for the whole position lifetime
    if(pos._peakPnl == null || pos.pnl > pos._peakPnl) pos._peakPnl = pos.pnl;

    const up       = pos.pnl >= 0;
    const pnlStr   = (up?'+':'')+pos.pnl.toFixed(2)+'%';
    const usdStr   = (up?'+':'−')+'$'+Math.abs(pos.pnlUsdt).toFixed(1);
    const col      = up ? 'var(--up)' : 'var(--down)';
    const isManual = pos.auto !== true;
    const sideCol  = pos.side==='long' ? 'var(--up)' : 'var(--down)';
    const sideLbl  = pos.side==='long' ? '↑ LONG' : '↓ SHORT';
    const fmtP     = (p) => pxTxt(pos.pair, p);   // [GO CSS FINITIONS · 14/11/2026] (n° 86) 02 pxTxt
    const ctDown   = ps.cycleTimer || 0;
    const nextEv   = ctDown <= 5 ? `⚡ ${fmtCountdown(ctDown)}` : `⏱ ${fmtCountdown(ctDown)}`;
    const levStr   = pos.levBorrowed > 0
      ? ` <span style="color:var(--gold);font-size:9px;">+$${Number(pos.levBorrowed).toFixed(2)} lev = <strong>$${Number(exp).toFixed(4)}</strong></span>` : '';
    const cycleMode = ps.userCycleSet ? '🔒 '+fmtDur(ps.cycleMax) : '🤖 '+fmtDur(ps.cycleMax);
    const tpInfo   = pos.tp ? ` · 🎯${fmtP(pos.tp)}` : '';
    const slInfo   = pos.sl ? ` · 🛑${fmtP(pos.sl)}` : '';

    // TP/SL progress bar
    const tpPct = pos.tp && pos.side==='long' ? Math.min(100, Math.max(0, (ps.price - pos.entryPrice)/(pos.tp - pos.entryPrice)*100)) :
                  pos.tp && pos.side==='short' ? Math.min(100, Math.max(0, (pos.entryPrice - ps.price)/(pos.entryPrice - pos.tp)*100)) : -1;
    const slDist = pos.sl ? Math.abs(ps.price - pos.sl) / pos.entryPrice * 100 : null;
    const tpBar  = tpPct >= 0 ? `
      <div style="margin:5px 0 2px;">
        <div style="display:flex;justify-content:space-between;font-size:8px;color:var(--t3);margin-bottom:2px;">
          <span>Entrée</span><span style="color:var(--up);">🎯 TP ${tpPct.toFixed(0)}%</span>
          ${slDist ? `<span style="color:var(--down);">🛑 ${slDist.toFixed(2)}% risk</span>` : ''}
        </div>
        <div style="height:4px;background:var(--s3);border-radius:4px;overflow:hidden;">
          <div style="height:100%;width:${tpPct}%;background:${up?'var(--up)':'var(--down)'};border-radius:4px;transition:width .5s;"></div>
        </div>
      </div>` : '';
    // Duration — time held
    const heldMs = pos.openedAt ? (Date.now() - pos.openedAt) : 0;
    const heldMin = Math.floor(heldMs/60000);
    const heldStr = heldMin < 60 ? heldMin+'m' : Math.floor(heldMin/60)+'h'+(heldMin%60)+'m';
    // Entry marker position on TP bar (0% since entry is the start)
    const pairColor = cfg.color;
    return `
    <div class="open-pos-summary${pos._voix==='tendance'?' voix':isManual?' manual':''} ${up?'':'loss'}">
      <div class="ops-pulse-dot"></div>

      <!-- Top row: pair + badges + PnL -->
      <div class="ops-top-row">
        <div class="ops-pair-wrap">
          <div class="ops-pair" style="color:${pairColor};">${pos.pair}</div>
          <div class="ops-pair-sub">
            <span class="ops-badge" style="background:${pos.side==='long'?'rgba(0,232,122,.14)':'rgba(255,61,107,.14)'};color:${sideCol};">${sideLbl}</span>
            <span class="ops-mode-badge${pos._voix==='tendance'?' voix':isManual?' manual':''}">${pos._voix==='tendance'?'📈 TENDANCE':isManual?'🔒 MANUEL':'🤖 BOT IA'}</span>
            ${heldMin>0?`<span style="font-size:8px;color:var(--t3);">⏱ ${heldStr}</span>`:''}
            ${pos.conviction!=null?`<span style="font-size:8px;color:var(--pur);">◆ Conv. ${(pos.conviction*100).toFixed(0)}%</span>`:''}
          </div>
        </div>
        <div class="ops-pnl-wrap">
          <div class="ops-pnl" style="color:${col};">${pnlStr}</div>
          <div class="ops-usdt" style="color:${col};">${usdStr}</div>
          <div style="font-size:8px;color:var(--t3);margin-top:2px;">Peak: ${pos._peakPnl!=null?(pos._peakPnl>=0?'+':'')+pos._peakPnl.toFixed(2)+'%':'—'}</div>
        </div>
      </div>

      <!-- Price journey -->
      <div class="ops-price-row">
        <div class="ops-price-col">
          <span class="ops-price-lbl">Entrée</span>
          <span class="ops-price-val">${fmtP(pos.entryPrice)}</span>
        </div>
        <div class="ops-price-col" style="align-items:center;text-align:center;">
          <span class="ops-price-lbl" style="color:${col};">${up?'↗':'↘'} Live</span>
          <span class="ops-price-val" style="color:${col};font-size:12px;">${fmtP(ps.price)}</span>
        </div>
        <div class="ops-price-col" style="align-items:flex-end;text-align:right;">
          <span class="ops-price-lbl">${pos.tp?'🎯 TP':pos.sl?'🛑 SL':'Cible'}</span>
          <span class="ops-price-val" style="color:${pos.tp?'var(--up)':pos.sl?'var(--down)':'var(--t3)'};">${pos.tp?fmtP(pos.tp):pos.sl?fmtP(pos.sl):'—'}</span>
        </div>
      </div>

      <!-- Stake + leverage -->
      <div class="ops-stake-row">
        <div>
          <div class="ops-stake-label">Mise · Exposition</div>
          <div>
            <span class="ops-stake-val">$${Number(pos.stakeUsdt).toFixed(4)}</span>
            ${pos.levBorrowed>0?`<span class="ops-lev-chip">⚡ +$${Number(pos.levBorrowed).toFixed(2)} lev</span>`:''}
          </div>
        </div>
        ${pos.levBorrowed>0?`<div style="text-align:right;">
          <div style="font-size:8px;color:var(--t3);">Total exposé</div>
          <div style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--gold);">$${Number(exp).toFixed(4)}</div>
        </div>`:`<div style="text-align:right;">
          <div style="font-size:8px;color:var(--t3);">Valeur</div>
          <div style="font-family:var(--font-mono);font-size:12px;font-weight:700;color:${col};">$${pos.currentVal.toFixed(1)}</div>
        </div>`}
      </div>

      ${(() => {
        // Risk / Reward calculation
        if(pos.tp && pos.sl) {
          const rewardPct = pos.side==='long' ? (pos.tp - pos.entryPrice)/pos.entryPrice*100 : (pos.entryPrice - pos.tp)/pos.entryPrice*100;
          const riskPct   = pos.side==='long' ? (pos.entryPrice - pos.sl)/pos.entryPrice*100 : (pos.sl - pos.entryPrice)/pos.entryPrice*100;
          const rr = Math.abs(rewardPct / Math.max(0.01, riskPct));
          return `<div class="ops-rr-row">
            <div class="ops-rr-item">
              <span class="ops-rr-lbl">🎯 Gain cible</span>
              <span class="ops-rr-val" style="color:var(--up);">+${rewardPct.toFixed(2)}% ($${(exp*rewardPct/100).toFixed(1)})</span>
            </div>
            <div class="ops-rr-item" style="align-items:center;text-align:center;">
              <span class="ops-rr-lbl">R:R</span>
              <span class="ops-rr-val" style="color:${rr>=2?'var(--up)':rr>=1?'var(--gold)':'var(--down)'};">1:${rr.toFixed(1)}</span>
            </div>
            <div class="ops-rr-item" style="align-items:flex-end;text-align:right;">
              <span class="ops-rr-lbl">🛑 Risque</span>
              <span class="ops-rr-val" style="color:var(--down);">−${riskPct.toFixed(2)}% (−$${(exp*riskPct/100).toFixed(1)})</span>
            </div>
          </div>`;
        }
        return '';
      })()}

      ${pos._openAgents && pos._openAgents.length > 0 ? `
      <!-- Agents reasoning (why this position was opened) -->
      <div class="ops-reasoning">
        <div class="ops-reasoning-title">
          <span>◆</span> <span>${pos._openReason || 'Consensus agents'}</span>
        </div>
        <div class="ops-reasoning-agents">
          ${pos._openAgents.slice(0,5).map(a => `<span class="ops-reasoning-agent">${a.emoji} ${a.name} ${(a.score>=0?'+':'')+a.score.toFixed(2)}</span>`).join('')}
        </div>
      </div>` : ''}

      ${tpPct >= 0 ? `
      <!-- TP/SL progress -->
      <div class="ops-tpsl-row">
        <div class="ops-tpsl-labels">
          <span>Entrée</span>
          <span style="text-align:center;color:${up?'var(--up)':'var(--down)'};">Progression ${tpPct.toFixed(0)}% vers TP</span>
          <span style="color:var(--up);">🎯 TP</span>
        </div>
        <div class="ops-tpsl-bar">
          <div class="ops-tpsl-entry-marker"></div>
          <div class="ops-tpsl-fill" style="width:${tpPct}%;background:${up?'var(--up)':'var(--down)'};"></div>
        </div>
        ${slDist ? `<div style="font-size:8px;color:var(--t3);margin-top:3px;text-align:right;">🛑 SL à ${slDist.toFixed(2)}% du prix actuel</div>`:''}
      </div>` : ''}

      <!-- Meta row -->
      <div class="ops-meta-row">
        <div class="ops-countdown${ctDown<=5?' urgent':''}">
          ${ctDown<=5?'⚡':'⏱'} ${fmtCountdown(ctDown)}
        </div>
        <div class="ops-cycle-mode">
          ${ps.userCycleSet?'🔒 Cycle manuel':'🤖 Cycle auto'} · ${fmtDur(ps.cycleMax)}
        </div>
        <button class="ops-close" onclick="closePosition('${pos.id}',false,{main:true})">✕ Fermer</button>
      </div>
    </div>`;
  }).join('');
}

// ── Fast price-only update (every tick) ─────────────────
// [23/08 · règle Rams] EN $ = ce qui resterait EN POCHE si tout fermait maintenant :
// trading + caisse + anti-négatif + valeur des positions (mise+latent)
// − frais de clôture estimés (taker) − impôt anticipé sur latent positif (taux marginal)
// − funding couru non encore prélevé sur la dette levier.
// [GO LEVIER · 18/10/2026] (ETAT n° 29) chaque position compte ce que closePosition rendrait (02 _posLatent : mise + résultat sur l'EXPOSITION, perte
// bornée à la mise) moins les frais que recordFees prendra (02 _posCloseFees : l'aller-retour sur l'exposition — la réserve anti-négatif, comptée
// ci-dessous, en paie la part qu'elle tient) ; la dette versée en argent est retranchée. Avant : résultat et frais de sortie seuls sur la mise (lus
// sur S.feeConfig.taker, une clé qui n'existe pas), dette ignorée — levier ×3 à +10 % : 72,97 $ affichés pour 78,77 $. Sans levier : quelques
// centimes de moins par position (frais d'entrée et glissement oubliés).
function _computeNetUsdParts() {
  let posVal = 0, latentPos = 0, closeFees = 0;
  (S.openPositions||[]).forEach(p => {
    const ps = S.pairStates && S.pairStates[p.pair], px = ps ? Number(ps.price) : NaN;
    const lt = _posLatent(p, px > 0 ? px : NaN);
    posVal += lt.val;
    if (lt.usd > 0) latentPos += lt.usd;
    closeFees += _posCloseFees(p, lt.pct).total;
  });
  const levDebt = ((Number(S.leverageBorrowed) || 0) > 0) ? _levCashDebt(S, null) : 0;
  let taxAnt = 0;
  // [GO FISCAL · 07/10/2026] registre légal (16) : l'impôt de l'année qui bougerait si tout fermait maintenant, par régime
  // (une perte peut en rendre) — avant : taux marginal d'un régime deviné, sur le seul latent positif
  try { taxAnt = (typeof _fiscLatentTaxUsd === 'function' && S.taxConfig && S.taxConfig.region === 'BE') ? _fiscLatentTaxUsd((typeof _walletKey === 'function') ? _walletKey() : 'sim') : 0; } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  // [S1 25/08] fundDue retiré : le circuit préexistant prélève funding+intérêts toutes
  // les 30 s directement du trading — le résidu couru est ≤30 s ≈ 0, le déduire encore
  // aurait été un double comptage. fundCum = compteur cumulé réel (informatif).
  // [GO AFFICHAGE 3 · 15/11/2026] (n° 77b) totalFunding SEUL : 02 applyLeverageBorrowFees y ajoute déjà les intérêts du levier (et leverageTotalFees) — la somme
  // des deux les comptait deux fois (taux d'emprunt à 0 aujourd'hui : 0 $ d'écart, mais faux dès qu'un taux est réglé)
  const fundCum = (S.fees&&S.fees.totalFunding)||0;
  const feesDue = (typeof _feesDueOf === 'function') ? _feesDueOf(null) : 0;   // [GO NETTOYAGE · 19/10/2026] (n° 54) frais restés dus : une dette comme une autre
  const net = Math.max(0,(S.cashAccount||0)+(S.tradingAccount||0)+(S.antiNegReserve||0)+posVal-closeFees-taxAnt-levDebt-feesDue);
  return { trading:(S.tradingAccount||0), cash:(S.cashAccount||0), antiNeg:(S.antiNegReserve||0), posVal, latentPos, closeFees, taxAnt, fundCum, levDebt, feesDue, net };
}
function _computeNetUsd() { return _computeNetUsdParts().net; }
// [GO LEVIER 56 · 27/10/2026] « Portefeuille Total » compte l'argent emprunté par le levier (règle de Rams du 27/10 : les mises du bot se calculent sur son
// argent + l'emprunt) ; l'écran le DIT : « dont X $ empruntés » sous le total, et deux tuiles dans son détail (« Dont emprunté », « À toi »). Avant : AA du
// 27/10 18:01, « Portefeuille Total 7 703,66 $ » sans un mot des 6 282,96 $ empruntés (414,23 $ étaient à Rams). « À toi » = caisse + trading + mises
// − emprunt − frais dus (02 _pnlBasis, la base du P&L) : la « réserve frais » du total (le cumul des frais déjà payés, n° 77) n'y entre pas.
// Rien ici n'est lu par la décision.
function _heroDebtParts() {
  let debt = 0, due = 0;
  try { debt = ((Number(S.leverageBorrowed) || 0) > 0) ? _levCashDebt(S, null) : 0; } catch (e) {}
  try { due = (typeof _feesDueOf === 'function') ? _feesDueOf(null) : 0; } catch (e) {}
  return { debt, due };
}
function _heroDebtNote() {
  const el = document.getElementById('heroDebtNote'); if (!el) return;
  const d = _heroDebtParts();
  if (d.debt > 0.005) { el.textContent = 'dont ' + fmt$2(d.debt) + ' empruntés (levier)'; el.style.display = ''; }
  else { el.textContent = ''; el.style.display = 'none'; }
}
// [TUILES · 23/08, maquette validée] composition dépliable des deux portefeuilles,
// style des cartes du HOME, valeurs recalculées à CHAQUE ouverture.
function _tile(ic,lb,val,sub,cls){
  const col = cls==='neg' ? '#ff4d6d' : cls==='sum' ? 'var(--up)' : cls==='cy' ? 'var(--ice)' : 'var(--t1,#dfe7ef)';
  const bord = cls==='neg' ? 'rgba(255,77,109,.22)' : cls==='sum' ? 'rgba(0,232,122,.3)' : 'rgba(255,255,255,.06)';
  return '<div style="background:#0a0f1a;border:1px solid '+bord+';border-radius:14px;padding:11px 12px;">'
   +'<div style="font-size:14px;margin-bottom:5px;">'+ic+'</div>'
   +'<div style="font-size:8.5px;color:var(--t3);text-transform:uppercase;letter-spacing:.09em;margin-bottom:4px;">'+lb+'</div>'
   +'<div style="font-size:15px;font-weight:800;color:'+col+';font-family:var(--font-mono);">'+val+'</div>'
   +(sub?'<div style="font-size:8px;color:var(--t4);margin-top:3px;">'+sub+'</div>':'')+'</div>';
}
window._toggleHeroBk = function(which){
  try{
    const gT=document.getElementById('heroBkTotal'), gU=document.getElementById('heroBkUsd');
    if(!gT||!gU) return;
    const tgt = which==='total'?gT:gU, oth = which==='total'?gU:gT;
    oth.style.display='none';
    if(tgt.style.display==='grid'){ tgt.style.display='none'; return; }
    if(which==='total'){
      tgt.innerHTML =
        _tile('\ud83d\udcc8','Compte trading',fmt$2(S.tradingAccount||0),'')
       +_tile('\ud83d\udfe1','Positions en cours',fmt$2((S.openPositions||[]).reduce((a,p)=>a+(Number(p.stakeUsdt)||0),0)),(S.openPositions||[]).length+' position(s)')
       +_tile('\ud83c\udfe6','Caisse',fmt$2(S.cashAccount||0),'')
       +_tile('\ud83c\udfdb\ufe0f','Réserve fiscale',fmt$2(S.fiscalReserveAccount||0),'')
       +_tile('\ud83e\uddfe','Provisions taxes',fmt$2(S.antiNegTaxPart||0),'')
       // [GO ALERTES 2 · 14/11/2026] (ETAT n° 77) la « réserve frais » est le cumul des frais déjà payés : affichée pour info, HORS total (02 computePortfolioTotal)
       +_tile('\ud83e\ude99','Frais payés (info)',fmt$2((S.fees&&S.fees.feeReserveAccount)||0),'cumul · déjà sortis du trading, hors total')
       +_tile('\u23f3','Funding payé (info)',fmt$2((S.fees&&S.fees.totalFunding)||0),'intérêts du levier compris · déjà sorti du trading, hors total')   // [GO AFFICHAGE 3 · 15/11/2026] (n° 77b) une fois, plus deux
       +((()=>{ const d=_heroDebtParts(); if(!(d.debt>0.005)) return '';   // [GO LEVIER 56 · 27/10/2026]
           return _tile('\u26a1','Dont emprunté',fmt$2(d.debt),'levier : compté dans le total, à rendre','neg')
                 +_tile('\ud83d\ude4b','À toi',fmt$2(_pnlBasis()),'caisse + trading + mises − emprunt'+(d.due>0.005?' − frais dus':''),'cy'); })())
       +_tile('\u03a3','Total',fmt$2(computePortfolioTotal()),'','sum');
    } else {
      const p=_computeNetUsdParts();
      tgt.innerHTML =
        _tile('\ud83d\udcc8','Compte trading',fmt$2(p.trading),'','cy')
       +_tile('\ud83c\udfe6','Caisse',fmt$2(p.cash),'','cy')
       +_tile('\ud83d\udee1\ufe0f','Anti-négatif',fmt$2(p.antiNeg),'','cy')
       +_tile('\ud83d\udfe1','Positions (mise+latent)',fmt$2(p.posVal),'latent +'+p.latentPos.toFixed(2)+'$','cy')
       +_tile('\u2702\ufe0f','Frais de clôture est.','\u2212'+fmt$2(p.closeFees),'','neg')
       +_tile('\ud83c\udfdb\ufe0f','Impôt anticipé',(p.taxAnt>=0?'\u2212':'+')+fmt$2(Math.abs(p.taxAnt)),'si tout fermait maintenant · registre fiscal',p.taxAnt>=0?'neg':'')
       +_tile('\u23f3','Funding payé (cumul)',fmt$2(p.fundCum),'intérêts du levier compris · prélevé en continu du trading','cy')
       +(p.levDebt > 0.005 ? _tile('\u26a1','Dette du levier','\u2212'+fmt$2(p.levDebt),'emprunt versé au trading ou dans une mise','neg') : '')   // [GO LEVIER · 18/10/2026]
       +(p.feesDue > 0.005 ? _tile('\u26a0\ufe0f','Frais restés dus','\u2212'+fmt$2(p.feesDue),'repris sur le trading à la prochaine fermeture','neg') : '')   // [GO NETTOYAGE · 19/10/2026] (n° 54)
       +_tile('\u03a3','En $',fmt$2(p.net),'','sum');
    }
    tgt.style.display='grid';
  }catch(e){}
};
window._tlCycle = function(){ const o=['5','24h','7j','all']; const i=o.indexOf(window._tlWin||'5'); window._tlWin=o[(i+1)%4]; try{ if(typeof renderQuickHome==='function')renderQuickHome(); }catch(e){} try{ if(typeof renderHome==='function')renderHome(); }catch(e){} };
let _homePricesFirstRender = true;
function renderHomePrices() {
  // Portfolio total — [23/08] canonique : l'engagé des positions compte (le rendu
  // rapide du HOME était le 12e site avec sa propre formule locale, désormais unifié)
  const total = (typeof _computePortfolio==='function') ? _computePortfolio() : ((S.cashAccount||0)+(S.tradingAccount||0));
  const _prevTotal = S.portfolio;
  S.portfolio = total;
  // FIX badge positions : resync à chaque rendu, peu importe qui modifie openPositions
  // (bot, fermeture manuelle, reset, chargement) → le badge ⊗ reste toujours synchrone.
  if (typeof _updateCloseAllBadge === 'function') _updateCloseAllBadge();
  // v7.1 P1: affichage = (caisse + réserve fiscale) × USD/EUR. S.portfolio reste interne = cash+trading.
  computePortfolioTotal();
  setEl('heroVal', fmt$2(computePortfolioTotal()));   // [23/08] la formule inline oubliée hier — le hero lit désormais LA fonction canonique, aux 2 sites
  try { _heroDebtNote(); } catch (e) {}   // [GO LEVIER 56 · 27/10/2026] « dont X $ empruntés »
  setEl('heroUsd', fmt$2(_computeNetUsd()));   // [23/08 · Rams] Portefeuille en $ = net liquidatif (_computeNetUsd)
  // v5 · hero beat + tone on significant change
  // FIX flash boot : au tout premier rendu, l'écart entre le portfolio sauvegardé et le
  // total recalculé n'est PAS un vrai gain/perte (juste un recalage au chargement) → on n'anime pas.
  if(_homePricesFirstRender) {
    _homePricesFirstRender = false;
    _lastHeroVal = total;
  } else if(_prevTotal && Math.abs(total - _prevTotal) > 15) {
    animateHeroValue(total);
    const d = total - _prevTotal;
    if(d > 50) playTone(660, 80, 0.04, 'sine');
    else if(d < -50) playTone(330, 90, 0.04, 'sine');
  } else if(_lastHeroVal === null) {
    _lastHeroVal = total;
  }

  // Session PnL badge
  if(!S._startPortfolio) S._startPortfolio = total;
  // ═══ v8.0 LIVRAISON 25 · P&L de la JOURNÉE (recalibrage minuit) ═══
  // Plus de calcul "depuis injection" qui donnait des % absurdes.
  // On utilise les périodes recalibrées : aujourd'hui par défaut.
  // [GO ALERTES 2 · 14/11/2026] (ETAT n° 78) le jour sur ton argent (09d1) ; base ≤ 0 → le $ sans % ; plus de repli sur total − _startPortfolio (emprunt compté)
  let pnl = 0;
  let sessionGain = 0;
  let _pnlOk = false;
  if (typeof _computePnlByPeriod === 'function') {
    const periods = _computePnlByPeriod();
    if (periods.today.hasData) {
      pnl = periods.today.pct;
      sessionGain = periods.today.usd;
      _pnlOk = true;
    }
  }
  const pb = document.getElementById('heroPnlBadge');
  if(pb) {
    const _up = (pnl === null ? sessionGain : pnl) >= 0;
    pb.textContent = !_pnlOk ? '— pas de donnée'
      : (pnl === null ? (_up ? '↑ ' : '↓ ') + '— %' : (_up ? '↑ +' : '↓ ') + Math.abs(pnl).toFixed(2) + '%') + (sessionGain !== 0 ? ' (' + fmt$2(sessionGain) + ')' : '');
    pb.className = 'pnl-badge '+(_up?'up':'down');
    pb.title = 'P&L aujourd\'hui · reset auto à minuit · voir Réglages pour Semaine/Mois';
  }

  // Cycle badge
  setEl('qCycleBadge', '#'+S.cycle);
  // Keep hero mode chip in sync
  const _heroModeChip = document.getElementById('heroModeChip');
  if(_heroModeChip) {
    const wantClass = 'mode-indicator-chip ' + (S.botAutoMode !== false ? 'auto' : 'manual');
    if(_heroModeChip.className !== wantClass) _heroModeChip.className = wantClass;
    const wantHtml = S.botAutoMode !== false ? '🤖 AUTO' : '🎛️ MAN';
    if(_heroModeChip.innerHTML !== wantHtml) _heroModeChip.innerHTML = wantHtml;
  }
  // v118 · FIX DÉSYNC en-tête / portefeuille :
  // l'en-tête (modeLabelText) n'était mis à jour QUE sur toggle explicite, jamais dans
  // la boucle de rendu. Donc tout code qui faisait S.botAutoMode=... en direct (pause,
  // bunker, restauration de state...) laissait l'en-tête figé alors que le chip, lui,
  // se resynchronisait ici. On synchronise l'en-tête AU MÊME ENDROIT que le chip,
  // depuis la même variable → les deux ne peuvent plus jamais diverger.
  const _modeLbl = document.getElementById('modeLabelText');
  const _modeBtn = document.getElementById('modeToggleBtn');
  const _wantAuto = S.botAutoMode !== false;
  if(_modeLbl) {
    const _wantLbl = _wantAuto ? 'AUTO' : 'MAN';
    if(_modeLbl.textContent !== _wantLbl) _modeLbl.textContent = _wantLbl;
  }
  if(_modeBtn) {
    const _wantBtnCls = _wantAuto ? 'auto' : 'manual';
    if(_modeBtn.className !== _wantBtnCls) _modeBtn.className = _wantBtnCls;
  }
  // Signal stats for actions header (BUY/SELL/HOLD counts)
  let _buyN=0, _sellN=0, _holdN=0;
  _livePairStates().forEach(psx => {   // [PAIRES VIVANTES · 10/10/2026]
    const prb = lmsrP(psx);
    if(prb > 0.6) _buyN++;
    else if(prb < 0.4) _sellN++;
    else _holdN++;
  });
  const stEl = document.getElementById('actionsSignalStats');
  if(stEl) stEl.textContent = `↑${_buyN} ↓${_sellN} →${_holdN}`;
  setEl('actionsLive', Object.keys(PAIRS).length+' PAIRES');

  // Live prices on action cards per pair
  Object.entries(PAIRS).forEach(([pair, cfg]) => {
    const ps  = S.pairStates[pair];
    if (!ps) return;   // [23/08 · prouvé par la carte capital à $0] paire custom sans état dans ce mode : ps.pnl24h crashait TOUTE la fonction — le header (écrit avant) survivait, la carte capital (après) restait à $0. Même classe que le crash sparkline du 16/08.
    if(!ps) return;
    const k   = pair.replace('/','_');
    // (prix HOLD mis à jour par le rendu principal via ac2_px_ ; l'ancien 'ac2_price_' n'existait pas → retiré)
    const p24 = document.getElementById('ac2_pnl24_'+k);
    if(p24) {
      p24.textContent = (ps.pnl24h>=0?'+':'')+ps.pnl24h.toFixed(2)+'%';
      p24.style.color = ps.pnl24h>=0?'var(--up)':'var(--down)';
    }
    // Cycle countdown per pair
    const timerEl = document.getElementById('ac2_timer_'+k);
    if(timerEl) {
      const ct = ps.cycleTimer || 0;
      timerEl.textContent = fmtCountdown(ct);
      timerEl.style.color = ct<=5?'var(--down)':ct<=Math.ceil((ps.cycleMax||30)*0.2)?'var(--gold)':'var(--ice)';
    }
    // VALEUR / G/P NET de la position : rendus UNIQUEMENT par le bloc principal de la carte
    // (setter unique, format stable brut/net à 2 décimales). Ce 2e setter concurrent est retiré
    // (il écrivait le même élément avec un autre format → clignotement à chaque seconde).
  });

  // Capital bar fast update — v15 · min visuel 2% + % en 2 décimales
  // [23/08 · COHÉRENCE D'INSTANT] la carte dérive du MÊME instantané que le hero :
  // engagé = Σ mises des positions de CE tick, max = trading + réserve recalculée de
  // la même base. Avant, getCapitalSummary photographiait un autre instant (multiplexeur
  // de modes) → « ENGAGÉ $0.00 avec 1 position » et « MAX » périmé sur le même écran.
  const _capEng  = (S.openPositions||[]).reduce((a,p)=>a+(Number(p.totalExposure)||Number(p.stakeUsdt)||0),0);
  const _capBase = (typeof _tradingCapitalBase==='function') ? _tradingCapitalBase() : ((S.tradingAccount||0)+_capEng-(S.leverageBorrowed||0));
  const _capMaxA = Math.max(0, _capBase*10 - (S._autoLevBorrowed||0));   // [23/08 · règle Rams] MAX = capacité levier seule (= réserve), jamais + trading
  const cap = {
    staked:     _capEng,
    maxAllowed: _capMaxA,
    usedPct:    ((S.tradingAccount||0)+_capEng)>0 ? Math.min(100, _capEng/((S.tradingAccount||0)+_capEng)*100) : 0,   // [23/08 · Rams] % = part de MON capital trading (trading+engagé), plus le % du MAX levier
    // [GO ÉCRAN · 13/11/2026] (ETAT n° 83) LIBRE = caisse + trading. Le trading est DÉJÀ débité de la mise à l'ouverture
    // (02 openPosition « S.tradingAccount − stakeUsdt ») : retrancher encore les trades en cours les comptait deux fois
    // (backup 13/11 19:22 : « $59,63 » pour 1 115,52 $ libres). La règle de Rams du 23/08 (caisse + trading − trades en cours,
    // sur un argent qui les contient) reste vraie. [GO N° 61 · 15/11/2026] 09j getCapitalSummary().free (lue par 02 applyBotSuggestion
    // et 03 suggestStake) a la même formule depuis go n° 61 (n° 87).
    free:       Math.max(0, (S.cashAccount||0)+(S.tradingAccount||0))
  };
  const capFill = document.getElementById('capBarFill');
  if(capFill) {
    const pct = Math.round(cap.usedPct * 100) / 100;  // 2 décimales
    // v15 · Min visuel 2% si > 0 pour que la barre reste visible
    const visualPct = (pct > 0 && pct < 2) ? 2 : pct;
    if (capFill._lastPct !== pct) {
      capFill._lastPct = pct;
      capFill.style.width = visualPct+'%';
      const newBg = pct>90?'var(--down)':pct>70?'var(--gold)':'var(--up)';
      if (capFill._lastBg !== newBg) {
        capFill._lastBg = newBg;
        capFill.style.background = newBg;
      }
    }
  }
  // Libellés numériques : update seulement si changement
  const _capPctStr = cap.usedPct.toFixed(2)+'%';  // v15 · 2 décimales
  const capPctEl = document.getElementById('capBarPct');
  if (capPctEl && capPctEl.textContent !== _capPctStr) capPctEl.textContent = _capPctStr;
  const _capStakedStr = fmt$2(cap.staked);   // [GO ÉCRAN · 13/11/2026] (ETAT n° 85) était en-US (« $1,055.89 ») à côté de LIBRE / MAX en fr (« $59,63 »)
  const capStakedEl = document.getElementById('capStaked');
  if (capStakedEl && capStakedEl.textContent !== _capStakedStr) capStakedEl.textContent = _capStakedStr;
  const _capMaxStr = fmt$2(cap.maxAllowed);   // [23/08 · banc d'essai] fmt$ affichait « $1,105 » (virgule US ambiguë)
  const capMaxEl = document.getElementById('capMax');
  if (capMaxEl && capMaxEl.textContent !== _capMaxStr) capMaxEl.textContent = _capMaxStr;
  const capFreeEl = document.getElementById('capFree');
  if(capFreeEl) {
    const _capFreeStr = fmt$2(cap.free);   // [23/08 · banc d'essai] 2 décimales, format fr
    if (capFreeEl.textContent !== _capFreeStr) capFreeEl.textContent = _capFreeStr;
    const newColor = cap.free < 100 ? 'var(--down)' : 'var(--up)';
    if (capFreeEl._lastColor !== newColor) {
      capFreeEl._lastColor = newColor;
      capFreeEl.style.color = newColor;
    }
  }
}

function renderHome() {
  // ── WALLET CARD ──────────────────────────────
  // v7.5 FIX · Suppression de la dérivation circulaire "trading = portfolio - cash"
  // qui faisait remonter le trading après un reset. tradingAccount est maintenant
  // une source de vérité indépendante (modifiée uniquement par transferts/trades/drift).
  const total = (S.cashAccount || 0) + (S.tradingAccount || 0);  // recalcul local pour l'affichage seulement
  const posVal = S.openPositions.reduce((s,p)=>{
    const ps = S.pairStates[p.pair];
    return s + (ps ? parseFloat(p.amount) * ps.price : 0);
  }, 0);
  const tradingPower = S.tradingAccount * S.leverage;

  // Percentages
  const cashPct  = total > 0 ? (S.cashAccount / total * 100) : 0;
  const tradPct  = total > 0 ? (S.tradingAccount / total * 100) : 0;
  const posPct   = total > 0 ? (posVal / total * 100) : 0;   // [23/08] le plafond Math.min(20,…) mentait : les positions montraient 20% max quel que soit le réel — camouflage retiré

  // Avg LMSR prob across all pairs
  const _lvH = _livePairStates();   // [PAIRES VIVANTES · 10/10/2026] avant : la somme de TOUTES les paires (retirée comprise) divisée par le nombre de paires vivantes
  const avgProb  = _lvH.reduce((s,ps)=>s+lmsrP(ps),0) / Math.max(1, _lvH.length);

  // Patch
  // v7.1 P1: hero value = portfolioTotal EUR (cash + fiscal × USD/EUR). S.portfolio reste interne.
  computePortfolioTotal();
  setEl('heroVal', fmt$2(computePortfolioTotal()));   // [23/08] la formule inline oubliée hier — le hero lit désormais LA fonction canonique, aux 2 sites
  try { _heroDebtNote(); } catch (e) {}   // [GO LEVIER 56 · 27/10/2026] « dont X $ empruntés »
  setEl('heroUsd', fmt$2(_computeNetUsd()));   // [23/08 · Rams] Portefeuille en $ = net liquidatif (_computeNetUsd)
  // v8.0 LIVRAISON 26 · Affichage P&L par période — COHÉRENT avec P&L NET et P&L SESSION
  // On utilise periods.today qui est calibré à minuit, basé sur S.portfolio (équivaut au P&L SESSION du dashboard)
  // [GO ALERTES 2 · 14/11/2026] (ETAT n° 78) le jour sur ton argent (09d1) ; base ≤ 0 → le $ sans % ; plus de repli sur S.portfolio − _startPortfolio (la mesure
  // qui compte l'argent emprunté comme le tien)
  let pnlForDisplay = 0;
  let gainForDisplay = 0;
  let periodLabel = '';
  let _pnlOk = false;
  if (typeof _computePnlByPeriod === 'function') {
    const periods = _computePnlByPeriod();
    if (periods.today.hasData) {
      pnlForDisplay = periods.today.pct;
      gainForDisplay = periods.today.usd;
      periodLabel = ' aujourd\'hui';
      _pnlOk = true;
    }
  }
  const pb = document.getElementById('heroPnlBadge');
  if(pb) {
    const gainStr = gainForDisplay !== 0
      ? ` (${gainForDisplay>=0?'+':''}${fmt$2(gainForDisplay)})`
      : '';
    const _up = (pnlForDisplay === null ? gainForDisplay : pnlForDisplay) >= 0;
    pb.textContent = !_pnlOk ? '— pas de donnée'
      : (pnlForDisplay === null ? (_up ? '↑ ' : '↓ ') + '— %' : (_up ? '↑ +' : '↓ ') + Math.abs(pnlForDisplay).toFixed(2) + '%') + gainStr;
    pb.className = 'pnl-badge '+(_up?'up':'down');
    pb.title = 'P&L' + periodLabel + ' · ce % inclut les positions ouvertes (latentes). P&L NET en bas montre les trades clos uniquement.';
  }
  // Global cycle counter (kept for chain log)
  setEl('qCycleBadge', '#'+S.cycle);

  // Accounts · v7.2: fmt$2 (2 décimales) pour précision centime sur les balances
  setEl('cashVal',  fmt$2(S.cashAccount));
  setEl('cashPct',  cashPct.toFixed(1)+'%');
  setEl('tradVal',  fmt$2(S.tradingAccount));
  setEl('tradPct',  tradPct.toFixed(1)+'%');
  try { if (typeof _syncSplitDisp === 'function') _syncSplitDisp(); } catch(e){}

  // v7.2 Phase 15 · Témoin santé trading vs dettes fiscales
  try {
    const _health = computeTradingHealth();
    // v7.2 Phase 16a · Déverrouillage margin-call si remonté ≥ warn
    try { clearMarginCallLockIfRecovered(_health); } catch(e) {}
    const _healthEl = document.getElementById('tradHealthSub');
    if(_healthEl) {
      if(_health.state === 'healthy') {
        // Si aucune dette → on cache complètement l'indicateur (pas polluant)
        if(_health.totalDue < 0.01) {
          _healthEl.innerHTML = '';
        } else {
          _healthEl.innerHTML = `<span class="lev-status-dot stable-green"></span><span class="lev-status-text stable-green">${_health.label}</span>`;
        }
      } else if(_health.state === 'warn') {
        _healthEl.innerHTML = `<span class="lev-status-dot blink-orange"></span><span class="lev-status-text blink-orange">${_health.label}</span>`;
      } else if(_health.state === 'critical') {
        _healthEl.innerHTML = `<span class="lev-status-dot blink-red"></span><span class="lev-status-text blink-red">${_health.label}</span>`;
      } else if(_health.state === 'breached') {
        _healthEl.innerHTML = `<span class="lev-status-dot stable-red"></span><span class="lev-status-text stable-red">⚠ ${_health.label}</span>`;
        // v7.2 Phase 16a · Déclenchement margin-call AUTOMATIQUE
        // Une seule fois par situation (flag _marginCallFired), clôture + transfert vers fisc
        try { triggerMarginCall(_health); } catch(e) { console.warn('margin-call:', e); }
      }
    }
  } catch(e) { /* fail-safe */ }

  // Leverage reserve display (v6.6: show leverage-adjusted capacity)
  syncLeverageReserve();
  const levBorrow  = S.leverageBorrowed || 0;
  const curLev     = Math.max(1, S.leverage || 1);
  // v7.2 Phase 6 fix: afficher S.leverageReserve calculé par syncLeverageReserve
  // (formule spec: trading × maxMult × index). L'ancien calcul local ignorait Phase 6.
  setEl('levReserveVal', fmt$2(S.leverageReserve || 0));
  // v7.2 Phase 14a/b · Couleur valeur + témoin lumineux selon index
  // - index = 0 → valeur GRIS PLAT + texte "LEVIER DÉSACTIVÉ" stable gris
  // - index = 1 → valeur ORANGE + dot vert stable + texte "LEVIER ACTIF ×1" vert
  // - index ≥ 2 → valeur ORANGE (décroissante quand emprunts) + dot bleu clignotant + texte "LEVIER ACTIF ×N" bleu clignotant
  const idxNow = Math.max(0, S.leverage || 0);
  // Sync le stepper d'affichage (au cas où state restauré depuis snapshot)
  const _levDispEl = document.getElementById('leverageDisp');
  if(_levDispEl && _levDispEl.textContent !== '×'+idxNow) _levDispEl.textContent = '×'+idxNow;
  const levValEl = document.getElementById('levReserveVal');
  if(levValEl) {
    if(idxNow === 0) {
      levValEl.style.color = 'var(--t3)';  // gris plat
    } else {
      levValEl.style.color = '#ff9500';  // orange
    }
  }
  const levSubEl = document.getElementById('levBorrowedSub');
  if(levSubEl) {
    if(idxNow === 0) {
      levSubEl.innerHTML = `<span class="lev-status-dot stable-gray"></span><span class="lev-status-text stable-gray">LEVIER DÉSACTIVÉ</span>`;
    } else if(idxNow === 1) {
      const engaged = levBorrow > 0 ? ' · Engagé ' + fmt$2(levBorrow) : '';
      levSubEl.innerHTML = `<span class="lev-status-dot stable-green"></span><span class="lev-status-text stable-green">LEVIER ACTIF ×1</span><span style="color:var(--t3);font-size:8px;">${engaged}</span>`;
    } else {
      const engaged = levBorrow > 0 ? ' · Engagé ' + fmt$2(levBorrow) : '';
      levSubEl.innerHTML = `<span class="lev-status-dot blink-blue"></span><span class="lev-status-text blink-blue">LEVIER ACTIF ×${idxNow}</span><span style="color:var(--t3);font-size:8px;">${engaged}</span>`;
    }
  }

  // v7.2 PHASE 11 · Wallet 2ème ligne · Réserve fiscale + Fonds propres exonérés
  setEl('fiscalResVal', fmt$2(S.fiscalReserveAccount || 0));
  const _fiscalCount = (S.fiscalReserveLog || []).length;
  setEl('fiscalResSub', (typeof _fiscResSub === 'function') ? _fiscResSub() : (_fiscalCount + (_fiscalCount > 1 ? ' dépôts' : ' dépôt')));   // [GO FISCAL · 07/10/2026] impôt dû de l'année (16)
  // [GO FISCAL · 07/10/2026] carte « Régime fiscal » : le régime EN COURS suit le bouton AUTO / MAN (09k ne la peignait qu'au boot)
  try {
    if (typeof _fiscHomeCard === 'function' && S.taxConfig && S.taxConfig.region === 'BE') {
      const _hc = _fiscHomeCard(), _rv = document.getElementById('fiscalRegimeVal');
      if (_rv) { if (_rv.textContent !== _hc.val) _rv.textContent = _hc.val; _rv.style.color = _hc.col; }
      setEl('fiscalRegimeSub', _hc.sub);
    }
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  setEl('ownFundsVal', fmtEUR(typeof window.ownFundsEUR === 'function' ? window.ownFundsEUR() : (S.ownFundsInjected || 0) * (S.usdEurRate || 0.92)));  // v8 · € réel injecté (figé)
  const _ownCount = (S.ownFundsLog || []).length;
  setEl('ownFundsSub', _ownCount === 0 ? 'Capital initial'
                   : _ownCount + (_ownCount > 1 ? ' injections' : ' injection'));

  // Cash account lock indicator
  const cashEl = document.getElementById('cashVal');
  if(cashEl) cashEl.style.color = 'var(--ice)';  // blue = locked/safe

  // Capital bar handled in renderHomePrices (fast path)

  // v7.12 · Allocation bar Caisse/Trading/Positions (restaurée + Capital Engagé en plus)
  // STABILITÉ · ne met à jour que si valeur arrondie a changé (évite tremblement à chaque tick)
  const cb = document.getElementById('wAllocCash');
  const tb = document.getElementById('wAllocTrade');
  const pb2= document.getElementById('wAllocPos');
  // Arrondi à l'entier pour stabilité visuelle
  const cashW = Math.max(2, Math.round(cashPct - posPct));
  const tradW = Math.max(2, Math.round(tradPct));
  const posW  = Math.max(1, Math.round(posPct));
  if(cb && cb._lastW !== cashW) { cb._lastW = cashW; cb.style.width = cashW+'%'; }
  if(tb && tb._lastW !== tradW) { tb._lastW = tradW; tb.style.width = tradW+'%'; }
  if(pb2 && pb2._lastW !== posW) { pb2._lastW = posW; pb2.style.width = posW+'%'; }

  // Stats row
  // v8.0 LIVRAISON 27 FIX · win rate par défaut 0% (pas 62% inventé)
  const wr = S.totalTrades>0?Math.round(S.winTrades/S.totalTrades*100):0;
  setEl('qWin',      wr+'%');
  setEl('qCycleBadge', '#'+S.cycle);

  // Trades
  const allTrades = Object.values(S.pairStates).reduce((s,ps)=>s+ps.totalTrades,0);
  setEl('tradeCountMobile', allTrades+' TRADES');
  setEl('cycleTrades', allTrades);
  setEl('qActivePairs', Object.keys(PAIRS).length + (S.activePairProposal ? '+1' : ''));

  // Trade list — auto-trades + position closes, tri par heure décroissant
  // ── Trades list : toutes paires, triées par heure décroissante ──
  // Fusionner tous les trades + ajouter un timestamp numérique pour tri correct
  const allT = Object.entries(S.pairStates)
    .flatMap(([pair, ps]) => ps.trades.map(t => ({ ...t, pair })))
    .sort((a, b) => {
      // Tri par timestamp numérique si disponible, sinon par time string
      const ta = a.ts || 0;
      const tb = b.ts || 0;
      if(ta !== tb) return tb - ta;   // plus récent en premier
      if(a.time === b.time) return (b.type==='position'?1:0)-(a.type==='position'?1:0);
      return a.time < b.time ? 1 : -1;
    })
    ;
  // [23/08 · Rams] fenêtre au choix : 5 derniers (défaut) / 24h / 7j / Tout (plafonné
  // à 100 lignes pour le DOM — au-delà, l'onglet Trades complet reste la référence)
  const _w = window._tlWin || '5';
  const _now = Date.now();
  const allTShown = _w==='5' ? allT.slice(0,5)
    : _w==='24h' ? allT.filter(t=>(t.ts||0)>_now-86400000).slice(0,100)
    : _w==='7j'  ? allT.filter(t=>(t.ts||0)>_now-7*86400000).slice(0,100)
    : allT.slice(0,100);
  try { const _b=document.getElementById('tlWinBtn'); if(_b){ const lab={'5':'5 derniers','24h':'24h','7j':'7 jours','all':'tout'}[_w]; if(_b.textContent!==lab)_b.textContent=lab; } } catch(e){}

  const tl = document.getElementById('mobileTradeList');
  if (tl) try { tl.innerHTML = allTShown.map(t => {
    const isClose = t.type === 'position' || t.type === 'urgence' || t.type === 'tendance';   // [GO TENDANCE RÉELLE · 12/11/2026] fermeture de la voix   // [GO ARGENT · 13/10/2026] fermeture d'urgence (06) : ligne à part, affichée comme une clôture   // [GO ARGENT · 13/10/2026] fermeture d'urgence (06) : ligne à part, affichée comme une clôture
    const isOpen  = t.type === 'open';
    const isPos   = isClose || isOpen;
    const cfg     = PAIRS[t.pair];
    if(!cfg) return '';
    const isBuy   = t.side === 'buy';
    const iconBg  = isBuy ? 'rgba(0,232,122,.12)' : 'rgba(255,61,107,.12)';
    const icon    = isClose ? (isBuy?'📈':'📉') : isOpen ? (isBuy?'🔼':'🔽') : (isBuy?'↑':'↓');
    const label   = isClose ? (isBuy?'LONG ✓':'SHORT ✓')
                  : isOpen  ? (isBuy?'LONG →':'SHORT →')
                  : (isBuy  ? 'BUY':'SELL');
    const pillCls = isBuy ? 'pill-up' : 'pill-down';
    const priceStr= pxTxt(t.pair, parseFloat(t.price));   // [GO CSS FINITIONS · 14/11/2026] (n° 86) 02 pxTxt
    const entryStr= isClose && t.entryPrice
      ? pxTxt(t.pair, parseFloat(t.entryPrice))
      : null;

    const badgeHtml = isClose ? ' <span style="font-size:8px;background:rgba(167,139,250,.15);color:var(--pur);padding:1px 4px;border-radius:4px;">' + (t.type === 'urgence' ? 'URGENCE' : t.type === 'tendance' ? 'TENDANCE' : 'CLOSE') + '</span>'
                    : isOpen  ? ' <span style="font-size:8px;background:rgba(56,212,245,.12);color:var(--ice);padding:1px 4px;border-radius:4px;">OPEN</span>'
                    : '';

    const pnlColor = (t.pnl||0) >= 0 ? 'var(--up)' : 'var(--down)';
    const usdtLine = t.stakeUsdt
      ? `<div style="font-size:9px;color:var(--t3);margin-top:2px;">
           <span style="color:var(--t2);">$${Number(t.stakeUsdt).toFixed(4)}</span>
           ${t.pnlUsdt!=null&&t.pnlUsdt!==0 ? (t.pnlUsdt>=0
             ? ' · <span style="color:var(--up)">+$'+Math.abs(t.pnlUsdt).toFixed(2)+'</span>'
             : ' · <span style="color:var(--down)">−$'+Math.abs(t.pnlUsdt).toFixed(2)+'</span>') : ''}
           ${badgeHtml}
           ${t.fee!=null&&t.fee>0 ? ' · <span style="color:var(--down)">fee:−$'+t.fee.toFixed(3)+'</span>' : ''}
         </div>`
      : '';
    const entryLine = entryStr
      ? `<div style="font-size:8px;color:var(--t3);margin-top:1px;">entrée: ${entryStr} → sortie: ${priceStr}</div>`
      : '';
    const timeLine = isClose
      ? `<div style="font-size:8px;color:var(--t3);margin-top:1px;">ouvert: ${fmtDT(t.entryTs)} · fermé: ${fmtDT(t.ts)}</div>`
      : isOpen
      ? `<div style="font-size:8px;color:var(--t3);margin-top:1px;">ouvert: ${fmtDT(t.ts)}</div>`
      : '';

    const pnlVal  = t.pnl != null ? t.pnl : 0;
    const pnlShow = isOpen ? '' : `<div class="trade-pnl" style="color:${pnlColor}">${pnlVal>=0?'+':''}${pnlVal.toFixed(2)}%</div>`;

    return `
  <div class="trade-item${isClose?' trade-item-pos':''}">
    <div class="trade-icon-wrap ${t.side}" style="background:${iconBg}">${icon}</div>
    <div class="trade-info">
      <div class="trade-pair">${t.pair} · <span class="pill ${pillCls}">${label}</span></div>
      <div class="trade-detail">${t.amount||'—'} ${cfg.sym}${!entryStr?' · @'+priceStr:''}</div>
      ${entryLine}
      ${timeLine}
      ${usdtLine}
    </div>
    <div style="text-align:right;">
      ${pnlShow}
      <div class="trade-time">${t.time||''}</div>
    </div>
  </div>`;
  }).join('') || '<div style="color:var(--t3);font-size:11px;padding:12px 0;text-align:center;">Aucun trade pour l\'instant…</div>'; } catch(_eTL){ _qhErr('liste Derniers Trades', _eTL); }

  // Portfolio drift removed from renderHome — handled in simTick only

  // v8.0 LIVRAISON 26 FIX · Drawdown ne peut JAMAIS être positif (par définition)
  // Le drawdown = perte depuis le peak. Si portfolio = peak ou supérieur, dd = 0.
  const peak = S.pnlHistory.length > 0
    ? Math.max(...S.pnlHistory, S.portfolio)
    : S.portfolio;
  let dd = peak > 0 ? ((S.portfolio - peak) / peak * 100) : 0;
  if (dd > 0) dd = 0; // garantie : drawdown ≤ 0
  setEl('qDD', dd.toFixed(1)+'%');
  const ddEl = document.getElementById('qDD');
  if(ddEl) ddEl.style.color = dd >= -0.5 ? 'var(--up)' : 'var(--down)';

  // v8.0 LIVRAISON 26 FIX · Sharpe stabilisé — minimum 15 valeurs pour fiabilité
  const sharpe = (() => {
    if(S.pnlHistory.length < 15) return null;
    const returns = S.pnlHistory.slice(-30).map((v,i,a)=> i>0 ? (v-a[i-1])/a[i-1]*100 : 0).slice(1);
    if (returns.length < 10) return null;
    const avg = returns.reduce((s,v)=>s+v,0) / returns.length;
    const std = Math.sqrt(returns.reduce((s,v)=>s+(v-avg)**2,0) / returns.length) || 0.001;
    return std > 0.001 ? avg / std : 0;
  })();
  const sharpeEl = document.getElementById('qSharpe');
  if(sharpeEl && sharpe !== null) {
    sharpeEl.textContent = sharpe.toFixed(2);
    sharpeEl.style.color = sharpe>0.5?'var(--up)':sharpe>0?'var(--gold)':'var(--down)';
  }

  // ── Stats row 2 : frais, efficacité, P&L net, réserve ──
  const f       = S.fees || {};
  let taxLive = 0;
  try { taxLive = calcTaxProvision(); } catch(_eTx){ _qhErr('calcTaxProvision', _eTx); }
  const netPnl  = (f.totalPnlGross||0) - (f.totalGross||0) - taxLive;
  // v8.0 LIVRAISON 27 FIX · Efficacité visible même quand P&L global négatif
  // Formule : % du P&L brut retenu après frais. Si P&L brut négatif, on affiche
  // le ratio frais/pertes comme indicateur de coût.
  let eff = null;
  if (f.totalGross > 0) {
    if (f.totalPnlGross > 0) {
      // P&L positif : % conservé après frais
      eff = (100 - (f.totalGross + taxLive) / f.totalPnlGross * 100).toFixed(1);
    } else if (Math.abs(f.totalPnlGross) >= 1) {
      // P&L négatif : frais en % des pertes — SEULEMENT si les pertes sont ≥1$
      // ([23/08] le fallback ||0.01 produisait des -1 076 943% sur des micro-pertes)
      eff = (-(f.totalGross / Math.abs(f.totalPnlGross)) * 100).toFixed(1);
    }
  }

  const feesEl  = document.getElementById('qFeesTotal');
  const effEl   = document.getElementById('qEfficiency');
  const netEl   = document.getElementById('qPnlNet');
  const resEl   = document.getElementById('qReserve');

  if(feesEl) {
    feesEl.textContent = '-$'+(f.totalGross||0).toFixed(2);
    feesEl.style.color = 'var(--down)';
  }
  if(effEl) {
    effEl.textContent = eff !== null ? eff+'%' : '—';
    // v8.0 LIVRAISON 27 FIX · couleur cohérente avec l'état
    const effVal = parseFloat(eff);
    if (f.totalPnlGross > 0) {
      // Mode positif : % retenu (plus c'est haut, mieux c'est)
      effEl.style.color = effVal >= 95 ? 'var(--up)' : effVal >= 85 ? 'var(--gold)' : 'var(--down)';
    } else {
      // Mode négatif : % de frais sur pertes (toujours mauvais, rouge)
      effEl.style.color = 'var(--down)';
    }
  }
  if(netEl) {
    // v8.0 LIVRAISON 27 · P&L NET = gains réalisés MOINS toutes les frais
    // Différent de P&L SESSION qui inclut les positions ouvertes (latentes)
    netEl.textContent = (netPnl>=0?'+':'')+netPnl.toFixed(2)+'$';
    netEl.style.color = netPnl >= 0 ? 'var(--up)' : 'var(--down)';
    netEl.title = 'P&L NET = trades fermés - frais - taxes. Différent du P&L SESSION qui inclut les positions ouvertes.';
  }
  if(resEl) {
    resEl.textContent = '$'+Number(f.feeReserveAccount||0).toFixed(2);
  }

  // ── Stats row 3 : best agent, avg cycle, generations, composite signal ──
  const analAgents = S.agents.filter(a=>!a.isBot&&!a.isMeta);
  const best = analAgents.length ? [...analAgents].sort((a,b)=>b.fitness-a.fitness)[0] : null;
  const _lvQ = _livePairStates();   // [PAIRES VIVANTES · 10/10/2026] même défaut que avgProb
  const avgCycleMs = _lvQ.reduce((s,ps)=>s+ps.cycleMax,0)/Math.max(1, _lvQ.length);
  // Live LMSR consensus across all pairs
  const pairKeys = Object.keys(PAIRS);
  const avgLmsr  = pairKeys.reduce((s,p) => { try { return s + lmsrP(S.pairStates[p]||{}); } catch(_eL){ _qhErr('lmsrP('+p+')', _eL); return s + 0.5; } }, 0) / Math.max(1, pairKeys.length);
  const avgComp  = (avgLmsr - 0.5) * 2;  // -1 to +1

  setEl('qBestAgent', best ? best.emoji+' '+best.name.split(' ')[0]+' '+Math.floor(best.fitness)+'T$' : '—');
  const bestEl = document.getElementById('qBestAgent');
  if(bestEl) bestEl.style.color = best ? (best.fitness>500?'var(--up)':'var(--gold)') : 'var(--t3)';

  setEl('qAvgCycle', fmtDur(Math.round(avgCycleMs)));
  setEl('qGenCount', S._genCount || 0);

  // Session duration + daily P&L
  const sessSec  = Math.floor((Date.now() - (S._sessionStart||Date.now())) / 1000);
  const sessStr  = sessSec < 60 ? sessSec+'s'
    : sessSec < 3600 ? Math.floor(sessSec/60)+'m '+( sessSec%60)+'s'
    : Math.floor(sessSec/3600)+'h '+ Math.floor((sessSec%3600)/60)+'m';
  setEl('qSession', sessStr);
  // v8.0 LIVRAISON 26 FIX · P&L SESSION utilise la période journalière recalibrée
  // Plus de chiffre absurde -$488 776 dû à un _startPortfolio corrompu
  let sessGain = 0;
  if (typeof _computePnlByPeriod === 'function') {
    const _periods = _computePnlByPeriod();
    if (_periods.today.hasData) {
      sessGain = _periods.today.usd;
    } else {
      // Fallback propre : si pas de période, on affiche 0
      sessGain = 0;
    }
  }
  const spEl = document.getElementById('qSessionPnl');
  if(spEl) {
    spEl.textContent = (sessGain>=0?'+$':'−$')+Math.abs(sessGain).toFixed(2);
    spEl.style.color = sessGain>=0?'var(--up)':'var(--down)';
  }

  // Session info — leverage utilization (v6.8: sync with levBorrowedSub block above)
  // NOTE: levBorrowedSub already set above (lines ~49-56) — only update if borrowed
  // FIX PAR MODE · cacher l'alerte levier PAR DEFAUT a chaque rendu. Sans ca,
  // quand un mode a emprunte (alerte "EMPRUNT BLOQUE" creee/affichee) puis qu'on
  // passe a un mode SANS emprunt, le bloc ci-dessous ne s'execute pas (il est
  // garde par leverageBorrowed > 0) donc l'alerte restait affichee a tort.
  try {
    var _p9AlertReset = document.getElementById('p9LevAlert');
    if (_p9AlertReset) _p9AlertReset.style.display = 'none';
  } catch(e) {}
  if(S.leverageBorrowed > 0) {
    const levUtil = S.leverageReserve > 0
      ? Math.round(S.leverageBorrowed / (S.leverageReserve + S.leverageBorrowed) * 100)
      : 0;
    const levEl3 = document.getElementById('levBorrowedSub');
    if(levEl3) {
      levEl3.textContent = `Emprunté: ${fmt$(S.leverageBorrowed)} (${levUtil}%)`;
      levEl3.style.color = levUtil > 70 ? 'var(--down)' : levUtil > 40 ? 'var(--gold)' : 'var(--down)';
    }

    // ═══ v7.12 · Q1:D · Alerte visible si capacité levier > 90% ═══
    // Calcul de la capacité absolue (base × mult, pas base × mult × index)
    const _p9Base = (S._autoLevBase && S._autoLevBase > 0) ? S._autoLevBase : (S.tradingAccount || 0);
    const _p9MaxCap = _p9Base * (S.leverageMaxMult || 10);
    const _p9UsagePct = _p9MaxCap > 0 ? ((S.leverageBorrowed || 0) / _p9MaxCap) * 100 : 0;

    let _p9Alert = document.getElementById('p9LevAlert');
    if (!_p9Alert && levEl3 && levEl3.parentNode) {
      _p9Alert = document.createElement('div');
      _p9Alert.id = 'p9LevAlert';
      _p9Alert.style.cssText = 'display:none;margin-top:4px;padding:4px 8px;background:rgba(255,61,107,.15);border:1px solid rgba(255,61,107,.5);border-radius:6px;font-size:9px;font-weight:700;color:var(--down);letter-spacing:.04em;font-family:var(--font-mono);text-align:center;animation:nexusSavePulse 1.5s ease-out infinite;';
      levEl3.parentNode.appendChild(_p9Alert);
    }
    if (_p9Alert) {
      if (_p9UsagePct >= 95) {
        _p9Alert.style.display = 'block';
        _p9Alert.innerHTML = '🛑 ' + _p9UsagePct.toFixed(0) + '% · EMPRUNT BLOQUÉ';
        _p9Alert.style.background = 'rgba(255,61,107,.25)';
        _p9Alert.style.borderColor = 'var(--down)';
      } else if (_p9UsagePct >= 90) {
        _p9Alert.style.display = 'block';
        _p9Alert.innerHTML = '⚠ ' + _p9UsagePct.toFixed(0) + '% · proche du max';
        _p9Alert.style.background = 'rgba(245,166,35,.18)';
        _p9Alert.style.borderColor = 'rgba(245,166,35,.6)';
        _p9Alert.style.color = '#f5a623';
      } else {
        _p9Alert.style.display = 'none';
      }
    }
  }

  const sigEl2 = document.getElementById('qBotSignal');
  if(sigEl2) {
    const strength = Math.abs(avgComp);
    if(avgComp > 0.2)       { sigEl2.textContent='↑ LONG'; sigEl2.style.color='var(--up)'; }
    else if(avgComp < -0.2) { sigEl2.textContent='↓ SHORT'; sigEl2.style.color='var(--down)'; }
    else                    { sigEl2.textContent='→ NEUTRE'; sigEl2.style.color='var(--gold)'; }
  }

  renderFiscalMini();
  renderOpenPnlBanner();
  try { if(typeof updateTrustScore === 'function') updateTrustScore(); } catch(e) {}
  try { if(typeof renderJournal === 'function') renderJournal(); } catch(e) {}
  try { if(typeof renderTwinLive === 'function') renderTwinLive(); } catch(e) {}
  try { if(typeof btcImpactTick==='function') btcImpactTick(); } catch(e) {}
  if(_cwOpen) try { _updateCompactWidget(); } catch(e) {}
  try { if(typeof checkGraceMoment==='function') checkGraceMoment(false); } catch(e) {}
  // v118 FIX · checkBunker() retiré de la boucle de rendu (causait déclenchement parasite à chaque frame)
  // Le bunker tourne uniquement via son timer dédié (toutes les 120s) + _bkInitCapRef() au démarrage
  // v23 · Vérifier alertes P&L (silencieux)
  try { if(typeof checkPnlAlerts === 'function') checkPnlAlerts(); } catch(e) {}
  // v69 · Alertes prix temps réel — [GO ALERTES · 15/10/2026] vérifiées au battement (08), plus ici : renderHome ne tourne que l'accueil affiché, écran allumé
  try { if(typeof checkBadges === 'function') checkBadges(); } catch(e) {}
}

var _agSpkResize = true;   // [PAGE AGENTS STABLE · 26/09/2026] relire la largeur des sparklines après un redimensionnement
try { window.addEventListener('resize', function () { _agSpkResize = true; }); } catch(e) {}
/* ── stable agent card IDs so we never rebuild the whole list ── */
// [PAGE AGENTS STABLE · 26/09/2026] Rams : « la page agents n'est pas stable visuellement ». Cause principale : renderAgents (08, toutes les 5 s)
// reconstruisait la liste si list.children.length !== S.agents.length — or la liste contient AUSSI les titres de groupe : la
// condition était TOUJOURS vraie → toutes les 5 s, 31 cartes détruites et recréées : barres de fitness reparties de 0 % (transition),
// bandeaux mémoire masqués puis réaffichés (la page raccourcissait → le défilement sautait), filtre de rôle perdu. Désormais la
// liste n'est reconstruite que si sa COMPOSITION change (agents, rôles, flotte : une évolution, ≤ 1/h) ; et même alors, les
// cartes naissent à leur état final (largeur de barre, bandeau visible, filtre réappliqué, défilement restauré).
var _agCardsSig = '';
function _agCardsSignature() {
  return (S.agents || []).map(a => a.id + ':' + (a.role || 'fundamental') + ':' + ((S.botFleet && S.botFleet[a.id]) ? 'f' : '')).join('|');
}
function buildAgentCards() {
  const list = document.getElementById('mobileAgentList');
  if(!list) return;
  // Init fitness history if not present
  S.agents.forEach(a => { if(!a.fitnessHistory) a.fitnessHistory = [a.fitness]; });
  const _sig = _agCardsSignature();
  if (_sig === _agCardsSig && list.querySelector('.agent-card')) return;   // [PAGE AGENTS STABLE · 26/09/2026] même composition : patchAgentCards met à jour en place
  _agCardsSig = _sig;
  const _scrolls = [];   // [PAGE AGENTS STABLE · 26/09/2026] défilement de la page (et de tout conteneur défilé) à restaurer après reconstruction
  for (let el = list.parentElement; el; el = el.parentElement) { if (el.scrollTop > 0) _scrolls.push([el, el.scrollTop]); }

  const roleColor = { fundamental:'var(--ice)', technical:'var(--up)', sentiment:'var(--pur)',
                      context:'var(--gold)', execution:'var(--down)', meta:'var(--pur)', hybrid:'var(--up)',
                      scout:'var(--ice)', council:'var(--gold)' };
  const roleLabel = { fundamental:'FONDAMENTAL', technical:'TECHNIQUE', sentiment:'SENTIMENT',
                      context:'CONTEXTE', execution:'BOT EXÉ.', meta:'META·IA', hybrid:'HYBRIDE',
                      scout:'ÉCLAIREUR', council:'CONSEIL' };

  // [GO CSS · écran 2 · 14/11/2026] groupes par priorité : les bots (les maîtres) d'abord, puis les familles d'analystes.
  // Les éclaireurs (scout) et le conseil (council) n'avaient AUCUN groupe : 11 agents sur 31 sans carte (sonde du 13/11 : 20 cartes).
  // L'ordre reste FIXE (pas de tri par T$ : les cartes sauteraient — PAGE AGENTS STABLE, 26/09). Chaque rôle de _SEAT_DEF (02) a son groupe.
  const groups = [
    { key:'execution',   label:'⚡ Bots · les maîtres', sub:'ils mènent la danse' },
    { key:'meta',        label:'🧬 Méta-évolueur' },
    { key:'council',     label:'🏛 Conseil', sub:'stratégies' },
    { key:'scout',       label:'🔭 Éclaireurs', sub:'signaux rares' },
    { key:'fundamental', label:'📊 Fondamental' },
    { key:'technical',   label:'📈 Technique' },
    { key:'context',     label:'🌍 Contexte' },
    { key:'sentiment',   label:'💬 Sentiment' },
    { key:'hybrid',      label:'🔀 Hybrides' },
  ];

  let html = '';
  groups.forEach(g => {
    const groupAgents = S.agents.filter(a => (a.role||'fundamental') === g.key);
    if(!groupAgents.length) return;
    html += `<div class="ag-grp-h" data-grp="${g.key}"><span>${g.label}</span><em>${groupAgents.length}${g.sub ? ' · ' + g.sub : ''}</em></div>`;
    groupAgents.forEach((a,i) => {
      const rCol  = roleColor[a.role||'fundamental'] || 'var(--t3)';
      const rLbl  = roleLabel[a.role||'fundamental'] || a.role?.toUpperCase();
      const botBadge = a.isBot
        ? `<span style="font-size:6px;background:rgba(255,61,107,.15);color:var(--down);border:1px solid rgba(255,61,107,.3);padding:1px 4px;border-radius:4px;margin-left:3px;">BOT</span>`
        : a.isMeta
        ? `<span style="font-size:6px;background:rgba(157,78,221,.2);color:var(--pur);border:1px solid rgba(157,78,221,.3);padding:1px 4px;border-radius:4px;margin-left:3px;">META</span>`
        : '';
      // [PAGE AGENTS STABLE · 26/09/2026] badges d'erreurs / de série : emplacements FIXES, remplis et montrés par patchAgentCards (ils n'étaient
      // évalués qu'à la construction — donc justes seulement parce que la liste était reconstruite toutes les 5 s)
      const errBadge = `<span id="aebdg_${a.id}" style="display:none;flex-shrink:0;font-size:6px;background:rgba(255,61,107,.12);color:var(--down);padding:1px 4px;border-radius:4px;margin-left:3px;"></span>`;
      const streakBadge = `<span id="asbdg_${a.id}" style="display:none;flex-shrink:0;font-size:6px;background:rgba(0,232,122,.1);color:var(--up);padding:1px 4px;border-radius:4px;margin-left:3px;"></span>`;
      const fitPct0 = Math.min(100, ((a.fitness || 0) / 1500) * 100);   // [PAGE AGENTS STABLE · 26/09/2026] la barre naît à sa largeur (plus de départ à 0 %)

      html += `
  <div class="agent-card" id="agcard_${a.id}" data-agent-role="${a.role||'fundamental'}">
    <div class="agent-avatar" style="background:rgba(255,255,255,.04)" id="av_${a.id}">${a.emoji}</div>
    <div class="agent-info">
      <div class="agent-name-row">
        <div style="display:flex;align-items:center;gap:2px;flex-wrap:nowrap;min-width:0;overflow:hidden;">
          <span class="agent-name" id="an_${a.id}" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;">${a.name}</span>
          ${botBadge}${errBadge}${streakBadge}
        </div>
        <div class="pill pill-up" id="as_${a.id}">+0.000</div>
      </div>
      <div style="font-size:7px;color:${rCol};letter-spacing:.06em;font-weight:600;margin-bottom:1px;">${rLbl}</div>
      <div class="agent-type-row" id="at_${a.id}">${a.type} · ${a.source}</div>
      <div class="agent-fitness-wrap">
        <div class="agent-fitness-label">
          <span>T$: <strong class="fit-val" id="af_${a.id}" style="color:var(--gold)">0</strong></span>
          <span>${(S.botFleet && S.botFleet[a.id]) ? 'Contribs' : 'Conf'}: <span id="aconf_${a.id}">0</span>${(S.botFleet && S.botFleet[a.id]) ? '' : '%'}</span>
          <span id="aerr_${a.id}" style="color:var(--t3);font-size:8px;"></span>
        </div>
        <div class="agent-fitness-bar">
          <div class="agent-fitness-fill" id="afb_${a.id}" style="width:${fitPct0}%;background:${a.color};transition:width .4s;"></div>
        </div>
      </div>
      <canvas id="aspk_${a.id}" style="width:100%;height:22px;margin-top:3px;display:block;border-radius:3px;"></canvas>
      <div class="agent-meta-row">
        <span class="pill pill-up" id="am_${a.id}">—</span>
        <span class="pill pill-ice" id="alrn_${a.id}">0 apprent.</span>
        <span id="awratio_${a.id}" style="font-size:8px;color:var(--t3);">—</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:8px;color:var(--t3);margin-top:3px;white-space:nowrap;">
        <span>Série: <span id="arwd_${a.id}" style="color:var(--gold)">0</span></span>
        <span id="amem_${a.id}" style="color:var(--t3);font-size:7px;"></span>
      </div>
      <div id="amstrip_${a.id}" class="memory-strip" onclick="showMemoryOverlay('${a.id}')">
        <div class="memory-strip-label">
          <span>💭 DERNIÈRE MÉMOIRE</span>
          <span id="amem_cnt_${a.id}" style="color:var(--ice)">0 ep.</span>
        </div>
        <div class="memory-metaphor" id="amem_text_${a.id}">pas encore de souvenir</div>
        <div class="memory-meta">
          <span><span id="amem_pnl_${a.id}">—</span></span>
          <span id="amem_pair_${a.id}" style="color:var(--t3)">—</span>
          <span style="color:var(--t3)">Tap pour voir tout</span>
        </div>
      </div>
      <div class="ag-tap">appuyer pour tout voir ›</div>
    </div>
  </div>`;
    });
  });
  list.innerHTML = html;
  // [PAGE AGENTS STABLE · 26/09/2026] le filtre de rôle choisi survit à la reconstruction (03 _agentFilter) ; le défilement est restauré
  try {
    if (typeof _agentFilter !== 'undefined' && _agentFilter && _agentFilter !== 'all')
      list.querySelectorAll('[data-agent-role]').forEach(c => { if ((c.dataset.agentRole || 'fundamental') !== _agentFilter) c.style.display = 'none'; });
    if (typeof _agentFilter !== 'undefined' && _agentFilter && _agentFilter !== 'all')   // [GO CSS · écran 2] les titres de groupe suivent le filtre
      list.querySelectorAll('.ag-grp-h').forEach(h => { if (h.dataset.grp !== _agentFilter) h.style.display = 'none'; });
  } catch(e) {}
  try { if (typeof _agReopenCards === 'function') _agReopenCards(); } catch(e) {}   // [GO CSS · écran 2] les cartes ouvertes au doigt le restent
  _scrolls.forEach(p => { try { p[0].scrollTop = p[1]; } catch(e) {} });
}

function patchAgentCards() {
  // Record fitness history every call (throttled to avoid too many points)
  // v6.9: record fitness every tick for real-time Pearson (capped at 100 pts)
  // [VÉRITÉ DONNÉES · 09/08/2026] l'ancienne ligne poussait fitness + (Math.random()-0.5)*0.5
  // « to avoid flat line » : les vagues des cartes agents étaient du BRUIT fabriqué (fitness
  // stable → min/max = bruit pur normalisé sur toute la hauteur → ondulations et couleur
  // rouge/vert aléatoires à chaque rendu), et ce bruit était ÉCRIT dans a.fitnessHistory,
  // donnée d'agent sauvegardée. Même famille que BUG-002 : maquillage interdit. On pousse la
  // fitness VRAIE ; une fitness stable trace une ligne plate, et c'est la vérité.
  // [PAGE AGENTS STABLE · 26/09/2026] un point seulement quand une fitness a CHANGÉ — pour tous les agents ensemble (séries alignées pour la
  // corrélation 08) : l'ancien point par seconde faisait glisser toutes les courbes en continu (60 s d'histoire, la même valeur
  // répétée) sans rien apprendre. 03 learnFromOutcome ajoute aussi un point tous les 3 jugements : pas de doublon (même valeur).
  if (S.agents.some(a => { const h = a.fitnessHistory; return !h || !h.length || h[h.length - 1] !== Math.round(a.fitness); })) {
    S.agents.forEach(a => {
      if(!a.fitnessHistory) a.fitnessHistory = [Math.round(a.fitness)];
      a.fitnessHistory.push(Math.round(a.fitness));
      if(a.fitnessHistory.length > 60) a.fitnessHistory.shift();
    });
  }

  S.agents.forEach(a => {
    const sc = a.score;
    const scStr = (sc>=0?'+':'')+sc.toFixed(3);
    const scCls = sc>.1?'pill-up':sc<-.1?'pill-down':'pill-gold';
    const fitPct = Math.min(100,(a.fitness/1500)*100);
    const events = a.learningEvents || 0;
    const stk = a.streak || 0;   // reward (totalReward) mort : jamais incrémenté -> affiche la série (streak), vivante

    const elScore = document.getElementById('as_'+a.id);
    const elMeta  = document.getElementById('am_'+a.id);
    const elFit   = document.getElementById('af_'+a.id);
    const elConf  = document.getElementById('aconf_'+a.id);
    const elBar   = document.getElementById('afb_'+a.id);
    const elName  = document.getElementById('an_'+a.id);
    const elType  = document.getElementById('at_'+a.id);
    const elAv    = document.getElementById('av_'+a.id);
    const elLrn   = document.getElementById('alrn_'+a.id);
    const elRwd   = document.getElementById('arwd_'+a.id);
    const elRatio = document.getElementById('awratio_'+a.id);
    if(!elScore) return;

    elScore.textContent = scStr;
    elScore.className = 'pill '+scCls;
    if(elMeta)  { elMeta.textContent = 'Score: '+scStr; elMeta.className = 'pill '+scCls; }
    if(elFit)   elFit.textContent  = Math.floor(a.fitness);
    if(elConf)  elConf.textContent = (a.conf*100).toFixed(0);
    // [OPTION A · 09/08/2026, choix Rams] cartes des bots de la flotte : SCORE +0.000 et
    // Conf 99% étaient des métriques MORTES (jamais alimentées). Branchées sur le réel de
    // S.botFleet : score = apport net en $ (pnlContrib), Contribs = compteur d'interventions.
    // Gestion Risque n'a pas d'entrée flotte → garde l'affichage agent (son instrumentation
    // viendra avec l'audit métier des bots).
    const fb = S.botFleet && S.botFleet[a.id];
    if (fb) {
      const usd = Number(fb.pnlContrib) || 0;
      const usdStr = (usd >= 0 ? '+$' : '-$') + Math.abs(usd).toFixed(2);
      const usdCls = usd > 0.005 ? 'pill-up' : usd < -0.005 ? 'pill-down' : 'pill-gold';
      elScore.textContent = usdStr;
      elScore.className = 'pill ' + usdCls;
      if(elMeta) { elMeta.textContent = 'Apport: ' + usdStr; elMeta.className = 'pill ' + usdCls; }
      if(elConf) elConf.textContent = String(fb.contributions || 0);
    }
    if(elBar)   elBar.style.width  = fitPct+'%';
    if(elName)  elName.textContent = a.name;
    if(elType)  elType.textContent = a.type+' · '+a.source;
    if(elAv)    elAv.textContent   = a.emoji;
    // [PAGE AGENTS STABLE · 26/09/2026] badges à place fixe : montrés / cachés, jamais recréés
    const _eB = document.getElementById('aebdg_'+a.id), _sB = document.getElementById('asbdg_'+a.id);
    if(_eB) { const _e = a.errors || 0; if(_e > 3) { _eB.textContent = '⚠ ' + _e + ' err.'; _eB.style.display = ''; } else _eB.style.display = 'none'; }
    if(_sB) { const _k = a.streak || 0; if(_k >= 3) { _sB.textContent = '🔥 ' + _k; _sB.style.display = ''; } else _sB.style.display = 'none'; }

    if(elLrn) {
      elLrn.textContent = events+' apprent.';
      elLrn.className = 'pill '+(events>20?'pill-up':events>5?'pill-ice':'pill-gold');
    }
    if(elRwd) {
      elRwd.textContent = (stk>=0?'🔥 ':'❄ ')+Math.abs(stk);
      elRwd.style.color = stk>=0?'var(--up)':'var(--down)';
    }
    if(elRatio && events>0) {
      // [09/08/2026] streak 0 affichait « ✓ Série gagnante » : un neutre n'est ni gagnant ni perdant
      elRatio.textContent = stk>0 ? '✓ Série gagnante' : stk<0 ? '✗ Série perdante' : '· Série neutre';
      elRatio.style.color = stk>0 ? 'var(--up)' : stk<0 ? 'var(--down)' : 'var(--t3)';
    }

    // ── amem legacy element — show memory count ──
    const elMemLegacy = document.getElementById('amem_'+a.id);
    if(elMemLegacy && a.memory && a.memory.length > 0) {
      const wonMem  = a.memory.filter(e => e.won).length;
      elMemLegacy.textContent = `💭 ${a.memory.length} mém. · ${wonMem}✓`;
      elMemLegacy.style.color = wonMem > a.memory.length/2 ? 'var(--up)' : 'var(--down)';
    }
    const elMstrip   = document.getElementById('amstrip_'+a.id);
    const elMemText  = document.getElementById('amem_text_'+a.id);
    const elMemPnl   = document.getElementById('amem_pnl_'+a.id);
    const elMemPair  = document.getElementById('amem_pair_'+a.id);
    const elMemCnt   = document.getElementById('amem_cnt_'+a.id);
    if(elMstrip && a.memory && a.memory.length > 0) {
      elMstrip.style.display = '';
      const last = a.memory[a.memory.length - 1];
      if(elMemText) elMemText.textContent = last.metaphor
        ? '"' + String(last.metaphor).replace(/\+-/g, '−').slice(0, 90) + (last.metaphor.length > 90 ? '…' : '') + '"'
        : '—';
      if(elMemPnl) {
        // [GO CSS FINITIONS · 14/11/2026] (n° 91, relecture) le résultat du trade à SA couleur ; le vote juste / faux de l'agent à côté (avant : coloré par won)
        elMemPnl.textContent = (last.won ? '✓ ' : '✗ ') + (last.pnl >= 0 ? '+' : '−') + String(Math.abs(Number(last.pnl) || 0)).replace('.', ',') + ' %';
        elMemPnl.style.color = last.pnl >= 0 ? 'var(--up)' : 'var(--down)';
      }
      if(elMemPair) elMemPair.textContent = last.pair || '—';
      if(elMemCnt)  elMemCnt.textContent  = a.memory.length + ' ep.';
    }
    // [MÉMOIRE DES BOTS · 26/09/2026] bots / méta sans épisodes : la vraie mémoire (jugements, interventions, apport) à la place du bandeau vide
    if(elMstrip && (a.isBot || a.isMeta) && !(a.memory && a.memory.length > 0) && typeof _botMemorySummary === 'function') {
      const bm = _botMemorySummary(a);
      if(bm && bm.n > 0) {
        elMstrip.style.display = '';
        const lab = elMstrip.querySelector('.memory-strip-label span');
        if(lab) lab.textContent = '🧮 MÉMOIRE RÉELLE';
        if(elMemCnt)  elMemCnt.textContent  = bm.n + ' jug.';
        if(elMemText) elMemText.textContent = bm.fav + ' jugements favorables sur ' + bm.n + ' (' + bm.pct + ' %) · fenêtre ' + bm.window + ' · bilan pondéré ' + (bm.weighted >= 0 ? '+' : '') + bm.weighted;
        if(elMemPnl) {
          elMemPnl.textContent = bm.interventions === null ? 'hors flotte' : (bm.interventions + ' intervention' + (bm.interventions > 1 ? 's' : '') + (bm.contrib ? ' · apport ' + (bm.contrib > 0 ? '+' : '−') + '$' + Math.abs(bm.contrib).toFixed(2) : ''));
          elMemPnl.style.color = bm.pct >= 50 ? 'var(--up)' : 'var(--down)';
        }
        if(elMemPair) elMemPair.textContent = 'fitness glissante';
        if(elMemLegacy) { elMemLegacy.textContent = '🧮 ' + bm.n + ' jug. · ' + bm.fav + '✓'; elMemLegacy.style.color = bm.pct >= 50 ? 'var(--up)' : 'var(--down)'; }
      } else if(bm && a.isMeta) {
        // [MÉRITE DE L'ÉVOLUEUR · 26/09/2026] l'Évolueur est jugé sur ses évolutions : le nouveau génome vote-t-il mieux que l'ancien ?
        const _em = S.evoMerit || null, _nt = S.evoTrials ? Object.keys(S.evoTrials).length : 0;
        const lab = elMstrip.querySelector('.memory-strip-label span');
        if(lab) lab.textContent = '🧬 MÉMOIRE RÉELLE';
        if(elMemCnt)  elMemCnt.textContent  = '0 jug.';
        if(elMemText) elMemText.textContent = 'aucune évolution jugée encore — chaque évolution est jugée sur 30 événements : le nouveau génome contre l\'ancien, votés en même temps';
        if(elMemPnl)  { elMemPnl.textContent = _nt + ' essai' + (_nt > 1 ? 's' : '') + ' en cours' + (_em && _em.inconclusive ? ' · ' + _em.inconclusive + ' non concluant' + (_em.inconclusive > 1 ? 's' : '') : ''); elMemPnl.style.color = 'var(--t3)'; }
        if(elMemPair) elMemPair.textContent = 'fitness neutre';
        if(elMemLegacy) { elMemLegacy.textContent = '🧬 0 jug.'; elMemLegacy.style.color = 'var(--t3)'; }
      } else if(bm && a.isBot) {
        // [MÉRITE DES BOTS · 26/09/2026] pas encore d'acte vérifié : on le dit (un bot n'est plus jugé sur le résultat du système)
        const _mr = (S.botMerit && S.botMerit[a.id]) || null;
        const lab = elMstrip.querySelector('.memory-strip-label span');
        if(lab) lab.textContent = '🧮 MÉMOIRE RÉELLE';
        if(elMemCnt)  elMemCnt.textContent  = '0 jug.';
        if(elMemText) elMemText.textContent = 'aucun acte jugé encore — jugé sur ses propres actes : résultat réel de ses trades, affirmations dès que le marché tranche (±1 ATR), TWAP, taille';
        const _oc = (S._botPredictions || []).filter(q => q && q.bot === a.id).length, _ot = (S.openPositions || []).filter(p => p && p._bot === a.id).length;   // [SURVEILLANCE PERMANENTE · 27/09/2026]
        if(elMemPnl)  { elMemPnl.textContent = (_oc || _ot) ? ((_oc ? _oc + ' affirmation' + (_oc > 1 ? 's' : '') + ' en cours' : '') + (_oc && _ot ? ' · ' : '') + (_ot ? _ot + ' trade' + (_ot > 1 ? 's' : '') + ' ouvert' + (_ot > 1 ? 's' : '') : '')) : (_mr && _mr.inconclusive ? (_mr.inconclusive + ' non concluant' + (_mr.inconclusive > 1 ? 's' : '')) : 'en attente'); elMemPnl.style.color = 'var(--t3)'; }
        if(elMemPair) elMemPair.textContent = 'fitness neutre';
        if(elMemLegacy) { elMemLegacy.textContent = '🧮 0 jug.'; elMemLegacy.style.color = 'var(--t3)'; }
      }
    }

  });

  // [PAGE AGENTS STABLE · 26/09/2026] sparklines : APRÈS toutes les écritures (une seule mise en page au lieu d'une par carte), et redessinées
  // seulement si la série ou la largeur a changé — l'ancien code réallouait les 31 canevas à chaque seconde.
  const _spk = [];
  S.agents.forEach(a => {
    const cv = document.getElementById('aspk_'+a.id);
    if(!(cv && a.fitnessHistory && a.fitnessHistory.length > 1)) return;
    const _ds = a.fitnessHistory.join(',');
    if(cv._dsig === _ds && !_agSpkResize) return;
    const ow = cv.offsetWidth || 0, pw = (cv.parentElement && cv.parentElement.offsetWidth) || 0;   // lectures seulement
    if(!(ow || pw)) return;   // carte masquée (filtre, onglet) : dessinée quand elle redevient visible
    _spk.push({ a, cv, ds: _ds, ow, pw });
  });
  _agSpkResize = false;
  _spk.forEach(({ a, cv, ds, ow, pw }) => {
    // Draw fitness sparkline — retina-aware bezier
    {
      const dpr = window.devicePixelRatio || 1;
      const cW  = ow || pw;
      const cH  = 22;
      const _bw = Math.round(cW * dpr), _bh = Math.round(cH * dpr);
      if(cv.width !== _bw)  cv.width  = _bw;
      if(cv.height !== _bh) cv.height = _bh;
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);   // (ctx.scale se cumulerait : le canevas n'est plus réalloué à chaque dessin)
      cv._dsig = ds;
      const W = cW, H = cH;
      const data = a.fitnessHistory;
      const mn = Math.min(...data), mx = Math.max(...data);
      // [VÉRITÉ DONNÉES · 09/08/2026] amplitude plancher 1 T$ : sans elle, une variation
      // réelle mais infime (0.1 T$) serait étirée sur toute la hauteur — même illusion
      // que le bruit supprimé. Les vrais mouvements (>1 T$) restent pleinement visibles.
      const rng = Math.max(mx - mn, 1);
      ctx.clearRect(0, 0, W, H);
      const pts = data.map((v,i) => ({ x:(i/(data.length-1))*W, y:H-((v-mn)/rng)*(H-4)-2 }));
      const up  = data[data.length-1] >= data[0];
      const col = up ? '#00e87a' : '#ff3d6b';
      // Gradient fill
      const grad = ctx.createLinearGradient(0,0,0,H);
      grad.addColorStop(0, up?'rgba(0,232,122,.18)':'rgba(255,61,107,.18)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath(); ctx.moveTo(0, H);
      ctx.lineTo(pts[0].x, pts[0].y);
      for(let i=1;i<pts.length;i++){
        const cx=(pts[i-1].x+pts[i].x)/2;
        ctx.bezierCurveTo(cx,pts[i-1].y,cx,pts[i].y,pts[i].x,pts[i].y);
      }
      ctx.lineTo(W,H); ctx.closePath(); ctx.fillStyle=grad; ctx.fill();
      // Line
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for(let i=1;i<pts.length;i++){
        const cx=(pts[i-1].x+pts[i].x)/2;
        ctx.bezierCurveTo(cx,pts[i-1].y,cx,pts[i].y,pts[i].x,pts[i].y);
      }
      ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
      // Last point dot
      const last = pts[pts.length-1];
      ctx.beginPath(); ctx.arc(last.x, last.y, 2, 0, Math.PI*2);
      ctx.fillStyle = col; ctx.fill();
    }
  });

  // [09/08/2026] « ACTIFS » comptait les agents à |score|>0.01 : en marché calme les
  // scores oscillent autour de zéro → « 1 ACTIFS » alors que les 30 agents du pool
  // évaluent/votent/apprennent à chaque cycle. Libellé mensonger corrigé : ACTIFS =
  // agents participants (non mutés) ; le signal marqué devient un complément 🔥.
  const _muted = new Set(S.mutedAgents || []);
  const activeAgentCount = S.agents.filter(a => !_muted.has(a.id)).length;
  const strongSignalCount = S.agents.filter(a => !_muted.has(a.id) && Math.abs(a.score||0) > 0.01).length;
  const acEl = document.getElementById('agentCountMobile');
  if(acEl) {
    acEl.textContent = activeAgentCount + ' ACTIFS' + (strongSignalCount > 0 ? ' · ' + strongSignalCount + ' 🔥' : '');
    acEl.className = 'pill ' + (activeAgentCount >= S.agents.length ? 'pill-up' : activeAgentCount >= S.agents.length/2 ? 'pill-gold' : 'pill-down');
  }

  // ── Global Memory Stats Bar (Feature #1) ─────────────────
  if(tick % 4 === 0) {
    const poolEl  = document.getElementById('memPoolCount');
    const wonEl   = document.getElementById('memPoolWon');
    const dreamEl = document.getElementById('memDreamCount');
    const rcEl    = document.getElementById('memRecallBadge');
    if(poolEl)  poolEl.textContent  = S.globalMemoryPool.length;
    if(wonEl)   wonEl.textContent   = S.globalMemoryPool.filter(e => e.episode && e.episode.won).length;
    if(dreamEl) dreamEl.textContent = S.dreams.length;
    if(rcEl) {
      if(S.dreamActive) {
        rcEl.textContent = '💤 DREAM EN COURS…';
        rcEl.style.color = 'var(--pur)';
      } else {
        const totalMem = S.agents.reduce((s,a) => s + (a.memory ? a.memory.length : 0), 0);
        rcEl.textContent = totalMem > 0 ? `✓ ${totalMem} épisodes chargés` : 'EN ATTENTE';
        rcEl.style.color = totalMem > 0 ? 'var(--ice)' : 'var(--t3)';
      }
    }
  }
}

function renderAgentsEvo() {
  const ev = document.getElementById('mobileEvoList');
  if(!ev) return;

  // ── Active Dream Progress Banner ──────────────────────────
  let dreamBanner = document.getElementById('dreamActiveBanner');
  if(S.dreamActive && S.currentDream) {
    if(!dreamBanner) {
      dreamBanner = document.createElement('div');
      dreamBanner.id = 'dreamActiveBanner';
      ev.parentNode.insertBefore(dreamBanner, ev);
    }
    const sc = S.currentDream.scenarios;
    const doneIdx = sc.filter(s => s.outcome).length;
    const _dbHtml = `
      <div class="dream-card">
        <div class="dream-card-header">
          <div class="dream-card-title">
            <span class="dream-active-pulse">&#x1F4A4;</span>
            Dream Cycle #${S.currentDream.id} &middot; En cours
          </div>
          <div class="dream-card-badge">${doneIdx}/${sc.length} sc&eacute;narios</div>
        </div>
        <div class="dream-scenario-list">
          ${sc.map((s,i) => `
            <div class="dream-scenario ${i===doneIdx?'active-dream':''}">
              <div class="dream-scenario-icon">${s.icon}</div>
              <div class="dream-scenario-body">
                <div class="dream-scenario-name">${s.name}</div>
                <div class="dream-scenario-sub">${s.sub}</div>
              </div>
              <div class="dream-scenario-vote" style="color:${i<doneIdx?(s.outcome&&s.outcome.survived?'var(--up)':'var(--down)'):'var(--t3)'}">
                ${i<doneIdx?(s.outcome&&s.outcome.survived?'&#x2713; OK':'&#x26A0; Critique'):'&hellip;'}
              </div>
            </div>`).join('')}
        </div>
        <div class="dream-progress"><div class="dream-progress-fill" style="width:${S.dreamProgress}%"></div></div>
        <div class="dream-status">
          <span>Stress-test &middot; agents recalib.</span>
          <span style="color:var(--pur)">${S.dreamProgress}%</span>
        </div>
      </div>`;
    if(dreamBanner._html !== _dbHtml) { dreamBanner._html = _dbHtml; dreamBanner.innerHTML = _dbHtml; }   // [PAGE AGENTS STABLE · 26/09/2026]
  } else if(dreamBanner) {
    dreamBanner.remove();
  }

  // ── Full evo log ─────────────────────────────────────────
  const allLogs = S.evoLog.slice().reverse();
  if(allLogs.length === 0 && !S.dreamActive) {
    if(!document.getElementById('evoEmpty'))
      ev.innerHTML = '<div id="evoEmpty" style="color:var(--t3);font-size:11px;padding:12px 0;">Premier cycle d\'&eacute;volution en cours&hellip;</div>';
    return;
  }
  // [PAGE AGENTS STABLE · 26/09/2026] l'ancienne condition (allLogs.length, jusqu'à 50, contre les 25 affichés) reconstruisait le journal à CHAQUE
  // rendu dès 26 entrées ; une comparaison de nombre seule ne verrait plus rien une fois le journal plein : signature des 25 affichées.
  const _evoSig = allLogs.slice(0,25).map(e => (e.type||'') + '|' + (e.time||'') + '|' + (e.title||e.desc||'')).join('§');
  if(ev.dataset.evoSig !== _evoSig) {
    ev.dataset.evoSig = _evoSig;
    document.getElementById('evoEmpty')?.remove();
    ev.innerHTML = '';
    allLogs.slice(0,25).forEach(e => {
      const div = document.createElement('div');
      if(e.type === 'dream') {
        const dd = e.dreamId != null ? S.dreams.find(d => d.id === e.dreamId) : null;
        div.className = 'dream-evo-item';
        div.innerHTML = `<div class="dream-card" style="margin:8px 16px 0;">
          <div class="dream-card-header">
            <div class="dream-card-title">&#x1F4A4; Dream #${dd?dd.id:'?'} &middot; Termin&eacute;</div>
            <div class="dream-card-badge">${e.time}</div>
          </div>
          <div style="font-size:9.5px;color:var(--t2);line-height:1.45;margin-bottom:6px;font-style:italic;">"${dd?dd.insight:e.desc}"</div>
          ${dd?`<div class="dream-scenario-list">${dd.scenarios.slice(0,3).map(s=>`
            <div class="dream-scenario">
              <div class="dream-scenario-icon">${s.icon}</div>
              <div class="dream-scenario-body">
                <div class="dream-scenario-name">${s.name}</div>
                <div class="dream-scenario-sub">${s.calibration?'&#x26A1; '+s.calibration.type:'&#x2713; Stable'}</div>
              </div>
              <div class="dream-scenario-vote" style="color:${s.outcome&&s.outcome.survived?'var(--up)':'var(--down)'}">
                ${s.outcome&&s.outcome.survived?'&#x2713;':'&#x26A0;'} ${s.outcome?(s.outcome.priceDelta*100>0?'+':'')+Math.round(s.outcome.priceDelta*100)+'%':''}
              </div>
            </div>`).join('')}</div>`:''}
        </div>`;
      } else if(e.type === 'pair') {
        div.className = 'evo-item';
        div.innerHTML = `
          <div class="evo-icon" style="background:rgba(245,200,66,.12);font-size:16px;">&#x1F310;</div>
          <div class="evo-content">
            <div class="evo-title">${e.title}</div>
            <div class="evo-sub">${e.desc}</div>
            <div class="evo-time">${e.time}</div>
          </div>`;
      } else {
        div.className = 'evo-item';
        div.innerHTML = `
          <div class="evo-icon" style="background:${e.type==='new'?'rgba(0,232,122,.1)':'rgba(255,61,107,.1)'}">
            ${e.type==='new'?'&#x1F9EC;':'&#x26B0;'}
          </div>
          <div class="evo-content">
            <div class="evo-title">${e.title}</div>
            <div class="evo-sub">${e.desc}</div>
            <div class="evo-time">${e.time}</div>
          </div>`;
      }
      ev.appendChild(div);
    });
  }
}
// ============================================================
// AGENT PAGE TABS
// ============================================================
function switchAgentTab(tab, el) {
  ['agents','learn','evo'].forEach(t => {
    const panel = document.getElementById('agentPanel-'+t);
    const btn   = document.getElementById('tab-'+t);
    if(panel) panel.style.display = t===tab ? '' : 'none';
    if(btn)   btn.classList.toggle('active', t===tab);
  });
  if(tab === 'learn') renderLearningHistory();
  if(tab === 'evo')   { renderAgentsEvo(); if(S.dreamActive) setTimeout(renderAgentsEvo, 800); }
}

