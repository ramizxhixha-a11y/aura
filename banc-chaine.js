// banc-chaine.js — [GO CHAÎNE · 14/12/2026] Rams (14/12 01:08, SUIVI S40) : « 1. L'AA invente sur ses propres pas, avec des vraies bougies réelles. 2. L'EV …
// 3. Le RE … 1a. AA crée sa meilleure stratégie, prouvée, l'envoie à EV. 2a. EV … en fusionnant ensemble la sienne et celle de AA … améliorée, solide, prouvée ;
// l'envoie à RE. 3a. RE … en fusionnant la sienne et celle de EV améliorée reçue … 4. Quand cette procédure est prouvée, améliorée et vérifiée, le RE peut alors
// commencer des trades réels sur Bitvavo. … short et long … pourquoi pas les deux. »
// Le VRAI js/12e-chaine.js + le VRAI js/12d-strategies.js (loi de preuve) + les VRAIES fonctions de 03 (_thCandle, _thWalk, _fitProven, constantes du seuil
// appris), extraites du fichier, dans une vm :
//   C1 · ENREGISTREUR : une décision non muette des bots (12b ps._bd) = une entrée, une par bougie close, au pas du mode (AA : le pas de SA paire), au dernier
//        prix réel, perte max du sens des bots ; TÉMOINS : muette, repli, même bougie, AA sur bougies fabriquées, écran, chaîne débranchée → rien
//   C2 · JUGE (03 _thWalk, coût 0) : brut à la clôture de chaque horizon ; perte max touchée → −perte max à tous les horizons suivants
//   C3 · REJEU comme le RE le jouerait : une position à la fois, coût Bitvavo de la paire retranché ; preuve = loi de 03 (TÉMOIN : 4 gagnants → pas prouvée)
//   C4 · LA CHAÎNE (long) : AA prouvée → 📤 envoyée ; EV fusionne avec l'ACCORD de l'AA → 🧬 améliorée, prouvée (sa stratégie seule ne l'est pas) ; RE fusionne
//        avec l'accord de l'EV → 🧬 proposée, PAS vérifiée → pourRE refuse ; décisions nouvelles prouvées → ✅ vérifiée → pourRE accepte ; TÉMOINS : conviction
//        sous celle de la stratégie, EV muette, pas du RE changé → refus
//   C5 · SHORT : la même chaîne en short → ✅ « short PRÊT, non exécuté » ; pourRE ne rend jamais un short (Bitvavo n'ouvre pas le short par l'API)
//   C6 · LE RE RETIENT : 5 trades réels à net ≤ 0 → 📕 erreur retenue, stratégie retirée, jamais reproposée ; la chaîne casse en amont → le RE la reprend
//   C7 · enveloppes de 12b / 12d : 12e les enveloppe une fois, personne ne ré-enveloppe en boucle (20 passages)
//   C8 · au texte : 10f (le RE n'ouvre en réel QUE par la chaîne vérifiée ; tenue np._thX ; gain estimé remplacé) ; 09c (le conseil HOLD ne saute pas l'ordre
//        de la chaîne ; VETO des gardiens gardé) ; sauvé (09b1 / 09b2 / manifeste) ; 12e après 12d
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 5).join('\n     ')); } }

// Les vraies fonctions de 03, extraites (texte de la déclaration jusqu'à l'accolade fermante en colonne 0)
const SRC03 = rd('js/03-per-pair-position-buttons-controls-buid.js');
function fonction(nom) {
  const i = SRC03.indexOf('\nfunction ' + nom + '('); assert.ok(i >= 0, nom + ' introuvable dans 03');
  const j = SRC03.indexOf('\n}\n', i); return SRC03.slice(i + 1, j + 2);
}
function ligneConst(motif) { const L = SRC03.split('\n').find(l => l.startsWith(motif)); assert.ok(L, motif + ' introuvable dans 03'); return L; }
const PRELUDE = [ligneConst('const FIT_WINDOW = 60, FIT_MIN_N'), ligneConst('var TH_MIN_N = '), fonction('_fitProven'), fonction('_thCandle'), fonction('_thWalk')].join('\n');

const P = 'BTC/USDT', Q = 'ETH/USDT';
let NOW = Date.UTC(2026, 11, 14, 0, 0, 0);
function monde(o) {
  o = o || {};
  class FD extends Date { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } }
  const ctx = { console: { log() {}, warn() {} }, Date: FD, Math, Number, Object, Array, JSON, isFinite, String, setInterval: () => 0, clearInterval() {}, setTimeout: f => f() };
  ctx.window = ctx; ctx.globalThis = ctx;
  const ws = { sim: { pairStates: { [P]: {}, [Q]: {} } }, paperReal: { pairStates: { [P]: {}, [Q]: {} } }, real: { pairStates: { [P]: {}, [Q]: {} } } };
  ctx.S = { tradingMode: o.mode || 'sim', paperRealTimeframe: '1j', realTimeframe: '5m', realCandles: {}, chainLog: [], walletStore: ws };
  Object.defineProperty(ctx.S, 'pairStates', { get() { return ws[ctx.S.tradingMode].pairStates; } });
  ctx._walletFor = m => ws[m];
  ctx._aaReelle = () => o.aaReelle !== false;
  ctx._coutRePct = p => (p === P || p === Q) ? 0.5 : null;           // Bitvavo (10e6) : 0,5 % l'aller-retour
  ctx._rcLastPrice = () => o.px || 100; ctx._rcPriceAge = () => 0;
  ctx._stateReady = true;
  if (o.ecran) ctx._auraCerveau = { ecran: () => true };
  ctx._thNote = function () { return 'orig'; }; ctx._thNote._bd = true;   // 12b l'a déjà enveloppé (marque _bd)
  ctx._bdJuge = function (pos, u, pct) { return { net: pct }; }; ctx._bdJuge._st = true;   // 12d l'a déjà enveloppé (marque _st)
  vm.createContext(ctx);
  vm.runInContext(PRELUDE, ctx);
  vm.runInContext(rd('js/12d-strategies.js'), ctx);
  vm.runInContext(rd('js/12e-chaine.js'), ctx);
  return ctx;
}
// bougies d'un pas : n closes avant la bougie en cours (qui commence à s0), toutes à `px`
function serie(f, s0, n, px) { const a = []; for (let i = n; i >= 1; i--) a.push({ ts: s0 - i * f, o: px, h: px, l: px, c: px }); a.push({ ts: s0, o: px, h: px, l: px, c: px }); return a; }
const R = c => c.S.bdChaine;

console.log('▶ banc-chaine — la chaîne AA → EV → RE : chaque mode invente, l\'AA envoie, l\'EV et le RE fusionnent, le RE trade quand c\'est vérifié');

T('C1 · une décision non muette = UNE entrée par bougie close, au pas de la paire (AA 1 h), prix réel, perte max du sens des bots ; TÉMOINS : muette, repli, même bougie, AA fabriquée, écran, débranchée → rien', () => {
  const f = 3600000, s0 = Math.floor(NOW / f) * f;
  let c = monde({ mode: 'sim' });
  c.S.realCandles[P] = { '1h': serie(f, s0, 30, 100) }; c._aaPasCtx = '1h';
  c.S.walletStore.sim.pairStates[P]._bd = { t: NOW, C: 0.2 };
  assert.strictEqual(c._thNote(P, 0.25, 2, 1.7), 'orig');                     // l'originale (12b) est toujours appelée et rend sa réponse
  let E = R(c).e.sim[P];
  assert.strictEqual(E.p.length, 1); const q = E.p[0];
  assert.strictEqual(JSON.stringify([q.d, q.c, q.cap, q.tf, q.px, q.k, q.x.length]), JSON.stringify([1, 0.2, 2, '1h', 100, s0 - f, 5]));
  c._thNote(P, 0.25, 2, 1.7); assert.strictEqual(R(c).e.sim[P].p.length, 1, 'même bougie : une seule entrée');
  NOW += f; c.S.walletStore.sim.pairStates[P]._bd = { t: NOW, C: -0.2 }; c.S.realCandles[P]['1h'].push({ ts: s0 + f, o: 100, h: 100, l: 100, c: 100 });
  c._thNote(P, 0.25, 2, 1.7); E = R(c).e.sim[P];
  assert.strictEqual(E.p.length, 2); assert.strictEqual(E.p[1].d, -1); assert.strictEqual(E.p[1].cap, 1.7, 'la mémoire a retourné le signal : la perte max du sens des BOTS (contraire)');
  NOW -= f;
  const temoin = (o, bd) => { const k = monde(o); k.S.realCandles[P] = { '1h': serie(f, s0, 30, 100) }; k._aaPasCtx = '1h'; k.S.walletStore[o.mode || 'sim'].pairStates[P]._bd = bd; if (o.off) k.S.bdChaine = { v: 1, on: 0 }; k._thNote(P, 0.25, 2, 2); const B = k.S.bdChaine; return B && B.e && B.e.sim && B.e.sim[P] ? B.e.sim[P].p.length : 0; };
  assert.strictEqual(temoin({}, { t: NOW, C: 0.02 }), 0, 'muette (< 0,03)');
  assert.strictEqual(temoin({}, { t: NOW, C: null, repli: 1 }), 0, 'repli');
  assert.strictEqual(temoin({}, { t: NOW - 120000, C: 0.2 }), 0, 'décision d\'un autre cycle');
  assert.strictEqual(temoin({ aaReelle: false }, { t: NOW, C: 0.2 }), 0, 'AA sur bougies fabriquées');
  assert.strictEqual(temoin({ ecran: true }, { t: NOW, C: 0.2 }), 0, 'écran');
  assert.strictEqual(temoin({ off: true }, { t: NOW, C: 0.2 }), 0, 'débranchée');
});

T('C2 · juge (vrai 03 _thWalk, coût 0) : brut à chaque horizon (+1 %/bougie : 1, 2, 4, 8, 16 % à 1, 2, 4, 8, 16 bougies) ; perte max touchée → −2 % partout', () => {
  const f = 300000, s0 = Math.floor(NOW / f) * f;
  const c = monde({ mode: 'real' });
  c.S.realCandles[P] = { '5m': serie(f, s0, 30, 100) };
  c.S.walletStore.real.pairStates[P]._bd = { t: NOW, C: 0.3 };
  c._thNote(P, 0.3, 2, 2);
  c.S.realCandles[Q] = { '5m': serie(f, s0, 30, 100) };
  c.S.walletStore.real.pairStates[Q]._bd = { t: NOW, C: 0.3 };
  c._thNote(Q, 0.3, 2, 2);
  const a = c.S.realCandles[P]['5m'], b = c.S.realCandles[Q]['5m'];
  a[a.length - 1].c = 100; b[b.length - 1].l = 97;                            // Q : la bougie de l'entrée descend à −3 % → perte max (2 %) touchée
  for (let i = 1; i <= 22; i++) { a.push({ ts: s0 + i * f, o: 100, h: 100 + i, l: 100, c: 100 + i }); b.push({ ts: s0 + i * f, o: 100, h: 100, l: 100, c: 100 }); }
  // la bougie de sortie de l'horizon h est celle qui commence à floor((t + h·f)/f)·f = s0 + h·f : clôture 100 + h
  NOW = s0 + 23 * f;
  const n = c._chaine.juge(NOW);
  assert.strictEqual(n, 2);
  const rP = R(c).e.real[P].r[0], rQ = R(c).e.real[Q].r[0];
  assert.strictEqual(JSON.stringify(rP.slice(6)), '[10000,20000,40000,80000,160000]');
  assert.strictEqual(JSON.stringify(rQ.slice(6)), '[-20000,-20000,-20000,-20000,-20000]');
  assert.strictEqual(JSON.stringify(rP.slice(1, 4)), '[5,1,300]');
  NOW = Date.UTC(2026, 11, 14, 0, 0, 0);
});

// lignes jugées : [t (s), pas (min), sens, C×1000, C de l'AA×1000, C de l'EV×1000, brut×10 000 aux 5 horizons]
function lignes(t0, fm, d, n, gen) { const L = []; for (let i = 0; i < n; i++) { const g = gen(i); L.push([Math.round(t0 / 1000) + i * fm * 60, fm, d, g.c, g.a || 0, g.e || 0, g.g, g.g, g.g, g.g, g.g]); } return L; }
function chaine(c, pair, d, t0) {
  const RR = c._chaine.etat() ? c.S.bdChaine : (c._chaine.calcule(NOW), c.S.bdChaine);
  // AA (pas 1 h) : 24 décisions à C 0,2, +0,9 % brut → +0,4 % net au coût Bitvavo : prouvée
  RR.e.sim[pair] = { p: [], r: lignes(t0, 60, d, 24, () => ({ c: 200, g: 9000 })) };
  // EV (pas 1 j) : 24 jours ; l'AA d'accord (C 0,25 dans le sens) → +2 % ; sinon −1,5 % : la sienne SEULE perd, avec l'accord de l'AA elle gagne
  RR.e.paperReal[pair] = { p: [], r: lignes(t0, 1440, d, 24, i => (i % 2 ? { c: 300, a: 250 * d, g: 20000 } : { c: 300, a: 0, g: -15000 })) };
  // RE (pas 5 min) : 40 décisions ; l'EV d'accord (C 0,4 dans le sens, AA 0,25) → +1,2 % ; sinon −0,8 %
  RR.e.real[pair] = { p: [], r: lignes(t0, 5, d, 40, i => (i % 4 < 2 ? { c: 200, a: 250 * d, e: 400 * d, g: 12000 } : { c: 200, a: 0, e: 0, g: -8000 })) };
  return RR;
}

T('C3 · rejeu comme le RE : une position à la fois (tenue 1 bougie : une entrée sur deux), coût Bitvavo retranché ; preuve = loi de 03 (TÉMOIN : 4 gagnants → non prouvée)', () => {
  const c = monde({});
  const L = lignes(NOW, 5, 1, 10, () => ({ c: 200, g: 9000 }));
  const o = c._chaine.rejoue(L, 1, { fm: 5, i: 0, L: 0.03 }, 0.5);
  assert.strictEqual(o.n, 5, 'tenue 1 bougie = jusqu\'à la fin de la bougie suivante : une entrée sur deux');
  assert.ok(Math.abs(o.net - 5 * 0.4) < 1e-9, 'net = brut − coût Bitvavo');
  assert.strictEqual(c._chaine.prouvee(o), true);
  const o4 = c._chaine.rejoue(L.slice(0, 8), 1, { fm: 5, i: 0, L: 0.03 }, 0.5);
  assert.strictEqual(o4.n, 4); assert.strictEqual(c._chaine.prouvee(o4), false, 'TÉMOIN : moins de FIT_MIN_N (03) → jamais prouvée');
  const o16 = c._chaine.rejoue(L, 1, { fm: 5, i: 4, L: 0.03 }, 0.5);
  assert.strictEqual(o16.n, 1, 'tenue 16 bougies : une seule position sur ces 10 décisions');
});

T('C4 · LA CHAÎNE LONG : AA 📤 → EV 🧬 (avec l\'accord de l\'AA, sa seule ne l\'est pas) → RE 🧬 proposée, refusée tant que pas vérifiée → décisions nouvelles → ✅ → pourRE ; TÉMOINS', () => {
  const c = monde({ mode: 'real' }), t0 = NOW - 40 * 86400000;
  const RR = chaine(c, P, 1, t0);
  c._chaine.calcule(NOW);
  const A = RR.s.sim[P + '|long'], Eo = RR.s.paperReal[P + '|long'], Fe = RR.f.paperReal[P + '|long'], Fr = RR.f.real[P + '|long'];
  assert.ok(A && A.prouvee && A.env, 'AA prouvée et envoyée'); assert.strictEqual(A.fm, 60);
  assert.ok(Eo && !Eo.prouvee, 'la stratégie de l\'EV SEULE n\'est pas prouvée (témoin de la fusion)');
  assert.ok(Fe && Fe.acc === true && Fe.LA === 0.2 && Fe.fm === 1440, 'EV : fusion = la sienne + l\'accord de l\'AA');
  assert.ok(Fr && Fr.acc === true && Fr.LE === 0.3 && Fr.accA === true && Fr.ver === 0, 'RE : fusion avec l\'accord de l\'EV, proposée, pas encore vérifiée');
  const J = c.S.chainLog.map(x => x.icon + ' ' + x.desc).join('\n');
  assert.ok(/📤 Chaîne · AA → EV/.test(J) && /🧬 Chaîne · EV fusionne/.test(J) && /🧬 Chaîne · RE fusionne/.test(J), J);
  // décisions fraîches de l'EV et de l'AA dans le sens
  c.S.walletStore.paperReal.pairStates[P]._bd = { t: NOW, C: 0.4 };
  c.S.walletStore.sim.pairStates[P] = { _pas: '1h', _bd: { t: NOW, C: 0.25 } };
  assert.strictEqual(c._chaine.pourRE(P, 0.5), null, 'proposée mais PAS vérifiée : aucun trade réel');
  // décisions NOUVELLES du RE (après la proposition), dans l'accord de l'EV : prouvées → vérifiée
  RR.e.real[P].r = RR.e.real[P].r.concat(lignes(Fr.prop + 60000, 5, 1, 12, () => ({ c: 200, a: 250, e: 400, g: 12000 })));
  RR.dirty = 1; NOW += 3600000; c._chaine.calcule(NOW);
  assert.strictEqual(RR.f.real[P + '|long'].ver, 1);
  assert.ok(/✅ Chaîne · RE · .*VÉRIFIÉE.*le RE peut trader en réel sur Bitvavo/.test(c.S.chainLog.map(x => x.icon + ' ' + x.desc).join('\n')));
  c.S.walletStore.paperReal.pairStates[P]._bd.t = NOW; c.S.walletStore.sim.pairStates[P]._bd.t = NOW;
  const ok = c._chaine.pourRE(P, 0.5);
  assert.ok(ok && ok.ok && ok.cle === P + '|long' && ok.h === 1 && ok.f === 300000, JSON.stringify(ok));
  assert.strictEqual(c._chaine.pourRE(P, 0.1), null, 'TÉMOIN : conviction des bots sous celle de la stratégie (0,2)');
  c.S.walletStore.paperReal.pairStates[P]._bd = { t: NOW, C: 0.01 };
  assert.strictEqual(c._chaine.pourRE(P, 0.5), null, 'TÉMOIN : l\'EV ne dit pas oui');
  c.S.walletStore.paperReal.pairStates[P]._bd = { t: NOW, C: 0.4 };
  c.S.realTimeframe = '15m'; assert.strictEqual(c._chaine.pourRE(P, 0.5), null, 'TÉMOIN : le pas du RE a changé'); c.S.realTimeframe = '5m';
  c.S.bdChaine.on = 0; assert.strictEqual(c._chaine.pourRE(P, 0.5), null, 'débranchée'); assert.strictEqual(c._chaine.seul(), false, 'débranchée : le RE reprend l\'ancienne voie'); c.S.bdChaine.on = 1;
  assert.strictEqual(c._chaine.seul(), true);
  NOW = Date.UTC(2026, 11, 14, 0, 0, 0);
});

T('C5 · SHORT : la même chaîne en short → ✅ « short PRÊT, non exécuté » ; pourRE ne rend jamais un short (Bitvavo : pas de short par l\'API)', () => {
  const c = monde({ mode: 'real' }), t0 = NOW - 40 * 86400000;
  const RR = chaine(c, Q, -1, t0);
  c._chaine.calcule(NOW);
  const Fr = RR.f.real[Q + '|short']; assert.ok(Fr && Fr.sens === 'short' && Fr.ver === 0);
  RR.e.real[Q].r = RR.e.real[Q].r.concat(lignes(Fr.prop + 60000, 5, -1, 12, () => ({ c: 200, a: -250, e: -400, g: 12000 })));
  RR.dirty = 1; NOW += 3600000; c._chaine.calcule(NOW);
  assert.strictEqual(RR.f.real[Q + '|short'].ver, 1);
  assert.ok(/short PRÊT, non exécuté : Bitvavo n'ouvre pas le short par l'API/.test(c.S.chainLog.map(x => x.desc).join('\n')));
  c.S.walletStore.paperReal.pairStates[Q]._bd = { t: NOW, C: -0.4 }; c.S.walletStore.sim.pairStates[Q] = { _pas: '1h', _bd: { t: NOW, C: -0.25 } };
  assert.strictEqual(c._chaine.pourRE(Q, 0.5), null); assert.strictEqual(c._chaine.pourRE(Q, -0.5), null);
  NOW = Date.UTC(2026, 11, 14, 0, 0, 0);
});

T('C6 · le RE retient : 5 trades réels à net ≤ 0 → 📕 erreur retenue, retirée, jamais reproposée ; l\'AA cesse d\'envoyer → l\'EV puis le RE la reprennent', () => {
  const c = monde({ mode: 'real' }), t0 = NOW - 40 * 86400000, k = P + '|long';
  const RR = chaine(c, P, 1, t0); c._chaine.calcule(NOW);
  const sig = c._chaine.signature(RR.f.real[k]);
  c._bdJuge({ pair: P, _chaine: k }, 0, 0.6);                                 // un gagnant : retenu, rien retiré
  assert.ok(RR.f.real[k] && RR.f.real[k].re.n === 1);
  for (let i = 0; i < 4; i++) c._bdJuge({ pair: P, _chaine: k }, 0, -0.5);
  assert.ok(!RR.f.real[k], 'retirée'); assert.strictEqual(JSON.stringify(RR.non[k]), JSON.stringify([sig]));
  assert.ok(/📕 Chaîne · RE · .*erreur retenue/.test(c.S.chainLog.map(x => x.icon + ' ' + x.desc).join('\n')));
  RR.dirty = 1; NOW += 3600000; c._chaine.calcule(NOW);
  assert.ok(!RR.f.real[k] || c._chaine.signature(RR.f.real[k]) !== sig, 'la même n\'est jamais reproposée');
  // l'AA cesse de la prouver : l'EV la reprend, le RE aussi (la chaîne ne tient plus)
  const c2 = monde({ mode: 'real' }); const R2 = chaine(c2, P, 1, t0); c2._chaine.calcule(NOW);
  assert.ok(R2.f.paperReal[k] && R2.f.real[k]);
  R2.e.sim[P].r = lignes(t0, 60, 1, 24, () => ({ c: 200, g: -9000 })); R2.dirty = 1; NOW += 3600000; c2._chaine.calcule(NOW);
  assert.ok(!R2.s.sim[k].env && !R2.f.paperReal[k] && !R2.f.real[k], 'AA reprise → EV reprise → RE reprise');
  NOW = Date.UTC(2026, 11, 14, 0, 0, 0);
});

T('C7 · enveloppes : 12e enveloppe 03 _thNote (sur 12b) et 12b _bdJuge (sur 12d) une fois ; 20 passages de 12b / 12d / 12e → aucune ne s\'empile', () => {
  const c = monde({});
  const prof = fn => { let n = 0; while (fn && n < 50) { n++; fn = fn._avant; } return n; };
  const p0 = prof(c._thNote), j0 = prof(c._bdJuge);
  for (let i = 0; i < 20; i++) {
    c._chaine.branche();
    if (!c._thNote._bd) { const t = c._thNote; c._thNote = function () { return t.apply(this, arguments); }; c._thNote._bd = true; c._thNote._avant = t; }   // ce que fait 12b enveloppe()
    if (!c._bdJuge._st) { const j = c._bdJuge; c._bdJuge = function () { return j.apply(this, arguments); }; c._bdJuge._st = true; c._bdJuge._avant = j; }   // ce que fait 12d branche()
  }
  assert.strictEqual(prof(c._thNote), p0); assert.strictEqual(prof(c._bdJuge), j0);
  assert.ok(c._thNote._ch && c._thNote._bd && c._bdJuge._ch && c._bdJuge._st);
});

T('C8 · au texte : 10f n\'ouvre en réel QUE par la chaîne vérifiée (tenue np._thX, gain estimé remplacé) ; sauvé (09b1 / 09b2 / manifeste) ; 12e chargé après 12d', () => {
  const f10 = rd('js/10f-resolveur-cycle.js'), b1 = rd('js/09b1-build-snapshot.js'), b2 = rd('js/09b2-save-load.js'), html = rd('AURA8_v118.html');
  ["const _reCh = (S.tradingMode === 'real' && !!_dcR && _dcR.mode === 'bots' && Number(_dcR.C) > 0 && finalSignalWithMem > 0",
   'if (effectiveConviction >= 0.40 && !_reChSeul) {', 'if (!_reSolid && !_reChOK) {', 'const _minNetGain    = _reChOK ? -Infinity : 0.0015 * _fiscalSeuilFactor;',
   "if (_reChOK && np.side === side && side === 'long') {", 'np._chaine = _reCh.cle; np._thH = _reCh.h; np._thX = Math.floor((_t0c + _reCh.h * _fc) / _fc) * _fc + _fc;',
   'const _gates = _voieBots ? {conv:_VOIX_ECOLE, dir:_VOIX_ECOLE}', "effectiveConviction < (_voieBots ? _VOIX_ECOLE : 0.15)", 'const _convFloor = ((_voieBots ? _VOIX_ECOLE'
  ].forEach(a => assert.strictEqual(f10.split(a).length, 2, a));
  const c9 = rd('js/09c-auto-open.js');
  assert.strictEqual(f10.split("  window.__reChaineOK = (_reChOK && side === 'long') ? pair : null;").length, 2, '10f : la paire de l\'ordre de la chaîne, le temps de l\'appel à 09c');
  assert.ok(f10.indexOf("  window.__reChaineOK = (_reChOK && side === 'long') ? pair : null;") < f10.indexOf('  autoOpenPosition(pair, side, finalStake);\n  window.__reChaineOK = null;'));
  assert.strictEqual(c9.split("if (!_brainVeto && !(S.tradingMode === 'real' && typeof window !== 'undefined' && window.__reChaineOK === pair) && roster.votes.hold === roster.votes.total && !externalConvStrong) {").length, 2, '09c : le conseil HOLD ne saute pas un ordre de la chaîne (le VETO des gardiens reste)');
  assert.ok(/bdChaine:\s+S\.bdChaine\s+\|\| null/.test(b1));
  assert.ok(b2.includes("if (snap.bdChaine && typeof snap.bdChaine === 'object' && snap.bdChaine.v === 1) S.bdChaine = snap.bdChaine;"));
  assert.ok(b2.includes("'bdStrat','bdChaine',"));
  const i12d = html.indexOf('js/12d-strategies.js'), i12e = html.indexOf('js/12e-chaine.js');
  assert.ok(i12d > 0 && i12e > i12d, '12e après 12d');
});

console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
