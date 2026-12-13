// rejeu/sonde_aa_reelle.js — [GO AA RÉELLE · 13/12/2026] vraie page, AVANT / APRÈS, aux tailles des écrans de Rams
// (téléphone 411 × 805, dpr 2,63 ; tablette 686 × 1 073, dpr 1,75 — fiches aura_ecrans du 13/12).
// Usage : node rejeu/sonde_aa_reelle.js --root . --avant <copie du code d'avant go AA réelle (5cf5f0a)> [--out <dossier>]
//   (un seul navigateur, les versions l'une après l'autre — CLAUDE.md règle 8 ; page locale, réseau coupé hors 127.0.0.1, rien n'est écrit nulle part)
// Rams (13/12 16:17) : « pourquoi bougies inventées, pourquoi pas des bougies réelles » · « bougies de 5 min à 24 h, celles où les bots décident » ·
// « un 0 vert avec flèche … je préfère jaune quand c'est neutre ». Mesures : l'AA lit les vraies bougies au pas du RE (plus de bougie fabriquée) ;
// libellé de la courbe = ce pas ; ▲ vert / ▼ rouge, 0 en jaune ; bot neutre jaune ; pastille 0.00 jaune ; 0 erreur. Témoins : l'avant.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
if (!A.avant) { console.error('--avant <dossier> requis'); process.exit(2); }
const NEW = path.resolve(A.root || '.'), OLD = path.resolve(A.avant), OUT = A.out || null;
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const serve = (ROOT, PORT) => new Promise(r => { const s = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}); s.listen(PORT, '127.0.0.1', () => r(s)); });
const ECRANS = [
  { nom: 'téléphone', viewport: { width: 411, height: 805 }, dpr: 2.63 },
  { nom: 'tablette', viewport: { width: 686, height: 1073 }, dpr: 1.75 },
];
// la trame 1 de l'écran (19c RENDUS : [0, 1, [...]]) de CETTE version — lue dans son code, pas recopiée
function trame1(ROOT) {
  const t = fs.readFileSync(path.join(ROOT, 'js/19c-lien.js'), 'utf8');
  const m = t.match(/\[0,\s*1,\s*\[([^\]]*)\]\]/);
  return m ? m[1].split(',').map(x => x.trim().replace(/^'|'$/g, '')).filter(Boolean) : [];
}
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok, det }); console.log((ok ? '  OK ' : '  !! ') + nom + (ok ? '' : '  → ' + JSON.stringify(det).slice(0, 700))); };

async function mesure(browser, ROOT, PORT, ecran, tag) {
  const srv = await serve(ROOT, PORT);
  const ctx = await browser.newContext({ viewport: ecran.viewport, deviceScaleFactor: ecran.dpr, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-T575) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  const page = await ctx.newPage(); const perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 600; i++) { if (await page.evaluate(() => !!document.getElementById('ac2_spark_BTC_USDT') && window._stateReady === true).catch(() => false)) break; await page.waitForTimeout(200); }
  await page.waitForTimeout(1500);
  const m = await page.evaluate(() => {
    const out = { mode: S.tradingMode };
    try { const b = document.getElementById('paramBar'); if (b && !b.classList.contains('open') && typeof toggleBar === 'function') toggleBar('param'); } catch (e) {}
    // données mortes (aucune série réelle, aucun prix réel) : l'AA réelle ne décide pas (relecture séparée du 13/12) — TÉMOIN : l'avant décide quand même
    try { const pe = S.pairStates['ETH/USDT']; delete pe._aaGel; const k0 = pe.cycleTimer; resolvePairCycle('ETH/USDT', pe); out.gelMort = !!pe._aaGel; } catch (e) { out.gelErr = String(e && e.message || e); }
    // de VRAIES bougies de 5 min posées comme le flux Binance les tient (S.realCandles), BTC 48 000 → 48 600, fraîches ; le RE au pas de 5 min (*app* 13/12)
    try {
      S.realTimeframe = '5m';
      const now = Date.now(), f = 300000, t0 = Math.floor(now / f) * f;
      Object.keys(PAIRS).forEach((p, j) => {
        const base = p === 'BTC/USDT' ? 48000 : (S.pairStates[p] && S.pairStates[p].price) || 1;
        const arr = []; for (let i = 59; i >= 0; i--) { const c = base * (1 + (59 - i) * 0.0002); arr.push({ ts: t0 - i * f, o: c, h: c * 1.001, l: c * 0.999, c: c, v: 10 + i, n: 5 }); }
        S.realCandles = S.realCandles || {}; S.realCandles[p] = S.realCandles[p] || {}; S.realCandles[p]['5m'] = arr;
        try { window._rcOutlier(p, arr[arr.length - 1].c * 1.0005, now); } catch (e) {}
      });
    } catch (e) { out.injErr = String(e && e.message || e); }
    const ps = S.pairStates['BTC/USDT'];
    out.tf = (typeof _getActiveRealTimeframe === 'function') ? _getActiveRealTimeframe() : null;
    out.proj = (typeof _projectRealCandles === 'function') ? _projectRealCandles() : null;
    out.reelles = !!(ps.candles && ps.candles._real); out.derniere = ps.candles && ps.candles.length ? ps.candles[ps.candles.length - 1].c : null;
    try { delete ps._aaGel; resolvePairCycle('BTC/USDT', ps); out.gelVivant = !!ps._aaGel; } catch (e) { out.gelErr2 = String(e && e.message || e); }
    const n0 = ps.candles.length, c0 = JSON.stringify(ps.candles[ps.candles.length - 1]);
    try { _simCandleStep(); } catch (e) {}
    out.fabriquee = ps.candles.length !== n0 || JSON.stringify(ps.candles[ps.candles.length - 1]) !== c0;
    // libellé de la courbe, couleurs de la barre et de la pastille
    try {
      const B = {}; ['exec_bot_v1','risk_bot_v1','arb_bot_v1','scalper_bot_v1','fiscal_bot_v1','dca_bot_v1','rescue_bot_v1','rebalance_bot_v1','smart_sizer_v1','fib_bot_v1'].forEach((b, i) => { B[b] = i < 4 ? { V: 0.3, o: 1, W: 0.3 } : (i < 6 ? { V: 0, o: 0, W: 0.2 } : { V: 0, o: 0, W: 0 }); });
      S.pairStates['LINK/USDT']._bd = { t: Date.now(), C: 0.001, anc: 0, n: 4, den: 2, bots: B };
      renderActionsGrid(); renderActionsGrid(); if (typeof ac2UpdateXInd === 'function') ac2UpdateXInd('BTC/USDT');
      const lbl = document.getElementById('ac2_sparklbl_BTC_USDT'); out.label = lbl ? lbl.textContent : null;
      const sc = document.getElementById('ac2_agscore_LINK_USDT'), spans = sc ? [...sc.querySelectorAll('span')] : [];
      out.score = sc ? sc.textContent.trim() : null; out.couleursScore = spans.map(x => x.textContent + ':' + x.style.color);
      const dots = [...document.querySelectorAll('#ac2_agdots_LINK_USDT .ac-agent-dot')]; out.neutres = dots.filter(d => /pas de sens|ne lit rien/.test(d.title)).map(d => d.style.color);
      const sig = document.getElementById('ac2_sig_LINK_USDT'); out.pastille = sig ? sig.textContent.trim() + ' ' + sig.className : null;
    } catch (e) { out.carteErr = String(e && e.message || e); }
    return out;
  });
  // quelques battements de la vraie page en AA sur ces bougies : aucune erreur, les bougies restent réelles
  await page.waitForTimeout(6000);
  const apres = await page.evaluate(() => { const ps = S.pairStates['BTC/USDT']; return { reelles: !!(ps.candles && ps.candles._real), prix: ps.price, reel: (typeof _rcLastPrice === 'function') ? _rcLastPrice('BTC/USDT') : null, age: (typeof _rcPriceAge === 'function') ? _rcPriceAge('BTC/USDT') : null, joue: (typeof _isModeRunning === 'function') ? !!_isModeRunning('sim') : null }; }).catch(() => null);
  const shot = OUT ? path.join(OUT, `carte-link-${tag}-${ecran.nom}.png`) : null;
  if (shot) { const c = await page.$('#ac2_LINK_USDT'); if (c) { await c.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); await c.screenshot({ path: shot }); } }
  await ctx.close(); await new Promise(r => srv.close(r));
  return { m, perr, apres };
}

(async () => {
  const browser = await chromium.launch();
  let port = 9061;
  for (const ecran of ECRANS) {
    console.log(`\n${ecran.nom} ${ecran.viewport.width}×${ecran.viewport.height}`);
    const av = await mesure(browser, OLD, port++, ecran, 'avant');
    const ap = await mesure(browser, NEW, port++, ecran, 'apres');
    const a = av.m, b = ap.m;
    R(`${ecran.nom} · page en AA, vraies bougies posées, mesures sans erreur`, b.mode === 'sim' && !b.injErr && !b.carteErr, [b.injErr, b.carteErr]);
    R(`${ecran.nom} · TÉMOIN : AVANT, l'AA garde ses bougies FABRIQUÉES (projection ${a.proj}, une bougie inventée de plus à chaque pas)`, a.reelles === false && a.fabriquee === true, a);
    R(`${ecran.nom} · APRÈS : l'AA lit les VRAIES bougies de 5 min (pas « ${b.tf} », dernière clôture ${b.derniere}), plus aucune bougie fabriquée`, b.tf === '5m' && b.reelles === true && b.fabriquee === false && Math.abs(b.derniere - 48000 * (1 + 59 * 0.0002)) < 1e-6, b);
    R(`${ecran.nom} · APRÈS : 6 s de battements en AA (en play : ${ap.apres && ap.apres.joue}) — toujours les vraies bougies ; en play, prix = dernier prix réel (${ap.apres && ap.apres.prix} / ${ap.apres && ap.apres.reel})`, ap.apres && ap.apres.reelles === true && (!ap.apres.joue || Math.abs(ap.apres.prix - ap.apres.reel) < 1e-6), ap.apres);
    R(`${ecran.nom} · APRÈS : données mortes → l'AA ne décide pas (gel noté) ; vraies bougies fraîches → elle décide — TÉMOIN : l'avant ne gèle jamais`, b.gelMort === true && b.gelVivant === false && a.gelMort === false && !b.gelErr && !b.gelErr2, [b.gelMort, b.gelVivant, a.gelMort, b.gelErr, b.gelErr2]);
    R(`${ecran.nom} · TÉMOIN libellé : AVANT « ${a.label} »`, /école/.test(a.label || ''), a.label);
    R(`${ecran.nom} · APRÈS : « ${b.label} » (le pas sur lequel les bots décident)`, b.label === 'Prix · 20 bougies de 5 min', b.label);
    R(`${ecran.nom} · TÉMOIN couleurs : AVANT, « ${a.score} » d'une seule couleur, pastille « ${a.pastille} »`, (a.couleursScore || []).length === 0 && /pill-up/.test(a.pastille || ''), [a.score, a.pastille]);
    R(`${ecran.nom} · APRÈS : « ${b.score} » — ▲4 vert, ▼0 JAUNE ; bots neutres en jaune ; pastille « 0.00 » jaune`,
      JSON.stringify(b.couleursScore) === JSON.stringify(['▲4:var(--up)', '▼0:var(--gold)']) && (b.neutres || []).length > 0 && b.neutres.every(c => c === 'var(--gold)') && /^0\.00 pill pill-gold$/.test(b.pastille || ''), [b.couleursScore, b.neutres, b.pastille]);
    R(`${ecran.nom} · APRÈS : 0 erreur de page`, ap.perr.length === 0, ap.perr);
  }
  await browser.close();
  const ko = res.filter(r => !r.ok).length;
  console.log(`\n${ko ? '❌' : '✅'} ${res.length - ko}/${res.length}`);
  if (OUT) fs.writeFileSync(path.join(OUT, 'resultat.json'), JSON.stringify(res, null, 1));
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
