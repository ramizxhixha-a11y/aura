// banc-plan.js — [GO PLAN · 17/12/2026] VERSION 20261217a · LE RE SUIT LE BOT TENDANCE (Rams 17/12 02:11 « Ok go plan »)
// Rejeu rejeu/plan_tendance.py (règle poussée avant le calcul, commit 87172ba) : tendance 28 j LONG ou rien sur BTC, ETH, SOL, XRP au coût Bitvavo PASSE ;
// mise au risque (1 / σ28) ADOPTÉE ; les bots en conseillers : NON. Ce banc fait tourner ENSEMBLE le VRAI exécuteur (serveur/reel.js) contre le FAUX
// Bitvavo de banc-reel.js et la VRAIE page du RE (js/19g + closePosition de 02, monde de banc-re-bots.js), puis la poche js/15, la migration js/18f et 19e :
//   A · exécuteur : bascule au mode « tendance » (désarmé, jamais repassé aux bots) ; armer = tout en USDC, capital Kq ; achat seulement armé, AUTO, RE en
//       play, entrée datée après l'armement, UNE fois par entrée ; mise = q × Kq bornée par ce que laissent les autres positions et par le solde ; vente à
//       la sortie de la tendance et à ton geste ; achats des bots refusés ; relève hors du plan illisible ; issue inconnue tranchée, position gardée au
//       Bot Tendance ; ARRÊT sous −49 % de la valeur à l'armement (les sorties continuent), levé en ré-armant.
//   B · page : la position du Bot Tendance naît « voix tendance » (auto:false, sans votes) ; ni un bot ni une protection ne la vendent ; ton ✕ oui ;
//       vendue par l'exécuteur : close { voix }, au net réel, sans juge.
//   C · poche js/15 : univers = les 4 paires ; part q = règle B du rejeu (fixture banc-fixtures/plan-poids.json, faite par rejeu/plan_poids_fixture.py
//       sur les vraies bougies) ; décide si l'EV OU le RE joue ; plan absent = poche d'avant. 18f : EV au jour, EUR/USDT retirée, plan posé une fois.
//       19e : « tendance » remise à l'exécuteur seulement avec le plan.
//   D · TÉMOINS : chaque mutant retire UNE garde — le scénario doit tous les tuer.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const subtle = crypto.webcrypto.subtle;
let pass = 0, fail = 0;
const b64u = b => Buffer.from(b).toString('base64url'), utf8 = s => new TextEncoder().encode(s);
const kidOf = j => crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + j.x + '","y":"' + j.y + '"}').digest('hex').slice(0, 16);
// le faux Bitvavo, la tablette et la page 19e de banc-reel.js ; le monde du RE de banc-re-bots.js : repris tels quels (une seule source)
const sBR = rd('banc-reel.js'), iA = sBR.indexOf('// ── le faux Bitvavo ──'), iB = sBR.indexOf('// ── le scénario');
assert.ok(iA > 0 && iB > iA, 'banc-reel.js : repères du faux Bitvavo introuvables');
const { PX, fauxBitvavo, tablette, signe, page19e, clesServeur } = new Function('crypto', 'subtle', 'b64u', 'utf8', 'kidOf', 'rd', 'vm', 'TextEncoder',
  sBR.slice(iA, iB) + '\nreturn { PX, fauxBitvavo, tablette, signe, page19e, clesServeur };')(crypto, subtle, b64u, utf8, kidOf, rd, vm, TextEncoder);
const PX0 = Object.assign({}, PX);
const sRB = rd('banc-re-bots.js'), jA = sRB.indexOf('\nfunction fnSrc(src, name) {'), jB = sRB.indexOf('\n// ── le scénario (rejoué');
assert.ok(jA > 0 && jB > jA, 'banc-re-bots.js : repères du monde du RE introuvables');
const { fnSrc, monde, pres } = new Function('fs', 'path', 'vm', 'assert', 'rd', 'ROOT', 'require', sRB.slice(jA, jB) + '\nreturn { fnSrc, monde, pres };')(fs, path, vm, assert, rd, ROOT, require);

// ── A / B · le scénario (rejoué sur chaque mutant) → [[nom, vrai/faux], …] ──
async function scenario(SRC) {
  Object.assign(PX, PX0);
  delete require.cache[require.resolve(SRC.reel)];
  const M = require(SRC.reel), C = [], ok = (n, v) => C.push([n, !!v]);
  const ETAT = fs.mkdtempSync(path.join(os.tmpdir(), 'plan-')), CLE = 'a1b2c3' + 'd'.repeat(58), SECRET = 'e'.repeat(128);
  const srv = await clesServeur(), tab = await tablette(), tel = await tablette(), tel2 = await tablette();   // tel : ton téléphone (autorisé), tel2 : un autre appareil épinglé (pas autorisé)
  const F = fauxBitvavo(CLE, SECRET, { EUR: 110, BTC: 0.01 });   // 0,01 BTC à Rams AVANT AURA : jamais touchés
  let NOW = Date.UTC(2026, 11, 21, 0, 10, 0), auto = true, tdP = null;
  const alertes = [];
  try {
    const R = M.creerReel({ ETAT, CODE: ROOT, now: () => NOW, journal: () => {}, signaler: (n, m) => alertes.push(m), http: F.http, clePrivee: () => srv.priv, cles: () => [{ id: tab.id, jwk: tab.jwk }, { id: tel.id, jwk: tel.jwk }, { id: tel2.id, jwk: tel2.jwk }] });
    const W = monde(SRC, NOW), B = W.B, S = W.S;
    const jr = re => S.chainLog.some(l => re.test(l.desc));
    let poche = 1;
    const releve = async (ordres, dt) => { NOW += dt || 5000; W.setT(NOW); const o = { pret: true, auto, poche, voulu: {}, bots: B.pourLanceur(), ordres: ordres || [] }; if (tdP) o.tendance = tdP; const st = await R.tic(o); S.reelBitvavo = st; B.statut(st); return st; };
    const achats = m => F.ordres.filter(o => o.market === m && o.side === 'buy'), ventes = m => F.ordres.filter(o => o.market === m && o.side === 'sell');
    const P19 = page19e('ecran', {});
    // mise en route : clé liée, armé en mode bots (l'état du serveur au 17/12)
    let s = await releve([await signe(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)), { t: NOW })]);
    s = await releve([await signe(tab, { action: 'armer' }, { t: NOW })], 61000);
    ok('A · départ : mode bots, ARMÉ (l\'état du serveur avant go plan)', s.mode === 'bots' && s.arme === true);
    // A · bascule
    tdP = { voulu: {}, poids: {}, joue: true };
    s = await releve();
    ok('A · 1re relève qui porte « tendance » : mode tendance, DÉSARMÉ (ré-armer = tout en USDC), dit au journal de l\'exécuteur', s.mode === 'tendance' && s.arme === false && s.journal.some(j => /BOT TENDANCE/.test(j.quoi) && /DÉSARMÉ/.test(j.quoi)));
    s = await releve();
    ok('A · les relèves suivantes (qui portent aussi « bots ») ne le rendent jamais aux bots', s.mode === 'tendance');
    ok('B · la page : les bots n\'ouvrent plus en réel, et c\'est dit', B.peutOuvrir('BTC/USDT', 'long') === false && jr(/BOT TENDANCE/));
    const dF = { id: 'bforce01', pair: 'ETH/USDT', side: 'long', entryPrice: 3000, openedAt: 1, amount: 1, stakeUsdt: 20, levBorrowed: 0, _levCash: 0, totalExposure: 20, auto: true, tp: null, sl: null, _reservedAmount: 0, conviction: 0.6, _openReason: 'x', _openAgents: [], _votes: {} };
    S._re.dem['ETH/USDT'] = { id: 'bforce01', m: 'ETH-USDC', t: NOW, mise: 20, pos: dF };   // une décision des bots forcée (page fautive)
    s = await releve([await signe(tab, { action: 'armer' }, { t: NOW })], 61000);
    ok('A · une tablette d\'avant (ordre « armer » sans le mode du Bot Tendance) : REFUSÉ, recharger l\'app', s.arme === false && s.err && /ancien texte d'armement/.test(s.err.m));
    // [GO ARMER PARTOUT · 17/12] Rams : « je veux pouvoir armer depuis tout appareil que je veux » — ta tablette autorise ton téléphone, il arme
    // [GO ARMER PARTOUT 2 · 17/12 04:01] Rams : « tout appareil que j'utilise peut le faire, point » — sans autorisation de la tablette
    s = await releve([await signe(tel2, { action: 'armer', mode: 'tendance' }, { t: NOW })], 61000);
    ok('A · ton TÉLÉPHONE (épinglé, jamais autorisé par la tablette) arme le Bot Tendance', s.arme === true && s.mode === 'tendance');
    s = await releve([await signe(tel, { action: 'vendre_tout' }, { t: NOW })]);
    ok('A · « Tout vendre » reste à la tablette qui a lié la clé', s.arme === true && /seule la tablette/.test(s.err.m));
    const conv = F.ordres.filter(o => o.market === 'USDC-EUR').pop();
    ok('A · armer le Bot Tendance : tous les euros changés en USDC, capital Kq = USDC libres × 0,995', s.arme === true && F.B.EUR < 1 && conv && pres(s.Kq, F.B.USDC * 0.995, 0.02) && s.mises.EUR === 0);
    ok('A · une décision des bots en mode tendance : REFUSÉE (aucun achat), rendue à la page', achats('ETH-USDC').length === 0 && !S._re.dem['ETH/USDT'] && jr(/NON exécuté.*Bot Tendance/));
    ok('A · le chiffre de la semaine : prix BTC-EUR de Bitvavo noté à l\'armement, et le prix du moment dans le statut', s.K && s.K.btcEur === 45000 && s.btcEur === 45000);
    const Kq = s.Kq, armeAt = s.armeAt;
    // entrées
    tdP = { voulu: { 'BTC-USDC': armeAt - 3600000 }, poids: { 'BTC-USDC': 0.3 }, joue: true };
    s = await releve();
    ok('A · entrée de la poche datée d\'AVANT l\'armement : pas achetée', achats('BTC-USDC').length === 0);
    const t0 = NOW + 1000;
    tdP = { voulu: { 'BTC-USDC': t0 }, poids: { 'BTC-USDC': 0.3 }, joue: false };
    s = await releve(null, 2000);
    ok('A · RE en pause (joue faux) : aucun achat', achats('BTC-USDC').length === 0);
    tdP.joue = true; auto = false; s = await releve();
    ok('A · MANU : aucun achat', achats('BTC-USDC').length === 0);
    auto = true; s = await releve();
    const aB = achats('BTC-USDC');
    ok('A · AUTO, armé, RE en play : BTC acheté à 0,3 × Kq', aB.length === 1 && pres(+aB[0].amountQuote, 0.3 * Kq, 0.02));
    ok('A · position du Bot Tendance : marquée, id « td… », part gardée', s.pos['BTC-USDC'] && s.pos['BTC-USDC'].tendance === true && /^tdBTC\d+$/.test(s.pos['BTC-USDC'].id) && pres(s.pos['BTC-USDC'].w, 0.3, 1e-9));
    const pB = S.openPositions.find(p => p.pair === 'BTC/USDT');
    ok('B · la page : position « voix tendance » (auto:false, sans votes des bots), aux chiffres réels', !!pB && pB._voix === 'tendance' && pB.auto === false && pB._re && pB._re.tendance === true && Object.keys(pB._votes || {}).length === 0 && jr(/ACHETÉ par le BOT TENDANCE/));
    s = await releve();
    ok('A · même entrée : jamais rachetée', achats('BTC-USDC').length === 1);
    tdP = { voulu: { 'BTC-USDC': t0, 'ETH-USDC': NOW + 1000 }, poids: { 'BTC-USDC': 0.3, 'ETH-USDC': 0.9 }, joue: true };
    s = await releve(null, 2000);
    const aE = achats('ETH-USDC');
    ok('A · la part notée = celle RÉELLEMENT engagée (bornée : ≤ 0,7, pas 0,9)', s.pos['ETH-USDC'] && s.pos['ETH-USDC'].w <= 0.7 + 1e-9 && s.pos['ETH-USDC'].w > 0.5);
    ok('A · une part trop grande : bornée à ce que laissent les autres positions (1 − 0,3) × Kq', aE.length === 1 && pres(+aE[0].amountQuote, Math.min(0.7 * Kq, F.B.USDC + +aE[0].amountQuote), 0.05) && +aE[0].amountQuote <= 0.7 * Kq + 0.01);
    // B · qui ferme quoi
    const nV = ventes('BTC-USDC').length;
    W.run("closePosition(S.openPositions.find(p => p.pair === 'BTC/USDT').id, true)");
    W.run("closePosition(S.openPositions.find(p => p.pair === 'BTC/USDT').id, false, {})");
    s = await releve();
    ok('B · un bot ou une sortie automatique (sans marque) ne vendent JAMAIS la position du Bot Tendance', ventes('BTC-USDC').length === nV && !!S.openPositions.find(p => p.pair === 'BTC/USDT' && !(p._re && p._re.vente)));
    W.run("closePosition(S.openPositions.find(p => p.pair === 'BTC/USDT').id, false, { main: true })");
    s = await releve(); s = await releve(null, 61000);
    ok('B · ton ✕ : vente demandée, faite par l\'exécuteur (« tendance : ton geste »), position close', ventes('BTC-USDC').length === nV + 1 && !s.pos['BTC-USDC'] && !S.openPositions.find(p => p.pair === 'BTC/USDT') && s.journal.some(j => /tendance : ton geste/.test(j.quoi)));
    s = await releve(null, 2000);
    ok('A · vendue à ton geste : la même entrée de la poche n\'est pas rachetée', achats('BTC-USDC').length === 1);
    // ton achat à la main sur BTC puis sa vente, et 7 jours plus tard : la poche tient TOUJOURS la même entrée → jamais rachetée par le Bot Tendance
    s = await releve([await signe(tab, { action: 'acheter', m: 'BTC-USDC', mise: 10 }, { t: NOW })]);
    ok('A · ton achat à la main sur BTC (mode tendance) : passé, à toi', achats('BTC-USDC').length === 2 && s.pos['BTC-USDC'] && s.pos['BTC-USDC'].main === true && !s.pos['BTC-USDC'].tendance);
    s = await releve(null, 7 * 86400000);   // tu la gardes 7 jours, puis tu la fermes : la poche tient TOUJOURS la même entrée BTC
    W.run("closePosition(S.openPositions.find(p => p.pair === 'BTC/USDT').id, false, { main: true })");
    s = await releve(); s = await releve(null, 61000); s = await releve(null, 61000);
    ok('A · ta position à la main fermée 7 jours plus tard : le Bot Tendance ne rachète pas l\'entrée qu\'il a déjà achetée (une entrée = un achat)', achats('BTC-USDC').length === 2 && ventes('BTC-USDC').length === nV + 2 && !s.pos['BTC-USDC']);
    const learn0 = W.vu.learn.length;
    tdP = { voulu: {}, poids: {}, joue: true };
    s = await releve(); s = await releve(null, 61000);
    ok('A · sortie de la tendance : ETH vendu par l\'exécuteur (« tendance : sortie »)', ventes('ETH-USDC').length === 1 && !s.pos['ETH-USDC'] && s.journal.some(j => /tendance : sortie/.test(j.quoi)));
    ok('B · la page la ferme { voix } au net réel, sans juge (rien d\'appris par les bots), et le dit', !S.openPositions.find(p => p.pair === 'ETH/USDT') && W.vu.learn.length === learn0 && jr(/Bot Tendance : sortie de la tendance/));
    // relève hors du plan
    tdP = { voulu: { 'ADA-USDC': NOW + 1000 }, poids: { 'ADA-USDC': 0.25 }, joue: true };
    s = await releve(null, 2000);
    ok('A · relève hors des 4 marchés du plan : illisible, rien acheté, dit', achats('ADA-USDC').length === 0 && s.err && /Bot Tendance illisible/.test(s.err.m));

    // issue inconnue
    const t2 = NOW + 1000; tdP = { voulu: { 'XRP-USDC': t2 }, poids: { 'XRP-USDC': 0.25 }, joue: true };
    F.panne = 'perdue'; s = await releve(null, 2000);
    ok('A · achat à la réponse perdue : pas de position tout de suite', !s.pos['XRP-USDC'] && achats('XRP-USDC').length === 1);
    s = await releve(); s = await releve();
    ok('A · issue tranchée par Bitvavo : retrouvée, jamais rachetée, gardée au Bot Tendance', achats('XRP-USDC').length === 1 && s.pos['XRP-USDC'] && s.pos['XRP-USDC'].tendance === true && /^tdXRP/.test(s.pos['XRP-USDC'].id));
    const tdGarde = tdP; tdP = null; s = await releve();
    ok('A · la page ne remet plus le Bot Tendance alors qu\'il tient XRP : dit (erreur, alerte), rien vendu en silence', s.err && /ne remet plus le Bot Tendance/.test(s.err.m) && s.pos['XRP-USDC'] && alertes.some(a => /Bot Tendance absent/.test(a)));
    tdP = tdGarde;
    // arrêt sous −49 %
    F.B.USDC = F.B.USDC * 0.2;   // un virement sortant fait plonger la valeur du compte (le juge de l'arrêt est la valeur, quelle qu'en soit la cause)
    const t3 = NOW + 1000; tdP = { voulu: { 'XRP-USDC': t2, 'SOL-USDC': t3 }, poids: { 'XRP-USDC': 0.25, 'SOL-USDC': 0.2 }, joue: true };
    s = await releve(null, 61000); s = await releve(null, 2000);
    ok('A · ARRÊT : compte sous 51 % de sa valeur à l\'armement → aucun achat, statut et alerte', achats('SOL-USDC').length === 0 && s.arret && s.arret.val < 0.51 * s.arret.ref && alertes.some(a => /ARRÊT du Bot Tendance/.test(a)));
    tdP = { voulu: { 'SOL-USDC': t3 }, poids: { 'SOL-USDC': 0.2 }, joue: true };
    s = await releve(); s = await releve(null, 61000);
    ok('A · ARRÊT : les sorties continuent (XRP vendu à la sortie de sa tendance)', ventes('XRP-USDC').length === 1 && !s.pos['XRP-USDC']);
    F.B.USDC += 100;
    s = await releve([await signe(tab, { action: 'armer', mode: 'tendance' }, { t: NOW })], 61000);
    ok('A · ré-armer lève l\'arrêt (nouvelle référence)', s.arme === true && !s.arret);
    tdP = { voulu: { 'SOL-USDC': NOW + 1000 }, poids: { 'SOL-USDC': 0.2 }, joue: true };
    s = await releve(null, 2000);
    ok('A · après ré-armement : la nouvelle entrée est achetée', achats('SOL-USDC').length === 1 && s.pos['SOL-USDC'] && s.pos['SOL-USDC'].tendance === true);
    // 6 jours : une nouvelle entrée moins de 6 jours après un achat ATTEND, puis est achetée (jamais abandonnée)
    const nS = achats('SOL-USDC').length;
    tdP = { voulu: {}, poids: {}, joue: true }; s = await releve(); s = await releve(null, 61000);
    const t4 = NOW + 1000; tdP = { voulu: { 'SOL-USDC': t4 }, poids: { 'SOL-USDC': 0.2 }, joue: true };
    s = await releve(null, 2000);
    ok('A · nouvelle entrée SOL moins de 6 jours après l\'achat précédent : en attente (dit), pas achetée', achats('SOL-USDC').length === nS && s.err && /en attente/.test(s.err.m));
    s = await releve(null, 6 * 86400000);
    ok('A · … puis achetée quand les 6 jours sont passés (jamais abandonnée)', achats('SOL-USDC').length === nS + 1 && s.pos['SOL-USDC'] && s.pos['SOL-USDC'].tendance === true);
    // poche remise à zéro (sauvegarde restaurée) : désarmé, rien vendu
    const vSOL = ventes('SOL-USDC').length;
    poche = 2; tdP = { voulu: {}, poids: {}, joue: true };
    s = await releve(); s = await releve(null, 61000);
    ok('A · poche remise à zéro : désarmé, la position SOL n\'est PAS vendue, dit', s.arme === false && ventes('SOL-USDC').length === vSOL && s.pos['SOL-USDC'] && s.journal.some(j => /poche a été remise à zéro/.test(j.quoi)));
    ok('A · les 0,01 BTC de Rams jamais touchés', F.B.BTC >= 0.01 - 1e-8);
  } finally { try { fs.rmSync(ETAT, { recursive: true, force: true }); } catch (e) {} Object.assign(PX, PX0); }
  return C;
}

// ── C · la poche js/15 dans une vm : univers, parts, qui la fait décider ──
function poche(S15, S, play, klines) {
  const ctx = { S, Math, Number, Object, Array, String, JSON, Date, isFinite, parseFloat, Promise, console: { log() {}, warn() {}, error() {} },
    setInterval: () => 0, setTimeout: () => 0, document: { getElementById: () => null, addEventListener() {} } };
  ctx.window = ctx; ctx._isModeRunning = m => !!play[m]; ctx.CG_FIAT = { EUR: true };   // 02 : les monnaies (la voix d'avant les écarte)
  ctx.fetch = url => { const r = klines(url); return Promise.resolve({ ok: r !== null, status: r === null ? 500 : 200, json: () => Promise.resolve(r) }); };
  vm.createContext(ctx); vm.runInContext(S15, ctx);
  return ctx;
}
async function partiePoche(S15, S18f, S19e) {
  const C = [], ok = (n, v) => C.push([n, !!v]);
  const FX = JSON.parse(rd('banc-fixtures/plan-poids.json'));
  // univers et marche du plan
  let S = { tendance: { v: 1, plan: 1, pos: {}, dec: {}, hist: [], tot: null }, paperRealActivePairs: { 'BTC/USDT': true, 'ADA/USDT': true, 'EUR/USDT': true } };
  let c = poche(S15, S, {}, () => []);
  ok('C · plan posé : univers = BTC, ETH, SOL, XRP (quelles que soient les paires de l\'EV)', JSON.stringify(c._tl.universe()) === JSON.stringify(['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT']) && JSON.stringify(c._tl.PLAN) === JSON.stringify(['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT']));
  S.tendance.plan = 0;
  ok('C · plan à 0 : la poche d\'avant (paires de l\'EV, fiat exclue)', JSON.stringify(c._tl.universe()) === JSON.stringify(['ADA/USDT', 'BTC/USDT']));
  // parts : la règle B du rejeu, sur les vraies ouvertures servies comme des bougies 1 j de Binance
  let toutes = true, ecart = 0;
  for (const L of FX.lundis) {
    const S2 = { tendance: { v: 1, plan: 1, pos: {}, dec: {}, hist: [], tot: null } };
    const c2 = poche(S15, S2, {}, url => {
      const u = new URL(url), sym = u.searchParams.get('symbol'), st = +u.searchParams.get('startTime');
      const pair = sym.replace('USDT', '/USDT'), o = L.opens[pair];
      if (u.searchParams.get('interval') !== '1d' || st !== L.w - 28 * 86400000) return [];
      const a = []; o.forEach((x, i) => { if (x !== null) a.push([st + i * 86400000, String(x), '0', '0', '0', '0']); });
      return a;
    });
    await c2._tl.sigmas(S2.tendance, L.w, 0);
    for (const p of Object.keys(L.q)) { const q = c2._tl.partDe(S2.tendance, p, L.w); ecart = Math.max(ecart, Math.abs(q - L.q[p])); if (!(Math.abs(q - L.q[p]) < 1e-9)) toutes = false; }
  }
  ok('C · parts de la poche = règle B du rejeu sur ' + FX.lundis.length + ' lundis réels (paire pas encore cotée : 1/4 ; écart max ' + ecart.toExponential(1) + ')', toutes);
  {   // la bougie du lundi pas encore chez Binance : erreur (nouvel essai), jamais 1/4 pour la semaine
    const L = FX.lundis[2], S2 = { tendance: { v: 1, plan: 1, pos: {}, dec: {}, hist: [], tot: null } };
    const c2 = poche(S15, S2, {}, url => { const u = new URL(url), pair = u.searchParams.get('symbol').replace('USDT', '/USDT'), st = +u.searchParams.get('startTime'); return L.opens[pair].slice(0, 28).map((x, i) => [st + i * 86400000, String(x), '0', '0', '0', '0']); });
    let err = null; try { await c2._tl.sigmas(S2.tendance, L.w, 0); } catch (e) { err = e; }
    ok('C · la bougie 1 j du lundi absente chez Binance : la semaine réessaie (aucune part posée), pas 1/4 en silence', !!err && /pas encore chez Binance/.test(err.message) && !S2.tendance.sig);
  }
  const S3 = { tendance: { v: 1, plan: 1, pos: {}, dec: {}, hist: [], tot: null } };
  const c3 = poche(S15, S3, {}, () => []);
  ok('C · parts pas encore mesurées pour la semaine : aucune (la semaine attend)', c3._tl.partDe(S3.tendance, 'BTC/USDT', FX.lundis[0].w) === null);
  // qui fait décider la poche
  const vide = () => ({ tendance: { v: 1, plan: 1, pos: {}, dec: {}, hist: [], tot: null } });
  let S4 = vide(), c4 = poche(S15, S4, { real: true }, () => []); c4._stateReady = true; await c4._tl.tick();
  ok('C · plan posé, RE en play, EV en pause : la poche décide (statut « running »)', c4._tlStatus.running === true);
  S4 = vide(); c4 = poche(S15, S4, {}, () => []); c4._stateReady = true; await c4._tl.tick();
  ok('C · plan posé, EV ET RE en pause : la poche décide quand même (ses sorties réduisent le risque ; l\'exécuteur n\'achète pas : joue faux)', c4._tlStatus.running === true);
  S4 = Object.assign(vide(), {}); S4.tendance.plan = 0; c4 = poche(S15, S4, { real: true }, () => []); c4._stateReady = true; await c4._tl.tick();
  ok('C · plan à 0 : RE seul en play ne la fait pas décider (comme avant)', c4._tlStatus.running === false);
  // résultat de la poche : net × part
  const S5 = vide(), c5 = poche(S15, S5, {}, () => []);
  S5.tendance.pos['BTC/USDT'] = { side: 'long', w: 1, pW: 2, pL: 1, x0: 100, t0: 1, n: 4, q: 0.4, cIn: 0 };
  vm.runInContext("_tl.state()", c5);
  // fermer à +10 % sans coût : tot.net = 0,10 × 0,4 (la part), pas 0,10 / 4
  const T5 = S5.tendance; T5.tot = { net: 0, netL: 0, n: 0, win: 0, liq: 0 };
  const sCl = S15.slice(S15.indexOf('  function closePos(t, pair, px, ts, why, liq) {'), S15.indexOf('  // liquidation d\'un SHORT'));
  const f = new Function('now', 'sideCost', 'HIST_MAX', 'journal', 'pc', 'fpx', 'DAY', sCl + '\nreturn closePos;')(() => 2, () => 0, 1000, () => {}, x => String(x), x => String(x), 86400000);
  f(T5, 'BTC/USDT', 110, 2, 'retournement', false);
  ok('C · résultat de la poche = net × part de l\'entrée (0,10 × 0,4)', pres(T5.tot.net, 0.04, 1e-12));
  // 18f : migration
  const S6 = { paperRealConfig: { h4: '20261216' }, paperRealTimeframe: '4h', paperRealActivePairs: { 'EUR/USDT': true, 'BTC/USDT': true }, realActivePairs: { 'EUR/USDT': true, 'ETH/USDT': true }, chainLog: [], tendance: { v: 1 } };
  const c6 = { S: S6, Math, Object, Array, String, Date, setInterval: () => 0, setPaperRealTimeframe: tf => { S6.paperRealTimeframe = tf; } };
  c6.window = c6; vm.createContext(c6); vm.runInContext(S18f, c6);
  const m1 = c6._plan.migrer(), m2 = c6._plan.migrer(), m3 = c6._plan.migrer();
  ok('C · 18f : EV au jour, EUR/USDT retirée de l\'EV et du RE (autres paires gardées), marque et avant gardés, journal', m1 === true && S6.paperRealTimeframe === '1j' && S6.paperRealActivePairs['EUR/USDT'] === false && S6.paperRealActivePairs['BTC/USDT'] === true && S6.realActivePairs['EUR/USDT'] === false && S6.realActivePairs['ETH/USDT'] === true && S6.paperRealConfig.plan === '20261217' && S6.paperRealConfig.planAvant.pas === '4h' && S6.chainLog.some(l => /Go plan/.test(l.desc)));
  ok('C · 18f : puis la poche devient le Bot Tendance (plan = 1), une fois', m2 === true && S6.tendance.plan === 1 && m3 === false);
  S6.paperRealTimeframe = '4h'; S6.tendance.plan = 0;
  ok('C · 18f : ton choix ensuite reste (pas reforcé, plan = 0 respecté)', c6._plan.migrer() === false && S6.paperRealTimeframe === '4h' && S6.tendance.plan === 0);
  const S6b = { paperRealConfig: { plan: '20261217' }, paperRealTimeframe: '1j', chainLog: [], tendance: { v: 1, plan: 0 } };
  const c6b = { S: S6b, Math, Object, Array, String, Date, setInterval: () => 0, setPaperRealTimeframe: tf => { S6b.paperRealTimeframe = tf; } };
  c6b.window = c6b; vm.createContext(c6b); vm.runInContext(S18f, c6b); c6b._plan.migrer();
  ok('C · 18f : une poche déjà réglée à plan = 0 n\'est jamais forcée', S6b.tendance.plan === 0 && S6b.paperRealConfig.planT === '20261217');
  const S7 = { paperRealConfig: {}, paperRealTimeframe: '4h', paperRealActivePairs: { 'EUR/USDT': true }, chainLog: [] };
  const c7 = { S: S7, Math, Object, Array, String, Date, setInterval: () => 0, setPaperRealTimeframe: tf => { S7.paperRealTimeframe = tf; } };
  c7.window = c7; c7._auraCerveau = { ecran: () => true }; vm.createContext(c7); vm.runInContext(S18f, c7);
  ok('C · 18f : sur un ÉCRAN, rien n\'est migré', c7._plan.migrer() === false && S7.paperRealTimeframe === '4h' && S7.paperRealActivePairs['EUR/USDT'] === true);
  // 19e : la relève
  const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3;
  const mk = (plan, joue) => {
    const S8 = { tendance: { v: 1, plan, depuis: 5, pos: { 'BTC/USDT': { side: 'long', t0: 1797800000000, q: 0.3 }, 'ADA/USDT': { side: 'long', t0: 1797800000000, q: 0.25 }, 'ETH/USDT': { side: 'short', t0: 1797800000000, q: 0.2 }, 'XRP/USDT': { side: 'long', t0: 1797800000000 } } }, botAutoMode: true };
    const ctx = { window: { __AURA_ROLE: 'serveur', _stateReady: true, _tl: { PLAN: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT'] } }, S: S8, crypto: crypto.webcrypto, TextEncoder, setInterval: () => 0, document: { getElementById: () => null, activeElement: null }, Object, JSON, String, Math, isFinite, parseFloat, Uint8Array, Promise };
    ctx._isModeRunning = m => m === 'real' ? joue : false;
    vm.createContext(ctx); vm.runInContext(s10.slice(a, b), ctx); vm.runInContext(S19e, ctx);
    return ctx.window._auraReel.pourLanceur();
  };
  const o1 = mk(1, true), o2 = mk(0, true), o3 = mk(1, false);
  ok('C · 19e : « tendance » = les LONG de la poche sur les marchés du plan qui portent une part (ADA hors plan, SHORT, sans part : non)', o1.tendance && JSON.stringify(o1.tendance.voulu) === JSON.stringify({ 'BTC-USDC': 1797800000000 }) && o1.tendance.poids['BTC-USDC'] === 0.3 && o1.tendance.joue === true);
  ok('C · 19e : sans le plan, rien de « tendance » ; RE en pause : joue faux', !o2.tendance && o3.tendance && o3.tendance.joue === false);
  return C;
}

(async () => {
  const s02 = rd('js/02-state-init.js'), s19g = rd('js/19g-re-bots.js'), sReel = rd('serveur/reel.js'), s15 = rd('js/15-voix-tendance.js'), s18f = rd('js/18f-plan.js'), s19e = rd('js/19e-reel.js');
  const SRC0 = { s02, s19g, reel: path.join(ROOT, 'serveur/reel.js') };
  const dire = C => C.forEach(([n, v]) => { if (v) { pass++; console.log('  ✅ ' + n); } else { fail++; console.log('  ❌ ' + n); } });
  console.log('── A / B · exécuteur réel + page réelle du RE, faux Bitvavo ──');
  try { dire(await scenario(SRC0)); } catch (e) { fail++; console.log('  ❌ scénario interrompu\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); }
  console.log('── C · poche js/15, migration js/18f, relève 19e ──');
  try { dire(await partiePoche(s15, s18f, s19e)); } catch (e) { fail++; console.log('  ❌ partie C interrompue\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); }
  const T = (n, fn) => { try { fn(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.message || e).split('\n')[0]); } };
  T('HTML : 18f chargé après 18e ; 15 avant 19e ; exécuteur : les 4 marchés du plan sont dans la liste et dans la table de coût de 10e6', () => {
    const h = rd('AURA8_v118.html'), M = require(SRC0.reel);
    assert.ok(h.indexOf('<script src="js/18f-plan.js') > h.indexOf('<script src="js/18e-ev-4h.js') && h.indexOf('<script src="js/15-voix-tendance.js') < h.indexOf('<script src="js/19e-reel.js'));
    assert.deepStrictEqual(Array.from(M.PLAN), ['BTC-USDC', 'ETH-USDC', 'SOL-USDC', 'XRP-USDC']);
    M.PLAN.forEach(m => assert.ok(m in M.MARCHES && new RegExp("\\['" + m + "'").test(rd('js/10e6-frais-slippage.js')), m));
    assert.strictEqual(M.ARRET_BAISSE, 0.49);
    assert.ok(!/withdraw/i.test(sReel));
  });
  T('02 : le crochet du RE (19g vendre) vient AVANT le filet de la voix — 19g doit donc filtrer lui-même (vendre)', () => {
    const f = fnSrc(s02, 'closePosition');
    assert.ok(f.indexOf("window._reBots.vendre(pos, botClose, arguments[2])) return;") < f.indexOf("const _vxPos = pos._voix === 'tendance';"));
    assert.ok(/if \(pos\._voix === 'tendance' && !\(x3\.voix === true \|\| x3\.urgence === true \|\| x3\.solvabilite === true \|\| x3\.main === true\)\) return true;/.test(s19g));
  });

  console.log('── D · témoins : chaque mutant retire une garde ──');
  const MUTANTS = [
    ['reel', 'la bascule ne désarme pas', "E.mode = 'tendance'; E.poche = null; E.arme = false;", "E.mode = 'tendance'; E.poche = null;"],
    ['reel', 'une relève « bots » rend le RE aux bots', "if (B && E.mode !== 'bots' && E.mode !== 'tendance') {", "if (B && E.mode !== 'bots') {"],
    ['reel', 'armer sans changer les euros en USDC', "if (dispo('EUR') >= 5) { await ordre(CONV, 'buy', dispo('EUR') * MARGE_FRAIS, 'armer : euros → USDC (Bot Tendance)'); await lireSoldes(true); }", ''],
    ['reel', 'entrée d\'avant l\'armement achetée', 'if (E.pos[m] || t0 < E.armeAt || E.td[m] === t0) continue;', 'if (E.pos[m] || E.td[m] === t0) continue;'],
    ['reel', 'entrée rachetée après ton geste', 'if (E.pos[m] || t0 < E.armeAt || E.td[m] === t0) continue;', 'if (E.pos[m] || t0 < E.armeAt) continue;'],
    ['reel', 'achète RE en pause', 'E.arme && vuAuto === true && TD.joue === true', 'E.arme && vuAuto === true'],
    ['reel', 'achète en MANU', 'E.arme && vuAuto === true && TD.joue === true', 'E.arme && TD.joue === true'],
    ['reel', 'part non bornée par les autres positions', 'const mise = Math.min(q * Kq, Math.max(0, 1 - pris) * Kq, dispo', 'const mise = Math.min(q * Kq, dispo'],
    ['reel', 'achats des bots acceptés en mode tendance', "if (E.mode === 'tendance') { refuser(d, 'le RE suit le Bot Tendance", "if (false) { refuser(d, 'le RE suit le Bot Tendance"],
    ['reel', 'relève hors du plan acceptée', 'if (PLAN.indexOf(m) < 0 || typeof t !== \'number\'', 'if (typeof t !== \'number\''],
    ['reel', 'sortie de tendance jamais vendue', "n++; try { await vendre(m, 'tendance : sortie'); }", "n++; try { }"],
    ['reel', 'issue inconnue : la position perd sa marque', "if (T.tendance) { E.pos[m].tendance = true; E.pos[m].w = num(T.w) || 0;", "if (false) { E.pos[m].tendance = true; E.pos[m].w = num(T.w) || 0;"],
    ['reel', 'pas d\'arrêt sous −49 %', 'if (E.arret) return;', ''],
    ['reel', 'l\'arrêt bloque aussi les sorties', "    let n = 0;\n    if (!E.td || typeof E.td !== 'object') E.td = {};", "    let n = 0;\n    if (E.arret) return;\n    if (!E.td || typeof E.td !== 'object') E.td = {};"],
    ['reel', 'ré-armer ne lève pas l\'arrêt', 'E.pocheDite = null; E.err = null; E.arret = null;', 'E.pocheDite = null; E.err = null;'],
    ['reel', 'téléphone : armer refusé (seule la tablette)', " && !(a.action === 'armer' && epingleeSure(E.cle.kid))) {", ") {"],
    ['reel', 'tablette d\'avant : armer accepté sans le mode', "if (!a || a.mode !== 'tendance') return erreur(", "if (false) return erreur("],
    ['reel', 'entrée abandonnée après 6 jours (au lieu d\'attendre)', "if (!T.ecart) { T.ecart = true;", "T.n = ESSAIS_MAX; if (!T.ecart) { T.ecart = true;"],
    ['reel', 'poche remise à zéro : la nouvelle poche vend en réel', "if (tend && E.cle && TD && !autreT) {", "if (tend && E.cle && TD) {"],
    ['15', 'bougie du lundi manquante : 1/4 pour la semaine', "if (a.length && Number(a[0][0]) === w - LOOK && Number(a[a.length - 1][0]) < w) throw new Error(", "if (false) throw new Error("],
    ['reel', 'page muette sur le Bot Tendance : rien dit', "if (tend && e && e.pret === true && !e.tendance && E.cle && Object.keys(E.pos)", "if (false && e && e.pret === true && !e.tendance && E.cle && Object.keys(E.pos)"],
    ['19g', 'une protection vend la position du Bot Tendance', "if (pos._voix === 'tendance' && !(x3.voix === true || x3.urgence === true || x3.solvabilite === true || x3.main === true)) return true;", ''],
    ['19g', 'position du Bot Tendance née comme une position des bots', "if (tend) { p.auto = false; p._voix = 'tendance'; p._votes = {}; }", '', "return { id: String(b.id), pair: pair, side: 'long', auto: false, tp: null, sl: null, conviction: 0, _openAgents: [], _votes: {}, _voix: 'tendance',", "return { id: String(b.id), pair: pair, side: 'long', auto: true, tp: null, sl: null, conviction: 0, _openAgents: [], _votes: { x: 1 }, _voixX: 'tendance',"],
    ['19g', 'les bots ouvrent encore en réel en mode tendance', "if (s && s.mode === 'tendance') { dire('tendance'", "if (false) { dire('tendance'"],
    ['19g', 'le RE n\'est plus rapproché en mode tendance', "return !!(s && (s.mode === 'bots' || s.mode === 'tendance') && s.lie === true", "return !!(s && s.mode === 'bots' && s.lie === true"],
    ['15', 'parts non normalisées (n / 4 oublié)', 'return (nOk / NP) * (1 / me) / inv;', 'return (1 / me) / inv;'],
    ['15', 'le Bot Tendance ne décide plus modes en pause', "st.running = evRunning() || planOn(t);", 'st.running = evRunning() || (planOn(t) && reRunning());'],
    ['15', 'résultat de la poche à 1 / n malgré la part', 't.tot.net += net * q;', 't.tot.net += net / n;'],
    ['18f', 'EUR/USDT gardée en EV', 'if (S.paperRealActivePairs && typeof S.paperRealActivePairs === \'object\' && ev) S.paperRealActivePairs[RETIREE] = false;', ''],
    ['18f', 'plan = 0 reforcé', 'if (S.tendance.plan !== 0 && S.tendance.plan !== 1) S.tendance.plan = 1;', 'S.tendance.plan = 1;'],
    ['19e', 'RE en pause : la poche commande quand même les achats', "o.joue = S.botAutoMode !== false && (typeof _isModeRunning !== 'function' || !!_isModeRunning('real'));", 'o.joue = true;'],
  ];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'plan-mut-'));
  for (let i = 0; i < MUTANTS.length; i++) {
    const [ou, nom] = MUTANTS[i], base = { reel: sReel, '19g': s19g, '15': s15, '18f': s18f, '19e': s19e }[ou];
    let src = base, pose = true;
    for (let k = 2; k < MUTANTS[i].length; k += 2) { if (src.split(MUTANTS[i][k]).length !== 2) pose = false; src = src.replace(MUTANTS[i][k], MUTANTS[i][k + 1]); }
    if (!pose) { fail++; console.log('  ❌ témoin NON POSÉ (texte de la garde introuvable ou en double) : ' + nom); continue; }
    let tue = false, quoi = '';
    try {
      let C;
      if (ou === 'reel' || ou === '19g') { const SRC = Object.assign({}, SRC0); if (ou === 'reel') { const f = path.join(tmp, 'reel-m' + i + '.js'); fs.writeFileSync(f, src); SRC.reel = f; } else SRC.s19g = src; C = await scenario(SRC); }
      else C = await partiePoche(ou === '15' ? src : s15, ou === '18f' ? src : s18f, ou === '19e' ? src : s19e);
      const r = C.filter(x => !x[1]); tue = r.length > 0; quoi = r.length ? r[0][0] : '';
    } catch (e) { tue = true; quoi = 'scénario interrompu : ' + String(e && e.message).slice(0, 80); }
    if (tue) { pass++; console.log('  ✅ témoin tué : ' + nom + ' — ' + quoi.slice(0, 90)); } else { fail++; console.log('  ❌ témoin VIVANT : ' + nom + ' (le scénario ne voit pas cette garde)'); }
  }
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  console.log((fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
