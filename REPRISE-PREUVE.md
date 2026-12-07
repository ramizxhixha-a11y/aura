# REPRISE — go preuve (branche travail/preuve)

But (Rams, 07/12 19:32 « Go », sur « go preuve » proposé à 19:30) : savoir si la décision d'AURA gagne de l'argent APRÈS les frais
Bitvavo, au pas du JOUR, sur des années de vraies bougies — sans attendre 40 jours de trades virtuels.

Méthode (aucun code de l'app touché) :
- Les VRAIES voix de l'app (scouts + conseil, `rejeu/talent.js`, code extrait de js/ en vm) votent à chaque clôture de jour UTC, sur
  60 bougies du jour (comme l'EV au pas 1j : ps.candles = bougies du pas du mode), de 2023-01 à 2026-11 (archives data.binance.vision).
- Décision : la moyenne des votes (proxy de la décision commune, poids égaux — la vraie pèse par bilan appris : dit comme limite).
- Trades virtuels jugés par le VRAI juge du RE (03 `_thWalk`, perte max 2 × k, k = 18d `_tfScale('1j')`) au coût Bitvavo de la paire
  (10e6 `_coutRePct`), puis la VRAIE porte du RE (03 `_thEval`, 5 horizons × 5 niveaux, Student, créneaux). LONG+SHORT et LONG seul.
- Témoin (règle 10) : la même porte s'ouvre sur une décision qui connaît le futur ; reste fermée sur une décision au hasard.

## Étapes
- [x] 1. Données : `sh rejeu/talent_get.sh /home/claude/data-preuve 2023-01 2026-11` puis `python3 -I rejeu/talent_prep.py …`
- [x] 2. `rejeu/talent.js --jour 1` (votes à la clôture de chaque jour UTC, 60 bougies du jour)
- [x] 3. `rejeu/preuve_jour.js` : trades virtuels + porte du RE, par horizon, par année, LONG seul, témoins
- [ ] 4. Rapport à Rams (+ PASSATION / ETAT, commit sur main des outils seulement)

## Reprendre
`git checkout travail/preuve`, lire cette note ; données hors dépôt dans /home/claude/data-preuve (à retélécharger si la machine est neuve).
