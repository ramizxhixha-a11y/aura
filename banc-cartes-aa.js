// banc-cartes-aa.js — [GO CARTES AA · 13/12/2026] Rams (13/12 15:15, SUIVI S36) : « pourquoi 40 trades par jour max ? pourquoi pas plus ? »
// *app* 13/12 14:10 UTC : l'AA à 40 ouvertures du jour, chaque décision suivante refusée (« Plafond journalier · 40 … régime CALM, max 40 »).
// Le VRAI js/12b-regle-disciples.js et le VRAI js/10e4-gardes-comportementales.js dans une vm (essai de la relecture séparée du 13/12, rendu durable) :
//   C1 · dans l'appel où les bots décident (12b decide → fraiche), la porte d'ouverture (10e4) n'applique pas le plafond du jour — TÉMOIN : le 10e4 d'avant
//        (797951e) refuse la même ouverture (la mesure voit la différence)
//   C2 · la photo de l'ouverture prise (09c _bdPhoto) : toujours la décision des bots → marque « commun » (09c) reconnue
//   C3 · hors de ce battement (après la microtâche : un geste à la main, un trade forcé) : plafond du jour appliqué, refus
//   C4 · règle bots / disciples débranchée (S.bdRegle.on = 0) : plafond appliqué, même dans le battement
//   C5 · le refroidissement de 15 min après une perte s'applique toujours à la décision des bots
//   C6 · une entrée « open » marquée bot = 'commun' n'est pas comptée par le plafond (comme celles de 04) ; S absent → pas d'exception
// Limite dite : l'écriture de la marque par 09c (une ligne) est vérifiée au texte ici ; à l'écran : rejeu/sonde_cartes_aa.js (barre « Bots », courbe).
'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path'), cp = require('child_process');
const ROOT = __dirname, rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0; const att = [];
function T(name, fn) { try { fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }
async function TA(name, fn) { try { await fn(); pass++; console.log('  ✅ ' + name); } catch (e) { fail++; console.log('  ❌ ' + name + '\n     ' + (e && e.stack || e).toString().split('\n').slice(0, 4).join('\n     ')); } }

function monde(src10e4) {
  const ctx = { console: { log() {}, warn() {} }, Promise, Date, Math, Number, Object, Array, JSON, isFinite, String, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0 };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.localStorage = { getItem: () => '1000', setItem() {} };   // heure de transition de 10e4 (27/09) : loin dans le passé
  ctx.S = { tradingMode: 'sim', agents: [{ id: 'b1', isBot: true, fitness: 500 }, { id: 'd1', fitness: 500 }], botDisciples: { b1: ['d1'] },
    pairStates: { 'BTC/USDT': { trades: [] } }, bdRegle: { v: 1, on: 1, depuis: 0, bots: { b1: { j: Array.from({ length: 10 }, () => ({ s: 1, w: 1, t: 0 })) } }, dis: {}, per: { n: 0, k: 0 } }, chainLog: [] };
  ctx._DISCIPLE_BOTS = ['b1'];
  ctx._dcConsensus = function () { return { C: 0.1, n: 1 }; };
  ctx.detectMarketRegime = () => 'calm';
  vm.createContext(ctx);
  vm.runInContext(rd('js/12b-regle-disciples.js'), ctx);
  vm.runInContext(src10e4, ctx);
  const now = Date.now(); for (let i = 0; i < 40; i++) ctx.S.pairStates['BTC/USDT'].trades.push({ type: 'open', ts: now - i * 1000 });   // 40 ouvertures du jour, non marquées
  return ctx;
}
const microtache = () => new Promise(r => Promise.resolve().then(() => {}).then(r));
let avant10e4 = null; try { avant10e4 = cp.execFileSync('git', ['show', '797951e:js/10e4-gardes-comportementales.js'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) {}

(async () => {
  console.log('▶ banc-cartes-aa — le plafond du jour et la décision des bots (vrais 12b + 10e4)');
  await TA('C1 · même appel que la décision des bots (12b decide → fraiche) : _bdTient vrai, porte SANS plafond du jour (∞), aucun refus — TÉMOIN : le 10e4 d\'avant refuse (« max 40 »)', async () => {
    const c = monde(rd('js/10e4-gardes-comportementales.js'));
    const r = c._dcConsensus('BTC/USDT', () => 0.5, 0);
    assert.strictEqual(r && r.mode, 'bots', 'la décision est celle des bots');
    assert.strictEqual(c._bdTient('BTC/USDT'), true);
    const g = c._behavGateForOpen('BTC/USDT');
    assert.strictEqual(g.veto, false, JSON.stringify(g)); assert.strictEqual(g.dayCap, Infinity);
    assert.ok(avant10e4, 'témoin : le 10e4 de 797951e est lisible (git)');
    const o = monde(avant10e4); o._dcConsensus('BTC/USDT', () => 0.5, 0);
    const go = o._behavGateForOpen('BTC/USDT');
    assert.strictEqual(go.veto, true); assert.ok(/max 40/.test(go.reason), go.reason);
    await microtache();
  });
  await TA('C2 · la photo de l\'ouverture prise (09c _bdPhoto) : toujours la décision des bots → la marque « commun » de 09c est posée (_behavParBots vrai)', async () => {
    const c = monde(rd('js/10e4-gardes-comportementales.js'));
    c._dcConsensus('BTC/USDT', () => 0.5, 0); c._bdPhoto('BTC/USDT', 'long');
    assert.strictEqual(c._behavParBots('BTC/USDT'), true);
    await microtache();
  });
  await TA('C3 · hors du battement qui a décidé (après la microtâche : geste à la main, trade forcé) : plafond du jour appliqué (40 en CALM), refus', async () => {
    const c = monde(rd('js/10e4-gardes-comportementales.js'));
    c._dcConsensus('BTC/USDT', () => 0.5, 0);
    await microtache();
    assert.strictEqual(c._bdTient('BTC/USDT'), false);
    const g = c._behavGateForOpen('BTC/USDT');
    assert.strictEqual(g.veto, true); assert.strictEqual(g.dayCap, 40); assert.ok(/max 40/.test(g.reason));
  });
  await TA('C4 · règle bots / disciples débranchée (S.bdRegle.on = 0) : plafond appliqué, même dans le battement', async () => {
    const c = monde(rd('js/10e4-gardes-comportementales.js'));
    c.S.bdRegle.on = 0; c._dcConsensus('BTC/USDT', () => 0.5, 0);
    assert.strictEqual(c._behavParBots('BTC/USDT'), false);
    const g = c._behavGateForOpen('BTC/USDT'); assert.strictEqual(g.veto, true);
    await microtache();
  });
  await TA('C5 · le refroidissement de 15 min après une perte s\'applique toujours à la décision des bots (et la mise ≤ mise d\'avant)', async () => {
    const c = monde(rd('js/10e4-gardes-comportementales.js'));
    c.S.pairStates['BTC/USDT'].trades.push({ type: 'position', pnlUsdt: -2, stakeUsdt: 30, ts: Date.now() - 60000 });
    c._dcConsensus('BTC/USDT', () => 0.5, 0);
    const g = c._behavGateForOpen('BTC/USDT');
    assert.strictEqual(g.veto, true); assert.ok(/Cooldown/.test(g.reason), g.reason); assert.strictEqual(g.stakeCap, 30);
    await microtache();
  });
  await TA('C6 · 40 entrées « open » marquées bot = \'commun\' : non comptées (comme celles de 04) ; S absent → _behavParBots rend non, sans exception', async () => {
    const c = monde(rd('js/10e4-gardes-comportementales.js'));
    c.S.pairStates['BTC/USDT'].trades = Array.from({ length: 40 }, (_, i) => ({ type: 'open', ts: Date.now() - i * 1000, bot: 'commun' }));
    assert.strictEqual(c._behavVerdict(c.S.pairStates, 'BTC/USDT', 'calm', Date.now(), null).dayCount, 0);
    delete c.S; assert.strictEqual(c._behavParBots('BTC/USDT'), false);
    await microtache();
  });
  T('C7 · 09c écrit la marque « commun » sur l\'entrée « open » de la paire quand les bots tiennent la décision (texte : une ligne, 09c non allongé)', () => {
    const s = rd('js/09c-auto-open.js');
    assert.ok(/time:\s+nowStr\(\), \.\.\.\(\(!\(typeof window !== 'undefined' && window\._openingBot\) && typeof _behavParBots === 'function' && _behavParBots\(pair\)\) \? \{ bot: 'commun' \} : \{\}\)/.test(s));
    assert.strictEqual(s.split('\n').length, 1092);
  });
  console.log('\n' + (fail ? '❌ ' : '✅ ') + pass + '/' + (pass + fail) + ' tests passés');
  process.exit(fail ? 1 : 0);
})();
