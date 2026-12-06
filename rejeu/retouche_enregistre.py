# rejeu/retouche_enregistre.py — [GO MÉTHODE · 06/12/2026] enregistre la retouche d'une mission pour TOUTES les gardes d'empreinte des bancs
# (banc-fixtures/retouches.js, CLAUDE.md 10c) : plus aucun banc à rechaîner à la main.
#   python3 -I rejeu/retouche_enregistre.py <commit d'avant> <nom> <fichier> [<fichier>…]      (à la racine du dépôt, fichiers déjà retouchés)
# Écrit banc-fixtures/retouches/<nom>.json (rejeu/retours_gen.py : blocs [nouveau, ancien] vérifiés au caractère près) et met <nom> en TÊTE de
# banc-fixtures/retouches/index.json. Relancé pour la même mission (retouche complétée) : le fichier est réécrit, le nom reste en tête.
import sys, os, json, subprocess, re
if len(sys.argv) < 4: sys.exit('usage : retouche_enregistre.py <commit d\'avant> <nom> <fichier> [<fichier>…]')
base, nom, files = sys.argv[1], sys.argv[2], sys.argv[3:]
if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,40}', nom): sys.exit('nom : minuscules, chiffres, tirets')
D = os.path.join('banc-fixtures', 'retouches'); os.makedirs(D, exist_ok=True)
out = os.path.join(D, nom + '.json')
subprocess.check_call([sys.executable, '-I', os.path.join('rejeu', 'retours_gen.py'), base, out] + files)
ip = os.path.join(D, 'index.json')
idx = json.load(open(ip, encoding='utf-8')) if os.path.exists(ip) else {'missions': []}
idx['missions'] = [nom] + [m for m in idx.get('missions', []) if m != nom]
open(ip, 'w', encoding='utf-8').write(json.dumps(idx, ensure_ascii=False, indent=2) + '\n')
print('enregistrée :', nom, '· index :', ' > '.join(idx['missions']))
