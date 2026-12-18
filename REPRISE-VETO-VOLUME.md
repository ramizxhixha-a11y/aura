# REPRISE — go n° 151 (veto volume sur bougies closes) — Rams 18/12 19:10 « Go agent » → choix « Mission proposée n° 151 »

Branche `travail/veto-volume`. Reprendre : `git checkout travail/veto-volume`, lire cette note.

- [x] 1. (FAIT : règle faf22f7 avant calcul ; 429 décisions, avant 37 veto → closes 1 ; 14/12 : 10/11 → 0/11) Mesure *app* : bougies du jour de l'EV (serveur, 11 paires) → veto à 00:01 avec la bougie qui se forme vs bougies closes seules (`rejeu/veto_volume.py`, données dans `/home/claude/donnees-veto`).
- [x] 2. (FAIT, lignes 328-329 et 332, même nombre de lignes) Remède 09c:332 : le veto volume lit `_ptClosedSeries` (06, règle des figures : la bougie qui se forme est écartée) — même nombre de lignes.
- [x] 3. (FAIT : banc-veto-volume 6/6, mutations 6/6, retouche veto-volume, jeton 20261218b) Banc `banc-veto-volume.js` (témoin : le code d'avant veto à 00:01 ; identité hors bougie qui se forme), mutations, retouche `veto-volume`.
- [x] 4. (FAIT : LIVRABLE, 0 bloquant ; V6 dépinglé, V7 06:00, 7e mutation ; registre 160, 161) Relecture séparée (10b).
- [~] 5. (ETAT, SUIVI S50, PASSATION écrits ; RESTE banc-all, squash, vérif) ETAT, SUIVI (S50), PASSATION ; banc-all LIVRABLE ; squash main ; DOC_V raw + Pages ; serveur en nouvelle version (aura_etat).
