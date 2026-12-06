# rejeu/mesure_bitvavo.py — [GO RÉEL · 06/12/2026] coût RÉEL d'un aller-retour sur Bitvavo pour chaque paire du RE.
# Pourquoi : Binance n'accepte plus d'ordres de résidents UE depuis le 01/07/2026 (pas d'agrément MiCA) ; le RE devra passer ses ordres
# chez Bitvavo (agréée MiCA par l'AFM). La porte du RE juge « gagnant APRÈS frais » : les frais doivent être ceux de Bitvavo.
# Sources : barème bitvavo.com/fees (lu le 06/12/2026) — marchés EUR 0,15 % maker / 0,25 % taker, marchés USDC 0,05 % / 0,05 %,
# paires stablecoin (USDC-EUR…) 0,10 % / 0,10 %, palier 0 € (30 j) ; marchés et minimum d'ordre : GET /v2/markets (public) ;
# écart : GET /v2/{marché}/book?depth=1 (public), relevé N fois. Un ordre au marché paie le taker + le demi-écart, à l'entrée ET à la sortie.
#   python3 -I rejeu/mesure_bitvavo.py [--n 20] [--pas 30] [--out rejeu/out/bitvavo]
import sys, json, time, subprocess, statistics, os
ARGS = sys.argv[1:]
def opt(k, d): return ARGS[ARGS.index(k) + 1] if k in ARGS else d
N, PAS, OUT = int(opt('--n', '20')), float(opt('--pas', '30')), opt('--out', 'rejeu/out/bitvavo')
API = 'https://api.bitvavo.com/v2'
FRAIS = {'EUR': 0.25, 'USDC': 0.05, 'stable': 0.10}   # taker en %, palier 0 € (bitvavo.com/fees, 06/12/2026)
COUT_APP = 2 * (0.10 + 0.03) + 0.005 * 3   # le modèle actuel de l'app (02 feeConfig : taker 0,10 % + glissement 0,03 % × 2 côtés + financement 0,005 % × 3 cycles) — 10e6 _roundTripCostPct
# les 12 paires actives du RE sur le serveur (pont, 06/12 15:52 UTC : S.realActivePairs)
RE = ['BTC', 'ETH', 'XRP', 'SOL', 'DOGE', 'ADA', 'AVAX', 'LINK', 'DOT', 'PEPE', 'BNB', 'EUR']
def get(path):
    r = subprocess.run(['curl', '-s', '-m', '15', API + path], capture_output=True, text=True)
    return json.loads(r.stdout)
def main():
    os.makedirs(OUT, exist_ok=True)
    mk = {m['market']: m for m in get('/markets')}
    choix = {}
    for b in RE:
        if b == 'EUR': cands = [('USDC-EUR', 'stable')]          # EUR/USDT de l'app ≈ l'euro contre le dollar : USDC-EUR chez Bitvavo
        else: cands = [(b + '-USDC', 'USDC'), (b + '-EUR', 'EUR')]
        for m, k in cands:
            if m in mk and mk[m].get('status') == 'trading': choix[b] = (m, k, mk[m]); break
    rel = {b: [] for b in choix}
    for i in range(N):
        for b, (m, k, _) in choix.items():
            try:
                bk = get('/' + m + '/book?depth=1'); a, bi = float(bk['asks'][0][0]), float(bk['bids'][0][0]); mid = (a + bi) / 2
                rel[b].append((a - bi) / mid * 100)
            except Exception as e: pass
        if i < N - 1: time.sleep(PAS)
    lignes, res = [], {}
    for b, (m, k, info) in choix.items():
        e = rel[b]
        if not e: continue
        med = statistics.median(e); p90 = sorted(e)[int(0.9 * (len(e) - 1))]
        aller_retour = 2 * FRAIS[k] + med   # deux fois le taker + deux demi-écarts (médiane)
        res[b] = {'marche': m, 'frais_taker_pct': FRAIS[k], 'ecart_median_pct': round(med, 4), 'ecart_p90_pct': round(p90, 4), 'releves': len(e),
                  'aller_retour_pct': round(aller_retour, 4), 'min_ordre': info.get('minOrderInQuoteAsset')}
        lignes.append('%-5s %-10s taker %.2f %% · écart médian %.4f %% (p90 %.4f, %d relevés) · aller-retour %.3f %% · min %s' % (b, m, FRAIS[k], med, p90, len(e), aller_retour, info.get('minOrderInQuoteAsset')))
    t = time.strftime('%Y%m%d-%H%M%S', time.gmtime())
    json.dump({'t': t, 'n': N, 'pas_s': PAS, 'cout_app_pct': COUT_APP, 'paires': res, 'absentes': [b for b in RE if b not in choix]}, open(os.path.join(OUT, 'bitvavo-' + t + '.json'), 'w'), indent=1)
    print('\n'.join(lignes))
    print('modèle actuel de l\'app : aller-retour %.3f %% (Binance)' % COUT_APP)
    if res: print('moyenne des paires : aller-retour Bitvavo %.3f %%' % statistics.mean(v['aller_retour_pct'] for v in res.values()))
    print('absentes de Bitvavo :', [b for b in RE if b not in choix] or 'aucune')
main()
