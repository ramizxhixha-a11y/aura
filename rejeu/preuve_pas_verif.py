# [GO RECHERCHE 1 H / 4 H · 17/12/2026] Vérification refaite SANS le code de l'app : 2 000 trades virtuels tirés par rejeu/preuve_pas.js --echantillon
# sont recalculés ici à partir des seules règles écrites (03 _thNote / _thWalk, dites en clair) et des bougies brutes préparées :
#   entrée = clôture de la bougie du pas qui vient de se fermer (tc) ; sortie à l'horizon h = clôture de la bougie qui commence à tc + h × pas ;
#   perte max = cap (2 × échelle 18d) touchée sur un plus bas (LONG) / plus haut (SHORT) d'une bougie entre tc et la sortie comprise → −cap − coût ;
#   sinon sens × mouvement − coût (coût Bitvavo de la paire, lu dans l'échantillon : 10e6 _coutRePct). Arrondi à 4 décimales comme 03.
# usage : python3 -I rejeu/preuve_pas_verif.py <dossier préparé> <echantillon.json>
import sys, os, json
D, E = sys.argv[1], json.load(open(sys.argv[2]))
F, CAP = E['F'], E['cap']
bars = {}
def barres(p):
    if p in bars: return bars[p]
    k = json.load(open(os.path.join(D, p.split('/')[0] + '.json')))['k']
    out = {}
    for r in k:
        t = r[0] // F * F
        b = out.get(t)
        if b is None: out[t] = [r[1], r[2], r[3], r[4]]
        else: b[1] = max(b[1], r[2]); b[2] = min(b[2], r[3]); b[3] = r[4]
    bars[p] = out
    return out
ecarts, n = 0, 0
for t in E['trades']:
    B = barres(t['p']); tc, d, h = t['tc'], t['d'], t['h']
    px = B[tc - F][3]
    sortie = tc + h * F
    touche = False
    u = tc
    while u <= sortie:
        o, hi, lo, c = B[u]
        if u == tc: lo, hi = min(lo, px), max(hi, px)   # bougie d'entrée : ses extrêmes d'après l'entrée (entrée à son ouverture ≈ px)
        adv = (px - lo) / px * 100 if d > 0 else (hi - px) / px * 100
        if adv >= CAP: touche = True; break
        u += F
    net = round((-CAP - t['cout']) * 10000) / 10000 if touche else round((d * (B[sortie][3] - px) / px * 100 - t['cout']) * 10000) / 10000
    n += 1
    if abs(net - t['net']) > 1.5e-4: ecarts += 1; print('écart', t, net) if ecarts <= 5 else None
print(f"{E['pas']} : {n} trades recalculés sans le code de l'app · écarts {ecarts}")
sys.exit(1 if ecarts else 0)
