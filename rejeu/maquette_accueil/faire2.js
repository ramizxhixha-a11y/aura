// Maquette de l'accueil sur la VRAIE page (bac à sable : page locale, réseau coupé, backup du jour, aucun fichier de l'app touché).
// node faire.js --mode real|paperReal --w 412 --h 915 --dpr 2 --nom tel-re
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
const MODE = A.mode || 'real', W = +A.w || 412, H = +A.h || 915, DPR = +A.dpr || 2, NOM = A.nom || 'tel', PORT = 8990 + Math.floor(Math.random() * 50);
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const BACKUP = path.join(ROOT, 'rejeu/backups/pont/aura_guardian_full_20261212-220751.json');
const REEL = JSON.parse(fs.readFileSync(process.argv.includes('--reel') ? process.argv[process.argv.indexOf('--reel') + 1] : path.join(__dirname, 'reel.json'), 'utf8'));
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const serve = () => new Promise(r => { const s = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}); s.listen(PORT, '127.0.0.1', () => r(s)); });
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];
const BK = JSON.parse(fs.readFileSync(BACKUP, 'utf8')); const st = typeof BK.aura === 'string' ? JSON.parse(BK.aura) : BK.aura;
st.tradingMode = MODE; ['dcThreshold', 'agentMemories', 'tradeContextMemory'].forEach(k => delete st[k]);   // sous la limite du localStorage du bac à sable (6,4 Mo → 3,1 Mo) ; l'accueil n'en lit rien
const init = `(() => { try { if (!sessionStorage.getItem('__c')) { localStorage.clear(); localStorage.setItem('nexus_state_v2', ${JSON.stringify(JSON.stringify(st))});
  localStorage.setItem('aura_highwater_cycle', '${Number(st.cycle) || 0}'); localStorage.setItem('aura_current_trade_mode', '${MODE}'); localStorage.setItem('aura_synchro', 'non'); localStorage.setItem('nexus_bars_state', 'closed');
  ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); sessionStorage.setItem('__c', '1'); } } catch (e) {} })();`;

(async () => {
  const server = await serve();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  await ctx.addInitScript(init);
  const page = await ctx.newPage(); const perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'load', timeout: 180000 });
  for (let i = 0; i < 900; i++) { if (await page.evaluate(() => !!(window._stateReady && typeof S !== 'undefined' && S.agents && S.agents.length && S.walletStore)).catch(() => false)) break; await page.waitForTimeout(200); }
  await page.waitForTimeout(6000);
  const pose = async () => page.evaluate((R) => { try { S.reelBitvavo = R; } catch (e) {} }, REEL);
  await pose(); await page.evaluate(() => { window.showToast = function () {}; document.querySelectorAll('.toast, #toast, .toast-container').forEach(e => e.remove()); });
  await page.evaluate((m) => { try { if (S.tradingMode !== m && typeof switchTradingMode === 'function') switchTradingMode(m); } catch (e) {}
    goPage(0, null, document.getElementById('nav0')); document.getElementById('page0').scrollTop = 0; try { renderHome(); } catch (e) {} }, MODE);
  await page.waitForTimeout(4000); await pose(); await page.evaluate(() => { try { renderHome(); } catch (e) {} try { renderPairPnl(); } catch (e) {} }); await page.waitForTimeout(2500);
  const info = await page.evaluate(() => ({ pf: S.walletStore && Object.keys(S.walletStore).map(k => k + ':' + Math.round(S.walletStore[k].portfolio)), paires: Object.keys(PAIRS).length, mode: S.tradingMode, h: document.getElementById('page0').scrollHeight, vh: document.getElementById('page0').clientHeight, hero: (document.getElementById('heroVal') || {}).textContent }));
  console.log('AVANT', JSON.stringify(info));
  await page.screenshot({ path: path.join(OUT, NOM + '-avant.png') });
  const long = async (suf) => { const hh = await page.evaluate(() => { const p = document.getElementById('page0'); p.scrollTop = 0; return p.scrollHeight - p.clientHeight; }); await page.setViewportSize({ width: W, height: H + hh }); await page.waitForTimeout(1500); await page.screenshot({ path: path.join(OUT, NOM + '-' + suf + '-long.png') }); await page.setViewportSize({ width: W, height: H }); await page.waitForTimeout(800); };
  if (A.long) await long('avant');
  // la maquette
  await page.addStyleTag({ content: fs.readFileSync(path.join(__dirname, A.css || 'maquette-accueil.css'), 'utf8') });
  await page.addScriptTag({ content: fs.readFileSync(path.join(__dirname, A.js || 'maquette-accueil.js'), 'utf8') });
  await page.waitForTimeout(3000); await pose(); await page.evaluate(() => (window._accNowRender && window._accNowRender(), window._mqv2 && window._mqv2())); await page.waitForTimeout(800);
  const apres = await page.evaluate(() => {
    const p = document.getElementById('page0'); p.scrollTop = 0;
    const vis = e => { const cs = getComputedStyle(e), r = e.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
    let petits = 0; document.querySelectorAll('#page0 *').forEach(e => { if (vis(e) && [...e.childNodes].some(x => x.nodeType === 3 && x.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 11) petits++; });
    const deb = [...document.querySelectorAll('#page0 *')].filter(e => vis(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible').length;
    const nav = document.querySelector('.bottom-nav, nav.bottom-nav, #bottomNav') || document.getElementById('nav0').parentElement;
    const navTop = nav.getBoundingClientRect().top, bas = (document.getElementById('accNow') || document.getElementById('accArgent')).getBoundingClientRect().bottom;
    return { h: p.scrollHeight, vh: p.clientHeight, petits, deb, tientSurUnEcran: bas <= navTop, bas: Math.round(bas), navTop: Math.round(navTop), largeur: document.documentElement.scrollWidth, texte: (document.getElementById('accNow') || document.getElementById('page0')).innerText.slice(0, 600) };
  });
  console.log('APRES', JSON.stringify(apres, null, 1));
  await page.screenshot({ path: path.join(OUT, NOM + '-apres.png') });
  if (A.long) await long('apres');
  await page.evaluate(() => { const p = document.getElementById('page0'); p.scrollTop = p.scrollHeight; }); await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, NOM + '-apres-bas.png') });
  console.log('ERREURS', JSON.stringify(perr));
  await ctx.close(); await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
