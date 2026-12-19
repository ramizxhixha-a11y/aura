// banc-bilan.js — [GO SKILLS · 19/12/2026, réécrit après la relecture adverse du même jour] rejeu/bilan.py (skill aura8-bilan) compte comme l'app
// (02 _isCloseRow, _closeRowUsd), sépare bots / main / voix tendance, ne met le coût Bitvavo que sur les LONG, dit une fenêtre coupée par l'app, contrôle
// par une AUTRE trace (journal des frais), n'annonce jamais une cause à l'écart du compte réel, et s'arrête sans les chiffres de l'app.
// Règle 10 de CLAUDE.md : chaque test a son témoin (la donnée change → le chiffre change). Données FABRIQUÉES (aucun backup réel dans ce dépôt public).
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), assert = require('assert');
let pass = 0, fail = 0;
const T = (nom, f) => { try { f(); pass++; console.log('  ✅ ' + nom); } catch (e) { fail++; console.log('  ❌ ' + nom + ' — ' + e.message); } };
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'banc-bilan-'));
const SCRIPT = path.join(__dirname, 'rejeu', 'bilan.py');
const FIN = Date.parse('2026-12-19T00:00:00Z'), J = 86400000;   // un samedi : lundi courant 14/12, prochain 21/12
// une position : ligne « open » (09c : clé fee ; 02 : sans) puis sa clôture (entryTs = ts de l'ouverture)
const pos = (dj, brut, mise, o) => {
  const ts0 = FIN - dj * J - 3600000, open = { side: o.short ? 'sell' : 'buy', type: 'open', stakeUsdt: mise, ts: ts0 };
  if (o.bot) open.fee = null;
  const c = { side: o.short ? 'sell' : 'buy', type: o.type || 'position', pnlUsdt: brut, stakeUsdt: mise, entryTs: ts0, ts: FIN - dj * J };
  if (o.paliers) c.paliers = o.paliers;
  return [open, c];
};
function etat(mut) {
  const S = {
    savedAt: new Date(FIN).toISOString(), cycle: 1, paperRealTimeframe: '1j', paperRealActivePairs: { 'BTC/USDT': 1, 'PEPE/USDT': 1 },
    walletStore: {
      paperReal: {
        portfolio: 1010, ownFundsInjected: 1000, totalTrades: 3, winTrades: 1, openPositions: [],
        pnlPeriod: { history: [{ date: '2026-11-15', start: 900, end: 900 }, { date: '2026-11-20', start: 950, end: 980 }, { date: '2026-12-18', start: 1005, end: 1010 }] },
        fees: { tradeCount: 5, feeLog: [] },
        pairStates: {
          'BTC/USDT': { trades: [].concat(pos(2, 10, 100, { bot: 1 }), pos(20, -4, 100, { bot: 1, short: 1 }), pos(40, 99, 100, { bot: 1 }), pos(3, 50, 100, { short: 1, type: 'tendance' })) },
          'PEPE/USDT': { trades: [].concat(pos(10, -1, 100, {}), pos(12, -2, 100, { bot: 1, type: 'urgence' })) },
          'ZZZ/USDT': { trades: pos(5, 1, 100, { bot: 1 }) },
        },
      },
      sim: { pairStates: { 'BTC/USDT': { trades: pos(1, 2, 50, { bot: 1 }) } } },
      real: { pnlPeriod: { history: [{ date: '2026-12-01', pnlUsd: -9 }, { date: '2026-12-15', pnlUsd: -0.5 }, { date: '2026-12-17', pnlUsd: 0.2 }] }, pairStates: {} },
    },
    eventLog: [{ t: FIN - 2 * J, k: 'argent', d: 'RE · dépôt sur ton compte Bitvavo : +5.29 $ (neutre pour le P&L du RE)' }, { t: FIN - J, d: 'autre chose' }],
    tendance: { plan: 1, sig: { s: { 'BTC/USDT': 0.5, 'ETH/USDT': 0.5 } }, dec: { 'BTC/USDT': { w: FIN - 5 * J, s: 1, why: 'monte', at: FIN - 5 * J }, 'ETH/USDT': { w: FIN - 5 * J, s: -1, why: 'baisse', at: FIN - 5 * J } }, tot: { n: 2, win: 1, net: 0.1, netL: -0.04 }, pos: {} },
    bdRegle: { on: 1, depuis: FIN - 8 * J, bots: { arb_bot_v1: { j: [{ s: 1, w: 1 }, { s: -1, w: 1 }], gagne: 50, repris: 25 } }, dis: {} },
    botMerit: { arb_bot_v1: { good: 3, bad: 1 } },
    attribution: { flux: { paperReal: { n: 4, wins: 1, sumPnl: 2.5 } } },
    bdChaine: { s: { paperReal: { 'BTC/USDT|long': { prouvee: true } } }, f: {}, reel: {}, non: {} },
    dcThreshold: { rules: { 5: { open: false }, 1440: { open: true, level: 2 } } },
  };
  // journal des frais = les clôtures « position » (02 recordFees), comme l'app
  for (const ps of Object.values(S.walletStore.paperReal.pairStates)) for (const t of ps.trades) if (t.type === 'position') S.walletStore.paperReal.fees.feeLog.push({ ts: t.ts, pnlGross: t.pnlUsdt });
  S.walletStore.paperReal.fees.feeLog.sort((a, b) => a.ts - b.ts);
  if (mut) mut(S);
  return { _type: 'aura_guardian_full', savedAt: S.savedAt, aura: S };
}
const ETAT = { doc: 'x', t: FIN, auto: true, modes: { paperReal: { portefeuille: 1010 }, real: { play: true } }, reel: { lie: true, arme: true, valeur: 103, k: 100, eur: 3, usdc: 100, usdcEur: 1, pos: [], ventes: 1 } };
function run(mut, avecEtat, etatMut, script) {
  const b = path.join(DIR, 'b' + Math.random().toString(36).slice(2) + '.json'), j = b + '.out.json';
  fs.writeFileSync(b, JSON.stringify(etat(mut)));
  const args = ['-I', '-B', script || SCRIPT, b, '--json', j];
  if (avecEtat !== false) { const e = b + '.etat.json'; const E = JSON.parse(JSON.stringify(ETAT)); if (etatMut) etatMut(E); fs.writeFileSync(e, JSON.stringify(E)); args.push('--etat', e); }
  const r = cp.spawnSync('python3', args, { encoding: 'utf8' });
  if (script) return r;
  if (r.status !== 0) throw new Error('bilan.py rc=' + r.status + ' ' + (r.stderr || '').slice(-300));
  return { out: r.stdout, R: JSON.parse(fs.readFileSync(j, 'utf8')) };
}
const base = run();
const e30 = base.R.ev['30j'];
T('B1 · clôtures comme l\'app (position, urgence, tendance ; ni « open » ni > 30 j) et séparées par origine : bots (09c, clé fee) / main (02) / voix tendance', () => {
  assert.deepStrictEqual([e30.bots.n, e30.main.n, e30.voix.n], [4, 1, 1], 'bots : BTC 2 j, BTC 20 j SHORT, PEPE urgence, ZZZ ; main : PEPE ; voix : BTC tendance');
  assert.strictEqual(e30.bots.urgence, 1);
  assert.strictEqual(e30.voix.brut, 50);
  assert.strictEqual(e30.main.brut, -1);
  assert.strictEqual(e30.bots.brut, 10 - 4 - 2 + 1);
});
T('B2 · coût Bitvavo (lu dans js/10e6) sur les LONG seuls ; un SHORT n\'a pas de « net Bitvavo » ; paire sans marché Bitvavo dite', () => {
  assert.strictEqual(e30.bots.long, 3); assert.strictEqual(e30.bots.short, 1);
  assert.strictEqual(e30.bots.longBitvavo, +(10 - 0.15 - 2 - 0.643).toFixed(2), 'BTC LONG + PEPE LONG (urgence) ; ZZZ sans marché hors net ; le SHORT BTC hors net');
  assert.strictEqual(e30.bots.longSansMarche, 1);
  assert.strictEqual(e30.main.longBitvavo, +(-1 - 0.643).toFixed(2));
});
T('B3 · témoins : retirer la clé fee d\'une ouverture la fait passer « à la main » ; un SHORT devenu LONG entre dans le net Bitvavo ; une part par paliers compte (02 _closeRowUsd)', () => {
  const r = run(S => { delete S.walletStore.paperReal.pairStates['BTC/USDT'].trades[0].fee; });
  assert.deepStrictEqual([r.R.ev['30j'].bots.n, r.R.ev['30j'].main.n], [3, 2]);
  const r2 = run(S => { S.walletStore.paperReal.pairStates['BTC/USDT'].trades[3].side = 'buy'; });
  assert.strictEqual(r2.R.ev['30j'].bots.longBitvavo, +(e30.bots.longBitvavo - 4 - 0.15).toFixed(2));
  const r3 = run(S => { S.walletStore.paperReal.pairStates['ZZZ/USDT'].trades = pos(5, 1, 100, { bot: 1, paliers: [{ g: 5, stake: 50, pnlUsdt: 4.8 }, { pnlUsdt: 2 }] }); });
  assert.strictEqual(r3.R.ev['30j'].bots.brut, e30.bots.brut + 7, 'g = brut de la part ; sans g : son net (02 _closeRowUsd)');
});
T('B4 · fenêtre coupée par l\'app (garde lue dans js/09b2) : dite INCOMPLÈTE, paire et date ; une paire qui remonte assez loin ne l\'est pas', () => {
  const garde = +/var _TRADES_GARDES_PAR_PAIRE = (\d+);/.exec(fs.readFileSync(path.join(__dirname, 'js', '09b2-save-load.js'), 'utf8'))[1];
  const r = run(S => { const t = []; for (let i = 0; i < garde / 2; i++) t.push(...pos(1 + i * 0.1, 0.1, 10, { bot: 1 })); S.walletStore.paperReal.pairStates['DOT/USDT'] = { trades: t }; });
  assert.deepStrictEqual(r.R.ev['30j'].coupees, ['DOT/USDT']);
  assert.ok(/FENÊTRE INCOMPLÈTE/.test(r.out) && /fenêtre INCOMPLÈTE/.test(r.out), 'dans la section et dans le verdict');
  assert.deepStrictEqual(base.R.ev['30j'].coupees, []);
  const r2 = run(S => { const t = []; for (let i = 0; i < garde / 2; i++) t.push(...pos(31 + i, 0.1, 10, { bot: 1 })); S.walletStore.paperReal.pairStates['DOT/USDT'] = { trades: t }; });
  assert.deepStrictEqual(r2.R.ev['30j'].coupees, [], 'lignes plus vieilles que la fenêtre : complète');
});
T('B5 · contrôle par le journal des frais : OK quand il colle, ÉCART quand il diffère, « non vérifiable » quand il ne couvre pas la fenêtre', () => {
  assert.ok(base.R.controles.filter(c => /journal des frais/.test(c.nom)).every(c => c.ok === true), JSON.stringify(base.R.controles));
  const r = run(S => { S.walletStore.paperReal.fees.feeLog[1].pnlGross += 3; });
  assert.ok(r.R.controles.some(c => c.ok === false) && /ÉCART/.test(r.out));
  const r2 = run(S => { S.walletStore.paperReal.fees.feeLog = S.walletStore.paperReal.fees.feeLog.slice(-1); });
  assert.ok(r2.R.controles.some(c => c.ok === null && /non vérifiable/.test(c.val)));
  const r3 = run(null, true, E => { E.modes.paperReal.portefeuille = 1500; });
  assert.ok(r3.R.controles.some(c => c.ok === false && /etat\.json/.test(c.nom)));
});
T('B6 · argent réel : écart du compte dit tel quel, virements lus au journal de l\'app, résultat = P&L de l\'app 7 j ; AUCUNE cause annoncée (« cours USDC/EUR » banni)', () => {
  assert.strictEqual(base.R.reel.ecart, 3);
  assert.deepStrictEqual(base.R.virements.map(v => v.usd), [5.29]);
  assert.strictEqual(base.R.reelApp7j, -0.3, '15/12 −0,5 + 17/12 +0,2 ; le 01/12 hors des 7 j');
  assert.ok(!/cours USDC\/EUR/.test(base.out));
  const r = run(S => { S.eventLog.push({ t: FIN - J, d: 'RE · retrait de ton compte Bitvavo : −2.00 $ (neutre pour le P&L du RE)' }); });
  assert.deepStrictEqual(r.R.virements.map(v => v.usd), [5.29, -2]);
  const r2 = run(null, false);
  assert.ok(/non lu/.test(r2.out) && !r2.R.reel);
});
T('B7 · Bot Tendance : paires du plan lues dans tendance.sig, LONG / rien, décision d\'une semaine passée signalée, prochaine décision lundi 21/12, poche LONG et SHORT à part', () => {
  assert.deepStrictEqual(base.R.tendance.dec, { 'BTC/USDT': 1, 'ETH/USDT': -1 });
  assert.ok(/BTC\/USDT : LONG/.test(base.out) && /ETH\/USDT : rien/.test(base.out) && /lundi 21\/12 00:00 UTC/.test(base.out));
  assert.ok(!/semaine passée/.test(base.out));
  const r = run(S => { S.tendance.dec['BTC/USDT'].w = FIN - 12 * J; });
  assert.ok(/semaine passée/.test(r.out));
  assert.deepStrictEqual([base.R.tendance.pocheLong, base.R.tendance.pocheShort], [-4, 14]);
  assert.ok(/une paire en LONG \(1\/2\)/.test(base.out));
});
T('B8 · bots et sources : jugements, T$, chaîne, seuil lus tels quels ; les sources sont des points de %, jamais des $', () => {
  assert.deepStrictEqual(base.R.bots.arb_bot_v1, { jugements: 2, justes: 1, gagne: 50, repris: 25 });
  assert.strictEqual(base.R.chaine.paperReal, 1);
  assert.ok(/flux .*score \+2\.50 pts de % · moyenne \+0\.62 %\/trade/.test(base.out), base.out.split('\n').find(l => /flux/.test(l)));
  assert.ok(/pas 1440 min OUVERT niveau 2/.test(base.out));
});
T('B9 · sans les chiffres de l\'app (table de coûts ou garde par paire illisible), le bilan s\'arrête : il ne devine pas', () => {
  for (const [f, casse] of [['10e6-frais-slippage.js', s => s.replace('const COUT_RE_BITVAVO', 'const COUT_XX')], ['09b2-save-load.js', s => s.replace('var _TRADES_GARDES_PAR_PAIRE = ', 'var _GARDE = ')]]) {
    const R0 = fs.mkdtempSync(path.join(DIR, 'arbre-'));
    fs.mkdirSync(path.join(R0, 'js')); fs.mkdirSync(path.join(R0, 'rejeu'));
    fs.copyFileSync(SCRIPT, path.join(R0, 'rejeu', 'bilan.py'));
    for (const g of ['10e6-frais-slippage.js', '09b2-save-load.js']) { const s = fs.readFileSync(path.join(__dirname, 'js', g), 'utf8'); fs.writeFileSync(path.join(R0, 'js', g), g === f ? casse(s) : s); }
    const r = run(null, true, null, path.join(R0, 'rejeu', 'bilan.py'));
    assert.notStrictEqual(r.status, 0, f + ' cassé : le bilan doit s\'arrêter');
    assert.ok(/illisible/.test(r.stderr), r.stderr);
  }
});
fs.rmSync(DIR, { recursive: true, force: true });
console.log('\n' + (fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés' + (fail ? ' — ' + fail + ' ÉCHEC(S)' : ''));
process.exit(fail ? 1 : 0);
