# REPRISE — go plan (Rams 17/12/2026 02:11 « Ok go plan ») · branche `travail/plan`

Plan proposé le 17/12 (conversation « Recherche 1h et 4h ») : l'argent réel suit la tendance 28 j LONG ou rien sur BTC, ETH, SOL, XRP ;
les bots deviennent disciples du Bot Tendance (payés seulement s'ils améliorent) ; mise ajustée au risque de chaque paire.
« go plan » = étape 1 : rejouer la tendance sur les 4 paires, points 3 (disciples) et 4 (mise au risque) testés dans le même rejeu.
Étape 2 (si l'étape 1 passe) : le Bot Tendance prend le RE sur les 4 paires, EUR/USDT retirée, les autres bots en EV au pas du jour.

## Étapes
- [ ] 1a. Règle écrite et poussée AVANT le calcul : tête de `rejeu/plan_tendance.py`
- [ ] 1b. Données : `sh rejeu/portage_get.sh /home/claude/donnees/portage 2018-08 2026-11` ; `sh rejeu/talent_get.sh /home/claude/donnees/talent 2023-01 2026-11`,
      `python3 rejeu/talent_prep.py /home/claude/donnees/talent /home/claude/donnees/prep`, `python3 -I rejeu/talent_aligne.py /home/claude/donnees/prep`,
      `node rejeu/talent.js --data /home/claude/donnees/prep --out /home/claude/donnees/votes/vj --jour 1`
- [ ] 1c. Calcul : `python3 -I rejeu/plan_tendance.py /home/claude/donnees/portage --votes /home/claude/donnees/votes/vj --prep /home/claude/donnees/prep`
- [ ] 1d. Relecture indépendante (agent séparé, code réécrit depuis l'en-tête seul)
- [ ] 1e. ETAT, SUIVI (S47), PASSATION, banc-all LIVRABLE, squash sur main
- [ ] 2. Selon le verdict
