# [GO RECHERCHE 1 H / 4 H · 17/12/2026] Aligne les grilles préparées par rejeu/talent_prep.py pour rejeu/talent.js (qui exige des grilles identiques) :
# chaque paire est coupée au DÉBUT commun (la cotation la plus tardive : PEPE, 05/05/2023) et à la FIN commune ; la grille 15 min doit alors être
# continue (aucun trou) — sinon arrêt, rien n'est bouché ni inventé. Écrit dans le même dossier (fng.json inchangé). C'est l'alignement que go preuve
# (07/12) a fait à la main (« grilles alignées sur la cotation de PEPE, trou Binance du 24/03/2023 exclu »), désormais écrit.
# usage : python3 -I rejeu/talent_aligne.py <dossier préparé>
import sys, os, json
D = sys.argv[1]
PAIRS = ['BTC', 'ETH', 'XRP', 'SOL', 'DOGE', 'DOT', 'ADA', 'AVAX', 'LINK', 'BNB', 'PEPE', 'EUR']
M15 = 900000
d = {p: json.load(open(os.path.join(D, p + '.json'))) for p in PAIRS}
t0 = max(d[p]['k'][0][0] for p in PAIRS)
t1 = min(d[p]['k'][-1][0] for p in PAIRS)
for p in PAIRS:
    k, x = d[p]['k'], d[p]['x']
    assert len(k) == len(x), p
    i0 = next(i for i, r in enumerate(k) if r[0] >= t0)
    i1 = max(i for i, r in enumerate(k) if r[0] <= t1)
    k, x = k[i0:i1 + 1], x[i0:i1 + 1]
    trous = [k[i][0] for i in range(1, len(k)) if k[i][0] - k[i - 1][0] != M15]
    if trous or k[0][0] != t0 or k[-1][0] != t1:
        sys.exit(f'{p} : grille trouée après alignement ({len(trous)} trou(s), premier {trous[:1]})')
    d[p]['k'], d[p]['x'] = k, x
    with open(os.path.join(D, p + '.json'), 'w') as f:
        json.dump(d[p], f, separators=(',', ':'))
    print(f'{p} : {len(k)} bougies 15 min, {k[0][0]} → {k[-1][0]}')
