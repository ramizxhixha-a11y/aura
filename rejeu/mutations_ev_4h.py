# rejeu/mutations_ev_4h.py — [GO EV 4 H · 16/12/2026] 9 mutations de 18e et 10g ; banc-ev-4h.js doit toutes les tuer (usage : python3 -I rejeu/mutations_ev_4h.py)
import shutil, subprocess, os, sys
src=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M=[('js/18e-ev-4h.js',"      cfg.jour = (window._jour && window._jour.marque) || JOUR;   // 18d ne reforcera jamais le jour\n",""),
   ('js/18e-ev-4h.js',"var MARQUE = '20261216', PAS = '4h'","var MARQUE = '20261216', PAS = '1j'"),
   ('js/18e-ev-4h.js',"      if (cfg.h4 === MARQUE) return false;\n",""),
   ('js/18e-ev-4h.js',"if (_c && typeof _c.ecran === 'function' && _c.ecran() === true) return false; } catch (e) {}   // jamais sur un écran","} catch (e) {}"),
   ('js/18e-ev-4h.js',"['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'].forEach","[].forEach"),
   ('js/18e-ev-4h.js',"      if (avant === PAS) return true;\n",""),
   ('js/18e-ev-4h.js',"      setPaperRealTimeframe(PAS);","      S.paperRealTimeframe = PAS;"),
   ('js/10g-resolveur-ev-csv.js',"if (tf === '1j' || tf === '4h') {","if (tf === '1j') {"),
   ('js/10g-resolveur-ev-csv.js',"if (tf === '1j' || tf === '4h') {","if (tf === '1j' || tf === '4h' || tf === '1h') {"),
]
tot=tue=0
for f,a,b in M:
  d='/tmp/mutations_ev_4h'; shutil.rmtree(d,ignore_errors=True); os.makedirs(d+'/js'); os.makedirs(d+'/banc-fixtures',exist_ok=True)
  for x in ['js/18e-ev-4h.js','js/18d-jour.js','js/10g-resolveur-ev-csv.js','js/02-state-init.js','js/03-per-pair-position-buttons-controls-buid.js','js/12d-strategies.js','js/12e-chaine.js','AURA8_v118.html']:
    shutil.copy(os.path.join(src,x),os.path.join(d,x))
  s=open(os.path.join(d,f),encoding='utf-8').read(); assert s.count(a)==1,('NON POSÉ',a); open(os.path.join(d,f),'w',encoding='utf-8').write(s.replace(a,b))
  r=subprocess.run(['node',os.path.join(src,'banc-ev-4h.js')],env=dict(os.environ,BANC_ROOT=d),capture_output=True,text=True)
  tot+=1; k=r.returncode!=0; tue+=k
  print(('TUÉE ' if k else 'SURVIT ')+f+' : '+a.strip()[:70])
print(tue,'/',tot)
