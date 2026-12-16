// rejeu/preuve_pas.js — [GO RECHERCHE 1 H / 4 H · 17/12/2026] La décision des bots d'AURA aux pas de 1 h et de 4 h gagne-t-elle APRÈS les frais
// Bitvavo, sur des années ? Et la chaîne AA → EV → RE (12e) prouverait-elle quelque chose à ces pas ?
// Rams (16/12 « Reprise de Go », proposé par Claude : « go preuve aux pas de 1 h et 4 h … si ce n'est pas le cas, la chaîne ne prouvera jamais
// rien » ; 17/12 00:02 « Fo recherche 1h et 4h »). Aucun code de l'app n'est touché : le juge, la porte et la loi de la chaîne sont CEUX DE L'APP,
// extraits de js/ et exécutés en vm (comme rejeu/preuve_jour.js, dont ce script reprend la méthode au pas de 1 h / 4 h) :
//   · votes : les vraies voix (scouts + conseil), rejouées par `node rejeu/talent.js --pas 1h|4h` à la clôture de chaque bougie du pas, sur
//     60 bougies de ce pas (ce que lit l'EV à ce pas : 08 ps.candles = bougies du pas du mode) ;
//   · décision (PROXY, comme go preuve) : la moyenne des votes de la paire — sens = son signe, conviction = sa valeur absolue. La vraie décision
//     (12b : chaque bot pèse ses disciples par leur crédibilité apprise, puis 10f) n'est pas rejouée ici (dit) ;
//   · trade virtuel : 03 `_thWalk` tel quel — entrée à la clôture, sorties aux 5 horizons TH_HZ (1, 2, 4, 8, 16 bougies du pas), perte max
//     2 × k (k = 18d TF_ECHELLE[pas], le défaut de 03 _thNote sans stop connu), net = sens × mouvement − coût Bitvavo de la paire (10e6 `_coutRePct`) ;
//   · porte : 03 `_thEval` tel quel (5 niveaux de conviction, créneaux de h + 1 bougies, Student partagé entre 25 essais) — la porte du RE ;
//   · chaîne (--chaine 1) : 12e tel quel pour `rejoue`, `niveaux`, `prouvee`, `signature`, `epreuve` ; la sélection (meilleure prouvée par le
//     total net, réglages retenus jamais reproposés) est celle de 12e `fusionne` SANS stratégie amont (un seul mode : le RE jouerait au pas étudié).
// RÈGLE ÉCRITE ET POUSSÉE AVANT LE CALCUL (commit 0d68e88, 16/12/2026 23:14 UTC, aucun vote ni résultat 1 h / 4 h regardé ; seule l'heure est corrigée ici) :
//   Q1 · LA DÉCISION. À chaque pas (1 h, 4 h), deux variantes : LONG + SHORT (ce que décide l'app) et LONG seul (Bitvavo au comptant) = 4 essais.
//     Une variante PASSE si (1) la porte du RE (03 _thEval) PROUVE un horizon sur toute la période ET (2) la même queue (même horizon, même niveau
//     de conviction) est NETTE > 0 sur chacune des deux moitiés (avant / après le 01/03/2025). « Les bots gagnent au pas X » ⇔ une variante de ce
//     pas passe. Témoins (règle 10) : l'oracle de la bougie qui s'ouvre doit être PROUVÉ, le hasard doit rester FERMÉ — sinon aucun verdict.
//   Q2 · CHAQUE VOIX SEULE (--voix 1) : 20 voix × 2 variantes × 2 pas = 80 essais ; la porte seule laisserait passer ≈ 80 × 2,3 % ≈ 1,8 voix
//     par chance. Même règle à deux moitiés. Une voix qui passe = une CANDIDATE à rejuger sur les données à venir, pas une preuve.
//   Q3 · LA CHAÎNE (--chaine 1), si le RE jouait à ce pas : rejeu bougie par bougie, sans rien du futur (un horizon n'est connu qu'à la clôture
//     de sa bougie de sortie, ou de la bougie où la perte max est touchée) : entrée = chaque décision |C| ≥ 0,03 (12b VETO) ; fenêtre de 12e ;
//     proposée = la meilleure prouvée ; épreuve = 03 _thEval sur ses 30 décisions nouvelles (ratée → réglages retenus) ; vérifiée → elle joue,
//     une position à la fois, tant qu'elle reste prouvée et que ses trades joués ne sont pas en erreur (5 trades à net ≤ 0 → retenus).
//     Sans stratégie en cours, la meilleure est recherchée toutes les 4 h (l'app : chaque minute) : une proposition peut venir ≤ 3 h plus tard.
//     On compte les trades joués APRÈS vérification. « La chaîne gagnerait au pas X » ⇔ sur ses trades LONG joués (Bitvavo) : net total > 0 ET
//     loi de 03 _fitProven (Wilson 95 % sur E = Σ net / Σ |net|, Kish) > 0. Témoins : oracle → doit vérifier et gagner ; hasard → dit tel quel.
// RÉSULTAT (17/12/2026, données 15/05/2023 → 30/11/2026, 12 paires, token 20261216b) : Q1 · AUCUNE variante ne passe (1 h, 4 h ; LONG + SHORT et
//   LONG seul) — témoins vus (oracle prouvé, hasard fermé) ; Q2 · 0 voix sur 80 essais (aucune n'ouvre même la porte) ; Q3 · 4 h : 314 propositions,
//   2 épreuves ratées, 0 vérifiée (oracle : 3 vérifiées sur 71 épreuves, il gagne) ; 1 h : 391 propositions, 0 épreuve, 0 vérifiée (oracle : 0 sur 67 —
//   à 1 h, la chaîne ne verrait pas même un devin de la bougie suivante). Fidélité : `--jour` rend go preuve à l'identique (325/325) ; 4 000 trades
//   recalculés sans le code de l'app (rejeu/preuve_pas_verif.py) : 0 écart. Détail : PASSATION « GO RECHERCHE 1 H / 4 H ».
// usage : node rejeu/preuve_pas.js --data DIR_PREP --votes FICHIER_TALENT [--out rapport.json] [--voix 1] [--chaine 1] [--echantillon f.json]
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const ROOT = path.resolve(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
if (!A.data || !A.votes) { console.error('usage : --data DIR_PREP --votes FICHIER_TALENT [--out f] [--voix 1] [--chaine 1]'); process.exit(2); }
const meta = JSON.parse(fs.readFileSync(A.votes + '.json', 'utf8'));
const PAS = meta.pas || (meta.jour ? '1j' : null);
if (!PAS || !Array.isArray(meta.idx)) throw new Error('votes sans --pas (ni --jour)');
const F = { '1h': 3600000, '4h': 14400000, '1j': 86400000 }[PAS], M15 = 900000;
const PAIRS = meta.pairs, nP = PAIRS.length, nV = meta.voices.length, rows = meta.idx.length;
const vb = fs.readFileSync(A.votes), V = new Float32Array(vb.buffer, vb.byteOffset, vb.length / 4);
if (V.length !== rows * nP * nV) throw new Error('taille des votes');
const K = (() => { const m = rd('js/18d-jour.js').match(new RegExp("'" + PAS + "': ([0-9.]+)")); if (!m) throw new Error('18d TF_ECHELLE ' + PAS); return Number(m[1]); })();
const CAP = Math.round(Math.min(3 * K, Math.max(1.5 * K, 2 * K)) * 1000) / 1000;   // 03 _thNote sans stop connu

// ── le code de l'app, en vm : moteur du seuil appris (03), loi prouvée (03 _fitProven), coûts (10e6), loi de la chaîne (12e) ──
function between(s, a, b) { const i = s.indexOf(a); if (i < 0 || s.indexOf(a, i + 1) >= 0) throw new Error('ancre : ' + a.slice(0, 50)); const j = s.indexOf(b, i + a.length); if (j < 0) throw new Error('ancre fin : ' + b.slice(0, 50)); return s.slice(i, j); }
const s03 = rd('js/03-per-pair-position-buttons-controls-buid.js'), s12e = rd('js/12e-chaine.js');
const TH = between(s03, 'var TH_MIN_N = 30,', 'window._thNote = _thNote;');
const FIT = between(s03, 'const FIT_WINDOW = 60, FIT_MIN_N = 5;', 'const FIT_KEEP = 240;') + between(s03, 'function _fitProven(sw, se, sw2, n) {', '// Fitness sur les W derniers');
const CH = [between(s12e, '  var MODES = [', '  function registre() {'),
  between(s12e, '  // ── LE REJEU d\'une stratégie', '  // La FUSION'),
  between(s12e, '  function minNV()', '  function srcAA(A)')].join('\n');
const S = { tradingMode: 'real', realTimeframe: PAS, paperRealTimeframe: PAS, chainLog: [], realCandles: {}, realPairCycle: {} };
const ctx = { S, Math, Number, Object, Array, JSON, isFinite, String, console, window: {}, Date: { now: () => 0 }, nowStr: () => '' };
ctx.globalThis = ctx;
vm.createContext(ctx); vm.runInContext(rd('js/10e6-frais-slippage.js'), ctx); vm.runInContext(TH, ctx); vm.runInContext(FIT, ctx);
vm.runInContext('var G = globalThis;\n' + CH + '\nvar __ch = { rejoue: rejoue, niveaux: niveaux, prouvee: prouvee, signature: signature, epreuve: epreuve, hz: hz, minB: minB, minNV: minNV, VETO: VETO };', ctx);
const thWalk = ctx._thWalk, thEval = ctx._thEval, HZ = vm.runInContext('TH_HZ', ctx), cout = ctx._coutRePct, CHN = ctx.__ch;

// ── bougies du pas de chaque paire (agrégées des 15 min préparées) ──
const bars = {}, ix = {};
PAIRS.forEach(p => {
  const k = JSON.parse(fs.readFileSync(path.join(A.data, p.split('/')[0] + '.json'), 'utf8')).k, out = [];
  let cur = null;
  for (const r of k) { const t = Math.floor(r[0] / F) * F; if (!cur || cur.ts !== t) { cur = { ts: t, o: r[1], h: r[2], l: r[3], c: r[4] }; out.push(cur); } else { cur.h = Math.max(cur.h, r[2]); cur.l = Math.min(cur.l, r[3]); cur.c = r[4]; } }
  bars[p] = out; ix[p] = new Map(out.map((b, i) => [b.ts, i]));
});
const P0 = JSON.parse(fs.readFileSync(path.join(A.data, PAIRS[0].split('/')[0] + '.json'), 'utf8')).k;
const tClose = meta.idx.map(i => P0[i][0] + M15);   // fin de la bougie du pas de chaque ligne
tClose.forEach(t => { if (t % F) throw new Error('ligne hors clôture du pas'); });
let graine = 12345; const hasard = () => { graine = (graine * 1103515245 + 12345) % 2147483648; return graine / 2147483648; };

// un trade virtuel du RE (même forme que 03 _thNote : entrée à la clôture, bougie d'entrée = celle qui s'ouvre). Le chemin est lu sur la tranche de
// bougies [bougie close, sortie la plus lointaine + 1] (la dernière, « en cours », jamais lue — comme l'app à l'instant du jugement) : contrôlé
// identique au tableau entier sur les 300 premiers trades (sinon arrêt).
let controle = 0;
function virtuel(p, tc, d, c, co) {
  const iE = ix[p].get(tc - F); if (iE === undefined) return null;
  const px = bars[p][iE].c, tn = tc + 1000, s0 = Math.floor(tn / F) * F;
  const mk = () => ({ p, k: tc - F, t: tn, px, d, c: Math.round(c * 1000) / 1000, f: F, tf: PAS, cap: CAP, x: HZ.map(h => Math.floor((tn + h * F) / F) * F),
    n: HZ.map(() => null), s: s0 - F, s0, el: px, eh: px, hit: 0 });
  const q = mk(), iX = ix[p].get(q.x[q.x.length - 1]);
  S.realCandles[p] = { [PAS]: bars[p].slice(iE, iX === undefined ? bars[p].length : Math.min(bars[p].length, iX + 2)) };
  thWalk(q, co, Infinity);
  if (controle < 300) {
    controle++; const q2 = mk(); S.realCandles[p] = { [PAS]: bars[p] }; thWalk(q2, co, Infinity);
    const xl = q.x[q.x.length - 1], hv = h => (h && h <= xl) ? h : 0;   // une perte max touchée APRÈS la dernière sortie ne compte pour rien (le tableau entier continue le chemin)
    if (JSON.stringify(q2.n) !== JSON.stringify(q.n) || hv(q2.hit) !== hv(q.hit)) throw new Error('tranche ≠ tableau entier : ' + p + ' ' + tc);
  }
  return q;
}
// ── tous les trades virtuels, une fois : [ligne][paire][sens] → net (coût Bitvavo) et brut (coût 0) aux 5 horizons, et l'instant où chacun est connu ──
const nH = HZ.length, NET = new Float64Array(rows * nP * 2 * nH).fill(NaN), BRU = new Float64Array(rows * nP * 2 * nH).fill(NaN), CONNU = new Float64Array(rows * nP * 2 * nH).fill(Infinity);
const at = (r, j, d, i) => ((r * nP + j) * 2 + (d > 0 ? 0 : 1)) * nH + i;
const t0 = Date.now();
for (let r = 0; r < rows; r++) for (let j = 0; j < nP; j++) {
  const p = PAIRS[j], co = cout(p); if (co === null) continue;
  for (const d of [1, -1]) {
    const q = virtuel(p, tClose[r], d, 1, co); if (!q) continue;
    const qb = virtuel(p, tClose[r], d, 1, 0);
    for (let i = 0; i < nH; i++) {
      const v = q.n[i], vb2 = qb.n[i]; if (typeof v !== 'number' || !isFinite(v)) continue;
      NET[at(r, j, d, i)] = v; BRU[at(r, j, d, i)] = vb2;
      CONNU[at(r, j, d, i)] = (q.hit && q.hit <= q.x[i]) ? q.hit + F : q.x[i] + F;   // clôture de la bougie de la perte max, sinon de la bougie de sortie
    }
  }
}
process.stderr.write(`  trades virtuels : ${((Date.now() - t0) / 1000).toFixed(0)} s (contrôle tranche = tableau entier : ${controle} trades)\n`);
// --echantillon FICHIER : 2 000 trades virtuels tirés au sort (graine fixe), pour une vérification refaite sans ce code (rejeu/preuve_pas_verif.py)
if (A.echantillon) { let g = 4242; const rnd = () => { g = (g * 1103515245 + 12345) % 2147483648; return g / 2147483648; }; const ech = [];
  while (ech.length < 2000) { const r = Math.floor(rnd() * rows), j = Math.floor(rnd() * nP), d = rnd() < 0.5 ? 1 : -1, i = Math.floor(rnd() * nH), v = NET[at(r, j, d, i)];
    if (isFinite(v)) ech.push({ p: PAIRS[j], tc: tClose[r], d, h: HZ[i], net: v, cout: cout(PAIRS[j]) }); }
  fs.writeFileSync(A.echantillon, JSON.stringify({ pas: PAS, F, cap: CAP, trades: ech })); }

// une variante = une règle de décision → trades virtuels → porte par horizon (comme preuve_jour.js)
function juger(nom, decide, filtre) {
  const obs = HZ.map(() => []), brut = HZ.map(() => []);
  for (let r = 0; r < rows; r++) for (let j = 0; j < nP; j++) {
    const p = PAIRS[j], dc = decide(r, j, p); if (!dc || !dc.d) continue;
    if (filtre && !filtre(r, dc)) continue;
    const c = Math.round(dc.c * 1000) / 1000, tn = tClose[r] + 1000;
    HZ.forEach((h, i) => { const v = NET[at(r, j, dc.d, i)]; if (isFinite(v)) { obs[i].push({ c, n: v, b: Math.floor(tn / ((h + 1) * F)) }); brut[i].push(BRU[at(r, j, dc.d, i)]); } });
  }
  const hz = HZ.map((h, i) => { const e = thEval(obs[i]), m = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
    const t = e.best || e.near; return { h, n: obs[i].length, netMoyen: m(obs[i].map(o => o.n)), brutMoyen: m(brut[i]), ouvert: e.open, niveau: e.level,
      queue: t ? { niveau: t.level, n: t.n, creneaux: t.blocks, moyenne: t.mean, se: t.se, crit: t.crit, z: t.se > 0 ? t.mean / t.se : null } : null }; });
  const queueA = (i, niveau) => { const a = obs[i].filter(o => o.c >= niveau); return a.length ? a.reduce((s, o) => s + o.n, 0) / a.length : null; };
  return { nom, ouvert: hz.some(x => x.ouvert), hz, queueA };
}
const MOITIE = Date.UTC(2025, 2, 1);
function regle(nom, dec, f) {   // Q1 / Q2 : porte sur toute la période ET même queue nette > 0 sur les deux moitiés
  const tout = juger(nom, dec, f ? (r, dc) => f(dc) : null);
  const moit = [r => tClose[r] < MOITIE, r => tClose[r] >= MOITIE].map(m => juger(nom + ' · moitié', dec, (r, dc) => m(r) && (!f || f(dc))));
  let passe = false, quoi = null;
  tout.hz.forEach((x, i) => {
    if (!x.ouvert || passe) return;
    const m2 = moit.map(M => M.queueA(i, x.niveau));
    if (m2.every(q => q !== null && q > 0)) { passe = true; quoi = { h: x.h, niveau: x.niveau, moyenne: x.queue.moyenne, z: x.queue.z, moities: m2 }; }
  });
  return { tout, passe, quoi };
}
const vote = (r, j) => { let s = 0; const b = (r * nP + j) * nV; for (let v = 0; v < nV; v++) s += Math.max(-1, Math.min(1, V[b + v])); return s / nV; };
const decAura = (r, j) => { const m = vote(r, j); return m ? { d: m > 0 ? 1 : -1, c: Math.abs(m) } : null; };
const decOracle = (r, j, p) => { const i = ix[p].get(tClose[r]); if (i === undefined) return null; const b = bars[p][i]; return { d: b.c >= b.o ? 1 : -1, c: 1 }; };
const f = (x, k) => (x === null || x === undefined || !isFinite(x)) ? '—' : (x >= 0 ? '+' : '') + x.toFixed(k === undefined ? 3 : k);
const de = new Date(tClose[0]).toISOString().slice(0, 10), a_ = new Date(tClose[rows - 1]).toISOString().slice(0, 10);
const entete = { t: new Date().toISOString(), pas: PAS, token: meta.token, codeSha: meta.codeSha, encours: meta.encours, paires: PAIRS, voix: nV, bougies: rows, de, a: a_, k: K, perteMax: CAP,
  couts: Object.fromEntries(PAIRS.map(p => [p, cout(p)])) };

// ── Q2 · chaque voix seule ──
if (A.voix === '1') {
  const lignes = [];
  meta.voices.forEach((id, v) => {
    const dec = (r, j) => { const x = Math.max(-1, Math.min(1, V[(r * nP + j) * nV + v])); return x ? { d: x > 0 ? 1 : -1, c: Math.abs(x) } : null; };
    [['LONG + SHORT', null], ['LONG seul', dc => dc.d > 0]].forEach(([nom, fl]) => {
      const R = regle(id + ' · ' + nom, dec, fl);
      lignes.push({ voix: id, variante: nom, passe: R.passe, quoi: R.quoi,
        hz: R.tout.hz.map(x => ({ h: x.h, n: x.n, net: x.netMoyen, brut: x.brutMoyen, ouvert: x.ouvert, z: x.queue ? x.queue.z : null, crit: x.queue ? x.queue.crit : null, c: x.queue ? x.queue.niveau : null })) });
    });
  });
  if (A.out) fs.writeFileSync(A.out, JSON.stringify(Object.assign({}, entete, { regle: 'Q2', lignes }), null, 1));
  for (const l of lignes) {
    const b = l.hz.reduce((acc, x) => (x.z !== null && (acc === null || x.z / x.crit > acc.z / acc.crit)) ? x : acc, null);
    console.log((l.passe ? '🟢 PASSE ' : (l.hz.some(x => x.ouvert) ? '🟡 porte seule ' : '⚪ ')) + l.voix.padEnd(15) + l.variante.padEnd(13) +
      ` net 1/2/4/8/16 b. : ` + l.hz.map(x => f(x.net, 2)).join(' ') + (b ? ` · meilleure z ${b.z.toFixed(2)}/${b.crit.toFixed(2)} (${b.h} b., c≥${b.c})` : '') + (l.passe ? ' · ' + JSON.stringify(l.quoi) : ''));
  }
  console.log(`${lignes.filter(l => l.passe).length} voix passent sur ${lignes.length} essais · pas ${PAS} · ${rows} bougies`);
  process.exit(0);
}

// ── Q3 · la chaîne, bougie par bougie (12e, un seul mode) ──
function chaine(nom, decide) {
  const CALC = Math.max(1, Math.round(14400000 / F)), fm = F / 60000, hmax = Math.max.apply(null, HZ), FEN = 1.5 * CHN.minB() * (hmax + 1) * F, minNV = CHN.minNV(), out = { nom, proposees: 0, epreuvesOk: 0, epreuvesRatees: 0, verifiees: [], trades: { long: [], short: [] } };
  for (let j = 0; j < nP; j++) {
    const p = PAIRS[j], c = cout(p); if (c === null) continue;
    const E = [];   // entrées de la paire : { r, t (ms), d, C }
    for (let r = 0; r < rows; r++) { const dc = decide(r, j, p); if (!dc || !dc.d || !(Math.round(dc.c * 1000) / 1000 >= CHN.VETO)) continue; E.push({ r, t: tClose[r] + 1000, d: dc.d, C: Math.round(dc.c * 1000) }); }
    const plein = E.map(e => Math.max.apply(null, HZ.map((h, i) => { const k = at(e.r, j, e.d, i); return isFinite(BRU[k]) ? CONNU[k] : -Infinity; }))), cache = [];
    const ligne = (x, T) => {   // une entrée vue à T : chaque horizon connu à T (sinon null) ; tous connus → ligne gardée telle quelle
      if (cache[x]) return cache[x];
      const e = E[x], l = [Math.round(e.t / 1000), fm, e.d, e.C, 0, 0].concat(HZ.map((h, i) => { const k = at(e.r, j, e.d, i); return (CONNU[k] <= T && isFinite(BRU[k])) ? Math.round(BRU[k] * 10000) : null; }));
      if (plein[x] <= T) cache[x] = l;
      return l;
    };
    for (const d of [1, -1]) {
      const non = [], sens = d > 0 ? 'long' : 'short';
      let Fr = null, e0 = 0, e1 = 0, joues = null;   // e0..e1 : entrées dans la fenêtre et connues à T
      const finir = (T, pourquoi) => { if (Fr && Fr.ver) { Fr.fin = T; Fr.pourquoi = pourquoi; Fr.trades = joues; out.verifiees.push(Fr); joues.forEach(x => out.trades[sens].push(x)); } Fr = null; joues = null; };
      for (let r = 0; r < rows; r++) {
        const T = tClose[r] + 2000;   // après les entrées de cette clôture
        while (e1 < E.length && E[e1].t <= T) e1++;
        while (e0 < e1 && E[e0].t < T - FEN) e0++;
        if (r % CALC && !Fr) continue;   // sans stratégie en cours : la recherche d'une nouvelle se refait toutes les CALC bougies (4 h)
        const L = []; for (let x = e0; x < e1; x++) L.push(ligne(x, T));
        if (Fr) {
          const orr = CHN.rejoue(L, d, Fr.th, c), onv = CHN.rejoue(L, d, Fr.th, c, Fr.prop, true);
          let why = null; const ep = !Fr.ver ? CHN.epreuve(onv.L, HZ[Fr.th.i], fm) : null;
          if (ep !== false && !CHN.prouvee(orr)) why = 'plus prouvée';
          if (!why) {
            if (ep === false) { why = 'épreuve ratée'; non.push(CHN.signature(Fr.th)); out.epreuvesRatees++; }
            else if (ep === true) { Fr.ver = 1; Fr.verifiee = T; Fr.ev0 = e1; out.epreuvesOk++; joues = []; }
          }
          if (!why && Fr.ver) {   // ses trades joués après vérification (toutes les entrées, pas seulement la fenêtre), connus à T
            const Lall = []; for (let x = Fr.ev0; x < e1; x++) Lall.push(ligne(x, T));
            const o = CHN.rejoue(Lall, d, Fr.th, c, Fr.verifiee, true); joues = o.L.map(z => ({ p, t: z[0], net: z[1], h: HZ[Fr.th.i], L: Fr.th.L }));
            if (o.n >= 5 && !(o.net > 0)) { why = 'erreur retenue (5 trades joués, net ≤ 0)'; non.push(CHN.signature(Fr.th)); }
          }
          if (why) finir(T, why);
        }
        if (!Fr && L.length) {
          let best = null, bestO = null;
          CHN.niveaux(L, fm, d).forEach(lv => HZ.forEach((h, i) => {
            const th = { fm, i, L: lv }; if (non.indexOf(CHN.signature(th)) >= 0) return;
            const o = CHN.rejoue(L, d, th, c); if (!CHN.prouvee(o)) return;
            if (!best || o.net > bestO.net) { best = th; bestO = o; }
          }));
          if (best) { Fr = { p, sens, th: best, prop: T, ver: 0, n: bestO.n, netProp: bestO.net }; out.proposees++; }
        }
      }
      if (Fr) finir(Infinity, 'fin des données');
    }
  }
  const stat = a => { const n = a.length, net = a.reduce((s, x) => s + x.net, 0), abs = a.reduce((s, x) => s + Math.abs(x.net), 0), net2 = a.reduce((s, x) => s + x.net * x.net, 0);
    return { n, gagnants: a.filter(x => x.net > 0).length, net, netMoyen: n ? net / n : null, prouve: n >= 5 && abs > 0 && net > 0 && ctx._fitProven(abs, net, net2, n) > 0 }; };
  out.long = stat(out.trades.long); out.short = stat(out.trades.short);
  out.gagnerait = out.long.n > 0 && out.long.net > 0 && out.long.prouve;
  return out;
}

const res = [];
const Q1 = [['AURA (moyenne des voix) · LONG + SHORT', null], ['AURA · LONG seul (comptant)', dc => dc.d > 0]].map(([nom, fl]) => Object.assign(regle(nom, decAura, fl), { nom }));
Q1.forEach(R => res.push(R.tout));
const ans = [...new Set(tClose.map(t => new Date(t).getUTCFullYear()))];
const annee = r => new Date(tClose[r]).getUTCFullYear();
ans.forEach(y => res.push(juger('AURA · LONG + SHORT · ' + y, decAura, r => annee(r) === y)));
ans.forEach(y => res.push(juger('AURA · LONG seul · ' + y, decAura, (r, dc) => dc.d > 0 && annee(r) === y)));
res.push(juger('contrôle · toujours LONG (la dérive du marché)', () => ({ d: 1, c: 1 })));
const tH = juger('témoin · hasard (doit rester fermé)', () => ({ d: hasard() < 0.5 ? 1 : -1, c: Math.round(hasard() * 1000) / 1000 }));
const tO = juger('témoin · oracle de la bougie qui s\'ouvre (doit s\'ouvrir)', decOracle);
res.push(tH, tO);
const temoins = { oracleOuvert: tO.ouvert, hasardFerme: !tH.ouvert };
const verdict = { valide: temoins.oracleOuvert && temoins.hasardFerme, passe: Q1.map(R => ({ nom: R.nom, passe: R.passe, quoi: R.quoi })) };
let CH_R = null;
if (A.chaine === '1') {
  const t1 = Date.now();
  graine = 777;
  CH_R = [chaine('AURA (moyenne des voix)', decAura), chaine('témoin · oracle', decOracle), chaine('témoin · hasard', () => ({ d: hasard() < 0.5 ? 1 : -1, c: Math.round(hasard() * 1000) / 1000 }))];
  process.stderr.write(`  chaîne : ${((Date.now() - t1) / 1000).toFixed(0)} s\n`);
}
const out = Object.assign({}, entete, { temoins, verdict, resultats: res.map(r => ({ nom: r.nom, ouvert: r.ouvert, hz: r.hz })),
  chaine: CH_R ? CH_R.map(c => ({ nom: c.nom, proposees: c.proposees, epreuvesOk: c.epreuvesOk, epreuvesRatees: c.epreuvesRatees, long: c.long, short: c.short, gagnerait: c.gagnerait,
    verifiees: c.verifiees.map(v => ({ p: v.p, sens: v.sens, h: HZ[v.th.i], L: v.th.L, prop: v.prop, verifiee: v.verifiee, fin: v.fin, pourquoi: v.pourquoi, n: v.trades.length, net: v.trades.reduce((s, x) => s + x.net, 0) })) })) : null });
if (A.out) fs.writeFileSync(A.out, JSON.stringify(out, null, 1));
console.log(`preuve ${PAS} · ${de} → ${a_} · ${rows} bougies × ${nP} paires · ${nV} voix · perte max ${CAP} % · token ${meta.token}`);
console.log(`témoins : oracle ${temoins.oracleOuvert ? 'PROUVÉ ✓' : 'FERMÉ ✗'} · hasard ${temoins.hasardFerme ? 'fermé ✓' : 'OUVERT ✗'} → ${verdict.valide ? 'la porte voit' : 'AUCUN VERDICT'}`);
Q1.forEach(R => console.log(`Q1 · ${R.nom} : ${R.passe ? 'PASSE ' + JSON.stringify(R.quoi) : 'ne passe pas'}`));
for (const r of res) {
  console.log((r.ouvert ? '🟢 ' : '⚪ ') + r.nom);
  for (const x of r.hz) console.log(`   ${String(x.h).padStart(2)} b. · n ${String(x.n).padStart(6)} · brut ${f(x.brutMoyen)} % · net ${f(x.netMoyen)} %` + (x.ouvert ? ` · PROUVÉ dès ${x.niveau}` : '') + (x.queue ? ` · meilleure queue c≥${x.queue.niveau} n ${x.queue.n} (${x.queue.creneaux} cr.) ${f(x.queue.moyenne)} % z ${x.queue.z === null ? '—' : x.queue.z.toFixed(2)} / ${x.queue.crit.toFixed(2)}` : ''));
}
if (CH_R) for (const c of CH_R) {
  console.log(`Q3 · chaîne · ${c.nom} : proposées ${c.proposees} · épreuves ✅ ${c.epreuvesOk} / ratées ${c.epreuvesRatees} · LONG joués n ${c.long.n} net ${f(c.long.net, 2)} % (${f(c.long.netMoyen)} %/trade, prouvé ${c.long.prouve ? 'oui' : 'non'}) · SHORT n ${c.short.n} net ${f(c.short.net, 2)} % → ${c.gagnerait ? 'GAGNERAIT' : 'ne gagnerait pas'}`);
}
