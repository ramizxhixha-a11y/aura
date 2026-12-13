# SUIVI-RAMS — archive (jamais effacée)

Ordres FAIT depuis plus de 30 jours, et le détail des lignes du suivi raccourcies pour tenir sous 12 000 octets (`banc-all`).

## Détails déplacés
- 12/12 23:20 (en-tête épuré, S31 ajouté) — lignes S12 et S3 d'origine, en entier :
  - **S12** · 07/12 · « les achats AUTO d'AURA et mes achats manuels sont deux choses différentes » → **EN COURS** · livré en 20261212a (12/12 13:46 « go MAN réel ») : ta fiche MAN, écran sur le RE, envoie un VRAI achat Bitvavo signé de ta tablette (LONG, mise ≥ 8, ≤ ton solde libre), même désarmé ou en MANU ; la position est À TOI (les bots ne la ferment pas, ne sont pas jugés dessus) ; ton ✕, ton objectif, ton stop, tes consignes et les protections d'AURA = vente réelle ; comptés à part (« main »). *test* `banc-man-reel.js` 118 (40 témoins). *app* 12/12 13:48 UTC : serveur et tablette en 20261212a, Bitvavo lié · ARMÉ, 0 position. RESTE pour FAIT : ton 1er achat à la main vu sur Bitvavo.
  - **S3** · 11/12 02:39 · « Dans le RE je ne veux pas du virtuel, c'est le principe » → **EN COURS** · livré en 20261211e : les décisions des bots du RE sont de VRAIS ordres Bitvavo (achat à l'ouverture, vente à la fermeture, résultat appris = net réel), le portefeuille du RE = ton compte Bitvavo, l'ancien virtuel (1 145,42 $) est en archive ; *app* 12/12 12:42 UTC : exécuteur lié, ARMÉ, 222,12 €, 0 position. RESTE pour FAIT : le verdict OUI de `aura_verifier_re`, écran RE ouvert. À savoir : aucun achat des bots tant que leur seuil appris reste fermé.
- 12/12 22:30 (go accueil, S30 ajouté) — ligne S29 d'origine, en entier :
  - **S29** · 12/12 20:52 · « sur mon GSM l'icône de chrome s'affiche par-dessus l'apli aura … je trouve pas pro » → **FAIT** · 20261212d : vrai manifeste `aura.webmanifest` + icônes (*test* `banc-icone-gsm.js`) ; Rams 21:09 : « l'affichage de l'appli c'est bon » ; l'app installée repartait d'un stockage vide : PAT collé, clé 70B4-0B8E-2213-6958 épinglée sur son « oui » (21:28). *app* 12/12 21:48 (`aura_voir_ecran`) : téléphone (app installée) en 20261212d, lien vivant, 0 désynchro, mêmes chiffres que le serveur.
- 13/12 01:30 (go bilan jour, S32 ajouté) — lignes S16, S8, S19, S1, S4 d'origine, en entier :
  - **S16** · 11/12 04:29 · « reprends go RE bots » → **FAIT** · livré en 20261211e (*test* `banc-re-bots.js`) ; *app* 12/12 12:37 UTC : serveur, tablette et téléphone à la même version.
  - **S8** · 11/12 03:34 · « GSM et tablette n'est pas coordonné et mis à jour » (version, chrono, barre tendance) → **FAIT** · *app* 12/12 12:39 UTC : les deux écrans à la version du serveur, rechargés seuls, chrono du serveur. Le reste : S8b.
  - **S19** · 11/12 06:01 · « desarmer refusé : seule la tablette qui a lié la clé commande l'argent réel » (capture de son téléphone) → **FAIT** · « Désarmer » obéit à tout appareil épinglé (`serveur/reel.js` 20261211f) ; *app* 11/12 05:50 UTC : désarmé depuis le téléphone.
  - **S1** · 11/12 02:02 · « aura réel est censé afficher les données de Bitvavo aux boutons et briques prévus » (accueil) → **FAIT** · *app* : tablette et téléphone en RE montrent « TON ARGENT · BITVAVO » dans les briques ; photos de Rams 03:28–03:30.
  - **S4** · 11/12 02:39 · « mettre à jour le connecteur aura, le faire évoluer » → **FAIT** · 1.4.0 en ligne (*app* : `aura_etat` rend l'argent réel ; `aura_verifier_re` listé).
- 13/12 01:35 (go bilan jour, suite) — lignes S2, S5, S10 d'origine, en entier :
  - **S2** · 11/12 02:02 · « tu reviens ajouter 222 euro » (pas d'ajout à côté) → **FAIT** · carte à part retirée (*app* : absente des deux écrans).
  - **S5** · 11/12 02:39 · « crée des skills pour ne plus faire n'importe quoi ou à moitié et cela doit suivre » → **FAIT** · `aura8-livraison` et `aura8-mission` enregistrés (chargés le 12/12).
  - **S10** · 11/12 03:34 · « Je veux un suivi strict et point par point de ta part à vie » → **FAIT** · ce fichier ; `banc-all.js` BLOQUE sans lui ; lu au démarrage (`CLAUDE.md`) ; servi par le connecteur (`aura_regles`).
- 13/12 01:40 (go bilan jour, suite) — ligne S11 d'origine, en entier :
  - **S11** · 11/12 03:34 · « tu ne peux pas passer ton temps à recommencer et me demander sans cesse » → **FAIT** · règle permanente : ce fichier se lit avant toute réponse, un ordre déjà donné n'est pas redemandé.
- 13/12 01:30 (go bilan jour, fin) — ligne S6 d'origine, en entier :
  - **S6** · 11/12 02:43 · « tu oublies la base de la raison de création d'AURA » → **FAIT** · `CLAUDE.md` § 0, relu à chaque session.
- 13/12 01:45 (go bilan jour, fin) — ligne S23 d'origine, en entier :
  - **S23** · 11/12 22:46 · « Je suis convaincu que le bot Fibonacci peut faire la différence s'il comptait aussi dans les décisions des bots, on peut le ranger avec les autres bots et évolutif en continu » → **EN COURS** · livré en 20261211h (`js/12c-bot-fibonacci.js`) : 10e bot de la règle, il VOTE par ses 10 lectures, poids d'un bot moyen au départ puis son bilan. DIT : la mesure du 21/11 ne lui prouvait aucun avantage ; le RE reste gardé par le seuil appris. *test* `banc-disciples.js` section F ; *app* 11/12 22:15 UTC : ses 10 lectures lisent en RE. RESTE pour FAIT : un vote qui compte, sa 1re paie.
