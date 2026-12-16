# rejeu/mutations_seances.py — [GO SÉANCES LECTURE · 16/12/2026] mutations de 12f, 10f, 09b2, de la page et du script de mesure (banc-seances.js), de 19g et de
# l'exécuteur (banc-re-bots.js), de 12e (banc-chaine.js) : chacune doit être tuée par SON banc. Copie du dépôt (sans .git) par mutation.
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
   (F,"!(typeof _aaReelle === 'function' && _aaReelle() === true)); }","(typeof _aaReelle === 'function' && _aaReelle() === false)); }"),
   (F,"'5m': [ // hiver sem. | hiver w-e | été sem. | été w-e (48 créneaux chacun)\n      1.28,","'5m': [ // hiver sem. | hiver w-e | été sem. | été w-e (48 créneaux chacun)\n      1.29,"),
   (F,"'1h': 60, '4h': 240, '1j': 1440 };","'1h': 60, '4h': 120, '1j': 1440 };"),   # (les gardes « pas inconnu » sont doublées exprès : en retirer une seule ne change rien)
   (G,"const volFilter = (volCV0/_k)>0.05?0.85:(volCV0/_k)<0.008?1.10:1.0;","const volFilter = (volCV/_k)>0.05?0.85:(volCV/_k)<0.008?1.10:1.0;"),
   (G,"Math.min(1.6,1+volCV0*28)","Math.min(1.6,1+volCV*28)"),
   (G,"finalStake = Math.round(finalStake * _agMise * 10) / 10;","finalStake = Math.round(finalStake * 10) / 10;"),
   (G,"  const volCV     = volCV0 * _agS;","  const volCV     = volCV0;"),
   (G,"if (typeof _a === 'number' && isFinite(_a) && _a > 0) _agS = _a;","_agS = _a;"),
   ('js/09b2-save-load.js',"'bdChaine','bdSeances',","'bdChaine',"),
   ('js/09b2-save-load.js',"snap.bdSeances.v === 1) S.bdSeances","snap.bdSeances.v === 2) S.bdSeances"),
   ('AURA8_v118.html','<script src="js/12f-seances.js','<script src="js/12f-seances-x.js'),
   ('rejeu/mesure_seances.py',"+ 3) % 7 >= 5)","+ 4) % 7 >= 5)"),
   (G,"if (_agMise < 1 && S.tradingMode !== 'real') finalStake","if (_agMise < 1) finalStake"),
   ('js/19g-re-bots.js',"_f = (d.pos && d.pos._seance) ? num(d.pos._seance.f) : 0;","_f = num(d.f);",'banc-re-bots.js'),   # la copie figée à demander : vide dans l'ordre réel (relecture N1)
   ('js/19g-re-bots.js',"if (_f > 0 && _f < 1) _o.f = _f; o.ouvrir.push(_o);","if (_f > 0) _o.f = _f; o.ouvrir.push(_o);",'banc-re-bots.js'),
   ('serveur/reel.js',"Math.min(b, Math.max(MISE_MIN, b * d.f)) : b;","Math.min(b, b * d.f) : b;",'banc-re-bots.js'),
   ('serveur/reel.js',"o.ouvrir[o.ouvrir.length - 1].f = Math.max(0.5, d.f);","o.ouvrir[o.ouvrir.length - 1].f = 1;",'banc-re-bots.js'),
   ('serveur/reel.js',"const mise = seance(miseDe());","const mise = miseDe();",'banc-re-bots.js'),
   ('serveur/reel.js',"const seance = (b) => (d.f > 0 && d.f < 1) ?","const seance = (b) => (d.f > 0 && d.f < 0.5) ?",'banc-re-bots.js'),   # (Math.min(b, …) : garde du solde RELU juste avant l'envoi — utile, aucun banc ne la tient : solde qui baisse entre deux lectures)
   ('js/12e-chaine.js',"nouveaux: F.nouveaux, cap: capC || null };","nouveaux: F.nouveaux, cap: (dc || {}).cap || null };",'banc-chaine.js'),
   (G,"      else np._capCh = Math.min(3 * _k, Math.max(1.5 * _k, 2 * slPctE));","      else np._capCh = null;"),
]
tot=tue=0
for x in M:
  f,a,b=x[:3]; banc=x[3] if len(x)>3 else 'banc-seances.js'
  d='/tmp/mutations_seances'; shutil.rmtree(d,ignore_errors=True)
  shutil.copytree(src,d,ignore=shutil.ignore_patterns('.git'),symlinks=True)
  s=open(os.path.join(d,f),encoding='utf-8').read(); assert s.count(a)==1,('NON POSÉ',a); open(os.path.join(d,f),'w',encoding='utf-8').write(s.replace(a,b))
  r=subprocess.run(['node',os.path.join(d,banc)],env=dict(os.environ,BANC_ROOT=d),capture_output=True,text=True,cwd=d)
  tot+=1; k=r.returncode!=0; tue+=k
  print(('TUÉE ' if k else 'SURVIT ')+banc+' · '+f+' : '+a.strip()[:70])
print(tue,'/',tot)
