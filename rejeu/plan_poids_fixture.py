# [GO PLAN · 17/12/2026] Fixture de banc-plan.js : pour quelques lundis, les 29 ouvertures journalières (P_(d−28) … P_d, moteur de rejeu/plan_tendance.py)
# des 4 paires du plan et la part q = (n / 4) × (1 / σ28) / Σ (1 / σ28) que la règle B du rejeu leur donne. js/15 (partDe) doit redonner ces parts
# sur ces ouvertures servies comme des bougies 1 j de Binance. usage : python3 -I rejeu/plan_poids_fixture.py <données portage> > banc-fixtures/plan-poids.json
import sys, os, io, zipfile, datetime, json
import numpy as np
D = sys.argv[1]; PAIRS = 'BTC ETH SOL XRP'.split(); NP = 4; DAY = 86400000
def T(s): return int(datetime.datetime.strptime(s, '%Y-%m-%d').replace(tzinfo=datetime.timezone.utc).timestamp() * 1000)
def rows(path):
    with zipfile.ZipFile(path) as z:
        for name in z.namelist():
            for line in io.TextIOWrapper(z.open(name), encoding='utf-8'):
                c = line.strip().split(',')
                if c and c[0][:1].isdigit(): yield c
DAY0 = T('2018-08-01'); NDAYS = (T('2026-12-01') - DAY0) // DAY
P = np.full((NDAYS, NP), np.nan)
for j, p in enumerate(PAIRS):
    o = {}
    for f in sorted(x for x in os.listdir(os.path.join(D, 'spot1h')) if x.startswith(p + 'USDT-1h-')):
        for r in rows(os.path.join(D, 'spot1h', f)):
            t = int(r[0]); t = t // 1000 if t > 1e14 else t; o[t] = float(r[1])
    for d in range(NDAYS):
        if DAY0 + d * DAY in o: P[d, j] = o[DAY0 + d * DAY]
out = []
for s in ('2020-06-01', '2021-05-03', '2024-03-04', '2026-11-02'):
    d = (T(s) - DAY0) // DAY
    LP = np.log(P[d - 28:d + 1])
    sg = np.std(np.diff(LP, axis=0), axis=0, ddof=1)
    ok = np.isfinite(sg) & (sg > 0)
    inv = np.where(ok, 1 / np.where(ok, sg, 1), 0)
    q = np.where(ok, (ok.sum() / NP) * inv / inv.sum(), 1 / NP)
    out.append({ 'w': T(s), 'opens': { p + '/USDT': [None if not np.isfinite(x) else float(x) for x in P[d - 28:d + 1, j]] for j, p in enumerate(PAIRS) },
                 'sigma': { p + '/USDT': (float(sg[j]) if ok[j] else None) for j, p in enumerate(PAIRS) }, 'q': { p + '/USDT': float(q[j]) for j, p in enumerate(PAIRS) } })
print(json.dumps({ 'source': 'rejeu/plan_poids_fixture.py (go plan, 17/12/2026) sur les archives Binance spot 1 h', 'lundis': out }, ensure_ascii=False))
