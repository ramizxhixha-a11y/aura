// banc-ecran-vivant.js — [GO ÉCRAN VIVANT · 07/12/2026] VERSION 20261207c · Claude VOIT le téléphone et la tablette (Rams 07/12 01:24 : « Comment on peut
// faire que tu puisses aller voir en direct tel ou tablette ? », 01:27 « Go écran vivant »).
// Ce banc fait tourner le VRAI js/19d-ecran-vivant.js (vm : DOM d'imitation, faux lien 19c, faux html2canvas) et le VRAI ecransPont du lanceur
// (serveur/aura-serveur.js) contre un faux aura-pont en mémoire. Le chemin complet écran ↔ serveur par le vrai lien chiffré : banc-lien.js
// (« écran vivant ») ; le connecteur (aura_ecrans, aura_voir_ecran) contre le vrai ecransPont : banc-connecteur.js C18–C19 ; la vraie page dans
// Chromium avec la vraie capture : rejeu/sonde_ecran_vivant.js.
// Règle 10 (CLAUDE.md) : chaque garde est montrée en train de VOIR la différence (le cas voisin qui ne doit pas la déclencher passe).
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const SRC19D = rd('js/19d-ecran-vivant.js');
const { ecransPont } = require('./serveur/aura-serveur.js');
let pass = 0, fail = 0; const TESTS = []; const T = (n, f) => TESTS.push([n, f]);
const dort = ms => new Promise(r => setTimeout(r, ms));
async function attendre(f, ms) { const fin = Date.now() + (ms || 3000); while (Date.now() < fin) { if (await f()) return true; await dort(5); } return false; }
const J = x => JSON.parse(JSON.stringify(x === undefined ? null : x));
const octets = s => Buffer.byteLength(s, 'utf8');
const JPEG = n => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(n, 7)]).toString('base64');   // en-tête JPEG (ce que vérifient serveur et connecteur)
const ID = '20261207-013000-abc123';

// ── un écran d'AURA dans une vm : le DOM qu'il faut à 19d, un faux lien (19c) qui garde ce qu'on lui confie ──
function ecran(o) {
  o = o || {};
  const envoyes = [], ecouteurs = {}, scripts = [];
  const el = p => Object.assign({ classList: { contains: c => (p.classes || []).indexOf(c) >= 0 }, querySelector: () => null, getElementsByTagName: () => [], scrollTop: 0, innerText: '', textContent: '' }, p);
  const page = el({ id: 'page2', classes: ['page', 'active'], innerText: o.texte === undefined ? 'Marché\nBTC/USDT  +7,52 %\nETH/USDT  +3,10 %' : o.texte, scrollTop: 120 });
  const dom = { statusBar: el({ innerText: 'EV · AUTO\n2 307,58 $' }), modeLabelText: el({ textContent: ' AUTO ' }) };
  const ctx = {
    console: { log() {}, warn() {}, error() {} }, TextEncoder, JSON, Math, Date, Object, Array, String, Number, Promise, RegExp, Error, isFinite,
    setTimeout, clearTimeout, setInterval: () => 0, navigator: { userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-X200 Build/UP1A) AppleWebKit/537.36' },
    innerWidth: 800, innerHeight: 1280, devicePixelRatio: 1.5, scrollX: 0, scrollY: 0,
    localStorage: { getItem: k => ({ aura_synchro: 'oui', aura_synchro_at: '1765070000000' })[k] || null },
    addEventListener: (k, f) => { (ecouteurs[k] = ecouteurs[k] || []).push(f); },
    getComputedStyle: () => ({ display: 'block', visibility: 'visible', overflowX: 'visible', fontSize: '12px', textOverflow: 'clip' }),
    _auraCerveau: { ecran: () => o.ecran !== false, role: () => 'ecran' },
    _auraLien: { vivant: () => o.vivant !== false, envoyerEcran: x => { envoyes.push(J(x)); return Promise.resolve(o.envoiOk !== false); } },
    _auraLienSt: { etat: 'vivant', vueAt: 1765070000000, bases: 1, desync: 0 },
    S: { currentPage: 2, tradingMode: 'paperReal' },
    document: { hidden: false, visibilityState: 'visible', currentScript: { src: 'https://ramizxhixha-a11y.github.io/aura/js/19d-ecran-vivant.js?v=20261207c' },
      documentElement: { clientWidth: 800, scrollWidth: 800 }, body: { id: 'body' }, head: { appendChild: s => scripts.push(s) }, createElement: () => ({}),
      getElementById: id => dom[id] || null, querySelector: s => (s === '.page.active' ? page : null), addEventListener() {} }
  };
  if (o.h2c) ctx.html2canvas = o.h2c;
  ctx.window = ctx; vm.createContext(ctx); vm.runInContext(SRC19D, ctx, { filename: 'js/19d-ecran-vivant.js' });
  return { ctx, EV: ctx._auraEcranVivant, st: () => ctx._auraEcranVivantSt, envoyes, ecouteurs, scripts, page };
}

T('fiche légère : version chargée, appareil, lien, vue (page, mode, AUTO/MAN, défilement), en-tête et TEXTE affiché, erreurs JS de l\'écran ; elle part par le lien (type « fiche ») ; rien n\'est envoyé hors d\'un écran ou sans lien vivant (témoin : le même appel sur un écran au lien vivant envoie)', async () => {
  const E = ecran();
  (E.ecouteurs.error || []).forEach(f => f({ message: 'TypeError: x is undefined', filename: 'https://h/js/09f2-bricks-man.js?v=1', lineno: 42 }));
  assert.strictEqual(await E.EV.envoyerFiche(false, null), true);
  assert.strictEqual(E.envoyes.length, 1); const m = E.envoyes[0]; assert.strictEqual(m.t, 'fiche'); assert.strictEqual(typeof m.f, 'string');
  const f = JSON.parse(m.f);
  assert.strictEqual(f.v, 1); assert.strictEqual(f.lecteur, '20261207c'); assert.strictEqual(f.doc, '20261207c'); assert.strictEqual(f.voirId, null);
  assert.deepStrictEqual([f.appareil.w, f.appareil.h, f.appareil.dpr, f.appareil.orient, f.appareil.modele, f.appareil.android, f.appareil.visible], [800, 1280, 1.5, 'portrait', 'SM-X200 Build/UP1A', '14', true]);
  assert.deepStrictEqual([f.lien.etat, f.lien.bases, f.lien.synchroAuto, f.lien.derniereSynchro, f.lien.cerveau], ['vivant', 1, 'oui', 1765070000000, 'ecran']);
  assert.deepStrictEqual(f.vue, { nom: 'Marché', page: 2, mode: 'paperReal', autoMan: 'AUTO', defilement: 120 });
  assert.strictEqual(f.entete, 'EV · AUTO\n2 307,58 $'); assert.ok(/BTC\/USDT \+7,52 %/.test(f.affiche), f.affiche);
  assert.deepStrictEqual(J(f.erreurs).map(x => [x.m, x.ou]), [['TypeError: x is undefined', '09f2-bricks-man.js:42']]);
  assert.ok(!('mesures' in f) && !('guardian' in f), 'fiche légère : ni mesures ni Guardian');
  for (const [o, nom] of [[{ ecran: false }, 'pas un écran (serveur ou tablette-cerveau)'], [{ vivant: false }, 'lien pas vivant']]) {
    const X = ecran(o); assert.strictEqual(await X.EV.envoyerFiche(false, null), false, nom); assert.strictEqual(X.envoyes.length, 0, nom);
  }
});

T('trame bornée : un écran au texte énorme (accents, guillemets — échappés DEUX fois sur le fil) envoie une fiche dont la trame fait ≤ 14 000 octets UTF-8 (lien.js refuse au-delà de 16 Ko) ; témoin : la même fiche sans la coupe dépasse 16 Ko', async () => {
  const E = ecran({ texte: ('"\\').repeat(3000) + ' é'.repeat(500) });   // guillemets et barres : 4 octets chacun sur le fil (échappés deux fois) — le pire cas
  const brute = await E.EV.fiche(true, ID); const trameBrute = JSON.stringify({ t: 'fiche', f: JSON.stringify(brute) });
  assert.ok(octets(trameBrute) > 16384, 'témoin : sans la coupe, la trame dépasse ENTREE_MAX (' + octets(trameBrute) + ')');
  assert.strictEqual(await E.EV.envoyerFiche(true, ID), true);
  const m = E.envoyes[0], trame = JSON.stringify({ t: 'fiche', f: m.f });
  assert.ok(octets(trame) <= 14000, 'trame ' + octets(trame) + ' octets');
  const f = JSON.parse(m.f); assert.strictEqual(f.voirId, ID); assert.ok(f.affiche.length > 1000, 'le texte est coupé, pas vidé (' + f.affiche.length + ')');
  assert.ok(f.mesures && typeof f.mesures.petits === 'number', 'fiche complète : mesures présentes');
});

T('demande « veux » : un id hors forme est ignoré (rien n\'est envoyé) ; un id conforme → fiche COMPLÈTE (mesures + Guardian de l\'écran) qui porte l\'id ; une 2e demande pendant la 1re est ignorée', async () => {
  const E = ecran(); E.ctx.GuardianCore = { runAll: async () => ({ results: [{ level: 'crit', group: 'Affichage', title: 'AUTO/MANU' }, { level: 'ok', group: 'x', title: 'y' }, { level: 'warn', group: 'Réseau', title: 'prix' }] }) };
  for (const id of ['../etat', '20261207-013000-AB', '20261207-0130-abc123', 42, '20261207-013000-abc123\n']) E.EV.veux({ t: 'veux', id, capture: false });
  await dort(30); assert.strictEqual(E.envoyes.length, 0, 'ids hors forme : rien'); assert.strictEqual(E.st().veux, 0);
  E.EV.veux({ t: 'veux', id: ID, capture: false }); E.EV.veux({ t: 'veux', id: '20261207-013001-def456', capture: false });
  assert.ok(await attendre(() => E.envoyes.length >= 1)); await dort(30);
  assert.strictEqual(E.envoyes.length, 1, 'la 2e demande (pendant la 1re) est ignorée'); assert.strictEqual(E.st().veux, 1);
  const f = JSON.parse(E.envoyes[0].f); assert.strictEqual(f.voirId, ID);
  assert.deepStrictEqual(J(f.guardian), { crit: 1, warn: 1, ok: 1, problemes: ['[crit] Affichage · AUTO/MANU', '[warn] Réseau · prix'] });
  assert.ok(f.mesures && Array.isArray(f.mesures.depasse), 'mesures d\'affichage');
  E.EV.veux({ t: 'veux', id: '20261207-013002-aaa111', capture: false }); assert.ok(await attendre(() => E.envoyes.length === 2), 'libre après la 1re : la suivante passe');
});

T('capture : la vue redessinée (html2canvas) part en morceaux de 11 000 caractères DANS L\'ORDRE (i, n), recollés = l\'image ; champs de mot de passe / PAT et la saisie du pont jamais dessinés (témoin : un champ ordinaire l\'est) ; html2canvas qui échoue → « capt » avec l\'erreur, sans image', async () => {
  const b64 = JPEG(24000); let opts = null;
  const E = ecran({ h2c: async (cible, o) => { opts = o; return { width: 800, height: 1280, toDataURL: (t, q) => { assert.deepStrictEqual([t, q], ['image/jpeg', 0.6]); return 'data:image/jpeg;base64,' + b64; } }; } });
  E.EV.veux({ t: 'veux', id: ID, capture: true });
  assert.ok(await attendre(() => E.st().captures === 1), JSON.stringify(E.st()));
  const c = E.envoyes.filter(x => x.t === 'capt'); const n = Math.ceil(b64.length / 11000);
  assert.strictEqual(E.envoyes[0].t, 'fiche', 'la fiche d\'abord'); assert.strictEqual(c.length, n);
  c.forEach((x, i) => { assert.deepStrictEqual([x.id, x.i, x.n, x.w, x.h], [ID, i, n, 800, 1280]); assert.ok(x.d.length <= 11000); });
  assert.strictEqual(c.map(x => x.d).join(''), b64, 'recollés : l\'image exacte');
  assert.deepStrictEqual([opts.width, opts.height, opts.scale, opts.useCORS, opts.allowTaint], [800, 1280, 1, false, false]);
  const cache = opts.ignoreElements;
  for (const x of [{ tagName: 'INPUT', type: 'password', id: 'x' }, { tagName: 'INPUT', type: 'text', id: 'githubPatInput' }, { tagName: 'INPUT', type: 'text', id: 'a', placeholder: 'github_pat_…' },
    { tagName: 'INPUT', type: 'text', id: 'jetonPont' }, { tagName: 'TEXTAREA', id: 'pontDirectSaisie' }]) assert.strictEqual(cache(x), true, 'caché : ' + JSON.stringify(x));
  for (const x of [{ tagName: 'INPUT', type: 'text', id: 'recherche', placeholder: 'Rechercher une paire' }, { tagName: 'DIV', id: 'page2' }, { tagName: 'BUTTON', id: 'btnAuto' }]) assert.strictEqual(cache(x), false, 'témoin, dessiné : ' + JSON.stringify(x));
  const K = ecran({ h2c: async () => { throw new Error('canvas tainted'); } });
  K.EV.veux({ t: 'veux', id: ID, capture: true });
  assert.ok(await attendre(() => K.envoyes.some(x => x.t === 'capt')));
  assert.deepStrictEqual(K.envoyes.filter(x => x.t === 'capt').map(x => [x.id, x.i, x.n, x.err, 'd' in x]), [[ID, 0, 1, 'canvas tainted', false]]);
  const P = ecran({ h2c: async () => ({ width: 1, height: 1, toDataURL: () => 'data:image/png;base64,iVBORw0KGgo=' }) });   // pas un JPEG : jamais envoyé comme image
  P.EV.veux({ t: 'veux', id: ID, capture: true }); assert.ok(await attendre(() => P.envoyes.some(x => x.t === 'capt')));
  assert.ok(P.envoyes.filter(x => x.t === 'capt').every(x => x.err && !x.d), 'PNG : erreur, pas d\'image');
});

T('html2canvas n\'est chargé qu\'à la première capture, depuis vendor/ avec son intégrité SHA-384 (celle du fichier livré), même version que la page', async () => {
  const E = ecran(); assert.strictEqual(E.scripts.length, 0, 'rien chargé au démarrage');
  E.EV.veux({ t: 'veux', id: ID, capture: true }); assert.ok(await attendre(() => E.scripts.length === 1));
  const s = E.scripts[0]; assert.strictEqual(s.src, 'vendor/html2canvas.min.js?v=20261207c'); assert.strictEqual(s.crossOrigin, 'anonymous');
  const h = 'sha384-' + require('crypto').createHash('sha384').update(fs.readFileSync(path.join(ROOT, 'vendor/html2canvas.min.js'))).digest('base64');
  assert.strictEqual(s.integrity, h, 'intégrité = empreinte du fichier livré');
  assert.ok(/html2canvas 1\.4\.1/.test(rd('vendor/html2canvas.min.js').slice(0, 300)), 'version 1.4.1');
  s.onerror(); assert.ok(await attendre(() => E.envoyes.some(x => x.t === 'capt' && x.err)), 'chargement refusé → erreur dite au serveur');
});

// ── le lanceur : ecransPont contre un faux aura-pont ──
function fauxPont(o) {
  o = o || {};
  const F = new Map(), journal = []; let n = 0, conflits = o.conflits || 0;
  const sha = () => 's' + (++n);
  const rep = (st, j, h) => ({ status: st, ok: st >= 200 && st < 300, json: async () => j, text: async () => (typeof j === 'string' ? j : JSON.stringify(j)), headers: { get: k => (h || {})[k] || null } });
  async function pont(m, chemin, corps, brut, etag) {
    const c = chemin.replace(/^\/contents\/?/, ''); journal.push(m + ' ' + c + (etag ? ' etag' : ''));
    if (m === 'GET' && c === 'ecrans') {
      const L = [...F.keys()].filter(k => /^ecrans\/[^/]+$/.test(k)).map(k => ({ type: 'file', name: k.slice(7), sha: F.get(k).sha, size: o.taille !== undefined && /voir-/.test(k) ? o.taille : F.get(k).txt.length }));
      return L.length ? rep(200, L, { etag: 'W/"e' + n + '"' }) : rep(404, { message: 'Not Found' });
    }
    if (m === 'GET') { const f = F.get(c); return f ? rep(200, brut ? f.txt : { sha: f.sha }) : rep(404, { message: 'Not Found' }); }
    if (m === 'PUT') {
      if (conflits > 0) { conflits--; return rep(409, { message: 'conflit' }); }
      const f = F.get(c); if (f && corps.sha !== f.sha) return rep(422, { message: 'sha' }); if (!f && corps.sha) return rep(422, { message: 'sha en trop' });
      const s = sha(); F.set(c, { txt: Buffer.from(corps.content, 'base64').toString('utf8'), sha: s }); return rep(f ? 200 : 201, { content: { sha: s } });
    }
    if (m === 'DELETE') { const f = F.get(c); if (!f || corps.sha !== f.sha) return rep(409, {}); F.delete(c); return rep(200, {}); }
  }
  const poser = (c, x) => F.set(c, { txt: typeof x === 'string' ? x : JSON.stringify(x), sha: sha() });
  const lire = c => (F.has(c) ? JSON.parse(F.get(c).txt) : null);
  return { F, pont, poser, lire, journal };
}
const CLE = 'b2c95ff8a0a98d05', CLE2 = 'c3c7d3e3b6cdc310';
function lanceur(P, o) {
  o = o || {}; const H = { t: Date.parse('2026-12-07T01:30:00Z') }, demandes = [];
  const lien = o.sansLien ? null : { branches: () => [{ cle: CLE, nom: 'tablette', vue: true, ficheAt: null }], demander: (id, cap, cible) => { demandes.push([id, cap, cible]); return o.aucun ? [] : [{ cle: CLE, nom: 'tablette' }]; } };
  const E = ecransPont({ pont: P.pont, lien: () => lien, now: () => H.t, journal: () => {} });
  return { E, H, demandes };
}
const voir = (id, t, x) => Object.assign({ id, t, capture: true, cible: 'tous' }, x || {});

T('lanceur · demande voir-<id>.json : relevée → lien.demander(id, capture, cible) → ecrans/etat.json (derniereDemande : id, écrans demandés) → demande RETIRÉE ; une demande trop vieille, d\'un autre id ou trop grosse est retirée SANS être transmise (témoin : la conforme l\'est) ; un fichier hors protocole n\'est ni lu ni retiré', async () => {
  const P = fauxPont(), Lz = lanceur(P), t = Lz.H.t;
  await Lz.E.relever();   // dossier absent : etat.json le crée
  assert.deepStrictEqual([P.lire('ecrans/etat.json').lien, P.lire('ecrans/etat.json').branches.map(b => b.cle), P.lire('ecrans/etat.json').derniereDemande], [true, [CLE], null]);
  P.poser('ecrans/voir-' + ID + '.json', voir(ID, t - 5000));
  P.poser('ecrans/voir-20261207-010000-old111.json', voir('20261207-010000-old111', t - 11 * 60000));
  P.poser('ecrans/voir-20261207-012900-aut222.json', voir('20261207-999999-xxxxxx', t));
  P.poser('ecrans/notes.json', { pas: 'du protocole' });
  await Lz.E.relever();
  assert.deepStrictEqual(Lz.demandes, [[ID, true, 'tous']], 'seule la demande conforme est transmise');
  const e = P.lire('ecrans/etat.json'); assert.strictEqual(e.derniereDemande.id, ID); assert.deepStrictEqual(e.derniereDemande.demandes, [{ cle: CLE, nom: 'tablette' }]); assert.strictEqual(e.derniereDemande.capture, true);
  assert.deepStrictEqual([...P.F.keys()].filter(k => /voir-/.test(k)), [], 'toutes les demandes retirées');
  assert.ok(P.F.has('ecrans/notes.json') && !P.journal.some(j => /notes\.json/.test(j)), 'hors protocole : ni lu ni retiré');
  P.poser('ecrans/voir-' + ID + '.json', voir(ID, t)); await Lz.E.relever(); assert.strictEqual(Lz.demandes.length, 1, 'même id rejoué : pas retransmis'); assert.ok(!P.F.has('ecrans/voir-' + ID + '.json'));
  const P2 = fauxPont({ taille: 5000 }), L2 = lanceur(P2); P2.poser('ecrans/voir-' + ID + '.json', voir(ID, L2.H.t)); await L2.E.relever();
  assert.deepStrictEqual(L2.demandes, [], 'demande de plus de 2 000 octets : jamais lue'); assert.ok(!P2.F.has('ecrans/voir-' + ID + '.json'), 'mais retirée');
  const P3 = fauxPont(), L3 = lanceur(P3); P3.poser('ecrans/voir-' + ID + '.json', voir(ID, L3.H.t, { cible: '../../etat', capture: 'oui' })); await L3.E.relever();
  assert.deepStrictEqual(L3.demandes, [[ID, false, 'tous']], 'cible hors forme → tous ; capture ≠ true → pas de capture');
  const P4 = fauxPont(), L4 = lanceur(P4, { sansLien: true }); P4.poser('ecrans/voir-' + ID + '.json', voir(ID, L4.H.t)); await L4.E.relever();
  const e4 = P4.lire('ecrans/etat.json'); assert.deepStrictEqual([e4.lien, e4.derniereDemande.lien, e4.derniereDemande.demandes], [false, false, []], 'lien direct arrêté : dit dans etat.json');
});

T('lanceur · fiches et captures : fiche demandée écrite tout de suite ; fiche périodique au plus une par 5 min et par écran (témoin : un AUTRE écran passe) ; capture JPEG ou erreur écrite ; clé hors forme ignorée ; un 409 (sha périmé) est relu et réécrit', async () => {
  const P = fauxPont(), Lz = lanceur(P), f = id => JSON.stringify({ v: 1, t: Lz.H.t, voirId: id, affiche: 'Marché ' + Lz.H.t });
  await Lz.E.fiche(CLE, 'tablette', f(null), false);
  const d = P.lire('ecrans/' + CLE + '.json'); assert.deepStrictEqual([d.cle, d.nom, d.recu, d.v, d.fiche.affiche], [CLE, 'tablette', Lz.H.t, require('./serveur/aura-serveur.js').V, 'Marché ' + Lz.H.t]);
  Lz.H.t += 60000; await Lz.E.fiche(CLE, 'tablette', f(null), false); assert.strictEqual(P.lire('ecrans/' + CLE + '.json').recu, Lz.H.t - 60000, 'fiche périodique 1 min après : pas écrite');
  await Lz.E.fiche(CLE2, 'téléphone', f(null), false); assert.ok(P.lire('ecrans/' + CLE2 + '.json'), 'témoin : un autre écran est écrit');
  await Lz.E.fiche(CLE, 'tablette', f(ID), true); assert.strictEqual(P.lire('ecrans/' + CLE + '.json').fiche.voirId, ID, 'demandée : écrite tout de suite');
  Lz.H.t += 300000; await Lz.E.fiche(CLE, 'tablette', f(null), false); assert.strictEqual(P.lire('ecrans/' + CLE + '.json').fiche.voirId, null, '5 min plus tard : la périodique passe');
  for (const k of ['../etat', 'B2C95FF8A0A98D05', '', null]) { await Lz.E.fiche(k, 'x', f(null), true); await Lz.E.capture(k, 'x', { id: ID, w: 1, h: 1, jpeg: JPEG(4) }); }
  assert.deepStrictEqual([...P.F.keys()].sort(), ['ecrans/' + CLE + '.json', 'ecrans/' + CLE2 + '.json'], 'clés hors forme : rien d\'écrit');
  await Lz.E.fiche(CLE, 'tablette', '{pas du json', true); assert.strictEqual(P.lire('ecrans/' + CLE + '.json').fiche.voirId, null, 'fiche illisible : rien');
  const j = JPEG(3000); await Lz.E.capture(CLE, 'tablette', { id: ID, w: 800, h: 1280, jpeg: j });
  assert.deepStrictEqual((({ id, w, h, jpeg }) => [id, w, h, jpeg])(P.lire('ecrans/' + CLE + '-capture.json')), [ID, 800, 1280, j]);
  await Lz.E.capture(CLE, 'tablette', { id: ID, err: 'canvas tainted' }); const ce = P.lire('ecrans/' + CLE + '-capture.json'); assert.deepStrictEqual([ce.err, ce.jpeg], ['canvas tainted', undefined]);
  // 409 : un autre écrivain (une autre instance du lanceur) a changé le fichier → sha relu, réécrit
  P.F.get('ecrans/' + CLE2 + '.json').sha = 'autre'; Lz.H.t += 400000;
  await Lz.E.fiche(CLE2, 'téléphone', f(null), false); assert.strictEqual(P.lire('ecrans/' + CLE2 + '.json').recu, Lz.H.t, 'sha périmé : relu puis écrit');
  const P2 = fauxPont({ conflits: 1 }), L2 = lanceur(P2); await L2.E.fiche(CLE, 'tablette', f(null), false); assert.ok(P2.lire('ecrans/' + CLE + '.json'), '409 puis succès');
});

T('lanceur · etat.json n\'est pas réécrit à chaque tour (5 min, ou quand les écrans branchés / la demande changent) ; le dossier sans demande est relu avec son ETag', async () => {
  const P = fauxPont(), Lz = lanceur(P);
  await Lz.E.relever(); const n0 = P.journal.filter(j => /^PUT ecrans\/etat\.json/.test(j)).length; assert.strictEqual(n0, 1);
  for (let k = 0; k < 5; k++) { Lz.H.t += 5000; await Lz.E.relever(); }
  assert.strictEqual(P.journal.filter(j => /^PUT ecrans\/etat\.json/.test(j)).length, 1, '25 s sans changement : pas réécrit');
  assert.ok(P.journal.filter(j => /^GET ecrans etag$/.test(j)).length >= 3, 'relu avec If-None-Match');
  Lz.H.t += 300000; await Lz.E.relever(); assert.strictEqual(P.journal.filter(j => /^PUT ecrans\/etat\.json/.test(j)).length, 2, '5 min : réécrit (l\'âge dit que le lanceur vit)');
});

(async () => {
  console.log('banc-ecran-vivant — Claude voit le téléphone et la tablette (19d, lanceur ecransPont)');
  for (const [n, f] of TESTS) {
    try { await f(); pass++; console.log('  ✓ ' + n); }
    catch (e) { fail++; console.log('  ✗ ' + n + '\n      ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n      ')); }
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
