# REPRISE — go télécommande (06/12/2026) · branche travail/telecommande
But (Rams 06/12) : tout gérer depuis la tablette et le téléphone ; le serveur reste le MOTEUR.
- [x] 1. Synchro AUTO de l'écran (19-cerveau, livré 20261206d)
- [x] 2. Réglages en ordres signés « regler » (19b, liste fermée : pas de temps EV/RE, paires EV/RE, part des gains, levier ; boutons EV dans 04) — 20261206e
- [ ] 3. Virements caisse ↔ trading (02 confirmTransfer, lit le DOM de sa fenêtre) et injection (02 confirmFiatInject) : refaire en fonctions à valeurs, puis ordres
- [ ] 4. Téléphone : appairage (geste de Rams : Outils › Pont direct, PAT d'aura-pont, « oui CODE »)
Bancs : banc-serveur.js (synchro), banc-ordres.js (regler), banc-jour.js J2 (pas de migration sur un écran).
