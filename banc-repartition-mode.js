// banc-repartition-mode.js — [GO RÉPARTITION PAR MODE · 19/12/2026] VERSION 20261219a
// Rams (19/12 01:20) : « Répartitions : si je fais exemple 5 % en AA c'est pareil en même temps sur les autres modes, je ne veux pas ça, je veux pouvoir
// le faire pourcentages indépendamment sur chaque mode ». La part des gains vers la caisse (carte ⚖️ Répartition) devient un accesseur de portefeuille
// (02 _WALLET_ACCESSOR_FIELDS), comme la caisse et le trading. Ce banc fait tourner le VRAI texte de 02 (_freshWallet … _installWalletAccessors,
// _splitParMode), de 10g (changeProfitSplit, _syncSplitDisp) et les VRAIES lignes de 09b2 applySnap en vm.
// Règle 10 (CLAUDE.md) : chaque essai montre d'abord qu'il VOIT la différence — TÉMOIN : la même liste d'accesseurs SANS la part (= le code d'avant)
// fait bouger l'EV et le RE quand on règle l'AA.
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const ROOT = process.env.BANC_ROOT || __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 3).join('\n     ')); } }
function fnSrc(src, name) {
  const re = new RegExp('(^|\\n)(async )?function ' + name.replace(/\$/g, '\\$') + '\\s*\\(');
  const m = re.exec(src); assert.ok(m, 'fonction absente : ' + name);
  const start = m.index + m[1].length, st = [];
  for (let i = src.indexOf('{', src.indexOf(')', start)); i < src.length; i++) {
    const c = src[i], n2 = src[i + 1], top = st[st.length - 1];
    if (top === 't') { if (c === '\\') { i++; continue; } if (c === '`') { st.pop(); continue; } if (c === '$' && n2 === '{') { st.push('x'); i++; } continue; }
    if (c === '/' && n2 === '/') { i = src.indexOf('\n', i); continue; }
    if (c === '/' && n2 === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === '"' || c === "'") { i++; while (i < src.length && src[i] !== c) { if (src[i] === '\\') i++; i++; } continue; }
    if (c === '`') { st.push('t'); continue; }
    if (c === '{') { st.push('b'); continue; }
    if (c === '}') { st.pop(); if (!st.length) return src.slice(start, i + 1); }
  }
  throw new Error('fin introuvable : ' + name);
}
const J = o => JSON.parse(JSON.stringify(o));
const s02 = rd('js/02-state-init.js'), s10g = rd('js/10g-resolveur-ev-csv.js'), s9b2 = rd('js/09b2-save-load.js'), s19b = rd('js/19b-ordres.js');
const LISTE = (s02.match(/var _WALLET_ACCESSOR_FIELDS = \[[\s\S]*?\];/) || [''])[0];
assert.ok(LISTE, 'liste des accesseurs introuvable');
const AVANT = LISTE.replace(/,\s*(\/\/[^\n]*\n\s*)*'profitSplitCaissePct'/, '');   // TÉMOIN : le code d'avant (la part reste commune)

// le monde : S d'avant la mission (part COMMUNE posée sur S, portefeuilles sans part), les VRAIES fonctions
function monde(o) {
  o = o || {};
  const dom = { splitDisp: { textContent: '' }, splitSub: { textContent: '' } }, seen = { saves: 0 };
  const c = { Math, Number, Object, Array, String, JSON, isFinite, console: { log() {}, warn() {}, error() {} },
    document: { getElementById: id => dom[id] || null }, saveState: () => { seen.saves++; } };
  c.window = c; vm.createContext(c);
  const ws = o.ws || '{ sim: { cashAccount: 0, tradingAccount: 965 }, paperReal: { cashAccount: 0, tradingAccount: 2068 }, real: { cashAccount: 0, tradingAccount: 238 } }';
  const part = ('commune' in o) ? (o.commune === undefined ? '' : 'profitSplitCaissePct: ' + JSON.stringify(o.commune) + ', ') : 'profitSplitCaissePct: 0, ';
  vm.runInContext([
    'var S = { tradingMode: ' + JSON.stringify(o.mode || 'sim') + ', ' + part + 'walletStore: ' + ws + ' };',
    fnSrc(s02, '_freshWallet'), fnSrc(s02, '_freshWalletStore'), fnSrc(s02, '_walletKey'), fnSrc(s02, '_walletFor'), fnSrc(s02, '_activeWallet'), fnSrc(s02, '_ensureWalletStore'),
    o.avant ? AVANT : LISTE, o.avant ? '' : fnSrc(s02, '_splitParMode'), fnSrc(s02, '_installWalletAccessors'), '_ensureWalletStore(); _installWalletAccessors();',
    fnSrc(s10g, 'changeProfitSplit'), fnSrc(s10g, '_syncSplitDisp')
  ].join('\n'), c);
  const run = code => vm.runInContext(code, c);
  const parts = () => ({ AA: run("_walletFor('sim').profitSplitCaissePct"), EV: run("_walletFor('paperReal').profitSplitCaissePct"), RE: run("_walletFor('real').profitSplitCaissePct") });
  const voir = m => { run("S.tradingMode = '" + m + "'; _syncSplitDisp();"); return dom.splitDisp.textContent + ' · ' + dom.splitSub.textContent; };
  return { c, run, parts, voir, dom, seen };
}

console.log('▶ R. Répartition (part des gains vers la caisse) : une par mode');
T('R1 · TON cas : AA à l\'écran, « + » une fois → AA 5 %, EV et RE gardent leur part (0 %, celle de ton serveur le 19/12) ; TÉMOIN : le code d\'avant met 5 % partout', () => {
  const X = monde(); X.run('changeProfitSplit(5)');
  assert.deepStrictEqual(X.parts(), { AA: 5, EV: 0, RE: 0 });
  assert.strictEqual(X.voir('sim'), '5% · Trading 95%'); assert.strictEqual(X.voir('paperReal'), '0% · Trading 100%'); assert.strictEqual(X.voir('real'), '0% · Trading 100%');
  assert.ok(X.seen.saves >= 1, 'sauvé');
  const A = monde({ avant: true }); A.run('changeProfitSplit(5)');
  assert.strictEqual(A.voir('paperReal'), '5% · Trading 95%', 'témoin : avant, l\'EV montrait aussi 5 %'); assert.strictEqual(A.voir('real'), '5% · Trading 95%');
});
T('R2 · chaque mode se règle seul : EV + 10, RE + 25, AA − 5 → AA 0, EV 10, RE 25 ; la caisse et le trading de chaque mode ne bougent pas au réglage', () => {
  const X = monde(), av = J(X.run('S.walletStore'));
  X.run("S.tradingMode = 'paperReal'; changeProfitSplit(5); changeProfitSplit(5); S.tradingMode = 'real'; for (var i = 0; i < 5; i++) changeProfitSplit(5); S.tradingMode = 'sim'; changeProfitSplit(5); changeProfitSplit(-5);");
  assert.deepStrictEqual(X.parts(), { AA: 0, EV: 10, RE: 25 });
  ['sim', 'paperReal', 'real'].forEach(m => { const w = X.run("_walletFor('" + m + "')"); assert.strictEqual(w.cashAccount, av[m].cashAccount); assert.strictEqual(w.tradingAccount, av[m].tradingAccount); });
  X.run("S.tradingMode = 'real'; for (var i = 0; i < 30; i++) changeProfitSplit(5); S.tradingMode = 'paperReal'; for (var j = 0; j < 30; j++) changeProfitSplit(-5);");
  assert.deepStrictEqual(X.parts(), { AA: 0, EV: 0, RE: 100 }, 'bornes 0 et 100 par mode');
});
T('R3 · une fermeture d\'un AUTRE mode (bascule de contexte, comme 10f / 19g / 19b dansMode) lit la part de SON mode : EV 10 % lue pendant que l\'AA est à l\'écran ; TÉMOIN : avant, la part de l\'AA', () => {
  const lit = X => X.run("var d = S.tradingMode; S.tradingMode = 'paperReal'; var v = S.profitSplitCaissePct; S.tradingMode = d; v");
  const X = monde(); X.run("S.tradingMode = 'paperReal'; changeProfitSplit(5); changeProfitSplit(5); S.tradingMode = 'sim'; changeProfitSplit(5); changeProfitSplit(5); changeProfitSplit(5);");
  assert.strictEqual(lit(X), 10); assert.strictEqual(X.run('S.profitSplitCaissePct'), 15, 'l\'écran (AA) garde la sienne');
  const A = monde({ avant: true }); A.run("S.tradingMode = 'paperReal'; changeProfitSplit(5); changeProfitSplit(5); S.tradingMode = 'sim'; changeProfitSplit(5); changeProfitSplit(5); changeProfitSplit(5);");
  assert.strictEqual(lit(A), 25, 'témoin : avant, une seule part (25) pour tous');
});
T('R4 · passage : ta part commune d\'avant (0 %, ou 100 %) va aux 3 portefeuilles ; une part déjà posée par mode n\'est jamais remplacée ; aucune part d\'avant → rien d\'écrit (repli 30 % comme avant)', () => {
  assert.deepStrictEqual(monde({ commune: 0 }).parts(), { AA: 0, EV: 0, RE: 0 });
  assert.deepStrictEqual(monde({ commune: 100 }).parts(), { AA: 100, EV: 100, RE: 100 });
  assert.deepStrictEqual(monde({ commune: 100, ws: '{ sim: {}, paperReal: { profitSplitCaissePct: 40 }, real: {} }' }).parts(), { AA: 100, EV: 40, RE: 100 });
  const X = monde({ commune: undefined }); assert.deepStrictEqual(X.parts(), { AA: undefined, EV: undefined, RE: undefined });
  assert.strictEqual(X.voir('paperReal'), '30% · Trading 70%', 'repli inchangé');
  assert.deepStrictEqual(monde({ commune: 'x' }).parts(), { AA: undefined, EV: undefined, RE: undefined }, 'part illisible : rien d\'écrit');
});

// les VRAIES lignes de 09b2 applySnap (de « safeNum » à la migration), sur un fichier d'avant et un fichier par mode
const L9 = (() => {
  const a = s9b2.indexOf('const safeNum = '), b = s9b2.indexOf('_splitParMode(_splitAncienne)');
  assert.ok(a > 0 && b > a, 'lignes de applySnap introuvables');
  const t = s9b2.slice(a, s9b2.indexOf('\n', b) + 1);
  assert.ok(t.length < 3000, 'extrait trop long : ' + t.length);
  return t;
})();
function charge(X, snap) { X.c.__snap = snap; X.run('(function (snap) {\n' + L9 + '\n})(__snap);'); }
T('R5 · 09b2 applySnap : fichier d\'avant (part commune 0 %, portefeuilles sans part) → 3 parts à 0 ; fichier par mode (AA 5, EV 10, RE 0, top-level = AA) → rendu tel quel, le top-level n\'écrase ni l\'EV ni le RE', () => {
  const X = monde({ commune: undefined });
  charge(X, { botAutoMode: true, profitSplitCaissePct: 0, walletStore: { sim: { tradingAccount: 1 }, paperReal: { tradingAccount: 2 }, real: { tradingAccount: 3 } } });
  assert.deepStrictEqual(X.parts(), { AA: 0, EV: 0, RE: 0 });
  const Y = monde({ commune: undefined });
  charge(Y, { botAutoMode: true, profitSplitCaissePct: 5, walletStore: { sim: { profitSplitCaissePct: 5 }, paperReal: { profitSplitCaissePct: 10 }, real: { profitSplitCaissePct: 0 } } });
  assert.deepStrictEqual(Y.parts(), { AA: 5, EV: 10, RE: 0 });
  assert.ok(!/S\.profitSplitCaissePct\s*=/.test(L9), 'applySnap n\'écrit plus la part commune dans le mode à l\'écran');
});
T('R6 · 19b : la copie d\'un écran pose la part relue par le SERVEUR dans le portefeuille du mode de l\'ordre (pas celui affiché à la réponse) ; une valeur hors 0–100 forgée dans aura-pont : rien', () => {
  const i = s19b.indexOf("r.fn === 'changeProfitSplit'"), bloc = s19b.slice(i, s19b.indexOf('} else', i));
  assert.ok(i > 0 && /_walletFor\(r\.mode\)\.profitSplitCaissePct = luS/.test(bloc) && /luS >= 0 && luS <= 100/.test(bloc) && /_syncSplitDisp/.test(bloc), bloc);
  const X = monde({ mode: 'paperReal' });
  X.run('window._walletFor = _walletFor; window._syncSplitDisp = _syncSplitDisp; var MODES = ["sim", "paperReal", "real"]; function num(x) { var v = Number(x); return isFinite(v) ? v : NaN; }');
  const pose = r => { X.c.__r = r; X.run('(function (r) { if (r.fn === \'changeProfitSplit\' && MODES.indexOf(r.mode) >= 0) {' + bloc.slice(bloc.indexOf('{') + 1) + '} })(__r);'); };
  pose({ mode: 'real', fn: 'changeProfitSplit', a: [5], lu: 35 });
  assert.deepStrictEqual(X.parts(), { AA: 0, EV: 0, RE: 35 }); assert.strictEqual(X.dom.splitDisp.textContent, '0%', 'l\'écran (EV) montre sa part');
  pose({ mode: 'real', fn: 'changeProfitSplit', a: [5], lu: 500 }); pose({ mode: 'real', fn: 'changeProfitSplit', a: [5], lu: 'x' });
  assert.strictEqual(X.parts().RE, 35, 'forgé : rien');
});

console.log('\n' + (fail ? '❌ ' + pass + '/' + (pass + fail) + ' tests passés — ' + fail + ' ÉCHEC(S)' : '✅ ' + pass + '/' + pass + ' tests passés'));
process.exit(fail ? 1 : 0);
