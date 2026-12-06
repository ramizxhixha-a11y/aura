// banc-fixtures/sans-serveur.js — [GO SERVEUR · 05/12/2026] retire d'un fichier EXACTEMENT la retouche de go serveur (01 startSim, 08 simTick, 17 etat
// « cerveau », 17b cerveauBloque / _pont.ecran, 00s environnement, guardian-embed backup auto) — js/19-cerveau.js est un fichier NOUVEAU.
// serveur-retours.json : généré par `python3 -I rejeu/retours_gen.py 58d4ad6 banc-fixtures/serveur-retours.json js/01-chrono-network.js
// js/08-learning-history-render.js js/17-pont-lecture.js js/17b-pont-direct.js js/00s-sentry.js guardian-embed.js`, vérifié par l'outil (redonne le fichier
// d'avant au caractère près). Les bancs qui épinglent le TEXTE de ces fichiers le lisent par ici, EN PREMIER (la retouche la plus récente d'abord).
'use strict';
const R = require('./serveur-retours.json');
module.exports = function sansServeur(src, file) {
  src = require('./retouches.js')(src);   // [GO MÉTHODE · 06/12/2026] d'abord les retouches d'après go méthode (les plus récentes), puis celle-ci
  (R[file] || []).forEach(([n, o]) => { if (src.split(n).length === 2) src = src.replace(n, () => o); });
  return src;
};
