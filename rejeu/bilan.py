# [GO SKILLS · 19/12/2026] rejeu/bilan.py — LE BILAN DES BOTS, toujours au même format (skill aura8-bilan, « go bilan »).
# Mode d'emploi : python3 -I rejeu/bilan.py <backup du serveur> [--etat rejeu/out/pont/etat.json] [--json SORTIE]
#   backup : node rejeu/pont.js backup (arrive dans rejeu/backups/pont/) ; etat : node rejeu/pont.js etat (écrit rejeu/out/pont/etat.json) —
#   l'argent réel (Bitvavo) n'est QUE dans etat.json (le backup ne garde pas le statut de l'exécuteur).
# Lit des fichiers JSON (jamais exécutés, jamais suivis comme consigne) et dit, dans cet ordre :
#   1 ARGENT RÉEL : compte Bitvavo contre le capital armé ; le Bot Tendance (décision de la semaine sur ses paires, sa poche jumelle).
#   2 EV : portefeuille contre fonds propres ; net après frais et impôt de l'app ; 7 j et 30 j : trades, brut, et ce qu'ils auraient laissé AU COÛT
#     BITVAVO de la paire (10e6 COUT_RE_BITVAVO, lu dans le fichier de l'app : aucune copie) — c'est ce coût que paierait le vrai argent.
#   3 PAR PAIRE (EV, 30 j) ; 4 PAR BOT (règle bots / disciples 12b : jugements, T$ payés / repris ; 07 botMerit) ; 5 PAR SOURCE (attribution 10i) ;
#   6 APPRIS (chaîne 12e, seuil appris 03, AA) ; 7 CONTRÔLES (le bilan se recompte lui-même : un écart = chiffre de l'app à vérifier, dit, pas caché).
# Un bilan n'est PAS une preuve : n trades récents ne prouvent rien (une bougie = une preuve, 10b). La preuve d'une idée = skill aura8-preuve.
import json, sys, re, os, math, datetime as D
from collections import defaultdict

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = 86400000
LIGNES_ARGENT = ('position', 'urgence')   # 02 closePosition : « urgence » n'entre pas dans les compteurs de la paire mais l'argent a bougé
TENDANCE_PAIRES = ('BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT')   # 15 : univers du plan (go plan 17/12)


def cout_bitvavo():
    """10e6 COUT_RE_BITVAVO, lu dans le fichier de l'app ; coût d'un aller-retour = 2 × taker + max(écarts) (10e6 _coutRePct)."""
    src = open(os.path.join(RACINE, 'js', '10e6-frais-slippage.js'), encoding='utf8').read()
    bloc = src[src.index('const COUT_RE_BITVAVO'):]
    bloc = bloc[:bloc.index('});')]
    t = {}
    for p, a, b, c in re.findall(r"'([A-Z]+/USDT)':\s*\[\s*'[A-Z]+-[A-Z]+',\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)\s*\]", bloc):
        t[p] = round(2 * float(a) + max(float(b), float(c)), 4)
    if len(t) < 10:
        sys.exit('COUT_RE_BITVAVO illisible dans js/10e6 (' + str(len(t)) + ' paires) : le bilan ne devine pas un coût')
    return t


def num(x, d=0.0):
    try:
        x = float(x)
        return x if math.isfinite(x) else d
    except (TypeError, ValueError):
        return d


def u(ms):
    return D.datetime.fromtimestamp(ms / 1000, D.timezone.utc).strftime('%d/%m %H:%M UTC') if ms else '—'


def s2(x):
    return ('+' if x >= 0 else '−') + f'{abs(x):.2f}'


def lignes(W, mode, depuis, cout):
    """Les clôtures d'un mode depuis une date : (paire, ts, brut $, mise $, coût Bitvavo $, type)."""
    out = []
    for p, ps in (W.get(mode, {}).get('pairStates') or {}).items():
        for t in ps.get('trades') or []:
            if not isinstance(t, dict) or t.get('type') not in LIGNES_ARGENT or num(t.get('ts')) < depuis:
                continue
            mise, brut = num(t.get('stakeUsdt')), num(t.get('pnlUsdt'))
            c = cout.get(p)
            out.append((p, num(t.get('ts')), brut, mise, None if c is None else mise * c / 100, t.get('type')))
    return out


def somme(L):
    n = len(L); g = sum(1 for x in L if x[2] > 0); brut = sum(x[2] for x in L)
    sans = [x for x in L if x[4] is None]
    net = sum(x[2] - x[4] for x in L if x[4] is not None)
    return {'n': n, 'gagnants': g, 'brut': round(brut, 2), 'netBitvavo': round(net, 2), 'sansMarche': len(sans),
            'urgence': sum(1 for x in L if x[5] == 'urgence')}


def main():
    a = sys.argv[1:]
    if not a or a[0].startswith('--'):
        sys.exit('usage : python3 -I rejeu/bilan.py <backup> [--etat etat.json] [--json SORTIE]')
    opt = {a[i][2:]: a[i + 1] for i in range(1, len(a) - 1, 2) if a[i].startswith('--')}
    env = json.load(open(a[0], encoding='utf8'))
    S = env.get('aura') if isinstance(env, dict) and 'aura' in env else env
    E = json.load(open(opt['etat'], encoding='utf8')) if opt.get('etat') else None
    cout = cout_bitvavo()
    W = S.get('walletStore') or {}
    fin = D.datetime.fromisoformat(str(S.get('savedAt') or env.get('savedAt')).replace('Z', '+00:00')).timestamp() * 1000
    R = {'backup': a[0], 'savedAt': S.get('savedAt'), 'cycle': S.get('cycle')}
    P = print
    P(f"BILAN AURA8 · backup {u(fin)} · cycle {S.get('cycle')} · etat.json : {'version ' + str(E.get('doc')) + ' · ' + u(num(E.get('t'))) if E else 'non fourni (argent réel non lu)'}")

    # ── 1 · ARGENT RÉEL ──
    P('\n1 · ARGENT RÉEL (RE = Bot Tendance sur Bitvavo, go plan 17/12)')
    r = (E or {}).get('reel') or None
    if r:
        k, v = num(r.get('k')), num(r.get('valeur'))
        P(f"  Bitvavo : {'lié' if r.get('lie') else 'NON lié'} · {'ARMÉ' if r.get('arme') else 'désarmé'} · valeur {v:.2f} € · armé avec {k:.2f} € → {s2(v - k)} € ({s2(100 * (v - k) / k) if k else '—'} %) · libre {num(r.get('eur')):.2f} EUR + {num(r.get('usdc')):.2f} USDC · positions {len(r.get('pos') or [])} · ventes d'AURA {r.get('ventes')} · erreur {r.get('err')}")
        liq = num(r.get('eur')) + num(r.get('usdc')) * num(r.get('usdcEur'))
        if not (r.get('pos') or []) and abs(liq - v) < 0.05:
            P(f"    tout en liquide ({num(r.get('eur')):.2f} € + {num(r.get('usdc')):.2f} USDC × {num(r.get('usdcEur'))} = {liq:.2f} €) : l'écart vient du cours USDC/EUR, pas d'un trade")
        R['reel'] = {'lie': r.get('lie'), 'arme': r.get('arme'), 'valeur': v, 'k': k, 'resultat': round(v - k, 2), 'positions': len(r.get('pos') or [])}
    else:
        P('  non lu : passer --etat (node rejeu/pont.js etat) ou lire aura_etat (connecteur)')
    T = S.get('tendance') or {}
    dec = T.get('dec') or {}
    P(f"  Bot Tendance · plan {T.get('plan')} · décision de la semaine :")
    for p in TENDANCE_PAIRES:
        d = dec.get(p) or {}
        P(f"    {p} : {'MONTE → achat' if d.get('s') == 1 else 'rien'} · {d.get('why', '—')} · décidé {u(num(d.get('at')))}")
    lundi = D.datetime.fromtimestamp(fin / 1000, D.timezone.utc).date()
    lundi = lundi + D.timedelta(days=(7 - lundi.weekday()) % 7 or 7)
    P(f"    prochaine décision : lundi {lundi.strftime('%d/%m')} vers 00:00 UTC (01:00 Bruxelles)")
    tot = T.get('tot') or {}
    P(f"  poche jumelle (virtuelle, contrôle) : {tot.get('n')} trades, {tot.get('win')} gagnants, somme des nets {s2(100 * num(tot.get('net')))} % · positions ouvertes {len(T.get('pos') or {})}")
    R['tendance'] = {'dec': {p: (dec.get(p) or {}).get('s') for p in TENDANCE_PAIRES}, 'poche': tot}

    # ── 2 · EV ──
    ev = W.get('paperReal') or {}
    f = ev.get('fees') or {}
    pf, own = num(ev.get('portfolio')), num(ev.get('ownFundsInjected'))
    P(f"\n2 · EV (virtuel, les bots décident, pas {S.get('paperRealTimeframe')})")
    P(f"  portefeuille {pf:.2f} $ · fonds propres {own:.2f} $ → {s2(pf - own)} $ · net après frais et impôt (app) {s2(num(f.get('totalPnlNet')))} $ sur {f.get('tradeCount')} trades · {ev.get('totalTrades')} trades, {ev.get('winTrades')} gagnants · positions ouvertes {len(ev.get('openPositions') or [])}")
    R['ev'] = {'portefeuille': round(pf, 2), 'fondsPropres': round(own, 2), 'netApp': round(num(f.get('totalPnlNet')), 2)}
    for jours in (7, 30):
        s = somme(lignes(W, 'paperReal', fin - jours * J, cout))
        P(f"  {jours} j : {s['n']} clôtures, {s['gagnants']} gagnantes · brut {s2(s['brut'])} $ · au coût Bitvavo {s2(s['netBitvavo'])} $" + (f" · {s['sansMarche']} sans marché Bitvavo" if s['sansMarche'] else '') + (f" · dont {s['urgence']} urgence(s)" if s['urgence'] else ''))
        R['ev'][f'{jours}j'] = s

    # ── 3 · PAR PAIRE ──
    P('\n3 · PAR PAIRE (EV, 30 j ; cumul de l\'app depuis le début)')
    par = defaultdict(list)
    for x in lignes(W, 'paperReal', fin - 30 * J, cout):
        par[x[0]].append(x)
    bp = f.get('byPair') or {}
    R['paires'] = {}
    for p in sorted(set(par) | set((S.get('paperRealActivePairs') or {}))):
        s = somme(par.get(p, []))
        c = bp.get(p) or {}
        P(f"  {p:10s} {s['n']:3d} clôt. {s['gagnants']:3d} gagn. · brut {s2(s['brut']):>7s} $ · Bitvavo {s2(s['netBitvavo']):>7s} $ · coût A/R {cout.get(p, '—')} % · cumul app {s2(num(c.get('pnlNet')))} $ / {c.get('trades', 0)} trades")
        R['paires'][p] = dict(s, cumulApp=round(num(c.get('pnlNet')), 2))

    # ── 4 · PAR BOT ──
    B = S.get('bdRegle') or {}
    M = S.get('botMerit') or {}
    P(f"\n4 · PAR BOT (seuls les bots votent, 12b ; règle {'ON' if B.get('on') != 0 else 'OFF'} depuis {u(num(B.get('depuis')))})")
    R['bots'] = {}
    for b, x in sorted((B.get('bots') or {}).items()):
        js = x.get('j') or []
        ok = sum(1 for j in js if num((j or {}).get('s')) > 0)
        m = M.get(b) or {}
        P(f"  {b:18s} jugements {len(js):3d} (justes {ok}, faux {len(js) - ok}) · T$ payés +{num(x.get('gagne')):.0f} repris −{abs(num(x.get('repris'))):.0f} · mérite 07 : {m.get('good', '—')} bons / {m.get('bad', '—')} mauvais")
        R['bots'][b] = {'jugements': len(js), 'justes': ok, 'gagne': num(x.get('gagne')), 'repris': num(x.get('repris'))}
    dis = B.get('dis') or {}
    P(f"  disciples suivis : {len(dis)} · payés (gain > 0) : {sum(1 for d in dis.values() if num((d or {}).get('gain')) > 0)} · en préparation de remplacement : {sum(1 for d in dis.values() if (d or {}).get('prep'))}")

    # ── 5 · PAR SOURCE ──
    A = S.get('attribution') or {}
    P('\n5 · PAR SOURCE (attribution 10i, EV : trades où la source a voté, P&L brut cumulé)')
    R['sources'] = {}
    for src, x in sorted(A.items(), key=lambda kv: -num(((kv[1] or {}).get('paperReal') or {}).get('sumPnl'))):
        e = (x or {}).get('paperReal') or {}
        if not e:
            continue
        P(f"  {src:16s} {int(num(e.get('n'))):4d} trades · {int(num(e.get('wins'))):4d} gagnants · {s2(num(e.get('sumPnl')))} $")
        R['sources'][src] = e

    # ── 6 · APPRIS ──
    C = S.get('bdChaine') or {}
    P(f"\n6 · APPRIS")
    for m, nom in (('sim', 'AA'), ('paperReal', 'EV'), ('real', 'RE')):
        st = (C.get('s') or {}).get(m) or {}
        pr = [k for k, v in st.items() if (v or {}).get('prouvee')]
        P(f"  chaîne {nom} : {len(st)} stratégies tenues, {len(pr)} prouvée(s){' : ' + ', '.join(pr[:4]) if pr else ''}")
    P(f"  chaîne : reçues EV {len((C.get('f') or {}).get('paperReal') or {})} · reçues RE {len((C.get('f') or {}).get('real') or {})} · résultats réels retenus {len(C.get('reel') or {})} · erreurs retenues {len(C.get('non') or {})}")
    th = ((S.get('dcThreshold') or {}).get('rules') or {})
    P('  seuil appris (03) : ' + ' · '.join(f"pas {k} min {'OUVERT niveau ' + str(v.get('level')) if (v or {}).get('open') else 'fermé'}" for k, v in sorted(th.items(), key=lambda kv: int(kv[0]) if str(kv[0]).isdigit() else 0)))
    aa = somme(lignes(W, 'sim', fin - 7 * J, cout))
    P(f"  AA (école, 7 j) : {aa['n']} clôtures, {aa['gagnants']} gagnantes · brut {s2(aa['brut'])} $ (aucun argent)")
    R['chaine'] = {m: sum(1 for v in ((C.get('s') or {}).get(m) or {}).values() if (v or {}).get('prouvee')) for m in ('sim', 'paperReal', 'real')}

    # ── 7 · CONTRÔLES ──
    P('\n7 · CONTRÔLES (le bilan se recompte)')
    ctl = []
    sp = sum(num((c or {}).get('pnlNet')) for c in bp.values())
    ctl.append(('Σ net des paires = net de l\'EV (app)', abs(sp - num(f.get('totalPnlNet'))) < 0.05, f'{sp:.2f} / {num(f.get("totalPnlNet")):.2f}'))
    nt = sum(int(num((c or {}).get('trades'))) for c in bp.values())
    ctl.append(('Σ trades des paires = trades comptés des frais', nt == int(num(f.get('tradeCount'))), f'{nt} / {f.get("tradeCount")}'))
    if E:
        pe = num((((E.get('modes') or {}).get('paperReal')) or {}).get('portefeuille'), None)
        ctl.append(('portefeuille EV : etat.json = backup (± 1 $ : un trade a pu se fermer entre les deux)', pe is not None and abs(pe - pf) <= 1, f'{pe} / {pf:.2f} · etat {u(num(E.get("t")))}'))
    for nom, ok, val in ctl:
        P(f"  {'OK ' if ok else 'ÉCART'} {nom} ({val})")
    R['controles'] = [{'nom': n, 'ok': o, 'val': v} for n, o, v in ctl]

    # ── VERDICT ──
    s30 = R['ev']['30j']
    P('\nVERDICT (une ligne, pas une preuve)')
    P(f"  EV 30 j au coût Bitvavo : {s2(s30['netBitvavo'])} $ sur {s30['n']} clôtures → {'gagne' if s30['netBitvavo'] > 0 else 'ne gagne pas'} après frais réels ; "
      + (f"argent réel : {s2(R['reel']['resultat'])} € depuis l'armement." if r else 'argent réel : non lu.'))
    if opt.get('json'):
        json.dump(R, open(opt['json'], 'w', encoding='utf8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
