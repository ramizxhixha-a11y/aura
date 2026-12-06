# [GO JOUR · 06/12/2026] MESURE : de combien une bougie du jour bouge-t-elle plus qu'une bougie de 15 min, sur les 11 paires de l'EV ?
# Sert de SOURCE au facteur d'échelle des sorties (02 _tfScale) : la loi de diffusion √(durée) (marche aléatoire) prédit √96 = 9,80 entre
# 15 min et 1 jour. On la vérifie sur les vraies bougies Binance (API publique data-api.binance.vision, bougies spot) du dernier an :
#   · étendue vraie (ATR) en % du close précédent, médiane par paire, pour 15 min, 1 h, 4 h (agrégées des 15 min) et 1 j ;
#   · corps |close − open| / open, médiane, comparé au coût d'un aller-retour (0,275 %, ETAT § 1) ;
#   · rapport mesuré / loi √(pas / 15 min), par paire et en médiane.
# Aucune règle de l'app n'est lue ici ; rien n'est retouché pour « faire passer ». Données hors dépôt.
# usage : python3 -I rejeu/mesure_jour.py <dossier données> [jours=365]
import json, math, os, statistics as st, sys, time, urllib.request

D = sys.argv[1]; JOURS = int(sys.argv[2]) if len(sys.argv) > 2 else 365
PAIRES = "BTC ETH XRP SOL DOGE ADA AVAX LINK DOT PEPE BNB".split()
API = "https://data-api.binance.vision/api/v3/klines"
FIN = (int(time.time() * 1000) // 86400000) * 86400000          # minuit UTC d'aujourd'hui : rien de la journée en cours
DEBUT = FIN - JOURS * 86400000
COUT = 0.275

def charge(sym, iv, pas_ms):
    f = os.path.join(D, f"{sym}-{iv}-{DEBUT}-{FIN}.json")
    if os.path.exists(f): return json.load(open(f))
    out, t = [], DEBUT
    while t < FIN:
        u = f"{API}?symbol={sym}USDT&interval={iv}&startTime={t}&endTime={FIN - 1}&limit=1000"
        for essai in range(4):
            try:
                r = json.load(urllib.request.urlopen(u, timeout=30)); break
            except Exception:
                time.sleep(2 + essai * 3)
        else: raise SystemExit("réseau : " + u)
        if not r: break
        out += [[k[0], float(k[1]), float(k[2]), float(k[3]), float(k[4])] for k in r]
        t = r[-1][0] + pas_ms
    json.dump(out, open(f, "w")); return out

def agrege(k15, n):            # n bougies de 15 min → une (alignées sur minuit UTC)
    out, cur = [], None
    for ts, o, h, l, c in k15:
        b = ts - (ts % (n * 900000))
        if cur is None or cur[0] != b:
            if cur: out.append(cur)
            cur = [b, o, h, l, c, 1]
        else:
            cur[2] = max(cur[2], h); cur[3] = min(cur[3], l); cur[4] = c; cur[5] += 1
    if cur: out.append(cur)
    return [k[:5] for k in out if k[5] == n]          # bougies complètes seulement

def mesures(k):
    tr, corps = [], []
    for i in range(1, len(k)):
        pc = k[i - 1][4]; _, o, h, l, c = k[i]
        if pc <= 0 or o <= 0: continue
        tr.append(max(h - l, abs(h - pc), abs(l - pc)) / pc * 100)
        corps.append(abs(c - o) / o * 100)
    return st.median(tr), st.median(corps), len(tr)

res = {}
for p in PAIRES:
    k15 = charge(p, "15m", 900000)
    k1d = charge(p, "1d", 86400000)
    if len(k15) < 1000 or len(k1d) < 30: print(p, "données courtes", len(k15), len(k1d)); continue
    res[p] = {"15m": mesures(k15), "1h": mesures(agrege(k15, 4)), "4h": mesures(agrege(k15, 16)), "1j": mesures(k1d)}

print(f"Période : {time.strftime('%Y-%m-%d', time.gmtime(DEBUT/1000))} → {time.strftime('%Y-%m-%d', time.gmtime(FIN/1000))} ({JOURS} j), 11 paires de l'EV, bougies spot Binance")
print("paire  ATR%15m  ATR%1h  ATR%4h  ATR%1j | corps%15m corps%1j | 1j/15m mesuré (loi 9,80) · 1h (loi 2) · 4h (loi 4)")
rap = {"1h": [], "4h": [], "1j": []}
for p, m in res.items():
    a = {tf: m[tf][0] for tf in m}
    r1h, r4h, r1j = a["1h"] / a["15m"], a["4h"] / a["15m"], a["1j"] / a["15m"]
    rap["1h"].append(r1h); rap["4h"].append(r4h); rap["1j"].append(r1j)
    print(f"{p:5s}  {a['15m']:6.3f}  {a['1h']:6.3f}  {a['4h']:6.3f}  {a['1j']:6.2f} | {m['15m'][1]:8.3f} {m['1j'][1]:7.2f} | {r1j:5.2f} · {r1h:4.2f} · {r4h:4.2f}")
for tf, loi in (("1h", 2.0), ("4h", 4.0), ("1j", math.sqrt(96))):
    md = st.median(rap[tf])
    print(f"médiane {tf}/15m : mesuré {md:.2f} · loi √ {loi:.2f} · écart {100 * (md / loi - 1):+.1f} % · min {min(rap[tf]):.2f} max {max(rap[tf]):.2f}")
c15 = st.median([m['15m'][1] for m in res.values()]); c1j = st.median([m['1j'][1] for m in res.values()])
a15 = st.median([m['15m'][0] for m in res.values()]); a1j = st.median([m['1j'][0] for m in res.values()])
print(f"coût d'un aller-retour {COUT} % : {100 * COUT / a15:.0f} % de l'étendue d'une bougie de 15 min ({a15:.3f} %), {100 * COUT / a1j:.1f} % de celle d'un jour ({a1j:.2f} %)")
print(f"corps médian : 15 min {c15:.3f} % · 1 j {c1j:.2f} %")
