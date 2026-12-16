// ═══ [GO CHAÎNE · 14/12/2026] VERSION 20261214b · LA CHAÎNE AA → EV → RE : chaque mode invente, l'AA envoie, l'EV et le RE fusionnent, le RE trade
// quand la procédure est prouvée, améliorée et vérifiée ═══
// Rams (14/12 01:08, SUIVI S40), dans ses mots :
//   « 1. L'AA invente sur ses propres pas, avec des vraies bougies réelles. 2. L'EV invente sur ses propres pas, avec des vraies bougies réelles.
//     3. Le RE invente sur ses propres pas, avec des vraies bougies réelles.
//     1a. AA crée sa meilleure stratégie, prouvée, l'envoie à EV. 2a. EV crée sa meilleure stratégie en fusionnant ensemble la sienne et celle de
//     AA, pour en créer une stratégie améliorée, solide, prouvée ; l'envoie à RE. 3a. RE crée sa meilleure stratégie en fusionnant ensemble la
//     sienne et celle de EV améliorée reçue, pour en créer une stratégie améliorée, solide, prouvée.
//     4. Quand cette procédure est prouvée, améliorée et vérifiée, le RE peut alors commencer des trades réels sur Bitvavo.
//     Il faudrait aussi voir le point pour short et long, sur Bitvavo pourquoi pas les deux. »
//
// 1-3 · CHAQUE MODE INVENTE, sur SON pas, sur les VRAIES bougies, en même temps : chaque décision NON MUETTE des bots (12b ps._bd, |C| ≥ 0,03 = 12b
//   VETO ; repli : rien) devient une entrée, une par bougie close et par paire (AA : le pas de SA paire, 02 _aaPas, à l'école réelle seulement ;
//   EV : son pas ; RE : son pas), au dernier prix réel (refusé à plus de 2 min), avec la perte max qu'aurait le vrai trade (celle que 10f passe à
//   03 _thNote, même formule que _lossCapSweep). Elle est jugée par 03 _thWalk (le chemin du seuil appris, mot pour mot, coût 0 → le BRUT) aux
//   horizons TH_HZ (1, 2, 4, 8, 16 bougies de son pas) : perte max touchée avant la sortie → −perte max ; sinon le mouvement à la clôture de la
//   bougie de sortie. LONG ET SHORT : chaque sens a ses stratégies, dans les trois modes. Rien n'est un trade, rien ne touche un portefeuille :
//   aucun virtuel dans le RE (ses entrées sont une étude, jamais une position ni un chiffre de l'écran RE).
// UNE STRATÉGIE = mode · paire · sens · pas · tenue H (TH_HZ) · conviction minimale des bots L (les 5 queues TH_TOP du seuil appris) · [accord du
//   mode d'avant]. Elle se REJOUE comme le RE la jouerait : une position à la fois par paire (une entrée pendant la tenue de la précédente ne compte
//   pas), au COÛT BITVAVO de la paire (10e6 _coutRePct : la destination est l'argent réel ; pas de marché Bitvavo : aucune stratégie), et elle est
//   PROUVÉE par la loi du système (03 _fitProven via 12d prouvee : E = Σ net / Σ |net|, Kish, Wilson 95 % > 50 %, ≥ FIT_MIN_N trades). La
//   meilleure = celle qui gagne le plus au total parmi les prouvées (règle de 03 _thEval). Aucun chiffre neuf.
// 1a · L'AA garde SA meilleure par paire · sens ; prouvée → ENVOYÉE à l'EV (📤) ; plus prouvée → reprise (↩️).
// 2a · L'EV FUSIONNE la sienne et celle reçue de l'AA : tenue de l'une ou de l'autre (celle de l'AA ramenée en bougies de l'EV), conviction de l'une
//   ou de l'autre, avec ou sans l'ACCORD de l'AA (au moment de l'entrée, la décision des bots de l'AA sur la paire va dans le même sens avec la
//   conviction de sa stratégie) — chaque mélange rejoué sur les entrées de l'EV ; le meilleur prouvé est la stratégie AMÉLIORÉE (≥ la sienne :
//   elle est parmi les mélanges) → ENVOYÉE au RE (🧬). Figée tant qu'elle reste prouvée ; la perd → reprise, et une nouvelle peut naître.
// 3a · Le RE FUSIONNE de même la sienne et celle reçue de l'EV (accord = la stratégie de l'EV dit oui à l'entrée : décision des bots de l'EV dans le
//   sens, conviction ≥ la sienne, et l'accord de l'AA si l'EV l'exige) → PROPOSÉE au réel (🧬), figée.
// 4 · VÉRIFIÉE par UNE épreuve, à taille fixe, avec la loi du seuil appris qu'elle remplace (03 _thEval : TH_MIN_N trades, TH_MIN_B créneaux, Student,
//   Bonferroni) sur les seules décisions du RE venues APRÈS sa proposition (hors de l'échantillon qui l'a choisie) ; ratée → reprise, réglages retenus. Et la
//   chaîne tient AVEC LES MÊMES maillons (l'EV envoie toujours CETTE stratégie, l'AA la sienne) → ✅ le RE peut trader en réel. 10f : en RE, la décision des bots ne devient un
//   ordre Bitvavo QUE par une stratégie vérifiée de la chaîne (S.bdChaine.seul = 0 rend l'ancienne voie : seuil appris + bases solides) ; la
//   position est tenue H bougies (np._thX : l'infrastructure des horizons appris — ni TP / SL, ni retournement, ni proposition avant), sauf perte max.
//   Chaque résultat réel est retenu par paire · sens et réglages (S.bdChaine.reel, survit à la stratégie) ; après FIT_MIN_N trades réels à net ≤ 0,
//   erreur retenue (S.bdChaine.non) : ces réglages ne sont plus jamais proposés. Perte max de la position = celle de l'entrée (np._capCh, lue par _lossCapSweep).
// SHORT EN RÉEL : Bitvavo ne permet pas le trading sur marge (long à levier / short) par l'API (aide Bitvavo « How do I open, manage, and close a
//   margin position? », mise à jour le 16/11/2026 : « not yet available over the API ») — AURA passe ses ordres par l'API (serveur/reel.js) : une
//   stratégie SHORT vérifiée en RE est GARDÉE, dite (« short prêt ») et non exécutée ; le jour où Bitvavo l'ouvre, il suffit de la brancher.
// Registre S.bdChaine = { v: 1, on: 1, seul: 1, depuis, e: { mode: { paire: { p: [entrées en attente], r: [lignes jugées] } } }, s: { mode: { 'paire|sens':
//   meilleure } }, f: { paperReal: { 'paire|sens': fusion envoyée au RE }, real: { 'paire|sens': fusion proposée / vérifiée } }, non: { 'paire|sens': [signatures
//   retenues en erreur] }, reel: { 'paire|sens': { signature: { n, net } } } } (09b1 / 09b2 / manifeste). Ligne jugée : [t (s), pas (min), sens, C × 1000, C de l'AA × 1000, C de l'EV × 1000, brut × 10 000
//   aux 5 horizons (null : chemin inconnu)]. Fenêtre : celle du seuil appris (03 _thRefresh : 1,5 × TH_MIN_B × (plus long horizon + 1) bougies).
// Serveur seulement (un écran n'écrit rien). Débrancher (réversible) : S.bdChaine.on = 0 (plus rien n'est noté ni proposé ; le RE reprend l'ancienne voie).
// Lecture : window._chaine.etat(), `aura_lire S bdChaine`.
(function () {
  'use strict';
  var G = (typeof globalThis !== 'undefined') ? globalThis : window;
  var MODES = ['sim', 'paperReal', 'real'];
  var NOM = { sim: 'AA', paperReal: 'EV', real: 'RE' };
  var TF_MS = { '1m': 60000, '3m': 180000, '5m': 300000, '15m': 900000, '30m': 1800000, '1h': 3600000, '2h': 7200000, '4h': 14400000, '1j': 86400000, '1d': 86400000 };
  var VETO = 0.03;   // 12b : |vote| < 0,03 = la voix ne dit rien
  var V = '20261214b';
  var dernierCalcul = 0, enCalcul = false;

  function num(x) { x = Number(x); return isFinite(x) ? x : 0; }
  function r3(x) { return Math.round(num(x) * 1000) / 1000; }
  function hz() { return (typeof TH_HZ !== 'undefined' && Array.isArray(TH_HZ) && TH_HZ.length) ? TH_HZ : [1, 2, 4, 8, 16]; }
  function top() { return (typeof TH_TOP !== 'undefined' && Array.isArray(TH_TOP) && TH_TOP.length) ? TH_TOP : [1, 0.5, 0.25, 0.1, 0.05]; }
  function minB() { return (typeof TH_MIN_B !== 'undefined') ? TH_MIN_B : 20; }
  function minN() { return (typeof FIT_MIN_N !== 'undefined') ? FIT_MIN_N : 5; }
  function ecran() { try { var c = G._auraCerveau; return !!(c && typeof c.ecran === 'function' && c.ecran() === true); } catch (e) { return false; } }
  function actif() { var R = (typeof S !== 'undefined' && S) ? S.bdChaine : null; return !(R && R.on === 0); }
  function seul() { var R = (typeof S !== 'undefined' && S) ? S.bdChaine : null; return actif() && !(R && R.seul === 0); }
  function pasMode(mode) { if (mode === 'paperReal') return S.paperRealTimeframe || '15m'; if (mode === 'real') return S.realTimeframe || '15m'; return null; }
  function lab(fm) { var m = num(fm); return m >= 1440 ? (m / 1440) + ' j' : m >= 60 ? (m / 60) + ' h' : m + ' min'; }
  function sg(x, d) { return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(d); }
  function cout(pair) { try { if (typeof _coutRePct === 'function') { var c = _coutRePct(pair); return (c === null || c === undefined) ? null : num(c); } } catch (e) {} return null; }
  function prouvee(o) {
    if (!o) return false;
    try { if (G._strat && typeof G._strat.prouvee === 'function') return !!G._strat.prouvee(o.n, o.abs, o.net, o.net2); } catch (e) {}
    var n = num(o.n), abs = num(o.abs), net = num(o.net), net2 = num(o.net2);   // même loi que 03 _fitProven (si 12d n'est pas chargé : bancs)
    if (n < minN() || !(abs > 0) || !(net > 0)) return false;
    try { if (typeof _fitProven === 'function') return _fitProven(abs, net, net2, n) > 0; } catch (e) {}
    var E = net / abs, k = net2 > 0 ? (abs * abs) / net2 : n, z = 1.96, p = (E + 1) / 2;
    if (!(k > 0)) return false;
    return (p + z * z / (2 * k) - z * Math.sqrt(Math.max(0, p * (1 - p) / k + z * z / (4 * k * k)))) / (1 + z * z / k) > 0.5;
  }
  function registre() {
    if (typeof S === 'undefined' || !S) return null;
    var R = S.bdChaine;
    if (!R || typeof R !== 'object' || R.v !== 1) R = S.bdChaine = { v: 1, on: 1, seul: 1, depuis: Date.now() };
    ['e', 's'].forEach(function (x) { if (!R[x] || typeof R[x] !== 'object') R[x] = {}; MODES.forEach(function (m) { if (!R[x][m] || typeof R[x][m] !== 'object') R[x][m] = {}; }); });
    if (!R.f || typeof R.f !== 'object') R.f = {};
    ['paperReal', 'real'].forEach(function (m) { if (!R.f[m] || typeof R.f[m] !== 'object') R.f[m] = {}; });
    if (!R.non || typeof R.non !== 'object') R.non = {};
    if (!R.reel || typeof R.reel !== 'object') R.reel = {};
    return R;
  }
  function journal(icon, desc, mode) {
    try {
      if (!S.chainLog) return;
      S.chainLog.push({ icon: icon, desc: desc, hash: (typeof rndHash === 'function') ? rndHash() : Math.random().toString(36).slice(2, 8), time: (typeof nowStr === 'function') ? nowStr() : new Date().toLocaleTimeString(), m: mode });
      if (S.chainLog.length > 100) S.chainLog.splice(0, S.chainLog.length - 100);
    } catch (e) {}
  }
  function prix(pair) {
    try {
      var px = (typeof _rcLastPrice === 'function') ? num(_rcLastPrice(pair)) : 0;
      if (!(px > 0) || (typeof _rcPriceAge === 'function' && _rcPriceAge(pair) > 120000)) return 0;
      return px;
    } catch (e) { return 0; }
  }
  // La décision des bots d'un AUTRE mode sur la paire, si elle est fraîche (règle de 08 : moins de max(2,5 bougies de son pas, 2 min)) : son C, sinon 0
  function voixDe(mode, pair, now) {
    try {
      var w = (typeof _walletFor === 'function') ? _walletFor(mode) : (S.walletStore && S.walletStore[mode]);
      var ps = w && w.pairStates && w.pairStates[pair], d = ps && ps._bd;
      if (!d || d.repli || d.C === null || d.C === undefined) return 0;
      if (mode === 'sim' && !(typeof _aaReelle === 'function' && _aaReelle() === true)) return 0;   // [relecture A6] l'école sur bougies fabriquées n'est l'accord de personne
      var f = TF_MS[mode === 'sim' ? ps._pas : pasMode(mode)] || 0;
      if (!(f > 0) || !(now - num(d.t) <= Math.max(2.5 * f, 120000))) return 0;   // fraîche : la règle de 08 resolvePairCycle (série périmée au-delà de max(2,5 pas, 2 min))
      return r3(d.C);
    } catch (e) { return 0; }
  }

  // ── 1-3 · L'ENREGISTREUR : appelé par 10f à chaque décision de cycle (enveloppe de 03 _thNote, après 12b) ──
  var dernierCap = {};
  function entree(pair, signal, capPct, capPctC) {
    try {
      if (!actif() || ecran() || typeof S === 'undefined' || !S) return false;
      var mode = S.tradingMode; if (MODES.indexOf(mode) < 0) return false;
      if (mode === 'sim' && !(typeof _aaReelle === 'function' && _aaReelle() === true)) return false;   // l'école sur bougies fabriquées n'invente rien de réel
      var ps = S.pairStates && S.pairStates[pair], bd = ps && ps._bd, now = Date.now();
      if (!bd || bd.repli || bd.C === null || bd.C === undefined || !(now - num(bd.t) < 60000)) return false;   // la décision des BOTS de ce cycle
      var C = num(bd.C); if (!(Math.abs(C) >= VETO)) return false;
      var pas = mode === 'sim' ? (G._aaPasCtx || (ps && ps._pas)) : pasMode(mode), f = TF_MS[pas];
      if (!pas || !(f > 0)) return false;
      if (cout(pair) === null) return false;                                    // pas de marché Bitvavo : la chaîne n'y mène nulle part
      var px = prix(pair); if (!(px > 0)) return false;
      var arr = (S.realCandles && S.realCandles[pair] && S.realCandles[pair][pas]) || [];
      if (arr.length < 2) return false;
      var last = arr[arr.length - 1], kb = arr[arr.length - 2];
      if (!last || last._gap || !kb || kb._gap) return false;
      var k = num(kb.ts), R = registre(), E = R.e[mode][pair] || (R.e[mode][pair] = { p: [], r: [] });
      if (!Array.isArray(E.p)) E.p = []; if (!Array.isArray(E.r)) E.r = [];
      if (E.p.some(function (q) { return q && q.k === k && q.tf === pas; })) return false;   // une entrée par bougie close
      if (E.p.length >= 2 * (Math.max.apply(null, hz()) + 4)) return false;                 // garde mémoire (ne devrait jamais arriver : jugées 4 bougies après la sortie au plus)
      var d = C > 0 ? 1 : -1, s = num(signal);
      var cap = (s !== 0 && (s > 0 ? 1 : -1) !== d) ? num(capPctC) : num(capPct);           // la mémoire a retourné le signal : la perte max du sens des bots
      if (!(cap > 0)) return false;
      var s0 = Math.floor(now / f) * f, cur = (num(last.ts) === s0) ? last : null;
      E.p.push({ p: pair, k: k, t: now, px: px, d: d, c: r3(Math.abs(C)), f: f, tf: pas, cap: r3(cap),
        x: hz().map(function (h) { return Math.floor((now + h * f) / f) * f; }), n: hz().map(function () { return null; }),
        s: s0 - f, s0: s0, el: cur ? num(cur.l) : px, eh: cur ? num(cur.h) : px, hit: 0,
        a: mode === 'sim' ? 0 : voixDe('sim', pair, now), e: mode === 'real' ? voixDe('paperReal', pair, now) : 0 });
      dernierCap[mode + '|' + pair] = { cap: r3(cap), t: now };
      return true;
    } catch (e) { return false; }
  }
  // Les entrées dont le chemin est connu jusqu'à leur dernier horizon deviennent des lignes (03 _thWalk, coût 0 : le brut)
  function juge(now) {
    var R = registre(), n = 0; if (!R || typeof _thWalk !== 'function') return 0;
    MODES.forEach(function (m) {
      Object.keys(R.e[m]).forEach(function (pair) {
        var E = R.e[m][pair]; if (!E || !Array.isArray(E.p)) return;
        var keep = [];
        E.p.forEach(function (q) {
          if (!q || !(q.px > 0) || !Array.isArray(q.x) || !Array.isArray(q.n)) return;
          var w; try { w = _thWalk(q, 0, now); } catch (e) { keep.push(q); return; }
          if (w && w.open) { keep.push(q); return; }
          E.r.push(enLigne(q));
          n++;
        });
        E.p = keep;
        var hmax = Math.max.apply(null, hz());
        E.r = E.r.filter(function (r) { return Array.isArray(r) && r[0] * 1000 >= now - 1.5 * minB() * (hmax + 1) * r[1] * 60000; });   // fenêtre du seuil appris
      });
    });
    if (n) R.dirty = 1;
    return n;
  }

  // ── LE REJEU d'une stratégie, comme le RE la jouerait ──
  // θ = { fm (pas, min), i (indice de TH_HZ), L (conviction minimale), ok (filtre d'accord ou null) } ; d = sens ; c = coût Bitvavo (%)
  // [relecture A4] « une position à la fois », comme le RE la joue : à la clôture de la bougie de sortie, la vente vient d'être demandée à Bitvavo (19g) — la
  // décision prise à cette clôture ne peut pas ouvrir ; la suivante (une bougie plus tard) le peut. [N2] une entrée au résultat inconnu (chemin troué, ou pas
  // encore jugée à cet horizon) aurait tenu la position : elle la bloque, sans compter. L (liste) : les trades comptés [t, net], pour la vérification.
  function rejoue(lignes, d, th, c, depuis, liste) {
    var f = th.fm * 60000, h = hz()[th.i], libre = 0, o = { n: 0, g: 0, net: 0, abs: 0, net2: 0 };
    if (liste) o.L = [];
    lignes.forEach(function (r) {
      if (r[1] !== th.fm || r[2] !== d || r[3] / 1000 < th.L - 1e-9) return;
      if (depuis && !(r[0] * 1000 > depuis)) return;
      if (th.ok && !th.ok(r)) return;
      var t = r[0] * 1000; if (t < libre) return;                               // une position à la fois : la précédente est encore tenue (ou sa vente en cours)
      libre = Math.floor((t + h * f) / f) * f + 2 * f;                          // fin de la bougie de sortie + la bougie où la vente se fait
      var g = r[6 + th.i]; if (typeof g !== 'number') return;
      var v = g / 10000 - c;
      o.n++; if (v > 0) o.g++; o.net += v; o.abs += Math.abs(v); o.net2 += v * v;
      if (liste) o.L.push([t, v]);
    });
    return o;
  }
  function niveaux(lignes, fm, d) {
    var cs = lignes.filter(function (r) { return r[1] === fm && r[2] === d; }).map(function (r) { return r[3] / 1000; }).sort(function (a, b) { return b - a; });
    if (!cs.length) return [];
    var L = []; top().forEach(function (q) { var v = cs[Math.max(1, Math.ceil(q * cs.length)) - 1]; if (L.indexOf(v) < 0) L.push(v); });
    return L;
  }
  function plusProche(hTemps, fm) {   // tenue d'une autre stratégie (en ms) ramenée à l'horizon le plus proche (en échelle log) au pas fm
    var f = fm * 60000, best = 0, bd = Infinity;
    hz().forEach(function (h, i) { var dd = Math.abs(Math.log((h * f) / Math.max(1, hTemps))); if (dd < bd) { bd = dd; best = i; } });
    return best;
  }
  function signature(th) { return th.fm + ':' + th.i + ':' + (th.acc ? 1 : 0); }   // [relecture A2] sans L : un quantile qui bouge avec la fenêtre ne rouvre pas une erreur retenue
  function fiche(mode, pair, d, th, o) {
    return { mode: mode, pair: pair, sens: d > 0 ? 'long' : 'short', fm: th.fm, i: th.i, h: hz()[th.i], L: r3(th.L), acc: !!th.acc, LE: th.LE !== undefined ? r3(th.LE) : undefined,
      accA: th.accA !== undefined ? !!th.accA : undefined, LA: th.LA !== undefined ? r3(th.LA) : undefined, de: th.de,
      n: o.n, gagnants: o.g, net: r3(o.net), netMoyen: o.n ? r3(o.net / o.n) : null, abs: o.abs, net2: o.net2, prouvee: prouvee(o) };
  }
  // [relecture A5] les lignes jugées + les entrées encore en attente, avec les horizons déjà jugés (comme 03 _thEvalH) : l'EV au pas du jour n'attend pas 16 jours
  function enLigne(q) { return [Math.round(q.t / 1000), Math.round(q.f / 60000), q.d, Math.round(num(q.c) * 1000), Math.round(num(q.a) * 1000), Math.round(num(q.e) * 1000)]
    .concat((q.n || []).map(function (v) { return (typeof v === 'number' && isFinite(v)) ? Math.round(v * 10000) : null; })); }
  function lignesDe(R, mode, pair) {
    var E = R.e[mode][pair]; if (!E) return [];
    var L = Array.isArray(E.r) ? E.r.slice() : [];
    (Array.isArray(E.p) ? E.p : []).forEach(function (q) { if (q && Array.isArray(q.n) && q.px > 0) L.push(enLigne(q)); });
    return L.sort(function (a, b) { return a[0] - b[0]; });
  }
  // La meilleure stratégie PROPRE d'un mode (sans accord) pour paire · sens : prouvée d'abord, puis le plus gros total ; sinon la plus proche (à l'étude)
  function meilleure(R, mode, pair, d, c) {
    var L = lignesDe(R, mode, pair), fms = [];
    L.forEach(function (r) { if (r[2] === d && fms.indexOf(r[1]) < 0) fms.push(r[1]); });
    if (mode !== 'sim') { var fmM = (TF_MS[pasMode(mode)] || 0) / 60000; fms = fms.filter(function (x) { return x === fmM; }); }   // EV / RE : leur pas d'aujourd'hui
    var best = null, bestO = null, bestP = false;
    fms.forEach(function (fm) {
      niveaux(L, fm, d).forEach(function (lv) {
        hz().forEach(function (h, i) {
          var th = { fm: fm, i: i, L: lv }, o = rejoue(L, d, th, c), p = prouvee(o);
          if (!o.n) return;
          if (!best || (p && !bestP) || (p === bestP && o.net > bestO.net)) { best = th; bestO = o; bestP = p; }
        });
      });
    });
    return best ? fiche(mode, pair, d, best, bestO) : null;
  }
  // La FUSION : la sienne (P) + celle reçue (A, d'un autre pas) → mélanges (tenue, conviction, accord), rejoués sur les entrées du mode ; le meilleur prouvé
  function fusionne(R, mode, pair, d, c, P, A, accord) {
    var L = lignesDe(R, mode, pair), fm = (TF_MS[pasMode(mode)] || 0) / 60000; if (!fm || !A) return null;
    // les mélanges : tout ce que ce mode sait essayer lui-même (ses tenues TH_HZ, ses niveaux de conviction TH_TOP — sa stratégie est parmi eux) + ce que la
    // stratégie reçue apporte (sa tenue ramenée au pas du mode, sa conviction, son ACCORD) ; « de » dit d'où vient chaque réglage du mélange retenu
    var Hs = [], Ls = [], non = R.non[pair + '|' + (d > 0 ? 'long' : 'short')] || [];
    var iA = plusProche(A.h * A.fm * 60000, fm), Pi = (P && P.fm === fm) ? P.i : null;
    hz().forEach(function (h, i) { Hs.push({ i: i, de: i === iA ? (Pi === iA ? NOM[mode] + ' et ' + NOM[A.mode] : NOM[A.mode]) : NOM[mode] }); });
    niveaux(L, fm, d).forEach(function (lv) { Ls.push({ L: lv, de: Math.abs(lv - A.L) < 1e-9 ? NOM[mode] + ' et ' + NOM[A.mode] : NOM[mode] }); });
    if (!Ls.some(function (x) { return Math.abs(x.L - A.L) < 1e-9; })) Ls.push({ L: A.L, de: NOM[A.mode] });
    var best = null, bestO = null;
    Hs.forEach(function (hh) {
      Ls.forEach(function (ll) {
        [false, true].forEach(function (ac) {
          var th = { fm: fm, i: hh.i, L: ll.L, acc: ac, ok: ac ? accord : null, de: { tenue: hh.de, conviction: ll.de, accord: ac ? NOM[A.mode] : null } };
          if (non.indexOf(signature(th)) >= 0) return;                          // retenue en erreur par le réel : jamais reproposée
          var o = rejoue(L, d, th, c); if (!prouvee(o)) return;
          if (!best || o.net > bestO.net) { best = th; bestO = o; }
        });
      });
    });
    return best ? { th: best, o: bestO } : null;
  }
  function accordAA(d, LA) { return function (r) { return r[4] !== 0 && (r[4] > 0 ? 1 : -1) === d && Math.abs(r[4]) / 1000 >= LA - 1e-9; }; }
  function accordEV(d, F) {   // la stratégie de l'EV dit oui à l'entrée : sa décision dans le sens, conviction ≥ la sienne, et l'accord de l'AA si elle l'exige
    return function (r) {
      if (!(r[5] !== 0 && (r[5] > 0 ? 1 : -1) === d && Math.abs(r[5]) / 1000 >= F.L - 1e-9)) return false;
      return !F.acc || (r[4] !== 0 && (r[4] > 0 ? 1 : -1) === d && Math.abs(r[4]) / 1000 >= num(F.LA) - 1e-9);
    };
  }
  function thDe(F, mode) {   // une fusion figée → θ rejouable
    var d = F.sens === 'long' ? 1 : -1;
    return { fm: F.fm, i: F.i, L: F.L, acc: F.acc, ok: F.acc ? (mode === 'real' ? accordEV(d, { L: F.LE, acc: F.accA, LA: F.LA }) : accordAA(d, F.LA)) : null };
  }
  function phrase(F) { return F.pair + ' ' + String(F.sens).toUpperCase() + ' · ' + lab(F.fm) + ' · tenue ' + F.h + ' bougie(s) · conviction ≥ ' + F.L.toFixed(2) + (F.acc ? ' · avec accord ' + (F.de && F.de.accord || '') : '') + ' · ' + F.n + ' trades, ' + sg(F.netMoyen || 0, 2) + ' %/trade au coût Bitvavo'; }

  // ── 1a, 2a, 3a, 4 · LA CHAÎNE (toutes les 5 min après de nouvelles lignes, au plus tard toutes les heures) ──
  // [relecture A3] chaque maillon garde l'identité de sa source : l'envoi de l'AA = sa signature à la date d'envoi ; la fusion de l'EV porte l'envoi de l'AA
  // qu'elle a fusionné (src) ; celle du RE, la proposition de l'EV (src). Une source qui change (autre stratégie, même si elle est prouvée) → reprise en cascade.
  // [relecture A1] VÉRIFIÉE = une seule épreuve, à taille fixe, avec la loi du SEUIL APPRIS qu'elle remplace en RE (03 _thEval : au moins TH_MIN_N trades,
  // TH_MIN_B créneaux, Student, Bonferroni sur les 25 essais) sur les TH_MIN_N premiers trades venus APRÈS la proposition — passée : vérifiée ; ratée :
  // reprise, et ses réglages (signature) ne sont plus jamais reproposés. Jamais re-testée en continu (l'arrêt optionnel donnait 8 à 18 % de « vérifiée » à tort).
  function minNV() { return (typeof TH_MIN_N !== 'undefined') ? TH_MIN_N : 30; }
  function epreuve(L, h, fm) {   // → true / false (une seule fois) ; null si pas encore assez de trades nouveaux
    if (!Array.isArray(L) || L.length < minNV()) return null;
    if (typeof _thEval !== 'function') return false;                         // sans la loi du seuil appris : jamais vérifiée
    var B = (h + 1) * fm * 60000, obs = L.slice(0, minNV()).map(function (x) { return { c: 1, n: x[1], b: Math.floor(x[0] / B) }; });
    var r = _thEval(obs); return !!(r && r.open);
  }
  function srcAA(A) { return A && A.env ? A.env + '|' + signature(A) : null; }
  function retenue(R, k, sig) { return (R.non[k] || []).indexOf(sig) >= 0; }
  function retenir(R, k, sig) { var a = R.non[k] = R.non[k] || []; if (a.indexOf(sig) < 0) a.push(sig); }
  function amont(th, A) { var de = th.de || {}, n = NOM[A.mode]; return !!(th.acc || String(de.tenue || '').indexOf(n) >= 0 || String(de.conviction || '').indexOf(n) >= 0); }   // [relecture N6] la fusion contient-elle quelque chose de l'amont ?
  function calcule(now) {
    var R = registre(); if (!R || !actif()) return null;
    var pairs = {};
    MODES.forEach(function (m) { Object.keys(R.e[m]).forEach(function (p) { pairs[p] = 1; }); });
    Object.keys(pairs).forEach(function (pair) {
      var c = cout(pair); if (c === null) return;
      [1, -1].forEach(function (d) {
        var k = pair + '|' + (d > 0 ? 'long' : 'short'), K = k.replace('|', ' ').toUpperCase();
        // 1-3 · chaque mode garde SA meilleure
        MODES.forEach(function (m) {
          var b = meilleure(R, m, pair, d, c), old = R.s[m][k];
          if (!b) {                                                              // plus de lignes dans la fenêtre : l'ancienne reste gardée (rien n'est effacé)…
            if (old && m === 'sim' && old.env) { old.env = null; journal('↩️', 'Chaîne · AA reprend sa stratégie ' + K + ' (plus aucune décision dans sa fenêtre : rien ne la prouve plus)', 'sim'); }
            return;                                                              // … mais une stratégie que plus rien ne prouve n'est plus envoyée
          }
          b.t = now; b.depuis = (old && old.prouvee && b.prouvee) ? old.depuis : (b.prouvee ? now : null);
          if (m === 'sim') {
            var meme = !!(old && old.env && b.prouvee && signature(old) === signature(b));
            b.env = meme ? old.env : (b.prouvee ? now : null);
            if (b.env && !meme) journal('📤', 'Chaîne · AA → EV : ' + (old && old.env ? 'NOUVELLE ' : '') + 'stratégie prouvée envoyée · ' + phrase(b), 'sim');
            else if (!b.env && old && old.env) journal('↩️', 'Chaîne · AA reprend sa stratégie ' + K + ' (plus prouvée)', 'sim');
          }
          R.s[m][k] = b;
        });
        // 2a · l'EV fusionne la sienne et celle de l'AA
        var A = R.s.sim[k], sA = srcAA(A), Fe = R.f.paperReal[k];
        if (Fe) {
          var oe = rejoue(lignesDe(R, 'paperReal', pair), d, thDe(Fe, 'paperReal'), c);
          var why = !sA ? 'l\'AA ne l\'envoie plus' : (Fe.src !== sA ? 'l\'AA envoie une autre stratégie' : (!prouvee(oe) ? 'plus prouvée' : (Fe.fm !== (TF_MS[pasMode('paperReal')] || 0) / 60000 ? 'pas de l\'EV changé' : null)));
          if (why) { journal('↩️', 'Chaîne · EV reprend sa stratégie améliorée ' + K + ' (' + why + ')', 'paperReal'); delete R.f.paperReal[k]; Fe = null; }
          else { Fe.n = oe.n; Fe.gagnants = oe.g; Fe.net = r3(oe.net); Fe.netMoyen = oe.n ? r3(oe.net / oe.n) : null; Fe.abs = oe.abs; Fe.net2 = oe.net2; Fe.t = now; }
        }
        if (!Fe && sA) {
          var Pe = R.s.paperReal[k], fx = fusionne(R, 'paperReal', pair, d, c, Pe, A, accordAA(d, A.L));
          if (fx) {
            Fe = R.f.paperReal[k] = fiche('paperReal', pair, d, Object.assign({}, fx.th, { LA: A.L }), fx.o);
            Fe.prop = now; Fe.t = now; Fe.src = sA; Fe.gain = (Pe && Pe.prouvee) ? r3(fx.o.net - Pe.net) : null;
            journal('🧬', 'Chaîne · EV ' + (amont(fx.th, A) ? 'fusionne la sienne et celle de l\'AA → stratégie améliorée' : 'compare : la stratégie de l\'AA n\'améliore pas la sienne → elle garde la sienne') + ', prouvée, envoyée au RE · ' + phrase(Fe) + (Fe.gain !== null ? ' (' + sg(Fe.gain, 2) + ' % au total sur la sienne seule)' : ''), 'paperReal');
          }
        }
        // 3a · le RE fusionne la sienne et celle de l'EV ; 4 · vérifiée : une épreuve, sur ses décisions nouvelles
        var Fr = R.f.real[k];
        if (Fr) {
          var Lr = lignesDe(R, 'real', pair), thr = thDe(Fr, 'real'), orr = rejoue(Lr, d, thr, c), onv = rejoue(Lr, d, thr, c, Fr.prop, true);
          var whyR = !Fe ? 'l\'EV ne l\'envoie plus' : (Fr.src !== Fe.prop ? 'l\'EV envoie une autre stratégie' : (Fr.fm !== (TF_MS[pasMode('real')] || 0) / 60000 ? 'pas du RE changé' : null));
          var ep = (!whyR && !Fr.ver) ? epreuve(onv.L, Fr.h, Fr.fm) : null;   // l'épreuve d'abord : ratée, ses réglages sont retenus (même si la preuve d'ensemble tombe aussi)
          if (!whyR && ep !== false && !prouvee(orr)) whyR = 'plus prouvée';
          if (!whyR) {
            if (ep === false) { whyR = 'épreuve ratée sur ses ' + minNV() + ' décisions nouvelles (loi du seuil appris) — réglages retenus, jamais reproposés'; retenir(R, k, signature(Fr)); }
            else if (ep === true) {
              Fr.ver = 1; Fr.verifiee = now;
              var nv = onv.L.slice(0, minNV()), sv = nv.reduce(function (a, x) { return a + x[1]; }, 0);
              journal('✅', 'Chaîne · RE · ' + phrase(Fr) + ' · VÉRIFIÉE sur ses ' + nv.length + ' décisions nouvelles (' + sg(sv / nv.length, 2) + ' %/trade, loi du seuil appris) → '
                + (d > 0 ? 'le RE peut trader en réel sur Bitvavo' : 'short PRÊT, non exécuté : Bitvavo n\'ouvre pas le short par l\'API'), 'real');
            }
          }
          if (whyR) { journal('↩️', 'Chaîne · RE reprend sa stratégie ' + K + ' (' + whyR + ')' + (Fr.ver ? ' — le RE n\'ouvre plus par elle' : ''), 'real'); delete R.f.real[k]; Fr = null; }
          else { Fr.n = orr.n; Fr.gagnants = orr.g; Fr.net = r3(orr.net); Fr.netMoyen = orr.n ? r3(orr.net / orr.n) : null; Fr.abs = orr.abs; Fr.net2 = orr.net2; Fr.t = now; Fr.nouveaux = onv.n; Fr.netNouveaux = r3(onv.net); }
        }
        if (!Fr && Fe) {
          var Pr = R.s.real[k], fr = fusionne(R, 'real', pair, d, c, Pr, Fe, accordEV(d, Fe));
          if (fr) {
            Fr = R.f.real[k] = fiche('real', pair, d, Object.assign({}, fr.th, { LE: Fe.L, accA: Fe.acc, LA: Fe.LA }), fr.o);
            Fr.prop = now; Fr.t = now; Fr.src = Fe.prop; Fr.ver = 0; Fr.nouveaux = 0; Fr.gain = (Pr && Pr.prouvee) ? r3(fr.o.net - Pr.net) : null;
            journal('🧬', 'Chaîne · RE ' + (amont(fr.th, Fe) ? 'fusionne la sienne et celle de l\'EV → stratégie améliorée' : 'compare : la stratégie de l\'EV n\'améliore pas la sienne → il garde la sienne') + ', prouvée · ' + phrase(Fr)
              + ' · en épreuve sur ses ' + minNV() + ' prochaines décisions avant tout trade réel', 'real');
          }
        }
      });
    });
    R.dirty = 0; R.calc = now; dernierCalcul = now;
    return R;
  }

  // ── 4 · LE RE : peut-il trader en réel ici et maintenant ? (10f, à chaque décision du RE) ──
  function pourRE(pair, C) {
    try {
      if (!actif() || typeof S === 'undefined' || !S || !S.bdChaine) return null;
      var R = S.bdChaine, k = pair + '|long', F = R.f && R.f.real && R.f.real[k], Fe = R.f && R.f.paperReal && R.f.paperReal[k], A = R.s && R.s.sim && R.s.sim[k];
      if (!F || !F.ver || F.sens !== 'long') return null;                        // LONG seulement : Bitvavo au comptant (pas de short par l'API)
      if (!Fe || F.src !== Fe.prop || !A || Fe.src !== srcAA(A)) return null;   // la chaîne tient, avec les MÊMES maillons
      if (retenue(R, k, signature(F))) return null;                             // erreur retenue par le réel
      var fm = (TF_MS[pasMode('real')] || 0) / 60000; if (F.fm !== fm) return null;
      C = r3(C); if (!(C > 0) || C < F.L - 1e-9) return null;                  // [relecture N3] même arrondi que le rejeu
      if (F.acc) {
        var now = Date.now(), e = voixDe('paperReal', pair, now), a = voixDe('sim', pair, now);
        if (!(e > 0 && e >= num(F.LE) - 1e-9)) return null;
        if (F.accA && !(a > 0 && a >= num(F.LA) - 1e-9)) return null;
      }
      // [GO SÉANCES LECTURE · 16/12/2026] (relecture) la perte max d'entrée de la bougie EN COURS seulement : sans entrée notée à cette bougie (prix vieux, trou),
      // pas celle d'une bougie d'avant (autre agitation de séance) — 10f garde alors la perte max de CETTE décision (son stop)
      var dc = dernierCap['real|' + pair], f0 = F.fm * 60000, capC = (dc && f0 > 0 && Math.floor(num(dc.t) / f0) === Math.floor(Date.now() / f0)) ? dc.cap : null;
      return { ok: true, cle: k, sig: signature(F), h: F.h, f: F.fm * 60000, L: F.L, netMoyen: F.netMoyen, n: F.n, nouveaux: F.nouveaux, cap: capC || null };
    } catch (e) { return null; }
  }
  // Le RE retient : le net réel d'un trade pris par la chaîne (12b juge, net réel Bitvavo), par clé ET par signature, dans un registre qui SURVIT à la
  // stratégie (relecture A2) ; FIT_MIN_N trades réels à net ≤ 0 → erreur retenue : ces réglages ne sont plus jamais proposés ni joués pour cette paire · sens
  function retient(pos, net) {
    try {
      var R = registre(), k = String(pos._chaine || ''), sig = String(pos._chaineSig || ''); if (!k) return;
      if (!R.reel || typeof R.reel !== 'object') R.reel = {};
      var K = R.reel[k] = R.reel[k] || {}, x = K[sig] = K[sig] || { n: 0, net: 0 };
      x.n = num(x.n) + 1; x.net = num(x.net) + num(net); x.t = Date.now();
      var F = R.f.real[k], erreur = x.n >= minN() && !(x.net > 0);
      if (F && signature(F) === sig) F.re = { n: x.n, net: r3(x.net) };
      journal(num(net) > 0 ? '📗' : '📕', 'Chaîne · RE · ' + k.replace('|', ' ').toUpperCase() + ' · ' + sg(num(net), 2) + ' % net réel · ces réglages joués ' + x.n + ' fois, ' + sg(x.net, 2) + ' % au total'
        + (erreur ? ' — erreur retenue : jamais reproposés' : ''), 'real');
      if (erreur) { retenir(R, k, sig); if (F && signature(F) === sig) delete R.f.real[k]; }
    } catch (e) {}
  }

  // ENVELOPPES (une fois chacune ; l'originale reste sous ._avant ; les marques des autres enveloppes sont recopiées : 12b / 12d ne ré-enveloppent pas)
  function deja(fn, flag) { for (var i = 0; fn && i < 20; i++) { if (fn[flag]) return true; fn = fn._avant; } return false; }
  function marques(nv, an) { ['_bd', '_st'].forEach(function (x) { if (an && an[x]) nv[x] = an[x]; }); nv._ch = true; nv._avant = an; return nv; }
  function branche() {
    var n = 0;
    try {
      var t0 = G._thNote;
      if (typeof t0 === 'function' && !deja(t0, '_ch')) {
        G._thNote = marques(function (pair, signal, capPct, capPctC) { var r = t0.apply(this, arguments); try { entree(pair, signal, capPct, capPctC); } catch (e) {} return r; }, t0); n++;
      }
      var j0 = G._bdJuge;
      if (typeof j0 === 'function' && !deja(j0, '_ch')) {
        G._bdJuge = marques(function (pos) { var R = j0.apply(this, arguments); try { if (R && pos && pos._chaine && S.tradingMode === 'real') retient(pos, num(R.net)); } catch (e) {} return R; }, j0); n++;
      }
    } catch (e) {}
    return n;
  }
  branche();

  function battement() {
    try {
      branche();
      if (!(G._stateReady === true) || ecran() || !actif()) return;
      var now = Date.now(); registre(); juge(now);
      var R = S.bdChaine;
      if (!enCalcul && ((R.dirty && now - dernierCalcul >= 300000) || now - dernierCalcul >= 3600000)) {
        enCalcul = true;
        var go = function () { try { calcule(Date.now()); } catch (e) { try { G._decErr && G._decErr(e); } catch (_e) {} } enCalcul = false; };
        if (typeof setTimeout === 'function') setTimeout(go, 0); else go();
      }
    } catch (e) {}
  }
  if (typeof setInterval === 'function') setInterval(battement, 60000);

  function etat() {
    var R = (typeof S !== 'undefined' && S) ? S.bdChaine : null; if (!R) return null;
    var cnt = {}; MODES.forEach(function (m) { var a = 0, b = 0; Object.keys((R.e && R.e[m]) || {}).forEach(function (p) { var E = R.e[m][p]; a += (E.p || []).length; b += (E.r || []).length; }); cnt[NOM[m]] = { attente: a, jugees: b }; });
    return { V: V, on: R.on !== 0, seul: R.seul !== 0, entrees: cnt, AA: R.s && R.s.sim, EV: R.s && R.s.paperReal, RE: R.s && R.s.real, versRE: R.f && R.f.paperReal, reel: R.f && R.f.real, calc: R.calc || null };
  }
  if (typeof window !== 'undefined') {
    window._chaine = { V: V, entree: entree, juge: juge, calcule: calcule, rejoue: rejoue, meilleure: meilleure, fusionne: fusionne, pourRE: pourRE, retient: retient,
      branche: branche, battement: battement, etat: etat, seul: seul, actif: actif, voixDe: voixDe, prouvee: prouvee, plusProche: plusProche, signature: signature };
  }
})();
