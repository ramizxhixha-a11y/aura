// rejeu/mutations_connecteur.js — [CONNECTEUR · 06/12/2026] chaque garde du connecteur cassée UNE à la fois dans une copie : banc-connecteur.js doit échouer.
//   node rejeu/mutations_connecteur.js        (racine du dépôt ; la copie vit dans un dossier temporaire, rien n'est écrit dans le dépôt)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const RACINE = path.resolve(__dirname, '..'), LIB = 'connecteur/lib/aura.js', PORTE = 'connecteur/api/mcp/[cle].js';
const M = [
  ['intrus lus comme du protocole', LIB, "&& RE_PROTOCOLE.test(p)) fichiers.set", ") fichiers.set"],
  ['neutralisation retirée', LIB, "const net = s => String(s).replace(RE_CTRL, c =>", "const net = s => String(s); const _x = (c =>"],
  ['demande jamais retirée', LIB, "if (sha && sha !== '?') for (let k = 1; k <= 4; k++) {", "if (false) for (let k = 1; k <= 4; k++) {"],
  ['plafond des demandes en attente levé', LIB, "enAttente: 3,", "enAttente: 300,"],
  ['backup admis', LIB, "const CMDS = ['ping', 'diag', 'lire', 'guardian', 'reparer'];", "const CMDS = ['ping', 'diag', 'lire', 'guardian', 'reparer', 'backup', 'etat'];"],   // [GO GUARDIAN · 06/12/2026] + guardian · [GO CORRECTION] + reparer
  ['reparer hors liste admis', LIB, "if (!L || !L.length || L.length > REPARATIONS.length || L.some(k => REPARATIONS.indexOf(k) < 0))", "if (!L || !L.length)"],   // [GO CORRECTION · 06/12/2026] la liste fermée des réparations
  ['reparer sans relève de la réponse', LIB, "  if (cmd === 'reparer' && rep.ok === true) return tete.concat([formaterReparer(rep.r)]).join('\\n');", ""],
  ['demandes mortes comptées', LIB, "return age >= -FUTUR_MS && age <= FENETRE_MS && !a.fichiers.has('reponses/' + id + '.json'); };", "return true; };"],   // [GO GUARDIAN · 06/12/2026] tuée par C15
  ['id de la réponse non vérifié', LIB, "if (rep.id !== id) throw", "if (false) throw"],
  ['réponse non bornée', LIB, "if ((Number(g.j.size) || 0) > MAX.reponse)", "if (false)"],
  ['valeur non coupée', LIB, "return s.length > n ? s.slice(0, n) + '\\n… [coupé", "return false ? s.slice(0, n) + '\\n… [coupé"],
  ['code de clé non recalculé', LIB, "&& code(j) === o.cle)\n", "&& true)\n"],
  ['seuil des trous', LIB, "if (ecart > 420)", "if (ecart > 4200)"],
  ['âge de etat.json', LIB, "age > 900 ?", "age > 9000 ?"],
  ['jeton montré', LIB, "const sansJeton = s => String(s).replace(", "const sansJeton = s => String(s); const _y = ("],
  ['clé de l\'adresse ignorée (variable)', LIB, "return attendue.length >= 32 && crypto.timingSafeEqual(h(donnee), h(attendue));", "return true;"],
  ['clé de l\'adresse ignorée (empreinte)', LIB, "return /^[0-9a-f]{64}$/.test(e) && crypto.timingSafeEqual(h(donnee), Buffer.from(e, 'hex'));", "return true;"],
  ['redirections permises', LIB, "redirect: 'error' }); }\n    catch (e) { throw new Refus('GitHub", "redirect: 'follow' }); }\n    catch (e) { throw new Refus('GitHub"],
  ['GET accepté', PORTE, "if (req.method !== 'POST')", "if (false)"],
  ['source hors liste admise', LIB, "if (SOURCES.indexOf(x.source) < 0) throw", "if (false) throw"],
  // [GO ÉCRAN VIVANT · 07/12/2026] aura_ecrans / aura_voir_ecran
  ['capture non vérifiée (JPEG)', LIB, "return o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff; };", "return true; };"],
  ['ecran hors forme admis', LIB, "if (cible !== 'tous' && !/^[0-9a-f]{16}$/.test(cible)) throw", "if (false) throw"],
  ['demande aux écrans en cours ignorée', LIB, "if (enCours.length) throw new Refus('une demande aux écrans", "if (false) throw new Refus('une demande aux écrans"],
  ['fiche d\'une autre demande prise', LIB, "if (obj(f.fiche).voirId === id) recues[cle] = f;", "recues[cle] = f;"],
  ['demande aux écrans jamais retirée', LIB, "if (e3) await c.gh('DELETE', '/contents/' + fichier", "if (false) await c.gh('DELETE', '/contents/' + fichier"],
];
// [GO ÉCRAN VIVANT · 07/12/2026] la copie porte TOUT ce que lit le banc (guardian-core.js pour C16, le lanceur pour C18–C19) et la copie NON mutée doit
// passer d'abord : avant, guardian-core.js manquait, C16 échouait dans chaque copie et toute mutation paraissait « tuée » (témoin aveugle).
const copie = () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mut-cnx-'));
  fs.cpSync(path.join(RACINE, 'connecteur'), path.join(tmp, 'connecteur'), { recursive: true });
  fs.mkdirSync(path.join(tmp, 'serveur'));
  for (const x of ['banc-connecteur.js', 'AURA8_v118.html', 'guardian-core.js', 'serveur/aura-serveur.js']) fs.copyFileSync(path.join(RACINE, x), path.join(tmp, x));
  return tmp;
};
{ const tmp = copie(), r = cp.spawnSync(process.execPath, ['banc-connecteur.js'], { cwd: tmp, encoding: 'utf8', timeout: 120000 }); fs.rmSync(tmp, { recursive: true, force: true });
  if (r.status !== 0) { console.log('  ⚠ la copie NON mutée échoue : le banc ne peut juger aucune mutation\n' + String(r.stdout).split('\n').filter(l => /❌/.test(l)).slice(0, 6).join('\n')); process.exit(2); }
  console.log('  ✓ témoin : la copie non mutée passe'); }
let tuees = 0;
for (const [nom, f, a, b] of M) {
  const tmp = copie();
  const cible = path.join(tmp, f), src = fs.readFileSync(cible, 'utf8');
  if (src.split(a).length !== 2) { console.log('  ⚠ ancre introuvable ou multiple : ' + nom); process.exitCode = 2; continue; }
  fs.writeFileSync(cible, src.split(a).join(b));
  const r = cp.spawnSync(process.execPath, ['banc-connecteur.js'], { cwd: tmp, encoding: 'utf8', timeout: 120000 });
  const tuee = r.status !== 0; if (tuee) tuees++;
  console.log('  ' + (tuee ? '✅ tuée' : '❌ SURVIT') + ' · ' + nom + (tuee ? ' · ' + ((r.stdout.match(/❌ (C\d+)/g) || []).join(' ')) : ''));
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(tuees + '/' + M.length + ' mutations tuées');
if (tuees !== M.length) process.exitCode = 1;
