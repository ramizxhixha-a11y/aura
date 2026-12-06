// ═══ [GO MÉMOIRE · 06/12/2026] VERSION 20261206b · LA MÉMOIRE DES ANALYSTES S'APPREND (b : une bougie = une preuve) ═══
// Rams (05/12) : « go mémoire … fais-les intelligemment, c'est toi le stratège ». Avant : chaque analyste gardait ses 20 derniers souvenirs
// (≈ 40 min, deux par paire) — chiffre posé à la main (03 enrichMemory : 30, puis learnFromOutcome : 20) — et le souvenir rappelé poussait la
// décision avec des poids posés à la main (10f : + 0,08 × vote si le vote d'alors était juste ; − 0,05 × |vote| s'il était faux : ce second
// terme poussait vers la VENTE quel que soit le sens du vote, une baisse quand le vote était acheteur, une vente de plus quand il était vendeur).
// Maintenant, pour chaque analyste (les bots et l'Évolueur n'ont pas de souvenirs : jugés sur leurs actes, 03 learnFromOutcome) :
//   1. À LA DÉCISION (10f), avant que le marché tranche, le rappel est fait sur plusieurs longueurs de mémoire — les 1, 2, 4 … 128 derniers
//      souvenirs, et FIT_KEEP — ; chaque longueur prédit « le vote de cet analyste sera juste » (souvenir rappelé juste) ou « faux » ; ces
//      prédictions sont posées sur la photo des votes de la paire (03 _dcSnapVotes) ;
//   2. AU JUGEMENT de cette photo (03 _dcForwardJudge → learnFromOutcome), chaque longueur est notée juste / fausse. La longueur RETENUE est celle
//      qui a le mieux prédit sur la fenêtre de jugement du système (_fitWindow, apprise elle aussi) : c'est « combien de souvenirs rapportent ».
//      Égalité : on garde la longueur en place, sinon la plus courte. Pas de fuite du futur : la prédiction est faite avant la bougie jugée.
//   3. La mémoire pèse dans la décision ce qu'elle a PROUVÉ : avance = Σ par bougie (justes − fausses) / notes, divisée par (bougies + 2) —
//      une bougie = une preuve, ses paires bougent ensemble (20261206b) — sur les prédictions RÉELLEMENT faites avec la
//      longueur retenue au moment de la décision (choisie avant de savoir : hors échantillon) — 0 sans preuve (c'est le départ), négative si
//      elle se trompe (elle pousse alors à l'inverse). Poussée d'un analyste = force du rappel × avance × vote, dans le sens du vote si le
//      souvenir rappelé était juste, à l'inverse sinon ; la décision prend la moyenne, comme avant.
//   4. Ce qu'on garde : la mémoire grandit jusqu'à 2 × la longueur retenue (pour pouvoir essayer plus long), n'est jamais rognée quand la
//      longueur retenue baisse, et s'arrête à FIT_KEEP (03 : la profondeur que le système garde déjà pour les jugements, 240) — pas un chiffre
//      neuf. Départ : 20 (la valeur d'avant), remplacée à la première preuve.
// RE (argent réel) : la poussée reste l'ANCIENNE (20 derniers souvenirs, 0,08 / −0,05) — règle : rien ne change dans la décision du RE sans
// porte. Les prédictions y sont faites et notées quand même (mesure seule).
// Lus par : 03 enrichMemory / learnFromOutcome / _dcForwardJudge / showMemoryOverlay, 10f (poussée), 09b1 / 09b2 (sauvegarde : agentMemories
// et agents[]._mem). Banc : banc-memoire-apprise.js.
(function () {
  'use strict';
  var MEM_START_K = 20;   // la longueur d'avant : point de départ, remplacée dès la première preuve (pas une limite)

  function keepMax() { try { return (typeof FIT_KEEP !== 'undefined' && FIT_KEEP > 0) ? FIT_KEEP : 240; } catch (e) { return 240; } }
  function win() { try { return (typeof _fitWindow === 'function') ? _fitWindow() : 60; } catch (e) { return 60; } }

  // longueurs essayées quand n souvenirs sont gardés : 1, 2, 4 … (< FIT_KEEP) et FIT_KEEP quand la mémoire en a autant
  function rungs(n) {
    var max = keepMax(), out = [];
    for (var k = 1; k < max && k <= n; k *= 2) out.push(k);
    if (n >= max) out.push(max);
    return out;
  }

  function state(a) {
    var m = a && a._mem;
    if (!m || typeof m !== 'object' || m.v !== 1) { m = { v: 1, k: MEM_START_K, rec: {}, live: '', n: 0 }; if (a) a._mem = m; }
    if (!m.rec || typeof m.rec !== 'object') m.rec = {};
    if (typeof m.live !== 'string') m.live = '';
    if (!(Number(m.k) >= 1)) m.k = MEM_START_K;
    if (!(Number(m.n) >= 0)) m.n = 0;
    return m;
  }

  // [GO MÉMOIRE · BOUGIE · 06/12/2026] notes : « 1 » juste, « 0 » faux, « | » = bougie suivante. Constat (*app*, serveur 06/12 00:06) : les
  // 11 paires d'UNE bougie notées comme 11 preuves (macro_v1 : 11 fausses d'un coup → poids −0,85) ; or les paires bougent ensemble. Chaque
  // BOUGIE compte désormais pour UNE preuve — même règle que le seuil appris (03 _thEval : « 10 paires au même instant ne font pas 10
  // preuves »). Sur les W dernières notes : avance = Σ par bougie (justes − fausses) / notes de la bougie, divisée par (bougies + 2).
  function tally(bits, W) {
    var n = 0, c = 0, t = 0, ct = 0, sum = 0, G = 0;
    if (typeof bits === 'string') for (var i = bits.length - 1; i >= 0 && n < W; i--) {
      var ch = bits.charCodeAt(i);
      if (ch === 124) { if (t) { sum += (2 * ct - t) / t; G++; ct = 0; t = 0; } continue; }
      t++; n++; if (ch === 49) { c++; ct++; }
    }
    if (t) { sum += (2 * ct - t) / t; G++; }
    return { n: n, c: c, G: G, sum: sum };
  }
  function edge(bits, W) { var q = tally(bits, W); return q.G ? q.sum / (q.G + 2) : 0; }
  // ajoute une note ; « | » d'abord si la bougie a changé depuis la dernière note de cette suite (bougie inconnue : chaque note est la sienne)
  function note(str, last, cand, ok, KEEP) {
    var s = str || '';
    if (s && !(last === cand && cand === cand)) s += '|';
    return (s + (ok ? '1' : '0')).slice(-2 * KEEP);
  }

  // combien garder : jusqu'à 2 × la longueur retenue, au plus FIT_KEEP (03 enrichMemory : une seule coupe par souvenir ajouté → jamais rognée)
  function cap(a) { return Math.min(keepMax(), 2 * state(a).k); }

  // contexte du moment, calculé comme 03 recallMemory
  function ctxOf(ps) {
    if (!ps) return null;
    var lm = (typeof lmsrP === 'function') ? lmsrP(ps) : 0.5, tr = 'unknown';
    if (Array.isArray(ps.candles) && ps.candles.length >= 5) { var l5 = ps.candles.slice(-5); tr = l5[l5.length - 1].c > l5[0].c ? 'up' : 'down'; }
    return { lmsr: lm, trend: tr };
  }
  // ressemblance d'un souvenir au moment présent : même formule que 03 recallMemory
  function sim(ep, ctx, v, cyc) {
    var c = ep.context;
    var lmsrSim = 1 - Math.abs(c.lmsrProb - ctx.lmsr);
    var trendSim = c.pairTrend === ctx.trend ? 1 : 0;
    var signalSim = 1 - Math.abs(c.agentScore - v) / 2;
    var recency = Math.min(1, ep.cycle / Math.max(1, cyc)) * 0.3 + 0.7;
    return (lmsrSim * 0.4 + trendSim * 0.35 + signalSim * 0.25) * recency;
  }

  // À LA DÉCISION (10f) : rappel sur chaque longueur ; prédictions posées sur la photo des votes de la paire ; renvoie le rappel de la longueur
  // retenue { memory, strength } (null : rien d'assez proche) — sans toucher au compteur « rappelé » (10f l'incrémente pour la poussée appliquée)
  function decide(a, pair, v, ps) {
    try {
      var mem = a && a.memory;
      if (!Array.isArray(mem) || !mem.length) return null;
      var ctx = ctxOf((typeof S !== 'undefined' && S && S.pairStates && S.pairStates[pair]) || ps); if (!ctx) return null;   // le contexte lu comme 03 recallMemory
      var m = state(a), cyc = (typeof S !== 'undefined' && S) ? S.cycle : 1;
      var R = rungs(mem.length), ri = 0, K = Math.min(m.k, mem.length), best = null, bestS = -Infinity, kept = null, pred = {};
      for (var j = 1; j <= mem.length; j++) {
        var ep = mem[mem.length - j];
        if (ep && ep.context) { var s = sim(ep, ctx, v, cyc); if (s >= bestS) { bestS = s; best = ep; } }   // >= : à égalité le plus ancien, comme 03 recallMemory
        var hit = (best && bestS > 0.5) ? { memory: best, strength: bestS } : null;
        if (j === K) kept = hit;
        while (ri < R.length && R[ri] === j) { pred[j] = hit ? (hit.memory.won ? 1 : -1) : 0; ri++; }
      }
      var snap = ps && ps._voteSnap;
      if (snap && typeof snap === 'object') {
        if (!snap.mem || typeof snap.mem !== 'object') snap.mem = {};
        snap.mem[a.id] = { p: pred, l: kept ? (kept.memory.won ? 1 : -1) : 0, k: K, c: (Number(snap.k) > 0) ? Number(snap.k) : null };   // c : la bougie de la photo (03 _dcSnapVotes, EV / RE)
      }
      return kept;
    } catch (e) { return null; }
  }

  // poids de la mémoire de cet analyste : l'avance de ses prédictions réellement faites (longueur retenue au moment de la décision)
  function weight(a) { var m = state(a); return edge(m.live, win()); }

  // AU JUGEMENT (03 learnFromOutcome, après enrichMemory) : note les prédictions de la photo jugée, choisit la longueur, borne la mémoire
  function judged(a, aligned) {
    try {
      var m = state(a), KEEP = keepMax();
      var ov = (typeof window !== 'undefined') ? window.__voteOverride : null;
      var mp = ov && ov.mem && ov.mem[a.id];
      if (mp && mp.p && typeof mp.p === 'object') {
        var W = win();
        var cand = (typeof mp.c === 'number' && isFinite(mp.c)) ? mp.c : NaN;   // la bougie de la photo (NaN : inconnue → la note est seule)
        if (!m.rc || typeof m.rc !== 'object') m.rc = {};
        Object.keys(mp.p).forEach(function (k) {
          var p = mp.p[k]; if (p !== 1 && p !== -1) return;   // pas de rappel : pas de prédiction, pas de note
          m.rec[k] = note(m.rec[k], m.rc[k], cand, (p > 0) === !!aligned, KEEP); m.rc[k] = cand;
        });
        if (mp.l === 1 || mp.l === -1) { m.live = note(m.live, m.lc, cand, (mp.l > 0) === !!aligned, KEEP); m.lc = cand; m.n++; }
        var ks = Object.keys(m.rec).map(Number).filter(function (k) { return k >= 1; }).sort(function (x, y) { return x - y; });
        var bestK = null, bestE = -Infinity;
        if (m.rec[m.k]) { bestK = m.k; bestE = edge(m.rec[m.k], W); }
        ks.forEach(function (k) { var e = edge(m.rec[k], W); if (e > bestE + 1e-12) { bestE = e; bestK = k; } });
        if (bestK !== null && bestK !== m.k) { m.prevK = m.k; m.k = bestK; m.t = Date.now(); }
      }
      if (Array.isArray(a.memory)) while (a.memory.length > KEEP) a.memory.shift();
    } catch (e) {}
  }

  // lecture (écran, pont) : { k retenue, gardés, avance, prédictions }
  function summary(a) {
    var m = state(a), W = win(), q = tally(m.live, W);
    var g = (a && Array.isArray(a.memory)) ? a.memory.length : 0;
    return { k: m.k, utilises: Math.min(m.k, g), gardes: g, avance: Math.round(edge(m.live, W) * 1000) / 1000, justes: q.c, n: q.n, bougies: q.G };
  }

  var api = { rungs: rungs, state: state, edge: edge, tally: tally, cap: cap, decide: decide, weight: weight, judged: judged, summary: summary, START_K: MEM_START_K, keepMax: keepMax };
  if (typeof window !== 'undefined') {
    window._mem = api;
    window._memCap = cap; window._memDecide = decide; window._memWeight = weight; window._memJudged = judged; window._memSummary = summary; window._memKeepMax = keepMax;
  }
})();
