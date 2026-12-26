# SUIVI-RAMS — chaque ordre de Rams, point par point, à vie — token `20261219d`

Rams (11/12/2026 03:34) : « Je veux un suivi strict et point par point de ta part à vie. Tu ne peux pas passer ton temps à recommencer et me demander sans cesse sans comprendre la logique du système, ce pourquoi il existe. »

**Règle** (CLAUDE.md § 0b, vérifiée par `banc-all.js`) : chaque ordre de Rams entre ICI le jour même, dans SES mots, avec un état — **FAIT** (preuve et sa source), **EN COURS** (mission, branche), **NON FAIT** (pourquoi, et ce qui le débloque). Ce fichier est lu au démarrage de chaque session, AVANT toute réponse ; un ordre n'en sort jamais sans être FAIT avec sa preuve sur l'app réelle. La réponse à Rams reprend ses points un par un, dans cet ordre. Un ordre déjà donné ne lui est jamais redemandé. FAIT depuis plus de 30 jours : déplacé dans `rejeu/suivi-archive.md`, jamais effacé.

## Ordres permanents (valent pour chaque livraison, à vie)
- **S14** · 11/12 04:03 · « à retenir pour toujours : tout ce que tu fais doit être mis à jour sur tous les appareils » → **EN COURS** · règle (`CLAUDE.md` § 0b) : une livraison n'est finie que quand `aura_etat` montre CHAQUE appareil à la version du serveur ; un écran en retard se recharge seul. Revérifié à chaque livraison.
- **S15** · 11/12 04:03 · « au lieu de me raconter non fait, fais-le » → **EN COURS** · règle (`CLAUDE.md` § 0b) : un ordre ouvert se TRAITE avant toute autre chose ; la réponse dit ce qui est fait ; reste : S9 (19f dans 07).
- **S17** · 11/12 05:47 · « tu exécutes une commande que je demande et tu ressors avec 20 commandes derrière qui ne vont pas et qui ne sont pas faites » → **EN COURS** · règle (`CLAUDE.md` § 0b) : l'ordre du jour d'abord ; les anciens ouverts : UNE ligne à la fin. Redit le 12/12 (S24).
- **S18** · 11/12 05:48 · « Je ne veux plus entendre tu as raison » → **EN COURS** · règle permanente : aucune formule d'accord ou d'excuse ; la réponse commence par ce qui est fait. Passe FAIT quand Rams ne le redit plus.
- **S22** · 11/12 20:35 · « Tu es un stratège, si tu vois incohérence dis-le » → **EN COURS** · règle permanente : toute incohérence vue dans une règle ou une demande est DITE avant d'exécuter, avec son remède. Passe FAIT quand Rams ne le redit plus.
- **S24** · 12/12 15:02 · « tu ne respectes pas ce qui était prévu et les principes du système … tu reviens me dire cela fonctionne avec 15 choses supplémentaires qui ne fonctionnent pas » → **EN COURS** · règle (`CLAUDE.md` § 0b) : l'ordre du jour et sa preuve, rien d'autre ; hors ordre → registre de l'ETAT.
- **S27** · 12/12 19:21 · « Je veux des liens direct […] tu ne retiens rien sur la manière que je travail » → **EN COURS** · règle permanente (`CLAUDE.md` § 0b) : un lien direct, cliquable, pour tout ce que Rams doit ouvrir. Passe FAIT quand Rams ne le redit plus.
- **S28** · 12/12 20:33 · « tu touche ma page home sans mon aprobation … tu dois chercher l'endroit prévu pour chaque chose » → **EN COURS** · règle permanente (`CLAUDE.md` § 0b) ; barre « Réveil » passée dans Outils Avancés (archive).

## Ordres ouverts (à reprendre en premier)
- **S61** · 19/12 15:35 · « dès que j'ouvre la paire qui m'intéresse … la synchro des prix ne se fait pas … fluide rapide » → **EN COURS** · 20261219d : échelle saine, paire ouverte sans attente, prix du haut = la bougie ; *test* banc 14/14. RESTE : vu sur tes écrans.
- **S60** · 19/12 12:25 · « pas intuitif … le moins et le plus … zoomer avec mes doigts … aller avant et après ces dates … défilement » → **EN COURS** · 20261219c, TradingView ; vu sur ton GSM (ta capture 15:33) ; sa panne d'échelle = S61.
- **S59** · 19/12 10:56 · « … les grafike sont figés … l'intervale … red team » → **FAIT** · 19b : tablette (capture 12:17), GSM (*app* 11:55 UTC).
- **S58** · 19/12 01:53 · « … on manque pas ded oportunite … Red team » → **FAIT** · *test* `rejeu/cadence_tendance.py` : chaque jour = NON (z 0,58).
- **S57** · 19/12 01:20 · « … je veux … pourcentages indépendamment sur chaque mode » → **FAIT** · 20261219a, une part par mode ; *app* 19/12 09:53 UTC.
- **S56** · 19/12 00:42 · « Read team » (red team de go skills) → **EN COURS** · 2 relecteurs (Sonnet, Opus) : 2 + 2 bloquants vérifiés ; `rejeu/bilan.py` v2 (*test* `banc-bilan.js` 9/9, ancien 0/9, 9 mutants tués ; *app* = relecteurs). RESTE : corrections des 2 skills (carte).
- **S55** · 19/12 00:22 · « Go skills » → **FAIT** · `aura8-preuve`, `aura8-bilan` enregistrés ; corrigés par S56.
- **S54** · 19/12 00:13 · « Ok continue » (bilan des 7 premiers jours de l'EV au jour, le 26/12) → **FAIT** · *app* backup 26/12 09:18 UTC (`rejeu/bilan_ev_jour.py`, rapport claude/RAPPORT-BILAN-EV-JOUR-20261226.md) : EV −1,20 $ en 7,5 j ; 7 clôtures, LONG au coût Bitvavo +0,15 $ ; décisions des bots −1,30 %/trade à 1 j (contraire +0,50) ; rien de prouvé.
- **S53** · 19/12 00:06 · « Ok continue » (la sortie de l'EV au jour) → **FAIT** · rien à changer (`rejeu/sortie_ev.py`) ; 26/12 : modèle sans trailing ni anti-zombie de 07 (n° 167).
- **S52** · 19/12 00:00 · « Ok por ta prochaine mission go » (demi-mise de l'EV au jour) → **FAIT** · rien à changer (sonde_mise_ev).
- **S51** · 18/12 22:18 · « Fo argent ev » (go de la mission proposée : le plancher 0,30) → **FAIT** · 20261218c : la décision non muette des bots ouvre (10f) ; *app* 19/12 00:01 UTC.
- **S50** · 18/12 19:10 · « Go agent » (choix : « Mission proposée n° 151 ») → **FAIT** · 20261218b : veto volume sur bougies CLOSES ; *app* 19/12 : 0 veto.
- **S49** · 18/12 18:02 · « Je t'envoie pour verifier et metre de l'ordre pour affichages y des indication qui ne pas non plus depuis longtemps » (9 captures du panneau 🧠 Appris) → **EN COURS** · 20261218a : ① décide / ② mesure, dernière donnée sous chaque titre (⚠ figée > 3 j) ; *test* sonde 10/10. RESTE : vu sur ton GSM.
- **S48** · 17/12 03:27 · « Armer refuser. Je veux pouvoir armer depuis GSM pas seulement sur la tablettes, je veux pouvoir armer depuis tout appareil que je veux » → **FAIT** · 17c ; *app* 19/12 : ARMÉ depuis le 17/12, 0 erreur.
- **S47** · 17/12 02:11 · « Ok go plan » (plan du 17/12 : argent réel = tendance 28 j BTC/ETH/SOL/XRP) → **EN COURS** · étape 1 FAIT (*test* `rejeu/plan_tendance.py`) ; étape 2 livrée 20261217a (reel.js tendance ; EV au jour, EUR/USDT retirée). RESTE : 1er achat (*app* 21/12 : 4 tendances en baisse → rien) ; décision lundi 28/12 01:00 ; fiscal : comptable.
- **S45** · 16/12 17:32 · « Des ordres encore ouverts. C'est possible de les gérer un par un, étape par étape. » → **EN COURS** · faits : S41, S37, S32, S26, S25, S38 étape 5, S44, S12, S20 ; restent S23, écrans S9, S8b, S31 ; ton geste : S43, S12, S3, S1b ; bloqués : S42, S30.
- **S43** · 14/12 02:39 · « Mais j'aimerais faire la meme choses avec mon GSM comme la tablette » → **EN COURS** · 20261214c ; *app* 14/12 : tes 2 GSM autorisés (journal de l'exécuteur). RESTE : un achat du GSM vu sur Bitvavo.
- **S42** · 14/12 01:08 · « Faudrais zusdi voir le point pour short et long, dur bitvavo pk pas les deux » → **NON FAIT** · short RÉEL : Bitvavo n'ouvre pas la marge / le short par l'API (aide Bitvavo, 16/11/2026). Débloque : Bitvavo ouvre la marge à l'API.
- **S40** · 14/12 01:08 · « 1. L'AA invente sur ses propres pas, avec des vrai bougies reel … 2a. EV … l'envoi a RE … 4 quand cette procédure et prouver et ameliorer et verifier le RE peux alors commencer des trades reel sur bitvavo » → **EN COURS** · 20261214b (`js/12e`) ; le RE suit le Bot Tendance (S47). RESTE : 1re ✅ (*app* 26/12 : 0 prouvée, 📤 0).
- **S38** · 13/12 17:54 · « pour que cela ne soit pas un doublon … de 5 min à 1 jours … les modes AA et EV n'étudient pas les mêmes bougies … Fibonacci … organisation complète et coordonnée et évolutive » → **EN COURS** · étapes 1 à 3 livrées ; 4 RETIRÉE (S41) ; 5 LIVRÉE (20261216b, `js/12f`). NON FAIT : tenue, « pics > 2 % ».
- **S31** · 12/12 22:52 · « Dans l'entête tu me retires l'icône santé, calme, le point vert de l'auto, et RE en dessous du compteur ; le carré vert … doit être un point » → **EN COURS** · livré en 20261212e (*test* `banc-entete.js`). RESTE : l'en-tête vu sur tes deux écrans (archive).
- **S30** · 12/12 22:01 · « un sacré bordel l'organisation de l'appli … pas intuitif du tout » → **NON FAIT** · v1 et v2 refusées ; 22:39 : « Laisse tomber … je te dirai quoi, comment et où le placer moi-même ». 1er ordre précis = S31.
- **S23** · 11/12 22:46 · « … le bot Fibonacci peut faire la différence s'il comptait aussi dans les décisions des bots … évolutif en continu » → **EN COURS** · livré en 20261211h (`js/12c`) ; *app* 26/12 : 4 jugements, 0 paie, jamais du côté d'un trade ouvert. RESTE : un vote qui compte, sa 1re paie.
- **S3** · 11/12 02:39 · « Dans le RE je ne veux pas du virtuel, c'est le principe » → **EN COURS** · livré en 20261211e : décisions des bots du RE = VRAIS ordres Bitvavo ; *app* 12/12 : lié, ARMÉ. RESTE : le verdict OUI de `aura_verifier_re`, écran RE ouvert.
- **S1b** · 11/12 02:02 · « aura réel est censé afficher les données de Bitvavo aux boutons et briques prévus » (le reste de l'écran RE) → **EN COURS** · depuis 20261211e le RE lit Bitvavo à la SOURCE ; à voir sur tes écrans ; fiche MAN : S12.
- **S9** · 11/12 03:34 · « L'affichage c'est du bricolage de ta part » → **EN COURS** · cause retirée (chiffres du RE = Bitvavo à la source) ; RESTE : `js/19f` repeint l'accueil du RE (n° 131).
- **S8b** · 11/12 03:34 · « GSM et tablette n'est pas coordonné » (le reste) → **EN COURS** · go écrans miroir (20261213b) : la carte Analyse suit le serveur ; *app* 13/12 : deux écrans, mêmes chiffres d'argent. RESTE : la carte en EV / RE.
- **S13** · 06/12 (instructions du projet) · « le système n'est pas performant et rentable … trouver le moyen adéquat » → **EN COURS** · sujet permanent ; *test* : aucun gain prouvé des bots après frais Bitvavo ; la tendance 28 j passe ; 17/12 go plan : le RE suit le Bot Tendance (S47).

## Ordres faits (preuve)
- **S20** · 11/12 20:19 · « Seulement les bots votent pour une décision finale commune […] le bot récompense son ou ses disciples qui ont trouvé juste, 50 T$ max par résultat positif » (« Go disiples » 20:42) → **FAIT** · 20261211g (`js/12b`) ; *app* 26/12 : 1res paies le 19/12 00:35 UTC (arb, rescue), puis 22/12 (risk, arb) : 124,6 T$ ; disciples 15 justes / 26 faux depuis le 19/12.
- **S21** · 11/12 19:12 · « si on crée des skills pour mener Aura au top des applications » → **FAIT** · S55, skills enregistrés.
- **S5** · 11/12 02:39 · « crée des skills pour ne plus faire n'importe quoi ou à moitié » → **FAIT** · `aura8-livraison`, `aura8-mission`.
- **S6** · 11/12 02:43 · « tu oublies la base de la raison de création d'AURA » → **FAIT** · `CLAUDE.md` § 0.
- **S7** · 11/12 02:46 · « pourquoi tu poses des questions que tu sais déjà » → **FAIT** · règle permanente (`CLAUDE.md` § 0).
- **S10** · 11/12 03:34 · « Je veux un suivi strict et point par point de ta part à vie » → **FAIT** · ce fichier, à vie.
- **S11** · 11/12 03:34 · « tu ne peux pas passer ton temps à recommencer et me demander sans cesse » → **FAIT** · ce fichier avant toute réponse.

Ordres d'avant le 11/12 : `ETAT-AURA8.md` § 2 et § 3.
