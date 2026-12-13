// banc-ecrans-miroir.js — [GO ÉCRANS MIROIR · 13/12/2026] VERSION 20261213b · la tablette et le téléphone montrent les chiffres du SERVEUR (S8b).
// Rams (13/12 02:37 « Go ecrans miroir ») ; relevé du 11/12 (*app*) : BTC RSI 61 sur la tablette, 48 sur le téléphone ; volume 589 M / 564 M ; ⏸ bleu / jaune.
// Cause (*code*) : sur un écran le moteur est arrêté (08 simTick muet) → la carte « Paramètres & Analyse » (09f3 ac2UpdateXInd) n'était peinte qu'à sa
// création (07 renderActionsGrid) et 19c RENDUS ne la repeignait jamais ; le volume tirait un nombre au HASARD quand les bougies n'en portaient pas ;
// ⏸ / ▶ dessinés par la police emoji de chaque appareil. Fonctions RÉELLES (19c, 09f3, CSS) ; données : banc-fixtures/ecrans-miroir-20261213.json
// (bougies, prix et fermetures du serveur, backup du 12/12 23:50 UTC). Règle 10 : chaque changement à côté de son TÉMOIN (le code d'avant, 379baa4).
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const AVANT = '379baa4';
const avant = f => { try { return cp.execFileSync('git', ['show', AVANT + ':' + f], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return null; } };
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); } }
const FX = JSON.parse(rd('banc-fixtures/ecrans-miroir-20261213.json'));
const clone = o => JSON.parse(JSON.stringify(o));
const PAIRS = { 'BTC/USDT': { color: '#f7931a' }, 'ETH/USDT': { color: '#627eea' }, 'PEPE/USDT': { color: '#3cb043' } };

// ── 19c : la boucle de peinture de l'écran (texte RÉEL de RENDUS + rendre, exécuté) ──
function rendreDe(src) {
  const a = src.indexOf('  var RENDUS = ['), b = src.indexOf('st.rendus++;', a), e = src.indexOf('}', b);
  assert.ok(a > 0 && b > a && e > b, '19c : RENDUS et rendre() trouvés');
  const appels = {};
  const c = { S: { currentPage: 0 }, document: { hidden: false, querySelector: () => null, getElementById: () => null }, st: { rendus: 0 }, f: 0, Object, Array };
  c.window = new Proxy({}, { get: (o, k) => (typeof k === 'string' && /^[A-Za-z_]\w*$/.test(k)) ? function () { appels[k] = (appels[k] || 0) + 1; } : undefined });
  vm.createContext(c);
  vm.runInContext(src.slice(a, e + 1) + '\nthis.rendre = rendre;', c);
  return { c, appels };
}
console.log('▶ banc-ecrans-miroir');

T('M1 · 19c : sur la page d\'accueil, l\'écran repeint la carte « Paramètres & Analyse » (ac2UpdateXIndTous) tous les 4 trames de la vue du serveur, comme 08 tous les 4 battements ; TÉMOIN : le 19c d\'avant ne la repeignait JAMAIS', () => {
  const n = rendreDe(rd('js/19c-lien.js'));
  for (let i = 0; i < 12; i++) n.c.rendre();
  assert.strictEqual(n.appels.ac2UpdateXIndTous, 3, 'trames 4, 8, 12');
  assert.strictEqual(n.appels.renderHome, 3, 'même cadence que renderHome');
  const a = rendreDe(avant('js/19c-lien.js'));
  for (let i = 0; i < 12; i++) a.c.rendre();
  assert.strictEqual(a.appels.ac2UpdateXIndTous || 0, 0, 'témoin : jamais avant');
  assert.strictEqual(a.appels.renderHome, 3);
  // hors accueil, page cachée : rien
  const p = rendreDe(rd('js/19c-lien.js')); p.c.S.currentPage = 2; for (let i = 0; i < 8; i++) p.c.rendre();
  assert.strictEqual(p.appels.ac2UpdateXIndTous || 0, 0, 'page Marché : non');
  const h = rendreDe(rd('js/19c-lien.js')); h.c.document.hidden = true; for (let i = 0; i < 8; i++) h.c.rendre();
  assert.strictEqual(h.appels.ac2UpdateXIndTous || 0, 0, 'app cachée : non');
  // le serveur (08) appelle toujours ac2UpdateXInd pour chaque paire tous les 4 battements (inchangé)
  assert.ok(/if\(tick % 4 === 0\) \{ updatePairAnalysisPanels\(\); try\{Object\.keys\(PAIRS\)\.forEach\(ac2UpdateXInd\);\}/.test(rd('js/08-learning-history-render.js')));
});

// ── 09f3 : un « appareil » = une page avec sa copie de S (celle que le lien pose) et son DOM ──
function appareil(src, mode, o) {
  o = o || {};
  const els = {};
  const elt = id => els[id] || (els[id] = { id, textContent: '', style: {}, clientWidth: 300, clientHeight: 28, width: 0, height: 0,
    getContext: () => ({ createLinearGradient: () => ({ addColorStop() {} }), beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {}, stroke() {}, scale() {}, clearRect() {} }) });
  const S = { pairStates: clone(FX.walletStore[mode].pairStates), tradingMode: mode };
  if (o.sansVolume) Object.values(S.pairStates).forEach(ps => ps.candles.forEach(c => { delete c.v; }));
  const c = { S, PAIRS, console, Object, Array, Math, Number, String, document: { getElementById: elt }, devicePixelRatio: o.dpr || 1,
    detectMarketRegime: () => 'calm', _isCloseRow: t => !!t && (t.type === 'position' || t.type === 'urgence' || t.type === 'tendance') };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(src, c);
  const lire = () => {
    const r = {};
    for (const p of Object.keys(PAIRS)) { const k = p.replace('/', '_'); r[p] = ['ac2_rsi_', 'ac2_mom_', 'ac2_regmini_', 'ac2_streak_', 'ac2_volval_'].map(x => (els[x + k] || {}).textContent); }
    return r;
  };
  return { c, S, els, lire };
}
const s09f3 = rd('js/09f3-bricks-pair.js'), s09f3Avant = avant('js/09f3-bricks-pair.js');

T('M2 · deux appareils (tablette, téléphone : tailles et densités différentes) avec la copie du serveur montrent les MÊMES RSI, momentum, régime, streak et volume que le serveur — les 3 modes, vraies bougies du serveur', () => {
  for (const mode of ['sim', 'paperReal', 'real']) {
    const srv = appareil(s09f3, mode), tab = appareil(s09f3, mode, { dpr: 1.75 }), tel = appareil(s09f3, mode, { dpr: 2.63 });
    Object.keys(PAIRS).forEach(p => srv.c.ac2UpdateXInd(p));   // le serveur : 08, paire par paire
    tab.c.ac2UpdateXIndTous(); tel.c.ac2UpdateXIndTous();      // les écrans : 19c, toutes d'un coup
    const a = srv.lire();
    assert.deepStrictEqual(tab.lire(), a, mode + ' : tablette = serveur');
    assert.deepStrictEqual(tel.lire(), a, mode + ' : téléphone = serveur');
    for (const p of Object.keys(PAIRS)) assert.ok(/^\d+$/.test(a[p][0]) && /^\$/.test(a[p][4]), mode + ' ' + p + ' : RSI et volume peints ' + JSON.stringify(a[p]));
  }
});

T('M3 · le serveur bouge (nouvelle bougie posée par le lien) → la peinture suivante de l\'écran le montre ; TÉMOIN : sans la repeinture (avant), l\'écran gardait le RSI de l\'ouverture', () => {
  const tel = appareil(s09f3, 'paperReal');
  tel.c.ac2UpdateXIndTous();
  const r0 = tel.lire()['BTC/USDT'][0];
  const cs = tel.S.pairStates['BTC/USDT'].candles, d = cs[cs.length - 1];
  for (let i = 0; i < 6; i++) cs.push({ o: d.c, h: d.c * 1.08, l: d.c, c: d.c * (1.05 + i * 0.03), v: d.v, ts: d.ts + (i + 1) * 86400000 });   // 6 bougies de hausse
  const fige = tel.lire()['BTC/USDT'][0];
  assert.strictEqual(fige, r0, 'sans nouvelle peinture : chiffre figé');
  tel.c.ac2UpdateXIndTous();
  const r1 = tel.lire()['BTC/USDT'][0];
  assert.notStrictEqual(r1, r0, 'repeint : le RSI suit le serveur (' + r0 + ' → ' + r1 + ')');
  assert.ok(Number(r1) > Number(r0));
});

T('M4 · volume sans donnée : « — » sur tous les appareils, jamais un nombre inventé ; TÉMOIN : l\'ancien 09f3 tirait un nombre au hasard (Math.random), différent d\'un appareil à l\'autre', () => {
  const a = appareil(s09f3, 'sim', { sansVolume: true }), b = appareil(s09f3, 'sim', { sansVolume: true });
  a.c.ac2UpdateXIndTous(); b.c.ac2UpdateXIndTous();
  for (const p of Object.keys(PAIRS)) { assert.strictEqual(a.lire()[p][4], '—'); assert.strictEqual(b.lire()[p][4], '—'); assert.strictEqual(a.els['ac2_volfill_' + p.replace('/', '_')].style.width, '0%'); }
  assert.ok(s09f3Avant, 'code d\'avant lisible');
  const x = appareil(s09f3Avant, 'sim', { sansVolume: true }), y = appareil(s09f3Avant, 'sim', { sansVolume: true });
  Object.keys(PAIRS).forEach(p => { x.c.ac2UpdateXInd(p); y.c.ac2UpdateXInd(p); });
  const vx = Object.keys(PAIRS).map(p => x.lire()[p][4]), vy = Object.keys(PAIRS).map(p => y.lire()[p][4]);
  assert.ok(vx.every(v => /^\$/.test(v)) && JSON.stringify(vx) !== JSON.stringify(vy), 'témoin : deux appareils, deux volumes inventés ' + JSON.stringify(vx) + ' / ' + JSON.stringify(vy));
  // plus aucun hasard dans la carte
  const corps = s09f3.slice(s09f3.indexOf('function ac2UpdateXInd('), s09f3.indexOf('window.ac2UpdateXInd = ac2UpdateXInd;'));
  assert.ok(corps.length > 1000 && !/Math\.random/.test(corps), 'ac2UpdateXInd sans Math.random');
  // le volume d'une vraie bougie est le même qu'avant (la formule ne change pas)
  const n = appareil(s09f3, 'paperReal'), o = appareil(s09f3Avant, 'paperReal');
  Object.keys(PAIRS).forEach(p => { n.c.ac2UpdateXInd(p); o.c.ac2UpdateXInd(p); });
  assert.deepStrictEqual(n.lire(), o.lire(), 'avec volume : chiffres identiques au code d\'avant');
});

T('M5 · ⏸ / ▶ de l\'en-tête : glyphe de TEXTE de la couleur du bouton (#3b82f6), plus l\'emoji de la police de chaque appareil ; même caractère écrit par 01 et 19b ; TÉMOIN : la règle n\'existait pas', () => {
  const css = rd('css/24-header-l1.css'), cssAv = avant('css/24-header-l1.css');
  assert.ok(/#simToggleBtn\s*\{\s*font-variant-emoji:\s*text;\s*\}/.test(css));
  assert.ok(cssAv && !/font-variant-emoji/.test(cssAv), 'témoin');
  assert.ok(/\.btn-play-pause\.running \{[^}]*color: #3b82f6;/.test(css) && /\.btn-play-pause\.idle \{[^}]*color: #3b82f6;/.test(css), 'couleur du bouton');
  const html = rd('AURA8_v118.html'), m = /href="css\/24-header-l1\.css\?v=([0-9a-z]+)"/.exec(html);
  assert.ok(m, 'la feuille est chargée par la page');
  assert.ok(/btn\.textContent = running \? '⏸' : '▶';/.test(rd('js/01-chrono-network.js')) && /b\.textContent !== \(p \? '⏸' : '▶'\)/.test(rd('js/19b-ordres.js')), 'caractères inchangés (01, 19b)');
});

T('M6 · ☀ / ☾ de l\'en-tête = « garder l\'écran allumé » de CET appareil (wakeLockBtn), pas un thème : propre à chaque appareil par nature — rien à copier du serveur', () => {
  const html = rd('AURA8_v118.html');
  assert.ok(/<button id="wakeLockBtn" class="btn-icon btn-wake" onclick="toggleWakeLock\(\)" title="Empêcher l'écran de s'éteindre">☾<\/button>/.test(html));
});

console.log(fail ? '  ❌ ' + pass + '/' + (pass + fail) + ' tests passés' : '  ✅ ' + pass + '/' + pass + ' tests passés');
process.exit(fail ? 1 : 0);
