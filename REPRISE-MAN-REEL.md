# REPRISE — go MAN réel (Rams 12/12/2026 13:46 « go MAN réel ») — branche `travail/man-reel`

But (SUIVI S12, registre n° 126 / 130) : l'achat À LA MAIN en RE = un VRAI ordre Bitvavo signé de la tablette de Rams, séparé des achats d'AURA.

## Conception (lue dans le code le 12/12, base 360e41d)
- Fiche MAN (écran, RE) → 10e `_openManTrade` → `_auraReel.acheter` (19e) → ordre SIGNÉ « reel » `{ action:'acheter', m, mise, tpPct, slPct, perteMaxPct, dureeMin }` (19b).
- Page du serveur : 19b recevoir (vérifie) → 19e deposer → 19g `demanderMain` (E.main[paire], JAMAIS dans `bots.ouvrir`) + TEXTE signé remis au lanceur.
- Lanceur `serveur/reel.js` : revérifie la signature, `acheterMain` — tablette qui a lié la clé seulement, ordre < 2 min, marché de la liste, pas de position sur
  le marché, mise ≥ 8 et ≤ solde libre ; PAS besoin d'ARMÉ ni d'AUTO (la signature de Rams est le geste) ; `E.pos[m].main = true` ; refus → `E.refus[id]`.
- 19g rapprocher : `pos[m].main` → position `auto:false` (TP / SL / consignes de la fiche, régime fiscal normal), les bots ne la ferment pas ; ✕ / TP / SL /
  consignes → vente réelle (chemin existant) ; ventes notées `main`, `bilanMain` (part à la main du bilan).
- 09c : en RE, l'emplacement des bots ne compte que LEURS positions (une position de Rams ne prend pas leur place).

## Étapes
- [ ] 1. serveur/reel.js (acheter, main, bilanMain)
- [ ] 2. js/19g (demanderMain, creer main), js/19e (acheter, deposer, suivi écran), js/19b (args, resume), js/10e (fiche MAN → RE), js/02 (texte), js/09c (emplacement)
- [ ] 3. banc-man-reel.js (vrai exécuteur + vraie page + faux Bitvavo, témoins) ; bancs existants verts
- [ ] 4. relecture par un agent séparé (argent réel)
- [ ] 5. jeton 20261212a, retouche_enregistre, SUIVI / ETAT / PASSATION, banc-all LIVRABLE, squash sur main, push
- [ ] 6. preuve sur l'app : aura_etat (3 appareils à la version), aura_verifier_re ; l'achat réel lui-même = le geste de Rams
- [ ] 7. (étape suivante si la conversation tient) téléphone : délégation signée par la tablette

## Commandes
`node banc-man-reel.js` · `node banc-re-bots.js` · `node banc-reel.js` · `node banc-ordres.js` · `node banc-all.js` (≈ 15 min)
