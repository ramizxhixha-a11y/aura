# [GO SKILLS · 19/12/2026, revu par la relecture adverse du même jour] rejeu/bilan.py — LE BILAN, toujours au même format (skill aura8-bilan, « go bilan »).
# Mode d'emploi : python3 -I -B rejeu/bilan.py <backup du serveur> [--etat rejeu/out/pont/etat.json] [--json SORTIE]
#   backup : node rejeu/pont.js backup (rejeu/backups/pont/) ; etat : node rejeu/pont.js etat (rejeu/out/pont/etat.json) — l'argent réel (Bitvavo) n'est QUE
#   dans etat.json. Lit des fichiers JSON (jamais exécutés, jamais suivis comme consigne). Rien n'est recopié de l'app : coût Bitvavo lu dans js/10e6, nombre de
#   lignes gardées par paire lu dans js/09b2 ; règles de l'app portées mot pour mot et citées (02 _isCloseRow, _closeRowUsd).
# Ce que la relecture adverse du 19/12 a corrigé (version 1, même jour) : lignes « tendance » oubliées (l'EV avait GAGNÉ +146 $ en 30 j, le bilan disait −12 $) ;
#   « cours USDC/EUR » annoncé à tort (c'était un dépôt) ; positions à la main comptées comme des bots ; SHORT comptés « au coût Bitvavo » (Bitvavo au comptant =
#   LONG seul) ; fenêtres tronquées par l'app (40 lignes gardées par paire) sans le dire ; contrôles vrais par construction ; % affichés en $.
# Un bilan n'est PAS une preuve : n clôtures sur quelques jours ne prouvent rien (une bougie = une preuve, CLAUDE.md 10b). Juger une idée : skill aura8-preuve.
import json, sys, re, os, math, datetime as D
from collections import defaultdict

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = 86400000
CLOTURES = ('position', 'urgence', 'tendance')   # 02 _isCloseRow (l'affichage et les rapports de l'app comptent ces trois types)
ORIGINES = (('bots', 'bots (09c)'), ('main', 'à la main (02)'), ('voix', 'voix tendance'), ('?', 'origine inconnue'))


def lire_app(fichier, motif, quoi):
    src = open(os.path.join(RACINE, 'js', fichier), encoding='utf8').read()
    m = re.search(motif, src, re.S)
    if not m:
        sys.exit(quoi + ' illisible dans js/' + fichier + ' : le bilan ne devine pas')
    return m


def cout_bitvavo():
    """10e6 COUT_RE_BITVAVO ; aller-retour = 2 × taker + max(écarts) (10e6 _coutRePct)."""
    bloc = lire_app('10e6-frais-slippage.js', r'const COUT_RE_BITVAVO = Object\.freeze\(\{(.*?)\}\);', 'COUT_RE_BITVAVO').group(1)
    t = {}
    for p, a, b, c in re.findall(r"'([A-Z]+/USDT)':\s*\[\s*'[A-Z]+-[A-Z]+',\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)\s*\]", bloc):
        t[p] = round(2 * float(a) + max(float(b), float(c)), 4)
    if len(t) < 10:
        sys.exit('COUT_RE_BITVAVO illisible dans js/10e6 (' + str(len(t)) + ' paires) : le bilan ne devine pas un coût')
    return t


def garde_par_paire():
    """09b2 _TRADES_GARDES_PAR_PAIRE : lignes gardées par paire à chaque sauvegarde (cutEnd) — au-delà, l'historique d'une paire est coupé."""
    return int(lire_app('09b2-save-load.js', r'var _TRADES_GARDES_PAR_PAIRE = (\d+);', '_TRADES_GARDES_PAR_PAIRE').group(1))


def num(x, d=0.0):
    try:
        x = float(x)
        return x if math.isfinite(x) else d
    except (TypeError, ValueError):
        return d


def u(ms):
    return D.datetime.fromtimestamp(ms / 1000, D.timezone.utc).strftime('%d/%m %H:%M UTC') if ms else '—'


def jj(ms):
    return D.datetime.fromtimestamp(ms / 1000, D.timezone.utc).strftime('%d/%m') if ms else '—'


def s2(x):
    return ('+' if x >= 0 else '−') + f'{abs(x):.2f}'


def close_usd(t):
    """02 _closeRowUsd, mot pour mot : la ligne (pnlUsdt, brut) + les parts fermées par paliers (g = brut, sinon le net) ; mise = ligne + parts."""
    usd, mise = num(t.get('pnlUsdt')), num(t.get('stakeUsdt'))
    for p in (t.get('paliers') if isinstance(t.get('paliers'), list) else []):
        if not isinstance(p, dict):
            continue
        g, n = p.get('g'), p.get('pnlUsdt')
        usd += num(g) if isinstance(g, (int, float)) else num(n)
        mise += num(p.get('stake'))
    return usd, mise


def origine(t, ouvertures):
    """voix tendance : ligne « tendance » (02 closePosition) ; sinon la ligne « open » de la même paire (ts = entryTs à ±2 s, même mise) :
    avec la clé « fee » = 09c (les bots), sans = 02 openPosition (à la main) ; introuvable (coupée par l'app) = inconnue."""
    if t.get('type') == 'tendance':
        return 'voix'
    e, m = num(t.get('entryTs')), num(t.get('stakeUsdt'))
    best = None
    for o in ouvertures:
        d = abs(num(o.get('ts')) - e)
        if d <= 2000 and abs(num(o.get('stakeUsdt')) - m) < 0.01 and (best is None or d < best[0]):
            best = (d, o)
    if best is None:
        return '?'
    return 'bots' if ('fee' in best[1] or 'bot' in best[1]) else 'main'


def fenetre(W, mode, debut, cout, garde):
    """Les clôtures d'un mode depuis « debut », et les paires dont l'historique gardé ne remonte pas jusque-là (fenêtre incomplète)."""
    rows, coupees = [], {}
    for p, ps in ((W.get(mode) or {}).get('pairStates') or {}).items():
        tr = [t for t in (ps.get('trades') or []) if isinstance(t, dict)]
        if tr and len(tr) >= garde:
            plus_vieille = min(num(t.get('ts'), 9e15) for t in tr)
            if plus_vieille > debut:
                coupees[p] = plus_vieille
        ouv = [t for t in tr if t.get('type') == 'open']
        for t in tr:
            if t.get('type') not in CLOTURES or num(t.get('ts')) < debut:
                continue
            usd, mise = close_usd(t)
            c = cout.get(p)
            rows.append({'p': p, 'ts': num(t.get('ts')), 'brut': usd, 'mise': mise, 'long': t.get('side') == 'buy',
                         'cout': None if c is None else mise * c / 100, 'type': t.get('type'), 'o': origine(t, ouv)})
    return rows, coupees


def somme(L):
    lo = [x for x in L if x['long']]
    lb = [x for x in lo if x['cout'] is not None]
    return {'n': len(L), 'gagnantes': sum(1 for x in L if x['brut'] > 0), 'brut': round(sum(x['brut'] for x in L), 2),
            'long': len(lo), 'short': len(L) - len(lo), 'brutLong': round(sum(x['brut'] for x in lo), 2),
            'longBitvavo': round(sum(x['brut'] - x['cout'] for x in lb), 2), 'longSansMarche': len(lo) - len(lb),
            'jours': len({jj(x['ts']) for x in L}), 'urgence': sum(1 for x in L if x['type'] == 'urgence')}


def ligne_somme(s):
    t = f"{s['n']} clôt. ({s['long']} LONG / {s['short']} SHORT), {s['gagnantes']} gagnantes, {s['jours']} jour(s) · brut {s2(s['brut'])} $"
    if s['long']:
        t += f" · LONG au coût Bitvavo {s2(s['longBitvavo'])} $" + (f" ({s['longSansMarche']} sans marché Bitvavo)" if s['longSansMarche'] else '')
    if s['short']:
        t += ' · SHORT : pas jouables au comptant'
    if s['urgence']:
        t += f" · dont {s['urgence']} urgence(s)"
    return t


def lundi_utc(ms):
    d = D.datetime.fromtimestamp(ms / 1000, D.timezone.utc)
    d0 = D.datetime(d.year, d.month, d.day, tzinfo=D.timezone.utc) - D.timedelta(days=d.weekday())
    return d0.timestamp() * 1000


def heure_bruxelles(ms):
    try:
        from zoneinfo import ZoneInfo
        return D.datetime.fromtimestamp(ms / 1000, ZoneInfo('Europe/Brussels')).strftime('%H:%M') + ' Bruxelles'
    except Exception:
        return 'heure de Bruxelles inconnue'


def main():
    a = sys.argv[1:]
    if not a or a[0].startswith('--'):
        sys.exit('usage : python3 -I -B rejeu/bilan.py <backup> [--etat etat.json] [--json SORTIE]')
    opt = {a[i][2:]: a[i + 1] for i in range(1, len(a) - 1, 2) if a[i].startswith('--')}
    env = json.load(open(a[0], encoding='utf8'))
    S = env.get('aura') if isinstance(env, dict) and 'aura' in env else env
    E = json.load(open(opt['etat'], encoding='utf8')) if opt.get('etat') else None
    cout, garde = cout_bitvavo(), garde_par_paire()
    W = S.get('walletStore') or {}
    fin = D.datetime.fromisoformat(str(S.get('savedAt') or env.get('savedAt')).replace('Z', '+00:00')).timestamp() * 1000
    R = {'v': 2, 'backup': a[0], 'savedAt': S.get('savedAt'), 'cycle': S.get('cycle')}
    P = print
    P(f"BILAN AURA8 · backup {u(fin)} · cycle {S.get('cycle')} · etat.json : {'version ' + str(E.get('doc')) + ' · ' + u(num(E.get('t'))) if E else 'non fourni (argent réel non lu)'}")

    # ── 1 · ARGENT RÉEL ──
    P('\n1 · ARGENT RÉEL (Bitvavo)')
    r = (E or {}).get('reel') or None
    re_ = W.get('real') or {}
    hist_re = ((re_.get('pnlPeriod') or {}).get('history') or [])
    def pnl_re(jours):
        d0 = jj(fin - jours * J)
        x = [h for h in hist_re if isinstance(h, dict) and str(h.get('date', '')) >= D.datetime.fromtimestamp((fin - jours * J) / 1000, D.timezone.utc).strftime('%Y-%m-%d')]
        return round(sum(num(h.get('pnlUsd')) for h in x), 2), len(x)
    if r:
        k, v = num(r.get('k')), num(r.get('valeur'))
        P(f"  compte : {'lié' if r.get('lie') else 'NON lié'} · {'ARMÉ' if r.get('arme') else 'désarmé'} · valeur {v:.2f} € · valeur de tout le compte à l'armement {k:.2f} € → écart {s2(v - k)} € · libre {num(r.get('eur')):.2f} EUR + {num(r.get('usdc')):.2f} USDC · positions {len(r.get('pos') or [])} · ventes notées par l'exécuteur depuis toujours {r.get('ventes')}")
        R['reel'] = {'lie': r.get('lie'), 'arme': r.get('arme'), 'valeur': v, 'k': k, 'ecart': round(v - k, 2), 'positions': len(r.get('pos') or [])}
    else:
        P('  compte : non lu (passer --etat : node rejeu/pont.js etat ; ou aura_etat)')
    vir = []
    for e in S.get('eventLog') or []:
        m = re.match(r'RE · (dépôt sur|retrait de) ton compte Bitvavo : ([+−-])([\d.]+) \$', str((e or {}).get('d', '')))
        if m:
            vir.append((num(e.get('t')), (1 if m.group(2) == '+' else -1) * num(m.group(3))))
    ev_log = [num((e or {}).get('t')) for e in (S.get('eventLog') or []) if isinstance(e, dict)]
    p7, n7 = pnl_re(7)
    P(f"  résultat du RE selon l'app (19g : virements NEUTRES), 7 j : {s2(p7)} $ ({n7} jours notés)")
    P('  virements vus par l\'app : ' + (' · '.join(f"{u(t)} {s2(x)} $" for t, x in vir) if vir else 'aucun')
      + (f" (journal des événements gardé depuis le {u(min(ev_log))})" if ev_log else ''))
    R['reelApp7j'] = p7
    R['virements'] = [{'t': t, 'usd': x} for t, x in vir]

    # ── 2 · BOT TENDANCE ──
    T = S.get('tendance') or {}
    dec = T.get('dec') or {}
    plan = list(((T.get('sig') or {}).get('s') or {}).keys()) or sorted(dec.keys())
    L0 = lundi_utc(fin)
    P(f"\n2 · BOT TENDANCE (plan {T.get('plan')} ; paires du plan lues dans tendance.sig : {', '.join(plan) or '—'})")
    for p in plan:
        d = dec.get(p) or {}
        s = d.get('s')
        etat_s = 'LONG' if s == 1 else ('rien' if s == -1 else 'rien (signal absent)')
        frais = '' if num(d.get('w')) >= L0 else ' · ⚠ décision d\'une semaine passée (ce lundi pas encore décidé)'
        P(f"  {p} : {etat_s} · {d.get('why', '—')} · décidé {u(num(d.get('at')))}{frais}")
    nx = L0 + 7 * J
    P(f"  prochaine décision : lundi {jj(nx)} 00:00 UTC ({heure_bruxelles(nx)}), au 1er battement")
    if E:
        mo = (E.get('modes') or {}).get('real') or {}
        P(f"  pour acheter il faut : armé {'oui' if (r or {}).get('arme') else 'NON'} · AUTO {'oui' if E.get('auto') else 'NON'} · RE en play {'oui' if mo.get('play') else 'NON'} · une paire en LONG ({sum(1 for p in plan if (dec.get(p) or {}).get('s') == 1)}/{len(plan)})")
    tot = T.get('tot') or {}
    nl, nt = num(tot.get('netL')), num(tot.get('net'))
    P(f"  poche jumelle (virtuelle, contrôle ; Σ net × part, en %) : {tot.get('n')} trades · LONG (ce que joue le Bot Tendance) {s2(100 * nl)} % · SHORT {s2(100 * (nt - nl))} % · positions ouvertes {len(T.get('pos') or {})}")
    R['tendance'] = {'dec': {p: (dec.get(p) or {}).get('s') for p in plan}, 'pocheLong': round(100 * nl, 2), 'pocheShort': round(100 * (nt - nl), 2)}

    # ── 3 · EV ──
    ev = W.get('paperReal') or {}
    f = ev.get('fees') or {}
    pf, own = num(ev.get('portfolio')), num(ev.get('ownFundsInjected'))
    P(f"\n3 · EV (argent virtuel, pas {S.get('paperRealTimeframe')})")
    P(f"  portefeuille {pf:.2f} $ · fonds propres {own:.2f} $ → {s2(pf - own)} $ · positions ouvertes {len(ev.get('openPositions') or [])}")
    P(f"  compteurs de l'app : {ev.get('totalTrades')} fermetures « position » (bots + main) · {f.get('tradeCount')} passages aux frais (+ voix tendance, urgences, parts)")
    hist = (ev.get('pnlPeriod') or {}).get('history') or []
    R['ev'] = {'portefeuille': round(pf, 2), 'fondsPropres': round(own, 2)}
    for jours in (7, 30):
        debut = fin - jours * J
        rows, coupees = fenetre(W, 'paperReal', debut, cout, garde)
        P(f"  {jours} j (depuis le {u(debut)}) :")
        if coupees:
            P(f"    ⚠ FENÊTRE INCOMPLÈTE : l'app ne garde que {garde} lignes par paire — {len(coupees)} paire(s) ne remontent qu'au " + ', '.join(f'{p} {jj(t)}' for p, t in sorted(coupees.items())) + ' : les chiffres ci-dessous sont des PLANCHERS')
        R['ev'][f'{jours}j'] = {'coupees': sorted(coupees)}
        for o, nom in ORIGINES:
            L = [x for x in rows if x['o'] == o]
            if not L and o == '?':
                continue
            s = somme(L)
            P(f"    {nom:17s} {ligne_somme(s)}")
            R['ev'][f'{jours}j'][o] = s
        h0 = [h for h in hist if isinstance(h, dict) and str(h.get('date', '')) >= D.datetime.fromtimestamp(debut / 1000, D.timezone.utc).strftime('%Y-%m-%d')]
        if h0:
            dpf = round(num(h0[-1].get('end')) - num(h0[0].get('start')), 2)
            P(f"    compte EV selon l'app (pnlPeriod, {h0[0].get('date')} → {h0[-1].get('date')}) : {s2(dpf)} $ (frais de l'app compris)")
            R['ev'][f'{jours}j']['compteApp'] = dpf

    # ── 4 · PAR PAIRE ──
    rows30, coupees30 = fenetre(W, 'paperReal', fin - 30 * J, cout, garde)
    P('\n4 · PAR PAIRE (EV, 30 j, toutes origines ; LONG au coût Bitvavo)' + (' — ⚠ fenêtre incomplète' if coupees30 else ''))
    par = defaultdict(list)
    for x in rows30:
        par[x['p']].append(x)
    R['paires'] = {}
    for p in sorted(set(par) | set(S.get('paperRealActivePairs') or {})):
        s = somme(par.get(p, []))
        P(f"  {p:10s} {s['n']:3d} clôt. ({s['long']} L / {s['short']} S) · brut {s2(s['brut']):>8s} $ · LONG Bitvavo {s2(s['longBitvavo']):>7s} $ · coût A/R {cout.get(p, '—')} %" + (f" · coupée au {jj(coupees30[p])}" if p in coupees30 else ''))
        R['paires'][p] = s

    # ── 5 · BOTS ET SOURCES ──
    B = S.get('bdRegle') or {}
    M = S.get('botMerit') or {}
    P(f"\n5 · BOTS (règle bots / disciples 12b, {'ON' if B.get('on') != 0 else 'OFF'} depuis le {u(num(B.get('depuis')))} ; T$ cumulés depuis ; « mérite » = 03, depuis toujours)")
    R['bots'] = {}
    nj = 0
    for b, x in sorted((B.get('bots') or {}).items()):
        js = x.get('j') or []
        ok = sum(1 for j in js if num((j or {}).get('s')) > 0)
        nj += len(js)
        m = M.get(b) or {}
        P(f"  {b:18s} jugements {len(js):3d} (justes {ok}) · T$ payés +{num(x.get('gagne')):.0f} repris −{abs(num(x.get('repris'))):.0f} · mérite : {m.get('good', '—')} bons / {m.get('bad', '—')} mauvais")
        R['bots'][b] = {'jugements': len(js), 'justes': ok, 'gagne': num(x.get('gagne')), 'repris': num(x.get('repris'))}
    dis = B.get('dis') or {}
    P(f"  {nj} jugements au total · disciples suivis {len(dis)} · gain net de la période > 0 : {sum(1 for d in dis.values() if num((d or {}).get('gain')) > 0)} · remplacement en préparation : {sum(1 for d in dis.values() if (d or {}).get('prep'))}")
    A = S.get('attribution') or {}
    P('  SOURCES (10i, EV, depuis toujours) : score signé = Σ des % de trade, + si la source était du bon côté (comme l\'écran Appris, 11b)')
    R['sources'] = {}
    for src, x in sorted(A.items(), key=lambda kv: -num(((kv[1] or {}).get('paperReal') or {}).get('sumPnl'))):
        e = (x or {}).get('paperReal') or {}
        n = int(num(e.get('n')))
        if not n:
            continue
        P(f"    {src:16s} {n:4d} trades · justes {int(num(e.get('wins'))):4d} · score {s2(num(e.get('sumPnl')))} pts de % · moyenne {s2(num(e.get('sumPnl')) / n)} %/trade")
        R['sources'][src] = e

    # ── 6 · APPRIS ──
    C = S.get('bdChaine') or {}
    P('\n6 · APPRIS')
    for m, nom in (('sim', 'AA'), ('paperReal', 'EV'), ('real', 'RE')):
        st = (C.get('s') or {}).get(m) or {}
        pr = [k2 for k2, v2 in st.items() if (v2 or {}).get('prouvee')]
        P(f"  chaîne {nom} : {len(st)} stratégies tenues, {len(pr)} prouvée(s){' : ' + ', '.join(pr[:4]) if pr else ''}")
    P(f"  chaîne : fusions de l'EV envoyées au RE {len((C.get('f') or {}).get('paperReal') or {})} · fusions du RE proposées {len((C.get('f') or {}).get('real') or {})} · résultats réels retenus {len(C.get('reel') or {})} · réglages écartés {len(C.get('non') or {})}")
    th = ((S.get('dcThreshold') or {}).get('rules') or {})
    P('  seuil appris (03) : ' + ' · '.join(f"pas {k2} min {'OUVERT niveau ' + str(v2.get('level')) if (v2 or {}).get('open') else 'fermé'}" for k2, v2 in sorted(th.items(), key=lambda kv: int(kv[0]) if str(kv[0]).isdigit() else 0)))
    aa, aac = fenetre(W, 'sim', fin - 7 * J, cout, garde)
    s = somme(aa)
    P(f"  AA (école, 7 j, aucun argent) : {ligne_somme(s)}" + (f" — ⚠ PLANCHER : {len(aac)} paire(s) coupées par l'app ({garde} lignes gardées)" if aac else ''))
    R['chaine'] = {m: sum(1 for v2 in ((C.get('s') or {}).get(m) or {}).values() if (v2 or {}).get('prouvee')) for m in ('sim', 'paperReal', 'real')}

    # ── 7 · CONTRÔLES (indépendants : une autre trace de l'app) ──
    P('\n7 · CONTRÔLES (le bilan recompté par une AUTRE trace de l\'app)')
    ctl = []
    fl = [x for x in (f.get('feeLog') or []) if isinstance(x, dict)]
    for jours in (7, 30):
        debut = fin - jours * J
        rows, coupees = fenetre(W, 'paperReal', debut, cout, garde)
        pos = [x for x in rows if x['type'] == 'position']
        if fl and min(num(x.get('ts'), 9e15) for x in fl) <= debut:
            fx = [x for x in fl if num(x.get('ts')) >= debut]
            gb = sum(num(x.get('pnlGross')) for x in fx)
            ok = abs(gb - sum(x['brut'] for x in pos)) < 0.05 and len(fx) == len(pos)
            ctl.append((f'{jours} j : clôtures « position » = journal des frais de l\'app (02 recordFees)', ok, f"{len(pos)} / {len(fx)} lignes · brut {sum(x['brut'] for x in pos):.2f} / {gb:.2f} $"))
        else:
            ctl.append((f'{jours} j : clôtures « position » = journal des frais de l\'app', None, f"non vérifiable : le journal des frais ne garde que {len(fl)} lignes, depuis le {jj(min((num(x.get('ts'), 9e15) for x in fl), default=0))}"))
    if E:
        pe = num((((E.get('modes') or {}).get('paperReal')) or {}).get('portefeuille'), None)
        ctl.append(('portefeuille EV : etat.json = backup (± 1 $)', pe is not None and abs(pe - pf) <= 1, f'{pe} / {pf:.2f} · etat {u(num(E.get("t")))}'))
    for nom, ok, val in ctl:
        P(f"  {'OK ' if ok else ('—  ' if ok is None else 'ÉCART')} {nom} ({val})")
    R['controles'] = [{'nom': n, 'ok': o, 'val': v} for n, o, v in ctl]

    # ── VERDICT ──
    e30 = R['ev']['30j']
    bo = e30.get('bots') or somme([])
    P('\nVERDICT (des faits, pas une preuve)')
    parts = [f"EV 30 j · bots : {bo['n']} clôtures sur {bo['jours']} jour(s), LONG au coût Bitvavo {s2(bo['longBitvavo'])} $"]
    for o, nom in (('main', 'à la main'), ('voix', 'voix tendance')):
        x = e30.get(o)
        if x and x['n']:
            parts.append(f"{nom} : {x['n']} clôtures, brut {s2(x['brut'])} $")
    if 'compteApp' in e30:
        parts.append(f"compte EV selon l'app {s2(e30['compteApp'])} $")
    if e30.get('coupees'):
        parts.append('fenêtre INCOMPLÈTE')
    parts.append(f"argent réel : résultat selon l'app 7 j {s2(R['reelApp7j'])} $ (virements à part)")
    parts.append('rien de prouvé (preuve : skill aura8-preuve)')
    P('  ' + ' ; '.join(parts) + '.')
    if opt.get('json'):
        json.dump(R, open(opt['json'], 'w', encoding='utf8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
