// [GO MARCHÉ ZOOM · 19/12/2026] VERSION 20261219c · rejeu/sonde_marche_zoom.js — le graphe de Marché sur TradingView (S60), joué par la VRAIE page,
// au DOIGT (événements tactiles du navigateur), aux tailles des écrans de Rams. Remplace rejeu/sonde_marche_direct.js (moteur de 02, 20261219b).
//   node rejeu/sonde_marche_zoom.js --root <code> --backup <aura_guardian_full_….json> [--out dossier] [--port 8976]
// Page Chromium tactile servie depuis --root, l'état RÉEL du backup (IndexedDB → loadState), cerveau.json « tablette ». Bougies Binance : le miroir
// public data-api.binance.vision (MÊMES bougies ; api.binance.com refuse ici : 451). Flux : un faux WebSocket qui envoie des messages « kline ».
//  1. appui sur ETH à l'accueil → Marché sur ETH ; la bibliothèque n'est chargée qu'à ce moment, le graphe remplit l'écran ;
//  2. 1j : ≈ 1000 vraies bougies, prix à 1 décimale, jours intermédiaires sur l'axe (vu sur la capture) ;
//  3. + et − : l'écart des bougies change AU MÊME INSTANT (lu juste après l'appui) ; pincer écarte / resserre ;
//  4. glisser vers la droite = remonter le temps (« ⟲ AU DIRECT ») ; loin dans le passé, les bougies d'avant arrivent ; le badge ramène au présent ;
//  5. tirer l'échelle des prix l'étire ; un glissé vertical sur le graphe fait défiler la page ;
//  6. un message du flux fait bouger la dernière bougie ; quitter Marché ferme le flux.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), https = require('https');
let chromium; for (const p of ['playwright', '/opt/npm-tools/node_modules/playwright', '/home/claude/.npm-global/lib/node_modules/playwright']) { try { ({ chromium } = require(p)); break; } catch (e) {} }
const args = {}; for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
if (!chromium || !args.root || !args.backup) { console.error('usage : node rejeu/sonde_marche_zoom.js --root <code> --backup <backup.json> [--out dossier]'); process.exit(3); }
const ROOT = path.resolve(args.root), PORT = Number(args.port || 8976), OUT = args.out ? path.resolve(args.out) : null;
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
  for (const [nom, w, h] of [['téléphone', 411, 805], ['tablette', 686, 1073], ['téléphone couché', 809, 381]].filter(t => !args.seul || t[0] === args.seul)) {
    console.log(`\n▶ ${nom} ${w}×${h}`);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    // le flux Binance (injoignable ici) : un faux serveur WebSocket qui envoie de vraies formes de messages « kline »
    const flux = [];
    await ctx.routeWebSocket(/stream\.binance\.com|data-stream\.binance\.vision/, ws => { const o = { ws, url: ws.url(), ferme: false }; flux.push(o); ws.onClose(() => { o.ferme = true; }); });
    let klines = 0;
    await ctx.route('**/*', async route => {
      const u = route.request().url();
      if (u.startsWith('http://127.0.0.1:' + PORT)) return route.continue();
      if (u.startsWith('https://api.binance.com/api/v3/klines')) { try { const r = await getMirror(u); klines++; return route.fulfill({ status: r.status, contentType: 'application/json', body: r.body }); } catch (e) { return route.abort(); } }
      return route.abort();
    });
    await ctx.addInitScript(`(() => { const W = window.WebSocket; window.__ws = { n: 0, fermes: 0, urls: [] }; window.WebSocket = function (u, p) { const w = p ? new W(u, p) : new W(u); window.__ws.n++; window.__ws.urls.push(String(u).slice(-40)); const c = w.close.bind(w); w.close = function () { window.__ws.fermes++; return c.apply(null, arguments); }; return w; }; window.WebSocket.prototype = W.prototype; ['CONNECTING','OPEN','CLOSING','CLOSED'].forEach(k => window.WebSocket[k] = W[k]); })();`);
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
    const cdp = await ctx.newCDPSession(page);
    const toucher = async (pts0, pts1, pas = 12) => {   // des doigts posés en pts0, glissés jusqu'à pts1, levés
      const tp = (pts, k) => pts.map((p, i) => ({ x: p[0], y: p[1], id: i, radiusX: 4, radiusY: 4, force: 1 }));
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(pts0) });
      for (let k = 1; k <= pas; k++) {
        const pts = pts0.map((p, i) => [p[0] + (pts1[i][0] - p[0]) * k / pas, p[1] + (pts1[i][1] - p[1]) * k / pas]);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(pts) }); await page.waitForTimeout(16);
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(250);
    };
    const boite = () => ev(() => { const r = document.getElementById('mdChart').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    const vue = () => ev(() => { const c = _mdChart(), ts = c.timeScale(), r = ts.getVisibleLogicalRange(); return { esp: Math.round(ts.options().barSpacing * 100) / 100, pos: Math.round(ts.scrollPosition() * 10) / 10, de: r && Math.round(r.from), a: r && Math.round(r.to), ...(_mdEtat()), badge: document.getElementById('rcLastUpdate').textContent }; });
    // 1. ETH depuis l'accueil
    const avant = await ev(() => ({ lib: !!window.LightweightCharts, etat: _mdEtat() }));
    await ev(() => { try { goPage(0, null, document.getElementById('nav0')); } catch (e) {} }); await page.waitForTimeout(800);
    const row = page.locator('[data-pairbar="ETH/USDT"]').first(); await row.scrollIntoViewIfNeeded(); await row.click();
    for (let i = 0; i < 60; i++) { if (await ev(() => _mdEtat().n > 0).catch(() => false)) break; await page.waitForTimeout(250); }
    await ev(() => { const p = document.getElementById('page2'); if (p) p.scrollTop = 0; }); await page.waitForTimeout(1200);
    const a = await ev(() => { const r = id => { const e = document.getElementById(id); return e ? e.getBoundingClientRect() : null; }; const g = r('mdChart'), nav = r('nav'), bloc = r('candle-wrap-top');
      return { page: S.currentPage, pair: S.activePair, lib: window.LightweightCharts && LightweightCharts.version(), canvasCache: document.getElementById('realCandlesCanvas').hidden,
        graphH: Math.round(g.height), graphL: Math.round(g.width), ecranL: innerWidth, marge: Math.round(nav.top - bloc.bottom), bas: innerHeight < 500, visible: Math.round(document.getElementById('page2').getBoundingClientRect().height - nav.height) }; });
    R('1 · avant Marché : bibliothèque PAS chargée', !avant.lib && avant.etat.lib === 0, avant);
    R('1 · appui sur ETH à l\'accueil → Marché ETH, TradingView 5.4.0 chargé, ancien canvas caché', a.page === 2 && a.pair === 'ETH/USDT' && a.lib === '5.4.0' && a.canvasCache, a);
    if (!a.bas) R(`1 · le graphe remplit l'écran : ${a.graphH} px, le bloc finit ${a.marge} px au-dessus de la barre du bas`, a.graphH >= 200 && a.marge >= 0 && a.marge <= 24 && a.graphL >= a.ecranL - 50, a);
    else R(`1 · couché : le graphe tient dans la page visible (${a.graphH} px pour ${a.visible} px)`, a.graphH >= 150 && a.graphH <= a.visible && a.graphL >= a.ecranL - 50, a);
    // 2. 1j : de vraies bougies, beaucoup
    await page.locator('#mdIv [data-rc-interval="1j"]').click();
    for (let i = 0; i < 60; i++) { if (await ev(() => _mdEtat().iv === '1j' && _mdEtat().n > 100).catch(() => false)) break; await page.waitForTimeout(250); }
    await page.waitForTimeout(800);
    const b = await ev(() => { const d = _mdChart().panes()[0].getSeries()[0].data(); const x = d[d.length - 1]; return { ...(_mdEtat()), dernier: new Date(x.time * 1000).toISOString().slice(0, 10), aujourdhui: new Date().toISOString().slice(0, 10), close: x.close, garde: localStorage.getItem('aura_md_iv') }; });
    R('2 · 1j : ' + b.n + ' vraies bougies, la dernière = aujourd\'hui, prix ETH à 1 décimale, gardé par l\'appareil', b.iv === '1j' && b.n >= 900 && b.dernier === b.aujourdhui && b.prec === 1 && b.garde === '1j', b);
    if (OUT) { fs.mkdirSync(OUT, { recursive: true }); await page.screenshot({ path: path.join(OUT, `zoom-${w}x${h}-1j.png`) }); }
    // 3. + et − immédiats, puis pincer
    const z0 = await vue();
    const image = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));   // l'image suivante de l'écran (≈ 16 ms)
    const zPlus = await ev(async () => { const t0 = performance.now(); document.querySelector('#mdTools [aria-label="Zoomer"]').click(); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return _mdChart().timeScale().options().barSpacing; });
    const zMoins = await ev(async () => { document.querySelector('#mdTools [aria-label="Dézoomer"]').click(); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); document.querySelector('#mdTools [aria-label="Dézoomer"]').click(); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return _mdChart().timeScale().options().barSpacing; });
    R('3 · + : écart ×1,4 dès l\'image suivante de l\'écran ; − − : ÷1,96', Math.abs(zPlus - z0.esp * 1.4) < 0.05 && Math.abs(zMoins - z0.esp / 1.4) < 0.05, { avant: z0.esp, apresPlus: zPlus, apresMoinsMoins: zMoins });
    let bx = await boite(); const cy = bx.y + bx.h * 0.4, cx = bx.x + bx.w * 0.4, u = bx.w;   // les doigts restent dans le graphe (pas sur l'échelle des prix)
    const p0 = await vue();
    await toucher([[cx - 0.07 * u, cy], [cx + 0.07 * u, cy]], [[cx - 0.3 * u, cy], [cx + 0.3 * u, cy]]);
    const p1 = await vue();
    await toucher([[cx - 0.3 * u, cy], [cx + 0.3 * u, cy]], [[cx - 0.06 * u, cy], [cx + 0.06 * u, cy]]);
    const p2 = await vue();
    R('3 · pincer : deux doigts qui s\'écartent zooment, qui se rapprochent dézooment', p1.esp > p0.esp * 1.5 && p2.esp < p1.esp / 1.5, { avant: p0.esp, ecarte: p1.esp, rapproche: p2.esp });
    // 4. glisser = remonter le temps ; les bougies d'avant ; retour au présent
    bx = await boite();
    const g0 = await vue();
    await toucher([[bx.x + bx.w * 0.3, cy]], [[bx.x + bx.w * 0.8, cy]], 10); await page.waitForTimeout(1500);
    const g1 = await vue();
    R('4 · un doigt glissé vers la droite : la vue remonte le temps, le badge dit « ⟲ AU DIRECT »', g1.pos < g0.pos - 5 && /AU DIRECT/.test(g1.badge), { avant: [g0.de, g0.a, g0.pos], apres: [g1.de, g1.a, g1.pos], badge: g1.badge });
    const n0 = g1.n;
    for (let k = 0; k < 14; k++) { await ev(() => { const c = _mdChart(), ts = c.timeScale(); ts.scrollToPosition(ts.scrollPosition() - 200, false); }); await page.waitForTimeout(400); }
    for (let i = 0; i < 40; i++) { if (await ev(n => _mdEtat().n > n && !_mdEtat().charge, n0).catch(() => false)) break; await page.waitForTimeout(250); }
    const g2 = await vue();
    const plusVieux = await ev(() => { const d = _mdChart().panes()[0].getSeries()[0].data(); return new Date(d[0].time * 1000).toISOString().slice(0, 10); });
    R('4 · loin dans le passé : les bougies d\'avant arrivent de Binance (' + n0 + ' → ' + g2.n + ', la plus vieille du ' + plusVieux + ')', g2.n > n0 + 500, { avant: n0, apres: g2.n, plusVieux, fin: g2.fin });
    await page.locator('#rcLastUpdate').click(); await page.waitForTimeout(600);
    const g3 = await vue();
    R('4 · appui sur le badge : retour au présent, « EN DIRECT »', g3.pos >= 0 && /EN DIRECT/.test(g3.badge), { pos: g3.pos, badge: g3.badge });
    // 5. l'échelle des prix se tire ; un glissé vertical fait défiler la page
    bx = await boite();
    const s0 = await ev(() => { const s = _mdChart().panes()[0].getSeries()[0], h = document.getElementById('mdChart').getBoundingClientRect().height; return { haut: s.coordinateToPrice(20), auto: s.priceScale().options().autoScale }; });
    const ax = bx.x + bx.w - 25;
    await toucher([[ax, bx.y + bx.h * 0.25]], [[ax, bx.y + bx.h * 0.45]], 10);
    const s1 = await ev(() => { const s = _mdChart().panes()[0].getSeries()[0]; return { haut: s.coordinateToPrice(20), auto: s.priceScale().options().autoScale }; });
    R('5 · un doigt sur l\'échelle des prix, tiré vers le bas : l\'échelle s\'étire (plus en échelle auto)', s0.auto === true && s1.auto === false && Math.abs(s1.haut - s0.haut) > 1, { avant: s0, apres: s1 });
    await toucher([[ax, bx.y + bx.h * 0.45]], [[ax, bx.y + bx.h * 0.25]], 10);
    const s2 = await ev(() => { const s = _mdChart().panes()[0].getSeries()[0]; return { haut: s.coordinateToPrice(20), auto: s.priceScale().options().autoScale }; });
    R('5 · tiré vers le haut : les bougies grandissent (moins de prix à l\'écran)', (s2.haut - s0.haut) * (s1.haut - s0.haut) <= 0 || Math.abs(s2.haut - s1.haut) > 1 && Math.abs(s2.haut) < Math.abs(s1.haut), { bas: s1.haut, haut: s2.haut });
    for (let k = 0; k < 2; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: ax, y: bx.y + bx.h * 0.3, id: 0 }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(120); }
    await page.waitForTimeout(200);
    const s3 = await ev(() => _mdChart().panes()[0].getSeries()[0].priceScale().options().autoScale);
    R('5 · deux appuis rapides sur l\'échelle : retour en échelle auto', s3 === true, { auto: s3 });
    await ev(() => _mdDirect());
    const sc0 = await ev(() => document.getElementById('page2').scrollTop);
    await toucher([[bx.x + bx.w * 0.5, bx.y + bx.h * 0.6]], [[bx.x + bx.w * 0.5, bx.y + bx.h * 0.6 - 260]], 12); await page.waitForTimeout(600);
    const sc1 = await ev(() => document.getElementById('page2').scrollTop);
    R('5 · un glissé vertical sur le graphe fait défiler la page (pas le graphe)', sc1 > sc0 + 60, { avant: sc0, apres: sc1 });
    await ev(() => { document.getElementById('page2').scrollTop = 0; });
    // 6. le flux fait bouger la dernière bougie
    await page.waitForTimeout(500);
    const f0 = await ev(() => { const d = _mdChart().panes()[0].getSeries()[0].data(); const x = d[d.length - 1]; return { t: x.time, c: x.close, o: x.open, h: x.high, l: x.low, ws: _mdEtat().ws }; });
    const ouverts = flux.filter(o => !o.ferme);
    const cible = Math.round(f0.c * 1.004 * 10) / 10;
    if (ouverts.length) ouverts[ouverts.length - 1].ws.send(JSON.stringify({ e: 'kline', E: Date.now(), s: 'ETHUSDT', k: { t: f0.t * 1000, T: f0.t * 1000 + 86399999, s: 'ETHUSDT', i: '1d', o: String(f0.o), c: String(cible), h: String(Math.max(f0.h, cible)), l: String(f0.l), v: '123456.7', x: false } }));
    await page.waitForTimeout(120);
    const f1 = await ev(() => { const d = _mdChart().panes()[0].getSeries()[0].data(); const x = d[d.length - 1]; return { c: x.close, badge: document.getElementById('rcLastUpdate').textContent }; });
    R('6 · un trade du flux (faux WebSocket, URL ' + (ouverts.length ? ouverts[ouverts.length - 1].url : '—') + ') : la dernière bougie bouge en ≤ 120 ms', ouverts.length >= 1 && f0.ws === 1 && f1.c === cible, { avant: f0.c, apres: f1.c, attendu: cible, badge: f1.badge });
    const sPrix = await ev(() => S.pairStates && S.pairStates['ETH/USDT'] ? S.pairStates['ETH/USDT'].price : null);
    R('6 · le flux du graphe n\'écrit rien dans S (prix de la paire inchangé)', sPrix !== cible, { psPrice: sPrix, flux: cible });
    if (OUT) await page.screenshot({ path: path.join(OUT, `zoom-${w}x${h}-fin.png`) });
    await ev(() => { goPage(0, null, document.getElementById('nav0')); }); await page.waitForTimeout(3000);
    const e = await ev(() => ({ etat: _mdEtat(), actif: _mdActif() }));
    const wsp = await ev(() => window.__ws);
    const kl = flux.filter(o => /@kline_/.test(o.url));
    R('6 · Marché quitté : flux du graphe fermé (' + kl.length + ' ouvert(s) dans la visite, tous fermés)', e.actif === false && e.etat.ws === null && kl.length >= 1 && kl.every(o => o.ferme), { ...e.etat, graphe: kl.map(o => o.url.slice(-22) + (o.ferme ? ' fermé' : ' OUVERT')) });
    R('aucune erreur de page', perr.length === 0, perr);
    await ctx.close();
  }
  const ok = res.every(r => r.ok);
  if (OUT) fs.writeFileSync(path.join(OUT, 'sonde.json'), JSON.stringify(res, null, 1));
  console.log(ok ? '\nSONDE : tout est conforme' : '\nSONDE : ' + res.filter(r => !r.ok).length + ' écart(s)');
  await browser.close(); server.close(); process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
