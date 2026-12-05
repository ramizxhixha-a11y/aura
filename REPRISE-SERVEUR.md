# REPRISE — go serveur (05/12/2026)

Mission (Rams, 05/12 17:32 « Go serveur ») : AURA tourne 24 h/24 sur un serveur loué (Hetzner, UE), la tablette devient l'écran ;
une alarme de vie extérieure prévient Rams quand AURA se tait. Cause : l'app muette du 22/11 10:57 au 05/12 (tablette éteinte, dit Rams).

Reprendre : `git checkout travail/serveur`, lire cette note, continuer à la première case vide.

## Étapes
- [x] Démarrage : ETAT lu (inchangé depuis 20261121d), pont lu (etat.json vieux de 318 h), Sentry 0 issue / 14 j, banc-all LIVRABLE (20261121d)
- [ ] Lire le code : 17b (PAT du pont), import d'un backup, boot, natif, harness.js
- [ ] serveur/ : lanceur 24/7 (Chromium sans écran, profil persistant, PAT injecté, redémarrage, nouvelle version), cloud-init, systemd
- [ ] Un seul cerveau : etat.json dit le rôle ; tablette qui voit le serveur frais = écran (ne trade plus, n'écrit plus le pont)
- [ ] Alarme de vie Sentry (moniteur à battement)
- [ ] Banc serveur + banc-all LIVRABLE
- [ ] Serveur Hetzner créé (jeton API de Rams, PAT aura-pont dédié), premier etat.json du serveur lu par pont.js
- [ ] Livraison : ETAT, PASSATION, un commit sur main, push, DOC_V

## Gestes attendus de Rams
1. Compte Hetzner Cloud + moyen de paiement.
2. Projet « AURA » → jeton API lecture/écriture, collé dans le chat (à supprimer après création).
3. PAT GitHub fine-grained aura-pont seul, Contents lecture/écriture, dédié au serveur, collé dans le chat.
Aucun jeton n'est jamais écrit dans le dépôt, en mémoire ni dans cette note.

## Notes
