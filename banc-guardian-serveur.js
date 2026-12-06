// banc-guardian-serveur.js — [GO GUARDIAN · 06/12/2026] VERSION 20261206k · Guardian et Guardian complet SYNCHRONISÉS avec le serveur, connecteur amélioré.
// Le VRAI code, exécuté : serveur/lien.js (127.0.0.1, sans tunnel) contre js/19c-lien.js en DEUX pages (vm) — la page du serveur (rôle « serveur ») et
// un écran ; guardian-config.js + guardian-core.js ; guardian-embed.js ; js/17b-pont-direct.js (banc-fixtures/pont-monde.js) ; js/19-cerveau.js
// (retraits, attente du lien) ; serveur/aura-serveur.js menagePont ; connecteur/lib/aura.js. Règle 10 (CLAUDE.md) : chaque garde est d'abord montrée en
// train de VOIR la différence — le code d'avant (fdd955f) est rejoué sur le même cas quand le défaut était là.
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm'), os = require('os'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const AVANT = 'fdd955f';   // main avant go guardian
const avant = f => cp.execFileSync('git', ['show', AVANT + ':' + f], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
if (!fs.existsSync(path.join(ROOT, 'serveur', 'node_modules', 'ws', 'package.json'))) cp.execFileSync('npm', ['install', '--no-save', '--no-package-lock', '--no-audit', '--no-fund', 'ws@' + JSON.parse(rd('serveur/package.json')).dependencies.ws], { cwd: path.join(ROOT, 'serveur'), stdio: 'ignore' });
const TOK = (rd('AURA8_v118.html').match(/DOC_V = '(\d{8}[a-z])'/) || [])[1];
let pass = 0, fail = 0; const TESTS = []; const T = (n, f) => TESTS.push([n, f]);
const dort = ms => new Promise(r => setTimeout(r, ms));
async function attendre(f, ms) { const fin = Date.now() + (ms || 8000); while (Date.now() < fin) { if (await f()) return true; await dort(25); } return false; }
const J = x => JSON.parse(JSON.stringify(x === undefined ? null : x));
const FAUX = ['github', 'pat', ''].join('_') + 'A'.repeat(30);   // forme d'un jeton GitHub, fabriquée ici (aucun vrai jeton dans le source)

// un rapport Guardian type (la forme de guardian-core rapportCompact)
function rapport(crit) {
  const r = [{ level: 'crit', group: 'Sauvegarde', title: 'saveState muet depuis 12 min', detail: 'dernière sauvegarde 21:40 · ' + FAUX, fix: 'relancer la page' }];
  for (let i = 1; i < crit; i++) r.push({ level: 'crit', group: 'Gel', title: 'gel ' + i, detail: '', fix: '' });
  r.push({ level: 'warn', group: 'Mémoire', title: 'tas +40 Mo/h', detail: '', fix: '' }, { level: 'ok', group: 'Fichiers', title: '66 scripts au jeton', detail: '', fix: '' });
  return { v: 1, t: 1796591000000, mode: 'embedded', doc: TOK, n: r.length, crit, warn: 1, ok: 1, info: 0, results: r };
}

// ══════════ G1 — le lien : message « gdn » et résumé dans la vue, de bout en bout ══════════
T('G1 lien « gdn » : l\'écran reçoit l\'analyse faite SUR LA PAGE DU SERVEUR (19c réel des deux côtés, lien.js réel) — jeton masqué, une analyse toutes les 15 s par écran, gardée 10 s là-bas ; la vue porte le résumé et l\'écran le suit (témoin : il voit 0 puis 2 critiques)', async () => {
  const L = require('./serveur/lien.js');
  const WC = globalThis.crypto, code = fs.mkdtempSync(path.join(os.tmpdir(), 'banc-gdn-'));
  const kp = await WC.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']), jw = await WC.subtle.exportKey('jwk', kp.publicKey);
  const pubE = { kty: 'EC', crv: 'P-256', x: jw.x, y: jw.y }, idE = L.kid(pubE);
  fs.mkdirSync(path.join(code, 'serveur'), { recursive: true });
  fs.writeFileSync(path.join(code, 'serveur', 'cerveau.json'), JSON.stringify({ cerveau: 'serveur', lien: 'oui', cles: [{ id: idE, jwk: pubE, nom: 'écran du banc' }] }));
  const SRC = rd('js/19c-lien.js');
  // la PAGE DU SERVEUR : 19c réel en rôle « serveur », Guardian bouchonné (le vrai rapportCompact est tenu par G2)
  const G = { crit: 0, appels: 0 };
  const sctx = { console, JSON, Math, Date, Object, Array, String, Number, Promise, setTimeout, clearTimeout, setInterval: () => 0, TextEncoder, TextDecoder, btoa, atob,
    __AURA_ROLE: 'serveur', _stateReady: true, _isModeRunning: () => true, _pontLecture: { secrets: () => [] },
    GuardianCore: { rapportCompact: async () => { G.appels++; return rapport(G.crit || 1); }, resumeCompact: () => ({ t: 1796591000000 + G.crit, crit: G.crit, warn: 1, ok: 1 }) },
    buildSnapshot: () => ({ cycle: 9, walletStore: {} }), document: { hidden: false, addEventListener() {} } };
  sctx.window = sctx; vm.createContext(sctx);
  vm.runInContext('var S = { cycle: 9, botAutoMode: true, walletStore: { sim: { a: 1 }, paperReal: { a: 2 }, real: { a: 3 } }, agents: [] };', sctx);
  vm.runInContext(SRC, sctx, { filename: 'js/19c-lien.js#serveur' });
  const SP = sctx._auraLien;
  // un rapport demandé deux fois de suite à la page du serveur : UN passage (gardé 10 s)
  const t1 = await SP.guardian(), t2 = await SP.guardian(); assert.strictEqual(G.appels, 1, 'page du serveur : un seul passage pour deux demandes'); assert.strictEqual(t1, t2);
  assert.ok(!t1.includes(FAUX) && t1.includes('[masqué]'), 'jeton masqué par la page du serveur (propre)');
  assert.ok(JSON.parse(SP.vue()).gdn && JSON.parse(SP.vue()).gdn.crit === 0, 'la vue porte le résumé Guardian');
  let decal = 0;
  const lien = L.creerLien({ CODE: code, ETAT: code, PORT_LIEN: 0, ESSAI: true, pont: async () => ({ ok: false, status: 404, json: async () => ({}) }), signaler: async () => {}, journal: () => {},
    now: () => Date.now() + decal, ordre: async () => null, vue: async () => SP.vue(), snap: async () => SP.snap(), gdn: () => SP.guardian() });
  const port = await lien.demarrer(), pub = lien._pub;
  class TunnelWS {
    constructor(u) { const w = new WebSocket('ws://127.0.0.1:' + port + lien._chemin); w.binaryType = 'arraybuffer'; this.w = w; this.readyState = 0;
      w.onopen = () => { this.readyState = 1; }; w.onmessage = ev => { if (this.onmessage) this.onmessage({ data: ev.data }); };
      w.onclose = ev => { this.readyState = 3; if (this.onclose) this.onclose({ code: ev.code, reason: ev.reason }); }; w.onerror = () => {}; }
    send(d) { this.w.send(d); } close() { try { this.w.close(); } catch (e) {} this.readyState = 3; }
  }
  const minut = [];
  const ectx = { console, TextEncoder, TextDecoder, Blob, Response, DecompressionStream, btoa, atob, crypto: WC, WebSocket: TunnelWS, Promise, JSON, Math, Date, Object, Array, String, Number, Uint8Array, isFinite,
    setTimeout, clearTimeout, setInterval: (f, ms) => { const h = setInterval(f, ms); minut.push(h); return h; },
    fetch: async () => ({ ok: true, status: 200, json: async () => ({ cerveau: 'serveur', lien_cle: pub }) }),
    _stateReady: true, _WALLET_ACCESSOR_FIELDS: [], _auraCerveauSt: { serveur: null }, _auraCerveau: { ecran: () => true, peindre() {} },
    _pont: { ecran: async () => ({ st: 200, j: { content: Buffer.from(JSON.stringify({ lien: 1, proto: L.PROTO, url: 'https://banc-gdn.trycloudflare.com', chemin: lien._chemin, cle: pub, t: Date.now(), v: L.V })).toString('base64') } }), texteB64: b => Buffer.from(b, 'base64').toString('utf8') },
    _auraOrdres: { bonjour: async corps => ({ cle: idE, sig: Buffer.from(new Uint8Array(await WC.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, kp.privateKey, new TextEncoder().encode(corps)))).toString('base64url') }), suivreAuto() {}, bouton() {} },
    document: { hidden: false, visibilityState: 'visible', addEventListener() {}, getElementById: () => null, querySelector: () => null } };
  ectx.window = ectx; vm.createContext(ectx);
  vm.runInContext('var S = { cycle: 1, botAutoMode: false, currentPage: 0, walletStore: { sim: {}, paperReal: {}, real: {} }, agents: [] };', ectx);
  vm.runInContext(SRC, ectx, { filename: 'js/19c-lien.js#ecran' });
  const E = ectx._auraLien;
  try {
    assert.strictEqual(E.guardianResume(), null, 'avant le lien : aucun résumé');
    assert.strictEqual(await E.guardianServeur(), null, 'avant le lien : aucune analyse (repli dit par null)');
    await E.brancher();
    assert.ok(await attendre(() => E.vivant() && E.guardianResume() !== null, 10000), 'lien vivant et résumé reçu');
    assert.strictEqual(E.guardianResume().crit, 0, 'témoin : l\'écran voit 0 critique');
    G.crit = 2;
    assert.ok(await attendre(() => E.guardianResume() && E.guardianResume().crit === 2, 6000), 'résumé suivi : 2 critiques (différences de la vue)');
    const r = await E.guardianServeur();
    assert.ok(r && Array.isArray(r.results) && r.results[0].title === 'saveState muet depuis 12 min', 'analyse du serveur reçue');
    assert.ok(!JSON.stringify(r).includes(FAUX), 'aucun jeton ne passe le lien');
    const n0 = G.appels;
    assert.strictEqual(await E.guardianServeur(), null, 'deuxième demande dans les 15 s : refusée par le lanceur');
    decal = 16000;   // horloge du lanceur + 16 s
    const r2 = await E.guardianServeur(); assert.ok(r2 && r2.results.length === r.results.length, 'après 15 s : de nouveau servie');
    assert.ok(G.appels >= n0, 'page du serveur relue (ou cache de 10 s)');
    assert.ok(lien.etat().gdns >= 2, 'compté par le lanceur');
  } finally { minut.forEach(clearInterval); try { E.couper(); } catch (e) {} await lien.arreter(); fs.rmSync(code, { recursive: true, force: true }); }
});

// ══════════ G2 — guardian-core : sur un écran, l'état et l'analyse du SERVEUR ; jamais la copie de l'écran comme backup ══════════
function fauxIDB(recs) {   // juste ce qu'abRun utilise : open → transaction → add / count / openCursor → oncomplete
  return { open() { const req = {}; setTimeout(() => { req.result = { objectStoreNames: { contains: () => true }, close() {},
    transaction() { const tx = {}; const store = { add(r) { recs.push(r); }, count() { const q = {}; setTimeout(() => { q.result = recs.length; q.onsuccess && q.onsuccess(); setTimeout(() => { q2.result = null; q2.onsuccess && q2.onsuccess(); setTimeout(() => tx.oncomplete && tx.oncomplete(), 0); }, 0); }, 0); return q; }, openCursor() { return q2; } }; const q2 = {}; tx.objectStore = () => store; return tx; } };
    if (req.onupgradeneeded) {} req.onsuccess && req.onsuccess(); }, 0); return req; } };
}
function pageGuardian(o) {   // guardian-config + guardian-core (réels ou d'avant) dans une vm qui imite la page d'AURA
  o = o || {};
  const files = [], recs = [], ls = {}, alertes = [], vus = { etats: 0, rapports: 0 };
  const mkLS = () => { const s = {}; Object.defineProperty(s, 'getItem', { value: k => (Object.prototype.hasOwnProperty.call(ls, k) ? ls[k] : null) }); Object.defineProperty(s, 'setItem', { value: (k, v) => { ls[k] = String(v); } }); Object.defineProperty(s, 'removeItem', { value: k => { delete ls[k]; } }); return s; };
  const ctx = { console: { log() {}, warn() {}, error() {} }, performance, URL, TextDecoder, JSON, Math, Date, Object, Array, String, Number, Promise,
    localStorage: mkLS(), sessionStorage: mkLS(), fetch: async () => ({ ok: false, status: 404, text: async () => '' }), setTimeout, clearTimeout, setInterval: () => 0, clearInterval: () => {},
    addEventListener() {}, removeEventListener() {}, alert: m => { alertes.push(String(m)); }, indexedDB: fauxIDB(recs),
    _fsWriteBackup: async (json, nom) => { files.push({ nom, env: JSON.parse(json) }); return true; },
    buildSnapshot: () => ({ cycle: 5, savedAt: new Date().toISOString(), walletStore: { sim: {} }, agents: [{ id: 1 }], marque: 'copie de l\'écran' }),
    _auraCerveau: { ecran: () => o.ecran !== false }, document: { currentScript: { src: 'https://ramizxhixha-a11y.github.io/aura/guardian-core.js?v=' + TOK } } };
  if (o.lien !== undefined) ctx._auraLien = { vivant: () => o.lien === true,
    etatComplet: async () => { vus.etats++; return { _type: 'aura_guardian_full', auraSavedAt: null, aura: { cycle: 999, savedAt: new Date().toISOString(), walletStore: { sim: {} }, agents: [{ id: 1 }], marque: 'SERVEUR' } }; },
    guardianServeur: async () => { vus.rapports++; return rapport(2); }, guardianResume: () => ({ t: 1, crit: 2, warn: 1, ok: 1 }) };
  ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  vm.runInContext(rd('guardian-config.js'), ctx, { filename: 'guardian-config.js' });
  vm.runInContext(o.core || rd('guardian-core.js'), ctx, { filename: 'guardian-core.js' });
  return { ctx, G: ctx.GuardianCore, files, recs, alertes, vus, ls };
}
T('G2 guardian-core sur un ÉCRAN : backup (bouton / 3 h) = état du SERVEUR par le lien, sinon RIEN (sans boîte modale) ; backup auto IDB idem ; état du serveur gardé 60 s ; témoins : la tablette cerveau garde son état, et le code d\'avant écrivait la COPIE de l\'écran', async () => {
  // écran + lien : le fichier est l'état du serveur
  let P = pageGuardian({ lien: true });
  assert.strictEqual(await P.G.dataDownload.now(), true);
  assert.strictEqual(P.files.length, 1); assert.ok(/^aura_guardian_full_\d{8}-\d{6}\.json$/.test(P.files[0].nom), P.files[0].nom);
  assert.strictEqual(P.files[0].env.aura.marque, 'SERVEUR'); assert.strictEqual(P.files[0].env.auraSource, 'serveur (lien direct)'); assert.strictEqual(P.files[0].env.auraCycle, 999);
  assert.strictEqual(await P.G.dataDownload.now(), true); assert.strictEqual(P.vus.etats, 1, 'état du serveur gardé 60 s (une seule synchro complète)');
  const ab = await P.G.autoBackup.run(true); assert.strictEqual(ab.ok, true, JSON.stringify(ab));
  assert.strictEqual(P.recs.length, 1); assert.strictEqual(P.recs[0].snapshot.marque, 'SERVEUR'); assert.strictEqual(P.recs[0].source, 'serveur (lien direct)');
  assert.deepStrictEqual(P.alertes, []);
  // écran + lien coupé : rien d'écrit, la raison est dite, aucune boîte
  P = pageGuardian({ lien: false });
  assert.strictEqual(await P.G.dataDownload.now(), false); assert.strictEqual(P.files.length, 0);
  assert.ok(/lien direct est coupé — rien n'est écrit/.test(P.G.dataDownload.refus), P.G.dataDownload.refus);
  const ab2 = await P.G.autoBackup.run(true); assert.strictEqual(ab2.ok, false); assert.ok(/lien direct est coupé/.test(ab2.reason)); assert.strictEqual(P.recs.length, 0);
  assert.deepStrictEqual(P.alertes, [], 'aucune boîte modale (elle figerait la page)');
  // témoin 1 : tablette cerveau (pas un écran) → son propre état, comme avant
  P = pageGuardian({ ecran: false, lien: true });
  assert.strictEqual(await P.G.dataDownload.now(), true); assert.strictEqual(P.files[0].env.aura.marque, 'copie de l\'écran'); assert.strictEqual(P.vus.etats, 0);
  // témoin 2 : le code d'AVANT, sur un écran → la COPIE de l'écran écrite comme « aura_guardian_full » (le défaut)
  P = pageGuardian({ lien: true, core: avant('guardian-core.js') });
  assert.strictEqual(await P.G.dataDownload.now(), true); assert.strictEqual(P.files[0].env.aura.marque, 'copie de l\'écran', 'le banc voit le défaut d\'avant');
  await P.G.autoBackup.run(true); assert.strictEqual(P.recs[0].snapshot.marque, 'copie de l\'écran');
});
T('G3 guardian-core : Core.serveur (écran ? lien ? rapport ? résumé ?) et rapportCompact (critiques d\'abord, 200 sondes et textes bornés, comptes justes)', async () => {
  let P = pageGuardian({ lien: true });
  assert.strictEqual(P.G.serveur.ecran(), true); assert.strictEqual(P.G.serveur.vivant(), true);
  const r = await P.G.serveur.rapport(); assert.strictEqual(r.crit, 2); assert.strictEqual(P.vus.rapports, 1);
  assert.deepStrictEqual(J(P.G.serveur.resume()), { t: 1, crit: 2, warn: 1, ok: 1 });
  P = pageGuardian({ ecran: false, lien: true });
  assert.strictEqual(P.G.serveur.ecran(), false); assert.strictEqual(await P.G.serveur.rapport(), null, 'pas un écran : rien demandé au serveur'); assert.strictEqual(P.vus.rapports, 0);
  assert.strictEqual(await P.G.serveur.etat(), null);
  // rapportCompact sur la page qui l'appelle (runAll bouchonné : les sondes réelles sont tenues par banc-gel-guardian)
  const L = ['ok', 'warn', 'info', 'crit'];
  P.G.runAll = async () => ({ mode: 'embedded', ts: 1234, results: Array.from({ length: 250 }, (_, i) => ({ level: L[i % 4], group: 'g' + i, title: 't' + i, detail: 'x'.repeat(2000), fix: 'y'.repeat(1000) })) });
  const c = await P.G.rapportCompact();
  assert.strictEqual(c.n, 250); assert.strictEqual(c.crit, 62); assert.strictEqual(c.warn, 63); assert.strictEqual(c.info, 62); assert.strictEqual(c.ok, 63); assert.strictEqual(c.t, 1234); assert.strictEqual(c.doc, TOK);
  assert.strictEqual(c.results.length, 200); assert.ok(c.results.slice(0, 62).every(x => x.level === 'crit') && c.results[62].level === 'warn', 'critiques d\'abord');
  assert.ok(c.results.every(x => x.detail.length <= 900 && x.fix.length <= 600), 'textes bornés');
  P.G.results = [{ level: 'crit' }, { level: 'ok' }]; P.G.lastRun = 77; assert.deepStrictEqual(J(P.G.resumeCompact()), { t: 77, crit: 1, warn: 0, ok: 1, info: 0 });
});

// ══════════ G4 — le bouclier d'un écran ══════════
function bouclier(o) {
  const body = [], ids = {}, timers = [], calls = [], vus = { rapports: 0 };
  const mkEl = tag => { const el = { tagName: tag, style: {}, innerHTML: '', textContent: '', children: [], attrs: {}, classList: { add() {}, remove() {}, contains() { return false; } },
    appendChild(c) { this.children.push(c); c.parentNode = this; return c; }, remove() {}, setAttribute(k, v) { this.attrs[k] = v; }, getAttribute(k) { return this.attrs[k]; }, querySelectorAll() { return buttons; }, addEventListener() {} }; return el; };
  const buttons = ['json', 'text', 'backup', 'reload', 'full'].map(a => { const b = mkEl('button'); b.attrs['data-a'] = a; return b; });
  const document = { currentScript: o.sansVersion ? null : { src: 'https://ramizxhixha-a11y.github.io/aura/guardian-embed.js?v=' + TOK }, readyState: 'complete', visibilityState: 'visible', hidden: false, head: mkEl('head'), body: { appendChild(c) { body.push(c); c.parentNode = { children: body }; return c; }, get children() { return body; } },
    createElement: mkEl, getElementById(id) { if (id === 'gFullOverlay') return body.find(e => e.id === id) || null; return ids[id] || (ids[id] = mkEl('div')); }, addEventListener() {}, querySelector() { return null; } };
  const ctx = { console, document, performance, URL, setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; }, setInterval: (fn, ms) => { timers.push({ fn, ms, interval: true }); return 0; }, clearInterval() {},
    alert: () => { throw new Error('alert() appelé'); },
    GuardianCore: { runAll: async function () { calls.push(arguments.length ? arguments[0] : undefined); return { mode: 'embedded', results: [{ level: 'warn', group: 'Moteur', title: 'moteur arrêté (copie)' }], ts: Date.now() }; },
      serveur: { ecran: () => o.ecran !== false, vivant: () => o.lien === true, rapport: async () => { vus.rapports++; return rapport(2); }, resume: () => (o.lien === true ? { t: 1, crit: 3, warn: 1, ok: 9 } : null) },
      dataDownload: { now: async () => false, refus: 'écran : lien coupé — rien n\'est écrit' }, autoBackup: { tick: async () => ({ ok: false }) }, detectMode: () => 'embedded', export: { resultsJSON: () => ({}), resultsText: () => '' } } };
  ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(rd('guardian-embed.js'), ctx, { filename: 'guardian-embed.js' });
  const fab = body.find(e => e.id === 'gdnFab');
  return { body, ids, timers, calls, vus, fab, buttons, out: () => ids.gdnOut.innerHTML };
}
T('G4 bouclier d\'un ÉCRAN : ouvert → l\'analyse du SERVEUR (aucune analyse locale), pastille = résumé du serveur ; « 📱 Analyser cet écran » = la copie, dite comme telle ; lien coupé → copie avec la raison ; Backup refusé → la raison en toast ; Guardian complet ouvert à la version chargée ; témoin : tablette cerveau inchangée', async () => {
  let B = bouclier({ lien: true });
  await B.fab.onclick(); await new Promise(r => setImmediate(r));
  assert.strictEqual(B.vus.rapports, 1); assert.deepStrictEqual(B.calls, [], 'aucune analyse de la copie de l\'écran');
  assert.ok(/🖥 Analyse faite SUR LE SERVEUR/.test(B.out()) && /saveState muet depuis 12 min/.test(B.out()), 'rapport du serveur rendu');
  B.timers.find(t => t.ms === 120000 && t.interval).fn(); await new Promise(r => setImmediate(r));
  assert.strictEqual(B.ids.gdnDot.textContent, 3, 'pastille : 3 critiques du serveur'); assert.deepStrictEqual(B.calls, [], 'scan silencieux : rien d\'analysé ici');
  await B.ids.gdnIci.onclick(); await new Promise(r => setImmediate(r));
  assert.deepStrictEqual(J(B.calls), [null, { code: true, refreshCode: false }], 'la copie : état puis code, comme le bouclier d\'avant'); assert.ok(/📱 Analyse de CET ÉCRAN/.test(B.out()) && !/lien direct coupé/.test(B.out()));
  B.buttons.find(b => b.attrs['data-a'] === 'backup').onclick(); await new Promise(r => setImmediate(r)); await new Promise(r => setImmediate(r));
  assert.ok(B.body.some(e => /lien coupé — rien n'est écrit/.test(e.textContent)), 'Backup refusé : la raison en toast');
  B.buttons.find(b => b.attrs['data-a'] === 'full').onclick();
  const fo = B.body.find(e => e.id === 'gFullOverlay'); assert.ok(fo && fo.innerHTML.includes('aura-guardian.html?v=' + TOK) && /état du SERVEUR/.test(fo.innerHTML), 'Guardian complet : ?v= de la version, titre « état du SERVEUR »');
  B = bouclier({ lien: true, sansVersion: true }); B.buttons.find(b => b.attrs['data-a'] === 'full').onclick();
  assert.ok(B.body.find(e => e.id === 'gFullOverlay').innerHTML.includes('src="aura-guardian.html"'), 'sans version connue : l\'adresse nue (jamais « ?v=undefined »)');
  B = bouclier({ lien: false });
  await B.fab.onclick(); await new Promise(r => setImmediate(r));
  assert.strictEqual(B.vus.rapports, 0); assert.deepStrictEqual(J(B.calls), [{ code: true }]); assert.ok(/lien direct coupé/.test(B.out()));
  B = bouclier({ ecran: false, lien: true });   // témoin : tablette cerveau
  await B.fab.onclick(); await new Promise(r => setImmediate(r));
  assert.strictEqual(B.vus.rapports, 0); assert.deepStrictEqual(J(B.calls), [null, { code: true, refreshCode: false }]); assert.ok(/Mode intégré/.test(B.out()));
});
T('G5 Guardian complet (aura-guardian.html) : scripts chargés à la version de l\'adresse ; sur un écran l\'état (collectState) et l\'Analyse viennent du SERVEUR par Core.serveur de la page d\'AURA, avec le bandeau de source ; lien coupé : la copie, dite', () => {
  const h = rd('aura-guardian.html');
  assert.ok(!/<script src="guardian-(config|core)\.js"><\/script>/.test(h), 'plus de script sans version');
  const ld = /<script>\n\/\/ \[GO GUARDIAN[^\n]*\n(\(function\(\)\{[^\n]*\}\)\(\);)\n<\/script>/.exec(h); assert.ok(ld, 'chargeur versionné');
  const ecrits = []; vm.runInContext(ld[1], vm.createContext({ location: { search: '?v=' + TOK }, document: { write: s => ecrits.push(s) } }));
  assert.deepStrictEqual(ecrits, ['<script src="guardian-config.js?v=' + TOK + '"><\/script><script src="guardian-core.js?v=' + TOK + '"><\/script>']);
  const ecrits2 = []; vm.runInContext(ld[1], vm.createContext({ location: { search: '?v=<x>' }, document: { write: s => ecrits2.push(s) } }));
  assert.deepStrictEqual(ecrits2, ['<script src="guardian-config.js"><\/script><script src="guardian-core.js"><\/script>'], 'version hors forme : jamais recopiée dans une balise');
  // collectState RÉEL sur un écran : état du serveur, sinon la copie dite
  const i = h.indexOf('async function collectState(){'), j = h.indexOf('// Charge le code source des fichiers', i);
  const src = h.slice(i, j);
  const run = (srv) => { const els = { srcBar: { classList: { add() {}, remove() {} }, style: { cssText: '' }, textContent: '' } };
    const ctx = { CTX: { loaded: false }, SAVE_KEY: 'k', DB_NAME: 'NEXUS_DB', DB_VERSION: 3, STORE: 'state', lsGet: () => JSON.stringify({ cycle: 5, marque: 'copie' }), safeParse: JSON.parse, openDBNamed: async () => null, jlog() {},
      window: {}, document: { getElementById: id => els[id] || null }, Date, JSON, Object };
    ctx.window.parent = { GuardianCore: { serveur: srv } }; ctx.window.GuardianCore = null; vm.createContext(ctx); vm.runInContext(src + '\n;this.collectState = collectState;', ctx); return ctx.collectState().then(() => ({ CTX: ctx.CTX, bar: els.srcBar })); };
  return Promise.all([
    run({ ecran: () => true, etat: async () => ({ aura: { cycle: 999, marque: 'SERVEUR' } }) }),
    run({ ecran: () => true, etat: async () => null }),
    run({ ecran: () => false, etat: async () => { throw new Error('pas un écran : jamais demandé'); } })
  ]).then(([a, b, c]) => {
    assert.strictEqual(a.CTX.S.marque, 'SERVEUR'); assert.strictEqual(a.CTX.source, 'SERVEUR (lien direct)'); assert.ok(/AURA tourne sur le serveur/.test(a.bar.textContent));
    assert.strictEqual(b.CTX.S.marque, 'copie'); assert.ok(/copie de CET ÉCRAN \(lien direct coupé\)/.test(b.CTX.source)); assert.ok(/lien direct avec le serveur est coupé/.test(b.bar.textContent));
    assert.strictEqual(c.CTX.S.marque, 'copie'); assert.strictEqual(c.CTX.source, 'localStorage'); assert.strictEqual(c.CTX.ecran, false);
    assert.ok(/const SV=SRVG\(\), r=\(SV&&SV\.ecran\(\)&&SV\.vivant\(\)\)\?await SV\.rapport\(\):null;/.test(h), 'Analyse : le rapport du serveur sur un écran');
  });
});

// ══════════ G6 — 19-cerveau : retraits attendus et repris ; le lien attendu au lancement ══════════
T('G6 19-cerveau : retrait repris sur conflit GitHub (409 → même sha → retiré), 404 = déjà retiré ; afficherServeur retire demande et réponse AVANT le rechargement ; au lancement le lien est attendu 8 s au plus (vivant → tout de suite ; « pas de lien » → sans attendre) ; témoin : le retrait d\'avant, un seul essai, laisse la demande', async () => {
  const cerveau = rd('js/19-cerveau.js');
  const extrait = s => { const i = s.indexOf('  async function retirer(chemin, sha)'), j = s.indexOf('  async function afficherServeur(auto)', i); assert.ok(i > 0 && j > i); return s.slice(i, j); };
  const essai = async (src, reps) => {
    const appels = [], file = reps.slice();
    const ctx = { appels, Promise, Date, window: {}, gh: async (m, c, corps) => { appels.push(m + ' ' + c + (corps && corps.sha ? ' ' + corps.sha : '')); const st = file.length ? file.shift() : 200; return { st, j: st === 200 ? { sha: 'f'.repeat(40) } : null }; },
      attendre: ms => new Promise(r => setTimeout(r, Math.min(5, ms))), now: () => Date.now() };
    vm.createContext(ctx); vm.runInContext(src + '\n;this.retirer = retirer;' + (/attendreLien/.test(src) ? 'this.attendreLien = attendreLien;' : ''), ctx);
    const ok = await ctx.retirer('/contents/demandes/x.json', 's1'); return { ok, appels, ctx };
  };
  const n = await essai(extrait(cerveau), [409, 200]);
  assert.strictEqual(n.ok, true); assert.deepStrictEqual(n.appels, ['DELETE /contents/demandes/x.json s1', 'DELETE /contents/demandes/x.json s1'], 'repris avec le même sha');
  assert.strictEqual((await essai(extrait(cerveau), [404])).ok, true, '404 : déjà retiré');
  const v = await essai(extrait(avant('js/19-cerveau.js')), [409, 200]);
  assert.deepStrictEqual(v.appels, ['DELETE /contents/demandes/x.json s1'], 'témoin : avant, un seul essai — la demande restait dans aura-pont');
  // afficherServeur : chaque retrait est ATTENDU, et avant location.reload
  const i = cerveau.indexOf('async function afficherServeur(auto)'), corps = cerveau.slice(i, cerveau.indexOf('\n  // ── [GO TÉLÉCOMMANDE', i));
  assert.ok(!/[^t] retirer\(/.test(corps.replace(/await retirer\(/g, '')), 'tout retrait est attendu');
  const k = corps.lastIndexOf("await retirer('/contents/reponses/'"), rl = corps.lastIndexOf('location.reload()');
  assert.ok(k > 0 && rl > k, 'retraits avant le rechargement');
  // attente du lien au lancement
  const A = n.ctx; let viv = false; A.window._auraLienSt = { etat: 'connexion' };
  const Ln = { vivant: () => viv, brancher() { A.branche = true; } };
  setTimeout(() => { viv = true; }, 60);
  let t0 = Date.now(); await A.attendreLien(Ln); assert.ok(viv && A.branche && Date.now() - t0 < 2000, 'lien en route : attendu jusqu\'à vivant');
  viv = false; A.window._auraLienSt = { etat: 'pas de lien' }; t0 = Date.now(); await A.attendreLien(Ln); assert.ok(Date.now() - t0 < 100, '« pas de lien » : aucune attente');
  assert.ok(/var LIEN_ATTENTE_MS = 8000,/.test(cerveau) && /await attendreLien\(Ln\);\n\s*if \(Ln && typeof Ln\.vivant === 'function' && Ln\.vivant\(\)\)/.test(cerveau), 'attendu (8 s au plus) avant le choix du chemin');
});

// ══════════ G7 — 17b : commande « guardian » ; relève 5 s sur le serveur ══════════
T('G7 17b : « guardian » servie (le rapport de la page, jeton masqué par le pont) ; Guardian absent → refus propre ; relève toutes les 5 s sur le serveur, 15 s sur une tablette ; témoin : le 17b d\'avant refuse la commande', async () => {
  const MF = require('./banc-fixtures/pont-monde.js');
  const jouer = async (o) => {
    const M = MF(o.src ? { pont: o.src } : {}); const X = M.monde({ sansCharger: true });
    if (o.role) X.c.__AURA_ROLE = o.role;
    if (o.gdn) X.c.GuardianCore = { rapportCompact: async () => rapport(1) };
    X.charger(); await X.activer(M.PAT_OK);
    const id = X.demande(1, 'guardian'); await X.jusqua(() => X.rep(id) !== null);
    return { r: X.rep(id), X };
  };
  const a = await jouer({ gdn: true, role: 'serveur' });
  assert.strictEqual(a.r.ok, true, JSON.stringify(a.r).slice(0, 300)); assert.strictEqual(a.r.cmd, 'guardian'); assert.strictEqual(a.r.r.results[0].title, 'saveState muet depuis 12 min');
  assert.ok(!JSON.stringify(a.r).includes(FAUX), 'jeton masqué par le pont');
  assert.ok(a.X.stats.intervals.includes(5000) && !a.X.stats.intervals.includes(15000), 'serveur : relève 5 s');
  const b = await jouer({});
  assert.strictEqual(b.r.ok, false); assert.ok(/Guardian absent/.test(b.r.err));
  assert.ok(b.X.stats.intervals.includes(15000) && !b.X.stats.intervals.includes(5000), 'tablette : relève 15 s, comme avant');
  const tmp = path.join(os.tmpdir(), 'banc-gdn-17b-avant.js'); fs.writeFileSync(tmp, avant('js/17b-pont-direct.js'));
  const c = await jouer({ gdn: true, role: 'serveur', src: tmp });
  assert.strictEqual(c.r.ok, false); assert.ok(/commande inconnue/.test(c.r.err), 'témoin : avant, « guardian » hors liste');
});

// ══════════ G8 — le lanceur : ménage horaire d'aura-pont ══════════
T('G8 lanceur menagePont : retire demandes/ et reponses/ de plus de 2 h, rien d\'autre (jamais backups/, etat.json, ordres/ ; .gitkeep et noms hors gabarit gardés) ; 40 au plus par passage ; témoin : 1 h 59 gardé, 2 h 01 retiré', async () => {
  const { menagePont } = require('./serveur/aura-serveur.js');
  const T0 = Date.UTC(2026, 11, 6, 21, 0, 0), p = n => String(n).padStart(2, '0');
  const nom = (minAvant, s) => { const d = new Date(T0 - minAvant * 60000); return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + '-' + s + '.json'; };
  const D = { demandes: ['.gitkeep', nom(119, 'jeune1'), nom(121, 'vieux1'), nom(1600, 'srvd246'), 'pas-un-nom.json', nom(300, 'Vieux')], reponses: [nom(119, 'jeune2'), nom(125, 'vieux2')] };
  const retires = [], lus = [];
  const rep = (st, j) => ({ ok: st >= 200 && st < 300, status: st, json: async () => j });
  const pont = async (m, c, corps) => {
    if (m === 'GET') { lus.push(c); const k = c.replace('/contents/', ''); return D[k] ? rep(200, D[k].map(n => ({ type: 'file', name: n, sha: 'a'.repeat(40) }))) : rep(404, {}); }
    if (m === 'DELETE') { assert.ok(/^\/contents\/(demandes|reponses)\//.test(c), 'chemin retiré hors des dossiers de passage : ' + c); assert.strictEqual(corps.sha, 'a'.repeat(40)); retires.push(c); return rep(200, {}); }
    throw new Error('méthode ' + m);
  };
  const n = await menagePont({ pont, now: () => T0, journal() {} });
  assert.strictEqual(n, 3); assert.deepStrictEqual(retires.sort(), ['/contents/demandes/' + nom(121, 'vieux1'), '/contents/demandes/' + nom(1600, 'srvd246'), '/contents/reponses/' + nom(125, 'vieux2')].sort());
  assert.deepStrictEqual(lus, ['/contents/demandes', '/contents/reponses'], 'seuls les deux dossiers de passage sont lus');
  D.demandes = Array.from({ length: 60 }, (_, k) => nom(200 + k, 'mort' + k)); D.reponses = []; retires.length = 0;
  assert.strictEqual(await menagePont({ pont, now: () => T0, journal() {} }), 40, '40 au plus par passage');
  assert.ok(/if \(!ESSAI && RE_PAT\.test\(PAT\) && Date\.now\(\) - menageAt >= MENAGE_MS\) \{ menageAt = Date\.now\(\); await menagePont\(/.test(rd('serveur/aura-serveur.js')), 'appelé par la boucle, avec le PAT, toutes les heures');
});

// ══════════ G9 — le connecteur : plus bloqué par des demandes mortes ; aura_guardian ══════════
function connecteurGH(o) {
  const F = new Map(o.fichiers || []), journal = [];
  const rep = (st, j) => ({ status: st, text: async () => JSON.stringify(j) });
  const fetch = async (u, i) => {
    const m = (i && i.method) || 'GET'; journal.push(m + ' ' + u);
    const c = String(u).replace('https://api.github.com/repos/ramizxhixha-a11y/aura-pont', '');
    if (c === '/git/trees/main?recursive=1') return rep(200, { tree: [...F.keys()].map(p => ({ path: p, type: 'blob', mode: '100644', sha: 'b'.repeat(40), size: F.get(p).length })), truncated: false });
    const k = c.replace(/^\/contents\//, '').replace(/\?ref=main$/, '');
    if (m === 'PUT') { const corps = JSON.parse(i.body); const d = JSON.parse(Buffer.from(corps.content, 'base64').toString('utf8')); F.set(k, JSON.stringify(d));
      if (o.repondre) F.set('reponses/' + d.id + '.json', JSON.stringify(Object.assign({ id: d.id, cmd: d.cmd }, o.repondre(d)))); return rep(201, { content: { sha: 'c'.repeat(40) } }); }
    if (m === 'DELETE') { F.delete(k); return rep(200, {}); }
    if (F.has(k)) return rep(200, { content: Buffer.from(F.get(k)).toString('base64'), size: F.get(k).length });
    return rep(404, { message: 'Not Found' });
  };
  return { F, journal, fetch };
}
T('G9 connecteur : 15 demandes mortes (plus de 65 min, ou déjà servies) ne bloquent plus — elles sont dites ; 3 récentes sans réponse → refus comme avant ; aura_guardian rend le rapport du serveur, problèmes d\'abord avec la correction, jeton neutralisé ; témoin : le connecteur d\'avant refusait tout', async () => {
  const t0 = Date.UTC(2026, 11, 6, 21, 10, 0), p = n => String(n).padStart(2, '0');
  const nom = (min, s) => { const d = new Date(t0 - min * 60000); return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + '-' + s; };
  const mortes = []; for (let k = 0; k < 12; k++) mortes.push(['demandes/' + nom(70 + k * 30, 'mort' + k) + '.json', '{}']);
  for (let k = 0; k < 3; k++) { const id = nom(5 + k, 'servie' + k); mortes.push(['demandes/' + id + '.json', '{}'], ['reponses/' + id + '.json', '{}']); }
  const appel = async (src, gh, outil) => {
    const A = src ? (() => { const m = { exports: {} }; new Function('module', 'exports', 'require', src)(m, m.exports, require); return m.exports; })() : require('./connecteur/lib/aura.js');
    let h = t0; const c = A.client({ fetch: gh.fetch, pat: FAUX, maintenant: () => h, dort: async ms => { h += ms; } });
    return A.rpc({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: outil, arguments: {} } }, { client: c, attente: 10 });
  };
  const R = { crit: 1, warn: 1, ok: 1, info: 0, n: 3, mode: 'embedded', t: t0, doc: TOK, results: [{ level: 'ok', group: 'Fichiers', title: '66 scripts' }, { level: 'warn', group: 'Mémoire', title: 'tas +40 Mo/h', fix: 'recharger' }, { level: 'crit', group: 'Sauvegarde', title: 'saveState muet‮', detail: 'depuis 12 min', fix: 'relancer la page' }] };
  let gh = connecteurGH({ fichiers: mortes, repondre: d => (d.cmd === 'guardian' ? { ok: true, r: R, doc: TOK, inst: 'x' } : { ok: true, r: { pong: true } }) });
  let r = await appel(null, gh, 'aura_ping'); assert.strictEqual(r.result.isError, false, r.result.content[0].text);
  assert.ok(/15 demande\(s\) périmée\(s\) ou déjà servie\(s\)/.test(r.result.content[0].text), r.result.content[0].text.slice(0, 300));
  r = await appel(null, gh, 'aura_guardian'); const t = r.result.content[0].text;
  assert.strictEqual(r.result.isError, false, t);
  assert.ok(t.indexOf('[crit] Sauvegarde') > 0 && t.indexOf('[crit]') < t.indexOf('[warn]') && t.indexOf('[warn]') < t.indexOf('OK (1)'), 'problèmes d\'abord');
  assert.ok(/→ relancer la page/.test(t) && /1 critique\(s\) · 1 avertissement\(s\)/.test(t)); assert.ok(!t.includes('‮') && t.includes('\\u202e'), 'caractère de sens d\'écriture neutralisé');
  // 3 récentes sans réponse : refus, rien déposé
  gh = connecteurGH({ fichiers: mortes.concat([0, 1, 2].map(k => ['demandes/' + nom(k + 1, 'rece' + k) + '.json', '{}'])) });
  r = await appel(null, gh, 'aura_ping'); assert.strictEqual(r.result.isError, true); assert.ok(/3 demandes attendent déjà/.test(r.result.content[0].text)); assert.ok(!gh.journal.some(x => x.startsWith('PUT')));
  // témoin : le connecteur d'avant, mêmes 15 demandes mortes → tout refusé
  gh = connecteurGH({ fichiers: mortes, repondre: () => ({ ok: true, r: {} }) });
  r = await appel(avant('connecteur/lib/aura.js'), gh, 'aura_ping'); assert.strictEqual(r.result.isError, true); assert.ok(/15 demandes attendent déjà/.test(r.result.content[0].text), 'le banc voit le blocage d\'avant');
  const L = require('./connecteur/lib/aura.js');
  assert.ok(L.OUTILS.find(x => x.name === 'aura_guardian').annotations.readOnlyHint === true && L._interne.CMDS.includes('guardian') && !L._interne.CMDS.includes('backup'));
});

(async () => {
  console.log('▶ banc-guardian-serveur');
  for (const [n, f] of TESTS) {
    try { await f(); pass++; console.log('  ✅ ' + n); }
    catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); }
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
