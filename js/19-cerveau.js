// [GO GUARDIAN · 06/12/2026] VERSION 20261206k · retraits de la demande et de la réponse ATTENDUS (et repris sur conflit) avant le rechargement — 15 demandes restaient
//   dans aura-pont et bloquaient le connecteur ; au lancement, le lien direct est attendu 8 s avant le repli GitHub (un backup de 1 Mo de moins dans aura-pont à chaque ouverture).
// [GO ÉCRAN TÉLÉPHONE · 06/12/2026] VERSION 20261206g · capture du téléphone de Rams (17:33) : bandeau trop haut et texte faux (« tout autre geste
// d'argent est refusé » — faux depuis 20261206e/f : réglages, transferts, injections partent aussi) → texte court et juste, bandeau compact ;
// carte « Capital engagé » à $0 sur l'écran (07 renderHomePrices n'est appelée que par 08 simTick, muet sur un écran) → rendu léger de
// l'accueil toutes les 2 s sur l'écran (affichage seulement : rien ne trade, rien ne part au serveur).
// [BANDEAU DANS OUTILS · 06/12/2026 21:39] VERSION 20261206j · Rams : « la bande AURA tourne sur le serveur, ceci est un écran : déplace-la dans Outils avancés, bien
// rangée avec le reste » → le bandeau vit dans Outils Avancés › onglet « 🖥 Serveur » (#outilsServeur, onglet montré sur un écran seulement), plus en haut de l'accueil ;
// mêmes éléments, mêmes id (19b, 19c, bancs) ; page sans ce panneau (ancienne coquille) : sous l'en-tête comme avant.
// [GO SYNCHRONISATION · 06/12/2026] VERSION 20261206h · LIEN DIRECT (19c) : la synchro complète passe d'abord par lui (état du serveur en quelques secondes, sans
// GitHub) ; tant qu'il vit, l'écran reçoit la vue chaque seconde — la synchro automatique (rechargement) ne revient qu'après 6 h ; le bandeau dit « en direct »
// et l'âge en secondes ; etat.json (5 min) n'écrase jamais une vue plus fraîche.
// [GO TÉLÉCOMMANDE · 06/12/2026] VERSION 20261206d · l'écran se SYNCHRONISE seul avec le serveur (accord donné une fois) : à l'ouverture et au retour sur l'app
// [SERVEUR · 05/12/2026] VERSION 20261205a · js/19-cerveau.js — UN SEUL CERVEAU (go serveur)
// AURA tourne 24 h/24 sur un serveur loué (serveur/aura-serveur.js : CETTE page, sans écran, dans Chromium). Deux cerveaux à la fois, ce
// serait deux histoires qui divergent et deux écrivains de etat.json dans aura-pont. Ce module dit qui décide :
//   • le RÔLE de cette page : « serveur » si le lanceur l'a posé avant tout script (window.__AURA_ROLE), sinon « tablette » ;
//   • le CERVEAU désigné : serveur/cerveau.json du dépôt du code, lu à la même origine que la page (GitHub Pages pour la tablette) au
//     lancement, toutes les 5 min et au retour au premier plan ; le dernier avis LU est gardé (localStorage « aura_cerveau ») ;
//   • une tablette dont le cerveau désigné est le serveur = ÉCRAN : le moteur ne bat pas (01 startSim refusé, 08 simTick muet), le pont
//     n'écrit ni ne sert rien (17b), le backup Guardian est celui du SERVEUR par le lien direct, sinon aucun (guardian-core, go guardian 06/12) ; un bandeau montre l'état du serveur (etat.json
//     d'aura-pont, lu PAR le pont de la tablette : 17b _pont.ecran) ; « Afficher l'état du serveur » = un backup demandé au serveur par le pont
//     (commande « backup » de la liste fermée), écrit à la place de l'état de la tablette par le chemin des restaurations (09b2
//     _writeChosenState, après une confirmation qui dit ce qui change), puis rechargement ;
//   • tant que l'avis n'est pas connu (lancement hors ligne sans avis gardé), la tablette ne démarre pas le moteur ; 15 s sans réponse
//     = « tablette » (le comportement d'avant), sans le garder.
// Rien n'est remis à zéro : le battement est arrêté SANS stopSim (les drapeaux play / pause des modes ne bougent pas) ; quand l'avis
// redevient « tablette », le moteur repart là où les drapeaux le disent.
// Ce module ne connaît PAS le PAT du pont (17b seul le tient — banc-pont-direct P36) : il passe par window._pont.ecran, que 17b n'ouvre qu'à
// une tablette écran et sur des chemins fermés (lire etat.json, une réponse, un backup ; déposer / retirer une demande).
// Tout ce qui vient d'aura-pont est une DONNÉE : affichée par textContent, nombres relus par Number().
// [SERVEUR PHASE 2 · 05/12/2026] le bandeau dit aussi AUTO / MANU et ▶ / ⏸ de chaque mode DU SERVEUR (etat.json : 17 « auto », modes.play) et
// porte la ligne des ORDRES SIGNÉS (19b-ordres : AUTO / MANU, ▶ / ⏸, ✕, fiche MAN partent au serveur) ; lireServeur est ouvert à 19b (relu après un ordre).
// [GO TÉLÉCOMMANDE · 06/12/2026] Rams : « je dois pouvoir gérer de ma tablette et téléphone tout ce que je veux ». SYNCHRO AUTOMATIQUE de l'écran : la copie de
// l'écran n'est qu'une copie (le serveur est le cerveau) ; Rams donne son accord UNE fois (CLAUDE.md 9 : la boîte dit ce qui change, gardé dans
// localStorage « aura_synchro » = oui / non), puis l'état du serveur remplace celui de l'écran SANS autre confirmation — au lancement (état prêt) et au
// retour au premier plan, au plus toutes les 5 min (« aura_synchro_at », posé AVANT l'essai : pas de boucle de rechargement, pas d'acharnement si le
// serveur ne répond pas) ; même chemin que le bouton (backup par le pont, enveloppe vérifiée, 09b2 _writeChosenState, rechargement). Un échec
// automatique ne fait pas de toast (bandeau seulement). Bouton « Synchro auto » : marche / arrêt. Jamais sur le serveur ni sur une tablette cerveau.
(function () {
  'use strict';
  if (typeof window === 'undefined' || window._auraCerveau) return;

  var V = '20261205a';
  var LS_AVIS = 'aura_cerveau';
  var CONF = 'serveur/cerveau.json';
  var RELIRE_MS = 300000, INCONNU_MS = 15000, BANDEAU_MS = 60000, T_RESEAU = 20000, T_BACKUP = 240000, PAS_MS = 5000;
  var RE_FICHIER = /^backups\/aura_guardian_full_\d{8}-\d{6}\.json(\.gz)?$/;
  var LS_SYNC = 'aura_synchro', LS_SYNC_AT = 'aura_synchro_at', SYNC_MS = 300000, SYNC_VIVANT_MS = 21600000;   // [GO TÉLÉCOMMANDE · 06/12/2026] · [GO SYNCHRONISATION] 6 h quand le lien vit
  var role = (window.__AURA_ROLE === 'serveur') ? 'serveur' : 'tablette';

  // état PUBLIC (objet simple, relu par 17-pont-lecture sans rien appeler)
  var st = { v: V, role: role, avis: null, source: null, luAt: 0, err: null, ecran: false, serveur: null, serveurAt: 0, serveurErr: null, miroir: null };
  window._auraCerveauSt = st;

  function now() { return Date.now(); }
  function txt(x, n) { return String(x === null || x === undefined ? '' : x).slice(0, n || 200); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function valide(a) { return a === 'serveur' || a === 'tablette'; }
  function ecran() { return role === 'tablette' && st.avis === 'serveur'; }
  function peutAgir() { return role === 'serveur' || (st.avis !== null && st.avis !== 'serveur'); }   // moteur et pont : jamais sur une tablette écran, ni avant l'avis
  function toast(m, ms, niv) { try { if (typeof window.showToast === 'function') window.showToast(m, ms || 4000, niv || 'info'); } catch (e) {} }

  // ── le moteur : arrêté sans toucher aux drapeaux des modes ; relancé comme le fait 01 au retour au premier plan ──
  function arreterMoteur() {
    try {
      var s = window._auraSimState;
      if (s && s.interval) { clearInterval(s.interval); s.interval = null; }
      if (s) s.running = false;
      try { (new Function('try{_simRunning=false;_simInterval=null}catch(e){}'))(); } catch (e) {}
      var O = window._auraOrdres;   // [GO SYNCHRONISATION · 06/12 21:00] le bouton montre le mode sur le SERVEUR (19b), plus ▶ forcé
      if (O && typeof O.bouton === 'function' && ecran()) O.bouton(); else if (typeof window._auraUpdateBtn === 'function') window._auraUpdateBtn(false);
    } catch (e) {}
  }
  function relancerMoteur() {
    try {
      if (!peutAgir() || window._stateReady !== true || typeof window.startSim !== 'function') return;
      var s = window._auraSimState; if (s && s.running && s.interval) return;
      var veut = typeof window._isModeRunning === 'function' && ['sim', 'paperReal', 'real'].some(function (m) { return !!window._isModeRunning(m); });
      if (veut) window.startSim();
    } catch (e) {}
  }

  // ── l'avis ──
  function appliquer(a, source, garder) {
    if (!valide(a)) return;
    var avant = st.avis, ecranAvant = ecran();
    st.avis = a; st.source = source; st.luAt = now(); st.err = null;
    if (garder) lsSet(LS_AVIS, a);
    st.ecran = ecran();
    if (st.ecran && !ecranAvant) { arreterMoteur(); poserBandeau(); lireServeur(); toast('🖥 AURA tourne sur le serveur : cette tablette est un écran', 6000, 'info'); }
    else if (!st.ecran && (ecranAvant || avant === null)) { retirerBandeau(); relancerMoteur(); }
    peindre();
  }
  function lireAvis() {
    if (role !== 'tablette') return Promise.resolve();
    var ac = null; try { ac = new AbortController(); } catch (e) {}
    var to = setTimeout(function () { try { if (ac) ac.abort(); } catch (e) {} }, T_RESEAU);
    return fetch(CONF + '?t=' + now(), { cache: 'no-store', signal: ac ? ac.signal : undefined }).then(function (r) {
      if (r.status === 404) return { cerveau: 'tablette', _absent: true };   // pas de fichier = pas de serveur désigné
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      clearTimeout(to);
      var a = j && typeof j === 'object' ? j.cerveau : null;
      if (!valide(a)) { st.err = 'cerveau.json illisible'; peindre(); return; }
      appliquer(a, j._absent ? 'dépôt (fichier absent)' : 'dépôt', true);
    }, function (e) { clearTimeout(to); st.err = 'avis non lu : ' + txt(e && e.message, 80); peindre(); });
  }

  // ── le serveur vu par aura-pont : par le pont de la tablette (17b _pont.ecran), qui garde le PAT ──
  function gh(methode, chemin, corps) {   // → { st, j } (JSON relu par 17b) ; rejet : réseau, pont coupé, ou chemin refusé
    var P = window._pont;
    if (!P || typeof P.ecran !== 'function') return Promise.reject(new Error('pont absent'));
    return P.ecran(methode, chemin, corps);
  }
  function b64(s) { var b = new TextEncoder().encode(s), o = ''; for (var i = 0; i < b.length; i += 24576) o += String.fromCharCode.apply(null, b.subarray(i, i + 24576)); return btoa(o); }
  function octets(s) { var bin = atob(String(s).replace(/\s+/g, '')), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function deB64(s) { return new TextDecoder().decode(octets(s)); }
  function lireServeur() {
    if (!ecran()) return Promise.resolve();
    return gh('GET', '/contents/etat.json').then(function (r) {
      if (r.st !== 200 || !r.j || typeof r.j.content !== 'string') throw new Error('GitHub ' + r.st + (r.st === 401 ? ' (PAT expiré ou révoqué)' : ''));
      var j = JSON.parse(deB64(r.j.content)), m = (j && j.modes && typeof j.modes === 'object') ? j.modes : {};
      var un = function (k) { var x = m[k]; return (x && typeof x === 'object') ? { pf: Number(x.portefeuille), trades: Number(x.trades), pos: Number(x.nPos) || 0, play: x.play === true } : null; };
      var lu = { t: Number(j.t) || 0, doc: txt(j.doc, 12), role: txt(j.cerveau && j.cerveau.role, 12), cycle: Number(j.cycle) || 0, auto: j.auto === true ? true : (j.auto === false ? false : null), sim: un('sim'), paperReal: un('paperReal'), real: un('real') };
      if (st.serveur && st.serveur.lien && st.serveur.t >= lu.t) st.serveur.doc = lu.doc; else st.serveur = lu;
      // [GO TOUS LES APPAREILS · 11/12/2026] Rams : « tout ce que tu fais doit être mis à jour sur tous les appareils » — même sans lien direct (etat.json par
      // GitHub), un écran en retard d'une version se recharge seul (19c maj : mêmes gardes — saisie, 3 essais, 90 s)
      try { var _Lm = window._auraLien; if (_Lm && typeof _Lm.maj === 'function' && typeof lu.doc === 'string') _Lm.maj(lu.doc); } catch (e) {}   // [GO SYNCHRONISATION · 06/12/2026] la vue du lien (19c) est plus fraîche : etat.json ne donne que la version
      st.serveurAt = now(); st.serveurErr = null; peindre();
    }).catch(function (e) { st.serveurErr = txt(e && e.message, 120); peindre(); });
  }

  // ── « Afficher l'état du serveur » : backup demandé au serveur par le pont, écrit par le chemin des restaurations ──
  function idDemande() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }, r = ''; for (var i = 0; i < 6; i++) r += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36));
    return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + '-' + r; }
  function attendre(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function gunzip(buf) {
    if (typeof DecompressionStream !== 'function') throw new Error('décompression indisponible sur cet appareil');
    var flux = new Response(buf).body.pipeThrough(new DecompressionStream('gzip'));
    return await new Response(flux).text();
  }
  // [GO GUARDIAN · 06/12/2026] retrait ATTENDU et repris : avant, les deux retraits partaient sans être attendus, la page se rechargeait 300 ms après et
  // un DELETE sur deux se perdait (conflit de commit ou requête coupée) — 15 demandes « backup » restées dans aura-pont (*app* 06/12 21:08 UTC),
  // le connecteur refusait alors tout (« 15 demandes attendent déjà »). Ici : un retrait après l'autre, sha relu et 3 essais si GitHub dit conflit.
  async function retirer(chemin, sha) {
    for (var k = 0; k < 3; k++) {
      try {
        if (!sha) { var g = await gh('GET', chemin); if (g.st === 404) return true; sha = g.st === 200 && g.j ? g.j.sha : null; }
        if (!sha) return false;
        var d = await gh('DELETE', chemin, { message: 'ménage de la tablette', sha: sha });
        if (d.st === 200 || d.st === 404) return true;
        await attendre(600 * (k + 1));   // 409 : un autre commit est passé sur la branche au même instant — même fichier, même sha : on reprend
      } catch (e) { await attendre(600 * (k + 1)); }
    }
    return false;
  }
  var LIEN_ATTENTE_MS = 8000, LIEN_EN_ROUTE = ['éteint', 'lecture de l\'adresse', 'connexion', 'poignée de main'];
  async function attendreLien(Ln) {   // [GO GUARDIAN · 06/12/2026] au lancement, le lien naît 1,5 à 3 s après l'état (*test*, sonde du lien) : on l'attend 8 s au plus avant GitHub
    if (!Ln || typeof Ln.vivant !== 'function' || Ln.vivant()) return;
    try { if (typeof Ln.brancher === 'function') Ln.brancher(); } catch (e) {}
    var fin = now() + LIEN_ATTENTE_MS;
    while (now() < fin && !Ln.vivant()) { var e0 = window._auraLienSt && window._auraLienSt.etat; if (LIEN_EN_ROUTE.indexOf(e0) < 0) return; await attendre(250); }
  }
  async function afficherServeur(auto) {   // auto === true : synchro automatique (accord donné une fois) — ni confirmation, ni toast d'échec
    if (!ecran() || st.miroir === 'en cours') return;
    auto = auto === true;
    var fail = function (m) { st.miroir = '⛔ ' + m; peindre(); if (!auto) toast('⛔ ' + m, 6000, 'warn'); };
    st.miroir = 'en cours'; peindre();
    var id = idDemande();
    // [GO CORRECTION · 06/12/2026] chaque sortie retire ce qui a été déposé (finally) — *app* aura-pont 06/12 22:13 UTC : demande de la tablette SERVIE
    // (réponse et backup écrits en 15 s) mais jamais retirée ; plusieurs sorties (« backup introuvable / illisible », état refusé, réseau) partaient sans
    // retrait. Demandes et réponses restées : le connecteur 1.0 refusait tout, le ménage du serveur n'en retire que 40 par heure.
    var depose = { dem: null, rep: null };
    try {
      // [GO SYNCHRONISATION · 06/12/2026] le lien direct d'abord (19c : l'état complet du serveur en quelques secondes, sans GitHub) ; null → GitHub, comme avant
      var Ln = window._auraLien, envL = null;
      await attendreLien(Ln);
      if (Ln && typeof Ln.vivant === 'function' && Ln.vivant()) { try { envL = await Ln.etatComplet(); } catch (e) { envL = null; } }
      if (envL) {
        var snapL = envL._type === 'aura_guardian_full' ? envL.aura : null;
        var refusL = typeof window._chosenStateRefus === 'function' ? window._chosenStateRefus(snapL) : 'restauration indisponible';
        if (refusL) return fail('état du serveur refusé : ' + refusL);
        var ditL = typeof window._chosenStateText === 'function' ? window._chosenStateText(snapL) : '';
        st.miroir = null; peindre();
        if (!auto && !window.confirm('Afficher sur cet écran l\'état du SERVEUR (reçu par le lien direct, cycle ' + snapL.cycle + ') ?\nIl remplace l\'état de cet écran, qui reste dans ses backups Guardian. Rien ne change sur le serveur.\n\n' + ditL)) return;
        var ecritL = typeof window._writeChosenState === 'function' ? await window._writeChosenState(snapL) : { idb: false };
        if (!ecritL.idb) return fail('écriture refusée par le stockage : l\'état de l\'écran est resté entier');
        setTimeout(function () { try { location.reload(); } catch (e) {} }, 300);
        return;
      }
      var w = await gh('PUT', '/contents/demandes/' + id + '.json', { message: 'demande ' + id + ' · backup (écran de la tablette)', content: b64(JSON.stringify({ id: id, cmd: 'backup', t: now(), ttl: 900, args: {} })) });
      if (w.st !== 200 && w.st !== 201) return fail('demande refusée par GitHub (' + w.st + ')');
      var shaDem = (w.j && w.j.content && w.j.content.sha) || null, shaRep = null, rep = null, fin = now() + T_BACKUP;
      depose.dem = { chemin: '/contents/demandes/' + id + '.json', sha: shaDem };
      while (now() < fin && !rep) {
        await attendre(PAS_MS);
        var g = await gh('GET', '/contents/reponses/' + id + '.json');
        if (g.st === 404) continue;
        if (g.st !== 200 || !g.j || typeof g.j.content !== 'string') return fail('réponse illisible (' + g.st + ')');
        shaRep = g.j.sha || null; depose.rep = { chemin: '/contents/reponses/' + id + '.json', sha: shaRep }; rep = JSON.parse(deB64(g.j.content));
      }
      if (!rep) { await retirer('/contents/demandes/' + id + '.json', shaDem); return fail('le serveur n\'a pas répondu en 4 min (éteint ou hors ligne ?)'); }
      if (!rep.ok || !rep.r || !RE_FICHIER.test(String(rep.r.fichier || ''))) { await retirer('/contents/demandes/' + id + '.json', shaDem); await retirer('/contents/reponses/' + id + '.json', shaRep); return fail('le serveur a refusé : ' + txt(rep.err || 'réponse sans fichier', 140)); }
      var f = await gh('GET', '/contents/' + rep.r.fichier);   // au-delà de 1 Mo, l'API « contents » ne donne que le sha : le contenu vient du blob
      if (f.st !== 200 || !f.j || !/^[0-9a-f]{40}$/.test(String(f.j.sha))) return fail('backup introuvable (' + f.st + ')');
      var bl = await gh('GET', '/git/blobs/' + f.j.sha);
      if (bl.st !== 200 || !bl.j || typeof bl.j.content !== 'string') return fail('backup illisible (' + bl.st + ')');
      var buf = octets(bl.j.content), texte = /\.gz$/.test(rep.r.fichier) ? await gunzip(buf) : new TextDecoder().decode(buf); bl = null;
      var env = JSON.parse(texte); texte = null;
      var snap = env && env._type === 'aura_guardian_full' ? env.aura : null;
      var refus = typeof window._chosenStateRefus === 'function' ? window._chosenStateRefus(snap) : 'restauration indisponible';
      if (refus) return fail('état du serveur refusé : ' + refus);
      var dit = typeof window._chosenStateText === 'function' ? window._chosenStateText(snap) : '';
      st.miroir = null; peindre();
      if (!auto && !window.confirm('Afficher sur cette tablette l\'état du SERVEUR (backup ' + rep.r.fichier.slice(8) + ') ?\nIl remplace l\'état de la tablette, qui reste dans ses backups Guardian. Rien ne change sur le serveur.\n\n' + dit)) { await retirer('/contents/demandes/' + id + '.json', shaDem); await retirer('/contents/reponses/' + id + '.json', shaRep); return; }
      var ecrit = typeof window._writeChosenState === 'function' ? await window._writeChosenState(snap) : { idb: false };
      await retirer('/contents/demandes/' + id + '.json', shaDem); await retirer('/contents/reponses/' + id + '.json', shaRep); depose.dem = depose.rep = null;   // [GO GUARDIAN] AVANT le rechargement
      if (!ecrit.idb) return fail('écriture refusée par le stockage : l\'état de la tablette est resté entier');   // 09b2 a déjà levé sa garde de sauvegarde
      setTimeout(function () { try { location.reload(); } catch (e) {} }, 300);
    } catch (e) { fail('réseau : ' + txt(e && e.message, 120)); }
    finally {   // [GO CORRECTION · 06/12/2026] rien de déposé ne reste (un retrait déjà fait : 404 → vrai tout de suite)
      try { if (depose.dem) await retirer(depose.dem.chemin, depose.dem.sha); if (depose.rep) await retirer(depose.rep.chemin, depose.rep.sha); } catch (e) {}
    }
  }

  // ── [GO TÉLÉCOMMANDE · 06/12/2026] synchro automatique : accord une fois, puis au lancement et au retour sur l'app (≥ 5 min d'écart) ──
  var pSync = null;   // la dernière synchro lancée (promesse) : lue par les bancs
  function synchroOui() { return lsGet(LS_SYNC) === 'oui'; }
  function synchro() {
    try {
      if (!ecran() || window._stateReady !== true || st.miroir === 'en cours') return false;
      var choix = lsGet(LS_SYNC);
      if (choix !== 'oui' && choix !== 'non') {
        choix = window.confirm('Synchroniser AUTOMATIQUEMENT cet écran avec le serveur ?\nÀ l\'ouverture de l\'app et quand tu y reviens (au plus toutes les 5 min), l\'état de cet écran (portefeuilles, positions, journal, agents) est remplacé par celui du SERVEUR, puis l\'app se recharge. Rien ne change sur le serveur. Arrêt : bouton « Synchro auto » du bandeau.') ? 'oui' : 'non';
        lsSet(LS_SYNC, choix); peindre();
      }
      if (choix !== 'oui') return false;
      var der = Number(lsGet(LS_SYNC_AT)) || 0, Lv = window._auraLien, vit = !!(Lv && typeof Lv.vivant === 'function' && Lv.vivant() && window._auraLienSt && window._auraLienSt.bases > 0);
      if (der > 0 && now() - der < (vit ? SYNC_VIVANT_MS : SYNC_MS)) return false;   // [GO SYNCHRONISATION · 06/12/2026] la vue vivante tient l'argent à jour : pas de rechargement avant 6 h
      lsSet(LS_SYNC_AT, String(now()));
      pSync = afficherServeur(true);
      return true;
    } catch (e) { return false; }
  }
  function basculerSynchro() { lsSet(LS_SYNC, synchroOui() ? 'non' : 'oui'); if (synchroOui()) { lsSet(LS_SYNC_AT, '0'); synchro(); } peindre(); }

  // ── le bandeau (texte FIXE ; ce qui vient d'aura-pont passe par textContent) ──
  function el(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function poserBandeau() {
    try {
      if (!document.body || (!el('outilsServeur') && document.readyState === 'loading')) { document.addEventListener('DOMContentLoaded', poserBandeau, { once: true }); return; }   // le panneau Outils est en bas de la page
      if (el('auraCerveauBandeau')) return;
      var b = document.createElement('div');
      b.id = 'auraCerveauBandeau';
      b.style.cssText = 'margin:6px 10px;padding:8px 12px;border-radius:12px;border:1.5px solid rgba(56,212,245,.45);background:rgba(56,212,245,.08);color:var(--t1,#e8f0ff);font-size:12px;line-height:1.45;';
      try { if (!el('auraCerveauStyle')) { var cs = document.createElement('style'); cs.id = 'auraCerveauStyle';   // [GO ÉCRAN TÉLÉPHONE] téléphone : bandeau compact (un échec ne coûte que le style)
        cs.textContent = '@media (max-width:480px){#auraCerveauBandeau{margin:4px 6px!important;padding:6px 9px!important;font-size:11px!important;line-height:1.35!important}#auraCerveauBandeau .acb-aide{display:none}#auraCerveauBandeau button{padding:4px 8px!important;font-size:10.5px!important}}';
        (document.head || document.body).appendChild(cs); } } catch (e) {}
      b.innerHTML = '<div style="font-weight:800;color:#38d4f5;">🖥 AURA tourne sur le serveur · cet appareil est un écran</div>'
        + '<div id="auraCerveauServeur" style="margin-top:3px;"></div>'
        + '<div class="acb-aide" style="margin-top:3px;color:var(--t3,#8899aa);font-size:10.5px;">Rien ne trade ici : les chiffres sont ceux de la dernière copie du serveur. Tes gestes (AUTO / MANU, ▶ / ⏸, ✕, fiche MAN, réglages, transferts, injections) partent au serveur en ordres signés (appareil appairé).</div>'
        + '<div id="auraCerveauOrdres" style="margin-top:4px;font-size:11px;"></div>'
        + '<div style="display:flex;gap:8px;margin-top:6px;align-items:center;flex-wrap:wrap;"><button id="auraCerveauMiroir" style="flex:0 0 auto;padding:6px 11px;border-radius:9px;border:1.5px solid rgba(56,212,245,.5);background:rgba(56,212,245,.10);color:#38d4f5;font-weight:800;font-size:11.5px;">↻ Afficher l’état du serveur</button><button id="auraCerveauSynchro" style="flex:0 0 auto;padding:6px 11px;border-radius:9px;border:1.5px solid rgba(56,212,245,.5);background:transparent;color:#38d4f5;font-weight:700;font-size:11.5px;"></button><span id="auraCerveauMiroirEtat" style="font-size:10.5px;color:var(--t3,#8899aa);"></span></div>';
      var zs = el('outilsServeur'), sb = el('statusBar'), ot = el('outilsTabServeur');   // [BANDEAU DANS OUTILS · 06/12/2026] Outils Avancés › 🖥 Serveur
      if (zs) { zs.appendChild(b); if (ot) ot.style.display = ''; }
      else if (sb && sb.parentNode) sb.insertAdjacentElement('afterend', b); else document.body.insertBefore(b, document.body.firstChild);
      var bt = el('auraCerveauMiroir'); if (bt) bt.onclick = function () { afficherServeur(); };
      var bs = el('auraCerveauSynchro'); if (bs) bs.onclick = function () { basculerSynchro(); };   // [GO TÉLÉCOMMANDE · 06/12/2026]
      peindre();
    } catch (e) {}
  }
  function retirerBandeau() { try { var b = el('auraCerveauBandeau'); if (b && b.parentNode) b.parentNode.removeChild(b); var ot = el('outilsTabServeur'); if (ot) ot.style.display = 'none'; } catch (e) {} }
  function f2(v) { return (typeof v === 'number' && isFinite(v)) ? v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'; }
  function peindre() {
    try {
      var e = el('auraCerveauServeur'); if (!e) return;
      var s = st.serveur, t;
      if (!s) t = st.serveurErr ? '⚠ état du serveur illisible : ' + st.serveurErr : 'lecture de l’état du serveur…';
      else {
        var ageS = Math.max(0, Math.round((now() - s.t) / 1000)), age = Math.round(ageS / 60), O = window._auraOrdres, un = function (lab, x, m) { var jp = (O && typeof O.joue === 'function') ? O.joue(m) : null; if (jp === null && x) jp = x.play; return x ? lab + ' ' + f2(x.pf) + ' $' + (jp ? ' ▶' : ' ⏸') + (x.pos ? ' · ' + x.pos + ' pos.' : '') : lab + ' —'; };   // ▶ / ⏸ : le plus frais (réponse d'un ordre, etat.json) — 19b joue()
        var Lt = window._auraLien; t = (Lt && typeof Lt.texteEtat === 'function' ? Lt.texteEtat() + ' · ' : '') + (age > 15 ? '⚠ serveur muet depuis ' + age + ' min · ' : (ageS < 120 ? 'serveur vu il y a ' + ageS + ' s · ' : 'serveur vu il y a ' + age + ' min · ')) + (s.auto === true ? 'AUTO · ' : (s.auto === false ? 'MANU · ' : '')) + un('EV', s.paperReal, 'paperReal') + ' · ' + un('RE', s.real, 'real') + ' · ' + un('AA', s.sim, 'sim') + ' · version ' + (s.doc || '?')
          + (st.serveurErr ? ' · ⚠ ' + st.serveurErr : '');
      }
      e.textContent = t;
      var m = el('auraCerveauMiroirEtat'); if (m) m.textContent = st.miroir === 'en cours' ? 'le serveur prépare un backup (jusqu’à 2 min)…' : (st.miroir || '');
      var bs = el('auraCerveauSynchro'); if (bs) { var der = Number(lsGet(LS_SYNC_AT)) || 0; bs.textContent = synchroOui() ? '⟳ Synchro auto : OUI' + (der > 0 ? ' · il y a ' + Math.max(0, Math.round((now() - der) / 60000)) + ' min' : '') : '⟳ Synchro auto : NON'; }
    } catch (err) {}
  }

  // ── démarrage ──
  window._auraCerveau = Object.freeze({ V: V, role: function () { return role; }, ecran: ecran, peutAgir: peutAgir, relire: lireAvis, afficherServeur: afficherServeur, lireServeur: lireServeur, synchro: synchro, basculerSynchro: basculerSynchro, derniereSynchro: function () { return pSync; }, peindre: peindre });
  if (role === 'tablette') {
    var garde = lsGet(LS_AVIS);
    if (valide(garde)) { st.avis = garde; st.source = 'gardé'; st.ecran = ecran(); if (st.ecran) poserBandeau(); }
    lireAvis();
    setTimeout(function () { if (st.avis === null) appliquer('tablette', 'défaut (avis non lu en ' + INCONNU_MS / 1000 + ' s)', false); }, INCONNU_MS);
    setInterval(function () { lireAvis(); }, RELIRE_MS);
    setInterval(function () {   // [GO ÉCRAN TÉLÉPHONE · 06/12/2026] l'accueil de l'écran (07 renderHomePrices : prix, carte « Capital engagé ») — 08 simTick est muet ici
      try { if (ecran() && window._stateReady === true && typeof S !== 'undefined' && S && S.currentPage === 0 && !document.hidden && typeof window.renderHomePrices === 'function') window.renderHomePrices(); } catch (e) {}
    }, 2000);
    setInterval(function () { if (ecran()) { if (document.visibilityState === 'visible') lireServeur(); peindre(); } }, BANDEAU_MS);
    try { document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { lireAvis(); if (ecran()) { lireServeur(); synchro(); } } }); } catch (e) {}
    if (st.ecran) lireServeur();
    // [GO TÉLÉCOMMANDE · 06/12/2026] au lancement : dès que l'état est prêt (09b2) et l'avis « écran » connu — une seule fois par chargement
    var _sb = setInterval(function () { if (window._stateReady === true && st.avis !== null) { clearInterval(_sb); synchro(); } }, 1000);
  } else { st.avis = 'serveur'; st.source = 'rôle de la page'; st.luAt = now(); }
})();
