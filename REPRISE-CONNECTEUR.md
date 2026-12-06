# REPRISE — go connecteur (branche `travail/connecteur`, 06/12/2026) · efficacité de Claude (ETAT § 4, mission 3)

But : AURA en connecteur MCP LECTURE SEULE (Vercel, compte de Rams `ramizxhixha-6393`, équipe « Plan » `team_azHJojH427qgf31zrhEo7Jzn`, Hobby) — une conversation (web, mobile, code, tâche planifiée) lit l'app en secondes, sans rattacher ni cloner.

## Étapes
- [x] 1. Démarrage : ETAT, CLAUDE.md, pont (*app* 06/12 01:32 : EV 2 307,58 $, 400 trades, 0 position), Sentry (rien de la tablette), banc-all brut lancé.
- [x] 2. Code : `connecteur/` (fonction Vercel `api/mcp/[cle].js`, cœur `lib/aura.js`, sans dépendance) + `banc-connecteur.js` (faux GitHub).
- [x] 3. Essai local contre le VRAI aura-pont (API GitHub par le proxy de la session) : etat, journal, ordres, ping, lire.
- [ ] 4. Projet Vercel + variables (AURA_CLE, AURA_PONT_PAT sensible) + déploiement ; essai de l'URL.
- [ ] 5. Geste de Rams : PAT fine-grained aura-pont seul (Contents lecture/écriture), distinct de celui de la tablette et du serveur → variable chiffrée Vercel, jamais ailleurs.
- [ ] 6. Geste de Rams : Customize › Connectors › ajouter l'URL (elle porte la clé).
- [ ] 7. Livraison : ETAT, PASSATION, banc-all LIVRABLE, un commit sur main, push.

## Commandes
- `node banc-connecteur.js`
- Essai local réel : `node connecteur/essai-local.js etat|journal|ordres|ping|lire S walletStore.paperReal` (le proxy de la session pose l'accès GitHub ; aucun PAT sur le disque).

## Fait (06/12 ~02:55)
- banc-connecteur 14/14 ; `node rejeu/mutations_connecteur.js` 16/16 tuées.
- Réel (*app*, proxy de la session) : aura_etat 1,1 s, aura_journal 0,5 s, aura_ordres 1,2-1,5 s, aura_regles 0,3 s. Les DEMANDES (ping/diag/lire) ne passent pas par le proxy de la session (écriture REST refusée, 403) : elles se prouvent sur l'adresse déployée avec le PAT de Rams.
- banc-all brut : BLOQUÉ par banc-pont-direct 41/42 (intermittent connu, ETAT § 3 G4 « P22 ») — 42/42 trois fois seul.
