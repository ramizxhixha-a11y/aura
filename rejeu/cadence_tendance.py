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
import sys, os, io, zipfile, math, datetime, time, re as _re
import numpy as np

ARGS = sys.argv[1:]
D = next((a for i, a in enumerate(ARGS) if not a.startswith('--') and (i == 0 or not ARGS[i - 1].startswith('--'))), 'donnees')
def opt(k, d):
    return ARGS[ARGS.index(k) + 1] if k in ARGS else d
N_MONDES = int(opt('--mondes', 500)); GRAINE = int(opt('--graine', 20261219))
PAIRS = 'BTC ETH SOL XRP'.split(); NP = len(PAIRS); DAY = 86400000
_t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', '10e6-frais-slippage.js'), encoding='utf-8').read()
def _ar(p):
    m = _re.search(r"'" + p + r"/USDT':\s*\['[A-Z]+-[A-Z]+',\s*([0-9.]+),\s*([0-9.]+),\s*([0-9.]+)\]", _t)
    if not m: raise SystemExit('10e6 : pas de coût Bitvavo pour ' + p)
    tk, e1, e2 = map(float, m.groups()); return (2 * tk + max(e1, e2)) / 100
SIDE_A = np.array([_ar(p) / 2 for p in PAIRS])
def T(s): return int(datetime.datetime.strptime(s, '%Y-%m-%d').replace(tzinfo=datetime.timezone.utc).timestamp() * 1000)
def iso(ms): return datetime.datetime.fromtimestamp(ms / 1000, datetime.timezone.utc).strftime('%d/%m/%Y')
J0, J1 = T('2018-10-01'), T('2024-10-01')
C0, C1 = T('2024-10-01'), T('2026-12-14')
ANS = [(T(f'{y}-10-01'), T(f'{y + 1}-10-01')) for y in range(2018, 2024)]
MOITIE = T('2021-10-01')

def rows(path):
    with zipfile.ZipFile(path) as z:
        for name in z.namelist():
            for line in io.TextIOWrapper(z.open(name), encoding='utf-8'):
                c = line.strip().split(',')
                if c and c[0][:1].isdigit(): yield c

# ---- prix du jour P_d (chargeur de rejeu/plan_tendance.py, inchangé) ----
t_load = time.time()
DAY0 = T('2018-08-01'); NDAYS = (T('2026-12-19') - DAY0) // DAY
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
DOW = np.array([datetime.datetime.fromtimestamp((DAY0 + d * DAY) / 1000, datetime.timezone.utc).weekday() for d in range(NDAYS)])
MON = [d for d in range(NDAYS) if DOW[d] == 0]
LAST = int(np.max(np.where(np.isfinite(P).all(1))[0]))           # dernier jour où les 4 prix sont connus

# ---- moteur A (copié de rejeu/plan_tendance.py, non retouché) : sert au témoin de FIDÉLITÉ ----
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
def netA_semaines(B):
    S, R = B['S'], B['R1']; valid = np.isfinite(S) & np.isfinite(R)
    g = np.where(valid, S * R, np.nan); C = costs(S, valid, SIDE_A)
    return np.where(valid, g - C, 0.0).sum(1) / NP
def ddown(w):
    c = np.cumsum(w); return float((np.maximum.accumulate(np.concatenate([[0], c]))[1:] - c).max()) if len(c) else 0.0
pc = lambda x, d=2: f"{x * 100:+.{d}f} %"

# ---- les règles, jour par jour (position tenue de P_d à P_(d+1)) ----
def sig28(Px):
    s = np.full((NDAYS, NP), np.nan); s[28:] = Px[28:] / Px[:-28] - 1
    return np.where(np.isfinite(s), (s > 0).astype(float), 0.0)
def pos_lundi(Px, k=0):                                              # règle du lundi ancrée sur le jour k de la semaine (0 = lundi)
    s = sig28(Px); pos = np.zeros((NDAYS, NP)); cur = np.zeros(NP)
    for d in range(NDAYS):
        if DOW[d] == k: cur = s[d]
        pos[d] = cur
    return pos
def pos_jour(Px): return sig28(Px)
def semaines(t0, t1):
    return [m for m in MON if DAY0 + m * DAY >= t0 and DAY0 + m * DAY < t1 and m + 7 <= LAST and m - 28 >= 0]
def simule(pos, Px, weeks, retard=0, W=None):
    """pos [jour × paire] ∈ {0,1} ; retard 1 = lecture 2 ; W : mise par paire FIXÉE à l'entrée (None = égales) → net par semaine (Σ / NP), coûts, entrées"""
    d0, d1 = weeks[0], weeks[-1] + 7; idx = np.arange(d0, d1)
    ps = pos[idx - retard].copy()
    Rd = Px[idx + 1] / Px[idx] - 1
    ok = np.isfinite(Rd) & np.isfinite(Px[idx]); ps = np.where(ok, ps, 0.0); Rd = np.where(ok, Rd, 0.0)
    w = np.ones_like(ps)
    if W is not None:
        cur = np.zeros(NP); prev = np.zeros(NP)
        for i, d in enumerate(idx):
            ent = (ps[i] > 0) & (prev == 0); cur = np.where(ent, W[d], cur); w[i] = cur; prev = ps[i]
    prev = np.vstack([np.zeros((1, NP)), ps[:-1]])
    cost = SIDE_A * np.abs(ps - prev) * w
    cost[-1] += SIDE_A * ps[-1] * w[-1]                              # fermeture à la fin de la fenêtre (comme le moteur A)
    nW = len(weeks)
    g = np.prod(1 + (ps * w * Rd).reshape(nW, 7, NP), axis=1) - 1 - cost.reshape(nW, 7, NP).sum(1)
    return g.sum(1) / NP, float(cost.sum() / NP), int(((ps - prev) > 0).sum())
def z_de(x): return float(x.mean() / (x.std(ddof=1) / math.sqrt(len(x)))) if len(x) > 1 and x.std(ddof=1) > 0 else 0.0
def juge(posV, posB, Px, weeks, retard=0):
    v, cv, ev = simule(posV, Px, weeks, retard); b, cb, eb = simule(posB, Px, weeks, retard); dl = v - b
    tw = DAY0 + np.array(weeks) * DAY
    return dict(z=z_de(dl), dsum=float(dl.sum()), m1=float(dl[tw < MOITIE].sum()), m2=float(dl[tw >= MOITIE].sum()),
                ans=[float(dl[(tw >= a) & (tw < b2)].sum()) for a, b2 in ANS], net=float(v.sum()), netB=float(b.sum()),
                frais=cv, fraisB=cb, entrees=ev, entreesB=eb, dd=ddown(v), ddB=ddown(b), n=len(weeks))

print(f"RED TEAM DE LA CADENCE — Bot Tendance (28 j, LONG ou rien) sur {' '.join(PAIRS)} · coût Bitvavo · chargement {time.time() - t_load:.0f} s")
print('  coût d\'un côté (Bitvavo) : ' + ' · '.join(f'{p} {SIDE_A[j] * 100:.4f} %' for j, p in enumerate(PAIRS)) + f" · dernier jour connu {iso(DAY0 + LAST * DAY)}")
WJ, WC = semaines(J0, J1), semaines(C0, C1)
PL, PJ = pos_lundi(P), pos_jour(P)

# FIDÉLITÉ : LUNDI = moteur A semaine par semaine
BA = sel(build(P, longonly=True), J0, J1)
wkA = netA_semaines(BA)
mondays_A = list(BA['days'])
if mondays_A != WJ: raise SystemExit(f'fidélité : semaines ≠ moteur A ({len(mondays_A)} / {len(WJ)})')
b1, _, _ = simule(PL, P, WJ)
ecart = float(np.abs(b1 - wkA).max())
if ecart > 1e-9: raise SystemExit(f'fidélité : LUNDI ≠ moteur A (écart {ecart:.2e})')
print(f"  FIDÉLITÉ : LUNDI = moteur A du plan semaine par semaine ({len(WJ)} semaines, écart max {ecart:.1e}) · net A {pc(wkA.sum(), 1)}")

# SEUIL : mondes aux tendances détruites (signe de chaque rendement journalier tiré au hasard, même tirage pour les 4 paires)
rng = np.random.default_rng(GRAINE); ZW = []
LP = np.log(P); first = [int(np.argmax(np.isfinite(P[:, j]))) for j in range(NP)]
r_d = np.nan_to_num(np.diff(LP, axis=0), nan=0.0)
for w in range(N_MONDES):
    cc = rng.choice([-1.0, 1.0], size=NDAYS - 1)
    cum = np.vstack([np.zeros((1, NP)), np.cumsum(cc[:, None] * r_d, axis=0)])
    Pw = np.where(np.isfinite(P), np.exp(LP[first, range(NP)] + cum - cum[first, range(NP)]), np.nan)
    ZW.append(juge(pos_jour(Pw), pos_lundi(Pw), Pw, WJ)['z'])
ZW = np.array(ZW); SEUIL = max(1.645, float(np.quantile(ZW, 0.95))) if N_MONDES else 1.645
print(f"  MONDES TÉMOINS ({N_MONDES}, graine {GRAINE}) : z {ZW.mean():+.2f} ± {ZW.std():.2f} · quantile 95 % {np.quantile(ZW, 0.95):+.2f} → SEUIL {SEUIL:.3f}")

def porte(posV, label):
    r1, r2, rc = juge(posV, PL, P, WJ, 0), juge(posV, PL, P, WJ, 1), juge(posV, PL, P, WC, 0)
    ok = (r1['z'] >= SEUIL and r2['z'] >= SEUIL and r1['m1'] > 0 and r1['m2'] > 0 and sum(x > 0 for x in r1['ans']) >= 4 and rc['dsum'] > 0)
    return ok, r1, r2, rc
okD, r1, r2, rc = porte(PJ, 'CHAQUE JOUR')
# témoins
dev = np.zeros((NDAYS, NP)); dev[:-1] = np.where(np.isfinite(P[1:] / P[:-1]), (P[1:] > P[:-1]).astype(float), 0.0)
def porte_devin():
    # le devin sait toujours si le jour monte : aucune décision retardée en lecture 2 (on décale d'abord pour annuler le retard)
    dv2 = np.zeros_like(dev); dv2[:-1] = dev[1:]
    a, b = juge(dev, PL, P, WJ, 0), juge(dv2, PL, P, WJ, 1); c = juge(dev, PL, P, WC, 0)
    ok = (a['z'] >= SEUIL and b['z'] >= SEUIL and a['m1'] > 0 and a['m2'] > 0 and sum(x > 0 for x in a['ans']) >= 4 and c['dsum'] > 0)
    return ok, a, b, c
okDev, dA, dB, dC = porte_devin()
idxJ = np.arange(WJ[0], WJ[-1] + 7); freq = PJ[idxJ].mean(0)
rngH = np.random.default_rng(GRAINE + 1)
hz = np.where(np.isfinite(P), (rngH.random((NDAYS, NP)) < freq).astype(float), 0.0)
okHaz, hA, hB, hC = porte(hz, 'HASARD')
temoins = okDev and not okHaz
VERDICT = ('ADOPTÉE' if okD else 'NON') if temoins else 'PAS ASSEZ DE DONNÉES (témoin aveugle)'

print(f"\nJUGEMENT {iso(DAY0 + WJ[0] * DAY)} → {iso(DAY0 + (WJ[-1] + 7) * DAY)} · {len(WJ)} semaines")
print(f"  LUNDI       : net {pc(r1['netB'], 1)} · {r1['entreesB']} entrées · frais {pc(r1['fraisB'], 1)} · pire baisse {pc(r1['ddB'], 1)}")
print(f"  CHAQUE JOUR : net {pc(r1['net'], 1)} · {r1['entrees']} entrées · frais {pc(r1['frais'], 1)} · pire baisse {pc(r1['dd'], 1)}")
print(f"  Δ (jour − lundi) lecture 1 : {pc(r1['dsum'], 1)} · z {r1['z']:.2f} / seuil {SEUIL:.2f} · moitiés {pc(r1['m1'], 1)} / {pc(r1['m2'], 1)} · années {' · '.join(pc(x, 1) for x in r1['ans'])}")
print(f"  Δ lecture 2 (un jour de retard) : {pc(r2['dsum'], 1)} · z {r2['z']:.2f}")
print(f"CONTRÔLE {iso(DAY0 + WC[0] * DAY)} → {iso(DAY0 + (WC[-1] + 7) * DAY)} · {len(WC)} semaines : LUNDI net {pc(rc['netB'], 1)} · CHAQUE JOUR net {pc(rc['net'], 1)} · Δ {pc(rc['dsum'], 1)} · z {rc['z']:.2f} · pire baisse {pc(rc['ddB'], 1)} / {pc(rc['dd'], 1)}")
print(f"TÉMOINS : devin Δ {pc(dA['dsum'], 0)} z {dA['z']:.1f} / {dB['z']:.1f} → {'ADOPTÉ' if okDev else 'NON ADOPTÉ ✗'} · hasard Δ {pc(hA['dsum'], 1)} z {hA['z']:.2f} / {hB['z']:.2f} → {'ADOPTÉ ✗' if okHaz else 'NON'} · mondes au-dessus du seuil {100 * (ZW >= SEUIL).mean():.1f} %")
print(f"VERDICT « décider chaque jour » : {VERDICT}")

# ---------------- RAPPORTÉ (hors verdict) ----------------
print("\nRAPPORTÉ")
AL = np.where(np.isfinite(P), 1.0, 0.0)
bh = simule(AL, P, WJ); bhc = simule(AL, P, WC)
print(f"  « toujours LONG » : jugement net {pc(bh[0].sum(), 1)} · pire baisse {pc(ddown(bh[0]), 1)} · contrôle net {pc(bhc[0].sum(), 1)} · pire baisse {pc(ddown(bhc[0]), 1)}")
noms = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
for k in range(7):
    pk = pos_lundi(P, k); a = juge(pk, PL, P, WJ); c = juge(pk, PL, P, WC)
    print(f"  règle hebdo ancrée le {noms[k]:9s}: jugement net {pc(a['net'], 1)} (Δ / lundi {pc(a['dsum'], 1)}, z {a['z']:+.2f}) · contrôle net {pc(c['net'], 1)} (Δ {pc(c['dsum'], 1)})")
inJ = PJ[idxJ]; inL = PL[idxJ]
print(f"  jours en position (jugement) : lundi {100 * inL.mean():.0f} % · chaque jour {100 * inJ.mean():.0f} % · jours où seul « chaque jour » est dedans {100 * ((inJ > 0) & (inL == 0)).mean():.1f} % · seul le lundi {100 * ((inL > 0) & (inJ == 0)).mean():.1f} %")
# mises au risque (B du plan) : q ∝ 1/σ28 au jour d'entrée, budget = paires cotées / 4 × 4
lr = np.vstack([np.full((1, NP), np.nan), np.diff(np.log(P), axis=0)])
SIG = np.full((NDAYS, NP), np.nan)
for d in range(29, NDAYS): SIG[d] = np.std(lr[d - 27:d + 1], axis=0, ddof=1)
inv = 1 / SIG; nC = np.isfinite(inv).sum(1, keepdims=True)
Wq = np.where(np.isfinite(inv), inv / np.nansum(inv, axis=1, keepdims=True) * nC, 0.0)
for nom, WW in (('jugement', WJ), ('contrôle', WC)):
    bq = simule(PL, P, WW, 0, Wq)[0]; jq = simule(PJ, P, WW, 0, Wq)[0]
    print(f"  mises au risque (1/σ28) · {nom} : lundi net {pc(bq.sum(), 1)} pire baisse {pc(ddown(bq), 1)} · chaque jour net {pc(jq.sum(), 1)} pire baisse {pc(ddown(jq), 1)} · Δ {pc((jq - bq).sum(), 1)}")
# MAINTENANT
s_now = P[LAST] / P[LAST - 28] - 1; lm = max(m for m in MON if m <= LAST); s_lun = P[lm] / P[lm - 28] - 1
print(f"  MAINTENANT ({iso(DAY0 + LAST * DAY)} 00:00 UTC) : 28 j " + ' · '.join(f"{p} {pc(s_now[j], 1)}" for j, p in enumerate(PAIRS)) + f" · au lundi {iso(DAY0 + lm * DAY)} : " + ' · '.join(f"{p} {pc(s_lun[j], 1)}" for j, p in enumerate(PAIRS)))
fl = [(iso(DAY0 + d * DAY), PAIRS[j]) for d in range(LAST - 45, LAST + 1) for j in range(NP) if PJ[d, j] != PJ[d - 1, j]]
print('  « chaque jour » a changé de position les 45 derniers jours : ' + (' · '.join(f"{p} {t}" for t, p in fl) if fl else 'jamais'))
