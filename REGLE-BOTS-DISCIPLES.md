# RÈGLE BOTS / DISCIPLES — édictée par Rams le 11/12/2026 (20:19) — PAS ENCORE DANS LE CODE (mission « go disciples », `SUIVI-RAMS.md` S20)

## Ses mots (tels quels)
« Chaqu'un des bot a ses agents disciples spécialiser pour son domaine spécifique dedier. Seulement les bots votents pour une decisions final commune à prendre. C'est le bot qui décide de la décision final du résultat du vote qui lui concerne. En analysant les votes de ses disciples, il décides de lui meme avant de voter la crédibilité de l'analyses fournis pzs ses diciples avant vote.
Chaque bots donne des ts a son disciple qui trouve la reponse juste apres resultats final. Et si les votes commune des bots ont voter aussi dans sa directions de decisions de vote. Si le ou les diciples avait raisons fin de mission accomplie résultat positifs alors le bots recompenses son ou ses diciples qui a trouver juste 50 ts max par résultat positif acvimulables maximum 1500 ts, si le disciples c'est tromper au résultat final il lui retire 25 max. Jusqu'à 3 fois de suites n'as pas trouver il decenf d'un échelon. Un échelon est égal 75 Ts. si il perds encore 1 échelon a la suite alors le bot commances a réfléchir a une décisions a prendre bientôt pour son disciples et commance a preparer la pépinière pour un future remplacement. La prochaine erreur il mut un autres seulement e lui prenant les resultat positives.
Si un ficiples Agent n'ets pas prêt il peut répondre veto.
Si le bot avais la réponse juste finzl il reçois 50 ts Jusqu'à cumulable max 1800. Ou il en perd 25 si il avait faux. »

## Lecture de Claude (à corriger par Rams si elle trahit ses mots)
1. **Qui vote** : seuls les BOTS votent la décision commune (ouvrir / fermer). Les disciples ne votent pas la décision : chacun conseille SON bot, dans sa spécialité.
2. **Le bot juge ses disciples avant de voter** : il pèse la crédibilité de chaque analyse reçue, puis décide SEUL de son propre vote.
3. **Veto** : un disciple qui n'est pas prêt répond « veto » (il s'abstient) : ni récompense, ni retrait.
4. **Paie du disciple, par son bot, au résultat final** : juste → jusqu'à +50 T$ (plafond du disciple : 1 500 T$) ; faux → jusqu'à −25 T$.
5. **Échelon = 75 T$** : 3 erreurs de suite (3 × 25) = un échelon perdu. Un 2e échelon perdu à la suite (6 erreurs de suite) : le bot prépare un remplaçant dans la pépinière. L'erreur suivante (la 7e) : le disciple est remplacé ; le remplaçant n'hérite QUE de ses résultats positifs.
6. **Paie du bot** : juste au résultat final → +50 T$ (plafond du bot : 1 800 T$) ; faux → −25 T$.
7. Les chiffres (50, 25, 75, 1 500, 1 800, 3 erreurs) sont ceux de Rams : source de la règle `CLAUDE.md` 10 (« un chiffre posé à la main a une source »).

## Points que la lecture tranche, dits à Rams le 11/12
- « Résultat positif » = le NET du trade après frais (un trade dans le bon sens mais perdant après frais = faux) : c'est sa règle « perdre peu, gagner gros » (06/10) et le but du projet (rentable).
- « Si les votes communs des bots ont voté aussi dans sa direction » : un disciple n'est payé ou repris que sur une décision réellement prise et close ; un avis jamais suivi n'a pas de résultat final.

## Ce que l'app fait aujourd'hui (*code* `js/12-bots-disciples.js`, en-tête du 15/08 et du 16/09)
3 sièges de disciples par bot, pépinière ≥ 7, succession quand l'Évolueur recycle un disciple (l'héritier reprend TOUT le savoir) ; plus aucun versement de T$ du bot à ses disciples depuis le 16/09 (redistribution retirée) ; la richesse d'un siège suit une formule (350 + 1 000 × espérance nette, 16/09). Qui vote exactement au consensus (10f) : à relire au début de « go disciples », avant d'écrire une ligne.
