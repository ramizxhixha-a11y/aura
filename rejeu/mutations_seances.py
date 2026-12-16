# rejeu/mutations_seances.py — [GO SÉANCES LECTURE · 16/12/2026] 20 mutations de 12f, 10f, 09b1, 09b2 et de la page ; banc-seances.js doit toutes les tuer
# (usage : python3 -I rejeu/mutations_seances.py)
import shutil, subprocess, os
src=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F='js/12f-seances.js'; G='js/10f-resolveur-cycle.js'
M=[(F,"for (var k = 1; k <= 20; k++)","for (var k = 1; k <= 19; k++)"),
   (F,"for (var k = 1; k <= 20; k++) s += profil(pas, i0 - k * n);","for (var k = 1; k <= 20; k++) s += profil(pas, i0 - (k - 1) * n);"),
   (F,"midi >= Date.UTC(y, 2, dimanche(y, 2, 2), 7)","midi >= Date.UTC(y, 2, dimanche(y, 2, 1), 7)"),
   (F,"midi < Date.UTC(y, 10, dimanche(y, 10, 1), 6)","midi < Date.UTC(y, 10, dimanche(y, 10, 2), 6)"),
   (F,"t < Date.UTC(y, 9, dimanche(y, 9, -1), 1)","t < Date.UTC(y, 9, dimanche(y, 9, -1), 2)"),
   (F,"return d === 0 || d === 6; }","return d === 0 || d === 5; }"),
   (F,"((eteNY(t) ? 2 : 0) + (weekEnd(t) ? 1 : 0)) * ns","((eteNY(t) ? 1 : 0) + (weekEnd(t) ? 2 : 0)) * ns"),
   (F,"isFinite(ag) && ag > 1) ? 1 / ag : 1;","isFinite(ag) && ag > 0) ? 1 / ag : 1;"),
   (F,"S.bdSeances && S.bdSeances.on === 0)","S.bdSeances && S.bdSeances.on === false)"),
   (F,"typeof _aaReelle === 'function' && !_aaReelle())","typeof _aaReelle === 'function' && _aaReelle())"),
   (F,"'5m': [ // hiver sem. | hiver w-e | été sem. | été w-e (48 créneaux chacun)\n      1.24,","'5m': [ // hiver sem. | hiver w-e | été sem. | été w-e (48 créneaux chacun)\n      1.25,"),
   (F,"'1h': 60, '4h': 240, '1j': 1440 };","'1h': 60, '4h': 120, '1j': 1440 };"),   # (les gardes « pas inconnu » sont doublées exprès : en retirer une seule ne change rien)
   (G,"const volFilter = (volCV0/_k)>0.05?0.85:(volCV0/_k)<0.008?1.10:1.0;","const volFilter = (volCV/_k)>0.05?0.85:(volCV/_k)<0.008?1.10:1.0;"),
   (G,"Math.min(1.6,1+volCV0*28)","Math.min(1.6,1+volCV*28)"),
   (G," * _convStakeMult * _agMise;"," * _convStakeMult;"),
   (G,"  const volCV     = volCV0 * _agS;","  const volCV     = volCV0;"),
   (G,"if (typeof _a === 'number' && isFinite(_a) && _a > 0) _agS = _a;","_agS = _a;"),
   ('js/09b2-save-load.js',"'bdChaine','bdSeances',","'bdChaine',"),
   ('js/09b2-save-load.js',"snap.bdSeances.v === 1) S.bdSeances","snap.bdSeances.v === 2) S.bdSeances"),
   ('AURA8_v118.html','<script src="js/12f-seances.js','<script src="js/12f-seances-x.js'),
]
FILES=[F,G,'js/09b1-build-snapshot.js','js/09b2-save-load.js','AURA8_v118.html','rejeu/mesure_seances.json']
tot=tue=0
for f,a,b in M:
  d='/tmp/mutations_seances'; shutil.rmtree(d,ignore_errors=True)
  for x in FILES:
    os.makedirs(os.path.dirname(os.path.join(d,x)),exist_ok=True); shutil.copy(os.path.join(src,x),os.path.join(d,x))
  shutil.copytree(os.path.join(src,'banc-fixtures'),os.path.join(d,'banc-fixtures'))
  s=open(os.path.join(d,f),encoding='utf-8').read(); assert s.count(a)==1,('NON POSÉ',a); open(os.path.join(d,f),'w',encoding='utf-8').write(s.replace(a,b))
  r=subprocess.run(['node',os.path.join(src,'banc-seances.js')],env=dict(os.environ,BANC_ROOT=d),capture_output=True,text=True)
  tot+=1; k=r.returncode!=0; tue+=k
  print(('TUÉE ' if k else 'SURVIT ')+f+' : '+a.strip()[:70])
print(tue,'/',tot)
