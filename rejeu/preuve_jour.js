// rejeu/preuve_jour.js — [GO PREUVE · 07/12/2026] La décision d'AURA au pas du JOUR gagne-t-elle de l'argent APRÈS les frais Bitvavo ?
// Rams (07/12 19:30 « L'appli n'est pas prête pour acheter » → « go preuve » → 19:32 « Go »). Aucun code de l'app n'est touché ; le juge et la
// porte sont CEUX DU RE, extraits de js/ et exécutés en vm (comme les bancs) :
//   · votes : les vraies voix de l'app (scouts + conseil), rejouées par `node rejeu/talent.js --jour 1` à la clôture de chaque jour UTC, sur
//     60 bougies du jour (ce que lit l'EV au pas 1j) ;
//   · décision (PROXY) : la moyenne des votes de la paire ce jour-là — sens = son signe, conviction = sa valeur absolue (3 décimales, comme 03
//     _thNote). La vraie décision commune (03 _dcConsensus) pèse chaque voix par son bilan appris et passe par 10f : non rejouée ici (dit) ;
//   · trade virtuel : 03 `_thWalk` tel quel — entrée à la clôture, sorties aux 5 horizons (1, 2, 4, 8, 16 jours), perte max 2 × k (k = 18d
//     TF_ECHELLE['1j'], le défaut de _thNote sans stop connu), net = sens × mouvement − coût Bitvavo de la paire (10e6 `_coutRePct`) ;
//   · porte : 03 `_thEval` tel quel (5 niveaux de conviction, créneaux de h + 1 jours, Student partagé entre 25 essais) — la porte du RE.
// Variantes : LONG + SHORT (ce que décide l'app), LONG seul (au comptant chez Bitvavo, un SHORT ne se joue pas), par année.
// Contrôles : « toujours LONG » (la dérive du marché, à battre), « hasard » (graine fixe : la porte doit rester fermée), « oracle » (connaît le
// lendemain : la porte doit s'ouvrir) — règle 10 : la porte montre qu'elle VOIT une différence.
// --voix 1 (go voix jour, Rams 07/12 19:59 « Go voix ») : chaque voix SEULE (sens = signe de son vote, conviction = |vote|), LONG + SHORT et LONG
//   seul. RÈGLE ÉCRITE AVANT LE CALCUL (07/12 ≈ 20:05, rien n'a été regardé voix par voix) : 20 voix × 2 variantes = 40 essais ; la porte du RE
//   seule laisserait passer ≈ 40 × 2,3 % ≈ 0,9 voix par chance. Une voix PASSE si (1) la porte du RE (03 _thEval) PROUVE un horizon sur toute la
//   période ET (2) la même queue (même niveau de conviction, même horizon) est NETTE > 0 sur chacune des deux moitiés (avant / après le
//   01/03/2025, ≈ 600 jours chacune). Une voix « à l'envers » (moyenne < 0 et z ≤ −seuil sur toute la période) est dite, jamais retournée ici.
// usage : node rejeu/preuve_jour.js --data DIR_PREP --votes FICHIER_TALENT [--out rapport.json] [--voix 1]
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const ROOT = path.resolve(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
if (!A.data || !A.votes) { console.error('usage : --data DIR_PREP --votes FICHIER_TALENT [--out f]'); process.exit(2); }
const meta = JSON.parse(fs.readFileSync(A.votes + '.json', 'utf8'));
if (!meta.jour || !Array.isArray(meta.idx)) throw new Error('votes sans --jour 1');
const PAIRS = meta.pairs, nP = PAIRS.length, nV = meta.voices.length, rows = meta.idx.length;
const vb = fs.readFileSync(A.votes), V = new Float32Array(vb.buffer, vb.byteOffset, vb.length / 4);
if (V.length !== rows * nP * nV) throw new Error('taille des votes');
const D1 = 86400000, M15 = 900000;
const K = (() => { const m = rd('js/18d-jour.js').match(/'1j': ([0-9.]+)/); if (!m) throw new Error('18d TF_ECHELLE'); return Number(m[1]); })();
const CAP = Math.round(Math.min(3 * K, Math.max(1.5 * K, 2 * K)) * 1000) / 1000;   // 03 _thNote sans stop connu

// ── le code du RE, en vm : moteur du seuil appris (03) + coûts (10e6) ──
const s03 = rd('js/03-per-pair-position-buttons-controls-buid.js');
const TH = s03.slice(s03.indexOf('var TH_MIN_N = 30,'), s03.indexOf('window._thNote = _thNote;'));
const S = { tradingMode: 'real', realTimeframe: '1j', paperRealTimeframe: '1j', chainLog: [], realCandles: {}, realPairCycle: {} };
const ctx = { S, Math, Number, Object, Array, JSON, isFinite, String, console, window: {}, Date: { now: () => 0 }, nowStr: () => '' };
vm.createContext(ctx); vm.runInContext(rd('js/10e6-frais-slippage.js'), ctx); vm.runInContext(TH, ctx);
const thWalk = ctx._thWalk, thEval = ctx._thEval, HZ = vm.runInContext('TH_HZ', ctx), cout = ctx._coutRePct;

// ── bougies du jour de chaque paire (agrégées des 15 min préparées) ──
const day = {};
PAIRS.forEach(p => {
  const k = JSON.parse(fs.readFileSync(path.join(A.data, p.split('/')[0] + '.json'), 'utf8')).k, out = [];
  let cur = null;
  for (const r of k) { const t = Math.floor(r[0] / D1) * D1; if (!cur || cur.ts !== t) { cur = { ts: t, o: r[1], h: r[2], l: r[3], c: r[4] }; out.push(cur); } else { cur.h = Math.max(cur.h, r[2]); cur.l = Math.min(cur.l, r[3]); cur.c = r[4]; } }
  day[p] = out; S.realCandles[p] = { '1j': out };
});
const P0 = JSON.parse(fs.readFileSync(path.join(A.data, PAIRS[0].split('/')[0] + '.json'), 'utf8')).k;
const tClose = meta.idx.map(i => P0[i][0] + M15);   // fin du jour UTC de chaque ligne
let graine = 12345; const hasard = () => { graine = (graine * 1103515245 + 12345) % 2147483648; return graine / 2147483648; };

// un trade virtuel du RE (même forme que 03 _thNote : entrée à la clôture, bougie d'entrée = le jour qui s'ouvre)
function virtuel(p, tc, d, c) {
  const px = day[p].find(b => b.ts === tc - D1); if (!px) return null;
  const tn = tc + 1000, s0 = Math.floor(tn / D1) * D1;
  const q = { p, k: tc - D1, t: tn, px: px.c, d, c: Math.round(c * 1000) / 1000, f: D1, tf: '1j', cap: CAP, x: HZ.map(h => Math.floor((tn + h * D1) / D1) * D1),
    n: HZ.map(() => null), s: s0 - D1, s0, el: px.c, eh: px.c, hit: 0 };
  const co = cout(p); if (co === null) return null;
  thWalk(q, co, Infinity);
  return q;
}
// une variante = une règle de décision → trades virtuels → porte par horizon
function juger(nom, decide, filtre) {
  const obs = HZ.map(() => []), brut = HZ.map(() => []);
  for (let r = 0; r < rows; r++) for (let j = 0; j < nP; j++) {
    const p = PAIRS[j], dc = decide(r, j, p); if (!dc || !dc.d) continue;
    if (filtre && !filtre(r, dc)) continue;
    const q = virtuel(p, tClose[r], dc.d, dc.c); if (!q) continue;
    HZ.forEach((h, i) => { const v = q.n[i]; if (typeof v === 'number' && isFinite(v)) { obs[i].push({ c: q.c, n: v, b: Math.floor(q.t / ((h + 1) * D1)) }); brut[i].push(v + cout(p)); } });
  }
  const hz = HZ.map((h, i) => { const e = thEval(obs[i]), m = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
    const t = e.best || e.near; return { h, n: obs[i].length, netMoyen: m(obs[i].map(o => o.n)), brutMoyen: m(brut[i]), ouvert: e.open, niveau: e.level,
      queue: t ? { niveau: t.level, n: t.n, creneaux: t.blocks, moyenne: t.mean, se: t.se, crit: t.crit, z: t.se > 0 ? t.mean / t.se : null } : null }; });
  const queueA = (i, niveau) => { const a = obs[i].filter(o => o.c >= niveau); return a.length ? a.reduce((s, o) => s + o.n, 0) / a.length : null; };
  return { nom, ouvert: hz.some(x => x.ouvert), hz, queueA };
}
const MOITIE = Date.UTC(2025, 2, 1);   // [go voix jour] les deux moitiés de la règle
const vote = (r, j) => { let s = 0, n = 0; const b = (r * nP + j) * nV; for (let v = 0; v < nV; v++) { const x = Math.max(-1, Math.min(1, V[b + v])); s += x; n++; } return n ? s / n : 0; };
const decAura = (r, j) => { const m = vote(r, j); return m ? { d: m > 0 ? 1 : -1, c: Math.abs(m) } : null; };
const annee = r => new Date(tClose[r]).getUTCFullYear();
const res = [];
if (A.voix === '1') {   // [go voix jour] chaque voix seule, règle en tête
  const lignes = [];
  meta.voices.forEach((id, v) => {
    const dec = (r, j) => { const x = Math.max(-1, Math.min(1, V[(r * nP + j) * nV + v])); return x ? { d: x > 0 ? 1 : -1, c: Math.abs(x) } : null; };
    [['LONG + SHORT', null], ['LONG seul', dc => dc.d > 0]].forEach(([nom, f]) => {
      const tout = juger(id + ' · ' + nom, dec, f ? (r, dc) => f(dc) : null);
      const moit = [r => tClose[r] < MOITIE, r => tClose[r] >= MOITIE].map(m => juger(id + ' · ' + nom + ' · moitié', dec, (r, dc) => m(r) && (!f || f(dc))));
      let passe = false, quoi = null;
      tout.hz.forEach((x, i) => {
        if (!x.ouvert) return;
        // même queue = même horizon, même niveau de conviction : moyenne nette des trades de chaque moitié dont la conviction ≥ ce niveau
        const m2 = moit.map(M => M.queueA(i, x.niveau));
        if (m2.every(q => q !== null && q > 0) && !passe) { passe = true; quoi = { h: x.h, niveau: x.niveau, moyenne: x.queue.moyenne, z: x.queue.z, moities: m2 }; }
      });
      const envers = tout.hz.find(x => x.queue && x.queue.niveau !== undefined && x.queue.z !== null && x.queue.z <= -x.queue.crit && x.netMoyen < 0);
      lignes.push({ voix: id, variante: nom, passe, quoi, envers: envers ? { h: envers.h, z: envers.queue.z, net: envers.netMoyen } : null,
        hz: tout.hz.map(x => ({ h: x.h, n: x.n, net: x.netMoyen, ouvert: x.ouvert, z: x.queue ? x.queue.z : null, crit: x.queue ? x.queue.crit : null, c: x.queue ? x.queue.niveau : null })) });
    });
  });
  const out = { t: new Date().toISOString(), regle: 'porte du RE prouvée sur toute la période ET même queue nette > 0 sur les deux moitiés (01/03/2025)', jours: rows, lignes };
  if (A.out) fs.writeFileSync(A.out, JSON.stringify(out, null, 1));
  const f = x => (x === null || x === undefined) ? '—' : (x >= 0 ? '+' : '') + x.toFixed(2);
  for (const l of lignes) {
    const b = l.hz.reduce((a, x) => (x.z !== null && (a === null || x.z / x.crit > a.z / a.crit)) ? x : a, null);
    console.log((l.passe ? '🟢 PASSE ' : (l.hz.some(x => x.ouvert) ? '🟡 porte seule ' : '⚪ ')) + l.voix.padEnd(15) + l.variante.padEnd(13) +
      ' net 1/2/4/8/16 j : ' + l.hz.map(x => f(x.net)).join(' ') + (b ? ` · meilleure z ${b.z.toFixed(2)}/${b.crit.toFixed(2)} (${b.h} j, c≥${b.c})` : '') + (l.envers ? ` · À L'ENVERS ${l.envers.h} j z ${l.envers.z.toFixed(2)}` : '') + (l.passe ? ' · ' + JSON.stringify(l.quoi) : ''));
  }
  console.log(lignes.filter(l => l.passe).length + ' voix passent sur ' + lignes.length + ' essais (' + rows + ' jours)');
  process.exit(0);
}
res.push(juger('AURA (moyenne des voix) · LONG + SHORT', decAura));
res.push(juger('AURA · LONG seul (comptant)', decAura, (r, dc) => dc.d > 0));
const ans = [...new Set(tClose.map(t => new Date(t).getUTCFullYear()))];
ans.forEach(y => res.push(juger('AURA · LONG + SHORT · ' + y, decAura, r => annee(r) === y)));
ans.forEach(y => res.push(juger('AURA · LONG seul · ' + y, decAura, (r, dc) => dc.d > 0 && annee(r) === y)));
res.push(juger('contrôle · toujours LONG (la dérive du marché)', () => ({ d: 1, c: 1 })));
res.push(juger('témoin · hasard (doit rester fermé)', () => ({ d: hasard() < 0.5 ? 1 : -1, c: Math.round(hasard() * 1000) / 1000 })));
res.push(juger('témoin · oracle du lendemain (doit s\'ouvrir)', (r, j, p) => { const i = day[p].findIndex(b => b.ts === tClose[r]); if (i < 0 || !day[p][i]) return null; const b = day[p][i]; return { d: b.c >= b.o ? 1 : -1, c: 1 }; }));
const out = { t: new Date().toISOString(), token: meta.token, codeSha: meta.codeSha, encours: meta.encours, paires: PAIRS, voix: nV, jours: rows, de: new Date(tClose[0]).toISOString().slice(0, 10), a: new Date(tClose[rows - 1]).toISOString().slice(0, 10),
  k: K, perteMax: CAP, couts: Object.fromEntries(PAIRS.map(p => [p, cout(p)])), resultats: res };
if (A.out) fs.writeFileSync(A.out, JSON.stringify(out, null, 1));
const f = x => (x === null || x === undefined) ? '—' : (x >= 0 ? '+' : '') + x.toFixed(3);
console.log(`preuve jour · ${out.de} → ${out.a} · ${rows} jours × ${nP} paires · ${nV} voix · perte max ${CAP} % · token ${meta.token}`);
for (const r of res) {
  console.log((r.ouvert ? '🟢 ' : '⚪ ') + r.nom);
  for (const x of r.hz) console.log(`   ${String(x.h).padStart(2)} j · n ${String(x.n).padStart(5)} · brut ${f(x.brutMoyen)} % · net ${f(x.netMoyen)} %` + (x.ouvert ? ` · PROUVÉ dès ${x.niveau}` : '') + (x.queue ? ` · meilleure queue c≥${x.queue.niveau} n ${x.queue.n} (${x.queue.creneaux} cr.) ${f(x.queue.moyenne)} % z ${x.queue.z === null ? '—' : x.queue.z.toFixed(2)} / ${x.queue.crit.toFixed(2)}` : ''));
}
