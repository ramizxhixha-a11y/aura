// [GO ÉCRAN VIVANT · 07/12/2026] VERSION 20261207c · + messages « fiche » et « capt » (écran → serveur : ce que l'écran affiche, sa capture en morceaux) et « veux »
//   (serveur → écran : demande de Claude, relevée par le lanceur dans aura-pont ecrans/) ; dep.fiche / dep.capture ; demander(), branches().
// [GO GUARDIAN · 06/12/2026] VERSION 20261206k · + message « gdn » : l'écran demande l'analyse Guardian faite sur la page du serveur (dep.gdn → 19c guardian) ; ce qui passe : un texte JSON en lecture seule.
// [GO SYNCHRONISATION · 06/12/2026] VERSION 20261206h · serveur/lien.js — LE LIEN DIRECT entre le serveur et les écrans (tablette, téléphone)
// Rams (06/12 18:37) : « Go synchronisation mais je veux encore plus vite — de nos jours cette vitesse n'attire personne ».
// AVANT (*app*, aura-pont du 06/12) : l'écran ne voyait le serveur que par GitHub — synchro = backup complet (0,93 Mo gz) déposé en 5 à 7 s puis
// rechargement de la page, au plus toutes les 5 min et seulement à l'ouverture ; écran laissé ouvert = chiffres figés ; un ordre = 4 à 6 s.
// ICI : un lien DIRECT, en continu.
//   • TUNNEL SORTANT : le serveur n'ouvre aucun port (pare-feu Hetzner sans entrée, inchangé) ; cloudflared (Cloudflare, « quick tunnel », sans
//     compte) sort vers Cloudflare et reçoit une adresse https://<hasard>.trycloudflare.com qui mène au port 127.0.0.1:PORT_LIEN. Binaire ÉPINGLÉ
//     (version et SHA-256 ci-dessous, vérifiés avant chaque lancement) ; l'adresse change à chaque relance : elle est publiée dans aura-pont
//     (lien.json, avec la clé publique du serveur). Limites dites par Cloudflare : fait pour l'essai, sans garantie de service, 200 requêtes à la
//     fois au plus, pas de SSE (on n'en a pas besoin : WebSocket) — quand il tombe, l'écran repasse par GitHub, comme avant.
//   • CHIFFRÉ DE BOUT EN BOUT : Cloudflare ne voit que du bruit. Poignée de main : le serveur envoie un défi (32 octets au hasard) ; l'écran répond
//     « bonjour » = { défi, sa clé ECDH éphémère, date } SIGNÉ avec SA clé d'ordres (ECDSA P-256, 19b, privée non extractible), clé ÉPINGLÉE dans
//     serveur/cerveau.json du DÉPÔT DU CODE (relu à chaque poignée de main). Clé de session = HKDF-SHA256(ECDH(clé statique du serveur, clé éphémère
//     de l'écran), sel = défi, « aura8-lien-1 ») → AES-256-GCM, un compteur par sens (rejouer, réordonner ou couper une trame = lien fermé).
//     Seul le détenteur de la clé du serveur (ETAT/lien-cle.json, 0600) peut dériver la clé de session ; seul un écran appairé peut signer le bonjour.
//     La clé publique du serveur vient d'aura-pont (lien.json) TANT QU'elle n'est pas épinglée dans serveur/cerveau.json (« lien_cle ») ; épinglée, l'écran
//     refuse toute autre clé (un voleur du PAT d'aura-pont ne peut plus se faire passer pour le serveur — relecture adverse du 06/12, constat 8).
//   • CE QUI PASSE : ordres signés (MÊME texte, MÊME vérification par la page que par GitHub : 19b recevoir — le lien n'ajoute aucun droit), état
//     complet (snapshot gzip, pour la synchro complète, sans GitHub), et la VUE : walletStore des 3 modes + quelques clés de S, envoyée une fois
//     entière puis en DIFFÉRENCES chaque seconde → l'écran est vivant sans rechargement.
// Rien ici ne décide d'un trade, ne touche une position ni AUTO / MANU : le lien transporte ; la page du serveur vérifie et agit (19b).
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto'), cp = require('child_process'), zlib = require('zlib');

const V = '20261207c';
const PROTO = 'aura8-lien-1';
// cloudflared épinglé : version, adresse, SHA-256 (fichier téléchargé et haché dans la session de Claude le 06/12/2026 ; = l'empreinte publiée par GitHub)
const CF = { v: '2026.10.7', sha256: '1f99fb518b83dec2ba8d870a7cc991d82a77e6196295a3d2754ba17ab9f91872',
  url: 'https://github.com/cloudflare/cloudflared/releases/download/2026.10.7/cloudflared-linux-amd64' };
const RE_TUNNEL = /https:\/\/(?!api\.)([a-z0-9]+-){2,}[a-z0-9]+\.trycloudflare\.com/;   // [relecture N6] l'adresse du tunnel (mots-reliés-par-tirets), jamais api.trycloudflare.com d'un message d'erreur
const RE_ID = /^\d{8}-\d{6}-[a-z0-9]{6}$/, RE_KID = /^[0-9a-f]{16}$/, RE_B64U = /^[A-Za-z0-9_-]{43}$/, RE_SIG = /^[A-Za-z0-9_-]{86}$/;
const MAX_ECRANS = 4, MAX_ATTENTE = 16, ATTENTE_IP = 2, ESSAIS_IP_MIN = 20, ENTREE_MAX = 16384, BONJOUR_MAX = 1500, ORDRE_MAX = 4096, AUTH_MS = 8000, DERIVE_MS = 120000;   // [relecture adverse 06/12, constat 3] écrans branchés et connexions en attente du bonjour comptés À PART
const GDN_MS = 15000;
// [GO ÉCRAN VIVANT · 07/12/2026] fiche : une par 20 s au plus par écran (19d en envoie une par minute, plus une par demande) ; capture : 1,4 Mo de JPEG en base64 au plus
// (un écran de 1 280 × 800 en JPEG 0,6 ≈ 150 à 400 Ko), 160 morceaux de 11 000 caractères au plus (trame chiffrée < ENTREE_MAX), une à la fois par écran, 90 s pour finir
const FICHE_TEXTE_MAX = 15000, FICHE_MIN_MS = 20000, CAPT_MAX = 1400000, CAPT_MORCEAUX = 160, CAPT_MORCEAU = 11000, CAPT_MS = 90000, VEUX_MIN_MS = 10000;   // [GO GUARDIAN · 06/12/2026] une analyse Guardian du serveur toutes les 15 s au plus par écran
const VUE_MS = 1000, BASE_MS = 300000, TEMOIN_MS = 5000, SNAP_MS = 20000, PING_MS = 25000, TAMPON_MAX = 2000000, ZIP_DES = 2048, CONNEXIONS_MIN = 120;
const DIR = { serveur: 0x53, ecran: 0x45 };   // 'S' : serveur → écran ; 'E' : écran → serveur (1er octet du vecteur d'initialisation)

// ── outils ──
const b64u = b => Buffer.from(b).toString('base64url');
const deB64u = s => Buffer.from(String(s), 'base64url');
function pubOk(j) { return (j && typeof j === 'object' && j.kty === 'EC' && j.crv === 'P-256' && RE_B64U.test(String(j.x)) && RE_B64U.test(String(j.y))) ? { kty: 'EC', crv: 'P-256', x: String(j.x), y: String(j.y) } : null; }
// identifiant d'une clé = 16 premiers chiffres hexa du SHA-256 de sa forme canonique RFC 7638 (= 19b kid, = le « code » que Rams compare)
function kid(p) { return crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + p.x + '","y":"' + p.y + '"}').digest('hex').slice(0, 16); }
function epinglees(code) {   // serveur/cerveau.json du dépôt du code (le même fichier que lit la page, 19b epinglees)
  const j = JSON.parse(fs.readFileSync(path.join(code, 'serveur', 'cerveau.json'), 'utf8'));
  return (Array.isArray(j && j.cles) ? j.cles : []).slice(0, 8).map(c => { const p = c && pubOk(c.jwk); return (p && RE_KID.test(String(c.id)) && kid(p) === c.id) ? { id: c.id, jwk: p, nom: String(c.nom || '').slice(0, 60) } : null; }).filter(Boolean);
}
function verifier(pub, corps, sig) {
  try { return crypto.verify('sha256', Buffer.from(corps, 'utf8'), { key: crypto.createPublicKey({ key: pub, format: 'jwk' }), dsaEncoding: 'ieee-p1363' }, deB64u(sig)); }
  catch (e) { return false; }
}
function cleSession(prive, ePub, defi) {
  const sec = crypto.diffieHellman({ privateKey: prive, publicKey: crypto.createPublicKey({ key: ePub, format: 'jwk' }) });
  return Buffer.from(crypto.hkdfSync('sha256', sec, deB64u(defi), Buffer.from(PROTO, 'utf8'), 32));
}
function iv(dir, n) { const b = Buffer.alloc(12); b[0] = dir; b.writeBigUInt64BE(BigInt(n), 4); return b; }
// trame = vecteur (12 : sens, 0, 0, 0, compteur 64 bits) + chiffré AES-256-GCM + étiquette (16) ; clair = 1 octet (0 : JSON, 1 : JSON deflate-raw) + octets
function sceller(K, dir, n, objet) {
  let t = Buffer.from(JSON.stringify(objet), 'utf8'), drap = 0;
  if (t.length > ZIP_DES) { t = zlib.deflateRawSync(t, { level: 6 }); drap = 1; }
  const v = iv(dir, n), c = crypto.createCipheriv('aes-256-gcm', K, v);
  return Buffer.concat([v, c.update(Buffer.concat([Buffer.from([drap]), t])), c.final(), c.getAuthTag()]);
}
function ouvrir(K, dir, n, trame) {   // → objet, ou lève (sens, compteur, étiquette, forme)
  const b = Buffer.isBuffer(trame) ? trame : Buffer.from(trame);
  if (b.length < 12 + 1 + 16) throw new Error('trame trop courte');
  if (b[0] !== dir || b[1] || b[2] || b[3]) throw new Error('trame : mauvais sens');
  if (b.readBigUInt64BE(4) !== BigInt(n)) throw new Error('trame : compteur ' + b.readBigUInt64BE(4) + ' ≠ ' + n + ' (rejouée, perdue ou réordonnée)');
  const d = crypto.createDecipheriv('aes-256-gcm', K, b.subarray(0, 12)); d.setAuthTag(b.subarray(b.length - 16));
  const c = Buffer.concat([d.update(b.subarray(12, b.length - 16)), d.final()]);
  const corps = c[0] === 1 ? zlib.inflateRawSync(c.subarray(1), { maxOutputLength: 1048576 }) : (c[0] === 0 ? c.subarray(1) : null);   // [relecture N5] borne
  if (!corps) throw new Error('trame : drapeau inconnu');
  return JSON.parse(corps.toString('utf8'));
}

// ── la VUE en différences : diff(avant, après) → opérations ; appliquer(racine, op) côté écran (19c, même définition) ──
//   { p: [chemin], v: valeur }            pose (objet / liste / valeur ENTIÈRE)
//   { p: [chemin], x: 1 }                 retire la clé
//   { p: [chemin], o: n, sh: k, ap: [] }  liste de longueur n : retire k éléments en TÊTE, ajoute ap en queue (journaux bornés : push + shift)
//   { p: [chemin], o: n, un: [], n: m }   liste de longueur n : ajoute un en TÊTE, coupe à m (journaux du plus récent au plus ancien)
// Les listes de même longueur sont comparées élément par élément ; ailleurs, la liste entière est posée.
const PROF_MAX = 12, DECALE_MAX = 64;
function plat(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
function egal(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') return typeof a === 'number' && typeof b === 'number' && isNaN(a) && isNaN(b);
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (!egal(a[i], b[i])) return false; return true; }
  const ka = Object.keys(a), kb = Object.keys(b); if (ka.length !== kb.length) return false;
  for (const k of ka) { if (!Object.prototype.hasOwnProperty.call(b, k) || !egal(a[k], b[k])) return false; }
  return true;
}
function memes(a, i, b, j, n) { for (let k = 0; k < n; k++) if (!egal(a[i + k], b[j + k])) return false; return true; }
const INTERDITS = ['__proto__', 'constructor', 'prototype'];   // [relecture adverse 06/12] jamais émis (diff) ni appliqués (appliquer, 19c)
function diff(a, b, p, ops, prof) {
  p = p || []; ops = ops || []; prof = prof || 0;
  if (p.length && INTERDITS.includes(String(p[p.length - 1]))) return ops;
  if (a === b) return ops;
  if (prof === 2 && p[0] === 's' && Array.isArray(a) && Array.isArray(b)) { if (!egal(a, b)) ops.push({ p, v: b }); return ops; }   // [s, clé] : liste ENTIÈRE (la copie de l'écran y écrit aussi : chainLog de setBotMode…)
  if (plat(a) && plat(b) && prof < PROF_MAX) {
    for (const k of Object.keys(b)) { if (!Object.prototype.hasOwnProperty.call(a, k)) ops.push({ p: p.concat(k), v: b[k] }); else diff(a[k], b[k], p.concat(k), ops, prof + 1); }
    for (const k of Object.keys(a)) if (!Object.prototype.hasOwnProperty.call(b, k)) ops.push({ p: p.concat(k), x: 1 });
    return ops;
  }
  if (Array.isArray(a) && Array.isArray(b) && prof < PROF_MAX) {
    const n = a.length, m = b.length;
    if (n === m) {   // même longueur : élément par élément (si peu d'éléments changent), sinon un décalage d'un journal plein
      const sous = []; let chg = 0;
      for (let i = 0; i < n; i++) if (!egal(a[i], b[i])) { chg++; diff(a[i], b[i], p.concat(i), sous, prof + 1); }
      if (!chg) return ops;
      if (chg <= Math.max(2, n >> 3)) { ops.push({ p, o: n, k: 1 }, ...sous); return ops; }   // [relecture N9] k : la liste de l'écran doit avoir la longueur o (sinon vue entière)
    }
    for (let s = 0; s <= Math.min(n, DECALE_MAX); s++) {   // push + shift : b = a[s..] + ajout
      const garde = n - s; if (garde < 1 || garde > m || (s === 0 && garde === m)) continue;   // rien de gardé : ce n'est pas un décalage (liste posée entière plus bas)
      if (memes(a, s, b, 0, garde)) { ops.push({ p, o: n, sh: s, ap: b.slice(garde) }); return ops; }
    }
    for (let s = 0; s <= Math.min(n, DECALE_MAX); s++) {   // push + shift dont le DERNIER gardé a changé (bougie en cours close puis nouvelle bougie) : décalage, puis ce seul élément
      const garde = n - s; if (garde < 2 || garde > m || (s === 0 && garde === m)) continue;
      if (memes(a, s, b, 0, garde - 1)) { ops.push({ p, o: n, sh: s, ap: b.slice(garde) }); diff(a[n - 1], b[garde - 1], p.concat(garde - 1), ops, prof + 1); return ops; }
    }
    for (let u = 1; u <= Math.min(m, DECALE_MAX); u++) {   // unshift + coupe : b = ajout + a[..]
      const garde = m - u; if (garde < 1 || garde > n) continue;
      if (memes(b, u, a, 0, garde)) { ops.push({ p, o: n, un: b.slice(0, u), n: m }); return ops; }
    }
    ops.push({ p, v: b }); return ops;
  }
  if (!egal(a, b)) ops.push({ p, v: b });
  return ops;
}
// appliquer : la MÊME règle que 19c (côté écran) — ici pour les bancs (aller-retour vérifié sur des états réels)
function appliquer(racine, op) {
  const p = op.p; if (!Array.isArray(p) || !p.length || p.some(k => INTERDITS.includes(String(k)))) return false;
  let o = racine; for (let i = 0; i < p.length - 1; i++) { if (o === null || typeof o !== 'object' || !Object.prototype.hasOwnProperty.call(o, p[i])) return false; o = o[p[i]]; }
  const k = p[p.length - 1]; if (o === null || typeof o !== 'object') return false;
  if (op.x) { delete o[k]; return true; }
  if ('v' in op) { o[k] = op.v; return true; }
  const L = o[k]; if (!Array.isArray(L) || L.length !== op.o) return false;
  if (op.k) return true;
  if (Array.isArray(op.ap)) { L.splice(0, op.sh | 0); for (const e of op.ap) L.push(e); return true; }
  if (Array.isArray(op.un)) { L.unshift(...op.un); L.length = op.n; return true; }
  return false;
}

// ── le lien ──
// dep : { CODE, ETAT, PORT_LIEN, ESSAI, pont(m, chemin, corps, brut), signaler(niv, msg), journal(...), now(),
//         ordre(id, texte) → texte de la réponse | null (page pas prête), vue() → texte JSON | null, snap() → texte JSON de l'enveloppe | null,
//         gdn() → texte JSON de l'analyse Guardian du serveur | null  [GO GUARDIAN · 06/12/2026] }
function creerLien(dep) {
  const now = dep.now || (() => Date.now());
  // clé STATIQUE du serveur (ECDH P-256) — [relecture adverse 06/12, constat 8] PERSISTANTE (ETAT/lien-cle.json, 0600, jamais envoyée) pour que sa partie publique
  // puisse être ÉPINGLÉE dans serveur/cerveau.json (« lien_cle ») : l'écran n'accepte alors que CETTE clé, même si aura-pont était écrit par un voleur de PAT
  const paire = (() => {
    const f = path.join(dep.ETAT, 'lien-cle.json');
    if (!dep.ESSAI) { try { const j = JSON.parse(fs.readFileSync(f, 'utf8')); const pr = crypto.createPrivateKey({ key: j, format: 'jwk' }); return { privateKey: pr, publicKey: crypto.createPublicKey(pr), neuve: false }; } catch (e) {} }
    const kp = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
    if (!dep.ESSAI) { try { fs.mkdirSync(dep.ETAT, { recursive: true }); fs.writeFileSync(f + '.tmp', JSON.stringify(kp.privateKey.export({ format: 'jwk' })), { mode: 0o600 }); fs.renameSync(f + '.tmp', f); } catch (e) { dep.journal('lien : clé non gardée —', e.message); } }
    return { privateKey: kp.privateKey, publicKey: kp.publicKey, neuve: true };
  })();
  const pubSrv = pubOk(paire.publicKey.export({ format: 'jwk' }));
  const st = { v: V, url: null, publie: null, publieAt: 0, tunnel: 'arrêté', err: null, relances: 0, ecrans: 0, ordres: 0, snaps: 0, refus: 0, vues: 0, octets: 0 };
  // [relecture adverse 06/12, constat 3] chemin SECRET, neuf à chaque relance, publié dans lien.json : seuls Cloudflare et les détenteurs du PAT d'aura-pont le
  // connaissent (il voyage DANS le TLS ; le nom d'hôte, lui, se voit dans le DNS) — on ne peut plus remplir les places d'attente sans lui
  const chemin = '/lien/' + b64u(crypto.randomBytes(18));
  const ecrans = new Set();   // toutes les connexions ; branchées = c.K posée
  const branches = () => { let n = 0; for (const c of ecrans) if (c.K) n++; return n; };
  let refusMin = 0, refusMinAt = 0;   // journal des refus agrégé (une ligne par minute au plus)
  let wss = null, srv = null, proc = null, arret = false, attenteRelance = 15000, essais = [], vueOccupee = false, seq = 0;

  // ── le serveur local (127.0.0.1 seulement : seul le tunnel y mène) ──
  function ecouter() {
    const { WebSocketServer } = require('ws');
    wss = new WebSocketServer({ noServer: true, maxPayload: ENTREE_MAX, perMessageDeflate: false });
    srv = http.createServer((q, r) => {
      if (q.method === 'GET' && q.url === '/') { r.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }); return r.end('AURA8 · lien direct ' + V + ' · ' + PROTO); }
      r.writeHead(404); r.end();
    });
    srv.on('upgrade', (q, sock, tete) => {
      // [relecture adverse 06/12, constat 3] l'adresse d'origine : par le tunnel, Cloudflare la donne (CF-Connecting-IP) ; seul le tunnel mène ici (127.0.0.1)
      const t = now(), ip = String(q.headers['cf-connecting-ip'] || 'local').slice(0, 64); essais = essais.filter(x => t - x[0] < 60000);
      const enAttente = [...ecrans].filter(c => !c.K), ipAttente = enAttente.filter(c => c.ip === ip).length, ipEssais = essais.filter(x => x[1] === ip).length;
      if (q.url !== chemin || enAttente.length >= MAX_ATTENTE || ipAttente >= ATTENTE_IP || ipEssais >= ESSAIS_IP_MIN || branches() >= MAX_ECRANS || essais.length >= CONNEXIONS_MIN) { st.refus++; sock.destroy(); return; }
      essais.push([t, ip]);
      wss.handleUpgrade(q, sock, tete, ws => accueillir(ws, ip));
    });
    return new Promise((ok, non) => { srv.once('error', non); srv.listen(dep.PORT_LIEN, '127.0.0.1', () => ok(srv.address().port)); });
  }

  function accueillir(ws, ip) {
    const c = { ws, ip, defi: b64u(crypto.randomBytes(32)), K: null, dit: false, mort: false, cIn: 0, cOut: 0, cle: null, nom: null, vue: false, base: null, baseAt: 0, temoinAt: 0, snapAt: 0, occupe: 0 };
    ecrans.add(c); st.ecrans = ecrans.size;
    const fermer = (code, pourquoi) => { c.mort = true; try { ws.close(code, String(pourquoi || '').slice(0, 120)); } catch (e) {} setTimeout(() => { try { ws.terminate(); } catch (e) {} }, 1000); };   // [constat 2] mort : plus rien n'est lu
    const auth = setTimeout(() => { if (!c.K) fermer(4001, 'pas de bonjour à temps'); }, AUTH_MS);
    const ping = setInterval(() => { try { ws.ping(); } catch (e) {} }, PING_MS);   // Cloudflare ferme un WebSocket muet après ≈ 100 s
    ws.on('close', () => { clearTimeout(auth); clearInterval(ping); ecrans.delete(c); st.ecrans = ecrans.size; });
    ws.on('error', () => {});
    c.envoyer = objet => { if (!c.K || ws.readyState !== 1) return false; const b = sceller(c.K, DIR.serveur, ++c.cOut, objet); st.octets += b.length; ws.send(b); return true; };
    ws.send(JSON.stringify({ t: 'defi', n: c.defi, proto: PROTO, v: V }));
    ws.on('message', (data, binaire) => {
      if (c.mort) return;
      if (!c.K) {
        if (c.dit) return;   // [relecture adverse 06/12, constat 2] UN bonjour par connexion : une rafale ne coûte qu'une vérification
        c.dit = true;
        let r = null;
        try { r = bonjour(c, binaire ? null : String(data)); } catch (e) { r = 'bonjour illisible'; }
        if (typeof r === 'string') {
          st.refus++; try { ws.send(JSON.stringify({ t: 'refus', err: r })); } catch (e) {}
          const t = now(); if (t - refusMinAt > 60000) { refusMinAt = t; dep.journal('lien : écran refusé —', r, refusMin ? '(+ ' + refusMin + ' refus la minute d\'avant)' : ''); refusMin = 0; } else refusMin++;
          return fermer(4003, r);
        }
        clearTimeout(auth);
        c.envoyer({ t: 'ok', cle: c.cle, nom: c.nom, v: V, tt: now(), vueMs: VUE_MS });
        dep.journal('lien : écran ' + c.cle + ' (' + c.nom + ') branché');
        return;
      }
      let m;
      try { if (!binaire) throw new Error('trame en clair après la poignée de main'); m = ouvrir(c.K, DIR.ecran, ++c.cIn, data); }
      catch (e) { st.refus++; dep.journal('lien : trame refusée —', e.message); return fermer(4004, 'trame refusée'); }
      traiter(c, m).catch(e => dep.journal('lien : erreur —', e.message));
    });
  }

  // → null (accepté : c.K posée) ou le texte du refus
  function bonjour(c, texte) {
    if (typeof texte !== 'string' || texte.length > BONJOUR_MAX) return 'bonjour absent ou trop long';
    const f = JSON.parse(texte);
    if (!f || f.t !== 'bonjour' || typeof f.corps !== 'string' || f.corps.length > 700 || !RE_KID.test(String(f.cle)) || !RE_SIG.test(String(f.sig))) return 'bonjour hors forme';
    let E; try { E = epinglees(dep.CODE); } catch (e) { return 'clés épinglées illisibles sur le serveur'; }
    const k = E.find(x => x.id === f.cle); if (!k) return 'clé ' + f.cle + ' inconnue : écran pas appairé';
    if (!verifier(k.jwk, f.corps, f.sig)) return 'signature fausse';
    const b = JSON.parse(f.corps), e = b && pubOk(b.e);
    if (!b || b.v !== 1 || b.lien !== 1 || b.n !== c.defi || !e || typeof b.t !== 'number') return 'bonjour : défi, clé éphémère ou date hors forme';
    if (Math.abs(now() - b.t) > DERIVE_MS) return 'bonjour : horloge de l\'écran décalée de ' + Math.round((b.t - now()) / 1000) + ' s';
    c.K = cleSession(paire.privateKey, e, c.defi); c.cle = k.id; c.nom = k.nom;
    return null;
  }

  async function traiter(c, m) {
    if (!m || typeof m.t !== 'string') return;
    if (m.t === 'ping') return c.envoyer({ t: 'pong', tt: now() });
    if (m.t === 'vue') { c.vue = m.on === true; c.base = null; return; }
    if (m.t === 'ordre') {
      const id = String(m.id || '');
      if (!RE_ID.test(id) || typeof m.texte !== 'string' || m.texte.length > ORDRE_MAX) return c.envoyer({ t: 'rep', id: id.slice(0, 40), texte: JSON.stringify({ id: id.slice(0, 40), cmd: null, ok: false, err: 'ordre hors forme (lien) : rien n\'est fait', t: now(), relais: V }) });
      st.ordres++;
      let texte = null; try { texte = await dep.ordre(id, m.texte); } catch (e) { texte = null; }
      return c.envoyer(texte === null ? { t: 'rep', id, attendre: true } : { t: 'rep', id, texte });
    }
    if (m.t === 'gdn') {   // [GO GUARDIAN · 06/12/2026] l'analyse Guardian faite sur la page du serveur (19c guardian) — lecture seule, une toutes les 15 s par écran
      revoquer(); if (c.mort) return;
      if (now() - (c.gdnAt || 0) < GDN_MS) return c.envoyer({ t: 'gdn', err: 'une analyse Guardian toutes les ' + GDN_MS / 1000 + ' s au plus' });
      c.gdnAt = now();
      let txt = null; try { txt = dep.gdn ? await dep.gdn() : null; } catch (e) { txt = null; }
      if (typeof txt !== 'string') return c.envoyer({ t: 'gdn', err: 'analyse Guardian du serveur pas prête' });
      st.gdns = (st.gdns || 0) + 1;
      return c.envoyer({ t: 'gdn', r: txt, tt: now() });
    }
    if (m.t === 'fiche') {   // [GO ÉCRAN VIVANT · 07/12/2026] ce que l'écran affiche (19d) : un texte JSON borné, gardé tel quel (une DONNÉE de l'écran) et remis au lanceur
      if (typeof m.f !== 'string' || m.f.length > FICHE_TEXTE_MAX) { st.refus++; return; }
      let f = null; try { f = JSON.parse(m.f); } catch (e) { f = null; }
      if (!f || typeof f !== 'object' || Array.isArray(f) || f.v !== 1) { st.refus++; return; }
      const demandee = typeof f.voirId === 'string' && c.voirIds && c.voirIds.has(f.voirId);
      if (!demandee && now() - (c.ficheAt || 0) < FICHE_MIN_MS) return;   // trop souvent sans qu'on l'ait demandée : ignorée
      c.ficheAt = now(); c.fiche = m.f; st.fiches = (st.fiches || 0) + 1;
      if (dep.fiche) { try { await dep.fiche(c.cle, c.nom, m.f, demandee); } catch (e) { dep.journal('lien : fiche —', e.message); } }
      return;
    }
    if (m.t === 'capt') {   // [GO ÉCRAN VIVANT · 07/12/2026] la capture de l'écran, en morceaux ordonnés, SEULEMENT si le serveur l'a demandée (veux)
      const id = String(m.id || '');
      if (!c.captVoulue || c.captVoulue.id !== id) { st.refus++; return; }
      const cv = c.captVoulue;
      if (now() - cv.t > CAPT_MS) { c.captVoulue = null; return; }
      if (typeof m.err === 'string') { c.captVoulue = null; if (dep.capture) await dep.capture(c.cle, c.nom, { id, err: m.err.slice(0, 160) }); return; }
      const n = m.n | 0, i = m.i | 0;
      if (!(n >= 1 && n <= CAPT_MORCEAUX) || i !== cv.parts.length || (cv.n && cv.n !== n) || typeof m.d !== 'string' || m.d.length > CAPT_MORCEAU || !/^[A-Za-z0-9+/=]*$/.test(m.d)) { c.captVoulue = null; st.refus++; return; }
      cv.n = n; cv.w = m.w | 0; cv.h = m.h | 0; cv.parts.push(m.d); cv.taille += m.d.length;
      if (cv.taille > CAPT_MAX) { c.captVoulue = null; st.refus++; return; }
      if (cv.parts.length < n) return;
      c.captVoulue = null;
      const b64 = cv.parts.join(''), o = Buffer.from(b64, 'base64');
      if (!(o.length > 3 && o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff)) { st.refus++; return; }   // un JPEG, rien d'autre
      st.captures = (st.captures || 0) + 1;
      if (dep.capture) { try { await dep.capture(c.cle, c.nom, { id, w: cv.w, h: cv.h, jpeg: b64 }); } catch (e) { dep.journal('lien : capture —', e.message); } }
      return;
    }
    if (m.t === 'snap') {
      revoquer(); if (c.mort) return;
      if (now() - c.snapAt < SNAP_MS) return c.envoyer({ t: 'snap', err: 'une synchro complète toutes les ' + SNAP_MS / 1000 + ' s au plus' });
      c.snapAt = now();
      let txt = null; try { txt = await dep.snap(); } catch (e) { txt = null; }
      if (typeof txt !== 'string') return c.envoyer({ t: 'snap', err: 'état du serveur pas prêt' });
      st.snaps++;
      return c.envoyer({ t: 'snap', gz: zlib.gzipSync(Buffer.from(txt, 'utf8'), { level: 6 }).toString('base64'), tt: now() });
    }
  }

  // ── la vue : une lecture de la page par seconde, tant qu'un écran la veut ──
  async function vueTic() {
    const veulent = [...ecrans].filter(c => c.K && c.vue);
    if (!veulent.length || vueOccupee) return;
    vueOccupee = true;
    try {
      const t0 = Date.now();
      let txt = null; try { txt = await dep.vue(); } catch (e) { txt = null; }
      if (typeof txt !== 'string') { st.vueVide = (st.vueVide || 0) + 1; return; }
      const cur = JSON.parse(txt), t = now(); seq++; st.vues++; st.vueOctets = txt.length;
      for (const c of veulent) {
        if (c.ws.readyState !== 1) continue;
        if (c.ws.bufferedAmount > TAMPON_MAX) { c.base = null; continue; }   // écran trop lent : il recevra une vue entière quand son tampon se videra
        if (!c.base || t - c.baseAt > BASE_MS) { c.envoyer({ t: 'vue', base: 1, d: cur, s: seq, tt: cur.t }); c.base = cur; c.baseAt = t; c.temoinAt = t; continue; }
        const ops = diff(c.base, cur);
        if (ops.length || t - c.temoinAt > TEMOIN_MS) { c.envoyer({ t: 'vue', p: ops, s: seq, tt: cur.t }); c.temoinAt = t; }
        c.base = cur;
      }
      st.vueMs = Math.round(((st.vueMs || 0) * 9 + (Date.now() - t0)) / 10);   // durée moyenne d'une vue (lecture de la page + différences), relue par le lanceur
    } finally { vueOccupee = false; }
  }

  // ── cloudflared : binaire épinglé, tunnel, adresse publiée ──
  function hacher(f) { return crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'); }
  async function binaire() {
    const dir = path.join(dep.ETAT, 'bin'), f = path.join(dir, 'cloudflared-' + CF.v);
    if (fs.existsSync(f)) { if (hacher(f) === CF.sha256) return f; fs.unlinkSync(f); }
    if (process.platform !== 'linux' || process.arch !== 'x64') throw new Error('cloudflared épinglé pour linux x64 seulement (ici ' + process.platform + ' ' + process.arch + ')');
    const r = await fetch(CF.url, { redirect: 'follow' }); if (!r.ok) throw new Error('téléchargement de cloudflared : HTTP ' + r.status);
    const o = Buffer.from(await r.arrayBuffer()), h = crypto.createHash('sha256').update(o).digest('hex');
    if (h !== CF.sha256) throw new Error('cloudflared téléchargé : SHA-256 ' + h.slice(0, 12) + '… ≠ épinglé ' + CF.sha256.slice(0, 12) + '… — NON lancé');
    fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f + '.tmp', o, { mode: 0o755 }); fs.renameSync(f + '.tmp', f);
    return f;
  }
  async function publier() {   // lien.json dans aura-pont : { lien, proto, url, cle (publique, ECDH P-256), t, v } — relu par l'écran (17b _pont.ecran)
    if (dep.ESSAI || st.publie === st.url) return;
    const voulu = st.url, corps = JSON.stringify({ lien: 1, proto: PROTO, url: voulu, chemin: voulu ? chemin : null, cle: pubSrv, t: now(), v: V });
    try {
      const g = await dep.pont('GET', '/contents/lien.json');
      const sha = g.ok ? (await g.json()).sha : null;
      const r = await dep.pont('PUT', '/contents/lien.json', { message: 'lien ' + (voulu ? 'ouvert' : 'fermé') + ' (serveur)', content: Buffer.from(corps, 'utf8').toString('base64'), ...(sha ? { sha } : {}) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      st.publie = voulu; st.publieAt = now();
      if (voulu) await dep.signaler('info', 'lien direct ouvert (adresse publiée dans aura-pont) · clé du lien ' + kid(pubSrv) + (paire.neuve ? ' (NEUVE : à épingler dans serveur/cerveau.json « lien_cle »)' : ''));
    } catch (e) { st.err = 'lien.json non publié : ' + e.message; dep.journal('lien :', st.err); }
  }
  async function tunnel() {
    if (arret || dep.ESSAI) return;
    let bin; try { bin = await binaire(); }
    catch (e) { st.tunnel = 'impossible'; st.err = e.message; await dep.signaler('warning', 'lien direct impossible : ' + e.message + ' — les écrans passent par GitHub'); return; }
    const maison = path.join(dep.ETAT, 'cloudflared'); fs.mkdirSync(maison, { recursive: true });
    try { fs.unlinkSync(path.join(maison, '.cloudflared', 'config.yaml')); } catch (e) {}   // un config.yaml empêche le « quick tunnel » (Cloudflare)
    st.tunnel = 'démarrage'; st.url = null;
    proc = cp.spawn(bin, ['tunnel', '--no-autoupdate', '--url', 'http://127.0.0.1:' + dep.PORT_LIEN], { env: { HOME: maison, PATH: process.env.PATH || '/usr/bin:/bin' }, stdio: ['ignore', 'pipe', 'pipe'] });
    const lire = d => {
      const m = RE_TUNNEL.exec(String(d));
      if (m && !st.url) { st.url = m[0]; st.tunnel = 'ouvert'; attenteRelance = 15000; dep.journal('lien : tunnel ouvert'); publier(); }   // la PREMIÈRE adresse de ce processus seulement
    };
    proc.stdout.on('data', lire); proc.stderr.on('data', lire);
    proc.on('error', e => { st.err = 'cloudflared : ' + e.message; dep.journal('lien :', st.err); });   // [relecture adverse 06/12, constat 6] un échec de lancement ne tue JAMAIS le lanceur ; 'close' (émis aussi après un lancement raté) relance avec attente
    proc.on('close', (code, sig) => {
      proc = null; st.url = null; st.tunnel = 'arrêté'; if (arret) return;
      st.relances++; dep.journal('lien : tunnel arrêté (' + (sig || code) + '), relance dans', attenteRelance / 1000, 's');
      publier();
      setTimeout(() => tunnel(), attenteRelance); attenteRelance = Math.min(300000, attenteRelance * 2);
    });
  }

  // [relecture adverse 06/12, constat 7] une clé retirée de serveur/cerveau.json (appareil perdu) débranche l'écran déjà branché : chaque minute et avant chaque état complet
  function revoquer() {
    let E; try { E = epinglees(dep.CODE); } catch (e) { return; }
    for (const c of ecrans) if (c.K && !E.some(x => x.id === c.cle)) { dep.journal('lien : clé ' + c.cle + ' retirée de cerveau.json — écran débranché'); c.mort = true; try { c.ws.close(4005, 'clé retirée'); } catch (e) {} setTimeout(() => { try { c.ws.terminate(); } catch (e) {} }, 1000); }
  }
  // [GO ÉCRAN VIVANT · 07/12/2026] demande de Claude (relevée par le lanceur dans aura-pont ecrans/voir-<id>.json) : « veux » aux écrans branchés
  // (cible : une clé, ou tous) → liste des écrans demandés { cle, nom } ; au plus une demande par 10 s et par écran
  function demander(id, capture, cible) {
    const out = [];
    for (const c of ecrans) {
      if (!c.K || c.mort || (cible && cible !== 'tous' && cible !== c.cle)) continue;
      if (now() - (c.veuxAt || 0) < VEUX_MIN_MS) continue;
      c.veuxAt = now(); c.voirIds = c.voirIds || new Set(); c.voirIds.add(id); if (c.voirIds.size > 20) c.voirIds.delete(c.voirIds.values().next().value);
      if (capture) c.captVoulue = { id, t: now(), parts: [], taille: 0, n: 0 };
      if (c.envoyer({ t: 'veux', id, capture: capture === true })) out.push({ cle: c.cle, nom: c.nom });
    }
    return out;
  }
  function listeBranches() { return [...ecrans].filter(c => c.K && !c.mort).map(c => ({ cle: c.cle, nom: c.nom, vue: c.vue, ficheAt: c.ficheAt || null })); }
  async function demarrer() {
    const port = await ecouter();
    if (!dep.PORT_LIEN) dep.PORT_LIEN = port;
    (async () => { while (!arret) { await new Promise(r => setTimeout(r, VUE_MS)); try { await vueTic(); } catch (e) { dep.journal('lien : vue —', e.message); } } })();
    setInterval(() => { if (!arret && st.publie !== st.url) publier(); revoquer(); }, 60000).unref();   // publication ratée : reprise chaque minute ; clés retirées : écrans débranchés
    tunnel();
    return port;
  }
  async function arreter() {
    arret = true;
    for (const c of ecrans) { try { c.ws.close(1001, 'serveur qui s\'arrête'); } catch (e) {} }
    if (proc) { try { proc.kill('SIGTERM'); } catch (e) {} }
    st.url = null; try { await Promise.race([publier(), new Promise(r => setTimeout(r, 10000))]); } catch (e) {}
    try { srv && srv.close(); } catch (e) {}
  }
  return { demarrer, arreter, revoquer, demander, branches: listeBranches, etat: () => Object.assign({}, st, { cle: pubSrv, cleId: kid(pubSrv) }), _pub: pubSrv, _chemin: chemin };
}

module.exports = { V, PROTO, CF, creerLien, diff, appliquer, egal, sceller, ouvrir, cleSession, kid, pubOk, epinglees, verifier, DIR };
