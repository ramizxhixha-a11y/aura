# REPRISE — go télécommande (branche travail/telecommande-3 ; l'ancienne travail/telecommande est déjà sur main)

But (Rams, 06/12) : « je dois pouvoir gérer de ma tablette et téléphone tout ce que je veux » — le serveur reste le moteur,
la tablette et le téléphone sont la télécommande et l'écran.

## Étapes
- [x] 1. Synchro auto de l'écran (20261206d, sur main).
- [x] 2. Réglages en ordres signés (20261206e, sur main).
- [x] 3. Argent : transfert caisse ↔ trading (02 confirmTransfer) et injection fiat (02 confirmFiatInject) en ordres signés
      — 19b : commandes `transferer` et `injecter` (liste fermée) ; 02 : paramètres (sens, montant, ordre) pour le serveur,
        garde écran → ordre ; le levier vu à la confirmation (index, dette) est revérifié par le serveur (règle 9).
      — bancs : banc-ordres.js (exécution serveur, refus, écran → ordre, témoin) ; retouche 02 / 19b enregistrée.
      — jeton 20261206f, ETAT, PASSATION, banc-all LIVRABLE, squash sur main, DOC_V raw / Pages, version lue sur le serveur.
- [ ] 4. Téléphone : appairage (geste de Rams : Outils › Pont direct, PAT, « oui CODE » → clé épinglée dans serveur/cerveau.json).

## Reprendre
`git checkout travail/telecommande-3` puis lire cette note.
