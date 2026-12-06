# REPRISE — go correction (suite, 07/12/2026 00:54 : « Ça me semble bidon les chiffres des cartes −40 % »)
Branche `travail/correction-24h`, base main 54721bd. Jeton visé : `20261207a`.
- Cause (*app* serveur 07/12 00:00 UTC) : BTC pnl24h −40 ; vrai 24 h +8 % (CoinGecko). 08 `_projectRealCandles` écrivait la variation des 60 bougies = 60 JOURS au pas du jour (EV).
- [x] 08 : fenêtre > 24 h → plus d'écrasement ; 09f2 / 09f3 : `_abChg24` ; banc-pnl24h-jour.js 4/4
- [ ] relecture par un agent séparé (/home/claude/runs/relecture-pnl24h.md)
- [ ] jeton, retouche (rejeu/retouche_enregistre.py 54721bd correction-24h …), ETAT, PASSATION, banc-all, main, vérif serveur (pont.js lire S pairStates.BTC/USDT)
