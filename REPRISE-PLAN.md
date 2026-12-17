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

## Résultats étape 1 (17/12 01:20 UTC, *test*)
- A PASSE (z 2,55 / 2,54, seuil 1,645 ; net +408 % jugement, contrôle +88 %, pire baisse 44 %) ; B ADOPTÉE (pire baisse 41 %, net 394 % ; contrôle 103 %) ;
  C V1 NON (Δ +0,6 %, z 0,11), V2 NON (Δ −50 %) — témoins : devin adopté, hasard 0 %. Fidélité BASE = moteur 07/12 (écart 2,8e-16), B égal = A.
- Relecture indépendante : agent lancé (rapport /home/claude/relecture/rapport.md).
## Étape 2 (en cours) — conception
- reel.js mode « tendance » : bascule à la 1re relève qui porte `tendance` (désarme : ré-armer = tout en USDC, Kq) ; suivreT (sorties d'abord, entrées
  t0 ≥ armeAt, une fois par (m, t0), mise = q × Kq ≤ (1 − Σq) × Kq ≤ solde) ; arrêt à −49 % de E.K.val ; bots : ouvrir refusé, fermer suivi.
- 19g : pret/reel acceptent « tendance » ; peutOuvrir refuse ; creer → _voix 'tendance' auto:false ; vendre : filet _voix ; finir : { voix }.
- 19e : pourLanceur + tendance { voulu, poids, joue } ; textes armer / désarmer.
- js/15 : univers = PLAN (4 paires), q = 1/σ28 normalisé (moteur B), décide si EV OU RE en play.
- js/18f-plan.js : migration unique — EV → 1j, EUR/USDT retirée de l'EV et du RE.
