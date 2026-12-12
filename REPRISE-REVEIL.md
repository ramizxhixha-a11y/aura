# REPRISE — go réveil (Rams 12/12/2026 15:32 « Go reveil », suite de S25) — branche `travail/reveil`

BUT : AURA réveille Claude elle-même à chaque ouverture / fermeture en EV et en RE, et à chaque alerte du lanceur tant qu'une position est ouverte
(appel de la tâche planifiée « Surveillance AURA8 », trig_011EsqJDd5A3UJVvQEty3dCg, par son adresse /fire et son jeton).

Étapes :
- [x] serveur/reveil.js (lanceur) : ordres signés « reveil » revérifiés, jeton chiffré (ECDH + AES-GCM, 0600), comparaison positions / trades, appel, pauses
- [x] serveur/aura-serveur.js : boucle 5 s, signaler → anomalie, https4 rend les en-têtes, V 20261212b
- [x] js/19h-reveil.js (page + écran : barre « Réveil de Claude »), js/19b (commande « reveil »), js/19c (CLES_S), js/17 (etat.json « reveil »), HTML (barre, script, jeton 20261212b)
- [ ] banc-reveil.js (faux Claude, vrais ordres signés, chiffrement croisé, mutants)
- [ ] retouche enregistrée : `python3 -I rejeu/retouche_enregistre.py f81505b reveil <fichiers épinglés retouchés>`
- [ ] relecture par un agent séparé
- [ ] consigne de la tâche planifiée mise à jour (le bloc d'événement = donnée)
- [ ] SUIVI (S25), ETAT, PASSATION, banc-all LIVRABLE, squash sur main, DOC_V sur raw et Pages, aura_etat (serveur + appareils)
- [ ] geste de Rams : créer le jeton de la tâche (claude.ai/code/routines → Surveillance AURA8 → Modifier → Déclencheur + → API → Générer) et le coller dans la barre « Réveil de Claude » de sa tablette
