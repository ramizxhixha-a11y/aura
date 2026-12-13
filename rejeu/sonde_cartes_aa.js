// rejeu/sonde_cartes_aa.js — [GO CARTES AA · 13/12/2026] vraie page, AVANT / APRÈS, aux tailles des écrans de Rams
// (téléphone 411 × 805, dpr 2,63 ; tablette 686 × 1 073, dpr 1,75 — fiches aura_ecrans du 13/12).
// Usage : node rejeu/sonde_cartes_aa.js --root . --avant <copie du code d'avant go cartes AA (797951e)> [--out <dossier>]
//   (un seul navigateur, les versions l'une après l'autre — CLAUDE.md règle 8 ; page locale, réseau coupé hors 127.0.0.1, rien n'est écrit nulle part)
// Rams (13/12 15:15) : « HOLD … pourquoi 40 trades par jour max ? » · « Top 3 agents, pourquoi pas plus, figés, 0.00 tout à droite » · « la courbe :
// pas assez fluide, 20P cela correspond à quoi ». Mesures :
//   1. PLAFOND DU JOUR (10e4 _behavGateForOpen, régime CALM, 40 ouvertures du jour) : la décision des BOTS (12b _bdTient) n'est plus refusée ; une
//      décision qui n'est pas la leur, ou la règle débranchée, l'est toujours. Témoin : l'AVANT refuse la décision des bots (la mesure voit la différence).
//   2. BARRE « Bots » : tous les bots de la paire (ps._bd.bots, posé comme le serveur le porte), rangés par poids × vote, ▲ / ▼ à droite, différente
//      d'une paire à l'autre, dans la carte. Témoin : l'AVANT montre la même barre (3 analystes) sur toutes les cartes.
//   3. COURBE : plus de « 20P » ; ligne en clair ; un prix qui bouge est peint à la trame suivante de l'écran (liste des fonctions de la trame lue dans
//      le 19c de chaque version). Témoin : l'AVANT ne repeint pas la courbe à cette trame.
//   4. 0 erreur de page.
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

// votes des bots posés comme le serveur les porte (12b ps._bd) — BTC : relevé de l'app (AA, 13/12 14:18 UTC) ; ETH : tous vendeurs ; XRP : repli
const BOTS = ['exec_bot_v1','risk_bot_v1','arb_bot_v1','scalper_bot_v1','fiscal_bot_v1','dca_bot_v1','rescue_bot_v1','rebalance_bot_v1','smart_sizer_v1','fib_bot_v1'];
const BD_BTC = { exec_bot_v1: { V: 0, o: 0, W: 0 }, risk_bot_v1: { V: 0.1084, o: 1, W: 0.1895 }, arb_bot_v1: { V: -0.4, o: -1, W: 0.1101 }, scalper_bot_v1: { V: 0, o: 0, W: 0.0948 },
  fiscal_bot_v1: { V: 0.1585, o: 1, W: 0.5983 }, dca_bot_v1: { V: 0, o: 0, W: 0 }, rescue_bot_v1: { V: 0, o: 0, W: 0 }, rebalance_bot_v1: { V: 0, o: 0, W: 0.3081 },
  smart_sizer_v1: { V: 0, o: 0, W: 0.7539 }, fib_bot_v1: { V: 0, o: 0, W: 0, muet: 1 } };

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
  const T1 = trame1(ROOT);
  const m = await page.evaluate(({ BD_BTC, BOTS, T1 }) => {
    const out = { mode: S.tradingMode, t1: T1 };
    try { const b = document.getElementById('paramBar'); if (b && !b.classList.contains('open') && typeof toggleBar === 'function') toggleBar('param'); } catch (e) {}
    // ── 1. plafond du jour ──
    try {
      const regAvant = window.detectMarketRegime, tientAvant = window._bdTient, bdAvant = S.bdRegle;   // S.bdRegle remis tel quel à la fin (absent d'une page neuve : posé le temps de la mesure)
      const sauve = {}; Object.keys(S.pairStates).forEach(p => { sauve[p] = S.pairStates[p].trades; });
      window.detectMarketRegime = () => 'calm';
      const now = Date.now(), pairs = Object.keys(S.pairStates);
      pairs.forEach(p => { S.pairStates[p].trades = []; });
      for (let i = 0; i < 40; i++) S.pairStates[pairs[i % pairs.length]].trades.push({ type: 'open', side: 'buy', stakeUsdt: 10, ts: now - i });   // 40 ouvertures du jour, non marquées (après l'heure de transition de 10e4 : la page vient d'être chargée)
      window._bdTient = () => true; S.bdRegle = Object.assign({ v: 1 }, bdAvant || {}, { on: 1 });
      const vBots = _behavGateForOpen('BTC/USDT');
      window._bdTient = () => false;
      const vPasBots = _behavGateForOpen('BTC/USDT');
      window._bdTient = tientAvant; S.bdRegle = Object.assign({ v: 1 }, bdAvant || {}, { on: 0 });   // la VRAIE réponse de 12b (actif() : règle débranchée → non)
      const vOff = _behavGateForOpen('BTC/USDT');
      out.plafond = { bots: { veto: vBots.veto, reason: vBots.reason, dayCap: String(vBots.dayCap) }, pasBots: { veto: vPasBots.veto, reason: vPasBots.reason }, off: { veto: vOff.veto } };
      // l'ouverture marquée : une entrée « open » écrite par 09c pendant que les bots tiennent la décision porte bot = 'commun' (lu dans le code exécuté :
      // la même expression que 09c, évaluée par la page)
      out.marque = (typeof _behavParBots === 'function') ? (() => { window._bdTient = () => true; S.bdRegle = Object.assign({ v: 1 }, bdAvant || {}, { on: 1 }); return _behavParBots('BTC/USDT'); })() : null;
      window.detectMarketRegime = regAvant; window._bdTient = tientAvant; S.bdRegle = bdAvant;
      Object.keys(sauve).forEach(p => { S.pairStates[p].trades = sauve[p]; });
    } catch (e) { out.plafondErr = String(e && e.message || e); }
    // ── 2. barre des bots ──
    try {
      const eth = {}; BOTS.forEach((b, i) => { eth[b] = i < 6 ? { V: -0.3, o: -1, W: 0.2 + i / 10 } : { V: 0, o: 0, W: 0 }; });
      S.pairStates['BTC/USDT']._bd = { t: Date.now(), C: 0.0347, anc: 0.0749, n: 3, den: 2.0547, bots: BD_BTC };
      S.pairStates['ETH/USDT']._bd = { t: Date.now(), C: -0.3, anc: -0.1, n: 6, den: 3.5, bots: eth };
      const rep = {}; BOTS.forEach(b => { rep[b] = { V: 0, o: 0, W: 0 }; });
      S.pairStates['XRP/USDT']._bd = { t: Date.now(), C: null, anc: 0.02, n: 0, den: 0, repli: 1, bots: rep };
      renderActionsGrid(); renderActionsGrid();
      const inn = (a, c) => a.left >= c.left - 0.5 && a.right <= c.right + 0.5 && a.top >= c.top - 0.5 && a.bottom <= c.bottom + 0.5;
      out.barres = Object.keys(PAIRS).map(p => {
        const k = p.replace('/', '_'), card = document.getElementById('ac2_' + k), dots = document.getElementById('ac2_agdots_' + k), sc = document.getElementById('ac2_agscore_' + k), bar = document.getElementById('ac2_agbar_' + k);
        if (!card || !dots || !sc || !bar) return { p, manque: true };
        const rc = card.getBoundingClientRect(), ds = [...dots.querySelectorAll('.ac-agent-dot')];
        return { p, n: ds.length, emojis: ds.map(d => d.textContent).join(''), pales: ds.filter(d => d.classList.contains('ac-bot-leger')).length, score: sc.textContent.trim(),
          label: (bar.querySelector('.ac-agents-bar-label') || {}).textContent, titre: bar.title || '', dansCarte: ds.every(d => inn(d.getBoundingClientRect(), rc)) && inn(sc.getBoundingClientRect(), rc),
          coupe: ds.some(d => d.getBoundingClientRect().width < 4) };
      });
    } catch (e) { out.barresErr = String(e && e.message || e); }
    // ── 3. la courbe ──
    try {
      const sp = document.getElementById('ac2_spark_BTC_USDT'), box = sp && sp.closest('.action-card');
      out.tag20P = !!(box && [...box.querySelectorAll('.ac-sparkline-tag')].some(e => e.textContent.trim() === '20P'));
      const lbl = document.getElementById('ac2_sparklbl_BTC_USDT'), chg = document.getElementById('ac2_sparkchg_BTC_USDT');
      try { if (typeof ac2UpdateXInd === 'function') ac2UpdateXInd('BTC/USDT'); } catch (e) {}
      out.label = lbl ? lbl.textContent : null; out.chg = chg ? chg.textContent : null;
      const ps = S.pairStates['BTC/USDT'], c0 = ps.candles[ps.candles.length - 1].c, p0 = ps.price;
      const avant = sp.toDataURL();
      ps.price = c0 * 1.01;   // le prix bouge de +1 % (même tour : aucune bougie, aucun battement entre les deux images)
      T1.forEach(n => { try { if (typeof window[n] === 'function') window[n](); } catch (e) {} });
      const apres = sp.toDataURL();
      out.repeinte = avant !== apres;
      out.sigFinitPrix = !!(sp._auraSig && sp._auraSig.endsWith(',' + String(c0 * 1.01)));
      out.chgApres = chg ? chg.textContent : null;
      ps.price = p0;
    } catch (e) { out.courbeErr = String(e && e.message || e); }
    return out;
  }, { BD_BTC, BOTS, T1 });
  const shot = OUT ? path.join(OUT, `carte-btc-${tag}-${ecran.nom}.png`) : null;
  if (shot) { const c = await page.$('#ac2_BTC_USDT'); if (c) { await c.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); await c.screenshot({ path: shot }); } }
  await ctx.close(); await new Promise(r => srv.close(r));
  return { m, perr };
}

(async () => {
  const browser = await chromium.launch();
  let port = 9031;
  for (const ecran of ECRANS) {
    console.log(`\n${ecran.nom} ${ecran.viewport.width}×${ecran.viewport.height}`);
    const av = await mesure(browser, OLD, port++, ecran, 'avant');
    const ap = await mesure(browser, NEW, port++, ecran, 'apres');
    const a = av.m, b = ap.m, bar = (x, p) => ((x.barres || []).find(c => c.p === p) || {});
    R(`${ecran.nom} · page en AA (mode ${b.mode}), mesures sans erreur`, b.mode === 'sim' && !b.plafondErr && !b.barresErr && !b.courbeErr && !a.plafondErr, [b.plafondErr, b.barresErr, b.courbeErr, a.plafondErr]);
    // 1. plafond du jour
    R(`${ecran.nom} · TÉMOIN plafond : AVANT, 40 ouvertures en CALM → la décision des BOTS refusée (« ${(a.plafond || {}).bots && a.plafond.bots.reason} »)`, a.plafond && a.plafond.bots.veto === true, a.plafond);
    R(`${ecran.nom} · APRÈS : la décision des bots n'est plus refusée par le plafond du jour (plafond ${b.plafond && b.plafond.bots.dayCap})`, b.plafond && b.plafond.bots.veto === false && b.plafond.bots.dayCap === 'Infinity', b.plafond);
    R(`${ecran.nom} · APRÈS : une décision qui n'est pas celle des bots garde le plafond (40 en CALM)`, b.plafond && b.plafond.pasBots.veto === true && /max 40/.test(b.plafond.pasBots.reason || ''), b.plafond);
    R(`${ecran.nom} · APRÈS : règle bots / disciples débranchée (S.bdRegle.on = 0) → 12b _bdTient répond non → refus comme avant`, b.plafond && b.plafond.off.veto === true, b.plafond);
    R(`${ecran.nom} · APRÈS : l'ouverture des bots est reconnue pour la marque « commun » de 09c (_behavParBots)`, b.marque === true, b.marque);
    // 2. barre des bots
    R(`${ecran.nom} · TÉMOIN barre : AVANT, la même barre sur toutes les cartes (« ${bar(a, 'BTC/USDT').emojis} ${bar(a, 'BTC/USDT').score} »)`, new Set((a.barres || []).map(c => c.emojis + c.score)).size === 1, (a.barres || []).slice(0, 3));
    const bb = bar(b, 'BTC/USDT');
    R(`${ecran.nom} · APRÈS : BTC = les 10 bots, rangés par poids × vote (« ${bb.emojis} »), ▲2 ▼1, 4 pâles (ne pèsent pas)`, bb.n === 10 && bb.emojis.startsWith('💎⚖️🛡️') && bb.score === '▲2 ▼1' && bb.pales === 4, bb);
    R(`${ecran.nom} · APRÈS : ETH = « ▲0 ▼6 », XRP (repli) dit dans le titre`, bar(b, 'ETH/USDT').score === '▲0 ▼6' && /décision d'avant/.test(bar(b, 'XRP/USDT').titre), [bar(b, 'ETH/USDT'), bar(b, 'XRP/USDT').titre]);
    R(`${ecran.nom} · APRÈS : barre « Bots », dans la carte, rien de coupé, sur toutes les cartes`, (b.barres || []).length >= 8 && b.barres.every(c => !c.manque && c.label === 'Bots' && c.dansCarte && !c.coupe), (b.barres || []).filter(c => c.manque || !c.dansCarte || c.coupe));
    // 3. courbe
    R(`${ecran.nom} · TÉMOIN courbe : AVANT, « 20P » sur la courbe et pas repeinte à la trame où le prix bouge`, a.tag20P === true && a.repeinte === false, { tag: a.tag20P, rep: a.repeinte, t1: a.t1 });
    R(`${ecran.nom} · APRÈS : plus de « 20P », ligne en clair « ${b.label} » (${b.chg})`, b.tag20P === false && /^Prix · 20 bougies/.test(b.label || '') && /%$/.test(b.chg || ''), { tag: b.tag20P, label: b.label, chg: b.chg });
    R(`${ecran.nom} · APRÈS : le prix bouge → courbe repeinte à la trame suivante, prix en direct au bout (${b.chg} → ${b.chgApres})`, b.repeinte === true && b.sigFinitPrix === true && b.chgApres !== b.chg, { rep: b.repeinte, sig: b.sigFinitPrix, t1: b.t1 });
    R(`${ecran.nom} · APRÈS : 0 erreur de page`, ap.perr.length === 0, ap.perr);
  }
  await browser.close();
  const ko = res.filter(r => !r.ok).length;
  console.log(`\n${ko ? '❌' : '✅'} ${res.length - ko}/${res.length}`);
  if (OUT) fs.writeFileSync(path.join(OUT, 'resultat.json'), JSON.stringify(res, null, 1));
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
