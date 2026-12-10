// banc-reglages-2.js — [GO RÉGLAGES · 10/12/2026] VERSION 20261210a · Rams (10/12 15:43 « Go 1 2 3 4 5 »)
//   G1 (n°123) : le cerveau apprend du pas de temps de l'EV quand l'EV est en jeu — RE à 5 min en play ne le prend plus (témoin : le code de main, f773e00, le donnait au RE)
//   G2 (point 3) : l'enregistreur du serveur passe ses fichiers au lanceur et n'est « écrit » qu'à sa réponse (témoin : le 14 de main n'a pas d'écriture côté serveur)
//   G3 (point 3) : le lanceur écrit dans ETAT/rec un nom de fichier simple, jamais un chemin ; rend ok / refus à la page
//   G4 (point 1) : carte « Ton vrai argent · Bitvavo » en tête de « Mon argent » ; sur l'écran RE la carte du portefeuille dit « RE virtuel (simulation) » ; 18c aussi
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const avant = f => cp.execSync('git show f773e00:' + f, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
let pass = 0, fail = 0;
async function T(name, fn) { try { await fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 5).join('\n     ')); } }

// ── G1 : les fonctions du cerveau tirées de 03, dans une vm ──
function cerveau(src) {
  const pick = n => { const i = src.indexOf('function ' + n + '('); assert.ok(i >= 0, n); let d = 0, j = src.indexOf('{', i); for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (!d) return src.slice(i, k + 1); } } };
  const code = ['_thTfMs', '_thRealLike', '_thTf', '_thBrainF', '_thBrainTf'].map(pick).join('\n');
  return (S, enJeu) => { const ctx = { S, window: {}, _isModeRunning: m => enJeu.indexOf(m) >= 0, isFinite, Infinity }; vm.createContext(ctx); vm.runInContext(code, ctx); return { tf: () => ctx._thBrainF(), nourrit: () => ctx._thBrainTf() }; };
}
function cas(mk) {
  const S = { paperRealTimeframe: '1j', realTimeframe: '5m', tradingMode: 'real' };
  const r = {};
  S.tradingMode = 'real'; r.reNourrit = mk(S, ['paperReal', 'real']).nourrit();
  S.tradingMode = 'paperReal'; r.evNourrit = mk(S, ['paperReal', 'real']).nourrit();
  S.tradingMode = 'real'; r.reSeul = mk(S, ['real']).nourrit();
  S.tradingMode = 'sim'; r.aucun = mk(S, []).nourrit();
  S.realTimeframe = '1j'; S.tradingMode = 'real'; r.memePas = mk(S, ['paperReal', 'real']).nourrit();
  return r;
}
// ── un DOM minuscule pour 19e (G4) ──
class El {
  constructor(tag) { this.tagName = tag; this.children = []; this.parentNode = null; this.style = { cssText: '', display: '' }; this.id = ''; this.className = ''; this._t = ''; this.classList = { _s: new Set(), add: c => this.classList._s.add(c), remove: c => this.classList._s.delete(c), contains: c => this.classList._s.has(c) }; }
  get textContent() { return this._t + this.children.map(c => c.textContent).join(''); }
  set textContent(v) { this._t = String(v); this.children = []; }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { c.parentNode = this; const i = ref ? this.children.indexOf(ref) : -1; if (i < 0) this.children.push(c); else this.children.splice(i, 0, c); return c; }
  get nextSibling() { const p = this.parentNode; if (!p) return null; const i = p.children.indexOf(this); return p.children[i + 1] || null; }
  querySelector(sel) { const cls = sel.replace(/^\./, ''); for (const c of this.children) { if (String(c.className).split(' ').indexOf(cls) >= 0) return c; const r = c.querySelector(sel); if (r) return r; } return null; }
  find(id) { if (this.id === id) return this; for (const c of this.children) { const r = c.find(id); if (r) return r; } return null; }
}
function ecran(S) {
  const racine = new El('body'), z = racine.appendChild(new El('section')); z.id = 'accArgent';
  const h = z.appendChild(new El('div')); h.className = 'acc-zone-h'; h.textContent = 'Mon argent';
  const q = z.appendChild(new El('div')); q.id = 'qPortfolio'; const lab = q.appendChild(new El('div')); lab.className = 'wc-label'; lab.textContent = 'Portefeuille Total';
  const document = { getElementById: id => racine.find(id), createElement: t => new El(t), activeElement: null };
  const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3;
  const ctx = { window: { __AURA_ROLE: 'ecran' }, S, document, crypto: require('crypto').webcrypto, TextEncoder, btoa: x => Buffer.from(x, 'binary').toString('base64'), setInterval: () => 0, Object, JSON, String, Math, isFinite, parseFloat, Uint8Array, Promise, Date };
  vm.createContext(ctx); vm.runInContext(s10.slice(a, b), ctx); vm.runInContext(rd('js/19e-reel.js'), ctx);
  return { R: ctx.window._auraReel, racine, z, lab, document };
}
// ── l'enregistreur (G2) dans une vm, rôle serveur ──
function rec(src) {
  const win = { __AURA_ROLE: 'serveur' };
  const ctx = { window: win, document: { currentScript: null }, setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => 0, Promise, Date, JSON, Math, String, Object, Array, Number, isFinite, parseInt, parseFloat, console: { log() {}, warn() {} }, navigator: {}, indexedDB: undefined };
  ctx.self = win; ctx.globalThis = win; vm.createContext(ctx); vm.runInContext(src, ctx); return win;
}

(async () => {
  await T('G1 · n°123 : EV (1 j) et RE (5 min) en play → le CERVEAU suit l\'EV ; RE seul en play → le RE ; aucun mode réel → tout nourrit ; même pas → les deux', () => {
    const c = cas(cerveau(rd('js/03-per-pair-position-buttons-controls-buid.js')));
    assert.deepStrictEqual(c, { reNourrit: false, evNourrit: true, reSeul: true, aucun: true, memePas: true });
  });
  await T('G1 · témoin : le code de main (f773e00) donnait le cerveau au RE à 5 min (la mesure VOIT la différence)', () => {
    const c = cas(cerveau(avant('js/03-per-pair-position-buttons-controls-buid.js')));
    assert.strictEqual(c.reNourrit, true); assert.strictEqual(c.evNourrit, false);
  });
  await T('G2 · enregistreur côté serveur : écriture déposée au lanceur, « écrite » seulement à sa réponse ; un refus = pas écrit (le jour reste dans la base)', async () => {
    const W = rec(rd('js/14-enregistreur.js')), FS = W._rec.fsPlugin();
    assert.ok(FS && FS.serveur === true);
    const p1 = W._rec.fsWrite(FS, 'aura_rec_2026-12-09.json', '{"a":1}'), p2 = W._rec.fsWrite(FS, 'aura_rec_2026-12-10.json', '{"b":2}');
    let fini = false; p1.then(() => { fini = true; });
    const L = W._recLanceur.prendre(); assert.strictEqual(L.length, 2); assert.strictEqual(L[0].nom, 'aura_rec_2026-12-09.json'); assert.strictEqual(W._recLanceur.prendre().length, 0);
    await new Promise(r => setImmediate(r)); assert.strictEqual(fini, false);
    W._recLanceur.rendu([{ id: L[0].id, ok: true }, { id: L[1].id, ok: false, err: 'disque plein' }]);
    assert.strictEqual(await p1, 'serveur:ETAT/rec/aura_rec_2026-12-09.json'); assert.strictEqual(await p2, null); assert.strictEqual(W._recLanceur.attente(), 0);
  });
  await T('G2 · témoin : le 14 de main (f773e00) n\'avait AUCUNE écriture côté serveur (« écriture native absente », jours effacés au-delà de 14)', () => {
    const W = rec(avant('js/14-enregistreur.js'));
    assert.ok(!W._recLanceur && (!W._rec.fsPlugin || W._rec.fsPlugin() === null));
  });
  await T('G3 · le lanceur relève l\'enregistreur toutes les 30 s, écrit ETAT/rec/<nom simple> (jamais un chemin, 8 Mo au plus) et rend la main', () => {
    const l = rd('serveur/aura-serveur.js');
    assert.ok(/REC_MS = 30000/.test(l) && /window\._recLanceur\.prendre\(\)/.test(l) && /window\._recLanceur\.rendu\(r\)/.test(l));
    const m = l.match(/base !== nom \|\| !(\/\^[^\n]*?\$\/)\.test\(base\)/); assert.ok(m && /x\.data\.length > 8000000/.test(l) && /path\.join\(ETAT, 'rec'\)/.test(l));
    const re = eval(m[1]), passe = n => path.basename(n) === n && re.test(n);   // le filtre RÉEL du lanceur, rejoué
    ['../etat.json', 'a/b.json', '.ssh', '..', '.', '', 'x'.repeat(121)].forEach(n => assert.strictEqual(passe(n), false, n));
    ['aura_rec_2026-12-09.json', 'aura_rec_2026-12-09-p2.json'].forEach(n => assert.strictEqual(passe(n), true, n));
  });
  await T('G4 · carte « Ton vrai argent · Bitvavo » (valeur, résultat depuis l\'armement, soldes) ; écran RE : « RE virtuel (simulation) » ; écran EV : « Portefeuille Total »', () => {
    const S = { tradingMode: 'real', reelBitvavo: { lie: true, arme: true, valeur: 233.5, K: { eur: 220 }, soldes: { EUR: 81, USDC: 151.99 }, pos: {}, soldesAt: Date.UTC(2026, 11, 10, 14, 0) } };
    const E = ecran(S); E.R.peindre();
    const h = E.document.getElementById('reelHero'); assert.ok(h, 'carte absente');
    assert.strictEqual(E.z.children[1], h, 'la carte vient juste sous le titre « Mon argent »');
    assert.ok(/233,50 €/.test(E.document.getElementById('reelHeroVal').textContent));
    assert.ok(/Résultat depuis l'armement \(220,00 €, hors dépôts et retraits\) : \+13,50 €/.test(h.textContent), h.textContent);
    S.reelBitvavo.K = { eur: 200, val: 230 }; E.R.peindre(); assert.ok(/\(230,00 €, hors dépôts et retraits\) : \+3,50 €/.test(h.textContent), 'K.val prime sur K.eur');
    S.reelBitvavo.K = { eur: 220 }; S.reelBitvavo.errReseau = null;
    assert.ok(/EUR 81,00 · USDC 151,99 · 0 position/.test(h.textContent));
    assert.strictEqual(E.lab.textContent, 'RE virtuel (simulation)');
    S.tradingMode = 'paperReal'; E.R.peindre(); assert.strictEqual(E.lab.textContent, 'Portefeuille Total');
    S.reelBitvavo = { lie: false }; E.R.peindre(); assert.strictEqual(h.style.display, 'none');
  });
  await T('G4 · 18c : en RE, « RE virtuel · résultat (simulation) » et le renvoi au vrai argent ; ailleurs inchangé', () => {
    const c = rd('js/18c-gains-paires.js');
    assert.ok(/lab\.textContent = reV \? 'RE virtuel · résultat \(simulation\)' : 'Résultat réel · ton argent';/.test(c));
    assert.ok(/sub\.textContent = reV \? 'Simulation : ton vrai argent est sur Bitvavo/.test(c));
  });
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
