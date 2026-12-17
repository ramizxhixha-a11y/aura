// [GO ARMER PARTOUT 2 · 17/12/2026] VERSION 20261217c · ARMER DE TOUS TES APPAREILS (Rams 17/12 04:01 : « je ne veux pas que c'est ma tablette qui autorise, je
//   veux, je le répète, tout appareil que j'utilise peut le faire, point ») : « armer » obéit à TOUT appareil épinglé de Rams (serveur/cerveau.json : la
//   signature est vérifiée par verifier, comme pour désarmer), sans autorisation de la tablette. Mêmes conditions d'armement (texte du mode en cours signé,
//   poche et valeur lisibles). Seule réserve, inchangée : si un push retire ta tablette de cerveau.json (clé « orpheline »), plus rien n'arme avant de relier
//   la clé. Essai, Tout vendre, lier, oublier, autoriser : la tablette qui a lié la clé ; désarmer : tout appareil.
// [GO ARMER PARTOUT · 17/12/2026] VERSION 20261217b · (remplacé par 17c) armer depuis les appareils autorisés par la tablette.
// [GO PLAN · 17/12/2026] VERSION 20261217a · LE RE SUIT LE BOT TENDANCE (Rams 17/12 02:11 « Ok go plan » ; plan proposé le 17/12 : « RE = ce qui est
//   prouvé »). Rejeu rejeu/plan_tendance.py (règle poussée avant le calcul, commit 87172ba) : la tendance 28 j LONG ou rien sur BTC, ETH, SOL, XRP en USDC (les
//   marchés les moins chers de Bitvavo, 10e6) PASSE au coût Bitvavo (z 2,55 ; 2018-24 +408 % ; contrôle 2024-26 +88 %) ; mise au risque (1 / σ28) ADOPTÉE
//   (pire baisse −41 % au lieu de −44 %) ; les bots en conseillers : NON (ils ne touchent pas au moment des trades). Mode « tendance » :
//   • BASCULE : la 1re relève qui porte `tendance` (19e : la poche js/15 sur les 4 marchés, part du capital de chaque entrée) fait passer l'exécuteur en
//     mode « tendance » (gardé sur disque) et le DÉSARME : Rams ré-arme depuis sa tablette (armerT : tout l'argent libre passe en USDC, capital Kq).
//   • ACHAT (suivreT) : seulement ARMÉ, en AUTO et RE en play (`joue`) ; une entrée de la poche (marché, t0) postérieure à l'armement, achetée UNE fois
//     (vendue à ton geste : pas rachetée avant l'entrée suivante) ; mise = part q × Kq (q = 1 / σ28 normalisé, js/15), jamais plus que ce que laissent
//     les autres positions du Bot Tendance ((1 − Σ q) × Kq), jamais plus que le solde libre ; 3 essais au plus, 14 achats / jour, 6 jours entre deux entrées.
//   • VENTE : quand la poche ne tient plus l'entrée (sortie de la tendance), armé ou non (réduire le risque) ; ton ✕ / « Tout vendre » : toujours.
//   • ARRÊT (règle fixée avec Rams avant, 17/12) : le compte sous (1 − 49 %) de sa valeur à l'armement — la pire baisse jamais mesurée de la tendance
//     (porte du 07/12, rejeu/tendance_bitvavo.py) — plus aucun achat, alerte ; les sorties continuent ; levé seulement en ré-armant. La référence est le
//     compte entier : un retrait de Rams peut le déclencher (prudent : il le dit, ré-armer le lève) ; un dépôt l'éloigne (ré-armer après un dépôt).
//   • LES BOTS : leurs achats sont refusés (dit) tant qu'ils n'ont rien prouvé ; une position tenue continue de suivre ses fermetures nommées.
// [GO MAN TÉLÉPHONE · 14/12/2026] VERSION 20261214c · TON TÉLÉPHONE ACHÈTE À LA MAIN COMME TA TABLETTE (Rams 14/12 02:39 : « j'aimerais faire la même chose
//   avec mon GSM comme la tablette » ; ETAT n° 139). Action signée « autoriser » { k : code de l'appareil, oui : vrai / faux } — de la tablette qui a lié la
//   clé, ELLE SEULE (la garde d'agir le fait déjà) : l'appareil nommé doit être un appareil épinglé de Rams (serveur/cerveau.json), autre que cette tablette.
//   acheterMain accepte alors SA signature (E.mains), avec toutes les mêmes gardes (marché, mise, solde, 2 min, une position par marché, 14 / jour).
//   Une clé ajoutée par un push n'achète donc JAMAIS sans le geste de la tablette (relecture I4 tenue). Autorisation perdue : appareil ou tablette liée
//   retirés de cerveau.json, clé reliée par une AUTRE tablette, clé oubliée. Armer, essai, tout vendre, lier, oublier : toujours la tablette seule.
// [GO MAN RÉEL · 12/12/2026] VERSION 20261212a · L'ACHAT À LA MAIN DE RAMS EN RE = UN VRAI ORDRE BITVAVO, SÉPARÉ DES ACHATS D'AURA (Rams 07/12 : « les achats
//   AUTO d'AURA et mes achats manuels sont deux choses différentes » ; 12/12 13:46 « go MAN réel »). Action signée « acheter » { m, mise en $ } (fiche MAN de
//   la tablette → 19b « reel » → 19e → ici, TEXTE signé revérifié comme les autres) — acheterMain() :
//   • QUI : la tablette qui a lié la clé, elle seule (comme armer / essai / tout vendre) ; la signature de Rams EST le geste : ni ARMÉ ni AUTO ne sont exigés
//     (armer = laisser les BOTS acheter ; MANU = « le bot n'ouvre pas », Rams si) ; ordre de moins de 2 min (DEMANDE_MAX_MS, comme une décision des bots) ;
//   • QUOI : un marché de la liste, au comptant (LONG), aucune position déjà tenue sur ce marché (une par marché, bots ou main), mise en $ → monnaie du
//     marché, au moins MISE_MIN (revente possible), jamais plus que le solde libre (refusé et dit, jamais réduit en silence) ; la part d'une paire fixée à
//     l'armement (÷ 11) borne les BOTS, pas le geste de Rams ; au plus MAX_ACHATS_JOUR achats à la main par jour, comptés À PART de ceux des bots ;
//   • SÉPARÉ : la position porte `main` (statut.pos[m].main) : la page la crée « à toi » (auto:false — les bots ne la ferment pas, régime fiscal du trade
//     manuel) ; ses ventes portent `main` et s'additionnent aussi dans `bilanMain` (la part à la main du `bilan`, qui reste le total vendu par l'exécuteur) ;
//   • un achat à l'issue inconnue est tranché par Bitvavo (trancher), jamais racheté ; un refus est rendu à la page par l'id de l'ordre (statut.refus).
// [GO RE BOTS · 11/12/2026] VERSION 20261211e · LE RE = LES BOTS D'AURA AVEC LE VRAI ARGENT (Rams 11/12 : « dans le RE je ne veux pas du virtuel, c'est le
//   principe »). La page ne dit plus ce que tient la poche tendance : elle remet les DÉCISIONS des bots du RE (js/19g) — « ouvrir » (marché, id de la
//   décision, heure, mise en $) et « fermer » (marché, id de la position). Dès la 1re relève qui porte « bots », l'exécuteur passe en mode « bots » pour
//   toujours (gardé sur disque) : la poche tendance ne commande plus aucun ordre (suivre() reste pour une page d'avant, jamais appelée en mode bots).
//   • VENTE : seulement sur une fermeture NOMMÉE (l'id de la position tenue) — jamais sur une absence : un portefeuille RE restauré, vidé ou remplacé ne
//     vend rien. Suivie armé ou non, en AUTO comme en MANU (réduire le risque), comme avant.
//   • ACHAT : seulement ARMÉ et en AUTO (les deux gestes de Rams), décision datée d'après l'armement et de moins de 2 min (DEMANDE_MAX_MS), UNE tentative
//     par décision (id), jamais deux positions sur un marché ; mise = celle des bots, au moins MISE_MIN (revente possible), au plus la part d'une paire
//     fixée à l'armement (argent libre ÷ 11), jamais plus que le solde libre de la monnaie du marché ; au comptant (LONG seulement : aucun appel ne vend à découvert). Une décision non exécutée est RENDUE à la page (« refus », avec
//     la raison) : aucune position du RE n'existe sans achat confirmé. La garde « une entrée par marché et par 6 jours » était la mesure de la poche
//     hebdomadaire : elle ne vaut pas pour les bots (leur porte — le seuil appris après frais Bitvavo — juge déjà l'aller-retour) ; restent 14 achats / jour.
// [GO RÉEL BRIQUES · 11/12/2026] VERSION 20261211a · + le statut porte ce que l'écran RE affiche dans ses briques (js/19f) : prix USDC-EUR (`usdcEur`), prix des
//   marchés tenus (`prix`), et le RÉSULTAT NET de chaque vente d'AURA (`bilan` par marché, `ventes` : prix de vente reçu − coût d'achat de la part vendue,
//   frais compris des deux côtés, dans la monnaie du marché). Rien ne change dans les ordres : ces chiffres sont notés APRÈS une vente faite.
// [GO RÉGLAGES · 10/12/2026] VERSION 20261210a · + erreur passagère (réseau, 5xx) effacée au 1er appel réussi, Sentry après 5 de suite ; + valeur du compte en €
//   (prix Bitvavo, toutes les 60 s) pour l'écran « ton vrai argent ».
// [GO RÉEL · 07/12/2026] VERSION 20261207g · serveur/reel.js — L'EXÉCUTEUR BITVAVO : le seul code d'AURA qui passe de VRAIS ordres
// Rams (07/12 21:45 « Go reel ») : AURA achète et vend sur SON compte Bitvavo, en suivant la poche tendance (js/15, LONG ou rien, porte du 07/12 passée :
// rejeu/tendance_bitvavo.py), plafonné à ce qu'il a déposé. Ce module vit dans le LANCEUR (Node), jamais dans la page : la clé API n'entre ni dans la page,
// ni dans un backup, ni dans aura-pont.
// QUI PEUT FAIRE QUOI
//   • La CLÉ arrive CHIFFRÉE par la tablette pour ce serveur seul : ECDH P-256 (clé éphémère de la tablette × clé STATIQUE du serveur, celle du lien direct,
//     ETAT/lien-cle.json 0600, partie publique épinglée dans serveur/cerveau.json « lien_cle ») → HKDF-SHA256 (sel 32 octets, « aura8-bitvavo-cle-1 », autre
//     usage que « aura8-lien-1 ») → AES-256-GCM. Gardée chiffrée (ETAT/reel/etat.json, 0600) ; déchiffrée en mémoire à chaque appel.
//   • Les ORDRES de Rams (lier, lire, essai, armer, désarmer, tout vendre, oublier) sont des ordres SIGNÉS de sa tablette (19b, commande « reel ») : la page
//     les vérifie, puis remet le TEXTE signé au lanceur, qui les REVÉRIFIE ici (clé épinglée dans serveur/cerveau.json du dépôt, signature ECDSA, id, date,
//     jamais deux fois) : un bug ou un script de la page ne peut ni armer, ni lier une clé, ni lancer un essai.
//   • La PAGE ne fait que dire ce que la poche tendance tient (« voulu » : marché → date d'entrée). ENTRÉES : seulement ARMÉ (geste de Rams) et en AUTO.
//     SORTIES : suivies même désarmé ou en MANU (réduire le risque) — mais seulement si la poche est celle de l'armement : poche remise à zéro = désarmé,
//     rien vendu automatiquement (Rams garde « tout vendre »).
// PLAFONDS DURS (ici, pas dans la page)
//   • ordres au MARCHÉ seulement ; ACHAT seulement pour ouvrir (le comptant ne peut pas vendre à découvert) ; VENTE seulement de ce qu'AURA a acheté (registre),
//     jamais plus que le solde disponible : les cryptos que Rams détenait avant ne sont jamais touchées ;
//   • marchés de la liste MARCHES (= table COUT_RE_BITVAVO de js/10e6, banc-reel le vérifie) ; USDC-EUR pour la conversion de l'armement seulement ;
//   • mise d'une paire = argent libre / places libres de sa monnaie (K/11 à l'armement, non composée : la mesure de la porte) ; jamais plus que le solde ;
//   • une seule entrée achetée par entrée de la poche (3 essais au plus, 10 min d'écart) ; plus aucun ACHAT au-delà de 14 dans la journée (UTC) —
//     une vente n'est jamais bloquée (refusée : retentée toutes les 2 min) ;
//   • AUCUN retrait : aucun appel de retrait n'existe dans ce fichier (banc-reel le vérifie) et la clé doit être créée SANS le droit « retrait ».
// Bitvavo (docs.bitvavo.com, lu le 07/12/2026) : signature = HMAC-SHA256 hex du secret sur horodatage(ms) + méthode + chemin (/v2/…) + corps ;
// POST /v2/order exige market, side, orderType, operatorId (sinon erreur 203, vu le 07/12 sur l'API publique) ; minimum d'ordre 5 (GET /v2/markets).
// Les appels sortent en IPv4 (la liste blanche d'IP de la clé = l'IPv4 du serveur, montrée à Rams dans le statut).
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');

const V = '20261217c';
const HOTE = 'https://api.bitvavo.com';
const OPERATEUR = 8;                       // operatorId (int64, au choix du client) : « 8 » = AURA8
const INFO = 'aura8-bitvavo-cle-1';
const MARCHES = Object.freeze({ 'BTC-USDC': 'USDC', 'ETH-USDC': 'USDC', 'SOL-USDC': 'USDC', 'XRP-USDC': 'USDC', 'ADA-USDC': 'USDC', 'DOGE-USDC': 'USDC',
  'PEPE-USDC': 'USDC', 'AVAX-EUR': 'EUR', 'LINK-EUR': 'EUR', 'BNB-EUR': 'EUR', 'DOT-EUR': 'EUR' });
const CONV = 'USDC-EUR', ESSAI_MARCHE = 'BTC-EUR', ESSAI_EUR = 6;   // essai : 6 € (minimum Bitvavo 5 €, marge pour revendre au-dessus du minimum)
const PLACES = { USDC: 7, EUR: 4 };        // = nombre de marchés de chaque monnaie dans MARCHES
const MISE_MIN = 8;                        // une mise de 8 supporte une baisse de 37 % avant de passer sous le minimum de revente de Bitvavo (5) ; en dessous : vente à la main seulement
const K_MIN = 88;                          // 11 × 8 : en dessous, armer est refusé
const MARGE_FRAIS = 0.995;                 // un achat laisse 0,5 % du solde libre : si Bitvavo ajoute les frais (≤ 0,25 %) au montant, l'ordre passe quand même
const ACTIONS = ['cle', 'lire', 'essai', 'armer', 'desarmer', 'vendre_tout', 'oublier', 'acheter', 'autoriser'];   // [GO MAN TÉLÉPHONE] + autoriser
const ORDRE_AGE_MAX = 900000, ORDRE_FUTUR_MAX = 300000, FAITS_MAX = 300, JOURNAL_MAX = 40, VENTES_MAX = 200;   // ventes : 14 achats / jour au plus → ≥ 14 jours gardés
// [GO PLAN · 17/12/2026] le Bot Tendance : les 4 marchés du plan (aller-retour ≤ 0,17 %, 10e6 COUT_RE_BITVAVO ; rejeu/plan_tendance.py) ; ARRÊT à la pire
// baisse jamais mesurée de la tendance (porte du 07/12, rejeu/tendance_bitvavo.py : −49 % du capital), règle fixée avec Rams avant de jouer (17/12)
const PLAN = Object.freeze(['BTC-USDC', 'ETH-USDC', 'SOL-USDC', 'XRP-USDC']), ARRET_BAISSE = 0.49;
const ENTREE_ECART_MS = 6 * 86400000, MAX_ACHATS_JOUR = 14, ESSAIS_MAX = 3, ESSAI_ECART_MS = 600000, PAR_TIC = 2;
// [GO RE BOTS] une décision des bots de plus de 2 min n'est plus achetée : même règle que le dernier prix réel accepté par la page (03 / 08 : refusé après 120 s)
const DEMANDE_MAX_MS = 120000, REFUS_MAX = 40, RE_DEM = /^[A-Za-z0-9_-]{4,32}$/;
const SOLDE_MS = 60000, MARCHES_MS = 600000, VENTE_ECART_MS = 120000, T0_MIN = Date.UTC(2026, 0, 1);
const RE_ID = /^\d{8}-\d{6}-[a-z0-9]{6}$/, RE_KID = /^[0-9a-f]{16}$/, RE_SIG = /^[A-Za-z0-9_-]{86}$/, RE_B64U = /^[A-Za-z0-9_-]{43}$/;
const RE_IV = /^[A-Za-z0-9_-]{16}$/, RE_CHIFFRE = /^[A-Za-z0-9_-]{40,800}$/, RE_CLE_API = /^[A-Za-z0-9]{32,128}$/, RE_SECRET = /^[A-Za-z0-9]{32,256}$/;

const b64u = b => Buffer.from(b).toString('base64url');
const deB64u = s => Buffer.from(String(s), 'base64url');
const txt = (x, n) => String(x === undefined || x === null ? '' : x).replace(/\s+/g, ' ').slice(0, n || 200);
const num = x => { const v = typeof x === 'number' ? x : parseFloat(x); return isFinite(v) ? v : NaN; };
const r2 = x => Math.round(x * 100) / 100;
// tronque (jamais arrondi vers le haut : on ne dépense ni ne vend plus que ce qu'on a) à d décimales → texte
function tronque(x, d) {
  const v = num(x); if (!(v > 0)) return null;
  const s = v.toFixed(Math.min(d + 6, 20)), i = s.indexOf('.');
  const o = d > 0 ? s.slice(0, i + 1 + d) : s.slice(0, i);
  return num(o) > 0 ? o : null;
}
function signature(secret, t, methode, chemin, corps) {
  return crypto.createHmac('sha256', String(secret)).update(String(t) + methode + chemin + (corps || '')).digest('hex');
}
function kid(jwk) { return crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + jwk.x + '","y":"' + jwk.y + '"}').digest('hex').slice(0, 16); }
function pubValide(j) { return (j && typeof j === 'object' && j.kty === 'EC' && j.crv === 'P-256' && RE_B64U.test(String(j.x)) && RE_B64U.test(String(j.y))) ? { kty: 'EC', crv: 'P-256', x: String(j.x), y: String(j.y) } : null; }
function ipv4() {
  try { const I = os.networkInterfaces(); for (const k of Object.keys(I)) for (const a of I[k] || []) if (a && (a.family === 'IPv4' || a.family === 4) && !a.internal && !/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.)/.test(a.address)) return a.address; } catch (e) {}
  return null;
}
// déchiffre la clé envoyée par la tablette (fonction pure : banc-reel la croise avec le chiffrement WebCrypto de 19e)
function dechiffrer(priv, blob, kid) {
  if (!RE_KID.test(String(kid))) throw new Error('tablette inconnue');
  if (!blob || !pubValide(Object.assign({ kty: 'EC', crv: 'P-256' }, blob.e)) || !RE_B64U.test(String(blob.n)) || !RE_IV.test(String(blob.iv)) || !RE_CHIFFRE.test(String(blob.c))) throw new Error('clé chiffrée hors forme');
  const pub = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: blob.e.x, y: blob.e.y }, format: 'jwk' });
  const sec = crypto.diffieHellman({ privateKey: priv, publicKey: pub });
  const K = Buffer.from(crypto.hkdfSync('sha256', sec, deB64u(blob.n), Buffer.from(INFO, 'utf8'), 32));
  const c = deB64u(blob.c); if (c.length < 17) throw new Error('clé chiffrée trop courte');
  const d = crypto.createDecipheriv('aes-256-gcm', K, deB64u(blob.iv)); d.setAuthTag(c.subarray(c.length - 16)); d.setAAD(Buffer.from(INFO + '|' + kid, 'utf8'));   // liée à la tablette qui l'a chiffrée (relecture N1)
  let j; try { j = JSON.parse(Buffer.concat([d.update(c.subarray(0, c.length - 16)), d.final()]).toString('utf8')); } catch (e) { throw new Error('clé chiffrée illisible : chiffrée pour un autre serveur ou par une autre tablette'); }
  if (!j || !RE_CLE_API.test(String(j.k)) || !RE_SECRET.test(String(j.s))) throw new Error('clé ou secret hors forme (lettres et chiffres attendus)');
  if (j.kid !== kid) throw new Error('clé chiffrée par une autre tablette');
  return { k: String(j.k), s: String(j.s) };
}

// dep : { ETAT, CODE, now(), journal(...), signaler(niv, msg), http(methode, url, entetes, corps) → { status, texte } (IPv4, borné),
//         clePrivee() → KeyObject (clé statique du lien), cles() → [{ id, jwk }] épinglées (serveur/cerveau.json) }
function creerReel(dep) {
  const now = dep.now || (() => Date.now());
  const DOS = path.join(dep.ETAT, 'reel'), F = path.join(DOS, 'etat.json');
  const vide = () => ({ v: 1, cle: null, empreinte: null, arme: false, armeAt: 0, poche: null, mises: null, K: null, pos: {}, tentes: {}, entrees: {}, journal: [], faits: [], jour: { d: '', ordres: 0, achats: 0 }, err: null, essai: null, bilan: {}, ventes: [], mode: null, refus: {}, mains: [], td: {}, Kq: null, arret: null });
  let E = vide();
  try { const j = JSON.parse(fs.readFileSync(F, 'utf8')); if (j && j.v === 1) E = Object.assign(vide(), j); } catch (e) {}
  let prixBv = null, prixAt = 0, rateReseau = 0, soldes = null, soldesAt = 0, marches = null, marchesAt = 0, vuAuto = null, vuPoche = null, ip = ipv4(), decal = 0, decalAt = 0, enCours = Promise.resolve();
  const alertes = {};
  function alerte(sorte, m) { if (now() - (alertes[sorte] || 0) < 1800000) return; alertes[sorte] = now(); try { dep.signaler('warning', 'argent réel : ' + txt(m, 200)); } catch (e) {} }   // Sentry, au plus une fois par 30 min et par sorte
  function garder() {
    try { fs.mkdirSync(DOS, { recursive: true, mode: 0o700 }); fs.writeFileSync(F + '.tmp', JSON.stringify(E), { mode: 0o600 }); fs.renameSync(F + '.tmp', F); return true; }
    catch (e) { dep.journal('réel : état non gardé —', e.message); return false; }
  }
  function noter(o) { o.t = now(); E.journal.push(o); if (E.journal.length > JOURNAL_MAX) E.journal.splice(0, E.journal.length - JOURNAL_MAX); }
  // une erreur passagère (réseau, 5xx) va dans E.errReseau, effacée au 1er appel réussi ; elle n'écrase JAMAIS E.err (une vraie erreur reste affichée) — relecture I2
  function erreur(m, sorte) { const o = { t: now(), m: txt(m, 240) }; if (sorte === 'reseau') E.errReseau = o; else E.err = o; dep.journal('réel :', m); return false; }
  function jour() { const d = new Date(now()).toISOString().slice(0, 10); if (E.jour.d !== d) E.jour = { d, ordres: 0, achats: 0 }; return E.jour; }

  // ── Bitvavo ──
  async function appel(methode, chemin, corps, cle) {
    if (cle && now() - decalAt > 600000) {   // l'horodatage signé suit l'horloge de Bitvavo (GET /v2/time) : une dérive > 10 s ferait tout refuser (erreur 304)
      decalAt = now();
      try { const t = await appel('GET', '/time', null, null), d = num(t && t.time) - now(); if (isFinite(d) && Math.abs(d) < 3600000) decal = Math.round(d); } catch (e) {}
    }
    const url = '/v2' + chemin, t = String(now() + decal), b = corps ? JSON.stringify(corps) : '';
    const h = { 'Content-Type': 'application/json' };
    if (cle) Object.assign(h, { 'Bitvavo-Access-Key': cle.k, 'Bitvavo-Access-Signature': signature(cle.s, t, methode, url, b), 'Bitvavo-Access-Timestamp': t, 'Bitvavo-Access-Window': '10000' });
    let r;
    try { r = await dep.http(methode, HOTE + url, h, b || null); }
    catch (e) { const x = new Error('Bitvavo injoignable : ' + txt(e && e.message, 120)); x.inconnu = true; throw x; }
    let j = null; try { j = JSON.parse(r.texte); } catch (e) {}
    if (r.status >= 500) { const x = new Error('Bitvavo HTTP ' + r.status); x.inconnu = true; throw x; }
    if (r.status !== 200 || (j && j.errorCode !== undefined)) { const x = new Error('Bitvavo ' + (j && j.errorCode !== undefined ? 'erreur ' + j.errorCode : 'HTTP ' + r.status) + (j && j.error ? ' : ' + txt(j.error, 160) : '')); x.code = j && j.errorCode; throw x; }
    return j;
  }
  function cleEnClair() {
    if (!E.cle) throw new Error('aucune clé Bitvavo liée');
    try { return dechiffrer(dep.clePrivee(), E.cle, E.cle.kid); }
    catch (e) { alerte('cle', 'clé Bitvavo indéchiffrable (clé du serveur changée ?) : relie-la depuis la tablette'); throw new Error('clé Bitvavo indéchiffrable : relie-la depuis la tablette'); }
  }
  async function lireSoldes(force) {
    if (!force && soldes && now() - soldesAt < SOLDE_MS) return soldes;
    const L = await appel('GET', '/balance', null, cleEnClair());
    const o = {}; (Array.isArray(L) ? L : []).forEach(x => { if (x && typeof x.symbol === 'string') o[x.symbol] = { dispo: num(x.available) || 0, bloque: num(x.inOrder) || 0 }; });
    soldes = o; soldesAt = now();
    return o;
  }
  async function lirePrix() {   // tous les marchés d'un coup (public) ; hors du chemin des ordres — relecture M6
    const P = await appel('GET', '/ticker/price', null, null), q = {};
    (Array.isArray(P) ? P : []).forEach(x => { if (x && typeof x.market === 'string' && num(x.price) > 0) q[x.market] = num(x.price); });
    prixBv = q; prixAt = now();
  }
  // valeur du compte en € : euros + USDC × prix USDC-EUR + positions d'AURA au prix Bitvavo (null si un prix manque ou date de plus de 5 min)
  function valeurEur() {
    if (!soldes || !prixBv || now() - prixAt > 300000) return null;
    const u = prixBv[CONV]; if (!(u > 0)) return null;
    let v = dispo('EUR') + (soldes.EUR ? soldes.EUR.bloque : 0) + (dispo('USDC') + (soldes.USDC ? soldes.USDC.bloque : 0)) * u;
    for (const m of Object.keys(E.pos)) { const p = prixBv[m]; if (!(p > 0)) return null; const b = Math.min(num(E.pos[m].base), Math.max(0, dispo(m.split('-')[0]) - (num(E.pos[m].avant) || 0))); v += b * p * (MARCHES[m] === 'USDC' ? u : 1); }   // plafonné au solde (vendu à la main : pas compté)
    return r2(v);
  }
  const dispo = s => (soldes && soldes[s] ? soldes[s].dispo : 0);
  async function regles(m) {
    if (!marches || now() - marchesAt > MARCHES_MS) {
      const L = await appel('GET', '/markets', null, null), o = {};
      (Array.isArray(L) ? L : []).forEach(x => { if (x && typeof x.market === 'string') o[x.market] = x; });
      marches = o; marchesAt = now();
    }
    const x = marches[m];
    if (!x || x.status !== 'trading') throw new Error('marché ' + m + ' fermé ou inconnu chez Bitvavo');
    return { qd: Number(x.quantityDecimals) || 0, nd: Number(x.notionalDecimals) || 2, minQ: Math.max(5, num(x.minOrderInQuoteAsset) || 5), minB: num(x.minOrderInBaseAsset) || 0, base: x.base, quote: x.quote };
  }
  async function prix(m) { const j = await appel('GET', '/ticker/price?market=' + encodeURIComponent(m), null, null); const p = num(j && j.price); if (!(p > 0)) throw new Error('prix de ' + m + ' illisible'); return p; }
  // un ordre au marché ; achat : montant en monnaie de cotation ; vente : quantité de base. → { base, quote } nets reçus / dépensés
  const FINAUX = ['filled', 'canceled', 'expired', 'rejected'];
  async function ordre(m, side, montant, pourquoi, cid, main) {
    const J = jour();
    // plafonds du jour sur les ACHATS (ils engagent l'argent) ; une vente n'est jamais bloquée (elle ne fait que rendre ce qu'AURA a acheté)
    if (side === 'buy' && !main && J.achats >= MAX_ACHATS_JOUR) throw new Error('plafond du jour atteint (' + MAX_ACHATS_JOUR + ' achats) : aucun achat avant demain');
    // [GO MAN RÉEL] les achats à la main de Rams : comptés À PART (ils ne prennent pas les achats des bots, les bots ne prennent pas les siens), même plafond
    if (side === 'buy' && main && (num(J.mains) || 0) >= MAX_ACHATS_JOUR) throw new Error('plafond du jour atteint (' + MAX_ACHATS_JOUR + ' achats à la main) : aucun achat à la main avant demain');
    if (!(m in MARCHES) && m !== CONV && m !== ESSAI_MARCHE) throw new Error('marché ' + m + ' hors de la liste permise');
    if (side !== 'buy' && side !== 'sell') throw new Error('sens hors forme');
    const R = await regles(m);
    const corps = { market: m, side, orderType: 'market', operatorId: OPERATEUR, clientOrderId: cid || crypto.randomUUID() };
    if (side === 'buy') { const q = tronque(montant, R.nd); if (!q || num(q) < R.minQ) throw new Error('achat ' + m + ' : ' + r2(montant) + ' ' + R.quote + ' sous le minimum (' + R.minQ + ')'); corps.amountQuote = q; }
    else { const a = tronque(montant, R.qd); if (!a || (R.minB > 0 && num(a) < R.minB)) throw new Error('vente ' + m + ' : quantité sous le minimum de Bitvavo'); corps.amount = a; }
    J.ordres++; if (side === 'buy') { if (main) J.mains = (num(J.mains) || 0) + 1; else J.achats++; }   // compté AVANT l'envoi : un ordre dont on ne sait pas s'il est passé compte quand même
    if (!garder()) throw new Error('état non gardé sur le disque : ordre NON envoyé');
    let j;
    try { j = await appel('POST', '/order', corps, cleEnClair()); }
    catch (e) { noter({ quoi: pourquoi, m, side, montant: corps.amountQuote || corps.amount, ok: false, err: txt(e.message, 160), inconnu: !!e.inconnu }); soldesAt = 0; if ([212, 217, 429].indexOf(e.code) >= 0) marchesAt = 0; throw e; }   // minimum ou décimales refusés : règles relues
    if (!j || typeof j !== 'object') { const x = new Error('réponse de Bitvavo illisible : issue inconnue'); x.inconnu = true; noter({ quoi: pourquoi, m, side, ok: false, err: x.message, inconnu: true }); soldesAt = 0; throw x; }
    const fa = num(j.filledAmount) || 0, fq = num(j.filledAmountQuote) || 0, fee = num(j.feePaid) || 0, fc = String(j.feeCurrency || '');
    const base = fa - (fc === R.base ? fee : 0), quote = side === 'buy' ? fq + (fc === R.quote ? fee : 0) : fq - (fc === R.quote ? fee : 0);
    noter({ quoi: pourquoi, m, side, montant: corps.amountQuote || corps.amount, ok: true, base: base, quote: r2(quote), frais: fee + ' ' + fc, statut: txt(j.status, 20), id: txt(j.orderId, 40) });
    soldesAt = 0;
    if (!(fa > 0)) { const x = new Error('ordre ' + m + ' accepté mais rien d\'exécuté (statut ' + txt(j.status, 20) + ')'); x.inconnu = FINAUX.indexOf(String(j.status)) < 0; throw x; }   // « new » sans exécution : issue inconnue
    return { base, quote };
  }

  // ── un achat à l'issue inconnue est TRANCHÉ par Bitvavo (GET /v2/order par clientOrderId, comme le demande l'erreur 109), jamais racheté à l'aveugle ;
  //    à chaque tic, armé ou non, en AUTO ou non (relecture du 07/12, I1–I2). Introuvable 15 min après l'envoi : le solde (− « avant ») tranche.
  async function trancher() {
    for (const m of Object.keys(E.tentes)) {
      const T = E.tentes[m]; if (!T || !T.inconnu || E.pos[m]) { if (T && T.inconnu && E.pos[m]) { T.inconnu = false; garder(); } continue; }
      const R = await regles(m); let o = null, introuvable = false;
      if (T.cid) { try { o = await appel('GET', '/order?market=' + encodeURIComponent(m) + '&clientOrderId=' + encodeURIComponent(T.cid), null, cleEnClair()); } catch (e) { if (e.inconnu) continue; introuvable = true; } }
      else introuvable = true;
      let base = 0, cout = 0;
      if (o && typeof o === 'object' && !introuvable) {
        if (FINAUX.indexOf(String(o.status)) < 0) continue;   // pas encore fini chez Bitvavo : on attend
        const fa = num(o.filledAmount) || 0, fq = num(o.filledAmountQuote) || 0, fee = num(o.feePaid) || 0, fc = String(o.feeCurrency || '');
        base = fa - (fc === R.base ? fee : 0); cout = fq + (fc === R.quote ? fee : 0);
      } else {
        if (now() - T.t < 900000) continue;   // introuvable : 15 min de patience (Bitvavo règle en secondes) avant que le solde tranche — jamais un 2e achat sur un crédit lent
        await lireSoldes(true); base = dispo(R.base) - (num(T.avant) || 0); cout = T.mise || 0;
        if (!(base >= Math.max(R.minB * 0.5, 1e-12))) base = 0;
      }
      if (base > 0) { E.pos[m] = { base, avant: num(T.avant) || 0, cout: r2(cout), q: MARCHES[m], t0: T.t0, t: now(), retrouve: true }; if (T.id) E.pos[m].id = T.id; else if (E.mode === 'bots') E.pos[m].id = 'p' + T.t0; if (T.main) E.pos[m].main = true; if (T.tendance) { E.pos[m].tendance = true; E.pos[m].w = num(T.w) || 0; if (!E.td || typeof E.td !== 'object') E.td = {}; E.td[m] = T.t0; } E.entrees[m] = T.t; T.n = ESSAIS_MAX; noter({ quoi: 'achat à l\'issue inconnue : retrouvé', m, ok: true, base }); }   // [GO PLAN] l'achat du Bot Tendance reste le sien
      else { noter({ quoi: 'achat à l\'issue inconnue : jamais passé', m, ok: true }); if (T.id && !T.tendance) refuser({ id: T.id, m }, 'achat jamais passé chez Bitvavo (issue tranchée)', T.main === true); }   // [GO PLAN] le Bot Tendance réessaie lui-même (suivreT)
      T.inconnu = false; garder();
    }
  }

  // ── ordres signés de Rams (revérifiés ici) ──
  function verifier(id, texte) {
    if (!RE_ID.test(String(id)) || typeof texte !== 'string' || texte.length > 4096) return 'ordre hors forme';
    let f = null; try { f = JSON.parse(texte); } catch (e) { return 'ordre illisible'; }
    if (!f || f.ordre !== 1 || typeof f.corps !== 'string' || f.corps.length > 1500 || !RE_KID.test(String(f.cle)) || !RE_SIG.test(String(f.sig))) return 'ordre hors forme';
    let cles = []; try { cles = dep.cles() || []; } catch (e) { return 'clés épinglées illisibles'; }
    const k = cles.map(c => ({ id: c && c.id, jwk: pubValide(c && c.jwk) })).filter(c => c.jwk && c.id === f.cle && kid(c.jwk) === c.id)[0];
    if (!k) return 'clé ' + f.cle + ' non épinglée';
    let bon = false;
    try { bon = crypto.verify('sha256', Buffer.from(f.corps, 'utf8'), { key: crypto.createPublicKey({ key: k.jwk, format: 'jwk' }), dsaEncoding: 'ieee-p1363' }, deB64u(f.sig)); } catch (e) { bon = false; }
    if (!bon) return 'signature fausse';
    let c = null; try { c = JSON.parse(f.corps); } catch (e) {}
    if (!c || c.v !== 1 || c.id !== id || c.cmd !== 'reel' || !c.args || ACTIONS.indexOf(c.args.action) < 0) return 'corps hors forme';
    const t = now();
    if (typeof c.t !== 'number' || t - c.t > ORDRE_AGE_MAX || c.t - t > ORDRE_FUTUR_MAX) return 'ordre périmé ou daté du futur';
    if (E.faits.some(x => x[0] === id)) return 'ordre déjà exécuté : jamais deux fois';
    E.faits.push([id, t]); if (E.faits.length > FAITS_MAX) E.faits.splice(0, E.faits.length - FAITS_MAX);
    if (!garder()) return 'état non gardé : ordre non exécuté';   // AVANT d'agir
    return { a: c.args, kid: f.cle, id: String(id), t: c.t };
  }
  // une clé liée n'obéit qu'à la tablette qui l'a liée : une clé ajoutée plus tard à serveur/cerveau.json (un push) ne peut ni armer, ni essai, ni tout vendre (relecture I4)
  function epinglee(id) { try { return (dep.cles() || []).some(c => c && c.id === id); } catch (e) { return true; } }
  // [GO MAN TÉLÉPHONE · 14/12/2026] un appareil autorisé par la tablette liée achète à la main tant que la tablette est encore épinglée (lui l'est forcément :
  // verifier refuse sinon sa signature) ; cerveau.json illisible = NON : une autorisation ne vaut jamais « par défaut », à l'inverse de la garde ci-dessus
  function epingleeSure(id) { try { return (dep.cles() || []).some(c => c && c.id === id); } catch (e) { return false; } }
  function mainAutorisee(qui) { return !!E.cle && qui !== E.cle.kid && Array.isArray(E.mains) && E.mains.indexOf(qui) >= 0 && epingleeSure(E.cle.kid); }
  async function agir(a, qui, o) {
    if (a.action === 'acheter') return acheterMain(a, qui, o);   // [GO MAN RÉEL] ses propres gardes (qui, date, marché, mise), refus rendu à la page par l'id
    if (E.cle && E.cle.kid && qui !== E.cle.kid && !(a.action === 'armer' && epingleeSure(E.cle.kid))) {   // [GO ARMER PARTOUT 2] armer : TOUT appareil épinglé de Rams (signature vérifiée) — sauf clé orpheline (ta tablette retirée du dépôt par un push : relecture T1)
      // [DÉSARMER DE PARTOUT · 11/12/2026] « désarmer » obéit à TOUT appareil épinglé de Rams (son téléphone comme sa tablette) : il ne fait que couper les achats,
      // il ne vend ni n'achète rien. Rams, 11/12 06:00, capture du téléphone : « desarmer refusé : seule la tablette qui a lié la clé… » — couper le risque
      // ne doit jamais dépendre de l'appareil qu'il a sous la main. Armer, essai, tout vendre, oublier : toujours la tablette qui a lié la clé.
      if (epinglee(E.cle.kid)) { if (a.action !== 'cle' && a.action !== 'desarmer') return erreur(a.action + ' refusé : seule la tablette qui a lié la clé (' + E.cle.kid + ') commande l\'argent réel (armer et désarmer marchent de tous tes appareils)'); }
      // tablette d'origine retirée de serveur/cerveau.json (un push) : la clé est ORPHELINE — rien d'autre que « désarmer » et « relier » (qui exige la clé API ET son
      // secret, qu'un push n'a pas) ; les sorties automatiques continuent (relecture T1)
      else if (['desarmer', 'cle'].indexOf(a.action) < 0) return erreur(a.action + ' refusé : la tablette qui a lié la clé (' + E.cle.kid + ') n\'est plus épinglée — relie la clé (clé API + secret) depuis ta tablette pour reprendre la main');
    }
    switch (a.action) {
      case 'cle': {
        if (E.cle && E.cle.kid && qui !== E.cle.kid && epinglee(E.cle.kid) && Object.keys(E.pos).length) return erreur('lier refusé : des positions sont en cours, liées par la tablette ' + E.cle.kid + ' — elle seule peut relier, ou « Tout vendre » d\'abord');
        if ((E.sels || []).indexOf(a.n) >= 0) return erreur('clé refusée : cette clé chiffrée a déjà servi (jamais deux fois)');
        let cle; try { cle = dechiffrer(dep.clePrivee(), a, qui); } catch (e) { return erreur('clé refusée : ' + e.message); }
        E.sels = (E.sels || []).concat([a.n]).slice(-50); garder();
        const enAttente = Object.keys(E.tentes).filter(m => E.tentes[m] && E.tentes[m].inconnu);
        if (E.empreinte && E.empreinte !== cle.k.slice(0, 6) && (Object.keys(E.pos).length || enAttente.length)) { return erreur('lier refusé : ' + Object.keys(E.pos).concat(enAttente).join(', ') + ' achetés avec la clé ' + E.empreinte + '… — relie la MÊME clé API, ou « Tout vendre » d\'abord'); }   // jamais de positions oubliées (relecture N7, T1)
        const ancien = E.cle; E.cle = { e: { x: a.e.x, y: a.e.y }, n: a.n, iv: a.iv, c: a.c, kid: qui };
        const mains0 = E.mains; if (!ancien || ancien.kid !== qui) E.mains = [];   // [GO MAN TÉLÉPHONE] reliée par une AUTRE tablette, ou après « oublier » : aucune autorisation d'avant ne suit
        try { await lireSoldes(true); }
        catch (e) { E.cle = ancien; E.mains = mains0; soldes = null; return erreur('Bitvavo refuse cette clé (' + e.message + ') — vérifie : droits Voir + Trader, liste blanche = IP du serveur ' + (ip || '?')); }
        try { await lirePrix(); } catch (e) {}
        E.empreinte = cle.k.slice(0, 6); E.err = null; noter({ quoi: 'clé liée', ok: true, empreinte: E.empreinte }); garder(); return true;
      }
      case 'lire': try { await lireSoldes(true); try { await lirePrix(); } catch (e) {} E.err = null; E.errReseau = null; return true; } catch (e) { return erreur(e.message, e.inconnu ? 'reseau' : null); }
      case 'essai': {
        try {
          const b = await ordre(ESSAI_MARCHE, 'buy', ESSAI_EUR, 'essai : achat');
          const s = await ordre(ESSAI_MARCHE, 'sell', b.base, 'essai : revente');
          E.essai = { t: now(), ok: true, achat: r2(b.quote), revente: r2(s.quote), cout: r2(b.quote - s.quote) }; E.err = null; garder(); return true;
        } catch (e) { E.essai = { t: now(), ok: false, err: txt(e.message, 160) }; garder(); return erreur('essai : ' + e.message); }
      }
      case 'armer': return armer(a);
      case 'desarmer': E.arme = false; noter({ quoi: 'désarmé', ok: true }); garder(); return true;
      case 'vendre_tout': {
        E.arme = false; garder();
        for (const m of Object.keys(E.pos)) { try { await vendre(m, 'tout vendre', true); } catch (e) { erreur('vente ' + m + ' : ' + e.message); } }
        noter({ quoi: 'tout vendu et désarmé', ok: Object.keys(E.pos).length === 0 }); garder(); return true;
      }
      case 'oublier': E.cle = null; E.empreinte = null; E.arme = false; soldes = null; noter({ quoi: 'clé oubliée', ok: true }); garder(); return true;
      case 'autoriser': {   // [GO MAN TÉLÉPHONE · 14/12/2026] seule la tablette qui a lié la clé arrive ici (garde ci-dessus) ; la clé doit être liée
        if (!E.cle) return erreur('autoriser : lie d\'abord ta clé Bitvavo');
        const k = String(a.k || '');
        if (!RE_KID.test(k) || typeof a.oui !== 'boolean') return erreur('autoriser : appareil (code) et oui / non attendus');
        if (k === E.cle.kid) return erreur('autoriser : cette tablette a lié la clé, elle achète déjà');
        const L = Array.isArray(E.mains) ? E.mains.filter(x => x !== k) : [];
        if (a.oui) { if (!epingleeSure(k)) return erreur('autoriser : l\'appareil ' + k + ' n\'est pas un de tes appareils épinglés'); L.push(k); }
        E.mains = L.slice(-8);
        noter({ quoi: a.oui ? 'appareil ' + k + ' autorisé à acheter à la main' : 'appareil ' + k + ' : achats à la main retirés', ok: true }); garder(); return true;
      }
    }
    return false;
  }
  async function armer(a) {
    if (!E.cle) return erreur('armer : lie d\'abord ta clé Bitvavo');
    if (E.mode === 'tendance') return armerT(a);   // [GO PLAN · 17/12/2026]
    const bots = E.mode === 'bots';   // [GO RE BOTS] en mode bots, l'armement ne dépend plus de la poche tendance
    if (!bots && vuPoche === null) return erreur('armer : la poche tendance n\'est pas lisible sur la page du serveur');
    if (!bots) if (E.poche !== null && E.poche !== vuPoche && Object.keys(E.pos).length) return erreur('armer : la poche tendance a été remise à zéro et ' + Object.keys(E.pos).join(', ') + ' reste(nt) acheté(s) — « Tout vendre » d\'abord (sinon la nouvelle poche les revendrait)');
    try {
      await lireSoldes(true);
      const px = await prix(CONV);
      const ouv = { USDC: 0, EUR: 0 }; Object.keys(E.pos).forEach(m => { ouv[MARCHES[m]]++; });
      const libres = { USDC: PLACES.USDC - ouv.USDC, EUR: PLACES.EUR - ouv.EUR }, nL = libres.USDC + libres.EUR;
      const K = dispo('EUR') + dispo('USDC') * px;
      if (nL > 0 && K / nL < MISE_MIN) return erreur('armer : ' + r2(K) + ' € libres pour ' + nL + ' places — il faut au moins ' + r2(MISE_MIN * nL) + ' € (' + MISE_MIN + ' par paire)');
      const cible = nL > 0 ? K * libres.USDC / nL : 0, manque = cible - dispo('USDC') * px;
      if (manque >= 5) { await ordre(CONV, 'buy', Math.min(manque, dispo('EUR') * MARGE_FRAIS), 'armer : euros → USDC'); await lireSoldes(true); }
      E.mises = { USDC: libres.USDC > 0 ? dispo('USDC') * MARGE_FRAIS / libres.USDC : 0, EUR: libres.EUR > 0 ? dispo('EUR') * MARGE_FRAIS / libres.EUR : 0 };
      try { await lirePrix(); } catch (e) {}
      E.K = { eur: r2(K), val: valeurEur(), t: now() }; E.arme = true; E.armeAt = now(); E.poche = bots ? null : vuPoche; E.err = null;   // val : tout le compte à l'armement, positions comprises (relecture I3)
      noter({ quoi: 'armé', ok: true, K: r2(K), mises: { USDC: r2(E.mises.USDC), EUR: r2(E.mises.EUR) } }); garder(); return true;
    } catch (e) { return erreur('armer : ' + e.message); }
  }
  // [GO PLAN · 17/12/2026] armer pour le Bot Tendance : ses 4 marchés sont en USDC — tout l'argent libre y passe (euros → USDC) ; capital Kq = USDC libres
  // (moins la marge des frais) + ce que coûtent les positions du Bot Tendance déjà tenues ; l'arrêt est levé (nouvelle référence : le compte à l'armement)
  async function armerT(a) {
    // l'ordre signé dit ce que la tablette a montré : une tablette d'avant 20261217a montre le texte de la poche (÷ 11, une part en USDC) — refusé (relecture n° 8)
    if (!a || a.mode !== 'tendance') return erreur('armer refusé : ta tablette montre encore l\'ancien texte d\'armement — recharge l\'app (version 20261217a), puis ARMER le Bot Tendance');
    if (vuPoche === null) return erreur('armer : la poche du Bot Tendance n\'est pas lisible sur la page du serveur');
    try {
      await lireSoldes(true);
      const px = await prix(CONV);
      const K = dispo('EUR') + dispo('USDC') * px;
      if (K < K_MIN) return erreur('armer : ' + r2(K) + ' € libres — il faut au moins ' + K_MIN + ' €');
      if (dispo('EUR') >= 5) { await ordre(CONV, 'buy', dispo('EUR') * MARGE_FRAIS, 'armer : euros → USDC (Bot Tendance)'); await lireSoldes(true); }
      let tenu = 0; Object.keys(E.pos).forEach(m => { if (E.pos[m].tendance && MARCHES[m] === 'USDC') tenu += num(E.pos[m].cout) || 0; });
      E.Kq = dispo('USDC') * MARGE_FRAIS + tenu;
      E.mises = { USDC: E.Kq / PLAN.length, EUR: 0 };
      try { await lirePrix(); } catch (e) {}
      if (valeurEur() === null) return erreur('armer : prix Bitvavo illisibles — la valeur du compte (référence de l\'arrêt) est inconnue : réessaie dans une minute');
      // le chiffre de la semaine (plan, point 4) : le compte depuis l'armement contre « acheter du BTC et le garder » — prix BTC-EUR de Bitvavo à l'armement
      E.K = { eur: r2(K), val: valeurEur(), t: now(), btcEur: prixBv && num(prixBv['BTC-EUR']) > 0 ? num(prixBv['BTC-EUR']) : null }; E.arme = true; E.armeAt = now(); E.poche = vuPoche; E.pocheDite = null; E.err = null; E.arret = null;   // E.poche : la poche de l'armement (garde « poche remise à zéro »)
      noter({ quoi: 'armé pour le Bot Tendance', ok: true, K: r2(K), Kq: r2(E.Kq) }); garder(); return true;
    } catch (e) { return erreur('armer : ' + e.message); }
  }
  // Ce qu'AURA peut vendre d'un marché = ce qu'il a acheté, et jamais plus que (solde − ce que Rams détenait juste avant l'achat, « avant ») :
  // après une vente dont la réponse s'est perdue, ou un achat de Rams à la main, les cryptos de Rams ne sont jamais vendues (relecture du 07/12).
  async function vendre(m, pourquoi, force) {
    const p = E.pos[m]; if (!p) return;
    if (!force && p.venteAt && now() - p.venteAt < VENTE_ECART_MS) return;   // (« Tout vendre » passe outre)   // une vente refusée n'est retentée que 2 min plus tard (jamais toutes les 5 s)
    p.venteAt = now();
    const R = await regles(m); await lireSoldes(true);
    const q = Math.min(num(p.base), Math.max(0, dispo(R.base) - (num(p.avant) || 0)));
    if (!(q > 0) || (R.minB > 0 && q < R.minB)) {
      if (p.id && Array.isArray(p.vcids) && p.vcids.length) await ventePerdue(m, p, R, pourquoi);   // [GO RE BOTS] une vente à la réponse perdue est retrouvée chez Bitvavo AVANT de retirer la position
      delete E.pos[m]; garder();
      noter({ quoi: pourquoi + (q > 0 ? ' : reste sous le minimum de Bitvavo (≈ 5) — à vendre à la main (bouton « max » de l\'appli)' : ' : plus rien à vendre (déjà vendu ?)'), m, ok: q > 0 ? false : true });
      return;
    }
    const pb0 = num(p.base), c0 = num(p.cout);
    // [GO RE BOTS · 11/12/2026] une vente dont la réponse se perd (position des bots) garde son clientOrderId : Bitvavo dira ce qui a été exécuté (ventePerdue)
    // — noté AVANT l'envoi (ordre() garde l'état sur le disque avant d'envoyer : un lanceur coupé pendant la vente la retrouvera), retiré dès que l'issue est connue
    const vcid = crypto.randomUUID();
    if (p.id) p.vcids = (Array.isArray(p.vcids) ? p.vcids : []).concat([vcid]).slice(-6);
    let s;
    try { s = await ordre(m, 'sell', q, pourquoi, vcid); }
    catch (e) { if (!e.inconnu && Array.isArray(p.vcids)) p.vcids = p.vcids.filter(x => x !== vcid); garder(); throw e; }
    if (Array.isArray(p.vcids)) p.vcids = p.vcids.filter(x => x !== vcid);
    const reste = q - s.base;   // un ordre au marché peut être exécuté en partie puis annulé (protection de glissement de Bitvavo) : le non-vendu reste suivi
    // [GO RÉEL BRIQUES · 11/12/2026] résultat NET de la part vendue = reçu (frais déduits, ordre()) − coût d'achat de cette part (frais compris), au prorata
    // de la quantité achetée ; le coût de ce qui reste suit le même prorata. Noté APRÈS la vente (affichage seul, aucun ordre n'en dépend).
    try {
      const part = pb0 > 0 && c0 > 0 ? c0 * Math.min(1, s.base / pb0) : 0, net = r2(s.quote - part);
      if (!E.bilan || typeof E.bilan !== 'object') E.bilan = {};
      if (!Array.isArray(E.ventes)) E.ventes = [];
      const B = E.bilan[m] || (E.bilan[m] = { n: 0, gagnants: 0, net: 0, q: MARCHES[m] });
      B.n++; if (net > 0) B.gagnants++; B.net = r2(B.net + net);
      const v = { m, t: now(), net, q: MARCHES[m], recu: r2(s.quote), cout: r2(part), quoi: txt(pourquoi, 40), id: p.id || null, base: s.base };
      if (p.main) { v.main = true; aLaMain(m, net); }   // [GO MAN RÉEL] la vente d'un achat de Rams : marquée, et comptée aussi à part
      E.ventes.push(v);
      if (E.ventes.length > VENTES_MAX) E.ventes.splice(0, E.ventes.length - VENTES_MAX);
      if (pb0 > 0 && c0 > 0 && reste > 0) p.cout = r2(c0 * reste / pb0);
    } catch (e) {}   // la note ne bloque jamais la suite de la vente
    if (reste > 0 && R.minB > 0 && reste >= R.minB) { p.base = reste; noter({ quoi: pourquoi + ' : vente partielle, le reste sera revendu', m, ok: false }); }
    else delete E.pos[m];
    garder(); return s;
  }
  // [GO MAN RÉEL · 12/12/2026] la part À LA MAIN du bilan (les ventes des achats de Rams) : `bilan` reste le total de ce que l'exécuteur a vendu
  function aLaMain(m, net) {
    if (!E.bilanMain || typeof E.bilanMain !== 'object') E.bilanMain = {};
    const B = E.bilanMain[m] || (E.bilanMain[m] = { n: 0, gagnants: 0, net: 0, q: MARCHES[m] });
    B.n++; if (net > 0) B.gagnants++; B.net = r2(B.net + net);
  }
  // [GO RE BOTS · 11/12/2026] Une vente à l'issue inconnue est TRANCHÉE par Bitvavo (GET /v2/order par clientOrderId), comme un achat (trancher) : sans
  // cela le résultat réel du trade n'était noté nulle part (ni bilan, ni ce que les bots apprennent — relecture du 11/12). Bitvavo injoignable : l'erreur
  // remonte, la position reste, on réessaie à la vente suivante. Coût de la part vendue : au prorata de la quantité, comme une vente ordinaire.
  async function ventePerdue(m, p, R, pourquoi) {
    for (const cid of p.vcids.slice()) {
      let o = null;
      try { o = await appel('GET', '/order?market=' + encodeURIComponent(m) + '&clientOrderId=' + encodeURIComponent(cid), null, cleEnClair()); }
      catch (e) { if (e.inconnu) throw e; o = null; }   // introuvable chez Bitvavo : cet ordre n'est jamais passé
      p.vcids = p.vcids.filter(x => x !== cid);
      const fa = num(o && o.filledAmount) || 0; if (!(fa > 0)) continue;
      const fq = num(o.filledAmountQuote) || 0, fee = num(o.feePaid) || 0, fc = String(o.feeCurrency || ''), recu = fq - (fc === R.quote ? fee : 0);
      const pb = num(p.base), pc = num(p.cout), partR = pb > 0 && pc > 0 ? pc * Math.min(1, fa / pb) : 0, netR = r2(recu - partR);
      if (!E.bilan || typeof E.bilan !== 'object') E.bilan = {};
      if (!Array.isArray(E.ventes)) E.ventes = [];
      const B = E.bilan[m] || (E.bilan[m] = { n: 0, gagnants: 0, net: 0, q: MARCHES[m] });
      B.n++; if (netR > 0) B.gagnants++; B.net = r2(B.net + netR);
      const vR = { m, t: now(), net: netR, q: MARCHES[m], recu: r2(recu), cout: r2(partR), quoi: txt(pourquoi + ' (retrouvée)', 40), id: p.id || null, base: fa };
      if (p.main) { vR.main = true; aLaMain(m, netR); }
      E.ventes.push(vR);
      if (E.ventes.length > VENTES_MAX) E.ventes.splice(0, E.ventes.length - VENTES_MAX);
      if (pb > 0 && pc > 0) { p.base = Math.max(0, pb - fa); p.cout = r2(pc * Math.max(0, pb - fa) / pb); }
      noter({ quoi: 'vente à l\'issue inconnue : retrouvée', m, ok: true, base: fa, quote: r2(recu) });
    }
    garder();
  }
  // ── suivre la poche tendance ──
  // SORTIES : toujours suivies tant qu'une clé est liée et que la poche est celle de l'armement (réduire le risque ne demande aucun interrupteur) ;
  // ENTRÉES : seulement ARMÉ et en AUTO (les deux gestes de Rams).
  async function suivre(voulu, entrees) {
    let n = 0;
    for (const m of Object.keys(E.pos)) {   // sorties d'abord (elles libèrent l'argent)
      if (n >= PAR_TIC) return;
      if (voulu[m] === E.pos[m].t0) continue;
      n++; try { await vendre(m, 'poche : sortie'); } catch (e) { erreur('sortie ' + m + ' : ' + e.message, e.inconnu ? 'reseau' : null); alerte('sortie', 'sortie ' + m + ' échouée : ' + e.message); }
    }
    if (!entrees) return;
    for (const m of Object.keys(voulu)) {
      if (n >= PAR_TIC) return;
      const t0 = voulu[m], q = MARCHES[m];
      if (E.pos[m] || t0 < E.armeAt) continue;
      if (E.tentes[m] && E.tentes[m].inconnu) continue;   // un achat encore à trancher n'est jamais écrasé par une nouvelle entrée (relecture N4)
      const T = E.tentes[m] && E.tentes[m].t0 === t0 ? E.tentes[m] : (E.tentes[m] = { t0, n: 0, t: 0 });
      if (T.inconnu) continue;   // tranché par trancher()
      if (E.entrees[m] && now() - E.entrees[m] < ENTREE_ECART_MS) { if (T.n < ESSAIS_MAX) { T.n = ESSAIS_MAX; erreur('entrée ' + m + ' refusée : déjà une entrée il y a moins de 6 jours (la poche décide une fois par semaine)'); garder(); } continue; }
      if (T.n >= ESSAIS_MAX || now() - T.t < ESSAI_ECART_MS) continue;
      await lireSoldes(false);
      const mise = Math.min(E.mises ? E.mises[q] : 0, dispo(q) * MARGE_FRAIS);
      T.n++; T.t = now(); n++;
      if (!(mise >= 5)) { T.n = ESSAIS_MAX; const mm = 'entrée ' + m + ' ABANDONNÉE : pas assez de ' + q + ' libre (' + r2(dispo(q)) + ')'; erreur(mm); noter({ quoi: mm, m, ok: false }); alerte('entree', mm); garder(); continue; }   // relecture I2
      const R = await regles(m); await lireSoldes(true);
      T.avant = dispo(R.base); T.inconnu = true; T.cid = crypto.randomUUID(); T.mise = mise;   // PESSIMISTE, gardé sur disque avant l'envoi (ordre() garde l'état) : un lanceur coupé pendant l'envoi le retrouvera
      try { const b = await ordre(m, 'buy', mise, 'poche : entrée', T.cid); E.pos[m] = { base: b.base, avant: T.avant, cout: r2(b.quote), q, t0, t: now() }; E.entrees[m] = now(); T.inconnu = false; T.n = ESSAIS_MAX; garder(); }
      catch (e) { if (!e.inconnu) T.inconnu = false; else alerte('inconnu', 'achat ' + m + ' à l\'issue inconnue : ' + e.message + ' (tranché par Bitvavo au tic suivant)'); garder(); erreur('entrée ' + m + ' : ' + e.message); }
    }
  }
  // ── [GO PLAN · 17/12/2026] suivre le BOT TENDANCE (voir l'en-tête) : TD = { voulu : marché → t0, poids : marché → q, joue } ──
  async function suivreT(TD, entrees) {
    let n = 0;
    if (!E.td || typeof E.td !== 'object') E.td = {};
    for (const m of Object.keys(E.pos)) {   // sorties d'abord (elles libèrent l'argent) ; seulement les positions du Bot Tendance
      if (n >= PAR_TIC) return;
      const p = E.pos[m]; if (!p || p.tendance !== true) continue;
      if (TD.voulu[m] === p.t0) continue;
      if (p.venteAt && now() - p.venteAt < VENTE_ECART_MS) continue;
      n++; try { await vendre(m, 'tendance : sortie'); } catch (e) { erreur('sortie ' + m + ' : ' + e.message, e.inconnu ? 'reseau' : null); alerte('sortie', 'sortie ' + m + ' échouée : ' + e.message); }
    }
    if (!entrees) return;
    // la valeur du compte se lit sur un solde RELU après le dernier ordre (une vente juste faite : l'ancien solde, sans la position, ferait une fausse
    // baisse — vu au banc) et des prix de moins d'une minute ; valeur illisible : aucun achat ce tic (l'arrêt ne peut pas être vérifié)
    await lireSoldes(false);
    if (!prixBv || now() - prixAt > SOLDE_MS) { try { await lirePrix(); } catch (e) {} }
    const v = valeurEur(), ref = E.K && num(E.K.val) > 0 ? num(E.K.val) : NaN;
    if (v === null) { if (PLAN.some(m => typeof TD.voulu[m] === 'number' && !E.pos[m])) erreur('valeur du compte illisible (prix Bitvavo) : aucun achat du Bot Tendance tant qu\'elle ne l\'est pas', 'reseau'); return; }
    if (!E.arret && v !== null && ref > 0 && v < ref * (1 - ARRET_BAISSE)) {
      E.arret = { t: now(), val: v, ref };
      const mm = 'ARRÊT du Bot Tendance : le compte vaut ' + v + ' € pour ' + ref + ' € à l\'armement (plus de −' + Math.round(ARRET_BAISSE * 100) + ' %, la pire baisse jamais mesurée) — plus aucun achat, à réexaminer ; les sorties continuent';
      noter({ quoi: mm, ok: false }); erreur(mm); alerte('arret', mm); garder();
    }
    if (E.arret) return;
    for (const m of PLAN) {
      if (n >= PAR_TIC) return;
      const t0 = TD.voulu[m]; if (typeof t0 !== 'number') continue;
      if (E.pos[m] || t0 < E.armeAt || E.td[m] === t0) continue;   // une entrée de la poche n'est achetée qu'UNE fois
      const T0 = E.tentes[m]; if (T0 && T0.inconnu) continue;     // un achat encore à trancher n'est jamais doublé
      const T = (T0 && T0.tendance === true && T0.t0 === t0) ? T0 : (E.tentes[m] = { t0, n: 0, t: 0, tendance: true });
      if (T.n >= ESSAIS_MAX || now() - T.t < ESSAI_ECART_MS) continue;
      if (E.entrees[m] && now() < E.entrees[m] + ENTREE_ECART_MS) { if (!T.ecart) { T.ecart = true; erreur('entrée ' + m + ' en attente : un achat il y a moins de 6 jours (la tendance décide une fois par semaine) — achetée quand les 6 jours seront passés'); garder(); } continue; }   // attend, n'abandonne pas (relecture n° 3)
      const q = num(TD.poids[m]), Kq = num(E.Kq);
      let pris = 0; Object.keys(E.pos).forEach(k => { if (E.pos[k].tendance === true) pris += num(E.pos[k].w) || 0; });
      await lireSoldes(false);
      const mise = Math.min(q * Kq, Math.max(0, 1 - pris) * Kq, dispo('USDC') * MARGE_FRAIS);
      T.n++; T.t = now(); n++;
      if (!(q > 0 && q <= 1) || !(Kq > 0) || !(mise >= MISE_MIN)) { T.n = ESSAIS_MAX; const mm = 'entrée ' + m + ' ABANDONNÉE : mise ' + r2(isFinite(mise) ? mise : 0) + ' USDC (part ' + r2(q * 100) + ' % du capital ' + r2(Kq) + ', libre ' + r2(dispo('USDC')) + ') sous le minimum de ' + MISE_MIN; erreur(mm); noter({ quoi: mm, m, ok: false }); alerte('entree', mm); garder(); continue; }
      const R = await regles(m); await lireSoldes(true);
      const mise2 = Math.min(mise, dispo('USDC') * MARGE_FRAIS);
      T.inconnu = true; T.avant = dispo(R.base); T.cid = crypto.randomUUID(); T.mise = mise2; T.id = 'td' + m.split('-')[0] + t0; T.w = Math.min(q, mise2 / Kq);   // w = la part RÉELLEMENT engagée (bornée), celle que comptent les entrées suivantes   // PESSIMISTE, gardé sur disque avant l'envoi (ordre())
      try { const b = await ordre(m, 'buy', mise2, 'tendance : entrée', T.cid); E.pos[m] = { base: b.base, avant: T.avant, cout: r2(b.quote), q: MARCHES[m], t0, t: now(), id: T.id, tendance: true, w: Math.min(q, mise2 / Kq) }; E.entrees[m] = now(); E.td[m] = t0; T.inconnu = false; T.n = ESSAIS_MAX; garder(); }
      catch (e) { if (e.inconnu) alerte('inconnu', 'achat ' + m + ' à l\'issue inconnue : ' + e.message + ' (tranché par Bitvavo au tic suivant)'); else T.inconnu = false; garder(); erreur('entrée ' + m + ' : ' + e.message, e.inconnu ? 'reseau' : null); }
    }
  }
  // ── [GO RE BOTS · 11/12/2026] suivre les BOTS du RE (voir l'en-tête) ──
  function refuser(d, pourquoi, main) {
    if (!E.refus || typeof E.refus !== 'object') E.refus = {};
    E.refus[d.id] = { m: d.m, t: now(), pourquoi: txt(pourquoi, 160) };
    if (main) E.refus[d.id].main = true;
    const ks = Object.keys(E.refus); if (ks.length > REFUS_MAX) ks.sort((a, b) => E.refus[a].t - E.refus[b].t).slice(0, ks.length - REFUS_MAX).forEach(k => { delete E.refus[k]; });
    noter({ quoi: main ? 'à la main : achat non exécuté' : 'bots : achat non exécuté', m: d.m, ok: false, err: txt(pourquoi, 160) }); garder();
  }
  // ── [GO MAN RÉEL · 12/12/2026] l'achat À LA MAIN de Rams (voir l'en-tête) : o = { id, t } de l'ordre signé, déjà vérifié (signature, jamais deux fois) ──
  async function acheterMain(a, qui, o) {
    const d = { id: String(o && o.id), m: txt(a && a.m, 20) };
    const non = pq => { refuser(d, pq, true); return erreur('achat à la main ' + d.m + ' : ' + pq); };
    if (!(d.m in MARCHES)) return non('marché hors de la liste permise');
    if (!E.cle) return non('aucune clé Bitvavo liée');
    if (qui !== E.cle.kid && !mainAutorisee(qui)) return non('seule la tablette qui a lié la clé (' + E.cle.kid + ') achète à la main avec ton vrai argent, ou un appareil qu\'elle a autorisé (Argent réel · Bitvavo › 📱 Autoriser)');   // [GO MAN TÉLÉPHONE]
    if (E.mode !== 'bots' && E.mode !== 'tendance') return non('le RE du serveur ne suit pas encore les bots : aucun achat à la main');   // [GO PLAN] ni le Bot Tendance
    const mise$ = typeof a.mise === 'number' ? a.mise : NaN;
    if (!(mise$ > 0) || !(mise$ <= 1e6)) return non('mise hors forme');
    if (!(typeof o.t === 'number') || now() - o.t > DEMANDE_MAX_MS) return non('ordre de plus de 2 min : le prix a pu changer');
    if (E.pos[d.m]) return non('une position ' + d.m + ' est déjà tenue sur Bitvavo : ferme-la d\'abord');
    if (E.tentes[d.m] && E.tentes[d.m].inconnu) return non('un achat ' + d.m + ' attend encore la réponse de Bitvavo');
    const q = MARCHES[d.m];
    let R, mise;
    try {
      let u = 1;   // la mise de la fiche est en $ (= USDC) ; un marché en euros la reçoit au prix USDC-EUR de Bitvavo
      if (q === 'EUR') u = await prix(CONV);
      R = await regles(d.m); await lireSoldes(true);   // solde relu juste avant l'envoi
      mise = mise$ * u;
      if (!(mise >= MISE_MIN)) return non('mise ' + r2(mise) + ' ' + q + ' sous le minimum (' + MISE_MIN + ' ' + q + ' : en dessous, la revente peut passer sous le minimum de Bitvavo)');
      if (mise > dispo(q) * MARGE_FRAIS) return non('pas assez de ' + q + ' libre : ' + r2(dispo(q) * MARGE_FRAIS) + ' ' + q + ' au plus (tu demandes ' + r2(mise) + ')');
    } catch (e) { return non(e.message); }   // rien n'a été envoyé
    // PESSIMISTE, gardé sur disque avant l'envoi (ordre() garde l'état) : un lanceur coupé pendant l'envoi retrouvera l'achat (trancher())
    const T = E.tentes[d.m] = { id: d.id, t0: o.t, n: ESSAIS_MAX, t: now(), avant: dispo(R.base), inconnu: true, cid: crypto.randomUUID(), mise, main: true };
    try {
      const b = await ordre(d.m, 'buy', mise, 'à la main : achat', T.cid, true);
      E.pos[d.m] = { base: b.base, avant: T.avant, cout: r2(b.quote), q, t0: o.t, t: now(), id: d.id, main: true }; T.inconnu = false; E.err = null; garder(); return true;
    } catch (e) {
      if (e.inconnu) { alerte('inconnu', 'achat à la main ' + d.m + ' à l\'issue inconnue : ' + e.message + ' (tranché par Bitvavo au tic suivant)'); garder(); return erreur('achat à la main ' + d.m + ' : ' + e.message, 'reseau'); }
      T.inconnu = false; return non(e.message);
    }
  }
  async function suivreBots(B, entrees) {
    let n = 0;
    for (const f of B.fermer) {   // sorties d'abord (elles libèrent l'argent) ; jamais sur une absence : l'id de la fermeture est celui de la position tenue
      if (n >= PAR_TIC) return;
      const p = E.pos[f.m]; if (!p || p.id !== f.id) continue;
      if (p.venteAt && now() - p.venteAt < VENTE_ECART_MS) continue;
      n++; try { await vendre(f.m, p.main ? 'à la main : sortie' : p.tendance ? 'tendance : ton geste' : 'bots : sortie'); } catch (e) { erreur('sortie ' + f.m + ' : ' + e.message, e.inconnu ? 'reseau' : null); alerte('sortie', 'sortie ' + f.m + ' échouée : ' + e.message); }
    }
    for (const d of B.ouvrir) {
      if (n >= PAR_TIC) return;
      const q = MARCHES[d.m], T0 = E.tentes[d.m];
      if (E.refus && E.refus[d.id]) continue;   // déjà rendue à la page
      if (E.mode === 'tendance') { refuser(d, 'le RE suit le Bot Tendance (go plan, 17/12) : les bots n\'achètent plus en réel tant qu\'ils n\'ont rien prouvé'); continue; }
      if (E.pos[d.m]) { if (E.pos[d.m].id !== d.id) refuser(d, 'une position ' + d.m + ' est déjà tenue sur Bitvavo'); continue; }
      if (T0 && T0.inconnu) continue;   // un achat encore à trancher (trancher()) : jamais un 2e achat sur ce marché
      if (T0 && T0.id === d.id) { refuser(d, 'achat déjà tenté pour cette décision : jamais deux fois'); continue; }
      if (!entrees) { refuser(d, E.arme ? 'MANU : aucun achat' : 'désarmé : aucun achat'); continue; }
      if (d.t < E.armeAt) { refuser(d, 'décision d\'avant l\'armement'); continue; }
      if (now() - d.t > DEMANDE_MAX_MS) { refuser(d, 'décision de plus de 2 min : le prix a pu changer'); continue; }
      await lireSoldes(false);
      let u = 1;   // la mise des bots est en $ (= USDC) ; un marché en euros la reçoit au prix USDC-EUR de Bitvavo
      if (q === 'EUR') { u = (prixBv && now() - prixAt <= 300000) ? num(prixBv[CONV]) : 0; if (!(u > 0)) { try { u = await prix(CONV); } catch (e) { u = 0; } } if (!(u > 0)) { refuser(d, 'prix USDC-EUR illisible'); continue; } }
      n++;
      // la mise : celle des bots (en $ → monnaie du marché), au moins MISE_MIN (revente possible), au plus la part d'UNE paire fixée à l'armement (E.mises :
      // argent libre ÷ 11, ce que Rams a accepté en armant — une seule décision n'engage jamais tout le compte), jamais plus que le solde libre
      const miseDe = () => Math.min(Math.max(d.mise * u, MISE_MIN), (E.mises && num(E.mises[q]) > 0) ? num(E.mises[q]) : Infinity, dispo(q) * MARGE_FRAIS);
      // [GO SÉANCES LECTURE · 16/12/2026] heure agitée (d.f < 1, relève validée) : la mise ENVOYÉE × f — après la part d'une paire et le solde, jamais sous
      // MISE_MIN, jamais au-dessus d'avant ; sans f : la mise d'avant au centime près
      const seance = (b) => (d.f > 0 && d.f < 1) ? Math.min(b, Math.max(MISE_MIN, b * d.f)) : b;
      if (!(miseDe() >= MISE_MIN)) { const mm = 'pas assez de ' + q + ' libre (' + r2(dispo(q)) + ' ; minimum ' + MISE_MIN + ')'; refuser(d, mm); alerte('entree', 'entrée ' + d.m + ' non exécutée : ' + mm); continue; }
      const R = await regles(d.m); await lireSoldes(true);
      const mise = seance(miseDe());   // solde relu juste avant l'envoi ; × facteur de la séance (12f) à une heure agitée
      // PESSIMISTE, gardé sur disque avant l'envoi (ordre() garde l'état) : un lanceur coupé pendant l'envoi retrouvera l'achat (trancher())
      const T = E.tentes[d.m] = { id: d.id, t0: d.t, n: ESSAIS_MAX, t: now(), avant: dispo(R.base), inconnu: true, cid: crypto.randomUUID(), mise };
      try { const b = await ordre(d.m, 'buy', mise, 'bots : entrée', T.cid); E.pos[d.m] = { base: b.base, avant: T.avant, cout: r2(b.quote), q, t0: d.t, t: now(), id: d.id }; T.inconnu = false; garder(); }
      catch (e) {
        if (e.inconnu) { alerte('inconnu', 'achat ' + d.m + ' à l\'issue inconnue : ' + e.message + ' (tranché par Bitvavo au tic suivant)'); garder(); }
        else { T.inconnu = false; refuser(d, e.message); }
        erreur('entrée ' + d.m + ' : ' + e.message, e.inconnu ? 'reseau' : null);
      }
    }
  }
  function botsValide(b) {
    if (!b || typeof b !== 'object' || Array.isArray(b) || !Array.isArray(b.ouvrir) || !Array.isArray(b.fermer)) return null;
    const N = Object.keys(MARCHES).length; if (b.ouvrir.length > N || b.fermer.length > N) return null;
    const o = { ouvrir: [], fermer: [] }, vus = {};
    for (const d of b.ouvrir) {
      if (!d || typeof d !== 'object' || !(d.m in MARCHES) || !RE_DEM.test(String(d.id)) || typeof d.t !== 'number' || !isFinite(d.t) || d.t < T0_MIN || d.t > now() + 300000
        || typeof d.mise !== 'number' || !isFinite(d.mise) || !(d.mise > 0) || d.mise > 1e6 || vus[d.m]) return null;
      vus[d.m] = true; o.ouvrir.push({ m: d.m, id: String(d.id), t: d.t, mise: d.mise });
      // [GO SÉANCES LECTURE · 16/12/2026] facteur de mise de la séance (js/12f : ÷ agitation de l'heure, < 1) : un facteur hors de ]0 ; 1[ est ignoré (mise
      // d'avant), jamais une raison de refuser la relève ; borné à 0,5 (agitation mesurée au plus ≈ 1,97 : 1,44 / 0,73, table de 12f)
      if (typeof d.f === 'number' && isFinite(d.f) && d.f > 0 && d.f < 1) o.ouvrir[o.ouvrir.length - 1].f = Math.max(0.5, d.f);
    }
    for (const f of b.fermer) { if (!f || typeof f !== 'object' || !(f.m in MARCHES) || !RE_DEM.test(String(f.id))) return null; o.fermer.push({ m: f.m, id: String(f.id) }); }
    return o;
  }
  // [GO PLAN · 17/12/2026] la relève du Bot Tendance : marchés du PLAN seulement, t0 daté, part du capital q dans ]0 ; 1], joue booléen
  function tendValide(x) {
    if (!x || typeof x !== 'object' || Array.isArray(x) || !x.voulu || typeof x.voulu !== 'object' || Array.isArray(x.voulu) || !x.poids || typeof x.poids !== 'object' || Array.isArray(x.poids)) return null;
    const o = { voulu: {}, poids: {}, joue: x.joue === true }, ks = Object.keys(x.voulu);
    if (ks.length > PLAN.length) return null;
    for (const m of ks) {
      const t = x.voulu[m], q = x.poids[m];
      if (PLAN.indexOf(m) < 0 || typeof t !== 'number' || !isFinite(t) || t < T0_MIN || t > now() + 300000 || typeof q !== 'number' || !isFinite(q) || !(q > 0) || q > 1) return null;
      o.voulu[m] = t; o.poids[m] = q;
    }
    return o;
  }
  function voulValide(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const o = {}, ks = Object.keys(v); if (ks.length > Object.keys(MARCHES).length) return null;
    for (const m of ks) { const t = v[m]; if (!(m in MARCHES) || typeof t !== 'number' || !isFinite(t) || t < T0_MIN || t > now() + 300000) return null; o[m] = t; }
    return o;
  }
  function statut() {
    const s = {};
    if (soldes) ['EUR', 'USDC'].concat(Object.keys(E.pos).map(m => m.split('-')[0])).forEach(k => { if (soldes[k]) s[k] = soldes[k].dispo; });
    const pos = {}; Object.keys(E.pos).forEach(m => { const p = E.pos[m]; pos[m] = { base: p.base, cout: p.cout, q: p.q, t0: p.t0, t: p.t, id: p.id || null }; if (p.main) pos[m].main = true; });
    Object.keys(E.pos).forEach(m => { const p = E.pos[m]; if (p.tendance === true) { pos[m].tendance = true; pos[m].w = num(p.w) || 0; } });   // [GO PLAN] position du Bot Tendance
    const attente = {}; Object.keys(E.tentes).forEach(m => { const T = E.tentes[m]; if (T && T.inconnu && T.id) attente[m] = T.id; });   // [GO RE BOTS] achats à l'issue encore inconnue
    // [GO RÉEL BRIQUES · 11/12/2026] prix (5 min au plus, comme valeurEur) : USDC-EUR et les marchés tenus ; bilan et 30 dernières ventes pour « Mes paires »
    const frais = !!prixBv && now() - prixAt <= 300000, prix = {};
    if (frais) Object.keys(E.pos).forEach(m => { if (prixBv[m] > 0) prix[m] = prixBv[m]; });
    const o = { v: V, t: now(), lie: !!E.cle, empreinte: E.empreinte, arme: E.arme, armeAt: E.armeAt, K: E.K, mises: E.mises ? { USDC: r2(E.mises.USDC), EUR: r2(E.mises.EUR) } : null,
      soldes: soldes ? s : null, soldesAt, valeur: valeurEur(), pos, journal: E.journal.slice(-15), err: E.err, errReseau: E.errReseau || null, essai: E.essai, jour: E.jour, auto: vuAuto, ip, kMin: K_MIN, essaiEur: ESSAI_EUR,
      usdcEur: frais && prixBv[CONV] > 0 ? prixBv[CONV] : null, prix, prixAt: frais ? prixAt : 0, bilan: E.bilan || {}, bilanMain: (E.bilanMain && typeof E.bilanMain === 'object') ? E.bilanMain : {}, ventes: (Array.isArray(E.ventes) ? E.ventes : []).slice(-30),
      mode: E.mode === 'bots' ? 'bots' : 'poche', refus: (E.refus && typeof E.refus === 'object') ? E.refus : {}, attente, miseMin: MISE_MIN,
      lieePar: E.cle && E.cle.kid ? E.cle.kid : null, mains: E.cle && Array.isArray(E.mains) ? E.mains.filter(epingleeSure) : [] };   // [GO MAN TÉLÉPHONE] qui a lié la clé, qui peut acheter à la main
    if (E.mode === 'tendance') o.mode = 'tendance';   // [GO PLAN] le Bot Tendance : son capital, l'arrêt, ses marchés
    o.Kq = num(E.Kq) > 0 ? r2(E.Kq) : null; o.arret = E.arret || null; o.plan = PLAN; o.btcEur = frais && num(prixBv['BTC-EUR']) > 0 ? num(prixBv['BTC-EUR']) : null;
    return o;
  }
  // entree (lue dans la page) : { pret, auto, poche, voulu, ordres: [{ id, texte }] } — ou null (page pas prête)
  function tic(entree) { const p = enCours.then(() => tic1(entree)); enCours = p.catch(() => {}); return p; }   // jamais deux tics à la fois
  async function tic1(entree) {
    const e = entree && typeof entree === 'object' ? entree : null;
    vuAuto = e ? e.auto === true : null;
    vuPoche = e && e.pret === true && typeof e.poche === 'number' && isFinite(e.poche) ? e.poche : null;
    for (const o of (e && Array.isArray(e.ordres) ? e.ordres.slice(0, 8) : [])) {
      const a = verifier(o && o.id, o && o.texte);
      if (typeof a === 'string') { noter({ quoi: 'ordre refusé', ok: false, err: a }); erreur('ordre refusé : ' + a); garder(); continue; }
      try { await agir(a.a, a.kid, a); } catch (x) { erreur(a.a.action + ' : ' + x.message); }
    }
    // [GO RE BOTS · 11/12/2026] la 1re relève qui porte « bots » fait passer l'exécuteur en mode bots, pour toujours : la poche ne commande plus rien
    const B = (e && e.pret === true && e.bots !== undefined && e.bots !== null) ? botsValide(e.bots) : null;
    if (B && E.mode !== 'bots' && E.mode !== 'tendance') {   // [GO PLAN] le Bot Tendance ne repasse jamais aux bots par une relève
      E.mode = 'bots'; E.poche = null;
      Object.keys(E.pos).forEach(m => { if (!E.pos[m].id) E.pos[m].id = 'p' + E.pos[m].t0; });   // une position achetée pour la poche reste tenue : la page l'adopte, les bots décident de sa sortie
      noter({ quoi: 'le RE suit désormais les BOTS d\'AURA (la poche tendance ne commande plus aucun ordre)', ok: true }); garder();
    }
    // [GO PLAN · 17/12/2026] la 1re relève qui porte « tendance » fait passer l'exécuteur au Bot Tendance, pour toujours, et le DÉSARME (Rams ré-arme : tout en USDC)
    const TD = (e && e.pret === true && e.tendance !== undefined && e.tendance !== null) ? tendValide(e.tendance) : null;
    if (TD && E.mode !== 'tendance') {
      const etaitArme = E.arme; E.mode = 'tendance'; E.poche = null; E.arme = false;
      noter({ quoi: 'le RE suit désormais le BOT TENDANCE (go plan) : BTC, ETH, SOL, XRP en USDC' + (etaitArme ? ' — DÉSARMÉ : ré-arme depuis ta tablette (tout l\'argent libre passe en USDC)' : ''), ok: true }); garder();
    }
    const tend = E.mode === 'tendance';
    if (tend && e && e.pret === true && e.tendance && !TD && E.cle) { erreur('Bot Tendance illisible (marché hors du plan, date ou part hors forme) : ni entrée ni sortie'); alerte('tendance', 'Bot Tendance illisible : sorties gelées'); }
    // la page ne remet plus le Bot Tendance (plan remis à 0, module absent) alors qu'il tient des positions : leurs sorties ne sont plus suivies — dit, jamais en silence
    if (tend && e && e.pret === true && !e.tendance && E.cle && Object.keys(E.pos).some(m => E.pos[m] && E.pos[m].tendance === true)) { erreur('la page ne remet plus le Bot Tendance : ses positions (' + Object.keys(E.pos).filter(m => E.pos[m].tendance === true).join(', ') + ') ne suivent plus la tendance — ton ✕ ou « Tout vendre » les vendent'); alerte('tendanceAbsente', 'Bot Tendance absent de la page : sorties gelées'); }
    const bots = E.mode === 'bots' || tend;
    if (bots && e && e.pret === true && e.bots && !B && E.cle) { erreur('décisions des bots illisibles (marché hors liste, id ou mise hors forme) : rien n\'est suivi, ni entrée ni sortie'); alerte('bots', 'décisions des bots illisibles : sorties gelées'); }
    if (!bots) if (E.arme && E.poche !== null && vuPoche !== null && vuPoche !== E.poche) { E.arme = false; noter({ quoi: 'désarmé : la poche tendance a été remise à zéro (rien n\'est vendu)', ok: false }); erreur('poche tendance remise à zéro : désarmé, rien vendu'); garder(); }
    const voulu = !bots && e && e.pret === true ? voulValide(e.voulu) : null;
    if (!bots && e && e.pret === true && e.voulu && !voulu && E.cle) { erreur('poche tendance illisible (marché hors liste ou date impossible) : rien n\'est suivi, ni entrée ni sortie'); alerte('poche', 'poche tendance illisible : sorties gelées'); }
    if (E.cle && Object.keys(E.tentes).some(m => E.tentes[m] && E.tentes[m].inconnu)) { try { await trancher(); } catch (x) { erreur('issue inconnue : ' + x.message, x.inconnu ? 'reseau' : null); } }
    const memePoche = E.poche !== null && vuPoche !== null && vuPoche === E.poche;   // poche remise à zéro (ou jamais armé) : aucune vente automatique
    if (E.cle && voulu && memePoche) { try { await suivre(voulu, E.arme && vuAuto === true); } catch (x) { erreur(x.message, x.inconnu ? 'reseau' : null); } }
    // [GO PLAN] la poche n'est plus celle de l'armement (sauvegarde restaurée, poche refaite) : désarmé, RIEN vendu ni acheté — ses positions attendent ton ✕ ou
    // « Tout vendre », ou un nouvel armement (relecture n° 1 : sinon la nouvelle poche vendrait en réel ce qu'elle ne tient pas)
    const autreT = tend && E.poche !== null && vuPoche !== null && vuPoche !== E.poche;
    if (autreT && E.cle && (E.arme || Object.keys(E.pos).some(m => E.pos[m] && E.pos[m].tendance === true)) && !E.pocheDite) { E.arme = false; E.pocheDite = vuPoche; noter({ quoi: 'Bot Tendance : la poche a été remise à zéro — désarmé, rien vendu (ton ✕, « Tout vendre » ou ré-armer)', ok: false }); erreur('poche du Bot Tendance remise à zéro : désarmé, rien vendu'); alerte('tendancePoche', 'poche du Bot Tendance remise à zéro : désarmé, sorties gelées'); garder(); }
    if (tend && E.cle && TD && !autreT) { try { await suivreT(TD, E.arme && vuAuto === true && TD.joue === true); } catch (x) { erreur(x.message, x.inconnu ? 'reseau' : null); } }
    if (bots && E.cle && B) { try { await suivreBots(B, E.arme && vuAuto === true); } catch (x) { erreur(x.message, x.inconnu ? 'reseau' : null); } }
    if (E.cle && now() - soldesAt >= SOLDE_MS) {
      try { await lireSoldes(true); rateReseau = 0; if (E.errReseau) { E.errReseau = null; garder(); } try { await lirePrix(); } catch (e) {} }
      catch (x) { if (x.inconnu) { rateReseau++; erreur(x.message, 'reseau'); if (rateReseau >= 5) alerte('reseau', 'Bitvavo injoignable ' + rateReseau + ' fois de suite : ' + x.message); } else erreur(x.message); }
    }
    return statut();
  }
  return { tic, statut, V, occupe: () => enCours };
}

module.exports = { creerReel, dechiffrer, signature, kid, tronque, MARCHES, CONV, ESSAI_MARCHE, ACTIONS, INFO, V, K_MIN, MISE_MIN, DEMANDE_MAX_MS, PLAN, ARRET_BAISSE };
