# REPRISE — go mémoire (05/12/2026, branche travail/memoire)

Mission : la mémoire des analystes s'apprend (combien de souvenirs rapportent) au lieu du 20 posé à la main ; elle pèse ce qu'elle a prouvé.
Départ : main `ecf56f6` (token 20261205d), banc-all LIVRABLE (brut). Backup du jour : rejeu/backups/pont/aura_guardian_full_20261205-234635.json (pont, cycle 2239877).

## Étapes
- [x] 1. Démarrage : pont etat (serveur, AA/EV en play, RE pause), Sentry (rien d'anormal), banc-all brut LIVRABLE
- [x] 2. Lecture : 03 enrichMemory (cap 30) / learnFromOutcome (cap 20) / recallMemory ; 10f l.133-148 (poussée 0,08 / −0,05×|v| : biais vendeur) ; 09b1 (memory -20, agentMemories -30) ; 09b2 (chargement, purge : texte gardé pour les 5 plus VIEUX)
- [x] 3. Module js/03m-memoire-apprise.js + câblage 03 / 10f / 09b1 / 09b2 / overlay
- [x] 4. banc-memoire-apprise.js (vm) + mutations + sonde sur backup
- [x] 5. retours (banc-fixtures/memoire-retours.json, sans-memoire.js) pour les bancs qui épinglent le texte
- [ ] 6. ETAT, PASSATION, token, banc-all LIVRABLE, squash sur main, push, DOC_V raw + Pages

## Conception
- Prédictions faites À LA DÉCISION (10f), posées sur ps._voteSnap.mem, notées au jugement de la photo (03 _dcForwardJudge → learnFromOutcome) : pas de fuite du futur.
- Longueurs essayées : 1, 2, 4 … 128 et FIT_KEEP (240) ; retenue = meilleure (justes − fausses)/(n+2) sur _fitWindow() ; égalité : on garde l'actuelle, sinon la plus courte.
- Poids = avance des prédictions RÉELLEMENT faites avec la longueur retenue (hors échantillon), signée ; 0 au départ.
- Garde : jamais effacé quand la longueur baisse ; grandit jusqu'à 2 × retenue ; au plus FIT_KEEP.
- RE : inchangé (20 derniers, ancienne formule) — règle « rien ne change dans la décision du RE sans porte ».

## Fait (06/12) : banc 10/10, mutations 18/18, rejeu vraie page OK (harness --role serveur), ETAT + PASSATION écrits. Reste : 6 (banc-all, squash, push, DOC_V).
