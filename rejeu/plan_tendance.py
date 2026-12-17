# [GO PLAN · 17/12/2026] REJEU DU PLAN — « Ok go plan » (Rams 17/12 02:11). Plan proposé par Claude le 17/12 (« si tu étais seul décideur ») :
# l'argent réel suit la tendance 28 j LONG ou rien sur BTC, ETH, SOL, XRP ; les bots deviennent les disciples du Bot Tendance, payés seulement si
# leurs conseils améliorent le résultat (point 3) ; la mise est ajustée au risque de chaque paire (point 4). « go plan » = l'étape 1 : rejouer la
# tendance sur ces 4 paires, avec les points 3 et 4 testés dans le même rejeu. Aucun code de l'app n'est touché. RÈGLE ÉCRITE ET POUSSÉE AVANT LE
# CALCUL (cet en-tête, branche travail/plan) ; le moteur est celui de rejeu/tendance_bitvavo.py (porte du 07/12, non retouché), copié ici.
#  CE QUI EST DÉJÀ VU (dit) : toute la période 10/2018 → 11/2026 a été lue le 06/10 et le 07/12 sur 11 paires, net par paire compris (« les 11
#    paires nettes > 0 sur le jugement »). Les 4 paires sont choisies par le COÛT Bitvavo (marchés USDC, 10e6 COUT_RE_BITVAVO, aller-retour
#    ≤ 0,17 %), pas par leur résultat — mais ce résultat avait été affiché. A n'est donc PAS une preuve neuve du timing : c'est le jugement de la
#    forme jouable sur les paires retenues. Les votes des bots au pas du jour (C) ont été lus par go preuve (07/12) et le 17/12 (RAPPORT-PAIRES) ;
#    leur croisement avec la tendance n'a JAMAIS été calculé.
#  A · TENDANCE SUR 4 PAIRES : signe du rendement 28 j au lundi 00:00 UTC, LONG ou rien, tenu jusqu'au retournement ; coût d'un côté = ½ aller-retour
#    Bitvavo de la paire (10e6) ; capital K/4 par paire, non composé (comme le 07/12 : K/11). Jugement 01/10/2018 → 30/09/2024, contrôle
#    01/10/2024 → 30/11/2026. MÊMES tests que le 07/12 : TEST 1 (timing) z contre les témoins décalés ≥ SEUIL (quantile 95 % de 500 mondes
#    témoins, jamais sous 1,645 ; graine 20261217) ET brut > 0 dans ≥ 4 des 6 années, lectures 1 et 2 ; TEST 2 (argent) net > 0 avec ≥ 30 trades
#    ET net > 0 dans ≥ 4 des 6 années, lectures 1 et 2 ; CONTRÔLE net > 0 (lecture 1). A PASSE = TEST 1 ET TEST 2 ET CONTRÔLE.
#  B · MISE AU RISQUE (point 4) : au lundi de l'entrée, mise de la paire ∝ 1 / σ, σ = écart-type des 28 rendements journaliers (log) qui précèdent
#    (les 28 jours du signal : aucun chiffre neuf) ; budget total = celui des mises égales (Σ des paires cotées = n / 4) ; la mise est fixée à
#    l'entrée et tenue jusqu'à la sortie (comme un achat réel). Comparée aux mises égales (A) par les critères de la porte POIDS (21/11,
#    rejeu/porte_poids.py) : ADOPTÉE si, au jugement, dans les deux lectures, pire baisse B ≤ A ET net / pire baisse B ≥ A ; ET au contrôle,
#    net / pire baisse B ≥ A. Le net de B contre A est rapporté (le but dit à Rams : réduire la pire baisse sans réduire le gain).
#  C · LES BOTS, DISCIPLES DU BOT TENDANCE (point 3) — seule période où leurs votes existent : votes rejoués par `node rejeu/talent.js --jour 1`
#    (les 20 vraies voix, à la clôture du jour UTC, sur 60 jours — comme go preuve 07/12), 15/05/2023 → 30/11/2026. Conseil du jour d = signe de
#    la DÉCISION des bots (moyenne des votes de la paire, bornés à ±1 : le PROXY de go preuve et de preuve_pas.js ; 12b pèse ses disciples par
#    crédibilité apprise — non rejoué, dit), connu à 00:00 UTC du jour d (votes de la clôture du jour d − 1), appliqué de P_d à P_(d+1).
#    Rejeu jour par jour, sur les 4 paires, mises égales, coût Bitvavo à chaque entrée / sortie, semaines du lundi (tendance décidée au lundi) :
#      BASE = la tendance seule (en position tout jour d'une semaine LONG) — doit redonner le moteur de A semaine par semaine (sinon arrêt) ;
#      V1 « entrer maintenant ou attendre » : semaine LONG et pas en position → entrée le 1er jour où les bots ne disent pas SHORT ; ensuite tenue
#         jusqu'à la sortie de la tendance, quoi que disent les bots ;
#      V2 « + sortir plus tôt » : en position seulement les jours où la semaine est LONG ET où les bots ne disent pas SHORT.
#    Mesure : Δ = résultat net de la semaine (Σ des 4 paires / 4, chaque paire composée dans la semaine) de la variante moins celui de BASE ;
#    z = moyenne(Δ) / (écart-type(Δ) / √semaines) — une semaine = une preuve (les 4 paires bougent ensemble). SEUIL de chaque variante = quantile
#    95 % de 500 mondes où le conseil est tiré au hasard (SHORT avec la fréquence observée des bots sur la paire, jour par jour ; graine 20261217),
#    jamais sous 1,645. Une variante est ADOPTÉE si z ≥ SEUIL ET Σ Δ > 0 sur chacune des deux moitiés (avant / après le 01/03/2025, comme
#    preuve_pas.js). 2 essais : ≈ 2 × 5 % de fausse admission par la porte seule. TÉMOIN (règle 10) : le conseil d'un devin (SHORT ⇔ le jour baisse)
#    doit être ADOPTÉ dans les deux variantes, sinon AUCUN verdict sur C. Taux de passage des mondes rapporté.
#  CONSÉQUENCES (fixées avant) : A PASSE → étape 2 du plan (le Bot Tendance prend le RE sur ces 4 paires) ; sinon aucun euro sur la tendance.
#    B ADOPTÉE → le Bot Tendance mise au risque (1 / σ28) ; sinon mises égales. C : variante adoptée → les bots conseillent le Bot Tendance de cette
#    façon et sont payés par l'amélioration ; aucune → ils ne touchent pas au moment des trades du Bot Tendance (ils continuent d'apprendre en EV).
#  Rapporté hors verdict : « toujours LONG », net par paire, trades, gain moyen / perte moyenne, fréquence des conseils SHORT, retard moyen d'entrée.
# usage : sh rejeu/portage_get.sh <données> 2018-08 2026-11 ; (votes) talent_get.sh / talent_prep.py / talent_aligne.py / talent.js --jour 1 ;
#         python3 -I rejeu/plan_tendance.py <données> --votes <fichier talent> --prep <dossier préparé> [--mondes 500]
# ---------------------------------------------------------------------------------------------------------------------------------------------
import sys, os, io, json, zipfile, math, datetime, time
import numpy as np

ARGS = sys.argv[1:]
D = next((a for a in ARGS if not a.startswith('--') and (ARGS.index(a) == 0 or not ARGS[ARGS.index(a) - 1].startswith('--'))), 'donnees')
def opt(k, d):
    return ARGS[ARGS.index(k) + 1] if k in ARGS else d
N_MONDES = int(opt('--mondes', 500)); GRAINE = int(opt('--graine', 20261217))
VOTES = opt('--votes', None); PREP = opt('--prep', None)
PAIRS = 'BTC ETH SOL XRP'.split()
NP = len(PAIRS); DAY = 86400000; M15 = 900000
import re as _re
_t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', '10e6-frais-slippage.js'), encoding='utf-8').read()
def _ar(p):
    m = _re.search(r"'" + p + r"/USDT':\s*\['[A-Z]+-[A-Z]+',\s*([0-9.]+),\s*([0-9.]+),\s*([0-9.]+)\]", _t)
    if not m: raise SystemExit('10e6 : pas de coût Bitvavo pour ' + p)
    tk, e1, e2 = map(float, m.groups()); return (2 * tk + max(e1, e2)) / 100
SIDE_A = np.array([_ar(p) / 2 for p in PAIRS])
def T(s): return int(datetime.datetime.strptime(s, '%Y-%m-%d').replace(tzinfo=datetime.timezone.utc).timestamp() * 1000)
def iso(ms): return datetime.datetime.fromtimestamp(ms / 1000, datetime.timezone.utc).strftime('%d/%m/%Y')
J0, J1 = T('2018-10-01'), T('2024-10-01')
C0, C1 = T('2024-10-01'), T('2026-12-01')
ANS = [(T(f'{y}-10-01'), T(f'{y + 1}-10-01')) for y in range(2018, 2024)]
ANS_C = [(T('2024-10-01'), T('2025-10-01')), (T('2025-10-01'), T('2026-12-01'))]
MOITIE = T('2025-03-01')

def rows(path):
    with zipfile.ZipFile(path) as z:
        for name in z.namelist():
            for line in io.TextIOWrapper(z.open(name), encoding='utf-8'):
                c = line.strip().split(',')
                if c and c[0][:1].isdigit(): yield c

# ---- prix du jour P_d (moteur du 07/12, inchangé) ----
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
        k = np.searchsorted(ts, td) - 1
        if k >= 0 and ts[k] >= td - DAY: P[d, j] = cl[k]
MON = [d for d in range(NDAYS) if datetime.datetime.fromtimestamp((DAY0 + d * DAY) / 1000, datetime.timezone.utc).weekday() == 0]

# ---- moteur (copié de rejeu/tendance_bitvavo.py, sans le financement) ----
def at(Px, d):
    return Px[d] if 0 <= d < len(Px) else np.full(NP, np.nan)
def build(Px, look=28, step=7, days=None, longonly=False):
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
    n, m = S.shape; s = np.where(valid, S, 0.0); C = np.zeros((n, m))
    prev = np.vstack([np.zeros((1, m)), s[:-1]])
    C += np.where(valid, side * np.abs(s - prev), 0.0)
    C += np.where(valid & ~np.vstack([valid[1:], np.zeros((1, m), bool)]), side * np.abs(s), 0.0)
    return C
def trades(S, valid):
    out = []
    for j in range(S.shape[1]):
        i = 0
        while i < S.shape[0]:
            if valid[i, j] and S[i, j] != 0:
                k = i
                while k + 1 < S.shape[0] and valid[k + 1, j] and S[k + 1, j] == S[i, j]: k += 1
                out.append((j, i, k, S[i, j])); i = k + 1
            else: i += 1
    return out
def evaluate(B, lect, years, kmin=9):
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
    C = costs(S, valid, SIDE_A)
    netA = np.where(valid, g - C, 0.0)
    res = dict(G=G, z=z, rot_mu=float(np.nanmean(rot)), rot_sd=float(np.nanstd(rot)), n=int(valid.sum()),
               netA=float(netA.sum() / NP), weekA=netA.sum(1) / NP)
    res['brut_an'] = [float(np.nanmean(g[(tt >= a) & (tt < b)])) if ((tt >= a) & (tt < b)).any() else float('nan') for a, b in years]
    res['netA_an'] = [float(netA[(tt >= a) & (tt < b)].sum() / NP) for a, b in years]
    tr = trades(S, valid); res['trades'] = len([x for x in tr if x[3] != 0])
    return res, g, valid, tr, C, netA
def ddown(w):
    c = np.cumsum(w); return float((np.maximum.accumulate(np.concatenate([[0], c]))[1:] - c).max()) if len(c) else 0.0
pc = lambda x, d=2: f"{x * 100:+.{d}f} %"

print(f"REJEU DU PLAN — tendance 28 j LONG ou rien sur {' '.join(PAIRS)} · coût Bitvavo · chargement {time.time() - t_load:.0f} s")
print('  coût d\'un côté (Bitvavo) : ' + ' · '.join(f'{p} {SIDE_A[j] * 100:.4f} %' for j, p in enumerate(PAIRS)))
print('  cotées depuis : ' + ' · '.join(f'{p} {iso(LIVE[j])}' for j, p in enumerate(PAIRS)))

# ================================ A · TENDANCE SUR 4 PAIRES ================================
BLO = build(P, longonly=True); BLO['lo'] = True
BJ, BC = sel(BLO, J0, J1), sel(BLO, C0, C1); BJ['lo'] = BC['lo'] = True
R = {}; EV = {}
for L in (1, 2):
    R[L], gJ, vJ, trJ, CJ, nJ = evaluate(BJ, L, ANS); R[L]['ddA'] = ddown(R[L]['weekA']); EV[L] = (gJ, vJ, trJ, CJ)
RC, gC, vC, trC, CC, _ = evaluate(BC, 1, ANS_C); RC['ddA'] = ddown(RC['weekA'])
print(f"\nA · LONG OU RIEN · JUGEMENT 01/10/2018 → 30/09/2024 · {len(BJ['days'])} lundis")
for L in (1, 2):
    r = R[L]
    print(f"  lecture {L} : brut {pc(r['G'], 3)}/sem · témoins {pc(r['rot_mu'], 3)} ± {pc(r['rot_sd'], 3)} → z {r['z']:.2f} · brut par année {' · '.join(pc(x, 2) for x in r['brut_an'])}")
    print(f"     net Bitvavo {pc(r['netA'], 1)} du capital en 6 ans · par année {' · '.join(pc(x, 1) for x in r['netA_an'])} · {r['trades']} trades · pire baisse {pc(r['ddA'], 1)}")
print(f"  CONTRÔLE 10/2024 → 11/2026 (lecture 1) : brut {pc(RC['G'], 3)}/sem · z {RC['z']:.2f} · net {pc(RC['netA'], 1)} ({' · '.join(pc(x, 1) for x in RC['netA_an'])}) · pire baisse {pc(RC['ddA'], 1)}")
rng = np.random.default_rng(GRAINE); ZW = []
LP = np.log(P); first = [int(np.argmax(np.isfinite(P[:, j]))) for j in range(NP)]
r_d = np.nan_to_num(np.diff(LP, axis=0), nan=0.0)
for w in range(N_MONDES):
    cc = rng.choice([-1.0, 1.0], size=NDAYS - 1)
    cum = np.vstack([np.zeros((1, NP)), np.cumsum(cc[:, None] * r_d, axis=0)])
    Pw = np.where(np.isfinite(P), np.exp(LP[first, range(NP)] + cum - cum[first, range(NP)]), np.nan)
    Bw = sel(build(Pw, longonly=True), J0, J1); Bw['lo'] = True
    rw = evaluate(Bw, 1, ANS)[0]; ZW.append(rw['z'])
ZW = np.array(ZW); SEUIL = max(1.645, float(np.quantile(ZW, 0.95))) if N_MONDES else 1.645
print(f"  MONDES TÉMOINS ({N_MONDES}, graine {GRAINE}) : z {ZW.mean():+.2f} ± {ZW.std():.2f} · seuil {SEUIL:.3f} · z réel au {100 * (ZW < R[1]['z']).mean():.0f}e centile")
t1 = {L: bool(R[L]['z'] >= SEUIL and sum(x > 0 for x in R[L]['brut_an']) >= 4) for L in (1, 2)}
t2 = {L: bool(R[L]['netA'] > 0 and R[L]['trades'] >= 30 and sum(x > 0 for x in R[L]['netA_an']) >= 4) for L in (1, 2)}
okA = t1[1] and t1[2] and t2[1] and t2[2] and RC['netA'] > 0
VA = 'PASSE' if okA else 'NE PASSE PAS'
print(f"  VERDICT A : {VA} · test 1 (timing) {t1} · test 2 (argent Bitvavo) {t2} · contrôle net > 0 : {RC['netA'] > 0}")
# rapporté
BH = dict(BJ); BH['S'] = np.where(np.isfinite(BJ['S']), 1.0, np.nan); rbh = evaluate(BH, 1, ANS)[0]
BHC = dict(BC); BHC['S'] = np.where(np.isfinite(BC['S']), 1.0, np.nan); rbhc = evaluate(BHC, 1, ANS_C)[0]
print(f"  (rapporté) « toujours LONG » : jugement net {pc(rbh['netA'], 1)} · pire baisse {pc(ddown(rbh['weekA']), 1)} · contrôle net {pc(rbhc['netA'], 1)} · pire baisse {pc(ddown(rbhc['weekA']), 1)}")
g1, v1, tr1, C1m = EV[1]
for j, p in enumerate(PAIRS):
    m = v1[:, j]
    if m.any(): print(f"  (rapporté) {p:4s} {int(m.sum()):3d} sem · LONG {int((BJ['S'][:, j][m] > 0).sum()):3d} · net jugement {pc(np.nansum(np.where(m, g1[:, j], 0)) - C1m[:, j].sum(), 1)} de la mise de la paire · contrôle {pc(np.nansum(np.where(vC[:, j], gC[:, j], 0)) - CC[:, j].sum(), 1)}")
trL = [(j, i0, i1, sg) for (j, i0, i1, sg) in tr1 if sg > 0]
rr = np.array([P[BJ['days'][i1] + 7, j] / P[BJ['days'][i0], j] - 1 for (j, i0, i1, sg) in trL]); dd = np.array([(BJ['days'][i1] + 7 - BJ['days'][i0]) / 7 for (j, i0, i1, sg) in trL])
print(f"  (rapporté) trades LONG {len(rr)} · durée médiane {np.median(dd):.0f} sem · gagnants {100 * (rr > 0).mean():.0f} % · gain moyen {pc(rr[rr > 0].mean(), 1)} · perte moyenne {pc(rr[rr <= 0].mean(), 1)}")

# ================================ B · MISE AU RISQUE ================================
def wmon(Bsel):
    """poids de budget au lundi : (n cotées / NP) × (1/σ28) / Σ(1/σ28) ; NaN si la paire n'a pas de signal"""
    Wm = np.full(Bsel['S'].shape, np.nan)
    for i, d in enumerate(Bsel['days']):
        if d - 28 < 0: continue
        sg = np.std(np.diff(LP[d - 28:d + 1], axis=0), axis=0, ddof=1)
        ok = np.isfinite(sg) & (sg > 0) & np.isfinite(Bsel['S'][i])
        if not ok.any(): continue
        inv = np.where(ok, 1.0 / np.where(ok, sg, 1.0), 0.0)
        Wm[i] = np.where(ok, (ok.sum() / NP) * inv / inv.sum(), np.nan)
    return Wm
def eval_w(Bsel, lect, years, egal=False):
    r, g, valid, tr, C, netA = evaluate(Bsel, lect, years)
    Wm = wmon(Bsel) if not egal else np.full(Bsel['S'].shape, 1.0 / NP); n, m = Bsel['S'].shape; W = np.zeros((n, m)); Wc = np.zeros((n, m))
    for (j, i0, i1, sg) in tr:
        if sg <= 0: continue
        w = Wm[i0, j] if np.isfinite(Wm[i0, j]) else 1.0 / NP
        W[i0:i1 + 1, j] = w; Wc[i0:i1 + 1, j] = w
        if i1 + 1 < n and valid[i1 + 1, j]: Wc[i1 + 1, j] = w          # coût de sortie : case plate qui suit
    netB = np.where(valid, W * np.nan_to_num(g) - Wc * C, 0.0)
    wk = netB.sum(1); tt = DAY0 + Bsel['days'] * DAY
    return dict(net=float(netB.sum()), dd=ddown(wk), an=[float(wk[(tt >= a) & (tt < b)].sum()) for a, b in years],
                wmoy={p: float(np.nanmean(Wm[:, j]) * NP) for j, p in enumerate(PAIRS)}), r
RB = {}
for L in (1, 2):
    RB[L], _ = eval_w(BJ, L, ANS)
    eg, _ = eval_w(BJ, L, ANS, egal=True)                                # fidélité : poids égaux = moteur de A
    if abs(eg['net'] - R[L]['netA']) > 1e-9 or abs(eg['dd'] - R[L]['ddA']) > 1e-9: raise SystemExit(f'fidélité B : poids égaux ≠ A ({eg["net"]} / {R[L]["netA"]})')
RBC, _ = eval_w(BC, 1, ANS_C)
ratio = lambda net, dd: net / dd if dd > 0 else float('inf')
critB = {L: bool(RB[L]['dd'] <= R[L]['ddA'] and ratio(RB[L]['net'], RB[L]['dd']) >= ratio(R[L]['netA'], R[L]['ddA'])) for L in (1, 2)}
critBC = bool(ratio(RBC['net'], RBC['dd']) >= ratio(RC['netA'], RC['ddA']))
VB = 'ADOPTÉE' if critB[1] and critB[2] and critBC else 'NON ADOPTÉE'
print(f"\nB · MISE AU RISQUE (1 / σ28, fixée à l'entrée) contre mises égales")
for L in (1, 2):
    print(f"  jugement lecture {L} : net {pc(RB[L]['net'], 1)} (égales {pc(R[L]['netA'], 1)}) · pire baisse {pc(RB[L]['dd'], 1)} (égales {pc(R[L]['ddA'], 1)}) · net / pire baisse {ratio(RB[L]['net'], RB[L]['dd']):.2f} (égales {ratio(R[L]['netA'], R[L]['ddA']):.2f})")
print(f"  contrôle : net {pc(RBC['net'], 1)} (égales {pc(RC['netA'], 1)}) · pire baisse {pc(RBC['dd'], 1)} (égales {pc(RC['ddA'], 1)}) · net / pire baisse {ratio(RBC['net'], RBC['dd']):.2f} (égales {ratio(RC['netA'], RC['ddA']):.2f})")
print(f"  mise moyenne relative (1 = égale) : " + ' · '.join(f"{p} {v:.2f}" for p, v in RB[1]['wmoy'].items()))
print(f"  VERDICT B : {VB} · jugement {critB} · contrôle {critBC}")

# ================================ C · LES BOTS, DISCIPLES ================================
VC = {'V1': 'SANS VOTES', 'V2': 'SANS VOTES'}; resC = None
if VOTES and PREP:
    meta = json.load(open(VOTES + '.json'))
    if not meta.get('jour'): raise SystemExit('votes : il faut talent.js --jour 1')
    vp = meta['pairs']; nV = len(meta['voices']); rowsV = len(meta['idx'])
    V = np.fromfile(VOTES, dtype='<f4')
    if V.size != rowsV * len(vp) * nV: raise SystemExit('taille des votes')
    V = V.reshape(rowsV, len(vp), nV)
    if not np.isfinite(V).all(): raise SystemExit('votes non finis')
    MV = np.clip(V, -1, 1).sum(2) / nV                                   # décision des bots (proxy de preuve_pas.js : Σ borné / nV)
    K0 = json.load(open(os.path.join(PREP, 'BTC.json')))['k']
    tClose = np.array([K0[i][0] + M15 for i in meta['idx']], dtype=np.int64)
    if (tClose % DAY).any(): raise SystemExit('votes hors clôture du jour')
    dday = (tClose - DAY0) // DAY
    ADV = np.full((NDAYS, NP), np.nan)                                   # décision connue à 00:00 UTC du jour d
    for j, p in enumerate(PAIRS):
        jj = vp.index(p + '/USDT')
        for r in range(rowsV):
            if 0 <= dday[r] < NDAYS: ADV[dday[r], j] = MV[r, jj]
    # semaines complètes : lundi m, conseils des jours m … m+6 connus pour les 4 paires, prix jusqu'à m+7
    Sw = {d: BLO['S'][i] for i, d in enumerate(BLO['days'])}
    weeks = [m for m in MON if m + 7 < NDAYS and np.isfinite(ADV[m:m + 7]).all() and np.isfinite(P[m:m + 8]).all() and np.isfinite(Sw[m]).all()]
    weeks = [m for k, m in enumerate(weeks) if k == 0 or weeks[k - 1] == m - 7]   # suite sans trou (arrêt au 1er trou)
    if len(weeks) < 2: raise SystemExit('trop peu de semaines avec votes')
    days = [m + k for m in weeks for k in range(7)]
    Tl = np.array([Sw[m] for m in weeks for k in range(7)])              # tendance de la semaine (1 = LONG)
    Rd = np.array([P[d + 1] / P[d] - 1 for d in days])                   # rendement du jour d
    def simule(short, mode):
        """short : bool [jour × paire] (le conseil dit SHORT) ; mode 'B', 'V1', 'V2' → résultat net par semaine (Σ paires / NP) et détails"""
        nd = len(days); pos = np.zeros((nd, NP)); prev = np.zeros(NP); cost = np.zeros((nd, NP)); ent = []
        attente = np.full(NP, -1)
        for i in range(nd):
            Tt = Tl[i] > 0
            if mode == 'B': cur = Tt.astype(float)
            elif mode == 'V2': cur = (Tt & ~short[i]).astype(float)
            else:
                cur = np.where(~Tt, 0.0, np.where(prev > 0, 1.0, np.where(short[i], 0.0, 1.0)))
                for j in range(NP):
                    if Tt[j] and prev[j] == 0 and attente[j] < 0: attente[j] = i
                    if not Tt[j]: attente[j] = -1
                    if cur[j] > 0 and prev[j] == 0 and attente[j] >= 0: ent.append(i - attente[j]); attente[j] = -1
            cost[i] = SIDE_A * np.abs(cur - prev); pos[i] = cur; prev = cur
        cost[nd - 1] += SIDE_A * prev                                    # fermeture à la fin
        wk = np.zeros((len(weeks), NP))
        for w in range(len(weeks)):
            sl = slice(7 * w, 7 * w + 7)
            wk[w] = np.prod(1 + pos[sl] * Rd[sl], axis=0) - 1 - cost[sl].sum(0)
        return wk.sum(1) / NP, dict(jours_pos=float(pos.mean()), entrees=int((np.diff(np.vstack([np.zeros((1, NP)), pos]), axis=0) > 0).sum()),
                                    retard=float(np.mean(ent)) if ent else None)
    SH = np.array([ADV[d] < 0 for d in days])                            # conseil SHORT des bots
    base, dB = simule(SH, 'B')
    # fidélité : BASE = moteur du 07/12 semaine par semaine (mêmes semaines, coûts aux mêmes bornes)
    ib = [list(BLO['days']).index(m) for m in weeks]
    Bf = {k: (v[ib] if isinstance(v, np.ndarray) else v) for k, v in BLO.items()}; Bf['lo'] = True
    _, gF, vF, _, CF, nF = evaluate(Bf, 1, [(0, 1)])
    ecart = float(np.abs(nF.sum(1) / NP - base).max())
    if ecart > 1e-9: raise SystemExit(f'fidélité : BASE ≠ moteur du 07/12 (écart {ecart:.2e})')
    tw = DAY0 + np.array(weeks) * DAY
    def juge(short):
        out = {}
        for v in ('V1', 'V2'):
            x, det = simule(short, v); dlt = x - base
            z = float(dlt.mean() / (dlt.std(ddof=1) / math.sqrt(len(dlt)))) if dlt.std(ddof=1) > 0 else 0.0
            out[v] = dict(z=z, net=float(x.sum()), dsum=float(dlt.sum()), m1=float(dlt[tw < MOITIE].sum()), m2=float(dlt[tw >= MOITIE].sum()), det=det, dd=ddown(x))
        return out
    reel = juge(SH)
    psh = SH.mean(0)
    rngC = np.random.default_rng(GRAINE + 1); ZC = {'V1': [], 'V2': []}
    for w in range(N_MONDES):
        shw = rngC.random(SH.shape) < psh
        jw = juge(shw)
        for v in ('V1', 'V2'): ZC[v].append(jw[v]['z'])
    SEUILC = {v: max(1.645, float(np.quantile(ZC[v], 0.95))) if N_MONDES else 1.645 for v in ('V1', 'V2')}
    orc = juge(np.array([Rd[i] < 0 for i in range(len(days))]))
    adopte = lambda x, v: bool(x[v]['z'] >= SEUILC[v] and x[v]['m1'] > 0 and x[v]['m2'] > 0)
    temoin = all(adopte(orc, v) for v in ('V1', 'V2'))
    for v in ('V1', 'V2'):
        VC[v] = ('ADOPTÉE' if adopte(reel, v) else 'NON ADOPTÉE') if temoin else 'AUCUN VERDICT (témoin devin non adopté)'
    print(f"\nC · LES BOTS, DISCIPLES DU BOT TENDANCE · {iso(DAY0 + weeks[0] * DAY)} → {iso(DAY0 + (weeks[-1] + 7) * DAY)} · {len(weeks)} semaines · {len(meta['voices'])} voix")
    print(f"  fidélité : BASE = moteur du 07/12 semaine par semaine (écart max {ecart:.1e})")
    print(f"  conseil SHORT des bots : " + ' · '.join(f"{p} {100 * psh[j]:.0f} % des jours" for j, p in enumerate(PAIRS)) + f" · jours en tendance LONG {100 * (Tl > 0).mean():.0f} %")
    print(f"  BASE (tendance seule) : net {pc(base.sum(), 1)} · pire baisse {pc(ddown(base), 1)} · {dB['entrees']} entrées · en position {100 * dB['jours_pos']:.0f} % des jours")
    for v, nom in (('V1', 'entrer maintenant ou attendre'), ('V2', '+ sortir plus tôt')):
        x = reel[v]
        print(f"  {v} « {nom} » : net {pc(x['net'], 1)} · Δ {pc(x['dsum'], 1)} (moitiés {pc(x['m1'], 1)} / {pc(x['m2'], 1)}) · z {x['z']:.2f} / seuil {SEUILC[v]:.2f} · pire baisse {pc(x['dd'], 1)} · {x['det']['entrees']} entrées" + (f" · retard moyen {x['det']['retard']:.1f} j" if x['det']['retard'] is not None else '') + f" → {VC[v]}")
        pw = 100 * np.mean([z >= SEUILC[v] for z in ZC[v]])
        print(f"     témoins : hasard z {np.mean(ZC[v]):+.2f} ± {np.std(ZC[v]):.2f} ({pw:.0f} % au-dessus du seuil) · devin z {orc[v]['z']:.1f}, Δ {pc(orc[v]['dsum'], 0)} → {'ADOPTÉ' if adopte(orc, v) else 'NON ADOPTÉ ✗'}")
    resC = dict(semaines=len(weeks), debut=iso(DAY0 + weeks[0] * DAY), fin=iso(DAY0 + (weeks[-1] + 7) * DAY), base=float(base.sum()), base_dd=ddown(base),
                reel={v: {k: x for k, x in reel[v].items()} for v in reel}, devin={v: {k: x for k, x in orc[v].items()} for v in orc},
                seuil=SEUILC, hasard={v: [float(np.mean(ZC[v])), float(np.std(ZC[v]))] for v in ZC}, short=dict(zip(PAIRS, psh.tolist())), verdict=VC, fidelite=ecart)
else:
    print('\nC · sans --votes / --prep : non calculé')

print(f"\nVERDICTS : A {VA} · B {VB} · C V1 {VC['V1']} · C V2 {VC['V2']}")
clean = lambda r: {k: v for k, v in r.items() if not isinstance(v, np.ndarray)}
json.dump(dict(A=dict(verdict=VA, seuil=SEUIL, test1=t1, test2=t2, jugement={L: clean(R[L]) for L in (1, 2)}, controle=clean(RC),
                      toujours_long=clean(rbh), toujours_long_controle=clean(rbhc)),
               B=dict(verdict=VB, jugement=RB, controle=RBC, critere=critB, critere_controle=critBC), C=resC, cout_cote=dict(zip(PAIRS, SIDE_A.tolist()))),
          open(os.path.join(D, 'plan_tendance.json'), 'w'), ensure_ascii=False, default=float)
print(f"durée {time.time() - t_load:.0f} s · {os.path.join(D, 'plan_tendance.json')}")
