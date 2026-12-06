# REPRISE — go synchronisation (Rams 06/12 18:37 « Go synchronisation mais je veux encore plus vite, de nos jours cette vitesse n'attire personne ») — branche `travail/synchronisation`
Mesuré (*app*, aura-pont 06/12) : synchro de l'écran = backup complet (0,93 Mo gz, 4,5 Mo) déposé par le serveur en 5-7 s, téléchargé, puis RECHARGEMENT ;
au plus toutes les 5 min, seulement à l'ouverture / au retour (écran laissé ouvert = chiffres figés) ; ordres 4-6 s par GitHub.
But : LIEN DIRECT serveur ↔ écrans (tablette, téléphone) — tunnel Cloudflare rapide (sortant seulement, pas de compte), WebSocket, chiffré de bout en bout
(ECDH P-256 + AES-GCM, clé du serveur publiée dans aura-pont `lien.json`), l'écran s'authentifie avec SA clé épinglée (19b). Repli : le chemin GitHub d'avant.
cloudflared 2026.10.7 linux-amd64 sha256 1f99fb518b83dec2ba8d870a7cc991d82a77e6196295a3d2754ba17ab9f91872 (vérifié dans la session, téléchargé de GitHub).
- [ ] 1. serveur/lien.js (binaire, tunnel, lien.json, WS, poignée de main, ordres, snapshot, vue) + aura-serveur.js (branchement, relais partagé) + ws
- [ ] 2. js/19c-lien.js (page : vue côté serveur ; client côté écran) ; 19b (bonjour signé, ordre par le lien, play/auto vus) ; 19 (synchro par le lien) ; 17b / pont.js / connecteur : lien.json
- [ ] 3. bancs (banc-lien.js), sonde Chromium (rejeu/sonde_lien.js), mutations
- [ ] 4. ETAT, PASSATION, banc-all LIVRABLE, un commit sur main, push, DOC_V ; après : lien vu sur le serveur (Sentry, lien.json, connecteur)
