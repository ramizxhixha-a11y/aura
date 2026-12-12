# REPRISE — go accueil (maquette du 12/12/2026) — branche `travail/accueil`

Rams, 12/12 22:01 : « je trouve un sacré bordel l'organisation de l'appli, ce n'est pas ordonné, pas épuré, pas intelligemment organisé, pas intuitif du tout » ; 22:09 : « Oui prends des exemples ailleurs si il le faut ». Suivi : S30.

## Étapes
- [x] Maquette sur la vraie page (bac à sable, aucun fichier de l'app touché) : `rejeu/maquette_accueil/` — doc projet `claude/MAQUETTE-ACCUEIL-20261212.md`
- [x] Montrée à Rams (captures téléphone RE, tablette RE, téléphone EV)
- [x] v1 (3 cartes neuves, blocs envoyés vers d'autres écrans) : REFUSÉE 22:27 « Non c'est nul » — ses raisons (22:31, les 4 cochées) : briques remplacées, style, trop vide, rien ne doit partir
- [x] v2 « accueil rangé » (`v2.css`, `v2.js`, `faire2.js --css v2.css --js v2.js --long 1`) : mêmes briques, même style, rien ne quitte l'accueil ; Comptes + Réglages montés dans Mon argent ; positions ouvertes avant les paires ; 11 paires en grille (2 col. tél., 3 tablette) ; humeur, pensées, bandeau et Twin dans Cerveau ; en RE : Mes paires = ventes d'AURA (0,00 €), 6 chiffres de Santé et Twin en € Bitvavo ; « Répartition » → « Gains → caisse » ; levier « sans effet » au comptant ; briques « — » en petit. Envoyée 12/12 ~22:45
- [ ] OK de Rams sur la v2
- [ ] Code : `#page0` = 3 cartes (Ton argent · AURA maintenant · Tout va bien ?), rendu par un nouveau script (lit S et S.reelBitvavo, aucun calcul de prix) ; zones déplacées (mêmes id, mêmes rendus) : Mes paires → Marché ; Comptes → Fiscal ; Réglages rapides → Outils › Trading ; Santé + 10 compteurs → Outils › Analytics ; humeur, pensées, bandeau, Brain, Intelligence, mémoire, Twin → Agents ; Derniers trades + journal → Chain ; sommaire retiré. CSS de 28 (scopé #page0, 91 sélecteurs) à rescoper pour les blocs déplacés.
- [ ] Banc + sonde avant / après (téléphone 412 × 915, tablette 800 × 1 280), banc-all LIVRABLE, un commit sur main, appareils à la version (aura_etat)

## Refaire la maquette
`node rejeu/maquette_accueil/faire.js --mode real|paperReal --w 412 --h 915 --dpr 2 --nom tel-re --reel <statut.json>`
- backup : `rejeu/backups/pont/aura_guardian_full_20261212-220751.json` (ou `node rejeu/pont.js backup`) ; le chemin est écrit dans faire.js
- statut Bitvavo : `aura_lire S reelBitvavo` (connecteur) enregistré en JSON (le backup ne le contient pas)
- l'état pèse 6,4 Mo : faire.js retire dcThreshold, agentMemories, tradeContextMemory pour tenir dans le localStorage du bac à sable (sinon la page démarre vide)
- Playwright : celui de npm global (`/home/claude/.npm-global/lib/node_modules/playwright`) si le dépôt n'en a pas
