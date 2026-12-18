# rejeu/mutations_veto_volume.py — [GO n° 151 · 18/12/2026] 7 mutations du veto volume (09c) et de la règle des figures (06) ; banc-veto-volume.js doit toutes les tuer
# usage : python3 -I rejeu/mutations_veto_volume.py
import shutil, subprocess, os
src = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIRE = "((typeof _ptClosedSeries === 'function') ? _ptClosedSeries(ps.candles || []) : (ps.candles || [])).slice(-20)"
M = [('js/09c-auto-open.js', LIRE, "(ps.candles || []).slice(-20)"),                                                   # retour au code d'avant
     ('js/09c-auto-open.js', LIRE, "((typeof _ptClosedSeries === 'function') ? _ptClosedSeries(ps.candles || []) : (ps.candles || [])).slice(-21)"),
     ('js/09c-auto-open.js', LIRE, "((typeof _ptClosedSeries === 'function') ? _ptClosedSeries(ps.candles || []).slice(0, -1) : (ps.candles || [])).slice(-20)"),   # une close de trop retirée
     ('js/09c-auto-open.js', "if (recentVol < avgVol * 0.40) {", "if (recentVol < avgVol * 0.30) {"),                    # le seuil
     ('js/06-v63-patterns-chartistes.js', "    if (last.ts + tfMs > Date.now()) n--;   // la bougie qui se forme\n", ""),
     ('js/06-v63-patterns-chartistes.js', "    n--;                                     // l'école : la dernière suit le prix vivant\n", ""),
     ('js/06-v63-patterns-chartistes.js', "    if (!(tfMs > 0)) tfMs = 900000;\n", "    tfMs = 900000;\n"),   # relecture n° 5 : durée figée à 15 min (V7 la voit)
]
tot = tue = 0
for f, a, b in M:
    d = '/tmp/mutations_veto_volume'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d + '/js')
    for x in ['js/09c-auto-open.js', 'js/06-v63-patterns-chartistes.js', 'AURA8_v118.html']:
        shutil.copy(os.path.join(src, x), os.path.join(d, x))
    s = open(os.path.join(d, f), encoding='utf-8').read(); assert s.count(a) == 1, ('NON POSÉ', a); open(os.path.join(d, f), 'w', encoding='utf-8').write(s.replace(a, b))
    r = subprocess.run(['node', os.path.join(src, 'banc-veto-volume.js')], env=dict(os.environ, BANC_ROOT=d), capture_output=True, text=True)
    tot += 1; k = r.returncode != 0; tue += k
    print(('TUÉE ' if k else 'SURVIT ') + f + ' : ' + a.strip()[:70] + ' → ' + b.strip()[:50])
print(tue, '/', tot)
