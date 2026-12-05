# REPRISE — go serveur phase 2, correctif du bouton ▶ / ⏸ (Rams 05/12 22:24 « quand je mets play rien ne se passe ») — branche `travail/serveur-phase-2-bouton`
*app* (pont 22:23 + Sentry) : 2 ordres play exécutés à 22:21 → EV et AA en PAUSE sur le serveur (RE seul en play). Cause (*code*) : sur l'écran, le bouton
montre l'état du moteur LOCAL (toujours arrêté → ▶) ; 19b prend le sens dans etat.json (5 min de retard), même après la réponse d'un ordre.
- [ ] 19b : `connu[mode]` (réponse play, heure du serveur) ; `joue(m)` = le plus frais (réponse / etat.json) ; état inconnu → refus ; bouton = état du serveur (1 s)
- [ ] 19 : bandeau ▶ / ⏸ par `joue()`
- [ ] banc-ordres : témoin (etat.json périmé + réponse « pause » → 2e appui = « lancer ») ; bouton
- [ ] jeton 20261205c, retours sans-ordres régénérés, banc-all, ETAT, PASSATION, commit, push
