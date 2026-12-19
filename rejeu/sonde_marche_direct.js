// [GO MARCHÉ ZOOM · 19/12/2026] REMPLACÉE par rejeu/sonde_marche_zoom.js (20261219c : le graphe est celui de TradingView) ; gardée pour l'histoire du 20261219b.
// [GO MARCHÉ DIRECT · 19/12/2026] VERSION 20261219b · rejeu/sonde_marche_direct.js — Marché en direct (S59), joué par la VRAIE page aux tailles des écrans de Rams.
//   node rejeu/sonde_marche_direct.js --root <code> --backup <aura_guardian_full_….json> [--out dossier] [--port 8975]
// Page Chromium servie depuis --root, l'état RÉEL du backup chargé (IndexedDB → loadState, comme rejeu/sonde_appris.js), cerveau.json « tablette ».
// Les bougies Binance (REST api.binance.com, refusé ici : 451) sont servies par le miroir public data-api.binance.vision (MÊMES bougies) ; le flux
// WebSocket n'est pas joignable ici (le badge dit alors l'âge). Pour chaque écran (téléphone 411×805, tablette 686×1073, téléphone couché 809×381) :
//  1. un appui sur la ligne ETH de l'accueil (« Mes paires ») ouvre Marché SUR ETH ;
//  2. le graphe en direct est là (plus l'ancien graphe ni ses boutons), il remplit l'écran jusqu'à la barre du bas (indicateurs compris) ;
//  3. « BOTS » sur le pas des bots du mode ; un appui sur 1h : l'intervalle change, gardé par l'appareil, les vraies bougies 1h arrivent ;
//  4. quitter Marché coupe le flux (≤ 3 s).
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), https = require('https');
let chromium; for (const p of ['playwright', '/opt/npm-tools/node_modules/playwright', '/home/claude/.npm-global/lib/node_modules/playwright']) { try { ({ chromium } = require(p)); break; } catch (e) {} }
const args = {}; for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
if (!chromium || !args.root || !args.backup) { console.error('usage : node rejeu/sonde_marche_direct.js --root <code> --backup <backup.json> [--out dossier]'); process.exit(3); }
const ROOT = path.resolve(args.root), PORT = Number(args.port || 8975), OUT = args.out ? path.resolve(args.out) : null;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/serveur/cerveau.json') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ cerveau: 'tablette', cles: [] })); }
  const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
});
const getMirror = u => new Promise((ok, ko) => https.get(u.replace('https://api.binance.com', 'https://data-api.binance.vision'), r => { let b = ''; r.on('data', d => b += d); r.on('end', () => ok({ status: r.statusCode, body: b })); }).on('error', ko));
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];
const res = [], R = (nom, ok, d) => { res.push({ nom, ok: !!ok, d }); console.log((ok ? '  OK  ' : '  !!  ') + nom + (d !== undefined ? ' · ' + JSON.stringify(d) : '')); };

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  const st = JSON.parse(fs.readFileSync(path.resolve(args.backup), 'utf8')).aura; st.tradingMode = 'paperReal';
  for (const [nom, w, h] of [['téléphone', 411, 805], ['tablette', 686, 1073], ['téléphone couché', 809, 381]]) {
    console.log(`\n▶ ${nom} ${w}×${h}`);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    let klines = 0;
    await ctx.route('**/*', async route => {
      const u = route.request().url();
      if (u.startsWith('http://127.0.0.1:' + PORT)) return route.continue();
      if (u.startsWith('https://api.binance.com/api/v3/klines')) { try { const r = await getMirror(u); klines++; return route.fulfill({ status: r.status, contentType: 'application/json', body: r.body }); } catch (e) { return route.abort(); } }
      return route.abort();
    });
    await ctx.addInitScript(`(() => { try { localStorage.setItem('aura_current_trade_mode', 'paperReal'); ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); } catch (e) {} })();`);
    const page = await ctx.newPage(), perr = [];
    page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
    page.on('dialog', d => d.dismiss().catch(() => {}));
    const pret = async () => { for (let i = 0; i < 900; i++) { if (await page.evaluate(() => !!(window._stateReady && typeof S !== 'undefined' && S.walletStore && S.agents && S.agents.length)).catch(() => false)) break; await page.waitForTimeout(200); } await page.waitForTimeout(2500); };
    await page.goto(`http://127.0.0.1:${PORT}/AURA8_v118.html`, { waitUntil: 'domcontentloaded', timeout: 120000 }); await pret();
    const ev = (fn, a) => page.evaluate(fn, a);
    const rest = await ev(async (etat) => { try { const db = await openDB(); await new Promise((ok, ko) => { const tx = db.transaction(RT.STORE_STATE, 'readwrite'); tx.objectStore(RT.STORE_STATE).put(etat, RT.SAVE_KEY); tx.oncomplete = ok; tx.onerror = () => ko(tx.error); }); await loadState(); S.botAutoMode = false; S.activePair = 'BTC/USDT'; if (typeof renderAll === 'function') renderAll(); return { ok: true, mode: S.tradingMode }; } catch (e) { return { ok: false, err: String(e).slice(0, 200) }; } }, st);
    await page.waitForTimeout(2500);
    R('état réel chargé (EV à l\'écran), Marché sur BTC au départ', rest.ok && rest.mode === 'paperReal', rest);
    // 1. un appui sur la ligne ETH de l'accueil
    await ev(() => { try { goPage(0, null, document.getElementById('nav0')); } catch (e) {} });
    await page.waitForTimeout(800);
    const row = page.locator('[data-pairbar="ETH/USDT"]').first();
    await row.scrollIntoViewIfNeeded(); await row.click(); await page.waitForTimeout(2500);
    await ev(() => { const p = document.getElementById('page2'); if (p) p.scrollTop = 0; }); await page.waitForTimeout(600);
    const a = await ev(() => ({ page: S.currentPage, pair: S.activePair, label: (document.getElementById('mktPairLabel') || {}).textContent }));
    R('1 · appui sur ETH à l\'accueil → Marché sur ETH', a.page === 2 && a.pair === 'ETH/USDT' && /ETH/.test(a.label || ''), a);
    // 2. le graphe en direct remplit l'écran
    const b = await ev(() => {
      const r = id => { const e = document.getElementById(id); return e ? e.getBoundingClientRect() : null; };
      const cv = r('realCandlesCanvas'), tools = r('mdTools'), nav = r('nav'), bloc = r('candle-wrap-top');
      return { ancien: !!document.getElementById('mobileChart'), pills: document.querySelectorAll('#page2 .tf-pill').length, poubelle: /_rcResetCandles|_rcDebugDump/.test((document.getElementById('candle-wrap-top') || {}).innerHTML || ''),
        canvasH: cv ? Math.round(cv.height) : 0, hauteur: _realCandlesState.hauteur, outilsBas: tools ? Math.round(tools.bottom) : null, navHaut: nav ? Math.round(nav.top) : null,
        blocBas: bloc ? Math.round(bloc.bottom) : null, graphBas: cv ? Math.round(cv.bottom) : null, bas: window.innerHeight < 500,
        largeur: cv ? Math.round(cv.width) : 0, ecranL: window.innerWidth };
    });
    R('2 · ancien graphe, boutons 5m/15m/1h, 📊 et poubelle partis', !b.ancien && b.pills === 0 && !b.poubelle, { ancien: b.ancien, pills: b.pills, poubelle: b.poubelle });
    if (!b.bas) {   // debout : graphe + indicateurs (+ l'aide sur un grand écran) tiennent au-dessus de la barre du bas, sans place perdue
      const marge = (b.navHaut || 0) - (b.blocBas || 0);
      R(`2 · le graphe remplit l'écran : ${b.canvasH} px de haut, le bloc finit ${marge} px au-dessus de la barre du bas`, b.canvasH >= 200 && marge >= 0 && marge <= 24 && b.largeur >= b.ecranL - 50, b);
    } else {        // couché : le graphe = une hauteur de page visible (au-dessus de la barre du bas) ; un petit défilement le montre entier
      const vis = await ev(() => { const pg = document.getElementById('page2'), nav = document.getElementById('nav'); return Math.round(pg.getBoundingClientRect().bottom - pg.getBoundingClientRect().top - (nav ? nav.getBoundingClientRect().height : 0)); });
      R(`2 · couché : le graphe tient dans la page visible (${b.canvasH} px pour ${vis} px au-dessus de la barre du bas)`, b.canvasH >= 150 && b.canvasH <= vis && b.largeur >= b.ecranL - 50, { ...b, visible: vis });
    }
    // 3. BOTS + intervalle 1h
    const c = await ev(() => ({ bots: _mdPasBots(S.activePair), marque: Array.from(document.querySelectorAll('#mdIv [data-rc-interval]')).filter(x => /BOTS/.test(x.textContent)).map(x => x.getAttribute('data-rc-interval')), tf: S.paperRealTimeframe }));
    R('3 · « BOTS » sur le pas des bots de l\'EV (' + c.tf + ')', c.bots === c.tf && c.marque.length === 1 && c.marque[0] === c.tf, c);
    await page.locator('#mdIv [data-rc-interval="1h"]').click(); await page.waitForTimeout(3500);
    const d = await ev(() => ({ iv: _realCandlesState.selectedInterval, garde: localStorage.getItem('aura_md_iv'), n: ((S.realCandles || {})['ETH/USDT'] || {})['1h'] ? S.realCandles['ETH/USDT']['1h'].length : 0, vert: (document.querySelector('#mdIv [data-rc-interval="1h"]') || {}).getAttribute('aria-pressed') }));
    R('3 · appui sur 1h : intervalle 1h, gardé par l\'appareil, vraies bougies 1h reçues', d.iv === '1h' && d.garde === '1h' && d.n >= 30 && d.vert === 'true', { ...d, requetesBinance: klines });
    if (OUT) { fs.mkdirSync(OUT, { recursive: true }); await page.screenshot({ path: path.join(OUT, `marche-${w}x${h}.png`) }); }
    // 4. quitter Marché coupe le flux
    await ev(() => { _realCandlesState.ws = { close() {}, onclose: null }; });   // un flux « ouvert » (ici le WebSocket Binance n'est pas joignable)
    await ev(() => { goPage(0, null, document.getElementById('nav0')); }); await page.waitForTimeout(3000);
    const e = await ev(() => ({ ws: _realCandlesState.ws, actif: _mdActif() }));
    R('4 · Marché quitté : flux coupé', e.ws === null && e.actif === false, e);
    R('aucune erreur de page', perr.length === 0, perr);
    await ctx.close();
  }
  const ok = res.every(r => r.ok);
  if (OUT) fs.writeFileSync(path.join(OUT, 'sonde.json'), JSON.stringify(res, null, 1));
  console.log(ok ? '\nSONDE : tout est conforme' : '\nSONDE : ' + res.filter(r => !r.ok).length + ' écart(s)');
  await browser.close(); server.close(); process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
