# REPRISE — go serveur (05/12/2026)

Mission (Rams, 05/12 17:32 « Go serveur ») : AURA tourne 24 h/24 sur un serveur loué (Hetzner, UE), la tablette devient l'écran ;
une alarme de vie extérieure prévient Rams quand AURA se tait. Cause : l'app muette du 22/11 10:57 au 05/12 (tablette éteinte, dit Rams).

Reprendre : `git checkout travail/serveur`, lire cette note, continuer à la première case vide.

## Étapes
- [x] Démarrage : ETAT lu (inchangé depuis 20261121d), pont lu (etat.json vieux de 318 h), Sentry 0 issue / 14 j, banc-all LIVRABLE (20261121d)
- [x] Lire le code : 17b (PAT du pont), import d'un backup (09b2 _writeChosenState), boot, natif, harness.js
- [x] serveur/ : aura-serveur.js (amorce SHA-256 + _writeChosenState, surveillance, battement Sentry, suit le code, backup du jour), installer.sh, cloud-init.yaml (modèle), aura-serveur.service, cerveau.json (« tablette » tant que le serveur n'est pas vérifié)
- [x] Un seul cerveau : js/19-cerveau.js + gardes 01 / 08 / 17b (cycle, activer, _pont.ecran) / guardian-embed / 00s / 17 (etat.json dit le rôle)
- [x] Alarme de vie Sentry : DSN « serveur AURA8 » (clé 84d9d6cc…), moniteur `aura8-serveur` (5 min, marge 5, 3 manqués), alerte 1577584 → mail
- [x] banc-serveur.js 15/15 (3 mutations tuées) ; banc-pont-direct 42/42 (P35 : + window._auraCerveau) ; ancres 157/157
- [x] banc-all LIVRABLE au token 20261205a ; LIVRÉ sur main e3254d0 (raw et Pages vérifiés, serveur/cerveau.json = « tablette »)
- [ ] Serveur Hetzner créé (jeton API de Rams, PAT aura-pont dédié), premier etat.json du serveur lu par pont.js
- [x] Livraison du code : ETAT, PASSATION, un commit sur main (e3254d0), push, DOC_V raw + Pages

## Gestes attendus de Rams
1. Compte Hetzner Cloud + moyen de paiement.
2. Projet « AURA » → jeton API lecture/écriture, collé dans le chat (à supprimer après création).
3. PAT GitHub fine-grained aura-pont seul, Contents lecture/écriture, dédié au serveur, collé dans le chat.
Aucun jeton n'est jamais écrit dans le dépôt, en mémoire ni dans cette note.

## Notes
- Essai Chromium réel (05/12, backup pont 21/11 09:50:47, sha d5248ea4…) : amorce 7 s, cycle 2174161 relu, AUTO, 3 modes en play, 31 agents, moteur qui bat, rôle serveur ; tablette avis « serveur » : écran, moteur arrêté, drapeaux intacts, startSim refusé ; avis « tablette » : moteur repart.
- Essai local : `AURA_ESSAI=1 AURA_CODE=. AURA_ETAT=/tmp/srv-essai AURA_PORT=8811 AURA_AMORCE_LOCAL=<backup.json> AURA_AMORCE_SHA256=<sha> PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers NODE_PATH=/opt/npm-tools/node_modules node serveur/aura-serveur.js`
- Backups : miroir du pont `rejeu/out/pont/miroir.git` (`git --git-dir=… show refs/pont/main:backups/<f>`), jamais dans le dépôt.
- RESTE : (1) Rams rallume la tablette et relance AURA (charge 20261205a, avis « tablette ») ; (2) `node rejeu/pont.js backup` → backup frais (format buildSnapshot ; PAS un backup Guardian du Drive, n° 111) ; sha256 du .gz ; (3) commit sur main : serveur/cerveau.json → « serveur » (la bascule) ; (4) `HCLOUD_TOKEN=… AURA_PONT_PAT=… AURA_SENTRY_DSN=<DSN serveur> AURA_AMORCE=backups/<f>.json.gz AURA_AMORCE_SHA256=… node serveur/creer.js creer` ; (5) Sentry (environnement serveur : « installation … », « amorce faite », « démarré ») puis `pont.js etat` (cerveau.role = serveur) et le moniteur ; (6) Rams supprime le jeton Hetzner.
- Secours si la tablette ne se rallume pas : amorce = backup pont 21/11 09:50:47 (`backups/aura_guardian_full_20261121-095047.json.gz`, cycle 2174161 ; perd ~25 h, 10 trades EV).
