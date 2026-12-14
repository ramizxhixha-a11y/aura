// banc-man-reel.js — [GO MAN RÉEL · 12/12/2026] VERSION 20261212a · L'ACHAT À LA MAIN DE RAMS EN RE = UN VRAI ORDRE BITVAVO, SÉPARÉ DES ACHATS D'AURA
// Rams (07/12) : « les achats AUTO d'AURA et mes achats manuels sont deux choses différentes » ; (12/12 13:46) « go MAN réel ».
// Ce banc fait tourner ENSEMBLE, comme serveur/aura-serveur.js toutes les 5 s : le VRAI exécuteur (serveur/reel.js) contre le FAUX Bitvavo de banc-reel.js,
// et la VRAIE page du serveur — js/19e (deposer, pourLanceur, statut) + js/19g + les vrais closePosition / openPosition de 02 (monde de banc-re-bots.js).
//   A · l'exécuteur : l'ordre signé « acheter » de la tablette qui a lié la clé achète pour de vrai, désarmé et en MANU ; jamais deux fois ; refusé (et rendu
//       à la page) pour : un autre appareil, un ordre de plus de 2 min, une mise sous le minimum ou au-delà du solde libre (AUCUN ordre envoyé), un marché
//       déjà tenu ou hors liste ; marché en euros : mise convertie ; issue inconnue : tranchée par Bitvavo, jamais rachetée ; achats à la main comptés à part.
//   B · la page : ta fiche n'est JAMAIS remise comme une décision des bots ; aucune position avant l'achat confirmé ; position « à toi » (auto:false),
//       objectif / stop de ta fiche sur le prix réellement payé, tes consignes ; un bot ne la vend pas ; ton ✕ = vente réelle, close au net réel, marquée
//       « main », comptée aussi dans bilanMain ; personne n'est jugé sur ton trade ; les bots achètent à côté (autre marché) ; état restauré : adoptée à toi.
//   E · l'écran : la fiche MAN en RE envoie « reel / acheter » (LONG seulement), suit l'issue par l'id de l'ordre ; 19b relit les arguments un par un.
//   C · le code : 10e route la fiche du RE vers 19e ; 09c ne compte que les positions des bots pour leur emplacement en RE.
//   D · TÉMOINS : chaque mutant retire UNE garde — le scénario doit tous les tuer.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const subtle = crypto.webcrypto.subtle;
let pass = 0, fail = 0;
const b64u = b => Buffer.from(b).toString('base64url'), utf8 = s => new TextEncoder().encode(s);
const kidOf = j => crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + j.x + '","y":"' + j.y + '"}').digest('hex').slice(0, 16);
// le faux Bitvavo, la tablette (ordres signés) et la page 19e de banc-reel.js ; le monde de la page (02 + 19g) de banc-re-bots.js : repris tels quels
const sBR = rd('banc-reel.js'), iA = sBR.indexOf('// ── le faux Bitvavo ──'), iB = sBR.indexOf('// ── le scénario');
assert.ok(iA > 0 && iB > iA, 'banc-reel.js : repères du faux Bitvavo introuvables');
const { PX, fauxBitvavo, tablette, signe, page19e, clesServeur } = new Function('crypto', 'subtle', 'b64u', 'utf8', 'kidOf', 'rd', 'vm', 'TextEncoder',
  sBR.slice(iA, iB) + '\nreturn { PX, fauxBitvavo, tablette, signe, page19e, clesServeur };')(crypto, subtle, b64u, utf8, kidOf, rd, vm, TextEncoder);
const PX0 = Object.assign({}, PX);
const sRB = rd('banc-re-bots.js'), jA = sRB.indexOf('function fnSrc('), jB = sRB.indexOf('// ── le scénario (rejoué sur chaque mutant)');
assert.ok(jA > 0 && jB > jA, 'banc-re-bots.js : repères du monde de la page introuvables');
const { fnSrc, pres, monde, decision } = new Function('rd', 'vm', 'assert', 'require', 'ROOT',
  sRB.slice(jA, jB) + '\nreturn { fnSrc, pres, monde, decision };')(rd, vm, assert, require, ROOT);
const COUT = (() => { const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3; return s10.slice(a, b); })();

// ── l'écran (tablette) : le vrai 19e, rôle « ecran », avec de faux ordres (19b) qui notent ce qui part ──
function ecran(SRC, S) {
  const envois = [], toasts = [], etat = { play: true };
  const win = { __AURA_ROLE: 'ecran', _stateReady: true, _reBots: { reel: () => true }, _auraOrdres: { ecran: () => true, envoyer: (cmd, a, quoi, detail) => { envois.push({ cmd, a, quoi, detail }); return true; } } };
  const ctx = { window: win, S, crypto: crypto.webcrypto, TextEncoder, btoa: s => Buffer.from(s, 'binary').toString('base64'), setInterval: () => 0, document: { getElementById: () => null, activeElement: null }, showToast: m => toasts.push(String(m)), _isModeRunning: () => etat.play };
  vm.createContext(ctx); vm.runInContext(COUT, ctx); vm.runInContext(SRC.s19e, ctx);
  return { R: win._auraReel, envois, toasts, etat };
}
// ── 19b : la relecture des arguments d'un ordre (fonction args, telle quelle) ──
function args19b(s19b) {
  const src = fnSrc(s19b.replace(/^ {2}/gm, ''), 'args');
  return new Function('var MODES = ["sim", "paperReal", "real"], RE_B64U = /^[A-Za-z0-9_-]{43}$/, num = function (x) { var v = typeof x === "number" ? x : parseFloat(x); return isFinite(v) ? v : NaN; };\n' + src + '\nreturn args;')();
}

// ── le scénario (rejoué sur chaque mutant) → [[nom, vrai/faux], …] ──
async function scenario(SRC) {
  Object.assign(PX, PX0);
  delete require.cache[require.resolve(SRC.reel)];
  const M = require(SRC.reel), C = [], ok = (n, v) => C.push([n, !!v]);
  const ETAT = fs.mkdtempSync(path.join(os.tmpdir(), 'man-reel-')), CLE = 'a1b2c3' + 'd'.repeat(58), SECRET = 'e'.repeat(128);
  const srv = await clesServeur(), tab = await tablette(), tel = await tablette();   // tel : le téléphone de Rams, épinglé lui aussi — il n'a pas lié la clé
  const F = fauxBitvavo(CLE, SECRET, { EUR: 110, USDC: 100, BTC: 0.01 });   // 0,01 BTC à Rams AVANT AURA : jamais touchés
  let NOW = Date.UTC(2026, 11, 12, 13, 0, 0);
  try {
    let panneLecture = false;   // Bitvavo ne répond plus à « quel est cet ordre ? » (GET /v2/order) : l'issue d'un achat reste inconnue
    const http = async (m, u, h, c) => { if (panneLecture && m === 'GET' && /\/v2\/order\?/.test(u)) throw new Error('plus de 15 s'); return F.http(m, u, h, c); };
    const R = M.creerReel({ ETAT, CODE: ROOT, now: () => NOW, journal: () => {}, signaler: () => {}, http, clePrivee: () => srv.priv, cles: () => [{ id: tab.id, jwk: tab.jwk }, { id: tel.id, jwk: tel.jwk }] });
    const W = monde(SRC, NOW), B = W.B, S = W.S;
    // la page du serveur complète : + les consignes de 02 et le VRAI 19e (rôle serveur)
    vm.runInContext(SRC.s19e, W.c);
    vm.runInContext(fnSrc(SRC.s09e, '_manConsignesWatchdog'), W.c);   // le VRAI garde-fou des consignes (perte max, durée)
    const s19bD = SRC.s19b.replace(/^ {2}/gm, '');                     // le VRAI executer de 19b (ordres « reel » et « fermer » reçus par la page du serveur)
    vm.runInContext('var LAB = { sim: "AA", paperReal: "EV", real: "RE" }, courant = { id: null, texte: null }, __sauves = 0; var txt = function (x, n) { return String(x === undefined || x === null ? "" : x).replace(/\\s+/g, " ").slice(0, n || 200); }; var num = function (x) { var v = typeof x === "number" ? x : parseFloat(x); return isFinite(v) ? v : NaN; }; function sauver() { __sauves++; }\n'
      + fnSrc(s19bD, 'wk') + '\n' + fnSrc(s19bD, 'dansMode') + '\n' + fnSrc(s19bD, 'executer') + '\nthis.__executer = function (cmd, a, id, texte) { courant = { id: id || null, texte: texte || null }; return executer(cmd, a); }; this.__nSauves = function () { return __sauves; };', W.c);
    const X = (cmd, a, id, texte) => W.c.__executer(cmd, a, id, texte);
    const P = W.c._auraReel, jug = [];
    W.c.learnFromOutcome = (k, pct, pair) => { if (k === 'position') jug.push({ pair, votes: W.c.__voteOverride && W.c.__voteOverride.votes ? Object.keys(W.c.__voteOverride.votes).length : null }); };
    const jr = re => S.chainLog.some(l => re.test(l.desc));
    // une relève, comme serveur/aura-serveur.js : la page remet ses ordres signés et les décisions des bots, l'exécuteur agit, la page rapproche son statut
    const releve = async (dt) => { NOW += dt || 5000; W.setT(NOW); const st = await R.tic(P.pourLanceur()); P.statut(st); return st; };
    // la tablette (ou le téléphone) signe, la page du serveur reçoit (19b a vérifié, 19e dépose)
    const ordre = async (qui, a, o) => { const x = await signe(qui, a, Object.assign({ t: NOW }, o || {})); return { id: x.id, texte: x.texte, r: X('reel', a, x.id, x.texte) }; };
    const achats = m => F.ordres.filter(o => o.market === m && o.side === 'buy').length, ventes = m => F.ordres.filter(o => o.market === m && o.side === 'sell').length;
    const fiche = (m, mise, plus) => Object.assign({ action: 'acheter', m, mise, tpPct: 4, slPct: 2, perteMaxPct: 3, dureeMin: 120 }, plus || {});
    const P19 = page19e('ecran', {});

    // ── mise en route : clé liée par la TABLETTE, RE = compte Bitvavo ; DÉSARMÉ et en MANU ──
    await ordre(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)));
    let s = await releve(); s = await releve(61000);
    S.botAutoMode = false;
    ok('mise en route : exécuteur en mode bots, clé liée, DÉSARMÉ, MANU ; le RE = le compte Bitvavo', s.mode === 'bots' && s.lie === true && s.arme === false && !!S._re.archive && S.openPositions.length === 0);

    // ── ton achat à la main : un vrai achat, désarmé et en MANU ──
    const nS0 = W.c.__nSauves(), a1 = await ordre(tab, fiche('BTC-USDC', 20));
    ok('B · ta fiche est sauvée tout de suite (une page rechargée avant l\'achat ne perd ni objectif, ni stop, ni consignes)', W.c.__nSauves() === nS0 + 1);
    ok('B · la page du serveur note ta fiche et remet l\'ordre signé au lanceur', a1.r && a1.r.transmis === true && a1.r.action === 'acheter' && a1.r.id === a1.id && a1.r.paire === 'BTC/USDT' && a1.r.mise === 20 && S._re.main['BTC/USDT'] && S._re.main['BTC/USDT'].id === a1.id);
    ok('B · ta fiche n\'est JAMAIS remise comme une décision des bots ; aucune position avant l\'achat confirmé ; les bots n\'ouvrent pas la paire qui attend', B.pourLanceur().ouvrir.length === 0 && B.enAttente() === 0 && S.openPositions.length === 0 && B.peutOuvrir('BTC/USDT', 'long') === false);
    s = await releve();
    const o1 = F.ordres[F.ordres.length - 1], p1 = S.openPositions[0], cout1 = 20 * 1.0005;
    ok('A · UN vrai achat BTC-USDC de 20, désarmé et en MANU : ta signature est le geste', achats('BTC-USDC') === 1 && o1.side === 'buy' && Number(o1.amountQuote) === 20 && s.arme === false && s.auto === false);
    ok('A · la position de l\'exécuteur porte « main » et l\'id de ton ordre', s.pos['BTC-USDC'] && s.pos['BTC-USDC'].main === true && s.pos['BTC-USDC'].id === a1.id);
    ok('A · achat à la main compté À PART de ceux des bots', s.jour.mains === 1 && s.jour.achats === 0);
    ok('B · la position naît « à toi » (auto:false), aux chiffres RÉELS (coût frais compris, prix moyen = coût ÷ quantité)',
      S.openPositions.length === 1 && p1.auto === false && p1._re && p1._re.main === true && p1.id === a1.id && pres(p1.stakeUsdt, s.pos['BTC-USDC'].cout, 1e-9) && pres(p1.stakeUsdt, cout1, 0.006) && pres(p1.amount, 20 / 50000, 1e-12) && pres(p1.entryPrice, p1.stakeUsdt / p1.amount, 1e-6) && p1.levBorrowed === 0);
    ok('B · objectif (+4 %) et stop (−2 %) de ta fiche posés sur le prix réellement payé ; tes consignes (3 %, 120 min) sur la position',
      pres(p1.tp, p1.entryPrice * 1.04, 1e-6) && pres(p1.sl, p1.entryPrice * 0.98, 1e-6) && p1._manMaxLossPct === 3 && p1._manTimeoutMin === 120 && p1._manOpenedAt > 0 && !('_mainFiche' in p1));
    ok('B · demande soldée, journal écrit, historique de la paire', !S._re.main['BTC/USDT'] && jr(/TON ACHAT À LA MAIN est passé sur Bitvavo/) && S.pairStates['BTC/USDT'].trades.length === 1);
    ok('B · portefeuille du RE = argent libre + coût des positions tenues', pres(S.tradingAccount, s.soldes.EUR / s.usdcEur + s.soldes.USDC, 1e-6) && pres(S.portfolio, S.tradingAccount + p1.stakeUsdt, 1e-6));
    ok('A · les 0,01 BTC de Rams d\'avant AURA : pas comptés dans la position', pres(F.B.BTC, 0.01 + 20 / 50000, 1e-10) && pres(s.pos['BTC-USDC'].base, 20 / 50000, 1e-10));
    // le même ordre signé remis une 2e fois (page fautive) : jamais deux fois
    NOW += 5000; W.setT(NOW); s = await R.tic({ pret: true, auto: false, bots: B.pourLanceur(), ordres: [{ id: a1.id, texte: a1.texte }] }); P.statut(s);
    ok('A · le même ordre signé remis une 2e fois : refusé, aucun 2e achat', achats('BTC-USDC') === 1 && s.err && /jamais deux fois/.test(s.err.m));

    // ── refus : rendus à la page par l'id de l'ordre, AUCUN ordre envoyé à Bitvavo ──
    const nO = () => F.ordres.length; let n0 = nO();
    const rP = await ordre(tab, fiche('BTC-USDC', 20));
    ok('B · paire déjà tenue en RE : la page refuse, rien n\'est remis au lanceur', rP.r && /déjà ouverte en RE/.test(rP.r._err || '') && !S._re.main['BTC/USDT']);
    const xT = await signe(tab, fiche('BTC-USDC', 20), { t: NOW });   // la même, remise droit à l'exécuteur (page fautive)
    NOW += 5000; W.setT(NOW); s = await R.tic({ pret: true, auto: false, bots: B.pourLanceur(), ordres: [xT] }); P.statut(s);
    ok('A · marché déjà tenu : l\'exécuteur refuse lui aussi (une position par marché), refus marqué « main »', nO() === n0 && s.refus[xT.id] && s.refus[xT.id].main === true && /déjà tenue/.test(s.refus[xT.id].pourquoi));
    const rTel = await ordre(tel, fiche('ETH-USDC', 20));
    ok('B · ordre du téléphone : la page le reçoit (clé épinglée) et note la fiche', rTel.r && rTel.r.transmis === true && !!S._re.main['ETH/USDT']);
    s = await releve();
    ok('A · signé par un appareil qui n\'a PAS lié la clé : refusé, aucun ordre', nO() === n0 && s.refus[rTel.id] && /seule la tablette qui a lié la clé/.test(s.refus[rTel.id].pourquoi));
    ok('B · le refus est dit au journal, la demande retirée, aucune position', !S._re.main['ETH/USDT'] && jr(/TON achat à la main ETH\/USDT NON exécuté.*seule la tablette/) && S.openPositions.length === 1);
    const rVieux = await ordre(tab, fiche('ETH-USDC', 20), { t: NOW - 130000 }); s = await releve();
    ok('A · ordre signé il y a plus de 2 min : refusé (le prix a pu changer)', nO() === n0 && s.refus[rVieux.id] && /plus de 2 min/.test(s.refus[rVieux.id].pourquoi) && !S._re.main['ETH/USDT']);
    const rPetit = await ordre(tab, fiche('ETH-USDC', 5)); s = await releve();
    ok('A · mise sous le minimum de revente (8) : refusée, aucun ordre', nO() === n0 && s.refus[rPetit.id] && /sous le minimum/.test(s.refus[rPetit.id].pourquoi));
    const rGros = await ordre(tab, fiche('ETH-USDC', 500)); s = await releve();
    ok('A · mise au-delà du solde libre : refusée et dite (jamais réduite en silence), AUCUN ordre envoyé', nO() === n0 && s.refus[rGros.id] && /pas assez de USDC libre/.test(s.refus[rGros.id].pourquoi));
    const xHors = await signe(tab, fiche('BTC-EUR', 20), { t: NOW });
    NOW += 5000; W.setT(NOW); s = await R.tic({ pret: true, auto: false, bots: B.pourLanceur(), ordres: [xHors] }); P.statut(s);
    ok('A · marché hors de la liste d\'AURA : refusé', nO() === n0 && s.refus[xHors.id] && /hors de la liste/.test(s.refus[xHors.id].pourquoi));
    ok('B · marché sans paire du RE : la page refuse', /pas une paire du RE/.test((P.deposer('20261212-130000-zzzzzz', '{}', fiche('SOL-USDC', 20)) || {})._err || ''));

    // ── marché en euros : la mise en $ est convertie ; issue inconnue : tranchée par Bitvavo, jamais rachetée ──
    F.panne = 'perdue'; panneLecture = true;
    const a2 = await ordre(tab, fiche('AVAX-EUR', 20, { tpPct: null, slPct: null })); s = await releve();
    ok('A · réponse de Bitvavo perdue : l\'issue est inconnue, la page attend (demande gardée, aucune position)', achats('AVAX-EUR') === 1 && !s.pos['AVAX-EUR'] && s.attente['AVAX-EUR'] === a2.id && !!S._re.main['AVAX/USDT'] && S.openPositions.length === 1);
    ok('A · mise de 20 $ sur un marché en euros : 18 € envoyés (prix USDC-EUR 0,9)', Number(F.ordres[F.ordres.length - 1].amountQuote) === 18);
    const xDbl = await signe(tab, fiche('AVAX-EUR', 20), { t: NOW });   // un 2e ordre signé, remis droit à l'exécuteur pendant que l'issue du 1er est inconnue
    NOW += 5000; W.setT(NOW); s = await R.tic({ pret: true, auto: false, bots: B.pourLanceur(), ordres: [xDbl] }); P.statut(s);
    ok('A · 2e ordre signé pendant une issue inconnue : refusé, JAMAIS un 2e achat réel', achats('AVAX-EUR') === 1 && s.refus[xDbl.id] && /attend encore la réponse de Bitvavo/.test(s.refus[xDbl.id].pourquoi));
    s = await releve(250000);   // au-delà du délai « sans réponse » de la page : un achat à l'issue inconnue n'est pas abandonné
    ok('B · issue toujours inconnue 4 min plus tard : ta demande est gardée (Bitvavo tranchera), rien n\'est racheté', achats('AVAX-EUR') === 1 && s.attente['AVAX-EUR'] === a2.id && !!S._re.main['AVAX/USDT']);
    panneLecture = false; s = await releve();
    const p2 = S.openPositions.filter(p => p.pair === 'AVAX/USDT')[0];
    ok('A · Bitvavo tranche : l\'achat est retrouvé, toujours « main », jamais racheté', achats('AVAX-EUR') === 1 && s.pos['AVAX-EUR'] && s.pos['AVAX-EUR'].main === true && s.pos['AVAX-EUR'].id === a2.id);
    ok('B · la position retrouvée est à toi, avec les consignes de ta fiche ; sans objectif ni stop si ta fiche n\'en porte pas', !!p2 && p2.auto === false && p2._manMaxLossPct === 3 && p2._manTimeoutMin === 120 && p2.tp === null && p2.sl === null && pres(p2.stakeUsdt, s.pos['AVAX-EUR'].cout / 0.9, 1e-6) && !S._re.main['AVAX/USDT']);

    // ── séparé des bots : ils achètent à côté, ne vendent pas ta position, ne sont pas jugés sur elle ──
    await ordre(tab, { action: 'armer' }); s = await releve(); S.botAutoMode = true;
    ok('armé, AUTO : les bots peuvent acheter', s.arme === true && !s.err);
    const jA0 = s.jour.achats;
    const rAtt = await ordre(tab, fiche('ETH-USDC', 5));   // une demande à la main en attente (elle sera refusée : mise sous le minimum)
    ok('B · armé, AUTO : les bots n\'ouvrent pas la paire qui attend la réponse à TON achat', rAtt.r && rAtt.r.transmis === true && B.peutOuvrir('ETH/USDT', 'long') === false);
    const rAtt2 = await ordre(tab, fiche('ETH-USDC', 20));
    ok('B · une 2e fiche sur une paire qui attend déjà : la page refuse, rien de plus n\'est remis au lanceur', /attend déjà la réponse/.test((rAtt2.r || {})._err || '') && S._re.main['ETH/USDT'].id === rAtt.id);
    s = await releve();
    ok('B · ta demande refusée : la paire est rendue aux bots', !S._re.main['ETH/USDT'] && B.peutOuvrir('ETH/USDT', 'long') === true);
    const nP0 = F.ordres.length, rPerdu = await ordre(tab, fiche('ETH-USDC', 20)); P.pourLanceur();   // l'ordre signé se perd entre la page et le lanceur
    s = await releve(250000);
    ok('B · ordre perdu en route : ta demande est retirée après 4 min, et c\'est dit — aucune position, aucun achat', rPerdu.r.transmis === true && !S._re.main['ETH/USDT'] && jr(/ton achat à la main ETH\/USDT sans réponse de l'exécuteur/) && F.ordres.length === nP0);
    const W2 = monde(SRC, NOW, 'ecran'); W2.S.reelBitvavo = s;
    ok('B · sur un ÉCRAN : aucune fiche n\'est notée (seule la page du serveur le fait)', /pas le serveur/.test((W2.B.demanderMain('20261212-130000-ecran1', fiche('ETH-USDC', 20)) || {})._err || '') && !(W2.S._re && W2.S._re.main && W2.S._re.main['ETH/USDT']));
    S._re.dem['BTC/USDT'] = { id: 'bforce001', m: 'BTC-USDC', t: NOW, mise: 10, pos: decision('bforce001', 'BTC/USDT', 10) };   // décision forcée (page fautive)
    s = await releve();
    ok('A · une décision des bots sur le marché que tu tiens : refusée, ta position intacte', achats('BTC-USDC') === 1 && s.refus.bforce001 && !s.refus.bforce001.main && s.pos['BTC-USDC'].id === a1.id);
    const dE = decision('bdeceth01', 'ETH/USDT', 10);
    ok('B · sur une autre paire, la décision des bots part à l\'exécuteur', B.peutOuvrir('ETH/USDT', 'long') === true && B.demander(dE) === true);
    s = await releve();
    const pE = S.openPositions.filter(p => p.pair === 'ETH/USDT')[0];
    ok('A · les bots achètent À CÔTÉ de ta position : ETH acheté, sans la marque « main », compté dans LEURS achats', achats('ETH-USDC') === 1 && s.pos['ETH-USDC'] && !s.pos['ETH-USDC'].main && s.jour.achats === jA0 + 1 && s.jour.mains === 2 && !!pE && pE.auto === true && !pE._re.main);
    W.run('closePosition(' + JSON.stringify(a1.id) + ', true)'); W.run('closePosition(' + JSON.stringify(a1.id) + ', true, { sortie: { k: "sl", why: "stop des bots" } })');
    s = await releve();
    ok('B · un bot ne vend pas TA position (aucune vente demandée, aucun ordre)', !p1._re.vente && ventes('BTC-USDC') === 0 && S.openPositions.indexOf(p1) >= 0);

    // ── ton ✕ : une vraie vente, close au net réel, marquée « main » ──
    PX['BTC-USDC'] = 51000; S.pairStates['BTC/USDT'].price = 50900;
    const rX = X('fermer', { mode: 'real', id: a1.id, bot: false });   // ton ✕ : l'ordre signé « fermer », exécuté par la page du serveur
    ok('B · ton ✕ : la page répond « vente demandée » (pas « le serveur n\'a pas fermé »)', rX && rX.ferme === true && rX.vente === true && !rX._err);
    ok('B · ton ✕ = vente DEMANDÉE à Bitvavo (la position reste jusqu\'à la vente)', !!p1._re.vente && S.openPositions.indexOf(p1) >= 0 && jr(/vente demandée à Bitvavo · BTC\/USDT \(ton geste\)/));
    s = await releve();
    const v1 = s.ventes[s.ventes.length - 1], tr = S.pairStates['BTC/USDT'].trades;
    ok('A · UNE vente réelle BTC, marquée « main », à l\'id de ton ordre', ventes('BTC-USDC') === 1 && !s.pos['BTC-USDC'] && v1 && v1.main === true && v1.id === a1.id && /à la main : sortie/.test(v1.quoi) && pres(v1.net, 20.4 * (1 - 0.0005) - v1.cout, 0.006) && v1.net > 0.3);
    ok('A · comptée dans bilanMain (la part à la main) ET dans bilan (le total vendu par l\'exécuteur)', s.bilanMain['BTC-USDC'] && s.bilanMain['BTC-USDC'].n === 1 && s.bilanMain['BTC-USDC'].net === v1.net && s.bilan['BTC-USDC'] && s.bilan['BTC-USDC'].n === 1);
    ok('B · la position est close au NET RÉEL (reçu − payé), pas au prix de l\'app', S.openPositions.indexOf(p1) < 0 && tr.length === 2 && tr[1].type === 'position' && pres(tr[1].pnlUsdt, v1.recu - p1._re.cout0, 1e-6) && jr(/VENDU sur Bitvavo · BTC\/USDT/));
    ok('B · personne n\'est jugé sur ton trade : la fermeture passe un jeu de votes VIDE aux juges', jug.length === 1 && jug[0].pair === 'BTC/USDT' && jug[0].votes === 0);
    ok('B · Telegram / notifications : fermeture d\'une position à toi (pas « auto »)', W.vu.tg && W.vu.tg.auto === false && W.vu.tg.mode === 'real');
    ok('A · les 0,01 BTC de Rams intacts', Math.abs(F.B.BTC - 0.01) < 1e-8);
    // la vente des bots, elle, n'entre pas dans bilanMain
    W.run('closePosition("bdeceth01", true)'); s = await releve();
    const vE = s.ventes[s.ventes.length - 1];
    ok('A · vente d\'une position des bots : dans bilan, PAS dans bilanMain, sans la marque « main »', ventes('ETH-USDC') === 1 && vE && vE.id === 'bdeceth01' && !vE.main && s.bilan['ETH-USDC'].n === 1 && !s.bilanMain['ETH-USDC'] && /bots : sortie/.test(vE.quoi));
    ok('B · les bots, eux, sont jugés sur LEUR trade (votes de la décision)', jug.length === 2 && jug[1].pair === 'ETH/USDT' && jug[1].votes === 1);

    // ── état restauré : la page a perdu ta position, Bitvavo la tient toujours → adoptée À TOI, sans consigne ──
    S.openPositions = S.openPositions.filter(p => p !== p2);
    s = await releve();
    const p2b = S.openPositions.filter(p => p.pair === 'AVAX/USDT')[0];
    ok('B · position « main » inconnue de la page : adoptée À TOI (auto:false), rien vendu, AUCUNE consigne par défaut (rien de réel vendu sur 2 % / 60 min non vus)',
      !!p2b && p2b !== p2 && p2b.auto === false && p2b._re.main === true && p2b._re.adoptee === true && p2b._manMaxLossPct === null && p2b._manTimeoutMin === null && ventes('AVAX-EUR') === 0 && jr(/ton achat à la main tenu sur Bitvavo, adopté/));
    NOW += 36000000; W.setT(NOW); W.run('_manConsignesWatchdog()'); s = await releve();
    ok('B · position adoptée sans consigne : 10 h plus tard, le garde-fou ne vend rien', ventes('AVAX-EUR') === 0 && !p2b._re.vente);
    X('fermer', { mode: 'real', id: a2.id, bot: false }); s = await releve();
    ok('B · ton ✕ la vend, marquée « main »', ventes('AVAX-EUR') === 1 && !s.pos['AVAX-EUR'] && s.ventes[s.ventes.length - 1].main === true && s.bilanMain['AVAX-EUR'].n === 1);

    // ── tes consignes (le VRAI 09e) sur une grosse mise : mesurées sur le COMPTE, vente demandée dite une fois, sans faux échec ──
    await releve(61000);
    const libre3 = s.soldes.USDC, a3 = await ordre(tab, fiche('ETH-USDC', Math.floor(libre3 * 0.9), { tpPct: null, slPct: null, perteMaxPct: 2, dureeMin: 60 })); s = await releve();
    const p3 = S.openPositions.filter(p => p.pair === 'ETH/USDT')[0];
    ok('une grosse mise à la main (90 % des USDC libres) est achetée', !!p3 && p3.auto === false && p3._manMaxLossPct === 2 && p3._manTimeoutMin === 60);
    const perteLibre = S.tradingAccount * 0.021, nJ3 = S.chainLog.length;   // une perte latente de 2,1 % de l'argent LIBRE RESTANT : bien moins de 2 % du compte
    p3.pnlUsdt = -perteLibre; W.run('_manConsignesWatchdog()');
    ok('B · perte max 2 % « du compte » = du compte ENTIER (libre + positions), pas de l\'argent libre restant : pas de vente', perteLibre < S.portfolio * 0.02 && !p3._re.vente && S.chainLog.length === nJ3);
    p3.pnlUsdt = -S.portfolio * 0.021; W.run('_manConsignesWatchdog()');
    ok('B · perte de 2,1 % du compte : vente DEMANDÉE à Bitvavo, dite au journal — pas « fermeture NON aboutie »', !!p3._re.vente && p3._re.vente.a3.sortie && p3._re.vente.a3.sortie.k === 'sl' && jr(/Garde-fou MAN · ETH\/USDT LONG · Perte max dépassée.*vente demandée à Bitvavo/) && !jr(/NON aboutie/));
    const nJ4 = S.chainLog.length; W.run('_manConsignesWatchdog()'); W.run('_manConsignesWatchdog()');
    ok('B · passages suivants avant la confirmation : aucune nouvelle demande, aucune ligne de plus', S.chainLog.length === nJ4 && ventes('ETH-USDC') === 1);
    F.panne = 'perdue'; s = await releve();
    ok('A · la réponse de la VENTE se perd : la position reste suivie, rien n\'est compté', ventes('ETH-USDC') === 2 && !!s.pos['ETH-USDC'] && !(s.bilanMain['ETH-USDC']));
    s = await releve(130000);
    const v3 = s.ventes[s.ventes.length - 1];
    ok('A · vente retrouvée chez Bitvavo : notée, marquée « main », dans bilanMain ; pas de 2e vente', ventes('ETH-USDC') === 2 && !s.pos['ETH-USDC'] && v3 && v3.id === a3.id && v3.main === true && /retrouvée/.test(v3.quoi) && s.bilanMain['ETH-USDC'] && s.bilanMain['ETH-USDC'].n === 1 && !S.openPositions.some(p => p.pair === 'ETH/USDT'));
    // la durée : une consigne de 120 min vend à 121 min
    const a4 = await ordre(tab, fiche('BTC-USDC', 10, { tpPct: null, slPct: null, perteMaxPct: null })); s = await releve();
    const p4 = S.openPositions.filter(p => p.pair === 'BTC/USDT')[0];
    NOW += 119 * 60000; W.setT(NOW); W.run('_manConsignesWatchdog()');
    const avant4 = !!p4 && !p4._re.vente;
    NOW += 2 * 60000; W.setT(NOW); W.run('_manConsignesWatchdog()'); s = await releve();
    ok('B · durée max 120 min : rien à 119 min, vente réelle à 121 min', avant4 && ventes('BTC-USDC') === 2 && !s.pos['BTC-USDC'] && s.ventes[s.ventes.length - 1].id === a4.id && jr(/Garde-fou MAN · BTC\/USDT LONG · Timeout atteint.*vente demandée/));

    // ── plafond du jour : 14 achats à la main, comptés à part de ceux des bots ──
    let nM = s.jour.mains || 0;   // (le jour UTC a changé pendant les 10 h d'attente : le compte du jour est reparti)
    while (nM < 14) { const ax = await ordre(tab, fiche('BTC-USDC', 10, { tpPct: null, slPct: null, perteMaxPct: null, dureeMin: null })); s = await releve(); X('fermer', { mode: 'real', id: ax.id, bot: false }); s = await releve(); if (s.jour.mains !== nM + 1) break; nM = s.jour.mains; }
    const nO15 = F.ordres.length, a15 = await ordre(tab, fiche('BTC-USDC', 10)); s = await releve();
    ok('A · 15e achat à la main du jour : refusé (plafond 14), aucun ordre', nM === 14 && F.ordres.length === nO15 && s.refus[a15.id] && /plafond du jour atteint \(14 achats à la main\)/.test(s.refus[a15.id].pourquoi) && s.jour.mains === 14);
    const dF = decision('bdeceth02', 'ETH/USDT', 10); B.demander(dF); s = await releve();
    ok('A · ce plafond ne prend pas les achats des bots : ils achètent encore', s.pos['ETH-USDC'] && s.pos['ETH-USDC'].id === 'bdeceth02' && !s.pos['ETH-USDC'].main);

    // ── E · l'écran (tablette) : la fiche MAN en RE ──
    const SE = { tradingMode: 'real', reelBitvavo: { lie: true, mode: 'bots', miseMin: 8, pos: {}, refus: {} } }, E = ecran(SRC, SE);
    ok('E · fiche MAN en RE, LONG : UN ordre signé « reel / acheter » part (marché Bitvavo, mise, objectif, stop, consignes de la fiche)',
      E.R.acheter({ paire: 'BTC/USDT', sens: 'long', mise: 25, levier: 3, tpPct: 4, slPct: 2, perteMaxPct: 3, dureeMin: 120 }) === true && E.envois.length === 1 && E.envois[0].cmd === 'reel'
      && JSON.stringify(E.envois[0].a) === JSON.stringify({ action: 'acheter', m: 'BTC-USDC', mise: 25, tpPct: 4, slPct: 2, perteMaxPct: 3, dureeMin: 120 }));
    ok('E · la boîte d\'envoi dit ce qui part : VRAI ORDRE, ce qui VENDRA (objectif, stop, perte max, durée), levier ignoré',
      /VRAI ORDRE Bitvavo/.test(E.envois[0].detail) && /objectif \+4,00 %/.test(E.envois[0].detail) && /stop −2,00 %/.test(E.envois[0].detail) && /perte max 3,00 % du compte/.test(E.envois[0].detail) && /durée max 120 min/.test(E.envois[0].detail) && /Levier ×3 ignoré/.test(E.envois[0].detail) && /tes USDC libres/.test(E.envois[0].detail));
    ok('E · la boîte dit AUSSI les protections d\'AURA qui vendront (perte du trade 1,5 à 3 % AVANT un stop plus large, trailing, Tout vendre, Urgence) et que c\'est surveillé RE en play',
      /protections d'AURA \(perte du trade de 1,5 à 3 %, AVANT un stop plus large ; trailing ; Tout vendre ; Urgence\)/.test(E.envois[0].detail) && /Surveillé tant que le RE est en play/.test(E.envois[0].detail));
    E.etat.play = false; E.R.acheter({ paire: 'AVAX/USDT', sens: 'long', mise: 1234.56, levier: 10, tpPct: 12.34, slPct: 12.34, perteMaxPct: 12.34, dureeMin: 525600 }); E.etat.play = true;
    const dP = E.envois.pop().detail;
    ok('E · RE en PAUSE : la boîte prévient que rien n\'est surveillé ; marché en euros : mise prise sur tes euros ; le texte le plus long tient dans la boîte (' + dP.replace(/\s+/g, ' ').length + ' ≤ 600 caractères)',
      /⚠ RE en PAUSE : rien n'est surveillé/.test(dP) && /tes euros libres/.test(dP) && dP.replace(/\s+/g, ' ').length <= 600);
    ok('E · SHORT en RE : rien ne part, et c\'est dit (Bitvavo est au comptant)', E.R.acheter({ paire: 'BTC/USDT', sens: 'short', mise: 25 }) === true && E.envois.length === 1 && /comptant/.test(E.toasts[E.toasts.length - 1] || ''));
    ok('E · paire sans marché Bitvavo, ou clé non liée : rien ne part, et c\'est dit', E.R.acheter({ paire: 'XYZ/USDT', sens: 'long', mise: 25 }) === true && E.envois.length === 1
      && (SE.reelBitvavo.lie = false, E.R.acheter({ paire: 'BTC/USDT', sens: 'long', mise: 25 }) === true) && E.envois.length === 1 && /aucune clé Bitvavo liée/.test(E.toasts[E.toasts.length - 1] || '') && (SE.reelBitvavo.lie = true));
    const stE = SE.reelBitvavo; SE.reelBitvavo = null;
    ok('E · statut du serveur pas encore reçu : rien ne part, et c\'est dit (pas « aucune clé liée »)', E.R.acheter({ paire: 'BTC/USDT', sens: 'long', mise: 25 }) === true && E.envois.length === 1 && /pas encore reçu/.test(E.toasts[E.toasts.length - 1] || ''));
    SE.reelBitvavo = stE;
    SE.tradingMode = 'paperReal';
    ok('E · hors RE : la fiche suit son chemin d\'avant (19e ne prend pas la main)', E.R.acheter({ paire: 'BTC/USDT', sens: 'long', mise: 25 }) === false && E.envois.length === 1);
    SE.tradingMode = 'real';
    const nT = E.toasts.length;
    E.R.parti({ id: '20261212-130500-abc123', paire: 'BTC/USDT', mise: 25 }); E.R.parti({ id: '20261212-130600-def456', paire: 'ETH/USDT', mise: 25 });
    SE.reelBitvavo.pos['BTC-USDC'] = { main: true, id: '20261212-120000-vieux1', base: 0.0005, cout: 25.01, q: 'USDC', t: 1 }; E.R.suivre();
    ok('E · l\'issue se suit par l\'ID de ton ordre : une position d\'un autre ordre ne dit rien', E.toasts.length === nT);
    SE.reelBitvavo.pos['BTC-USDC'].id = '20261212-130500-abc123'; SE.reelBitvavo.refus['20261212-130600-def456'] = { m: 'ETH-USDC', t: 2, pourquoi: 'pas assez de USDC libre', main: true }; E.R.suivre();
    ok('E · l\'écran dit l\'issue : « ACHETÉ sur Bitvavo » pour l\'un, « NON exécuté » et la raison pour l\'autre ; une seule fois', E.toasts.length === nT + 2 && /BTC\/USDT ACHETÉ sur Bitvavo/.test(E.toasts[nT]) && /ETH\/USDT NON exécuté : pas assez de USDC libre/.test(E.toasts[nT + 1]) && (E.R.suivre(), E.toasts.length === nT + 2));
    const A = args19b(SRC.s19b), aOK = A('reel', { action: 'acheter', m: 'BTC-USDC', mise: 25, tpPct: 4, slPct: null, perteMaxPct: 3, dureeMin: 120, autre: 1 });
    ok('E · 19b relit les arguments de « acheter » un par un (rien d\'autre ne passe)', JSON.stringify(aOK) === JSON.stringify({ action: 'acheter', m: 'BTC-USDC', mise: 25, tpPct: 4, slPct: null, perteMaxPct: 3, dureeMin: 120 }));
    ok('E · 19b refuse : marché hors forme, mise en texte, mise nulle, objectif négatif',
      typeof A('reel', { action: 'acheter', m: 'btc/usdt', mise: 25 }) === 'string' && typeof A('reel', { action: 'acheter', m: 'BTC-USDC', mise: '25' }) === 'string'
      && typeof A('reel', { action: 'acheter', m: 'BTC-USDC', mise: 0 }) === 'string' && typeof A('reel', { action: 'acheter', m: 'BTC-USDC', mise: 25, tpPct: -1 }) === 'string');
  } catch (e) { C.push(['scénario interrompu : ' + String(e && e.message).slice(0, 120), false]);   // dit comme un essai en échec, APRÈS ceux qui ont déjà parlé
  } finally { try { fs.rmSync(ETAT, { recursive: true, force: true }); } catch (e) {} Object.assign(PX, PX0); }
  return C;
}

(async () => {
  const s02 = rd('js/02-state-init.js'), s19g = rd('js/19g-re-bots.js'), s19e = rd('js/19e-reel.js'), s19b = rd('js/19b-ordres.js'), sReel = rd('serveur/reel.js'), s09c = rd('js/09c-auto-open.js'), s10e = rd('js/10e-helpers-adaptatifs.js');
  const s09e = rd('js/09e-guards.js');
  const SRC0 = { s02, s19g, s19e, s19b, s09e, reel: path.join(ROOT, 'serveur/reel.js') };
  console.log('── A / B / E · exécuteur réel + page réelle + écran réel, faux Bitvavo ──');
  let C0;
  try { C0 = await scenario(SRC0); } catch (e) { console.log('  ❌ scénario interrompu\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); process.exit(1); }
  C0.forEach(([n, v]) => { if (v) { pass++; console.log('  ✅ ' + n); } else { fail++; console.log('  ❌ ' + n); } });

  console.log('── C · le code de l\'app ──');
  const T = (n, fn) => { try { fn(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.message || e).split('\n')[0]); } };
  T('10e : sur un écran, la fiche MAN passe d\'abord par 19e acheter (RE) puis, sinon, par l\'ordre « ouvrir » d\'avant', () => {
    const f = fnSrc(s10e, '_openManTrade'), iR = f.indexOf('_r.acheter({ paire: pair, sens: side, mise: stake, levier: lev,'), iO = f.indexOf('if (_o.ouvrir(');
    assert.ok(iR > 0 && iO > iR && f.indexOf('if (!_d && _o && _o.ecran())') < iR);
  });
  T('09c : en RE, l\'emplacement des bots ne compte que LEURS positions (auto) et leurs décisions en attente ; EV comme avant', () => {
    const f = fnSrc(s09c, 'autoOpenPosition');
    assert.ok(/const _nPos = \(S\.tradingMode === 'real'\) \? \(S\.openPositions \|\| \[\]\)\.filter\(p => p && p\.auto === true\)\.length : \(S\.openPositions \|\| \[\]\)\.length;\n\s*if \(_nPos \+ _reDem >= _capMax\) \{/.test(f));
    assert.ok(/const already = S\.openPositions\.find\(p => p\.pair === pair\);/.test(f), 'une position par paire, à toi ou aux bots');
  });
  T('02 : rien ne s\'ouvre à la main par openPosition en RE (aucun virtuel) ; un bot ne ferme pas une position qui n\'est pas « auto »', () => {
    const f = fnSrc(s02, 'openPosition');
    assert.ok(/window\._reBots\.reel\(\)\) \{\n\s*showToast\('💶 RE : aucune position virtuelle/.test(f));
    assert.ok(/if\(botClose && pos\.auto !== true\) return;/.test(fnSrc(s02, 'closePosition')));
  });
  T('07 : une position dont la vente est déjà demandée à Bitvavo ne repasse pas par objectif / stop / trailing (plus de ligne répétée au journal)', () => {
    const s07 = rd('js/07-v90-mode-bunker-sos.js'), i = s07.indexOf('if (pos._re && pos._re.vente) return;');
    assert.ok(i > 0 && i < s07.indexOf("closePosition(pos.id, pos.auto === true, { sortie: { k: 'sl', why: 'trailing stop' } });") && i < s07.indexOf("closePosition(pos.id, false, { sortie: { k: 'tp', why: 'TP' } });"));
  });
  T('exécuteur : « acheter » est dans la liste fermée des actions signées ; aucun appel de retrait', () => {
    const M = require(SRC0.reel); assert.ok(M.ACTIONS.indexOf('acheter') >= 0 && M.ACTIONS.length === 9);   // [GO MAN TÉLÉPHONE · 14/12] + autoriser (banc-man-telephone.js)
    assert.ok(!/withdraw/i.test(sReel) && !/withdraw/i.test(s19e) && !/withdraw/i.test(s19g));
  });

  console.log('── D · témoins : chaque mutant retire une garde ──');
  const MUTANTS = [
    ['reel', 'achat à la main accepté d\'un appareil qui n\'a pas lié la clé', "if (qui !== E.cle.kid && !mainAutorisee(qui)) return non('seule la tablette", "if (false) return non('seule la tablette"],
    ['reel', 'ordre de plus de 2 min acheté', "|| now() - o.t > DEMANDE_MAX_MS) return non(", "|| false) return non("],
    ['reel', 'mise sous le minimum de revente achetée', "if (!(mise >= MISE_MIN)) return non(", "if (false) return non("],
    ['reel', 'mise au-delà du solde libre envoyée à Bitvavo', "if (mise > dispo(q) * MARGE_FRAIS) return non(", "if (false) return non("],
    ['reel', '2e achat sur un marché déjà tenu', "if (E.pos[d.m]) return non('une position '", "if (false) return non('une position '"],
    ['reel', 'marché hors liste accepté', "if (!(d.m in MARCHES)) return non('marché hors de la liste permise');", ''],
    ['reel', 'mise en $ envoyée telle quelle sur un marché en euros', 'mise = mise$ * u;', 'mise = mise$;'],
    ['reel', 'position achetée sans la marque « main » (elle serait aux bots)', 'id: d.id, main: true }; T.inconnu = false; E.err = null;', 'id: d.id }; T.inconnu = false; E.err = null;'],
    ['reel', 'marque « main » perdue quand Bitvavo tranche', 'if (T.main) E.pos[m].main = true; ', ''],
    ['reel', 'achat à la main compté dans les achats des bots', 'if (main) J.mains = (num(J.mains) || 0) + 1; else J.achats++;', 'J.achats++;'],
    ['reel', 'vente d\'un achat à la main non marquée, absente de bilanMain', 'if (p.main) { v.main = true; aLaMain(m, net); }', ''],
    ['reel', 'statut sans la marque « main »', 'if (p.main) pos[m].main = true; });', '});'],
    ['reel', 'refus à la main jamais rendu à la page', "const non = pq => { refuser(d, pq, true); return erreur(", "const non = pq => { return erreur("],
    ['reel', '2e achat réel pendant une issue inconnue', "if (E.tentes[d.m] && E.tentes[d.m].inconnu) return non(", "if (false) return non("],
    ['reel', 'plafond du jour des achats à la main levé', "if (side === 'buy' && main && (num(J.mains) || 0) >= MAX_ACHATS_JOUR) throw", "if (false) throw"],
    ['reel', 'vente retrouvée d\'un achat à la main non marquée', 'if (p.main) { vR.main = true; aLaMain(m, netR); }', ''],
    ['19g', 'ta fiche ignorée : position adoptée sans objectif, stop ni consigne', 'if (b.main === true) {   // [GO MAN RÉEL]', 'if (false) {   // [GO MAN RÉEL]'],
    ['19g', '2e fiche acceptée sur une paire qui attend déjà', "if (E.dem[pair] || E.main[pair]) return { _err: pair + ' : un achat attend déjà", "if (false) return { _err: pair + ' : un achat attend déjà"],
    ['19g', 'demande sans réponse gardée pour toujours', "if (now - num(f.t) > SANS_REPONSE_MS) { delete E.main[pair];", "if (false) { delete E.main[pair];"],
    ['09e', 'perte max mesurée sur l\'argent libre restant (revente réelle immédiate d\'une grosse mise)', "const tradingCap     = (pos._re ? Number(S.portfolio) : S.tradingAccount) || 1;", "const tradingCap     = S.tradingAccount || 1;"],
    ['09e', 'vente demandée prise pour un échec de fermeture', "if (!gone && pos._re && pos._re.vente) {   // [GO MAN RÉEL", "if (false) {   // [GO MAN RÉEL"],
    ['09e', 'consigne redemandée et réécrite à chaque passage', "if (pos._re && pos._re.vente) return;\n    const pnlUsd", "const pnlUsd"],
    ['19b', 'ton ✕ sur une position réelle répond « le serveur n\'a pas fermé »', "if (pos._re && pos._re.vente) { sauver(); return { ferme: true, vente: true, paire: paire, sens: sens }; }", ""],
    ['19b', 'fiche non sauvée au dépôt', "if (rr && !rr._err && a.action === 'acheter') sauver();", ""],
    ['19g', 'objectif de ta fiche non posé', 'if (F && F.tpPct > 0) p.tp = p.entryPrice * (1 + F.tpPct / 100);', ''],
    ['19g', 'stop de ta fiche non posé', 'if (F && F.slPct > 0) p.sl = p.entryPrice * (1 - F.slPct / 100);', ''],
    ['19g', 'les bots jugés sur ton trade', 'p._votes = {};   // aucun vote des bots derrière ton achat', '//'],
    ['19g', 'page : 2e achat à la main sur une paire déjà ouverte', "if ((w.openPositions || []).some(function (p) { return p && p.pair === pair; })) return { _err: pair + ' : une position est déjà ouverte en RE", "if (false) return { _err: pair + ' : une position est déjà ouverte en RE"],
    ['19g', 'refus ignoré : ta demande reste', "if (r) { delete E.main[pair]; journal('🚫', 'RE · TON achat à la main '", "if (false) { delete E.main[pair]; journal('🚫', 'RE · TON achat à la main '"],
    ['19g', 'achat à l\'issue inconnue abandonné par la page', 'if (s.attente && typeof s.attente === \'object\' && s.attente[f.m] === f.id) return;', ''],
    ['19g', 'position adoptée sans fiche : consigne par défaut (vente réelle sur 60 min non vus)', '_manTimeoutMin: (f && f.dureeMin > 0) ? f.dureeMin : null,', '_manTimeoutMin: (f && f.dureeMin > 0) ? f.dureeMin : 60,'],
    ['19g', 'les bots ouvrent la paire qui attend ton achat', "if (etat(w).dem[pair] || etat(w).main[pair]) return false;", "if (etat(w).dem[pair]) return false;"],
    ['19g', 'un écran note une fiche (seul le serveur le fait)', "function demanderMain(id, a) {\n    if (role !== 'serveur') return { _err: 'cette page n\\'est pas le serveur' };", 'function demanderMain(id, a) {'],
    ['19e', 'ordre remis au lanceur sans que la page ait noté la fiche', "main = B.demanderMain(id, a); if (!main || main._err) return { _err: (main && main._err) || 'achat à la main refusé' };", "main = B.demanderMain(id, a) || {};"],
    ['19e', 'SHORT envoyé en RE', "if (o.sens !== 'long') { toast('💶 RE : Bitvavo est au comptant", "if (false) { toast('💶 RE : Bitvavo est au comptant"],
    ['19e', 'achat envoyé sans clé liée', "if (s.lie !== true) { toast(", "if (false) { toast("],
    ['19e', 'achat envoyé sans statut du serveur', "if (!s) { toast('💶 RE : le statut", "if (false) { toast('💶 RE : le statut"],
    ['19e', 'issue suivie par le marché, pas par l\'id de l\'ordre', "if (p && p.main === true && String(p.id) === x.id) {", "if (p && p.main === true) {"],
    ['19b', 'mise en texte acceptée', "if (typeof a.mise !== 'number' || !(mz > 0 && mz <= 1e6)) return 'reel acheter : mise (nombre > 0) attendue';", "if (!(mz > 0 && mz <= 1e6)) return 'reel acheter : mise (nombre > 0) attendue';"],
    ['19b', 'marché hors forme accepté', "!/^[A-Z0-9]{2,10}-(USDC|EUR)$/.test(a.m)) return 'reel acheter : marché hors forme';", "false) return 'reel acheter : marché hors forme';"],
  ];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'man-reel-mut-'));
  for (let i = 0; i < MUTANTS.length; i++) {
    const [ou, nom] = MUTANTS[i], base = ou === 'reel' ? sReel : ou === '19g' ? s19g : ou === '19e' ? s19e : ou === '09e' ? s09e : s19b;
    let src = base, pose = true;
    for (let k = 2; k < MUTANTS[i].length; k += 2) { if (src.split(MUTANTS[i][k]).length !== 2) pose = false; src = src.replace(MUTANTS[i][k], () => MUTANTS[i][k + 1]); }
    if (!pose) { fail++; console.log('  ❌ témoin NON POSÉ (texte de la garde introuvable ou en double) : ' + nom); continue; }
    const SRC = Object.assign({}, SRC0);
    if (ou === 'reel') { const f = path.join(tmp, 'reel-m' + i + '.js'); fs.writeFileSync(f, src); SRC.reel = f; } else SRC['s' + ou] = src;
    let tue = false, quoi = '';
    try { const C = await scenario(SRC); const r = C.filter(x => !x[1]); tue = r.length > 0; quoi = r.length ? r[0][0] : ''; } catch (e) { tue = true; quoi = 'scénario interrompu : ' + String(e && e.message).slice(0, 80); }
    if (tue) { pass++; console.log('  ✅ témoin tué : ' + nom + ' — ' + quoi.slice(0, 90)); } else { fail++; console.log('  ❌ témoin VIVANT : ' + nom + ' (le scénario ne voit pas cette garde)'); }
  }
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
