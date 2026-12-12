# REPRISE — go bilan jour (13/12/2026, Rams 00:46 « Go bilan jour »)
Branche `travail/bilan-jour`. Reprendre : `git checkout travail/bilan-jour`, lire cette note.

## Étapes
- [x] App lue (aura_etat 23:45 UTC : serveur 20261212e, 0 trou 24 h, AUTO, 3 modes en play, RE ARMÉ 222,05 €), Sentry : rien d'anormal.
- [x] Backup du serveur : `node rejeu/pont.js backup` → `rejeu/backups/pont/aura_guardian_full_20261213-005020.json`.
- [x] Bilan : `python3 -I rejeu/bilan_jour.py <backup>` — EV au jour : 0 trade du jour en 6,5 j ; 76 décisions ; verrou = espérance des 20 dernières clôtures de 15 min (plancher 0,42 sur 11 paires).
- [ ] Remède : 10e6 `_lastCloses` ne lit que les clôtures du pas du mode (18d `_tfKey`) ; 02 closePosition écrit `tf` sur la ligne (hors 15 min).
- [ ] Banc `banc-bilan-jour.js` (vm, témoins d'avant), retouche `bilan-jour`, jeton 20261213a, banc-all LIVRABLE, relecture séparée.
- [ ] Livraison main (squash), push, DOC_V raw + Pages, serveur + appareils, ETAT / SUIVI / PASSATION.
