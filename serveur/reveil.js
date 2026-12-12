// [GO RÉVEIL · 12/12/2026 20:10] VERSION 20261212c · la tâche visée devient « Réveil Aura8 » (trig_016iqthgu9iWLVNiX31CQmH1), une tâche Claude Code à déclencheur
//   API créée par Rams : « Surveillance AURA8 » est une tâche de conversation, qui n'a pas de jeton d'API (son jeton à lui était refusé : 401 « Token is not
//   authorized for this routine », vu sur son écran à 20:07). Un lanceur qui redémarre sur une AUTRE tâche que celle de son état lève le refus du jeton déjà
//   branché et envoie un essai : Rams n'a rien à recoller.
// [GO RÉVEIL · 12/12/2026] VERSION 20261212b · serveur/reveil.js — AURA RÉVEILLE CLAUDE À CHAQUE TRADE
// Rams (12/12 15:11) : « Je veux que tu puisses avoir un accès sans restriction sur AURA en direct et le surveiller » ; 15:32 « Go reveil ».
// Claude ne tourne que quand quelque chose le réveille : l'horloge de sa tâche planifiée « Surveillance AURA8 » (toutes les heures), ou un appel venu de
// l'extérieur. Ce module vit dans le LANCEUR (Node) et fait cet appel : à chaque OUVERTURE et à chaque FERMETURE d'une position en EV ou en RE (les bots,
// la poche tendance, les achats à la main de Rams), et à chaque ALERTE du lanceur (warning / error) tant qu'une position est ouverte en EV ou en RE.
// L'école (AA) reste lue par l'horloge : ses bougies sont fabriquées et ses trades se comptent par dizaines par jour.
// CE QU'IL FAIT ET NE FAIT PAS
//   • il LIT ce que la page lui remet toutes les 5 s (js/19h pourLanceur : positions ouvertes et trades fermés depuis 1 h de l'EV et du RE) et le compare à
//     ce qu'il a déjà vu (ETAT/reveil/etat.json) ; il ne décide de rien, ne touche ni une position, ni AUTO / MANU, ni play / pause, ni l'exécuteur Bitvavo ;
//   • il APPELLE l'adresse de la tâche (POST …/routines/<tâche>/fire, platform.claude.com/docs/en/api/claude-code/routines-fire, lu le 12/12/2026) avec un
//     texte court bâti ICI, de nombres et de mots d'une liste fermée — jamais un texte libre de la page. Claude le reçoit comme une DONNÉE, pas une consigne ;
//   • au plus UN réveil toutes les 5 min (ECART_MS) : les événements proches partent ensemble. Source : la limite de l'API est de 30 appels par heure et par
//     tâche, partagée avec « Exécuter maintenant » (même page) — 12 par heure en laissent 18 ;
//   • au plus 60 appels par 24 h (PLAFOND_JOUR) et une même alerte une fois par 24 h (ALERTE_ECART_MS) : une panne qui dure ne réveille pas Claude en boucle
//     (chaque réveil ouvre une session neuve ; l'horloge de la tâche repasse de toute façon toutes les heures) ;
//   • sans jeton branché (ou jeton refusé par Claude), RIEN n'est gardé en attente : ce qui a été vu est noté vu, jamais redit plus tard comme du neuf.
// LE JETON de la tâche (créé par Rams dans claude.ai, montré une seule fois) n'entre jamais dans la page, ni dans un backup, ni dans aura-pont, ni dans le
// journal : il arrive CHIFFRÉ par un écran de Rams pour ce serveur seul (ECDH P-256 avec la clé statique du lien, ETAT/lien-cle.json → HKDF-SHA256, sel 32
// octets, « aura8-reveil-jeton-1 » → AES-256-GCM, lié à la clé de l'écran), dans un ordre SIGNÉ « reveil » (19b) que la page vérifie puis remet tel quel ;
// le lanceur le REVÉRIFIE ici (clé épinglée dans serveur/cerveau.json, signature ECDSA, id, date, jamais deux fois). Gardé chiffré (0600), déchiffré en
// mémoire à chaque appel. Ce jeton ne sait que démarrer une session de CETTE tâche : il ne lit rien et ne donne aucun droit sur AURA ni sur l'argent.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const V = '20261212c';
const TACHE = 'trig_016iqthgu9iWLVNiX31CQmH1';   // la tâche Claude Code « Réveil Aura8 » du compte de Rams, à déclencheur API (liste des tâches lue le 12/12/2026 20:10) ; sans son jeton, cet id ne sert à rien
const ADRESSE = 'https://api.anthropic.com/v1/claude_code/routines/' + TACHE + '/fire';
const VERSION_API = '2023-06-01';                // l'adresse accepte toute version à partir de celle-ci (même page)
const INFO = 'aura8-reveil-jeton-1';
const ACTIONS = ['jeton', 'essai', 'oublier'];
const MODES = { paperReal: 'EV', real: 'RE' };
const ECART_MS = 300000;                         // 12 réveils par heure au plus (limite de l'API : 30 par heure et par tâche)
// plafond par 24 h : 4 × le rythme mesuré de l'EV — 411 trades en 54,9 jours de play (etat.json du serveur, 12/12/2026 : trades 411, chrono 4 745 939 s)
// = 7,5 trades par jour = 15 événements (ouverture + fermeture) par jour. Au-delà, c'est une panne ou une boucle, pas des trades.
const PLAFOND_JOUR = 60;
const ALERTE_ECART_MS = 86400000;                // une même alerte (son texte SANS ses chiffres) : une fois par 24 h — l'horloge de la tâche la relit toutes les heures
const FILE_MAX = 30, TEXTE_MAX = 6000, ESSAIS_MAX = 3, VUS_MAX = 300, JOURNAL_MAX = 30, FAITS_MAX = 300, TIRS_MAX = 400;
const ORDRE_AGE_MAX = 900000, ORDRE_FUTUR_MAX = 300000;
const PAUSE_REFUS_MS = 3600000, PAUSE_DEFAUT_MS = 600000;
const RE_ID = /^\d{8}-\d{6}-[a-z0-9]{6}$/, RE_KID = /^[0-9a-f]{16}$/, RE_SIG = /^[A-Za-z0-9_-]{86}$/, RE_B64U = /^[A-Za-z0-9_-]{43}$/;
const RE_IV = /^[A-Za-z0-9_-]{16}$/, RE_CHIFFRE = /^[A-Za-z0-9_-]{40,800}$/, RE_JETON = /^sk-ant-[a-z0-9]{3,8}-[A-Za-z0-9_-]{20,400}$/;
const RE_POS = /^[A-Za-z0-9_-]{1,40}$/, RE_PAIRE = /^[A-Z0-9]{2,12}\/[A-Z]{3,5}$/, RE_SESSION = /^(session|cse)_[A-Za-z0-9]{8,64}$/;   // « cse_… » : la forme rendue par l'API le 12/12 (vue sur la tâche)
const TYPES = ['position', 'tendance', 'urgence'];

const deB64u = s => Buffer.from(String(s), 'base64url');
const num = x => { const v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
const r2 = x => Math.round(x * 100) / 100;
// un texte sûr : lettres, chiffres et ponctuation courante seulement (ni chevrons, ni accolades, ni retour à la ligne : rien qui ferme un bloc ou ouvre une
// balise), sans rien qui ressemble à un secret — ce texte part dans une session de Claude
const propre = (x, n) => String(x === undefined || x === null ? '' : x)
  .replace(/sk-ant-[A-Za-z0-9_-]+/g, 'sk-ant-…').replace(/github_pat_[A-Za-z0-9_]+/g, 'github_pat_…').replace(/\/\/[^@/\s]*@/g, '//')
  .replace(/[^\p{L}\p{N} .,:;()%+\-−/'’«»=≈_·!?°€$×]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 200);
function kid(jwk) { return crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + jwk.x + '","y":"' + jwk.y + '"}').digest('hex').slice(0, 16); }
function pubValide(j) { return (j && typeof j === 'object' && j.kty === 'EC' && j.crv === 'P-256' && RE_B64U.test(String(j.x)) && RE_B64U.test(String(j.y))) ? { kty: 'EC', crv: 'P-256', x: String(j.x), y: String(j.y) } : null; }
// déchiffre le jeton envoyé par un écran (fonction pure : banc-reveil la croise avec le chiffrement WebCrypto de js/19h)
function dechiffrer(priv, blob, k) {
  if (!RE_KID.test(String(k))) throw new Error('écran inconnu');
  if (!blob || !pubValide(Object.assign({ kty: 'EC', crv: 'P-256' }, blob.e)) || !RE_B64U.test(String(blob.n)) || !RE_IV.test(String(blob.iv)) || !RE_CHIFFRE.test(String(blob.c))) throw new Error('jeton chiffré hors forme');
  const pub = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: blob.e.x, y: blob.e.y }, format: 'jwk' });
  const sec = crypto.diffieHellman({ privateKey: priv, publicKey: pub });
  const K = Buffer.from(crypto.hkdfSync('sha256', sec, deB64u(blob.n), Buffer.from(INFO, 'utf8'), 32));
  const c = deB64u(blob.c); if (c.length < 17) throw new Error('jeton chiffré trop court');
  const d = crypto.createDecipheriv('aes-256-gcm', K, deB64u(blob.iv)); d.setAuthTag(c.subarray(c.length - 16)); d.setAAD(Buffer.from(INFO + '|' + k, 'utf8'));
  let j; try { j = JSON.parse(Buffer.concat([d.update(c.subarray(0, c.length - 16)), d.final()]).toString('utf8')); } catch (e) { throw new Error('jeton chiffré illisible : chiffré pour un autre serveur ou par un autre écran'); }
  if (!j || !RE_JETON.test(String(j.j))) throw new Error('jeton hors forme (il commence par sk-ant-)');
  if (j.kid !== k) throw new Error('jeton chiffré par un autre écran');
  return String(j.j);
}

// dep : { ETAT, now(), journal(...), http(methode, url, entetes, corps) → { status, texte, entetes } (borné),
//         clePrivee() → KeyObject (clé statique du lien), cles() → [{ id, jwk, nom }] épinglées (serveur/cerveau.json) }
function creerReveil(dep) {
  const now = dep.now || (() => Date.now());
  const DOS = path.join(dep.ETAT, 'reveil'), F = path.join(DOS, 'etat.json');
  const vide = () => ({ v: 1, tache: null, jeton: null, fin: null, lieAt: 0, lieePar: null, vus: {}, file: [], perdus: 0, tirs: [], reussis: [], dernierTir: 0, essais: 0, pause: 0, refuse: false, force: false, dernier: null, err: null, journal: [], faits: [], ouvertes: { EV: 0, RE: 0 } });
  let E = vide();
  try {   // l'état relu du disque, champ par champ et type vérifié : un fichier d'une autre forme ne bloque pas le réveil (relecture séparée, C13)
    const j = JSON.parse(fs.readFileSync(F, 'utf8'));
    if (j && j.v === 1) {
      const V0 = vide(), tab = k => { if (Array.isArray(j[k])) E[k] = j[k]; }, nb = k => { if (typeof j[k] === 'number' && isFinite(j[k])) E[k] = j[k]; };
      if (j.jeton && typeof j.jeton === 'object' && j.jeton.e && typeof j.jeton.e === 'object') { E.jeton = j.jeton; if (typeof j.fin === 'string') E.fin = j.fin.slice(0, 8); if (typeof j.lieePar === 'string') E.lieePar = j.lieePar.slice(0, 40); }
      ['file', 'tirs', 'reussis', 'journal', 'faits'].forEach(tab); ['lieAt', 'perdus', 'dernierTir', 'essais', 'pause'].forEach(nb);
      E.file = E.file.filter(x => x && typeof x.l === 'string' && typeof x.t === 'number'); E.tirs = E.tirs.filter(x => typeof x === 'number'); E.reussis = E.reussis.filter(x => typeof x === 'number');
      E.faits = E.faits.filter(x => Array.isArray(x)); E.journal = E.journal.filter(x => x && typeof x === 'object');
      E.refuse = j.refuse === true; E.force = j.force === true; if (typeof j.tache === 'string') E.tache = j.tache.slice(0, 60);
      if (j.vus && typeof j.vus === 'object') Object.keys(MODES).forEach(m => { const v = j.vus[m]; if (v && Array.isArray(v.ids) && typeof v.ts === 'number') E.vus[m] = { ids: v.ids.filter(x => typeof x === 'string'), ts: v.ts }; });
      if (j.ouvertes && typeof j.ouvertes === 'object') ['EV', 'RE'].forEach(k => { if (typeof j.ouvertes[k] === 'number') E.ouvertes[k] = j.ouvertes[k]; });
      if (j.dernier && typeof j.dernier === 'object' && typeof j.dernier.t === 'number') E.dernier = j.dernier;
      if (j.err && typeof j.err === 'object' && typeof j.err.m === 'string') E.err = j.err;
      void V0;
    }
  } catch (e) {}
  const ditesAt = {};
  function garder() {
    try { fs.mkdirSync(DOS, { recursive: true, mode: 0o700 }); fs.writeFileSync(F + '.tmp', JSON.stringify(E), { mode: 0o600 }); fs.renameSync(F + '.tmp', F); return true; }
    catch (e) { dep.journal('réveil : état non gardé —', e.message); return false; }
  }
  function noter(o) { o.t = now(); E.journal.push(o); if (E.journal.length > JOURNAL_MAX) E.journal.splice(0, E.journal.length - JOURNAL_MAX); }
  function erreur(m) { E.err = { t: now(), m: propre(m, 240) }; dep.journal('réveil :', propre(m, 240)); return false; }
  const actif = () => !!E.jeton && E.refuse !== true;   // sans jeton valide, rien n'est gardé en attente (relecture séparée, C3)
  function ajouter(ligne) {
    E.file.push({ t: now(), l: propre(ligne, 240) });
    if (E.file.length > FILE_MAX) { E.perdus += E.file.length - FILE_MAX; E.file.splice(0, E.file.length - FILE_MAX); }
  }

  // la tâche visée a changé depuis le dernier lancement (une livraison) : le jeton déjà branché est celui que Rams a créé pour la NOUVELLE tâche — son refus
  // par l'ancienne ne vaut plus ; un essai part aussitôt, pour qu'il voie que le réveil marche sans rien recoller
  if (E.tache !== TACHE) {
    E.tache = TACHE;
    if (E.jeton) { E.refuse = false; E.pause = 0; E.essais = 0; E.err = null; ajouter('ESSAI · le serveur vise maintenant la tâche Réveil AURA8'); E.force = true; noter({ quoi: 'tâche visée changée : essai', ok: true }); }
    garder();
  }

  // ── ordres signés de Rams (revérifiés ici, comme serveur/reel.js) ──
  function verifier(id, texte) {
    if (!RE_ID.test(String(id)) || typeof texte !== 'string' || texte.length > 4096) return 'ordre hors forme';
    let f = null; try { f = JSON.parse(texte); } catch (e) { return 'ordre illisible'; }
    if (!f || f.ordre !== 1 || typeof f.corps !== 'string' || f.corps.length > 1500 || !RE_KID.test(String(f.cle)) || !RE_SIG.test(String(f.sig))) return 'ordre hors forme';
    let cles = []; try { cles = dep.cles() || []; } catch (e) { return 'clés épinglées illisibles'; }
    const k = cles.map(c => ({ id: c && c.id, nom: c && c.nom, jwk: pubValide(c && c.jwk) })).filter(c => c.jwk && c.id === f.cle && kid(c.jwk) === c.id)[0];
    if (!k) return 'clé ' + f.cle + ' non épinglée';
    let bon = false;
    try { bon = crypto.verify('sha256', Buffer.from(f.corps, 'utf8'), { key: crypto.createPublicKey({ key: k.jwk, format: 'jwk' }), dsaEncoding: 'ieee-p1363' }, deB64u(f.sig)); } catch (e) { bon = false; }
    if (!bon) return 'signature fausse';
    let c = null; try { c = JSON.parse(f.corps); } catch (e) {}
    if (!c || c.v !== 1 || c.id !== id || c.cmd !== 'reveil' || !c.args || ACTIONS.indexOf(c.args.action) < 0) return 'corps hors forme';
    const t = now();
    if (typeof c.t !== 'number' || t - c.t > ORDRE_AGE_MAX || c.t - t > ORDRE_FUTUR_MAX) return 'ordre périmé ou daté du futur';
    if (E.faits.some(x => x[0] === id)) return 'ordre déjà exécuté : jamais deux fois';
    E.faits.push([id, t]); if (E.faits.length > FAITS_MAX) E.faits.splice(0, E.faits.length - FAITS_MAX);
    if (!garder()) return 'état non gardé : ordre non exécuté';   // AVANT d'agir
    return { a: c.args, kid: f.cle, nom: propre(k.nom, 40) || f.cle };
  }
  function agir(a, qui, nom) {
    if (a.action === 'oublier') {
      E.jeton = null; E.fin = null; E.lieAt = 0; E.lieePar = null; E.file = []; E.perdus = 0; E.refuse = false; E.pause = 0; E.essais = 0; E.force = false; E.err = null;
      noter({ quoi: 'jeton oublié', par: nom, ok: true }); return;
    }
    if (a.action === 'essai') {
      if (!E.jeton) { erreur('essai : aucun jeton branché'); noter({ quoi: 'essai', par: nom, ok: false, err: 'aucun jeton branché' }); return; }
      ajouter('ESSAI · demandé par Rams depuis « ' + nom + ' »');
      E.force = true; E.refuse = false; E.pause = 0; noter({ quoi: 'essai demandé', par: nom, ok: true }); return;
    }
    // jeton : déchiffré une fois pour le vérifier, gardé chiffré
    let j;
    try { j = dechiffrer(dep.clePrivee(), a, qui); }
    catch (e) { erreur('jeton refusé : ' + e.message); noter({ quoi: 'jeton', par: nom, ok: false, err: propre(e.message, 160) }); return; }
    E.jeton = { e: { x: String(a.e.x), y: String(a.e.y) }, n: String(a.n), iv: String(a.iv), c: String(a.c), kid: qui };
    E.fin = crypto.createHash('sha256').update(j).digest('hex').slice(0, 6); E.lieAt = now(); E.lieePar = nom; E.refuse = false; E.pause = 0; E.essais = 0; E.err = null;
    ajouter('ESSAI · jeton branché par Rams depuis « ' + nom + ' » (premier réveil)');
    E.force = true; noter({ quoi: 'jeton branché (empreinte ' + E.fin + ')', par: nom, ok: true });
  }

  // ── ce que la page montre, comparé à ce qui a déjà été vu ──
  function ligneOuverture(m, p) {
    return 'OUVERTURE ' + MODES[m] + ' · ' + p.paire + ' ' + p.sens.toUpperCase() + ' · mise ' + (isFinite(p.mise) ? r2(p.mise) + ' $' : '?') + ' · entrée ' + (isFinite(p.entree) ? p.entree : '?')
      + ' · ' + (p.main ? 'achat à la main de Rams' : p.voix ? 'ouverte par la poche tendance' : p.auto ? 'ouverte par les bots' : 'ouverte à la main') + ' · id ' + p.id;
  }
  function ligneFermeture(m, d) {
    return 'FERMETURE ' + MODES[m] + ' · ' + d.paire + ' ' + d.sens.toUpperCase() + ' · résultat brut, avant frais ' + (isFinite(d.brut) ? (d.brut >= 0 ? '+' : '−') + Math.abs(r2(d.brut)) + ' $' : '?')
      + (isFinite(d.pct) ? ' (' + (d.pct >= 0 ? '+' : '−') + Math.abs(r2(d.pct)) + ' %)' : '') + (d.type !== 'position' ? ' · ' + d.type : '');
  }
  function observer(modes) {
    let change = false;
    for (const m of Object.keys(MODES)) {
      const x = modes && modes[m];
      if (!x || typeof x !== 'object' || !Array.isArray(x.pos) || !Array.isArray(x.der)) continue;   // mode illisible : rien n'est conclu
      const pos = x.pos.slice(-40).map(p => (p && typeof p === 'object' && RE_POS.test(String(p.id)) && RE_PAIRE.test(String(p.paire)) && (p.sens === 'long' || p.sens === 'short'))
        ? { id: String(p.id), paire: String(p.paire), sens: p.sens, auto: p.auto === true, main: p.main === true, voix: p.voix === true, mise: num(p.mise), entree: num(p.entree) } : null).filter(Boolean);
      // une fermeture = une ligne d'un type écrit par 02 closePosition (TYPES) ; toute autre ligne (« open » : une ouverture) n'en est pas une
      const der = x.der.slice(-40).map(d => (d && typeof d === 'object' && RE_PAIRE.test(String(d.paire)) && (d.sens === 'long' || d.sens === 'short') && num(d.ts) > 0 && TYPES.indexOf(d.type) >= 0)
        ? { paire: String(d.paire), sens: d.sens, type: d.type, brut: num(d.brut), pct: num(d.pct), ts: num(d.ts) } : null).filter(Boolean).sort((a, b) => a.ts - b.ts);
      const tsMax = der.length ? der[der.length - 1].ts : 0;
      let vu = E.vus[m];
      if (!vu || !Array.isArray(vu.ids) || !(num(vu.ts) >= 0)) {   // 1re lecture : le point de départ, rien n'est annoncé
        E.vus[m] = { ids: pos.map(p => p.id), ts: tsMax }; E.ouvertes[MODES[m]] = pos.length; change = true; continue;
      }
      for (const p of pos) if (vu.ids.indexOf(p.id) < 0) { vu.ids.push(p.id); if (actif()) ajouter(ligneOuverture(m, p)); change = true; }
      if (vu.ids.length > VUS_MAX) {   // au-delà de la borne : les plus anciens ids FERMÉS partent ; une position encore ouverte reste vue (relecture séparée, C10)
        const tenus = pos.map(p => p.id); let trop = vu.ids.length - VUS_MAX;
        vu.ids = vu.ids.filter(id => { if (trop > 0 && tenus.indexOf(id) < 0) { trop--; return false; } return true; });
      }
      for (const d of der) if (d.ts > vu.ts) { if (actif()) ajouter(ligneFermeture(m, d)); change = true; }
      if (tsMax > vu.ts) vu.ts = tsMax;
      if (E.ouvertes[MODES[m]] !== pos.length) { E.ouvertes[MODES[m]] = pos.length; change = true; }
    }
    return change;
  }
  // une alerte du lanceur (warning / error) : dite seulement tant qu'une position est ouverte en EV ou en RE, une fois par 24 h et par message (chiffres retirés :
  // « injoignable 3 fois » et « injoignable 4 fois » sont la même alerte — relecture séparée, C7)
  function anomalie(niveau, message) {
    if (niveau !== 'warning' && niveau !== 'error') return false;
    const m = propre(message, 200);
    if (!m || /^ordre /.test(m) || /réveil/i.test(m)) return false;   // la réponse à un geste de Rams, ou ce module lui-même (pas de boucle)
    if (!actif()) return false;
    if (!((E.ouvertes.EV || 0) + (E.ouvertes.RE || 0) > 0)) return false;
    const t = now(), cle = m.replace(/\d+([.,]\d+)?/g, '#'); if (t - (ditesAt[cle] || 0) < ALERTE_ECART_MS) return false;
    ditesAt[cle] = t; const K = Object.keys(ditesAt); if (K.length > 100) K.slice(0, K.length - 100).forEach(k => { delete ditesAt[k]; });
    ajouter('ALERTE du serveur (' + niveau + ') · ' + m); garder();
    return true;
  }

  // ── l'appel ──
  function texte() {
    const L = E.file.map(x => '- ' + new Date(x.t).toISOString().slice(0, 19).replace('T', ' ') + ' UTC · ' + x.l);
    const n = E.file.length + E.perdus, bati = k => 'AURA8 · réveil envoyé par le serveur (lanceur ' + V + ') · ' + new Date(now()).toISOString() + '\n'
      + 'Événements depuis le dernier réveil (' + n + ') :\n' + L.slice(k).join('\n')
      + (E.perdus + k ? '\n- … et ' + (E.perdus + k) + ' plus ancien(s) non listé(s)' : '')
      + '\nPositions ouvertes en ce moment : EV ' + (E.ouvertes.EV || 0) + ' · RE ' + (E.ouvertes.RE || 0);
    let k = 0, s = bati(0);
    while (s.length > TEXTE_MAX && k < L.length - 1) s = bati(++k);   // trop long : les lignes les plus ANCIENNES partent, jamais la fin (relecture séparée, C4)
    return s.slice(0, TEXTE_MAX);
  }
  async function tirer() {
    if (!E.jeton || !E.file.length || E.refuse) return false;
    const t = now();
    if (t < (E.pause || 0)) return false;
    if (!E.force && t - (E.dernierTir || 0) < ECART_MS) return false;
    if (E.tirs.filter(x => t - x < 86400000).length >= PLAFOND_JOUR) {   // un essai de Rams compte aussi : le plafond protège son compte Claude
      if (!(E.err && E.err.plafond && t - E.err.t < 3600000)) { erreur('plafond de ' + PLAFOND_JOUR + ' réveils par 24 h atteint : les suivants attendent (l\'horloge de la tâche continue toutes les heures)'); E.err.plafond = true; garder(); }
      return false;
    }
    let jeton;
    try { jeton = dechiffrer(dep.clePrivee(), E.jeton, E.jeton.kid); }
    catch (e) { E.refuse = true; E.file = []; E.perdus = 0; erreur('jeton indéchiffrable (clé du serveur changée ?) : rebranche-le depuis un écran'); garder(); return false; }
    const nL = E.file.length, n = nL + E.perdus, corps = JSON.stringify({ text: texte() });
    E.dernierTir = t; E.force = false; E.tirs.push(t); if (E.tirs.length > TIRS_MAX) E.tirs.splice(0, E.tirs.length - TIRS_MAX);
    garder();   // compté AVANT l'appel : un appel à l'issue inconnue compte quand même
    let r = null, inconnu = null;
    try { r = await dep.http('POST', ADRESSE, { Authorization: 'Bearer ' + jeton, 'anthropic-version': VERSION_API, 'Content-Type': 'application/json' }, corps); }
    catch (e) { inconnu = 'Claude injoignable : ' + propre(e && e.message, 100); }
    jeton = null;
    let j = null; if (r) { try { j = JSON.parse(r.texte); } catch (e) {} }
    if (r && r.status === 200) {
      const sid = j && RE_SESSION.test(String(j.claude_code_session_id)) ? String(j.claude_code_session_id) : null;
      E.dernier = { t, ok: true, n, session: sid }; E.file.splice(0, nL); E.perdus = 0; E.essais = 0; E.err = null;   // seules les lignes ENVOYÉES partent : une alerte arrivée pendant l'appel reste (relecture séparée, C2)
      E.reussis.push(t); if (E.reussis.length > TIRS_MAX) E.reussis.splice(0, E.reussis.length - TIRS_MAX);
      noter({ quoi: 'Claude réveillé · ' + n + ' événement(s)', ok: true, session: sid });
      garder(); return true;
    }
    if (r && r.status >= 500) inconnu = 'Claude HTTP ' + r.status;
    const msg = inconnu || ('Claude HTTP ' + r.status + (j && j.error && j.error.message ? ' : ' + propre(j.error.message, 140) : ''));
    if (inconnu) {   // réseau ou 5xx : les événements restent, réessayés au prochain créneau, 3 fois au plus
      E.essais = (E.essais || 0) + 1;
      if (E.essais >= ESSAIS_MAX) { noter({ quoi: 'réveil abandonné après ' + ESSAIS_MAX + ' essais · ' + n + ' événement(s) non dit(s)', ok: false, err: msg }); E.file.splice(0, nL); E.perdus = 0; E.essais = 0; }
      else noter({ quoi: 'réveil non parti (essai ' + E.essais + ')', ok: false, err: msg });
      erreur(msg);
    } else if (r.status === 401) {   // jeton faux ou régénéré : plus aucun appel avant un nouveau jeton
      E.refuse = true; E.file = []; E.perdus = 0; noter({ quoi: 'jeton refusé par Claude · ' + n + ' événement(s) non dit(s)', ok: false, err: msg });
      erreur('jeton refusé par Claude (401) : régénère le jeton de la tâche « Réveil Aura8 » et rebranche-le');
    } else if (r.status === 429) {   // limite horaire : attendre ce que dit Retry-After
      const ra = num(r.entetes && (r.entetes['retry-after'] || r.entetes['Retry-After']));
      E.pause = t + Math.min(3600000, Math.max(60000, (ra > 0 ? ra * 1000 : PAUSE_DEFAUT_MS)));
      noter({ quoi: 'limite horaire de Claude atteinte : pause', ok: false, err: msg }); erreur(msg);
    } else {   // 400 (tâche en pause), 403, 404 : inutile d'insister — une heure, puis un nouvel essai
      E.pause = t + PAUSE_REFUS_MS; noter({ quoi: 'réveil refusé par Claude : pause d\'une heure', ok: false, err: msg });
      erreur(msg + (r.status === 400 ? ' — la tâche « Réveil Aura8 » est-elle en pause ?' : ''));
    }
    E.dernier = { t, ok: false, n, session: null };
    garder(); return false;
  }

  function statut() {
    const t = now();
    return { v: V, t, lie: !!E.jeton, fin: E.jeton ? E.fin : null, lieAt: E.lieAt || 0, par: E.lieePar || null, tache: TACHE, refuse: E.refuse === true, pause: (E.pause || 0) > t ? E.pause : 0,
      attente: E.file.length + (E.perdus || 0), dernier: E.dernier ? { t: E.dernier.t, ok: E.dernier.ok === true, n: E.dernier.n, session: E.dernier.session || null } : null,
      prochain: (E.jeton && E.file.length && !E.refuse) ? Math.max(E.force ? t : (E.dernierTir || 0) + ECART_MS, E.pause || 0, t) : 0,
      tirs24: E.reussis.filter(x => t - x < 86400000).length, appels24: E.tirs.filter(x => t - x < 86400000).length, plafondJour: PLAFOND_JOUR, ecartMin: ECART_MS / 60000, ouvertes: { EV: E.ouvertes.EV || 0, RE: E.ouvertes.RE || 0 },
      err: E.err ? { t: E.err.t, m: E.err.m } : null, journal: E.journal.slice(-8).map(x => ({ t: x.t, quoi: propre(x.quoi, 120), ok: x.ok !== false, err: x.err ? propre(x.err, 160) : undefined, session: x.session || undefined })) };
  }
  // e = ce que js/19h pourLanceur() remet : { pret, ordres: [{ id, texte }], modes: { paperReal, real } }
  async function tic(e) {
    let change = false;
    for (const o of (e && Array.isArray(e.ordres) ? e.ordres.slice(0, 8) : [])) {
      const v = verifier(o && o.id, o && o.texte);
      if (typeof v === 'string') { noter({ quoi: 'ordre refusé', ok: false, err: v }); erreur('ordre « réveil » refusé : ' + v); }
      else agir(v.a, v.kid, v.nom);
      change = true;
    }
    if (e && e.pret === true && e.modes && typeof e.modes === 'object') { if (observer(e.modes)) change = true; }
    if (change) garder();
    await tirer();
    return statut();
  }
  return { tic, anomalie, statut, _etat: () => E };
}

module.exports = { creerReveil, dechiffrer, kid, propre, V, TACHE, ADRESSE, INFO, ACTIONS, ECART_MS, PLAFOND_JOUR, ALERTE_ECART_MS };
