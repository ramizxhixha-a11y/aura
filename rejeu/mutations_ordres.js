// [SERVEUR PHASE 2 · 05/12/2026] VERSION 20261205b · rejeu/mutations_ordres.js — chaque garde de sécurité de js/19b-ordres.js (et des gardes
// d'écran de 02 / 01 / 10e, du relais du lanceur) est cassée UNE à la fois dans une copie du dépôt ; banc-ordres.js (et banc-manu.js pour 10e)
// doit échouer à chaque fois (mutation « tuée »). Une mutation qui survit = un trou dans le banc.
//   node rejeu/mutations_ordres.js [--liste]     (--liste : vérifie seulement que chaque ancre existe une fois)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..'), LISTE = process.argv.includes('--liste');
const M = [   // [fichier, quoi, ancre, remplacement, banc]
  ['js/19b-ordres.js', 'signature non vérifiée', "if (bon !== true) return fin('signature fausse", "if (false) return fin('signature fausse", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'clé non épinglée acceptée', "var k = E.filter(function (x) { return x.id === f.cle; })[0];", "var k = E.filter(function (x) { return x.id === f.cle; })[0] || (pubValide(f.jwk) ? { id: f.cle, jwk: pubValide(f.jwk) } : null);", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'id d\'épinglage cru sur parole', "if (k === c.id) out.push({ id: k,", "out.push({ id: c.id,", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'rejeu permis', "if (deja(id)) return fin(", "if (false) return fin(", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'ordre périmé accepté', "if (t - c.t > ttl) return fin(", "if (false) return fin(", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'validité non bornée', "Math.min(TTL_MAX_S, Math.max(1, num(c.ttl) || TTL_S))", "Math.max(1, num(c.ttl) || TTL_S)", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'ordre du futur accepté', "if (c.t - t > FUTUR_MS) return fin(", "if (false) return fin(", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'id signé ≠ nom du fichier', "if (c.id !== id) return fin(", "if (false) return fin(", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'liste non fermée', "rep.cmd = CMDS.indexOf(c.cmd) >= 0 ? c.cmd : null;", "rep.cmd = c.cmd;", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'rôle non vérifié', "if (role !== 'serveur') return fin(", "if (false) return fin(", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'marqué APRÈS l\'action', "if (!marquer(id)) return fin(", "if (false) return fin(", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'page pas prête : exécuté quand même', "if (window._stateReady !== true || typeof S === 'undefined' || !S) return { attendre: true", "if (false) return { attendre: true", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'clé privée extractible', "{ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']", "{ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'mode affiché mis en play par l\'ordre', "if (disp && disp !== m && !d0) window._setModeRunning(disp, false);", "", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'fermeture sans { main }', "closePosition(a.id, a.bot, { main: true });", "closePosition(a.id, a.bot);", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'pas de bascule de mode', "if (sw) { window._bgFrom = k; S.tradingMode = m; window._bgResolve = true; }", "", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'envoi sans confirmation', "if (!window.confirm('Envoyer au SERVEUR : '", "if (false && !window.confirm('Envoyer au SERVEUR : '", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'envoi d\'une clé non épinglée', "if (!st.epinglee) { toast(", "if (false) { toast(", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'appliquer la réponse renvoie un ordre', "function auto(on) { if (applique) return false;", "function auto(on) {", 'banc-ordres.js'],
  ['js/19b-ordres.js', '▶ : sens pris dans etat.json périmé (réponse ignorée)', "if (k && (!e || k.t >= e.t)) return k.play;", "", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'bouton : moteur local montré, pas le serveur', "if (b.textContent !== (p ? '⏸' : '▶') && typeof window._auraUpdateBtn === 'function') window._auraUpdateBtn(p);", "", 'banc-ordres.js'],
  ['js/19b-ordres.js', '▶ envoyé sans connaître l\'état du serveur', "if (cur === null) { toast(", "if (false) { toast(", 'banc-ordres.js'],
  ['js/02-state-init.js', 'écran : AUTO / MANU fait sur la copie', "try { const _o = window._auraOrdres; if (_o && _o.ecran() && _o.auto(isAuto)) return; } catch(e) {}", "", 'banc-ordres.js'],
  ['js/02-state-init.js', 'écran : ouverture directe permise', "try { const _o = window._auraOrdres; if (_o && _o.ecran()) { _o.refuse('ouverture'); return null; } } catch(e) {}", "", 'banc-ordres.js'],
  ['js/10e-helpers-adaptatifs.js', 'ordre « ouvrir » : DOM du serveur lu', "const stake = _d ? Number(_d.mise) : num('manIn_stake_' + k);", "const stake = num('manIn_stake_' + k);", 'banc-manu.js'],
  ['js/10e-helpers-adaptatifs.js', 'écran : la fiche ouvre sur la copie', "if (!_d && _o && _o.ecran()) {", "if (false) {", 'banc-manu.js'],
  ['js/17b-pont-direct.js', '17b : réponse du serveur forgeable par l\'écran', "(m === 'PUT' && /^\\/contents\\/(demandes|ordres)\\/", "(m === 'PUT' && /^\\/contents\\/(demandes|ordres|ordres-faits)\\/", 'banc-ordres.js'],
  // [GO TÉLÉCOMMANDE · 06/12/2026] étape 3 : l'argent par ordre (19b transferer / injecter, 02 confirmTransfer / confirmFiatInject par ordre)
  ['js/19b-ordres.js', 'transfert vers la caisse sans la somme rendue vue', "|| !(rd >= 0 && rd <= 1e9)) return 'transfert vers la caisse", ") return 'transfert vers la caisse", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'transfert dit fait sans ligne de caisse', "if (!(L1 && L1 !== L0 && L1.source ===", "if (false && !(L1 && L1 !== L0 && L1.source ===", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'transfert dit fait sur une ligne d\'un autre montant', "Math.abs(Math.abs(num(L1.amount)) - a.montant) < 1e-6)) return { _err: 'transfert non fait par le serveur' };", "true)) return { _err: 'transfert non fait par le serveur' };", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'injection : devise hors liste acceptée', "if (DEVISES.indexOf(a.devise) < 0) return 'injection : devise", "if (false) return 'injection : devise", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'injection refusée dite faite', "if (!(r && r.ok === true)) return { _err: 'injection non faite", "if (false) return { _err: 'injection non faite", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'injection posée seule sur la copie (gain fantôme)', "if (cmd === 'transferer') dansMode(r.mode, function () {", "dansMode(r.mode, function () {", 'banc-ordres.js'],
  ['js/19b-ordres.js', 'ordre déposé dit « non envoyé »', "shaOrdre = (w.j && w.j.content && w.j.content.sha) || null; depose = true;", "shaOrdre = (w.j && w.j.content && w.j.content.sha) || null;", 'banc-ordres.js'],   // (garde d4 de appliquerIci : seconde garde, 17b refuse déjà hors écran — mutation équivalente, pas listée)
  ['js/02-state-init.js', 'par ordre : levier du serveur non revérifié', "if (_parOrdre && !(Number(_ordre.lev) === _levVu &&", "if (false && !(Number(_ordre.lev) === _levVu &&", 'banc-levier.js'],
  ['js/02-state-init.js', 'par ordre : somme rendue non revérifiée', "&& Math.abs((Number(_ordre.rend) || 0) - _rend) < 0.01)) {", ")) {", 'banc-levier.js'],
  ['js/02-state-init.js', 'par ordre : 2e question', "if (_avecLev && !_parOrdre) {", "if (_avecLev) {", 'banc-levier.js'],
  ['js/02-state-init.js', 'écran : transfert fait sur la copie', "if (_ecr) { _ecr.transferer(_dir, amount, { lev: _levVu, db: _db, rend: _rend }, _q); return; }", "", 'banc-levier.js'],
  ['js/02-state-init.js', 'écran : injection faite sur la copie', "if(_o && _o.ecran() && _o.injecter(fiatType, fiatAmount)) return { ok:false, reason:'ordre' };", "", 'banc-alertes-2.js'],
  ['js/02-state-init.js', 'relecture D1 : post-contrôle sans tolérance', "if(amount > S.tradingAccount + 1e-9) {", "if(amount > S.tradingAccount) {", 'banc-levier.js'],
  ['serveur/aura-serveur.js', 'relais : redonné à la page', "if (dep.faits.has(id) && !enAttente.has(id)) { await retirer(", "if (false) { await retirer(", 'banc-ordres.js'],
  ['serveur/aura-serveur.js', 'relais : vieux ordre passé à la page', "if (!(Number(e.size) <= ORDRE_MAX) || !(age <= ORDRE_VIE_MS)) {", "if (!(Number(e.size) <= ORDRE_MAX)) {", 'banc-ordres.js'],
  ['serveur/aura-serveur.js', 'relais : écriture ratée → réexécuté', "let texte = enAttente.get(id);", "let texte = undefined;", 'banc-ordres.js']
];
let manque = 0;
M.forEach(([f, q, a]) => { const n = fs.readFileSync(path.join(ROOT, f), 'utf8').split(a).length - 1; if (n !== 1) { manque++; console.log('  ⚠ ancre ' + (n ? 'non unique' : 'absente') + ' : ' + f + ' · ' + q); } });
if (LISTE || manque) { console.log((M.length - manque) + ' / ' + M.length + ' ancres trouvées'); process.exit(manque ? 1 : 0); }
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ordres-mut-'));
cp.execFileSync('tar', ['--exclude=.git', '--exclude=rejeu/backups', '--exclude=rejeu/out', '-C', ROOT, '-cf', path.join(TMP, 'c.tar'), '.']);
let tuees = 0;
M.forEach(([f, q, a, b, banc]) => {
  const d = path.join(TMP, 'd'); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d); cp.execFileSync('tar', ['-C', d, '-xf', path.join(TMP, 'c.tar')]);
  const p = path.join(d, f); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(a, () => b));
  let rc = 0; try { cp.execFileSync('node', [banc], { cwd: d, stdio: 'ignore', timeout: 300000 }); } catch (e) { rc = e.status || 1; }
  if (rc) tuees++; console.log((rc ? '  ✅ tuée   ' : '  ❌ SURVIT ') + f + ' · ' + q);
});
fs.rmSync(TMP, { recursive: true, force: true });
console.log(tuees + ' / ' + M.length + ' mutations tuées');
process.exit(tuees === M.length ? 0 : 1);
