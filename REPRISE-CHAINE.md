# REPRISE — go chaîne (S40, Rams 14/12 01:08) — branche `travail/chaine`

Ordre de Rams (dans ses mots) :
1. L'AA invente sur ses propres pas, avec de vraies bougies. 2. L'EV idem. 3. Le RE idem.
1a. AA crée sa meilleure stratégie, la prouve, l'envoie à l'EV.
2a. EV crée sa meilleure en fusionnant la sienne et celle de l'AA → améliorée, solide, prouvée → l'envoie au RE.
3a. RE crée sa meilleure en fusionnant la sienne et celle de l'EV → améliorée, solide, prouvée.
4. Quand la procédure est prouvée, améliorée et vérifiée, le RE peut trader en réel sur Bitvavo.
+ long ET short (« pk pas les deux ») — Bitvavo : pas de marge / short par l'API (aide Bitvavo, maj 16/11/2026) → short réel impossible aujourd'hui.

Plan (module `js/12e-chaine.js`, après 12d) :
- [ ] a · enregistreur : chaque décision non muette des bots (12b ps._bd, |C| ≥ 0,03), une par bougie close, dans chaque mode, à SON pas (AA : pas de la paire ; EV : 1j ; RE : 5m), entrée au dernier prix réel ; jugée par 03 `_thWalk` (coût 0 → brut) aux horizons TH_HZ, perte max = celle du vrai trade (10f) ; AA → note aussi rien d'autre.
- [ ] b · meilleure stratégie de chaque mode par paire · sens : (pas, tenue H ∈ TH_HZ, conviction ≥ niveau TH_TOP) rejouée comme le RE la jouerait (une position à la fois par paire), au coût Bitvavo de la paire, prouvée par 03 `_fitProven` (12d prouvee).
- [ ] c · AA prouvée → envoyée à l'EV ; EV fusionne (tenue / conviction de l'une ou l'autre, + accord de l'AA) → la meilleure prouvée → envoyée au RE ; RE fusionne (+ accord de l'EV) → proposée ; VÉRIFIÉE quand prouvée aussi sur ses décisions NOUVELLES.
- [ ] d · 10f : le RE n'ouvre en réel QUE par la chaîne vérifiée (LONG : Bitvavo au comptant) ; tenue H (np._thX), perte max ; retient le net réel (erreur retenue).
- [ ] e · 09b1 / 09b2 / manifeste (S.bdChaine), HTML (script + jeton), banc-chaine, sonde sur un état réel, relecture séparée, ETAT / SUIVI / PASSATION, banc-all LIVRABLE, push, appareils.
