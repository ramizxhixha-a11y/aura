// banc-veto-volume.js — [GO n° 151 · 18/12/2026] le veto volume de 09c lit les bougies CLOSES (06 _ptClosedSeries, la règle des figures).
// Rams (18/12 19:10 « Go agent » → « Mission proposée n° 151 ») — ETAT § 3 n° 151, § 4 mission 3. Constat (*app* 14/12 00:01 UTC, PASSATION go bilan jour) :
// à la décision du jour de l'EV, la bougie du jour existe depuis 1 min (volume du flux : un compte de messages, sans _r) et comptait parmi les 3 « récentes »
// → 10 / 11 paires sous 40 % de la moyenne. Code RÉEL : le bloc du veto extrait de 09c (avant : main 39da471 ; après : ce dépôt) et _ptClosedSeries
// extrait de 06, dans une vm ; horloge posée à la décision. Données : banc-fixtures/veto-volume-20261218.json (bougies du jour de l'EV lues sur le serveur,
// 11 paires, 60 bougies). Règle 10 (CLAUDE.md) : chaque changement à côté de son TÉMOIN (le code d'avant voit la différence).
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path'), cp = require('child_process');
const GIT = __dirname, ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const AVANT = '39da471';   // main avant go n° 151 (20261218a)
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); } }
const s09c = rd('js/09c-auto-open.js'), s06 = rd('js/06-v63-patterns-chartistes.js');
let s09cAvant = null;
try { s09cAvant = cp.execFileSync('git', ['show', AVANT + ':js/09c-auto-open.js'], { cwd: GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { s09cAvant = null; }
const FX = JSON.parse(fs.readFileSync(path.join(GIT, 'banc-fixtures/veto-volume-20261218.json'), 'utf8'));
const MESURE = JSON.parse(fs.readFileSync(path.join(GIT, 'rejeu/veto_volume.json'), 'utf8'));
const PAIRES = Object.keys(FX.paires).sort(), JOUR = 86400000;

function bloc(s) {   // le bloc du veto volume, tel qu'écrit dans 09c : du « try { » qui suit son titre à la fin de son « catch »
  const a = s.indexOf('  // Veto volume anormalement bas'); assert.ok(a > 0, 'titre du veto volume');
  const t = s.indexOf('  try {', a), b = s.indexOf('  // Veto volatilité excessive', t); assert.ok(t > a && b > t, 'bloc du veto volume');
  const fin = s.lastIndexOf('  } catch(e){', b); return s.slice(t, s.indexOf('\n', fin));
}
function fonction06(nom, suivant) { const a = s06.indexOf('function ' + nom + '('), b = s06.indexOf('function ' + suivant + '(', a); assert.ok(a >= 0 && b > a, nom); return s06.slice(a, b); }
const PT = fonction06('_ptClosedSeries', '_detectCandlePatterns');

// une page : le bloc du veto (+ _ptClosedSeries de 06 si demandé), horloge posée à `maintenant`
function page(code09c, maintenant, avec06) {
  const S = { chainLog: [], tradingMode: 'paperReal', paperRealTimeframe: '1j' };
  class D extends Date { static now() { return maintenant; } }
  const c = { S, Math, Number, Object, Array, JSON, isFinite, String, console, Date: D, rndHash: () => 'h', nowStr: () => '00:01' };
  c.window = c;
  c._getActiveRealTimeframe = () => '1j';
  vm.createContext(c);
  if (avec06 !== false) vm.runInContext(PT, c);
  vm.runInContext('window.__veto = function (ps, pair, side) {\n' + bloc(code09c) + '\n  return "passe";\n};', c);
  return { veto: (ps, pair, side) => c.__veto(ps, pair, side || 'long') !== 'passe', log: () => S.chainLog.map(x => x.desc), S };
}
const closes = p => FX.paires[p].filter(k => k._r === 1).sort((a, b) => a.ts - b.ts);
// la série vue à 00:01 UTC du jour i : bougies closes d'avant + la bougie du jour qui se forme (volume du flux : ε, sans _r)
function aMinuit(p, i, part) {
  const C = closes(p), d = C[i - 1].ts + JOUR, ref = i < C.length ? C[i].v : C[C.length - 1].v, prev = C[i - 1].c;
  return { candles: C.slice(0, i).concat([{ o: prev, h: prev, l: prev, c: prev, v: ref / (part || 1440), ts: d }]), t: d + 60000 };
}
const jj = ts => new Date(ts).toISOString().slice(8, 10) + '/' + new Date(ts).toISOString().slice(5, 7);
console.log('▶ banc-veto-volume');

T('V1 · 14/12 à 00:01 UTC, VRAIES bougies du jour de l\'EV (serveur) : le code d\'avant met 10 / 11 paires en veto (comme vu sur l\'app le 14/12) ; sur les bougies closes : 0 / 11', () => {
  assert.ok(s09cAvant, 'code d\'avant lisible (git show ' + AVANT + ')');
  let avant = 0, apres = 0;
  for (const p of PAIRES) {
    const C = closes(p), i = C.findIndex(k => jj(k.ts) === '14/12'); assert.ok(i > 20, p + ' : 14/12 dans les données');
    const s = aMinuit(p, i);
    if (page(s09cAvant, s.t).veto({ candles: s.candles }, p)) avant++;
    if (page(s09c, s.t).veto({ candles: s.candles }, p)) apres++;
  }
  assert.strictEqual(PAIRES.length, 11);
  assert.strictEqual(avant, 10, 'témoin : 10 / 11 avec la bougie qui se forme');
  assert.strictEqual(apres, 0, 'bougies closes : 0 / 11');
});

T('V2 · les 39 décisions du jour × 11 paires (10/11 → 18/12) : code d\'avant 37 veto, bougies closes 1 — mêmes chiffres que rejeu/veto_volume.py (règle poussée avant calcul)', () => {
  let n = 0, avant = 0, apres = 0;
  for (const p of PAIRES) {
    const C = closes(p);
    for (let i = 21; i <= C.length; i++) {
      const s = aMinuit(p, i); n++;
      if (page(s09cAvant, s.t).veto({ candles: s.candles }, p)) avant++;
      if (page(s09c, s.t).veto({ candles: s.candles }, p)) apres++;
    }
  }
  assert.deepStrictEqual([n, avant, apres], [MESURE.total.decisions, MESURE.total['avant 1 min'], MESURE.total.nouveau]);
  assert.deepStrictEqual([n, avant, apres], [429, 37, 1]);
});

T('V3 · TÉMOIN D\'IDENTITÉ : quand la dernière bougie est CLOSE (aucune ne se forme), le remède décide EXACTEMENT comme avant, même ligne au journal — sur chaque jour et chaque paire', () => {
  let n = 0, veto = 0;
  for (const p of PAIRES) {
    const C = closes(p);
    for (let i = 11; i <= C.length; i++) {
      const cs = C.slice(0, i), t = cs[cs.length - 1].ts + JOUR + 60000;   // la dernière bougie est close depuis 1 min, la suivante pas encore reçue
      const a = page(s09cAvant, t), b = page(s09c, t);
      const va = a.veto({ candles: cs }, p, 'short'), vb = b.veto({ candles: cs }, p, 'short');
      assert.strictEqual(vb, va, p + ' ' + jj(cs[cs.length - 1].ts)); assert.deepStrictEqual(b.log(), a.log());
      n++; veto += va;
    }
  }
  assert.ok(n > 500 && veto > 0, 'le témoin voit des veto (' + veto + ' / ' + n + ')');
});

T('V4 · le veto reste : un marché vraiment mort (3 dernières bougies CLOSES à 30 % de la moyenne) est toujours bloqué, avec la bougie qui se forme ou sans', () => {
  const C = closes('BTC/USDT').slice(-20).map((k, j) => Object.assign({}, k, { v: j >= 17 ? 300 : 1000 }));
  const t = C[19].ts + JOUR + 60000;
  const forme = C.concat([{ o: 1, h: 1, l: 1, c: 1, v: 50000, ts: C[19].ts + JOUR }]);   // une bougie qui se forme au gros volume ne le masque pas
  const b = page(s09c, t);
  assert.ok(b.veto({ candles: C }, 'BTC/USDT'));
  assert.ok(b.veto({ candles: forme }, 'BTC/USDT'));
  assert.ok(/^Veto volume · BTC\/USDT LONG bloqué · volume \d+% de la moyenne \(<40%\)$/.test(b.log()[0]), b.log()[0]);
  assert.ok(!page(s09cAvant, t).veto({ candles: forme }, 'BTC/USDT'), 'témoin : le code d\'avant laissait passer (la bougie qui se forme comptait)');
});

T('V5 · école (AA, bougies sans date) : la dernière suit le prix vivant, elle est écartée comme pour les figures (06) — elle naît avec un volume complet (08:2767) : la lecture recule d\'une bougie, effet neutre attendu (relecture n° 4) ; témoin : le code d\'avant la comptait', () => {
  const cs = Array.from({ length: 20 }, (_, j) => ({ o: 1, h: 1, l: 1, c: 1, v: 1000 })).concat([{ o: 1, h: 1, l: 1, c: 1, v: 1 }]);
  cs[18].v = 400; cs[19].v = 400;   // dernière (vivante) volontairement basse pour VOIR qu'elle est écartée : moyenne des 3 = 27 % avant ; sans elle : (1000+400+400)/3 = 60 %
  assert.ok(page(s09cAvant, Date.now()).veto({ candles: cs }, 'ETH/USDT'));
  assert.ok(!page(s09c, Date.now()).veto({ candles: cs }, 'ETH/USDT'));
});

T('V6 · 09c : le veto volume appelle _ptClosedSeries ; 06 est chargé AVANT 09c dans la page (la fonction existe à la décision) ; sans 06, le bloc lit comme avant', () => {
  assert.ok(bloc(s09c).includes("(typeof _ptClosedSeries === 'function') ? _ptClosedSeries(ps.candles || []) : (ps.candles || [])"));
  const H = rd('AURA8_v118.html'), i06 = H.indexOf('src="js/06-v63-patterns-chartistes.js'), i09 = H.indexOf('src="js/09c-auto-open.js');
  assert.ok(i06 > 0 && i09 > i06, '06 avant 09c');
  const s = aMinuit('PEPE/USDT', closes('PEPE/USDT').findIndex(k => jj(k.ts) === '14/12'));
  assert.strictEqual(page(s09c, s.t, false).veto({ candles: s.candles }, 'PEPE/USDT'), page(s09cAvant, s.t).veto({ candles: s.candles }, 'PEPE/USDT'));
});

T('V7 · décision du jour prise TARD (06:00 UTC : serveur relancé, attente du REST de 10g) : la bougie formée depuis 6 h est encore écartée (durée lue sur les écarts = 1 jour, pas 15 min) — 14/12 : 0 / 11 ; témoin : le code d\'avant la comptait', () => {
  let avant = 0, apres = 0;
  for (const p of PAIRES) {
    const C = closes(p), i = C.findIndex(k => jj(k.ts) === '14/12'), s = aMinuit(p, i, 4);   // 6 h de volume du jour
    const t = s.t - 60000 + 6 * 3600000;
    if (page(s09cAvant, t).veto({ candles: s.candles }, p)) avant++;
    if (page(s09c, t).veto({ candles: s.candles }, p)) apres++;
  }
  assert.strictEqual(apres, 0);
  assert.ok(avant > apres, 'témoin : ' + avant + ' veto avant');
});

console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
