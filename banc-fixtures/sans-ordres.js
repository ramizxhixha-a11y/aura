// banc-fixtures/sans-ordres.js — [SERVEUR PHASE 2 · 05/12/2026] retire d'un fichier EXACTEMENT la retouche de go serveur phase 2 (ordres signés de la
// tablette écran) : 01 toggleSim, 02 setBotMode / closePosition / openPosition (gardes d'écran), 10e _openManTrade (valeurs de l'ordre, envoi de la
// fiche), 17 etat « auto », 17b _pont.ecran (chemins ordres/ et ordres-faits/), 19 bandeau — js/19b-ordres.js est un fichier NOUVEAU.
// ordres-retours.json : généré par `python3 -I rejeu/retours_gen.py e2d6f2f banc-fixtures/ordres-retours.json js/01-chrono-network.js
// js/02-state-init.js js/10e-helpers-adaptatifs.js js/17-pont-lecture.js js/17b-pont-direct.js js/19-cerveau.js`, vérifié par l'outil (redonne le fichier
// d'avant au caractère près). Les bancs qui épinglent le TEXTE de ces fichiers le lisent par ici, EN PREMIER (la retouche la plus récente d'abord).
'use strict';
const R = require('./ordres-retours.json');
module.exports = function sansOrdres(src, file) {
  src = require('./retouches.js')(src);   // [GO MÉTHODE · 06/12/2026] d'abord les retouches d'après go méthode (les plus récentes), puis celle-ci
  (R[file] || []).forEach(([n, o]) => { if (src.split(n).length === 2) src = src.replace(n, () => o); });
  return src;
};
