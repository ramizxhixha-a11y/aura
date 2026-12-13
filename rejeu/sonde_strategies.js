// rejeu/sonde_strategies.js — [GO ORGANISATION · ÉTAPE 2 · 13/12/2026] la VRAIE page (tous ses scripts, dans leur ordre), AVANT / APRÈS.
// Usage : node rejeu/sonde_strategies.js --root . --avant <copie du code d'avant (main 20261213j, 81ef8a4)>
//   (un seul navigateur, les versions l'une après l'autre — CLAUDE.md règle 8 ; page locale, réseau coupé hors 127.0.0.1, rien n'est écrit hors de la page)
// Mesures, dans la page chargée : 12d enveloppe les VRAIS _bdJuge / _bdPhoto de 12b ; la photo d'une décision des bots porte le pas et le poids des bots ;
// un résultat jugé par la vraie règle (AA réelle, bot réel de la flotte) entre dans la stratégie de l'AA au net après frais (vrai 10e6) ; le registre
// passe par la vraie sauvegarde (saveState → IndexedDB → loadState) ; 0 erreur de page. Page au rôle « serveur » (comme serveur/aura-serveur.js) : un écran ne juge pas. TÉMOIN : l'avant n'a ni enveloppe ni registre.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
if (!A.avant) { console.error('--avant <dossier> requis'); process.exit(2); }
const NEW = path.resolve(A.root || '.'), OLD = path.resolve(A.avant);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const serve = (ROOT, PORT) => new Promise(r => { const s = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}); s.listen(PORT, '127.0.0.1', () => r(s)); });
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok }); console.log((ok ? '  OK ' : '  !! ') + nom + (ok ? '' : '  → ' + JSON.stringify(det).slice(0, 900))); };

async function mesure(browser, ROOT, PORT) {
  const srv = await serve(ROOT, PORT);
  const ctx = await browser.newContext({ viewport: { width: 686, height: 1073 } });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  await ctx.addInitScript(() => { try { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false }); } catch (e) {} });   // la page du SERVEUR (serveur/aura-serveur.js) : le cerveau, celui qui juge
  const page = await ctx.newPage(); const perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 600; i++) { if (await page.evaluate(() => window._stateReady === true).catch(() => false)) break; await page.waitForTimeout(200); }
  await page.waitForTimeout(1500);
  const m = await page.evaluate(async () => {
    const out = { ecran: (window._auraCerveau && typeof window._auraCerveau.ecran === 'function') ? window._auraCerveau.ecran() : null, mode: S.tradingMode, aaReelle: (typeof _aaReelle === 'function') ? _aaReelle() : null };
    out.enveloppes = { juge: !!(window._bdJuge && window._bdJuge._st), photo: !!(window._bdPhoto && window._bdPhoto._st), V: window._strat ? window._strat.V : null };
    const B0 = (typeof _DISCIPLE_BOTS !== 'undefined' && _DISCIPLE_BOTS[0]) || null; out.bot = B0;
    try {
      S.tradingMode = 'sim';
      // une décision des bots qui pèse (bilan de B0 : 10 résultats justes dans le registre de l'école), puis sa photo, comme 10f → 09c
      if (!S.bdRegleAA || S.bdRegleAA.v !== 1) S.bdRegleAA = { v: 1, ecole: 1, depuis: Date.now(), bots: {}, dis: {}, per: { n: 0, k: 0 } };
      S.bdRegleAA.bots[B0] = { j: Array.from({ length: 10 }, () => ({ s: 1, w: 1, t: 0 })), gagne: 0, repris: 0 };
      const ps = S.pairStates['BTC/USDT'];
      window._bdDecide('BTC/USDT', () => 0.5, null);
      if (ps._bd && ps._bd.bots && ps._bd.bots[B0]) { ps._bd.bots[B0].o = 1; ps._bd.bots[B0].V = 0.5; ps._bd.C = 0.5; delete ps._bd.repli; }   // B0 soutient LONG (ses disciples ne lisent rien dans une page sans marché)
      const P = window._bdPhoto('BTC/USDT', 'long');
      out.photo = P ? { pas: P.pas || null, W: P.b && P.b[B0] ? P.b[B0].W : undefined, d: P.d } : null;
      // le résultat final, jugé par la VRAIE règle (12b) puis rangé par 12d — position de l'AA sur vraies bougies, tenue 2 h, stop prévu 0,8 %
      const pos = { id: 'sonde-1', pair: 'BTC/USDT', side: 'long', openedAt: Date.now() - 7200000, _slPct0: 0.8, _tf: '1h', _aaR: 1, _bd: P ? Object.assign({}, P, { d: 1, pas: P.pas || '1h' }) : null };
      const Rj = window._bdJuge(pos, 8, 0.8);
      out.juge = Rj ? { net: Rj.net } : null;
      out.cout = (typeof _coutPairePct === 'function') ? _coutPairePct('BTC/USDT') : null;
      const M = S.bdStrat && S.bdStrat.m;
      out.strat = M ? { sim: Object.keys(M.sim || {}), ev: Object.keys(M.paperReal || {}).length, re: Object.keys(M.real || {}).length } : null;
      const k = out.strat && out.strat.sim[0], s = k ? M.sim[k] : null;
      out.s = s ? { n: s.n, net: s.net, dur: s.dur, cap: s.cap, b: s.b[B0], st: s.st } : null;
      // la vraie sauvegarde : le registre est écrit, effacé de la mémoire, relu au chargement
      out.snapCle = (typeof buildSnapshot === 'function') ? ('bdStrat' in buildSnapshot()) : null;
      if (typeof saveState === 'function') await saveState();
      const avant = JSON.stringify(S.bdStrat || null); S.bdStrat = null;
      if (typeof loadState === 'function') await loadState();
      out.relu = JSON.stringify(S.bdStrat || null) === avant && avant !== 'null';
    } catch (e) { out.err = String(e && e.stack || e).slice(0, 400); }
    return out;
  });
  m.perr = perr.slice();
  await ctx.close(); srv.close();
  return m;
}

(async () => {
  const browser = await chromium.launch();
  try {
    console.log('▶ sonde_strategies — APRÈS (' + NEW + ')');
    const n = await mesure(browser, NEW, 8791);
    if (process.env.DBG) console.log(JSON.stringify(n));
    R('12d enveloppe les vrais _bdJuge et _bdPhoto de 12b (V 20261213k)', n.enveloppes.juge && n.enveloppes.photo && n.enveloppes.V === '20261213k', n.enveloppes);
    R('photo de la décision : pas de la décision + poids du bot', n.photo && n.photo.pas && n.photo.W > 0, n.photo);
    R('résultat jugé par la vraie règle (AA réelle) : net après frais = 0,8 − coût 10e6', n.juge && n.cout !== null && Math.abs(n.juge.net - (0.8 - n.cout)) < 1e-9, { juge: n.juge, cout: n.cout });
    R('rangé dans UNE stratégie de l\'AA (BTC/USDT · pas · long), rien dans l\'EV ni le RE', n.strat && n.strat.sim.length === 1 && /^BTC\/USDT\|.+\|long$/.test(n.strat.sim[0]) && !n.strat.ev && !n.strat.re, n.strat);
    R('la stratégie porte n 1, net, durée tenue, perte max (10f) et le soutien du bot', n.s && n.s.n === 1 && n.s.dur > 0 && n.s.cap > 0 && n.s.b && n.s.b[0] === 1 && n.s.st === 'étude', n.s);
    R('vraie sauvegarde : bdStrat dans le snapshot, relu à l\'identique par loadState', n.snapCle === true && n.relu === true, { snap: n.snapCle, relu: n.relu, err: n.err });
    R('0 erreur de page', !n.err && !n.perr.length, { err: n.err, perr: n.perr });
    console.log('▶ TÉMOIN — AVANT (' + OLD + ')');
    const o = await mesure(browser, OLD, 8792);
    R('TÉMOIN : l\'avant n\'enveloppe rien et ne range aucune stratégie (la sonde VOIT la différence)', !o.enveloppes.juge && !o.enveloppes.photo && !o.strat && o.juge, { env: o.enveloppes, strat: o.strat, juge: o.juge });
  } finally { await browser.close(); }
  const ko = res.filter(x => !x.ok).length;
  console.log((ko ? '  ❌ ' : '  ✅ ') + (res.length - ko) + '/' + res.length);
  process.exit(ko ? 1 : 0);
})();
