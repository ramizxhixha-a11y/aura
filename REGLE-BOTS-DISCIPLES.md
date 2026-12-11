# RÈGLE BOTS / DISCIPLES — édictée par Rams le 11/12/2026 (20:19) — PAS ENCORE DANS LE CODE (mission « go disciples », `SUIVI-RAMS.md` S20)

## Ses mots (tels quels)
« Chaqu'un des bot a ses agents disciples spécialiser pour son domaine spécifique dedier. Seulement les bots votents pour une decisions final commune à prendre. C'est le bot qui décide de la décision final du résultat du vote qui lui concerne. En analysant les votes de ses disciples, il décides de lui meme avant de voter la crédibilité de l'analyses fournis pzs ses diciples avant vote.
Chaque bots donne des ts a son disciple qui trouve la reponse juste apres resultats final. Et si les votes commune des bots ont voter aussi dans sa directions de decisions de vote. Si le ou les diciples avait raisons fin de mission accomplie résultat positifs alors le bots recompenses son ou ses diciples qui a trouver juste 50 ts max par résultat positif acvimulables maximum 1500 ts, si le disciples c'est tromper au résultat final il lui retire 25 max. Jusqu'à 3 fois de suites n'as pas trouver il decenf d'un échelon. Un échelon est égal 75 Ts. si il perds encore 1 échelon a la suite alors le bot commances a réfléchir a une décisions a prendre bientôt pour son disciples et commance a preparer la pépinière pour un future remplacement. La prochaine erreur il mut un autres seulement e lui prenant les resultat positives.
Si un ficiples Agent n'ets pas prêt il peut répondre veto.
Si le bot avais la réponse juste finzl il reçois 50 ts Jusqu'à cumulable max 1800. Ou il en perd 25 si il avait faux. »

Correction de Rams (11/12 20:31) : « Point 4 il paye seulement le ou les diciples avec résultat positif dans le sens du vote pas le veto et celui qui avait faux. Un point de compétitivité doit être prévu entre diciples su meme bot et aussi une competitivite entre bots aussi. »

## Lecture de Claude (à corriger par Rams si elle trahit ses mots)
1. **Qui vote** : seuls les BOTS votent la décision commune (ouvrir / fermer). Les disciples ne votent pas la décision : chacun conseille SON bot, dans sa spécialité.
2. **Le bot juge ses disciples avant de voter** : il pèse la crédibilité de chaque analyse reçue, puis décide SEUL de son propre vote.
3. **Veto** : un disciple qui n'est pas prêt répond « veto » (il s'abstient) : ni récompense, ni retrait.
4. **Paie du disciple, par son bot, au résultat final** (corrigé par Rams à 20:31) : le bot paie SEULEMENT le ou les disciples dont l'avis allait dans le sens du vote ET dont le résultat est positif — jusqu'à +50 T$ (plafond du disciple : 1 500 T$). Le veto n'est pas payé. Celui qui avait faux n'est pas payé et perd jusqu'à 25 T$. Le disciple qui avait raison mais que son bot n'a pas suivi ne reçoit RIEN — ni paie ni retrait (Rams, 11/12 20:34 : « si il avait raison et que le bot ne l'a pas considéré, juste ne reçoit rien »).
5. **Échelon = 75 T$** : 3 erreurs de suite (3 × 25) = un échelon perdu. Un 2e échelon perdu à la suite (6 erreurs de suite) : le bot prépare un remplaçant dans la pépinière. L'erreur suivante (la 7e) : le disciple est remplacé ; le remplaçant n'hérite QUE de ses résultats positifs.
6. **Paie du bot** : juste au résultat final → +50 T$ (plafond du bot : 1 800 T$) ; faux → −25 T$.
8. **Compétition** (demandée par Rams à 20:31 ; la forme est une PROPOSITION de Claude, pas ses mots) :
   - entre les disciples d'un même bot : classement sur les T$ gagnés auprès de CE bot (justes − faux). Le 1er : son avis pèse le plus quand le bot juge avant de voter. Le dernier : premier sur la liste de remplacement.
   - entre les bots : classement sur leurs T$ (justes − faux, au net après frais). Le 1er : son vote pèse le plus dans la décision commune, et il choisit le premier dans la pépinière (ce choix par rang existe déjà, *code* `js/12-bots-disciples.js:200`).
7. Les chiffres (50, 25, 75, 1 500, 1 800, 3 erreurs) sont ceux de Rams : source de la règle `CLAUDE.md` 10 (« un chiffre posé à la main a une source »).

## Points que la lecture tranche, dits à Rams le 11/12
- « Résultat positif » = le NET du trade après frais (un trade dans le bon sens mais perdant après frais = faux) : c'est sa règle « perdre peu, gagner gros » (06/10) et le but du projet (rentable).
- « Si les votes communs des bots ont voté aussi dans sa direction » : un disciple n'est payé ou repris que sur une décision réellement prise et close ; un avis jamais suivi n'a pas de résultat final.

## Les 4 remèdes — FONT PARTIE DE LA RÈGLE (Rams, 11/12 20:40 : « Ok on prends les 4 remède ») ; incohérences dites par Claude à 20:35 à sa demande (« tu es un stratège, si tu vois incohérence dis-le »)
1. **Payé au nombre, pas à l'argent** : +50 / −25 quel que soit le montant gagné ou perdu → un disciple qui a juste 1 fois sur 3 ne perd rien en T$ (50 × 1 = 25 × 2), même si ses pertes dépassent ses gains en argent. RÈGLE (ses mots « 50 max », « 25 max ») : la paie suit la taille du résultat NET du trade, jusqu'à 50 ; le retrait suit la taille de la perte, jusqu'à 25.
2. **Remplacé seulement après 7 erreurs DE SUITE** : un disciple moyen (juste 4 fois sur 10) n'enchaîne presque jamais 7 erreurs (≈ 3 % par série) et, avec +50 / −25, il s'enrichit : il reste pour toujours. RÈGLE : le classement de la compétition remplace aussi — le dernier des disciples d'un bot sur une période laisse son siège, même sans série de 7.
3. **Le veto est gratuit** : un disciple qui répond toujours veto ne perd jamais et n'est jamais remplacé. RÈGLE : le veto ne coûte pas de T$, mais il compte au classement (qui ne se prononce pas ne monte pas).
4. **« Pas suivi = rien » enferme un bon disciple** : s'il avait raison sans être suivi, le bot n'en garde aucune trace → il continue de ne pas l'écouter. Et seuls les trades PRIS paient : dire « n'ouvre pas » à raison ne rapporte jamais, ce qui pousse à trop trader (frais). RÈGLE : aucun T$ (sa règle), mais le bot note « avait raison sans être suivi » dans la crédibilité du disciple pour le vote suivant.

## Ce que l'app fait aujourd'hui (*code* `js/12-bots-disciples.js`, en-tête du 15/08 et du 16/09)
3 sièges de disciples par bot, pépinière ≥ 7, succession quand l'Évolueur recycle un disciple (l'héritier reprend TOUT le savoir) ; plus aucun versement de T$ du bot à ses disciples depuis le 16/09 (redistribution retirée) ; la richesse d'un siège suit une formule (350 + 1 000 × espérance nette, 16/09). Qui vote exactement au consensus (10f) : à relire au début de « go disciples », avant d'écrire une ligne.
