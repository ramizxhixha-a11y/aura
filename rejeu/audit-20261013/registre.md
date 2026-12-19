# Registre des défauts connus — AURA8 — code `d5b020d` (token `20261012a`) — 13/10/2026

Sources lues : `PASSATION-AURA8.md` (922 lignes, en entier par morceaux ; sections Reports, Reste ouvert, Pas fait, Limites, Constats, Non touché, Observations), `AUDIT-VERITE-AURA8.md` (§0 à §7), plus les 8 points dits le 13/10. Chaque statut a été vérifié dans le code d'aujourd'hui (recherche par nom) ; « vm » = le vrai texte de la fonction exécuté par un script de ce dossier (`vm_*.js`) ; « backup » = `rejeu/backups/pont/aura_guardian_full_20261013-202953.json`.

## 1. Points OUVERTS (triés par gravité)

| n° | Défaut (une phrase) | Fichier:ligne | G | Remède | Décision |
|---|---|---|---|---|---|
| 1 | « 🛑 Fermer toutes les positions » (Outils › Urgence) et le bunker SOS ferment SANS `closePosition` : la mise et le P&L (calculé sur la mise, pas sur l'exposition) reviennent au compte, mais le levier n'est jamais remboursé, aucun frais, rien au registre fiscal, aucune ligne d'historique (vm) | 06:698-729 ; appelé 06:812, 07:254 | G1 | S | oui (fermeture) |
| 2 | Position à levier : le compte perd le P&L sur l'exposition SANS plafond à la mise, alors que l'historique écrit la perte plafonnée (vm : ×10, −15 % → −45 $ au compte, −30 $ à l'historique) | 02:6527-6530, 02:6566 (plafond seulement 02:6318) | G1 | S | oui (argent) |
| 3 | Pyramide : l'entrée moyenne est calculée mais la fermeture lit l'entrée d'origine ; l'exposition et le levier sont écrasés par la somme des mises (vm : +0,11 $ réels → −0,50 $ crédités) | 05:541-546 ; 02:6305 | G1 | S | oui (fermeture) |
| 4 | `_closeTradesOnExit` : à chaque pagehide / beforeunload / freeze (passage en arrière-plan Android), ferme toutes les positions AUTO du mode à l'écran — même en MANU, même tenues par un horizon appris ; les manuelles et les modes derrière l'écran restent (vm) | 09b2:897-915 | G2 | S | oui (fermeture) |
| 5 | Réglages « 📸 Snapshots internes · auto toutes les 30 min · 5 conservés » : le modal plante (`listInternalSnapshots` n'existe plus) et `_snapshotActionCreate` non plus — la fonction promise n'existe pas (vm : ReferenceError) | 04:1580-1582 ; 09g:222, 09g:236, 09g:248 | G2 | S | non |
| 6 | `S.profitSplitCaissePct` = 0 (backup 13/10 20:29) depuis le 11/10 ~18:40 : la caisse ne reçoit plus rien des gains ; aucune trace de qui l'a changé (`changeProfitSplit` n'écrit rien au journal) | lu 02:6578 ; écrit 10g:209-217, 09b2:388, 04:309 | G2 | S | non |
| 7 | `openPosition` ferme la position déjà ouverte sur la paire AVANT la validation du capital : si le capital refuse ensuite, l'ancienne est fermée et rien ne s'ouvre | 02:6141-6162 | G2 | S | oui |
| 8 | Écran RE : `renderPairPnl` lève (EUR/USDT et BNB/USDT absents du portefeuille RE) → le battement s'arrête là 1 tick sur 2 tant que RE est à l'écran (vm sur le backup : TypeError) | 07:3502-3504 ; 08:3394 ; 11:39-58 | G2 | S | non (rendu, mais le reste du battement saute) |
| 9 | Frais de sortie et glissement calculés sur la MISE, pas sur l'exposition : en levier, l'EV sous-compte ses frais du facteur de levier | 02:6572 → 02:4631-4648 | G2 | S | oui (net jugé) |
| 10 | Allocation Sharpe : mise ×0,4 à ×1,5 dès 5 trades par paire (échantillon insignifiant, audit 14/09 #16) | 10d:210 ; 02:6074-6079 (via 10f:584) | G2 | S | oui (mise) |
| 11 | Pause automatique des paires (« WR < 40 % sur 50 trades ») ne peut jamais se déclencher : ps.trades est coupé à 40 lignes ; et si elle venait, elle serait commune aux 3 modes et perdue à la relance | 09e:165 ; 09b2:1052 ; 09c:160 | G2 | S | oui |
| 12 | Les trades de la paire affichée dans le graphique n'entrent jamais dans `S.flowStats` → whale_v1 / flow_v1 aveugles sur cette paire | 02:5138-5140 | G2 | S | oui |
| 13 | Calendrier éco : seules les dates FOMC / CPI 2026 sont écrites → plus aucun veto ni prudence à partir du 01/01/2027 | 10e2:29-31 | G3 | S | oui (dès 2027) |
| 14 | Montants fiscaux indexés : seuls ceux de 2026 | 16:52 | G3 | S | non |
| 15 | Additionnels communaux à 0 % (impôt spéculatif sous-estimé) — saisie de Rams | backup `fiscalCfg.commune` = 0 | G3 | — (Rams) | non |
| 16 | Écran de refroidissement anti-revenge `#revengeBlock` absent du DOM (il vit dans le gabarit du PDF hebdo) : pas de voile ni compte à rebours, `unlockRevenge` inatteignable | 07:940/1042 ; 06:3969 | G3 | S | non |
| 17 | `S.pnl24h` = gain depuis le début de SESSION (remis à chaque relance), pas sur 24 h | 08:3362-3366 | G3 | S | non |
| 18 | Mode derrière l'écran : ni `_leverageMarginCheck` ni `_fpEmergencyCheck` (hors de la boucle des modes) — soupçon, levier 0 au backup | 08:3083, 08:3338 ; 08:2918 | G3 | S | oui |
| 19 | security_v1 ne met jamais de veto en 15 min (seuils cv 0,04 / 0,03 hors d'échelle) — soupçon, cv 15 min non mesuré ici | 03:3742, 03:4226 | G3 | M | oui |
| 20 | Plugin Android : notification du service jamais affichée, `configure` sans effet ; côté dépôt le sondage s'arrête après 20 essais (10 s) — soupçon, aura-wrapper non lu (pas de réseau) | native-bridge.js:53-80 | G3 | M | non |
| 21 | `_OUTILS_TABS` : `riskScoreSection` et `calcSection` listées deux fois (un bloc vide chacune) | 07:1140/1147, 07:1205/1208 | G4 | S | non |
| 22 | Module 18 (réparation démo) toujours chargé, inerte (0 faux trade dans les 3 portefeuilles) | AURA8_v118.html:1356 | G4 | S | non |
| 23 | `banc-pont-direct.js` P22 échoue par intermittence (non rejoué ici) | banc-pont-direct.js:442 | G4 | S | non |
| 24 | `boots[].doc` toujours null : `DOC_V` est un `var` dans une IIFE du HTML, invisible pour 09k | AURA8_v118.html:1395-1396 ; 09k:153 | G4 | S | non |
| 25 | Manifeste de relecture : 7 clés jamais écrites par 09b1 (`fullPowerMode`, `_errStats`, `_riskVetoes`, `_botSurplusCarry`, `_fpByBot`, `antiNegReserve`, `_fleetTruthReset0908`) | 09b2:1248 | G4 | S | non |
| 26 | Identifiant de position = milliseconde (`'p'+Date.now().toString(36)`) : deux ouvertures dans la même ms se confondent | 02:6147 ; 03:4769/4835/4932/5031 | G4 | S | non |
| 27 | `ps.pnl24h` = variation de la réponse CoinGecko ; les paires retirées gardent la dernière | 02:954, 02:3972 ; affiché 03:497 | G4 | S | non |
| 28 | `S._convBoost` global calculé sur le mode affiché (effectif seulement hors seuil appris, donc AA) | 08:3280-3295 ; 10f:240-241 | G4 | S | AA seulement |
| 29 | Fenêtre de boot : PAIRS contient encore la paire retirée jusqu'à `_replayPairChanges` | 11:18-27 | G4 | S | non |
| 30 | École derrière un autre écran : toasts silencieux même en verbeux, comptés dans « silenciées » | 08:2503 | G4 | S | non |
| 31 | Ordres LMSR du tick non joués pour l'AA derrière l'écran (marché des sièges partagé) | 08 (multiplexeur 3086-3148) | G4 | M | non |
| 32 | `S.heatmap`, `S.shadow`, `S.decisionCascade` communs aux modes (pas des accesseurs) — la heatmap mêle EV et RE | 02:6872-6884 ; 03:2728 | G4 | S | oui (P3 heatmap) |
| 33 | `_screenMode()` sans lecteur ; `window._bgFrom` jamais effacé | 02:4125 ; 08:3096/3147 | G4 | S | non |
| 34 | Mémoire des trades virtuels jugés (`TH_REC_MAX` 8 000) partagée entre pas de temps | 03:6742 | G4 | S | oui (preuve 1 h) |
| 35 | Coupure plus courte qu'une bougie à cheval sur une clôture : manche et trade virtuel soldés sur le dernier prix d'avant — soupçon | 03 `_mktSettle` / `_thWalk` | G4 | M | oui |
| 36 | `w._lossStreaks = {}` au reset écrit dans le portefeuille (ligne sans effet) | 07:3631 | G4 | S | non |
| 37 | Gel de 14,9 s d'un bouton inline non identifié (la trace LoAF ne garde pas le nom) — soupçon | 00 (aucune capture de nom) | G4 | S | non |
| 38 | Chaque sauvegarde (toutes les 10 s) relit et parse tout le localStorage pour lire `.cycle` | 09b2:159 ; 09b2:928 | G4 | S | non |
| 39 | `window.X` posé dans plusieurs fichiers : `stopSim` {01, 09i}, `applyTheme` {05, 07}, `_auraLastOp` {00, 08, 17b}, `requestAnimationFrame` {00, 03} | — | G4 | S | non |
| 40 | Bancs tolérés : `banc-p7-news` figé (payload absent), `net-expectancy` 18/19, `p6` 28/29 | banc-all.js:22-26 | G4 | S | non |
| 41 | `sw.js` jamais enregistré ; `alert('⛔ Export REFUSÉ…')` bloquant dans Guardian | guardian-core.js:1227 | G4 | S | non |
| 42 | `js/10-fin-bloc-restauration-v93.js` mort (seul js/ non chargé par le HTML ; doublons de `changeProfitSplit`, `_isPairPaused`…) | 10-fin-bloc:2190 | G4 | S | non |
| 43 | `S.fiscalYear` (estimateur par mode) non sauvegardé | 02:4867 ; absent de 09b1 | G4 | S | non (sous franchise) |
| 44 | `tradeContextMemory[].topAgents[].fitness` : 621 valeurs non entières d'avant le 28/09 | backup | G4 | S | non |
| 45 | volume_v1 lit un compte de messages plafonné (presque muet sur les paires liquides) | 03:3955-3960 ; 02:5129 | G4 | M | oui |
| 46 | Le change USD→EUR de l'USDT gardé entre deux trades n'est pas suivi au registre fiscal | 16 (limite dite) | G4 | M | non |
| 47 | Commentaire faux « taux de base non vérifiable d'ici » (vérifié le 02/10 : 0,01 %/8 h) | 03:3095 | G4 | S | non |
| 48 | L'entonnoir peut encore retourner le sens décidé (coalition ≥ 60 %) — limite dite, à trancher | 09c:389-392 | G4 | S | oui |
| 49 | Limites du pont dites : deux onglets actifs au même instant servent deux fois une demande ; PAT lisible par toute page de ramizxhixha-a11y.github.io | 17b:54 | G4 | M | non |
| 50 | Stops chez Binance en RE : décision acceptée, non livrée (sans effet aujourd'hui : RE n'envoie aucun ordre) | — | G4 | L | oui (à l'allumage du RE) |

Hors code (à Rams, pas un défaut de l'app) : tablette sans réseau loin du Wi-Fi / sur batterie (GO VEILLE) ; vieux backups `Download/AURA` ; révoquer l'ancienne clé CoinStats et l'ancien PAT classique ; 2FA GitHub. Constat de stratégie, pas un défaut : la décision n'a pas d'avantage mesuré après frais (le seuil appris garde le marché fermé), « go audit » proposé.

## 2. CORRIGÉ (preuve dans le code + livraison)
- `_fundCache` partagé entre modes → clé par mode, 08:2070 (`20261010a`).
- `_techCache` qui ne servait jamais → retiré, 08:1883 (`20261010b`).
- P1–P8 du 10/10 (régime sur paires vivantes, portefeuille juste, journal / toasts / anti-revenge par mode, EV derrière l'écran surveillé) → `_livePairs` 02:693, `_computePortfolioSans`, `_bgModeWatch` 08:2918 (`20261010b`).
- Toasts de l'AA derrière l'écran sans leur mode → `_toastModeTag` 08:2514 (`20261010b`).
- `banc-verite-donnees` D8 qui échouait entre 3 h et 4 h → heure décalée, banc-verite-donnees.js:372 (`20261004a`).
- Dégel des voix (« pas fait » du 30/09) → statut de gardien = 0, 03:7552 (`20261002a`).
- Drain LMSR de la fitness (`a.fitness -= cost`) → absent du code (`20260928b`).
- EV / RE derrière l'écran sur un `ps.price` daté → `_rcLastPrice` injecté, 08:3097-3101 (`20260927i`).
- Revigoration automatique qui masquait les cassés → retirée (`20260926o`).
- Apprentissage doux de 07 qui écrivait `a.fitness` → seule écriture restante = naissance 07:2879 (`20260926p`).
- Double jugement d'une clôture bot (02 + 10f) → 0 `learnFromOutcome('trade')` dans 10f (`20260926g`).
- Plafond de sens « 2 » posé à la main → plafonds appris `_capFor` 10i:330 (`20260922b`) ; blacklist persistée (`20260922c`).
- `redistributeFitness` → retirée, 02:765 (`20260916e`).
- Fermeture qui lève puis réessaie à chaque tick → `_closeCompleted` 10f:664 (`20260914b`).
- Niveaux ATR `pos.sl` / `pos.tp` jamais exécutés (A13) → 10f:767 (`20260917b`).
- `_startPortfolio = portfolio` (P&L 0 %) → recalage au boot 09b2:733-735 (`20260917c`).
- `_totalCompounded` fossile → plus écrit, 02:6623 (`20260923g`).
- Heatmap écrite par l'AA → EV / RE seulement, 03:2728 (`20260915c`).
- `cut` = plus vieux dans `_auraRotatePurge` → `cutEnd`, 09b2:1028 (`20260915b`).
- Évolution 60 fusions/h → `_EVO_COOLDOWN_MS` 3 600 000, 07:2811 (`20260915b`).
- Veille écran à 1,8 s/frame → réécrite en CSS, 13-veille-ecran.js:1-3 (`20260915b`).
- Ping sans statut HTTP → `S.perfLog.net`, 01:147 (`20260915a`).
- Deux verrous des bougies réelles (filtre 5m, refetch inatteignable) → 02:3812 (`20260914a`) ; `_lossCapSweep` sans appelant → 08:3084 (`20260914a`).
- `chainLog` inondé (preuve effacée en 1 h) → journal des événements (`20260920b`).
- `banc-skill-borne` au token en dur → lit `DOC_V` du HTML, banc-skill-borne.js:123.
- `probeFiles` ne testait pas les CSS → `probeFilesResources` script + css, guardian-core.js:374.
- Audit #19 (mémoire / skill effacés à la fusion) → `20260916a` ; #23 portfolio de l'accueil → `20260917c`.

## 3. PÉRIMÉ (le code ou l'état visé n'existe plus)
- GO DÉMO (f) le bandeau de 18 couvre l'en-tête → plus aucune empreinte (backup : 0 trade sans prix ni mise dans les 3 portefeuilles), le bandeau ne vient plus.
- GO DÉMO (g) évolution sur des fitness tirées au hasard → rejugées depuis (backup : 1 fitness non entière sur 31 sièges).
- Audit §4 « fermer DOT et DOGE à la main » → 0 position ouverte au backup.
- A/B bras B −4,48 $ / 20 trades → A/B reparti (backup : bras A 0 trade, bras B 1).
- Dégât des stats DOT (1b-a, 14/09) → historique coupé à 40 lignes par paire, plus mesurable.
- Clé `aura_mc_slots` du Multi-compte → plus aucun lecteur (05:2560).

## 4. FAUX (énoncé inexact → énoncé juste)
- « `_closeTradesOnExit` ferme toutes les positions » → il ne ferme que les positions AUTO du mode à l'écran : `closePosition(id, true)` renvoie sans rien faire pour une manuelle (02:6290) ; vm : la manuelle reste, l'auto est fermée (le défaut reste ouvert, n° 4).
- « Les 7 bots ne sont jamais entendus par la décision » → seuls Scalper / Arbitrage / DCA votent dans la décision commune (03:6524, 03:6582), mais : risk_bot_v1 est gardien et son veto bloque l'ouverture (03:3699, 03:4211-4216 → 09c:376) ; evolver_v1 est gardien sans veto possible (warn / approve seulement) ; smart_sizer_v1 change la mise (09c:623-631) ; exec_bot_v1 découpe en TWAP (09c:624, 09c:869) ; rescue_bot_v1 ferme tout à −12 % (03:4966-4975) ; rebalance_bot_v1 crée une fermeture `close_skewed` auto-validée (03:5031-5038, 04:1900) ; fiscal_bot_v1 : statut d'écran seulement.
- « `profitSplitCaissePct` : seul le bouton ± l'écrit » → aussi `applySnap` (09b2:388) et l'import de configuration (04:309, champ autorisé 03:5935) ; le doublon de 10-fin-bloc n'est pas chargé.
- « `_snapshotActionCreate` appelé sans définition » → plus grave : le modal ne s'ouvre pas du tout (`listInternalSnapshots` absent, 09g:222) ; ouvert, n° 5.
- « `globalMemoryPool` dit won:false pour un gain » (audit #18) → `won` = l'agent avait raison (03:1418 / 03:1445), pas le trade gagnant ; au backup, 29 / 30 épisodes sont des agents qui se sont trompés sur un trade gagnant : cohérent (nom de champ trompeur seulement).
- « `cashLog` EV mort depuis le 07/07 » → vivant (déjà corrigé le 23/09) ; backup : dernière entrée EV le 11/10 18:41 (`profit_split` 0, cf. n° 6).
- « native-bridge interroge le plugin toutes les 500 ms » → 20 essais seulement, puis arrêt (native-bridge.js:75-80).

## Bilan
90 statuts rendus — ouverts 50 (G1 3, G2 9, G3 8, G4 30), corrigés 27, périmés 6, faux 7. Quatre « faux » restent aussi ouverts sous leur énoncé juste (n° 4, 5, 6, 20) → 86 points distincts.
Preuves vm de ce dossier : `vm_exit.js` (n° 4), `vm_pyramide.js` (n° 1 et 3), `vm_levier.js` (n° 2), `vm_snap.js` (n° 5), `vm_re.js` (n° 8) ; extracteur `fnsrc.js` (repris de banc-portefeuille-juste).

## Non couvert
Pas vérifié : leçons ×0,008 (A8), plancher 10 $ d'`executePending` (A4), compteur « jugements réels » qui compte les abstentions, gardiens qui misent au marché LMSR, onchain_v1 (un seul gène), balayage de sortie 10f (`ps.price` contre `_rcLastPx`) au-delà de 10f:709, autres écrans manuels (07 « MANU enrichi »), « position manuelle sans réserve de frais », heap / DOM sur 24 h, `S.cycle` par paire, la passation lignes 120-145 (portes TENDANCE, mesures sans code) lue en diagonale. Pas rejoué : `banc-all`, P22.

## Annexe G3 / G4 — points ajoutés depuis le 19/10 (déplacés de ETAT-AURA8.md le 05/12/2026, go serveur phase 2 : l'état court doit rester ≤ 20 Ko)
Ajouté le 19/10 (G4, code sans appelant laissé en place) : 06 `openUrgence`, `closeUrgence`, `graceActNow`, `unlockRevenge` ; 10e `_giveBackToBot`, `_initNetIndicator`, `_netwatchTick`, `_pulseSettingsBtn`, `_recomputeAllAgentBoosts` et 4 coquilles vides ; 02 `EVENT_KINDS` motif « sauvegarde suspendue » sans écrivain ; 06 `_detectPatterns` (plus lue par l'app depuis go figures 2, gardée pour les rejeux qui la mesurent) ; 3 scripts d'audit datés qui ne tournent plus (`rejeu/reglages-20261014/vm/` handlers, vm_vault ; `rejeu/audit-20261013/promesses-scripts/vm-bunker.js`) ; `aura-guardian.html` REF_FUNCTIONS : mauvais fichier pour `renderAll` et `enableFullPowerMode` ; texte « MAJ il y a … » de la fenêtre bougies réelles lit `_lastRealPriceTs` nu (non défini, c'est `RT._lastRealPriceTs`) → « MAJ > 1h » hors WS (02:1652, 10g:168, 10e:303) ; commentaire de 02 closePosition sur les drapeaux d'alertes P&L « communs aux modes » devenu faux. 07 `_calcBotTpSl` : son repli (si 10h `_manPlan` lève) arrondit encore (PEPE : TP = SL = 0.000004 ; go n° 86d, c). 03 `changePairLev` (go n° 101) : son toast « ⚡ … Mise: $mise×N » est faux à l'index ×0 (niveau info, masqué hors mode verbeux ; la fiche dit « inactif »). 02 `_simulationTickAll` (marche de l'école entre deux bougies) : σ = cfg.vol / cfg.startPrice, la CONSTANTE de prix du code (DOT 6,8 pour 0,733) — sous le plancher 0,005 pour les 12 paires au 15/11, donc sans effet aujourd'hui (go n° 106, c) ; `rejeu/sonde_n105.js` (2b) épinglait l'amplitude inchangée : faux depuis go n° 106 (outil daté). `rejeu/porte_n90.js` M0 rejoue la note BRUTE : faux depuis go n° 109 (outil daté). Règle de fenêtre (10i, go n° 109 M2, 24 mois) : son choix bat 60 sur SA mesure (z 16) mais pas la décision commune (1 h −0,011 %, z −2,8 : non prouvé) — à rejuger si la décision rouvre. 17b `activer` (catch) : une faute de CODE à l'activation est dite « ⛔ réseau : … — réessaie » (Rams présent, pas muet ; go n° 107, c).
Déplacés de ETAT-AURA8.md le 06/12/2026 (go jour : l'état court doit rester ≤ 20 Ko) : **110** (go n° 94) : 03 `drawMiniCharts` garde la carte d'une paire retirée jusqu'à la relance (son appui ouvre sa fiche ; 03:1072, test). **104** (go n° 63) : 02 `_dispatchSessionTaxes` (minuit) n'écrit plus rien — `antiNegTaxPart` n'est plus alimenté depuis go fiscal (0 dans les 3 modes au 15/11) ; tuile « Provisions taxes » de 07 toujours 0. Plus anciens : `_writeChosenState` (09b2) sans délai maximal (supposé) ; « ✕ Fermer hedges » ne ferme rien ; calendrier éco et montants fiscaux écrits pour 2026 seulement ; additionnels communaux à 0 % (saisie de Rams) ; écran anti-revenge absent ; `pnl24h` = depuis la relance ; `banc-pont-direct.js` P22 et `banc-alertes.js` A1 intermittents (A1 : 1 échec sur 4 passes, 20/10).
Déplacés de ETAT-AURA8.md le 06/12/2026 (go télécommande : ≤ 20 Ko) : **111** (go fibonacci) : 03 `getMultiHorizonForecast` (panneau « Horizon 5m / 1h / 4h / 1j ») ne lit aucune bougie de ces unités : il recopie le score 15 min × des multiplicateurs (03:2678, c). **112** : l'indicateur Fibonacci n° 7 de 08 (08:1864) n'est pas symétrique (baisse : « bear » près du bas du mouvement) ; dans atScore, sans talent (c). **113** (go libérer) : compteur des paires (02 `ps.totalPnlUsd`) ≠ argent — EV 21/11 09:50 : −36 $ contre +114 $ réels et +188,57 $ brut (compteur des frais) ; écart ≈ 225 $ d'avant le 10/10, cause non établie ; plus affiché (18c), rien remis à zéro (app). **115** (go mémoire) : le contexte d'un souvenir est pris au JUGEMENT (03 enrichMemory : tendance 5 bougies qui contient la bougie jugée, LMSR d'après), comparé au contexte de la DÉCISION ; la mémoire apprise mesure ce que ce rappel prédit sans le changer ; seuil de rappel 0,5 et poids de ressemblance 0,4 / 0,35 / 0,25 toujours posés à la main (03 recallMemory, c). **114** (go serveur phase 2) : 19 lit l'état du serveur au lancement AVANT que 17b soit chargé → bandeau « état du serveur illisible : pont absent » jusqu'au relevé suivant (60 s) ; affichage seul (sonde_ordres, c). `banc-all` : `window._bgResolve` / `_bgFrom` posés aussi par 19b (bascule de mode d'un ordre, comme 04 / 08 / 10f / 15b : voulu).

## Déplacé d'`ETAT-AURA8.md` le 12/12/2026 (go MAN réel : l'état court doit le rester)
Fermés le 19/10 : n° 21 (doublon `_OUTILS_TABS`), 22 (module 18 démo), 42 (`js/10-fin-bloc` supprimé), le code sans appelant de go outils (Paper Ultra, Coffre, Auto-backup, `loadDiffFromAutoSlot`, `urgenceReduceStake`, minuteur DIAG 3 s) et de go levier (`_p4AntiDetteWatchdog`, `_p5InvariantCheck`). Clés de stockage laissées orphelines (données de Rams) : `aura_vault_salt_v89`, `aura_vault_0/1/2`, `_aura_lastBackupError`, `aura_autobackup_daily_0/1/2` (plus effacées au démarrage ; Guardian les lit encore).

## Déplacé d'`ETAT-AURA8.md` le 12/12/2026 (go réveil : l'état court doit le rester) — défauts toujours OUVERTS
**125** : `ETAT/rec` sur le seul disque du serveur, sans ménage ni copie. **118** : `banc-pont-direct.js` P22 échoue ≈ 1 fois sur 10 : relancer. **120** (*app* 06/12) : écran sans lien vivant 8 s après le lancement → repli GitHub ; cause non nommée (19 `attendreLien`). **121** (relecture 07/12, *code*) : au pas du jour, les volatilités restent à l'échelle de la bougie sans × k (02:782 régime « volatile » si CV > 2 %, 10a:105, 10d:450) — non mesuré. **123** (partiel) : le bilan des voix (03 `T.vHz`, sans pas) reste plein du 5 min du RE ; l'EV le renouvelle en 5 à 21 j ; le vider = décision de Rams. **122** (*code*) : le NIVEAU du seuil appris du RE est global (03 `_thLevel`) : chaque trade virtuel est jugé au coût Bitvavo de SA paire, mais les jugements gardés (`T.rec`) ne portent pas leur paire — un niveau par paire demande de changer ce format ; garde par paire en place : `_learnedNetUsd(pair) > 0` (10f:445). **119** : aura-pont `backups/` grossit — ménage : décision de Rams.

## Déplacé d'`ETAT-AURA8.md` le 13/12/2026 (carte pastilles : l'état court doit le rester) — défaut toujours OUVERT
**141** (relecture 12/12, *test*) : dans le texte d'un réveil, un id de position (40 caractères) et le message d'une alerte du lanceur (200) viennent en partie de la page — contenus par le bloc « non fiable » de l'API et la consigne de la tâche (reveil.js `RE_POS`, `anomalie`).

## Déplacé d'`ETAT-AURA8.md` le 17/12/2026 (go recherche 1 h / 4 h : l'état court doit le rester) — défaut toujours OUVERT
| 79 | Une proposition de bot « fermer » validée À LA MAIN sur une position de la voix (04 executePending, `closePosition(id, false)` sans `{ main }`) est refusée et le toast dit « Position introuvable (déjà fermée ?) » — rare : les propositions visent les positions des bots | 04:1925 | c | S |

## Annexe — déplacés de l'ETAT le 17/12/2026 (go plan)
- **147** (*app* 13/12 12:50 UTC, AA, fiches à 1 s) : cartes paires — MISE $0 / $30, Cycle 50s / 2m, FRAIS EST. différents entre téléphone et tablette (07) ; cause non nommée.
- **148** (*code*, go cartes AA) : carte paire, le libellé HOLD / BUY / SELL et « Bot suggère … LMSR » lisent la probabilité LMSR (seuils 0,4 / 0,6 à la main, 07:4064), pas la décision des bots (`ps._bd.C`).
- **149** (*code*, go AA réelle) : AA réelle sans EV ni RE en play → pas de flux Binance, bougies du pas du RE périmées : l'AA garde ses dernières (02 `_bgPairsToWatch`) ; `S.aaReelle = 0` n'est pas sauvé ; bases solides du RE (10e6) : encore les clôtures AA fabriquées d'avant (≤ 20 / paire, ≈ 1 semaine) ; les réelles portent `aaR`.
- **150** (pas de l'AA) : 15 min sans REST (02 CTX_TFS) → choix biaisé vers 1 h ; 03 `_botAtrPct`, 10h lisent le pas du mode.
- **153** (relecture, go séances) : stratégies de la chaîne prouvées avant 16b sur des pertes max sans séance (renouvelées avec la fenêtre, EV ≈ 85 j).
- **154** : agitation (20 bougies closes, 12f) et volCV (08, bougie en cours comprise) décalées d'une bougie (≈ 2 %).

## Annexe — déplacés de l'ETAT le 18/12/2026 (go appris) — défauts toujours OUVERTS
- **129** (Sentry 1E) : « Script error. » sans détail, tablette (2 fois, dernière 13/12) ; cause non nommée.
- **145** : `banc-pont-direct.js` P22 instable (1 fois sur 4).
- **144** (*code*) : « Volume 24h » = 24 bougies du PAS du mode (24 j en EV, 2 h en RE), 09f3:239.
- **143** (go bilan jour, *code*) : d'autres juges de la paire lisent encore TOUTES ses clôtures sans regarder leur pas (10d Sharpe de la mise n° 22, 09e pause WR, 10e4 refroidissement) — sur la mise et les pauses de l'EV au jour, pas sur son ouverture.
- **140** : issue d'un achat suivie en mémoire (19e `suivis`) ; tablette en retard de plus de 2 min → achat refusé.
- **136** (relecture du 12/12, déplacé de l'ETAT le 18/12) : `bilanMain` n'est lu par aucun écran — « Mes paires » RE (19f:57) montre le total, ventes à la main comprises.
- **137** (déplacé le 18/12) : un trade à la main perdant en RE passe par l'anti-revenge (02:6566 : peut suspendre les ouvertures des bots du RE) et compte dans les trades de la paire.
- **138** (déplacé le 18/12) : achat à l'issue inconnue : le portefeuille du RE perd la mise jusqu'à ce que Bitvavo tranche (19g `comptes`).
- **165** (go répartition, 19/12, *code*) : 19b `appliquerIci` rejoue `changeLeverage` d'un ordre « regler » dans le mode AFFICHÉ par la copie à l'arrivée de la réponse (pas celui de l'ordre : Rams a pu changer d'écran) ; la vue du lien (19c, `ws`) remet la bonne valeur en ≈ 1 s. La part caisse, elle, est posée dans le mode de l'ordre depuis 20261219a.
