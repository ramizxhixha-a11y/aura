// banc-fixtures/sans-memoire.js — [GO MÉMOIRE · 06/12/2026] retire d'un fichier EXACTEMENT la retouche de go mémoire (la mémoire des analystes
// s'apprend) : 03 enrichMemory / learnFromOutcome (garde apprise, notes), _dcForwardJudge (prédictions passées au jugement), showMemoryOverlay
// (ligne « mémoire apprise »), 10f (poussée de la mémoire), 09b1 (agentMemories jusqu'à FIT_KEEP, agents[]._mem), 09b2 (relecture de _mem, purge :
// texte des 5 plus récents) — js/03m-memoire-apprise.js est un fichier NOUVEAU.
// memoire-retours.json : généré par `python3 -I rejeu/retours_gen.py ecf56f6 banc-fixtures/memoire-retours.json js/03-per-pair-position-buttons-controls-buid.js
// js/10f-resolveur-cycle.js js/09b1-build-snapshot.js js/09b2-save-load.js`, vérifié par l'outil (redonne le fichier d'avant au caractère près). Les bancs
// qui épinglent le TEXTE de ces fichiers le lisent par ici, EN PREMIER (la retouche la plus récente d'abord).
'use strict';
const R = require('./memoire-retours.json');
module.exports = function sansMemoire(src, file) {
  src = require('./retouches.js')(src);   // [GO MÉTHODE · 06/12/2026] d'abord les retouches d'après go méthode (les plus récentes), puis celle-ci
  (R[file] || []).forEach(([n, o]) => { if (src.split(n).length === 2) src = src.replace(n, () => o); });
  return src;
};
