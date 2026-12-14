# [GO BILAN JOUR · 13/12/2026] rejeu/bilan_jour.py — le bilan de l'EV au pas du JOUR (go jour, 06/12) contre ses trades de 15 min.
# Mode d'emploi : python3 -I rejeu/bilan_jour.py <backup du serveur> (rejeu/pont.js backup) [--json SORTIE] [--avant : section C à la règle d'avant 20261213a]
# Lit un backup (JSON, jamais exécuté) et dit :
#   A. les trades de l'EV : ceux de 15 min (mémoire des trades 10c) et ceux pris depuis le passage au jour ;
#   B. les décisions du jour notées par le seuil appris (03 _thNote : 11 paires × chaque bougie close du jour), leur force (c = |signal|) et
#      leur résultat VIRTUEL à 1, 2 et 4 jours sur les vraies bougies du jour du backup — même chemin que 03 _thWalk (perte max, bougie d'entrée,
#      sortie à la clôture de la bougie de l'horizon), au coût Bitvavo de la paire (10e6 COUT_RE_BITVAVO) et au barème de l'app (0,275 %) ;
#      témoins : les mêmes entrées toujours LONG et dans le sens contraire (la mesure voit-elle une différence ?) ;
#   C. le verrou : l'espérance nette des 20 dernières clôtures de chaque paire (10e6 _netExpectancyPct, mot pour mot) et le plancher de
#      conviction qu'elle impose en 10f (0,30 ; + 0,12 si < −0,15 %/trade ; + 0,10 sur la porte par régime si < 0) — puis, pour chaque décision,
#      si elle POUVAIT ouvrir même avec le bonus technique maximal (+0,25, 10f techBonus) ;
#   D. le RE : la règle du seuil appris à son pas (5 min) — fermée ou non, et la moyenne nette de ses décisions.
# Une bougie = une preuve (10b) : les 11 paires d'un même jour ne font qu'UN essai indépendant ; rien n'est « prouvé » sur 7 jours.
import json, sys, math, datetime as D
from collections import defaultdict, Counter

COUT_APP = 0.275          # barème de l'app (10e6 _roundTripCostPct : 2 × (taker 0,1 % + slippage 0,03 %) + funding 0,005 % × 3)
COUT_RE_BITVAVO = {       # 10e6 COUT_RE_BITVAVO (taker, écart achat, écart vente) — coût = 2 × taker + max(écarts)
  'BTC/USDT': (0.05, 0.050, 0.050), 'ETH/USDT': (0.05, 0.054, 0.050), 'SOL/USDT': (0.05, 0.053, 0.052), 'XRP/USDT': (0.05, 0.064, 0.053),
  'ADA/USDT': (0.05, 0.159, 0.109), 'DOGE/USDT': (0.05, 0.358, 0.155), 'PEPE/USDT': (0.05, 0.543, 0.310), 'AVAX/USDT': (0.25, 0.037, 0.053),
  'LINK/USDT': (0.25, 0.057, 0.047), 'BNB/USDT': (0.25, 0.046, 0.053), 'DOT/USDT': (0.25, 0.122, 0.127), 'EUR/USDT': (0.10, 0.011, 0.011)}
TH_HZ = [1, 2, 4, 8, 16]  # 03 TH_HZ
F_JOUR = 86400000
TECH_MAX = 0.25           # 10f : techBonus ≤ 0,25
PLANCHER = 0.30           # 10f _convFloor hors seuil appris (EV libre)
SURV = 0.12               # 10f : + 0,12 si l'espérance nette de la paire < −0,15 %/trade
COST_EXP_TRADES, COST_EXP_MIN = 20, 10   # 10e6 : 20 dernières clôtures, neutre sous 10


def cout_bitvavo(p):
    c = COUT_RE_BITVAVO.get(p)
    return None if c is None else round(2 * c[0] + max(c[1], c[2]), 4)


def u(ms):
    return D.datetime.fromtimestamp(ms / 1000, D.timezone.utc).strftime('%d/%m %H:%M') if ms else '—'


def walk(q, arr, cost, now, d=None):
    """03 _thWalk, porté : chemin sur les bougies CLOSES (la dernière est en cours), perte max, horizons."""
    d = q['d'] if d is None else d
    f = F_JOUR
    s = q['s0'] - f                     # comme q.s au départ (s0 − f)
    hit = 0
    cut = 0
    for i in range(len(arr) - 1):
        b = arr[i]
        if not (b['ts'] > s):
            continue
        if b['ts'] > s + f:
            cut = s + f
            break
        if b.get('_gap'):
            break
        lo, hi = float(b['l']), float(b['h'])
        if b['ts'] == q['s0']:
            lo = lo if lo < q['el'] else math.inf
            hi = hi if hi > q['eh'] else -math.inf
        adv = (q['px'] - lo) / q['px'] * 100 if d > 0 else (hi - q['px']) / q['px'] * 100
        if not hit and adv >= q['cap']:
            hit = b['ts']
        s = b['ts']
    out = []
    for h in TH_HZ:
        x = ((q['t'] + h * f) // f) * f
        if hit and hit <= x:
            out.append(round(-q['cap'] - cost, 4)); continue
        if cut and x >= cut - f:
            out.append(False); continue
        j = next((k for k, b in enumerate(arr) if b['ts'] == x), -1)
        if 0 <= j < len(arr) - 1 and s >= x and not arr[j].get('_gap') and float(arr[j]['c']) > 0:
            mv = (float(arr[j]['c']) - q['px']) / q['px'] * 100
            out.append(round(d * mv - cost, 4)); continue
        out.append(None)                # horizon pas encore atteint
    return out


def tf_key(tf):
    """18d _tfKey : pas sans échelle mesurée (5 min, AA…) → clé 15 min."""
    return tf if tf in ('1h', '4h', '1j') else '15m'


def net_exp(trades, cost, key=None):
    """10e6 _lastCloses + _netExpectancyPct, mot pour mot (rangées « position », mise > 0, les 20 plus récentes).
    key : clé du pas du mode traité (règle de 20261213a, go bilan jour) — None = toutes les clôtures (règle d'avant)."""
    closes = []
    for t in reversed(trades or []):
        if len(closes) >= COST_EXP_TRADES:
            break
        if key is not None and tf_key((t or {}).get('tf') or '15m') != key:
            continue
        if t and t.get('type') == 'position' and isinstance(t.get('pnlUsdt'), (int, float)) and isinstance(t.get('stakeUsdt'), (int, float)) and t['stakeUsdt'] > 0:
            closes.append(t)
    if len(closes) < COST_EXP_MIN:
        return None
    g = sum(t['pnlUsdt'] / t['stakeUsdt'] * 100 for t in closes) / len(closes)
    return {'n': len(closes), 'brut': round(g, 3), 'net': round(g - cost, 3), 'tf': Counter((t.get('tf') or '15m') for t in closes)}


def moy(xs):
    xs = [x for x in xs if isinstance(x, (int, float)) and not isinstance(x, bool)]
    return (round(sum(xs) / len(xs), 3), len(xs)) if xs else (None, 0)


def main():
    if len(sys.argv) < 2:
        print(__doc__ or 'usage : python3 -I rejeu/bilan_jour.py <backup> [--json SORTIE]'); sys.exit(2)
    src = sys.argv[1]
    out_json = sys.argv[sys.argv.index('--json') + 1] if '--json' in sys.argv else None
    S = json.load(open(src))['aura']
    ev = S['walletStore']['paperReal']
    T = S.get('dcThreshold') or {}
    A = T.get('avantBots') or {}
    R = {'backup': src, 'savedAt': S.get('savedAt')}

    # ── B. les décisions du jour (EV) ──
    dec = [q for q in (T.get('pend') or []) + (A.get('pend') or []) if isinstance(q, dict) and q.get('tf') == '1j']
    dec.sort(key=lambda q: (q['k'], q['p']))
    mig = min(q['t'] for q in dec) if dec else None
    now = max([q['t'] for q in dec] + [0]) + 1
    cand = {p: (ps.get('candles') or []) for p, ps in ev['pairStates'].items()}

    # ── A. les trades de l'EV ──
    mem = [t for t in (S.get('tradeContextMemory') or []) if t.get('closedAt') and isinstance(t.get('pnlPct'), (int, float))]
    m15 = [t for t in mem if (t.get('tf') or '15m') == '15m']
    gross15 = [t['pnlPct'] for t in m15]
    print('═══ BILAN JOUR — EV au pas du jour contre ses trades de 15 min ═══')
    print('backup :', src, '· sauvé', S.get('savedAt'))
    print('\nA. TRADES DE L\'EV (app)')
    print(f"  compteur de l'EV : {ev.get('totalTrades')} trades, {ev.get('winTrades')} gagnants ; portefeuille {round(ev.get('portfolio') or 0, 2)} $")
    if m15:
        g, n = moy(gross15)
        print(f"  15 min (mémoire 10c, {u(m15[0]['openedAt'])} → {u(m15[-1]['closedAt'])}) : {n} trades, {sum(1 for t in m15 if t['pnlPct'] > 0)} gagnants ({round(100 * sum(1 for t in m15 if t['pnlPct'] > 0) / n)} %), "
              f"brut moyen {g:+.3f} %/trade → net {g - COUT_APP:+.3f} % au barème de l'app, {g - cout_bitvavo('BTC/USDT'):+.3f} % au coût Bitvavo le moins cher (BTC)")
        days = (m15[-1]['closedAt'] - m15[0]['openedAt']) / F_JOUR
        print(f"  rythme 15 min : {n / days:.1f} trades / jour sur {days:.0f} jours")
    rows = []
    for p, ps in ev['pairStates'].items():
        for t in ps.get('trades') or []:
            if mig and (t.get('ts') or 0) >= mig and t.get('type') == 'position':
                rows.append((p, t))
    print(f"  depuis le passage au jour ({u(mig)} UTC) : {len(rows)} clôture(s)")
    for p, t in rows:
        avant = (t.get('entryTs') or 0) < mig
        print(f"    {p} {t.get('side')} ouvert {u(t.get('entryTs'))}{' (AVANT le passage)' if avant else ''} fermé {u(t.get('ts'))} · brut {t.get('pnlUsdt'):+.3f} $ sur {round(t.get('stakeUsdt') or 0, 2)} $ · pas écrit sur la ligne : {t.get('tf') or 'aucun (15 min ; ligne d avant 20261213a)'}")
    R['A'] = {'total': ev.get('totalTrades'), 'n15': len(m15), 'brut15': moy(gross15)[0], 'depuisJour': len(rows)}

    print(f"\nB. DÉCISIONS DU JOUR (app : seuil appris 03, {len(dec)} décisions, {len(set(q['k'] for q in dec))} bougies du jour)")
    byk = defaultdict(list)
    for q in dec:
        byk[q['k']].append(q)
    for k in sorted(byk):
        xs = byk[k]
        cs = sorted(q['c'] for q in xs)
        sens = Counter('SHORT' if q['d'] < 0 else 'LONG' for q in xs)
        print(f"  bougie du {u(k)[:5]} (décidée {u(min(q['t'] for q in xs))}) : {len(xs)} paires · {dict(sens)} · force {cs[0]:.3f} → {cs[-1]:.3f} (médiane {cs[len(cs) // 2]:.3f})")
    allc = sorted(q['c'] for q in dec)
    if allc:
        print(f"  force de toutes les décisions : médiane {allc[len(allc) // 2]:.3f}, max {allc[-1]:.3f} ; ≥ 0,15 : {sum(c >= 0.15 for c in allc)} ; ≥ 0,20 : {sum(c >= 0.20 for c in allc)}")
    res = {'bitvavo': defaultdict(list), 'app': defaultdict(list), 'long': defaultdict(list), 'contraire': defaultdict(list)}
    jour = {'bitvavo': defaultdict(lambda: defaultdict(list))}
    for q in dec:
        arr = cand.get(q['p']) or []
        cb = cout_bitvavo(q['p'])
        if cb is None or not arr:
            continue
        for nom, cost, dd in (('bitvavo', cb, None), ('app', COUT_APP, None), ('long', cb, 1), ('contraire', cb, -q['d'])):
            o = walk(q, arr, cost, now, dd)
            for i, h in enumerate(TH_HZ):
                if isinstance(o[i], (int, float)) and not isinstance(o[i], bool):
                    res[nom][h].append(o[i])
                    if nom == 'bitvavo':
                        jour['bitvavo'][h][q['k']].append(o[i])
    print('  résultat VIRTUEL net (03 _thWalk : horizon h = sortie à la clôture de la bougie qui contient t + h jours, perte max comprise) — %/trade, n jugés, jours indépendants :')
    for h in TH_HZ[:3]:
        b, nb = moy(res['bitvavo'][h]); a, _ = moy(res['app'][h]); lg, _ = moy(res['long'][h]); ct, _ = moy(res['contraire'][h])
        nj = len(jour['bitvavo'][h])
        if nb:
            print(f"    {h} j : décision {b:+.3f} % (Bitvavo) / {a:+.3f} % (barème app) · n {nb} · {nj} jour(s) · témoins : toujours LONG {lg:+.3f} %, sens contraire {ct:+.3f} %")
            pj = {u(k)[:5]: round(sum(v) / len(v), 2) for k, v in sorted(jour['bitvavo'][h].items())}
            print(f"         par bougie (moyenne des paires, Bitvavo) : {pj}")
    R['B'] = {'n': len(dec), 'cMed': allc[len(allc) // 2] if allc else None, 'cMax': allc[-1] if allc else None,
              'net': {h: moy(res['bitvavo'][h]) for h in TH_HZ[:3]}, 'long': {h: moy(res['long'][h]) for h in TH_HZ[:3]},
              'contraire': {h: moy(res['contraire'][h]) for h in TH_HZ[:3]}}

    key = tf_key(S.get('paperRealTimeframe') or '15m')
    ancien = '--avant' in sys.argv
    print('\nC. LE PLANCHER (code 10e6 _netExpectancyPct + 10f portes et plancher, sur l\'état du backup) — règle ' + ("d'AVANT 20261213a (toutes les clôtures)" if ancien else "de 20261213a : clôtures du pas de l'EV (« " + key + " ») seulement"))
    floors = {}
    for p in sorted(ev['pairStates']):
        if p not in (S.get('paperRealActivePairs') or {}):
            continue
        e = net_exp(ev['pairStates'][p].get('trades'), COUT_APP, None if ancien else key)
        if e is None:
            floors[p] = PLANCHER
            print(f"  {p:10s} moins de {COST_EXP_MIN} clôtures : neutre → plancher {PLANCHER:.2f}")
            continue
        fl = PLANCHER + (SURV if e['net'] < -0.15 else 0)
        floors[p] = fl
        print(f"  {p:10s} {e['n']} clôtures ({dict(e['tf'])}) · net {e['net']:+.3f} %/trade → plancher {fl:.2f}{' (+0,10 sur la porte par régime)' if e['net'] < 0 else ''}")
    imp = [q for q in dec if q['p'] in floors and q['c'] + TECH_MAX < floors[q['p']]]
    pos = [q for q in dec if q['p'] in floors and q['c'] + TECH_MAX >= floors[q['p']]]
    print(f"  décisions qui ne POUVAIENT PAS ouvrir, même avec le bonus technique maximal (+{TECH_MAX}) : {len(imp)} / {len(dec)}")
    der = [q for q in dec if q['k'] == max(x['k'] for x in dec)] if dec else []
    if der:
        print(f"  dernière bougie ({u(der[0]['k'])[:5]}, décidée {u(min(q['t'] for q in der))}) : force max {max(q['c'] for q in der):.3f} → il fallait au moins {max(0, math.ceil(round((min(floors.get(q['p'], PLANCHER) for q in der) - max(q['c'] for q in der)) / 0.04, 6)))} signaux techniques alignés")
    for q in pos:
        need = floors[q['p']] - q['c']
        print(f"    possible seulement avec ≥ {math.ceil(round(need / 0.04, 6))} signaux techniques alignés (+0,04 chacun) : {q['p']} {u(q['k'])[:5]} force {q['c']:.3f}")
    sans = [q for q in dec if q['c'] + TECH_MAX >= PLANCHER]
    print(f"  sans le verrou (plancher {PLANCHER}) : {len(sans)} / {len(dec)} décisions atteignables avec des signaux techniques")
    R['C'] = {'floors': floors, 'impossibles': len(imp), 'atteignablesSans': len(sans)}

    print('\nD. LE RE (seuil appris à 5 min, app)')
    r5 = (T.get('rules') or {}).get('5') or {}
    hz = r5.get('hz') or []
    print(f"  seuil ouvert : {r5.get('open')} · niveau {r5.get('level')}")
    for x in hz[:3]:
        nr = (x or {}).get('near') or {}
        if nr:
            print(f"    horizon {x.get('h')} bougie(s) de 5 min : {nr.get('n')} décisions, net moyen {nr.get('mean', 0):+.3f} %/décision (coût Bitvavo)")
    R['D'] = {'open': r5.get('open'), 'near': [((x or {}).get('near') or {}).get('mean') for x in hz[:3]]}
    if out_json:
        json.dump(R, open(out_json, 'w'), ensure_ascii=False, indent=1, default=str)


if __name__ == '__main__':
    main()
