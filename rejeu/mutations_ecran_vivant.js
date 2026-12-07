// rejeu/mutations_ecran_vivant.js — [GO ÉCRAN VIVANT · 07/12/2026] chaque garde de l'écran vivant cassée UNE à la fois dans une copie du dépôt :
// le banc qui la tient (banc-ecran-vivant.js : 19d et le lanceur ; banc-lien.js : le lien et 19c) doit échouer. Les gardes du connecteur :
// rejeu/mutations_connecteur.js. La copie NON mutée doit passer d'abord (sinon toute mutation paraîtrait « tuée »).
//   node rejeu/mutations_ecran_vivant.js        (racine du dépôt ; la copie vit dans un dossier temporaire, rien n'est écrit dans le dépôt)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const RACINE = path.resolve(__dirname, '..');
const EV = 'banc-ecran-vivant.js', LI = 'banc-lien.js';
const M = [
  // 19d (l'écran)
  ['trame de fiche non bornée', 'js/19d-ecran-vivant.js', 'for (var k = 0; k < 8 && poids(t) > 14000; k++)', 'for (var k = 0; false; k++)', EV],
  ['id de demande non vérifié', 'js/19d-ecran-vivant.js', "|| !/^\\d{8}-\\d{6}-[a-z0-9]{4,12}$/.test(o.id) ||", '||', EV],
  ['champ de PAT dessiné', 'js/19d-ecran-vivant.js', "if (el.id === 'pontDirectSaisie') return true;", '', EV],
  ['mot de passe dessiné', 'js/19d-ecran-vivant.js', "el.type === 'password' || ", '', EV],
  ['fiche envoyée hors d\'un écran', 'js/19d-ecran-vivant.js', 'var L = lien(); if (!L || !ecran()) return Promise.resolve(false);', 'var L = lien(); if (!L) return Promise.resolve(false);', EV],
  ['html2canvas sans intégrité', 'js/19d-ecran-vivant.js', 's.integrity = H2C.integrite; ', '', EV],
  ['capture PNG envoyée', 'js/19d-ecran-vivant.js', "if (!/^data:image\\/jpeg;base64,/.test(u) || b.length > CAPT_MAX)", 'if (b.length > CAPT_MAX)', EV],
  // le lanceur (ecransPont)
  ['demande trop vieille transmise', 'serveur/aura-serveur.js', '&& age >= -300000 && age <= VOIR_VIE_MS)', ')', EV],
  ['demande trop grosse lue', 'serveur/aura-serveur.js', 'if (Number(e.size) <= 2000) {', 'if (true) {', EV],
  ['demande jamais retirée (lanceur)', 'serveur/aura-serveur.js', "try { await dep.pont('DELETE', '/contents/ecrans/' + e.name", "try { if (false) await dep.pont('DELETE', '/contents/ecrans/' + e.name", EV],
  ['fiche périodique sans frein', 'serveur/aura-serveur.js', 'if (!demandee && dep.now() - (pubAt.get(cle) || 0) < FICHE_PUBLIE_MS) return;', '', EV],
  ['clé d\'écran hors forme écrite', 'serveur/aura-serveur.js', "async function fiche(cle, nom, texte, demandee) {\n    if (!RE_CLE.test(String(cle))) return;", 'async function fiche(cle, nom, texte, demandee) {', EV],
  ['etat.json réécrit à chaque tour', 'serveur/aura-serveur.js', 'if (!force && sig === etatSig && dep.now() - etatAt < ETAT_ECRANS_MS) return;', '', EV],
  // le lien (serveur) et 19c (écran)
  ['capture non demandée acceptée', 'serveur/lien.js', 'if (!c.captVoulue || c.captVoulue.id !== id) { st.refus++; return; }', 'if (!c.captVoulue) c.captVoulue = { id, t: now(), parts: [], taille: 0, n: 0 };', LI],
  ['morceaux dans le désordre acceptés', 'serveur/lien.js', '|| i !== cv.parts.length ', '', LI],
  ['morceau trop long accepté', 'serveur/lien.js', '|| m.d.length > CAPT_MORCEAU ', '', LI],
  ['capture pas JPEG acceptée', 'serveur/lien.js', 'if (!(o.length > 3 && o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff)) { st.refus++; return; }', '', LI],
  ['« veux » sans frein', 'serveur/lien.js', 'if (now() - (c.veuxAt || 0) < VEUX_MIN_MS) continue;', '', LI],
  ['envoyerEcran tout type', 'js/19c-lien.js', "return (objet && (objet.t === 'fiche' || objet.t === 'capt') && vivant()) ?", 'return (objet && vivant()) ?', LI],
];
const lancer = (dir, banc) => cp.spawnSync(process.execPath, [banc], { cwd: dir, encoding: 'utf8', timeout: 300000 });
const copie = () => { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mut-ev-')); fs.cpSync(RACINE, tmp, { recursive: true, filter: s => { const r = path.relative(RACINE, s); return !(r === '.git' || r.startsWith('.git' + path.sep)); } }); return tmp; };
{ const tmp = copie(); for (const b of [EV, LI]) { const r = lancer(tmp, b); if (r.status !== 0) { console.log('  ⚠ la copie NON mutée échoue (' + b + ') : aucune mutation ne peut être jugée\n' + String(r.stdout).split('\n').filter(l => /❌|✗/.test(l)).slice(0, 6).join('\n')); process.exit(2); } }
  fs.rmSync(tmp, { recursive: true, force: true }); console.log('  ✓ témoin : la copie non mutée passe (' + EV + ', ' + LI + ')'); }
let tuees = 0;
for (const [nom, f, a, b, banc] of M) {
  const tmp = copie(), cible = path.join(tmp, f), src = fs.readFileSync(cible, 'utf8');
  if (src.split(a).length !== 2) { console.log('  ⚠ ancre introuvable ou multiple : ' + nom); process.exitCode = 2; fs.rmSync(tmp, { recursive: true, force: true }); continue; }
  fs.writeFileSync(cible, src.split(a).join(b));
  const r = lancer(tmp, banc), tuee = r.status !== 0; if (tuee) tuees++;
  console.log('  ' + (tuee ? '✅ tuée' : '❌ SURVIT') + ' · ' + nom + ' · ' + banc + (tuee ? ' · ' + String(r.stdout).split('\n').filter(l => /^\s*(✗|❌) /.test(l) && !/tests passés/.test(l)).map(l => l.trim().slice(2, 60)).join(' | ') : ''));
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(tuees + '/' + M.length + ' mutations tuées');
if (tuees !== M.length) process.exitCode = 1;
