# [GO BILAN EV JOUR · 26/12/2026] rejeu/bilan_ev_jour.py — les vrais trades de l'EV au pas du jour depuis une date (défaut : 18/12 21:44 UTC,
# serveur en 20261218c = go argent EV), contre les décisions du jour que l'EV n'a PAS ouvertes. Rams (19/12 00:13 « Ok continue ») · SUIVI S54.
# Mode d'emploi : python3 -I -B rejeu/bilan_ev_jour.py <backup du serveur> [--depuis 2026-12-18T21:44] [--json SORTIE]
# Lit un backup (JSON, jamais exécuté). Reprend MOT POUR MOT la lecture de rejeu/bilan_jour.py (walk = 03 _thWalk porté, coût Bitvavo de la paire =
# 10e6 COUT_RE_BITVAVO) et de rejeu/bilan.py (clôture = ligne « position », brut = pnlUsdt). Ne décide rien, ne « prouve » rien : une bougie = une
# preuve (10b), les 11 paires d'un même jour ne font qu'UN essai ; SHORT : pas jouables au comptant sur Bitvavo (donnés à part).
#   A. clôtures : tenue, brut, frais et impôt de l'app (journal des frais, 02 recordFees), net au coût Bitvavo (LONG) ; positions ouvertes.
#   B. raisons de sortie : journal des événements de l'app (02 _installChainTap : « Timer anti-zombie », « Trailing stop »… ; gardé 250 lignes) ;
#      sinon « non écrite au journal » + le chemin de la position (pic mfe / creux mae, 10i) — aucune cause annoncée sans ligne du journal.
#   C. décisions du jour des bots (dcThreshold.pend, tf 1j) depuis la date : ouvertes ou non, résultat VIRTUEL net à 1, 2, 4 j au coût Bitvavo,
#      jours indépendants, témoin « sens contraire » (la mesure voit-elle une différence ?).
#   D. règle bots / disciples (12b) : jugements des bots et des disciples depuis la date, T$ gagnés par les bots.
import json, sys, os, importlib.util, datetime as D
from collections import defaultdict

ici = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('bilan_jour', os.path.join(ici, 'bilan_jour.py'))
bj = importlib.util.module_from_spec(spec); spec.loader.exec_module(bj)

VOIX = 0.03   # 12b VETO : décision muette sous 0,03


def u(ms):
    return D.datetime.fromtimestamp(ms / 1000, D.timezone.utc).strftime('%d/%m %H:%M')


def num(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool)


def main():
    a = sys.argv[1:]
    if not a or a[0].startswith('--'):
        sys.exit('usage : python3 -I -B rejeu/bilan_ev_jour.py <backup> [--depuis 2026-12-18T21:44] [--json SORTIE]')
    opt = {a[i][2:]: a[i + 1] for i in range(1, len(a) - 1, 2) if a[i].startswith('--')}
    T0 = D.datetime.fromisoformat(opt.get('depuis', '2026-12-18T21:44')).replace(tzinfo=D.timezone.utc).timestamp() * 1000
    S = json.load(open(a[0], encoding='utf8'))['aura']
    ev = S['walletStore']['paperReal']
    out = {'backup': a[0], 'savedAt': S.get('savedAt'), 'depuis': u(T0)}
    print('═══ BILAN EV AU PAS DU JOUR depuis', u(T0), 'UTC ═══')
    print('backup', a[0], '· sauvé', S.get('savedAt'), '· pas de l\'EV', S.get('paperRealTimeframe'))

    # ── A. clôtures ──
    fl = {}
    for x in (ev.get('fees') or {}).get('feeLog') or []:
        if isinstance(x, dict) and num(x.get('ts')):
            fl[round(x['ts'] / 1000)] = x
    rows, opens = [], []
    for p, ps in (ev.get('pairStates') or {}).items():
        for t in ps.get('trades') or []:
            if not isinstance(t, dict) or not num(t.get('ts')) or t['ts'] < T0:
                continue
            if t.get('type') == 'open':
                opens.append((p, t['ts'], 1 if t.get('side') == 'buy' else -1))
            elif t.get('type') == 'position':
                s = round(t['ts'] / 1000); f = fl.get(s) or fl.get(s - 1) or fl.get(s + 1) or {}
                cb = bj.cout_bitvavo(p); lo = t.get('side') == 'buy'
                rows.append({'p': p, 'long': lo, 'o': t.get('entryTs'), 'c': t['ts'], 'h': (t['ts'] - t.get('entryTs', t['ts'])) / 3600000,
                             'mise': t.get('stakeUsdt') or 0, 'pct': t.get('pnl') or 0, 'brut': t.get('pnlUsdt') or 0,
                             'frais': f.get('totalFee', 0), 'net': f.get('pnlNet'), 'bv': ((t.get('pnlUsdt') or 0) - (t.get('stakeUsdt') or 0) * cb / 100) if (lo and cb is not None) else None})
    rows.sort(key=lambda r: r['c'])
    ctx = {(x.get('pair'), round((x.get('closedAt') or 0) / 1000)): x for x in (S.get('tradeContextMemory') or []) if isinstance(x, dict)}
    evl = [x for x in (S.get('eventLog') or []) if isinstance(x, dict) and x.get('m') == 'paperReal' and str(x.get('k', '')).startswith('sortie_')]
    garde = min([x.get('t', 9e15) for x in (S.get('eventLog') or []) if isinstance(x, dict)] or [0])
    print('\nA. CLÔTURES (brut = ligne « position » ; frais / impôt = journal des frais de l\'app ; Bitvavo = brut − mise × coût A/R de la paire, LONG seuls)')
    for r in rows:
        why = [x['d'] for x in evl if x.get('d', '').find(r['p']) >= 0 and abs(x.get('t', 0) - r['c']) < 5000]
        c = ctx.get((r['p'], round(r['c'] / 1000))) or ctx.get((r['p'], round(r['c'] / 1000) - 1)) or {}
        pth = c.get('path') or {}
        r['raison'] = why[0] if why else ('journal coupé avant (gardé depuis le ' + u(garde) + ')' if r['c'] < garde else 'non écrite au journal')
        r['mfe'], r['mae'] = pth.get('mfe'), pth.get('mae')
        print(f"  {r['p']:10s} {'LONG ' if r['long'] else 'SHORT'} {u(r['o'])} → {u(r['c'])} · tenue {r['h']:5.1f} h · mise {r['mise']:6.1f} $ · {r['pct']:+.2f} % · brut {r['brut']:+.3f} $"
              f" · frais app {r['frais']:.3f} · net app {(r['net'] or 0):+.3f} · Bitvavo {('%+.3f $' % r['bv']) if r['bv'] is not None else 'SHORT'} · pic {r['mfe']} / creux {r['mae']} % · {r['raison']}")
    L = [r for r in rows if r['long'] and r['bv'] is not None]
    if rows:
        hs = sorted(r['h'] for r in rows)
        A = {'n': len(rows), 'long': len(L), 'gagnantes': sum(1 for r in rows if r['brut'] > 0), 'brut': round(sum(r['brut'] for r in rows), 3),
             'frais': round(sum(r['frais'] for r in rows), 3), 'netApp': round(sum((r['net'] or 0) for r in rows), 3),
             'longBitvavo': round(sum(r['bv'] for r in L), 3), 'misesLong': round(sum(r['mise'] for r in L), 2), 'tenueMediane': round(hs[len(hs) // 2], 1)}
        print(f"  → {A['n']} clôtures ({A['long']} LONG), {A['gagnantes']} gagnantes · brut {A['brut']:+.3f} $ · frais de l'app {A['frais']:.3f} $ · brut − frais {A['brut'] - A['frais']:+.3f} $"
              f" · net de l'app (frais + impôt) {A['netApp']:+.3f} $ · LONG au coût Bitvavo {A['longBitvavo']:+.3f} $ sur {A['misesLong']:.0f} $ misés · tenue médiane {A['tenueMediane']} h")
        out['A'] = A
    pos = ev.get('openPositions') or []
    print('  ouvertes :', ', '.join(f"{x['pair']} {x['side']} {x.get('stakeUsdt', 0):.1f} $ {x.get('pnl', 0):+.2f} % ({x.get('pnlUsdt', 0):+.3f} $) depuis {u(x.get('openedAt', 0))}" for x in pos) or 'aucune')
    hist = (ev.get('pnlPeriod') or {}).get('history') or []
    j0 = D.datetime.fromtimestamp(T0 / 1000, D.timezone.utc)
    j1 = (j0 + D.timedelta(days=1)).strftime('%Y-%m-%d')
    h0 = [h for h in hist if isinstance(h, dict) and str(h.get('date', '')) >= j1]
    if h0:
        d0 = h0[0].get('start')
        print(f"  portefeuille EV (pnlPeriod) : début du {h0[0].get('date')} {d0} $ → maintenant {ev.get('portfolio'):.2f} $ = {ev.get('portfolio') - d0:+.2f} $ (frais, impôt et latent compris)")
        out['portefeuille'] = {'debut': d0, 'fin': round(ev.get('portfolio'), 2)}

    # ── C. décisions ──
    T = S.get('dcThreshold') or {}
    tout = [q for q in (T.get('pend') or []) if isinstance(q, dict) and q.get('tf') == '1j']
    dec = [q for q in tout if q.get('t', 0) >= T0]
    now = max([q['t'] for q in tout] + [0]) + 1
    cand = {p: (ps.get('candles') or []) for p, ps in ev['pairStates'].items()}
    R = []
    for q in dec:
        arr = cand.get(q['p']) or []; cb = bj.cout_bitvavo(q['p'])
        o = bj.walk(q, arr, cb, now, None) if (cb is not None and arr) else [None] * 5
        oc = bj.walk(q, arr, cb, now, -q['d']) if (cb is not None and arr) else [None] * 5
        R.append({'p': q['p'], 'k': q['k'], 't': q['t'], 'd': q['d'], 'c': q['c'], 'o': o[:3], 'oc': oc[:3],
                  'ouvert': any(p == q['p'] and abs(ts - q['t']) < 120000 and d == q['d'] for p, ts, d in opens)})
    print(f"\nC. DÉCISIONS DU JOUR DES BOTS depuis {u(T0)} : {len(R)} (LONG {sum(1 for r in R if r['d'] > 0)}, SHORT {sum(1 for r in R if r['d'] < 0)}) · muettes (< {VOIX}) {sum(1 for r in R if r['c'] < VOIX)} · ouvertes par l'EV {sum(1 for r in R if r['ouvert'])}")
    print('   virtuel net au coût Bitvavo (%/trade) · n · jours indépendants (positifs) · témoin sens contraire')

    def resume(G, nom):
        res = {}
        txt = []
        for i, h in enumerate((1, 2, 4)):
            v = [r['o'][i] for r in G if num(r['o'][i])]; vc = [r['oc'][i] for r in G if num(r['oc'][i])]
            pj = defaultdict(list)
            for r in G:
                if num(r['o'][i]):
                    pj[r['k']].append(r['o'][i])
            if v:
                m, mc, pos_ = sum(v) / len(v), sum(vc) / len(vc), sum(1 for x in pj.values() if sum(x) / len(x) > 0)
                txt.append(f"{h} j {m:+.3f} · n {len(v)} · {len(pj)} j ({pos_} +) · contraire {mc:+.3f}")
                res[f'{h}j'] = [round(m, 3), len(v), len(pj), pos_, round(mc, 3)]
            else:
                txt.append(f'{h} j : rien de jugé')
        print(f"   {nom:34s} {len(G):3d} · " + ' | '.join(txt))
        return res
    out['C'] = {}
    for nom, G in (('non muettes (|c| ≥ 0,03)', [r for r in R if r['c'] >= VOIX]), ('  dont OUVERTES par l\'EV', [r for r in R if r['ouvert']]),
                   ('  dont NON ouvertes', [r for r in R if not r['ouvert'] and r['c'] >= VOIX]), ('muettes (< 0,03)', [r for r in R if r['c'] < VOIX]),
                   ('LONG non muettes', [r for r in R if r['d'] > 0 and r['c'] >= VOIX]), ('SHORT non muettes', [r for r in R if r['d'] < 0 and r['c'] >= VOIX])):
        out['C'][nom.strip()] = resume(G, nom)
    print('   par bougie (non muettes) :')
    byk = defaultdict(list)
    for r in R:
        byk[r['k']].append(r)
    for k in sorted(byk):
        G = [r for r in byk[k] if r['c'] >= VOIX]
        m1 = [r['o'][0] for r in G if num(r['o'][0])]
        print(f"     bougie du {u(k)[:5]} (décidée {u(min(r['t'] for r in byk[k]))}) · LONG {sum(1 for r in byk[k] if r['d'] > 0)} / SHORT {sum(1 for r in byk[k] if r['d'] < 0)}"
              f" · non muettes {len(G)} · ouvertes {[r['p'] for r in byk[k] if r['ouvert']] or '—'} · 1 j " + (f"{sum(m1) / len(m1):+.2f} % (n {len(m1)})" if m1 else 'pas encore jugé'))

    # ── D. bots / disciples ──
    B = S.get('bdRegle') or {}
    print(f"\nD. RÈGLE BOTS / DISCIPLES (12b, en service {'oui' if B.get('on') else 'NON'}) — jugements depuis {u(T0)}")
    tg = 0
    for b, v in sorted((B.get('bots') or {}).items()):
        j = [x for x in v.get('j') or [] if isinstance(x, dict) and x.get('t', 0) >= T0]
        if j:
            print(f"   {b:18s} justes {sum(1 for x in j if x.get('s', 0) > 0)} / faux {sum(1 for x in j if x.get('s', 0) < 0)} · T$ gagnés depuis toujours {v.get('gagne', 0):.1f} · repris {v.get('repris', 0):.1f}")
        tg += v.get('gagne', 0) or 0
    dj = [x for v in (B.get('dis') or {}).values() for x in (v.get('j') or []) if isinstance(x, dict) and x.get('t', 0) >= T0]
    print(f"   disciples : {sum(1 for x in dj if x.get('s', 0) > 0)} justes / {sum(1 for x in dj if x.get('s', 0) < 0)} faux depuis {u(T0)} · T$ des disciples depuis le départ "
          f"{sum((v.get('gain') or 0) for v in (B.get('dis') or {}).values()):+.1f} · T$ gagnés par les bots depuis le départ {tg:.1f}")
    out['D'] = {'disJustes': sum(1 for x in dj if x.get('s', 0) > 0), 'disFaux': sum(1 for x in dj if x.get('s', 0) < 0), 'botsGagne': round(tg, 1)}
    if opt.get('json'):
        json.dump(out, open(opt['json'], 'w', encoding='utf8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
