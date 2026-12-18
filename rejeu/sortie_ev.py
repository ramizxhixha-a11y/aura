# [GO SORTIE EV · 19/12/2026] rejeu/sortie_ev.py — la sortie de l'EV au pas du jour : les vraies décisions du jour, leur vrai chemin heure par heure.
# Rams (19/12 00:06 « Ok continue » = go de la mission proposée : « la sortie au jour … vérifier que l'EV garde ses positions assez longtemps, et que
# ses sorties ne suivent pas encore des règles de 15 min »).
# Mode d'emploi : python3 -I rejeu/sortie_ev.py <backup du serveur> <dossier des bougies 1 h Binance : BTC.json, ETH.json… (api/v3/klines brut)>
# Lit des JSON, n'exécute rien. Reprend rejeu/bilan_jour.py (décisions du jour notées par 03 _thNote, coût Bitvavo de la paire 10e6, tenue 03 _thWalk).
#
# CE QUE FAIT L'EV AUJOURD'HUI (*code*, 20261218c) pour une position des bots au jour (k = 11,99, 18d) :
#   10f : à l'ouverture, objectif TP = max(0,6·k ; c·3,2·(k + 9·v)) %, stop SL = max(0,45·k ; min(140·v ; TP / 1,4)) % (v = cv20 des bougies du jour,
#   c = conviction) → écrits sur la position (np.tp / np.sl ; 09d1 ne les remplace pas : « if (pos.sl == null) ») ; 10f _botExitSweep à chaque tick :
#   SL, TP, et BREAKEVEN — à 45 % du chemin vers le TP, le stop passe à l'entrée ± 0,1 % (A13, 17/09, réglé à 15 min). Les autres sorties ne jouent
#   pas au jour : perte max 18-36 % (_lossCapSweep), durée max ≥ 80 jours et « Signal inversé » à conviction > 0,65 (10f, cycle = 1 jour),
#   règles apprises (0 chemin au pas du jour, go appris), « retournement » de 10d jamais appelé (grep : défini, aucun appel).
#
# RÈGLE ÉCRITE AVANT LE CALCUL (poussée sur la branche travail/sortie-ev avant toute sortie de ce script) :
#   Mêmes entrées pour toutes les sorties : chaque décision du jour non muette (|c| ≥ 0,03, 12b VETO), des bots (dcThreshold.pend) et de l'ancien
#   décideur (avantBots.pend), à part ; chemin = bougies Binance de 1 h depuis l'entrée (dans une heure : stop avant objectif, le breakeven ne joue
#   qu'à l'heure suivante — prudent) ; net = sens × mouvement − coût Bitvavo aller-retour de la paire.
#   E1 = la sortie actuelle (TP, SL, breakeven) · E2 = la même sans breakeven · H1, H2, H4 = tenue 1, 2, 4 jours (03 _thWalk, perte max).
#   Verdict « la sortie actuelle coûte » SEULEMENT si la meilleure tenue bat E1 : (1) en net moyen par trade, (2) sur la majorité des jours
#   indépendants (une bougie = une preuve, 10b), (3) sur chacune des deux moitiés (décisions avant / à partir du 13/12 00:00 UTC). Sinon : rien ne change.
#   Aucun chiffre n'est choisi sur ces données (deux semaines, un marché qui baisse) : un remède ne peut reprendre qu'une règle DÉJÀ dans l'app.
import json, sys, os, importlib.util, math
from collections import defaultdict

ici = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('bilan_jour', os.path.join(ici, 'bilan_jour.py'))
bj = importlib.util.module_from_spec(spec); spec.loader.exec_module(bj)

K = 11.99            # 18d TF_ECHELLE['1j']
VOIX = 0.03          # 12b VETO
BE = 0.45            # 10f _botExitSweep : breakeven à 45 % du chemin
BE_OFF = 0.001       # entrée ± 0,1 %
MOITIE = 1797120000000   # 13/12/2026 00:00 UTC
H = 3600000


def niveaux(c, v):
    tp = max(0.6 * K, c * 3.2 * (K + v * 9))
    sl = max(0.45 * K, min(v * 100 * 1.4, tp / 1.4))
    return tp, sl


def cv20(cl):
    mu = sum(cl) / len(cl)
    return (sum((x - mu) ** 2 for x in cl) / len(cl)) ** 0.5 / mu if mu > 0 else 0


def sortie(q, bars, tp, sl, cost, be):
    """E1 / E2 sur les bougies de 1 h. Rend (net %, raison, heures tenues)."""
    d, px = q['d'], q['px']
    stop = -sl                     # en % de l'entrée, côté de la position
    arme = False
    last = None
    for b in bars:
        if b[0] + H <= q['t']:
            continue
        hi, lo = float(b[2]), float(b[3]); last = b
        fav = ((hi - px) if d > 0 else (px - lo)) / px * 100
        adv = ((lo - px) if d > 0 else (px - hi)) / px * 100    # négatif
        if adv <= stop:
            return stop - cost, ('breakeven' if arme else 'stop'), (b[0] - q['t']) / H
        if fav >= tp:
            return tp - cost, 'objectif', (b[0] - q['t']) / H
        if be and not arme and fav >= BE * tp:
            arme = True; stop = BE_OFF * 100    # actif à partir de l'heure suivante
    if last is None:
        return None, 'sans données', 0
    mv = (float(last[4]) - px) / px * 100 * d
    return mv - cost, 'ouverte', (last[0] - q['t']) / H


def main():
    if len(sys.argv) < 3:
        print('usage : python3 -I rejeu/sortie_ev.py <backup> <dossier 1 h>'); sys.exit(2)
    S = json.load(open(sys.argv[1]))['aura']; D = sys.argv[2]
    T = S['dcThreshold']; A = T.get('avantBots') or {}
    dec = [dict(q, _qui='bots') for q in T.get('pend', []) if q.get('tf') == '1j'] + [dict(q, _qui='avant') for q in A.get('pend', []) if q.get('tf') == '1j']
    dec = [q for q in dec if q['c'] >= VOIX]
    rc = S.get('realCandles') or {}
    ev = S['walletStore']['paperReal']
    cand = {p: (ps.get('candles') or []) for p, ps in ev['pairStates'].items()}
    now = max(q['t'] for q in dec) + 1
    bars = {}
    for p in set(q['p'] for q in dec):
        f = os.path.join(D, p.split('/')[0] + '.json')
        if os.path.exists(f):
            bars[p] = json.load(open(f))
    R = defaultdict(list)          # (qui, sortie) → [(k, moitié, net)]
    raisons = defaultdict(lambda: defaultdict(int)); tenue = defaultdict(list); lv = []
    for q in dec:
        cost = bj.cout_bitvavo(q['p']); b = bars.get(q['p'])
        if cost is None or not b:
            continue
        jours = [x for x in ((rc.get(q['p']) or {}).get('1j') or []) if isinstance(x, dict) and not x.get('_gap') and x.get('ts', 0) < q['s0']]
        v = cv20([float(x['c']) for x in jours[-20:]]) if len(jours) >= 3 else 0.015
        tp, sl = niveaux(q['c'], v); lv.append((tp, sl))
        m = 'avant' if q['t'] < MOITIE else 'après'
        for nom, be in (('E1 sortie actuelle', True), ('E2 sans breakeven', False)):
            n, why, h = sortie(q, b, tp, sl, cost, be)
            if n is not None:
                R[(q['_qui'], nom)].append((q['k'], m, n, id(q))); R[('tous', nom)].append((q['k'], m, n, id(q)))
                if be:
                    raisons[q['_qui']][why] += 1; tenue[q['_qui']].append(h)
        o = bj.walk(q, cand.get(q['p']) or [], cost, now)
        for i, hz in enumerate(bj.TH_HZ[:3]):
            if isinstance(o[i], (int, float)) and not isinstance(o[i], bool):
                R[(q['_qui'], f'H{hz} tenue {hz} j')].append((q['k'], m, o[i], id(q))); R[('tous', f'H{hz} tenue {hz} j')].append((q['k'], m, o[i], id(q)))
    print('═══ SORTIE DE L\'EV AU PAS DU JOUR ═══')
    print('backup', sys.argv[1], '· sauvé', S.get('savedAt'), '· décisions non muettes', len(dec), '(bots', sum(1 for q in dec if q['_qui'] == 'bots'), ', avant', sum(1 for q in dec if q['_qui'] == 'avant'), ')')
    if lv:
        print(f"niveaux 10f calculés : objectif {min(x[0] for x in lv):.2f} à {max(x[0] for x in lv):.2f} % · stop {min(x[1] for x in lv):.2f} à {max(x[1] for x in lv):.2f} % · breakeven armé à {BE:.0%} de l'objectif")
    for qui in ('bots', 'avant'):
        print(f"  E1 ({qui}) : raisons de sortie {dict(raisons[qui])} · tenue médiane {sorted(tenue[qui])[len(tenue[qui]) // 2] if tenue[qui] else 0:.0f} h")
    out = {}
    for qui in ('bots', 'avant', 'tous'):
        print(f'— {qui} —')
        for nom in ('E1 sortie actuelle', 'E2 sans breakeven', 'H1 tenue 1 j', 'H2 tenue 2 j', 'H4 tenue 4 j'):
            L = R[(qui, nom)]
            if not L:
                continue
            pj = defaultdict(list); pm = defaultdict(list)
            for k, m, n, _ in L:
                pj[k].append(n); pm[m].append(n)
            jm = {k: sum(v) / len(v) for k, v in pj.items()}
            mm = {m: round(sum(v) / len(v), 3) for m, v in pm.items()}
            moy = sum(x[2] for x in L) / len(L)
            print(f"  {nom:20s} net {moy:+.3f} %/trade · n {len(L)} · {len(jm)} jour(s), {sum(1 for x in jm.values() if x > 0)} positif(s) · moitiés {mm}")
            out[f'{qui}|{nom}'] = {'moy': round(moy, 3), 'n': len(L), 'jours': {str(k): round(v, 3) for k, v in jm.items()}, 'moities': mm}
    # le verdict de la règle, pour chaque groupe — sur les MÊMES entrées (règle écrite avant le calcul) : les seules décisions dont l'horizon est atteint
    # (correction du 19/12 avant tout verdict : la 1re sortie comparait E1 sur 69 décisions à H2 sur 40 — les plus récentes n'ont pas d'horizon)
    def apparie(qui, hz):
        e = {x[3]: x for x in R[(qui, 'E1 sortie actuelle')]}; h = {x[3]: x for x in R[(qui, hz)]}
        ids = [i for i in h if i in e]
        return [(h[i][0], h[i][1], e[i][2], h[i][2]) for i in ids]
    for qui in ('bots', 'tous'):
        for hz in ('H1 tenue 1 j', 'H2 tenue 2 j', 'H4 tenue 4 j'):
            P = apparie(qui, hz)
            if not P:
                continue
            pj = defaultdict(lambda: [[], []]); pm = defaultdict(lambda: [[], []])
            for k, m, e1, hh in P:
                pj[k][0].append(e1); pj[k][1].append(hh); pm[m][0].append(e1); pm[m][1].append(hh)
            me1 = sum(x[2] for x in P) / len(P); mhh = sum(x[3] for x in P) / len(P)
            mieux = sum(1 for v in pj.values() if sum(v[1]) / len(v[1]) > sum(v[0]) / len(v[0]))
            mo = {m: (round(sum(v[0]) / len(v[0]), 3), round(sum(v[1]) / len(v[1]), 3)) for m, v in pm.items()}
            c1 = mhh > me1; c2 = mieux * 2 > len(pj); c3 = all(m in mo and mo[m][1] > mo[m][0] for m in ('avant', 'après'))
            print(f"  règle · {qui} · {hz} contre E1, mêmes {len(P)} décisions : E1 {me1:+.3f} → {mhh:+.3f} %/trade · (1) {c1} · (2) jours {mieux}/{len(pj)} {c2} · (3) moitiés (E1, tenue) {mo} {c3} → {'LA SORTIE ACTUELLE COÛTE' if (c1 and c2 and c3) else 'pas établi'}")
    print(json.dumps({k: {'moy': v['moy'], 'n': v['n']} for k, v in out.items()}))


if __name__ == '__main__':
    main()
