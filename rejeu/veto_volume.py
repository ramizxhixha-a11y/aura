#!/usr/bin/env python3
# rejeu/veto_volume.py — go n° 151 (18/12/2026, Rams « Go agent » → « Mission proposée n° 151 »)
#
# RÈGLE (écrite et poussée AVANT tout calcul) :
#  · Données : les bougies du JOUR de l'EV lues sur le serveur (banc-fixtures/veto-volume-20261218.json, *app*, 11 paires, 60 bougies).
#    Toutes les bougies closes sont des bougies REST de Binance (marque _r : volume en monnaie de base) ; la dernière (18/12, sans _r)
#    est celle qui se forme, son volume est un compte de messages du flux (03:3114) : elle n'entre pas dans l'histoire.
#  · Décision du jour de l'EV : 00:01 UTC (10g, pas « 1j »). À cet instant la bougie du jour existe depuis 1 min.
#  · Veto volume, code d'avant (09c:331-337) : 20 dernières bougies (la bougie qui se forme comprise), volume > 0, au moins 10 ;
#    moyenne des 3 dernières < 40 % de la moyenne des 20 → veto. La bougie qui se forme porte ε : 1 minute du jour (v / 1440) ;
#    sensibilité : 15 minutes (v / 96) et 1 heure (v / 24). Un compte de messages en 1 min (≤ 4 par seconde, 03:3114) est du même ordre.
#  · Veto volume, remède : mêmes chiffres sur les bougies CLOSES seulement (06 _ptClosedSeries : la bougie qui se forme est écartée).
#  · Chaque jour de 21 bougies d'histoire ou plus est une décision par paire (le veto ne dépend pas du sens).
#  · Témoin : la mesure doit VOIR une différence (CLAUDE.md 10) — elle compte les veto du code d'avant et ceux du remède, jour par jour.
#  · Aucune conclusion de gain : le veto lui-même n'a aucun apport mesuré ; on mesure seulement l'erreur de lecture.
# CORRECTION DE LA RELECTURE (18/12, après calcul, règle inchangée) : le volume de la bougie qui se forme est partiel — trades du REST (02:5429) plus
#  messages du flux (02:3878), pas seulement des messages ; ε reste un modèle (*supposé*), il retrouve les 10 / 11 vus sur l'app le 14/12.
import json, sys, os, datetime

ICI = os.path.dirname(os.path.abspath(__file__))
FIX = os.path.join(ICI, '..', 'banc-fixtures', 'veto-volume-20261218.json')

def veto(vols_serie):
    vols = [v for v in vols_serie[-20:] if isinstance(v, (int, float)) and v > 0]
    if len(vols) < 10: return None
    avg = sum(vols) / len(vols)
    rec = sum(vols[-3:]) / 3
    return rec / avg

def main():
    d = json.load(open(FIX, encoding='utf-8'))
    parts = {'1 min': 1440, '15 min': 96, '1 h': 24}
    res = {'jours': {}, 'paires': {}, 'total': {}}
    for pair, cs in sorted(d['paires'].items()):
        closes = [c for c in cs if c.get('_r') == 1]
        closes.sort(key=lambda c: c['ts'])
        vols = [c['v'] for c in closes]
        p = {'decisions': 0, 'nouveau': 0, **{('avant ' + k): 0 for k in parts}}
        for i in range(21, len(closes) + 1):           # i = index du jour décidé ; closes[:i] = bougies closes à 00:01
            jour = datetime.datetime.fromtimestamp((closes[i - 1]['ts'] + 86400000) / 1000, datetime.timezone.utc).strftime('%d/%m')
            hist = vols[:i]
            r_new = veto(hist)
            if r_new is None: continue
            p['decisions'] += 1
            J = res['jours'].setdefault(jour, {'paires': 0, 'nouveau': 0, **{('avant ' + k): 0 for k in parts}})
            J['paires'] += 1
            if r_new < 0.40: p['nouveau'] += 1; J['nouveau'] += 1
            ref = vols[i] if i < len(vols) else vols[-1]   # le volume du jour décidé (connu après coup) ; aujourd'hui : celui de la veille
            for k, div in parts.items():
                r_old = veto(hist + [ref / div])
                if r_old < 0.40: p['avant ' + k] += 1; J['avant ' + k] += 1
        res['paires'][pair] = p
    T = {'decisions': 0, 'nouveau': 0, **{('avant ' + k): 0 for k in parts}}
    for p in res['paires'].values():
        for k in T: T[k] += p[k]
    res['total'] = T
    json.dump(res, open(os.path.join(ICI, 'veto_volume.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('décisions (paire × jour) :', T['decisions'])
    for k in ('avant 1 min', 'avant 15 min', 'avant 1 h', 'nouveau'):
        print(f'  veto {k:13s} : {T[k]:3d}  ({100 * T[k] / max(1, T["decisions"]):.0f} %)')
    print('par jour (paires vetoées : avant 1 min → bougies closes) :')
    for j, J in res['jours'].items():
        print(f'  {j} : {J["avant 1 min"]:2d} / {J["paires"]} → {J["nouveau"]:2d} / {J["paires"]}')
    print('par paire (avant 1 min → closes) :', ', '.join(f'{k.split("/")[0]} {p["avant 1 min"]}→{p["nouveau"]}' for k, p in res['paires'].items()))

if __name__ == '__main__':
    main()
