// banc-icone-gsm.js — [ICÔNE GSM · 12/12/2026] VERSION 20261212d · Rams : « sur mon GSM l'icône de Chrome s'affiche par-dessus l'appli AURA … pas pro »
// Le téléphone ouvre AURA dans Chrome (fiche de l'écran : « navigateur ») ; la tablette, dans l'app native. Chrome n'INSTALLE une app (WebAPK, sans badge) que
// si la page porte un manifeste lisible : adresse de départ qui existe, icônes PNG 192 et 512. Avant : manifeste fabriqué en mémoire par 07 (adresse de départ
// /aura/AURA_v8_complet.html, en 404 ; icône SVG) → Chrome ne pouvait poser qu'un raccourci, avec son badge.
//   I1 aura.webmanifest : champs, adresse de départ et portée, icônes présentes aux bonnes tailles (« any » et « maskable »)
//   I2 la page le porte (balise rel=manifest) ; le lanceur du serveur le sert avec le bon type
//   I3 07 ne l'écrase plus (vrai texte en vm) ; TÉMOIN : le 07 d'avant (commit 6172af6) l'écrasait par un manifeste en mémoire
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(n, f) { try { f(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.message).slice(0, 300)); } }
function taillePng(f) { const b = fs.readFileSync(path.join(ROOT, f)); assert.ok(b.slice(1, 4).toString() === 'PNG', f + ' n\'est pas un PNG'); return [b.readUInt32BE(16), b.readUInt32BE(20)]; }
// la page de 07 : son bloc injectManifest, exécuté dans une vm avec une balise qui a (ou non) une adresse
function lancer07(src, hrefDeDepart) {
  const a = src.indexOf('(function injectManifest(){'), b = src.indexOf('})();', a) + 5; assert.ok(a > 0 && b > a, 'injectManifest introuvable');
  const lien = { _h: hrefDeDepart, getAttribute: k => (k === 'href' ? lien._h : null), set href(v) { lien._h = v; }, get href() { return lien._h; } };
  const ctx = { document: { getElementById: id => (id === 'pwaManifest' ? lien : null) }, window: { navigator: { standalone: false } }, navigator: { userAgent: 'Android' },
    Blob: function () {}, URL: { createObjectURL: () => 'blob:http://x/manifeste' }, JSON, setTimeout: () => 0 };
  vm.createContext(ctx); vm.runInContext(src.slice(a, b), ctx);
  return lien._h;
}

T('I1 aura.webmanifest : nom, adresse de départ qui EXISTE dans la portée, autonome, icônes PNG 192 et 512 en « any » et en « maskable »', () => {
  const m = JSON.parse(rd('aura.webmanifest'));
  assert.ok(m.name && m.short_name && m.display === 'standalone' && m.id);
  const base = new URL('https://ramizxhixha-a11y.github.io/aura/aura.webmanifest'), dep = new URL(m.start_url, base), portee = new URL(m.scope, base);
  assert.ok(dep.href.startsWith(portee.href), 'adresse de départ hors de la portée');
  assert.ok(fs.existsSync(path.join(ROOT, decodeURIComponent(dep.pathname.replace(/^\/aura\//, '')))), 'adresse de départ absente du dépôt : ' + dep.pathname);
  for (const but of ['any', 'maskable']) for (const t of [192, 512]) {
    const i = m.icons.find(x => x.purpose === but && x.sizes === t + 'x' + t && x.type === 'image/png'); assert.ok(i, 'icône ' + but + ' ' + t + ' absente');
    assert.deepStrictEqual(taillePng(i.src), [t, t], i.src);
  }
});
T('I2 la page porte le manifeste (href), une seule balise ; le lanceur le sert en application/manifest+json', () => {
  const h = rd('AURA8_v118.html'), L = h.match(/<link rel="manifest"[^>]*>/g) || [];
  assert.strictEqual(L.length, 1); assert.ok(/id="pwaManifest" href="aura\.webmanifest"/.test(L[0]), L[0]);
  assert.ok(rd('serveur/aura-serveur.js').includes("'.webmanifest': 'application/manifest+json'"));
});
T('I3 07 laisse le vrai manifeste en place (et n\'en fabrique un en mémoire que si la balise n\'a pas d\'adresse)', () => {
  const s = rd('js/07-v90-mode-bunker-sos.js');
  assert.strictEqual(lancer07(s, 'aura.webmanifest'), 'aura.webmanifest');
  assert.strictEqual(lancer07(s, null), 'blob:http://x/manifeste');
});
T('I3 TÉMOIN : le 07 d\'avant (6172af6) remplaçait le vrai manifeste par celui fabriqué en mémoire (le banc voit la différence)', () => {
  let avant = null; try { avant = cp.execFileSync('git', ['-C', ROOT, 'show', '6172af6:js/07-v90-mode-bunker-sos.js'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 }); } catch (e) { avant = null; }
  if (avant === null) { console.log('     (historique absent : témoin sauté)'); return; }
  assert.strictEqual(lancer07(avant, 'aura.webmanifest'), 'blob:http://x/manifeste');
});
console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
