// banc-ordres.js — [SERVEUR PHASE 2 · 05/12/2026] VERSION 20261205b · go serveur phase 2 : ORDRES SIGNÉS de la tablette écran vers le serveur
// (js/19b-ordres.js), leurs gardes (01 toggleSim, 02 setBotMode / closePosition / openPosition, 10e _openManTrade), le chemin de 17b (_pont.ecran :
// ordres/ et ordres-faits/), le relais du lanceur (serveur/aura-serveur.js relaisOrdres) et rejeu/pont.js (chemins au protocole).
// 19, 19b, 17 et 17b tournent TELS QUELS dans la vm du monde du pont (banc-fixtures/pont-monde.js : faux GitHub, horloge simulée) ; la cryptographie
// est la VRAIE (WebCrypto de Node : ECDSA P-256 / SHA-256, celle de Chromium suit la même norme) ; la vérification côté serveur est refaite à part
// par node:crypto (format IEEE P1363) — deux implémentations d'accord.
// Règle 10 (CLAUDE.md) : la porte est d'abord montrée en train de VOIR la différence — même ordre, clé épinglée contre clé non épinglée :
// exécuté / refusé ; même geste, tablette écran contre tablette cerveau : ordre parti / geste fait sur place.
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm'), nodeCrypto = require('crypto');
const WC = globalThis.crypto;
const M = require('./banc-fixtures/pont-monde.js')();
const { monde, rd, codeStrict, PAT_OK, DEPOT, J } = M;
const ROOT = __dirname, SRC19 = rd('js/19-cerveau.js'), SRC19B = rd('js/19b-ordres.js');
let pass = 0, fail = 0;
const TESTS = [];
function T(name, fn) { TESTS.push([name, fn]); }

// ── IndexedDB en mémoire (open / objectStore get / put), événements comme le vrai : rappels APRÈS l'appel ──
function fauxIDB() {
  const bases = new Map();
  return { bases, open(nom) {
    const q = {};
    setImmediate(() => {
      let b = bases.get(nom), neuf = !b; if (!b) { b = new Map(); bases.set(nom, b); }
      q.result = { createObjectStore: n => { b.set(n, new Map()); }, close() {},
        transaction(n) { const st = b.get(n), tx = {}; tx.objectStore = () => ({ get: k => { const r = { result: st.get(k) }; setImmediate(() => tx.oncomplete && tx.oncomplete()); return r; }, put: (v, k) => { st.set(k, v); const r = { result: k }; setImmediate(() => tx.oncomplete && tx.oncomplete()); return r; } }); return tx; } };
      if (neuf && q.onupgradeneeded) q.onupgradeneeded();
      if (q.onsuccess) q.onsuccess();
    });
    return q;
  } };
}
const kidDe = j => nodeCrypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + j.x + '","y":"' + j.y + '"}').digest('hex').slice(0, 16);
async function cleNeuve() {
  const kp = await WC.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']);
  const j = await WC.subtle.exportKey('jwk', kp.publicKey), pub = { kty: 'EC', crv: 'P-256', x: j.x, y: j.y };
  return { prive: kp.privateKey, pub, id: kidDe(pub) };
}
const CONF = cles => ({ body: JSON.stringify({ cerveau: 'serveur', note: 'banc', cles: cles.map(k => ({ id: k.id, jwk: k.pub, nom: 'banc' })) }) });
// un ordre signé, comme le fait la tablette (champs réglables pour les essais)
async function ordre(k, o) {
  const corps = o.corps !== undefined ? o.corps : JSON.stringify({ v: 1, id: o.id, cmd: o.cmd, t: o.t, ttl: o.ttl === undefined ? 180 : o.ttl, args: o.args || {} });
  const sig = Buffer.from(await WC.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, (o.signeur || k).prive, Buffer.from(corps, 'utf8'))).toString('base64url');
  return JSON.stringify({ ordre: 1, corps: o.alterer ? o.alterer(corps) : corps, cle: o.cle || k.id, sig, jwk: k.pub });
}
const ID = (X, n) => M.horo(X.clock.t) + '-' + ('o' + n + 'abcde').slice(0, 6);

// Un monde du pont + 19 + 19b. role : 'serveur' | 'tablette' ; conf : cerveau.json servi ({ body, status } | null = réseau coupé).
function avec(o) {
  o = o || {};
  const X = monde(Object.assign({ sansCharger: true, ls: o.ls }, o.monde || {}));
  X.conf = o.conf; X.confLus = 0; X.confirmes = []; X.reponseConfirm = true; X.toasts = [];
  const gfetch = X.c.fetch;
  X.c.fetch = async (u, i) => {
    const s = String(u);
    if (s.indexOf('serveur/cerveau.json') === 0) { X.confLus++; const v = typeof X.conf === 'function' ? X.conf() : X.conf; if (!v) throw new TypeError('Failed to fetch'); return new Response(v.body, { status: v.status || 200 }); }
    return gfetch(u, i);
  };
  X.c.Response = Response; X.c.crypto = WC; X.c.indexedDB = o.idb || fauxIDB(); X.idb = X.c.indexedDB;
  // un corps de page et appendChild (le faux écran du monde du pont n'en a pas) : le bandeau de 19 et la ligne de 19b s'y posent
  const ajout = function (ch) { (this.enfants = this.enfants || []).push(ch); if (ch && ch.id) X.els[ch.id] = ch; return ch; };
  X.c.document.body = { firstChild: null, insertBefore: e => { if (e && e.id) X.els[e.id] = e; return e; } };
  const gid = X.c.document.getElementById; X.c.document.getElementById = id => { const e = gid(id); if (e && !e.appendChild) e.appendChild = ajout; return e; };
  X.c.confirm = m => { X.confirmes.push(String(m)); return X.reponseConfirm !== false; };
  X.c.showToast = (m, d, l) => { X.toasts.push(String(m)); };
  X.c.__moteur = { starts: 0, stops: 0, setBot: [], closes: [], opens: [], saves: 0, modeAuClose: null, modeAuOpen: null, bgAuClose: null };
  X.run("window._auraSimState = { running: false, interval: null };\n"   // [le monde du pont pose un faux n° de minuterie (7) que 19 effacerait : ici, pas de moteur]
    + ""
    + "window.startSim = function () { if (window._auraCerveau && !window._auraCerveau.peutAgir()) return; __moteur.starts++; window._auraSimState.running = true; window._auraSimState.interval = 7; var m = window.AuraChrono.getCurrentMode(); window._setModeRunning(m, true); };\n"
    + "window.stopSim = function () { __moteur.stops++; window._auraSimState.running = false; window._auraSimState.interval = null; };\n"
    + "window.AuraChrono = { state: { netStatus: 'online' }, getCurrentMode: function () { return 'paperReal'; } };\n"
    + "window._auraUpdateBtn = function () {}; function updateModeButton() { __moteur.majBouton = (__moteur.majBouton || 0) + 1; }\n"
    + "function saveState() { __moteur.saves++; return true; }\n"
    + "function setBotMode(a) { __moteur.setBot.push(a); S.botAutoMode = !!a; showToast(a ? '🤖 Mode AUTO activé' : '🎛️ Mode MANUEL activé'); }\n"
    + "function closePosition(id, bot, opts) { __moteur.closes.push([id, bot, opts]); __moteur.modeAuClose = S.tradingMode; __moteur.bgAuClose = window._bgResolve; S.openPositions = S.openPositions.filter(function (p) { return p.id !== id; }); }\n"
    + "function _openManTrade(pair, side, donne) { __moteur.opens.push([pair, side, JSON.parse(JSON.stringify(donne))]); __moteur.modeAuOpen = S.tradingMode; var p = { id: 'pman1', pair: pair, side: side, entryPrice: 100, stakeUsdt: donne.mise, auto: false }; S.openPositions = S.openPositions.concat([p]); return p; }");
  if (o.role) X.run("window.__AURA_ROLE = '" + o.role + "';");
  vm.runInContext(SRC19, X.c, { filename: 'js/19-cerveau.js' });
  vm.runInContext(SRC19B, X.c, { filename: 'js/19b-ordres.js' });
  X.O = () => X.c._auraOrdres; X.st = () => X.c._auraOrdresSt;
  return X;
}

// ══════════ côté SERVEUR : recevoir ══════════
T('témoin (règle 10) : le MÊME ordre signé — clé épinglée → exécuté (setBotMode) ; clé non épinglée → refusé, rien d\'appelé', async () => {
  const k = await cleNeuve();
  for (const epingle of [true, false]) {
    const X = avec({ role: 'serveur', conf: CONF(epingle ? [k] : []) }); X.charger();
    const id = ID(X, 1), f = await ordre(k, { id, cmd: 'auto', t: X.clock.t, args: { on: false } });
    const r = await X.O().recevoir(id, f);
    if (epingle) { assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.deepStrictEqual(J(X.c.__moteur.setBot), [false]); assert.deepStrictEqual(J(r.r), { auto: false }); assert.ok(r.dit.some(t => /MANUEL/.test(t)), 'les mots du serveur partent dans la réponse'); }
    else { assert.strictEqual(r.ok, false); assert.ok(/inconnue : tablette pas \(encore\) appairée/.test(r.err), r.err); assert.deepStrictEqual(J(X.c.__moteur.setBot), []); assert.deepStrictEqual(J(r.jwk), k.pub, 'la clé publique revient (pour l\'appairage)'); }
  }
});
T('signature : corps altéré d\'un caractère, ou signé par une autre clé qui se dit épinglée → refusé, rien d\'appelé', async () => {
  const k = await cleNeuve(), intrus = await cleNeuve();
  const X = avec({ role: 'serveur', conf: CONF([k]) }); X.charger();
  const id = ID(X, 2);
  let r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'auto', t: X.clock.t, args: { on: true }, alterer: c => c.replace('"on":true', '"on":false') }));
  assert.ok(/signature fausse/.test(r.err), r.err);
  r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'auto', t: X.clock.t, args: { on: true }, signeur: intrus }));
  assert.ok(/signature fausse/.test(r.err), r.err);
  r = await X.O().recevoir(id, JSON.stringify(Object.assign(JSON.parse(await ordre(k, { id, cmd: 'auto', t: X.clock.t, args: { on: true } })), { sig: 'A'.repeat(86) })));
  assert.ok(/signature fausse/.test(r.err), r.err);
  assert.deepStrictEqual(J(X.c.__moteur.setBot), []);
  // une entrée de cerveau.json dont l'id ne correspond pas à sa clé est ignorée
  const Y = avec({ role: 'serveur', conf: { body: JSON.stringify({ cerveau: 'serveur', cles: [{ id: k.id, jwk: intrus.pub }] }) } }); Y.charger();
  r = await Y.O().recevoir(id, await ordre(intrus, { id, cmd: 'auto', t: Y.clock.t, args: { on: true }, cle: k.id }));
  assert.ok(/inconnue/.test(r.err), r.err); assert.deepStrictEqual(J(Y.c.__moteur.setBot), []);
});
T('rejeu, date, id, liste fermée, arguments : refusés AVANT d\'agir ; jamais deux fois le même id', async () => {
  const k = await cleNeuve(), X = avec({ role: 'serveur', conf: CONF([k]) }); X.charger();
  const id = ID(X, 3), f = await ordre(k, { id, cmd: 'auto', t: X.clock.t, args: { on: false } });
  assert.strictEqual((await X.O().recevoir(id, f)).ok, true);
  const r2 = await X.O().recevoir(id, f); assert.ok(/déjà exécuté/.test(r2.err), r2.err);
  assert.deepStrictEqual(J(X.c.__moteur.setBot), [false], 'une seule fois');
  const cas = [
    [{ cmd: 'auto', t: X.clock.t - 181000, args: { on: true } }, /périmé/],
    [{ cmd: 'auto', t: X.clock.t - 400000, ttl: 3600, args: { on: true } }, /périmé/],   // la validité est bornée à 5 min, quoi que dise l'ordre
    [{ cmd: 'auto', t: X.clock.t + 301000, args: { on: true } }, /futur/],
    [{ cmd: 'eval', t: X.clock.t, args: {} }, /commande inconnue \(liste fermée : auto, play, fermer, ouvrir, appairer, regler, transferer, injecter, reveil, reel\)/],   // [GO RÉVEIL · 12/12/2026] + « reveil » (AURA réveille Claude : aucun geste d'argent)
    [{ cmd: 'transferer', t: X.clock.t, args: { mode: 'paperReal', sens: 'cash2bank', montant: 10 } }, /sens cash2trade ou trade2cash/],
    [{ cmd: 'transferer', t: X.clock.t, args: { mode: 'paperReal', sens: 'cash2trade', montant: -10 } }, /montant/],
    [{ cmd: 'transferer', t: X.clock.t, args: { mode: 'paperReal', sens: 'cash2trade', montant: 2e7 } }, /montant/],
    [{ cmd: 'transferer', t: X.clock.t, args: { mode: 'paperReal', sens: 'trade2cash', montant: 10 } }, /levier vu par la tablette/],
    [{ cmd: 'transferer', t: X.clock.t, args: { mode: 'paperReal', sens: 'trade2cash', montant: 10, lev: 1, db: 100 } }, /somme rendue\) attendu/],   // sans la somme rendue vue : rien   // vers la caisse : sans le levier confirmé, rien
    [{ cmd: 'injecter', t: X.clock.t, args: { mode: 'paperReal', devise: 'XBT', montant: 10 } }, /devise hors liste/],
    [{ cmd: 'injecter', t: X.clock.t, args: { mode: 'tout', devise: 'EUR', montant: 10 } }, /mode attendu/],
    [{ cmd: 'auto', t: X.clock.t, args: { on: 'oui' } }, /on \(vrai \/ faux\)/],
    [{ cmd: 'play', t: X.clock.t, args: { mode: 'tout', on: true } }, /mode/],
    [{ cmd: 'fermer', t: X.clock.t, args: { mode: 'sim', id: '../x' } }, /id de position/],
    [{ cmd: 'ouvrir', t: X.clock.t, args: { mode: 'sim', paire: 'BTC/USDT', sens: 'long', mise: -5, levier: 1 } }, /mise/],
    [{ cmd: 'ouvrir', t: X.clock.t, args: { mode: 'sim', paire: 'BTC/USDT', sens: 'long', mise: 50, levier: 1.5 } }, /levier/],
    [{ cmd: 'ouvrir', t: X.clock.t, args: { mode: 'sim', paire: 'BTC/USDT', sens: 'haut', mise: 50, levier: 1 } }, /sens/],
    [{ cmd: 'ouvrir', t: X.clock.t, args: { mode: 'sim', paire: '<img>', sens: 'long', mise: 50, levier: 1 } }, /paire hors forme/]
  ];
  for (let i = 0; i < cas.length; i++) {
    const j = ID(X, 10 + i), r = await X.O().recevoir(j, await ordre(k, Object.assign({ id: j }, cas[i][0])));
    assert.strictEqual(r.ok, false, JSON.stringify(cas[i][0])); assert.ok(cas[i][1].test(r.err), r.err);
  }
  const j2 = ID(X, 30); let r = await X.O().recevoir(j2, await ordre(k, { id: ID(X, 31), cmd: 'auto', t: X.clock.t, args: { on: true } }));
  assert.ok(/id signé différent du nom du fichier/.test(r.err), r.err);
  r = await X.O().recevoir('../../etat', 'x'); assert.ok(/nom d'ordre hors forme/.test(r.err));
  r = await X.O().recevoir(ID(X, 32), 'x'.repeat(5000)); assert.ok(/trop long/.test(r.err));
  r = await X.O().recevoir(ID(X, 33), '{"ordre":1}'); assert.ok(/hors forme/.test(r.err));
  assert.deepStrictEqual(J(X.c.__moteur.setBot), [false], 'rien d\'autre exécuté'); assert.deepStrictEqual(J(X.c.__moteur.closes), []); assert.deepStrictEqual(J(X.c.__moteur.opens), []);
});
T('page pas prête ou clés illisibles : « attendre » SANS marquer l\'ordre ; une fois prête, il passe', async () => {
  const k = await cleNeuve(), X = avec({ role: 'serveur', conf: null }); X.charger();
  const id = ID(X, 4), f = await ordre(k, { id, cmd: 'auto', t: X.clock.t, args: { on: false } });
  let r = await X.O().recevoir(id, f); assert.strictEqual(r.attendre, true, JSON.stringify(r));
  X.conf = CONF([k]); X.c._stateReady = false;
  r = await X.O().recevoir(id, f); assert.strictEqual(r.attendre, true, JSON.stringify(r));
  X.c._stateReady = true;
  r = await X.O().recevoir(id, f); assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.deepStrictEqual(J(X.c.__moteur.setBot), [false]);
});
T('play : un mode qui n\'est pas celui affiché par le serveur démarre le moteur SANS mettre le mode affiché en play ; ⏸ du dernier mode arrête le battement', async () => {
  const k = await cleNeuve(), X = avec({ role: 'serveur', conf: CONF([k]) }); X.charger();
  X.run("S.walletStore.sim.running = false; S.walletStore.paperReal.running = false; S.walletStore.real.running = false; S.walletStore.sim.tradingAccount = 50; window._auraSimState.running = false; window._auraSimState.interval = null;");
  let id = ID(X, 5), r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'play', t: X.clock.t, args: { mode: 'sim', on: true } }));
  assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.deepStrictEqual(J(r.r), { mode: 'sim', play: true, moteur: true });
  assert.strictEqual(X.run('S.walletStore.sim.running'), true); assert.strictEqual(X.run('S.walletStore.paperReal.running'), false, 'le mode affiché (EV) reste en pause');
  assert.strictEqual(X.c.__moteur.starts, 1); assert.ok(X.c.__moteur.saves >= 1, 'état sauvé');
  id = ID(X, 6); r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'play', t: X.clock.t, args: { mode: 'sim', on: false } }));
  assert.deepStrictEqual(J(r.r), { mode: 'sim', play: false, moteur: false }); assert.strictEqual(X.c.__moteur.stops, 1);
  // compte trading vide : refusé, rien ne bouge
  X.run('S.walletStore.real.tradingAccount = 0;');
  id = ID(X, 7); r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'play', t: X.clock.t, args: { mode: 'real', on: true } }));
  assert.ok(/compte trading RE vide/.test(r.err), r.err); assert.strictEqual(X.run('S.walletStore.real.running'), false); assert.strictEqual(X.c.__moteur.starts, 1);
  // un autre mode bat déjà : le mode rejoint le battement, pas de 2e démarrage
  X.run("S.walletStore.paperReal.running = true; window._auraSimState.running = true; window._auraSimState.interval = 7;");
  id = ID(X, 8); r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'play', t: X.clock.t, args: { mode: 'sim', on: true } }));
  assert.deepStrictEqual(J(r.r), { mode: 'sim', play: true, moteur: true }); assert.strictEqual(X.c.__moteur.starts, 1);
  id = ID(X, 9); r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'play', t: X.clock.t, args: { mode: 'sim', on: false } }));
  assert.deepStrictEqual(J(r.r), { mode: 'sim', play: false, moteur: true }, 'EV bat encore : le battement continue'); assert.strictEqual(X.c.__moteur.stops, 1);
});
T('fermer / ouvrir : la fonction du geste, dans le portefeuille du mode visé (bascule de contexte), l\'écran du serveur rendu à son mode', async () => {
  const k = await cleNeuve(), X = avec({ role: 'serveur', conf: CONF([k]) }); X.charger();
  X.run("S.tradingMode = 'paperReal'; S.walletStore.sim.openPositions = [{ id: 'pab12', pair: 'ETH/USDT', side: 'short', auto: true }];");
  let id = ID(X, 40), r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'fermer', t: X.clock.t, args: { mode: 'sim', id: 'pab12', bot: false } }));
  assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.deepStrictEqual(J(r.r), { ferme: true, paire: 'ETH/USDT', sens: 'short' });
  assert.deepStrictEqual(J(X.c.__moteur.closes), [['pab12', false, { main: true }]], 'le ✕ de Rams, tel quel');
  assert.strictEqual(X.c.__moteur.modeAuClose, 'sim'); assert.strictEqual(X.c.__moteur.bgAuClose, true);
  assert.strictEqual(X.run('S.tradingMode'), 'paperReal', 'écran du serveur rendu'); assert.strictEqual(X.c._bgResolve, undefined);
  id = ID(X, 41); r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'fermer', t: X.clock.t, args: { mode: 'sim', id: 'pab12', bot: false } }));
  assert.ok(/introuvable en AA/.test(r.err), r.err); assert.strictEqual(X.c.__moteur.closes.length, 1);
  const args = { mode: 'real', paire: 'BTC/USDT', sens: 'long', mise: 75, levier: 2, tpPct: 1.5, slPct: 0.8, perteMaxPct: 2, dureeMin: 90 };
  id = ID(X, 42); r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'ouvrir', t: X.clock.t, args }));
  assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.strictEqual(r.r.paire, 'BTC/USDT'); assert.strictEqual(r.r.mise, 75);
  assert.deepStrictEqual(J(X.c.__moteur.opens), [['BTC/USDT', 'long', args]], 'la fiche MAN (10e) avec les valeurs de la tablette');
  assert.strictEqual(X.c.__moteur.modeAuOpen, 'real'); assert.strictEqual(X.run('S.tradingMode'), 'paperReal');
  assert.strictEqual(typeof X.c.showToast, 'function'); X.c.showToast('x'); assert.strictEqual(X.toasts[X.toasts.length - 1], 'x', 'showToast rendu après l\'ordre');
});
T('rôle « tablette » : recevoir refuse tout (seul le serveur exécute)', async () => {
  const k = await cleNeuve(), X = avec({ conf: CONF([k]) }); X.charger();
  const id = ID(X, 50), r = await X.O().recevoir(id, await ordre(k, { id, cmd: 'auto', t: X.clock.t, args: { on: false } }));
  assert.ok(/pas le serveur/.test(r.err)); assert.deepStrictEqual(J(X.c.__moteur.setBot), []);
});

// [GO TÉLÉCOMMANDE · 06/12/2026] les réglages de la liste fermée, côté serveur : la fonction elle-même, dans le mode visé, valeur relue ; hors liste → refusé
const REGL_FN = "S.paperRealTimeframe = '1j'; S.realTimeframe = '5m'; S.profitSplitCaissePct = 100; S.paperRealActivePairs = { 'BTC/USDT': true }; PAIRS['BTC/USDT'] = PAIRS['BTC/USDT'] || {}; PAIRS['ETH/USDT'] = PAIRS['ETH/USDT'] || {};\n"
  + "__moteur.regl = [];\n"
  + "function setPaperRealTimeframe(tf) { __moteur.regl.push(['setPaperRealTimeframe', tf, S.tradingMode]); S.paperRealTimeframe = tf; } window.setPaperRealTimeframe = setPaperRealTimeframe;\n"
  + "function setRealTimeframe(tf) { __moteur.regl.push(['setRealTimeframe', tf]); S.realTimeframe = tf; } window.setRealTimeframe = setRealTimeframe;\n"
  + "function togglePaperRealPair(p) { __moteur.regl.push(['togglePaperRealPair', p]); S.paperRealActivePairs[p] = !S.paperRealActivePairs[p]; } window.togglePaperRealPair = togglePaperRealPair;\n"
  + "function changeProfitSplit(d) { __moteur.regl.push(['changeProfitSplit', d]); S.profitSplitCaissePct = Math.min(100, Math.max(0, S.profitSplitCaissePct + d)); } window.changeProfitSplit = changeProfitSplit;\n"
  + "function changeLeverage(d) { __moteur.regl.push(['changeLeverage', d, S.tradingMode]); } window.changeLeverage = changeLeverage;\n"
  + "function archiveAndResetAll() { __moteur.regl.push(['RESET']); } window.archiveAndResetAll = archiveAndResetAll;\n"
  + "window._auraOrdres.gardes();";
T('[GO TÉLÉCOMMANDE] regler (serveur) : la fonction de la liste dans le mode visé, valeur relue, sauvée ; hors liste / arguments hors liste / paire inconnue → refusé, rien d\'appelé ; témoin : clé non épinglée → rien', async () => {
  const k = await cleNeuve(), X = avec({ role: 'serveur', conf: CONF([k]) }); X.charger(); X.run(REGL_FN);
  let n = 100; const go = async (args) => { const id = ID(X, n++); return X.O().recevoir(id, await ordre(k, { id, cmd: 'regler', t: X.clock.t, args })); };
  let r = await go({ mode: 'paperReal', fn: 'setPaperRealTimeframe', a: ['15m'] });
  assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.strictEqual(X.run('S.paperRealTimeframe'), '15m'); assert.deepStrictEqual(J(r.r), { mode: 'paperReal', fn: 'setPaperRealTimeframe', a: ['15m'], lu: '15m' });
  assert.ok(X.c.__moteur.saves > 0, 'sauvé');
  r = await go({ mode: 'real', fn: 'changeLeverage', a: [1] }); assert.strictEqual(r.ok, true); assert.deepStrictEqual(J(X.c.__moteur.regl).pop(), ['changeLeverage', 1, 'real'], 'dans le portefeuille du mode visé');
  assert.strictEqual(X.run('S.tradingMode'), 'paperReal', 'l\'écran du serveur rendu à son mode');
  r = await go({ mode: 'paperReal', fn: 'togglePaperRealPair', a: ['ETH/USDT'] }); assert.strictEqual(r.ok, true); assert.strictEqual(r.r.lu, true);
  r = await go({ mode: 'paperReal', fn: 'changeProfitSplit', a: [-5] }); assert.strictEqual(r.r.lu, 95);
  const avant = J(X.c.__moteur.regl).length;
  for (const [args, re] of [[{ mode: 'paperReal', fn: 'archiveAndResetAll', a: [] }, /hors liste/], [{ mode: 'paperReal', fn: 'setPaperRealTimeframe', a: ['2j'] }, /arguments hors liste/],
    [{ mode: 'paperReal', fn: 'changeProfitSplit', a: [50] }, /arguments hors liste/], [{ mode: 'paperReal', fn: 'togglePaperRealPair', a: ['XXX/USDT'] }, /inconnue du serveur/],
    [{ mode: 'xx', fn: 'setRealTimeframe', a: ['1h'] }, /mode attendu/], [{ mode: 'paperReal', fn: 'constructor', a: [] }, /hors liste/], [{ mode: 'paperReal', fn: 'setPaperRealTimeframe', a: '1j' }, /arguments hors liste/]]) {
    const q = await go(args); assert.strictEqual(q.ok, false, JSON.stringify(args)); assert.ok(re.test(q.err), q.err);
  }
  assert.strictEqual(J(X.c.__moteur.regl).length, avant, 'rien d\'appelé');
  const Y = avec({ role: 'serveur', conf: CONF([]) }); Y.charger(); Y.run(REGL_FN);
  const id = ID(Y, 1), q = await Y.O().recevoir(id, await ordre(k, { id, cmd: 'regler', t: Y.clock.t, args: { mode: 'paperReal', fn: 'setPaperRealTimeframe', a: ['15m'] } }));
  assert.strictEqual(q.ok, false); assert.strictEqual(Y.run('S.paperRealTimeframe'), '1j', 'témoin : clé non épinglée, rien');
});

// [GO TÉLÉCOMMANDE · 06/12/2026] l'ARGENT par ordre (étape 3) : 02 confirmTransfer / confirmFiatInject sont ici des doublures qui se tiennent comme 02
// (une ligne de caisse transfer_out / transfer_in quand c'est fait, rien sinon ; levier revérifié) — les VRAIES sont éprouvées par banc-levier (L-ORDRE)
const ARGENT_FN = "__moteur.tr = []; __moteur.inj = []; __moteur.fermes = 0;\n"
  + "function confirmTransfer(sens, montant, ordre) { __moteur.tr.push([sens, montant, ordre && JSON.parse(JSON.stringify(ordre)), S.tradingMode, window._bgResolve]);\n"
  + "  if (!S.cashLog) S.cashLog = [];\n"
  + "  if (sens === 'cash2trade' && montant === 13) { S.cashAccount -= 12; S.tradingAccount += 12; S.cashLog.unshift({ amount: -12, source: 'transfer_out' }); return; }\n"   // un autre montant que celui de l'ordre
  + "  if (sens === 'cash2trade') { if (montant > S.cashAccount) { showToast('⚠ Fonds insuffisants en caisse'); return; } S.cashAccount -= montant; S.tradingAccount += montant; S.cashLog.unshift({ amount: -montant, source: 'transfer_out' }); return; }\n"
  + "  if (!ordre || Number(ordre.lev) !== (Number(S.leverage) || 0) || Math.abs((Number(ordre.db) || 0) - (Number(S.leverageBorrowed) || 0)) >= 0.01) { showToast('⚠ Transfert non fait : le levier du serveur a changé depuis ta confirmation'); return; }\n"
  + "  if (montant > S.tradingAccount) { showToast('⚠ Fonds insuffisants en trading'); return; }\n"
  + "  S.tradingAccount -= montant; S.cashAccount += montant; S.leverage = 0; S.cashLog.unshift({ amount: montant, source: 'transfer_in' }); }\n"
  + "function confirmFiatInject(devise, montant, ordre) { __moteur.inj.push([devise, montant, S.tradingMode]);\n"
  + "  if (devise === 'CHF') { showToast('⚠ Taux CHF indisponible'); return { ok: false, reason: 'no_rate' }; }\n"
  + "  S.cashAccount = (S.cashAccount || 0) + montant * 1.1 * 0.998; return { ok: true }; }\n"
  + "window.closeTransfer = function () { __moteur.fermes++; }; window.closeFiatInjectModal = function () { __moteur.fermes++; }; window.renderAll = function () {};\n"
  + "window.previewFiatToUSDT = function (d, m) { return { ok: true, netUSDT: m * 1.1 * 0.998 }; };";
T('[GO TÉLÉCOMMANDE] transferer / injecter (serveur) : la fonction de 02 dans le portefeuille du mode visé, soldes rendus, sauvé ; refus de 02 (fonds, levier changé, taux) → « non fait », ses mots dans la réponse ; témoin : clé non épinglée → rien', async () => {
  const k = await cleNeuve(), X = avec({ role: 'serveur', conf: CONF([k]) }); X.charger(); X.run(ARGENT_FN);
  X.run("S.tradingMode = 'paperReal'; var w = S.walletStore.sim; w.cashAccount = 80; w.tradingAccount = 20; w.leverage = 1; w.leverageBorrowed = 100; w.cashLog = [];");
  const ev0 = X.run('JSON.stringify([S.walletStore.paperReal.cashAccount, S.walletStore.paperReal.tradingAccount])');
  let n = 200; const go = async (cmd, args) => { const id = ID(X, n++); return X.O().recevoir(id, await ordre(k, { id, cmd, t: X.clock.t, args })); };
  let r = await go('transferer', { mode: 'sim', sens: 'cash2trade', montant: 30 });
  assert.strictEqual(r.ok, true, JSON.stringify(r));
  assert.deepStrictEqual(J(r.r), { mode: 'sim', sens: 'cash2trade', montant: 30, caisse: 50, trading: 50, levier: 1, dette: 100 });
  assert.deepStrictEqual(J(X.c.__moteur.tr[0]), ['cash2trade', 30, {}, 'sim', true], 'le geste de 02, dans le mode visé, par ordre (sans redemander)');
  assert.strictEqual(X.run('S.tradingMode'), 'paperReal', 'l\'écran du serveur rendu à son mode'); assert.strictEqual(X.run('JSON.stringify([S.walletStore.paperReal.cashAccount, S.walletStore.paperReal.tradingAccount])'), ev0, 'EV pas touché');
  assert.ok(X.c.__moteur.saves > 0, 'sauvé');
  r = await go('transferer', { mode: 'sim', sens: 'trade2cash', montant: 10, lev: 1, db: 100, rend: 100 });
  assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.strictEqual(r.r.caisse, 60); assert.strictEqual(r.r.levier, 0);
  assert.deepStrictEqual(J(X.c.__moteur.tr[1][2]), { lev: 1, db: 100, rend: 100 }, 'le levier vu par la tablette part à 02');
  X.run("S.walletStore.sim.leverage = 2;");
  const refus = [[{ mode: 'sim', sens: 'trade2cash', montant: 10, lev: 0, db: 100, rend: 0 }, /levier du serveur a changé/], [{ mode: 'sim', sens: 'cash2trade', montant: 500 }, /Fonds insuffisants en caisse/]];
  for (const [args, re] of refus) {
    const c0 = X.run('S.walletStore.sim.cashAccount'), q = await go('transferer', args);
    assert.strictEqual(q.ok, false, JSON.stringify(args)); assert.ok(/transfert non fait par le serveur/.test(q.err), q.err); assert.ok(q.dit.some(t => re.test(t)), q.dit.join(' | '));
    assert.strictEqual(X.run('S.walletStore.sim.cashAccount'), c0, 'rien n\'a bougé');
  }
  const q13 = await go('transferer', { mode: 'sim', sens: 'cash2trade', montant: 13 });
  assert.strictEqual(q13.ok, false, 'une ligne de caisse d\'un AUTRE montant que l\'ordre : pas « fait »'); assert.ok(/transfert non fait par le serveur/.test(q13.err), q13.err);
  X.run("S.walletStore.sim.cashAccount += 12; S.walletStore.sim.tradingAccount -= 12;");   // (la doublure a bougé 12 $ : remis, la suite compte juste)
  r = await go('injecter', { mode: 'sim', devise: 'EUR', montant: 100 });
  assert.strictEqual(r.ok, true, JSON.stringify(r)); assert.strictEqual(r.r.net, 109.78); assert.ok(Math.abs(r.r.caisse - 169.78) < 1e-9, r.r.caisse); assert.deepStrictEqual(J(X.c.__moteur.inj[0]), ['EUR', 100, 'sim']);
  r = await go('injecter', { mode: 'sim', devise: 'CHF', montant: 100 });
  assert.strictEqual(r.ok, false); assert.ok(/injection non faite par le serveur \(no_rate\)/.test(r.err), r.err); assert.ok(r.dit.some(t => /Taux CHF/.test(t)));
  assert.ok(Math.abs(X.run('S.walletStore.sim.cashAccount') - 169.78) < 1e-9, 'refusé : la caisse n\'a pas bougé');
  const Y = avec({ role: 'serveur', conf: CONF([]) }); Y.charger(); Y.run(ARGENT_FN); Y.run("S.walletStore.sim.cashAccount = 80;");
  const id = ID(Y, 1), q = await Y.O().recevoir(id, await ordre(k, { id, cmd: 'transferer', t: Y.clock.t, args: { mode: 'sim', sens: 'cash2trade', montant: 30 } }));
  assert.strictEqual(q.ok, false); assert.deepStrictEqual(J(Y.c.__moteur.tr), [], 'témoin : clé non épinglée, 02 jamais appelée'); assert.strictEqual(Y.run('S.walletStore.sim.cashAccount'), 80);
});

// ══════════ côté TABLETTE ÉCRAN : la clé, la signature, l'envoi par le pont, la réponse ══════════
async function tabletteEcran(k) {   // tablette écran avec PAT (17b chargé), clé créée par 19b
  const ep = { L: [] };   // les clés épinglées, réglées par l'essai (X.epinglees = …) ; lues par le faux cerveau.json
  const X = avec({ conf: () => CONF(ep.L), ls: { aura_pont_pat: PAT_OK } });
  Object.defineProperty(X, 'epinglees', { get: () => ep.L, set: v => { ep.L = v; } });
  X.charger();
  X.gh.poser('etat.json', JSON.stringify({ t: X.clock.t, doc: '20261205b', cerveau: { role: 'serveur' }, auto: true, modes: { paperReal: { play: true, portefeuille: 2307.58, nPos: 0 }, sim: { play: false, portefeuille: 114.28, nPos: 0 }, real: { play: true, portefeuille: 1145.42, nPos: 0 } } }));
  await X.avancer(3000);
  assert.strictEqual(X.c._auraCerveau.ecran(), true, 'tablette écran');
  return X;
}
// Attendre une condition : l'horloge simulée avance par pas de 200 ms ET le vrai temps de 3 ms (WebCrypto répond hors de l'horloge simulée).
async function attendreQue(X, pred, max) { for (let i = 0; i < (max || 600) && !pred(); i++) { await X.avancer(200); await new Promise(r => setTimeout(r, 3)); } assert.ok(pred(), 'attendu non atteint'); }
const cleDe = X => { const b = X.idb.bases.get('aura_ordres'); return b && b.get('cles') ? b.get('cles').get('tablette') : undefined; };
const libre = X => () => X.c._auraOrdresSt.enCours === null;
// le PROCHAIN ordre déposé par la tablette (après ceux déjà vus) : son id
const attendreOrdre = async X => { X._vus = X._vus || 0; const est = r => r.m === 'PUT' && /contents\/ordres\/\d{8}-\d{6}-[a-z0-9]{6}\.json$/.test(r.url), n = () => X.gh.journal.filter(est).length;
  await attendreQue(X, () => n() > X._vus); const r = X.gh.journal.filter(est)[X._vus]; X._vus++; return /ordres\/(.+)\.json$/.exec(r.url)[1]; };
T('appairage : « Appairer » crée la clé NON extractible, montre le code, envoie un ordre signé avec la clé publique ; la réponse refusée RESTE (elle porte la clé à épingler)', async () => {
  const X = await tabletteEcran();
  X.c._auraOrdres.appairer();
  const id = await attendreOrdre(X), cle = cleDe(X), f = JSON.parse(X.gh.texte('ordres/' + id + '.json'));
  assert.ok(cle && cle.prive && cle.prive.extractable === false, 'clé privée non extractible');
  await assert.rejects(WC.subtle.exportKey('jwk', cle.prive), 'la clé privée ne sort pas');
  assert.ok(X.confirmes.some(m => m.includes(cle.id.toUpperCase().replace(/(.{4})(?=.)/g, '$1-'))), 'le code est montré à Rams');
  assert.strictEqual(f.cle, cle.id); assert.strictEqual(kidDe(f.jwk), cle.id, 'code = empreinte de la clé publique');
  assert.ok(nodeCrypto.verify('sha256', Buffer.from(f.corps), { key: nodeCrypto.createPublicKey({ key: f.jwk, format: 'jwk' }), dsaEncoding: 'ieee-p1363' }, Buffer.from(f.sig, 'base64url')), 'signature vérifiée par node:crypto');
  assert.strictEqual(JSON.parse(f.corps).cmd, 'appairer');
  const Y = avec({ role: 'serveur', conf: CONF([]) }); Y.charger(); Y.clock.t = X.clock.t;
  const rep = await Y.O().recevoir(id, X.gh.texte('ordres/' + id + '.json'));
  assert.ok(/inconnue/.test(rep.err)); X.gh.poser('ordres-faits/' + id + '.json', JSON.stringify(rep)); X.gh.retirer('ordres/' + id + '.json');
  await attendreQue(X, libre(X)); await X.avancer(6000);
  assert.ok(X.gh.existe('ordres-faits/' + id + '.json'), 'réponse d\'appairage refusé gardée');
  assert.ok(X.toasts.some(t => /⛔ serveur : clé .* inconnue/.test(t)), X.toasts.join(' | '));
});
T('témoin (règle 10) : AUTO / MANU — tablette écran → ordre signé, la copie ne change qu\'à la réponse ; tablette cerveau → fait sur place', async () => {
  const X = await tabletteEcran();
  X.c._auraOrdres.appairer();
  const id0 = await attendreOrdre(X), cle = cleDe(X); X.epinglees = [cle]; X.gh.retirer('ordres/' + id0 + '.json');
  X.gh.poser('ordres-faits/' + id0 + '.json', JSON.stringify({ id: id0, cmd: 'appairer', ok: false, err: 'clé inconnue' })); await attendreQue(X, libre(X));   // l'appairage a sa réponse : plus rien en route
  X.run('S.botAutoMode = true;');
  const s02 = rd('js/02-state-init.js'), i = s02.indexOf('function setBotMode(isAuto) {'), j = s02.indexOf('\n}\n', i);
  X.run('var __sbm = 0; function playTone() {} function rndHash() { return "h"; } function nowStr() { return "00:00"; } function renderActionsGrid() {} function updateIntelBanner() {}\n' + s02.slice(i, j + 2).replace('function setBotMode(', 'function setBotModeVrai('));
  X.run('setBotMode = setBotModeVrai;');   // la copie appliquera la réponse par la VRAIE fonction (garde laissée ouverte le temps de l'appliquer)
  X.toasts.length = 0; X.run('setBotModeVrai(false)');
  assert.strictEqual(X.run('S.botAutoMode'), true, 'la copie n\'a pas bougé');
  const id = await attendreOrdre(X), f = JSON.parse(X.gh.texte('ordres/' + id + '.json')), c = JSON.parse(f.corps);
  assert.deepStrictEqual([c.cmd, c.args], ['auto', { on: false }]); assert.ok(X.confirmes.some(m => /passer en MANU/.test(m)), 'confirmation');
  // le serveur : la VRAIE vérification de 19b (rôle serveur), puis sa réponse déposée
  const Y = avec({ role: 'serveur', conf: CONF([cle]) }); Y.charger(); Y.clock.t = X.clock.t;
  const rep = await Y.O().recevoir(id, X.gh.texte('ordres/' + id + '.json'));
  assert.strictEqual(rep.ok, true, JSON.stringify(rep)); assert.deepStrictEqual(J(Y.c.__moteur.setBot), [false]);
  X.gh.poser('ordres-faits/' + id + '.json', JSON.stringify(rep)); X.gh.retirer('ordres/' + id + '.json');
  await attendreQue(X, () => X.run('S.botAutoMode') === false);
  assert.ok(X.toasts.some(t => /✅ serveur · MANU/.test(t)), X.toasts.join(' | '));
  assert.ok(X.run('S.chainLog').some(c => /Mode MANUEL activé/.test(c.desc)), 'la copie a joué le vrai setBotMode (journal)');
  await X.avancer(15000); assert.strictEqual(X.gh.journal.filter(r => r.m === 'PUT' && /contents\/ordres\//.test(r.url)).length, 2, 'appliquer la réponse ne renvoie AUCUN ordre');
  await attendreQue(X, () => !X.gh.existe('ordres-faits/' + id + '.json'));   // réponse retirée (ménage)
  // témoin : tablette CERVEAU (avis « tablette ») → le même geste agit sur place, aucun ordre
  const Z = avec({ conf: { body: JSON.stringify({ cerveau: 'tablette', cles: [] }) }, ls: { aura_pont_pat: PAT_OK } }); Z.charger(); await Z.avancer(3000);
  assert.strictEqual(Z.c._auraCerveau.ecran(), false);
  Z.run('S.botAutoMode = true; function playTone() {} function rndHash() { return "h"; } function nowStr() { return "00:00"; } function renderActionsGrid() {} function updateIntelBanner() {}\n' + s02.slice(i, j + 2).replace('function setBotMode(', 'function setBotModeVrai('));
  Z.run('setBotModeVrai(false)'); assert.strictEqual(Z.run('S.botAutoMode'), false, 'fait sur place');
  await Z.avancer(5000); assert.strictEqual(Z.gh.journal.filter(r => /contents\/ordres\//.test(r.url)).length, 0, 'aucun ordre');
});
T('écran : clé absente ou pas encore épinglée → rien ne part (le code est dit) ; ✕ et fiche MAN → ordres « fermer » / « ouvrir » du mode affiché ; autres gestes d\'argent refusés', async () => {
  const X = await tabletteEcran();
  X.c._auraOrdres.auto(false); await attendreQue(X, () => X.toasts.some(t => /pas appairée/.test(t))); assert.strictEqual(X.gh.journal.filter(r => /contents\/ordres\//.test(r.url)).length, 0);
  X.c._auraOrdres.appairer(); const id0 = await attendreOrdre(X); X.gh.retirer('ordres/' + id0 + '.json'); await X.avancer(250000); await attendreQue(X, libre(X));
  X.toasts.length = 0; X.c._auraOrdres.auto(false); await attendreQue(X, () => X.toasts.some(t => /pas encore épinglée : dis à Claude « oui [0-9A-F-]{19} »/.test(t)));
  assert.strictEqual(X.gh.journal.filter(r => r.m === 'PUT' && /contents\/ordres\//.test(r.url)).length, 1, 'seul l\'ordre d\'appairage est parti');
  await attendreQue(X, libre(X)); X.epinglees = [cleDe(X)];
  X.run("S.tradingMode = 'paperReal'; S.walletStore.paperReal.openPositions = [{ id: 'pq77', pair: 'SOL/USDT', side: 'long', auto: false }];");
  assert.strictEqual(X.c._auraOrdres.fermer('pq77', false), true);
  let id = await attendreOrdre(X), c = JSON.parse(JSON.parse(X.gh.texte('ordres/' + id + '.json')).corps);
  assert.deepStrictEqual([c.cmd, c.args], ['fermer', { mode: 'paperReal', id: 'pq77', bot: false }]);
  assert.ok(X.confirmes.some(m => /fermer SOL\/USDT LONG en EV/.test(m)));
  X.toasts.length = 0; X.c._auraOrdres.fermer('pq77', false); await X.avancer(100);
  assert.ok(X.toasts.some(t => /déjà en route/.test(t)), 'un ordre à la fois');
  X.gh.poser('ordres-faits/' + id + '.json', JSON.stringify({ id, cmd: 'fermer', ok: false, err: 'position introuvable en EV (déjà fermée ?)' }));
  await attendreQue(X, () => X.toasts.some(t => /⛔ serveur : position introuvable/.test(t))); await attendreQue(X, libre(X));
  X.c._auraOrdres.ouvrir({ paire: 'ETH/USDT', sens: 'short', mise: 40, levier: 3, tpPct: 1.2, slPct: null, perteMaxPct: 2, dureeMin: 60 });
  id = await attendreOrdre(X); c = JSON.parse(JSON.parse(X.gh.texte('ordres/' + id + '.json')).corps);
  assert.deepStrictEqual(c.args, { mode: 'paperReal', paire: 'ETH/USDT', sens: 'short', mise: 40, levier: 3, tpPct: 1.2, slPct: null, perteMaxPct: 2, dureeMin: 60 });
  X.gh.retirer('ordres/' + id + '.json'); await X.avancer(250000);
  await attendreQue(X, () => X.toasts.some(t => /pas de réponse du serveur/.test(t))); await attendreQue(X, libre(X));   // sans réponse : dit, et l'ordre a expiré
  // ▶ / ⏸ : l'état DU SERVEUR décide du sens, et le bouton le MONTRE (correctif du 05/12 22:24 : sur l'écran, le bouton montrait le moteur local → ▶ toujours)
  X.run("window._auraUpdateBtn = function (r) { var b = document.getElementById('simToggleBtn'); if (b) b.textContent = r ? '⏸' : '▶'; };");
  X.els.simToggleBtn = { id: 'simToggleBtn', textContent: '▶', style: {} };   // le moteur local est arrêté : 01 y met ▶
  await attendreQue(X, () => X.els.simToggleBtn.textContent === '⏸');   // EV tourne sur le SERVEUR (etat.json) : le bouton le dit
  X.c._auraOrdres.play(); id = await attendreOrdre(X); c = JSON.parse(JSON.parse(X.gh.texte('ordres/' + id + '.json')).corps);
  assert.deepStrictEqual(c.args, { mode: 'paperReal', on: false }, 'EV est en play sur le serveur → pause');
  assert.ok(X.confirmes.some(m => /mettre EV en PAUSE ⏸ \(il tourne sur le serveur\)/.test(m)), 'la confirmation dit l\'état du serveur');
  X.gh.poser('ordres-faits/' + id + '.json', JSON.stringify({ id, cmd: 'play', ok: true, r: { mode: 'paperReal', play: false, moteur: true }, t: X.clock.t }));
  await attendreQue(X, () => X.run('S.walletStore.paperReal.running') === false); await attendreQue(X, libre(X));   // la copie suit
  assert.strictEqual(X.els.simToggleBtn.textContent, '▶', 'le bouton suit la réponse du serveur');
  // témoin (règle 10) : etat.json n'a PAS encore été réécrit (il dit toujours EV ▶) — avant le correctif, le 2e appui renvoyait une PAUSE ; désormais la
  // réponse du serveur, plus fraîche, décide : « lancer »
  X.els.simToggleBtn.textContent = '⏸'; await X.avancer(1500); assert.strictEqual(X.els.simToggleBtn.textContent, '▶', 'rattrapé dans la seconde (changement de mode affiché, etc.)');
  X.c._auraOrdres.play(); id = await attendreOrdre(X); c = JSON.parse(JSON.parse(X.gh.texte('ordres/' + id + '.json')).corps);
  assert.deepStrictEqual(c.args, { mode: 'paperReal', on: true }, 'la réponse du serveur (pause) est plus fraîche qu\'etat.json (play) : lancer');
  X.gh.poser('ordres-faits/' + id + '.json', JSON.stringify({ id, cmd: 'play', ok: true, r: { mode: 'paperReal', play: true, moteur: true }, t: X.clock.t })); await attendreQue(X, libre(X));
  assert.strictEqual(X.els.simToggleBtn.textContent, '⏸');
  // un etat.json PLUS récent que la réponse reprend la main (le serveur a pu changer depuis)
  X.gh.poser('etat.json', JSON.stringify({ t: X.clock.t + 60000, doc: '20261205c', cerveau: { role: 'serveur' }, auto: true, modes: { paperReal: { play: false, portefeuille: 2307.58, nPos: 0 }, sim: { play: false, portefeuille: 114.28, nPos: 0 }, real: { play: true, portefeuille: 1145.42, nPos: 0 } } }));
  await X.avancer(61000); await attendreQue(X, () => X.els.simToggleBtn.textContent === '▶');
  assert.ok(/EV 2\s307,58 \$ ⏸/.test(X.els.auraCerveauServeur.textContent), X.els.auraCerveauServeur.textContent);
  // refus des autres gestes d'argent (un mot toutes les 30 s au plus)
  X.toasts.length = 0; assert.strictEqual(X.c._auraOrdres.refuse('ouverture'), true); X.c._auraOrdres.refuse('fermeture');
  assert.strictEqual(X.toasts.filter(t => /écran : ouverture refusée ici/.test(t)).length, 1); assert.strictEqual(X.toasts.length, 1);
  X.reponseConfirm = false; const n = X.gh.journal.length, nc = X.confirmes.length; X.c._auraOrdres.auto(true); await attendreQue(X, () => X.confirmes.length > nc && X.c._auraOrdresSt.enCours === null);
  assert.strictEqual(X.gh.journal.filter((r, i) => i >= n && /contents\/ordres\//.test(r.url)).length, 0, 'Annuler : rien ne part');
});
T('[GO TÉLÉCOMMANDE] regler (écran) : le geste (onclick → window.<fn>) part au serveur en ordre signé, la copie ne change qu\'à la réponse, sans renvoyer d\'ordre ; hors écran : fait sur place', async () => {
  const X = await tabletteEcran(); X.run(REGL_FN);
  X.c._auraOrdres.appairer();
  const id0 = await attendreOrdre(X), cle = cleDe(X); X.epinglees = [cle]; X.gh.retirer('ordres/' + id0 + '.json');
  X.gh.poser('ordres-faits/' + id0 + '.json', JSON.stringify({ id: id0, cmd: 'appairer', ok: false, err: 'clé inconnue' })); await attendreQue(X, libre(X));
  X.run("setPaperRealTimeframe('15m')");
  assert.strictEqual(X.run('S.paperRealTimeframe'), '1j', 'la copie n\'a pas bougé'); assert.strictEqual(J(X.c.__moteur.regl).length, 0);
  const id = await attendreOrdre(X), f = JSON.parse(X.gh.texte('ordres/' + id + '.json')), c = JSON.parse(f.corps);
  assert.deepStrictEqual([c.cmd, c.args], ['regler', { mode: 'paperReal', fn: 'setPaperRealTimeframe', a: ['15m'] }]);
  assert.ok(X.confirmes.some(m => /pas de temps de l'EV → 15m/.test(m)), 'confirmation qui dit le réglage');
  const Y = avec({ role: 'serveur', conf: CONF([cle]) }); Y.charger(); Y.run(REGL_FN); Y.clock.t = X.clock.t;
  const rep = await Y.O().recevoir(id, X.gh.texte('ordres/' + id + '.json')); assert.strictEqual(rep.ok, true, JSON.stringify(rep)); assert.strictEqual(Y.run('S.paperRealTimeframe'), '15m');
  X.gh.poser('ordres-faits/' + id + '.json', JSON.stringify(rep)); X.gh.retirer('ordres/' + id + '.json');
  await attendreQue(X, () => X.run('S.paperRealTimeframe') === '15m');
  assert.ok(X.toasts.some(t => /✅ serveur · pas de temps de l'EV → 15m · fait/.test(t)), X.toasts.join(' | '));
  await X.avancer(15000); assert.strictEqual(X.gh.journal.filter(r => r.m === 'PUT' && /contents\/ordres\//.test(r.url)).length, 2, 'appliquer la réponse ne renvoie AUCUN ordre');
  X.run("setPaperRealTimeframe('9z')"); assert.ok(X.toasts.some(t => /arguments hors liste/.test(t)), 'hors liste : refusé sur l\'écran, rien ne part');
  // une réponse FORGÉE dans aura-pont (ok, mais nom hors liste) : la copie ne rejoue rien
  await attendreQue(X, libre(X)); X.run("setRealTimeframe('1h')"); const idF = await attendreOrdre(X);
  X.gh.poser('ordres-faits/' + idF + '.json', JSON.stringify({ id: idF, cmd: 'regler', ok: true, t: X.clock.t, r: { mode: 'paperReal', fn: 'setPaperRealTimeframe', a: ['XX'], lu: 'XX' } })); X.gh.retirer('ordres/' + idF + '.json');
  await attendreQue(X, libre(X));
  assert.ok(!J(X.c.__moteur.regl).some(x => x[1] === 'XX'), 'forgé (arguments hors liste) : rien rejoué'); assert.strictEqual(X.run('S.paperRealTimeframe'), '15m'); assert.strictEqual(X.run('S.realTimeframe'), '5m');
  // témoin : tablette CERVEAU → le même geste agit sur place, aucun ordre
  const Z = avec({ conf: { body: JSON.stringify({ cerveau: 'tablette', cles: [] }) }, ls: { aura_pont_pat: PAT_OK } }); Z.charger(); await Z.avancer(3000); Z.run(REGL_FN);
  Z.run("setPaperRealTimeframe('15m')"); assert.strictEqual(Z.run('S.paperRealTimeframe'), '15m', 'fait sur place');
  await Z.avancer(5000); assert.strictEqual(Z.gh.journal.filter(r => /contents\/ordres\//.test(r.url)).length, 0, 'aucun ordre');
});
T('[GO TÉLÉCOMMANDE] transferer / injecter (écran) : le texte exact de 02 dans la boîte d\'envoi, l\'ordre porte le levier vu ; la copie prend les soldes du SERVEUR à sa réponse ; témoin : tablette cerveau → pas d\'ordre', async () => {
  const X = await tabletteEcran(); X.run(ARGENT_FN);
  X.c._auraOrdres.appairer();
  const id0 = await attendreOrdre(X), cle = cleDe(X); X.epinglees = [cle]; X.gh.retirer('ordres/' + id0 + '.json');
  X.gh.poser('ordres-faits/' + id0 + '.json', JSON.stringify({ id: id0, cmd: 'appairer', ok: false, err: 'clé inconnue' })); await attendreQue(X, libre(X));
  const Q = 'Transférer $50.00 vers la caisse :\n— rend d\'abord au prêteur $100.00 pris au trading (dette du levier)\n— remet le levier à ×0 (il est à ×1)\nContinuer ?';
  const c0 = X.run('S.cashAccount'), t0 = X.run('S.tradingAccount');
  assert.strictEqual(X.c._auraOrdres.transferer('trade2cash', 50, { lev: 1, db: 100, rend: 100 }, Q), true, 'pris en charge par l\'écran');
  const id = await attendreOrdre(X), c = JSON.parse(JSON.parse(X.gh.texte('ordres/' + id + '.json')).corps);
  assert.deepStrictEqual([c.cmd, c.args], ['transferer', { mode: 'paperReal', sens: 'trade2cash', montant: 50, lev: 1, db: 100, rend: 100 }]);
  const boite = X.confirmes[X.confirmes.length - 1];
  assert.ok(/transférer \$50\.00 du trading vers la caisse en EV/.test(boite) && /rend d'abord au prêteur \$100\.00/.test(boite) && /remet le levier à ×0/.test(boite) && /levier du serveur n'est plus celui-ci, le transfert est refusé/.test(boite), boite);
  assert.ok(!/Continuer \?/.test(boite), 'une seule question : celle de l\'envoi');
  assert.strictEqual(X.run('S.cashAccount'), c0, 'la copie n\'a pas bougé'); assert.strictEqual(X.c.__moteur.tr.length, 0, '02 pas rejouée sur la copie');
  const Y = avec({ role: 'serveur', conf: CONF([cle]) }); Y.charger(); Y.run(ARGENT_FN); Y.clock.t = X.clock.t;
  Y.run("S.tradingMode = 'paperReal'; S.cashAccount = 10; S.tradingAccount = 300; S.leverage = 1; S.leverageBorrowed = 100; S.cashLog = [];");
  const rep = await Y.O().recevoir(id, X.gh.texte('ordres/' + id + '.json')); assert.strictEqual(rep.ok, true, JSON.stringify(rep));
  X.gh.poser('ordres-faits/' + id + '.json', JSON.stringify(rep)); X.gh.retirer('ordres/' + id + '.json');
  await attendreQue(X, () => X.run('S.cashAccount') === 60);
  assert.strictEqual(X.run('S.tradingAccount'), 250); assert.strictEqual(X.run('S.leverage'), 0); assert.ok(X.c.__moteur.fermes >= 1, 'fenêtre du transfert fermée');
  assert.ok(X.toasts.some(t => /✅ serveur · \$50\.00 trading → caisse \(EV\) · caisse \$60\.00 · trading \$250\.00 · levier ×0/.test(t)), X.toasts.join(' | '));
  assert.ok(t0 !== 250 || c0 !== 60, 'témoin : la copie avait d\'autres soldes avant la réponse');
  await attendreQue(X, libre(X));
  X.run("(function () { var c0 = window._auraCerveau, o = {}; Object.keys(c0).forEach(function (k) { o[k] = c0[k]; }); o.afficherServeur = function (a) { (__moteur.sync = __moteur.sync || []).push(a); }; window._auraCerveau = o; })();");   // espion : 19 afficherServeur
  assert.strictEqual(X.c._auraOrdres.injecter('EUR', 100), true);
  const id2 = await attendreOrdre(X), c2 = JSON.parse(JSON.parse(X.gh.texte('ordres/' + id2 + '.json')).corps);
  assert.deepStrictEqual([c2.cmd, c2.args], ['injecter', { mode: 'paperReal', devise: 'EUR', montant: 100 }]);
  assert.ok(/injecter 100 EUR dans la caisse EV/.test(X.confirmes[X.confirmes.length - 1]) && /≈ 109\.78 USDT nets après frais/.test(X.confirmes[X.confirmes.length - 1]), X.confirmes[X.confirmes.length - 1]);
  Y.clock.t = X.clock.t; const rep2 = await Y.O().recevoir(id2, X.gh.texte('ordres/' + id2 + '.json')); assert.strictEqual(rep2.ok, true, JSON.stringify(rep2));
  X.gh.poser('ordres-faits/' + id2 + '.json', JSON.stringify(rep2)); X.gh.retirer('ordres/' + id2 + '.json');
  await attendreQue(X, libre(X));
  assert.strictEqual(X.run('S.cashAccount'), 60, 'relecture D2 : une injection n\'est JAMAIS posée seule sur la copie (elle y compterait comme un gain du jour)');
  assert.ok(X.toasts.some(t => /✅ serveur · 100\.00 EUR → \+109\.78 USDT en caisse \(EV\) · caisse \$169\.78/.test(t)), X.toasts.join(' | '));
  const synchro = X.run("localStorage.getItem('aura_synchro')") === 'oui', dem = () => X.run('(__moteur.sync || []).length');
  assert.ok(synchro, 'l\'écran du banc a accepté la synchro (19)'); await X.avancer(3000); assert.deepStrictEqual(J(X.c.__moteur.sync), [true], 'synchro acceptée : l\'état complet du serveur est demandé (19 afficherServeur(true))');
  // témoin (règle 10) : synchro refusée → aucune demande, et c'est dit
  X.run("localStorage.setItem('aura_synchro', 'non')"); const d1 = dem();
  assert.strictEqual(X.c._auraOrdres.injecter('EUR', 10), true); const id3 = await attendreOrdre(X);
  Y.clock.t = X.clock.t; const rep3 = await Y.O().recevoir(id3, X.gh.texte('ordres/' + id3 + '.json')); assert.strictEqual(rep3.ok, true, JSON.stringify(rep3));
  X.gh.poser('ordres-faits/' + id3 + '.json', JSON.stringify(rep3)); X.gh.retirer('ordres/' + id3 + '.json');
  await attendreQue(X, libre(X)); await X.avancer(3000);
  assert.strictEqual(dem(), d1, 'synchro refusée : rien de demandé'); assert.ok(X.toasts.some(t => /10\.00 EUR → .*Afficher l'état du serveur/.test(t)), X.toasts.slice(-3).join(' | '));
  assert.strictEqual(X.c._auraOrdres.transferer('trade2cash', 50, null, ''), true); assert.ok(X.toasts.some(t => /levier vu par la tablette/.test(t)), 'sans le levier vu : refusé sur l\'écran, rien ne part');
  // relecture d4 : redevenue CERVEAU pendant l'attente → la réponse du serveur ne touche pas à son état vivant
  assert.strictEqual(X.c._auraOrdres.transferer('cash2trade', 20, null, ''), true); const id4 = await attendreOrdre(X);
  Y.clock.t = X.clock.t; const rep4 = await Y.O().recevoir(id4, X.gh.texte('ordres/' + id4 + '.json')); assert.strictEqual(rep4.ok, true, JSON.stringify(rep4));
  X.conf = { body: JSON.stringify({ cerveau: 'tablette', cles: [] }) }; await X.c._auraCerveau.relire(); assert.strictEqual(X.c._auraCerveau.ecran(), false, 'redevenue cerveau');
  const vif = X.run('JSON.stringify([S.cashAccount, S.tradingAccount])');
  X.gh.poser('ordres-faits/' + id4 + '.json', JSON.stringify(rep4)); X.gh.retirer('ordres/' + id4 + '.json');
  await attendreQue(X, libre(X));
  assert.strictEqual(X.run('JSON.stringify([S.cashAccount, S.tradingAccount])'), vif, 'redevenue cerveau : son état vivant ne prend pas les soldes du serveur');
  assert.ok(X.toasts.some(t => /ordre DÉPOSÉ au serveur, sa réponse n'a pas pu être lue/.test(t) && /AVANT de refaire le geste/.test(t)), 'déposé puis réponse illisible : jamais « non envoyé » — ' + X.toasts.slice(-2).join(' | '));
  // témoin : tablette CERVEAU → l'écran ne prend pas le geste (02 le fait sur place)
  const Z = avec({ conf: { body: JSON.stringify({ cerveau: 'tablette', cles: [] }) }, ls: { aura_pont_pat: PAT_OK } }); Z.charger(); await Z.avancer(3000);
  assert.strictEqual(Z.c._auraOrdres.transferer('cash2trade', 10, null, ''), false); assert.strictEqual(Z.c._auraOrdres.injecter('EUR', 10), false);
  await Z.avancer(5000); assert.strictEqual(Z.gh.journal.filter(r => /contents\/ordres\//.test(r.url)).length, 0, 'aucun ordre');
});
T('▶ sans état du serveur connu (etat.json pas encore lu) : rien ne part, c\'est dit (correctif du 05/12 22:24)', async () => {
  const X = avec({ conf: CONF([]), ls: { aura_pont_pat: PAT_OK } }); X.charger(); await X.avancer(3000);   // aucun etat.json dans aura-pont
  assert.strictEqual(X.c._auraCerveau.ecran(), true); assert.strictEqual(X.c._auraOrdres.joue('paperReal'), null);
  assert.strictEqual(X.c._auraOrdres.play(), true, 'pris en charge (rien sur la copie)'); await X.avancer(3000);
  assert.ok(X.toasts.some(t => /état du serveur pas encore lu/.test(t)), X.toasts.join(' | '));
  assert.strictEqual(X.gh.journal.filter(r => /contents\/ordres\//.test(r.url)).length, 0, 'aucun ordre');
});
T('17b : _pont.ecran ouvre ordres/ (dépôt) et ordres-faits/ (lecture), retrait des deux — rien d\'autre ; refusé hors écran', async () => {
  const X = await tabletteEcran(), P = X.c._pont, nom = '20261205-200000-abc123.json';
  const ok = [['PUT', '/contents/ordres/' + nom, { message: 'x', content: 'e30=' }], ['GET', '/contents/ordres-faits/' + nom], ['DELETE', '/contents/ordres/' + nom, { message: 'x', sha: 'a'.repeat(40) }], ['DELETE', '/contents/ordres-faits/' + nom, { message: 'x', sha: 'a'.repeat(40) }]];
  for (const [m, c, b] of ok) { const r = await P.ecran(m, c, b); assert.ok(r && typeof r.st === 'number', m + ' ' + c); }
  for (const [m, c] of [['PUT', '/contents/ordres-faits/' + nom], ['GET', '/contents/ordres'], ['GET', '/contents/ordres/' + nom], ['PUT', '/contents/ordres/../etat.json'], ['PUT', '/contents/ordres/20261205-200000-abc.json'], ['DELETE', '/contents/ordres']])
    await assert.rejects(P.ecran(m, c), /chemins permis/, m + ' ' + c);
  const Z = avec({ conf: { body: JSON.stringify({ cerveau: 'tablette' }) }, ls: { aura_pont_pat: PAT_OK } }); Z.charger(); await Z.avancer(3000);
  await assert.rejects(Z.c._pont.ecran('PUT', '/contents/ordres/' + nom, {}), /écran seulement/);
});

// ══════════ les gardes : au TEXTE (la 1re chose de la fonction) ══════════
T('gardes : 02 setBotMode / closePosition / openPosition, 01 toggleSim, 10e _openManTrade passent par 19b d\'abord ; 19b ne connaît ni le PAT ni GitHub', () => {
  const s02 = codeStrict(rd('js/02-state-init.js')), s01 = codeStrict(rd('js/01-chrono-network.js')), s10e = codeStrict(rd('js/10e-helpers-adaptatifs.js'));
  assert.ok(/function setBotMode\(isAuto\) \{\n  try \{ const _o = window\._auraOrdres; if \(_o && _o\.ecran\(\) && _o\.auto\(isAuto\)\) return; \} catch\(e\) \{\}\n  const prev = S\.botAutoMode;/.test(s02), '02 setBotMode');
  assert.ok(/function closePosition\(id, botClose = false\) \{\n  try \{ const _o = window\._auraOrdres; if \(_o && _o\.ecran\(\)\) \{ if \(arguments\[2\] && arguments\[2\]\.main === true\) _o\.fermer\(id, botClose === true\); else _o\.refuse\('fermeture'\); return; \} \} catch\(e\) \{\}\n/.test(s02), '02 closePosition');
  assert.ok(/function openPosition\(pair, side, opts\) \{\n  try \{ const _o = window\._auraOrdres; if \(_o && _o\.ecran\(\)\) \{ _o\.refuse\('ouverture'\); return null; \} \} catch\(e\) \{\}\n/.test(s02), '02 openPosition');
  assert.ok(/window\.toggleSim = function toggleSim\(\) \{\n    try \{ var _o = window\._auraOrdres; if \(_o && _o\.ecran\(\) && _o\.play\(\)\) return; \} catch\(e\) \{\}\n/.test(s01), '01 toggleSim');
  assert.ok(/function _openManTrade\(pair, side, donne\) \{/.test(s10e) && /if \(!_d && _o && _o\.ecran\(\)\)/.test(s10e), '10e _openManTrade');
  const s = codeStrict(SRC19B);
  assert.ok(!/aura_pont|Authorization|github_pat|api\.github\.com|innerHTML|eval\(|new Function/.test(s), '19b : ni PAT, ni GitHub direct, ni innerHTML, ni eval');
  assert.strictEqual((s.match(/\bfetch\s*\(/g) || []).length, 1, '19b : un seul fetch, serveur/cerveau.json (même origine)');
  assert.ok(/generateKey\(\{ name: 'ECDSA', namedCurve: 'P-256' \}, false, \['sign', 'verify'\]\)/.test(s), 'clé privée NON extractible');
  assert.ok(/if \(!marquer\(id\)\) return fin\(/.test(s) && s.indexOf('if (!marquer(id))') < s.indexOf('executer(rep.cmd, a)'), 'marqué AVANT d\'agir');
  const html = rd('AURA8_v118.html'), tok = (html.match(/DOC_V = '(\d{8}[a-z])'/) || [])[1];
  assert.ok(html.includes('<script src="js/19b-ordres.js?v=' + tok + '"></script>'), 'HTML : 19b chargé');
});
T('19 : le bandeau dit AUTO / MANU et ▶ / ⏸ de chaque mode DU SERVEUR, et porte la ligne des ordres', async () => {
  const X = await tabletteEcran();
  const t = X.els.auraCerveauServeur && X.els.auraCerveauServeur.textContent;
  assert.ok(/AUTO · EV 2\s307,58 \$ ▶ · RE 1\s145,42 \$ ▶ · AA 114,28 \$ ⏸/.test(t), t);
  assert.ok(X.els.auraCerveauOrdres, 'emplacement de la ligne des ordres');
  await attendreQue(X, () => !!X.els.auraOrdresTexte); assert.ok(/tablette non appairée/.test(X.els.auraOrdresTexte.textContent), X.els.auraOrdresTexte.textContent);
  assert.strictEqual(typeof X.c._auraCerveau.lireServeur, 'function');
});

// ══════════ le relais du lanceur ══════════
function fauxPont(t0) {
  const F = new Map(), J = [];
  const rep = (status, corps, h) => ({ status, ok: status >= 200 && status < 300, headers: { get: k => (h || {})[k.toLowerCase()] || null }, json: async () => corps, text: async () => (typeof corps === 'string' ? corps : JSON.stringify(corps)) });
  const pont = async (m, chemin, corps, brut, etag) => {
    J.push([m, chemin]);
    const c = chemin.replace(/^\/contents\//, '');
    if (m === 'GET' && (c === 'ordres' || c === 'ordres-faits')) { const L = [...F.keys()].filter(k => k.startsWith(c + '/')).map(k => ({ type: 'file', name: k.slice(c.length + 1), size: F.get(k).length, sha: 's' + k.length })); return L.length ? rep(200, L, { etag: 'e' + L.length }) : rep(404, {}); }
    if (m === 'GET') return F.has(c) ? rep(200, F.get(c)) : rep(404, {});
    if (m === 'PUT') { if (pont.panne) return rep(500, {}); F.set(c, Buffer.from(corps.content, 'base64').toString('utf8')); return rep(201, {}); }
    if (m === 'DELETE') { F.delete(c); return rep(200, {}); }
  };
  return { F, J, pont };
}
T('lanceur : relais ordres/ → page → ordres-faits/ ; jamais deux fois à la page ; page pas prête : on revient ; trop vieux ou trop gros : refusé sans la page ; écriture ratée : même réponse renvoyée', async () => {
  const { relaisOrdres } = require('./serveur/aura-serveur.js');
  const t0 = Date.UTC(2026, 11, 5, 20, 0, 0); let now = t0;
  const P = fauxPont(), faits = new Map(), vus = [], sig = [];
  let page = 'prete';
  const relever = relaisOrdres({ pont: P.pont, faits, now: () => now, sauverFaits: () => {}, journal: () => {}, signaler: async (n, m) => { sig.push([n, m]); },
    evaluer: async (id, texte) => { vus.push(id); return page === 'prete' ? { id, cmd: 'auto', ok: true, r: { auto: false } } : { attendre: true, err: 'rechargement' }; } });
  const id1 = '20261205-200000-aaaaaa';
  P.F.set('ordres/' + id1 + '.json', '{"ordre":1}');
  page = 'charge'; await relever();
  assert.deepStrictEqual(vus, [id1]); assert.ok(P.F.has('ordres/' + id1 + '.json'), 'ordre gardé'); assert.ok(!P.F.has('ordres-faits/' + id1 + '.json'));
  page = 'prete'; now += 10000; await relever();
  assert.deepStrictEqual(vus, [id1, id1]); assert.ok(!P.F.has('ordres/' + id1 + '.json'), 'ordre retiré');
  assert.deepStrictEqual(JSON.parse(P.F.get('ordres-faits/' + id1 + '.json')), { id: id1, cmd: 'auto', ok: true, r: { auto: false }, relais: require('./serveur/aura-serveur.js').V });
  assert.ok(faits.has(id1)); assert.ok(sig.some(([n, m]) => n === 'info' && /ordre auto .* exécuté/.test(m)));
  P.F.set('ordres/' + id1 + '.json', '{"ordre":1}'); now += 10000; await relever();   // remis dans ordres/ : retiré, JAMAIS redonné à la page
  assert.strictEqual(vus.length, 2); assert.ok(!P.F.has('ordres/' + id1 + '.json'));
  const vieux = '20261205-195000-bbbbbb', gros = '20261205-200020-cccccc';
  P.F.set('ordres/' + vieux + '.json', '{}'); P.F.set('ordres/' + gros + '.json', 'x'.repeat(5000)); await relever();
  assert.strictEqual(vus.length, 2, 'la page ne les voit pas');
  assert.ok(/trop tard/.test(JSON.parse(P.F.get('ordres-faits/' + vieux + '.json')).err)); assert.ok(/trop long/.test(JSON.parse(P.F.get('ordres-faits/' + gros + '.json')).err));
  const id2 = '20261205-200030-dddddd'; P.F.set('ordres/' + id2 + '.json', '{"ordre":1}'); P.pont.panne = true; now += 5000; await relever();
  assert.deepStrictEqual(vus.slice(-1), [id2]); assert.ok(P.F.has('ordres/' + id2 + '.json'), 'réponse non écrite : ordre gardé');
  P.pont.panne = false; now += 10000; await relever();
  assert.strictEqual(vus.filter(x => x === id2).length, 1, 'la page ne l\'a vu qu\'une fois'); assert.ok(P.F.has('ordres-faits/' + id2 + '.json')); assert.ok(!P.F.has('ordres/' + id2 + '.json'));
  const id3 = '20261205-200100-eeeeee'; P.F.set('ordres/' + id3 + '.json', '{}'); page = 'charge'; now = Date.UTC(2026, 11, 5, 20, 1, 0) + 340000; await relever();
  assert.ok(/pas pu le lire à temps/.test(JSON.parse(P.F.get('ordres-faits/' + id3 + '.json')).err), 'page jamais prête : refus avant expiration');
  P.F.set('ordres-faits/20261204-100000-ffffff.json', '{}'); now += 3600001; await relever();
  assert.ok(!P.F.has('ordres-faits/20261204-100000-ffffff.json'), 'ménage : réponses de plus de 24 h');
  const s = codeStrict(rd('serveur/aura-serveur.js')), r0 = s.slice(s.indexOf('function relaisOrdres('), s.indexOf('\n}\n', s.indexOf('function relaisOrdres('))).replace(/\/\/[^\n]*/g, '');
  assert.ok(!/\beval\s*\(|Function\(|closePosition|setBotMode|_setModeRunning/.test(r0), 'le relais n\'exécute rien et ne touche à rien');
  assert.ok(/window\._auraOrdres\.recevoir\(i, t\)/.test(s), 'le TEXTE de l\'ordre va à la page, qui vérifie');
});
T('pont.js et cerveau.json : ordres/ et ordres-faits/ au protocole (pas d\'alerte d\'intrusion) ; cles = liste d\'entrées dont l\'id est l\'empreinte de la clé', async () => {
  const p = rd('rejeu/pont.js');
  assert.ok(p.includes("(demandes|reponses|backups|ordres|ordres-faits|ecrans)\\/[A-Za-z0-9._-]{1,80})$/;"), 'RE_PROTOCOLE');   // [GO ÉCRAN VIVANT · 07/12/2026] + ecrans/
  assert.ok(/if \(CMD === 'ordres'\) return ordres\(\);/.test(p) && !/pousser\(\[\[['"]ordres/.test(p), 'commande « ordres » en lecture seule');
  const c = JSON.parse(rd('serveur/cerveau.json'));
  assert.ok(Array.isArray(c.cles), 'cles : une liste');
  c.cles.forEach(e => { assert.ok(/^[0-9a-f]{16}$/.test(e.id) && e.jwk && e.jwk.kty === 'EC' && e.jwk.crv === 'P-256'); assert.strictEqual(kidDe(e.jwk), e.id, 'id = empreinte de la clé'); });
});

(async () => {
  for (const [name, fn] of TESTS) {
    try { await fn(); pass++; console.log('  ✅ ' + name); }
    catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 5).join('\n     ')); }
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
