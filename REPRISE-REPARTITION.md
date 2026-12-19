# REPRISE — go répartition par mode (19/12/2026)
Ordre de Rams (19/12 01:20) : « Répartitions si je fais exemple 5 % en AA c'est pareil en même temps sur les autres modes je ne veux pas ça je veux pouvoir le faire pourcentages indépendamment sur chaque mode ».
- [x] 02 : `profitSplitCaissePct` dans `_WALLET_ACCESSOR_FIELDS` + `_splitParMode` (migration : part commune → 3 portefeuilles)
- [x] 09b2 applySnap, 04 restaurer : migration ; 19b : la copie pose la part relue par le serveur dans le mode de l'ordre ; 09m repli 30
- [x] banc-repartition-mode.js 6/6 (témoin : code d'avant 0/6) ; rejeu/sonde_repartition.js sur le backup du 19/12 00:28 UTC : tout conforme (témoin fc1eab9 : 6 écarts)
- [x] jeton 20261219a ; retouche enregistrée (repartition-mode)
- [ ] banc-all LIVRABLE (git fetch --depth=1000 avant : les bancs lisent l'historique)
- [ ] ETAT, SUIVI (S57), PASSATION ; squash sur main ; push ; DOC_V raw + Pages ; aura_lire walletStore.*.profitSplitCaissePct ; aura_voir_ecran
