// [DÉGEL DES VOIX · 02/10/2026] VERSION 20261002a · applySnap relit _degelMigrated (et le manifeste le liste)
// [MARCHÉ RÉPARÉ · 30/09/2026] VERSION 20260930a · loadState relit les T$ du marché des sièges (snapshot d'avant : T$ = fitness au premier pari) ; applySnap relit mktLog et mktStats (et le manifeste les nomme)
// [ÉVOLUTION APPRISE · 28/09/2026] VERSION 20260928c · loadState relit evoRule (observations et règle apprise de l'évolution)
// [MARCHÉ LMSR À PART · 28/09/2026] VERSION 20260928b · loadState relit lmsrWallet (à défaut : la fitness relue, comme avant) et lmsrSpent (0 pour un snapshot d'avant) ; résidu des sauvegardes d'avant : un siège sans preuve que le marché avait débité repart de la fitness neutre (350), une fois, journalisé
// [SEUIL APPRIS · 27/09/2026] VERSION 20260927h · applySnap relit dcThreshold (trades virtuels jugés, en attente, seuil d'ouverture courant)
// [DÉCISION COMMUNE · 27/09/2026] VERSION 20260927g · applySnap relit dcVoices (bilan du composite, voix de la décision commune)
// [ÉVOLUTION SEULE · 26/09/2026] VERSION 20260926o · _lastAutoRevigorTs n'est plus relu (revigoration automatique retirée)
// [REDÉMARRAGE · 26/09/2026] VERSION 20260926n · applySnap relit les délais de l'évolution, de la revigoration et du rêve (horodatage inconnu ou du futur : le délai part du chargement) ; _abstMigrated
// [MÉRITE DE L'ÉVOLUEUR · 26/09/2026] VERSION 20260926k · applySnap relit evoTrials, evoMerit, _metaMeritMigrated
// [MÉRITE DES BOTS · 26/09/2026] VERSION 20260926j · applySnap relit botMerit, _botPredictions, _botMeritMigrated
// [FENÊTRE APPRENANTE · 26/09/2026] VERSION 20260926f · applySnap relit fitWindowRule et 240 jugements par agent, puis rejoue la fenêtre après la fusion des agents
// [CONTEXTE 1 H / 4 H · 26/09/2026] VERSION 20260926e · applySnap appelle _seatLabelsSync (07) après la fusion des agents : étiquettes vraies dès la restauration, y compris un import manuel
// [COMPTEURS RÉGLAGES · 24/09/2026] VERSION 20260924a · applySnap relit _realJudgments
// [STOP APPRIS · 23/09/2026] VERSION 20260923b · applySnap relit stopRules et recalcule au boot
// [GAIN APPRIS · 23/09/2026] VERSION 20260923a · applySnap relit gainRules et recalcule au boot
// [MÉMOIRE DE LA BLACKLIST · 22/09/2026] VERSION 20260922c · applySnap relit _lossStreaks
// [PLAFONDS APPRIS · 22/09/2026] VERSION 20260922b · applySnap relit capRules et recalcule les plafonds sur la mémoire
// [MÉMOIRE DES CHEMINS · 22/09/2026] VERSION 20260922a · applySnap relit horizonRules et recalcule les règles sur la mémoire
// [JOURNAL DES ÉVÉNEMENTS · 20/09/2026] VERSION 20260920b · applySnap relit eventLog / eventStats et réinstalle le relais
// [ATTRIBUTION PAR SOURCE · 17/09/2026] VERSION 20260917f · applySnap relit attribution
// [GÉNOME DE PAIRE · 17/09/2026] VERSION 20260917e · applySnap relit pairGenome / pairGenomeHistory / _pairGenomeDay
// [P&L AFFICHAGE · 17/09/2026] VERSION 20260917c · recalage du portfolio au boot = cash + trading + mises engagées (_computePortfolio), plus de P&L de session fantôme
// [FITNESS GLISSANTE · 16/09/2026] VERSION 20260916c · applySnap relit _judgments / _probationUntil / _bornCycle des agents
// [GÉNOME · 16/09/2026] VERSION 20260916b · applySnap relit genome + genomeHistory (manifest)
// [1c-LITE · 15/09/2026] VERSION 20260915b · _auraRotatePurge : les 6 historiques rotatifs gardent le plus récent (cutEnd), plus le plus vieux (cut)
// [SONDE RÉSEAU · 15/09/2026] VERSION 20260915a · applySnap relit perfLog.net
// [1b-a · 14/09/2026] VERSION 20260914a · GBP/USDT (retirée de Binance le 29/12/2023) désactivée en EV/RE à chaque chargement (_evRetireDelisted)
// [GEL BOOT · 11/09/2026] VERSION 20260911b · loadState relit perfLog.loaf
// [GEL BOOT · 11/09/2026] VERSION 20260911a · applySnap relit perfLog (+ manifeste) · db.close() sur toute connexion openDB() de ce fichier (saveState toutes les 25 s ouvrait une connexion IDB neuve jamais fermée : ~144/h)
// [FIX GEL · 06/09/2026] VERSION 20260906l — saveState : GuardianCore.autoBackup.run(false) au lieu de run(true) (backup complet IDB force toutes les 2 min -> intervalle Guardian)
// [SKILL BORNÉ · 06/09/2026] VERSION 20260906i — applySnap : _saneSkill sur agentPairSkill + discipleTaskSkill (corrompu > 2000 → 0 ; halving ≤ 500)
// [P0b · 08/09/2026] VERSION 20260908b · newsApiKey RETIRÉE de _LIGHT_KEYS, de la restauration et de _APPLYSNAP_MANIFEST (clé hors snapshot/backup ; 10e7 -> aura_news_key)
// [P7b · 06/09/2026] VERSION 20260906h — newsApiKey ajoutée à _APPLYSNAP_MANIFEST (sonde Guardian « jamais relue » : la restauration l.~425 existait, le manifeste manquait)
// [P7 · 06/09/2026] VERSION 20260906g — restauration : + newsApiKey (clé CoinStats, 10e7), ajoutée à _LIGHT_KEYS
// [MIGRATION FRAIS REELS · one-shot 28/07/2026] feeConfig etant persiste (_LIGHT_KEYS), la nouvelle valeur par defaut de 02 serait ecrasee au boot : cette migration releve makerRate/takerRate au plancher Binance 0,10 % dans le state sauvegarde (ne baisse jamais un taux deja superieur)
// [ASSAINISSEMENT DETTE ORPHELINE · one-shot 27/07/2026] efface le residu d emprunt non adosse a une position (62 $ issus du calcul de capacite defaillant, corrige depuis) — drapeau persistant, ne s execute qu une fois · [PERFORMANCE 26/07/2026] purge de rotation toutes les 2 min (bougies 60/tf, trades 40/paire, historiques bornes, texte narratif tronque au-dela des 5 derniers souvenirs) + sauvegarde 10s -> 25s : etat 1.38 Mo -> ~0.8 Mo, charge de sauvegarde divisee par ~4 · [DEFAUT EV v2 · AUTO-PROUVANT · 06/07/2026] bloc AUTONOME (agit des que l etat est pret, independant du chemin de boot) qui active les paires EV si la liste est vide ET signe chargement+action dans le chainLog (visible dans chaque depot) — remplace la v1 logee dans loadState · paperRealActivePairs vide depuis l origine (la 1re garde du moteur EV rejetait tout) : au boot, liste vide => toutes les paires activees (miroir du Reel) — EV peut enfin trader · [ASSAINISSEMENT ONE-SHOT] comptes remis au REEL (injections + vrais P&L journalises) : purge de l argent du drift (+51 fantomes AA et EV), compensation du trou de migration RE (+10.76), cumuls recales sur les vrais gains · fiscal/caisse/intelligence intacts · 05/07/2026
// [FIX SEPARATION] recalage session/jour PAR WALLET a chaque boot + purge one-shot des bases et cumuls pollues par le legacy (~5000) · 02/07/2026
// [SEPARATION COMPLETE 3 MODES · 02/07/2026] restaurations flat openPositions/pnl24h/pnlHistory/pnlPeriod retirees (walletStore les porte par mode)
// [ETAPE 5 · SEPARATION 3 MODES] restauration dreamJournal flat retiree (walletStore le porte par mode) · 01/07/2026
// [ETAPE 4 · SEPARATION 3 MODES] restaurations pairStates + fees flat retirees (walletStore les porte par mode) · 01/07/2026
// [ETAPE 2 · SEPARATION 3 MODES] restaurations argent obsoletes retirees + reset unique (chronos+P&L) · 01/07/2026
// [ETAPE 1 · SEPARATION 3 MODES] walletStore additif dormant · 01/07/2026
// ════════════════════════════════════════════════════════════════════════
// ▓▓▓ AURA8 — 09b2-save-load.js · VERSION 128 · 10/06/2026 ▓▓▓
// ════════════════════════════════════════════════════════════════════════
// saveState + loadState + hooks de fermeture — TOUTE la persistance ici.
//
// v121 — Refonte complète (put clé explicite, loadState robuste).
// v122 — Verrou _stateReady + garde-fou anti-régression.
// v123 — Hooks de fermeture synchrones (pagehide/freeze/beforeunload/visibility).
// v123.1 — Fix IDB muet (détection runtime du keyPath du store).
//
// ★★ v125 (07/06/2026) — ANTI-SATURATION localStorage par LISTE-BLANCHE
//   PROBLÈME : nexus_state_v2 pesait ~1.82 Mo en localStorage (limite ~5 Mo
//   sur mobile). Le snapshot complet était écrit à la fois en IDB et en LS.
//   FIX (durable, zéro maintenance) : le localStorage ne garde QUE les petites
//   valeurs vitales listées dans _LIGHT_KEYS (comptes, cycle, modes, taux,
//   config légère). TOUT le reste — agents, mémoires, historiques, bougies,
//   archives, ET tout champ ajouté au state à l'avenir — vit dans l'IndexedDB
//   uniquement (plusieurs Go dispo). Une clé inconnue est LOURDE par défaut,
//   donc le LS reste petit définitivement, sans liste de grosses clés à tenir.
//   La version LS porte le marqueur _lightened:true. → LS ~150-250 Ko.
//   loadState : si le snapshot retenu est la version allégée du LS, _mergeHeavyFrom
//   recharge depuis l'IDB TOUTE clé absente (sans liste fixe), zéro perte. Les
//   trois écritures LS (save, fallback, flush de sortie) sont toutes allégées ;
//   l'IDB garde toujours le snapshot complet.
//
//   v125 corrige aussi _startPortfolio au boot (P&L de session repart de 0,
//   P&L totale préservée via _totalCompounded) — fin du faux flash au démarrage.
//
// Dépend de 09a-runtime-state.js (window.RT + window.openDB).
// ════════════════════════════════════════════════════════════════════════

// ── VERROU GLOBAL : _stateReady ─────────────────────────────────────────
if (typeof window !== 'undefined' && typeof window._stateReady === 'undefined') {
  window._stateReady = false;
}

// ── Liste des grosses clés exclues du localStorage (gardées en IDB) ──────
// STRATEGIE LISTE-BLANCHE (durable, zero maintenance) :
// Le localStorage ne garde QUE les petites valeurs vitales necessaires au
// tout premier instant du boot. TOUT le reste (agents, memoires, historiques,
// bougies, archives, et tout champ ajoute au state a l'avenir) vit dans l'IDB
// uniquement et est recharge au boot par fusion. Aucune liste de grosses cles
// a maintenir : une cle inconnue est LOURDE par defaut -> IDB. LS reste petit.
const _LIGHT_KEYS = [
  'key','version','vMajor','vMinor','savedAt',
  'cycle','cycleMax','cycleTimer','userCycleSet',
  'portfolio','portfolioTotal','pnl24h','cashAccount','tradingAccount',
  'fiscalReserveAccount','ownFundsInjected','leverage','leverageReserve',
  'leverageMaxMult','leverageBorrowRate','leverageBorrowed','leverageTotalFees',
  '_autoLevBase','_autoLevBorrowed','_marginCallFired',
  'usdEurRate','_usdEurLastFetch','fiatRates','fiatConvFeePct',
  'tradingMode','botAutoMode',   // (GO DÉMO · 12/10/2026) « _mcActiveSlot » (Multi-compte, retiré) sorti de la liste : 09b1 ne l'a jamais écrit, il n'existait dans aucun snapshot
  'totalTrades','winTrades','_genCount','_totalCompounded','_startPortfolio',
  'taxConfig','feeConfig','region','regions','toastVerbose','suggestionsEnabled',
  'b','userStake','realTimeframe',
  // GO ALERTES · 18/10/2026 (sans crochets : banc-p0b-newskey lit cette liste jusqu'au premier crochet fermant) — tes alertes et les seuils des alertes
  // P&L : petits, et l'écran promet qu'ils sont gardés d'une relance à l'autre ; sans eux ici, un chargement où l'IDB n'a rien rendu (LS allégé seul,
  // plus bas) les perdait quand même (relecture adverse du 18/10, 2e passage)
  'priceAlerts','pnlAlerts',
  // GO ALERTES 2 · 14/11/2026 (n° 34b) — le Twin de chaque mode : 50 trades virtuels au plus par mode, petit
  'twinByMode'
];

// Copie allegee pour le LS : UNIQUEMENT les cles de la liste blanche.
function _lightSnapshot(snap) {
  const light = {};
  for (const k of _LIGHT_KEYS) {
    if (snap[k] !== undefined) light[k] = snap[k];
  }
  light._lightened = true;
  return light;
}

// Complete un snapshot allege en reprenant depuis l'IDB TOUTE cle absente
// (sans liste fixe -> valable pour tout champ present ET futur).
function _mergeHeavyFrom(target, heavySrc) {
  if (!target || !heavySrc) return target;
  for (const k in heavySrc) {
    if (target[k] === undefined && heavySrc[k] !== undefined) target[k] = heavySrc[k];
  }
  if (target._lightened) delete target._lightened;
  return target;
}

// ════════════════════════════════════════════════════════════════════════
// [GO RÉGLAGES · 14/10/2026] ÉTAT CHOISI PAR RAMS — écriture directe (ETAT n° 11, 12)
// Trois boutons remettent un état que Rams a choisi : « RESTAURER » de l'historique des backups (04 restoreBackup), « ⬆ Importer backup » et
// « 📂 Récupérer un backup » (09b3 importState, recoverFromFiles). Avant, l'état choisi — presque toujours PLUS ANCIEN que l'état vivant — se heurtait
// au repère aura_highwater_cycle resté au cycle d'avant :
//  · RESTAURER : saveState le refusait (anti-régression, ci-dessous), la sortie aussi ; l'écran disait « ✅ Backup restauré », le rechargement
//    relisait l'état d'avant — rien n'était restauré ;
//  · Importer backup : un fichier de plus de 2 000 cycles en retard était remplacé au chargement suivant par le backup Guardian le plus haut,
//    sans rien demander ; à moins de 2 000, chaque sauvegarde était refusée jusqu'à ce que le cycle rattrape.
// Désormais les QUATRE (+ « 📂 Restaurer un backup » de la bannière de régression, plus bas) écrivent ici puis RECHARGENT l'app : IDB = snapshot COMPLET
// d'abord (s'il échoue, rien d'autre n'est touché) ; LS = version ALLÉGÉE (comme saveState — le complet de ~3 Mo pouvait dépasser le quota, laisser
// l'ancien LS d'un cycle plus haut gagner au chargement et mélanger deux états) ; repère aura_highwater_cycle = cycle de l'état choisi (relu ; s'il
// n'a pas pu être écrit, il est retiré — sans repère, aucune « régression » ne remplace l'état choisi). Jusqu'au rechargement, aucune sauvegarde
// (périodique ou de sortie) ne réécrit l'état d'avant par-dessus : window._auraChosenStateWriting. Le rechargement (relecture adverse du 14/10) :
// appliqué en place, un import laissait l'écran sur un mode et l'argent sur celui du fichier, et les paires de l'état d'avant dans PAIRS.
// Un état sans cycle ou sans les 3 portefeuilles (format d'avant juillet) est refusé : _chosenStateRefus.
async function _writeChosenState(snap) {
  const out = { idb: false, ls: false, cycle: null };
  if (!snap || typeof snap !== 'object' || typeof snap.cycle !== 'number' || !isFinite(snap.cycle)) return out;
  out.cycle = snap.cycle;
  if (snap._lightened) delete snap._lightened;
  // Ce que la confirmation dit « inchangé » l'est vraiment (relecture adverse du 14/10, 2e passage) : un réglage absent du fichier (tous les backups
  // d'avant cette livraison) garde la valeur vivante — sinon, au rechargement, le Bunker repartait du réglage d'usine (ON) et des vacances en cours
  // s'arrêtaient sans message. Et le mode à l'écran ne change pas : au rechargement, 01 remet l'écran mémorisé ; si le fichier portait un autre mode,
  // l'écran disait EV pendant que l'argent pointait sur le mode du fichier (course 09b2 / 01, vue avec un IDB lent).
  try {
    ['antiRevengeCfg', 'bunkerCfg', 'vacancesCfg', 'soundCfg', 'notifConfig', 'toastVerbose', 'priceAlerts', 'pnlAlerts'].forEach(function (k) {   // [GO ALERTES · 15/10/2026] + alertes
      if ((snap[k] === undefined || snap[k] === null) && typeof S !== 'undefined' && S && S[k] !== undefined && S[k] !== null) snap[k] = JSON.parse(JSON.stringify(S[k]));
    });
  } catch (e) {}
  try { const ec = _ecranMode(); if (ec) snap.tradingMode = ec; } catch (e) {}
  if (!snap.savedAt) snap.savedAt = new Date().toISOString();
  if (!snap.key) snap.key = RT.SAVE_KEY;
  try { window._auraChosenStateWriting = true; } catch (e) {}
  try {
    const db = await openDB();
    out.idb = await new Promise(res => {
      try {
        const tx = db.transaction(RT.STORE_STATE, 'readwrite');
        const store = tx.objectStore(RT.STORE_STATE);
        const req = store.keyPath ? store.put(snap) : store.put(snap, RT.SAVE_KEY);
        req.onerror = () => res(false);
        tx.oncomplete = () => { try { db.close(); } catch (x) {} res(true); };
        tx.onerror = () => { try { db.close(); } catch (x) {} res(false); };
        tx.onabort = () => { try { db.close(); } catch (x) {} res(false); };
      } catch (e) { try { db.close(); } catch (x) {} res(false); }
    });
  } catch (e) { out.idb = false; }
  if (!out.idb) { try { window._auraChosenStateWriting = false; } catch (e) {} return out; }   // l'état d'avant reste entier
  try { localStorage.setItem(RT.SAVE_KEY, JSON.stringify(_lightSnapshot(snap))); out.ls = true; }
  catch (e) { try { localStorage.removeItem(RT.SAVE_KEY); } catch (x) {} }   // sans LS, l'IDB (l'état choisi) est seul candidat au chargement
  try { localStorage.setItem('aura_highwater_cycle', String(snap.cycle)); } catch (e) {}
  try { if (localStorage.getItem('aura_highwater_cycle') !== String(snap.cycle)) localStorage.removeItem('aura_highwater_cycle'); } catch (e) {}
  return out;
}
window._writeChosenState = _writeChosenState;

// le mode à l'écran (01 AuraChrono, mémorisé dans localStorage) ; à défaut S.tradingMode
function _ecranMode() {
  let m = null;
  try { if (typeof window !== 'undefined' && window.AuraChrono && typeof window.AuraChrono.getCurrentMode === 'function') m = window.AuraChrono.getCurrentMode(); } catch (e) {}
  if (m !== 'sim' && m !== 'paperReal' && m !== 'real') { try { m = (typeof S !== 'undefined' && S) ? S.tradingMode : null; } catch (e) { m = null; } }
  return (m === 'sim' || m === 'paperReal' || m === 'real') ? m : null;
}

// null si l'état peut être choisi ; sinon la raison, dite telle quelle à Rams (rien n'est changé)
function _chosenStateRefus(st) {
  if (!st || typeof st !== 'object' || typeof st.cycle !== 'number' || !isFinite(st.cycle)) return 'ce fichier ne contient pas d\'état AURA lisible (cycle absent)';
  const w = st.walletStore;
  if (!w || typeof w !== 'object' || !['sim', 'paperReal', 'real'].every(m => w[m] && typeof w[m] === 'object'))
    return 'cet état date d\'avant la séparation des 3 modes (juillet) : son argent irait dans le mode à l\'écran';
  return null;
}
window._chosenStateRefus = _chosenStateRefus;

// Ce qui change, dit mot pour mot dans la confirmation (CLAUDE.md règle 9) : les 3 portefeuilles (actuel → choisi), AUTO / MANU, le cycle.
function _chosenStateText(st) {
  const f2 = v => (Number(v) || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pf = w => (typeof _computePortfolio === 'function') ? _computePortfolio(w) : ((w.cashAccount || 0) + (w.tradingAccount || 0));
  const lab = { sim: 'AA', paperReal: 'EV', real: 'RE' };
  const lignes = [];
  try {
    const cur = (typeof S !== 'undefined' && S && S.walletStore) || {};
    const nv = (st && st.walletStore && typeof st.walletStore === 'object') ? st.walletStore : null;
    const un = w => f2(pf(w)) + ' $ · ' + (Number(w.totalTrades) || 0) + ' trades · ' + ((w.openPositions || []).length) + ' position(s) · ' + (w.running ? '▶ en marche' : '⏸ en pause');
    ['sim', 'paperReal', 'real'].forEach(m => {
      const a = cur[m] || {}, b = nv ? (nv[m] || {}) : null;
      lignes.push('• ' + lab[m] + ' : ' + un(a) + '  →  ' + (b ? un(b) : 'absent du fichier (ancien format)'));
    });
    const am = v => v === true ? 'AUTO' : (v === false ? 'MANU' : '?');
    lignes.push('• AUTO / MANU : ' + am(S.botAutoMode) + '  →  ' + am(st && st.botAutoMode));
    lignes.push('• Cycle : #' + S.cycle + '  →  #' + (st && st.cycle));
    const ec = _ecranMode(); lignes.push('• Mode à l\'écran : inchangé' + (ec ? ' (' + lab[ec] + ')' : ''));
    // les réglages qui agissent sur tes positions et sur AUTO / MANU (relecture adverse du 14/10 : le Bunker du fichier s'appliquait sans être nommé)
    const dt = t => { try { return new Date(t).toLocaleDateString('fr-FR'); } catch (e) { return '?'; } };
    const bk = c => c ? ((c.enabled ? 'ON' : 'OFF') + ' · seuil ' + c.triggerDropPct + ' % · « fermer les positions » ' + (c.actions && c.actions.closePositions ? 'ON' : 'OFF')) : 'réglage d\'usine';
    const rv = c => c ? ((c.enabled ? 'ON' : 'OFF') + ' · ' + c.cooldownMin + ' min') : 'réglage d\'usine';
    const vc = c => (c && c.active) ? ('en cours jusqu\'au ' + dt(c.endDate) + (c.allowAuto ? ' (bot laissé en marche)' : ' (bot en pause)')) : 'non';
    const R = (nom, f, k) => lignes.push('• ' + nom + ' : ' + f(S[k]) + '  →  ' + ((st && st[k] && typeof st[k] === 'object') ? f(st[k]) : 'inchangé (absent du fichier)'));   // « inchangé » : _writeChosenState y garde la valeur vivante
    R('Bunker', bk, 'bunkerCfg'); R('Anti-Revenge', rv, 'antiRevengeCfg'); R('Mode Vacances', vc, 'vacancesCfg');
  } catch (e) {}
  lignes.push('• Agents, mémoires, autres réglages, historiques : ceux de l\'état choisi.');
  return lignes.join('\n');
}
window._chosenStateText = _chosenStateText;

// [GO RÉGLAGES · 14/10/2026] RÉGLAGES DE L'ÉCRAN RELUS (ETAT n° 13) — Anti-Revenge (06), Bunker (07), Mode Vacances (06), Son (06), Notifications (07),
// notifications verbeuses (04). Chaque réglage part de ses valeurs d'usine (le getter de son module les crée) et ne reprend du snapshot QUE les champs
// qu'il connaît, du même type (un nombre non fini, un champ inconnu ou d'un autre type est ignoré) : un réglage ajouté plus tard garde sa valeur d'usine,
// un champ retiré (Bunker « Réduire les mises », Vacances « mises à X % ») ne revient pas d'un vieux snapshot.
function _reglageMerge(cur, saved) {
  if (!cur || typeof cur !== 'object' || !saved || typeof saved !== 'object' || Array.isArray(saved)) return cur;
  Object.keys(cur).forEach(function (k) {
    if (!Object.prototype.hasOwnProperty.call(saved, k)) return;
    const c = cur[k], v = saved[k];
    if (Array.isArray(c)) return;                                               // aucun de ces réglages ne relit une liste
    if (c && typeof c === 'object') { _reglageMerge(c, v); return; }            // ex. Bunker « actions »
    if (c === null) { if (v === null || typeof v === 'boolean' || (typeof v === 'number' && isFinite(v))) cur[k] = v; return; }   // dates, AUTO/MANU d'avant les vacances
    if (typeof c === 'boolean' && (v === 0 || v === 1)) { cur[k] = v === 1; return; }   // l'ancien interrupteur du Bunker écrivait 1 / 0
    if (typeof v !== typeof c) return;
    if (typeof v === 'number' && !isFinite(v)) return;
    cur[k] = v;
  });
  return cur;
}
function _reglagesRelus(snap) {
  if (!snap || typeof snap !== 'object' || typeof S === 'undefined' || !S) return;
  // [GO ALERTES · 15/10/2026] + seuils des alertes P&L (04 _initAlerts : « activée » et valeur, champ par champ comme les autres)
  const G = { antiRevengeCfg: '_rvGet', bunkerCfg: '_bkGet', vacancesCfg: '_vacGet', soundCfg: '_sndGet', notifConfig: '_initNotifConfig', pnlAlerts: '_initAlerts' };
  Object.keys(G).forEach(function (k) {
    let sv = snap[k];
    if (!sv || typeof sv !== 'object' || Array.isArray(sv)) return;
    // [GO ALERTES · 15/10/2026] d'un seuil P&L, seuls « activée » et la valeur reviennent : « déjà déclenchée » reste une affaire de la session (un vieux
    // fichier ou un import qui le porterait ferait taire l'alerte jusqu'à sa remise à zéro de 24 h, repoussée à chaque relance)
    if (k === 'pnlAlerts') sv = Object.keys(sv).reduce(function (o, n) { const a = sv[n]; if (a && typeof a === 'object') o[n] = { enabled: a.enabled, value: a.value }; return o; }, {});
    try { const fn = (typeof window !== 'undefined') ? window[G[k]] : null; if (typeof fn === 'function') fn(); } catch (e) {}
    if (S[k] && typeof S[k] === 'object') _reglageMerge(S[k], sv);
  });
  if (typeof snap.toastVerbose === 'boolean') S.toastVerbose = snap.toastVerbose;
  // [GO ALERTES · 15/10/2026] alertes prix : relues par 06 _prSane (champs connus, du bon type ; paire au format XXX/YYY ; ids uniques)
  if (Array.isArray(snap.priceAlerts)) { try { const f = (typeof window !== 'undefined') ? window._prSane : null; if (typeof f === 'function') S.priceAlerts = f(snap.priceAlerts); } catch (e) {} }
  try { if (S.vacancesCfg && S.vacancesCfg.active === true && typeof window !== 'undefined' && typeof window._vacResume === 'function') setTimeout(function () { try { window._vacResume(); } catch (e) {} }, 1500); } catch (e) {}
}
window._reglagesRelus = _reglagesRelus;


// ════════════════════════════════════════════════════════════════════════
// saveState — IDB = snapshot COMPLET · localStorage = snapshot ALLÉGÉ
// ════════════════════════════════════════════════════════════════════════
async function saveState(silent = false) {
  if (typeof window !== 'undefined' && window._stateReady === false) {
    if (!silent) console.warn('[saveState] BLOQUÉ : _stateReady=false (démarrage en cours)');
    return false;
  }
  if (typeof window !== 'undefined' && window._auraChosenStateWriting === true) return false;   // [GO RÉGLAGES · 14/10/2026] un état choisi par Rams s'écrit (_writeChosenState)

  // [GO DÉMO · 12/10/2026 · VERSION 20261012a] la garde du Mode Démo (09/08) qui se tenait ici est retirée avec lui (05) : plus rien n'écrit un compte
  // fictif dans S, il n'y a plus de sauvegarde à suspendre. Elle ne gardait d'ailleurs que cette sauvegarde périodique — celle de sortie
  // (_flushSyncOnExit, plus bas) écrivait la fiction : c'est ce qui a remplacé le compte EV de Rams le 11/10 à 18:33.

  // [CHRONO · 08/08/2026] annonce l'op (sonde longtask de 08 la nommera dans un gel)
  // + mesure chaque phase synchrone ; si le total dépasse ~800 ms, une ligne ⏱ est
  // journalisée avec le détail (snapshot / clone IDB / stringify LS).
  const _svT0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  const _svNow = function(){ return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); };
  try { if (typeof window !== 'undefined' && window._perfOp) window._perfOp('saveState'); } catch(e){}
  let _svSnapMs = 0, _svIdbMs = 0, _svLsMs = 0;

  let snap;
  try {
    snap = buildSnapshot();
  } catch (e) {
    console.warn('[saveState] buildSnapshot a planté:', e);
    return false;
  }
  _svSnapMs = Math.round(_svNow() - _svT0);
  if (!snap) return false;

  // ─── GARDE-FOU ANTI-RÉGRESSION ──────────────────────────────────────
  try {
    const snapCycle = (typeof snap.cycle === 'number') ? snap.cycle : -1;
    const snapPf    = (typeof snap.portfolio === 'number') ? snap.portfolio : -1;

    let refCycle = -1;
    try { const raw = localStorage.getItem(RT.SAVE_KEY); if (raw) { const c = JSON.parse(raw); if (c && typeof c.cycle === 'number') refCycle = c.cycle; } } catch(e){}

    let highWater = -1;
    try { const hw = localStorage.getItem('aura_highwater_cycle'); if (hw) highWater = parseInt(hw, 10) || -1; } catch(e){}

    let liveCycle = -1;
    try { if (typeof S !== 'undefined' && S && typeof S.cycle === 'number') liveCycle = S.cycle; } catch(e){}

    const knownMax = Math.max(refCycle, highWater, liveCycle);

    const looksEmpty = (snapCycle <= 100 && snapPf <= 0);
    const allowReset = (typeof window !== 'undefined' && window._auraAllowReset === true);
    if (looksEmpty && knownMax > 500 && !allowReset) {
      if (!silent) console.warn('[saveState] BLOQUÉ : état vide (cycle ' + snapCycle + ', pf ' + snapPf + ') refusé — un état avancé existe (cycle ' + knownMax + ').');
      try { if (typeof window !== 'undefined') window._auraSaveBlocked = { at: Date.now(), snapCycle: snapCycle, knownMax: knownMax }; } catch(e){}
      return false;
    }

    if (knownMax > snapCycle + 5 && !allowReset) {
      if (!silent) console.warn('[saveState] BLOQUÉ anti-régression : cycle ' + snapCycle + ' < connu#' + knownMax);
      return false;
    }

    if (snapCycle > highWater) { try { localStorage.setItem('aura_highwater_cycle', String(snapCycle)); } catch(e){} }
  } catch (e) {}

  if (!snap.savedAt) snap.savedAt = new Date().toISOString();
  if (!snap.key)     snap.key = RT.SAVE_KEY;

  let idbOk = false;
  let lsOk  = false;

  // ── IndexedDB : snapshot COMPLET (détection keyPath) ────────────────
  try {
    const db = await openDB();
    idbOk = await new Promise(res => {
      try {
        const tx    = db.transaction(RT.STORE_STATE, 'readwrite');
        const store = tx.objectStore(RT.STORE_STATE);
        let req;
        const _svIdbT = _svNow();   // le clone structuré de snap est SYNCHRONE dans put()
        if (store.keyPath) {
          if (!snap.key) snap.key = RT.SAVE_KEY;
          req = store.put(snap);
        } else {
          req = store.put(snap, RT.SAVE_KEY);
        }
        _svIdbMs = Math.round(_svNow() - _svIdbT);
        // [GEL BOOT · 11/09/2026] la connexion est refermée à la fin de la transaction : avant, une
        // connexion IDB neuve toutes les 25 s n'était JAMAIS fermée (11 appelants d'openDB, 0 close).
        tx.oncomplete = () => { try { db.close(); } catch(x) {} };
        req.onsuccess = () => res(true);
        req.onerror   = () => res(false);
        tx.onerror    = () => { res(false); try { db.close(); } catch(x) {} };
        tx.onabort    = () => { res(false); try { db.close(); } catch(x) {} };
      } catch(e) { res(false); try { db.close(); } catch(x) {} }
    });
  } catch (e) {}

  // ── localStorage : snapshot ALLÉGÉ (anti-saturation) ────────────────
  // On n'écrit la version allégée que si l'IDB complet a réussi (sinon on
  // perdrait les grosses clés). Le localStorage reçoit TOUJOURS la version allégée,
  // même si l'IDB a échoué : écrire le snapshot complet (~1,7 Mo) en LS saturerait
  // le quota mobile (~5 Mo) et ferait planter toutes les écritures suivantes. Mieux
  // vaut un LS léger fiable (les grosses clés repartent dans l'IDB au cycle suivant).
  try {
    const _svLsT = _svNow();
    localStorage.setItem(RT.SAVE_KEY, JSON.stringify(_lightSnapshot(snap)));
    _svLsMs = Math.round(_svNow() - _svLsT);
    lsOk = true;
  } catch (e) {
    console.warn('[saveState] localStorage error:', e.message);
    // Si l'écriture allégée échoue encore (quota), on tente au moins le minimum vital
    try {
      const minimal = _lightSnapshot(snap);
      localStorage.setItem(RT.SAVE_KEY, JSON.stringify(minimal));
      lsOk = true;
    } catch (e2) {}
  }

  // [CHRONO · 08/08/2026] bilan : phases synchrones cumulées (les await ne comptent pas
  // comme blocage). Publie S.perf.saveMs à chaque fois ; journalise ⏱ si > 800 ms.
  try {
    const _svSync = _svSnapMs + _svIdbMs + _svLsMs;
    if (typeof S !== 'undefined' && S) {
      if (!S.perf) S.perf = {};
      S.perf.saveMs = _svSync;
      S.perf.saveDetail = { snap: _svSnapMs, idb: _svIdbMs, ls: _svLsMs };
      if (_svSync > 800 && S.chainLog) {
        S.chainLog.push({
          icon: '⏱',
          desc: 'LENT: saveState ' + (_svSync/1000).toFixed(1) + 's (snapshot ' + _svSnapMs + 'ms · clone IDB ' + _svIdbMs + 'ms · LS ' + _svLsMs + 'ms)',
          hash: Math.random().toString(36).slice(2,8), time: new Date().toLocaleTimeString()
        });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
    }
  } catch(e) {}

  if ((idbOk || lsOk) && !silent && typeof updateSaveIndicator === 'function') {
    try { updateSaveIndicator('saved'); } catch(e) {}
  }

  // ─── BACKUP LOCAL DÉDIÉ (Guardian) ──────────────────────────────────
  try {
    if ((idbOk || lsOk) && typeof snap.cycle === 'number' && snap.cycle > 100) {
      const now = Date.now();
      if (typeof window !== 'undefined' && (!window._auraLastOffsiteBk || (now - window._auraLastOffsiteBk) > 120000)) {
        window._auraLastOffsiteBk = now;
        // [FIX GEL 06/09/2026] run(true) FORCAIT le backup complet Guardian (buildSnapshot
        // + add IDB ~1,4 Mo + curseur de rotation = 2 etats complets deserialises) TOUTES
        // LES 2 MIN, en ignorant l'intervalle Guardian (3 h par defaut). Ce travail tourne
        // dans les callbacks IDB, invisibles au chrono. run(false) : Guardian applique
        // son propre intervalle (reglable dans ses options).
        if (window.GuardianCore && window.GuardianCore.autoBackup) {
          window.GuardianCore.autoBackup.run(false).catch(()=>{});
        }
      }
    }
  } catch (e) {}

  return idbOk || lsOk;
}
window.saveState = saveState;


// ════════════════════════════════════════════════════════════════════════
// loadState — lit IDB + LS, garde le cycle le plus élevé, applique à S
// Si le snapshot retenu est allégé (LS), complète depuis l'IDB.
// ════════════════════════════════════════════════════════════════════════
async function loadState() {
  const dbg = [];
  let snapIDB = null;
  let snapLS  = null;

  try {
    if (sessionStorage.getItem('nexus_factory_reset') === '1') {
      sessionStorage.removeItem('nexus_factory_reset');
      try { indexedDB.deleteDatabase(RT.DB_NAME); } catch (e) {}
      if (typeof window !== 'undefined') window._stateReady = true;
      return false;
    }
  } catch (e) {}

  try {
    const db = await openDB();
    snapIDB = await new Promise(res => {
      try {
        const tx = db.transaction(RT.STORE_STATE, 'readonly');
        tx.oncomplete = tx.onerror = tx.onabort = () => { try { db.close(); } catch(x) {} };   // [GEL BOOT 11/09] connexion refermée
        const req = tx.objectStore(RT.STORE_STATE).get(RT.SAVE_KEY);
        req.onsuccess = e => res(e.target.result || null);
        req.onerror   = () => res(null);
      } catch(e) { res(null); try { db.close(); } catch(x) {} }
    });
    dbg.push('IDB:' + (snapIDB ? '#' + snapIDB.cycle : 'vide'));
  } catch (e) {
    dbg.push('IDB:err=' + e.message);
  }

  try {
    const raw = localStorage.getItem(RT.SAVE_KEY);
    if (raw) {
      snapLS = JSON.parse(raw);
      dbg.push('LS:#' + (snapLS && snapLS.cycle) + (snapLS && snapLS._lightened ? '(allégé)' : ''));
    } else {
      dbg.push('LS:vide');
    }
  } catch (e) {
    dbg.push('LS:err=' + e.message);
  }

  let snap = null;
  const cIDB = snapIDB && typeof snapIDB.cycle === 'number' ? snapIDB.cycle : -1;
  const cLS  = snapLS  && typeof snapLS.cycle  === 'number' ? snapLS.cycle  : -1;
  if (cIDB === -1 && cLS === -1) {
    if (typeof window !== 'undefined') window._stateReady = true;
    return false;
  }
  snap = (cIDB >= cLS) ? snapIDB : snapLS;

  // ─── FUSION ANTI-PERTE ───────────────────────────────────────
  // Si le snapshot retenu est la version ALLÉGÉE du localStorage, ses grosses
  // clés sont absentes. On les complète depuis l'IDB (qui est complet).
  // Garde-fou absolu : agents/mémoires/candles ne peuvent jamais disparaître.
  try {
    if (snap && snap._lightened) {
      const heavySrc = (snapIDB && !snapIDB._lightened) ? snapIDB : null;
      if (heavySrc) {
        _mergeHeavyFrom(snap, heavySrc);
        dbg.push('fusion grosses clés ← IDB');
      } else {
        dbg.push('⚠ LS allégé mais IDB indispo — grosses clés par défaut');
      }
    }
  } catch (e) { dbg.push('merge:err'); }

  // ─── RESTAURATION AUTOMATIQUE AU BOOT (régression > 2000 cycles) ────
  const REGRESSION_MARGIN = 2000;
  try {
    const bestCycle = snap && typeof snap.cycle === 'number' ? snap.cycle : -1;
    let highWater = -1;
    try { const hw = localStorage.getItem('aura_highwater_cycle'); if (hw) highWater = parseInt(hw, 10) || -1; } catch(e){}
    const regressed = highWater > 0 && bestCycle < (highWater - REGRESSION_MARGIN);

    if (regressed && window.GuardianCore && window.GuardianCore.autoBackup) {
      const list = await window.GuardianCore.autoBackup.list().catch(() => []);
      if (list && list.length) {
        let best = null;
        for (const meta of list) {
          const rec = await window.GuardianCore.autoBackup.get(meta.id).catch(() => null);
          const s = rec && rec.snapshot ? rec.snapshot : null;
          if (s && typeof s.cycle === 'number' && (!best || s.cycle > best.cycle)) best = s;
        }
        if (best && typeof best.cycle === 'number' && best.cycle > bestCycle + 5) {
          snap = best;
          dbg.push('AUTO-RESTORE Guardian #' + best.cycle);
          try { localStorage.setItem('aura_highwater_cycle', String(best.cycle)); } catch(e){}
        }
      }
    }
    window._auraRegressionPending = regressed && (!snap || typeof snap.cycle !== 'number' || snap.cycle < (highWater - REGRESSION_MARGIN));
    window._auraHighWaterSeen = highWater;
  } catch (e) { dbg.push('auto-restore:err'); }
  dbg.push('→ choix: #' + snap.cycle);

  const safeNum = (val, fallback) => (typeof val === 'number' && isFinite(val)) ? val : fallback;

  try { S.botAutoMode     = snap.botAutoMode !== undefined ? snap.botAutoMode : false; } catch(e){}
  // [GO RÉPARTITION PAR MODE · 19/12/2026] la part des gains vers la caisse vit dans CHAQUE portefeuille (02 _WALLET_ACCESSOR_FIELDS) : elle revient avec
  // walletStore ; l'ancienne part commune du fichier (top-level) ne sert plus qu'à remplir un portefeuille qui n'en a pas encore (02 _splitParMode)
  const _splitAncienne = (snap.profitSplitCaissePct != null) ? safeNum(snap.profitSplitCaissePct, null) : null;
  // ── SEPARATION DES 3 MODES (etape 1) · restaurer les 3 portefeuilles puis garantir/completer
  try { if (snap.walletStore && typeof snap.walletStore === 'object') S.walletStore = snap.walletStore; } catch(e){}
  try { if (typeof _ensureWalletStore === 'function') _ensureWalletStore(); } catch(e){}
  try { if (typeof _splitParMode === 'function') _splitParMode(_splitAncienne); } catch(e){}

  try {
    if (snap.heatmap)          S.heatmap          = snap.heatmap;
    if (snap.shadow)           S.shadow           = snap.shadow;
    if (snap.decisionCascade)  S.decisionCascade  = snap.decisionCascade;
    if (snap.resonanceHistory) S.resonanceHistory = snap.resonanceHistory;
    if (snap.archives)         S.archives         = snap.archives;
    if (snap.brainLog)         S.brainLog         = snap.brainLog;
    if (snap.pendingActions)   S.pendingActions   = snap.pendingActions;
    // [GEL BOOT · 11/09/2026] journal de performance durable (09b1) : relu tel quel, borné.
    // _restoredSavedAt (volatile, hors snapshot) = savedAt du snapshot relu → trace de boot (09k).
    try { S._restoredSavedAt = snap.savedAt ? String(snap.savedAt) : null; } catch(e) {}
    try {
      if (snap.perfLog && typeof snap.perfLog === 'object') {
        const _pl = snap.perfLog;
        S.perfLog = {
          gels:  Array.isArray(_pl.gels)  ? _pl.gels.slice(-30)  : [],
          lent:  Array.isArray(_pl.lent)  ? _pl.lent.slice(-30)  : [],
          heap:  Array.isArray(_pl.heap)  ? _pl.heap.slice(-144) : [],
          boots: Array.isArray(_pl.boots) ? _pl.boots.slice(-20) : [],
          loaf:  Array.isArray(_pl.loaf)  ? _pl.loaf.slice(-20)  : [],
          net:   Array.isArray(_pl.net)   ? _pl.net.slice(-60)   : []    // [SONDE RÉSEAU · 15/09/2026]
        };
      }
    } catch(e) {}
    try { if (typeof window !== 'undefined' && window._perfOp) window._perfOp('applySnap (hydratation boot)'); } catch(e) {}
    // [PERSISTANCE 11-12 · 16/08/2026] LEÇON : buildSnapshot (09b1) et cette liste vont
    // PAR PAIRE — toute clé ajoutée là-bas DOIT être relue ici. Sept clés des livraisons
    // du 09-15/08 étaient sauvegardées mais jamais restaurées : compétence×paire, paires
    // custom, sièges des disciples, tâches, angles et mérites par tâche repartaient de
    // ZÉRO à chaque relance (prouvé par le reset entre les backups 02:31 et 06:32).
    // [SKILL BORNÉ · 06/09/2026] assainissement idempotent des tables {w,l} : cellule non finie
    // ou > 4×plafond = corrompue (héritage exponentiel, 1e81…1e92) → remise à zéro ; sinon
    // halving jusqu'au plafond 500 (ratio préservé). Les cellules saines passent intactes.
    const _saneSkill = (t, cap) => {
      const out = {};
      Object.keys(t || {}).forEach(id => {
        out[id] = {};
        Object.keys(t[id] || {}).forEach(k => {
          let w = Number((t[id][k] || {}).w), l = Number((t[id][k] || {}).l);
          if (!isFinite(w) || !isFinite(l) || w < 0 || l < 0 || (w + l) > 4 * cap) { w = 0; l = 0; }
          while (w + l > cap) { w = Math.round(w / 2); l = Math.round(l / 2); }
          out[id][k] = { w: w, l: l };
        });
      });
      return out;
    };
    if (snap.agentPairSkill)    S.agentPairSkill    = _saneSkill(snap.agentPairSkill, 500);
    if (snap.genome && typeof snap.genome === 'object')               S.genome        = snap.genome;          // [GÉNOME · 16/09/2026]
    if (snap.genomeHistory && typeof snap.genomeHistory === 'object') S.genomeHistory = snap.genomeHistory;   // [GÉNOME · 16/09/2026]
    if (snap.pairGenome && typeof snap.pairGenome === 'object')               S.pairGenome        = snap.pairGenome;          // [GÉNOME DE PAIRE · 17/09/2026]
    if (snap.pairGenomeHistory && typeof snap.pairGenomeHistory === 'object') S.pairGenomeHistory = snap.pairGenomeHistory;
    if (snap._pairGenomeDay && typeof snap._pairGenomeDay === 'object')       S._pairGenomeDay    = snap._pairGenomeDay;
    if (snap.attribution && typeof snap.attribution === 'object')             S.attribution       = snap.attribution;       // [ATTRIBUTION PAR SOURCE · 17/09/2026]
    if (snap.horizonRules && typeof snap.horizonRules === 'object')           S.horizonRules      = snap.horizonRules;      // [MÉMOIRE DES CHEMINS · 22/09/2026]
    if (snap.capRules && typeof snap.capRules === 'object')                   S.capRules          = snap.capRules;          // [PLAFONDS APPRIS · 22/09/2026]
    if (snap._manConsignes && typeof snap._manConsignes === 'object')         S._manConsignes     = snap._manConsignes;     // [CONSIGNES · 06/10/2026] tes consignes par paire
    if (snap.tendance && typeof snap.tendance === 'object')                   S.tendance          = snap.tendance;          // [VOIX TENDANCE LONGUE · 07/10/2026] poche de la voix (15)
    if (snap.twinByMode && typeof snap.twinByMode === 'object') { try { const f = (typeof window !== 'undefined') ? window._twinSane : null; if (typeof f === 'function') S.twinByMode = f(snap.twinByMode); } catch(e) {} }   // [GO ALERTES 2 · 14/11/2026] (n° 34b) Twin par mode, relu champ par champ (07 _twinSane)
    if (snap.fiscalCfg && typeof snap.fiscalCfg === 'object')                 S.fiscalCfg         = snap.fiscalCfg;         // [GO FISCAL · 07/10/2026] réglages du registre fiscal (16)
    try { _reglagesRelus(snap); } catch(e) { dbg.push('reglages:err'); }                                                   // [GO RÉGLAGES · 14/10/2026] réglages de l'écran (ETAT n° 13)
    if (snap._gbpToBnbDone) S._gbpToBnbDone = true;
    if (isFinite(snap._realJudgments)) S._realJudgments = Number(snap._realJudgments) || 0;   // [COMPTEURS RÉGLAGES · 24/09/2026]
    if (snap._lossStreaks && typeof snap._lossStreaks === 'object')           S._lossStreaks      = snap._lossStreaks;      // [MÉMOIRE DE LA BLACKLIST · 22/09/2026]
    if (snap.gainRules && typeof snap.gainRules === 'object')                 S.gainRules         = snap.gainRules;         // [GAIN APPRIS · 23/09/2026]
    if (snap.stopRules && typeof snap.stopRules === 'object')                 S.stopRules         = snap.stopRules;         // [STOP APPRIS · 23/09/2026]
    if (snap.fitWindowRule && typeof snap.fitWindowRule === 'object')         S.fitWindowRule     = snap.fitWindowRule;     // [FENÊTRE APPRENANTE · 26/09/2026]
    if (snap.botMerit && typeof snap.botMerit === 'object')                   S.botMerit          = snap.botMerit;          // [MÉRITE DES BOTS · 26/09/2026]
    if (snap.dcVoices && typeof snap.dcVoices === 'object')                   S.dcVoices          = snap.dcVoices;          // [DÉCISION COMMUNE · 27/09/2026]
    if (snap.dcThreshold && typeof snap.dcThreshold === 'object')             S.dcThreshold       = snap.dcThreshold;       // [SEUIL APPRIS · 27/09/2026]
    if (Array.isArray(snap._botPredictions))                                  S._botPredictions   = snap._botPredictions;
    if (snap._botMeritMigrated)                                               S._botMeritMigrated = true;
    if (snap.evoTrials && typeof snap.evoTrials === 'object')                 S.evoTrials         = snap.evoTrials;         // [MÉRITE DE L'ÉVOLUEUR · 26/09/2026]
    if (snap.evoMerit && typeof snap.evoMerit === 'object')                   S.evoMerit          = snap.evoMerit;
    if (snap.evoRule && typeof snap.evoRule === 'object')                     S.evoRule           = snap.evoRule;           // [ÉVOLUTION APPRISE · 28/09/2026]
    if (Array.isArray(snap.mktLog))                                           S.mktLog            = snap.mktLog;            // [MARCHÉ RÉPARÉ · 30/09/2026]
    if (snap.mktStats && typeof snap.mktStats === 'object')                   S.mktStats          = snap.mktStats;          // [MARCHÉ RÉPARÉ · 30/09/2026]
    if (snap._metaMeritMigrated)                                              S._metaMeritMigrated = true;
    ['_lastEvolutionAt', '_lastDreamAt'].forEach(function (k) {   // [REDÉMARRAGE · 26/09/2026] · [ÉVOLUTION SEULE · 26/09/2026] plus de délai de revigoration (retirée)
      var v = Number(snap[k]);
      if (v > 0 && v <= Date.now() + 60000) S[k] = v;
      // Heure inconnue (snapshot antérieur au 26/09 n) ou du futur (horloge reculée) : le délai part du chargement — sinon les
      // deux partaient à CHAQUE rechargement (capture Rams 26/09 22:09). Zéro enregistré = jamais arrivé : rien n'est retenu.
      else if (!(k in snap) || v > 0) S[k] = Date.now();
    });
    if (snap._abstMigrated)                                                   S._abstMigrated = true;   // [ABSTENTION · 26/09/2026]
    if (snap._degelMigrated)                                                  S._degelMigrated = true;  // [DÉGEL DES VOIX · 02/10/2026]
    try { if (typeof _gainRefresh === 'function') _gainRefresh(); } catch(e) {}                                        // recalcul au boot
    try { if (typeof _stopRefresh === 'function') _stopRefresh(); } catch(e) {}                                        // [STOP APPRIS · 23/09/2026] idem
    try { if (typeof _horizonRefresh === 'function') _horizonRefresh(); } catch(e) {}                                     // recalcul au boot sur la mémoire relue
    try { if (typeof _capRefresh === 'function') _capRefresh(); } catch(e) {}                                         // [PLAFONDS APPRIS · 22/09/2026] idem
    if (snap.customPairs)       S.customPairs       = snap.customPairs;
    if (snap.removedPairs)      S.removedPairs      = snap.removedPairs;
    if (snap.botDisciples)      S.botDisciples      = snap.botDisciples;
    if (snap.bdRegle && typeof snap.bdRegle === 'object' && snap.bdRegle.v === 1) S.bdRegle = snap.bdRegle;   // [GO DISCIPLES · 11/12/2026] la règle bots / disciples (12b)
    if (snap.bdRegleAA && typeof snap.bdRegleAA === 'object' && snap.bdRegleAA.v === 1) S.bdRegleAA = snap.bdRegleAA;   // [GO AA RÉELLE · 13/12/2026] le registre de l'école (12b)
    if (snap.bdStrat && typeof snap.bdStrat === 'object' && snap.bdStrat.v === 1) S.bdStrat = snap.bdStrat;   // [GO ORGANISATION · étape 2 · 13/12/2026] les stratégies votées (12d)
    if (snap.bdChaine && typeof snap.bdChaine === 'object' && snap.bdChaine.v === 1) S.bdChaine = snap.bdChaine;   // [GO CHAÎNE · 14/12/2026] la chaîne AA → EV → RE (12e)
    if (snap.bdSeances && typeof snap.bdSeances === 'object' && snap.bdSeances.v === 1) S.bdSeances = snap.bdSeances;   // [GO SÉANCES LECTURE · 16/12/2026] la lecture des séances (12f)
    if (snap.discipleTasks)     S.discipleTasks     = snap.discipleTasks;
    if (snap.discipleAngles)    S.discipleAngles    = snap.discipleAngles;
    if (snap.discipleTaskSkill) S.discipleTaskSkill = _saneSkill(snap.discipleTaskSkill, 500);
    // [AUDIT 37 CLÉS · 16/08] les 3 vraies orphelines (le reste : miroirs walletStore
    // ou déjà relu — le manifeste était incomplet, pas la relecture) :
    if (snap.feeConfig)     S.feeConfig     = Object.assign(S.feeConfig || {}, snap.feeConfig);
    if (snap.vMinor != null) S.vMinor       = snap.vMinor;
    if (snap.pairBestWorst) S.pairBestWorst = snap.pairBestWorst;
    try { window._applySnapDone = Object.keys(snap); } catch(e) {}   // [sonde persistance] clés vues au dernier boot
    if (snap.mutedAgents)      S.mutedAgents      = snap.mutedAgents;
    if (snap.botFleet)         Object.assign(S.botFleet || {}, snap.botFleet);
    if (Array.isArray(snap.agentLessons)) S.agentLessons = snap.agentLessons;
  } catch(e) { dbg.push('intel:err'); }

  try {
    if (typeof snap.tradingMode === 'string')        S.tradingMode       = snap.tradingMode;
    if (typeof snap.realTimeframe === 'string')      S.realTimeframe     = snap.realTimeframe;
    if (snap.realActivePairs   && typeof snap.realActivePairs   === 'object') S.realActivePairs   = snap.realActivePairs;
    if (Array.isArray(snap.agentLessonsReal))        S.agentLessonsReal  = snap.agentLessonsReal;
    if (snap.realKillSwitch    && typeof snap.realKillSwitch    === 'object') S.realKillSwitch    = snap.realKillSwitch;
    if (typeof snap.realModeStartedAt === 'number')  S.realModeStartedAt = snap.realModeStartedAt;
    if (snap.realStatsByPair   && typeof snap.realStatsByPair   === 'object') S.realStatsByPair   = snap.realStatsByPair;
    if (snap.preRealSnapshot   && typeof snap.preRealSnapshot   === 'object') S.preRealSnapshot   = snap.preRealSnapshot;
  } catch(e) { dbg.push('mode:err'); }

  try {
    if (Array.isArray(snap.agentLessonsPaperReal))                                 S.agentLessonsPaperReal     = snap.agentLessonsPaperReal;
    if (snap.paperRealStats             && typeof snap.paperRealStats             === 'object') S.paperRealStats             = snap.paperRealStats;
    if (snap.paperRealActivePairs       && typeof snap.paperRealActivePairs       === 'object') S.paperRealActivePairs       = snap.paperRealActivePairs;
    if (typeof snap.paperRealTimeframe === 'string')                               S.paperRealTimeframe         = snap.paperRealTimeframe;
    if (typeof snap.paperRealStartedAt === 'number')                               S.paperRealStartedAt         = snap.paperRealStartedAt;
    if (snap.paperRealKillSwitch        && typeof snap.paperRealKillSwitch        === 'object') S.paperRealKillSwitch        = snap.paperRealKillSwitch;
    if (snap.paperRealLastClose         && typeof snap.paperRealLastClose         === 'object') S.paperRealLastClose         = snap.paperRealLastClose;
    if (typeof snap.paperRealConsecLosses === 'number')                            S.paperRealConsecLosses      = snap.paperRealConsecLosses;
    if (typeof snap.paperRealGlobalPauseUntil === 'number')                        S.paperRealGlobalPauseUntil  = snap.paperRealGlobalPauseUntil;
    if (snap.paperRealConfig            && typeof snap.paperRealConfig            === 'object') S.paperRealConfig            = Object.assign(S.paperRealConfig || {}, snap.paperRealConfig);
    if (snap.adaptiveState              && typeof snap.adaptiveState              === 'object') S.adaptiveState              = Object.assign(S.adaptiveState   || {}, snap.adaptiveState);
    if (Array.isArray(snap.tradeContextMemory))                                    S.tradeContextMemory         = snap.tradeContextMemory.slice(-500);
    if (snap.abTesting                  && typeof snap.abTesting                  === 'object') S.abTesting                  = Object.assign(S.abTesting       || {}, snap.abTesting);
    if (typeof snap._genCount        === 'number') S._genCount        = snap._genCount;
    if (snap.preRealSnapshotPaperReal   && typeof snap.preRealSnapshotPaperReal   === 'object') S.preRealSnapshotPaperReal   = snap.preRealSnapshotPaperReal;
  } catch(e) { dbg.push('paperReal:err'); }

  try {
    if (snap.realCandles && typeof snap.realCandles === 'object') {
      S.realCandles = snap.realCandles;
      if (typeof _ensureRealCandlesStruct === 'function') _ensureRealCandlesStruct();
    }
  } catch(e) { dbg.push('candles:err'); }

  setTimeout(() => {
    try { if (typeof _updateRealModeBanner === 'function') _updateRealModeBanner(); } catch(e){}
    try { if (typeof updateModeButton === 'function') updateModeButton(); } catch(e){}
  }, 100);

  try {
    S.cycle           = typeof snap.cycle === 'number' ? snap.cycle : 0;
    S.cycleMax        = snap.cycleMax        || 30;
    S.chainLog        = snap.chainLog        || [];
    if (Array.isArray(snap.eventLog))               S.eventLog   = snap.eventLog.slice(-400);   // [JOURNAL DES ÉVÉNEMENTS · 20/09/2026]
    if (snap.eventStats && typeof snap.eventStats === 'object') S.eventStats = snap.eventStats;
    try { if (typeof _installChainTap === 'function') _installChainTap(); } catch(e) {}         // le tableau vient d'être remplacé
    S.learningHistory = snap.learningHistory || [];
    S.evoLog          = snap.evoLog          || [];
  } catch(e) { dbg.push('cycle:err'); }

  try {
    if (snap.taxConfig) {
      S.taxConfig.region = snap.taxConfig.region || S.taxConfig.region;
      if (snap.taxConfig.regions) {
        Object.assign(S.taxConfig.regions, snap.taxConfig.regions);
      }
    }
  } catch(e) { dbg.push('tax:err'); }

  try {
    if (snap.agents && snap.agents.length && S.agents) {
      snap.agents.forEach(sa => {
        const a = S.agents.find(x => x.id === sa.id);
        if (a) {
          a.name           = sa.name;
          a.emoji          = sa.emoji;
          a.type           = sa.type;
          a.source         = sa.source;
          a.score          = sa.score;
          a.conf           = sa.conf;
          a.fitness        = sa.fitness;
          a.learningEvents = sa.learningEvents;
          a.totalReward    = sa.totalReward;
          a.fitnessHistory = sa.fitnessHistory || [];
          a.regimeFitness  = sa.regimeFitness  || {};
          a.errors         = sa.errors         || 0;
          a.corrections    = sa.corrections    || 0;
          a.streak         = sa.streak         || 0;
          a.lastPnl        = sa.lastPnl        || 0;
          a.lmsrSpent      = Number(sa.lmsrSpent) || 0;   // [MARCHÉ LMSR À PART · 28/09/2026] dépense de marché du génome (0 pour un snapshot d'avant)
          a.lmsrWallet     = (typeof sa.lmsrWallet === 'number' && isFinite(sa.lmsrWallet)) ? sa.lmsrWallet : a.fitness;   // [MARCHÉ LMSR À PART · 28/09/2026] portefeuille de marché (snapshot d'avant : la fitness, c'était la même variable)
          a.mktWallet      = (typeof sa.mktWallet === 'number' && isFinite(sa.mktWallet)) ? sa.mktWallet : null;   // [MARCHÉ RÉPARÉ · 30/09/2026] T$ du marché (snapshot d'avant : null → sa fitness au premier pari)
          a.mktGain        = Number(sa.mktGain) || 0;
          a.mktN           = Number(sa.mktN)    || 0;
          a.mktGen         = Number(sa.mktGen)  || 0;
          a.memory         = sa.memory         || [];
          a._judgments     = Array.isArray(sa._judgments) ? sa._judgments.slice(-240) : [];   // [FITNESS GLISSANTE · 16/09/2026] · [FENÊTRE APPRENANTE · 26/09/2026] 240
          a._mem           = (sa._mem && typeof sa._mem === 'object' && sa._mem.v === 1) ? sa._mem : null;   // [GO MÉMOIRE · 06/12/2026] la mémoire apprise (03m) ; absente (snapshot d'avant) : départ à 20
          a._probationUntil = sa._probationUntil || 0;                                        // [GÉNOME · 16/09/2026]
          a._bornCycle     = sa._bornCycle      || 0;
        }
      });
    }
  } catch(e) { dbg.push('agents:err'); }
  // [MARCHÉ LMSR À PART · 28/09/2026] résidu des sauvegardes d'avant : le marché débitait a.fitness entre deux jugements ; un siège SANS preuve (ni 5 jugements à la
  // bougie ni record complet aux horizons) n'est jamais réécrit par le jugement → sa fitness débitée resterait pour toujours (l'évolution de la page Home, le compte des
  // cassés la liraient). Sans preuve, une fitness ne peut venir que d'une naissance (≥ 350) ou de l'init (≥ 400) : sous 350 sans preuve = débit du marché → repart
  // de la fitness neutre 350 (portefeuille de marché avec), une fois par siège concerné, journalisé. Sans effet sur un snapshot déjà passé par là.
  try {
    if (typeof _fitCurrent === 'function' && Array.isArray(S.agents)) {
      let nR = 0;
      S.agents.forEach(a => { if (!a || a.isBot || a.isMeta || a.id === 'composite') return; if (Number(a.fitness) < 350 && _fitCurrent(a) === null && !(typeof _fitHz === 'function' && _fitHz(a) !== null)) { a.fitness = 350; a.lmsrWallet = 350; nR++; } });
      if (nR) {
        dbg.push('lmsr:' + nR);
        if (!S.chainLog) S.chainLog = [];
        S.chainLog.push({ icon: '\uD83E\uDDEC', desc: 'Marché LMSR à part : ' + nR + ' siège(s) sans preuve (ni 5 jugements ni record aux horizons) repartent de la fitness neutre 350 — le marché les avait débités entre deux jugements ; il a désormais son portefeuille à lui', hash: Math.random().toString(36).slice(2, 8), time: (typeof nowStr === 'function') ? nowStr() : '' });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
    }
  } catch(e) { dbg.push('lmsr:err'); }
  try { if (typeof _fitWindowRefresh === 'function') _fitWindowRefresh(); } catch(e) {}   // [FENÊTRE APPRENANTE · 26/09/2026] rejeu de la fenêtre sur les jugements relus (agents fusionnés juste au-dessus)
  try { if (typeof _seatLabelsSync === 'function') _seatLabelsSync(); } catch(e) {}   // [CONTEXTE 1 H / 4 H · 26/09/2026] l'instantané recopie les anciennes étiquettes : on rétablit celles de la logique (07 _SEAT_DEF)

  try {
    if (snap.agentMemories && S.agents) {
      S.agents.forEach(a => {
        if (snap.agentMemories[a.id]) a.memory = snap.agentMemories[a.id];
        const saved = snap.agents ? snap.agents.find(sa => sa.id === a.id) : null;
        if (saved) {
          if (saved.errors         != null) a.errors         = saved.errors;
          if (saved.corrections    != null) a.corrections    = saved.corrections;
          if (saved.streak         != null) a.streak         = saved.streak;
          if (saved.lastPnl        != null) a.lastPnl        = saved.lastPnl;
          if (saved.learningEvents != null) a.learningEvents = saved.learningEvents;
        }
      });
    }
    if (snap.globalMemoryPool) S.globalMemoryPool = snap.globalMemoryPool;
  } catch(e) { dbg.push('memories:err'); }

  try { if (snap.dreams && snap.dreams.length) S.dreams = snap.dreams; } catch(e){}
  try { if (snap.vMajor != null) S.vMajor = snap.vMajor; } catch(e){}

  try {
    if (typeof snap.fiatConvFeePct === 'number') S.fiatConvFeePct = snap.fiatConvFeePct;
  } catch(e) { dbg.push('fiat:err'); }

  try {
    if (snap.dynamicPairKeys && snap.dynamicPairKeys.length && typeof PAIRS !== 'undefined') {
      snap.dynamicPairKeys.forEach(pairKey => {
        if (!PAIRS[pairKey]) {
          const sym = pairKey.split('/')[0];
          const candidate = (snap.pairCandidates || S.pairCandidates || []).find(c => c.sym === sym);
          if (candidate) {
            PAIRS[pairKey] = {
              sym: candidate.sym, color: candidate.color,
              startPrice: candidate.startPrice, vol: candidate.vol,
              minP: candidate.minP, maxP: candidate.maxP, dec: candidate.dec
            };
            if (S.pairStates && !S.pairStates[pairKey] && typeof makePairState === 'function') {
              S.pairStates[pairKey] = makePairState(PAIRS[pairKey]);
            }
          }
        }
      });
    }
    if (snap.pairCandidates) S.pairCandidates = snap.pairCandidates;
    try { if (typeof _ensureWalletStore === 'function') _ensureWalletStore(); } catch(e) {}   // [GO RÉGLAGES · 14/10/2026] une paire rajoutée ici : les 3 portefeuilles (ETAT n° 10)
  } catch(e) { dbg.push('dynPairs:err'); }
  // [GO N° 105 · 15/11/2026] (ETAT n° 105) les bornes du prix de l'école repartent du dernier prix réel gardé (08 _schoolBoundsFromReal), après les paires du code et des candidats (plus haut)
  try { if (typeof _schoolBoundsFromReal === 'function') _schoolBoundsFromReal(); } catch(e) { dbg.push('bornes:err'); }
  // [GO N° 106 · 15/11/2026] (ETAT n° 106) l'amplitude de l'école (cfg.vol) aussi, règle de 02 sur les bougies réelles gardées (08 _schoolVolFromReal)
  try { if (typeof _schoolVolFromReal === 'function') _schoolVolFromReal(); } catch(e) { dbg.push('amplitude:err'); }

  try {
    if (snap.proposals && snap.proposals.length && S.proposals) {
      const savedPairProps = snap.proposals.filter(p => p.isPairProposal);
      savedPairProps.forEach(sp => {
        if (!S.proposals.find(p => p.id === sp.id)) S.proposals.unshift(sp);
      });
      const activePP = savedPairProps.find(p => p.status === 'active');
      if (activePP) S.activePairProposal = activePP.pairSym;
    }
  } catch(e) { dbg.push('props:err'); }

  // ─── RECALAGE _startPortfolio (fin OBS-A/OBS-B) ─────────────────────
  // Au redemarrage, une NOUVELLE session commence. _startPortfolio restaure
  // depuis le snapshot porte la valeur d'une session ancienne -> la P&L de
  // session afficherait un ecart enorme et faux ("flash" au boot). On verse
  // la session ecoulee dans le cumul (_totalCompounded, zero perte) puis on
  // recale _startPortfolio sur le portefeuille courant : la P&L de session
  // repart de 0, la P&L totale reste identique.
  // [GO ARGENT · 13/10/2026] « ASSAINISSEMENT ONE-SHOT » du 05/07 RETIRÉ, avec la « PURGE ONE-SHOT » du cumul (recalage v3) et le « RESET UNIQUE ·
  // SÉPARATION 3 MODES v2 » plus bas. Les trois n'étaient gardés que par un drapeau localStorage (aura_assainissement_v1, aura_startpf_recal_v3,
  // aura_walletsep_reset_v2) qu'AUCUN backup ne porte : sur un stockage neuf (nouvelle tablette, données effacées), « Récupérer un backup » ou
  // « Importer backup » rappelait loadState sans ces drapeaux et les trois tournaient sur le VRAI compte — trading recalculé (EV +7,45 $, AA
  // +10,35 $ sortis de nulle part sur le backup du 13/10), cumul P&L et courbe effacés, chronos à zéro (ETAT n° 1). Ils avaient fait leur
  // travail en juillet sur la tablette ; un état d'aujourd'hui n'en a plus besoin. Le recalage NORMAL de session, lui, reste (ci-dessous).

  // FIX SEPARATION · le recalage s'applique aux TROIS wallets, pas seulement au
  // mode actif au boot. Sans ca, les bases de session/jour des modes non actifs
  // restaient perimees (voire polluees par l'ancien pnlPeriod flat legacy,
  // ex. base ~5000 d'une vieille epoque) -> P&L de session faux au switch.
  try {
    if (S.walletStore && typeof S.walletStore === 'object') {
      ['sim','paperReal','real'].forEach(function(_mk){
        var _w = S.walletStore[_mk]; if (!_w || typeof _w !== 'object') return;
        // [P&L AFFICHAGE · 17/09/2026] même définition que 02 (_computePortfolio, « engagé inclus » 23/08) : avant, le recalage
        // au boot excluait les mises des positions ouvertes → portfolio faux au boot (88,39 pour 118,6 le 14/09) et, au 1er
        // trade, un « P&L de session » égal aux mises (+30,20 $ fantômes, audit #23). Le P&L de session repart bien de 0.
        var _wpf = (typeof _computePortfolio === 'function') ? _computePortfolio(_w) : ((_w.cashAccount||0) + (_w.tradingAccount||0) + (_w.openPositions||[]).reduce(function(a,p){ return a + (Number(p.stakeUsdt)||0); }, 0));
        if (typeof _w._startPortfolio === 'number' && _w._startPortfolio > 0) {
          var _el = _wpf - _w._startPortfolio;
          if (Math.abs(_el) > 0.01) _w._totalCompounded = (_w._totalCompounded || 0) + _el;
        }
        _w.portfolio = _wpf;
        _w._startPortfolio = _wpf;
        // [GO ALERTES 2 · 14/11/2026] (ETAT n° 67, relecture adverse du 14/11) la base du JOUR sauvée aujourd'hui est gardée : c'est celle de minuit (10c
        // _checkAndRotatePeriods). Avant : remise à l'argent du moment à CHAQUE chargement — « aujourd'hui » (accueil, panneau des périodes, alerte « du jour ») voulait
        // dire « depuis la relance », et la perte faite entre minuit et la relance n'était comptée nulle part. Une base d'un autre jour, absente ou non finie : recalée
        // comme avant. Lue par l'affichage et les alertes seulement ; _startPortfolio (lu par le Rescue Bot) est recalé comme avant.
        var _tk = (typeof _getTodayKey === 'function') ? _getTodayKey() : null;
        var _tsp = _w.pnlPeriod && _w.pnlPeriod.todayStartPortfolio;
        var _garde = !!(_tk && _w.pnlPeriod && _w.pnlPeriod.todayDate === _tk && typeof _tsp === 'number' && isFinite(_tsp));
        if (_w.pnlPeriod && typeof _w.pnlPeriod === 'object' && !_garde) _w.pnlPeriod.todayStartPortfolio = (typeof _pnlBasis === 'function') ? _pnlBasis(_w) : _wpf;   // [GO LEVIER 56 · 27/10/2026] l'argent à Rams ; _startPortfolio (lu par le Rescue Bot) reste le portefeuille canonique
      });
    }
  } catch(e) { dbg.push('startPf-recal:err'); }

  // [GO ARGENT · 13/10/2026] « RESET UNIQUE · SÉPARATION 3 MODES v2 » retiré (chronos, courbe et bases de période remis à zéro sur un stockage neuf) — voir plus haut.

  setTimeout(() => {
    try { if (typeof renderAll === 'function') renderAll(); } catch(e){}
  }, 50);

  try {
    if (window._auraRegressionPending) {
      setTimeout(() => { try { _showRecoveryBanner(window._auraHighWaterSeen, snap && snap.cycle); } catch(e){} }, 1500);
    }
  } catch(e){}

  if (typeof window !== 'undefined') window._stateReady = true;
  return true;
}
window.loadState = loadState;

// ════════════════════════════════════════════════════════════════════════
// BANNIÈRE DE RÉCUPÉRATION — régression > 2000 cycles non corrigée
// ════════════════════════════════════════════════════════════════════════
function _showRecoveryBanner(highWater, currentCycle) {
  if (document.getElementById('auraRecoveryBanner')) return;
  const bar = document.createElement('div');
  bar.id = 'auraRecoveryBanner';
  bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:linear-gradient(135deg,#7a0c1e,#b3122c);color:#fff;padding:14px 16px;box-shadow:0 4px 20px rgba(0,0,0,.5);font-family:-apple-system,system-ui,sans-serif;display:flex;align-items:center;gap:12px;flex-wrap:wrap';
  bar.innerHTML =
    '<div style="flex:1 1 auto;min-width:200px">'
    + '<div style="font-weight:800;font-size:15px;margin-bottom:2px">⚠️ État régressé détecté</div>'
    + '<div style="font-size:12px;opacity:.95">Cycle actuel <b>#' + (currentCycle != null ? currentCycle : '?') + '</b> · dernier connu <b>#' + (highWater != null ? highWater : '?') + '</b>. Restaure ton dernier backup depuis le Drive.</div>'
    + '</div>'
    + '<button id="auraRecBtn" style="flex:0 0 auto;background:#fff;color:#b3122c;border:none;border-radius:8px;padding:10px 18px;font-weight:800;font-size:13px;cursor:pointer">📂 Restaurer un backup</button>'
    + '<button id="auraRecDismiss" style="flex:0 0 auto;background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:8px;padding:10px 14px;font-weight:700;font-size:12px;cursor:pointer">Ignorer</button>';
  document.body.appendChild(bar);

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'application/json,.json';
  fileInput.style.display = 'none';
  document.body.appendChild(fileInput);

  document.getElementById('auraRecBtn').onclick = () => fileInput.click();
  document.getElementById('auraRecDismiss').onclick = () => { try { bar.remove(); fileInput.remove(); } catch(e){} };

  fileInput.onchange = () => {
    const f = fileInput.files && fileInput.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      let obj = null;
      try { obj = JSON.parse(rd.result); } catch(e){ alert('Fichier JSON invalide.'); return; }
      let snapObj = obj;
      if (obj && obj._type === 'aura_guardian_full' && obj.aura) snapObj = obj.aura;
      // [GO RÉGLAGES · 14/10/2026] même chemin que les 3 autres restaurations (_chosenStateRefus, _chosenStateText, _writeChosenState) : avant, le
      // snapshot COMPLET allait dans le localStorage seul (quota), sans IDB — un IDB d'un cycle plus haut gagnait au chargement, sans rien dire.
      const refus = _chosenStateRefus(snapObj);
      if (refus) { alert('❌ Refusé : ' + refus + '.\nRien n\'a été changé.'); return; }
      if (!confirm('Restaurer ce backup ?\n\nL\'état actuel est REMPLACÉ par celui du fichier :\n' + _chosenStateText(snapObj) + '\n\nL\'application se recharge ensuite. Continuer ?')) return;
      _writeChosenState(snapObj).then(w => {
        if (!w.idb) { alert('❌ Restauration NON écrite : le stockage de l\'appareil a refusé l\'écriture.\nRien n\'a été changé.'); return; }
        try { bar.remove(); fileInput.remove(); } catch(e) {}
        setTimeout(() => location.reload(), 400);
      }).catch(e => { try { window._auraChosenStateWriting = false; } catch(_e) {} alert('Échec de la restauration : ' + (e && e.message)); });
    };
    rd.readAsText(f);
  };
}
window._showRecoveryBanner = _showRecoveryBanner;


// ════════════════════════════════════════════════════════════════════════
// HOOKS DE FERMETURE SYNCHRONES
// Le flush de sortie écrit la version ALLÉGÉE en LS (l'IDB synchrone garde le
// complet juste avant), ce qui évite de re-saturer le quota à la fermeture.
// ════════════════════════════════════════════════════════════════════════
function _flushSyncOnExit(reason) {
  try {
    if (typeof window !== 'undefined' && window._stateReady === false) return;
    if (typeof window !== 'undefined' && window._resetInProgress) return;
    if (typeof window !== 'undefined' && window._auraChosenStateWriting === true) return;   // [GO RÉGLAGES · 14/10/2026] l'état choisi est déjà écrit : la sortie ne le remplace pas
    try {
      if (sessionStorage.getItem('nexus_factory_reset') === '1') return;
    } catch (e) {}

    if (typeof buildSnapshot !== 'function') return;
    const snap = buildSnapshot();
    if (!snap) return;

    try {
      const raw = localStorage.getItem(RT.SAVE_KEY);
      if (raw) {
        const currentLS = JSON.parse(raw);
        const lsCycle   = (currentLS && typeof currentLS.cycle === 'number') ? currentLS.cycle : -1;
        const snapCycle = (typeof snap.cycle === 'number') ? snap.cycle : -1;
        if (lsCycle > snapCycle + 5) {
          console.warn('[flush ' + reason + '] BLOQUÉ anti-régression : cycle ' + snapCycle + ' < LS#' + lsCycle);
          return;
        }
      }
    } catch (e) {}

    if (!snap.savedAt) snap.savedAt = new Date().toISOString();
    if (!snap.key)     snap.key = RT.SAVE_KEY;

    // IDB en fire-and-forget (snapshot complet)
    try {
      openDB().then(db => {
        const tx    = db.transaction(RT.STORE_STATE, 'readwrite');
        tx.oncomplete = tx.onerror = tx.onabort = () => { try { db.close(); } catch(x) {} };   // [GEL BOOT 11/09] connexion refermée
        const store = tx.objectStore(RT.STORE_STATE);
        if (store.keyPath) {
          if (!snap.key) snap.key = RT.SAVE_KEY;
          store.put(snap);
        } else {
          store.put(snap, RT.SAVE_KEY);
        }
      }).catch(() => {});
    } catch (e) {}

    // localStorage SYNCHRONE — version ALLEGEE (liste blanche). Le snapshot
    // complet vient d'etre ecrit dans l'IDB juste au-dessus, donc le LS n'a
    // pas besoin du complet : ecrire l'allege evite de re-saturer le quota.
    try {
      localStorage.setItem(RT.SAVE_KEY, JSON.stringify(_lightSnapshot(snap)));
    } catch (e) {
      console.warn('[flush ' + reason + '] LS error:', e.message);
    }

    console.log('[flush] ' + reason + ' · cycle ' + (snap.cycle || '?'));
  } catch (e) {
    console.warn('[flush] ' + reason + ' a planté:', e);
  }
}

// [GO ARGENT · 13/10/2026] _closeTradesOnExit RETIRÉE. À pagehide / beforeunload / freeze elle fermait toutes les positions du BOT du mode à
// l'écran (MANU ou AUTO, peu importe) au prix du moment, et chaque fermeture était jugée comme un vrai trade (agents, mérite des bots, stats EV,
// série de pertes, impôt) — une sortie que personne n'avait décidée, contraire à « tenir une position le temps qu'il faut » (ETAT n° 8).
// Elle fermait aussi les positions d'un état qu'on restaurait (le rechargement qui suit « RESTAURER » déclenche pagehide).
// Désormais la sortie SAUVEGARDE seulement : les positions restent ouvertes et sauvegardées. À la reprise, les sorties (10f balayage des bots,
// 07 trailing / anti-zombie / bascule) attendent un PRIX RÉEL frais (moins de 2 min) en EV / RE, puis s'appliquent comme pendant la marche — en MANU
// aussi pour les positions du bot (07 ne lit pas AUTO / MANU ; 10f, si). Le stop sur coupure (10f) compte une position fermée AU stop si le prix l'a
// traversé pendant l'absence ; un TWAP en retard de plus de 2 min s'arrête (09c).
window.addEventListener('pagehide',     () => { _flushSyncOnExit('pagehide'); });
window.addEventListener('beforeunload', () => { _flushSyncOnExit('beforeunload'); });
window.addEventListener('freeze',       () => { _flushSyncOnExit('freeze'); });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') _flushSyncOnExit('visibility-hidden');
});

// ─── AUTOSAVE PÉRIODIQUE ────────────────────────────────────────────
// scheduleAutoSave est appelé au boot par 09k-init mais n'était défini nulle
// part → l'autosave périodique n'existait pas, le localStorage n'était réécrit
// (en version allégée) que sur événements rares (changement de mode, coupure
// réseau). On installe ici un autosave toutes les 10 s, anti-empilement.
let _autoSaveTimer = null;
function scheduleAutoSave() {
  if (_autoSaveTimer) return;           // déjà installé : pas de doublon
  _autoSaveTimer = setInterval(function () {
    try {
      if (typeof window !== 'undefined' && window._stateReady === true
          && typeof saveState === 'function') {
        saveState(true);                // silent : pas de toast
      }
    } catch (e) {}
  }, 25000);   // ★ 26/07 : 10 s -> 25 s (l'etat pese 1,38 Mo : serialiser
                 // toutes les 10 s saturait le WebView). Combine a la purge
                 // ci-dessous, la charge de sauvegarde baisse d'environ 4x.
}
window.scheduleAutoSave = scheduleAutoSave;

console.log('[09b2 v125] ✅ hooks + autosave 10s installés · LS allégé · IDB complet · fusion au load');

// ═══ SIMULTANE · DEFAUT EV v2 (06/07/2026) · AUTO-PROUVANT ═══
// paperRealActivePairs etait VIDE depuis l'origine : la 1re garde du moteur EV
// rejetait chaque cycle — EV n'a jamais trade. Ce bloc est AUTONOME (il n'attend
// plus le chemin de chargement d'etat : il agit des que l'etat est pret, quel
// que soit le boot) et AUTO-PROUVANT : il signe son chargement ET son action
// dans le journal systeme (chainLog), visibles dans chaque depot 📤.
(function _evPairsDefault(){
  function _log(desc){
    try {
      if (S && S.chainLog) {
        S.chainLog.push({ icon:'\u2714', desc: desc, hash: Math.random().toString(36).slice(2,8), time: new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
    } catch(e) {}
  }
  var _tries = 0;
  var _iv = setInterval(function(){
    _tries++;
    var _ready = false;
    try { _ready = !!window._stateReady; } catch(e) {}
    if (!_ready && _tries < 60) return;
    clearInterval(_iv);
    try {
      var _n0 = S.paperRealActivePairs ? Object.keys(S.paperRealActivePairs).length : -1;
      if (_n0 <= 0) {
        var _pSrc = (typeof PAIRS !== 'undefined' && PAIRS && Object.keys(PAIRS).length) ? PAIRS : (S.pairStates || {});
        S.paperRealActivePairs = {};
        Object.keys(_pSrc).forEach(function(_pp){ S.paperRealActivePairs[_pp] = true; });
        _log('09b2·defEV2 charg\u00e9 \u2014 EV : ' + Object.keys(S.paperRealActivePairs).length + ' paires ACTIV\u00c9ES (liste \u00e9tait vide)');
        try { if (typeof showToast === 'function') showToast('\u2705 EV : ' + Object.keys(S.paperRealActivePairs).length + ' paires activ\u00e9es', 4000, 'win'); } catch(e) {}
      } else {
        _log('09b2·defEV2 charg\u00e9 \u2014 EV : ' + _n0 + ' paires d\u00e9j\u00e0 actives (rien \u00e0 faire)');
      }
    } catch(e) { _log('09b2·defEV2 charg\u00e9 \u2014 erreur d\'activation'); }
  }, 500);
})();

// ═══ [1b-a · 14/09/2026] PAIRES SUPPRIMÉES DE BINANCE — désactivées en EV et RE ═══
// GBP/USDT : paire spot retirée par Binance le 29/12/2023 03:00 UTC (avis officiel « Notice of Removal of Spot
// Trading Pairs - 2023-12-29 »). Le backup du 14/09 la montre avec 60 klines du 28-29/12/2023 : porte EV jamais
// ouvrable, mais 1 WS + 1 cycle sur 12 consommés et une corrélation calculée contre 2023. Elle reste disponible
// en AA (marche aléatoire, prix synthétique) ; en EV et RE son activation est retirée et son flux fermé. Tourne à
// chaque chargement (idempotent) : une réactivation par l'onglet paires serait annulée à la relance suivante.
var _EV_DELISTED_PAIRS = ['GBP/USDT'];
function _evRetireDelisted() {
  var n = 0;
  _EV_DELISTED_PAIRS.forEach(function(p){
    ['paperRealActivePairs', 'realActivePairs'].forEach(function(k){
      if (S[k] && S[k][p]) { S[k][p] = false; n++; }
    });
    try {
      if (typeof _bgCollectorWSMap !== 'undefined' && _bgCollectorWSMap && _bgCollectorWSMap[p]) {
        _bgCollectorWSMap[p].onclose = null; _bgCollectorWSMap[p].close(); delete _bgCollectorWSMap[p];
      }
    } catch(e) {}
  });
  return n;
}
window._evRetireDelisted = _evRetireDelisted;
(function(){
  setTimeout(function(){
    try {
      if (typeof S === 'undefined' || !S) return;
      var n = _evRetireDelisted();
      if (n && S.chainLog) {   // même forme que _log de _evPairsDefault (portée locale à son IIFE)
        S.chainLog.push({ icon:'\u2714', desc: '09b2\u00b7delisted \u2014 ' + n + ' activation(s) EV/RE retir\u00e9e(s) : ' + _EV_DELISTED_PAIRS.join(', ') + ' (paire supprim\u00e9e de Binance le 29/12/2023)', hash: Math.random().toString(36).slice(2,8), time: new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
    } catch(e) {}
  }, 600);
})();

// ═══ PURGE DE ROTATION (26/07/2026) ═══
// L'etat sauvegarde pesait 1,38 Mo, re-serialise en entier toutes les 10 s :
// bougies (297 Ko), trades par paire (339 Ko), historiques d'apprentissage
// (125 Ko), journaux de reserve (30 Ko) et surtout le texte narratif des
// souvenirs d'agents (149 Ko, duplique entre agents[].memory et agentMemories).
// Cette purge tourne toutes les 2 min et applique la regle du projet :
// l'intelligence vient de la PROFONDEUR (fitness, lecons, generations, gardees
// integralement), pas du volume d'evenements. Rien de ce qui sert a apprendre
// n'est touche : seuls les historiques rotatifs sont ramenes a une taille utile.
// [GO NETTOYAGE · 18/10/2026] (ETAT n° 37) la coupe de l'historique de chaque paire, nommée : lue aussi par le résumé Telegram de la semaine (06 _tgHebdoText),
// qui disait « 100 dernières lignes par paire » — avant : 40 écrit en dur ci-dessous, valeur inchangée
var _TRADES_GARDES_PAR_PAIRE = 40;
window._TRADES_GARDES_PAR_PAIRE = _TRADES_GARDES_PAR_PAIRE;
function _auraRotatePurge() {
  try {
    if (typeof S === 'undefined' || !S) return;
    var cut = function(arr, n){ return (Array.isArray(arr) && arr.length > n) ? arr.slice(0, n) : arr; };
    var cutEnd = function(arr, n){ return (Array.isArray(arr) && arr.length > n) ? arr.slice(-n) : arr; };

    // bougies : 60 par timeframe suffisent a tous les indicateurs (etaient 100)
    var rc = S.realCandles || {};
    Object.keys(rc).forEach(function(p){
      var tfs = rc[p] || {};
      Object.keys(tfs).forEach(function(tf){ tfs[tf] = cutEnd(tfs[tf], 60); });
    });

    // historiques rotatifs
    S.learningHistory  = cutEnd(S.learningHistory, 80);   // [1c-LITE · 15/09/2026] cut = tête (le plus VIEUX) → cutEnd = queue (le plus récent) : learningHistory figé au cycle 130 980 (juin) depuis des mois
    S.globalMemoryPool = cutEnd(S.globalMemoryPool, 30);   // [1c-LITE]
    // [GO FISCAL · 07/10/2026] le journal du dépôt fiscal est écrit en TÊTE (unshift, le plus récent d'abord) par tous ses écrivains
    // (02 intérêts de levier, appel de marge, dispatch ; 16 registre fiscal) : on garde la TÊTE, dans les trois modes. cutEnd en
    // gardait les 50 plus VIEUX (1c-LITE l'avait rangé avec les historiques écrits en queue) : la liste se figeait.
    ['sim','paperReal','real'].forEach(function(mk){ var _wf = (S.walletStore || {})[mk]; if (_wf && Array.isArray(_wf.fiscalReserveLog) && _wf.fiscalReserveLog.length > 50) _wf.fiscalReserveLog = _wf.fiscalReserveLog.slice(0, 50); });
    S.dreamJournal     = cutEnd(S.dreamJournal, 30);   // [1c-LITE]

    // trades memorises par paire, dans les trois modes (etaient 100/paire)
    var wsx = S.walletStore || {};
    ['sim','paperReal','real'].forEach(function(mk){
      var w = wsx[mk]; if (!w) return;
      var pst = w.pairStates || {};
      Object.keys(pst).forEach(function(pp){
        if (pst[pp] && Array.isArray(pst[pp].trades)) pst[pp].trades = cutEnd(pst[pp].trades, _TRADES_GARDES_PAR_PAIRE);   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 37) avant : 40 en dur
      });
      w.dreamJournal      = cutEnd(w.dreamJournal, 40);   // [1c-LITE]
      // [GO N° 63 · 15/11/2026] (ETAT n° 63) le journal anti-négatif est écrit en TÊTE (02 holdTradeReserve, releaseTradeReserve, _dispatchSessionTaxes :
      // unshift, le plus récent d'abord) : on garde la TÊTE, comme fiscalReserveLog ci-dessus. Avant : cutEnd (1c-LITE) gardait les 50 plus VIEUX et
      // effaçait toute ligne neuve 2 min au plus après son écriture — journal figé au 13/09 (AA) et au 15/09 (EV) dans le backup du 15/11 10:39.
      if (Array.isArray(w.antiNegReserveLog) && w.antiNegReserveLog.length > 50) w.antiNegReserveLog = w.antiNegReserveLog.slice(0, 50);
      w.pnlHistory        = cutEnd(w.pnlHistory, 100);
    });

    // souvenirs d'agents : on GARDE toutes les entrees (c'est l'apprentissage),
    // mais le texte narratif long n'est utile qu'a l'affichage des plus recentes.
    var trim = function(list){
      if (!Array.isArray(list)) return list;
      list.forEach(function(e, i){
        if (i < list.length - 5 && e && typeof e.metaphor === 'string' && e.metaphor.length > 60) {   // [GO MÉMOIRE · 06/12/2026] le texte entier des 5 plus RÉCENTS (en queue) — avant : i >= 5 gardait les 5 plus VIEUX et coupait les récents
          e.metaphor = e.metaphor.slice(0, 60) + '\u2026';
        }
      });
      return list;
    };
    (S.agents || []).forEach(function(a){ if (a) trim(a.memory); });
    var am = S.agentMemories || {};
    Object.keys(am).forEach(function(k){ trim(am[k]); });
  } catch(e) {}
}
setInterval(_auraRotatePurge, 120000);
setTimeout(_auraRotatePurge, 20000);

// ═══ ASSAINISSEMENT · DETTE ORPHELINE (one-shot, 27/07/2026) ═══
// Le 27/07, le solde du levier a laisse 62 $ dus : le bot avait emprunte 525 $
// alors que sa base reelle etait de 39 $ (capacite calculee sur un compte
// gonfle par l'emprunt lui-meme). Au remboursement, le compte ne suffisait pas
// et le code a cree ce qu'il nomme lui-meme une "dette orpheline".
// Ce residu n'est pas une dette contractee : c'est le reliquat comptable d'un
// defaut de calcul, corrige depuis (_tradingCapitalBase). On repart de zero.
// One-shot strict : un drapeau persistant empeche toute repetition, et rien
// n'est efface si la dette correspond a du levier REELLEMENT engage dans des
// positions ouvertes (cela, c'est une vraie dette).
(function _clearOrphanDebt(){
  var FLAG = 'aura_orphan_debt_cleared_20260727';
  var _t = 0;
  var _iv = setInterval(function(){
    _t++;
    var ready = false;
    try { ready = !!window._stateReady; } catch(e) {}
    if (!ready && _t < 120) return;
    clearInterval(_iv);
    try {
      if (typeof S === 'undefined' || !S) return;
      if (localStorage.getItem(FLAG)) return;               // deja fait
      if (typeof _oneShotEpargne === 'function' && _oneShotEpargne(FLAG, 'dette orpheline · 27/07')) return;   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu (02) : la dette reste — avant : le drapeau seul l'effaçait
      var debt = Number(S.leverageBorrowed || 0);
      if (!(debt > 0)) { localStorage.setItem(FLAG, '1'); return; }
      // part reellement engagee dans des positions ouvertes (tous modes)
      var committed = 0;
      try {
        var wsx = S.walletStore || {};
        ['sim','paperReal','real'].forEach(function(mk){
          var w = wsx[mk]; if (!w) return;
          (w.openPositions || []).forEach(function(p){ committed += Number(p.levBorrowed) || 0; });
        });
      } catch(e) {}
      var orphan = Math.max(0, debt - committed);
      if (orphan <= 0) { localStorage.setItem(FLAG, '1'); return; }
      S.leverageBorrowed = committed;
      S._autoLevBorrowed = 0;
      try {
        if (typeof _tradingCapitalBase === 'function') {
          S.leverageReserve = _tradingCapitalBase() * (S.leverageMaxMult || 10);
        }
      } catch(e) {}
      localStorage.setItem(FLAG, '1');
      try {
        if (S.chainLog) {
          S.chainLog.push({ icon:'\uD83E\uDDF9', desc:'Dette orpheline effac\u00e9e : ' + orphan.toFixed(2) + ' $ (r\u00e9sidu du calcul d\'emprunt corrig\u00e9) \u2014 dette restante : ' + committed.toFixed(2) + ' $', hash: Math.random().toString(36).slice(2,8), time: new Date().toLocaleTimeString() });
          if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        }
      } catch(e) {}
      try { if (typeof showToast === 'function') showToast('\uD83E\uDDF9 Dette orpheline effac\u00e9e : ' + orphan.toFixed(2) + ' $', 5000, 'win'); } catch(e) {}
      try { if (typeof saveState === 'function') saveState(true); } catch(e) {}
      try { if (typeof renderAll === 'function') renderAll(); } catch(e) {}
    } catch(e) {}
  }, 500);
})();

// ═══ MIGRATION · TAUX DE FRAIS REELS (one-shot, 28/07/2026) ═══
// feeConfig fait partie de la liste blanche persistee (_LIGHT_KEYS) : changer
// la valeur par defaut dans 02-state-init.js ne suffit pas, la sauvegarde
// ecrase la nouvelle valeur au boot. Cette migration reecrit les taux stockes.
//
// Constat : le state portait makerRate 0,02 % et takerRate 0,05 %, alors que
// Binance spot au palier VIP 0 facture 0,10 % PAR COTE, maker comme taker
// (verifie le 28/07/2026). Combine au fait que recordFees ne facturait qu'un
// seul cote, le cout reel d'un aller-retour etait sous-estime d'un facteur ~5.
// Tout l'apprentissage accumule a valide des trades sur un cout fictif.
//
// Ne fait que RELEVER un taux sous le plancher reel : un taux deja superieur
// (regle manuellement par l'utilisateur) n'est jamais abaisse.
(function _upgradeFeeRates(){
  var FLAG = 'aura_fee_rates_binance_20260728';
  var FLOOR_MAKER = 0.001;   // 0,10 %
  var FLOOR_TAKER = 0.001;   // 0,10 %
  var _t = 0;
  var _iv = setInterval(function(){
    _t++;
    var ready = false;
    try { ready = !!window._stateReady; } catch(e) {}
    if (!ready && _t < 120) return;
    clearInterval(_iv);
    try {
      if (typeof S === 'undefined' || !S) return;
      if (localStorage.getItem(FLAG)) return;               // deja fait
      // [GO TALENT · 20/10/2026] (ETAT n° 65) état vécu (02 _oneShotEpargne, comme n° 27) : un localStorage perdu ne réécrit plus les frais réglés
      if (typeof _oneShotEpargne === 'function' && _oneShotEpargne(FLAG, 'frais Binance · 28/07')) return;
      if (!S.feeConfig) S.feeConfig = {};
      var fc = S.feeConfig;
      var oldMaker = Number(fc.makerRate);
      var oldTaker = Number(fc.takerRate);
      var changed = [];
      if (!(oldMaker >= FLOOR_MAKER)) {
        fc.makerRate = FLOOR_MAKER;
        changed.push('maker ' + (oldMaker * 100).toFixed(3) + '% -> 0.100%');
      }
      if (!(oldTaker >= FLOOR_TAKER)) {
        fc.takerRate = FLOOR_TAKER;
        changed.push('taker ' + (oldTaker * 100).toFixed(3) + '% -> 0.100%');
      }
      localStorage.setItem(FLAG, '1');
      if (!changed.length) return;                          // rien a corriger
      try {
        if (S.chainLog) {
          S.chainLog.push({
            icon: '\uD83D\uDCB8',
            desc: 'Frais alignes sur Binance spot VIP 0 : ' + changed.join(' \u00b7 ')
                + ' \u2014 aller-retour desormais factur\u00e9 en entier',
            hash: Math.random().toString(36).slice(2, 8),
            time: new Date().toLocaleTimeString()
          });
          if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
        }
      } catch(e) {}
      try { if (typeof showToast === 'function') showToast('\uD83D\uDCB8 Frais r\u00e9els Binance appliqu\u00e9s : ' + changed.join(' \u00b7 '), 6000, 'warn'); } catch(e) {}
      try { if (typeof saveState === 'function') saveState(true); } catch(e) {}
      try { if (typeof renderAll === 'function') renderAll(); } catch(e) {}
    } catch(e) {}
  }, 500);
})();


/* ═══════════════════════════════════════════════════════════════════════════
   RESTAURATION FITNESS · one-shot · 05/08/2026
   Contexte : l'activation de Plein Régime (avant le fix v20260805c) écrasait la
   fitness/confiance/erreurs des 31 agents (2000 / 0.99 / 0), détruisant le
   classement appris. Cette migration restaure CES CHAMPS UNIQUEMENT depuis le
   backup auto pré-incident (aura_guardian_full_20260805-013554 · 01:35 ·
   cycle 151777), apparié PAR NOM.
   · Ne touche à rien d'autre : ADN, leçons, trades, comptes, historique intacts.
   · Agents nés APRÈS le backup (non appariés) : laissés tels quels (fitness
     légitime de naissance).
   · S'exécute UNE seule fois (flag localStorage), attend l'hydratation de
     l'état, se journalise (🔄) puis sauvegarde immédiatement.
   ═══════════════════════════════════════════════════════════════════════════ */
(function _fitnessRestore20260805(){
  var FLAG = 'aura_fitness_restore_20260805';
  try { if (localStorage.getItem(FLAG)) return; } catch(e){}
  var TABLE = [{"n": "Hybrid Gen-74770", "f": 284.7, "c": 0.7, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74764", "f": 349.3, "c": 0.65, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74011", "f": 396.2, "c": 0.72, "e": 6, "k": 38, "s": 0}, {"n": "Hybrid Gen-74771", "f": 308.9, "c": 0.72, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74780", "f": 254.1, "c": 0.5, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74774", "f": 140.1, "c": 0.8, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74777", "f": 241.4, "c": 0.6, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74782", "f": 246.0, "c": 0.6, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74767", "f": 190.7, "c": 0.7, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-53997", "f": 1582.2, "c": 0.5, "e": 9, "k": 24921, "s": 0}, {"n": "Bot Exécution", "f": 567.0, "c": 0.99, "e": 0, "k": 5, "s": 0}, {"n": "Bot Gestion Risque", "f": 335.0, "c": 0.99, "e": 0, "k": 5, "s": 3}, {"n": "Bot Arbitrage", "f": 1572.6, "c": 0.99, "e": 0, "k": 5, "s": 3}, {"n": "Bot Scalper·HF", "f": 82.2, "c": 0.99, "e": 0, "k": 5, "s": 3}, {"n": "Évolueur·Méta-IA", "f": 253.0, "c": 0.99, "e": 0, "k": 5, "s": 3}, {"n": "Hybrid Gen-74775", "f": 123.7, "c": 0.45, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74768", "f": 292.5, "c": 0.5, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74778", "f": 147.2, "c": 0.2, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74769", "f": 157.3, "c": 0.72, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74779", "f": 225.2, "c": 0.65, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-53031", "f": 774.9, "c": 0.49, "e": 3, "k": 34803, "s": 0}, {"n": "Hybrid Gen-74781", "f": 345.1, "c": 0.54, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74773", "f": 108.4, "c": 0.63, "e": 0, "k": 0, "s": 0}, {"n": "Contrarian·Council", "f": 1600.0, "c": 0.5, "e": 0, "k": 78362, "s": 0}, {"n": "Hybrid Gen-74783", "f": 269.1, "c": 0.63, "e": 0, "k": 0, "s": 0}, {"n": "Hybrid Gen-74776", "f": 350.0, "c": 0.7, "e": 0, "k": 0, "s": 0}, {"n": "Bot Optimiseur Fiscal", "f": 1598.0, "c": 0.99, "e": 0, "k": 5, "s": 3}, {"n": "Bot DCA·Grid", "f": 1598.0, "c": 0.99, "e": 0, "k": 5, "s": 3}, {"n": "Bot Sauvetage", "f": 520.7, "c": 0.99, "e": 0, "k": 5, "s": 3}, {"n": "Bot Rééquilibrage", "f": 329.7, "c": 0.99, "e": 0, "k": 5, "s": 0}, {"n": "Bot Smart Sizer", "f": 136.1, "c": 0.99, "e": 0, "k": 5, "s": 0}];
  var tries = 0;
  var timer = setInterval(function(){
    tries++;
    if (tries > 180) { clearInterval(timer); return; }   // abandon après ~3 min
    var ready = false;
    try { ready = (typeof S !== 'undefined') && S && Array.isArray(S.agents) && S.agents.length > 0 && (S.cycle|0) > 0; } catch(e){}
    if (!ready) return;
    clearInterval(timer);
    try {
      if (typeof _oneShotEpargne === 'function' && _oneShotEpargne(FLAG, 'fitness du 05/08')) return;   // [GO NETTOYAGE · 18/10/2026] (ETAT n° 27) état vécu (02) : les agents restent — avant : le drapeau seul (fitness réécrite par nom)
      var byName = {};
      TABLE.forEach(function(r){ byName[r.n] = r; });
      var hit = 0;
      S.agents.forEach(function(a){
        var r = byName[a.name];
        if (!r) return;
        a.fitness = r.f; a.conf = r.c; a.errors = r.e; a.corrections = r.k; a.streak = r.s;
        hit++;
      });
      try { localStorage.setItem(FLAG, '1'); } catch(e){}
      if (S.chainLog) {
        S.chainLog.push({ icon:'\ud83d\udd04', desc:'Fitness restaurée depuis le backup 01:35 (pré-incident Plein Régime) · ' + hit + '/' + S.agents.length + ' agents appariés', hash:Math.random().toString(36).slice(2,8), time:new Date().toLocaleTimeString() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
      if (typeof saveState === 'function') { try { saveState(); } catch(e){} }
    } catch(e){}
  }, 1000);
})();


// [GUARDIAN v2 · SONDE PERSISTANCE · 16/08/2026] Manifeste des clés que applySnap sait
// RELIRE. Guardian compare à chaque analyse ce manifeste aux clés réellement produites
// par buildSnapshot() : toute clé sauvegardée mais absente d'ici = CRIT « clé jamais
// relue » — le bug du 16/08 (7 clés perdues à chaque boot) devient structurellement
// détectable. RÈGLE : toute clé ajoutée à 09b1 s'ajoute à applySnap ET ici.
window._WALLET_MIRRORS = ['portfolio','totalTrades','winTrades','leverageReserve','leverageTotalFees','fiscalReserveLog','cashLog','ownFundsInjected','_ownFundsLegacyEUR','ownFundsLog','_autoLevBase','dreamJournal'];
window._APPLYSNAP_MANIFEST = ['genome','genomeHistory','pairGenome','pairGenomeHistory','_pairGenomeDay','attribution','horizonRules','capRules','_manConsignes','tendance','fiscalCfg','twinByMode','antiRevengeCfg','bunkerCfg','vacancesCfg','soundCfg','notifConfig','toastVerbose','priceAlerts','pnlAlerts','_gbpToBnbDone','_realJudgments','_lossStreaks','gainRules','stopRules','fitWindowRule','botMerit','dcVoices','dcThreshold','_botPredictions','_botMeritMigrated','evoTrials','evoMerit','_metaMeritMigrated','_lastEvolutionAt','_lastDreamAt','_abstMigrated','_degelMigrated','eventLog','eventStats','feeConfig','vMinor','pairBestWorst','profitSplitCaissePct','vMajor','fiatConvFeePct','agentMemories','globalMemoryPool','dreams','dynamicPairKeys','pairCandidates','proposals','decisionCascade','resonanceHistory','mutedAgents','agentLessons','realTimeframe','realActivePairs','agentLessonsReal','realKillSwitch','realModeStartedAt','preRealSnapshot','agentLessonsPaperReal','paperRealTimeframe','paperRealStartedAt','paperRealKillSwitch','paperRealLastClose','paperRealConsecLosses','paperRealGlobalPauseUntil','_genCount','key','cycle','cycleMax','chainLog','learningHistory','evoLog','agents','pairStates','walletStore','openPositions','pendingActions','botFleet','paperRealConfig','adaptiveState','abTesting','taxConfig','realCandles','preRealSnapshotPaperReal','heatmap','shadow','archives','paperRealStats','realStatsByPair','paperRealActivePairs','fees','tradeContextMemory','agentPairSkill','customPairs','removedPairs','botDisciples','bdRegle','bdRegleAA','bdStrat','bdChaine','bdSeances','discipleTasks','discipleAngles','discipleTaskSkill','savedAt','version','tradingMode','botAutoMode','fullPowerMode','leverage','_autoLevBorrowed','leverageBorrowed','cashAccount','tradingAccount','fiscalReserveAccount','antiNegReserve','_startPortfolio','_fleetTruthReset0908','_totalCompounded','brainLog','_errStats','_riskVetoes','_botSurplusCarry','evoRule','mktLog','mktStats','_fpByBot','perfLog'];
