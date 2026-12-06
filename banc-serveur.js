// banc-serveur.js — [SERVEUR · 05/12/2026] VERSION 20261205a · go serveur : un seul cerveau (js/19-cerveau.js), ses gardes (01, 08, 17b,
// guardian-embed, 00s) et le lanceur du serveur (serveur/aura-serveur.js).
// 19-cerveau et le pont (17 + 17b) tournent TELS QUELS dans la vm du monde du pont (banc-fixtures/pont-monde.js : faux GitHub, horloge simulée).
// Règle 10 (CLAUDE.md) : chaque garde est d'abord montrée en train de VOIR la différence — même monde, avis « tablette » contre avis
// « serveur » : le moteur démarre / ne démarre pas, etat.json est écrit / ne l'est pas.
// Le passage réel dans Chromium (amorce d'un backup réel, moteur qui bat, rôle « serveur ») a été joué à la main le 05/12 : les backups
// ne vont jamais dans le dépôt (voir PASSATION, section GO SERVEUR).
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm'), zlib = require('zlib'), cp = require('child_process');
const M = require('./banc-fixtures/pont-monde.js')();
const { monde, rd, codeStrict, MIN, H, PAT_OK, DEPOT } = M;
const ROOT = __dirname, F19 = 'js/19-cerveau.js', SRC19 = rd(F19);
let pass = 0, fail = 0;
const TESTS = [];
function T(name, fn) { TESTS.push([name, fn]); }

// Le monde du pont + 19-cerveau : cerveau.json servi par conf ({ body, status } | 'pend' | null = réseau coupé), 01 réduit à ce que 19 touche.
function avec19(o) {
  o = o || {};
  // [GO TÉLÉCOMMANDE · 06/12/2026] sans choix donné par le banc, la synchro automatique est refusée (« non ») : les essais d'avant restent ceux d'avant
  const ls = o.synchro ? (o.ls || {}) : Object.assign({ aura_synchro: 'non' }, o.ls || {});
  const X = monde(Object.assign({ sansCharger: true, ls }, o.monde || {}));
  X.conf = o.conf; X.confLus = 0; X.binaires = new Map(); X.recharges = 0;
  const gfetch = X.c.fetch;
  X.c.fetch = async (u, i) => {
    const s = String(u);
    if (s.indexOf('serveur/cerveau.json') === 0) {
      X.confLus++;
      const v = typeof X.conf === 'function' ? X.conf() : X.conf;
      if (v === 'pend') return new Promise(() => {});
      if (!v) throw new TypeError('Failed to fetch');
      return new Response(v.body, { status: v.status || 200 });
    }
    // l'API « git blobs » (contenu d'un backup de plus de 1 Mo) : le faux GitHub ne la connaît pas, elle est jouée ici avec le même format
    const mb = /\/git\/blobs\/([0-9a-f]{40})$/.exec(s);
    if (mb && s.indexOf(DEPOT + '/') === 0) {
      X.gh.journal.push({ m: (i && i.method) || 'GET', url: s, h: (i && i.headers) || {} });
      const buf = X.binaires.get(mb[1]), corps = buf ? JSON.stringify({ sha: mb[1], size: buf.length, encoding: 'base64', content: buf.toString('base64').replace(/(.{60})/g, '$1\n') }) : '{"message":"Not Found"}';
      return { status: buf ? 200 : 404, headers: { get: () => null }, text: () => Promise.resolve(corps) };
    }
    return gfetch(u, i);   // tout le reste : le faux GitHub tel quel (17b, et 19 PAR 17b)
  };
  X.c.__moteur = { starts: 0, setRun: 0 };
  X.c.Response = Response; X.c.DecompressionStream = DecompressionStream;
  X.c.confirm = () => { X.confirmes = (X.confirmes || 0) + 1; return X.reponseConfirm !== false; };
  X.c.location = { reload: () => { X.recharges++; } };
  X.run("window.startSim = function () { if (window._auraCerveau && !window._auraCerveau.peutAgir()) return; __moteur.starts++; window._auraSimState.running = true; window._auraSimState.interval = setInterval(function () {}, 1000); };\n"
    + "window._isModeRunning = function (m) { return m === 'paperReal'; };\nwindow._setModeRunning = function () { __moteur.setRun++; };\nwindow._auraUpdateBtn = function () {};");
  if (o.role) X.run("window.__AURA_ROLE = '" + o.role + "';");
  if (o.moteurArrete) X.run('window._auraSimState.running = false; window._auraSimState.interval = null;');
  vm.runInContext(SRC19, X.c, { filename: F19 });
  X.cv = () => X.c._auraCerveauSt;
  X.bat = () => X.c._auraSimState.running === true && X.c._auraSimState.interval !== null;
  return X;
}
const AVIS = a => ({ body: JSON.stringify({ cerveau: a, note: 'banc' }) });

// ── 19-cerveau : l'avis et le moteur ──
T('témoin (règle 10) : avis « tablette » → le moteur démarre ; avis « serveur » → il est arrêté, même monde', async () => {
  const A = avec19({ conf: AVIS('tablette'), moteurArrete: true });
  await A.avancer(2000);
  assert.strictEqual(A.cv().avis, 'tablette'); assert.strictEqual(A.c._auraCerveau.peutAgir(), true);
  assert.strictEqual(A.c.__moteur.starts, 1, 'avis tablette : le moteur repart (un mode est en play)'); assert.ok(A.bat());
  const B = avec19({ conf: AVIS('serveur') });   // moteur EN MARCHE au départ (monde du pont)
  assert.ok(B.bat(), 'départ : le moteur bat');
  await B.avancer(2000);
  assert.strictEqual(B.cv().ecran, true); assert.strictEqual(B.c._auraCerveau.peutAgir(), false);
  assert.ok(!B.bat(), 'avis serveur : battement arrêté'); assert.strictEqual(B.c.__moteur.starts, 0);
  assert.strictEqual(B.c.__moteur.setRun, 0, 'les drapeaux play / pause des modes ne sont PAS touchés');
  assert.strictEqual(B.ls.get('aura_cerveau'), 'serveur', 'avis gardé');
  B.c.startSim(); assert.strictEqual(B.c.__moteur.starts, 0, 'startSim refusé sur une tablette écran');
});
T('avis gardé « serveur » : écran DÈS le chargement, même hors ligne', async () => {
  const X = avec19({ conf: null, ls: { aura_cerveau: 'serveur' } });
  assert.strictEqual(X.c._auraCerveau.ecran(), true); assert.strictEqual(X.c._auraCerveau.peutAgir(), false);
  await X.avancer(30000); assert.strictEqual(X.cv().avis, 'serveur', 'réseau coupé : l\'avis gardé tient');
});
T('avis inconnu (premier lancement hors ligne) : moteur bloqué, puis « tablette » au bout de 15 s, SANS la garder', async () => {
  const X = avec19({ conf: 'pend', moteurArrete: true });
  assert.strictEqual(X.c._auraCerveau.peutAgir(), false);
  X.c.startSim(); assert.strictEqual(X.c.__moteur.starts, 0, 'avant l\'avis : pas de moteur');
  await X.avancer(14000); assert.strictEqual(X.cv().avis, null);
  await X.avancer(2000); assert.strictEqual(X.cv().avis, 'tablette'); assert.ok(/défaut/.test(X.cv().source));
  assert.strictEqual(X.ls.get('aura_cerveau'), undefined, 'un avis par défaut n\'est pas gardé');
  assert.strictEqual(X.c.__moteur.starts, 1, 'puis le moteur repart comme avant');
});
T('cerveau.json absent (404) = « tablette »', async () => {
  const X = avec19({ conf: { status: 404, body: 'Not Found' }, moteurArrete: true });
  await X.avancer(2000); assert.strictEqual(X.cv().avis, 'tablette'); assert.strictEqual(X.c.__moteur.starts, 1);
});
T('relu toutes les 5 min : serveur → tablette rend le moteur ; tablette → serveur l\'arrête', async () => {
  let a = 'serveur'; const X = avec19({ conf: () => AVIS(a) });
  await X.avancer(2000); assert.ok(!X.bat());
  a = 'tablette'; await X.avancer(5 * MIN); assert.strictEqual(X.cv().avis, 'tablette'); assert.ok(X.bat(), 'repart');
  a = 'serveur'; await X.avancer(5 * MIN); assert.ok(!X.bat(), 'arrêté de nouveau'); assert.strictEqual(X.c.__moteur.setRun, 0);
  assert.ok(X.confLus >= 3);
});
T('cerveau.json illisible : l\'avis ne change pas', async () => {
  const X = avec19({ conf: { body: '{"cerveau":"les deux"}' }, ls: { aura_cerveau: 'serveur' } });
  await X.avancer(2000); assert.strictEqual(X.cv().avis, 'serveur'); assert.ok(/illisible/.test(X.cv().err));
});
T('rôle « serveur » (posé par le lanceur) : cerveau d\'office, aucune lecture de cerveau.json', async () => {
  const X = avec19({ role: 'serveur', conf: AVIS('serveur') });
  await X.avancer(10 * MIN);
  assert.strictEqual(X.c._auraCerveau.peutAgir(), true); assert.strictEqual(X.c._auraCerveau.ecran(), false); assert.strictEqual(X.confLus, 0);
  assert.ok(X.bat(), 'le moteur du serveur n\'est jamais arrêté par 19');
});

// ── le pont (17b) sur une tablette écran ──
const ETAT_SRV = t => JSON.stringify({ t, doc: '20261205a', cerveau: { role: 'serveur' }, cycle: 2231999,
  modes: { sim: { play: true, portefeuille: 115.66, trades: 2983, nPos: 0 }, paperReal: { play: true, portefeuille: 2306.75, trades: 400, nPos: 2 }, real: { play: true, portefeuille: 1145.42, trades: 0, nPos: 0 } } });
T('témoin (règle 10) : pont avec PAT — avis « tablette » → etat.json écrit ; avis « serveur » → rien écrit ni servi en 1 h', async () => {
  const A = avec19({ conf: AVIS('tablette'), ls: { aura_pont_pat: PAT_OK } }); A.charger();
  await A.avancer(H);
  assert.ok(A.puts(/aura-pont\/contents\/etat\.json/).length >= 1, 'témoin : la tablette cerveau écrit etat.json');
  const B = avec19({ conf: AVIS('serveur'), ls: { aura_pont_pat: PAT_OK } }); B.charger();
  const dem = B.demande(1, 'ping');
  await B.avancer(H);
  assert.strictEqual(B.puts().length, 0, 'aucune écriture (ni etat.json, ni réponse, ni sonde)');
  assert.strictEqual(B.rep(dem), null, 'la demande n\'est pas servie par la tablette');
  const ligne = (B.els.pontDirectEtat && B.els.pontDirectEtat.textContent) || '';
  assert.ok(/écran/.test(ligne), 'la ligne du pont dit « écran » : ' + ligne);
});
T('« Activer » sur une tablette écran : PAT contrôlé et gardé, etat.json du serveur pas écrasé', async () => {
  const X = avec19({ conf: AVIS('serveur') }); X.charger();
  await X.avancer(2000);
  X.gh.poser('etat.json', ETAT_SRV(X.clock.t));
  await X.activer(PAT_OK);
  assert.strictEqual(X.ls.get('aura_pont_pat'), PAT_OK, 'PAT gardé');
  assert.strictEqual(X.puts(/aura-pont/).length, 0, 'rien écrit dans aura-pont');
  assert.ok(/"cerveau":\{"role":"serveur"\}/.test(X.gh.texte('etat.json')), 'etat.json du serveur intact');
});
T('bandeau : l\'état du serveur lu dans aura-pont PAR le pont de la tablette (19 ne voit jamais le PAT), lecture seule', async () => {
  const X = avec19({ conf: AVIS('serveur'), ls: { aura_pont_pat: PAT_OK } }); X.charger();
  X.gh.poser('etat.json', ETAT_SRV(X.clock.t));
  await X.avancer(3000);
  const s = X.cv().serveur; assert.ok(s, X.cv().serveurErr);
  assert.strictEqual(s.paperReal.pf, 2306.75); assert.strictEqual(s.paperReal.pos, 2); assert.strictEqual(s.real.pf, 1145.42); assert.strictEqual(s.role, 'serveur');
  const g = X.gh.journal.filter(r => /aura-pont\/contents\/etat\.json/.test(r.url));
  assert.ok(g.length >= 1 && g.every(r => r.m === 'GET'), 'lecture seule');
  assert.ok(g.every(r => r.opt && r.opt.redirect === 'error' && r.h.Authorization === 'Bearer ' + PAT_OK), 'par gh() de 17b');
  const Y = avec19({ conf: AVIS('serveur') }); Y.charger();   // sans PAT : dit pourquoi, n'appelle rien
  await Y.avancer(3000); assert.ok(/PAT absent/.test(Y.cv().serveurErr), Y.cv().serveurErr); assert.strictEqual(Y.gh.journal.length, 0);
  // 17b n'ouvre _pont.ecran qu'à une tablette écran, sur des chemins fermés
  const Z = avec19({ conf: AVIS('tablette'), ls: { aura_pont_pat: PAT_OK } }); Z.charger(); await Z.avancer(2000);
  await assert.rejects(Z.c._pont.ecran('GET', '/contents/etat.json'), /écran seulement/, 'tablette cerveau : refusé');
  for (const [m, c] of [['GET', '/contents/demandes'], ['PUT', '/contents/etat.json'], ['PUT', '/contents/reponses/20261205-180000-abcdef.json'], ['GET', '/contents/../aura'], ['DELETE', '/contents/etat.json'], ['GET', '/contents/LISEZMOI.md']])
    await assert.rejects(X.c._pont.ecran(m, c), /chemins permis/, m + ' ' + c);
});
T('« Afficher l\'état du serveur » : backup demandé par le pont, confirmé, écrit par le chemin des restaurations, puis rechargement', async () => {
  const X = avec19({ conf: AVIS('serveur'), ls: { aura_pont_pat: PAT_OK } }); X.charger();
  await X.avancer(2000);
  const snap = { cycle: 2232000, walletStore: { sim: {}, paperReal: { totalTrades: 401 }, real: {} }, agents: [] };
  const env = JSON.stringify({ _type: 'aura_guardian_full', version: 'aura-embed-1', aura: snap });
  X.c._chosenStateRefus = s => (s && typeof s.cycle === 'number') ? null : 'refus';
  X.c._chosenStateText = s => '• Cycle → #' + s.cycle;
  X.c._writeChosenState = async s => { X.ecrit = s; return { idb: true, ls: true, cycle: s.cycle }; };
  // le « serveur » : sert la demande dès qu'elle arrive (comme 17b backup())
  const fichier = 'backups/aura_guardian_full_20261205-180000.json.gz';
  X.binaires.set(X.gh.poser(fichier, '(binaire : servi par l\'API git blobs)'), zlib.gzipSync(Buffer.from(env)));
  const servir = () => { const d = X.gh.ecrits.find(c => /^demandes\//.test(c)); if (!d) return false; const id = d.slice(9, -5);
    const q = JSON.parse(X.gh.texte(d)); assert.strictEqual(q.cmd, 'backup'); assert.strictEqual(q.id, id); assert.ok(/^\d{8}-\d{6}-[a-z0-9]{6}$/.test(id), 'nom conforme au protocole (17b RE_NOM)');
    X.gh.poser('reponses/' + id + '.json', JSON.stringify({ id, cmd: 'backup', ok: true, r: { fichier, cycle: snap.cycle } })); return true; };
  const p = X.c._auraCerveau.afficherServeur();
  for (let i = 0; i < 20 && !servir(); i++) await X.avancer(1000);
  await X.avancer(15000); await p; await X.avancer(1000);
  assert.strictEqual(X.confirmes, 1, 'une confirmation');
  assert.ok(X.ecrit && X.ecrit.cycle === 2232000, 'l\'état du serveur est écrit (décompressé, enveloppe vérifiée)');
  assert.strictEqual(X.recharges, 1, 'puis rechargement');
  // refus de confirmer : rien n'est écrit
  const Y = avec19({ conf: AVIS('serveur'), ls: { aura_pont_pat: PAT_OK } }); Y.charger(); await Y.avancer(2000);
  Y.reponseConfirm = false; Y.c._chosenStateRefus = () => null; Y.c._chosenStateText = () => ''; Y.c._writeChosenState = async () => { Y.ecrit = true; return { idb: true }; };
  Y.binaires.set(Y.gh.poser(fichier, 'x'), zlib.gzipSync(Buffer.from(env)));
  const q = Y.c._auraCerveau.afficherServeur();
  for (let i = 0; i < 20; i++) { const d = Y.gh.ecrits.find(c => /^demandes\//.test(c)); if (d) { const id = d.slice(9, -5); Y.gh.poser('reponses/' + id + '.json', JSON.stringify({ id, ok: true, r: { fichier } })); break; } await Y.avancer(1000); }
  await Y.avancer(15000); await q;
  assert.strictEqual(Y.ecrit, undefined, 'confirmation refusée : rien écrit'); assert.strictEqual(Y.recharges, 0);
  // une tablette cerveau n'a pas ce bouton
  const Z = avec19({ conf: AVIS('tablette'), ls: { aura_pont_pat: PAT_OK } }); Z.charger(); await Z.avancer(2000);
  const n0 = Z.gh.ecrits.filter(c => /^demandes\//.test(c)).length; await Z.c._auraCerveau.afficherServeur(); assert.strictEqual(Z.gh.ecrits.filter(c => /^demandes\//.test(c)).length, n0);
});

T('[GO TÉLÉCOMMANDE] synchro automatique : accord UNE fois, puis l\'état du serveur écrit sans confirmation et rechargé ; au plus toutes les 5 min ; « non » = rien ; tablette cerveau = rien', async () => {
  const snap = { cycle: 2260000, walletStore: { sim: {}, paperReal: { totalTrades: 410 }, real: {} }, agents: [] };
  const env = JSON.stringify({ _type: 'aura_guardian_full', version: 'aura-embed-1', aura: snap });
  const fichier = 'backups/aura_guardian_full_20261206-130000.json.gz';
  const prep = (X) => { X.c._chosenStateRefus = s => (s && typeof s.cycle === 'number') ? null : 'refus'; X.c._chosenStateText = () => '';
    X.c._writeChosenState = async s => { X.ecrits = (X.ecrits || 0) + 1; X.ecrit = s; return { idb: true, ls: true }; };
    X.binaires.set(X.gh.poser(fichier, 'x'), zlib.gzipSync(Buffer.from(env))); };
  const servir = async (X) => { X.servis = X.servis || new Set(); for (let i = 0; i < 30; i++) { const d = X.gh.ecrits.filter(c => /^demandes\//.test(c)).find(c => !X.servis.has(c)); if (d) { X.servis.add(d); const id = d.slice(9, -5); X.gh.poser('reponses/' + id + '.json', JSON.stringify({ id, cmd: 'backup', ok: true, r: { fichier } })); await X.avancer(20000); const p = X.c._auraCerveau.derniereSynchro(); if (p) await p; await X.avancer(1000); return true; } await X.avancer(1000); } return false; };
  const demandes = (X) => X.gh.ecrits.filter(c => /^demandes\//.test(c)).length;
  // 1 · aucun choix encore : UNE boîte (l'accord), puis la synchro sans seconde boîte
  const A = avec19({ synchro: true, conf: AVIS('serveur'), ls: { aura_pont_pat: PAT_OK } }); prep(A); A.charger();
  await A.avancer(3000);
  assert.strictEqual(A.confirmes, 1, 'une seule boîte : l\'accord');
  assert.strictEqual(A.ls.get('aura_synchro'), 'oui');
  assert.ok(await servir(A), 'une demande de backup est partie');
  assert.strictEqual(A.ecrits, 1, 'état du serveur écrit'); assert.strictEqual(A.ecrit.cycle, 2260000); assert.strictEqual(A.recharges, 1, 'puis rechargement');
  assert.strictEqual(A.confirmes, 1, 'aucune autre confirmation');
  const t0 = Number(A.ls.get('aura_synchro_at')); assert.ok(t0 > 0, 'heure de l\'essai gardée');
  // 2 · retour sur l'app moins de 5 min après : rien ; après 5 min : une nouvelle synchro
  const vis = (X) => X.docL.filter(x => x[0] === 'visibilitychange').forEach(x => x[1]());
  const n1 = demandes(A); await A.avancer(60000); vis(A); await A.avancer(2000); assert.strictEqual(demandes(A), n1, 'moins de 5 min : rien');
  await A.avancer(300000); vis(A); assert.ok(await servir(A), 'après 5 min : nouvelle synchro'); assert.strictEqual(A.ecrits, 2); assert.strictEqual(A.confirmes, 1);
  // 3 · « non » : ni demande, ni écriture, ni rechargement
  const B = avec19({ synchro: true, conf: AVIS('serveur'), ls: { aura_pont_pat: PAT_OK } }); B.reponseConfirm = false; prep(B); B.charger();
  await B.avancer(5000); assert.strictEqual(B.ls.get('aura_synchro'), 'non'); assert.strictEqual(demandes(B), 0); assert.strictEqual(B.recharges, 0);
  B.reponseConfirm = true; vis(B); await B.avancer(5000); assert.strictEqual(B.confirmes, 1, 'le choix « non » n\'est pas redemandé'); assert.strictEqual(demandes(B), 0);
  // bouton : marche → une synchro tout de suite ; arrêt → plus rien
  B.c._auraCerveau.basculerSynchro(); assert.strictEqual(B.ls.get('aura_synchro'), 'oui'); assert.ok(await servir(B), 'marche : synchro tout de suite');
  B.c._auraCerveau.basculerSynchro(); assert.strictEqual(B.ls.get('aura_synchro'), 'non');
  // 4 · tablette cerveau : ni boîte, ni demande
  const C = avec19({ synchro: true, conf: AVIS('tablette'), ls: { aura_pont_pat: PAT_OK } }); prep(C); C.charger();
  await C.avancer(5000); assert.strictEqual(C.confirmes || 0, 0); assert.strictEqual(demandes(C), 0); assert.ok(!C.ls.get('aura_synchro'), 'aucun choix demandé');
  // 5 · serveur sans réponse : pas d'acharnement (l'heure est posée AVANT l'essai), pas de toast
  const D = avec19({ synchro: true, conf: AVIS('serveur'), ls: { aura_pont_pat: PAT_OK, aura_synchro: 'oui' } }); prep(D); D.charger();
  await D.avancer(3000); const nd = demandes(D); assert.strictEqual(nd, 1); vis(D); vis(D); await D.avancer(3000); assert.strictEqual(demandes(D), 1, 'un seul essai en cours / dans les 5 min');
});

// ── les gardes dans le code (lecture du source) ──
T('gardes en place : HTML (19 juste après 00s), 01 startSim, 08 simTick, guardian-embed, 00s, 17b, 17', () => {
  const html = rd('AURA8_v118.html'), tok = (html.match(/DOC_V = '(\d{8}[a-z])'/) || [])[1];
  assert.ok(html.indexOf('<script src="js/00s-sentry.js?v=' + tok + '"></script>\n<script src="js/19-cerveau.js?v=' + tok + '"></script>') >= 0, '19 chargé juste après 00s, avant 01 / 08 / 17b');
  const s01 = codeStrict(rd('js/01-chrono-network.js')), i = s01.indexOf('window.startSim = function startSim() {');
  assert.ok(i >= 0 && s01.indexOf('_cv.peutAgir()', i) > i && s01.indexOf('_cv.peutAgir()', i) < s01.indexOf('_gS = window._auraGetGlobalS', i), '01 : la garde est la 1re chose de startSim');
  const s08 = codeStrict(rd('js/08-learning-history-render.js')), j = s08.indexOf('function simTick() {');
  assert.ok(/^function simTick\(\) \{\s*try \{ if \(window\._auraCerveau && !window\._auraCerveau\.peutAgir\(\)\) return; \} catch \(e\) \{\}/.test(s08.slice(j)), '08 : simTick muet d\'abord');
  // [GO GUARDIAN · 06/12/2026] avant : « pas de backup auto en écran » (guardian-embed) ; désormais le backup d'un écran est l'état du SERVEUR (lien direct) ou rien,
  // jamais la copie de l'écran — garde dans guardian-core (abRun et grabFull) ; le comportement est tenu par banc-guardian-serveur.js
  const gc = rd('guardian-core.js');
  assert.ok(/let snap = null, _abSrc = 'live';\n\s*if\(Srv\.ecran\(\)\)\{\n\s*const env = await Srv\.etat\(\);\n\s*if\(!env\) return \{ ok:false, reason: SRV_SANS_LIEN \};/.test(gc), 'guardian-core : backup auto d\'un écran = état du serveur ou rien');
  assert.ok(/async function grabFull\(\)\{\n[^\n]*\n\s*if\(Srv\.ecran\(\)\)\{/.test(gc), 'guardian-core : backup FULL d\'un écran = état du serveur ou rien');
  assert.ok(/environment: force \? 'sonde' : \(window\.__AURA_ROLE === 'serveur' \? 'serveur' : 'tablette'\)/.test(rd('js/00s-sentry.js')), '00s : environnement serveur');
  const s17b = codeStrict(rd('js/17b-pont-direct.js'));
  assert.ok(/if \(busy \|\| !actif \|\| !pat\) return;\n\s*var t = now\(\); if \(cerveauBloque\(\)\) \{ peindre\(\); return; \}/.test(s17b), '17b : cycle gardé, avant tout appel');
  assert.ok(/var r = cerveauBloque\(\) \? \{ st: 200, j: null \} : await envoyerEtat\(\);/.test(s17b), '17b : activer gardé');
  assert.ok(/sur\(o, 'cerveau'/.test(rd('js/17-pont-lecture.js')), '17 : etat.json dit le rôle');
  const s19 = codeStrict(SRC19);
  assert.ok(!/aura_pont|Authorization|github_pat|api\.github\.com/.test(s19), '19 ne connaît ni le PAT, ni GitHub : tout passe par 17b');
  assert.strictEqual((s19.match(/\bfetch\s*\(/g) || []).length, 1, '19 : un seul fetch, celui de serveur/cerveau.json (même origine)');
  assert.strictEqual((s19.match(/\.innerHTML\s*=/g) || []).length, 1, '19 : un seul innerHTML'); assert.ok(!/\.innerHTML\s*=(?!\s*')/.test(s19), '19 : innerHTML en texte fixe');
});

// ── le lanceur du serveur ──
T('lanceur : les migrations « une fois » du code sont toutes jugées (DRAPEAUX ou NON_DRAPEAUX)', () => {
  const L = require('./serveur/aura-serveur.js');
  const sources = fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js')).map(f => rd('js/' + f)).concat([rd('AURA8_v118.html'), rd('guardian-core.js'), rd('guardian-embed.js')]).join('\n');
  const vues = new Set(); for (const m of sources.matchAll(/['"](aura_[a-z0-9_]*?_(?:v\d+|\d{8}(?:_v\d+)?))['"]/g)) vues.add(m[1]);
  const juges = new Set(L.DRAPEAUX.concat(L.NON_DRAPEAUX));
  const oublies = [...vues].filter(k => !juges.has(k));
  assert.deepStrictEqual(oublies, [], 'clé « une fois » nouvelle dans le code : l\'ajouter à DRAPEAUX (migration déjà faite sur la tablette) ou à NON_DRAPEAUX');
  assert.ok(L.DRAPEAUX.includes('aura_permode_reset_v2'), 'sans lui, l\'amorce mettrait les 3 modes en pause');
  L.DRAPEAUX.forEach(k => assert.ok(vues.has(k), k + ' n\'est plus dans le code'));
});
T('lanceur : ordre de l\'amorce (drapeaux et PAT retiré → état écrit et relu → PAT posé) ; rôle avant tout script ; arrêt propre', () => {
  const s = codeStrict(rd('serveur/aura-serveur.js'));
  const a = s.indexOf('async function amorcer()'), b = s.indexOf('\n}', a), am = s.slice(a, b);
  const iDrap = am.indexOf("drapeaux.forEach"), iRetire = am.indexOf("localStorage.removeItem('aura_pont_pat')"), iCharge = am.indexOf('await charger();'),
    iEcrit = am.indexOf('_writeChosenState(snap)'), iRelu = am.indexOf('cyc < snap.cycle'), iPat = am.indexOf("localStorage.setItem('aura_pont_pat', p)");
  assert.ok(iDrap > 0 && iRetire > iDrap && iCharge > iRetire && iEcrit > iCharge && iRelu > iEcrit && iPat > iRelu, 'ordre');
  assert.ok(/sha !== attendu/.test(am), 'backup d\'amorce vérifié par son SHA-256');
  assert.ok(/_chosenStateRefus/.test(am), 'refus de l\'app respecté');
  const o = s.slice(s.indexOf('async function ouvrir()'), s.indexOf('async function fermer()'));
  assert.ok(o.indexOf('addInitScript') > 0 && o.indexOf("'__AURA_ROLE', { value: 'serveur'") > 0, 'rôle posé avant tout script');
  assert.ok(/handleSIGTERM: false/.test(o), 'Chromium ne se ferme pas avant la sauvegarde');
  assert.ok(/d\.dismiss\(\)/.test(o), 'une boîte de dialogue n\'est jamais acceptée');
  assert.ok(/listen\(PORT, '127\.0\.0\.1'/.test(s), 'code servi en local seulement');
  assert.ok(!/closePosition|botAutoMode\s*=|_setModeRunning\(/.test(s), 'le lanceur ne touche ni position, ni AUTO / MANU, ni play / pause');
});
T('serveur/ : cerveau.json lisible, installer.sh sans faute de syntaxe, service, aucun jeton écrit', () => {
  const c = JSON.parse(rd('serveur/cerveau.json')); assert.ok(c.cerveau === 'serveur' || c.cerveau === 'tablette');
  cp.execFileSync('bash', ['-n', path.join(ROOT, 'serveur/installer.sh')]);
  assert.ok(/ExecStart=\/usr\/bin\/node \/opt\/aura\/code\/serveur\/aura-serveur\.js/.test(rd('serveur/aura-serveur.service')));
  assert.ok(/EnvironmentFile=\/etc\/aura\/aura\.env/.test(rd('serveur/aura-serveur.service')));
  for (const f of fs.readdirSync(path.join(ROOT, 'serveur'))) {
    if (!/\.(js|json|sh|yaml|service|md)$/.test(f) || f === 'package-lock.json') continue;
    assert.ok(!/github_pat_[A-Za-z0-9]{20}|gh[pousr]_[A-Za-z0-9]{30}|[0-9a-f]{32}@o\d+\.ingest/.test(rd('serveur/' + f)), 'secret dans serveur/' + f);
  }
  const ci = rd('serveur/cloud-init.yaml');
  ['@@PONT_PAT@@', '@@SENTRY_DSN@@', '@@AMORCE@@', '@@AMORCE_SHA256@@', '@@BRANCHE@@'].forEach(k => assert.ok(ci.includes(k), k));
});

(async () => {
  for (const [name, fn] of TESTS) {
    try { await fn(); pass++; console.log('  ✅ ' + name); }
    catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 4).join('\n     ')); }
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
