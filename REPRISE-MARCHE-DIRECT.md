# REPRISE — go marché direct (S59, 19/12/2026)
Ordre : Rams 10:56 (captures Mes paires / Marché / Bougies temps réel), maquette « AURA · Marché — l'intervalle en direct » (https://claude.ai/artifact/5s586EUysVZntoQWfDqEH9) validée « Go » 11:33.
- [x] 07 l. 3783 : la ligne de « Mes paires » ouvre Marché sur sa paire
- [x] HTML : l'intervalle en direct à la place de l'ancien graphe ; js/18g (paire, intervalle, BOTS, hauteur) ; css/30 § 7
- [x] 02 : écran = dessin seul (pas de ps.price, pas de contrôle du levier) ; _rcOuvert ; hauteur ; rendu 250 ms ; « ● EN DIRECT » ; drawMobileChart → _mdSync
- [x] banc-marche-direct.js 6/6 ; rejeu/sonde_marche_direct.js (vraie page, backup 19/12 00:28 UTC, 3 tailles) : tout conforme
- [ ] banc-all LIVRABLE (git fetch --depth=1000 d'abord) ; ETAT, SUIVI, PASSATION ; squash sur main ; push ; DOC_V ; aura_voir_ecran Marché sur le GSM / la tablette
