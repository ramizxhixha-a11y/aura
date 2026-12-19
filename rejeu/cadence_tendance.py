# [GO CADENCE · 19/12/2026] RED TEAM DE LA CADENCE DU BOT TENDANCE — Rams (19/12 01:53) : « Pour la prochaine étape je me demande si on ne manque pas
# des opportunités en mettant à la main comme 21/12 ? Red team ». Le Bot Tendance (js/15, serveur/reel.js) ne décide qu'au LUNDI 00:00 UTC (porte du
# 06/10, rejouée le 07/12 et le 17/12) : une tendance 28 j qui monte un mardi attend jusqu'à 6 jours, une qui casse un mardi est tenue jusqu'au lundi.
# QUESTION : décider CHAQUE JOUR à 00:00 UTC (même signal, mêmes paires) rapporte-t-il plus, au coût Bitvavo, que décider le lundi ?
# RÈGLE ÉCRITE ET POUSSÉE AVANT LE CALCUL (cet en-tête, branche travail/cadence-tendance). Aucun code de l'app touché.
#  CE QUI EST DÉJÀ VU (dit) : les prix de 10/2018 → 11/2026 des 4 paires ont été lus le 06/10, le 07/12 et le 17/12 pour la règle du LUNDI (A du
#    plan : PASSE). La règle « chaque jour » n'a JAMAIS été calculée sur ces données. Le lundi est un choix du 06/10 (pré-enregistré), pas une mesure.
#  DONNÉES : bougies 1 h spot Binance (data.binance.vision) BTC, ETH, SOL, XRP / USDT, 08/2018 → 18/12/2026 ; P_d = ouverture de l'heure 00:00 UTC du
#    jour d (moteur de rejeu/plan_tendance.py, copié, non retouché) ; coût d'un côté = ½ aller-retour Bitvavo de la paire (js/10e6 COUT_RE_BITVAVO).
#  LES DEUX RÈGLES (LONG ou rien, mises égales K/4 par paire, non composées d'une semaine à l'autre, comme A) :
#    LUNDI  : signal s = signe(P_m / P_(m−28) − 1) au lundi m, LONG les jours m … m+6 si s > 0 (= A du plan, semaine par semaine) ;
#    CHAQUE JOUR : LONG le jour d si P_d / P_(d−28) − 1 > 0 (entrée et sortie au P_d du jour où le signe change).
#  MESURE : semaines complètes du lundi ; résultat net de la semaine = Σ des 4 paires / 4, chaque paire composée dans la semaine (position du jour ×
#    rendement P_(d+1)/P_d − 1), moins les coûts des changements de position du jour (comme C du plan) ; Δ = semaine CHAQUE JOUR − semaine LUNDI ;
#    z = moyenne(Δ) / (écart-type(Δ) / √semaines) — UNE SEMAINE = UNE PREUVE (les 4 paires bougent ensemble, CLAUDE.md 10b).
#    Lecture 1 : position du jour d = décision prise à P_d. Lecture 2 : un jour de retard pour les DEUX règles (décision de d appliquée à d+1).
#  SEUIL = quantile 95 % du z (lecture 1, jugement) dans 500 mondes où chaque rendement journalier change de signe au hasard (tendances détruites,
#    comme le test 1 du plan ; graine 20261219), jamais sous 1,645.
#  PÉRIODES : JUGEMENT 01/10/2018 → 30/09/2024 (6 années de octobre à septembre, moitiés avant / après le 01/10/2021) ; CONTRÔLE 01/10/2024 → 14/12/2026.
#  CRITÈRE — « CHAQUE JOUR » ADOPTÉE si TOUT tient : jugement z ≥ SEUIL en lecture 1 ET en lecture 2 ; jugement lecture 1 Σ Δ > 0 dans CHAQUE moitié ET
#    dans ≥ 4 des 6 années ; contrôle lecture 1 Σ Δ > 0. Sinon NON (le lundi reste). 1 essai : ≈ 5 % de fausse admission par la porte seule.
#  TÉMOINS (CLAUDE.md 10, skill aura8-preuve § 5) — sans eux, AUCUN verdict :
#    FIDÉLITÉ : la semaine LUNDI de ce rejeu = le moteur A du plan (evaluate, lecture 1) semaine par semaine, écart ≤ 1e-9 — sinon arrêt ;
#    DEVIN : « chaque jour » qui sait si le jour monte (LONG le jour d ⇔ P_(d+1) > P_d) doit être ADOPTÉ par la même porte ;
#    HASARD : « chaque jour » tiré au hasard (LONG avec la fréquence observée de CHAQUE JOUR sur la paire ; graine 20261219 + 1) doit rester NON.
#  CONSÉQUENCES (fixées avant) : ADOPTÉE → mission à part, sur le « go » de Rams : js/15 (poche) décide chaque jour à 00:00 UTC, même règle, mêmes
#    paires, mêmes parts q ; serveur/reel.js suit la poche comme aujourd'hui. NON → le lundi reste ; rien ne change à l'argent.
#  RAPPORTÉ hors verdict : net, trades, frais payés, pire baisse de chaque règle ; « toujours LONG » ; la règle du lundi ancrée sur chacun des 7 jours
#    de la semaine (le hasard du choix du lundi) ; jours gagnés à l'entrée et à la sortie ; mises au risque (B, 1/σ28) ; et MAINTENANT : le signal 28 j
#    au dernier jour connu pour les 4 paires (ce que « chaque jour » tiendrait aujourd'hui).
#  LIMITES (dites) : mises égales pour le verdict (l'argent réel mise q = 1/σ28 : rapporté) ; prix d'ouverture Binance à 00:00 UTC, pas l'heure exacte
#    d'achat de l'exécuteur ; pas de financement (LONG au comptant).
# usage : données (4 paires, 1 h) dans <dossier>/spot1h/ ; python3 -I rejeu/cadence_tendance.py <dossier> [--mondes 500]
# ---------------------------------------------------------------------------------------------------------------------------------------------
