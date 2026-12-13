// rejeu/sonde_carte_pastilles.js — [GO CARTE PASTILLES · 13/12/2026] vraie page, AVANT / APRÈS, aux tailles des écrans de Rams
// (téléphone 411 × 805, dpr 2,63 ; tablette 686 × 1 073, dpr 1,75 — fiches aura_ecrans du 13/12).
// Usage : node rejeu/sonde_carte_pastilles.js --root . --avant <copie du code d'avant go carte pastilles (e598e98)> [--out <dossier>]
//   (un seul navigateur, les versions l'une après l'autre — CLAUDE.md règle 8 ; page locale, réseau coupé hors 127.0.0.1, rien n'est écrit nulle part)
// Mesure, sur les cartes paires de l'accueil (volet « Paramètres & Analyse détaillée » ouvert), avec une variation 24 h longue (−12,34 %) :
//   1. la pastille 24 h et la pastille jaune (score des agents) ne se chevauchent pas · 2. la pastille 24 h n'est pas coupée (scrollWidth ≤ clientWidth)
//   3. ni l'une ni l'autre ne chevauche le nom de la paire · 4. les deux restent dans la carte · 5. aucune erreur de page.
// Témoin : l'AVANT doit montrer le chevauchement (sinon la mesure ne voit rien — CLAUDE.md 10).
// [GO VOTE CARTE · 13/12/2026] + la pastille jaune = la décision des bots de CETTE paire (ps._bd posé comme le serveur le porte) ; témoin : l'avant
//   montrait le même chiffre sur toutes les cartes.
// [GO SIGMA CARTE · 13/12/2026] + la pastille σ = σ / μ des 20 dernières clôtures de la paire (avant : ps.atr jamais écrit → « ~0.00% σ » partout).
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
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok, det }); console.log((ok ? '  OK ' : '  !! ') + nom + (ok ? '' : '  → ' + JSON.stringify(det).slice(0, 600))); };

async function mesure(browser, ROOT, PORT, ecran, tag) {
  const srv = await serve(ROOT, PORT);
  const ctx = await browser.newContext({ viewport: ecran.viewport, deviceScaleFactor: ecran.dpr, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-T575) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  const page = await ctx.newPage(); const perr = [];
  page.on('pageerror', e => { if (perr.length < 20) perr.push(String(e && e.message || e).slice(0, 200)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 600; i++) { if (await page.evaluate(() => !!document.getElementById('ac2_pnl24_BTC_USDT')).catch(() => false)) break; await page.waitForTimeout(200); }
  // volet des cartes ouvert, variation 24 h longue sur toutes les paires, puis deux rendus
  await page.evaluate(() => {
    try { const b = document.getElementById('paramBar'); if (b && !b.classList.contains('open') && typeof toggleBar === 'function') toggleBar('param'); } catch (e) {}
    try { Object.keys(S.pairStates).forEach((p, i) => { S.pairStates[p].pnl24h = i % 2 ? -12.34 : 8.07; }); } catch (e) {}
    // [GO VOTE CARTE · 13/12/2026] décisions des bots posées comme le serveur les porte (12b ps._bd) : BTC −0,0765 (6 bots sur 10), ETH +0,4, XRP en repli
    try { const B = {}; ['exec_bot_v1','risk_bot_v1','arb_bot_v1','scalper_bot_v1','fiscal_bot_v1','dca_bot_v1','rescue_bot_v1','rebalance_bot_v1','smart_sizer_v1','fib_bot_v1'].forEach(b => { B[b] = { V: 0, o: 0, W: 0 }; });
      S.pairStates['BTC/USDT']._bd = { t: Date.now(), C: -0.0765, anc: -0.007, n: 6, den: 2.28, bots: B };
      S.pairStates['ETH/USDT']._bd = { t: Date.now(), C: 0.4, anc: 0.1, n: 7, den: 2.1, bots: B };
      S.pairStates['XRP/USDT']._bd = { t: Date.now(), C: null, anc: 0.02, n: 0, den: 0, repli: 1, bots: B }; } catch (e) {}
    try { renderActionsGrid(); renderActionsGrid(); } catch (e) {}
  });
  await page.waitForTimeout(2500);
  const m = await page.evaluate(() => {
    try { renderActionsGrid(); } catch (e) {}   // rendu et mesure dans le même tour : les bougies AA bougent toutes les quelques secondes
    const ov = (a, b) => !(a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5);
    const inn = (a, c) => a.left >= c.left - 0.5 && a.right <= c.right + 0.5 && a.top >= c.top - 0.5 && a.bottom <= c.bottom + 0.5;
    return Object.keys(PAIRS).map(p => {
      const k = p.replace('/', '_');
      const card = document.getElementById('ac2_' + k), p24 = document.getElementById('ac2_pnl24_' + k), sig = document.getElementById('ac2_sig_' + k);
      const name = card && card.querySelector('.ac-pair-name');
      if (!card || !p24 || !sig || !name) return { p, manque: true };
      const rc = card.getBoundingClientRect(), r24 = p24.getBoundingClientRect(), rs = sig.getBoundingClientRect(), rn = name.getBoundingClientRect();
      const vol = document.getElementById('ac2_vol_' + k), ps = S.pairStates[p];
      let attendu = null; try { const sd = calcStdDev(ps.candles); attendu = sd ? '~' + (sd.cv * 100 >= 0.1 ? (sd.cv * 100).toFixed(2) : (sd.cv * 100).toFixed(3)) + '% σ' : '— σ'; } catch (e) {}
      return { p, texte24: p24.textContent.trim(), texteSig: sig.textContent.trim(), clsSig: sig.className, titreSig: sig.title || '', texteVol: vol ? vol.textContent.trim() : null, attenduVol: attendu, visible: rc.width > 0,
        chevauche: ov(r24, rs), coupe24: p24.scrollWidth > p24.clientWidth + 1, surNom: ov(r24, rn) || ov(rs, rn),
        horsCarte: !(inn(r24, rc) && inn(rs, rc)), largeurCarte: Math.round(rc.width) };
    });
  });
  const shot = OUT ? path.join(OUT, `carte-btc-${tag}-${ecran.nom}.png`) : null;
  if (shot) { const c = await page.$('#ac2_BTC_USDT'); if (c) { await c.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); await c.screenshot({ path: shot }); } }
  await ctx.close(); await new Promise(r => srv.close(r));
  return { m, perr };
}

(async () => {
  const browser = await chromium.launch();
  let port = 8991;
  for (const ecran of ECRANS) {
    console.log(`\n${ecran.nom} ${ecran.viewport.width}×${ecran.viewport.height}`);
    const av = await mesure(browser, OLD, port++, ecran, 'avant');
    const ap = await mesure(browser, NEW, port++, ecran, 'apres');
    const nb = (x, k) => x.m.filter(c => c[k]).length;
    R(`${ecran.nom} · témoin : AVANT, les pastilles se chevauchent ou la 24 h est coupée (${nb(av, 'chevauche')} chevauchées, ${nb(av, 'coupe24')} coupées / ${av.m.length})`, nb(av, 'chevauche') + nb(av, 'coupe24') > 0, av.m.slice(0, 2));
    R(`${ecran.nom} · les ${ap.m.length} cartes de la page visibles (page sans backup : paires par défaut)`, ap.m.length >= 8 && ap.m.every(c => !c.manque && c.visible), ap.m.filter(c => c.manque || !c.visible));
    R(`${ecran.nom} · APRÈS : aucune pastille sur l'autre`, nb(ap, 'chevauche') === 0, ap.m.filter(c => c.chevauche));
    R(`${ecran.nom} · APRÈS : 24 h jamais coupée`, nb(ap, 'coupe24') === 0, ap.m.filter(c => c.coupe24));
    R(`${ecran.nom} · APRÈS : rien sur le nom de la paire`, nb(ap, 'surNom') === 0, ap.m.filter(c => c.surNom));
    R(`${ecran.nom} · APRÈS : les deux pastilles dans la carte`, nb(ap, 'horsCarte') === 0, ap.m.filter(c => c.horsCarte));
    R(`${ecran.nom} · APRÈS : textes (BTC) « ${(ap.m[0] || {}).texteSig} » et « ${(ap.m[0] || {}).texte24} »`, true);
    const sg = (x, p) => (x.m.find(c => c.p === p) || {});
    R(`${ecran.nom} · TÉMOIN vote : AVANT, la pastille jaune est la même sur toutes les cartes (« ${sg(av, 'BTC/USDT').texteSig} »)`, new Set(av.m.map(c => c.texteSig)).size === 1, av.m.map(c => c.texteSig));
    R(`${ecran.nom} · APRÈS : BTC = décision des bots de BTC « −0.08 » en rouge`, sg(ap, 'BTC/USDT').texteSig === '-0.08' && /pill-down/.test(sg(ap, 'BTC/USDT').clsSig) && /6 bot\(s\) sur 10/.test(sg(ap, 'BTC/USDT').titreSig), sg(ap, 'BTC/USDT'));
    R(`${ecran.nom} · APRÈS : ETH = « +0.40 » en vert`, sg(ap, 'ETH/USDT').texteSig === '+0.40' && /pill-up/.test(sg(ap, 'ETH/USDT').clsSig), sg(ap, 'ETH/USDT'));
    R(`${ecran.nom} · APRÈS : XRP en repli = « — », dit dans le titre`, sg(ap, 'XRP/USDT').texteSig === '—' && /décision d'avant/.test(sg(ap, 'XRP/USDT').titreSig), sg(ap, 'XRP/USDT'));
    // [GO SIGMA CARTE · 13/12/2026] la pastille σ = la volatilité mesurée de la paire (08 calcStdDev sur ps.candles) ; témoin : l'avant = « ~0.00% σ » partout
    R(`${ecran.nom} · TÉMOIN σ : AVANT, « ~0.00% σ » sur toutes les cartes`, av.m.every(c => c.texteVol === '~0.00% σ'), av.m.map(c => c.texteVol));
    R(`${ecran.nom} · APRÈS : σ de chaque carte = σ / μ des 20 dernières clôtures de SA paire`, ap.m.every(c => c.texteVol && c.texteVol === c.attenduVol), ap.m.map(c => [c.p, c.texteVol, c.attenduVol]));
    R(`${ecran.nom} · APRÈS : σ différent d'une paire à l'autre, jamais 0,00 % (BTC « ${sg(ap, 'BTC/USDT').texteVol} »)`, new Set(ap.m.map(c => c.texteVol)).size > 1 && ap.m.every(c => c.texteVol !== '~0.00% σ' && c.texteVol !== '~0.000% σ'), ap.m.map(c => c.texteVol));
    R(`${ecran.nom} · APRÈS : 0 erreur de page`, ap.perr.length === 0, ap.perr);
  }
  await browser.close();
  const ko = res.filter(r => !r.ok).length;
  console.log(`\n${ko ? '❌' : '✅'} ${res.length - ko}/${res.length}`);
  if (OUT) fs.writeFileSync(path.join(OUT, 'resultat.json'), JSON.stringify(res, null, 1));
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
