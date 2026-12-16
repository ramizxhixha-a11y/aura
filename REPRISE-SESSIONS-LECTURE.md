# REPRISE — go sessions lecture (S38 étape 5, S45 étape 2) — 16/12/2026

Rams (16/12 17:32, S45) : « Des ordres encore ouverts. C'est possible de les gérer un par un, étape par étape. »
Étape 2 = S38 étape 5 (« Bot Sessions … Asie / Europe / US … chevauchements, pics > 2 % »). Avant de coder, incohérence dite (S22) :
la porte du 21/11 (`rejeu/porte_sessions.py`, PASSATION « GO SESSIONS ») — jouer le SENS à l'ouverture des séances PERD après frais
(meilleure New York : −0,177 % net par trade, négative chaque année) ; l'AGITATION est réelle (1re heure / heure moyenne 2018-24 :
Tokyo ×1,25, Londres ×1,01, New York ×1,35).
**Choix de Rams (16/12, question posée)** : « Lecture pour les bots » — les 10 bots LISENT la séance (agitation → mise, stop, tenue) ;
PAS de 11e votant, rien de directionnel dans le vote.

Branche : `travail/sessions-lecture` (worktree `/home/claude/aura-sessions`), base beea0d5 (20261216a).

## Plan (classe : argent — mise / stop des bots ; changement de la décision → relecture séparée, CLAUDE.md 10b)
- [x] 1. (FAIT : rejeu/mesure_seances.py, règles 7282884, résultat rejeu/mesure_seances.json ; données /home/claude/donnees-seances) Mesure sourcée par heure UTC et par paire (pas une règle neuve : rapport d'étendue vraie 1re heure / heure moyenne, comme la porte
      du 21/11) — reprendre `rejeu/porte_sessions.py` / `rejeu/sessions_get.sh` (archives Binance 5 min) ; écrire la table dans le code avec
      sa source ; heures d'été par zoneinfo (Tokyo 09:00 JST, Londres 08:00, New York 09:30 locales).
- [x] 2. (FAIT) Module `js/12f-seances.js` (après 12e) : `window._seance(pair, t)` → { nom, minutes depuis l'ouverture, agitation mesurée } ;
      ajouté aux lectures que les bots LISENT (pas `_bdLectures` : celles-ci votent un sens — ici aucune direction).
- [x] 3. (FAIT : 10f volCV × agitation, mise ÷ agitation > 1, volFilter / cycle sur le bruit brut ; tenue NON FAITE, dit) Leviers, chacun réversible (`S.bdSeances.on = 0`) et lu au pas du mode (une bougie de 4 h ou d'un jour contient déjà la séance :
      agitation ramenée à 1 au-delà de 1 h, à vérifier) :
      mise (02 `estimateStakes`, Smart Sizer : risque en $ constant → mise ÷ agitation), stop / perte max (10f `slPctE`, `_thCapD`, × agitation,
      dans les bornes × k de 18d), tenue (10i horizons appris : jalons ?). RE : la chaîne (12e) rejoue au coût Bitvavo avec la perte max d'entrée
      — garder la même perte max à l'entrée et au rejeu (sinon la preuve ne vaut plus pour le réel).
- [x] 4. (relecture séparée : B1 week-end vendredi+samedi → corrigé, mesure refaite ; B2 mise annulée par les plafonds → appliquée après (EV) et par l'exécuteur (RE, reel.js) ; C3 perte max de la bougie en cours (12e) ; banc-seances 8/8, re-bots 116/116, chaîne 11/11, mutations 28/28 ; RESTE : 2e relecture des correctifs) Banc `banc-seances.js` + témoins (sans 12f = comportement d'avant au bit près) ; mutations ; relecture séparée.
- [ ] 5. ETAT, SUIVI (S38 étape 5, S45), PASSATION ; retouche_enregistre ; banc-all LIVRABLE ; un commit main ; DOC_V raw + Pages ; *app*.

Reprendre : « reprends go sessions lecture » → `git checkout travail/sessions-lecture`, lire cette note.
