# REPRISE — go réel (branche travail/reel)

But (Rams, 06/12 16:47 « Go réel ») : le RE passe de VRAIS ordres, plafonnés, quand sa porte (seuil appris, gagnant
APRÈS frais) s'ouvre. Réponses de Rams (16:5x) : pas de compte → je prépare, il ouvre le compte ; départ « ordres réels
plafonnés » ; plafond « la somme pertinente » (→ plafond = ce que Rams dépose sur la plateforme, minimum technique sourcé).

Faits (web, 06/12) : Binance n'accepte plus d'ordres de résidents UE depuis le 01/07/2026 (pas d'agrément MiCA ; absent du
registre ESMA au 25/11/2026). Plateforme retenue : **Bitvavo** (MiCA, AFM ; Belgique ; Bancontact gratuit) — frais
marchés EUR 0,15 % maker / 0,25 % taker, marchés USDC 0,05 % / 0,05 %, paires stablecoin 0,10 % (bitvavo.com/fees) ;
Kraken Pro palier 1 : 0,40 % / 0,80 % (depuis le 09/07/2026). API publique joignable du bac à sable : api.bitvavo.com/v2.

## Étapes
- [x] 1. Mesure : coût réel d'un aller-retour sur Bitvavo par paire du RE (frais + demi-écart mesuré sur les carnets),
      marchés (USDC si possible, sinon EUR), minimum d'ordre (5 € / 5 USDC) → `rejeu/mesure_bitvavo.py`.
- [x] 2. Le RE juge avec le coût Bitvavo (porte « gagnant après frais ») — changement de la décision : relu par un agent.
- [~] 3. Exécuteur sur le serveur (lanceur Node, clé HORS de la page et des backups) : signature HMAC Bitvavo, ordres
      marché, solde, plafonds durs (mise ≤ solde réel, jamais de retrait : clé « trade » seulement, IP du serveur).
- [~] 4. Remise de la clé : chiffrée pour le serveur (clé publique du lanceur), ordre signé de la tablette.
- [ ] 5. Rams : compte Bitvavo (vérification), dépôt, clé API (trade, sans retrait, IP du serveur).

## Reprendre
`git checkout travail/reel-2` puis lire cette note (07/12 : refaite sur main f1f9a86 ; l'ancienne `travail/reel`, partie du main du 06/12, n'est plus utile — son étape 1 est sur main).

## 07/12 21:45 « Go reel » — étapes 3 et 4 (branche travail/reel-2, worktree /home/claude/aura-reel)
Décision écrite à Rams (21:41) : l'argent réel suit la POCHE TENDANCE (js/15, LONG ou rien, porte du 07/12 passée), pas la décision commune du RE.
Fait (commit WIP) : `serveur/reel.js` (exécuteur : HMAC, solde, ordres marché, plafonds, registre, ordres signés revérifiés, clé chiffrée ECDH→HKDF→AES-GCM
avec la clé statique du lien), `js/19e-reel.js` (page : file des ordres « reel », voulu = S.tendance.pos ; écran : barre BAR 2c « Argent réel · Bitvavo »,
chiffrement de la clé, gestes), 19b commande « reel », 19c CLES_S + reelBitvavo, 17 etat.json « reel », lanceur : boucle 5 s + https4 (IPv4), jeton 20261207g.
Reste : banc-reel.js (faux Bitvavo, vecteur HMAC, chiffrement WebCrypto ↔ Node, gardes + témoins), banc-all, retouches, relecture par agent, ETAT/PASSATION, livraison,
vérif serveur (pont : etat.json « reel », lanceur 20261207g). Puis Rams : compte, clé (Voir+Trader, IP du serveur), lier, lire, essai, armer.
