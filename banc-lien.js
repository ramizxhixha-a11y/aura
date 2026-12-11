// banc-lien.js — [GO SYNCHRONISATION · 06/12/2026] VERSION 20261206h · le LIEN DIRECT serveur ↔ écrans (serveur/lien.js, js/19c-lien.js, 19b, 19, 17b)
// Ce banc fait tourner le VRAI serveur du lien (serveur/lien.js, sans tunnel : 127.0.0.1) contre le VRAI client de l'écran (js/19c-lien.js, dans une
// vm avec la WebCrypto, le WebSocket, la décompression et les flux de Node — les mêmes normes que Chromium), et le VRAI relais des ordres du lanceur.
// Règle 10 (CLAUDE.md) : chaque porte est d'abord montrée en train de VOIR la différence — même écran, clé épinglée / non épinglée : branché / refusé ;
// même trame, intacte / un octet changé : lue / lien coupé ; même vue, application juste / application sans le décalage : égale / différente.
// Le passage dans deux vraies pages Chromium (serveur + écran, vrai état d'un backup) : rejeu/sonde_lien.js (PASSATION, GO SYNCHRONISATION).
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm'), os = require('os'), nodeCrypto = require('crypto');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
// le serveur du lien a besoin de « ws » (serveur/package.json) : posé ici s'il manque (clone neuf de la session), à la version épinglée
if (!fs.existsSync(path.join(ROOT, 'serveur', 'node_modules', 'ws', 'package.json'))) require('child_process').execFileSync('npm', ['install', '--no-save', '--no-package-lock', '--no-audit', '--no-fund', 'ws@' + JSON.parse(rd('serveur/package.json')).dependencies.ws], { cwd: path.join(ROOT, 'serveur'), stdio: 'ignore', timeout: 180000 });
const L = require('./serveur/lien.js');
const SRC19C = rd('js/19c-lien.js');
let pass = 0, fail = 0;
const TESTS = [];
function T(name, fn) { TESTS.push([name, fn]); }
const dort = ms => new Promise(r => setTimeout(r, ms));
async function attendre(f, ms) { const fin = Date.now() + (ms || 8000); while (Date.now() < fin) { if (await f()) return true; await dort(25); } return false; }
const clone = x => JSON.parse(JSON.stringify(x));

// ── un état type : walletStore des 3 modes (journaux bornés, positions, paires avec bougies), clés de S, agents ──
function hasard(g) { let s = g >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const PAIRES = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT', 'DOGE/USDT'];
function etatType(r) {
  const w = m => ({ portfolio: 1000 + r() * 100, cashAccount: 100, tradingAccount: 900, totalTrades: 40, winTrades: 20, openPositions: [], pnlHistory: Array.from({ length: 80 }, () => 1000 + r()),
    cashLog: Array.from({ length: 200 }, (_, i) => ({ t: i, type: 'gain', amount: r() })), fiscalReserveLog: Array.from({ length: 43 }, (_, i) => ({ t: 1000 - i, v: r() })),
    pnlPeriod: { todayDate: '2026-12-06', todayStartPortfolio: 1000 }, fees: { total: 3.2 }, bunker: { on: false }, _startPortfolio: 1000,
    pairStates: Object.fromEntries(PAIRES.map(p => [p, { price: 100 * r(), cycleTimer: 10, qYes: 100, qNo: 100, candles: Array.from({ length: 60 }, (_, i) => ({ t: i, o: r(), h: r(), l: r(), c: r(), v: r() })),
      trades: Array.from({ length: 40 }, (_, i) => ({ id: m + p + i, pnl: r() - 0.5 })), intelLog: Array.from({ length: 40 }, (_, i) => ({ i, m: 'x' })), _voteSnap: { a: r(), b: r() } }])) });
  return { v: 1, t: 1765000000000, cycle: 2268000, auto: true, play: { sim: true, paperReal: true, real: false }, ws: { sim: w('sim'), paperReal: w('paperReal'), real: w('real') },
    s: { chainLog: Array.from({ length: 100 }, (_, i) => ({ icon: '•', desc: 'e' + i })), eventLog: Array.from({ length: 250 }, (_, i) => ({ k: i })), paperRealTimeframe: '1j', realTimeframe: '5m', profitSplitCaissePct: 100 },
    ag: Object.fromEntries(Array.from({ length: 12 }, (_, i) => ['a' + i, { score: r(), conf: r(), fitness: 400 + r() * 100, streak: 0, fitnessHistory: Array.from({ length: 50 }, () => r()) }])) };
}
// une seconde de serveur : prix, minuteries, bougie en cours, un trade (push + shift), un journal du plus récent au plus ancien (unshift + coupe), une position
function avancer(e, r, k) {
  const ms = ['sim', 'paperReal', 'real'];
  ms.forEach(m => { const w = e.ws[m]; PAIRES.forEach(p => { const ps = w.pairStates[p]; ps.price *= 1 + (r() - 0.5) / 100; ps.cycleTimer = (ps.cycleTimer + 59) % 60; ps.candles[59].c = ps.price; ps._voteSnap.a = r(); }); w.pnlHistory.push(w.portfolio); w.pnlHistory.shift(); });
  const w = e.ws.paperReal, p = PAIRES[k % PAIRES.length];
  if (k % 3 === 0) { w.pairStates[p].trades.push({ id: 'n' + k, pnl: r() - 0.5 }); w.pairStates[p].trades.shift(); w.totalTrades++; w.cashLog.push({ t: 1000 + k, type: 'gain', amount: r() }); w.cashLog.shift(); }
  if (k % 4 === 0) { w.fiscalReserveLog.unshift({ t: 2000 + k, v: r() }); w.fiscalReserveLog.length = 43; }
  if (k % 5 === 0) w.openPositions.push({ id: 'pos' + k, pair: p, side: 'long', stakeUsdt: 25, entry: w.pairStates[p].price });
  if (k % 7 === 0 && w.openPositions.length) w.openPositions.shift();
  if (k % 6 === 0) { e.s.chainLog.push({ icon: '🤖', desc: 'c' + k }); e.s.chainLog.shift(); e.s.eventLog.push({ k: 1000 + k }); if (e.s.eventLog.length > 250) e.s.eventLog.splice(0, e.s.eventLog.length - 250); }
  if (k % 8 === 0) { e.ag['a' + (k % 12)].fitness += 3; e.ag['a' + (k % 12)].fitnessHistory.push(r()); e.ag['a' + (k % 12)].fitnessHistory.shift(); }
  if (k % 9 === 0) { e.ws.real.nouveau = { k }; delete e.ws.real.bunker; }
  if (k % 11 === 0) e.play.sim = !e.play.sim;
  if (k % 13 === 0) e.auto = !e.auto;
  e.cycle += 1; e.t += 1000;
}

T('vue en différences : diff puis appliquer = l\'état du serveur, 300 secondes d\'un état type (décalages, ajouts en tête, clés retirées) ; témoin : sans le décalage, l\'état diverge', async () => {
  const r = hasard(7); let srv = etatType(r), ecran = clone(srv), octetsDiff = 0, octetsEntier = 0, n = 0;
  const casse = (racine, op) => (op.sh ? false : L.appliquer(racine, op));   // application qui « oublie » les décalages de journaux
  let temoin = clone(srv), temoinDiverge = false;
  for (let k = 1; k <= 300; k++) {
    const avant = clone(srv); avancer(srv, r, k);
    const ops = clone(L.diff(avant, srv)); n += ops.length;   // clone : comme sur le fil (texte JSON), aucune référence partagée avec l'état du serveur
    octetsDiff += JSON.stringify(ops).length; octetsEntier += JSON.stringify(srv).length;
    ops.forEach(op => assert.ok(L.appliquer(ecran, op), 'opération refusée : ' + JSON.stringify(op).slice(0, 120)));
    assert.ok(L.egal(ecran, srv), 'seconde ' + k + ' : l\'écran n\'est plus le serveur');
    ops.forEach(op => casse(temoin, op)); if (!L.egal(temoin, srv)) temoinDiverge = true;
  }
  assert.ok(temoinDiverge, 'témoin : une application sans les décalages doit diverger (sinon le test ne voit rien)');
  assert.ok(octetsDiff * 20 < octetsEntier, 'les différences pèsent moins de 5 % de la vue entière (' + octetsDiff + ' contre ' + octetsEntier + ')');
  const ops0 = L.diff(srv, clone(srv)); assert.deepStrictEqual(ops0, [], 'rien n\'a changé : aucune opération');
  // opérations attendues : un journal plein décalé = une seule opération « sh/ap », un journal du plus récent au plus ancien = « un/n »
  const a = { L: [1, 2, 3, 4], M: [9, 8, 7] }, b = { L: [2, 3, 4, 5], M: [10, 9, 8] };
  assert.deepStrictEqual(L.diff(a, b), [{ p: ['L'], o: 4, sh: 1, ap: [5] }, { p: ['M'], o: 3, un: [10], n: 3 }]);
  assert.deepStrictEqual(L.diff({ C: [{ c: 1 }, { c: 2 }, { c: 3 }] }, { C: [{ c: 2 }, { c: 3.5 }, { c: 4 }] }), [{ p: ['C'], o: 3, sh: 1, ap: [{ c: 4 }] }, { p: ['C', 1, 'c'], v: 3.5 }], 'bougie en cours close puis nouvelle bougie : décalage + un seul champ');
  assert.deepStrictEqual(L.diff({ s: { chainLog: [1, 2, 3] } }, { s: { chainLog: [2, 3, 4] } }), [{ p: ['s', 'chainLog'], v: [2, 3, 4] }], 'listes de « s » : posées entières (la copie y écrit aussi)');
  assert.strictEqual(L.appliquer({ L: [1, 2] }, { p: ['L'], o: 4, sh: 1, ap: [5] }), false, 'longueur inattendue : refusée (l\'écran redemande une vue entière)');
});

T('poignée de main : clé épinglée → branché, vue entière puis différences, l\'écran (19c, vm) = le serveur ; clé non épinglée → refusé ; trame changée d\'un octet → lien coupé ; bonjour rejoué → refusé', async () => {
  const Z = await monde();
  try {
    // 1. écran appairé : branché, vue entière puis différences
    const E = await Z.ecran(Z.cleOk);
    assert.ok(await attendre(() => E.st().etat === 'vivant' && E.st().bases === 1), 'écran appairé : vivant + vue entière (' + JSON.stringify(E.st()) + ')');
    assert.ok(L.egal(E.S.walletStore, Z.srv.ws), 'walletStore de l\'écran = celui du serveur');
    for (let k = 1; k <= 12; k++) { avancer(Z.srv, Z.r, k); await attendre(() => E.st().tt === Z.srv.t, 4000); }
    assert.ok(E.st().ops > 0 && E.st().bases === 1, 'des différences, pas de nouvelle vue entière (' + JSON.stringify(E.st()) + ')');
    assert.ok(L.egal(E.S.walletStore, Z.srv.ws), 'après 12 s : walletStore égal');
    assert.ok(L.egal(E.S.chainLog, Z.srv.s.chainLog) && E.S.chainLog === E.chainLog0, 'chainLog égal ET même objet (un journal à relais garde son relais)');
    assert.strictEqual(E.S.cycle, Z.srv.cycle);
    assert.strictEqual(E.S.agents.find(a => a.id === 'a0').fitness, Z.srv.ag.a0.fitness, 'notes des agents suivies');
    assert.strictEqual(typeof E.S.agents.find(a => a.id === 'a0').strategie, 'function', 'l\'agent de la copie garde ce que la vue ne porte pas');
    assert.strictEqual(E.cs.serveur.lien, true); assert.strictEqual(E.cs.serveur.t, Z.srv.t, 'bandeau : l\'heure du serveur de la dernière trame');
    assert.deepStrictEqual(E.autoVus.slice(-1), [Z.srv.auto], 'AUTO / MANU suivis par 19b suivreAuto');
    // désaccord : la copie bouge sous la vue → vue entière redemandée, puis égale
    E.S.walletStore.paperReal.cashLog.push({ intrus: 1 });
    avancer(Z.srv, Z.r, 3); await attendre(() => E.st().desync >= 1 && E.st().bases === 2, 5000);
    assert.ok(E.st().desync >= 1 && E.st().bases === 2, 'désaccord vu → vue entière redemandée (' + JSON.stringify(E.st()) + ')');
    await attendre(() => L.egal(E.S.walletStore, Z.srv.ws), 3000); assert.ok(L.egal(E.S.walletStore, Z.srv.ws), 'égal après la vue entière');
    // clé hors liste : une vue qui voudrait écrire S.agents ou une clé non permise n'écrit rien
    E.S.botAutoMode = 'x'; assert.strictEqual(E.lien.appliquerOp({ p: ['s', 'agents'], v: [] }, {}), true); assert.ok(Array.isArray(E.S.agents) && E.S.agents.length === 12, 'S.agents jamais remplacé');
    assert.strictEqual(E.lien.appliquerOp({ p: ['s', 'portfolio'], v: 1 }, {}), true); assert.notStrictEqual(E.S.portfolio, 1, 'accesseur de portefeuille jamais écrit par « s »');
    // prototypes (relecture adverse du 06/12) : aucun chemin ne touche __proto__ / constructor / prototype, ni sur l'écran ni dans appliquer ; témoin : le même chemin sans « __proto__ » est écrit
    [['ws', 'sim', '__proto__', 'pollue'], ['s', 'paperRealConfig', '__proto__', 'pollue'], ['ag', 'a1', 'fitnessHistory', '__proto__', 'pollue'], ['ws', 'sim', 'constructor', 'prototype', 'pollue']].forEach(p => E.lien.appliquerOp({ p, v: 'OUI' }, {}));
    assert.strictEqual(vm.runInContext('({}).pollue === undefined && [].pollue === undefined', E.ctx), true, 'page de l\'écran : prototypes intacts');
    assert.strictEqual(L.appliquer({ ws: { sim: {} } }, { p: ['ws', 'sim', '__proto__', 'pollue'], v: 1 }), false); assert.strictEqual(({}).pollue, undefined);
    assert.deepStrictEqual(L.diff(JSON.parse('{"x":{"__proto__":{"k":1}}}'), JSON.parse('{"x":{"__proto__":{"k":2}}}')), [], 'diff : jamais de chemin __proto__');
    E.S.walletStore.sim.temoin = {}; E.lien.appliquerOp({ p: ['ws', 'sim', 'temoin', 'pollue'], v: 'OUI' }, {}); assert.strictEqual(E.S.walletStore.sim.temoin.pollue, 'OUI', 'témoin : le même chemin, sans __proto__, est écrit'); delete E.S.walletStore.sim.temoin;
    // 1b. clé du serveur épinglée (cerveau.json « lien_cle ») ≠ celle de lien.json (aura-pont écrit par un voleur) : lien REFUSÉ ; témoin : la bonne clé épinglée → branché (cas 1)
    Z.lienCle = { kty: 'EC', crv: 'P-256', x: Z.cleAutre.pub.x, y: Z.cleAutre.pub.y };
    const F = await Z.ecran(Z.cleOk);
    assert.ok(await attendre(() => /≠ clé épinglée/.test(F.st().err || ''), 5000), 'clé du serveur non épinglée : refusée (' + JSON.stringify(F.st()) + ')'); assert.notStrictEqual(F.st().etat, 'vivant'); F.fin();
    Z.lienCle = null;   // pas encore épinglée : la clé de lien.json est prise (confiance d'aura-pont, comme avant)
    // 2. écran NON appairé : refusé (témoin : même écran, même serveur, seule la clé change)
    const N = await Z.ecran(Z.cleAutre);
    assert.ok(await attendre(() => /refusé par le serveur : clé .* inconnue/.test(N.st().err || ''), 5000), 'clé non épinglée : refusée (' + JSON.stringify(N.st()) + ')');
    assert.notStrictEqual(N.st().etat, 'vivant'); assert.strictEqual(N.st().bases, 0);
    // 3. trame changée d'un octet par le tunnel : l'écran coupe (témoin : la même trame intacte est lue — cas 1)
    Z.casser = 1; avancer(Z.srv, Z.r, 4);
    assert.ok(await attendre(() => E.st().etat === 'coupé' && /trame refusée/.test(E.st().err || ''), 5000), 'trame changée : lien coupé (' + JSON.stringify(E.st()) + ')');
    Z.casser = 0;
    // 4. bonjour rejoué sur une nouvelle connexion (le défi a changé) : refusé
    const r4 = await Z.rejouerBonjour();
    assert.ok(/refus/.test(r4) && /hors forme|défi/.test(r4), 'bonjour rejoué : refusé (' + r4 + ')');
    // 5. clé retirée de cerveau.json (appareil perdu) : l'écran branché est débranché (témoin : avant le retrait, il vit)
    const G = await Z.ecran(Z.cleOk); assert.ok(await attendre(() => G.st().etat === 'vivant', 5000), 'témoin : branché');
    fs.writeFileSync(path.join(Z.code, 'serveur', 'cerveau.json'), JSON.stringify({ cerveau: 'serveur', lien: 'oui', cles: [] })); Z.lien.revoquer();
    assert.ok(await attendre(() => G.st().etat !== 'vivant', 5000), 'clé retirée : débranché (' + JSON.stringify(G.st()) + ')');
    // 6. l'adresse du tunnel : jamais api.trycloudflare.com d'un message d'erreur de cloudflared
    const RE = new RegExp(rd('serveur/lien.js').match(/const RE_TUNNEL = \/(.+)\/;/)[1]);
    assert.strictEqual(RE.exec('failed to request quick Tunnel: Post "https://api.trycloudflare.com/tunnel"'), null);
    assert.strictEqual(RE.exec('|  https://sole-hand-weekly-twin.trycloudflare.com  |')[0], 'https://sole-hand-weekly-twin.trycloudflare.com');
    E.fin(); N.fin(); G.fin();
  } finally { await Z.fin(); }
});

T('ordres par le lien : le MÊME relais que GitHub (page qui vérifie, faits, cache) — un ordre arrivé par le lien puis par aura-pont n\'est exécuté qu\'UNE fois et reçoit la même réponse ; page pas prête → null (l\'écran passe par GitHub)', async () => {
  const Z = await monde();
  try {
    const E = await Z.ecran(Z.cleOk);
    assert.ok(await attendre(() => E.st().etat === 'vivant', 5000));
    const id = '20261206-180000-abcdef', fichier = JSON.stringify({ ordre: 1, corps: '{}', cle: 'x', sig: 'y' });
    Z.maintenant = Date.UTC(2026, 11, 6, 18, 0, 5);
    const t0 = Date.now(), rep = await E.lien.ordre(id, fichier);
    assert.ok(typeof rep === 'string' && JSON.parse(rep).ok === true && Date.now() - t0 < 2000, 'réponse par le lien en moins de 2 s (' + rep + ')');
    assert.deepStrictEqual(Z.vus, [id], 'la page l\'a vu une fois');
    // le même ordre par aura-pont (lien coupé avant la réponse, par exemple) : même réponse, sans la page
    Z.F.set('ordres/' + id + '.json', fichier); await Z.relever();
    assert.deepStrictEqual(Z.vus, [id], 'jamais redonné à la page'); assert.strictEqual(Z.F.get('ordres-faits/' + id + '.json'), rep, 'même réponse écrite dans ordres-faits');
    assert.ok(!Z.F.has('ordres/' + id + '.json'));
    // page pas prête : null (l'écran dépose alors le MÊME ordre sur GitHub : le relais le reprendra)
    Z.pagePrete = false; const id2 = '20261206-180001-bbbbbb';
    assert.strictEqual(await E.lien.ordre(id2, fichier), null); assert.ok(!Z.faits.has(id2), 'rien de marqué : le relais le reprendra');
    Z.pagePrete = true;
    assert.strictEqual(await E.lien.ordre('pas-un-id', fichier), null, 'id hors forme : rien ne part');
    E.fin();
  } finally { await Z.fin(); }
});

T('relecture adverse (06/12) : rafale de bonjour = UNE vérification ; 2 connexions muettes par adresse au plus (une 3e de la même adresse refusée, une autre adresse passe) ; même ordre par les deux chemins PENDANT que la page travaille = une seule lecture, même réponse ; relance du lanceur : réponse EXPLICITE, jamais le silence', async () => {
  const Z = await monde();
  try {
    // 1. rafale : 2 000 bonjour sur une connexion → un seul refus compté
    const r0 = Z.lien.etat().refus, w = new WebSocket('ws://127.0.0.1:' + Z.port + Z.lien._chemin); const m = [];
    w.onmessage = ev => m.push(ev.data); await new Promise(ok => { w.onopen = ok; });
    const faux = JSON.stringify({ t: 'bonjour', corps: '{}', cle: '0123456789abcdef', sig: 'A'.repeat(86) });
    for (let i = 0; i < 2000; i++) w.send(faux);
    await attendre(() => m.some(x => /refus/.test(String(x))), 3000); await dort(300);
    assert.strictEqual(Z.lien.etat().refus - r0, 1, 'une rafale = un refus (' + (Z.lien.etat().refus - r0) + ')');
    // 2. connexions muettes : 2 par adresse (CF-Connecting-IP) ; témoin : une autre adresse passe
    const WS = require('./serveur/node_modules/ws');
    const ouvre = (ip, ch) => new Promise(ok => { const x = new WS('ws://127.0.0.1:' + Z.port + (ch || Z.lien._chemin), { headers: { 'CF-Connecting-IP': ip } }); x.on('open', () => ok({ x, ok: true })); x.on('error', () => ok({ x, ok: false })); x.on('unexpected-response', () => ok({ x, ok: false })); });
    const a1 = await ouvre('203.0.113.7'), a2 = await ouvre('203.0.113.7'), a3 = await ouvre('203.0.113.7'), b1 = await ouvre('198.51.100.9'), sansChemin = await ouvre('198.51.100.10', '/lien');
    assert.deepStrictEqual([a1.ok, a2.ok, a3.ok, b1.ok, sansChemin.ok], [true, true, false, true, false], 'muettes : 2 par adresse, l\'autre adresse passe ; sans le chemin secret : refusé');
    [a1, a2, a3, b1, sansChemin].forEach(c => { try { c.x.terminate(); } catch (e) {} }); try { w.close(); } catch (e) {}
    // 3. même ordre par le lien et par aura-pont pendant que la page travaille : une seule lecture, la même réponse (jamais « déjà exécuté » à la place)
    const { relaisOrdres } = require('./serveur/aura-serveur.js');
    let appels = 0, faits = new Map(), libere;
    const R = relaisOrdres({ pont: async () => ({ ok: false, status: 404 }), faits, now: () => Date.UTC(2026, 11, 6, 18, 0, 5), sauverFaits: () => {}, journal: () => {}, signaler: async () => {},
      evaluer: async id => { appels++; if (appels === 1) await new Promise(ok => { libere = ok; }); return appels === 1 ? { id, cmd: 'ouvrir', ok: true, r: { id: 'p1' } } : { id, cmd: 'ouvrir', ok: false, err: 'ordre déjà exécuté : jamais deux fois' }; } });
    const id = '20261206-180000-cccccc', p1 = R.traiter(id, '{}', 5000), p2 = R.traiter(id, '{}', 6000);
    await dort(50); libere();
    const [t1, t2] = await Promise.all([p1, p2]);
    assert.strictEqual(appels, 1, 'la page n\'est lue qu\'une fois'); assert.strictEqual(t1, t2); assert.strictEqual(JSON.parse(t2).ok, true, 'la réponse gardée est la bonne');
    assert.strictEqual(await R.traiter(id, '{}', 9000), t1, 'ensuite : la réponse en cache');
    // 4. relance du lanceur (faits relus, réponses perdues) : l'ordre redéposé sur GitHub reçoit un refus EXPLICITE (témoin : le code d'avant le retirait sans répondre)
    const F = new Map([['ordres/' + id + '.json', '{}']]), rep = (st, j) => ({ status: st, ok: st < 300, json: async () => j, text: async () => (typeof j === 'string' ? j : JSON.stringify(j)), headers: { get: () => null } });
    const R2 = relaisOrdres({ pont: async (m, c, corps) => { c = c.replace(/^\/contents\/?/, ''); if (m === 'GET') return c === 'ordres' ? rep(200, [...F.keys()].filter(k => k.startsWith('ordres/')).map(k => ({ type: 'file', name: k.slice(7), sha: 's', size: 2 }))) : (F.has(c) ? rep(200, F.get(c)) : rep(404, {})); if (m === 'PUT') { F.set(c, Buffer.from(corps.content, 'base64').toString('utf8')); return rep(201, {}); } F.delete(c); return rep(200, {}); },
      faits: new Map([[id, Date.now()]]), now: () => Date.UTC(2026, 11, 6, 18, 0, 9), sauverFaits: () => {}, journal: () => {}, signaler: async () => {}, evaluer: async () => { throw new Error('jamais'); } });
    await R2();
    assert.ok(/déjà reçu par le serveur .*relis l'état/.test(JSON.parse(F.get('ordres-faits/' + id + '.json')).err), 'réponse explicite écrite'); assert.ok(!F.has('ordres/' + id + '.json'));
  } finally { await Z.fin(); }
});

T('19b bonjour, 17b, pont.js, connecteur, lanceur : le bonjour n\'est signé que s\'il a SA forme ; lien.json lisible par l\'écran (GET seul) ; au protocole ; le lanceur ne publie lien.json qu\'avec son PAT et relance sur tout script de serveur/', async () => {
  const b = rd('js/19b-ordres.js'), i = b.indexOf('function bonjour(corps)'), corpsB = b.slice(i, b.indexOf('\n  }\n', i));
  assert.ok(/Object\.keys\(b\)\.join\(','\) !== 'v,lien,n,e,t'/.test(corpsB) && /b\.lien !== 1/.test(corpsB) && /!ecran\(\)/.test(corpsB), 'bonjour : forme exacte, écran seulement');
  assert.ok(!/\bcmd\b|\bid\b\s*:/.test(corpsB.replace(/c\.id/g, '')), 'bonjour : ni commande ni id');
  const p17 = rd('js/17b-pont-direct.js');
  assert.ok(p17.includes("(m === 'GET' && /^\\/(contents\\/((etat|lien)\\.json|"), '17b : GET lien.json permis à l\'écran');
  assert.ok(!/\(m === 'PUT' && [^)]*lien/.test(p17) && !/\(m === 'DELETE' && [^)]*lien/.test(p17), '17b : l\'écran n\'écrit ni ne retire lien.json');
  ['rejeu/pont.js', 'connecteur/lib/aura.js'].forEach(f => assert.ok(rd(f).includes('const RE_PROTOCOLE = /^(LISEZMOI\\.md|etat\\.json|lien\\.json|(demandes|reponses|backups|ordres|ordres-faits|ecrans)'), f + ' : lien.json au protocole'));
  const s = rd('serveur/aura-serveur.js');
  assert.ok(/\[a-z-\]\+\\\.js\|package\(-lock\)\?\\\.json\)\$\/\.test\(f\)\)\) return 'lanceur'/.test(s), 'lanceur : relancé quand lien.js change');
  assert.ok(/relever\.traiter\(id, texte, Date\.now\(\) - dateOrdre\(id\)\)/.test(s), 'le lien passe par le relais commun');
  const l = rd('serveur/lien.js');
  assert.ok(/if \(dep\.ESSAI \|\| st\.publie === st\.url\) return;/.test(l), 'lien.json : jamais en essai');
  assert.ok(/listen\(dep\.PORT_LIEN, '127\.0\.0\.1'/.test(l), 'le serveur du lien n\'écoute que 127.0.0.1');
  assert.ok(/if \(h !== CF\.sha256\) throw/.test(l) && /if \(hacher\(f\) === CF\.sha256\) return f;/.test(l), 'cloudflared : SHA-256 vérifié avant tout lancement');
  const cfg = JSON.parse(rd('serveur/cerveau.json'));
  assert.ok(cfg.lien === 'oui' || cfg.lien === 'non', 'cerveau.json : « lien » = oui / non');
  const pkg = JSON.parse(rd('serveur/package.json')); assert.ok(/^\d+\.\d+\.\d+$/.test(pkg.dependencies.ws), 'ws épinglé');
  const c = rd('js/19c-lien.js');
  assert.ok(/var RE_URL = \/\^https:\\\/\\\/\[a-z0-9-\]\{3,80\}\\\.trycloudflare\\\.com\$\//.test(c), '19c : adresse trycloudflare.com seulement');
});

// [GO ÉCRANS COORDONNÉS · 11/12/2026] Rams (03:34) : « GSM et tablette n'est pas coordonné et mis à jour » — relevé *app* : tablette 20261211a, téléphone et
// serveur 20261211b ; chrono 599 h / 4 h / 660 h. Par le VRAI lien (serveur réel, 19c réel en vm) : la vue porte doc + ch ; un écran en retard se recharge seul.
T('[GO ÉCRANS COORDONNÉS · 11/12/2026] écran en retard d\'une version → il se RECHARGE seul (1 fois, essai noté) ; chrono de l\'en-tête = celui du serveur (vue entière puis différences) ; gardes : saisie en cours, 3 essais faits, essai de moins de 90 s, écran PLUS récent que le serveur → aucun rechargement ; TÉMOIN : le 19c d\'avant (main 327aa6f) ne se recharge pas et garde son chrono local', async () => {
  const Z = await monde(), cp = require('child_process');
  const mk = (doc, o) => { o = o || {}; const ls = new Map(o.ls || []), recharges = [], toasts = [], chrono = { sim: 1, paperReal: 2, real: 14400 };   // 14 400 s = les « 04:0x » du téléphone
    return { ls, recharges, toasts, chrono, extra: { _sans19d: true, _src19c: o.src, AuraChrono: { state: { chronoSeconds: chrono } }, localStorage: { getItem: k => (ls.has(k) ? ls.get(k) : null), setItem: (k, v) => { ls.set(k, String(v)); } },
      location: { reload: () => recharges.push(1) }, showToast: m => toasts.push(String(m)),
      document: { hidden: false, visibilityState: 'visible', addEventListener() {}, getElementById: () => null, querySelector: () => null, currentScript: { src: 'js/19c-lien.js?v=' + doc }, activeElement: o.saisie ? { tagName: 'INPUT' } : null } } }; };
  const ouvrir = async (doc, o) => { const M = mk(doc, o), E = await Z.ecran(Z.cleOk, M.extra); assert.ok(await attendre(() => E.st().etat === 'vivant' && E.st().bases >= 1), 'écran branché'); await dort(1800); return Object.assign(M, { E }); };
  try {
    Z.srv.doc = '20261211c'; Z.srv.ch = { sim: 3590000, paperReal: 4612000, real: 2378535 };   // 2 378 535 s = les 660 h du serveur (*app* etat.json 11/12)
    // 1. écran à la version du serveur : chrono du serveur, aucun rechargement ; puis une différence (le serveur a battu 5 s)
    const A = await ouvrir('20261211c');
    assert.deepStrictEqual([A.chrono.real, A.chrono.paperReal, A.chrono.sim, A.recharges.length, A.toasts.length], [2378535, 4612000, 3590000, 0, 0]);
    avancer(Z.srv, Z.r, 1); Z.srv.ch.real = 2378540; assert.ok(await attendre(() => A.chrono.real === 2378540, 4000), 'chrono suivi par différences : ' + A.chrono.real);
    assert.strictEqual(A.E.st().bases, 1, 'pas de vue entière redemandée'); A.E.fin();
    // 2. écran en retard (la tablette du 11/12 : 20261211a) : UN rechargement, essai noté, dit par un toast
    const B = await ouvrir('20261211a');
    assert.strictEqual(B.recharges.length, 1, 'rechargé une fois'); assert.deepStrictEqual([JSON.parse(B.ls.get('aura_ecran_maj')).doc, JSON.parse(B.ls.get('aura_ecran_maj')).n], ['20261211c', 1]);
    assert.ok(/nouvelle version du serveur \(20261211c\)/.test(B.toasts.join('|')), B.toasts.join('|')); assert.strictEqual(B.chrono.real, 2378540); B.E.fin();
    // 3. gardes
    const C = await ouvrir('20261211a', { saisie: true }); assert.strictEqual(C.recharges.length, 0, 'jamais pendant une saisie'); C.E.fin();
    const D = await ouvrir('20261211a', { ls: [['aura_ecran_maj', JSON.stringify({ doc: '20261211c', n: 3, t: 1 })]] });
    assert.strictEqual(D.recharges.length, 0, '3 essais faits : plus de rechargement'); assert.strictEqual(D.toasts.filter(t => /le serveur est en 20261211c, cet écran reste en 20261211a : relance l'app/.test(t)).length, 1, 'dit UNE fois : ' + D.toasts.join('|')); D.E.fin();
    const F = await ouvrir('20261211a', { ls: [['aura_ecran_maj', JSON.stringify({ doc: '20261211c', n: 1, t: Date.now() })]] }); assert.strictEqual(F.recharges.length, 0, 'essai de moins de 90 s : on attend'); F.E.fin();
    const G = await ouvrir('20261211d'); assert.strictEqual(G.recharges.length, 0, 'écran plus récent que le serveur : rien'); assert.strictEqual(G.chrono.real, 2378540); G.E.fin();
    // 4. TÉMOIN : le 19c d'avant ne voit ni la version ni le chrono
    const H = await ouvrir('20261211a', { src: cp.execSync('git show 327aa6f:js/19c-lien.js', { cwd: ROOT, encoding: 'utf8' }) });
    assert.deepStrictEqual([H.recharges.length, H.chrono.real], [0, 14400], 'le code d\'avant : pas de rechargement, chrono local'); H.E.fin();
    // 4b. [GO TOUS LES APPAREILS] sans trame du lien : 19 (etat.json) appelle maj(doc) → même rechargement, mêmes gardes
    Z.srv.doc = '20261211a'; const I = await ouvrir('20261211a'); assert.strictEqual(I.recharges.length, 0, 'même version : rien');
    assert.strictEqual(I.E.lien.maj('20261211a'), false); assert.strictEqual(I.E.lien.maj('pas-une-version'), false); assert.strictEqual(I.E.lien.maj('20261211d'), true); await dort(1500);
    assert.strictEqual(I.recharges.length, 1, 'version plus récente lue dans etat.json : rechargé'); assert.strictEqual(I.E.lien.maj('20261211d'), false, 'pas deux fois en 90 s'); I.E.fin(); Z.srv.doc = '20261211c';
    assert.ok(/_Lm\.maj\(lu\.doc\)/.test(rd('js/19-cerveau.js')), '19 passe la version de etat.json à 19c');
    // 5. côté serveur : la vue de la page porte doc et ch
    const c = rd('js/19c-lien.js'); assert.ok(/return propre\(JSON\.stringify\(\{ v: 1, doc: DOC, ch: ch, t: now\(\)/.test(c));
  } finally { await Z.fin(); }
});

// ── le monde du banc : serveur du lien réel (127.0.0.1), état du serveur mutable, relais réel, écrans = 19c réel dans une vm ──
async function monde() {
  const WC = globalThis.crypto;
  const code = fs.mkdtempSync(path.join(os.tmpdir(), 'banc-lien-'));
  const genCle = async () => { const kp = await WC.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']); const j = await WC.subtle.exportKey('jwk', kp.publicKey); const pub = { kty: 'EC', crv: 'P-256', x: j.x, y: j.y }; return { prive: kp.privateKey, pub, id: L.kid(pub) }; };
  const cleOk = await genCle(), cleAutre = await genCle();
  fs.mkdirSync(path.join(code, 'serveur'), { recursive: true });
  fs.writeFileSync(path.join(code, 'serveur', 'cerveau.json'), JSON.stringify({ cerveau: 'serveur', lien: 'oui', cles: [{ id: cleOk.id, jwk: cleOk.pub, nom: 'écran du banc' }] }));
  const { relaisOrdres } = require('./serveur/aura-serveur.js');
  const r = hasard(11), Z = { code, r, srv: etatType(r), cleOk, cleAutre, casser: 0, vus: [], faits: new Map(), F: new Map(), pagePrete: true, maintenant: null, ecrans: [], fiches: [], captures: [], ecransP: null };
  const rep = (st, j) => ({ status: st, ok: st >= 200 && st < 300, json: async () => j, text: async () => (typeof j === 'string' ? j : JSON.stringify(j)), headers: { get: () => null } });
  const pont = async (m, chemin, corps, brut) => {
    const c = chemin.replace(/^\/contents\/?/, '');
    if (m === 'GET') { if (c === 'ordres') return rep(200, [...Z.F.keys()].filter(k => k.startsWith('ordres/')).map(k => ({ type: 'file', name: k.slice(7), sha: 's', size: Z.F.get(k).length }))); return Z.F.has(c) ? rep(200, brut ? Z.F.get(c) : { sha: 's', content: Buffer.from(Z.F.get(c)).toString('base64') }) : rep(404, {}); }
    if (m === 'PUT') { Z.F.set(c, Buffer.from(corps.content, 'base64').toString('utf8')); return rep(201, {}); }
    if (m === 'DELETE') { Z.F.delete(c); return rep(200, {}); }
  };
  const now = () => Z.maintenant || Date.now();
  Z.relever = relaisOrdres({ pont, faits: Z.faits, now, sauverFaits: () => {}, journal: () => {}, signaler: async () => {},
    evaluer: async (id) => { if (!Z.pagePrete) return { attendre: true, err: 'rechargement' }; Z.vus.push(id); return { id, cmd: 'auto', ok: true, r: { auto: false } }; } });
  const journal = [];
  const lien = L.creerLien({ CODE: code, ETAT: code, PORT_LIEN: 0, ESSAI: true, pont, signaler: async () => {}, journal: (...a) => journal.push(a.join(' ')), now: () => Date.now() + (Z.decalage || 0),   // decalage : [GO ÉCRAN VIVANT] l'horloge du serveur avancée (un « veux » par 10 s)
    ordre: (id, texte) => Z.relever.traiter(id, texte, now() - Date.UTC(+id.slice(0, 4), +id.slice(4, 6) - 1, +id.slice(6, 8), +id.slice(9, 11), +id.slice(11, 13), +id.slice(13, 15))),
    vue: async () => JSON.stringify(Z.srv), snap: async () => JSON.stringify({ _type: 'aura_guardian_full', aura: { cycle: Z.srv.cycle, walletStore: Z.srv.ws } }),
    fiche: async (...a) => { Z.fiches.push(a); if (Z.ecransP) await Z.ecransP.fiche(...a); }, capture: async (...a) => { Z.captures.push(a); if (Z.ecransP) await Z.ecransP.capture(...a); } });   // [GO ÉCRAN VIVANT · 07/12/2026]
  const port = await lien.demarrer(), pub = lien._pub; Z.port = port; Z.lien = lien;
  // le « tunnel » : WebSocket du navigateur vers https://<hasard>.trycloudflare.com → ws://127.0.0.1:port/lien ; Z.casser change un octet d'une trame du serveur
  class TunnelWS {
    constructor(u) {
      assert.strictEqual(u, 'wss://banc-lien.trycloudflare.com' + lien._chemin, 'adresse du lien : ' + u);
      const w = new WebSocket('ws://127.0.0.1:' + port + lien._chemin); w.binaryType = 'arraybuffer'; this.w = w; this.readyState = 0; this.binaryType = 'arraybuffer';
      w.onopen = () => { this.readyState = 1; };
      w.onmessage = ev => { let d = ev.data; if (typeof d !== 'string' && Z.casser) { const u8 = new Uint8Array(d.slice(0)); u8[u8.length - 20] ^= 1; d = u8.buffer; Z.casser = 0; } if (this.onmessage) this.onmessage({ data: d }); };
      w.onclose = ev => { this.readyState = 3; if (this.onclose) this.onclose({ code: ev.code, reason: ev.reason }); };
      w.onerror = () => {};
    }
    send(d) { this.w.send(d); }
    close() { try { this.w.close(); } catch (e) {} this.readyState = 3; }
  }
  Z.ecran = async (cle, extra) => {   // extra : [GO ÉCRAN VIVANT] globals de la page pour 19d, puis 19d chargé après 19c
    const id = Math.random();
    const S = { cycle: 1, botAutoMode: false, currentPage: 0, walletStore: { sim: {}, paperReal: {}, real: {} }, chainLog: [], eventLog: [], agents: Array.from({ length: 12 }, (_, i) => ({ id: 'a' + i, fitness: 0, strategie() {} })) };
    Object.defineProperty(S, 'portfolio', { get() { return 42; }, set() { throw new Error('accesseur écrit'); }, configurable: true });
    const cs = { serveur: null }, autoVus = [], minuteries = [];
    const ctx = { fetch: async u => { assert.ok(/^serveur\/cerveau\.json\?l=\d+$/.test(u), 'cerveau.json de la même origine : ' + u); return { ok: true, status: 200, json: async () => ({ cerveau: 'serveur', lien_cle: Z.lienCle === undefined ? pub : Z.lienCle }) }; },
      console, TextEncoder, TextDecoder, Blob, Response, DecompressionStream, btoa, atob, crypto: WC, WebSocket: TunnelWS, Promise, JSON, Math, Date, Object, Array, String, Number, Uint8Array, isFinite,
      setTimeout, clearTimeout, setInterval: (f, ms) => { const h = setInterval(f, ms); minuteries.push(h); return h; },
      __AURA_ROLE: undefined, _stateReady: true, S, _WALLET_ACCESSOR_FIELDS: ['portfolio', 'cashAccount', 'tradingAccount', 'openPositions', 'pairStates', 'cashLog'],
      _auraCerveauSt: cs, _auraCerveau: { ecran: () => true, peindre() {} },
      _pont: { ecran: async (m, c) => { assert.strictEqual(m + ' ' + c, 'GET /contents/lien.json'); return { st: 200, j: { content: Buffer.from(JSON.stringify({ lien: 1, proto: L.PROTO, url: 'https://banc-lien.trycloudflare.com', chemin: lien._chemin, cle: pub, t: Date.now(), v: L.V })).toString('base64') } }; },
        texteB64: b => Buffer.from(b, 'base64').toString('utf8') },
      _auraOrdres: { bonjour: async corps => { const s = new Uint8Array(await WC.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, cle.prive, new TextEncoder().encode(corps))); return { cle: cle.id, sig: Buffer.from(s).toString('base64url') }; },
        suivreAuto: on => { autoVus.push(on); S.botAutoMode = on; }, bouton() {} },
      document: { hidden: false, visibilityState: 'visible', addEventListener() {}, getElementById: () => null, querySelector: () => null } };
    if (extra) Object.assign(ctx, extra);
    ctx.window = ctx; vm.createContext(ctx); vm.runInContext((extra && extra._src19c) || SRC19C, ctx); if (extra && !extra._sans19d) vm.runInContext(rd('js/19d-ecran-vivant.js'), ctx, { filename: 'js/19d-ecran-vivant.js' });   // [GO ÉCRANS COORDONNÉS] _sans19d, _src19c (témoin : le 19c d'avant)
    const E = { S, cs, autoVus, ctx, lien: ctx._auraLien, st: () => ctx._auraLienSt, chainLog0: S.chainLog, fin: () => { minuteries.forEach(clearInterval); try { ctx._auraLien.couper(); } catch (e) {} } };
    await ctx._auraLien.brancher(); Z.ecrans.push(E); return E;
  };
  Z.rejouerBonjour = async () => {   // une vraie poignée de main signée, puis son bonjour renvoyé sur une NOUVELLE connexion
    const ouvrir = () => new Promise(ok => { const w = new WebSocket('ws://127.0.0.1:' + port + lien._chemin); const m = []; w.onmessage = ev => m.push(ev.data); w.onopen = () => ok({ w, m }); });
    const a = await ouvrir(); await attendre(() => a.m.length > 0); const n = JSON.parse(a.m[0]).n;
    const kp = await WC.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), e = await WC.subtle.exportKey('jwk', kp.publicKey);
    const corps = JSON.stringify({ v: 1, lien: 1, n, e: { kty: 'EC', crv: 'P-256', x: e.x, y: e.y }, t: Date.now() });
    const sig = Buffer.from(new Uint8Array(await WC.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, cleOk.prive, new TextEncoder().encode(corps)))).toString('base64url');
    const bj = JSON.stringify({ t: 'bonjour', corps, cle: cleOk.id, sig });
    a.w.send(bj); await attendre(() => a.m.length > 1, 3000); assert.ok(typeof a.m[1] !== 'string', 'le bonjour d\'origine est accepté (trame chiffrée)'); a.w.close();
    const b = await ouvrir(); await attendre(() => b.m.length > 0); b.w.send(bj); await attendre(() => b.m.length > 1, 3000); b.w.close();
    return String(b.m[1]);
  };
  Z.fin = async () => { Z.ecrans.forEach(E => E.fin()); await lien.arreter(); fs.rmSync(code, { recursive: true, force: true }); };
  return Z;
}

T('[GO ÉCRAN VIVANT · 07/12/2026] écran vivant par le VRAI lien : demander(id, capture) → « veux » chiffré → 19d (vm) → fiche complète puis capture en morceaux → serveur → ecransPont → aura-pont ecrans/<clé>.json et -capture.json ; capture NON demandée, morceaux dans le désordre, trop longs, pas un JPEG : refusés (témoin : la même suite conforme passe) ; « veux » trop rapprochés : un par 10 s ; envoyerEcran n\'envoie que fiche / capt', async () => {
  const Z = await monde();
  try {
    const { ecransPont } = require('./serveur/aura-serveur.js'), PF = new Map(); let n = 0;
    const rep = (st, j) => ({ status: st, ok: st >= 200 && st < 300, json: async () => j, text: async () => JSON.stringify(j), headers: { get: () => null } });
    Z.ecransP = ecransPont({ now: () => Date.now(), journal: () => {}, lien: () => Z.lien, pont: async (m, c, corps) => { c = c.replace('/contents/', ''); if (m === 'GET') return PF.has(c) ? rep(200, { sha: PF.get(c).sha }) : rep(404, {}); if (m === 'PUT') { PF.set(c, { sha: 's' + (++n), j: JSON.parse(Buffer.from(corps.content, 'base64').toString('utf8')) }); return rep(201, { content: { sha: 's' + n } }); } return rep(404, {}); } });
    const b64 = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(26000, 9)]).toString('base64');
    const page = { id: 'page0', classList: { contains: c => c === 'page' || c === 'active' }, querySelector: () => null, getElementsByTagName: () => [], innerText: 'Home\nPortefeuille EV 2 307,58 $\nBTC/USDT +7,52 %', scrollTop: 0 };
    const extra = { navigator: { userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-X200)' }, innerWidth: 800, innerHeight: 1280, devicePixelRatio: 1.5, scrollX: 0, scrollY: 0,
      localStorage: { getItem: () => null }, addEventListener() {}, getComputedStyle: () => ({ display: 'block', visibility: 'visible', overflowX: 'visible', fontSize: '12px' }),
      html2canvas: async () => ({ width: 800, height: 1280, toDataURL: () => 'data:image/jpeg;base64,' + b64 }) };
    const E = await Z.ecran(Z.cleOk, extra);
    E.ctx.document.documentElement = { clientWidth: 800, scrollWidth: 800 }; E.ctx.document.body = {}; E.ctx.document.querySelector = s => (s === '.page.active' ? page : null);
    assert.ok(await attendre(() => E.st().etat === 'vivant'), 'écran branché');
    assert.strictEqual(typeof E.ctx._auraEcranVivant.veux, 'function', '19d chargé dans l\'écran');
    const cle = Z.cleOk.id, ID = '20261207-013000-abc123';
    // envoyerEcran : seuls « fiche » et « capt » partent (témoin : fiche oui)
    for (const t of ['ordre', 'snap', 'gdn', 'bonjour', undefined]) assert.strictEqual(await E.lien.envoyerEcran({ t, f: '{}' }), false, 'type ' + t);
    // demande avec capture
    const qui = Z.lien.demander(ID, true, 'tous'); assert.deepStrictEqual(qui.map(x => x.cle), [cle]);
    assert.ok(await attendre(() => Z.captures.length === 1, 8000), 'capture reçue (' + Z.captures.length + ', fiches ' + Z.fiches.length + ')');
    const [fc, fnom, ftexte, demandee] = Z.fiches[0]; assert.deepStrictEqual([fc, fnom, demandee], [cle, 'écran du banc', true]);
    const f = JSON.parse(ftexte); assert.strictEqual(f.voirId, ID); assert.ok(f.mesures && 'guardian' in f, 'fiche complète'); assert.strictEqual(f.lien.etat, 'vivant'); assert.ok(/BTC\/USDT \+7,52 %/.test(f.affiche), f.affiche);
    assert.deepStrictEqual([Z.captures[0][0], Z.captures[0][2].id, Z.captures[0][2].w, Z.captures[0][2].h, Z.captures[0][2].jpeg === b64], [cle, ID, 800, 1280, true], 'image recollée à l\'identique');
    await attendre(() => PF.has('ecrans/' + cle + '-capture.json'));
    assert.strictEqual(PF.get('ecrans/' + cle + '.json').j.fiche.voirId, ID, 'aura-pont : fiche'); assert.strictEqual(PF.get('ecrans/' + cle + '-capture.json').j.jpeg, b64, 'aura-pont : capture');
    // « veux » trop rapproché : pas renvoyé
    assert.deepStrictEqual(Z.lien.demander('20261207-013001-def456', false, 'tous'), [], 'moins de 10 s après : rien');
    assert.deepStrictEqual(Z.lien.demander('20261207-013001-def456', false, '0123456789abcdef'), [], 'autre clé : rien');
    // refus côté serveur : capture non demandée, désordre, trop long, pas un JPEG — puis la suite conforme passe (témoin)
    const refus0 = Z.lien.etat().refus, morceaux = (d, id) => { const n = Math.ceil(d.length / 11000); return Array.from({ length: n }, (_, i) => ({ t: 'capt', id, i, n, w: 10, h: 10, d: d.slice(i * 11000, (i + 1) * 11000) })); };
    const envoyer = async L => { for (const x of L) assert.strictEqual(await E.lien.envoyerEcran(x), true); await dort(150); };
    await envoyer(morceaux(b64, ID)); assert.strictEqual(Z.captures.length, 1, 'capture non demandée : refusée');
    const demande = id => { const c = Z.lien.demander(id, true, cle); assert.strictEqual(c.length, 1, 'demande ' + id); };
    Z.decalage = (Z.decalage || 0) + 10050; demande('20261207-013100-aaa111'); await attendre(() => Z.captures.length === 2, 8000);   // la capture de 19d (demandée) passe
    // 19d se tait désormais (son « veux » est remplacé) : les trames ci-dessous, fabriquées à la main, sont les seules reçues
    E.ctx._auraEcranVivant = { veux: () => {} };
    const png = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').toString('base64');
    for (const [id, L, nom] of [['20261207-013200-bbb222', (L => [L[0], L[2], L[1], L[3]])(morceaux(b64, '20261207-013200-bbb222')), 'désordre (le 1er à sa place : l\'en-tête JPEG ne suffit pas à le voir)'], ['20261207-013300-ccc333', [{ t: 'capt', id: '20261207-013300-ccc333', i: 0, n: 1, w: 1, h: 1, d: Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(8249, 9)]).toString('base64') }], 'morceau trop long (11 004 caractères, un vrai en-tête JPEG)'], ['20261207-013400-ddd444', morceaux(png, '20261207-013400-ddd444'), 'pas un JPEG'], ['20261207-013500-eee555', morceaux(b64, '20261207-013500-eee555'), 'TÉMOIN conforme']]) {
      Z.decalage += 10050; demande(id); await envoyer(L);
      if (nom === 'TÉMOIN conforme') assert.ok(await attendre(() => Z.captures.some(c => c[2].id === id), 4000), nom + ' : passe');
      else assert.ok(!Z.captures.some(c => c[2].id === id), nom + ' : refusée');
    }
    assert.ok(Z.lien.etat().refus >= refus0 + 4, 'refus comptés (' + (Z.lien.etat().refus - refus0) + ')');
    assert.ok(E.st().etat === 'vivant', 'les refus ne coupent pas le lien');
  } finally { await Z.fin(); }
});

(async () => {
  for (const [name, fn] of TESTS) {
    try { await fn(); pass++; console.log('  ✅ ' + name); }
    catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); }
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
