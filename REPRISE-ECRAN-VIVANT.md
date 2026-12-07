# REPRISE — go écran vivant (07/12/2026 01:27, Rams : « Go écran vivant »)
But : Claude voit EN DIRECT le téléphone et la tablette (écrans du serveur) : fiche par minute (version, lien, erreurs, Guardian de l'écran, ce qui est affiché), capture sur demande, mesures d'affichage sur le vrai appareil.
Branche `travail/ecran-vivant`, base main 48dc55f.
Plan : écran js/19d-ecran-vivant.js → lien direct (message « fiche » / « capture ») → serveur/lien.js → lanceur écrit aura-pont ecrans/<appareil>.json (+ -capture.json) ; demande : ecrans/voir-<id>.json (connecteur / rejeu/pont.js voir) relevée par le lanceur → « veux » à l'écran.
- [x] lien.js + 19c : messages fiche / capture / veux
- [x] 19d : fiche, mesures, capture (html2canvas lazy, js/vendor) — rejeu/sonde_ecran_vivant.js : 0 défaut (Chromium)
- [x] lanceur : relève ecrans/, écrit fiches et captures
- [x] connecteur 1.3.0 : aura_ecrans, aura_voir_ecran (image) ; rejeu/pont.js ecrans / voir
- [x] bancs : banc-ecran-vivant.js (8), banc-lien +1 (6), banc-connecteur C18 C19 (19) ; pins banc-lien 197, banc-ordres 568, banc-pont-direct P39, C1, C14
- [x] mutations : rejeu/mutations_ecran_vivant.js 19/19 ; mutations_connecteur 25/25 (copie complétée : guardian-core + lanceur, témoin non muté)
- [x] retouche enregistrée : banc-fixtures/retouches/ecran-vivant.json (base 48dc55f)
- [ ] ETAT, PASSATION (token 20261207c), banc-all LIVRABLE, squash main, aura8-connecteur, vérif serveur (node rejeu/pont.js ecrans / voir)
