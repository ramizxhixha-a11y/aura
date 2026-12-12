// banc-entete.js — [EN-TÊTE ÉPURÉ · 12/12/2026] VERSION 20261212e · Rams (22:52, capture de l'en-tête) : « Dans l'entête tu me retires l'icône santé,
// calme, le point vert de l'auto, et RE en dessous du compteur ; le carré vert de connexion internet doit être un point comme forme et plus petit que le carré ».
//   E1 rien d'effacé : 🩺, CALM, point d'AUTO, RE sous le chrono et le réseau restent dans la page ; 08 et 01 les écrivent toujours
//   E2 css/24-header-l1.css les MASQUE dans l'en-tête seul (#statusBar), en dernier mot (!important, après les règles téléphone)
//   E3 réseau : cadre transparent dans ses 3 états (plus de carré peint par 01), point rond de 7 px (6 au téléphone) < carré d'avant (11 à 14 px)
//   E4 le diagnostic s'ouvre toujours ailleurs : ⚙ Réglages › Diagnostics (04) ; CALM / VOLA reste au Brain Network (#regimeBadgeOld)
//   E5 TÉMOIN : la feuille d'avant (3d77829) n'avait aucune de ces règles (le banc voit la différence)
// Rendu réel (Chromium, tailles des écrans de Rams, avant / après, couleurs du point) : node rejeu/sonde_entete.js --root . --avant <copie d'avant>
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(n, f) { try { f(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.message).slice(0, 300)); } }
// règles d'une feuille : [sélecteurs, déclarations, media] (assez pour cette feuille : pas de @supports ni de blocs imbriqués au-delà de @media)
function regles(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, ''); const out = []; let media = null, i = 0;
  while (i < css.length) {
    const o = css.indexOf('{', i); if (o < 0) break; const tete = css.slice(i, o).trim();
    if (tete.startsWith('@media')) { media = tete; i = o + 1; continue; }
    if (tete.startsWith('@keyframes')) { let d = 1, j = o + 1; while (d && j < css.length) { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++; } i = j; continue; }
    const c = css.indexOf('}', o); out.push({ sel: tete.replace(/^\}\s*/, '').split(',').map(s => s.trim()).filter(Boolean), decl: css.slice(o + 1, c), media });
    i = c + 1; const s = css.slice(i).match(/^\s*\}/); if (s && media) { media = null; i += s[0].length; }
  }
  return out;
}
const masque = (R, sel) => R.some(r => !r.media && r.sel.includes(sel) && /display\s*:\s*none\s*!important/.test(r.decl));
const NOUV = regles(rd('css/24-header-l1.css'));
const CIBLES = ['#statusBar #diagBtn', '#statusBar #regimeBadge', '#statusBar .mode-dot', '#statusBar #modeBadge'];

T('E1 rien d\'effacé : les éléments restent dans la page et leur code écrit toujours (08 CALM / VOLA, 01 badge de mode, 01 réseau)', () => {
  const h = rd('AURA8_v118.html');
  ['id="diagBtn"', 'id="regimeBadge"', 'class="mode-dot"', 'id="modeBadge"', 'id="netIndicator"', 'class="net-dot"'].forEach(x => assert.ok(h.includes(x), x + ' absent'));
  assert.ok(rd('js/08-learning-history-render.js').includes("getElementById('regimeBadge')"));
  assert.ok(rd('js/01-chrono-network.js').includes("getElementById('modeBadge')") && rd('js/01-chrono-network.js').includes("getElementById('netIndicator')"));
});
T('E2 24-header-l1.css masque 🩺, CALM, le point d\'AUTO et RE sous le chrono — dans l\'en-tête seul, hors @media (tablette ET téléphone)', () => {
  CIBLES.forEach(s => assert.ok(masque(NOUV, s), s + ' non masqué'));
  const h = rd('AURA8_v118.html'), a = h.indexOf('css/24-header-l1.css'); assert.ok(a > 0, '24 non chargée');
  // aucune feuille ne le réaffiche avec !important pour l'en-tête (display: … !important autre que none)
  fs.readdirSync(path.join(ROOT, 'css')).filter(f => f.endsWith('.css')).forEach(f => regles(rd('css/' + f)).forEach(r => {
    if (r.sel.some(s => /#diagBtn|#regimeBadge|\.mode-dot|#modeBadge/.test(s)) && /display\s*:\s*(?!none)[a-z-]+\s*!important/.test(r.decl)) assert.fail(f + ' réaffiche : ' + r.sel.join(', '));
  }));
});
T('E3 réseau : cadre transparent (en ligne, instable, hors ligne), point ROND de 7 px (6 au téléphone), plus petit que le carré d\'avant (11 à 14 px)', () => {
  ['', '.online', '.unstable', '.offline'].forEach(k => assert.ok(NOUV.some(r => !r.media && r.sel.includes('#statusBar .net-indicator' + k) && /background\s*:\s*transparent\s*!important/.test(r.decl) && /box-shadow\s*:\s*none\s*!important/.test(r.decl)), 'cadre ' + (k || 'de base') + ' non transparent'));
  // plus précis que 01 (« .net-indicator.online » : 2 classes) : un id + une classe gagne, à !important égal
  assert.ok(rd('js/01-chrono-network.js').includes('.net-indicator.online  { background:#00e87a !important'), 'la règle de 01 a changé : relire la priorité');
  const pt = NOUV.filter(r => r.sel.includes('#statusBar .net-indicator .net-dot'));
  const base = pt.find(r => !r.media), tel = pt.find(r => r.media && /max-width:\s*440px/.test(r.media));
  assert.ok(base && /width:\s*7px !important/.test(base.decl) && /height:\s*7px !important/.test(base.decl) && /border-radius:\s*50% !important/.test(base.decl), 'point de base');
  assert.ok(tel && /width:\s*6px !important/.test(tel.decl), 'point du téléphone');
});
T('E4 le diagnostic s\'ouvre toujours (⚙ Réglages › Diagnostics) ; CALM / VOLA reste au Brain Network', () => {
  assert.ok(/onclick="openDiagnostic\(\)"[^>]*>[\s\S]{0,40}Ouvrir le diagnostic santé/.test(rd('js/04-v8-0-livraison-35-mode-max-permissif-v.js')));
  assert.ok(rd('js/09g-modals.js').includes('window.openDiagnostic = openDiagnostic;'));
  assert.ok(rd('AURA8_v118.html').includes('id="regimeBadgeOld"') && rd('js/08-learning-history-render.js').includes("getElementById('regimeBadgeOld')"));
});
T('E5 TÉMOIN : la feuille d\'avant (3d77829) ne masquait rien et laissait le carré peint (le banc voit la différence)', () => {
  let avant = null; try { avant = cp.execFileSync('git', ['-C', ROOT, 'show', '3d77829:css/24-header-l1.css'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { avant = null; }
  if (avant === null) { console.log('     (historique absent : témoin sauté)'); return; }
  const R = regles(avant);
  CIBLES.forEach(s => assert.ok(!masque(R, s), s + ' déjà masqué avant ?'));
  assert.ok(!R.some(r => r.sel.includes('#statusBar .net-indicator.online')), 'cadre déjà transparent avant ?');
});
console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
