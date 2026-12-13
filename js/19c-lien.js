// [GO ÉCRAN VIVANT · 07/12/2026] « veux » (le serveur demande la fiche / la capture de l'écran, 19d) et envoyerEcran (fiche, capt seulement)
// [GO GUARDIAN · 06/12/2026] VERSION 20261206k · + GUARDIAN DU SERVEUR : guardian() (côté serveur) = l'analyse Guardian faite sur la page du serveur (guardian-core rapportCompact) ; la vue porte
// son résumé « gdn » { t, crit, warn, ok } ; côté écran guardianServeur() (message « gdn » du lien) et guardianResume() — lus par guardian-core Core.serveur (bouclier, Guardian complet, backups).
// [GO SYNCHRONISATION · 06/12/2026] VERSION 20261206h · js/19c-lien.js — LE LIEN DIRECT serveur ↔ écrans, côté page (go synchronisation)
// Rams (06/12 18:37) : « Go synchronisation mais je veux encore plus vite — de nos jours cette vitesse n'attire personne ».
// Avant (*app*, aura-pont du 06/12) : l'écran (tablette, téléphone) ne voyait le serveur que par GitHub — synchro = backup complet de 0,93 Mo puis
// RECHARGEMENT, au plus toutes les 5 min et seulement à l'ouverture (laissé ouvert, l'écran restait figé) ; un ordre : 4 à 6 s.
// Le lanceur du serveur (serveur/lien.js) ouvre un tunnel SORTANT (Cloudflare, sans compte) vers un WebSocket chiffré DE BOUT EN BOUT et publie son
// adresse et sa clé publique dans aura-pont (lien.json). CE fichier :
//   • SUR LE SERVEUR (rôle « serveur ») : vue() = ce que l'écran doit voir vivre (walletStore des 3 modes, quelques clés de S, notes des agents,
//     AUTO / MANU, ▶ / ⏸, cycle), lue chaque seconde par le lanceur qui n'envoie que les DIFFÉRENCES ; snap() = l'état complet (même enveloppe que
//     le backup du pont, 17b) pour la synchro complète sans GitHub. Lecture seule : rien n'est écrit dans S.
//   • SUR UN ÉCRAN (19-cerveau : tablette ou téléphone dont serveur/cerveau.json dit « serveur ») : le client. Il lit lien.json par le pont (17b
//     _pont.ecran, chemins permis), ouvre le WebSocket, signe le « bonjour » avec SA clé d'ordres (19b, épinglée), dérive la clé de session (ECDH
//     P-256 éphémère × clé du serveur, HKDF-SHA256, AES-256-GCM, un compteur par sens) ; puis il reçoit la vue (entière, puis en différences) et
//     la POSE sur la copie affichée (S) sans recharger la page, puis la repeint ; les ordres signés (19b) passent par lui (≈ 1 s), sinon par GitHub
//     avec le MÊME ordre (même id : jamais exécuté deux fois) ; la synchro complète (19) aussi.
// Ce que l'écran écrit dans S : walletStore (3 modes), les clés de S de la liste CLES_S, les champs CHAMPS_AG des agents connus, S.cycle — rien
// d'autre (liste fermée, des deux côtés) ; c'est une COPIE : rien ne trade sur un écran (19 : moteur arrêté ; 19b : gestes d'argent = ordres).
// Repli : lien coupé, refusé ou absent → tout repasse par GitHub, comme avant ; l'état du lien est dit dans le bandeau du serveur (19).
(function () {
  'use strict';
  if (typeof window === 'undefined' || window._auraLien) return;

  var V = '20261206k', PROTO = 'aura8-lien-1';
  // [GO ÉCRANS COORDONNÉS · 11/12/2026] Rams (03:34, photos tablette + téléphone) : « GSM et tablette n'est pas coordonné et mis à jour ». Relevé (*app*,
  // aura_ecrans 02:31 UTC) : tablette en 20261211a, téléphone et serveur en 20261211b ; chrono de l'en-tête 599 h (tablette) / 4 h (téléphone) / 660 h (serveur).
  // La vue porte donc en plus : « doc » (la version que le SERVEUR fait tourner) et « ch » (son chrono par mode). Un écran en retard se recharge SEUL (jamais
  // pendant une saisie, 3 essais au plus par version, 90 s entre deux) ; l'en-tête de tout écran montre le chrono du serveur.
  var DOC = (function () { try { var cs = document.currentScript, m = cs && /[?&]v=([0-9]{8}[a-z])\b/.exec(cs.src || ''); return m ? m[1] : null; } catch (e) { return null; } })();
  var RE_DOC = /^[0-9]{8}[a-z]$/, MAJ_CLE = 'aura_ecran_maj', MAJ_ESSAIS = 3, MAJ_ECART = 90000, majVoulue = null, majDite = null;
  var MODES = ['sim', 'paperReal', 'real'];
  // ce que la vue porte en plus de walletStore — LISTE FERMÉE, la même des deux côtés (l'écran n'écrit jamais une clé hors liste)
  var CLES_S = ['chainLog', 'pendingActions', 'proposals', 'paperRealConfig', 'paperRealStats', 'realStatsByPair', 'paperRealActivePairs', 'realActivePairs',
    'paperRealTimeframe', 'realTimeframe', 'profitSplitCaissePct', 'paperRealKillSwitch', 'realKillSwitch', 'paperRealGlobalPauseUntil', 'paperRealConsecLosses',
    'tendance', 'twinByMode', 'decisionCascade', 'brainLog', 'learningHistory', 'reelBitvavo'];   // [GO RÉEL · 07/12/2026] + statut de l'exécuteur Bitvavo (aucun secret)
  CLES_S.push('botDisciples', 'discipleTasks', 'bdRegle');   // [GO DISCIPLES · 11/12/2026] + les sièges, les tâches et la règle bots / disciples : la page Agents d'un écran montre ceux du serveur   // [GO RÉEL · 07/12/2026] + statut de l'exécuteur Bitvavo (aucun secret)
  CLES_S.push('reveilClaude');   // [GO RÉVEIL · 12/12/2026] + statut du réveil de Claude par le lanceur (serveur/reveil.js, aucun secret) : la barre « Réveil de Claude » d'un écran montre celui du serveur
  var CHAMPS_AG = ['score', 'conf', 'fitness', 'streak', 'lastPnl', 'errors', 'corrections', 'learningEvents', 'totalReward', 'mktWallet', 'mktGain', 'mktN', 'lmsrWallet', 'fitnessHistory'];
  var RE_URL = /^https:\/\/[a-z0-9-]{3,80}\.trycloudflare\.com$/, RE_B64U = /^[A-Za-z0-9_-]{43}$/, RE_ID = /^\d{8}-\d{6}-[a-z0-9]{6}$/;
  var RE_JETON = /\b(github_pat_|gh[pousr]_)[A-Za-z0-9_]{6,}/g, RE_TG = /\bbot\d{5,}:[A-Za-z0-9_-]+/g;   // = 17b propre
  var DIR_SRV = 0x53, DIR_ECR = 0x45;
  var POIGNEE_MS = 15000, ORDRE_MS = 30000, SNAP_ATTENTE_MS = 60000, LIEN_LU_MS = 20000, VERIF_MS = 5000, MUET_MS = 15000, DELAI_MIN = 3000, DELAI_MAX = 60000;
  var GDN_CACHE_MS = 10000, GDN_ATTENTE_MS = 90000;   // [GO GUARDIAN · 06/12/2026] analyse du serveur : gardée 10 s là-bas ; attendue 90 s au plus ici (1re analyse de la session : le code est relu)
  var role = (window.__AURA_ROLE === 'serveur') ? 'serveur' : 'tablette';

  function now() { return Date.now(); }
  function txt(x, n) { return String(x === null || x === undefined ? '' : x).slice(0, n || 200); }
  function utf8(s) { return new TextEncoder().encode(s); }
  function b64u(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function deB64u(s) { var b = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '='; var bin = atob(b), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function deB64(s) { var bin = atob(String(s)), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function pubOk(j) { return (j && typeof j === 'object' && j.kty === 'EC' && j.crv === 'P-256' && RE_B64U.test(String(j.x)) && RE_B64U.test(String(j.y))) ? { kty: 'EC', crv: 'P-256', x: String(j.x), y: String(j.y) } : null; }
  function accesseur(k) { try { return Array.isArray(window._WALLET_ACCESSOR_FIELDS) && window._WALLET_ACCESSOR_FIELDS.indexOf(k) >= 0; } catch (e) { return true; } }
  function permise(k) { return CLES_S.indexOf(k) >= 0 && !accesseur(k); }
  // [relecture adverse 06/12] jamais un nom qui touche aux prototypes (pollution de la page de l'écran, qui tient la clé d'ordres) ; on ne marche que sur ses propres clés
  var INTERDITS = ['__proto__', 'constructor', 'prototype'];
  function nomOk(k) { return INTERDITS.indexOf(String(k)) < 0; }
  function propre_(o, k) { return o !== null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k); }

  // ══════════ CÔTÉ SERVEUR : vue() et snap(), appelées par le lanceur (lecture seule) ══════════
  // le filet de 17b (propre) : les secrets de S (17) et toute forme de jeton GitHub / Telegram — le PAT du pont en a la forme (masqué par RE_JETON) ;
  // seul 17b connaît la clé où il vit (banc-pont-direct P36)
  function propre(t) {
    var L = []; try { L = window._pontLecture.secrets(); } catch (e) {}
    if (!Array.isArray(L)) L = [];
    for (var i = 0; i < L.length; i++) if (L[i] && t.indexOf(L[i]) >= 0) t = t.split(L[i]).join('[masqué]');
    return t.replace(RE_JETON, '$1[masqué]').replace(RE_TG, 'bot[masqué]');
  }
  function joueIci(m) { try { return typeof window._isModeRunning === 'function' && !!window._isModeRunning(m); } catch (e) { return false; } }
  function vue() {
    if (role !== 'serveur' || window._stateReady !== true || typeof S === 'undefined' || !S || !S.walletStore) return null;
    var s = {}, ag = {}, play = {};
    CLES_S.forEach(function (k) { if (permise(k) && S[k] !== undefined) s[k] = S[k]; });
    (S.agents || []).forEach(function (a) {
      if (!a || a.id === undefined || a.id === null) return;
      var o = {}; CHAMPS_AG.forEach(function (k) { if (a[k] !== undefined) o[k] = k === 'fitnessHistory' ? (Array.isArray(a[k]) ? a[k].slice(-50) : []) : a[k]; });
      ag[String(a.id)] = o;
    });
    MODES.forEach(function (m) { play[m] = joueIci(m); });
    var ch = {}; try { var cz = window.AuraChrono.state.chronoSeconds; MODES.forEach(function (m) { var x = Number(cz[m]); if (isFinite(x) && x >= 0) ch[m] = Math.floor(x); }); } catch (e) {}
    return propre(JSON.stringify({ v: 1, doc: DOC, ch: ch, t: now(), cycle: S.cycle, auto: S.botAutoMode === true, play: play, gdn: resumeIci(), ws: S.walletStore, s: s, ag: ag }));   // [GO GUARDIAN] gdn : { t, crit, warn, ok } de la dernière analyse du serveur (pastille du bouclier des écrans)
  }
  function snap() {   // la MÊME enveloppe que le backup du pont (17b backup) : la tablette la relit par le même chemin (09b2 _chosenStateRefus / _writeChosenState)
    if (role !== 'serveur' || window._stateReady !== true || typeof window.buildSnapshot !== 'function') return null;
    var sn = window.buildSnapshot(); if (!sn) return null;
    return propre(JSON.stringify({ _type: 'aura_guardian_full', version: 'aura-embed-1', savedAt: new Date().toISOString(), auraCycle: typeof sn.cycle === 'number' ? sn.cycle : null, auraSource: 'lien-direct', auraSavedAt: sn.savedAt || null, aura: sn, guardian: null }));
  }
  // [GO GUARDIAN · 06/12/2026] l'analyse Guardian FAITE SUR LE SERVEUR (guardian-core rapportCompact : les mêmes sondes que le bouclier, sur la page qui
  // décide), pour le bouclier et Guardian complet des écrans ; gardée 10 s (deux écrans, un seul passage), une seule à la fois. Lecture seule.
  var gdnCache = null, gdnVol = null;
  function guardian() {
    var G = window.GuardianCore;
    if (role !== 'serveur' || window._stateReady !== true || !G || typeof G.rapportCompact !== 'function') return Promise.resolve(null);
    if (gdnCache && now() - gdnCache.at >= 0 && now() - gdnCache.at < GDN_CACHE_MS) return Promise.resolve(gdnCache.txt);
    if (gdnVol) return gdnVol;
    gdnVol = Promise.resolve().then(function () { return G.rapportCompact(); })
      .then(function (r) { if (!r || !Array.isArray(r.results)) return null; var t = propre(JSON.stringify(r)); gdnCache = { at: now(), txt: t }; return t; }, function () { return null; })
      .then(function (t) { gdnVol = null; return t; });
    return gdnVol;
  }
  function resumeIci() { try { var G = window.GuardianCore; return (G && typeof G.resumeCompact === 'function') ? G.resumeCompact() : null; } catch (e) { return null; } }

  // ══════════ CÔTÉ ÉCRAN : le client ══════════
  var st = { v: V, etat: 'éteint', url: null, err: null, depuis: 0, vueAt: 0, tt: 0, trames: 0, ops: 0, bases: 0, desync: 0, rendus: 0, ordres: 0, snaps: 0, essais: 0, octets: 0 };
  window._auraLienSt = st;
  var ws = null, K = null, cIn = 0, cOut = 0, file = Promise.resolve(), attente = {}, snapAttente = null, gdnAttente = null, info = null, infoAt = 0, prochain = 0, delai = DELAI_MIN, veutVue = false, f = 0, refuse = false;

  function ecran() { try { var c = window._auraCerveau; return role === 'tablette' && !!c && typeof c.ecran === 'function' && c.ecran() === true; } catch (e) { return false; } }
  function vivant() { return !!(ws && K && st.etat === 'vivant' && ws.readyState === 1); }
  function peindre() { try { var c = window._auraCerveau; if (c && typeof c.peindre === 'function') c.peindre(); } catch (e) {} }

  async function lireLien() {   // lien.json par le pont de l'écran (17b _pont.ecran : chemins permis, le PAT reste caché)
    if (info && now() - infoAt < LIEN_LU_MS) return info;
    var P = window._pont; if (!P || typeof P.ecran !== 'function') throw new Error('pont absent');
    var r = await P.ecran('GET', '/contents/lien.json');
    infoAt = now();
    if (r.st === 404) { info = { url: null }; return info; }
    if (r.st !== 200 || !r.j || typeof r.j.content !== 'string') throw new Error('lien.json : GitHub ' + r.st);
    var j = JSON.parse(P.texteB64(r.j.content)), cle = pubOk(j && j.cle);
    if (!j || j.lien !== 1 || j.proto !== PROTO || !cle) throw new Error('lien.json hors forme');
    // [relecture adverse 06/12, constat 8] clé du serveur ÉPINGLÉE dans serveur/cerveau.json (dépôt du code, même origine) : seule celle-là est acceptée
    var ep = await epingleeServeur();
    if (ep && (ep.x !== cle.x || ep.y !== cle.y)) throw new Error('clé du serveur dans lien.json ≠ clé épinglée (serveur/cerveau.json) : lien REFUSÉ');
    st.cleEpinglee = !!ep;
    if (j.url !== null && !RE_URL.test(String(j.url))) throw new Error('lien.json : adresse hors forme (trycloudflare.com seulement)');
    if (j.url !== null && !/^\/lien\/[A-Za-z0-9_-]{24}$/.test(String(j.chemin))) throw new Error('lien.json : chemin hors forme');
    info = { url: j.url, chemin: j.url === null ? null : String(j.chemin), cle: cle, t: Number(j.t) || 0, v: txt(j.v, 12) };
    return info;
  }

  function epingleeServeur() {   // { x, y } de « lien_cle » dans serveur/cerveau.json, ou null (pas encore épinglée) ; illisible → rejet (pas de lien cette fois)
    return fetch('serveur/cerveau.json?l=' + now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('cerveau.json : HTTP ' + r.status); return r.json(); }).then(function (j) { return pubOk(j && j.lien_cle); });
  }
  // trame : vecteur (12 : sens, 0, 0, 0, compteur 64 bits) + AES-256-GCM (étiquette comprise) ; clair = drapeau (0 JSON, 1 JSON deflate-raw) + octets
  function vecteur(dir, n) { var v = new Uint8Array(12); v[0] = dir; var x = n; for (var i = 11; i >= 4; i--) { v[i] = x % 256; x = Math.floor(x / 256); } return v; }
  async function sceller(objet) {
    var c = utf8(JSON.stringify(objet)), clair = new Uint8Array(c.length + 1); clair.set(c, 1);
    var v = vecteur(DIR_ECR, ++cOut), ch = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: v }, K, clair)), out = new Uint8Array(12 + ch.length);
    out.set(v, 0); out.set(ch, 12); return out;
  }
  async function inflater(u8, mode) { var flux = new Blob([u8]).stream().pipeThrough(new DecompressionStream(mode)); return new Uint8Array(await new Response(flux).arrayBuffer()); }
  async function ouvrir(buf) {
    var b = new Uint8Array(buf); if (b.length < 29) throw new Error('trame trop courte');
    if (b[0] !== DIR_SRV || b[1] || b[2] || b[3]) throw new Error('trame : mauvais sens');
    var n = 0; for (var i = 4; i < 12; i++) n = n * 256 + b[i];
    if (n !== cIn + 1) throw new Error('trame : compteur ' + n + ' ≠ ' + (cIn + 1));
    var c = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, K, b.subarray(12)));
    cIn = n;
    var corps = c[0] === 1 ? await inflater(c.subarray(1), 'deflate-raw') : (c[0] === 0 ? c.subarray(1) : null);
    if (!corps) throw new Error('trame : drapeau inconnu');
    return JSON.parse(new TextDecoder().decode(corps));
  }
  var fileEnvoi = Promise.resolve();   // [relecture N4] chiffrer et envoyer DANS L'ORDRE des compteurs
  function envoyer(objet) {
    var p = fileEnvoi.then(async function () { if (!vivant()) return false; var w = ws, t = await sceller(objet); if (!vivant() || ws !== w) return false; w.send(t); return true; });
    fileEnvoi = p.catch(function () { return false; }); return p;
  }

  function couper(pourquoi) {
    var w = ws; ws = null; K = null; cIn = 0; cOut = 0; veutVue = false;
    if (w) { try { w.onmessage = w.onclose = w.onerror = null; w.close(); } catch (e) {} }
    Object.keys(attente).forEach(function (id) { try { attente[id](null); } catch (e) {} }); attente = {};
    if (snapAttente) { try { snapAttente(null); } catch (e) {} snapAttente = null; }
    if (gdnAttente) { try { gdnAttente(null); } catch (e) {} gdnAttente = null; }
    if (pourquoi) st.err = txt(pourquoi, 160);
    st.etat = 'coupé'; prochain = now() + delai; delai = Math.min(DELAI_MAX, delai * 2); peindre();
  }
  async function brancher() {
    if (!ecran() || ws || document.hidden || now() < prochain || window._stateReady !== true) return;
    if (typeof WebSocket !== 'function' || !window.crypto || !crypto.subtle || typeof DecompressionStream !== 'function') { st.etat = 'impossible sur cet appareil'; prochain = now() + 3600000; peindre(); return; }
    st.essais++; st.etat = 'lecture de l\'adresse'; peindre();
    var L;
    try { L = await lireLien(); } catch (e) { info = null; st.etat = 'pas de lien'; st.err = txt(e && e.message, 140); prochain = now() + 60000; peindre(); return; }
    if (!L.url) { st.etat = 'pas de lien (serveur)'; st.url = null; prochain = now() + 60000; peindre(); return; }
    if (ws) return;
    st.url = L.url; st.etat = 'connexion'; peindre();
    var w; try { w = new WebSocket(L.url.replace(/^https:/, 'wss:') + L.chemin); } catch (e) { info = null; return couper('WebSocket : ' + (e && e.message)); }
    ws = w; w.binaryType = 'arraybuffer';
    var aTemps = setTimeout(function () { if (ws === w && !K) { info = null; couper('pas de poignée de main en ' + POIGNEE_MS / 1000 + ' s'); } }, POIGNEE_MS);
    refuse = false;
    w.onclose = function (ev) { clearTimeout(aTemps); if (ws === w) { if (!K) info = null; var r = refuse; couper(r ? null : 'lien fermé' + (ev && ev.code ? ' (' + ev.code + (ev.reason ? ' : ' + ev.reason : '') + ')' : '')); if (r) { prochain = now() + DELAI_MAX; delai = DELAI_MAX; } } };   // refusé (écran pas appairé, clé pas encore épinglée) : un essai par minute
    w.onerror = function () {};
    w.onmessage = function (ev) { file = file.then(function () { return recevoir(w, L, ev.data); }).catch(function (e) { if (ws === w) couper('trame refusée : ' + txt(e && e.message, 100)); }); };
  }
  async function recevoir(w, L, data) {
    if (ws !== w) return;
    if (typeof data === 'string') {   // en clair : seulement le défi et un refus — jamais après la poignée de main (relecture N3)
      if (K && st.etat === 'vivant') throw new Error('trame en clair après la poignée de main');   // avant le « ok » chiffré : seul un refus est encore permis
      var m = JSON.parse(data);
      if (m && m.t === 'refus') { st.err = 'refusé par le serveur : ' + txt(m.err, 140); refuse = true; return; }
      if (!m || m.t !== 'defi' || m.proto !== PROTO || !RE_B64U.test(String(m.n)) || K) throw new Error('défi hors forme');
      var O = window._auraOrdres; if (!O || typeof O.bonjour !== 'function') throw new Error('module des ordres absent');
      var eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
      var ej = pubOk(await crypto.subtle.exportKey('jwk', eph.publicKey)); if (!ej) throw new Error('clé éphémère');
      var corps = JSON.stringify({ v: 1, lien: 1, n: m.n, e: ej, t: now() });
      var sg = await O.bonjour(corps);
      if (!sg) { st.etat = 'cet écran n\'est pas appairé'; refuse = true; try { w.close(); } catch (e) {} return; }
      var srv = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: L.cle.x, y: L.cle.y, ext: true }, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
      var bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: srv }, eph.privateKey, 256);
      var hk = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
      var k = await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: deB64u(m.n), info: utf8(PROTO) }, hk, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      if (ws !== w) return;
      w.send(JSON.stringify({ t: 'bonjour', corps: corps, cle: sg.cle, sig: sg.sig }));
      K = k; st.etat = 'poignée de main';
      return;
    }
    if (!K) throw new Error('trame chiffrée avant la poignée de main');
    st.octets += data.byteLength || 0;
    var o = await ouvrir(data); st.trames++;
    if (o.t === 'ok') { st.etat = 'vivant'; st.depuis = now(); st.err = null; delai = DELAI_MIN; peindre(); vueVoulue(); return; }
    if (o.t === 'vue') return appliquerVue(o);
    if (o.t === 'rep') { var cb = attente[o.id]; if (cb) { delete attente[o.id]; cb(o.attendre ? null : (typeof o.texte === 'string' ? o.texte : null)); } return; }
    if (o.t === 'snap') { if (snapAttente) { var s = snapAttente; snapAttente = null; s(o); } return; }
    if (o.t === 'gdn') { if (gdnAttente) { var g = gdnAttente; gdnAttente = null; g(o); } return; }
    if (o.t === 'veux') { try { var EV = window._auraEcranVivant; if (EV && typeof EV.veux === 'function') EV.veux(o); } catch (e) {} return; }   // [GO ÉCRAN VIVANT · 07/12/2026] le serveur demande la fiche (et la capture) de cet écran (19d)
  }
  function vueVoulue() {   // la vue seulement quand l'écran est regardé (données mobiles) ; au retour : une vue ENTIÈRE
    var veut = vivant() && !document.hidden;
    if (veut === veutVue) return;
    veutVue = veut;
    envoyer({ t: 'vue', on: veut });
  }

  // ── la vue posée sur la copie affichée ──
  function agents() { var m = {}; try { (S.agents || []).forEach(function (a) { if (a && a.id !== undefined && a.id !== null) m[String(a.id)] = a; }); } catch (e) {} return m; }
  function poserSur(o, k, v) {   // pose en gardant l'objet de la copie (un journal peut porter un relais : 09b2 eventLog)
    var a = o[k];
    if (Array.isArray(a) && Array.isArray(v)) { a.length = 0; for (var i = 0; i < v.length; i++) a.push(v[i]); return; }
    if (a && v && typeof a === 'object' && typeof v === 'object' && !Array.isArray(a) && !Array.isArray(v)) { Object.keys(a).forEach(function (x) { if (!propre_(v, x)) delete a[x]; }); Object.keys(v).forEach(function (x) { if (nomOk(x)) a[x] = v[x]; }); return; }
    o[k] = v;
  }
  function champsAgent(a, v) { if (!a || !v || typeof v !== 'object') return; CHAMPS_AG.forEach(function (k) { if (k in v) a[k] = v[k]; }); }
  function poserBase(d) {
    if (!d || d.v !== 1 || !d.ws || typeof d.ws !== 'object') throw new Error('vue hors forme');
    if (!S.walletStore || typeof S.walletStore !== 'object') S.walletStore = {};
    MODES.forEach(function (m) { var w = d.ws[m]; if (!w || typeof w !== 'object') return; if (!S.walletStore[m] || typeof S.walletStore[m] !== 'object') S.walletStore[m] = {}; Object.keys(w).forEach(function (k) { if (nomOk(k)) S.walletStore[m][k] = w[k]; }); });
    try { if (typeof window._ensureWalletStore === 'function') window._ensureWalletStore(); } catch (e) {}
    Object.keys(d.s || {}).forEach(function (k) { if (permise(k)) poserSur(S, k, d.s[k]); });
    var A = agents(); Object.keys(d.ag || {}).forEach(function (id) { champsAgent(A[id], d.ag[id]); });
    if (typeof d.cycle === 'number' && isFinite(d.cycle)) S.cycle = d.cycle;
    poserChrono(d.ch); versionServeur(d.doc);
  }
  // [GO ÉCRANS COORDONNÉS · 11/12/2026] le chrono de l'en-tête = celui du serveur (01 AuraChrono : l'écran continue de battre entre deux trames)
  function poserChrono(ch, m1) {
    try {
      var cz = window.AuraChrono.state.chronoSeconds; if (!cz) return;
      if (m1 !== undefined) { if (MODES.indexOf(m1) >= 0 && typeof ch === 'number' && isFinite(ch) && ch >= 0) cz[m1] = Math.floor(ch); return; }
      if (!ch || typeof ch !== 'object') return;
      MODES.forEach(function (m) { var x = ch[m]; if (typeof x === 'number' && isFinite(x) && x >= 0) cz[m] = Math.floor(x); });
    } catch (e) {}
  }
  // la version du serveur : plus récente que celle de cet écran → l'écran se recharge seul (essayerMaj, à chaque trame)
  function versionServeur(doc) { majVoulue = (DOC && typeof doc === 'string' && RE_DOC.test(doc) && doc > DOC) ? doc : null; }
  function essayerMaj() {
    if (!majVoulue || !ecran()) return false;
    var a = null; try { a = document.activeElement; } catch (e) {}
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(String(a.tagName))) return false;   // jamais pendant une saisie (clé Bitvavo, mise, montant)
    var j = null; try { j = JSON.parse(localStorage.getItem(MAJ_CLE) || 'null'); } catch (e) {}
    if (!j || j.doc !== majVoulue) j = { doc: majVoulue, n: 0, t: 0 };
    if (j.n >= MAJ_ESSAIS) {   // la page publiée n'a pas (encore) cette version : dit une fois, sans boucle
      if (majDite !== majVoulue) { majDite = majVoulue; try { if (typeof showToast === 'function') showToast('🖥 le serveur est en ' + majVoulue + ', cet écran reste en ' + DOC + ' : relance l\'app', 8000, 'warn'); } catch (e) {} }
      return false;
    }
    if (now() - (Number(j.t) || 0) < MAJ_ECART) return false;
    j.n++; j.t = now();
    try { localStorage.setItem(MAJ_CLE, JSON.stringify(j)); } catch (e) { return false; }   // sans mémoire de l'essai : pas de rechargement (jamais de boucle)
    try { if (typeof showToast === 'function') showToast('🔄 nouvelle version du serveur (' + majVoulue + ') : cet écran se met à jour', 3000, 'info'); } catch (e) {}
    majVoulue = null;
    setTimeout(function () { try { location.reload(); } catch (e) {} }, 1200);
    return true;
  }
  // une opération (serveur/lien.js diff) → sa cible dans la copie ; faux = la copie n'est plus celle que le serveur croit : vue entière redemandée
  function appliquerOp(op, A) {
    var p = op && op.p; if (!Array.isArray(p) || !p.length) return false;
    if (!p.every(nomOk)) return true;   // ignorée, jamais appliquée
    var r = p[0], o, reste;
    if (r === 'ws') { if (p.length < 2 || MODES.indexOf(p[1]) < 0) return false; if (p.length === 2) { if (!('v' in op) || !op.v || typeof op.v !== 'object') return false; S.walletStore[p[1]] = op.v; return true; } o = S.walletStore[p[1]]; reste = p.slice(2); }
    else if (r === 's') { if (p.length < 2) return false; if (!permise(p[1])) return true; if (p.length === 2) { if (op.x) { delete S[p[1]]; return true; } if ('v' in op) { poserSur(S, p[1], op.v); return true; } } o = S; reste = p.slice(1); }
    else if (r === 'ag') { if (p.length < 2) return false; var a = A[String(p[1])]; if (!a) return true; if (p.length === 2) { if ('v' in op) champsAgent(a, op.v); return true; } if (CHAMPS_AG.indexOf(p[2]) < 0) return true; o = a; reste = p.slice(2); }
    else if (r === 'cycle') { if (typeof op.v === 'number' && isFinite(op.v)) S.cycle = op.v; return true; }
    else if (r === 'ch') { if ('v' in op) { if (p.length === 1) poserChrono(op.v); else if (p.length === 2) poserChrono(op.v, p[1]); } return true; }   // [GO ÉCRANS COORDONNÉS]
    else if (r === 'doc') { if ('v' in op) versionServeur(op.v); return true; }
    else return true;   // t, v, auto, play : lus après la trame (suivre)
    if (!o || typeof o !== 'object' || !reste.length) return false;
    for (var i = 0; i < reste.length - 1; i++) { if (!propre_(o, reste[i])) return false; o = o[reste[i]]; }
    var k = reste[reste.length - 1]; if (o === null || typeof o !== 'object') return false;
    if (op.x) { delete o[k]; return true; }
    if ('v' in op) { o[k] = op.v; return true; }
    var L = o[k]; if (!Array.isArray(L) || L.length !== op.o) return false;
    if (op.k) return true;   // longueur vérifiée : les opérations par indice qui suivent tombent juste
    if (Array.isArray(op.ap)) { L.splice(0, op.sh | 0); for (var j = 0; j < op.ap.length; j++) L.push(op.ap[j]); return true; }
    if (Array.isArray(op.un)) { L.unshift.apply(L, op.un); L.length = op.n; return true; }
    return false;
  }
  var dernier = { auto: null, play: {}, gdn: null, gdnAt: 0 };   // ce que la dernière trame disait (les différences ne portent que ce qui change)
  function resumeOk(g) { return (g && typeof g === 'object' && !Array.isArray(g)) ? { t: Number(g.t) || 0, crit: Number(g.crit) || 0, warn: Number(g.warn) || 0, ok: Number(g.ok) || 0 } : null; }
  function opGdn(op) {   // [GO GUARDIAN · 06/12/2026] le résumé Guardian du serveur : { t, crit, warn, ok } — jamais écrit dans S
    var p = op.p;
    if (p.length === 1) { dernier.gdn = op.x ? null : ('v' in op ? resumeOk(op.v) : dernier.gdn); return; }
    if (p.length === 2 && 'v' in op && ['t', 'crit', 'warn', 'ok'].indexOf(String(p[1])) >= 0) { var g = dernier.gdn || { t: 0, crit: 0, warn: 0, ok: 0 }; g[p[1]] = Number(op.v) || 0; dernier.gdn = g; }
  }
  function appliquerVue(o) {
    if (!ecran() || window._stateReady !== true || typeof S === 'undefined' || !S) return;
    if (o.base) { poserBase(o.d); st.bases++; dernier.auto = o.d.auto; dernier.play = Object.assign({}, o.d.play || {}); dernier.gdn = resumeOk(o.d.gdn); }
    else {
      if (!st.bases) return redemander();
      var A = agents(), ops = Array.isArray(o.p) ? o.p : [];
      for (var i = 0; i < ops.length; i++) {
        var op = ops[i];
        if (op && Array.isArray(op.p) && op.p[0] === 'auto' && 'v' in op) dernier.auto = op.v;
        if (op && Array.isArray(op.p) && op.p[0] === 'play' && op.p.length === 2 && 'v' in op) dernier.play[op.p[1]] = op.v;
        if (op && Array.isArray(op.p) && op.p[0] === 'gdn') opGdn(op);
        if (!appliquerOp(op, A)) { st.desync++; st.dernierDesync = txt(JSON.stringify(op.p), 120) + (op.o !== undefined ? ' o=' + op.o : ''); (st.desyncs = st.desyncs || []).push(st.dernierDesync); if (st.desyncs.length > 8) st.desyncs.shift(); return redemander(); }
        if (st.poids) { var cle = op.p.slice(0, 5).map(function (x) { return /\//.test(String(x)) ? '*' : (typeof x === 'number' ? '#' : x); }).join('.'); st.poids[cle] = (st.poids[cle] || 0) + JSON.stringify(op).length; }
      }
      st.ops += ops.length;
    }
    st.vueAt = now(); st.tt = Number(o.tt) || now();
    if (essayerMaj()) return;   // [GO ÉCRANS COORDONNÉS] écran en retard d'une version : il se recharge
    suivre(); rendre(); peindre();
  }
  function redemander() { veutVue = false; vueVoulue(); }
  function suivre() {   // AUTO / MANU, ▶ / ⏸ et le bandeau : ce que dit le serveur, maintenant
    try {
      var cs = window._auraCerveauSt, pf = function (m) { var w = S.walletStore[m] || {}; try { return typeof window._computePortfolio === 'function' ? window._computePortfolio(w) : (Number(w.cashAccount) || 0) + (Number(w.tradingAccount) || 0); } catch (e) { return null; } };
      if (cs) {
        var un = function (m) { var w = S.walletStore[m] || {}; return { pf: pf(m), trades: Number(w.totalTrades) || 0, pos: Array.isArray(w.openPositions) ? w.openPositions.length : 0, play: dernier.play[m] === true }; };
        var ancien = cs.serveur || {};
        cs.serveur = { t: st.tt, doc: ancien.doc || null, role: 'serveur', cycle: S.cycle, auto: dernier.auto === true ? true : (dernier.auto === false ? false : null), sim: un('sim'), paperReal: un('paperReal'), real: un('real'), lien: true };
        cs.serveurAt = now(); cs.serveurErr = null;
      }
      var O = window._auraOrdres;
      if (O && typeof O.suivreAuto === 'function' && typeof dernier.auto === 'boolean' && S.botAutoMode !== dernier.auto) O.suivreAuto(dernier.auto);
      if (O && typeof O.bouton === 'function') O.bouton();
    } catch (e) {}
  }
  // [GO CARTES AA · 13/12/2026] + ac2SparkTous à chaque trame (1 s) : la courbe de prix des cartes paires suit le prix en direct (09f3 _ac2Spark : repeinte seulement si un prix a bougé)
  var RENDUS = [   // la page affichée, comme le fait 08 simTick sur le cerveau (cadences comprises) ; [page, tous les n trames, fonctions]
    [0, 1, ['renderHomePrices', 'updateMarketMood', 'updateActionBricks', 'ac2SparkTous']], [0, 2, ['renderPositions', 'renderActionsGrid', 'renderPairPnl', 'updatePairBricks', 'updateManBricks', '_updateAutoBarCounters']],
    [0, 4, ['renderHome', 'updateFiscalMini', 'ac2UpdateXIndTous']], [0, 5, ['drawSparkline']],   // [GO ÉCRANS MIROIR · 13/12/2026] + la carte « Paramètres & Analyse » (09f3), comme 08 tous les 4 battements [1, 1, ['patchAgentCards']], [1, 5, ['renderAgents']], [2, 2, ['renderMarket']],
    [3, 2, ['patchGovCards']], [4, 5, ['renderChain']], [-1, 2, ['_updateCloseAllBadge']], [-1, 10, ['_chainBadge']]];
  function rendre() {
    if (document.hidden) return;
    f++;
    var pg = S.currentPage;
    RENDUS.forEach(function (r) {
      if ((r[0] !== -1 && r[0] !== pg) || f % r[1]) return;
      r[2].forEach(function (n) { try { if (typeof window[n] === 'function') window[n](); } catch (e) {} });
    });
    try { if (pg === 5 && f % 3 === 0 && typeof window.renderFiscal === 'function') { var tb = document.querySelector('[id^="ftab-"].active'); window.renderFiscal(tb ? tb.id.replace('ftab-', '') : 'global'); } } catch (e) {}
    try { var cpm = document.getElementById('closePositionsModal'); if (cpm && cpm.style.display === 'flex' && typeof window.renderClosePositionsList === 'function') window.renderClosePositionsList(); } catch (e) {}
    st.rendus++;
  }

  // ── ce que 19b et 19 demandent au lien ──
  function ordre(id, fichier) {   // → texte de la réponse du serveur, ou null (lien absent, coupé, page pas prête, trop long) : l'appelant passe alors par GitHub, MÊME ordre
    if (!vivant() || !RE_ID.test(String(id)) || typeof fichier !== 'string') return Promise.resolve(null);
    return new Promise(function (ok) {
      var fini = false, fin = function (v) { if (fini) return; fini = true; clearTimeout(to); delete attente[id]; ok(v); };
      var to = setTimeout(function () { fin(null); }, ORDRE_MS);
      attente[id] = fin; st.ordres++;
      envoyer({ t: 'ordre', id: id, texte: fichier }).then(function (b) { if (!b) fin(null); }, function () { fin(null); });
    });
  }
  function etatComplet() {   // → l'enveloppe du serveur (objet), ou null : 19 passe alors par GitHub
    if (!vivant() || snapAttente) return Promise.resolve(null);
    return new Promise(function (ok) {
      var to = setTimeout(function () { if (snapAttente) { snapAttente = null; ok(null); } }, SNAP_ATTENTE_MS);
      snapAttente = function (o) {
        clearTimeout(to);
        if (!o || typeof o.gz !== 'string') { if (o && o.err) st.err = txt(o.err, 140); return ok(null); }
        inflater(deB64(o.gz), 'gzip').then(function (u8) { st.snaps++; ok(JSON.parse(new TextDecoder().decode(u8))); }, function () { ok(null); });
      };
      envoyer({ t: 'snap' }).then(function (b) { if (!b && snapAttente) { clearTimeout(to); snapAttente = null; ok(null); } });
    });
  }
  // [GO GUARDIAN · 06/12/2026] ce que Guardian d'un écran lit du serveur (guardian-core Core.serveur) : l'analyse faite LÀ-BAS, et son résumé porté par la vue
  function guardianServeur() {   // → { v, t, mode, doc, crit, warn, ok, info, n, results: [...] } ou null (lien absent, coupé, serveur pas prêt)
    if (!vivant() || gdnAttente) return Promise.resolve(null);
    return new Promise(function (ok) {
      var to = setTimeout(function () { if (gdnAttente) { gdnAttente = null; ok(null); } }, GDN_ATTENTE_MS);
      gdnAttente = function (o) {
        clearTimeout(to);
        if (!o || typeof o.r !== 'string') { if (o && o.err) st.err = txt(o.err, 140); return ok(null); }
        var r = null; try { r = JSON.parse(o.r); } catch (e) { r = null; }
        st.gdns = (st.gdns || 0) + 1;
        ok(r && typeof r === 'object' && Array.isArray(r.results) ? r : null);
      };
      envoyer({ t: 'gdn' }).then(function (b) { if (!b && gdnAttente) { clearTimeout(to); gdnAttente = null; ok(null); } });
    });
  }
  function guardianResume() { return (vivant() && dernier.gdn) ? Object.assign({}, dernier.gdn) : null; }
  function texteEtat() {   // pour le bandeau (19)
    if (st.etat === 'vivant') { var a = st.vueAt ? Math.round((now() - st.vueAt) / 1000) : null; return '⚡ en direct' + (a !== null ? (a > MUET_MS / 1000 ? ' · ⚠ muet depuis ' + a + ' s' : '') : ' · branché'); }
    return 'lien direct : ' + st.etat + (st.err ? ' (' + st.err + ')' : '') + ' · repli GitHub';
  }

  window._auraLien = Object.freeze({ maj: function (doc) { versionServeur(doc); return essayerMaj(); },   // [GO TOUS LES APPAREILS · 11/12/2026] appelé par 19 (etat.json) quand le lien ne vit pas
    V: V, PROTO: PROTO, CLES_S: CLES_S.slice(), CHAMPS_AG: CHAMPS_AG.slice(), vue: vue, snap: snap, vivant: vivant, ordre: ordre, etatComplet: etatComplet, texteEtat: texteEtat,
    guardian: guardian, guardianServeur: guardianServeur, guardianResume: guardianResume,
    // [GO ÉCRAN VIVANT · 07/12/2026] 19d n'envoie que sa fiche et sa capture (types fermés : jamais un ordre, une vue ni une synchro par ce chemin)
    envoyerEcran: function (objet) { return (objet && (objet.t === 'fiche' || objet.t === 'capt') && vivant()) ? envoyer({ t: objet.t, f: objet.f, id: objet.id, i: objet.i, n: objet.n, w: objet.w, h: objet.h, d: objet.d, err: objet.err }) : Promise.resolve(false); },
    appliquerOp: appliquerOp, poserBase: poserBase, couper: function () { couper('coupé à la main'); }, brancher: brancher, relancer: function () { if (ws) couper(null); prochain = 0; delai = DELAI_MIN; return brancher(); } });
  if (role === 'tablette') {
    setInterval(function () { try { if (ecran()) { if (!ws) brancher(); else vueVoulue(); if (vivant() && st.vueAt && now() - st.vueAt > 3 * MUET_MS && veutVue) couper('serveur muet'); } else if (ws) couper('cet appareil n\'est plus un écran'); } catch (e) {} }, VERIF_MS);
    try { document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { prochain = 0; delai = DELAI_MIN; brancher(); } vueVoulue(); }); } catch (e) {}
  }
})();
