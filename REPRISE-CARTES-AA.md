# REPRISE — go cartes AA (13/12/2026, Rams 15:15) — branche travail/cartes-aa, base 797951e, jeton 20261213h
Ordre : « Mode AA sur les cartes indiquer hold pk … pk 40 traides par jours max ? Pk pas plus.? Top 3 agents pk pas laisser plus et … figer et indiquer 0.00 tout a droite ? Sur la courbe … pas assez fluides les mises a jours et le côté droit indiqué 20P … Vérifie et corrigés et synchroniser fluides »
- [x] *app* 14:10 UTC : AA bloquée par « Plafond journalier · 40 ouvertures (CALM, max 40) » (brainLog, chainLog 🧊) → HOLD partout
- [x] 10e4 _behavGateForOpen : décision des bots (12b _bdTient) = ouverture de bots → pas de plafond du jour ; 09c marque l'entrée open bot:'commun'
- [x] 07 _acBotsBar : barre « Bots » = tous les bots de ps._bd.bots de la paire, ▲/▼ à droite
- [x] 09f3 _ac2Spark + ac2SparkTous (19c trame 1) : prix en direct au bout, repeinte à chaque trame si un prix bouge ; « 20P » → « Prix · 20 bougies … » + variation
- [x] sonde : node rejeu/sonde_cartes_aa.js --root . --avant <clone à 797951e> → 28/28
- [x] retouche : python3 -I rejeu/retouche_enregistre.py 797951e cartes-aa <6 fichiers>
- [ ] relecture séparée (10b) · banc-all LIVRABLE · ETAT / SUIVI (S36) / PASSATION · squash sur main · push · DOC_V raw + Pages · aura_etat APPAREILS · aura_voir_ecran AA
