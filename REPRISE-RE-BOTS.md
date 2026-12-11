# REPRISE — go RE bots (11/12/2026)

But (Rams 11/12 02:39–02:46) : « dans le RE je ne veux pas du virtuel, c'est le principe » ; « tu oublies la base de la raison de création d'AURA » ; « c'est à toi de me dire ».
→ **Le RE = les BOTS d'AURA (consensus) qui tradent ton VRAI argent sur Bitvavo.** Plus de portefeuille RE virtuel, plus de poche tendance aux commandes de l'argent réel (la tendance devient une information que les bots lisent, 06/12). Base : CLAUDE.md § 0.

## Décisions (prises par Claude, dites à Rams)
1. Une décision d'OUVRIR des bots en RE (09c `autoOpenPosition`, mode `real`) = un VRAI achat Bitvavo ; une décision de FERMER (10f, moteur de sortie A13, `closePosition` en RE) = une VRAIE vente. Aucune position RE n'existe sans exécution Bitvavo confirmée.
2. Bitvavo au comptant : LONG seulement, sans levier. Un SHORT des bots en RE = « rester dehors / vendre ce qu'on tient » (jamais une vente à découvert).
3. Mise : l'argent libre Bitvavo (euros + USDC) ÷ places libres (règle de l'exécuteur, 11 marchés), jamais plus que le solde ; les cryptos de Rams jamais touchées (garde `avant` de serveur/reel.js).
4. Porte du RE : le seuil appris APRÈS frais Bitvavo de LA paire (03 `_thLevel`, 10f:256) — corriger n°122 (seuil global contre coût de 0,15 % à 0,64 %). Ce n'est pas une règle de Rams (06/10) : c'est la garde de l'argent réel, dite telle quelle.
5. Gestes de Rams inchangés : lier / armer / désarmer / tout vendre (ordres signés), AUTO / MANU. MAN en RE = un vrai ordre Bitvavo demandé par Rams (n°126 : séparé des achats d'AURA) — étape à part.
6. Le portefeuille RE virtuel (1 145,42 $) : GARDÉ dans une clé d'archive (rien n'est effacé), plus lu par rien. Historique RE, fiscal RE, P&L RE = les ventes Bitvavo (bilan du serveur, go réel briques).

## Étapes (cocher, un commit poussé sur travail/re-bots par étape)
- [ ] E1 · lire le chemin d'ouverture / fermeture du RE : 09c:53 `autoOpenPosition` (branche `real` l.62), 02:6269 `openPosition`, 02 `closePosition`, 10f sorties, 19e `voulu()` (aujourd'hui depuis `S.tendance.pos`), serveur/reel.js `suivre(voulu, entrees)`, `pourLanceur()`
- [ ] E2 · protocole page → lanceur : `voulu` = positions RE des BOTS (marché, sens LONG, t0, id), plus la poche ; le lanceur rend `pos` exécutées ; la page crée / retire la position RE SEULEMENT sur la réponse (achat confirmé → position avec coût et quantité réels ; refus → rien, et c'est dit)
- [ ] E3 · RE sans virtuel : `walletStore.real` lu depuis Bitvavo (trading = libre, positions = Bitvavo) ; archive du virtuel ; 19f déjà branché pour l'affichage
- [ ] E4 · n°122 : seuil appris du RE au coût Bitvavo de la paire
- [ ] E5 · banc : faux Bitvavo (banc-reel.js) + vrai 09c / 10f dans une vm : décision des bots → vrai ordre ; refus Bitvavo → aucune position ; SHORT → rien ; témoins (mutants)
- [ ] E6 · relecture adverse (agent séparé, CLAUDE.md 10b), banc-all LIVRABLE, squash sur main, serveur vérifié (aura_etat, aura_lire S reelBitvavo), écran vérifié (aura_voir_ecran)
- [ ] E7 · connecteur : outil `aura_reel` (statut Bitvavo complet : valeur, soldes, positions, bilan, ventes, journal) et `aura_verifier_re` (l'écran RE ne montre aucun chiffre virtuel, valeur = Bitvavo) — dépôt `connecteur/` + `aura8-connecteur`, déploiement Vercel vérifié

## Données
- Statut réel 11/12 01:33 UTC (*app*) : serveur 20261211a, armé, AUTO, EUR 81, USDC 151,99, valeur 222,11 €, 0 position, bilan vide ; RE en play (virtuel 1 145,42 $, 0 trade) ; poche tendance : 0 tenue.
- 07/12 go preuve (*test*) : la décision des bots n'a AUCUN gain prouvé après frais Bitvavo au pas du jour → avec la porte, le RE peut rester sans trade tant que les bots ne l'ont pas prouvé (à dire à Rams).
