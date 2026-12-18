// [MARCHÉ RÉPARÉ · 30/09/2026] VERSION 20260930a · à chaque cycle (EV / RE), juste après le roster frais de la paire, la manche du marché se solde et une nouvelle s'ouvre (03 _mktCycle) ; la décision ne pousse plus le marché, ni la décroissance ni la remise à 50/50 d'une fermeture n'y touchent plus — AA inchangé
// [BILAN AUX HORIZONS · 27/09/2026] VERSION 20260927k · chaque cycle note aussi les trades long et short de la paire (chacun sa perte max) avec les votes de toutes les voix (03 _vjNote) : le poids de chaque voix se juge sur SON trade virtuel
// [SENS CONTRAIRE · 27/09/2026] VERSION 20260927j · la décision notée en trade virtuel porte aussi la perte max qu'aurait le trade CONTRAIRE (même formule, bonus des signaux techniques de SON sens) — mesuré seulement, rien n'est tradé dans ce sens
// [HORIZONS APPRIS · 27/09/2026] VERSION 20260927i · trade virtuel noté avec la perte max du vrai trade (2 × stop prévu, bornée 1,5-3 %) ; places prises (10g) : décision notée puis retour ; position ouverte dans le sens décidé sur un horizon prouvé marquée (_thPick → np._thH / np._thX) et tenue jusqu'à sa bougie de sortie : ni le cycle ni _botExitSweep ne la ferment avant ; sortie « Horizon appris » au dernier prix réel ; sur coupure, son stop est la perte max ; _thJudge aussi appelé depuis _botExitSweep (toutes les 10 s)
// [SEUIL APPRIS · 27/09/2026] VERSION 20260927h · en EV / RE, pour ouvrir, les portes posées à la main (conviction 0,35 / 0,25 / 0,18, sens 0,20 / 0,15 / 0,10, plancher 0,30) cèdent la place au seuil appris (03 _thLevel, Infinity = marché fermé) ; le coup de pouce anti-stagnation ne l'abaisse plus ; la sortie « Signal inversé » garde la règle d'avant ; chaque décision de cycle devient un trade virtuel au dernier prix réel (_thNote), ceux arrivés à terme sont jugés (_thJudge)
// [DÉCISION COMMUNE · 27/09/2026] VERSION 20260927g · le signal du cerveau = la décision commune (03 _dcConsensus : toutes les voix pesées par leur bilan) au lieu de 0,3 composite + 0,5 agents + 0,2 LMSR ; plus d'alignement LMSR exigé ; bilan sur l'avenir : votes du cycle précédent jugés sur le mouvement depuis, plus sur un mouvement déjà vu
// ▓▓▓ VERSION 20260926g ▓▓▓ · [DOUBLE JUGEMENT · 26/09/2026] une fermeture bot ne juge plus les agents deux fois (closePosition juge déjà, source 'position')
// [STOP CÔTÉ EXCHANGE SIMULÉ · 26/09/2026] _botExitSweep : à la reconnexion, un stop traversé pendant la coupure est exécuté AU stop (EV)
// [VÉRITÉ DES RÈGLES · 23/09/2026] une sortie par règle apprise marque la position (pos._ruleExit)
// [STOP APPRIS · 23/09/2026] _botExitSweep : sortie par stop appris (10i _stopExit) après le gain appris, avant les niveaux
// [GAIN APPRIS · 23/09/2026] _botExitSweep : sortie par règle de gain apprise (10i _gainExit) après l'horizon, avant les niveaux
// [MÉMOIRE DES CHEMINS · 22/09/2026] _botExitSweep : sortie par horizon appris (10i _horizonExit) avant les niveaux — armée seulement par les chemins de la paire
// [A13 · 17/09/2026] _botExitSweep : règle unique de sortie = niveaux pos.sl / pos.tp (ATR × bras A/B, 09d1) exécutés sur ps.price, breakeven réel ; le % de conviction ne reste qu'en repli (AA, tick d'ouverture)
// [1b-a HOTFIX · 14/09/2026 soir] _closeCompleted : une fermeture qui n'aboutit pas n'est plus réessayée à chaque tick (1/60 s), rien n'est enseigné sans fermeture réelle, la raison est journalisée
// 10f-resolveur-cycle.js — Cœur : _resolvePairCycleCore + sorties bot hors résolution (_botExitSweep) + garde-fou perte max (_lossCapSweep)
// [1b-a · 14/09/2026] TP/SL/breakeven des positions bot sortis de la résolution → _botExitSweep (battement 08, sur ps.price) ; la résolution écrit _tpPct/_slPct et ne garde que Signal inversé / timeout / hardTime ; _lossCapSweep rebranché par 08 (règle 06/07)
// [PHASE 1 · 12/09/2026] VOTE PAR PAIRE (PLAN-DIRECTEUR A1) : le consensus des agents (50 % du signal final) lisait a.score,
// scalaire GLOBAL écrasé par le roster de la DERNIÈRE paire analysée (rotation 08, paire active, cascade, brain gate) et tiré
// par liveTrainAgents vers le momentum d'une autre paire → 50 % du signal était du bruit corrélé (CARTO §2). Désormais :
// roster FRAIS de LA paire résolue à chaque cycle (runRosterAnalysis, mode courant → ps.roster.votes), consensus et mémoire
// (recallMemory) lus sur ces votes ; sans roster l'agent ne vote pas (0). a.score = biais appris, plus jamais l'avis du moment.
// [P7 · 06/09/2026] BRIQUE 7 DU PONT : delta news NLP sur les portes de conviction (porte par régime ET
// plancher 0.30), symétrique au sens du pari — contre le pari ≤ 35 → +0.05, ≤ 25 → +0.08 ; pour le pari
// ≥ 70 → −0.02 (source unique 10e7, CoinStats 24 h, ≥ 5 articles scorés). Journalisé quand décisif (trace en 10e7).
// [NET · 06/09/2026] EXPECTANCY NETTE : les 4 lecteurs de l'expérience de la paire (porte S3 +0.10, disjoncteur
// x0.25/x1.8, _perfMult, bases solides RE) lisaient ps.totalPnlPct / totalPnlUsd, BRUTS de frais (pnlUsdt =
// realisedUsd avant recordFees). Ils lisent désormais la source unique 10e6 (_pairNetExpectancy / _learnedNetUsd :
// 20 dernières clôtures du mode, brut − coût aller-retour), la même que le veto/demi-mise 09c.
// [P3 · 06/09/2026] BRIQUE 3 DU PONT : delta heatmap horaire sur les portes de conviction (porte par
// régime ET plancher 0.30) — créneau froid +0.08 / créneau d'or −0.03 (source unique 10e3, heure
// locale comme l'écrivain 03). Journalisé quand le delta a été décisif (retenu ou ouvert grâce à lui).
// [P2 · 06/09/2026] BRIQUE 2 DU PONT : malus calendrier éco +0.10 sur les portes de conviction
// (porte par régime ET plancher 0.30) dans la fenêtre ±2 h d'une annonce à impact FORT (source
// unique 10e2) ; le veto 30 min avant vit dans l'entonnoir 09c. Journalisé quand le malus a été décisif.
// [P1 · 05/09/2026] BRIQUE 1 DU PONT : bonus de diversification −0.03 sur les portes de
// conviction (paire anti-corrélée < −0.80 à une position ouverte) ; le veto anti-doublon
// (> +0.80) vit dans l'entonnoir 09c. Journalisé au moment où le bonus a été décisif.
// [DÉCOUPE 10 · 09/08/2026] Tranche BYTE-IDENTIQUE de 10-fin-bloc-restauration-v93.js
// (lignes 1516-2003 de l'original). Aucun code réécrit. Ordre de chargement OBLIGATOIRE :
// 10a → 10h, à la place exacte de l'ancien fichier 10 dans le HTML.


// [P2 · 06/09/2026] trace journal (📅, 1 fois/5 min/paire, RAM) quand le malus éco a été décisif :
// la paire aurait ouvert sans lui. EVAL n'est pas écrit ici (aucune ouverture n'atteint 09c).
const _ecoMalusLogTs = {};
// [P3 · 06/09/2026] trace journal (🕐, 1 fois/5 min/paire, RAM) quand le delta heatmap a été décisif.
const _heatLogTs = {};
function _heatTrace(pair, hg, opened) {
  const now = Date.now();
  if ((now - (_heatLogTs[pair] || 0)) < 5 * 60 * 1000) return;
  _heatLogTs[pair] = now;
  const wrTxt = Math.round(hg.wr * 100) + '% WR sur ' + hg.count + ' trades';
  const desc = opened
    ? `Heatmap · ${pair} ouvert grâce au créneau d'or ${hg.hour}h (${wrTxt}) · conviction requise −${HEAT_GOLD_BONUS.toFixed(2)}`
    : `Heatmap · ${pair} retenu · créneau froid ${hg.hour}h (${wrTxt}) · conviction requise +${HEAT_COLD_MALUS.toFixed(2)}`;
  S.chainLog.push({ icon:'🕐', desc, hash:rndHash(), time:nowStr() });
  if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
}
function _ecoMalusTrace(pair, eg) {
  const now = Date.now();
  if ((now - (_ecoMalusLogTs[pair] || 0)) < 5 * 60 * 1000) return;
  _ecoMalusLogTs[pair] = now;
  const when = eg.minutes >= 0 ? ('dans ' + eg.minutes + ' min') : ('il y a ' + (-eg.minutes) + ' min');
  S.chainLog.push({ icon:'📅', desc:`Calendrier éco · ${pair} retenu · ${eg.event.name} ${when} · conviction requise +${ECO_CAUTION_MALUS.toFixed(2)}`, hash:rndHash(), time:nowStr() });
  if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
}

function _resolvePairCycleCore(pair, ps) {
  const cfg = PAIRS[pair];

  const tech = getTechSignals(pair);
  const fund = getFundamentalSignals(pair);
  const raw  = tech?.raw || null;

  const atScore    = tech?.atScore   || 0;
  const fundScore  = fund?.fundScore || 0;
  const composite  = Math.max(-1, Math.min(1, atScore*0.60 + fundScore*0.40));

  // [PHASE 1 · 12/09/2026] roster FRAIS de LA paire, dans le mode du cycle traité (pairStates/ps sont multiplexés par mode).
  // getTechSignals/getFundamentalSignals sont déjà en cache pour cette paire (calculés ci-dessus). Marqué pour la sonde gel.
  try { if (typeof window !== 'undefined' && window._perfOp) window._perfOp('roster:' + pair); } catch(e) {}
  // [DÉCISION COMMUNE · 27/09/2026] bilan SUR L'AVENIR : les votes pris au cycle précédent de cette paire (et le composite) sont jugés sur le mouvement survenu
  // DEPUIS ; puis les votes de maintenant sont gardés pour le prochain cycle (03 _dcForwardJudge / _dcSnapVotes).
  try { if (typeof _dcForwardJudge === 'function') _dcForwardJudge(pair, ps); } catch(e) {}
  // [SEUIL APPRIS · 27/09/2026] les trades virtuels arrivés à terme (toutes paires) sont jugés net de frais (03 _thJudge)
  try { if (typeof _thJudge === 'function') _thJudge(); } catch(e) {}
  if (typeof runRosterAnalysis === 'function') { try { runRosterAnalysis(pair); } catch(e) {} }
  // [MARCHÉ RÉPARÉ · 30/09/2026] EV / RE : la manche de la paire se solde (bougie de sortie close : chaque part juste paie 1 T$) puis une nouvelle s'ouvre
  // à 50/50 où chaque agent mise SON vote frais de la paire (03 _mktCycle) — avant la photo des votes : le prix de ce cycle en fait partie
  try { if (typeof _mktCycle === 'function') _mktCycle(pair, ps); } catch(e) {}
  try { if (typeof _dcSnapVotes === 'function') _dcSnapVotes(pair, ps, composite); } catch(e) {}
  const _votes  = (ps.roster && ps.roster.votes) || {};
  const _voteOf = a => (typeof _votes[a.id] === 'number') ? _votes[a.id] : 0;

  // [PHASE 1] totalFitness = dénominateur de la sortie « Signal inversé » (oppWeight, plus bas) : fitness des agents QUI
  // VOTENT (signal, hors bots/méta). Les bots votent 0 désormais ; sur S.agents entier le seuil 0.75 devenait inatteignable
  // (21 votants sur 31 agents ≈ 0.68 au maximum) — la sortie serait morte en silence.
  const totalFitness   = S.agents.filter(a => !a.isBot && !a.isMeta).reduce((s,a) => s + (a.fitness||1), 0) || 1;
  const _currentRegime = typeof detectMarketRegime === 'function' ? detectMarketRegime() : 'calm';
  const _signalAgents = S.agents.filter(a => !a.isBot && !a.isMeta);
  const totalContextFit = _signalAgents.reduce((s,a) => s + (typeof getContextualWeight === 'function' ? getContextualWeight(a, _currentRegime) : (a.fitness||1)), 0) || 1;
  let _weightSum = 0;
  const _contribs = _signalAgents.map(a => {
    const raw = _voteOf(a);   // [PHASE 1] vote de l'agent sur CETTE paire (ex : a.score global)
    if(Math.abs(raw) < 0.03) return { w:0, sig:0 };
    const cw = typeof getContextualWeight === 'function' ? getContextualWeight(a, _currentRegime) : (a.fitness||1);
    const convBoost = 1 + Math.pow(Math.abs(raw), 2) * 2;
    const w = cw * convBoost;
    _weightSum += w;
    const sig = Math.sign(raw) * Math.pow(Math.abs(raw), 1.15);
    return { w, sig };
  });
  const agentConsensus = _weightSum > 0
    ? _contribs.reduce((s, c) => s + c.sig * (c.w / _weightSum), 0)
    : 0;

  const lmsrProb  = lmsrP(ps);
  const lmsrScore = (lmsrProb - 0.5) * 2;

  const _sameSign = (a, b) => a === 0 || b === 0 || Math.sign(a) === Math.sign(b);
  const _allAligned = _sameSign(composite, agentConsensus) && _sameSign(agentConsensus, lmsrScore) && _sameSign(composite, lmsrScore);
  const _strongDisagree = !_allAligned &&
    Math.abs(composite) > 0.15 && Math.abs(agentConsensus) > 0.15 &&
    Math.sign(composite) !== Math.sign(agentConsensus);
  const _alignBonus = _allAligned ? 1.20 : (_strongDisagree ? 0.85 : 1.0);
  // [DÉCISION COMMUNE · 27/09/2026] le signal = la DÉCISION COMMUNE : agents, bots (lecture de LA paire × leurs hybrides), composite et LMSR (par le Scalper),
  // chacun pesé par son bilan mesuré (03 _dcConsensus). L'ancienne formule (poids posés à la main) ne sert plus que si le moteur manque.
  const _dcR = (typeof _dcConsensus === 'function') ? _dcConsensus(pair, _voteOf, composite) : null;
  const _rawFinal = _dcR ? _dcR.C : composite*0.30 + agentConsensus*0.50 + lmsrScore*0.20;
  const finalSignal = Math.max(-1, Math.min(1, _dcR ? _dcR.C : _rawFinal * _alignBonus));
  ps._dc = _dcR ? { C: _dcR.C, n: _dcR.n, ts: Date.now() } : null;   // relu par la sortie « bascule » (07)

  let memBias = 0, memBiasCnt = 0;
  // [GO MÉMOIRE · 06/12/2026] la mémoire s'apprend (03m) : à chaque décision, rappel sur plusieurs longueurs, prédictions posées sur la photo des
  // votes (notées au jugement, 03 _dcForwardJudge) ; la poussée = force du rappel × avance PROUVÉE de la mémoire de l'analyste × vote, dans le sens
  // du vote si le souvenir était juste, à l'inverse sinon (avant : 0,08 / −0,05 × |vote| × fitness / 1 500, posés à la main ; le terme « faux »
  // poussait vers la vente quel que soit le sens du vote). RE : l'ancienne poussée sur les 20 derniers souvenirs (rien ne change dans la décision
  // du RE sans porte) ; les prédictions y sont quand même faites et notées.
  const _memNew = (typeof _memDecide === 'function'), _memRE = (S.tradingMode === 'real');
  S.agents.filter(a => !a.isBot && !a.isMeta).forEach(a => {
    const _v = _voteOf(a);   // [PHASE 1] la mémoire compare le vote courant sur CETTE paire (enrichMemory stocke le même vote)
    const _mk = _memNew ? _memDecide(a, pair, _v, ps) : null;
    let recall = null, bias = 0;
    if (_memNew && !_memRE) {
      recall = _mk;
      if (recall) { recall.memory.recalled = (recall.memory.recalled || 0) + 1; bias = recall.strength * _memWeight(a) * (recall.memory.won ? _v : -_v); }
    } else {
      recall = typeof recallMemory === 'function' ? recallMemory(_memNew ? { memory: (a.memory || []).slice(-20) } : a, pair, _v) : null;
      if (recall) bias = (recall.memory.won
        ? recall.strength * _v * 0.08
        : -recall.strength * Math.abs(_v) * 0.05) * ((a.fitness || 1) / 1500);
    }
    if(recall && !(typeof _bdMuet === 'function' && _bdMuet(pair, a))) {   // [GO DISCIPLES · 11/12/2026] quand les bots décident, seule la mémoire d'un disciple assis pousse le signal (12b)
      memBias += bias;
      memBiasCnt++;
      if(tick % 12 === 0) {
        const card = document.getElementById('agcard_' + a.id);
        if(card) { card.classList.add('memory-recall-pulse'); setTimeout(() => card.classList.remove('memory-recall-pulse'), 900); }
      }
    }
  });
  const memBiasFinal = memBiasCnt > 0 ? memBias / memBiasCnt : 0;
  const finalSignalWithMem = Math.max(-1, Math.min(1, finalSignal + memBiasFinal));

  let techBonus = 0;
  if(tech) {
    const dir = finalSignalWithMem > 0 ? 'bull' : 'bear';
    Object.values(tech.signals||{}).forEach(s => { if(s?.signal === dir) techBonus += 0.04; });
    techBonus = Math.min(0.25, techBonus);
  }

  const conviction         = Math.abs(finalSignalWithMem);
  const effectiveConviction = Math.min(1, conviction + techBonus);

  const targetProb = 0.5 + finalSignalWithMem * 0.40;
  const curProb    = lmsrP(ps);
  const nudge      = (targetProb - curProb) * Math.max(0.3, effectiveConviction) * 8;
  // [MARCHÉ RÉPARÉ · 30/09/2026] en EV / RE la décision ne pousse plus le marché vers elle-même (le prix devenait l'écho de la décision) : seules les
  // mises des agents font le prix de la manche (03 _mktCycle) ; décroissance et remise à 50/50 d'une fermeture (plus bas) : AA seulement aussi
  const _mktQ = (typeof _mktOn === 'function') && _mktOn();
  if(!_mktQ && nudge > 0)      ps.qYes = Math.max(10, ps.qYes + nudge);
  else if(!_mktQ && nudge < 0) ps.qNo  = Math.max(10, ps.qNo  - nudge);
  const qTotal = ps.qYes + ps.qNo;
  if(!_mktQ && qTotal > 800) { const r = 200/qTotal; ps.qYes = Math.max(10, ps.qYes*r); ps.qNo = Math.max(10, ps.qNo*r); }

  const adxVal    = raw?.adx?.adx || 20;
  const volCV0    = raw?.stddev?.cv || 0.015;   // [GO SÉANCES LECTURE · 16/12/2026] le bruit BRUT : 20 dernières bougies du pas (08 calcStdDev)
  // [GO SÉANCES LECTURE · 16/12/2026] (Rams 16/12, S38 étape 5 : « Lecture pour les bots ») les bots LISENT la séance : 12f rend l'agitation MESURÉE de la bougie
  // en cours (Asie, Europe, US ; 1 = lecture coupée, S.bdSeances.on = 0) → objectif, stop et perte max (donc les entrées de la chaîne 12e) la suivent ;
  // la mise plus bas aussi (÷ agitation au-dessus de 1). volFilter et la durée du cycle gardent le bruit brut (sinon la séance compterait deux fois).
  let _agS = 1; try { if (typeof _seanceAgit === 'function') { const _a = _seanceAgit(pair); if (typeof _a === 'number' && isFinite(_a) && _a > 0) _agS = _a; } } catch(e) { _agS = 1; }
  const volCV     = volCV0 * _agS;
  // [HORIZONS APPRIS · 27/09/2026] la décision de ce cycle devient un trade virtuel au dernier prix réel, jugé à 15 min, 30 min, 1 h, 2 h et 4 h
  // (tradé ou non), avec la perte max qu'aurait le vrai trade : 2 × stop prévu (même formule que slPctE plus bas), bornée 1,5-3 % (_lossCapSweep)
  // [GO JOUR · 06/12/2026] k = échelle du pas du mode (18d, mesurée ; 15 min = 1) : volCV ramené à 15 min (÷ k), résultat remis à l'échelle (× k) —
  // max(a·k, c·(k + volCV·9)) = k·max(a, c·(1 + (volCV/k)·9)) ; le bruit volCV·140 est déjà à l'échelle du pas. À 15 min : les formules d'avant.
  const _k = (typeof _modeTfScale === 'function') ? _modeTfScale() : 1;
  try {
    if (typeof _thNote === 'function') {
      const _thTp = Math.max(0.6 * _k, effectiveConviction * 3.2 * (_k + volCV * 9));
      const _thSl = Math.max(0.45 * _k, Math.min((volCV * 100) * 1.4, _thTp / 1.4));
      // [SENS CONTRAIRE · 27/09/2026] la perte max qu'aurait le trade CONTRAIRE (jugé à part, jamais tradé) : même formule, avec le bonus des signaux
      // techniques de SON sens (techBonus ci-dessus compte ceux du sens décidé)
      let _thTbC = 0;
      if (tech) { const _dC = finalSignalWithMem > 0 ? 'bear' : 'bull'; Object.values(tech.signals || {}).forEach(s => { if (s?.signal === _dC) _thTbC += 0.04; }); _thTbC = Math.min(0.25, _thTbC); }
      const _thTpC = Math.max(0.6 * _k, Math.min(1, conviction + _thTbC) * 3.2 * (_k + volCV * 9));
      const _thSlC = Math.max(0.45 * _k, Math.min((volCV * 100) * 1.4, _thTpC / 1.4));
      _thNote(pair, finalSignalWithMem, Math.min(3 * _k, Math.max(1.5 * _k, 2 * _thSl)), Math.min(3 * _k, Math.max(1.5 * _k, 2 * _thSlC)));
      // [BILAN AUX HORIZONS · 27/09/2026] les deux trades de la paire — long et short, chacun sa perte max — jugent chaque voix dans SON sens,
      // que la décision soit nulle ou non (03 _vjNote : votes posés par _dcConsensus à ce cycle)
      const _thCapD = Math.min(3 * _k, Math.max(1.5 * _k, 2 * _thSl)), _thCapC = Math.min(3 * _k, Math.max(1.5 * _k, 2 * _thSlC));   // [GO JOUR · 06/12/2026] × k
      if (typeof _vjNote === 'function') _vjNote(pair, finalSignalWithMem > 0 ? _thCapD : _thCapC, finalSignalWithMem > 0 ? _thCapC : _thCapD);
    }
  } catch(e) {}
  // [HORIZONS APPRIS · 27/09/2026] places prises (10g) : le cycle a tourné pour noter la décision (et juger les voix sur l'avenir) — rien ne s'ouvre ni ne se ferme
  // ici ; la décision commune de la paire (ps._dc) est donc à jour : la bascule (07) peut fermer une position non marquée même quand les places sont prises
  // [GO JOUR · 06/12/2026] … sauf la paire qui TIENT une position : elle se gère (bloc botPos plus bas : « Signal inversé », Timeout, hardTime —
  // puis retour, jamais d'ouverture). Avant, places prises = aucune de ces sorties pour personne : à la bougie du jour, trois positions qui stagnent
  // gardaient les trois places des semaines (seuls TP / SL / perte max, sur le prix). EV seulement (10g pose __thNoteOnly).
  if (typeof window !== 'undefined' && window.__thNoteOnly && !(S.openPositions || []).some(p => p && p.pair === pair)) return;
  const adxFilter = adxVal<18?0.75:adxVal<25?0.90:1.0;
  const volFilter = (volCV0/_k)>0.05?0.85:(volCV0/_k)<0.008?1.10:1.0;   // [GO JOUR · 06/12/2026] volatilité ramenée à 15 min (÷ k) : au jour, volCV > 0,05 presque toujours (mise × 0,85 sinon)
  const minConv   = 0.48;

  if(!ps.userCycleSet) {
    // ★ RYTHME (08/07/2026) · le facteur volatilite ecrasait la conviction :
    // en marche nerveux, tc saturait a 120 s sur les 16 paires quel que soit
    // le signal (constate dans les donnees). L'effet volatilite est plafonne
    // a x1.6 : la prudence dans le bruit est conservee, mais une conviction
    // haute accelere enfin le rythme (~40-60 s au lieu de 120 constant).
    const tc=Math.round(Math.max(10,Math.min(300,(1-effectiveConviction*0.65)*Math.min(1.6,1+volCV0*28)*55))/10)*10;   // [GO SÉANCES LECTURE] bruit brut
    if(Math.abs(tc-ps.cycleMax)>=10){
      const prevCycle = ps.cycleMax;
      ps.cycleMax=tc; ps.cycleTimer=Math.min(ps.cycleTimer,ps.cycleMax);
      const pk=pair.replace('/','_');
      const ce=document.getElementById('pcycle_'+pk),fe=document.getElementById('ac2_freq_'+pk),tl=document.getElementById('ac2_thrlbl_'+pk);
      const autoLbl=document.getElementById('ac2_autoind_'+pk);
      if(ce)ce.textContent=fmtDur(ps.cycleMax);if(fe)fe.textContent=fmtDur(ps.cycleMax);
      if(tl)tl.textContent=((ps.threshold||0.65)*100).toFixed(0)+'% · '+fmtDur(ps.cycleMax);
      if(autoLbl){ autoLbl.textContent='🤖 '+fmtDur(tc); autoLbl.style.color='var(--pur)';
        setTimeout(()=>{ if(autoLbl) autoLbl.style.color='var(--t3)'; }, 2000); }
      if(S.cycle % 5 === 0) S.chainLog.push({ icon:'⏱', desc:`Bot ${pair}: cycle ${fmtDur(prevCycle)}→${fmtDur(tc)} · conv. ${(effectiveConviction*100).toFixed(0)}%`, hash:rndHash(), time:nowStr() });
    }
  }

  const adjProb = lmsrP(ps);

  // [S2 · 26/08/2026, ordre Rams] PORTE PAR RÉGIME — l'audit a prouvé que le seuil
  // unique 0.18 laissait le bruit du composite ouvrir en continu en marché plat
  // (270 trades/45h, brut −13$, frais 12$). En CALM le marché ne paie pas les frais :
  // on exige une vraie conviction. L'exploration reste où la volatilité la finance.
  const _mktReg = (typeof detectMarketRegime==='function' ? detectMarketRegime() : 'calm') || 'calm';
  const _gatesHand = (_mktReg==='calm') ? {conv:0.35, dir:0.20}
               : (_mktReg==='volatile'||_mktReg==='volatile_bull'||_mktReg==='volatile_bear') ? {conv:0.18, dir:0.10}
               : {conv:0.25, dir:0.15};   // bull / bear / autres
  // [SEUIL APPRIS · 27/09/2026] en EV / RE, pour OUVRIR, ces portes posées à la main cèdent la place au SEUIL APPRIS (03 _thLevel) : le niveau de
  // conviction à partir duquel les trades virtuels ont prouvé gagner net de frais. Infinity = aucun niveau ne paie → pas d'ouverture. Il remplace les
  // trois bases (conviction, sens, plancher 0,30) ; le coup de pouce anti-stagnation ne l'abaisse pas (ne pas trader quand rien ne paie n'est pas
  // une panne) ; les ajustements par contexte (expectancy, éco, heatmap, news, diversification) s'appliquent comme avant. La sortie « Signal
  // inversé » garde les portes d'avant (le seuil appris ne décide que des ouvertures). Hors EV / RE : inchangé.
  const _thL  = (typeof _thLevel === 'function') ? _thLevel() : null;
  const _thOn = (_thL !== null);
  const _boostHand = (S._convBoost || 0);
  // [GO ORGANISATION · ÉTAPE 3 · 13/12/2026] L'ÉCOLE OUVRE SUR LA DÉCISION DES BOTS. À l'école réelle (AA sur vraies bougies), quand les BOTS décident
  // (12b, pas de repli), la décision commune non muette suffit à ouvrir : |C| ≥ 0,03 (12b VETO : en dessous, une voix « ne dit rien »). Les portes posées
  // à la main (0,35 / 0,25 / 0,18 ; plancher 0,30 ; 0,15) étaient faites pour l'ancienne échelle du consensus ; la décision des bots en reste loin.
  // Mesuré (*app*, backup du serveur 13/12 21:11 UTC rejoué dans la vraie page, rejeu/mesure_ecole_pas.js) : |C| de 0,005 à 0,10 sur les 11 paires
  // → l'école n'a plus ouvert un trade de 17:15 à 21:11 UTC, donc plus rien appris, plus aucune stratégie (12d) à proposer. L'école est virtuelle (Rams
  // 21/11 : « c'est un système de simulation, bloquer […] ça ne sert à rien ») ; elle doit trader pour apprendre. Restent : le gain net après frais
  // (_gainNet ≥ _minNetGain), les ajustements par contexte (expectancy, éco, heatmap, news, diversification), le capital, l'entonnoir 09c.
  // EV et RE : inchangés. Débrancher (réversible) : S.bdRegleAA.ouvre = 0.
  const _ecoleBots = (S.tradingMode === 'sim' && typeof _aaReelle === 'function' && _aaReelle() === true && !!_dcR && _dcR.mode === 'bots' && !(S.bdRegleAA && S.bdRegleAA.ouvre === 0));
  const _VOIX_ECOLE = 0.03;   // 12b VETO
  // [GO CHAÎNE · 14/12/2026] Rams (S40, 14/12 01:08) : « 4. Quand cette procédure est prouvée, améliorée et vérifiée, le RE peut alors commencer des trades
  // réels sur Bitvavo. » En RE, la décision des bots ne devient un ordre Bitvavo QUE par une stratégie VÉRIFIÉE de la chaîne AA → EV → RE (12e _chaine.pourRE :
  // LONG — Bitvavo au comptant, pas de short par l'API —, conviction des bots ≥ celle de la stratégie, accord de l'EV / de l'AA si elle l'exige, prouvée au
  // coût Bitvavo puis vérifiée sur les décisions nouvelles du RE). Sa preuve tient lieu du seuil appris, des « bases solides » et du gain estimé : la décision
  // des bots non muette suffit, comme à l'école ; le capital, l'entonnoir 09c et l'exécuteur 19g (lié, ARMÉ) restent. Sans stratégie vérifiée : le RE
  // n'ouvre pas (S.bdChaine.seul = 0 rend l'ancienne voie). AA / EV : rien ne change.
  const _reCh = (S.tradingMode === 'real' && !!_dcR && _dcR.mode === 'bots' && Number(_dcR.C) > 0 && finalSignalWithMem > 0 && typeof window !== 'undefined' && window._chaine && typeof window._chaine.pourRE === 'function')
    ? window._chaine.pourRE(pair, Number(_dcR.C)) : null;
  const _reChOK = !!(_reCh && _reCh.ok);
  const _reChSeul = (S.tradingMode === 'real' && typeof window !== 'undefined' && !!window._chaine && typeof window._chaine.seul === 'function' && window._chaine.seul() === true);
  // [GO ARGENT EV · 18/12/2026] Rams (18/12 22:18) : « Fo argent ev ». L'EV OUVRE SUR LA DÉCISION DES BOTS AU PAS OÙ LES PORTES N'ONT JAMAIS ÉTÉ MESURÉES.
  // L'EV est libre (Rams 21/11 ; 18b : le seuil appris rend null en EV) : elle prenait donc les portes posées à la main pour 15 min — par régime
  // 0,35 / 0,25 / 0,18 (26/08), plancher 0,30 (05/07), 0,15 — alors qu'elle décide une fois par JOUR depuis le 17/12 (S47). Mesuré (*app*, backup
  // du serveur 18/12 21:20 UTC, rejeu/plancher_ev.py, coût Bitvavo de la paire) : 142 décisions du jour, AUCUNE ≥ 0,30 ; au plus 125 bloquées entre
  // 0,03 et 0,30 (le bonus technique n'est pas noté) ; celles des seuls BOTS (77 décisions, les autres sont de l'ancien décideur) : net virtuel
  // +0,56 %/trade à 1 j, n 51, 5 jours indépendants dont 3 positifs (témoin sens contraire −1,32 %) ; les 17 muettes (< 0,03) : −0,74 %. Pas une
  // preuve (5 jours, un marché qui baisse) : l'EV est virtuelle, elle trade pour apprendre — les bots et leurs disciples sont jugés et payés sur les
  // trades fermés (12b), les stratégies rangées (12d). La garde « Volatilité anormale » (03 security_v1) suit : cv ramené à 15 min en EV.
  // Comme l'école (13/12) : à un pas autre que 15 min (18d _tfKey ; 5 min compte comme 15 min) et quand les BOTS décident (12b,
  // pas de repli), la décision commune non muette (|C| ≥ 0,03, 12b VETO) suffit ; restent le gain net estimé, les ajustements par contexte
  // (expectancy de la paire au pas de l'EV, éco, heatmap, news, diversification), le capital, les 3 places et l'entonnoir 09c (corrélation, volume).
  // À 15 min : rien ne change. RE : rien ne change (il suit le Bot Tendance, S47). Débrancher (réversible) : S.paperRealConfig.voieBots = 0.
  const _evBots = (S.tradingMode === 'paperReal' && !!_dcR && _dcR.mode === 'bots' && typeof _tfKey === 'function' && typeof _modeTf === 'function'
    && _tfKey(_modeTf()) !== '15m' && !(S.paperRealConfig && S.paperRealConfig.voieBots === 0));
  const _voieBots = _ecoleBots || _reChOK || _evBots;
  const _boost = (_thOn || _voieBots) ? 0 : _boostHand;
  const _gates = _voieBots ? {conv:_VOIX_ECOLE, dir:_VOIX_ECOLE} : _thOn ? {conv:_thL, dir:_thL} : _gatesHand;
  // [S3+ · 03/09/2026, NET 06/09/2026] PORTE D'EXPECTANCY PAR PAIRE — le système possédait l'historique
  // de chaque paire sans le consulter à l'ouverture (PEPE : 114 trades, −17,9$, rouvert sans cesse).
  // Les 20 dernières clôtures de LA paire, dans LE mode courant, décident — NETTES de frais (source unique
  // 10e6 : brut % de la mise − coût aller-retour taker+slippage×2 + funding×3) : expectancy nette < 0
  // → la paire doit prouver +0,10 de conviction en plus. Même déclencheur que la demi-mise 09c.
  // Moins de 10 clôtures = neutre. Une paire qui perd NET doit convaincre davantage.
  // [GO ORGANISATION · ÉTAPE 3 · 13/12/2026] à l'école, l'histoire nette de la paire se lit sur SON terrain : les seules clôtures prises depuis que la paire
  // décide sur son pas actuel (ps._pasDepuis, posé ici au 1er passage puis à chaque changement de pas, sauvé avec la paire ; filtre : 10e6). Mesuré (backup 13/12 21:11 UTC) :
  // les 11 paires portaient une expectancy négative (−0,01 à −0,60 % net) faite sur 5 min et bougies fabriquées → +0,10 et +0,12 de conviction exigés
  // sur 1 h. Moins de 10 clôtures sur le terrain : neutre, comme partout (10e6).
  if (_ecoleBots && (!ps._pasDepuis || ps._pasDepuis.tf !== (ps._pas || null))) ps._pasDepuis = { tf: ps._pas || null, t: Date.now() };   // lu par 10e6 _pairNetExpectancy (école)
  const _netExp     = _pairNetExpectancy(ps, pair);   // [GO RÉEL · 07/12/2026] + la paire : en RE, coût Bitvavo de CETTE paire
  const _expPenalty = (_netExp && _netExp.netPct < 0) ? 0.10 : 0;
  // [P1 · 05/09/2026] BRIQUE 1 DU PONT — BONUS DE DIVERSIFICATION : si le pari candidat
  // (sens du signal) est anti-corrélé (< −0.80, corrélation effective = Pearson des
  // retours × sens) à une position ouverte, il diversifie le livre : il doit convaincre
  // 0.03 de moins (porte par régime ET plancher 0.30 ci-dessous). Évalué seulement quand
  // la paire n'a pas de position (une position ouverte se GÈRE, elle ne s'ouvre pas :
  // le sens de clôture sigRev reste intact). Le REFUS du doublon (> +0.80) vit dans
  // l'entonnoir unique 09c, traversé par tous les chemins d'ouverture bot.
  const _corrG = (S.openPositions || []).some(p => p && p.pair === pair)
    ? { veto: false, bonus: 0, corr: null, withPair: null, withSide: null }
    : _corrGateForOpen(pair, finalSignalWithMem > 0 ? 'long' : 'short');
  const _corrBonus = _corrG.bonus || 0;
  // [P2 · 06/09/2026] BRIQUE 2 DU PONT — MALUS CALENDRIER ÉCO : dans la fenêtre ±2 h d'une
  // annonce à impact FORT (FOMC, CPI, expiration Deribit — dates officielles, source unique
  // 10e2), le bruit d'annonce se déguise en signal : la paire doit convaincre 0.10 de plus
  // (porte par régime ET plancher 0.30). Le refus total des 30 dernières minutes vit en 09c.
  const _ecoG = _ecoGateForOpen();
  const _ecoMalus = _ecoG.malus || 0;
  // [P3 · 06/09/2026] BRIQUE 3 DU PONT — DELTA HEATMAP HORAIRE : le créneau courant (heure locale)
  // a une histoire (S.heatmap.byHour, ≥ 20 trades) ; froid (WR < 40 %) → +0.08, d'or (WR ≥ 60 %,
  // pnl > 0) → −0.03, sur la porte par régime ET le plancher 0.30. Source unique 10e3.
  const _heatG = _heatGateForOpen();
  const _heatDelta = _heatG.delta || 0;
  // [P7 · 06/09/2026] BRIQUE 7 DU PONT — DELTA NEWS NLP : les news des 24 h sur LA paire (source unique 10e7,
  // ≥ 5 articles scorés), lues dans le SENS du pari : contre lui → +0.05 / +0.08, pour lui → −0.02.
  const _newsG = _newsGateForOpen(pair, finalSignalWithMem > 0 ? 'long' : 'short');
  const _newsDelta = _newsG.delta || 0;
  const convGate = effectiveConviction >= (_gates.conv + _expPenalty + _ecoMalus + _heatDelta + _newsDelta - _corrBonus - _boost);
  const dirGate  = Math.abs(finalSignalWithMem) >= (_gates.dir - _boost * 0.5);
  const lmsrAlignBuy  = adjProb > 0.50;
  const lmsrAlignSell = adjProb < 0.50;
  const convOverride  = effectiveConviction > 0.40;   // [S2] 0.25→0.40 : le LMSR ne se contourne qu'en vraie conviction

  // [DÉCISION COMMUNE · 27/09/2026] plus d'alignement LMSR exigé : le LMSR n'est plus qu'une voix (celle du Scalper), pesée par son bilan dans la décision commune
  const isBuy  = finalSignalWithMem > 0 && convGate && dirGate && (_dcR ? true : (lmsrAlignBuy  || convOverride));
  const isSell = finalSignalWithMem < 0 && convGate && dirGate && (_dcR ? true : (lmsrAlignSell || convOverride));
  // [SEUIL APPRIS · 27/09/2026] sens pour la sortie « Signal inversé » d'une position ouverte : la règle d'AVANT (portes par régime + coup de pouce) —
  // identique à isBuy / isSell hors EV / RE ; en EV / RE, une position ouverte reste coupée sur un vrai retournement même quand le seuil est fermé
  const _revConv = effectiveConviction >= (_gatesHand.conv + _expPenalty + _ecoMalus + _heatDelta + _newsDelta - _corrBonus - _boostHand);
  const _revDir  = Math.abs(finalSignalWithMem) >= (_gatesHand.dir - _boostHand * 0.5);
  const _revBuy  = finalSignalWithMem > 0 && _revConv && _revDir && (_dcR ? true : (lmsrAlignBuy  || convOverride));
  const _revSell = finalSignalWithMem < 0 && _revConv && _revDir && (_dcR ? true : (lmsrAlignSell || convOverride));
  const action = isBuy ? 'buy' : isSell ? 'sell' : 'hold';
  ps.lastAction = action;
  if(action==='hold'){if(!ps.holdStartTs)ps.holdStartTs=Date.now();}else{ps.holdStartTs=0;}

  // [S2 · 26/08/2026] Le « pull » agents←signal est SUPPRIMÉ : il tirait chaque agent
  // vers le composite toutes les 6 s, alors que le composite intègre le consensus des
  // agents (LMSR 14% + _agCons) → boucle auto-réalisatrice fabriquant un faux accord.
  // L'apprentissage légitime des agents passe par learnFromOutcome (résultats réels),
  // jamais par imitation du signal. Le consensus redevient une information.

  const manualPos=S.openPositions.find(p=>p.pair===pair&&p.auto!==true);
  if(manualPos){
    const mPnl=manualPos.side==='long'
      ?((ps.price-manualPos.entryPrice)/manualPos.entryPrice*100)
      :((manualPos.entryPrice-ps.price)/manualPos.entryPrice*100);
    // [DÉCISION COMMUNE · 27/09/2026] plus de jugement des agents sur le P&L d'une position manuelle (un mouvement déjà vu) : le bilan se prend sur l'avenir
    return;
  }

  const botPos=S.openPositions.find(p=>p.pair===pair&&p.auto===true);
  if(botPos){
    const posDir=botPos.side==='long'?1:-1;
    const sigDir=_revBuy?1:_revSell?-1:0;   // [SEUIL APPRIS · 27/09/2026] règle d'avant (voir _revBuy) : le seuil appris ne décide que des ouvertures
    const pnlPct=botPos.side==='long'
      ?((ps.price-botPos.entryPrice)/botPos.entryPrice*100)
      :((botPos.entryPrice-ps.price)/botPos.entryPrice*100);
    _posMark(botPos, ps.price);   // [GO LEVIER · 18/10/2026] (ETAT n° 29) P&L latent = ce que closePosition réaliserait (02 : exposition, perte bornée à la mise) — avant sur la mise

    const tpPct=Math.max(1.2*_k,effectiveConviction*4.5*(_k+volCV*8));   // [GO JOUR · 06/12/2026] à l'échelle du pas (k, plus haut)
    const slPct=Math.max(0.6*_k,tpPct*0.35);
    // [1b-a · 14/09/2026] les cibles TP/SL (conviction + volatilité DU MOMENT) sont calculées ici et ÉCRITES sur la
    // position ; la vérification prix (TP, SL, breakeven) tourne dans le battement, à chaque tick, dans
    // _botExitSweep ci-dessous — plus seulement à la résolution (en EV/RE : seulement quand une bougie Binance se
    // ferme → série figée = aucune sortie, jamais ; audit 14/09). Ici ne restent que les sorties qui ont besoin
    // du roster ou du cycle : « Signal inversé », timeout, hardTime.
    botPos._tpPct=tpPct; botPos._slPct=slPct;

    const sigRev=sigDir!==0&&sigDir!==posDir&&effectiveConviction>0.65;
    botPos._holdCycles=(botPos._holdCycles||0)+1;
    const minHoldMet = botPos._holdCycles >= 5;
    const maxHold=Math.ceil(8/Math.max(0.1,effectiveConviction))*((S.tradingMode==='sim'&&typeof _posTfTime==='function')?_posTfTime(botPos):1);   // [GO ORGANISATION · 13/12/2026] l'AA : durée tenue à l'échelle du pas de SA position (18d, en bougies de 15 min ; relecture séparée) — EV / RE inchangés
    // ★ LAISSER COURIR (06/07/2026) · le timeout fermait au chrono QUEL QUE SOIT
    // le P&L : 13 sorties/41 quasi nulles, gain moyen plafonne a +0.4 % alors que
    // le TP vise 0.6-1.2 % — l'edge brut (+0.29 $) etait mange par les frais.
    // Desormais le timeout ne coupe plus une position EN MARCHE vers son objectif
    // (au-dela de 45 % du TP, le breakeven-stop la protege deja : elle ne peut
    // plus repasser rouge). Il ne recycle que les positions qui STAGNENT.
    const timeClose=botPos._holdCycles>=maxHold && pnlPct < tpPct*0.45;
    // garde-fou absolu : rien ne vit plus de 3x maxHold (marche vraiment figee)
    const hardTime=botPos._holdCycles>=maxHold*3;
    // [PHASE 1] sortie « Signal inversé » : poids des agents qui votent CONTRE la position SUR CETTE paire (ex : a.score global,
    // où les bots comptaient avec leur score de statut) ; bots/méta sans vote (0) ne pèsent plus au numérateur.
    // [GO DISCIPLES · 11/12/2026] seuls les bots votent : la part du poids des BOTS qui votent contre la position (12b _bdOpp) ; règle débranchée ou aucun bot avec un poids (null) : le calcul d'avant
    const oppWeight=(typeof _bdOpp==='function'&&_bdOpp(pair,posDir)!==null)?_bdOpp(pair,posDir):S.agents.filter(a=>{const _va=_voteOf(a);const ad=_va>0.05?1:_va<-0.05?-1:0;return ad!==0&&ad!==posDir;}).reduce((s,a)=>s+(a.fitness||1),0)/totalFitness;
    const consRev=oppWeight>0.75&&effectiveConviction>0.55;

    const canBotClose = S.botAutoMode !== false;
    // [HORIZONS APPRIS · 27/09/2026] une position ouverte sur un horizon prouvé (botPos._thX) n'est pas fermée par le cycle : elle sort à son horizon (_botExitSweep)
    if(canBotClose && !botPos._thX && minHoldMet && (sigRev||timeClose||hardTime||consRev)){
      const why=(sigRev||consRev)?'Signal inversé':'Timeout';
      closePosition(botPos.id,true);
      // [DOUBLE JUGEMENT · 26/09/2026] plus de second jugement ici : closePosition (02) vient de juger les agents (source 'position', décroissance 1,3) — l'appel 'trade' qui suivait comptait le même trade DEUX fois (fitness, compétence par paire, souvenirs, régime)
      showToast(`${pnlPct>=0?'💰':'📉'} Bot ${pair} ${why} · ${pnlPct>=0?'+':''}${pnlPct.toFixed(2)}%`);
      if (!_mktQ) { ps.qYes=100+Math.floor(Math.random()*20); ps.qNo=100+Math.floor(Math.random()*20); }   // [MARCHÉ RÉPARÉ · 30/09/2026] AA seulement
    }   // [DÉCISION COMMUNE · 27/09/2026] plus de jugement sur le P&L déjà vu d'une position ouverte : jugée à sa fermeture, sur les votes de son OUVERTURE (02)
    S.totalTrades=Object.values(S.pairStates).reduce((s,p)=>s+p.totalTrades,0);
    S.winTrades=Object.values(S.pairStates).reduce((s,p)=>s+p.winTrades,0);
    if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100);
    return;
  }

  if(action==='hold' || effectiveConviction < (_voieBots ? _VOIX_ECOLE : 0.15)) {   // [ÉTAPE 3] l'école : la décision des bots non muette ; [GO CHAÎNE] le RE par une stratégie vérifiée
    // [P2] la porte par régime a-t-elle fermé À CAUSE du malus éco ? (passe sans, refusé avec)
    if(_ecoMalus > 0 && finalSignalWithMem !== 0 && !convGate && dirGate &&
       effectiveConviction >= (_gates.conv + _expPenalty + _heatDelta + _newsDelta - _corrBonus - _boost)) _ecoMalusTrace(pair, _ecoG);
    // [P3] la porte par régime a-t-elle fermé À CAUSE du créneau froid ? (passe sans, refusé avec)
    if(_heatDelta > 0 && finalSignalWithMem !== 0 && !convGate && dirGate &&
       effectiveConviction >= (_gates.conv + _expPenalty + _ecoMalus + _newsDelta - _corrBonus - _boost)) _heatTrace(pair, _heatG, false);
    // [P7] la porte par régime a-t-elle fermé à CAUSE des news contre le pari ? (passe sans, refus avec)
    if(_newsDelta > 0 && finalSignalWithMem !== 0 && !convGate && dirGate &&
       effectiveConviction >= (_gates.conv + _expPenalty + _ecoMalus + _heatDelta - _corrBonus - _boost)) _newsTrace(pair, _newsG, false);
    // [DÉCISION COMMUNE · 27/09/2026] plus de jugement sur le mouvement de la bougie en cours (le vote l'avait déjà vu) : _dcForwardJudge juge le cycle précédent
    if (!_mktQ) { ps.qYes = Math.max(20, 100 + (ps.qYes - 100) * 0.95); ps.qNo = Math.max(20, 100 + (ps.qNo - 100) * 0.95); }   // [MARCHÉ RÉPARÉ · 30/09/2026] AA seulement
    return;
  }

  const _fc      = S.feeConfig;
  const _reg     = S.taxConfig.regions[S.taxConfig.region];
  // [GO RÉEL · 07/12/2026] en RE, le coût d'un aller-retour chez Bitvavo pour CETTE paire (10e6 _coutRePct, en %) ; pas de marché Bitvavo → aucune
  // ouverture (coût infini : le gain net ne passe jamais ; 09c la refuse aussi). AA / EV : le barème de l'app, comme avant.
  const _cRe     = ('real' === S.tradingMode && typeof _coutRePct === 'function') ? _coutRePct(pair) : undefined;
  const _feePct  = (_cRe === undefined) ? (_fc.takerRate + _fc.slippage) * 2 + _fc.fundingRate * 3 : (_cRe === null ? Infinity : _cRe / 100);
  // Taux fiscal réellement applicable (régime normal/spéculatif détecté) — cohérent recordFees
  const _frBE = (typeof detectFiscalRegime === 'function') ? detectFiscalRegime() : { rate:(_reg?.rate||0), inclusion:(_reg?.inclusion||0) };
  const _taxPct  = (_frBE.inclusion||0) * (_frBE.rate||0);
  // RENTABILITÉ RÉELLE : la taxe frappe le GAIN, pas la conviction.
  // On estime le gain visé (TP), on retire les frais (aller-retour, sur le notionnel)
  // puis l'impôt sur le gain restant, et on exige un gain NET minimum.
  // (L'ancien _breakEven = _feePct + _taxPct comparait une conviction 0-1 à un taux
  //  d'imposition, ce qui bloquait quasi tout trade en régime spéculatif.)
  const _breakEven = _feePct + _taxPct;
  // ── BOT FISCAL · avis d'optimisation des frais PAR PAIRE (consulté par le décisionnaire) ──
  // Estime le TP visé pour évaluer le poids des frais+taxes ; durcit le seuil si défavorable.
  // Optimise sans interdire : un signal très fort peut toujours passer.
  let _fiscalSeuilFactor = 1.0;
  try {
    if (typeof fiscalBotAdvicePerPair === 'function') {
      const _tpGuess = Math.max(0.6 * _k, effectiveConviction * 3.2 * (_k + volCV * 9)); // même formule que tpPctE
      const _adv = fiscalBotAdvicePerPair(pair, _tpGuess);
      _fiscalSeuilFactor = _adv.seuilFactor || 1.0;
      if (_adv.advice === 'défavorable' && (S.cycle % 8 === 0)) {
        S.chainLog.push({ icon:'💎', desc:`Bot Fiscal ${pair} · ${_adv.reason} · seuil durci ×${_fiscalSeuilFactor.toFixed(2)}`, hash:rndHash(), time:nowStr() });
        if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
      }
    }
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  // Gain visé (même formule que le TP réel tpPctE plus bas), en fraction.
  const _tpFrac     = Math.max(0.6 * _k, effectiveConviction * 3.2 * (_k + volCV * 9)) / 100;
  // Gain net espéré = gain - frais aller-retour - impôt sur le gain net de frais.
  const _gainAfterFees = _tpFrac - _feePct;
  const _gainNet       = _gainAfterFees - Math.max(0, _gainAfterFees) * _taxPct;
  // Seuil de gain net minimum, durci par l'avis du bot fiscal (optimise sans interdire).
  const _minNetGain    = _reChOK ? -Infinity : 0.0015 * _fiscalSeuilFactor;   // 0.15% net de base ; [GO CHAÎNE · 14/12/2026] stratégie vérifiée : son net MESURÉ au coût Bitvavo remplace le gain estimé
  // ★ AGRESSIVITE (05/07/2026, validee par Rams : "plus de trades") ·
  // Seuil plein 0.40 -> 0.30 avec ZONE EXPLORATOIRE : entre 0.30 et 0.40 le bot
  // trade a MISE REDUITE (50->100% progressif). Justification : les pertes des
  // trades a conviction 26-36% venaient du SL place DANS le bruit (corrige depuis,
  // et encore elargi ci-dessous) ; les signaux reels tournent a 26-36% -> le 0.40
  // rejetait la quasi-totalite (9 trades en 3 jours) et neutralisait l'anti-
  // stagnation (_convBoost n'atteignait jamais ce gate). Demi-mise = plus de
  // trades + plus d'apprentissage reel, risque par trade contenu.
  // ★ REGLES REEL v2 (Rams 05/07) · en Reel, pas de zone exploratoire ni de
  // paris : ouverture seulement a conviction PLEINE (>= 0.40) ET sur une paire
  // dont l'expectancy APPRISE est positive NETTE de frais (20 dernieres clotures
  // AA + EV, source unique 10e6 _learnedNetUsd) — "tenter une session gagnante
  // avec des bases solides". Moins de 10 clotures apprises = pas de base = pas d'ouverture.
  if (S.tradingMode === 'real') {
    var _reSolid = false;
    if (effectiveConviction >= 0.40 && !_reChSeul) {   // [GO CHAÎNE · 14/12/2026] point 4 de Rams : la chaîne seule mène au réel — hors d'elle, pas de « bases solides »
      var _learnedNet = null;
      try { _learnedNet = _learnedNetUsd(pair); } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
      _reSolid = !!(_learnedNet && _learnedNet.netUsd > 0);
    }
    if (!_reSolid && !_reChOK) {   // [GO CHAÎNE] la stratégie vérifiée (prouvée au coût Bitvavo) tient lieu de « bases solides »
      learnFromOutcome('cycle', 0, pair);
      if (!_mktQ) { ps.qYes = Math.max(20, 100 + (ps.qYes - 100) * 0.95); ps.qNo = Math.max(20, 100 + (ps.qNo - 100) * 0.95); }   // [MARCHÉ RÉPARÉ · 30/09/2026] AA seulement
      return;
    }
  }
  // ═══ DISJONCTEUR PAR PAIRE (26/07/2026) ═══
  // Constat sur 251 trades : SOL (-0.536 %/trade), AVAX (-0.370), DOGE (-0.264)
  // et ETH (-0.444) concentrent 89 % des pertes — le bot avait leur esperance
  // dans ses propres donnees sans jamais s'en servir pour moduler son engagement.
  // NET 06/09 : l'esperance lue est NETTE de frais (10e6, 20 dernieres clotures
  // du mode, >= 10). Une paire dont l'esperance nette est nettement negative doit fournir
  // une conviction plus forte, et n'engage qu'un quart de la mise (mode
  // observation : l'ecole continue d'apprendre, le portefeuille ne paie plus).
  // Reversible seul : des que l'esperance repasse au-dessus du seuil, tout
  // revient a la normale — aucune paire n'est bannie.
  // ALLOCATION PAR QUALITE (demande Rams 26/07 : "optimiser les mises au
  // maximum") : le capital ne doit pas etre disperse uniformement — il va la ou
  // le bot GAGNE. Trois regimes, tous fondes sur l'esperance apprise :
  //   esperance < -0.15 %/trade  -> observation : quart de mise, conviction +0.12
  //   esperance > +0.03 %/trade  -> conviction prouvee : mise x1.8
  //   entre les deux             -> mise normale
  // Le plafond global (compte moins la couverture des frais) borne toujours
  // l'ensemble : concentrer n'est pas sur-engager.
  var _pairExp = 0, _pairWatch = false, _pairGood = false;
  if (_netExp) {
    _pairExp   = _netExp.netPct;
    _pairWatch = _pairExp < -0.15;
    _pairGood  = _pairExp > 0.03;
  }
  window._pairWatchMult = _pairWatch ? 0.25 : (_pairGood ? 1.8 : 1);
  const _convFloor = ((_voieBots ? _VOIX_ECOLE : (_thOn ? _thL : 0.30)) - Math.min(0.04, _boost * 0.5)) + (_pairWatch ? 0.12 : 0) - _corrBonus + _ecoMalus + _heatDelta + _newsDelta;
  // [P1] le bonus a-t-il été DÉCISIF ? (le trade passe avec, il n'aurait pas passé sans)
  const _corrDecisive = _corrBonus > 0 && (
    effectiveConviction < (_gates.conv + _expPenalty + _ecoMalus + _heatDelta + _newsDelta - _boost) ||
    effectiveConviction < (_convFloor + _corrBonus));
  // [P3] le créneau d'or a-t-il été DÉCISIF ? (le trade passe avec, il n'aurait pas passé sans)
  const _heatDecisive = _heatDelta < 0 && (
    effectiveConviction < (_gates.conv + _expPenalty + _ecoMalus + _newsDelta - _corrBonus - _boost) ||
    effectiveConviction < (_convFloor - _heatDelta));
  // [P7] les news pour le pari ont-elles été DÉCISIVES ? (le trade passe avec, il n'aurait pas passé sans)
  const _newsDecisive = _newsDelta < 0 && (
    effectiveConviction < (_gates.conv + _expPenalty + _ecoMalus + _heatDelta - _corrBonus - _boost) ||
    effectiveConviction < (_convFloor - _newsDelta));
  if(_gainNet < _minNetGain || effectiveConviction < _convFloor) {
    // [P2] le plancher a-t-il fermé À CAUSE du malus éco ?
    if(_ecoMalus > 0 && _gainNet >= _minNetGain && effectiveConviction >= (_convFloor - _ecoMalus)) _ecoMalusTrace(pair, _ecoG);
    // [P3] le plancher a-t-il fermé À CAUSE du créneau froid ?
    if(_heatDelta > 0 && _gainNet >= _minNetGain && effectiveConviction >= (_convFloor - _heatDelta)) _heatTrace(pair, _heatG, false);
    // [P7] le plancher a-t-il fermé à CAUSE des news contre le pari ?
    if(_newsDelta > 0 && _gainNet >= _minNetGain && effectiveConviction >= (_convFloor - _newsDelta)) _newsTrace(pair, _newsG, false);
    learnFromOutcome('cycle', 0, pair);
    if (!_mktQ) { ps.qYes = Math.max(20, 100 + (ps.qYes - 100) * 0.95); ps.qNo = Math.max(20, 100 + (ps.qNo - 100) * 0.95); }   // [MARCHÉ RÉPARÉ · 30/09/2026] AA seulement
    return;
  }
  if(!ps.userCycleSet) {
    // ★ (05/07) la taxe est DEJA comptee dans _gainNet ci-dessus : la garder aussi
    // dans le seuil LMSR = double comptage qui poussait threshold au plafond en
    // regime speculatif. Le seuil ne depend plus que des frais reels + conviction.
    const optThr = Math.min(0.65, Math.max(0.52, 0.50 + _feePct * 6 + effectiveConviction * 0.10));
    if(Math.abs(optThr - (ps.threshold||0.65)) > 0.02) {
      ps.threshold = Math.round(optThr * 100) / 100;
      const _pk2 = pair.replace('/','_');
      const _thl = document.getElementById('ac2_thrlbl_'+_pk2);
      if(_thl) _thl.textContent = (ps.threshold*100).toFixed(0)+'% · '+fmtDur(ps.cycleMax);
    }
  }
  const side = action==='buy'?'long':'short';
  // ★ MISES PROPORTIONNELLES (06/07/2026, constat Rams) · l'ancien plancher
  // FIXE de 10 $ ecrasait tout le calcul : sur un compte de ~52 $, chaque mise
  // = 20 % du capital quel que soit le contexte. Desormais le plancher est
  // RELATIF (5 % du compte, minimum absolu 2 $ pour rester au-dessus des
  // frais) — les mises suivent ton argent, a la baisse comme a la hausse.
  // Si tu regles une mise par paire dans l'UI (ps.stake > 0), elle est respectee.
  // FIX 08/07 : le stake "10" est le DEFAUT D'EPOQUE pose sur toutes les
  // paires (16/16 dans les donnees), PAS un choix utilisateur — il est ignore
  // et le plancher proportionnel s'applique. Toute AUTRE valeur > 0 = reglage
  // volontaire, respecte tel quel.
  // ═══ ENGAGEMENT QUASI-TOTAL (politique Rams, renforcee le 26/07) ═══
  // "le bot mise la totalite presque, pas d'argent qui dort dans le compte".
  // La mise n'est plus un petit pourcentage fixe : c'est la PART DU CAPITAL
  // LIBRE revenant a cette paire. Capital libre = compte moins la couverture
  // des frais, moins ce qui est deja engage. Divise par les emplacements encore
  // ouverts (plancher 2 : une seule paire eligible peut prendre la moitie).
  // Le reglage de mise de l'UI (ps.stake) devient un PLANCHER, plus un plafond.
  // La qualite de la paire module ensuite (x1.8 gagnante / x0.25 perdante).
  var _stkBase;
  try {
    var _acc   = S.tradingAccount || 0;
    var _capT  = Math.max(0, _acc - Math.max(1, _acc * 0.02));
    var _eng   = (S.openPositions || []).reduce(function(a, p){ return a + (Number(p.stakeUsdt) || 0); }, 0);
    var _free  = Math.max(0, _capT - _eng);
    var _held  = {};
    (S.openPositions || []).forEach(function(p){ if (p && p.pair) _held[p.pair] = 1; });
    // [PAIRES VIVANTES · 10/10/2026] les emplacements = les paires VIVANTES sans position. Avant, la paire retirée en était un : la part du capital libre était
    // divisée par 13 au lieu de 12 (backup du 10/10 : 81,3 $ au lieu de 88,1 $ en EV).
    var _slots = _livePairs().filter(function(k){ return !_held[k]; }).length;
    var _share = _free / Math.max(2, _slots);
    var _floor = (ps.stake && ps.stake > 0) ? ps.stake : 0;
    _stkBase = Math.max(_floor, _share);
  } catch(e) { _stkBase = Math.max(2, (S.tradingAccount || 0) * 0.05); }
  const stakeBase = _stkBase * (window._pairWatchMult || 1);
  const lmsrBonus  = (action==='buy' && adjProb > 0.52) || (action==='sell' && adjProb < 0.48) ? 1.20 : 1.0;
  const kellyFrac  = Math.min(0.15, effectiveConviction * 0.35);
  const maxStake   = S.tradingAccount * kellyFrac * lmsrBonus;
  const convScale  = 0.40 + (0.60 * effectiveConviction);
  // ── Throttle par PERFORMANCE de paire ──────────────────────────────────────
  //   On mise MOINS sur les paires qui perdent durablement (signal = expectancy
  //   NETTE % de la mise par trade, 10e6, 20 dernieres clotures du mode, >= 10).
  //   Asymetrique securite : reduit les perdantes (plancher 0.35, jamais coupe ->
  //   continue d'apprendre), ne booste JAMAIS les gagnantes (plafond 1.0).
  //   Ex. : -0.61 %/tr net -> x0.70, -1.19 % -> x0.41 ; les gagnantes restent a x1.0.
  let _perfMult = 1.0;
  if (_netExp) _perfMult = Math.max(0.35, Math.min(1.0, 1 + _netExp.netPct * 0.5));
  // Mise progressive de la zone exploratoire : 50% a 0.30, 100% a partir de 0.40.
  const _convStakeMult = effectiveConviction >= 0.40 ? 1.0
    : Math.max(0.5, 0.5 + 0.5 * (effectiveConviction - 0.30) / 0.10);
  const stakeRaw   = Math.max(stakeBase, maxStake * convScale) * _perfMult * _convStakeMult;
  let   stakeUsdt  = Math.round(stakeRaw*adxFilter*volFilter*10)/10;
  // ★ POLITIQUE DE CAPITAL (edictee par Rams 06/07/2026) ·
  // (A) QUASI-TOTALITE INVESTIE : l'argent du compte trading travaille — on ne
  //     garde que la couverture des frais de cloture (2 % du compte, min 1 $).
  //     Remplace le cap 50 % : "si y a de l'argent, pourquoi pas l'investir".
  // (C) LEVIER si le bot manque de fonds ET analyse favorable >= 85 % : la mise
  //     passe telle quelle, le chemin d'emprunt existant (09c) finance le
  //     manque via borrowLeverage — rembourse a la cloture, interets comptes.
  //     Respecte la protection existante : jamais d'emprunt si l'index levier
  //     utilisateur est a x0.
  window._levOpenOK = false;
  try {
    const _t = S.tradingAccount || 0;
    const _capExpo = Math.max(0, _t - Math.max(1, _t * 0.02));
    const _levOK = effectiveConviction >= 0.85 && (S.leverage || 0) >= 1;
    // FIX 08/07 : l'exposition deja ENGAGEE se soustrait du plafond — la
    // version du 06/07 l'avait perdue en remplacant le cap 50 % (le plafond
    // etait devenu par-trade au lieu de global).
    const _engaged = (S.openPositions || []).reduce(function(sum, p){ return sum + (Number(p.stakeUsdt) || 0); }, 0);
    const _room = Math.max(0, _capExpo - _engaged);
    if (_room < 2 && !_levOK) {
      learnFromOutcome('cycle', 0, pair);
      return;
    }
    if (stakeUsdt > _room && !_levOK) stakeUsdt = Math.round(_room * 10) / 10;
    if (stakeUsdt < 2 && !_levOK) {
      learnFromOutcome('cycle', 0, pair);
      return;
    }
    window._levOpenOK = _levOK;
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
  
  let finalStake = stakeUsdt;
  if (S.tradingMode === 'paperReal' && typeof _checkPaperRealStakeLimit === 'function') {
    finalStake = _checkPaperRealStakeLimit(stakeUsdt, pair, side);
  }
  // [GO SÉANCES LECTURE · 16/12/2026] mise ÷ agitation de la séance quand elle dépasse 1 (12f : risque en $ constant, le stop s'élargit d'autant), APRÈS le
  // plafond de l'EV (sinon il l'annule — relecture du 16/12) ; jamais plus aux heures calmes. AA / EV : 09c garde ensuite son plancher (5 % du trading,
  // 26/07) comme pour toutes ses réductions — une mise déjà au plancher ne baisse pas (dit, registre n° 155). RE : l'exécuteur Bitvavo applique le
  // facteur à la mise réellement envoyée (après la part d'une paire, jamais sous 8, serveur/reel.js) — pas ici, sinon deux fois. Lecture coupée : × 1.
  const _agMise = (_agS !== 1 && typeof _seanceMise === 'function') ? _seanceMise(_agS) : 1;
  if (_agMise < 1 && S.tradingMode !== 'real') finalStake = Math.round(finalStake * _agMise * 10) / 10;

  const tpPctE=Math.max(0.6*_k,effectiveConviction*3.2*(_k+volCV*9));   // ★ 05/07 : TP plancher 0.7->0.6% (plus atteignable, reste >4x le gain net minimum) · [GO JOUR · 06/12/2026] × k (pas du mode)
  // SL adapté à la volatilité : placé HORS du bruit du marché (1.2× le bruit), mais
  // borné à TP/1.5 pour garder un ratio gain/perte favorable (>= 1.5). L'ancien
  // SL = TP×0.42 (0.35-1.1%) tombait DANS le bruit crypto (±0.5-1%/min) : touché par
  // le bruit, le trade sortait en perte puis le prix repartait dans le bon sens.
  const _slNoise = (volCV * 100) * 1.4;   // ★ 05/07 : 1.2x -> 1.4x le bruit (le journal montrait encore des sorties-bruit a -0.5/-0.9%)
  const slPctE   = Math.max(0.45*_k, Math.min(_slNoise, tpPctE / 1.4));   // plancher 0.35->0.45, ratio min 1.4 (gain/perte reste favorable)
  const tpE   =ps.price*(1+(side==='long'?1:-1)*tpPctE/100);
  const slE   =ps.price*(1-(side==='long'?1:-1)*slPctE/100);

  window.__reChaineOK = (_reChOK && side === 'long') ? pair : null;   // [GO CHAÎNE · 14/12/2026] 09c : le conseil HOLD ne saute pas l'ordre d'une stratégie vérifiée (le temps de cet appel)
  autoOpenPosition(pair, side, finalStake);
  window.__reChaineOK = null;

  // [GO RE BOTS · 11/12/2026] en RE, la décision attend l'achat sur Bitvavo (19g) : objectif, stop, votes et horizon sont posés sur ELLE — la position naîtra avec
  const np = S.openPositions.find(p => p.pair===pair && p.auto===true) || ((S.tradingMode === 'real' && window._reBots && typeof window._reBots.enDemande === 'function') ? window._reBots.enDemande(pair) : null);
  // ★ (05/07/2026) si l'ouverture n'a PAS eu lieu (garde mode REEL, fonds
  // insuffisants, ...), on s'arrete la : plus de log "BOT LONG" ni de toast
  // fantomes annoncant un trade qui n'existe pas.
  if(!np) return;
  np.tp=tpE; np.sl=slE; np._holdCycles=0;
  np._slPct0=slPctE;   // [GO ORGANISATION · étape 2 · 13/12/2026] le stop prévu à l'ouverture, en % : la perte max de la stratégie (12d, formule de _lossCapSweep) — le breakeven déplace pos.sl ensuite
  if (_agS !== 1) { try { const _sc = (typeof _seance === 'function') ? _seance(pair) : null; np._seance = { n: _sc ? _sc.nom : null, a: Math.round(_agS * 1000) / 1000, f: _agMise }; } catch(e) {} }   // [GO SÉANCES LECTURE · 16/12/2026] ce que les bots ont lu (12f) ; f : le facteur de mise (RE : appliqué par l'exécuteur, 19g → reel.js)
  try { const _ntf = (typeof _modeTf === 'function' && typeof _tfKey === 'function') ? _tfKey(_modeTf()) : '15m'; if (_ntf !== '15m') np._tf = _ntf; } catch(e) {}   // [GO JOUR · 06/12/2026] le pas de la position (hors 15 min ; absent = 15 min) : ses sorties restent à l'échelle de SA bougie (18d)
  try { np._votes = Object.assign({}, (ps.roster && ps.roster.votes) || {}); np._comp = composite; np._dcC = _dcR ? _dcR.C : null; np._thL = _thOn ? _thL : null; } catch(e) {}
  // [HORIZONS APPRIS · 27/09/2026] la position est MARQUÉE de l'horizon prouvé que cette conviction atteint (03 _thPick) : tenue jusqu'à la clôture
  // de sa bougie de sortie (_botExitSweep), comme le trade virtuel qui l'a prouvée — seulement si elle a été ouverte dans le sens décidé (l'entonnoir
  // 09c peut la retourner : ce pari-là n'a rien prouvé, il garde les sorties habituelles)
  let _thP = null;
  try {
    _thP = (_thOn && np.side === side && typeof _thPick === 'function') ? _thPick(Math.abs(finalSignalWithMem)) : null;
    if (_thP && _thP.f > 0) { const _t0 = Number(np.openedAt) || Date.now(); np._thH = _thP.h; np._thX = Math.floor((_t0 + _thP.h * _thP.f) / _thP.f) * _thP.f + _thP.f; }
  } catch(e) { _thP = null; }   // [DÉCISION COMMUNE · 27/09/2026] jugés à la fermeture sur ce qu'ils disaient À L'OUVERTURE
  // [GO CHAÎNE · 14/12/2026] ordre réel pris par une stratégie vérifiée de la chaîne : tenue jusqu'à la clôture de SA bougie de sortie (np._thX : ni TP / SL,
  // ni retournement, ni proposition avant — _botExitSweep), sauf perte max (_lossCapSweep : même formule que l'entrée qui l'a prouvée) ; elle porte la clé de
  // sa stratégie (12e retient le net réel à la fermeture). Seulement si l'ordre part dans le sens de la stratégie (LONG).
  try {
    if (_reChOK && np.side === side && side === 'long') {
      const _t0c = Number(np.openedAt) || Date.now(), _fc = Number(_reCh.f) || 300000;
      np._chaine = _reCh.cle; np._chaineSig = _reCh.sig; np._thH = _reCh.h; np._thX = Math.floor((_t0c + _reCh.h * _fc) / _fc) * _fc + _fc;
      if (Number(_reCh.cap) > 0) np._capCh = Number(_reCh.cap);   // la perte max de l'ENTRÉE qui l'a prouvée (sur le prix payé : frais compris, comme le rejeu les retranche)
      else np._capCh = Math.min(3 * _k, Math.max(1.5 * _k, 2 * slPctE));   // [GO SÉANCES LECTURE · 16/12/2026] (relecture N3) entrée de la bougie en cours non notée (12e) : la perte max de CETTE décision, formule de l'entrée (_thCapD), pas pos.sl (prix payé, frais compris)
      S.chainLog.push({ icon: '🎯', desc: 'RE · chaîne AA → EV → RE · ' + pair + ' LONG · ordre Bitvavo demandé · stratégie vérifiée (' + _reCh.n + ' trades, ' + (Number(_reCh.netMoyen) >= 0 ? '+' : '−') + Math.abs(Number(_reCh.netMoyen) || 0).toFixed(2) + ' %/trade au coût Bitvavo, ' + _reCh.nouveaux + ' décisions nouvelles) · tenue ' + ((typeof _thHzLab === 'function') ? _thHzLab(_reCh.h, _fc) : (_reCh.h + ' bougies')) + ' · bots ' + (Number(_dcR.C) * 100).toFixed(0) + ' %', hash: rndHash(), time: nowStr(), m: 'real' });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
  } catch(e) { try{window._decErr&&window._decErr(e)}catch(_e){} }
  // [P1] trace de diversification : ouverture obtenue grâce au bonus anti-corrélé
  if(_corrDecisive){
    S.chainLog.push({icon:'🔗',
      desc:`Diversification · ${pair} ${side.toUpperCase()} ouvert grâce au bonus −${CORR_DIVERSIFY_BONUS.toFixed(2)} · corr ${(_corrG.corr>=0?'+':'')}${_corrG.corr.toFixed(2)} avec ${_corrG.withPair} ${String(_corrG.withSide).toUpperCase()}`,
      hash:rndHash(),time:nowStr()});
  }
  // [P3] trace heatmap : ouverture obtenue grâce au créneau d'or
  if(_heatDecisive) _heatTrace(pair, _heatG, true);
  // [P7] trace news : ouverture obtenue grâce aux news pour le pari
  if(_newsDecisive) _newsTrace(pair, _newsG, true);

  const pt=pxTxt(pair,ps.price), tt=pxTxt(pair,tpE), st=pxTxt(pair,slE);   // [GO AFFICHAGE 3 · 15/11/2026] (n° 86b) le texte du prix de l'écran (02 pxTxt) — avant : l'entier tronqué sous dec 4 (« BOT … @0 »)
  S.chainLog.push({icon:side==='long'?'🟢':'🔴',
    desc:`BOT ${side.toUpperCase()} ${pair} @${pt}${np._reDemande ? ' · achat demandé à Bitvavo' : ''} | ${_dcR ? 'Commun:' + (_dcR.C*100).toFixed(0) + '% (' + _dcR.n + (_dcR.mode === 'bots' ? ' bots) ' : ' voix) ') : ''}${_thOn ? 'Seuil appris:' + (_thL*100).toFixed(0) + '% ' : ''}${_thP && typeof _thHzLab === 'function' ? '· tenue ' + _thHzLab(_thP.h, _thP.f) + ' ' : ''}AT:${(atScore*100).toFixed(0)}% AF:${(fundScore*100).toFixed(0)}% Ag:${(agentConsensus*100).toFixed(0)}% Conv:${(effectiveConviction*100).toFixed(0)}% | TP:${tt} SL:${st}`,
    hash:rndHash(),time:nowStr()});
  showToast(`🤖 Bot ${side.toUpperCase()} ${pair} · AT${atScore>=0?'+':''}${(atScore*100).toFixed(0)}% AF${fundScore>=0?'+':''}${(fundScore*100).toFixed(0)}% · ${(effectiveConviction*100).toFixed(0)}%`);

  S.totalTrades=Object.values(S.pairStates).reduce((s,p)=>s+p.totalTrades,0);
  S.winTrades  =Object.values(S.pairStates).reduce((s,p)=>s+p.winTrades,0);
  if(S.chainLog.length>100)S.chainLog.splice(0,S.chainLog.length-100);
}
if(typeof _resolvePairCycleCore==='function') window._resolvePairCycleCore = _resolvePairCycleCore;

// ═══ GARDE-FOU PERTE MAX (06/07/2026) · regle Rams : "le bot surveille et
// stoppe si perte trop importante, meme si je l'ai oublie" ═══
// Les cycles ne voyaient les stops qu'a LEUR resolution : SOL -7.38 % et
// ETH -3.92 % ont traverse leur SL pendant la fenetre et mange les gains d'AA.
// Ce balayage independant passe CHAQUE SECONDE sur les positions de CHAQUE
// mode en play (bascule atomique, comme le multiplexeur) : toute position dont
// la perte prix depasse le plafond est fermee immediatement.
// Plafond par position : 2x le SL prevu, borne entre 1.5 % et 3 %.
// Positions manuelles : fermees aussi (c'est TA protection qui s'execute) —
// closePosition(id, false) car la garde interne refuse botClose sur du manuel.
// ★ 26/07 perf : plus de minuterie propre. Le garde-fou est expose et appele
// par le battement principal (08), une fois toutes les 3 secondes : zero
// reveil supplementaire, meme protection.
// ═══ [1b-a · 14/09/2026] SORTIES DES POSITIONS BOT HORS RÉSOLUTION (_botExitSweep) ═══
// Jusqu'ici TP / SL / breakeven des positions auto vivaient DANS _resolvePairCycleCore : vérifiés uniquement à la
// résolution du cycle — en EV/RE, seulement quand une nouvelle bougie Binance se ferme (10g/08). Série figée =
// aucune sortie, jamais (audit 14/09 : DOT et DOGE sous leur SL depuis 2 jours). Ce balayage tourne dans le
// battement (08), pour le mode TRAITÉ (le même passage que _applyPaperRealProtection : mode affiché à chaque tick,
// modes d'arrière-plan 1 tick sur 3), sur ps.price. Cibles : pos._tpPct / pos._slPct écrites par la résolution
// (conviction + volatilité du moment) ; repli pour une position antérieure : conviction d'ouverture. Sémantique
// INCHANGÉE : SL immédiat, TP après 5 cycles de détention, breakeven-stop au-delà de 45 % du TP, canBotClose.
// [1b-a HOTFIX · 14/09/2026 soir] ferme la position et VÉRIFIE qu'elle a disparu de S.openPositions. Sinon : marque
// pos._exitFailAt (prochain essai dans 60 s), journalise UNE fois (puis 1 fois sur 10) la raison — nom, message et
// première ligne de pile de l'exception s'il y en a une, ou « sans erreur mais toujours ouverte » — et renvoie false.
// Source unique pour _botExitSweep et _lossCapSweep. Le journal nomme la racine ; le balayage ne l'amplifie plus.
function _closeCompleted(pos, label) {
  if (pos._exitFailAt && (Date.now() - pos._exitFailAt) < 60000) return false;
  var err = null;
  // [GO ALERTES · 15/10/2026] raison « objectif » / « stop », lue sur l'étiquette que ce module pose lui-même : « bot TP … » / « bot SL … » (niveaux ATR et
  // repli %), « bot Gain appris … » / « bot Stop appris … » (10i), « bot stop exchange simulé (coupure) », « perte max … » (_lossCapSweep). Transmise à
  // closePosition (02) pour les notifications (« 🎯 TP / SL atteint ») et le message Telegram du trade — rien d'autre ne la lit. Horizon, etc. : aucune.
  var _L = String(label || ''), _so = /^bot TP /.test(_L) ? { k: 'tp', why: _L.slice(4) } : /^bot SL /.test(_L) ? { k: 'sl', why: _L.slice(4) }
    : /^bot Gain appris/.test(_L) ? { k: 'tp', why: 'gain appris' } : /^bot Stop appris/.test(_L) ? { k: 'sl', why: 'stop appris' }
    : /^bot stop exchange/.test(_L) ? { k: 'sl', why: 'stop (coupure r\u00e9seau)' } : /^perte max /.test(_L) ? { k: 'sl', why: _L } : null;
  try { closePosition(pos.id, pos.auto === true, _so ? { sortie: _so } : undefined); } catch(e) { err = e; }
  var gone = !(S.openPositions || []).some(function(p){ return p && p.id === pos.id; });
  if (gone) return true;
  if (pos._re && pos._re.vente) return false;   // [GO RE BOTS · 11/12/2026] RE : la vente est demandée à Bitvavo (19g) — la position reste ouverte jusqu'à la vente confirmée, ce n'est pas un échec
  pos._exitFailAt = Date.now();
  pos._exitFails = (pos._exitFails || 0) + 1;
  var why = err ? (String(err.name || 'Error') + ': ' + String(err.message || err) + ' @ ' + String((err.stack || '').split('\n')[1] || '').trim().slice(0, 90))
                : 'closePosition sans erreur mais position toujours ouverte';
  try {
    if ((pos._exitFails === 1 || pos._exitFails % 10 === 0) && S.chainLog) {
      S.chainLog.push({ icon: '\u26A0', desc: 'Fermeture non aboutie \u00b7 ' + pos.pair + ' \u00b7 ' + label + ' \u00b7 essai ' + pos._exitFails + ' \u00b7 ' + why,
        hash: Math.random().toString(36).slice(2, 8), time: new Date().toLocaleTimeString() });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    }
  } catch(e) {}
  try { window._decErr && window._decErr(err || new Error('fermeture non aboutie ' + pos.pair)); } catch(e) {}
  return false;
}
window._closeCompleted = _closeCompleted;

window._botExitSweep = function _botExitSweep() {
  try {
    if (!S || !S.openPositions || !S.pairStates) return;
    // [HORIZONS APPRIS · 27/09/2026] les trades virtuels arrivés à terme sont jugés ici aussi (au plus toutes les 10 s) : les horizons longs
    // n'attendent pas le cycle d'une paire
    try { if (typeof _thJudge === 'function' && (Date.now() - (window.__thJudgeTs || 0)) >= 10000) { window.__thJudgeTs = Date.now(); _thJudge(); } } catch(e) {}
    if (S.botAutoMode === false) return;   // canBotClose, même règle qu'à la résolution
    S.openPositions.slice().forEach(function(pos){
      if (!pos || pos.auto !== true) return;
      var ps = S.pairStates[pos.pair];
      var px = ps ? Number(ps.price) : 0, entry = Number(pos.entryPrice);
      if (!px || !entry) return;
      var isLong = pos.side === 'long';
      var pnlPct = isLong ? (px - entry) / entry * 100 : (entry - px) / entry * 100;
      _posMark(pos, px);   // [GO LEVIER · 18/10/2026] (ETAT n° 29) P&L latent = ce que closePosition réaliserait (02 : exposition, perte bornée à la mise) — avant sur la mise
      var tpHit, slHit, why;
      // ═══ [STOP CÔTÉ EXCHANGE SIMULÉ · 26/09/2026] décision Rams (« oui aux deux ») ═══
      // En papier, le stop vit dans l'app : sans réseau, aucune protection (PEPE 24/09 : prix figé 1 h, −5,13 % au retour au lieu de −2).
      // En réel, le stop sera posé chez Binance (à livrer avec le mode RE) et exécuté AU stop pendant la coupure. L'EV imite ce réel
      // protégé : au premier prix frais après une coupure (pos._pathStale > 0, posé par 10i quand le prix réel a plus de 2 min),
      // si le prix a traversé le stop, la position est comptée fermée AU stop — pas au prix de retour. Si le prix n'a pas traversé,
      // rien : on ne sait pas ce que la mèche a fait, on suppose que non.
      if (S.tradingMode === 'paperReal' && pos._pathStale > 0 && typeof _rcPriceAge === 'function' && _rcPriceAge(pos.pair) <= 120000) {
        var _staleTicks = pos._pathStale; pos._pathStale = 0;
        // [HORIZONS APPRIS · 27/09/2026] position marquée d'un horizon : son stop est la perte max (même formule que _lossCapSweep), pas le SL
        var _stopLv = Number(pos.sl);
        if (pos._thX && isFinite(_stopLv) && _stopLv > 0) { var _kx = (typeof _posTfScale === 'function') ? _posTfScale(pos) : 1; var _capPc = Math.min(3 * _kx, Math.max(1.5 * _kx, 2 * Math.abs(entry - _stopLv) / entry * 100)); _stopLv = entry * (1 + (isLong ? -1 : 1) * _capPc / 100); }   // [GO JOUR · 06/12/2026] bornes × k (pas de la position, 18d)
        if (isFinite(_stopLv) && _stopLv > 0 && (isLong ? px <= _stopLv : px >= _stopLv)) {
          pos._forcedExitPx = _stopLv;
          var _slPnl = (isLong ? (_stopLv - entry) / entry : (entry - _stopLv) / entry) * 100;
          pos._ruleExit = { kind: 'stop_exchange', at: Math.round(_slPnl * 1000) / 1000, t: Date.now() };
          if (!_closeCompleted(pos, 'bot stop exchange simul\u00e9 (coupure)')) { delete pos._forcedExitPx; return; }
          try { S.chainLog.push({ icon: '\uD83D\uDD0C', desc: 'Stop c\u00f4t\u00e9 exchange (simul\u00e9) \u00b7 ' + pos.pair + ' ' + String(pos.side).toUpperCase() + ' \u00b7 coupure ' + Math.round(_staleTicks / 60) + ' min, prix revenu \u00e0 ' + pnlPct.toFixed(2) + ' % \u2192 compt\u00e9 au stop ' + _slPnl.toFixed(2) + ' %', hash: Math.random().toString(36).slice(2, 8), time: new Date().toLocaleTimeString() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); } catch(e) {}
          return;
        }
      }
      // [GO ARGENT · 13/10/2026] EV / RE : le dernier prix RÉEL de la paire date de plus de 2 min (coupure, ou app relancée sans réseau — les
      // positions ne sont plus fermées à la sortie de page, 09b2) → aucune sortie de ce balayage sur un prix qui n'est pas le marché : horizon,
      // règles apprises, TP / SL attendent un prix frais, comme le faisait déjà la branche « horizon prouvé » ci-dessous. Le stop sur coupure
      // ci-dessus (au premier prix frais) et la perte max (_lossCapSweep) restent. Prix frais : rien ne change.
      if ((S.tradingMode === 'paperReal' || S.tradingMode === 'real') && typeof _rcSeenAge === 'function' && _rcSeenAge(pos.pair) > 120000) return;
      // [HORIZONS APPRIS · 27/09/2026] position ouverte sur un horizon prouvé (10f np._thX) : elle sort à la clôture de sa bougie de sortie, comme
      // le trade virtuel qui l'a prouvée, au dernier prix RÉEL (ps.price peut dater : mode en arrière-plan, coupure, réouverture de l'app) — figé
      // depuis plus de 2 min : on attend un prix frais ; d'ici là, aucune autre sortie de ce balayage (règles apprises, TP / SL, breakeven) — la
      // perte max (_lossCapSweep) et le stop sur coupure ci-dessus restent.
      if (pos._thX) {
        if (Date.now() < pos._thX) return;
        var _hxPx = (typeof _rcLastPrice === 'function') ? Number(_rcLastPrice(pos.pair)) : 0;
        if (!(_hxPx > 0) || (typeof _rcPriceAge === 'function' && _rcPriceAge(pos.pair) > 120000)) return;
        var _hxPnl = (isLong ? (_hxPx - entry) / entry : (entry - _hxPx) / entry) * 100;
        pos._forcedExitPx = _hxPx;
        pos._ruleExit = { kind: 'horizon_appris', at: Math.round(_hxPnl * 1000) / 1000, t: Date.now() };
        var _hzL = (typeof _thHzLab === 'function') ? _thHzLab(pos._thH || 1, (typeof _thTfMs === 'function' && typeof _thTf === 'function') ? _thTfMs(_thTf()) : 900000) : ((pos._thH || 1) + ' bougies');
        if (!_closeCompleted(pos, 'bot horizon appris ' + _hzL)) { delete pos._forcedExitPx; return; }
        try { S.chainLog.push({ icon: '\u23F3', desc: 'Horizon appris \u00b7 ' + pos.pair + ' ' + String(pos.side).toUpperCase() + ' \u00b7 tenue ' + _hzL + ' \u00b7 @' + _hxPnl.toFixed(2) + ' %', hash: Math.random().toString(36).slice(2, 8), time: (typeof nowStr === 'function') ? nowStr() : '' }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); } catch(e) {}
        return;
      }
      // [MÉMOIRE DES CHEMINS · 22/09/2026] HORIZON APPRIS : si la règle de la paire est armée par ses propres chemins
      // (10i _horizonRefresh) et que la position est encore négative passé H minutes, elle est fermée ici — avant les
      // niveaux. Sans règle armée (pas de chemins, ou chemins qui ne prouvent rien) : rien ne change.
      var _hz = (typeof _horizonExit === 'function') ? _horizonExit(pos, pnlPct, Date.now()) : null;
      if (_hz) {
        pos._ruleExit = { kind: 'horizon', at: Math.round(pnlPct * 1000) / 1000, t: Date.now() };   // [VÉRITÉ DES RÈGLES · 23/09/2026]
        if (!_closeCompleted(pos, 'bot ' + _hz.why)) return;
        try { S.chainLog.push({ icon: '\u23F3', desc: 'Sortie horizon \u00b7 ' + pos.pair + ' ' + String(pos.side).toUpperCase() + ' \u00b7 ' + _hz.why + ' \u00b7 @' + pnlPct.toFixed(2) + ' %', hash: Math.random().toString(36).slice(2, 8), time: new Date().toLocaleTimeString() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); } catch(e) {}
        return;
      }
      // [GAIN APPRIS · 23/09/2026] si la règle de gain de la paire est armée par ses propres chemins (10i _gainRefresh) :
      // pic atteint ≥ m et P&L retombé à f × pic → fermée ici, avant les niveaux. Sans règle armée : rien ne change.
      var _ga = (typeof _gainExit === 'function') ? _gainExit(pos, pnlPct) : null;
      if (_ga) {
        pos._ruleExit = { kind: 'gain', at: Math.round(pnlPct * 1000) / 1000, t: Date.now() };   // [VÉRITÉ DES RÈGLES · 23/09/2026]
        if (!_closeCompleted(pos, 'bot ' + _ga.why)) return;
        try { S.chainLog.push({ icon: '\uD83D\uDD12', desc: 'Sortie gain \u00b7 ' + pos.pair + ' ' + String(pos.side).toUpperCase() + ' \u00b7 ' + _ga.why + ' \u00b7 @' + pnlPct.toFixed(2) + ' %', hash: Math.random().toString(36).slice(2, 8), time: new Date().toLocaleTimeString() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); } catch(e) {}
        return;
      }
      // [STOP APPRIS · 23/09/2026] stop de la paire décidé par ses creux (10i _stopRefresh) : P&L ≤ −d → fermée ici,
      // avant le stop ATR (qui reste la borne extérieure). Sans règle armée : rien ne change.
      var _st = (typeof _stopExit === 'function') ? _stopExit(pos, pnlPct) : null;
      if (_st) {
        pos._ruleExit = { kind: 'stop', at: Math.round(pnlPct * 1000) / 1000, t: Date.now() };   // [VÉRITÉ DES RÈGLES · 23/09/2026]
        if (!_closeCompleted(pos, 'bot ' + _st.why)) return;
        try { S.chainLog.push({ icon: '\uD83D\uDED1', desc: 'Sortie stop appris \u00b7 ' + pos.pair + ' ' + String(pos.side).toUpperCase() + ' \u00b7 ' + _st.why + ' \u00b7 @' + pnlPct.toFixed(2) + ' %', hash: Math.random().toString(36).slice(2, 8), time: new Date().toLocaleTimeString() }); if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100); } catch(e) {}
        return;
      }
      var hasLv = isFinite(pos.sl) && pos.sl > 0 && isFinite(pos.tp) && pos.tp > 0;
      if (hasLv) {
        // ═══ [A13 · 17/09/2026] RÈGLE UNIQUE DE SORTIE : les niveaux pos.sl / pos.tp (ATR × multiplicateurs des bras A/B, 09d1),
        // exécutés sur ps.price à chaque tick. Avant : ces niveaux — ceux que l'A/B fait varier depuis des semaines — n'étaient
        // jamais comparés au prix pour une position auto (seul le % de conviction fermait), et le breakeven déplaçait un pos.sl
        // que personne ne lisait. Breakeven : à 45 % du chemin entrée → TP, le SL passe à l'entrée ± 0,1 % (et il est exécuté).
        slHit = isLong ? (px <= pos.sl) : (px >= pos.sl);
        tpHit = isLong ? (px >= pos.tp) : (px <= pos.tp);
        var dist = Math.abs(pos.tp - entry), prog = isLong ? (px - entry) : (entry - px);
        if (!slHit && !tpHit && dist > 0 && prog >= 0.45 * dist) {
          var beL = entry * (1 + (isLong ? 0.001 : -0.001));
          if (isLong ? (pos.sl < beL) : (pos.sl > beL)) { pos.sl = beL; pos._beAt = Date.now(); }
        }
        if (!(slHit || tpHit)) return;
        var fmtPx = function(v){ return v >= 1 ? v.toFixed(4) : v.toPrecision(4); };
        why = tpHit ? 'TP ' + fmtPx(pos.tp) : 'SL ' + fmtPx(pos.sl) + (pos._beAt ? ' (breakeven)' : '');
      } else {
        // Repli (AA, ou position EV avant que 09d1 n'ait posé ses niveaux — le tick suivant l'ouverture) : le % de conviction
        // écrit par la résolution (_tpPct/_slPct) — sémantique 1b-a inchangée : SL immédiat, TP après 5 cycles, breakeven 45 %.
        var _kf = (typeof _posTfScale === 'function') ? _posTfScale(pos) : 1;   // [GO JOUR · 06/12/2026] repli à l'échelle du pas de la position (18d)
        var tpPct = (isFinite(pos._tpPct) && pos._tpPct > 0) ? pos._tpPct : _kf * Math.max(1.2, (Number(pos.conviction) || 0.4) * 4.5);
        var slPct = (isFinite(pos._slPct) && pos._slPct > 0) ? pos._slPct : Math.max(0.6 * _kf, tpPct * 0.35);
        if (pnlPct > tpPct * 0.45) {
          var be = entry * (1 + (isLong ? 0.001 : -0.001));
          if (isLong  && (!pos.sl || pos.sl < be)) pos.sl = be;
          if (!isLong && (!pos.sl || pos.sl > be)) pos.sl = be;
        }
        tpHit = pnlPct >= tpPct;
        slHit = pnlPct <= -slPct;
        var minHoldMet = (pos._holdCycles || 0) >= 5;
        if (!(slHit || (minHoldMet && tpHit))) return;
        why = tpHit ? 'TP +' + tpPct.toFixed(1) + '%' : 'SL \u2212' + slPct.toFixed(1) + '%';
      }
      // [1b-a HOTFIX · 14/09/2026 soir] UNE FERMETURE QUI N'ABOUTIT PAS NE SE RÉESSAIE PAS À CHAQUE TICK.
      // closePosition (02) sauvegarde l'état, incrémente les stats, juge les agents (learnFromOutcome 'position')
      // PUIS retire la position en dernier : si quelque chose lève entre-temps, la position reste ouverte et ce
      // balayage (à chaque seconde) recommençait — sauvegarde + stats + pénalité pour tous les agents, ~170 fois
      // en 3 min : les 9 bots au plancher 50 (capture Rams 14/09 21:58). Désormais : 1 essai / 60 s par position,
      // et rien n'est enseigné tant que la position n'est pas réellement fermée ; la cause est nommée au journal.
      if (!_closeCompleted(pos, 'bot ' + why)) return;
      // [DOUBLE JUGEMENT · 26/09/2026] idem : _closeCompleted → closePosition a jugé (source 'position') ; le second jugement 'trade' est retiré
      try { showToast((pnlPct >= 0 ? '\uD83D\uDCB0' : '\uD83D\uDCC9') + ' Bot ' + pos.pair + ' ' + why + ' \u00b7 ' + (pnlPct >= 0 ? '+' : '') + pnlPct.toFixed(2) + '%'); } catch(e) {}
      if (ps && !((typeof _mktOn === 'function') && _mktOn())) { ps.qYes = 100 + Math.floor(Math.random() * 20); ps.qNo = 100 + Math.floor(Math.random() * 20); }   // [MARCHÉ RÉPARÉ · 30/09/2026] AA seulement
    });
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
};

window._lossCapSweep = function _lossCapSweep() {
  try {
    if (!S || !S.walletStore || !window._isModeRunning) return;
    var _disp = S.tradingMode;
    var _modes = [];
    ['sim','paperReal','real'].forEach(function(_m){
      if (_m === _disp || window._isModeRunning(_m)) _modes.push(_m);
    });
    _modes.forEach(function(_m){
      var _sw = (_m !== _disp), _b0 = window._bgResolve, _f0 = window._bgFrom;
      // [MODES SÉPARÉS · 10/10/2026] la bascule se DIT, comme celles de 08 et de 04 (window._bgResolve, window._bgFrom : 02 _modeBehind / _screenMode). Avant,
      // cette troisième bascule était muette : une fermeture « perte max » d'un mode derrière l'écran passait pour une fermeture de l'écran.
      if (_sw) { window._bgFrom = _disp; S.tradingMode = _m; window._bgResolve = true; }
      try {
        (S.openPositions || []).slice().forEach(function(pos){
          if (pos && pos._voix === 'tendance') return;   // [GO TENDANCE RÉELLE · 12/11/2026] la voix tendance longue n'a pas de perte max (ni stop, ni objectif, ni durée)
          var ps = S.pairStates && S.pairStates[pos.pair];
          var px = ps ? Number(ps.price) : 0;
          var entry = Number(pos.entryPrice);
          if (!px || !entry) return;
          var _sd = String(pos.side || '').toLowerCase();
          var isLong = _sd.indexOf('long') === 0 || _sd === 'buy';
          var pnlPct = isLong ? (px - entry) / entry * 100 : (entry - px) / entry * 100;
          var slPct = 1.0;
          if (pos.sl && Number(pos.sl) > 0) slPct = Math.abs(entry - Number(pos.sl)) / entry * 100;
          var _kc = (typeof _posTfScale === 'function') ? _posTfScale(pos) : 1;   // [GO JOUR · 06/12/2026] pas de la position (18d ; sans pas : 15 min → 1)
          var cap = Math.min(3 * _kc, Math.max(1.5 * _kc, 2 * slPct));
          if (pos._chaine && Number(pos._capCh) > 0) cap = Number(pos._capCh);   // [GO CHAÎNE · 14/12/2026] la perte max de l'entrée qui l'a prouvée (12e)
          if (pnlPct <= -cap && !(pos._re && pos._re.vente)) {   // [GO RE BOTS · 11/12/2026] RE : vente déjà demandée à Bitvavo (19g) — ni 2e demande, ni ligne de journal à chaque balayage
            try {
              if (S.chainLog) {
                S.chainLog.push({ icon:'\u26D4', desc:'Perte max \u00b7 ' + pos.pair + ' ferm\u00e9 \u00e0 ' + pnlPct.toFixed(2) + '% (plafond ' + cap.toFixed(1) + '%)',
                  hash: Math.random().toString(36).slice(2,8), time: new Date().toLocaleTimeString() });
                if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
              }
            } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
            // [1b-a HOTFIX · 14/09/2026 soir] même garde que _botExitSweep : 1 essai / 60 s si la fermeture n'aboutit pas
            if (!_closeCompleted(pos, 'perte max ' + cap.toFixed(1) + '%')) return;
            try { showToast('\u26D4 Perte max \u00b7 ' + pos.pair + ' ' + pnlPct.toFixed(1) + '%', 4000, 'loss'); } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
          }
        });
      } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
      if (_sw) { S.tradingMode = _disp; window._bgResolve = _b0; window._bgFrom = _f0; }
    });
  } catch(e){ try{window._decErr&&window._decErr(e)}catch(_e){} }
};