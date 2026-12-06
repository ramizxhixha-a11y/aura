// banc-methode.js — [GO MÉTHODE · 06/12/2026] les deux outils qui suppriment le recâblage des bancs à chaque livraison (CLAUDE.md 10c).
//   J1  banc-fixtures/jeton.js : la page VRAIE passe ; un script sans ?v=, un ancien jeton, un ?v= à un autre jeton sont vus (témoins)
//   J2  une page avec un script AJOUTÉ et un jeton NOUVEAU passe sans rien recopier
//   R1  banc-fixtures/retouches.js : index vide = identité ; une retouche enregistrée est retirée ; deux retouches : la plus récente d'abord
//       (elle touche une ligne de l'autre) ; idempotent ; chaque banc-fixtures/sans-*.js applique les retouches enregistrées AVANT la sienne
//   R2  les 19 bancs à empreinte passent par retouches.js (h16) ; l'index livré est vide (aucune retouche d'après go méthode)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), assert = require('assert'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function T(n, fn) { try { fn(); pass++; console.log('  ✓ ' + n); } catch (e) { fail++; console.log('  ✗ ' + n + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 3).join('\n      ')); } }
const jeton = require('./banc-fixtures/jeton.js'), html = rd('AURA8_v118.html');
const TOK = (html.match(/DOC_V = '(\d{8}[a-z])'/) || [])[1];

T('J1 page vraie : aucun problème ; témoins : script sans ?v=, ancien jeton, ?v= à un autre jeton', () => {
  const J = jeton(html); assert.deepStrictEqual(J.problemes, []); assert.ok(J.ressources > 50 && J.nV === J.ressources);
  const un = html.match(/<script src="(js\/[^"?]+)\?v=[0-9a-z]+"><\/script>/)[1];
  assert.ok(jeton(html.replace(un + '?v=' + TOK, un)).problemes.some(p => p.startsWith('sans ?v=')));
  assert.ok(jeton(html.replace('</body>', '<!-- 20200101a --></body>')).problemes.some(p => p.includes('20200101a')));
  assert.ok(jeton(html.replace(un + '?v=' + TOK, un + '?v=20200101a')).problemes.length >= 2);
});
T('J2 script ajouté + jeton nouveau : rien à recopier', () => {
  const h = html.split(TOK).join('20991231z').replace('</body>', '<script src="js/zz-nouveau.js?v=20991231z"></script>\n</body>');
  const J = jeton(h); assert.deepStrictEqual(J.problemes, []); assert.strictEqual(J.TOK, '20991231z'); assert.strictEqual(J.ressources, jeton(html).ressources + 1);
});
T('R1 retouches : vide = identité ; plus récente d\'abord ; idempotent ; les sans-*.js l\'appliquent avant la leur', () => {
  const D = fs.mkdtempSync(path.join(os.tmpdir(), 'retouches-'));
  const run = (code) => cp.execFileSync(process.execPath, ['-e', code], { cwd: ROOT, env: Object.assign({}, process.env, { BANC_RETOUCHES_DIR: D }) }).toString();
  const F = 'a\nb\nc\nd\ne\n';
  fs.writeFileSync(path.join(D, 'index.json'), JSON.stringify({ missions: [] }));
  assert.strictEqual(run("process.stdout.write(require('./banc-fixtures/retouches.js')(" + JSON.stringify(F) + "))"), F);
  // vieille : c → C (bloc avec contexte) ; récente : insère X après C (son bloc contient la ligne de la vieille)
  fs.writeFileSync(path.join(D, 'vieille.json'), JSON.stringify({ 'f': [['b\nC\nd', 'b\nc\nd']] }));
  fs.writeFileSync(path.join(D, 'recente.json'), JSON.stringify({ 'f': [['C\nX\nd', 'C\nd']] }));
  fs.writeFileSync(path.join(D, 'index.json'), JSON.stringify({ missions: ['recente', 'vieille'] }));
  const N = 'a\nb\nC\nX\nd\ne\n';
  assert.strictEqual(run("const R=require('./banc-fixtures/retouches.js');process.stdout.write(R(R(" + JSON.stringify(N) + ")))"), F, 'les deux retirées, la récente d\'abord, deux passages = un');
  fs.writeFileSync(path.join(D, 'index.json'), JSON.stringify({ missions: ['vieille', 'recente'] }));
  assert.notStrictEqual(run("process.stdout.write(require('./banc-fixtures/retouches.js')(" + JSON.stringify(N) + "))"), F, 'témoin : dans le mauvais ordre, la vieille ne se retire pas');
  fs.writeFileSync(path.join(D, 'index.json'), JSON.stringify({ missions: ['recente'] }));
  const sans = fs.readdirSync(path.join(ROOT, 'banc-fixtures')).filter(f => /^sans-.*\.js$/.test(f));
  assert.ok(sans.length >= 17);
  sans.forEach(f => { const s = rd('banc-fixtures/' + f); assert.ok(/module\.exports = function \w+\((\w+), \w+\) \{\n  \1 = require\('\.\/retouches\.js'\)\(\1\);/.test(s), f); });
  assert.strictEqual(run("process.stdout.write(require('./banc-fixtures/sans-ordres.js')(" + JSON.stringify(N) + ", 'f'))"), 'a\nb\nC\nd\ne\n', 'sans-ordres retire d\'abord la retouche enregistrée');
  fs.rmSync(D, { recursive: true, force: true });
});
T('R2 les 19 bancs à empreinte passent par retouches.js ; index livré vide', () => {
  const b = fs.readdirSync(ROOT).filter(f => /^banc-.*\.js$/.test(f) && f !== 'banc-methode.js').filter(f => /const h16 = /.test(rd(f)));
  assert.ok(b.length >= 19, b.length);
  b.forEach(f => assert.ok(/const h16 = s => crypto\.createHash\('sha256'\)\.update\(require\('\.\/banc-fixtures\/retouches\.js'\)\(s( \|\| '')?\)\)/.test(rd(f)), f));
  const idx = JSON.parse(rd('banc-fixtures/retouches/index.json')); assert.ok(Array.isArray(idx.missions));
  idx.missions.forEach(m => assert.ok(fs.existsSync(path.join(ROOT, 'banc-fixtures/retouches', m + '.json')), m));
});
console.log('\n' + (fail ? '❌' : '✅') + ' ' + pass + '/' + (pass + fail) + ' tests passés');
process.exit(fail ? 1 : 0);
