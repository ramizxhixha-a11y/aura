// banc-man-telephone.js — [GO MAN TÉLÉPHONE · 14/12/2026] VERSION 20261214c · TON TÉLÉPHONE ACHÈTE À LA MAIN COMME TA TABLETTE
// Rams (14/12 02:39) : « Mais j'aimerais faire la même chose avec mon GSM comme la tablette » (ETAT n° 139 : « le téléphone ferme mais n'achète pas à la main »).
// Ce banc fait tourner le VRAI exécuteur (serveur/reel.js) contre le FAUX Bitvavo de banc-reel.js, la VRAIE relecture des arguments de 19b, et le VRAI
// écran 19e (barre « Argent réel · Bitvavo » peinte dans un petit DOM, fiche MAN) :
//   A · l'exécuteur : le téléphone n'achète pas tant que la tablette qui a lié la clé ne l'a pas autorisé ; autorisé : UN vrai achat « main », avec
//       TOUTES les gardes d'avant ; seule la tablette liée autorise / retire ; un appareil non épinglé n'est jamais autorisé ; autorisation perdue quand
//       le téléphone ou la tablette sortent de cerveau.json (ou qu'il est illisible), quand une AUTRE tablette relie la clé, quand la clé est oubliée ;
//       armer, essai, tout vendre restent à la tablette ; le statut dit qui a lié la clé et qui achète.
//   B · 19b : « autoriser » relu (code 16 hex, oui / non booléen), rien d'autre ne passe.
//   E · l'écran : la tablette liée voit tes appareils et « 📱 Autoriser » / « Retirer » → un ordre signé ; le téléphone lit s'il est autorisé ; sa fiche MAN
//       non autorisée ne part pas (et c'est dit), autorisée elle part.
//   D · TÉMOINS : chaque mutant retire UNE garde — le scénario doit tous les tuer.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const subtle = crypto.webcrypto.subtle;
let pass = 0, fail = 0;
const b64u = b => Buffer.from(b).toString('base64url'), utf8 = s => new TextEncoder().encode(s);
const kidOf = j => crypto.createHash('sha256').update('{"crv":"P-256","kty":"EC","x":"' + j.x + '","y":"' + j.y + '"}').digest('hex').slice(0, 16);
const sBR = rd('banc-reel.js'), iA = sBR.indexOf('// ── le faux Bitvavo ──'), iB = sBR.indexOf('// ── le scénario');
assert.ok(iA > 0 && iB > iA, 'banc-reel.js : repères du faux Bitvavo introuvables');
const { PX, fauxBitvavo, tablette, signe, page19e, clesServeur } = new Function('crypto', 'subtle', 'b64u', 'utf8', 'kidOf', 'rd', 'vm', 'TextEncoder',
  sBR.slice(iA, iB) + '\nreturn { PX, fauxBitvavo, tablette, signe, page19e, clesServeur };')(crypto, subtle, b64u, utf8, kidOf, rd, vm, TextEncoder);
const COUT = (() => { const s10 = rd('js/10e6-frais-slippage.js'), a = s10.indexOf('const COUT_RE_BITVAVO'), b = s10.indexOf('});', a) + 3; return s10.slice(a, b); })();
const dort = ms => new Promise(r => setTimeout(r, ms));

// ── un petit DOM : assez pour que 19e peigne la barre « Argent réel · Bitvavo » et qu'on clique ses boutons ──
function dom() {
  const mk = tag => {
    const e = { tag, children: [], style: {}, attrs: {}, onclick: null, _t: '' };
    e.classList = { s: new Set(), add(c) { this.s.add(c); }, remove(c) { this.s.delete(c); }, contains(c) { return this.s.has(c); } };
    e.appendChild = c => { e.children.push(c); return c; };
    e.setAttribute = (k, v) => { e.attrs[k] = String(v); };
    Object.defineProperty(e, 'textContent', { get: () => e._t, set: v => { e._t = String(v); if (v === '') e.children = []; } });
    return e;
  };
  const ids = { reelBar: mk('div'), reelGrid: mk('div'), reelBarCounter: mk('span'), reelBarPos: mk('span') };
  const doc = { getElementById: id => ids[id] || null, createElement: mk, activeElement: null };
  const tout = (e, out) => { out = out || []; out.push(e); e.children.forEach(c => tout(c, out)); return out; };
  return { doc, ids, textes: () => tout(ids.reelGrid).map(e => e._t).filter(Boolean), boutons: () => tout(ids.reelGrid).filter(e => e.tag === 'button') };
}
// ── un écran (tablette ou téléphone) : le vrai 19e, rôle « ecran », avec de faux ordres (19b) qui notent ce qui part et disent le code de l'appareil ──
function ecran(SRC, S, moi, cles) {
  const envois = [], toasts = [], D = dom();
  const win = { __AURA_ROLE: 'ecran', _stateReady: true, _reBots: { reel: () => true },
    _auraOrdres: { ecran: () => true, envoyer: (cmd, a, quoi, detail) => { envois.push({ cmd, a, quoi, detail }); return true; }, monId: () => Promise.resolve(moi) } };
  const ctx = { window: win, S, crypto: crypto.webcrypto, TextEncoder, btoa: s => Buffer.from(s, 'binary').toString('base64'), setInterval: () => 0, document: D.doc,
    showToast: m => toasts.push(String(m)), _isModeRunning: () => true,
    fetch: u => /serveur\/cerveau\.json/.test(String(u)) ? Promise.resolve({ ok: true, json: () => Promise.resolve({ cles: cles.map(c => ({ id: c.id, nom: c.nom, jwk: c.jwk })) }) }) : Promise.reject(new Error('hors banc')) };
  vm.createContext(ctx); vm.runInContext(COUT, ctx); vm.runInContext(SRC.s19e, ctx);
  return { R: win._auraReel, envois, toasts, D };
}
// ── 19b : la relecture des arguments d'un ordre (fonction args, telle quelle) ──
function fnSrc(src, nom) {
  const i = src.indexOf('function ' + nom + '('); if (i < 0) throw new Error('fonction ' + nom + ' introuvable');
  let d = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (d === 0) return src.slice(i, k + 1); } }
  throw new Error('fin de ' + nom + ' introuvable');
}
function args19b(s19b) {
  const src = fnSrc(s19b.replace(/^ {2}/gm, ''), 'args');
  return new Function('var MODES = ["sim", "paperReal", "real"], RE_B64U = /^[A-Za-z0-9_-]{43}$/, num = function (x) { var v = typeof x === "number" ? x : parseFloat(x); return isFinite(v) ? v : NaN; };\n' + src + '\nreturn args;')();
}

// ── le scénario (rejoué sur chaque mutant) → [[nom, vrai/faux], …] ──
async function scenario(SRC) {
  delete require.cache[require.resolve(SRC.reel)];
  const M = require(SRC.reel), C = [], ok = (n, v) => C.push([n, !!v]);
  const ETAT = fs.mkdtempSync(path.join(os.tmpdir(), 'man-tel-')), CLE = 'a1b2c3' + 'd'.repeat(58), SECRET = 'e'.repeat(128);
  const srv = await clesServeur(), tab = await tablette(), tel = await tablette(), tel2 = await tablette(), intrus = await tablette();
  tab.nom = 'tablette de Rams'; tel.nom = 'téléphone de Rams (app installée)'; tel2.nom = 'téléphone de Rams';
  const F = fauxBitvavo(CLE, SECRET, { EUR: 110, USDC: 200, BTC: 0.01 });
  let NOW = Date.UTC(2026, 11, 14, 2, 0, 0), CLES = [tab, tel, tel2], lisible = true;
  try {
    const R = M.creerReel({ ETAT, CODE: ROOT, now: () => NOW, journal: () => {}, signaler: () => {}, http: F.http, clePrivee: () => srv.priv,
      cles: () => { if (!lisible) throw new Error('cerveau.json illisible'); return CLES.map(c => ({ id: c.id, jwk: c.jwk })); } });
    const P19 = page19e('ecran', {});
    // une relève, comme serveur/aura-serveur.js : les ordres signés remis, les décisions des bots (aucune), MANU, désarmé
    const tic = async (ordres, dt) => { NOW += dt || 5000; return R.tic({ pret: true, auto: false, bots: { ouvrir: [], fermer: [] }, ordres: ordres || [] }); };
    const ordre = async (qui, a) => { const x = await signe(qui, a, { t: NOW }); const s = await tic([x]); return { id: x.id, s }; };
    const achats = m => F.ordres.filter(o => o.market === m && o.side === 'buy').length;
    const fiche = (m, mise) => ({ action: 'acheter', m, mise, tpPct: 4, slPct: 2, perteMaxPct: 3, dureeMin: 120 });

    await ordre(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)));
    let s = await tic([], 61000);
    ok('mise en route : clé liée par la TABLETTE, exécuteur en mode bots ; le statut dit qui a lié la clé, personne d\'autre n\'achète', s.lie === true && s.mode === 'bots' && s.lieePar === tab.id && Array.isArray(s.mains) && s.mains.length === 0);

    // ── avant l'autorisation : le téléphone n'achète pas ──
    let n0 = F.ordres.length, x = await ordre(tel, fiche('BTC-USDC', 20)); s = x.s;
    ok('A · téléphone PAS autorisé : son achat est refusé (rendu à la page), AUCUN ordre Bitvavo', F.ordres.length === n0 && s.refus[x.id] && s.refus[x.id].main === true && /seule la tablette qui a lié la clé .* ou un appareil qu'elle a autorisé/.test(s.refus[x.id].pourquoi));
    x = await ordre(tel, { action: 'autoriser', k: tel.id, oui: true }); s = x.s;
    ok('A · le téléphone ne s\'autorise pas lui-même (seule la tablette liée)', s.mains.length === 0 && /autoriser refusé : seule la tablette qui a lié la clé/.test(s.err.m));
    x = await ordre(tab, { action: 'autoriser', k: tab.id, oui: true }); s = x.s;
    ok('A · la tablette qui a lié la clé n\'a pas à s\'autoriser', s.mains.length === 0 && /elle achète déjà/.test(s.err.m));
    x = await ordre(tab, { action: 'autoriser', k: intrus.id, oui: true }); s = x.s;
    ok('A · un appareil qui n\'est PAS épinglé (pas un de tes appareils) : jamais autorisé', s.mains.length === 0 && /pas un de tes appareils épinglés/.test(s.err.m));
    x = await ordre(tab, { action: 'autoriser', k: tel.id, oui: 'oui' }); s = x.s;
    ok('A · autorisation hors forme (oui en texte) : refusée', s.mains.length === 0 && /appareil \(code\) et oui \/ non attendus/.test(s.err.m));

    // ── la tablette autorise le téléphone : il achète pour de vrai, avec toutes les gardes ──
    x = await ordre(tab, { action: 'autoriser', k: tel.id, oui: true }); s = x.s;
    ok('A · la tablette liée autorise le téléphone : le statut le dit', s.mains.length === 1 && s.mains[0] === tel.id && s.journal.some(j => /appareil .* autorisé à acheter à la main/.test(j.quoi)));
    n0 = F.ordres.length; const a1 = await ordre(tel, fiche('BTC-USDC', 20)); s = a1.s;
    const o1 = F.ordres[F.ordres.length - 1];
    ok('A · téléphone autorisé : UN vrai achat BTC-USDC de 20, désarmé et en MANU (sa signature est le geste)', F.ordres.length === n0 + 1 && achats('BTC-USDC') === 1 && o1.side === 'buy' && Number(o1.amountQuote) === 20 && s.arme === false);
    ok('A · la position porte « main » et l\'id de l\'ordre du téléphone ; comptée dans les achats à la main', s.pos['BTC-USDC'] && s.pos['BTC-USDC'].main === true && s.pos['BTC-USDC'].id === a1.id && s.jour.mains === 1 && s.jour.achats === 0);
    n0 = F.ordres.length; x = await ordre(tel, fiche('BTC-USDC', 20)); s = x.s;
    ok('A · mêmes gardes qu\'à la tablette : marché déjà tenu → refusé, aucun ordre', F.ordres.length === n0 && /déjà tenue/.test(s.refus[x.id].pourquoi));
    x = await ordre(tel, fiche('ETH-USDC', 5)); s = x.s;
    ok('A · mêmes gardes : mise sous le minimum (8) → refusée, aucun ordre', F.ordres.length === n0 && /sous le minimum/.test(s.refus[x.id].pourquoi));
    x = await ordre(tel, fiche('ETH-USDC', 5000)); s = x.s;
    ok('A · mêmes gardes : mise au-delà du solde libre → refusée et dite, aucun ordre', F.ordres.length === n0 && /pas assez de USDC libre/.test(s.refus[x.id].pourquoi));
    { const v = await signe(tel, fiche('ETH-USDC', 20), { t: NOW - 130000 }); s = await tic([v]);
      ok('A · mêmes gardes : ordre du téléphone signé il y a plus de 2 min → refusé', F.ordres.length === n0 && /plus de 2 min/.test(s.refus[v.id].pourquoi)); }
    x = await ordre(tel2, fiche('ETH-USDC', 20)); s = x.s;
    ok('A · l\'AUTRE téléphone (pas autorisé) n\'achète toujours pas', F.ordres.length === n0 && /seule la tablette/.test(s.refus[x.id].pourquoi));
    for (const act of ['essai', 'vendre_tout', 'oublier']) { s = (await ordre(tel, { action: act })).s; }
    ok('A · autorisé : essai, tout vendre, oublier restent refusés au téléphone', F.ordres.length === n0 && s.lie === true && s.pos['BTC-USDC'] && /seule la tablette/.test(s.err.m));
    { const aTel2 = (await ordre(tel2, { action: 'armer' })).s; ok('A · [GO ARMER PARTOUT] un téléphone NON autorisé ne peut pas armer', aTel2.arme === false && /seule la tablette/.test(aTel2.err.m)); }
    s = (await ordre(tel, { action: 'armer' })).s;
    ok('A · [GO ARMER PARTOUT 17/12, Rams « je veux pouvoir armer depuis tout appareil que je veux »] le téléphone AUTORISÉ arme', s.arme === true && s.journal.some(j => j.quoi === 'armé'));
    s = (await ordre(tel, { action: 'desarmer' })).s;
    ok('A · désarmer marche toujours de tous tes appareils (rien changé)', s.journal.some(j => j.quoi === 'désarmé'));

    // ── autorisation perdue : téléphone ou tablette sortis de cerveau.json, cerveau.json illisible ──
    CLES = [tab, tel2]; n0 = F.ordres.length; x = await ordre(tab, fiche('ETH-USDC', 20)); s = await tic();   // (la tablette achète encore : sa clé est épinglée)
    const v2 = await signe(tel, fiche('SOL-USDC', 20), { t: NOW }); s = await tic([v2]);
    ok('A · téléphone retiré de cerveau.json : l\'autorisation ne vaut plus (signature refusée), et le statut ne le liste plus', achats('SOL-USDC') === 0 && s.mains.length === 0 && /non épinglée/.test(s.err.m));
    CLES = [tel, tel2]; x = await ordre(tel, fiche('SOL-USDC', 20)); s = x.s;
    ok('A · tablette liée retirée de cerveau.json (clé orpheline) : le téléphone autorisé n\'achète plus', achats('SOL-USDC') === 0 && s.refus[x.id] && /seule la tablette/.test(s.refus[x.id].pourquoi));
    CLES = [tab, tel, tel2]; const v3 = await signe(tel, fiche('SOL-USDC', 20), { t: NOW }); lisible = false; s = await tic([v3]); lisible = true;
    ok('A · cerveau.json illisible : aucun achat, et le statut ne dit personne autorisé (jamais « oui » par défaut)', achats('SOL-USDC') === 0 && s.mains.length === 0);
    s = await tic();
    ok('A · cerveau.json relu : le téléphone est de nouveau listé (l\'autorisation, elle, n\'a pas bougé)', s.mains.length === 1 && s.mains[0] === tel.id);

    // ── la tablette retire ; puis ré-autorise ; une AUTRE tablette relie la clé ; clé oubliée ──
    s = (await ordre(tab, { action: 'autoriser', k: tel.id, oui: false })).s;
    x = await ordre(tel, fiche('SOL-USDC', 20)); s = x.s;
    ok('A · la tablette RETIRE l\'autorisation : le téléphone n\'achète plus', s.mains.length === 0 && achats('SOL-USDC') === 0 && /seule la tablette/.test(s.refus[x.id].pourquoi));
    s = (await ordre(tab, { action: 'vendre_tout' })).s;
    ok('tout vendu par la tablette (pour pouvoir relier la clé)', Object.keys(s.pos).length === 0);
    s = (await ordre(tab, { action: 'autoriser', k: tel.id, oui: true })).s;
    const avant = s.mains.length;
    s = (await ordre(tel2, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tel2.id)))).s;
    x = await ordre(tel, fiche('SOL-USDC', 20)); s = x.s;
    ok('A · une AUTRE tablette relie la clé : les autorisations de l\'ancienne ne la suivent pas (le téléphone n\'achète plus)', avant === 1 && s.lieePar === tel2.id && s.mains.length === 0 && achats('SOL-USDC') === 0);
    s = (await ordre(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)))).s;
    s = (await ordre(tab, { action: 'autoriser', k: tel.id, oui: true })).s;
    const avant2 = s.mains.length;
    s = (await ordre(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)))).s;
    ok('A · la MÊME tablette relie la clé : ses autorisations restent', avant2 === 1 && s.mains.length === 1 && s.lieePar === tab.id);
    s = (await ordre(tab, { action: 'oublier' })).s;
    ok('A · clé oubliée : plus aucune autorisation, plus personne n\'achète', s.lie === false && s.mains.length === 0 && s.lieePar === null);
    s = (await ordre(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)))).s;
    x = await ordre(tel, fiche('SOL-USDC', 20)); s = x.s;
    ok('A · clé reliée après « oublier », même par la même tablette : aucune autorisation d\'avant ne revient', s.lie === true && s.mains.length === 0 && achats('SOL-USDC') === 0);

    // ── B · 19b relit « autoriser » ──
    const A = args19b(SRC.s19b), aOK = A('reel', { action: 'autoriser', k: tel.id, oui: true, autre: 1 });
    ok('B · 19b relit « autoriser » : code et oui / non, rien d\'autre ne passe', JSON.stringify(aOK) === JSON.stringify({ action: 'autoriser', k: tel.id, oui: true }));
    ok('B · 19b refuse : code hors forme, majuscules, oui en texte, oui absent', ['zz', tel.id.toUpperCase()].every(k => typeof A('reel', { action: 'autoriser', k, oui: true }) === 'string')
      && typeof A('reel', { action: 'autoriser', k: tel.id, oui: 'oui' }) === 'string' && typeof A('reel', { action: 'autoriser', k: tel.id }) === 'string');

    // ── E · les écrans : la tablette autorise d'un geste, le téléphone lit et achète ──
    const stT = { lie: true, mode: 'bots', miseMin: 8, pos: {}, refus: {}, lieePar: tab.id, mains: [] };
    const ST = { tradingMode: 'real', reelBitvavo: stT }, ET = ecran(SRC, ST, tab.id, [tab, tel, tel2]);
    await dort(5); ET.R.toggle(); await dort(5); ET.R.peindre();
    const bT = ET.D.boutons().filter(b => /Autoriser|Retirer/.test(b._t));
    ok('E · la tablette liée voit tes 2 téléphones (pas elle-même), chacun avec « 📱 Autoriser »', bT.length === 2 && bT.every(b => b._t === '📱 Autoriser') && ET.D.textes().some(t => /téléphone de Rams \(app installée\) \(/.test(t)) && ET.D.textes().some(t => /Cette tablette \(elle a lié la clé\)/.test(t)));
    const bTel = ET.D.boutons().filter(b => b._t === '📱 Autoriser')[0];
    bTel.onclick();
    const eA = ET.envois[ET.envois.length - 1];
    ok('E · « 📱 Autoriser » → UN ordre signé « reel / autoriser » pour CE téléphone ; la boîte dit ce qu\'il pourra faire', ET.envois.length === 1 && eA.cmd === 'reel' && JSON.stringify(eA.a) === JSON.stringify({ action: 'autoriser', k: tel.id, oui: true }) && /ACHETER à la main avec ton vrai argent Bitvavo/.test(eA.detail) && /restent à cette tablette/.test(eA.detail));
    // l'ordre que l'écran a préparé, signé par la tablette, va jusqu'à l'exécuteur
    s = (await ordre(tab, Object.assign({ action: 'cle' }, await P19.chiffrer(srv.pub, CLE, SECRET, tab.id)))).s;
    s = (await ordre(tab, A('reel', eA.a))).s;
    ok('E → A · l\'ordre de l\'écran, relu par 19b et signé par la tablette : le téléphone est autorisé chez l\'exécuteur', s.mains.length === 1 && s.mains[0] === tel.id);
    ST.reelBitvavo = Object.assign({}, stT, { mains: [tel.id] }); ET.R.peindre();
    ok('E · la tablette voit le téléphone « achète à la main » et peut « Retirer »', ET.D.boutons().some(b => b._t === 'Retirer') && ET.D.textes().some(t => /✅ téléphone de Rams \(app installée\).*achète à la main/.test(t)));
    ET.D.boutons().filter(b => b._t === 'Retirer')[0].onclick();
    ok('E · « Retirer » → ordre « autoriser » oui:false pour ce téléphone', JSON.stringify(ET.envois[ET.envois.length - 1].a) === JSON.stringify({ action: 'autoriser', k: tel.id, oui: false }));
    // le téléphone : pas autorisé → sa fiche MAN ne part pas ; autorisé → elle part
    const SP = { tradingMode: 'real', reelBitvavo: Object.assign({}, stT) }, EP = ecran(SRC, SP, tel.id, [tab, tel, tel2]);
    await dort(5); EP.R.toggle(); await dort(5); EP.R.peindre();
    ok('E · le téléphone non autorisé le lit dans la barre (et n\'a aucun bouton Autoriser)', EP.D.textes().some(t => /⛔ Cet appareil n'achète pas à la main/.test(t)) && !EP.D.boutons().some(b => /Autoriser|Retirer/.test(b._t)));
    const r1 = EP.R.acheter({ paire: 'BTC/USDT', sens: 'long', mise: 20, tpPct: 4, slPct: 2 });
    ok('E · fiche MAN du téléphone NON autorisé : rien ne part, et c\'est dit (comment l\'autoriser)', r1 === true && EP.envois.length === 0 && /n'est pas autorisé à acheter avec ton vrai argent.*📱 Autoriser/.test(EP.toasts[EP.toasts.length - 1] || ''));
    SP.reelBitvavo = Object.assign({}, stT, { mains: [tel.id] }); EP.R.peindre();
    const r2 = EP.R.acheter({ paire: 'BTC/USDT', sens: 'long', mise: 20, tpPct: 4, slPct: 2 });
    ok('E · téléphone autorisé : la barre le dit, sa fiche MAN part (ordre signé « reel / acheter »)', EP.D.textes().some(t => /✅ Cet appareil achète à la main/.test(t)) && r2 === true && EP.envois.length === 1 && EP.envois[0].a.action === 'acheter' && EP.envois[0].a.m === 'BTC-USDC');
    const ETab = ecran(SRC, { tradingMode: 'real', reelBitvavo: Object.assign({}, stT) }, tab.id, [tab, tel, tel2]); await dort(5);
    ok('E · la tablette liée achète comme avant (rien changé pour elle)', ETab.R.acheter({ paire: 'ETH/USDT', sens: 'long', mise: 20 }) === true && ETab.envois.length === 1);
    const EV = ecran(SRC, { tradingMode: 'real', reelBitvavo: { lie: true, mode: 'bots', miseMin: 8, pos: {}, refus: {} } }, tel.id, [tab, tel]); await dort(5);
    ok('E · serveur d\'avant (statut sans « lieePar ») : l\'écran ne bloque rien, le lanceur décide', EV.R.acheter({ paire: 'ETH/USDT', sens: 'long', mise: 20 }) === true && EV.envois.length === 1);
  } catch (e) { C.push(['scénario interrompu : ' + String(e && e.message).slice(0, 160), false]);
  } finally { try { fs.rmSync(ETAT, { recursive: true, force: true }); } catch (e) {} }
  return C;
}

(async () => {
  const s19e = rd('js/19e-reel.js'), s19b = rd('js/19b-ordres.js'), sReel = rd('serveur/reel.js');
  const SRC0 = { s19e, s19b, reel: path.join(ROOT, 'serveur/reel.js') };
  console.log('── A / B / E · exécuteur réel + 19b + écrans réels, faux Bitvavo ──');
  let C0;
  try { C0 = await scenario(SRC0); } catch (e) { console.log('  ❌ scénario interrompu\n     ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n     ')); process.exit(1); }
  C0.forEach(([n, v]) => { if (v) { pass++; console.log('  ✅ ' + n); } else { fail++; console.log('  ❌ ' + n); } });

  console.log('── C · le code ──');
  const T = (n, fn) => { try { fn(); pass++; console.log('  ✅ ' + n); } catch (e) { fail++; console.log('  ❌ ' + n + '\n     ' + String(e && e.message || e).split('\n')[0]); } };
  T('exécuteur : « autoriser » dans la liste fermée des actions signées ; aucun appel de retrait ; version 20261214c', () => {
    delete require.cache[require.resolve(SRC0.reel)];
    const M = require(SRC0.reel); assert.ok(M.ACTIONS.indexOf('autoriser') >= 0 && M.ACTIONS.length === 9); assert.ok(/^\d{8}[a-z]$/.test(M.V) && M.V >= '20261214c', 'version ' + M.V + ' (20261214c ou plus récente : go séances lecture, 20261216b)');
    assert.ok(!/withdraw/i.test(sReel) && !/withdraw/i.test(s19e));
  });
  T('19e : la barre « Argent réel · Bitvavo » porte les appareils (endroit des gestes Bitvavo) ; rien ajouté ailleurs dans la page', () => {
    assert.ok(/peindreAppareils\(g, s\);\n  \}/.test(s19e));
    assert.ok(!/autoriser/.test(rd('AURA8_v118.html')), 'aucun ajout dans le HTML');
  });

  console.log('── D · témoins : chaque mutant retire une garde ──');
  const MUTANTS = [
    ['reel', 'tout appareil épinglé achète sans autorisation', "if (qui !== E.cle.kid && !mainAutorisee(qui)) return non(", "if (false) return non("],
    ['reel', 'autorisation ignorée : le téléphone autorisé n\'achète jamais', "E.mains.indexOf(qui) >= 0 && epingleeSure", "E.mains.indexOf(qui) >= 99 && epingleeSure"],
    ['reel', 'tablette liée sortie de cerveau.json : son autorisation encore valable', "E.mains.indexOf(qui) >= 0 && epingleeSure(E.cle.kid); }", "E.mains.indexOf(qui) >= 0; }"],
    ['reel', 'cerveau.json illisible = autorisé', "function epingleeSure(id) { try { return (dep.cles() || []).some(c => c && c.id === id); } catch (e) { return false; } }", "function epingleeSure(id) { try { return (dep.cles() || []).some(c => c && c.id === id); } catch (e) { return true; } }"],
    ['reel', 'appareil non épinglé autorisé', "if (a.oui) { if (!epingleeSure(k)) return erreur(", "if (a.oui) { if (false) return erreur("],
    ['reel', 'autorisation hors forme acceptée', "if (!RE_KID.test(k) || typeof a.oui !== 'boolean') return erreur(", "if (!RE_KID.test(k)) return erreur("],
    ['reel', 'tout appareil autorise (pas seulement la tablette liée)', "if (a.action !== 'cle' && a.action !== 'desarmer') return erreur(", "if (a.action !== 'cle' && a.action !== 'desarmer' && a.action !== 'autoriser') return erreur("],
    ['reel', 'retirer sans effet', "if (a.oui) { if (!epingleeSure(k))", "if (true) { if (!epingleeSure(k))"],
    ['reel', 'autre tablette relie la clé : autorisations gardées', "if (!ancien || ancien.kid !== qui) E.mains = [];", ""],
    ['reel', 'statut sans qui a lié la clé', "lieePar: E.cle && E.cle.kid ? E.cle.kid : null,", "lieePar: null,"],
    ['reel', 'statut sans les appareils autorisés', "mains: E.cle && Array.isArray(E.mains) ? E.mains.filter(epingleeSure) : [] };", "mains: [] };"],
    ['19b', '« autoriser » : oui en texte accepté', "|| typeof a.oui !== 'boolean') return 'reel autoriser", ") return 'reel autoriser"],
    ['19b', '« autoriser » : code hors forme accepté', "if (!/^[0-9a-f]{16}$/.test(String(a.k)) || typeof a.oui", "if (typeof a.oui"],
    ['19e', 'fiche MAN d\'un appareil non autorisé envoyée quand même', "if (moi && typeof s.lieePar === 'string' && moi !== s.lieePar", "if (false && moi"],
    ['19e', 'fiche MAN bloquée même autorisée', "&& !(Array.isArray(s.mains) && s.mains.indexOf(moi) >= 0)) { toast('📱 RE", ") { toast('📱 RE"],
    ['19e', 'tablette liée : aucun bouton Autoriser', "bouton(r, oui ? 'Retirer' : '📱 Autoriser', 'autoriser',", "if (0) bouton(r, oui ? 'Retirer' : '📱 Autoriser', 'autoriser',"],
    ['19e', 'Autoriser envoie un mauvais sens', "function () { autoriser(a.id, !oui, a.nom); }", "function () { autoriser(a.id, oui, a.nom); }"],
  ];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'man-tel-mut-'));
  for (let i = 0; i < MUTANTS.length; i++) {
    const [ou, nom] = MUTANTS[i], base = ou === 'reel' ? sReel : ou === '19e' ? s19e : s19b;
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
