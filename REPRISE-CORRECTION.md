# REPRISE — go correction (06/12/2026, Rams 23:12 : « correction totale de aura fonctionnement fonction affichages tablette et GSM, améliorer le connecteur en intégrant Guardian qui doit pouvoir faire son travail et même corriger »)

Branche `travail/correction`. Jeton visé : `20261206m`. Base : main `ed77dae`.

## Constats (06/12 22:12–22:25 UTC)
- *app* serveur : 20261206l, 0 trou en 24 h, EV 2 307 $, RE en pause. Guardian du serveur (`pont.js guardian`) : 1 critique = « (promise) Wake Lock permission request denied » (13-veille, page du serveur, 10 min après le lancement) ; « Sauvegarde : navigateur / download blob » faux sur le serveur.
- *app* aura-pont : 6 demandes « backup » restées (écrans) → le connecteur EN LIGNE (1.0) refuse aura_diag (« 6 demandes attendent ») ; 1.1.0 (corrige) pas déployé (Vercel : limite du jour). Ménage du serveur : marche (40 / h).
- *test* `rejeu/sonde_ecrans.js` (backup du jour, 360 / 412 / 800 / 1280 px) : 0 erreur de page ; Outils : barres « Export pour Claude » + « Pont direct … colle le PAT » en tête de CHAQUE onglet ; 500+ textes < 10 px dans Outils ; `#marketMoodBar` dépasse de 2–20 px ; écran : toast « Connexion perdue — trading en pause » faux (le serveur trade).

## Étapes
- [x] 13 : pas de veille sur le serveur, refus du wake lock attrapé
- [x] guardian-core : Guardian RÉPARE (Core.reparer / reparerAuto, liste fermée), sonde Prix réels, sauvegarde dite pour le serveur ; guardian-embed : réparation seule sur le serveur
- [x] 17b « reparer », 17 état « guardian », rejeu/pont.js reparer
- [x] connecteur 1.2.0 (aura_reparer, Guardian dans aura_etat) ; banc-connecteur 17/17
- [x] banc-guardian-repare.js 11/11 ; banc-pont-direct 42/42
- [ ] écrans : toast réseau sur un écran, barres d'Outils rangées, lisibilité ≥ 10 px dans Outils, marketMoodBar
- [ ] sonde_ecrans après, jeton 20261206m, banc-all, ETAT, PASSATION, main, aura8-connecteur, vérif serveur

## Commandes
- `node rejeu/sonde_ecrans.js --root . --backup rejeu/backups/pont/aura_guardian_full_20261206-231559.json --out /home/claude/runs/ecrans-apres`
- `node banc-guardian-repare.js` · `node banc-connecteur.js` · `node rejeu/pont.js guardian` · `node rejeu/pont.js reparer auto`
