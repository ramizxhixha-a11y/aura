# REPRISE — go écrans miroir (13/12/2026, Rams 02:37 « Go ecrans miroir ») — S8b, S9
Branche `travail/ecrans-miroir`. Reprendre : `git checkout travail/ecrans-miroir`, lire cette note.

## Constat (*code*)
- Écran (tablette, téléphone) : 08 simTick muet → la carte « Paramètres & Analyse » (09f3 `ac2UpdateXInd` : RSI 14, momentum, régime, streak, volume, courbe 20P) n'est peinte qu'à la CRÉATION de la carte (07:4209) ; 19c `RENDUS` ne la repeint jamais ; le serveur la repeint tous les 4 battements (08:3357). → chaque écran garde les chiffres du moment où il a ouvert la carte.
- Volume : 09f3:243 `Math.random()` quand les bougies n'ont pas de volume → un chiffre inventé, différent sur chaque appareil.
- ⏸ / ▶ de l'en-tête (01:348) : emoji dessiné par la police de chaque appareil (bleu / jaune) ; la couleur voulue (24-header-l1.css:172) est #3b82f6.
- ☀ / ☾ = « garder l'écran allumé » (wakeLockBtn, HTML:150) : réglage PROPRE à chaque appareil, pas un thème — rien à copier.
- MISE : 07 renderActionsGrid (dans RENDUS) lit ps.stake / pos.stakeUsdt, synchronisés : la même partout (à voir sur les écrans).

## Étapes
- [ ] 09f3 : `ac2UpdateXIndTous` + volume sans hasard ; 19c RENDUS page 0 tous les 4 trames ; CSS `font-variant-emoji: text` sur #simToggleBtn.
- [ ] `banc-ecrans-miroir.js` (vm, témoins du code d'avant 379baa4), retouche `ecrans-miroir`, jeton 20261213b, banc-all LIVRABLE.
- [ ] Livraison main (squash), push, DOC_V raw + Pages, serveur + appareils, `aura_voir_ecran` (les deux écrans), ETAT / SUIVI / PASSATION.
