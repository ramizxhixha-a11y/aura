// banc-fixtures/jeton.js — [GO MÉMOIRE · MÉTHODE · 06/12/2026] le JETON de la page, vérifié sans aucun chiffre recopié (CLAUDE.md 10c).
// Avant : dix bancs recopiaient « 100 ?v= », « 101 occurrences » et le jeton du jour — chaque script ajouté ou chaque livraison les
// cassait tous (go mémoire : 25 des 28 fichiers de bancs touchés n'étaient que du recâblage). Ici la page se vérifie par elle-même :
//   • DOC_V présent ;
//   • chaque script .js et chaque feuille .css locaux portent ?v=<DOC_V> (aucun oublié, aucun à un autre jeton) ;
//   • autant de ?v= que de ressources locales (pas de ?v= ailleurs) ;
//   • aucun autre jeton (forme AAAAMMJJx) nulle part dans la page : l'ancien jeton a bien disparu.
// usage : const J = require('./banc-fixtures/jeton.js')(html) → { TOK, ressources, nV, problemes: [...] } ; assert.deepStrictEqual(J.problemes, []).
'use strict';
module.exports = function jeton(html) {
  const problemes = [];
  const m = html.match(/DOC_V = '(\d{8}[a-z])'/), TOK = m ? m[1] : null;
  if (!TOK) problemes.push('DOC_V introuvable');
  const local = u => !/^(https?:)?\/\//.test(u);
  const js = [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(x => x[1]).filter(local);
  const css = [...html.matchAll(/<link[^>]*\bhref="([^"]+\.css(?:\?[^"]*)?)"/g)].map(x => x[1]).filter(local);
  const ressources = js.concat(css);
  ressources.forEach(u => { if (!TOK || !u.endsWith('?v=' + TOK)) problemes.push('sans ?v=' + TOK + ' : ' + u); });
  const nV = (html.match(/\?v=/g) || []).length;
  if (nV !== ressources.length) problemes.push(nV + ' ?v= pour ' + ressources.length + ' ressources locales');
  const autres = [...new Set((html.match(/\b20\d{6}[a-z]\b/g) || []).filter(t => t !== TOK))];
  if (autres.length) problemes.push('autre(s) jeton(s) dans la page : ' + autres.join(' '));
  return { TOK, ressources: ressources.length, nV, problemes };
};
