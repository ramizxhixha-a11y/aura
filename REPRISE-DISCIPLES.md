# REPRISE — go disciples (Rams 11/12/2026 20:42 « Go disiples ») — branche `travail/disciples`

But : mettre dans le code la règle bots / disciples (`REGLE-BOTS-DISCIPLES.md`, `SUIVI-RAMS.md` S20). Reprise : `git checkout travail/disciples`, lire cette note.

## Constat avant d'écrire (*code*, main 01390ab)
- Aujourd'hui (03 `_dcConsensus`) TOUS les analystes votent en direct, pesés par leur bilan ; 3 bots seulement (Scalper, Arbitrage, DCA) ont une voix ; composite et marché aussi. Les 6 autres bots ne votent pas.
- Sièges (*app* 11/12 19:45 UTC, `S.botDisciples`) : 14 disciples assis sur 27 sièges, pépinière 7 (minimum gardé).
- T$ affichés = `a.fitness`, recalculée par UNE porte (03 `_fitCurrent`) ; aucun bot ne paie personne depuis le 16/09.

## Plan (un module neuf `js/12b-regle-disciples.js`, crochets courts ailleurs)
1. [ ] Décision : seuls les 9 bots votent. Vote d'un bot = avis de SES disciples pesés par la crédibilité qu'il leur donne (+ sa propre lecture s'il en a une) ; veto = pas prêt (|vote| < 0,03). Crochet : fin de 03 `_dcConsensus` ; sortie « Signal inversé » (10f) lue sur les bots.
2. [ ] Photo à l'ouverture (09c `_np._bd`) ; jugement au résultat final NET (02 closePosition, EV / RE, pas l'AA) : paie ≤ 50 / retrait ≤ 25 selon la taille du net (1 ATR de la paire = plein tarif), plafonds 1 500 / 1 800, série d'erreurs, échelon (3 de suite = 75 T$), préparation (6), remplacement (7) par la pépinière, l'héritier ne reprend que les résultats positifs.
3. [ ] T$ = `a.fitness` : pour un bot et un disciple ASSIS, 03 `_fitCurrent` ne recalcule plus (la valeur en place reste) ; seule la règle paie.
4. [ ] Remèdes : classement par bot (T$ gagnés sur la période), dernier remplacé en fin de période s'il n'a rien gagné, veto compté, « raison sans être suivi » noté dans la crédibilité.
5. [ ] Sauvegarde (09b1, 09b2 + manifeste), écrans (19c `CLES_S`), libellés page Agents (12).
6. [ ] `banc-disciples.js` (témoins), relecture par un agent séparé, `banc-all` LIVRABLE.
7. [ ] ETAT, SUIVI, PASSATION, REGLE ; jeton ; squash sur main ; DOC_V raw + Pages ; serveur + tablette + téléphone (`aura_etat`).

## Commandes
`node banc-disciples.js` · `node banc-all.js` (≈ 15 min ; clone à `--depth=400` au moins : les bancs témoins lisent d'anciens commits)
