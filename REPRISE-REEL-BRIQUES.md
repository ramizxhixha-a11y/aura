# REPRISE — go réel briques (11/12/2026)

Rams (11/12 02:02, capture tablette, écran RE) : « aura réel est censé afficher les données de Bitvavo aux boutons et briques prévus … tu reviens ajouter 222 euro et les disques et boutons servent à quoi comme portefeuille ? »
Cause (*code*) : go réglages (20261210a) a ajouté une CARTE à part (19e `peindreHero`, #reelHero) et laissé les briques du RE sur le portefeuille virtuel (1 145 $), étiquetées « RE virtuel (simulation) ». Promesse du 10/12 non tenue : « l'écran RE affiche le vrai compte Bitvavo ».

## Étapes
- [ ] serveur/reel.js : statut + `usdcEur`, `prix` (marchés tenus), `bilan` par marché et `ventes` (résultat net de chaque vente)
- [ ] js/19f-reel-briques.js : en RE, les briques (Mon argent, Capital engagé, Mes paires, Comptes, Derniers trades) lisent S.reelBitvavo ; enveloppes de 07/02 comme 18c
- [ ] 19e : carte #reelHero retirée ; 18c : branche « RE virtuel » retirée
- [ ] HTML : script 19f + jeton 20261211a
- [ ] banc-reel-briques.js + G4 de banc-reglages-2 réécrit ; banc-reel.js vert
- [ ] sonde page réelle (playwright) : capture écran RE avant / après
- [ ] relecture adverse (agent séparé)
- [ ] ETAT + PASSATION, banc-all LIVRABLE, squash sur main, push, DOC_V raw + Pages, serveur (aura_etat)

## Données
- statut réel lu le 11/12 01:06 UTC (*app*, aura_lire S reelBitvavo) : lié, armé (08/12), K.eur 220 (sans K.val), EUR 81, USDC 151,988698, valeur 222,15, pos {}, mises USDC 21,6 / EUR 19,9.
