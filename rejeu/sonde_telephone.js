// rejeu/sonde_telephone.js — [GO ÉCRAN TÉLÉPHONE · 06/12/2026] vraie page, backup du serveur, taille du téléphone de Rams (capture du 06/12 17:33 :
// 1 080 px de large, ≈ 412 px CSS), en ÉCRAN du serveur (serveur/cerveau.json local = « serveur »). Mesure : (1) aucun bouton de l'en-tête ne sort de
// l'écran ni n'en chevauche un autre ; (2) hauteur du bandeau du serveur ; (3) texte du bandeau (gestes qui partent au serveur) ; (4) carte
// « Capital engagé » : LIBRE / MAX calculés sur l'écran (pas « $0 » quand le trading est plein). Réseau coupé hors 127.0.0.1 ; rien n'est écrit ailleurs.
// Usage : node rejeu/sonde_telephone.js --root . --backup <backup.json> [--out <dossier>] [--largeur 412]   (un seul navigateur à la fois — CLAUDE.md 8)
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
const ROOT = path.resolve(A.root || '.'), OUT = A.out || null, PORT = 8984, W = Number(A.largeur) || 412;
if (!A.backup) { console.error('--backup <fichier> manquant'); process.exit(2); }
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok, det }); console.log((ok ? '  OK ' : '  !! ') + nom + (det !== undefined ? '  → ' + JSON.stringify(det).slice(0, 500) : '')); };
(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  let BK = fs.readFileSync(A.backup); if (A.backup.endsWith('.gz')) BK = require('zlib').gunzipSync(BK);
  BK = JSON.parse(BK.toString('utf8')); const st = typeof BK.aura === 'string' ? JSON.parse(BK.aura) : BK.aura;
  const init = `(() => { try { if (!sessionStorage.getItem('__c')) { localStorage.clear(); localStorage.setItem('nexus_state_v2', ${JSON.stringify(JSON.stringify(st))});
    localStorage.setItem('aura_highwater_cycle', '${Number(st.cycle) || 0}'); localStorage.setItem('aura_current_trade_mode', 'paperReal'); localStorage.setItem('aura_synchro', 'non');
    ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); sessionStorage.setItem('__c', '1'); } } catch (e) {} })();`;
  const ctx = await browser.newContext({ viewport: { width: W, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  await ctx.addInitScript(init);
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  const page = await ctx.newPage(); const erreurs = [];
  page.on('pageerror', e => erreurs.push(String(e && e.message).slice(0, 160)));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'load' });
  await page.waitForFunction(() => window._stateReady === true, null, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(9000);
  const m = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth, sb = document.getElementById('statusBar'), r = e => e.getBoundingClientRect();
    const btn = sb ? Array.from(sb.querySelectorAll('button, #installGlobeBtn, .header-right')).filter(e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && r(e).width > 0; }) : [];
    const hors = btn.filter(e => r(e).right > vw + 0.5 || r(e).left < -0.5).map(e => e.id || e.className);
    const chev = []; for (let i = 0; i < btn.length; i++) for (let j = i + 1; j < btn.length; j++) { const a = r(btn[i]), b = r(btn[j]); if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1 && !btn[i].contains(btn[j]) && !btn[j].contains(btn[i])) chev.push([btn[i].id, btn[j].id]); }
    const bd = document.getElementById('auraCerveauBandeau'), t = id => { const e = document.getElementById(id); return e ? e.textContent.trim() : null; };
    const larg = btn.map(e => [e.id || e.className, Math.round(r(e).left), Math.round(r(e).width)]);
    return { larg, vw, ecran: !!(window._auraCerveau && window._auraCerveau.ecran()), hors, chev, hautEntete: sb ? Math.round(r(sb).height) : null,
      bandeau: bd ? { h: document.getElementById('outilsPanel') && document.getElementById('outilsPanel').contains(bd) ? 0 : Math.round(r(bd).height), texte: bd.textContent.replace(/\s+/g, ' ').slice(0, 400) } : null,   // [BANDEAU DANS OUTILS] dans le panneau Outils : 0 px sur l'accueil
      cap: { engage: t('capStaked'), libre: t('capFree'), max: t('capMax') }, trading: S.tradingAccount, caisse: S.cashAccount, page: S.currentPage };
  });
  R('page en ÉCRAN du serveur (cerveau.json local)', m.ecran, { vw: m.vw });
  R('en-tête : aucun bouton hors de l\'écran', m.hors.length === 0, m.hors);
  R('en-tête : aucun bouton n\'en chevauche un autre', m.chev.length === 0, m.chev);
  R('bandeau du serveur : rangé dans Outils Avancés › 🖥 Serveur, 0 px sur l\'accueil (Rams 06/12 21:39 ; avant : ≤ 22 % de l\'écran)', m.bandeau && m.bandeau.h === 0, m.bandeau && m.bandeau.h);
  R('bandeau : ne dit plus « tout autre geste d\'argent est refusé »', m.bandeau && !/tout autre geste d.argent est refus/.test(m.bandeau.texte), m.bandeau && m.bandeau.texte);
  const num = s => Number(String(s || '').replace(/[^\d,.-]/g, '').replace(/\s/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.'));
  R('Capital engagé : LIBRE = caisse + trading de la copie (pas $0)', m.trading + m.caisse > 1 ? Math.abs(num(m.cap.libre) - (m.trading + m.caisse)) < 1 : true, { cap: m.cap, trading: m.trading, caisse: m.caisse });
  R('aucune erreur de page', erreurs.length === 0, erreurs.slice(0, 3));
  if (OUT) { await page.screenshot({ path: path.join(OUT, 'telephone-' + W + '.png'), clip: { x: 0, y: 0, width: W, height: 915 } }); fs.writeFileSync(path.join(OUT, 'mesures.json'), JSON.stringify(m, null, 1)); }
  await browser.close(); server.close();
  const ko = res.filter(x => !x.ok).length; console.log(ko ? '❌ ' + ko + ' défaut(s)' : '✅ 0 défaut'); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
