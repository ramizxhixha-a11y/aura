// rejeu/sonde_reel_briques.js — [GO RÉEL BRIQUES · 11/12/2026] la VRAIE page (tablette 800 × 1 280), écran RE, statut Bitvavo réel du 11/12 (*app*) posé dans
// S.reelBitvavo : AVANT (code de main 2ce90c2) / APRÈS — texte des briques de « Mon argent », « Mes paires », « Comptes », « Derniers trades » + captures.
// Usage : NODE_PATH=serveur/node_modules node rejeu/sonde_reel_briques.js --root . --avant <copie du code d'avant>
//   (un seul navigateur, les deux passes l'une après l'autre — CLAUDE.md règle 8 ; page locale, réseau coupé, rien n'est écrit sur la tablette ni sur le serveur)
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
if (!A.avant) { console.error('--avant <dossier> requis'); process.exit(2); }
const NEW = path.resolve(A.root || '.'), OLD = path.resolve(A.avant), OUT = path.join(NEW, 'rejeu/out');
fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const serve = (ROOT, PORT) => new Promise(r => { const s = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}); s.listen(PORT, '127.0.0.1', () => r(s)); });
// statut lu sur l'app le 11/12/2026 01:06 UTC (aura_lire S reelBitvavo) ; + prix USDC-EUR (absent du serveur 20261210a) posé ici à (222,15 − 81) ÷ 151,988698, le prix que le serveur a dû prendre pour sa valeur
const LIVE = { v: '20261210a', t: 1796951181547, lie: true, empreinte: '49f496', arme: true, armeAt: 1796688388306, K: { eur: 220, t: 1796688388306 }, mises: { USDC: 21.6, EUR: 19.9 },
  soldes: { EUR: 81, USDC: 151.988698 }, soldesAt: 1796951161448, valeur: 222.15, pos: {},
  journal: [{ quoi: 'clé liée', ok: true, t: 1796688307666 }, { quoi: 'armer : euros → USDC', m: 'USDC-EUR', side: 'buy', montant: '140.00', ok: true, base: 151.988698, quote: 140, statut: 'filled', t: 1796688388240 }, { quoi: 'armé', ok: true, K: 220, t: 1796688388306 }],
  err: null, errReseau: null, essai: null, auto: true, ip: '5.222.69.110', kMin: 88, essaiEur: 6, usdcEur: 0.928684, prix: {}, prixAt: 1796951161448, bilan: {}, ventes: [] };
const IDS = ['heroVal', 'heroUsd', 'heroPnlBadge', 'qCycleBadge', 'capBarPct', 'capStaked', 'capFree', 'capMax', 'globalPnlUsd', 'globalPnlTrades', 'globalPnlReel', 'globalPnlToday',
  'pb_usd_BTC_USDT', 'pb_meta_BTC_USDT', 'pb_meta_EUR_USDT', 'cashVal', 'tradVal', 'ownFundsVal', 'levBorrowedSub', 'tradeCountMobile', 'mobileTradeList'];
const init = `(() => { try { if (!sessionStorage.getItem('__c')) { localStorage.clear(); localStorage.setItem('aura_current_trade_mode', 'real'); sessionStorage.setItem('__c', '1'); } } catch (e) {} })();`;

async function passe(browser, ROOT, PORT, nom) {
  const server = await serve(ROOT, PORT), r = { nom };
  const ctx = await browser.newContext({ viewport: { width: 800, height: 1280 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-X210) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' });
  await ctx.route('**/*', q => (q.request().url().startsWith('http://127.0.0.1:' + PORT) ? q.continue() : q.abort())); await ctx.addInitScript(init);
  const page = await ctx.newPage(), perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 600; i++) { if (await page.evaluate(() => !!(window._stateReady && typeof S !== 'undefined' && S.walletStore)).catch(() => false)) break; await page.waitForTimeout(200); }
  await page.waitForTimeout(4000);
  r.doc = await page.evaluate(() => { const x = document.querySelector('script[src*="?v="]'); return x ? (x.getAttribute('src').match(/\?v=(\w+)/) || [])[1] : null; });
  r.mode0 = await page.evaluate(() => S.tradingMode);
  // l'écran sur le RE (vraie bascule de la page) puis le statut Bitvavo réel, comme le lien direct le pose
  for (let i = 0; i < 3; i++) { if (await page.evaluate(() => S.tradingMode === 'real')) break; await page.evaluate(() => { try { window.cycleTradeMode(); } catch (e) {} }); await page.waitForTimeout(2500); }
  await page.evaluate(st => { S.reelBitvavo = st; }, LIVE);
  await page.waitForTimeout(2000);
  await page.evaluate(() => { try { if (window._auraReel) window._auraReel.peindre(); } catch (e) {} try { renderHome(); renderPairPnl(); } catch (e) {} });
  await page.waitForTimeout(500);
  r.mode = await page.evaluate(() => S.tradingMode);
  r.briques = await page.evaluate(ids => { const o = {}; ids.forEach(id => { const e = document.getElementById(id); o[id] = e ? e.textContent.replace(/\s+/g, ' ').trim().slice(0, 160) : null; });
    const v = document.getElementById('heroVal'), u = document.getElementById('heroUsd'), g = document.getElementById('globalPnlUsd');
    o._etiquettes = [v && v.previousElementSibling && v.previousElementSibling.textContent, u && u.previousElementSibling && u.previousElementSibling.textContent, g && g.previousElementSibling && g.previousElementSibling.textContent];
    o._carteAPart = !!document.getElementById('reelHero'); return o; }, IDS);
  for (const z of ['accArgent', 'accPaires']) { const e = await page.$('#' + z); if (e) await e.screenshot({ path: path.join(OUT, 'reel-briques-' + nom + '-' + z + '.png') }); }
  r.erreurs = perr;
  await ctx.close(); server.close(); return r;
}
(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  try {
    const R = [];
    R.push(await passe(browser, OLD, 8731, 'avant'));
    R.push(await passe(browser, NEW, 8732, 'apres'));
    fs.writeFileSync(path.join(OUT, 'reel-briques.json'), JSON.stringify(R, null, 1));
    R.forEach(r => { console.log('══ ' + r.nom + ' · jeton ' + r.doc + ' · mode ' + r.mode0 + ' → ' + r.mode + ' · erreurs de page ' + r.erreurs.length + (r.erreurs.length ? ' ' + JSON.stringify(r.erreurs) : ''));
      Object.keys(r.briques).forEach(k => console.log('   ' + k + ' : ' + JSON.stringify(r.briques[k]))); });
  } finally { await browser.close(); }
})();
