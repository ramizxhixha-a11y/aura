# REPRISE — go jour (06/12/2026) · branche travail/jour
But : les bots de l'EV décident sur la bougie du JOUR et tiennent plusieurs jours ; RE inchangé (15 min, seuil appris).
Mesure (source des chiffres) : `python3 -I rejeu/mesure_jour.py /tmp/jour-data 365` (data-api.binance.vision joignable depuis la session) —
ATR médian 1 j / 15 min = 11,99 (loi √ 9,80, +22 %), 1 h 2,10, 4 h 4,37 ; cv(20) 1 j / 15 min = 12,05 ; coût 0,275 % = 74 % d'une bougie 15 min, 6 % d'un jour.
Plan :
- [ ] js/18d-jour.js : TF_ECHELLE mesurée, _tfScale/_modeTf/_modeTfScale, migration unique EV 15m → 1j (marque paperRealConfig.jour)
- [ ] 10f : sorties à l'échelle du pas (TP/SL ouverture, cycle, trade virtuel, porte frais, perte max, stop coupure, repli)
- [ ] 10g : mouvement max × k ; bougie close du jour confirmée par Binance (REST) avant de décider ; projection à jour
- [ ] 10d : fermeture préventive × k ; 10e6 : gain visé × k
- [ ] 10i + 10c : règles apprises (horizon, gain, stop) apprises et appliquées par pas de temps, grilles à l'échelle
- [ ] HTML : script 18d + jeton 20261206c ; banc-jour.js ; mutations ; retouche_enregistre ; banc-all ; relecture agent ; ETAT ; PASSATION ; main ; serveur
