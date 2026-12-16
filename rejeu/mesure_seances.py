# [GO SESSIONS LECTURE · 16/12/2026] S38 étape 5 — choix de Rams (16/12) : les séances = une LECTURE des bots (mise, stop), pas un votant.
# RÈGLES, figées AVANT de lire une seule donnée (règles lignes 1 à 25, périodes lignes 26 à 40 ; empreinte sha-256 des lignes 1 à 40 dans la PASSATION) :
#  1 · Données : archives publiques Binance, bougies spot 5 min des 11 cryptos de l'app (rejeu/sessions_get.sh), 2018-07 → 2026-11.
#  2 · Pas de l'app : 5m, 15m, 1h, 4h, 1j — bougies refaites à partir du 5 min, alignées comme Binance (multiples du pas depuis 1970, UTC) ;
#      une bougie n'est gardée que si ses bougies de 5 min sont toutes là.
#  3 · Mesure = la règle de la porte du 21/11 (porte_sessions.py, agitation) : amplitude d'une bougie = (haut − bas) / ouverture. Seul ajout,
#      dit : chaque amplitude est divisée par la moyenne des amplitudes de la MÊME paire, du MÊME pas, du MÊME mois (UTC) — sinon les années
#      agitées (2021) pèseraient plus que les calmes ; un mois sans 10 bougies complètes est écarté.
#  4 · Case d'une bougie = (heure d'été de New York à son ouverture : oui / non, zoneinfo) × (samedi ou dimanche UTC : oui / non) × créneau :
#      5m et 15m → demi-heure UTC de l'ouverture (48) ; 1h → heure UTC (24) ; 4h → bloc de 4 h (6) ; 1j → 1. Les 11 paires mises ensemble.
#      Profil d'une case = moyenne des amplitudes normalisées de ses bougies (1 = une bougie moyenne de ce pas).
#  5 · Table de l'app = profil mesuré sur le JUGEMENT (2018-07 → 2024-09). Le CONTRÔLE (2024-10 → 2026-11) n'entre jamais dans la table.
#  6 · Agitation d'une décision prise pendant la bougie i (ce que fera js/12f) = profil(case de i) / moyenne des profils des 20 bougies
#      d'avant (les 20 bougies de calcStdDev, 08:1690, d'où vient le bruit volCV de 10f).
#  7 · T1 (la mesure voit une différence) : les cases tirées au hasard (graine 20261216) à l'intérieur de chaque paire-mois → profil plat ;
#      l'écart du vrai profil doit dépasser 5 fois celui du profil tiré au hasard (5m, cases de semaine).
#  8 · T2 (stable) : corrélation des profils jugement / contrôle, case par case, rapportée telle quelle.
#  9 · PREUVE, sur le CONTRÔLE seul (hors échantillon) : stop du bruit de 10f = 1,4 × volCV (volCV = écart-type / moyenne des 20 dernières
#      clôtures, calcStdDev). Taux de stop touché par la bougie suivante (long et short moyennés : (ouverture − bas) / ouverture > stop, et
#      (haut − ouverture) / ouverture > stop) et sur les 4 suivantes, case par case. Sans séance : stop = 1,4 × volCV ; avec : 1,4 × volCV × agitation.
#      Mesure de l'écart entre cases = coefficient de variation des taux (pondéré par l'effectif). La séance AIDE si ce coefficient baisse,
#      et un témoin (agitation tirée d'un profil au hasard, T1) ne doit PAS le faire baisser autant. Rapporté aussi : le taux moyen (un stop
#      plus large touche moins souvent — ce n'est pas un gain en soi, c'est le bruit égalisé entre les heures).
# 10 · Rien ici ne dit qu'AURA gagne plus : la mesure dit si le stop et la mise des bots suivent l'agitation réelle des heures.
# ─────────────────────────────────────────────────────────────── fin des règles (ligne 25) ──────────────────────────────────────────
import os, sys, json, time, zipfile, datetime
import numpy as np, pandas as pd
from zoneinfo import ZoneInfo

D = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/donnees-seances'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(D, 'mesure_seances.json')
PAIRS = 'BTC ETH XRP SOL DOGE DOT ADA AVAX LINK BNB PEPE'.split()
M5 = 300000
def T(s): return int(datetime.datetime.strptime(s, '%Y-%m-%d').replace(tzinfo=datetime.timezone.utc).timestamp() * 1000)
BASE, END = T('2018-07-01'), T('2026-12-01')
J0, J1, C0, C1 = T('2018-07-01'), T('2024-10-01'), T('2024-10-01'), T('2026-12-01')
NS = (END - BASE) // M5
PAS = {'5m': 1, '15m': 3, '1h': 12, '4h': 48, '1j': 288}
NSLOT = {'5m': 48, '15m': 48, '1h': 24, '4h': 6, '1j': 1}
t0 = time.time()

O = np.full((len(PAIRS), NS), np.nan); H = O.copy(); L = O.copy(); C = O.copy()
for j, p in enumerate(PAIRS):
    for f in sorted(x for x in os.listdir(os.path.join(D, 'spot5m')) if x.startswith(p + 'USDT-5m-')):
        with zipfile.ZipFile(os.path.join(D, 'spot5m', f)) as z:
            for name in z.namelist():
                df = pd.read_csv(z.open(name), header=None, usecols=[0, 1, 2, 3, 4], dtype=str).apply(pd.to_numeric, errors='coerce').dropna()
                if not len(df): continue
                t = df[0].to_numpy(np.float64).astype(np.int64); t = np.where(t > 1e14, t // 1000, t)
                k = (t - BASE) // M5; ok = (k >= 0) & (k < NS) & ((t - BASE) % M5 == 0); k = k[ok]
                O[j, k] = df[1].to_numpy(np.float64)[ok]; H[j, k] = df[2].to_numpy(np.float64)[ok]
                L[j, k] = df[3].to_numpy(np.float64)[ok]; C[j, k] = df[4].to_numpy(np.float64)[ok]
    print(f'  {p:5s} {np.isfinite(O[j]).sum():8d} bougies 5 min', flush=True)
print(f'  chargement {time.time() - t0:.0f} s', flush=True)

# heure d'été de New York, par jour UTC (le changement se fait à 06:00 / 07:00 UTC : la journée UTC est classée à midi UTC — dit)
ND = (END - BASE) // 86400000
DST = np.zeros(ND, bool)
for d in range(ND):
    dt = datetime.datetime.fromtimestamp((BASE + d * 86400000 + 43200000) / 1000, datetime.timezone.utc)
    DST[d] = dt.astimezone(ZoneInfo('America/New_York')).utcoffset() == datetime.timedelta(hours=-4)

def bougies(n):
    """bougies du pas n (en 5 min), complètes seulement : ouverture, haut, bas, clôture, instant d'ouverture (ms)."""
    m = NS // n
    o = O[:, :m * n].reshape(len(PAIRS), m, n); h = H[:, :m * n].reshape(len(PAIRS), m, n)
    l = L[:, :m * n].reshape(len(PAIRS), m, n); c = C[:, :m * n].reshape(len(PAIRS), m, n)
    full = np.isfinite(o).all(2) & np.isfinite(c).all(2)
    with np.errstate(all='ignore'):
        oo = np.where(full, o[:, :, 0], np.nan); hh = np.where(full, np.nanmax(h, 2), np.nan)
        ll = np.where(full, np.nanmin(l, 2), np.nan); cc = np.where(full, c[:, :, -1], np.nan)
    ts = BASE + np.arange(m, dtype=np.int64) * n * M5
    return oo, hh, ll, cc, ts

def cases(ts, pas):
    d = ((ts - BASE) // 86400000).astype(int)
    us = DST[np.minimum(d, ND - 1)].astype(int)
    we = (((ts // 86400000) + 3) % 7 >= 5).astype(int)        # 1970-01-01 = jeudi = 3 (lundi = 0) → +3 : samedi = 5, dimanche = 6 [corrigé le 16/12 après la relecture séparée : +4 classait vendredi + samedi]
    mod = (ts % 86400000) // 60000                              # minute UTC du jour
    sl = {'5m': mod // 30, '15m': mod // 30, '1h': mod // 60, '4h': mod // 240, '1j': mod * 0}[pas].astype(int)
    return us, we, sl

def mois(ts):
    dt = pd.to_datetime(ts, unit='ms', utc=True)
    return (dt.year * 12 + dt.month).to_numpy()

RES = {'regles_lignes': '1-25 (empreinte 1-40)', 'periodes': {'jugement': '2018-07 → 2024-09', 'controle': '2024-10 → 2026-11'}, 'pas': {}}
rng = np.random.default_rng(20261216)
TABLE = {}
for pas, n in PAS.items():
    o, h, l, c, ts = bougies(n)
    with np.errstate(all='ignore'): a = (h - l) / o
    us, we, sl = cases(ts, pas); mo = mois(ts); ns = NSLOT[pas]
    an = np.full_like(a, np.nan)
    for j in range(len(PAIRS)):
        for mm in np.unique(mo):
            sel = (mo == mm) & np.isfinite(a[j])
            if sel.sum() >= 10: an[j, sel] = a[j, sel] / a[j, sel].mean()
    case = (us * 2 + we) * ns + sl                               # 4 × ns cases
    def profil(per, alea=False):
        sel = (ts >= per[0]) & (ts < per[1])
        P = np.full(4 * ns, np.nan); N = np.zeros(4 * ns, int)
        cs = []; vs = []
        for j in range(len(PAIRS)):
            ok = sel & np.isfinite(an[j]); cc_ = case[ok]
            if alea:   # T1 : cases mêlées au hasard à l'intérieur de chaque paire-mois
                cc_ = cc_.copy(); mj = mo[ok]
                for mm in np.unique(mj):
                    w = np.where(mj == mm)[0]; cc_[w] = cc_[rng.permutation(w)]
            cs.append(cc_); vs.append(an[j, ok])
        cs = np.concatenate(cs); vs = np.concatenate(vs)
        N = np.bincount(cs, minlength=4 * ns); S_ = np.bincount(cs, weights=vs, minlength=4 * ns)
        with np.errstate(all='ignore'): P = S_ / N
        return P, N
    PJ, NJ = profil((J0, J1)); PC, NC = profil((C0, C1)); PA, _ = profil((J0, J1), alea=True)
    TABLE[pas] = PJ
    fin = np.isfinite(PJ) & np.isfinite(PC)
    r = {'cases': int(4 * ns), 'effectif_jugement': int(NJ.sum()), 'effectif_controle': int(NC.sum()),
         'T2_correlation': float(np.corrcoef(PJ[fin], PC[fin])[0, 1]) if fin.sum() > 2 else None,
         'ecart_moyen_jug_ctl': float(np.nanmean(np.abs(PJ - PC))),
         'min': float(np.nanmin(PJ)), 'max': float(np.nanmax(PJ))}
    if pas == '5m':
        semaine = np.array([(k // ns) % 2 == 0 for k in range(4 * ns)])
        e_vrai = float(np.nanstd(PJ[semaine])); e_alea = float(np.nanstd(PA[semaine]))
        r['T1'] = {'ecart_vrai': e_vrai, 'ecart_hasard': e_alea, 'rapport': e_vrai / e_alea, 'passe': bool(e_vrai > 5 * e_alea)}
        TABLE['_alea5m'] = PA
    # ── PREUVE (règle 9), contrôle seul, table du jugement ──
    if pas != '1j':
        sel = (ts >= C0) & (ts < C1)
        prof = PJ; profA = PA if pas == '5m' else None
        out = {}
        for tag, PR in (('table', prof),) + ((('hasard', profA),) if profA is not None else ()):
            tx = {k: [] for k in ('sans1', 'avec1', 'sans4', 'avec4')}; cs = []
            for j in range(len(PAIRS)):
                cl = c[j]; m = len(cl)
                # volCV : écart-type (population) / moyenne des 20 clôtures d'avant la bougie i
                w = np.lib.stride_tricks.sliding_window_view(cl, 20)               # w[k] = clôtures k … k+19
                with np.errstate(all='ignore'): cv = np.nanstd(w, 1) / np.nanmean(w, 1)
                cvv = np.full(m, np.nan); cvv[20:] = cv[:m - 20]                    # bougie i : clôtures i−20 … i−1
                pc = PR[case]; pw = np.lib.stride_tricks.sliding_window_view(pc, 20)
                ag = np.full(m, np.nan); ag[20:] = pc[20:] / pw[:m - 20].mean(1)
                oo, hh, ll = o[j], h[j], l[j]
                # 4 bougies suivantes (i … i+3) : plus bas / plus haut
                h4 = np.full(m, np.nan); l4 = np.full(m, np.nan)
                hw = np.lib.stride_tricks.sliding_window_view(hh, 4); lw = np.lib.stride_tricks.sliding_window_view(ll, 4)
                h4[:m - 3] = hw.max(1); l4[:m - 3] = lw.min(1)
                ok = sel & np.isfinite(cvv) & np.isfinite(ag) & np.isfinite(oo) & np.isfinite(h4) & (cvv > 0)
                s0 = 1.4 * cvv[ok]; s1 = s0 * ag[ok]; o_ = oo[ok]
                dn1 = (o_ - ll[ok]) / o_; up1 = (hh[ok] - o_) / o_; dn4 = (o_ - l4[ok]) / o_; up4 = (h4[ok] - o_) / o_
                tx['sans1'].append(0.5 * ((dn1 > s0) + (up1 > s0))); tx['avec1'].append(0.5 * ((dn1 > s1) + (up1 > s1)))
                tx['sans4'].append(0.5 * ((dn4 > s0) + (up4 > s0))); tx['avec4'].append(0.5 * ((dn4 > s1) + (up4 > s1)))
                cs.append(case[ok])
            cs = np.concatenate(cs); NN = np.bincount(cs, minlength=4 * ns)
            res = {}
            for k, v in tx.items():
                v = np.concatenate(v); R_ = np.bincount(cs, weights=v, minlength=4 * ns) / np.maximum(NN, 1)
                okc = NN > 0; mu = float(np.average(R_[okc], weights=NN[okc]))
                cvx = float(np.sqrt(np.average((R_[okc] - mu) ** 2, weights=NN[okc])) / mu)
                res[k] = {'taux_moyen': mu, 'cv_entre_cases': cvx, 'min': float(R_[okc].min()), 'max': float(R_[okc].max())}
            out[tag] = res
        r['preuve_controle'] = out
    RES['pas'][pas] = r
    print(f"\n{pas} : jugement {r['effectif_jugement']} bougies, contrôle {r['effectif_controle']} · profil {r['min']:.2f} → {r['max']:.2f} · "
          f"T2 corrélation {r['T2_correlation'] if r['T2_correlation'] is None else round(r['T2_correlation'], 3)} · écart moyen {r['ecart_moyen_jug_ctl']:.3f}", flush=True)
    if 'T1' in r: print(f"   T1 : écart vrai {r['T1']['ecart_vrai']:.3f} / hasard {r['T1']['ecart_hasard']:.4f} = ×{r['T1']['rapport']:.0f} → {'PASSE' if r['T1']['passe'] else 'ÉCHOUE'}")
    for tag, res in r.get('preuve_controle', {}).items():
        print(f"   preuve ({tag}) : 1 bougie CV {res['sans1']['cv_entre_cases']:.3f} → {res['avec1']['cv_entre_cases']:.3f} (taux {res['sans1']['taux_moyen']:.3f} → {res['avec1']['taux_moyen']:.3f}) · "
              f"4 bougies CV {res['sans4']['cv_entre_cases']:.3f} → {res['avec4']['cv_entre_cases']:.3f} (taux {res['sans4']['taux_moyen']:.3f} → {res['avec4']['taux_moyen']:.3f})")

# ouvertures des séances (5m, jours de semaine) : profil de la demi-heure qui suit l'ouverture
P5 = TABLE['5m']; ns = 48
def v(us, slot): return float(P5[(us * 2 + 0) * ns + slot])
RES['ouvertures_5m_semaine'] = {'Tokyo 00:00 UTC': [v(0, 0), v(1, 0)], 'Londres hiver 08:00 / été 07:00 UTC': [v(0, 16), v(1, 14)],
                                'New York hiver 14:30 / été 13:30 UTC': [v(0, 29), v(1, 27)]}
print('\nOuvertures (5m, semaine, hiver / été) :', {k: [round(x, 2) for x in w] for k, w in RES['ouvertures_5m_semaine'].items()})
RES['table'] = {k: [None if not np.isfinite(x) else round(float(x), 2) for x in TABLE[k]] for k in PAS}
json.dump(RES, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(f'\n→ {OUT} · durée {time.time() - t0:.0f} s')
