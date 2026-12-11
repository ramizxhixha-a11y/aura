# SUIVI-RAMS — chaque ordre de Rams, point par point, à vie — token `20261211c`

Rams (11/12/2026 03:34) : « Je veux un suivi strict et point par point de ta part à vie. Tu ne peux pas passer ton temps à recommencer et me demander sans cesse sans comprendre la logique du système, ce pourquoi il existe. »

**Règle** (CLAUDE.md § 0b, vérifiée par `banc-all.js`) : chaque ordre de Rams entre ICI le jour même, dans SES mots, avec un état — **FAIT** (preuve et sa source), **EN COURS** (mission, branche), **NON FAIT** (pourquoi, et ce qui le débloque). Ce fichier est lu au démarrage de chaque session, AVANT toute réponse ; un ordre n'en sort jamais sans être FAIT avec sa preuve sur l'app réelle. La réponse à Rams reprend ses points un par un, dans cet ordre. Un ordre déjà donné ne lui est jamais redemandé. FAIT depuis plus de 30 jours : déplacé dans `rejeu/suivi-archive.md`, jamais effacé.

## Ordres ouverts (à reprendre en premier)
- **S3** · 11/12 02:39 · « Dans le RE je ne veux pas du virtuel, c'est le principe » → **NON FAIT** · les bots du RE comptent encore sur un portefeuille virtuel de 1 145,42 $ et l'argent réel suit la poche tendance (*app* 11/12 02:16 UTC) ; mission go RE bots, branche `travail/re-bots`, `REPRISE-RE-BOTS.md` ; finie quand `aura_verifier_re` dit OUI, écran RE ouvert.
- **S1b** · 11/12 02:02 · « aura réel est censé afficher les données de Bitvavo aux boutons et briques prévus » (le reste de l'écran RE) → **NON FAIT** · encore virtuels (*app* tablette 11/12) : cartes « Paramètres & Analyse », Réglages rapides, Santé, fiche MAN, Journal, Fiscal, DAO, Agents ; traités par go RE bots (étape E3).
- **S9** · 11/12 03:34 · « L'affichage c'est du bricolage de ta part » → **NON FAIT** · exact (*code*) : `js/19f` repeint par-dessus les rendus de 07 au lieu de faire lire Bitvavo au RE à la source ; remède = go RE bots E3 (le RE lit Bitvavo, 19f retiré).
- **S8b** · 11/12 03:34 · « GSM et tablette n'est pas coordonné » (le reste) → **NON FAIT** · chaque écran calcule encore SEUL RSI, volume 24 h et mise des cartes (*app* 11/12 : BTC RSI 61 sur la tablette, 48 sur le téléphone ; MISE 30 $ / 0 $) ; icônes de l'en-tête dessinées par la police de chaque appareil (⏸ bleu / jaune) ; thème jour / nuit propre à chaque appareil. Remède : les écrans affichent les valeurs calculées par le SERVEUR (mission « go écrans miroir »).
- **S12** · 07/12 · « les achats AUTO d'AURA et mes achats manuels sont deux choses différentes » → **NON FAIT** · registre n°126 ; à traiter avec la fiche MAN du RE (go RE bots).
- **S13** · 06/12 (instructions du projet) · « le système n'est pas performant et rentable … trouver le moyen adéquat » → **EN COURS** · sujet permanent ; 07/12 (*test*) : aucun gain prouvé des bots après frais Bitvavo au pas du jour ; la tendance longue passe sa porte.

## Ordres faits (preuve)
- **S1** · 11/12 02:02 · « aura réel est censé afficher les données de Bitvavo aux boutons et briques prévus » (accueil) → **FAIT** · *app* : tablette (fiche 02:31 UTC) et téléphone (fiche 02:28 UTC) en RE : « TON ARGENT · BITVAVO 222,06 € », Capital engagé, Mes paires, Comptes sur Bitvavo ; photos de Rams 03:28–03:30.
- **S2** · 11/12 02:02 · « tu reviens ajouter 222 euro » (pas d'ajout à côté) → **FAIT** · carte à part retirée (*app* : absente des deux écrans).
- **S4** · 11/12 02:39 · « mettre à jour le connecteur aura, le faire évoluer » → **FAIT** · 1.4.0 en ligne (*app* : `aura_etat` rend la ligne ARGENT RÉEL ; Vercel « Deployment has completed ») ; `aura_verifier_re` à appeler dès la prochaine session (pas encore listé dans la session du 11/12).
- **S5** · 11/12 02:39 · « crée des skills pour ne plus faire n'importe quoi ou à moitié et cela doit suivre » → **FAIT** · `aura8-livraison` enregistré (vu dans la session) ; `aura8-mission` (§ 0 la base) proposé par carte : enregistrement par Rams non confirmé.
- **S6** · 11/12 02:43 · « tu oublies la base de la raison de création d'AURA » → **FAIT** · `CLAUDE.md` § 0, relu à chaque session.
- **S7** · 11/12 02:46 · « pourquoi tu poses des questions que tu sais déjà » → **FAIT** · règle permanente (`CLAUDE.md` § 0) : décider, dire en une ligne.
- **S8** · 11/12 03:34 · « GSM et tablette n'est pas coordonné et mis à jour » (version, chrono, barre tendance) → **FAIT** · 20261211c : un écran en retard d'une version se recharge seul ; le chrono de l'en-tête est celui du serveur ; compteurs « Tendance longue » peints barre fermée (*test* `banc-lien.js`, vrai lien, témoin : le code d'avant). Preuve *app* : voir la section PASSATION du 11/12.
- **S10** · 11/12 03:34 · « Je veux un suivi strict et point par point de ta part à vie » → **FAIT** · ce fichier ; `banc-all.js` BLOQUE sans lui ; lu au démarrage (`CLAUDE.md`) ; servi par le connecteur (`aura_regles`).
- **S11** · 11/12 03:34 · « tu ne peux pas passer ton temps à recommencer et me demander sans cesse » → **FAIT** · règle permanente : ce fichier se lit avant toute réponse, un ordre déjà donné n'est pas redemandé.

Ordres d'avant le 11/12 : règles en vigueur dans `ETAT-AURA8.md` § 2, défauts ouverts § 3 ; ils entrent ici dès qu'une session les touche.
