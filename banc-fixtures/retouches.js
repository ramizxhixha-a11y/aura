// banc-fixtures/retouches.js — [GO MÉTHODE · 06/12/2026] les gardes d'EMPREINTE des bancs (« ce fichier est au texte du commit X ») retirent
// d'elles-mêmes les retouches des missions livrées APRÈS go méthode (CLAUDE.md 10c). Avant : chaque mission qui touchait 02 / 03 / 10f / 09b2
// devait écrire son banc-fixtures/sans-<mission>.js et le rechaîner à la main dans chaque banc qui épingle ces fichiers (go mémoire : 12 bancs).
// Maintenant : la mission enregistre SA retouche une fois — `python3 -I rejeu/retouche_enregistre.py <commit d'avant> <nom> <fichiers…>` —
// et toutes les gardes (h16 de chaque banc passe par ici) la retirent avant de calculer l'empreinte. Liste : retouches/index.json, la plus récente
// d'abord ; un fichier par mission (format de rejeu/retours_gen.py : { fichier: [[nouveau, ancien], …] }, vérifié par l'outil au caractère près).
// Les retouches d'AVANT go méthode restent dans les chaînes sans-<X>.js des bancs, inchangées. Liste vide = identité (aucun effet).
'use strict';
const fs = require('fs'), path = require('path');
const DIR = process.env.BANC_RETOUCHES_DIR || path.join(__dirname, 'retouches');   // autre dossier : banc-methode.js seulement
let LISTE = null;
function charge() {
  if (LISTE) return LISTE;
  LISTE = [];
  let idx = null;
  try { idx = JSON.parse(fs.readFileSync(path.join(DIR, 'index.json'), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return LISTE; throw e; }
  (idx.missions || []).forEach(n => LISTE.push({ n, R: JSON.parse(fs.readFileSync(path.join(DIR, n + '.json'), 'utf8')) }));
  return LISTE;
}
module.exports = function sansApres(src) {
  if (typeof src !== 'string' || !src) return src;
  charge().forEach(({ R }) => Object.keys(R).forEach(f => R[f].forEach(([n, o]) => { if (src.split(n).length === 2) src = src.replace(n, () => o); })));
  return src;
};
module.exports.liste = () => charge().map(x => x.n);
