# [GO ARGENT EV · 18/12/2026] rejeu/plancher_ev.py — le plancher 0,30 de l'EV au pas du jour : ce qu'il laisse passer, ce qu'il bloque.
# Mode d'emploi : python3 -I rejeu/plancher_ev.py <backup du serveur> (rejeu/pont.js backup)
# Lit un backup (JSON, jamais exécuté). Reprend MOT POUR MOT la lecture de rejeu/bilan_jour.py (décisions du jour notées par 03 _thNote, chemin
# 03 _thWalk, coût Bitvavo de la paire 10e6) et range les décisions par force c = |signal| :
#   muettes  c < 0,03        (12b VETO : la décision commune ne dit rien — n'ouvre ni avant ni après)
#   bloquées 0,03 ≤ c < 0,30 (le plancher de 10f les refuse ; elles ouvrent par la voie des bots, go argent EV)
#   au-dessus c ≥ 0,30       (passaient déjà le plancher)
# Pour chaque groupe : résultat VIRTUEL net à 1, 2, 4 jours, nombre de jours indépendants (une bougie = une preuve, 10b : les 11 paires d'un même
# jour ne font qu'UN essai), et le témoin « sens contraire » (la mesure voit-elle une différence ?). Rien n'est « prouvé » sur deux semaines :
# l'EV est virtuelle et libre (Rams 21/11). Les décisions des BOTS (dcThreshold.pend, celles que 10f _evBots concerne) sont données à part de
# celles de l'ancien décideur (dcThreshold.avantBots.pend, mises à part par 12b) — relecture séparée du 18/12.
# D. la garde « Volatilité anormale » (03 security_v1, 09c) : cv = σ/μ des 20 dernières clôtures (08 calcStdDev) sur les vraies bougies du
#    backup (S.realCandles) — fenêtres au-dessus de cvVeto au jour, ramenées à 15 min (÷ k, 18d), et le témoin à 15 min.
import json, sys, importlib.util, os
from collections import defaultdict

ici = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('bilan_jour', os.path.join(ici, 'bilan_jour.py'))
bj = importlib.util.module_from_spec(spec); spec.loader.exec_module(bj)

VOIX = 0.03       # 12b VETO
PLANCHER = 0.30   # 10f _convFloor (EV libre : le seuil appris rend null, 18b)
K_JOUR = 11.99    # 18d TF_ECHELLE['1j']
CV_VETO = 0.04    # 03 génome security_v1.cvVeto (valeur du backup lue plus bas)


def main():
    if len(sys.argv) < 2:
        print('usage : python3 -I rejeu/plancher_ev.py <backup>'); sys.exit(2)
    S = json.load(open(sys.argv[1]))['aura']
    ev = S['walletStore']['paperReal']
    T = S.get('dcThreshold') or {}
    A = T.get('avantBots') or {}
    bots = [q for q in (T.get('pend') or []) if isinstance(q, dict) and q.get('tf') == '1j']
    avant = [q for q in (A.get('pend') or []) if isinstance(q, dict) and q.get('tf') == '1j']
    dec = bots + avant
    now = max([q['t'] for q in dec] + [0]) + 1
    cand = {p: (ps.get('candles') or []) for p, ps in ev['pairStates'].items()}

    def groupe(c):
        return 'muettes' if c < VOIX else ('bloquées' if c < PLANCHER else 'au-dessus')

    res = defaultdict(lambda: defaultdict(list)); jours = defaultdict(lambda: defaultdict(set)); cnt = defaultdict(int)
    pj = defaultdict(lambda: defaultdict(list))
    for q in [dict(x, _qui='bots') for x in bots] + [dict(x, _qui='avant') for x in avant]:
        g = groupe(q['c']); cnt[g] += 1
        g2 = g + '·' + q['_qui']; cnt[g2] += 1
        arr = cand.get(q['p']) or []; cb = bj.cout_bitvavo(q['p'])
        if cb is None or not arr:
            continue
        for nom, dd in (('décision', None), ('contraire', -q['d'])):
            o = bj.walk(q, arr, cb, now, dd)
            for i, h in enumerate(bj.TH_HZ[:3]):
                if isinstance(o[i], (int, float)) and not isinstance(o[i], bool):
                    for gg in (g, g2):
                        res[(gg, nom)][h].append(o[i])
                        if nom == 'décision':
                            jours[gg][h].add(q['k']); pj[(gg, h)][q['k']].append(o[i])
    print('═══ PLANCHER EV AU PAS DU JOUR ═══')
    print('backup :', sys.argv[1], '· sauvé', S.get('savedAt'), '· pas de l\'EV :', S.get('paperRealTimeframe'))
    print(f"décisions du jour : {len(dec)} (bots {len(bots)}, décideur d'avant {len(avant)}) · muettes (c < {VOIX}) {cnt['muettes']} · bloquées par le plancher ({VOIX} ≤ c < {PLANCHER}) {cnt['bloquées']} · au-dessus (c ≥ {PLANCHER}) {cnt['au-dessus']}")
    out = {}
    for g in ('muettes', 'bloquées', 'bloquées·bots', 'bloquées·avant', 'au-dessus'):
        for h in bj.TH_HZ[:3]:
            m, n = bj.moy(res[(g, 'décision')][h]); mc, _ = bj.moy(res[(g, 'contraire')][h])
            if n:
                jm = [sum(v) / len(v) for v in pj[(g, h)].values()]
                print(f"  {g:15s} {h} j : net {m:+.3f} %/trade (Bitvavo) · n {n} · {len(jours[g][h])} jour(s) indépendant(s), {sum(1 for x in jm if x > 0)} positif(s) · témoin sens contraire {mc:+.3f} %")
                out[f'{g}|{h}'] = [m, n, len(jours[g][h]), mc]
    # D. la garde « Volatilité anormale » (03 security_v1 via 09c)
    gen = ((S.get('genome') or {}).get('security_v1') or {}) if isinstance(S.get('genome'), dict) else {}
    cvv = gen.get('cvVeto', CV_VETO) if isinstance(gen, dict) else CV_VETO
    def cv20(cl):
        mu = sum(cl) / len(cl); return (sum((c - mu) ** 2 for c in cl) / len(cl)) ** 0.5 / mu if mu > 0 else 0
    rc = S.get('realCandles') or {}
    cnt_d = {'1j': [0, 0], '1j÷k': [0, 0], '15m': [0, 0]}; act = []
    for p, ps in ev['pairStates'].items():
        for tf, key, div in (('1j', '1j', 1), ('1j', '1j÷k', K_JOUR), ('15m', '15m', 1)):
            arr = [b for b in ((rc.get(p) or {}).get(tf) or []) if isinstance(b, dict) and isinstance(b.get('c'), (int, float)) and not b.get('_gap')]
            for i in range(20, len(arr) + 1):
                cnt_d[key][1] += 1; cnt_d[key][0] += (cv20([b['c'] for b in arr[i - 20:i]]) / div > cvv)
        cl = [b.get('c') for b in (ps.get('candles') or [])[-20:] if isinstance(b, dict) and isinstance(b.get('c'), (int, float))]
        if len(cl) >= 3:
            act.append((p, round(cv20(cl), 3)))
    print(f"D. garde « Volatilité anormale » (03 security_v1, cvVeto {cvv}) — fenêtres de 20 bougies des vraies bougies du backup au-dessus du gène :")
    for key, (k_, n_) in cnt_d.items():
        print(f"  {key:5s} : {k_} / {n_}")
    print(f"  maintenant (ps.candles de l'EV, cv sur le pas → ramené à 15 min) : " + ', '.join(f"{p} {c} → {c / K_JOUR:.4f}" for p, c in act))
    out['D'] = {k: v for k, v in cnt_d.items()}
    print(json.dumps(out))


if __name__ == '__main__':
    main()
