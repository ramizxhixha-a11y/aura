# REPRISE — go serveur phase 2 (Rams, 05/12/2026 21:07) — branche `travail/serveur-phase-2`

Mission (ETAT § 4, n° 000) : les commandes de la tablette ÉCRAN (AUTO / MANU, ▶ / ⏸ par mode, MANU : ✕ d'une position, ouverture par la fiche MAN)
partent au serveur. Sécurité : seuls des ORDRES SIGNÉS par une clé qui ne quitte pas la tablette, épinglée dans `serveur/cerveau.json` (dépôt du code).

## Démarrage fait
- [x] dépôt cloné, `travail/serveur-phase-2` créée depuis main e2d6f2f
- [x] *app* (pont 05/12 21:07) : serveur en rôle « serveur », doc 20261205a, 3 modes en play, AA 114,28 / EV 2 307,58 / RE 1 145,42, 0 position
- [x] Sentry : 0 issue tablette ; moniteur aura8-serveur ok (dernier battement 21:02)
- [x] banc-all brut : LIVRABLE (20261205a)

## Plan (cocher au fil de l'eau ; un commit poussé par étape)
- [x] 1. `js/19b-ordres.js` : clé ECDSA P-256 non extractible (IndexedDB `aura_ordres`), signature, envoi par `_pont.ecran`, réponse ; côté serveur : `recevoir(id, texte)` vérifie (clé épinglée, signature, date, rejeu) puis exécute auto / play / fermer / ouvrir
- [x] 2. gardes : 02 setBotMode (→ auto), 01 toggleSim (→ play), 02 closePosition { main } (→ fermer), 10e _openManTrade (→ ouvrir), 02 openPosition (écran : refus)
- [x] 3. 17b pourEcran : chemins `ordres/` et `ordres-faits/` ; 17 etat : `auto` ; 19 : bandeau (AUTO / play du serveur, ligne des ordres)
- [x] 4. lanceur : relais `ordres/` → page → `ordres-faits/` (toutes les 10 s) ; `cerveau.json` : `cles: []`
- [x] 5. `rejeu/pont.js` : chemins `ordres*` au protocole, commande `ordres` (clés à appairer)
- [x] 6. `banc-ordres.js` + retours (`banc-fixtures/sans-ordres.js`) ; banc-all LIVRABLE
- [x] 7. essai Chromium réel (tablette écran → fichier signé ; serveur → exécution)
- [x] 8. ETAT, PASSATION, un commit sur main, push, DOC_V raw + Pages
- [ ] 9. appairage (après la livraison, sur le « oui » de Rams) : clé de la tablette épinglée dans cerveau.json (2e commit)

## Commandes
- banc : `node banc-ordres.js` ; tout : `node banc-all.js`
- retours : `python3 -I rejeu/retours_gen.py e2d6f2f banc-fixtures/ordres-retours.json <fichiers js touchés>`
- app : `node rejeu/pont.js etat` ; ordres : `node rejeu/pont.js ordres`

## Fait (05/12) : banc-all LIVRABLE 20261205b ; sonde Chromium ORDRES OK ; mutations 27/27. Reste : 9 (appairage, sur le « oui » de Rams).
