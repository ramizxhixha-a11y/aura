# REPRISE — go recherche 1 h / 4 h (Rams 17/12/2026 00:02 « Fo recherche 1h et 4h »)

But : les décisions des bots gagnent-elles au coût Bitvavo aux pas de 1 h et de 4 h, sur des années ? La chaîne (12e) prouverait-elle quelque chose à ces pas ?
Aucun code de l'app touché. Règle écrite AVANT le calcul : tête de `rejeu/preuve_pas.js` (Q1 décision, Q2 voix seules, Q3 chaîne).

## Étapes
- [x] Branche `travail/recherche-1h-4h`, données : `sh rejeu/talent_get.sh /home/claude/donnees/brut 2023-01 2026-11` ; `python3 -I rejeu/talent_prep.py brut prep` ; `python3 -I rejeu/talent_aligne.py prep` (début commun PEPE 05/05/2023, fin 30/11/2026 23:45)
- [x] `rejeu/talent.js --pas 1h|4h` (nouvelle option, comme --jour) ; `rejeu/preuve_pas.js` (nouveau) ; règle poussée avant le calcul
- [ ] Votes : `node rejeu/talent.js --data prep --out votes/v4h --pas 4h` et `--pas 1h` (≈ 1,5 et 6 min)
- [ ] `node rejeu/preuve_pas.js --data prep --votes votes/v4h --out r4h.json --chaine 1` ; idem 1 h ; puis `--voix 1`
- [ ] Témoin de fidélité : `preuve_pas.js` sur des votes `--jour 1` = les chiffres de go preuve (07/12)
- [ ] Relecture séparée (agent) d'un échantillon de trades virtuels
- [ ] Livraison : PASSATION (≤ 15 lignes), ETAT, SUIVI (S46), banc-all LIVRABLE, un commit sur main, rapport dans le projet
