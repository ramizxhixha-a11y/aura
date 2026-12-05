# REPRISE — go serveur phase 2, vitesse des ordres (Rams 05/12 22:52 « je le trouve très lent ») — branche `travail/serveur-phase-2-vitesse`
*app* (historique d'aura-pont, 8 ordres du 05/12) : appui → ordre déposé 4 s (confirmation comprise, cerveau.json relu AVANT la boîte) ; déposé → réponse
du serveur 2 à 12 s (relève toutes les 10 s) ; réponse → lue par la tablette 2 à 7 s (relève toutes les 5 s) ; total 12 à 31 s.
- [ ] lanceur : relève des ordres toutes les 3 s (ORDRES_MS), V 20261205d (redémarrage du service à la livraison)
- [ ] 19b : réponse relevée toutes les 1,5 s ; épinglage relu au plus toutes les 5 min (pas avant chaque boîte)
- [ ] bancs, jeton 20261205d, retours, ETAT, PASSATION, commit, push
