// banc-chargement.js — [AFFICHAGE · 13/12/2026] Rams (13/12 19:29, capture du GSM : « vérifie l'affichage mais cela bug ») : css/22 et css/24 (et des scripts)
// n'étaient pas arrivés → en-tête sans style, « Pourquoi cette position ? » ouverte, chiffres à 0. La garde de chargement (script en ligne #auraGardeChargement,
// tout en haut de AURA8_v118.html) note chaque ressource LOCALE perdue et recharge la page (3 essais par version) ; le serveur ne se recharge pas ici.
// Le VRAI code de la garde, lu dans la page, dans une vm :
//   C1 · placée AVANT toute feuille de style et tout script (sinon elle ne voit pas leurs pertes)
//   C2 · rien de perdu → « ok », aucun rechargement, compteur effacé
//   C3 · une feuille locale perdue → « recharge » (1/3, 2/3, 3/3), puis « abandon » dit (console + signal Sentry) — pas de boucle
//   C4 · une NOUVELLE version repart de zéro (le compteur est par version)
//   C5 · une ressource EXTERNE perdue (polices Google) → ignorée ; page du serveur → « serveur », jamais rechargée
// Vraie page, vrais fichiers perdus : rejeu/sonde_chargement.js (5/5, témoin : l'avant reste cassée).
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'AURA8_v118.html'), 'utf8');
let pass = 0, fail = 0;
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }
const m = html.match(/<script id="auraGardeChargement">([\s\S]*?)<\/script>/);
const CODE = m ? m[1] : '';

function monde(opts) {
  opts = opts || {};
  const store = opts.store || {}, ecouteurs = {}, logs = [], signaux = [];
  let recharges = 0;
  const links = (opts.links || [{ href: 'css/01-base.css?v=20991231a', sheet: {} }]).map(l => Object.assign({ rel: 'stylesheet', getAttribute: k => (k === 'href' ? l.href : null) }, l, { href: 'https://ramizxhixha-a11y.github.io/aura/' + l.href.replace(/^https?:\/\/[^/]+\/aura\//, '') }));
  const ctx = {
    URL, JSON, Number, String, Date, Math,
    location: { href: 'https://ramizxhixha-a11y.github.io/aura/AURA8_v118.html', origin: 'https://ramizxhixha-a11y.github.io', reload: () => { recharges++; } },
    sessionStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    console: { warn: x => logs.push(['warn', x]), error: x => logs.push(['error', x]), log() {} },
    setTimeout: f => f(),
    document: { querySelectorAll: () => links, querySelector: () => links[0] || null },
    addEventListener: (t, f) => { (ecouteurs[t] = ecouteurs[t] || []).push(f); },
  };
  ctx.window = ctx;
  if (opts.serveur) ctx.__AURA_ROLE = 'serveur';
  ctx._auraSentry = { signal: x => signaux.push(x) };
  vm.createContext(ctx); vm.runInContext(CODE, ctx);
  const erreur = (tag, u, rel) => (ecouteurs.error || []).forEach(f => f({ target: { tagName: tag, src: tag === 'SCRIPT' ? u : undefined, href: tag === 'LINK' ? u : undefined, rel: rel || (tag === 'LINK' ? 'stylesheet' : '') } }));
  return { ctx, store, logs, signaux, erreur, charge: () => (ecouteurs.load || []).forEach(f => f()), recharges: () => recharges };
}
const U = f => 'https://ramizxhixha-a11y.github.io/aura/' + f;

console.log('▶ banc-chargement — une ressource locale perdue au chargement : la page se recharge seule (3 essais), le serveur jamais');
T('C1 · la garde est dans <head>, AVANT toute feuille de style et tout autre script', () => {
  assert.ok(CODE.length > 200, 'script #auraGardeChargement introuvable');
  const i = html.indexOf('<script id="auraGardeChargement">'), head = html.indexOf('</head>');
  const css = html.search(/<link[^>]*rel="stylesheet"/), js = html.search(/<script[^>]*\bsrc="/);
  assert.ok(i > 0 && i < css && i < js && i < head, [i, css, js, head].join(' '));
});
T('C2 · rien de perdu → « ok », aucun rechargement, compteur d\'avant effacé', () => {
  const w = monde({ store: { aura_charge_ko: JSON.stringify({ v: '20991231a', n: 2 }) } });
  w.charge();
  assert.strictEqual(w.ctx._auraChargeEtat, 'ok'); assert.strictEqual(w.recharges(), 0); assert.ok(!('aura_charge_ko' in w.store));
});
T('C3 · css/24 perdu : recharge 1/3, 2/3, 3/3 puis « abandon » dit (console + signal « AURA8 · … ») — pas de 4e rechargement', () => {
  const store = {}; const etats = [];
  for (let i = 0; i < 5; i++) {
    const w = monde({ store, links: [{ href: 'css/01-base.css?v=20991231a', sheet: {} }, { href: 'css/24-header-l1.css?v=20991231a', sheet: null }] });
    w.erreur('LINK', U('css/24-header-l1.css?v=20991231a')); w.charge(); etats.push([w.ctx._auraChargeEtat, w.recharges()]);
    if (i === 3) { assert.ok(w.logs.some(l => l[0] === 'error' && /après 3 rechargements/.test(l[1])), JSON.stringify(w.logs)); assert.ok(w.signaux.length === 1 && /^AURA8 · fichiers non chargés après 3 rechargements · 20991231a · css\/24-header-l1\.css/.test(w.signaux[0]), JSON.stringify(w.signaux)); }
  }
  assert.deepStrictEqual(etats.map(e => e[0]), ['recharge', 'recharge', 'recharge', 'abandon', 'abandon']);
  assert.deepStrictEqual(etats.map(e => e[1]), [1, 1, 1, 0, 0]);
});
T('C4 · une NOUVELLE version repart de zéro : après 3 essais en « a », la version « b » recharge de nouveau', () => {
  const store = { aura_charge_ko: JSON.stringify({ v: '20991231a', n: 3 }) };
  const w = monde({ store, links: [{ href: 'css/01-base.css?v=20991231b', sheet: {} }] });
  w.erreur('SCRIPT', U('js/18c-gains-paires.js?v=20991231b')); w.charge();
  assert.strictEqual(w.ctx._auraChargeEtat, 'recharge'); assert.strictEqual(JSON.parse(w.store.aura_charge_ko).n, 1); assert.strictEqual(JSON.parse(w.store.aura_charge_ko).v, '20991231b');
  assert.deepStrictEqual(JSON.parse(w.store.aura_charge_ko).ko, ['js/18c-gains-paires.js']);
});
T('C5 · police Google perdue → ignorée (« ok ») ; page du SERVEUR avec un fichier perdu → « serveur », aucun rechargement, signal', () => {
  const w = monde(); w.erreur('LINK', 'https://fonts.googleapis.com/css2?family=Exo+2'); w.charge();
  assert.strictEqual(w.ctx._auraChargeEtat, 'ok'); assert.strictEqual(w.recharges(), 0);
  const s = monde({ serveur: true }); s.erreur('LINK', U('css/24-header-l1.css?v=20991231a')); s.charge();
  assert.strictEqual(s.ctx._auraChargeEtat, 'serveur'); assert.strictEqual(s.recharges(), 0); assert.ok(/\(serveur\)/.test(s.signaux[0] || ''), JSON.stringify(s.signaux));
});
console.log((fail ? '  ❌ ' : '  ✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
