# REPRISE — go organisation (S38, Rams 13/12 17:54 + 18:13) — branche travail/organisation, base 343dc58 ; main 20261213j fusionné
Rams : « les modes AA et EV n'étudient pas les mêmes bougies (pour éviter les doublons) ; chaque mode trade de son côté simultanément pour accumuler
stratégies et apprentissages divers, au final nourrir le RE pour qu'il sache comparer et décider » ; « AA donne ses meilleures stratégies votées, EV les
compare et garde les plus pertinentes, RE compare avec sa stratégie votée et celles de l'AA et de l'EV, décide, tient le cycle choisi jusqu'au bout
(sauf perte max), retient l'erreur ou la raison » ; « stratégies à étudier : ouvertures des marchés intercontinentaux qui se chevauchent à des heures
précises, volatilité > 2 % sur différentes paires ; Fibonacci » ; « une organisation complète, coordonnée et évolutive ».
Étapes (une livraison chacune, dans cet ordre) :
- [x] 1 · CHAQUE MODE SON TERRAIN : l'AA choisit son pas (5 min → 24 h, jamais celui de l'EV ni du RE) — le plus court dont le mouvement médian d'une
      bougie couvre les frais aller-retour (02 _pasVolatil / _aaPas) ; libellé et journal 📐 le disent.
      LIVRÉ 20261213j (4e5d009) ; *app* 13/12 17:41 UTC : DOT, PEPE à 15 min, les autres à 1 h.
- [x] 2 · LA STRATÉGIE = un objet : paire, pas, entrée (décision des bots), durée tenue, perte max ; enregistrée par mode avec son net après frais ; les
      bots votent pour la garder (12b).
      FAIT 20261213k : js/12d-strategies.js (S.bdStrat, enveloppe 12b _bdPhoto / _bdJuge), 10f np._slPct0 ; banc-strategies 8/8, rejeu/sonde_strategies.js 8/8.
- [x] 3 · PORTES : AA → EV (gagnante après frais, seuil appris / Wilson) ; EV compare avec ses meilleures ; EV → RE sur des trades NOUVEAUX.
      FAIT 20261213m (6397aa5) : l'école ouvre sur la décision des bots (10f), leçons par terrain (12b, 10e6), portes proposée → prête pour le RE (12d).
- [x] 4 · LE RE choisit son pas et sa stratégie parmi les prouvées ; tient la durée jusqu'au bout sauf perte max ; retient l'erreur ou la raison.
- [ ] 4b · ARRÊTÉ par Rams (14/12 00:50 « tu ne veux pas comprendre stop ») : la reformulation ci-dessous est la MIENNE, refusée — NE PAS la coder ; attendre que Rams réexplique :
      a · chaque mode invente SA stratégie, en même temps, sur les vraies bougies : AA (ses pas), EV (au jour), RE (ses décisions jugées sur les vraies
          bougies à son pas, au coût Bitvavo, sans position ni argent virtuel, + ses vrais trades) ; chacun GARDE sa meilleure (jamais effacée).
      b · AA → EV : seule une stratégie de l'AA testée et prouvée gagnante part à l'EV ; le RE ne prend plus une stratégie de l'AA directement (étape 4).
      c · EV FUSIONNE : stratégie de l'AA + la sienne (même paire, même sens) → mélanges de leurs réglages (pas, durée tenue, perte max, conviction mini)
          rejoués sur les vraies bougies (12d `rejoue`) au coût Bitvavo ; le meilleur, prouvé (03 `_fitProven`) sur des trades nouveaux → proposé au RE.
      d · RE FUSIONNE : proposition de l'EV + la sienne → même méthode → trade réel sur Bitvavo (LONG, preuve au coût Bitvavo) ; sans stratégie à lui : celle de l'EV.
- [ ] 5 · NOUVELLES LECTURES : Bot Sessions (chevauchements Asie / Europe / US, pics > 2 %) — mesuré d'abord sur des années (rejeu) ; Fibonacci (12c) dans l'entonnoir.
