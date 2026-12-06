# REPRISE — go guardian (06/12/2026) : Guardian + Guardian complet synchronisés avec le serveur, connecteur amélioré

Demande de Rams (06/12 22:05) : « régler la synchronisation de Guardian et Guardian complet maintenant qu'on a le serveur, améliorer le connecteur aussi ».

## Constats (sources)
- (*app*, aura-pont 21:08 UTC) 15 demandes `backup` coincées dans `demandes/` → le connecteur refuse aura_ping / aura_diag / aura_lire (« 15 demandes attendent déjà »).
- (*code* js/19-cerveau.js afficherServeur) les deux `retirer()` ne sont pas attendus, `location.reload()` 300 ms après → DELETE perdus / en conflit.
- (*code* js/19-cerveau.js synchro) au lancement le lien n'est pas encore vivant → synchro par GitHub (demande + backup de 1 Mo dans aura-pont) à chaque lancement.
- (*code* guardian-core.js dataDownload) sur un ÉCRAN, toutes les 3 h : `aura_guardian_full_*` = copie de l'écran (pas le serveur) écrite dans Download/AURA → Drive. autoBackup (09b2 saveState) idem dans l'IDB locale.
- (*code* guardian-embed.js) le bouclier d'un écran analyse la page de l'écran (moteur arrêté) ; Guardian complet (iframe) lit l'IDB de l'écran.

## Étapes
- [ ] 1. guardian-core : Core.serveur (écran ? lien ? état du serveur, rapport du serveur) ; rapportCompact ; grabFull / abRun d'un écran = état du SERVEUR (lien), sinon refus sans écrire.
- [ ] 2. 19c + serveur/lien.js + serveur/aura-serveur.js : message « gdn » (rapport Guardian du serveur) ; résumé gdn dans la vue.
- [ ] 3. guardian-embed : bouclier d'un écran = rapport du serveur ; pastille = résumé du serveur ; backup = état du serveur.
- [ ] 4. aura-guardian.html : données du SERVEUR (état + analyse) sur un écran, bandeau de source.
- [ ] 5. 19-cerveau : retirer attendus avant rechargement ; attendre le lien au lancement.
- [ ] 6. 17b : commande « guardian » ; relève 5 s sur le serveur (ETag). Lanceur : ménage horaire demandes/ et reponses/ > 2 h.
- [ ] 7. Connecteur : demandes périmées ne bloquent plus ; outil aura_guardian ; poussé aux DEUX dépôts (aura + aura8-connecteur).
- [ ] 8. banc-guardian-serveur.js ; banc-all LIVRABLE ; ETAT / PASSATION ; squash sur main ; vérif Pages + serveur (pont).

## Commandes
- `node banc-all.js` · `node banc-guardian-serveur.js` · `node banc-connecteur.js` · `node banc-lien.js`
- app : connecteur aura_etat ; `node rejeu/pont.js etat` (aura-pont rattaché SANS clone)
