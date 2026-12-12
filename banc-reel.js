// [GO RÉEL BRIQUES · 11/12/2026] + R4 : statut porte usdcEur / prix des marchés tenus ; résultat NET de chaque vente (bilan, ventes : reçu − coût de la part
//   vendue, frais compris ; vente partielle : coût du reste au prorata ; vente à la réponse perdue : non comptée) ; + 2 mutants (R8).
// banc-reel.js — [GO RÉEL · 07/12/2026] VERSION 20261207g · l'exécuteur Bitvavo (serveur/reel.js), la page (js/19e-reel.js) et l'ordre signé « reel » (19b)
// Rams (07/12 21:45 « Go reel ») : AURA passe de VRAIS ordres sur son compte Bitvavo en suivant la poche tendance, plafonné à son dépôt.
// Ce banc fait tourner le VRAI serveur/reel.js contre un FAUX Bitvavo (même signature HMAC, mêmes champs que docs.bitvavo.com, frais AJOUTÉS au montant :
// le cas le plus dur), avec de VRAIS ordres signés ECDSA (WebCrypto, comme la tablette) et la VRAIE clé chiffrée par js/19e-reel.js (WebCrypto) :
//   R1 signature HMAC = vecteur publié par Bitvavo · R2 chiffrement 19e (WebCrypto) ↔ déchiffrement du lanceur (Node), témoins : autre clé, octet changé
//   R3 ordres signés revérifiés par le lanceur (témoins : signature fausse, clé non épinglée, rejeu, ordre périmé, autre commande)
//   R4 scénario complet : lier → essai 6 € → armer → entrées / sorties de la poche → désarmer → poche remise à zéro → achat à l'issue inconnue → plafonds
//   R5 la page : voulu = positions LONG de S.tendance au marché de COUT_RE_BITVAVO ; R6 listes cohérentes (10e6 ↔ reel.js) ; R7 19b, 19c, HTML, aucun retrait
//   R8 TÉMOINS : 24 mutants de serveur/reel.js (une garde retirée chacun) — le scénario doit tous les tuer.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const subtle = crypto.webcrypto.subtle;
let pass = 0, fail = 0;
async function T(name, fn) { try { await fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); } }
const b64u = b => Buffer.from(b).toString('base64url'), utf8 = s => new TextEncoder().encode(s);
const kidOf = j => crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + j.x + '","y":"' + j.y + '"}').digest('hex').slice(0, 16);

// ── le faux Bitvavo ──
const PX = { 'BTC-USDC': 50000, 'ETH-USDC': 3000, 'SOL-USDC': 150, 'XRP-USDC': 2, 'ADA-USDC': 0.5, 'DOGE-USDC': 0.2, 'PEPE-USDC': 0.00001,
  'AVAX-EUR': 30, 'LINK-EUR': 15, 'BNB-EUR': 600, 'DOT-EUR': 5, 'USDC-EUR': 0.9, 'BTC-EUR': 45000 };
function fauxBitvavo(cle, secret, soldes) {
  const B = Object.assign({}, soldes), st = { ordres: [], panne: null, coupe: false, B, parCid: {} };
  const fee = m => m.endsWith('-USDC') ? 0.0005 : m === 'USDC-EUR' ? 0.001 : 0.0025;
  const rep = (status, j) => ({ status, texte: JSON.stringify(j) }), err = (status, code, m) => rep(status, { errorCode: code, error: m });
  const liste = Object.keys(PX).map(m => { const [b, q] = m.split('-'); return { market: m, status: 'trading', base: b, quote: q, quantityDecimals: m === 'PEPE-USDC' ? 0 : m === 'USDC-EUR' ? 6 : 8,
    notionalDecimals: q === 'EUR' ? 2 : 6, minOrderInQuoteAsset: '5', minOrderInBaseAsset: String(5 / PX[m]) }; });
  st.http = async (methode, url, h, corps) => {
    if (st.coupe) throw new Error('ECONNRESET');
    const u = new URL(url), p = u.pathname + u.search;
    if (u.hostname !== 'api.bitvavo.com') return err(404, 0, 'hôte');
    if (p === '/v2/markets') return rep(200, liste);
    if (u.pathname === '/v2/ticker/price') return u.searchParams.get('market') ? rep(200, { market: u.searchParams.get('market'), price: String(PX[u.searchParams.get('market')]) }) : rep(200, Object.keys(PX).map(m => ({ market: m, price: String(PX[m]) })));
    if (h['Bitvavo-Access-Key'] !== cle) return err(403, 305, 'No active API key found.');
    const sig = crypto.createHmac('sha256', secret).update(h['Bitvavo-Access-Timestamp'] + methode + p + (corps || '')).digest('hex');
    if (sig !== h['Bitvavo-Access-Signature'] || !(+h['Bitvavo-Access-Window'] <= 60000)) return err(403, 309, 'The signature is invalid.');
    if (p === '/v2/balance' && methode === 'GET') return rep(200, Object.keys(B).map(s => ({ symbol: s, available: String(B[s]), inOrder: '0' })));
    if (u.pathname === '/v2/order' && methode === 'GET') { const o = st.parCid[u.searchParams.get('clientOrderId')]; return o && u.searchParams.get('market') === o.market ? rep(200, o) : err(404, 240, 'No order found.'); }
    if (p === '/v2/order' && methode === 'POST') {
      const o = JSON.parse(corps);
      if (!Number.isInteger(o.operatorId)) return err(400, 203, 'operatorId parameter is required.');
      if (o.orderType !== 'market' || !PX[o.market]) return err(400, 205, 'hors forme');
      st.ordres.push(o);
      if (st.panne === '216') { st.panne = null; return err(400, 216, 'Insufficient balance.'); }
      if (st.refus === o.market && o.side === 'sell') return err(400, 212, 'amount is below the minimum allowed value.');
      const [b, q] = o.market.split('-'), px = PX[o.market], f = fee(o.market);
      let fa, fq, fe;
      if (o.side === 'buy') { fq = +o.amountQuote; fe = fq * f; if (!(fq >= 5) || fq + fe > (B[q] || 0) + 1e-9) return err(400, 216, 'Insufficient balance.'); B[q] -= fq + fe; fa = fq / px; B[b] = (B[b] || 0) + fa; }
      else { fa = +o.amount; if (!(fa > 0) || fa > (B[b] || 0) + 1e-12) return err(400, 216, 'Insufficient balance.'); if (fa * px < 5) return err(400, 212, 'amount is below the minimum allowed value.');
        if (st.panne === 'partiel') { st.panne = null; fa = fa * 0.3; st.statut = 'canceled'; } fq = fa * px; fe = fq * f; B[b] -= fa; B[q] = (B[q] || 0) + fq - fe; }
      const fait = { orderId: 'o' + st.ordres.length, clientOrderId: o.clientOrderId, market: o.market, side: o.side, status: st.statut || 'filled', filledAmount: String(fa), filledAmountQuote: String(fq), feePaid: String(fe), feeCurrency: q };
      st.parCid[o.clientOrderId] = fait; const r = rep(200, fait);
      st.statut = null;
      if (st.panne === 'perdue') { st.panne = null; throw new Error('plus de 15 s'); }   // exécuté chez Bitvavo, réponse perdue
      return r;
    }
    return err(404, 0, 'route');
  };
  return st;
}
// ── la tablette : clé d'ordres ECDSA (WebCrypto) et ordres signés comme 19b ──
async function tablette() { const kp = await subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']); const j = await subtle.exportKey('jwk', kp.publicKey); const jwk = { kty: 'EC', crv: 'P-256', x: j.x, y: j.y }; return { kp, jwk, id: kidOf(jwk) }; }
let seq = 0;
async function signe(tab, args, o) {
  o = o || {}; seq++;
  const id = o.id || ('20261207-' + String(seq).padStart(6, '0') + '-' + crypto.randomBytes(3).toString('hex'));
  const corps = JSON.stringify({ v: 1, id, cmd: o.cmd || 'reel', t: o.t, ttl: 180, args });
  const sig = b64u(new Uint8Array(await subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, (o.par || tab).kp.privateKey, utf8(corps))));
  return { id, texte: JSON.stringify({ ordre: 1, corps, cle: tab.id, sig, jwk: tab.jwk }) };
}
// ── la page (19e) dans une vm : chiffrer() WebCrypto et pourLanceur() ──
function page19e(role, S, pret) {
  const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3;
  const ctx = { window: { __AURA_ROLE: role, _stateReady: pret === true }, S, crypto: crypto.webcrypto, TextEncoder, btoa: s => Buffer.from(s, 'binary').toString('base64'), setInterval: () => 0, document: { getElementById: () => null, activeElement: null }, Object, JSON, String, Math, isFinite, parseFloat, Uint8Array, Promise };
  vm.createContext(ctx); vm.runInContext(s10.slice(a, b), ctx); vm.runInContext(rd('js/19e-reel.js'), ctx);
  return ctx.window._auraReel;
}
async function clesServeur() { const kp = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }); const j = kp.publicKey.export({ format: 'jwk' }); return { priv: kp.privateKey, pub: { x: j.x, y: j.y } }; }

// ── le scénario (rejoué sur chaque mutant) → [[nom, vrai/faux], …] ──
async function scenario(fichier) {
  delete require.cache[require.resolve(fichier)];
  const M = require(fichier), C = [], ok = (n, v) => C.push([n, !!v]);
  const ETAT = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-')), CLE = 'a1b2c3' + 'd'.repeat(58), SECRET = 'e'.repeat(128);
  const srv = await clesServeur(), tab = await tablette(), autre = await tablette(), tab2 = await tablette();
  const F = fauxBitvavo(CLE, SECRET, { EUR: 110, BTC: 0.01 });   // 0,01 BTC à Rams AVANT AURA : jamais touchés
  let NOW = Date.UTC(2026, 11, 7, 22, 0, 0), epingles = null; const alertes = [];
  try {
  const R = M.creerReel({ ETAT, CODE: ROOT, now: () => NOW, journal: () => {}, signaler: (n, m) => alertes.push(m), http: F.http, clePrivee: () => srv.priv, cles: () => epingles || [{ id: tab.id, jwk: tab.jwk }, { id: tab2.id, jwk: tab2.jwk }] });
  const POCHE = Date.UTC(2026, 11, 7, 20, 31);
  let auto = true, poche = POCHE, voulu = {};
  const tic = async (ordres) => { NOW += 5000; return R.tic({ pret: true, auto, poche, voulu, ordres: ordres || [] }); };
  const P = page19e('ecran', {});
  const blob = await P.chiffrer(srv.pub, CLE, SECRET, tab.id);
  // lier : témoin d'abord (clé chiffrée pour un AUTRE serveur)
  const autreSrv = await clesServeur();
  let s = await tic([await signe(tab, Object.assign({ action: 'cle' }, await P.chiffrer(autreSrv.pub, CLE, SECRET, tab.id)), { t: NOW })]);
  ok('lier : clé chiffrée pour un autre serveur → refusée', !s.lie && /clé refusée/.test(s.err && s.err.m));
  s = await tic([await signe(tab, Object.assign({ action: 'cle' }, blob), { t: NOW })]);
  ok('lier : clé liée, solde lu (110 €)', s.lie && s.empreinte === 'a1b2c3' && s.soldes && s.soldes.EUR === 110);
  ok('valeur du compte en € : 110 (les 0,01 BTC de Rams ne sont pas comptés)', s.valeur === 110);
  F.coupe = true; NOW += 61000; s = await tic(); ok('Bitvavo injoignable : erreur passagère dite à part (E.errReseau)', s.errReseau && !alertes.length);
  F.coupe = false; NOW += 61000; s = await tic(); ok('1er appel réussi : l\'erreur passagère s\'efface', !s.errReseau);
  s = await tic([await signe(autre, { action: 'lire' }, { t: NOW })]); const vraie = s.err && s.err.m;
  F.coupe = true; NOW += 61000; s = await tic(); F.coupe = false; NOW += 61000; s = await tic();
  ok('une vraie erreur reste affichée après une coupure passagère puis un appel réussi', vraie && s.err && s.err.m === vraie && !s.errReseau);
  F.coupe = true; for (let i = 0; i < 5; i++) { NOW += 61000; s = await tic(); } F.coupe = false;
  ok('5 échecs de suite : une alerte Sentry, une seule', alertes.filter(a => /injoignable 5 fois/.test(a)).length === 1);
  NOW += 61000; s = await tic();
  const disque = fs.readFileSync(path.join(ETAT, 'reel', 'etat.json'), 'utf8');
  ok('disque : ni la clé ni le secret en clair ; fichier 0600', disque.indexOf(CLE) < 0 && disque.indexOf(SECRET) < 0 && (fs.statSync(path.join(ETAT, 'reel', 'etat.json')).mode & 0o077) === 0);
  ok('statut : aucun secret, aucune clé chiffrée', JSON.stringify(s).indexOf(CLE) < 0 && JSON.stringify(s).indexOf(SECRET) < 0 && JSON.stringify(s).indexOf(blob.c) < 0);
  // ordres signés : témoins
  const n0 = F.ordres.length;
  s = await tic([await signe(tab, { action: 'essai' }, { t: NOW, par: autre })]); ok('signature d\'une autre clé → refusé', /signature fausse/.test(s.err.m) && F.ordres.length === n0);
  s = await tic([await signe(autre, { action: 'essai' }, { t: NOW })]); ok('clé non épinglée → refusé', /non épinglée/.test(s.err.m) && F.ordres.length === n0);
  s = await tic([await signe(tab, { action: 'essai' }, { t: NOW - 20 * 60000 })]); ok('ordre de 20 min → refusé (périmé)', /périmé/.test(s.err.m) && F.ordres.length === n0);
  s = await tic([await signe(tab, { action: 'essai' }, { t: NOW, cmd: 'auto' })]); ok('autre commande signée → refusée', /corps hors forme/.test(s.err.m) && F.ordres.length === n0);
  s = await tic([await signe(tab2, { action: 'essai' }, { t: NOW })]); ok('autre tablette épinglée (un push) : refusée tant que la clé est liée par la 1re', /seule la tablette/.test(s.err.m) && F.ordres.length === n0);
  const blobRams2 = await P.chiffrer(srv.pub, CLE, SECRET, tab.id);   // chiffré par la tablette de Rams, jamais envoyé : l'intrus le rejoue sous SA signature
  s = await tic([await signe(tab2, Object.assign({ action: 'cle' }, blobRams2), { t: NOW })]);
  ok('clé chiffrée de Rams rejouée par une autre tablette : refusée (liée à la tablette qui l\'a chiffrée)', /autre tablette/.test(s.err.m) && s.lie && F.ordres.length === n0);
  s = await tic([await signe(tab, Object.assign({ action: 'cle' }, blob), { t: NOW })]); ok('même clé chiffrée renvoyée : refusée (jamais deux fois)', /déjà servi/.test(s.err.m));
  epingles = [{ id: tab2.id, jwk: tab2.jwk }];   // un push retire la tablette de Rams : la clé devient ORPHELINE
  s = await tic([await signe(tab2, { action: 'essai' }, { t: NOW }), await signe(tab2, { action: 'armer' }, { t: NOW }), await signe(tab2, { action: 'vendre_tout' }, { t: NOW })]);
  ok('tablette de Rams retirée par un push : l\'intrus ne peut ni essai, ni armer, ni tout vendre', /n'est plus épinglée/.test(s.err.m) && !s.arme && F.ordres.length === n0);
  epingles = null;
  // essai 6 €
  const e1 = await signe(tab, { action: 'essai' }, { t: NOW });
  s = await tic([e1]);
  ok('essai : achat 6 € BTC-EUR puis revente, coût de quelques centimes', s.essai && s.essai.ok && F.ordres.length === n0 + 2 && F.ordres[n0].amountQuote === '6.00' && s.essai.cout > 0 && s.essai.cout < 0.2);
  ok('essai : les 0,01 BTC de Rams intacts (au reste de troncature près, < 1e-8)', Math.abs(F.B.BTC - 0.01) < 1e-8);
  s = await tic([e1]); ok('rejeu du même ordre → refusé (jamais deux fois)', /jamais deux fois/.test(s.err.m) && F.ordres.length === n0 + 2);
  // armer : entrées avant armement jamais achetées
  voulu = { 'ETH-USDC': NOW - 3600000 };
  s = await tic([await signe(tab, { action: 'armer' }, { t: NOW })]);
  const conv = F.ordres[F.ordres.length - 1];
  ok('armer : euros → USDC pour 7 places sur 11, mises ≈ K/11', s.arme && conv.market === 'USDC-EUR' && Math.abs(+conv.amountQuote - 109.9 * 7 / 11) < 1.5 && s.mises.EUR > 9.5 && s.mises.EUR < 10.1 && s.mises.USDC > 10.5 && s.mises.USDC < 11.3);
  const nA = F.ordres.length;
  s = await tic(); ok('entrée d\'avant l\'armement (ETH) : pas achetée', F.ordres.length === nA && !s.pos['ETH-USDC']);
  // entrée après armement, MANU puis AUTO
  voulu = { 'ETH-USDC': voulu['ETH-USDC'], 'BTC-USDC': NOW + 1000, 'AVAX-EUR': NOW + 1000 };
  auto = false; s = await tic(); ok('MANU : aucune entrée achetée', F.ordres.length === nA);
  auto = true; s = await tic();
  const achats = F.ordres.slice(nA);
  ok('AUTO : BTC-USDC et AVAX-EUR achetés à la mise de leur monnaie', achats.length === 2 && achats.every(o => o.side === 'buy') && s.pos['BTC-USDC'] && s.pos['AVAX-EUR'] && Math.abs(+achats.filter(o => o.market === 'AVAX-EUR')[0].amountQuote - s.mises.EUR) < 0.02);
  s = await tic(); ok('même entrée : jamais rachetée', F.ordres.length === nA + 2);
  const attendu = F.B.EUR + F.B.USDC * 0.9 + s.pos['BTC-USDC'].base * 50000 * 0.9 + s.pos['AVAX-EUR'].base * 30;
  ok('valeur du compte = euros + USDC × prix USDC-EUR + positions d\'AURA au prix Bitvavo (' + (s.valeur) + ' ≈ ' + attendu.toFixed(2) + ')', Math.abs(s.valeur - attendu) < 0.05);
  ok('armé : la base du résultat = tout le compte à l\'armement (K.val)', s.K && Math.abs(s.K.val - 109.93) < 0.2);
  ok('statut (go réel briques) : prix USDC-EUR et prix des marchés tenus, datés', s.usdcEur === 0.9 && s.prix['BTC-USDC'] === 50000 && s.prix['AVAX-EUR'] === 30 && Object.keys(s.prix).length === 2 && s.prixAt > 0);
  const miseAVAX = +achats.filter(o => o.market === 'AVAX-EUR')[0].amountQuote;
  s = await tic([await signe(tab, Object.assign({ action: 'cle' }, await P.chiffrer(srv.pub, 'f'.repeat(64), SECRET, tab.id)), { t: NOW })]);
  ok('relier une AUTRE clé API avec des positions en cours : refusé, positions gardées', /MÊME clé API/.test(s.err.m) && s.empreinte === 'a1b2c3' && s.pos['BTC-USDC'] && s.pos['AVAX-EUR']);
  // sortie : vend ce qu'AURA a acheté, pas les BTC de Rams
  F.panne = 'perdue'; delete voulu['BTC-USDC']; s = await tic(); NOW += 130000; s = await tic();   // la réponse de la vente se perd : la 2e passe ne revend RIEN de plus
  const v1 = F.ordres[F.ordres.length - 1];
  ok('vente à la réponse perdue : un seul ordre de vente BTC', F.ordres.filter(o => o.market === 'BTC-USDC' && o.side === 'sell').length === 1);
  voulu['BTC-USDC'] = NOW + 1000; s = await tic(); ok('nouvelle entrée BTC moins de 6 jours après la précédente : refusée, et c\'est dit', F.ordres.filter(o => o.market === 'BTC-USDC' && o.side === 'buy').length === 1 && /6 jours/.test(s.err.m));
  delete voulu['BTC-USDC'];
  ok('sortie BTC : vente de la quantité achetée seulement, les 0,01 BTC de Rams restent', v1.side === 'sell' && v1.market === 'BTC-USDC' && !s.pos['BTC-USDC'] && Math.abs(F.B.BTC - 0.01) < 2e-8 && +v1.amount < 0.001);
  // désarmé : plus d'entrée, sorties suivies
  s = await tic([await signe(tab, { action: 'desarmer' }, { t: NOW })]);
  const nD = F.ordres.length;
  voulu['SOL-USDC'] = NOW + 1000; s = await tic(); ok('désarmé : nouvelle entrée (SOL) pas achetée', F.ordres.length === nD && !s.pos['SOL-USDC']);
  F.refus = 'AVAX-EUR'; delete voulu['AVAX-EUR']; for (let i = 0; i < 4; i++) s = await tic();
  ok('vente refusée (212) : retentée 2 min plus tard, jamais toutes les 5 s', F.ordres.filter(o => o.market === 'AVAX-EUR' && o.side === 'sell').length === 1 && s.pos['AVAX-EUR']);
  F.refus = null; NOW += 130000; s = await tic();
  ok('désarmé : la sortie AVAX est suivie (vendue)', !s.pos['AVAX-EUR'] && F.ordres[F.ordres.length - 1].side === 'sell');
  // prix constant : reçu = mise × (1 − 0,25 %), coût = mise × (1 + 0,25 %) → net ≈ − 0,5 % de la mise (les deux frais)
  ok('vente AVAX : résultat NET noté (reçu − coût, frais compris) : ' + JSON.stringify(s.bilan['AVAX-EUR']), s.bilan['AVAX-EUR'] && s.bilan['AVAX-EUR'].n === 1 && s.bilan['AVAX-EUR'].gagnants === 0 && s.bilan['AVAX-EUR'].q === 'EUR'
    && Math.abs(s.bilan['AVAX-EUR'].net - (-0.005 * miseAVAX)) < 0.02 && s.ventes.length && s.ventes[s.ventes.length - 1].m === 'AVAX-EUR' && s.ventes[s.ventes.length - 1].net === s.bilan['AVAX-EUR'].net);
  ok('vente BTC à la réponse perdue : résultat inconnu, non compté', !s.bilan['BTC-USDC']);
  // réarmer, achat à l'issue inconnue : retrouvé au solde, jamais un 2e achat
  s = await tic([await signe(tab, { action: 'armer' }, { t: NOW })]);
  voulu = { 'DOT-EUR': NOW + 1000 }; F.panne = 'perdue'; const nP = F.ordres.length;
  s = await tic(); s = await tic(); s = await tic();
  ok('réponse perdue : achat DOT retrouvé au solde, un seul ordre', F.ordres.slice(nP).filter(o => o.market === 'DOT-EUR' && o.side === 'buy').length === 1 && s.pos['DOT-EUR'] && s.pos['DOT-EUR'].base > 0);
  NOW += 11 * 60000; s = await tic(); s = await tic();
  ok('réponse perdue, 11 min plus tard : toujours un seul achat DOT', F.ordres.slice(nP).filter(o => o.market === 'DOT-EUR' && o.side === 'buy').length === 1);
  // poche remise à zéro : désarmé, rien vendu
  poche = POCHE + 1; voulu = {}; const nZ = F.ordres.length;
  s = await tic(); ok('poche remise à zéro : désarmé, rien vendu', !s.arme && F.ordres.length === nZ && s.pos['DOT-EUR']);
  // liste blanche : un marché hors liste dans voulu → rien
  const t0DOT = s.pos['DOT-EUR'].t0; voulu = { 'DOT-EUR': t0DOT };
  s = await tic([await signe(tab, { action: 'armer' }, { t: NOW })]);
  ok('réarmer sur une poche neuve avec DOT encore acheté : refusé (« Tout vendre » d\'abord), rien vendu', !s.arme && /Tout vendre/.test(s.err.m) && F.ordres.length === nZ && s.pos['DOT-EUR']);
  voulu = { 'DOT-EUR': t0DOT, 'XYZ-EUR': NOW + 1000 }; s = await tic(); ok('marché hors liste dans voulu : aucun ordre, et c\'est dit', F.ordres.length === nZ && /illisible/.test(s.err.m));
  // tout vendre : la 1re vente n'est exécutée qu'à 30 % (protection de glissement) — le reste reste suivi, revendu au 2e geste
  voulu = { 'DOT-EUR': t0DOT }; F.panne = 'partiel'; const coutDOT = s.pos['DOT-EUR'].cout;
  s = await tic([await signe(tab, { action: 'vendre_tout' }, { t: NOW })]); ok('vente exécutée à 30 % : le reste reste suivi', !s.arme && s.pos['DOT-EUR'] && s.pos['DOT-EUR'].base > 0);
  ok('vente partielle : coût du reste au prorata (70 %), 1re vente notée', Math.abs(s.pos['DOT-EUR'].cout - coutDOT * 0.7) < 0.02 && s.bilan['DOT-EUR'] && s.bilan['DOT-EUR'].n === 1);
  s = await tic([await signe(tab, { action: 'vendre_tout' }, { t: NOW })]); ok('tout vendre (2e geste, sans attendre 2 min) : DOT entièrement vendu', Object.keys(s.pos).length === 0 && F.B.DOT < 1e-9);
  ok('DOT vendu en deux fois : 2 ventes, net total ≈ − 0,5 % du coût (les frais, prix constant) : ' + JSON.stringify(s.bilan['DOT-EUR']), s.bilan['DOT-EUR'].n === 2 && Math.abs(s.bilan['DOT-EUR'].net - (-0.005 * coutDOT / 1.0025)) < 0.03);
  // plafond du jour : 40 ordres
  for (let i = 0; i < 20; i++) await tic([await signe(tab, { action: 'essai' }, { t: NOW })]);
  const ach = F.ordres.filter(o => o.side === 'buy').length;
  ok('plafond du jour : 14 achats au plus, chaque achat d\'essai revendu, les BTC de Rams intacts', ach <= 14 && /plafond du jour/.test(R.statut().err.m) && Math.abs(F.B.BTC - 0.01) < 1e-6);
  // oublier
  s = await tic([await signe(tab, { action: 'oublier' }, { t: NOW })]); ok('oublier : clé effacée, plus aucun appel signé', !s.lie && fs.readFileSync(path.join(ETAT, 'reel', 'etat.json'), 'utf8').indexOf(blob.c) < 0);
  // armer sous le minimum (K < 61 €)
  const F2 = fauxBitvavo(CLE, SECRET, { EUR: 80 }), ET2 = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
  const R2 = M.creerReel({ ETAT: ET2, CODE: ROOT, now: () => NOW, journal: () => {}, signaler: () => {}, http: F2.http, clePrivee: () => srv.priv, cles: () => [{ id: tab.id, jwk: tab.jwk }] });
  await R2.tic({ pret: true, auto: true, poche: POCHE, voulu: {}, ordres: [await signe(tab, Object.assign({ action: 'cle' }, blob), { t: NOW })] });
  const s2 = await R2.tic({ pret: true, auto: true, poche: POCHE, voulu: {}, ordres: [await signe(tab, { action: 'armer' }, { t: NOW })] });
  ok('armer avec 80 € (< 11 × 8) : refusé, aucun ordre', !s2.arme && F2.ordres.length === 0 && /au moins/.test(s2.err.m));
  } catch (e) { ok('scénario sans plantage (' + String(e && e.message).slice(0, 120) + ')', false); }
  return C;
}

(async () => {
  await T('R1 · signature HMAC = vecteur publié par Bitvavo (legacy-docs : secret « bitvavo », POST /v2/order)', () => {
    const { signature } = require('./serveur/reel.js');
    assert.strictEqual(signature('bitvavo', 1548172481125, 'POST', '/v2/order', '{"market":"BTC-EUR","side":"buy","price":"5000","amount":"1.23","orderType":"limit"}'),
      '44d022723a20973a18f7ee97398b9fdd' + '405d2d019c8d39e24b8cc0dcb39ca016' /* en deux morceaux : banc-p0b refuse 44 hex d'affilée (clé CoinStats) */);
  });
  await T('R2 · clé chiffrée par 19e (WebCrypto) = déchiffrée par le lanceur (Node) ; témoins : autre clé serveur, un octet changé', async () => {
    const { dechiffrer } = require('./serveur/reel.js'), srv = await clesServeur(), autre = await clesServeur(), P = page19e('ecran', {});
    const k = 'K'.repeat(64), sct = 's'.repeat(128), kid = '0123456789abcdef', b = await P.chiffrer(srv.pub, k, sct, kid);
    assert.deepStrictEqual(dechiffrer(srv.priv, b, kid), { k, s: sct });
    assert.throws(() => dechiffrer(autre.priv, b, kid)); assert.throws(() => dechiffrer(srv.priv, b, 'fedcba9876543210'), /autre tablette|unable|auth/i);
    const c = Buffer.from(b.c, 'base64url'); c[3] ^= 1; assert.throws(() => dechiffrer(srv.priv, Object.assign({}, b, { c: b64u(c) }), kid));
    assert.ok(JSON.stringify(b).indexOf(k) < 0 && JSON.stringify(b).indexOf(sct) < 0);
  });
  const C = await scenario(path.join(ROOT, 'serveur', 'reel.js'));
  for (const [n, v] of C) await T('R4 · ' + n, () => assert.ok(v));
  await T('R5 · page : voulu = positions LONG de S.tendance au marché Bitvavo (SHORT, paire sans marché et EUR/USDT exclus) ; file vidée une fois', () => {
    const S = { botAutoMode: true, tendance: { v: 1, depuis: 1796675460000, pos: { 'BTC/USDT': { side: 'long', t0: 11 }, 'AVAX/USDT': { side: 'long', t0: 12 }, 'ETH/USDT': { side: 'short', t0: 13 }, 'FOO/USDT': { side: 'long', t0: 14 }, 'EUR/USDT': { side: 'long', t0: 15 } } } };
    const P = page19e('serveur', S, true);
    assert.strictEqual(P.deposer('20261207-000001-aaaaaa', '{"x":1}', { action: 'lire' }).transmis, true);
    const e = JSON.parse(JSON.stringify(P.pourLanceur()));
    assert.strictEqual(e.pret, true); assert.strictEqual(e.auto, true); assert.strictEqual(e.poche, 1796675460000);
    assert.deepStrictEqual(e.voulu, { 'BTC-USDC': 11, 'AVAX-EUR': 12 }); assert.strictEqual(e.ordres.length, 1); assert.strictEqual(P.pourLanceur().ordres.length, 0);
    const P0 = page19e('serveur', S, false), e0 = P0.pourLanceur();   // page pas prête : ni voulu ni poche (le lanceur ne fait rien sur la poche)
    assert.strictEqual(e0.pret, false); assert.strictEqual(e0.voulu, null); assert.strictEqual(e0.poche, null);
    assert.ok(page19e('ecran', S, true).deposer('20261207-000002-aaaaaa', '{}', { action: 'lire' })._err);   // un écran ne garde aucun ordre
  });
  await T('R5b · chaque geste montre son texte EN ENTIER (19b le coupe à 600 caractères) ; « Lier » dit que seule cette tablette commandera', () => {
    const S = { reelBitvavo: { kMin: 88, essaiEur: 6, ip: '203.0.113.200', pos: { 'BTC-USDC': {}, 'ETH-USDC': {}, 'SOL-USDC': {}, 'XRP-USDC': {}, 'ADA-USDC': {}, 'DOGE-USDC': {}, 'PEPE-USDC': {}, 'AVAX-EUR': {}, 'LINK-EUR': {}, 'BNB-EUR': {}, 'DOT-EUR': {} } } };
    const W = page19e('ecran', S), vus = [];
    const ctxW = Object.getPrototypeOf(W) === null ? null : null; void ctxW;
    // le module lit window._auraOrdres au moment du geste : on le pose dans la même vm
    const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3;
    const ctx = { window: { __AURA_ROLE: 'ecran', _auraOrdres: { ecran: () => true, envoyer: (cmd, x, quoi, detail) => { vus.push([x.action, detail]); return true; } } }, S, crypto: crypto.webcrypto, TextEncoder,
      btoa: x => Buffer.from(x, 'binary').toString('base64'), setInterval: () => 0, document: { getElementById: () => null, activeElement: null }, Object, JSON, String, Math, isFinite, parseFloat, Uint8Array, Promise };
    vm.createContext(ctx); vm.runInContext(s10.slice(a, b), ctx); vm.runInContext(rd('js/19e-reel.js'), ctx);
    ['lire', 'essai', 'armer', 'desarmer', 'vendre_tout', 'oublier'].forEach(g => ctx.window._auraReel.faire(g));
    assert.strictEqual(vus.length, 6);
    vus.forEach(([g, d]) => assert.ok(typeof d === 'string' && d.length <= 600, g + ' : ' + (d && d.length) + ' caractères'));
    assert.ok(/ne touche pas à la main/.test(vus[2][1]) && /TANT QUE l'EV est en play/.test(vus[2][1]));
    const lier = rd('js/19e-reel.js').match(/'La clé part CHIFFRÉE[^']*(?:\\'[^']*)*'/);
    assert.ok(lier && lier[0].length + 15 <= 600 && /Seule CETTE tablette/.test(lier[0]));
  });
  await T('R6 · listes cohérentes : marchés de serveur/reel.js = COUT_RE_BITVAVO de 10e6 (sans USDC-EUR), même monnaie ; 7 USDC + 4 EUR', () => {
    const { MARCHES, CONV } = require('./serveur/reel.js'), s10 = rd('js/10e6-frais-slippage.js');
    const L = [...s10.matchAll(/'([A-Z]+\/USDT)':\s*\['([A-Z]+-(?:USDC|EUR))'/g)].map(m => m[2]).filter(m => m !== CONV).sort();
    assert.deepStrictEqual(Object.keys(MARCHES).sort(), L);
    Object.keys(MARCHES).forEach(m => assert.strictEqual(MARCHES[m], m.split('-')[1]));
    assert.strictEqual(Object.values(MARCHES).filter(q => q === 'USDC').length, 7); assert.strictEqual(Object.values(MARCHES).filter(q => q === 'EUR').length, 4);
  });
  await T('R7 · aucun retrait dans l\'exécuteur ; 19b « reel » en liste fermée, texte signé remis intact ; 19c vue + reelBitvavo ; HTML barre + script', () => {
    const r = rd('serveur/reel.js'), b = rd('js/19b-ordres.js'), c = rd('js/19c-lien.js'), h = rd('AURA8_v118.html'), l = rd('serveur/aura-serveur.js');
    assert.ok(!/withdraw/i.test(r) && !/withdraw/i.test(rd('js/19e-reel.js')));
    assert.ok(/var CMDS = \[[^\]]*'reel'\]/.test(b) && /courant = \{ id: id, texte: texte \};\s*\/\/[^\n]*\n\s*try \{ r = avecToasts\(dit, function \(\) \{ return executer\(rep\.cmd, a\); \}\); \}/.test(b));
    assert.ok(/case 'reel': \{ var rr = \(window\._auraReel[^\n]*deposer\(courant\.id, courant\.texte, a\)/.test(b));   // [GO MAN RÉEL · 12/12/2026] + la fiche d'un achat à la main sauvée au dépôt
    assert.ok(/'learningHistory', 'reelBitvavo'\]/.test(c));
    assert.ok(/id="reelBar"/.test(h) && /<script src="js\/19e-reel\.js\?v=/.test(h) && h.indexOf('<script src="js/19e-reel.js') > h.indexOf('<script src="js/19b-ordres.js') && h.indexOf('<script src="js/19e-reel.js') > h.indexOf('<script src="js/10e6-frais-slippage.js'));
    assert.ok(/require\('\.\/reel\.js'\)/.test(l) && /family: 4/.test(l) && /lien-cle\.json/.test(l));
    assert.ok(/kid\(p\)\.then|function kid\(pub\) \{ return crypto\.subtle\.digest\('SHA-256', utf8\('\{"crv":"P-256","kty":"EC","x":"' \+ pub\.x \+ '","y":"' \+ pub\.y \+ '"\}'\)\)/.test(b));   // même empreinte de clé que le lanceur
  });
  // R8 : témoins — chaque mutant retire UNE garde ; le scénario doit échouer
  const src = rd('serveur/reel.js');
  const MUTANTS = [
    ['signature non vérifiée', "if (!bon) return 'signature fausse';", "if (false) return 'signature fausse';"],
    ['rejeu permis', "if (E.faits.some(x => x[0] === id)) return 'ordre déjà exécuté : jamais deux fois';", ''],
    ['entrées d\'avant l\'armement achetées', '|| t0 < E.armeAt) continue;', ') continue;'],
    ['MANU ignoré', 'suivre(voulu, E.arme && vuAuto === true)', 'suivre(voulu, E.arme)'],
    ['vend tout le solde (les BTC de Rams aussi)', 'const q = Math.min(num(p.base), Math.max(0, dispo(R.base) - (num(p.avant) || 0)));', 'const q = dispo(R.base);'],
    ['vend sans retirer ce que Rams détenait avant', 'Math.max(0, dispo(R.base) - (num(p.avant) || 0))', 'dispo(R.base)'],
    ['achat incertain racheté à l\'aveugle', 'catch (e) { if (!e.inconnu) T.inconnu = false; else alerte(', 'catch (e) { T.inconnu = false; if (e.inconnu) alerte('],
    ['autre tablette épinglée obéie', "if (epinglee(E.cle.kid)) { if (a.action !== 'cle' && a.action !== 'desarmer') return erreur(", "if (epinglee(E.cle.kid)) { if (false) return erreur("],
    ['erreur passagère jamais effacée', 'if (E.errReseau) { E.errReseau = null; garder(); }', ''],
    ['une passagère écrase la vraie erreur', "if (sorte === 'reseau') E.errReseau = o; else E.err = o;", 'E.err = o;'],
    ['valeur : USDC divisés par le prix', '(dispo(\'USDC\') + (soldes.USDC ? soldes.USDC.bloque : 0)) * u;', '(dispo(\'USDC\') + (soldes.USDC ? soldes.USDC.bloque : 0)) / u;'],
    ['valeur : positions oubliées', 'v += b * p * (MARCHES[m] === \'USDC\' ? u : 1); }', '}'],
    ['clé orpheline obéie', "else if (['desarmer', 'cle'].indexOf(a.action) < 0) return erreur(", "else if (false) return erreur("],
    ['autre clé API reliée par-dessus des positions', "if (E.empreinte && E.empreinte !== cle.k.slice(0, 6) && (Object.keys(E.pos).length || enAttente.length)) { return erreur(", "if (false) { return erreur("],
    ['clé chiffrée non liée à sa tablette (ni données authentifiées, ni kid relu)', "if (j.kid !== kid) throw new Error('clé chiffrée par une autre tablette');", '', " d.setAAD(Buffer.from(INFO + '|' + kid, 'utf8'));", ''],
    ['deux entrées en moins de 6 jours', 'if (E.entrees[m] && now() - E.entrees[m] < ENTREE_ECART_MS) {', 'if (false) {'],
    ['« Tout vendre » attend 2 min', 'if (!force && p.venteAt', 'if (p.venteAt'],
    ['pas de drapeau pessimiste avant l\'envoi', 'T.avant = dispo(R.base); T.inconnu = true;', 'T.avant = dispo(R.base);'],
    ['poche remise à zéro suivie', 'vuPoche === E.poche;', 'true;'],
    ['vente partielle : le reste oublié', 'if (reste > 0 && R.minB > 0 && reste >= R.minB) {', 'if (false) {'],
    ['vente refusée retentée toutes les 5 s', 'if (!force && p.venteAt && now() - p.venteAt < VENTE_ECART_MS) return;', ''],
    ['réarmer sur une poche neuve avec des positions', "if (E.poche !== null && E.poche !== vuPoche && Object.keys(E.pos).length) return erreur(", "if (false) return erreur("],
    ['bilan : coût d\'achat non retranché (go réel briques)', 'net = r2(s.quote - part);', 'net = r2(s.quote);'],
    ['vente partielle : coût du reste non réduit (go réel briques)', 'if (pb0 > 0 && c0 > 0 && reste > 0) p.cout = r2(c0 * reste / pb0);', ''],
  ];
  for (const [nom, a, b, a2, b2] of MUTANTS) {
    await T('R8 · témoin tué : ' + nom, async () => {
      assert.strictEqual(src.split(a).length, 2, 'motif introuvable ou multiple : ' + a);
      if (a2) assert.strictEqual(src.split(a2).length, 2, 'motif introuvable ou multiple : ' + a2);
      const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'mut-')), 'reel.js'); fs.writeFileSync(f, a2 ? src.replace(a, b).replace(a2, b2) : src.replace(a, b));
      const C2 = await scenario(f); assert.ok(C2.some(x => !x[1]), 'le mutant passe le scénario : la garde n\'est pas mesurée');
    });
  }
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
