# [GO TENDANCE · 07/12/2026] PORTE TENDANCE AU COÛT BITVAVO — « Go tendence » (Rams 07/12 20:15). Copie du moteur de rejeu/tendance_longue.py
# (fichier déjà joué le 06/10, NON retouché) avec SON en-tête, écrit et poussé AVANT tout calcul sur ces données. Rien ne sera retouché pour
# « faire passer ».
#  QUESTION : la règle de la voix tendance longue (signe du rendement 28 j au lundi 00:00 UTC, tenu jusqu'au retournement — exactement celle de
#    la porte du 06/10 et de js/15-voix-tendance.js) est-elle une base pour l'ARGENT RÉEL, telle que le RE pourrait la jouer : au COMPTANT chez
#    Bitvavo (LONG ou rien : pas de vente à découvert), à SES frais par paire ?
#  CE QUI EST DÉJÀ VU (dit) : toute la période 10/2018 → 09/2026 a été lue le 06/10 (deux sens, barème 0,13 %/côté : z 2,83, fragile sans
#    2020-21 ; « LONG ou rien » rapporté hors verdict). Seuls 10/2026 → 11/2026 sont neufs. Ce n'est donc PAS une preuve neuve du timing : c'est
#    le jugement de la forme jouable au réel, au vrai coût. En EV (12/11) : +224,70 $ sur 12 fermetures (déjà dit, hors verdict).
#  CHANGEMENTS (seulement) : (1) coût d'un côté = la moitié de l'aller-retour Bitvavo de la paire (10e6 COUT_RE_BITVAVO, lu dans le fichier) ;
#    (2) variante jugée = « LONG ou rien » (signal −1 → à plat ; coût à chaque entrée / sortie) ; deux sens rapportés pour comparaison ;
#    (3) contrôle étendu au 30/11/2026 (années C1 10/2024–09/2025, C2 10/2025–11/2026) ; (4) graine des mondes 20261207 ; (5) sans financement.
#  TEST 1 (timing, sait-elle quelque chose au-delà de la dérive ?) : z du « LONG ou rien » contre ses témoins décalés (même moteur) ≥ SEUIL
#    (quantile 95 % de 500 mondes témoins du « LONG ou rien », jamais sous 1,645) ET brut > 0 dans ≥ 4 des 6 années, dans les deux lectures.
#  TEST 2 (argent, au coût Bitvavo) : net total > 0 sur le jugement avec ≥ 30 trades ET net > 0 dans ≥ 4 des 6 années, deux lectures.
#  CONTRÔLE : net > 0 sur 10/2024 → 11/2026, lecture 1.
#  VERDICT : PASSE = TEST 1 ET TEST 2 ET CONTRÔLE (forme LONG ou rien). PASSE = base possible pour l'argent réel du RE (mission à part, « go ») ;
#    sinon NE PASSE PAS. Rapporté hors verdict : « toujours LONG » au même coût, deux sens, par paire, trades (durée, gagnants).
# usage : sh rejeu/portage_get.sh <données> 2018-08 2026-11 ; python3 -I rejeu/tendance_bitvavo.py <données> [--mondes 500]
# ---------------------------------------------------------------------------------------------------------------------------------------------
import sys, os, io, json, zipfile, math, datetime, time
import numpy as np

ARGS = sys.argv[1:]
D = next((a for a in ARGS if not a.startswith('--')), 'donnees')
def opt(k, d):
    return ARGS[ARGS.index(k) + 1] if k in ARGS else d
N_MONDES = int(opt('--mondes', 500)); GRAINE = int(opt('--graine', 20261207))
PAIRS = 'BTC ETH XRP SOL DOGE DOT ADA AVAX LINK BNB PEPE'.split()
NP = len(PAIRS); DAY = 86400000
SIDE_B = 0.0008
# coût d'UN côté chez Bitvavo, par paire = la moitié de l'aller-retour de 10e6 COUT_RE_BITVAVO (2 × taker + écart), lu dans le fichier (source unique)
import re as _re
_t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', '10e6-frais-slippage.js'), encoding='utf-8').read()
def _ar(p):
    m = _re.search(r"'" + p + r"/USDT':\s*\['[A-Z]+-[A-Z]+',\s*([0-9.]+),\s*([0-9.]+),\s*([0-9.]+)\]", _t)
    if not m: raise SystemExit('10e6 : pas de coût Bitvavo pour ' + p)
    tk, e1, e2 = map(float, m.groups()); return (2 * tk + max(e1, e2)) / 100
SIDE_A = np.array([_ar(p) / 2 for p in PAIRS])   # un côté, en fraction, par paire (le moteur l'applique colonne par colonne)
def T(s): return int(datetime.datetime.strptime(s, '%Y-%m-%d').replace(tzinfo=datetime.timezone.utc).timestamp() * 1000)
def iso(ms): return datetime.datetime.fromtimestamp(ms / 1000, datetime.timezone.utc).strftime('%d/%m/%Y')
J0, J1 = T('2018-10-01'), T('2024-10-01')          # jugement : lundis dans [J0, J1)
C0, C1 = T('2024-10-01'), T('2026-12-01')          # contrôle (étendu : 10–11/2026 jamais lus)
ANS = [(T(f'{y}-10-01'), T(f'{y + 1}-10-01')) for y in range(2018, 2024)]
ANS_C = [(T('2024-10-01'), T('2025-10-01')), (T('2025-10-01'), T('2026-12-01'))]

def rows(path):
    with zipfile.ZipFile(path) as z:
        for name in z.namelist():
            for line in io.TextIOWrapper(z.open(name), encoding='utf-8'):
                c = line.strip().split(',')
                if c and c[0][:1].isdigit(): yield c

# ---- prix du jour P_d (règle de l'en-tête) ----
t_load = time.time()
DAY0 = T('2018-08-01'); NDAYS = (T('2026-12-01') - DAY0) // DAY
P = np.full((NDAYS, NP), np.nan); LIVE = np.full(NP, np.nan)
for j, p in enumerate(PAIRS):
    files = sorted(f for f in os.listdir(os.path.join(D, 'spot1h')) if f.startswith(p + 'USDT-1h-'))
    o, c = {}, {}
    for f in files:
        for r in rows(os.path.join(D, 'spot1h', f)):
            t = int(r[0]); t = t // 1000 if t > 1e14 else t
            o[t] = float(r[1]); c[t] = float(r[4])
    first = min(o); fm = datetime.datetime.fromtimestamp(first / 1000, datetime.timezone.utc)
    mstart = T(f'{fm.year}-{fm.month:02d}-01')
    LIVE[j] = mstart if first == mstart else T(f'{fm.year + (fm.month == 12)}-{fm.month % 12 + 1:02d}-01')
    ts = np.array(sorted(o)); cl = np.array([c[t] for t in ts])
    for d in range(NDAYS):
        td = DAY0 + d * DAY
        if td < LIVE[j]: continue
        if td in o: P[d, j] = o[td]; continue
        k = np.searchsorted(ts, td) - 1                 # dernière bougie ouverte avant td
        if k >= 0 and ts[k] >= td - DAY: P[d, j] = cl[k]
FUND = {}
for p in PAIRS:
    sym = ('1000PEPE' if p == 'PEPE' else p) + 'USDT'; L = []
    for f in sorted(x for x in os.listdir(os.path.join(D, 'fund')) if x.startswith(sym + '-')):
        for r in rows(os.path.join(D, 'fund', f)):
            t = int(r[0]); t = t // 1000 if t > 1e14 else t; L.append((t, float(r[2])))
    L.sort(); FUND[p] = (np.array([x[0] for x in L]), np.cumsum([x[1] for x in L]))
def fund_sum(p, t0, t1):                                 # somme des taux, calc_time dans ]t0, t1]
    ft, cs = FUND[p]
    if len(ft) == 0 or ft[0] > t0: return np.nan
    a, b = np.searchsorted(ft, t0, 'right'), np.searchsorted(ft, t1, 'right')
    return (cs[b - 1] if b else 0.0) - (cs[a - 1] if a else 0.0)
MON = [d for d in range(NDAYS) if datetime.datetime.fromtimestamp((DAY0 + d * DAY) / 1000, datetime.timezone.utc).weekday() == 0]

# ---- moteur : signaux, rendements, coûts ----
def at(Px, d):
    return Px[d] if 0 <= d < len(Px) else np.full(NP, np.nan)
def build(Px, look=28, step=7, days=None, longonly=False):
    """rend dict : jours de décision, S signal, R1/R2 rendements bruts non signés (lecture 1 / 2), t entrée/sortie"""
    days = days if days is not None else [d for d in range(NDAYS)] if step == 1 else MON
    S, R1, R2 = [], [], []
    for d in days:
        p0, pl = at(Px, d), at(Px, d - look)
        s = np.sign(p0 / pl - 1)
        if longonly: s = np.where(s > 0, 1.0, np.where(np.isnan(s), np.nan, 0.0))
        S.append(s)
        R1.append(at(Px, d + step) / p0 - 1); R2.append(at(Px, d + step + 1) / at(Px, d + 1) - 1)
    return dict(days=np.array(days), S=np.array(S), R1=np.array(R1), R2=np.array(R2), step=step)
def sel(B, t0, t1):
    tt = DAY0 + B['days'] * DAY; m = (tt >= t0) & (tt < t1)
    return {k: (v[m] if isinstance(v, np.ndarray) else v) for k, v in B.items()}
def costs(S, valid, side):
    """coût par case : |s_w − s_(w−1)| sur la suite (0 hors validité, 0 aux deux bouts), chaque transition imputée à la case adjacente valide"""
    n, m = S.shape; s = np.where(valid, S, 0.0); C = np.zeros((n, m))
    prev = np.vstack([np.zeros((1, m)), s[:-1]]); nxt = np.vstack([s[1:], np.zeros((1, m))])
    vprev = np.vstack([np.zeros((1, m), bool), valid[:-1]])
    C += np.where(valid, side * np.abs(s - prev), 0.0)                              # entrée / retournement
    C += np.where(valid & ~np.vstack([valid[1:], np.zeros((1, m), bool)]), side * np.abs(s), 0.0)  # fermeture avant un trou / à la fin
    return C
def trades(S, valid):
    out = []                                             # (paire, i0, i1, signe)
    for j in range(S.shape[1]):
        i = 0
        while i < S.shape[0]:
            if valid[i, j] and S[i, j] != 0:
                k = i
                while k + 1 < S.shape[0] and valid[k + 1, j] and S[k + 1, j] == S[i, j]: k += 1
                out.append((j, i, k, S[i, j])); i = k + 1
            else: i += 1
    return out
def evaluate(B, lect, years, funding=False, kmin=9):
    S, R = B['S'], B['R1' if lect == 1 else 'R2']
    valid = np.isfinite(S) & np.isfinite(R) & (S != 0) if not B.get('lo') else np.isfinite(S) & np.isfinite(R)
    g = np.where(valid, S * R, np.nan)
    G = np.nanmean(g)
    N = S.shape[0]; rot = []
    for k in range(kmin, N - kmin + 1):
        Sk = np.roll(S, k, axis=0); gk = Sk * R; m = np.isfinite(gk) & ((Sk != 0) | bool(B.get('lo')))
        rot.append(gk[m].mean() if m.any() else np.nan)
    rot = np.array(rot); z = (G - np.nanmean(rot)) / np.nanstd(rot)
    tt = DAY0 + B['days'] * DAY
    netA = np.where(valid, g - costs(S, valid, SIDE_A), 0.0)
    res = dict(G=G, z=z, rot_mu=float(np.nanmean(rot)), rot_sd=float(np.nanstd(rot)), n=int(valid.sum()),
               netA=float(netA.sum() / NP), weekA=netA.sum(1) / NP)
    res['brut_an'] = [float(np.nanmean(g[(tt >= a) & (tt < b)])) if ((tt >= a) & (tt < b)).any() else float('nan') for a, b in years]
    res['netA_an'] = [float(netA[(tt >= a) & (tt < b)].sum() / NP) for a, b in years]
    tr = trades(S, valid); res['trades'] = len([x for x in tr if x[3] != 0])
    if funding:
        d_in = B['days'] + (0 if lect == 1 else 1); st = B['step']
        F = np.full(S.shape, np.nan)
        for i, d in enumerate(d_in):
            for j, p in enumerate(PAIRS):
                if valid[i, j]: F[i, j] = fund_sum(p, DAY0 + d * DAY, DAY0 + (d + st) * DAY)
        vB = valid & np.isfinite(F)
        netB = np.where(vB, g - costs(S, vB, SIDE_B) - np.where(vB, S * F, 0.0), 0.0)
        res['netB'] = float(netB.sum() / NP); res['nB'] = int(vB.sum()); res['weekB'] = netB.sum(1) / NP
        res['netB_an'] = [float(netB[(tt >= a) & (tt < b)].sum() / NP) if vB[(tt >= a) & (tt < b)].any() else None for a, b in years]
        res['finB'] = float(-np.nansum(np.where(vB, S * F, 0.0)) / NP)
    return res, g, valid, tr
def ddown(w):
    c = np.cumsum(w); return float((np.maximum.accumulate(np.concatenate([[0], c]))[1:] - c).max()) if len(c) else 0.0
def passes(res, years_req=4):
    return sum(x > 0 for x in res['brut_an']) >= years_req
def test2A(res): return res['netA'] > 0 and res['trades'] >= 30 and sum(x > 0 for x in res['netA_an']) >= 4
def test2B(res):
    yrs = [x for x in res['netB_an'] if x is not None]
    return res['netB'] > 0 and sum(x > 0 for x in yrs) >= math.ceil(len(yrs) * 2 / 3)
pc = lambda x, d=2: f"{x * 100:+.{d}f} %"
print(f"PORTE TENDANCE AU COÛT BITVAVO — 28 j au lundi, tenue jusqu'au retournement — {NP} paires · chargement {time.time() - t_load:.0f} s")
print('  coût d\'un côté (Bitvavo) : ' + ' · '.join(f'{p} {SIDE_A[j] * 100:.3f} %' for j, p in enumerate(PAIRS)))
BLO = build(P, longonly=True); BLO['lo'] = True
BJ, BC = sel(BLO, J0, J1), sel(BLO, C0, C1); BJ['lo'] = BC['lo'] = True
R = {}
for L in (1, 2):
    R[L], gJ, vJ, trJ = evaluate(BJ, L, ANS); R[L]['ddA'] = ddown(R[L]['weekA'])
    if L == 1: G1, V1, TR1 = gJ, vJ, trJ
RC, _, _, _ = evaluate(BC, 1, ANS_C)
print(f"\nLONG OU RIEN · JUGEMENT 01/10/2018 → 30/09/2024 · {len(BJ['days'])} lundis")
for L in (1, 2):
    r = R[L]
    print(f"  lecture {L} : brut {pc(r['G'], 3)}/sem · témoins {pc(r['rot_mu'], 3)} ± {pc(r['rot_sd'], 3)} → z {r['z']:.2f} · brut par année {' · '.join(pc(x, 2) for x in r['brut_an'])}")
    print(f"     net Bitvavo {pc(r['netA'], 1)} du capital en 6 ans · par année {' · '.join(pc(x, 1) for x in r['netA_an'])} · {r['trades']} trades · pire baisse {pc(r['ddA'], 1)}")
print(f"  CONTRÔLE 10/2024 → 11/2026 (lecture 1) : brut {pc(RC['G'], 3)}/sem · z {RC['z']:.2f} · net {pc(RC['netA'], 1)} ({' · '.join(pc(x, 1) for x in RC['netA_an'])})")
rng = np.random.default_rng(GRAINE); ZW = []
LP = np.log(P); first = [int(np.argmax(np.isfinite(P[:, j]))) for j in range(NP)]
r_d = np.nan_to_num(np.diff(LP, axis=0), nan=0.0)
for w in range(N_MONDES):
    c = rng.choice([-1.0, 1.0], size=NDAYS - 1)
    cum = np.vstack([np.zeros((1, NP)), np.cumsum(c[:, None] * r_d, axis=0)])
    Pw = np.where(np.isfinite(P), np.exp(LP[first, range(NP)] + cum - cum[first, range(NP)]), np.nan)
    Bw = sel(build(Pw, longonly=True), J0, J1); Bw['lo'] = True
    rw, _, _, _ = evaluate(Bw, 1, ANS); ZW.append(rw['z'])
ZW = np.array(ZW); SEUIL = max(1.645, float(np.quantile(ZW, 0.95))) if N_MONDES else 1.645
print(f"\nMONDES TÉMOINS ({N_MONDES}, graine {GRAINE}) : z {ZW.mean():+.2f} ± {ZW.std():.2f} · seuil {SEUIL:.3f} · z réel au {100 * (ZW < R[1]['z']).mean():.0f}e centile")
t1 = {L: R[L]['z'] >= SEUIL and sum(x > 0 for x in R[L]['brut_an']) >= 4 for L in (1, 2)}
t2 = {L: R[L]['netA'] > 0 and R[L]['trades'] >= 30 and sum(x > 0 for x in R[L]['netA_an']) >= 4 for L in (1, 2)}
ok = t1[1] and t1[2] and t2[1] and t2[2] and RC['netA'] > 0
V = 'PASSE' if ok else 'NE PASSE PAS'
print(f"\nVERDICT : {V} · test 1 (timing) {t1} · test 2 (argent Bitvavo) {t2} · contrôle net > 0 : {RC['netA'] > 0}")
print("\nRAPPORTÉ (hors verdict)")
BH = dict(BJ); BH['S'] = np.where(np.isfinite(BJ['S']), 1.0, np.nan)
rbh, _, _, _ = evaluate(BH, 1, ANS); BHC = dict(BC); BHC['S'] = np.where(np.isfinite(BC['S']), 1.0, np.nan); rbhc, _, _, _ = evaluate(BHC, 1, ANS_C)
print(f"  « toujours LONG » au coût Bitvavo : jugement net {pc(rbh['netA'], 1)} (années {' · '.join(pc(x, 0) for x in rbh['netA_an'])}) · contrôle net {pc(rbhc['netA'], 1)} ({' · '.join(pc(x, 0) for x in rbhc['netA_an'])}) · pire baisse {pc(ddown(rbh['weekA']), 1)}")
B2 = build(P); B2J, B2C = sel(B2, J0, J1), sel(B2, C0, C1)
r2, _, _, _ = evaluate(B2J, 1, ANS); r2c, _, _, _ = evaluate(B2C, 1, ANS_C)
print(f"  deux sens au coût Bitvavo : jugement z {r2['z']:.2f} · net {pc(r2['netA'], 1)} (années {' · '.join(pc(x, 0) for x in r2['netA_an'])}) · contrôle net {pc(r2c['netA'], 1)} ({' · '.join(pc(x, 0) for x in r2c['netA_an'])})")
tt = DAY0 + BJ['days'] * DAY
for j, p in enumerate(PAIRS):
    m = V1[:, j]
    if m.any(): print(f"  {p:5s} {int(m.sum()):3d} sem · LONG {int((BJ['S'][:, j][m] > 0).sum()):3d} · net {pc(np.nansum(np.where(m, G1[:, j], 0)) - costs(BJ['S'], V1, SIDE_A)[:, j].sum(), 1)} de la mise de la paire")
tr = [(j, i0, i1, sg) for (j, i0, i1, sg) in TR1 if sg > 0]
rr = np.array([P[BJ['days'][i1] + 7, j] / P[BJ['days'][i0], j] - 1 for (j, i0, i1, sg) in tr]); dd = np.array([(BJ['days'][i1] + 7 - BJ['days'][i0]) / 7 for (j, i0, i1, sg) in tr])
print(f"  trades LONG {len(rr)} · durée médiane {np.median(dd):.0f} sem · gagnants {100 * (rr > 0).mean():.0f} % · gain moyen {pc(rr[rr > 0].mean(), 1)} · perte moyenne {pc(rr[rr <= 0].mean(), 1)}")
clean = lambda r: {k: v for k, v in r.items() if not isinstance(v, np.ndarray)}
json.dump(dict(verdict=V, seuil=SEUIL, test1=t1, test2=t2, jugement={L: clean(R[L]) for L in (1, 2)}, controle=clean(RC), toujours_long=clean(rbh), toujours_long_controle=clean(rbhc),
               deux_sens=clean(r2), deux_sens_controle=clean(r2c), cout_cote=dict(zip(PAIRS, SIDE_A.tolist()))), open(os.path.join(D, 'tendance_bitvavo.json'), 'w'), ensure_ascii=False, default=float)
print(f"\ndurée {time.time() - t_load:.0f} s · {os.path.join(D, 'tendance_bitvavo.json')}")
