// banc-bilan.js — [GO SKILLS · 19/12/2026] rejeu/bilan.py (skill aura8-bilan) : le bilan lit le coût Bitvavo DANS l'app, compte juste, et VOIT une
// différence (règle 10 de CLAUDE.md : une mesure qui conclut doit d'abord montrer qu'elle voit). Données FABRIQUÉES (aucun backup réel dans le dépôt).
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), assert = require('assert');
let pass = 0, fail = 0;
const T = (nom, f) => { try { f(); pass++; console.log('  ✅ ' + nom); } catch (e) { fail++; console.log('  ❌ ' + nom + ' — ' + e.message); } };
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'banc-bilan-'));
const FIN = Date.parse('2026-12-19T00:00:00Z'), J = 86400000;
const tr = (dj, brut, mise, type) => ({ side: 'buy', type: type || 'position', pnlUsdt: brut, stakeUsdt: mise, ts: FIN - dj * J });
function etat(mut) {
  const S = {
    savedAt: new Date(FIN).toISOString(), cycle: 1, paperRealTimeframe: '1j', paperRealActivePairs: { 'BTC/USDT': 1, 'PEPE/USDT': 1 },
    walletStore: {
      paperReal: {
        portfolio: 1010, ownFundsInjected: 1000, totalTrades: 3, winTrades: 1, openPositions: [],
        fees: { totalPnlNet: 7, tradeCount: 3, byPair: { 'BTC/USDT': { pnlNet: 5, trades: 2 }, 'PEPE/USDT': { pnlNet: 2, trades: 1 } } },
        pairStates: {
          'BTC/USDT': { trades: [tr(2, 10, 100), tr(20, -4, 100), tr(40, 99, 100), tr(3, 50, 100, 'tendance'), tr(1, 7, 100, 'open')] },
          'PEPE/USDT': { trades: [tr(10, -1, 100), tr(12, -2, 100, 'urgence')] },
          'ZZZ/USDT': { trades: [tr(5, 1, 100)] },
        },
      },
      sim: { pairStates: { 'BTC/USDT': { trades: [tr(1, 2, 50)] } } },
      real: { pairStates: {} },
    },
    tendance: { plan: 1, dec: { 'BTC/USDT': { s: 1, why: 'monte', at: FIN - 5 * J } }, tot: { n: 2, win: 1, net: 0.1 }, pos: {} },
    bdRegle: { on: 1, depuis: FIN - 8 * J, bots: { arb_bot_v1: { j: [{ s: 1, w: 1 }, { s: -1, w: 1 }], gagne: 50, repris: 25 } }, dis: {} },
    botMerit: { arb_bot_v1: { good: 3, bad: 1 } },
    attribution: { flux: { paperReal: { n: 3, wins: 1, sumPnl: 2.5 } } },
    bdChaine: { s: { paperReal: { 'BTC/USDT|long': { prouvee: true } } }, f: {}, reel: {}, non: {} },
    dcThreshold: { rules: { 5: { open: false }, 1440: { open: true, level: 2 } } },
  };
  if (mut) mut(S);
  return { _type: 'aura_guardian_full', savedAt: S.savedAt, aura: S };
}
const ETAT = { doc: 'x', t: FIN, modes: { paperReal: { portefeuille: 1010 } }, reel: { lie: true, arme: true, valeur: 103, k: 100, eur: 3, usdc: 100, usdcEur: 1, pos: [], ventes: 0 } };
function run(mut, avecEtat, etatMut) {
  const b = path.join(DIR, 'b' + Math.random().toString(36).slice(2) + '.json'), j = b + '.out.json';
  fs.writeFileSync(b, JSON.stringify(etat(mut)));
  const args = ['-I', path.join(__dirname, 'rejeu', 'bilan.py'), b, '--json', j];
  if (avecEtat !== false) { const e = b + '.etat.json'; const E = JSON.parse(JSON.stringify(ETAT)); if (etatMut) etatMut(E); fs.writeFileSync(e, JSON.stringify(E)); args.push('--etat', e); }
  const r = cp.spawnSync('python3', args, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('bilan.py rc=' + r.status + ' ' + (r.stderr || '').slice(-300));
  return { out: r.stdout, R: JSON.parse(fs.readFileSync(j, 'utf8')) };
}
const base = run();
T('B1 · coût Bitvavo lu dans js/10e6 (BTC 0,15 %, PEPE 0,643 %) : net = brut − mise × coût, lignes « position » et « urgence » seulement', () => {
  const s = base.R.ev['30j'];
  assert.strictEqual(s.n, 5, 'clôtures 30 j : BTC 2 + PEPE 2 (dont 1 urgence) + ZZZ 1 (ni « tendance », ni « open », ni > 30 j)');
  assert.strictEqual(s.urgence, 1);
  assert.strictEqual(s.brut, 4, 'brut 10 − 4 − 1 − 2 + 1');
  assert.strictEqual(s.netBitvavo, +(10 - 0.15 - 4 - 0.15 - 1 - 0.643 - 2 - 0.643).toFixed(2), 'net au coût Bitvavo (ZZZ sans marché : hors net)');
  assert.strictEqual(s.sansMarche, 1);
  assert.strictEqual(base.R.ev['7j'].n, 2, '7 j : BTC à 2 j + ZZZ à 5 j');
  assert.strictEqual(base.R.paires['BTC/USDT'].n, 2, 'par paire, 30 j : la clôture à 40 j n\'entre pas');
  assert.strictEqual(base.R.paires['BTC/USDT'].cumulApp, 5, 'cumul de l\'app : fees.byPair');
});
T('B2 · témoin : un trade de plus (−100 $ brut) change le brut de −100 et retourne le verdict', () => {
  const r = run(S => S.walletStore.paperReal.pairStates['PEPE/USDT'].trades.push(tr(1, -100, 100)));
  assert.strictEqual(r.R.ev['30j'].brut, -96);
  assert.ok(r.R.ev['30j'].netBitvavo < base.R.ev['30j'].netBitvavo - 100);
  assert.ok(/→ gagne après frais réels/.test(base.out), 'verdict de base : net Bitvavo +1,41 $');
  assert.ok(/→ ne gagne pas après frais réels/.test(r.out), 'verdict retourné');
  const r2 = run(S => { S.walletStore.paperReal.pairStates = { 'PEPE/USDT': { trades: [tr(1, 0.3, 100)] } }; });
  assert.ok(r2.R.ev['30j'].brut > 0 && r2.R.ev['30j'].netBitvavo < 0 && /→ ne gagne pas après frais réels/.test(r2.out), 'brut positif, net Bitvavo négatif : le verdict suit le NET');
});
T('B3 · contrôles : Σ des paires = total (OK), un total faussé est dit ÉCART', () => {
  assert.ok(base.R.controles.every(c => c.ok), JSON.stringify(base.R.controles));
  const r = run(S => { S.walletStore.paperReal.fees.totalPnlNet = 9; });
  assert.ok(r.R.controles.some(c => !c.ok) && /ÉCART/.test(r.out));
  const r2 = run(null, true, E => { E.modes.paperReal.portefeuille = 1500; });
  assert.ok(r2.R.controles.some(c => !c.ok && /etat\.json/.test(c.nom)), 'portefeuille etat ≠ backup');
});
T('B4 · argent réel : écart dit « cours USDC/EUR » quand tout est liquide, pas quand une position existe ; sans etat.json : « non lu »', () => {
  assert.ok(/l'écart vient du cours USDC\/EUR/.test(base.out));
  assert.strictEqual(base.R.reel.resultat, 3);
  const r = run(null, true, E => { E.reel.pos = [{ m: 'BTC-USDC' }]; E.reel.valeur = 150; });
  assert.ok(!/cours USDC\/EUR/.test(r.out));
  const r2 = run(null, true, E => { E.reel.valeur = 150; });
  assert.ok(!/cours USDC\/EUR/.test(r2.out), 'valeur ≠ liquide sans position : pas de note');
  const r3 = run(null, false);
  assert.ok(/non lu/.test(r3.out) && !r3.R.reel);
});
T('B5 · bots, sources, chaîne, seuil : lus tels quels (jugements 2, justes 1, payés 50, repris 25 ; chaîne EV 1 prouvée ; seuil 1440 ouvert)', () => {
  assert.deepStrictEqual(base.R.bots.arb_bot_v1, { jugements: 2, justes: 1, gagne: 50, repris: 25 });
  assert.strictEqual(base.R.chaine.paperReal, 1);
  assert.ok(/payés \+50 repris −25/.test(base.out) && /pas 1440 min OUVERT niveau 2/.test(base.out) && /flux/.test(base.out));
  assert.ok(/BTC\/USDT : MONTE → achat/.test(base.out));
});
T('B6 · la table de coûts manquante fait échouer le bilan (il ne devine pas un coût)', () => {
  const src = fs.readFileSync(path.join(__dirname, 'rejeu', 'bilan.py'), 'utf8');
  assert.ok(src.includes("sys.exit('COUT_RE_BITVAVO illisible"), 'garde présente');
  assert.ok(!/COUT_RE_BITVAVO\s*=\s*\{/.test(src), 'aucune copie de la table dans le script');
});
fs.rmSync(DIR, { recursive: true, force: true });
console.log('\n' + (fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés' + (fail ? ' — ' + fail + ' ÉCHEC(S)' : ''));
process.exit(fail ? 1 : 0);
