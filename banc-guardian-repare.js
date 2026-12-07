// banc-guardian-repare.js — [GO CORRECTION · 06/12/2026] VERSION 20261206m · GUARDIAN RÉPARE (Rams 06/12 23:12 : « Guardian doit pouvoir faire son
// travail, c'est sa raison d'existence, et même corriger si nécessaire »).
// Le VRAI guardian-config.js + guardian-core.js dans une vm qui imite la page du serveur (S, RT, renderAll, saveState, fetchLivePrices, Sentry) ;
// js/17b-pont-direct.js réel (banc-fixtures/pont-monde.js) pour la commande « reparer » ; js/13-veille-ecran.js réel pour la veille du serveur.
// Règle 10 (CLAUDE.md) : chaque garde est montrée en train de VOIR la différence (témoin du cas voisin qui ne doit pas la déclencher).
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const TOK = (rd('AURA8_v118.html').match(/DOC_V = '(\d{8}[a-z])'/) || [])[1];
let pass = 0, fail = 0; const TESTS = []; const T = (n, f) => TESTS.push([n, f]);
const MIN = 60000, J = x => JSON.parse(JSON.stringify(x === undefined ? null : x));   // tableaux d'une vm : comparés après aller-retour JSON

// une page d'AURA : role « serveur » (lanceur), « cerveau » (tablette qui décide) ou « ecran »
function page(o) {
  o = o || {};
  const ls = {}, appels = { render: 0, save: 0, prix: 0, signaux: [], ecouteurs: {} };
  const mkLS = () => { const s = {}; Object.defineProperty(s, 'getItem', { value: k => (Object.prototype.hasOwnProperty.call(ls, k) ? ls[k] : null) }); Object.defineProperty(s, 'setItem', { value: (k, v) => { ls[k] = String(v); } }); Object.defineProperty(s, 'removeItem', { value: k => { delete ls[k]; } }); Object.defineProperty(s, 'key', { value: i => Object.keys(ls)[i] || null }); Object.defineProperty(s, 'length', { get: () => Object.keys(ls).length }); return s; };
  const idb = { cycle: 100 };
  const fauxIDB = { open() { const req = {}; setTimeout(() => { req.result = { close() {}, objectStoreNames: { contains: () => true },
    transaction() { return { objectStore() { return { get() { const q = {}; setTimeout(() => { q.result = JSON.stringify({ cycle: idb.cycle }); q.onsuccess && q.onsuccess(); }, 0); return q; } }; } }; } }; req.onsuccess && req.onsuccess(); }, 0); return req; } };
  const ctx = { console: { log() {}, warn() {}, error() {} }, performance, URL, TextDecoder, JSON, Math, Date, Object, Array, String, Number, Promise,
    localStorage: mkLS(), sessionStorage: mkLS(), fetch: async () => ({ ok: false, status: 404, text: async () => '' }),
    setTimeout: (f, ms) => setTimeout(f, ms > 1000 ? 0 : ms), clearTimeout, setInterval: () => 0, clearInterval: () => {},
    addEventListener: (k, f) => { (appels.ecouteurs[k] = appels.ecouteurs[k] || []).push(f); }, removeEventListener() {}, alert() {}, indexedDB: fauxIDB,
    navigator: { onLine: true }, _stateReady: true,
    _isModeRunning: m => (o.joue === false ? false : m === 'paperReal'),
    renderAll: () => { appels.render++; }, _auraSentry: { signal: t => appels.signaux.push(t) },
    document: { currentScript: { src: 'https://ramizxhixha-a11y.github.io/aura/guardian-core.js?v=' + TOK }, getElementById: id => (o.dom && Object.prototype.hasOwnProperty.call(o.dom, id) ? { textContent: o.dom[id] } : null), querySelector: () => null, querySelectorAll: () => [] } };
  if (o.role === 'serveur' || o.role === undefined) ctx.__AURA_ROLE = 'serveur';
  if (o.role === 'cerveau') ctx._auraCerveau = { ecran: () => false, peutAgir: () => true };
  if (o.role === 'ecran') ctx._auraCerveau = { ecran: () => true, peutAgir: () => false };
  ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  const ageSauve = o.ageSauve || 0, agePrix = o.agePrix === undefined ? 10000 : o.agePrix;
  vm.runInContext('var S = { botAutoMode: ' + (o.auto === false ? 'false' : 'true') + ', cycle: 100, savedAt: new Date(Date.now() - ' + ageSauve + ').toISOString(), running: true, walletStore: { sim: {}, paperReal: {}, real: {} }, chainLog: [], perfLog: {}, agents: [], portfolio: 100, cashAccount: 10, tradingAccount: 90 };'
    + 'window.RT = { _lastRealPriceTs: Date.now() - ' + agePrix + ' }; let _fetchInProgress = ' + (o.pendue ? 'true' : 'false') + '; let _priceRetryDelay = 32000;', ctx);
  ctx.saveState = async () => { appels.save++; vm.runInContext('S.savedAt = new Date().toISOString();', ctx); ls.nexus_state_v2 = JSON.stringify({ cycle: 100 }); idb.cycle = 100; };
  ctx.fetchLivePrices = async () => { appels.prix++; appels.pendueAuMoment = vm.runInContext('_fetchInProgress', ctx); if (o.prixRevient !== false) ctx.RT._lastRealPriceTs = Date.now(); };
  ls.nexus_state_v2 = JSON.stringify({ cycle: 100 });
  ls.guardian_datadl_meta = JSON.stringify({ enabled: true, everyMin: 180, last: Date.now() });
  vm.runInContext(o.config || rd('guardian-config.js'), ctx, { filename: 'guardian-config.js' });
  vm.runInContext(o.core || rd('guardian-core.js'), ctx, { filename: 'guardian-core.js' });
  return { ctx, G: ctx.GuardianCore, ls, appels, idb, S: () => vm.runInContext('S', ctx) };
}
const de = (rep, g) => rep.results.filter(r => r.group === g);

T('B1 sonde « Prix réels » : un mode joue, réseau présent, 6 min sans prix réel → critique ; témoins : 4 min, hors ligne (le garde réseau a la main), aucun mode en play, page ÉCRAN → pas critique', async () => {
  let P = page({ agePrix: 6 * MIN }); let r = await P.G.runAll();
  assert.ok(de(r, 'Prix réels').some(x => x.level === 'crit' && /figés depuis 6 min/.test(x.title)), JSON.stringify(de(r, 'Prix réels')));
  P = page({ agePrix: 4 * MIN }); r = await P.G.runAll(); assert.ok(de(r, 'Prix réels').every(x => x.level === 'ok'));
  P = page({ agePrix: 30 * MIN }); P.ctx._auraNetOffline = true; r = await P.G.runAll(); assert.ok(de(r, 'Prix réels').every(x => x.level === 'ok' && /garde réseau/.test(x.title)));
  P = page({ agePrix: 30 * MIN, joue: false }); r = await P.G.runAll(); assert.ok(de(r, 'Prix réels').every(x => x.level === 'ok'));
  P = page({ agePrix: 30 * MIN, role: 'ecran' }); r = await P.G.runAll(); assert.strictEqual(de(r, 'Prix réels').length, 0, 'un écran ne juge pas les prix : il lit le serveur');
});

T('B2 SEUL sur le serveur : prix figés → Guardian relance la lecture (lecture restée pendue débloquée), VÉRIFIE (nouvelle analyse), trace (journal 🛡️, Sentry, guardian_reparations, rapport « Réparations ») ; pas deux fois en 10 min', async () => {
  const P = page({ agePrix: 7 * MIN, pendue: true }); const rep = await P.G.runAll();
  const x = await P.G.reparerAuto(rep);
  assert.ok(x && x.faites.length === 1 && x.faites[0].id === 'prix' && x.faites[0].ok === true, JSON.stringify(x));
  assert.strictEqual(P.appels.prix, 1); assert.strictEqual(P.appels.pendueAuMoment, false, 'la lecture pendue (_fetchInProgress) est débloquée AVANT la relance');
  assert.strictEqual(vm.runInContext('_priceRetryDelay', P.ctx), 2000);
  const j = JSON.parse(P.ls.guardian_reparations); assert.strictEqual(j.length, 1); assert.strictEqual(j[0].qui, 'Guardian seul'); assert.strictEqual(j[0].ok, true); assert.ok(/figés depuis 7 min/.test(j[0].avant));
  const cl = P.S().chainLog; assert.ok(cl.length === 1 && cl[0].icon === '🛡️' && /Lecture des prix réels relancée — vérifié \(Guardian seul\)/.test(cl[0].desc), JSON.stringify(cl));
  assert.deepStrictEqual(P.appels.signaux, ['AURA8 · Guardian · réparé : Lecture des prix réels relancée']);
  const r2 = await P.G.runAll(); assert.ok(de(r2, 'Réparations').some(y => y.level === 'info' && /1 réparation\(s\) en 24 h · 1 vérifiée/.test(y.title)));
  // les prix se figent de nouveau tout de suite : pas de nouvelle tentative avant 10 min (pas de boucle)
  P.ctx.RT._lastRealPriceTs = Date.now() - 8 * MIN; const r3 = await P.G.runAll();
  assert.ok(de(r3, 'Prix réels').some(y => y.level === 'crit')); assert.strictEqual(await P.G.reparerAuto(r3), null); assert.strictEqual(P.appels.prix, 1);
  // témoin : rien à réparer → rien n'est fait
  const Q = page({ agePrix: 5000 }); assert.strictEqual(await Q.G.reparerAuto(await Q.G.runAll()), null); assert.strictEqual(Q.appels.prix + Q.appels.save + Q.appels.render, 0);
});

T('B3 réparation qui ÉCHOUE (les prix ne reviennent pas) : dite « ÉCHEC : le problème reste », jamais cachée — journal, Sentry, rapport en avertissement', async () => {
  const P = page({ agePrix: 9 * MIN, prixRevient: false });
  const x = await P.G.reparerAuto(await P.G.runAll());
  assert.strictEqual(x.ok, false); assert.strictEqual(x.faites[0].ok, false); assert.ok(/le problème reste : ⚠ Prix réels figés/.test(x.faites[0].err), x.faites[0].err);
  assert.ok(/ÉCHEC : le problème reste/.test(P.S().chainLog[0].desc)); assert.ok(/^AURA8 · Guardian · réparation échouée : Lecture des prix réels relancée/.test(P.appels.signaux[0]));
  const r = await P.G.runAll(); assert.ok(de(r, 'Réparations').some(y => y.level === 'warn' && /1 ÉCHOUÉE/.test(y.title)));
});

T('B4 sauvegarde figée (30 min, le bot tourne) → saveState, vérifiée ; LS ≠ IDB (écart 50 cycles) → saveState, vérifiée ; témoin : sauvegarde de 2 min → rien', async () => {
  let P = page({ ageSauve: 30 * MIN }); let x = await P.G.reparerAuto(await P.G.runAll());
  assert.ok(x.faites.length === 1 && x.faites[0].id === 'sauvegarde' && x.faites[0].ok === true, JSON.stringify(x)); assert.strictEqual(P.appels.save, 1);
  P = page(); P.idb.cycle = 50; let r = await P.G.runAll(); assert.ok(de(r, 'Stockage').some(y => y.level === 'crit'), JSON.stringify(de(r, 'Stockage')));
  x = await P.G.reparerAuto(r); assert.ok(x.faites[0].id === 'sauvegarde' && x.faites[0].ok === true); assert.strictEqual(P.idb.cycle, 100);
  P = page({ ageSauve: 2 * MIN }); assert.strictEqual(await P.G.reparerAuto(await P.G.runAll()), null); assert.strictEqual(P.appels.save, 0);
});

T('B5 où Guardian répare : le SERVEUR seul de lui-même ; à la demande, le serveur ou une tablette cerveau ; un ÉCRAN jamais (sa copie n\'est pas la vérité) — rien n\'y est appelé', async () => {
  let P = page({ role: 'ecran', agePrix: 9 * MIN, ageSauve: 30 * MIN });
  assert.strictEqual(await P.G.reparerAuto(await P.G.runAll()), null);
  let x = await P.G.reparer({ quoi: 'tout' }); assert.strictEqual(x.ok, false); assert.ok(/ÉCRAN/.test(x.err)); assert.strictEqual(P.appels.prix + P.appels.save + P.appels.render, 0);
  P = page({ role: 'cerveau', ageSauve: 30 * MIN });
  assert.strictEqual(await P.G.reparerAuto(await P.G.runAll()), null, 'la tablette cerveau ne répare pas seule (le serveur, oui)');
  x = await P.G.reparer({}); assert.ok(x.faites.length === 1 && x.faites[0].id === 'sauvegarde' && x.faites[0].ok === true && x.faites[0].qui === 'à la demande', JSON.stringify(x));
});

T('B6 à la demande : « tout » refait les gestes sans risque même sans problème (sauvegarde, affichage, prix, backup — jamais « erreurs ») ; chaque geste une fois par 2 min ; liste FERMÉE (hors liste → refus, rien fait)', async () => {
  const P = page();
  for (const q of ['closePosition', ['sauvegarde', 'ouvrir'], [], 5, ['__proto__']]) { const x = await P.G.reparer({ quoi: q }); assert.strictEqual(x.ok, false, JSON.stringify(q)); assert.ok(/quoi : « auto », « tout » ou une liste/.test(x.err)); }
  assert.strictEqual(P.appels.save + P.appels.render + P.appels.prix, 0);
  let backups = 0; P.G.dataDownload.now = async () => { backups++; return true; };
  const x = await P.G.reparer({ quoi: 'tout' });
  assert.deepStrictEqual(J(x.faites.map(y => y.id)), ['affichage', 'sauvegarde', 'backup', 'prix']); assert.ok(x.faites.every(y => y.ok === true), JSON.stringify(x.faites));
  assert.deepStrictEqual([P.appels.render, P.appels.save, backups, P.appels.prix], [1, 1, 1, 1]);
  const y = await P.G.reparer({ quoi: 'tout' }); assert.strictEqual(y.faites.length, 0); assert.ok(y.sautees.every(z => /une fois par 2 min/.test(z.raison)), JSON.stringify(y.sautees));
  assert.deepStrictEqual(J(P.G.reparations.ids), ['affichage', 'sauvegarde', 'backup', 'prix', 'erreurs']);
});

T('B7 « erreurs » (acquitter) : seulement À LA DEMANDE — l\'erreur passe de critique à info (toujours dite) ; jamais faite seule ; une erreur NOUVELLE après l\'acquittement redevient critique', async () => {
  const P = page(); const rej = P.appels.ecouteurs.unhandledrejection[0];
  rej({ reason: { message: 'Wake Lock permission request denied' } });
  let r = await P.G.runAll(); assert.ok(de(r, 'Erreurs JS').some(x => x.level === 'crit' && /Wake Lock/.test(x.title)));
  assert.strictEqual(await P.G.reparerAuto(r), null, 'jamais seul');
  const x = await P.G.reparer({ quoi: ['erreurs'] }); assert.ok(x.faites[0].id === 'erreurs' && x.faites[0].ok === true, JSON.stringify(x));
  r = await P.G.runAll(); assert.ok(de(r, 'Erreurs JS').every(y => y.level !== 'crit')); assert.ok(de(r, 'Erreurs JS').some(y => y.level === 'info' && /1 erreur\(s\) acquittée/.test(y.title) && /Wake Lock/.test(y.detail)));
  await new Promise(ok => setTimeout(ok, 5)); rej({ reason: { message: 'nouvelle panne' } });
  r = await P.G.runAll(); assert.ok(de(r, 'Erreurs JS').some(y => y.level === 'crit' && /nouvelle panne/.test(y.title)));
});

T('B8 RIEN D\'ARGENT : le bloc REPARATIONS ne nomme aucun geste d\'argent ni de réglage de Rams (positions, portefeuilles, AUTO/MANU, play/pause, agents, historiques)', () => {
  const src = rd('guardian-core.js'), bloc = src.slice(src.indexOf('const REPARATIONS = ['), src.indexOf('const _GDN_REP_IDS'));
  assert.ok(bloc.length > 500);
  for (const mot of ['closePosition', 'openPosition', 'walletStore', 'botAutoMode', 'setBotMode', 'startSim', 'stopSim', '_setModeRunning', 'agents', 'tradeHistory', 'learningHistory', 'portfolio', 'tradingAccount', 'cashAccount', 'positions'])
    assert.ok(bloc.indexOf(mot) < 0, 'geste interdit dans REPARATIONS : ' + mot);
});

T('B9 sauvegarde sur le SERVEUR : Guardian dit SA méthode (état sauvé en continu, backup du jour dans aura-pont), plus « navigateur / download blob » ; témoin : une tablette en navigateur garde l\'ancien diagnostic', async () => {
  let r = await page().G.runAll(); const s = de(r, 'Sauvegarde');
  assert.ok(s.some(x => /serveur/.test(x.title) && /aura-pont/.test(x.detail))); assert.ok(!s.some(x => /download blob/.test(x.title)), JSON.stringify(s));
  r = await page({ role: 'cerveau' }).G.runAll(); assert.ok(de(r, 'Sauvegarde').some(x => /download blob/.test(x.title)));
});

T('B10 17b : « reparer » servie (Core.reparer, args.quoi transmis, qui = pont) ; Guardian absent → refus propre ; demande « reparer » au code d\'avant → refusée (témoin)', async () => {
  const MF = require('./banc-fixtures/pont-monde.js');
  const jouer = async (o) => {
    const M = MF(o.src ? { pont: o.src } : {}); const X = M.monde({ sansCharger: true }); X.c.__AURA_ROLE = 'serveur'; let vu = null;
    if (o.gdn) X.c.GuardianCore = { reparer: async a => { vu = a; return { ok: true, faites: [{ id: 'prix', ok: true }], sautees: [], ms: 3 }; } };
    X.charger(); await X.activer(M.PAT_OK);
    const id = X.demande(1, 'reparer', { quoi: ['prix'] }); await X.jusqua(() => X.rep(id) !== null);
    return { r: X.rep(id), vu };
  };
  const a = await jouer({ gdn: true });
  assert.strictEqual(a.r.ok, true, JSON.stringify(a.r)); assert.strictEqual(a.r.cmd, 'reparer'); assert.deepStrictEqual(J(a.vu), { quoi: ['prix'], qui: 'pont (connecteur ou session)' }); assert.strictEqual(a.r.r.faites[0].id, 'prix');
  const b = await jouer({}); assert.strictEqual(b.r.ok, false); assert.ok(/Guardian absent/.test(b.r.err));
  const avant = require('child_process').execFileSync('git', ['show', 'ed77dae:js/17b-pont-direct.js'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });   // main avant go correction
  const fa = path.join(require('os').tmpdir(), 'banc-repare-17b-avant.js'); fs.writeFileSync(fa, avant);
  const c = await jouer({ gdn: true, src: fa }); assert.strictEqual(c.r.ok, false); assert.ok(/commande inconnue/.test(c.r.err)); assert.strictEqual(c.vu, null, 'le banc voit la différence : le 17b d\'avant ne connaît pas « reparer »');
});

T('B11 veille ∞ (13) : la page du SERVEUR n\'entre jamais en veille (wake lock refusé = l\'erreur JS critique vue le 06/12 22:01 UTC) ; témoin : une tablette y entre, et un refus du wake lock y est ATTRAPÉ (plus de promesse rejetée)', async () => {
  const jouer = (serveur, refuse) => {
    const iv = [], rejets = []; let enfants = 0;
    const el = () => ({ style: {}, addEventListener() {}, set innerHTML(v) {}, get innerHTML() { return ''; } });
    const c = { Math, Date, String, Number, Promise, setInterval: f => { iv.push(f); return iv.length; }, clearInterval() {}, setTimeout,
      document: { hidden: false, createElement: el, body: { appendChild() { enfants++; } }, addEventListener() {}, getElementById: () => null },
      navigator: { wakeLock: { request: () => (refuse ? Promise.reject(new Error('Wake Lock permission request denied')) : Promise.resolve({ release() {} })) } } };
    if (serveur) c.__AURA_ROLE = 'serveur';
    c.window = c; vm.createContext(c);
    const surRejet = e => rejets.push(e); process.on('unhandledRejection', surRejet);
    vm.runInContext(rd('js/13-veille-ecran.js'), c);
    c._veilleNow();
    return new Promise(ok => setTimeout(() => { process.removeListener('unhandledRejection', surRejet); ok({ enfants, rejets }); }, 30));
  };
  let x = await jouer(true, true); assert.strictEqual(x.enfants, 0, 'serveur : pas de voile'); assert.strictEqual(x.rejets.length, 0);
  x = await jouer(false, true); assert.strictEqual(x.enfants, 1, 'tablette : la veille s\'ouvre'); assert.strictEqual(x.rejets.length, 0, 'refus du wake lock attrapé');
});

T('B12 Guardian CORRIGÉ : l\'en-tête écrit « MAN » en MANU — cohérent (plus de critique ni de réparation « affichage » en boucle) ; « AUTO » affiché alors que l\'état dit MANU → critique (la sonde voit toujours un vrai écart) ; témoin : la config d\'avant criait « INCOHÉRENCE » sur « MAN » (*app* serveur 07/12 00:38 UTC)', async () => {
  const coh = r => de(r, 'Cohérence UI↔état').filter(x => /AUTO\/MANU/.test(x.title));
  let P = page({ auto: false, dom: { modeLabelText: 'MAN' } }); let r = await P.G.runAll();
  assert.ok(coh(r).length === 1 && coh(r)[0].level === 'ok', JSON.stringify(coh(r))); assert.strictEqual(await P.G.reparerAuto(r), null);
  P = page({ auto: true, dom: { modeLabelText: 'AUTO' } }); r = await P.G.runAll(); assert.strictEqual(coh(r)[0].level, 'ok');
  P = page({ auto: false, dom: { modeLabelText: 'AUTO' } }); r = await P.G.runAll(); assert.strictEqual(coh(r)[0].level, 'crit', 'un vrai écart reste vu');
  const avantCfg = require('child_process').execFileSync('git', ['show', 'f811e36:guardian-config.js'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
  P = page({ auto: false, dom: { modeLabelText: 'MAN' }, config: avantCfg }); r = await P.G.runAll(); assert.strictEqual(coh(r)[0].level, 'crit', 'le banc voit le défaut d\'avant');
});

(async () => {
  console.log('▶ banc-guardian-repare');
  for (const [n, f] of TESTS) {
    try { await f(); pass++; console.log('  ✅ ' + n); }
    catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); }
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
