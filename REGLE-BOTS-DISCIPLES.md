# RÈGLE BOTS / DISCIPLES — édictée par Rams le 11/12/2026 (20:19) — DANS LE CODE depuis le token `20261211g` (« Go disiples » 20:42 ; `js/12b-regle-disciples.js`, `banc-disciples.js` ; `SUIVI-RAMS.md` S20)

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

## Ce que le code fait (20261211g — *code* `js/12b-regle-disciples.js`, *test* `banc-disciples.js`)
- **Qui vote** : les 9 bots de la flotte et, depuis 20261211h, le **Bot Fibonacci** (Rams 22:46, `js/12c-bot-fibonacci.js` : ses 10 lectures des bougies réelles sont ses avis, chacune pesée par son bilan ; au départ il pèse comme un bot moyen, puis selon son bilan) — eux seuls (03 `_dcConsensus` rend la décision de 12b `_bdDecide`). Un analyste assis conseille SON bot ; en pépinière il ne vote plus. L'analyse technique + fondamentale (« composite ») et le « marché » ne votent plus non plus ; ils restent mesurés.
- **Vote d'un bot** : l'avis de chacun de ses disciples sur la paire × la crédibilité qu'il lui donne (son bilan auprès de CE bot, suivi ou non ; avant 5 résultats : son poids mesuré), plus sa propre lecture pour le Scalper, l'Arbitrage et le DCA. Veto = |vote| < 0,03 : il retient son bot.
- **Poids d'un bot** dans la décision : son bilan (justes − faux, pesés par la taille) ; avant 5 résultats : la crédibilité moyenne de son équipe.
- **Résultat final** = la fermeture de la position prise sur la décision (EV et RE ; pas une urgence ni un palier), au net après frais. Paie jusqu'à 50, retrait jusqu'à 25, à la taille du net (1 ATR de la paire = plein tarif). Plafonds 1 500 / 1 800, plancher 50.
- **Série** : 3 erreurs de suite = un échelon (journal 📉) ; 6 = remplaçant préparé (🌱) ; la 7e = remplacé (🎓), l'héritier reprend les seuls résultats positifs ; le sortant retourne en pépinière et ne reprend pas ce siège avant la fin de la période suivante.
- **Compétition** : rang de chaque disciple auprès de son bot (T$ gagnés sur la période, veto pour départager) et rang de chaque bot — affichés sous leur nom, page Agents. Fin de période (la fenêtre de la fitness : 60 résultats, apprise) : le dernier sort s'il a été assis toute la période, n'a rien gagné et n'a pas eu raison plus souvent que tort.
- **Les T$** (`a.fitness`) d'un bot et d'un disciple assis : seule la règle y touche (03 `_fitCurrent`). L'Évolueur ne recycle plus un disciple assis : il travaille la pépinière.
- **À côté des bots** : le conseil ne retourne plus le sens d'une décision des bots (09c) ; la mémoire d'un analyste qui n'est pas assis ne pousse plus le signal (10f) ; une ouverture à la main, ou prise contre leur sens, ne leur vaut aucun T$. Restent : le veto des gardiens et le multiplicateur de mise du conseil (registre n° 135).
- **Seuil appris** (la porte du RE) : il repart des décisions des bots ; les notes d'avant sont gardées à part (`S.dcThreshold.avantBots`).
- **Débrancher** (réversible) : `S.bdRegle.on = 0`.

## Choix de lecture faits par Claude en codant — à corriger par Rams s'ils trahissent sa règle
1. **Un bot qui avait raison CONTRE la décision des autres** : aucun T$, noté dans son poids (la même règle que pour un disciple pas suivi, 20:34).
2. **Échelon** : compté à 3 erreurs de suite, même quand les trois retraits font moins de 75 T$ (remède 1) ; rien n'est retiré en plus.
3. **Dernier du classement** : il sort seulement s'il n'a RIEN gagné sur la période et n'a pas eu raison plus souvent que tort — un disciple qui gagne, ou qui avait raison sans être suivi, n'est pas renvoyé ; un remplaçant n'est pas jugé sur une période qu'il n'a pas faite.
4. **Aucun bot n'a de poids** (aucun disciple assis avec un bilan positif) : la décision d'avant reste en service, les avis sont jugés quand même ; les bots reprennent dès qu'un bilan existe. La règle ne fait jamais taire le système.
5. **Au départ** chacun garde ses T$ du jour (rien n'est effacé) : un disciple peut être au-dessus de son bot tant que les bots n'ont pas gagné les leurs.
6. **L'école (AA)** : mêmes bots, même vote ; aucune paie (elle ne note pas, 17/09).
7. **INCOHÉRENCE DITE (S22) — l'héritage** : « il ne reprend que les résultats positifs », pris tel quel, donnait au remplaçant — jamais jugé par ce bot — la crédibilité MAXIMALE dès 5 résultats repris : il aurait dicté le vote de son bot. Remède codé : les résultats repris sont gardés à part ; ils comptent seulement quand le remplaçant a 5 résultats à LUI, un résultat repris par résultat JUSTE à lui (il confirme ce qu'il reprend), et ne passent pas à un 2e remplaçant.
8. **Le bouton « Faire évoluer »** (ta décision, agents ≤ 80 T$) passe outre : sur un disciple assis, le siège va au meilleur de la pépinière sans héritage.
9. **Le seuil appris** ne note que les décisions des bots (rien quand la décision d'avant est en service).
