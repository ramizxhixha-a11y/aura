// rejeu/sonde_ecrans.js — [GO CORRECTION ÉCRANS · 06/12/2026] audit d'affichage de TOUTES les pages et onglets, en ÉCRAN du serveur, aux tailles
// de la tablette et du téléphone de Rams. Vraie page, backup du serveur du jour, réseau coupé hors 127.0.0.1 (rien n'est écrit ailleurs).
// Mesures par vue : (1) éléments qui DÉPASSENT l'écran à droite (feuilles, sans parent qui défile) ; (2) texte COUPÉ (débordement caché, sans « … ») ;
// (3) police < 10 px ; (4) cibles tactiles < 24 px (téléphone) ; (5) dernier élément caché sous la barre du bas ; (6) erreurs de page et de console.
// Usage : node rejeu/sonde_ecrans.js --root . --backup <backup.json> [--out <dossier>] [--tailles 360x780,412x915,800x1280,1280x800] [--vues page0,outils:serveur…]
// Sortie : <out>/mesures.json + une capture par vue (<taille>/<vue>.png). Code de sortie : 1 si un défaut bloquant (dépassement, texte coupé, erreur).
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
const ROOT = path.resolve(A.root || '.'), OUT = path.resolve(A.out || 'rejeu/out/ecrans'), PORT = Number(A.port) || 8986;
if (!A.backup) { console.error('--backup <fichier> manquant'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });
const TAILLES = String(A.tailles || '360x780,412x915,800x1280,1280x800').split(',').map(s => { const [w, h] = s.split('x').map(Number); return { w, h, nom: w + 'x' + h }; });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const FLAGS = ['aura_assainissement_v1', 'aura_delev_20260818_v2', 'aura_etage1_maxpos3_20260813', 'aura_fee_rates_binance_20260728', 'aura_fitness_restore_20260805',
  'aura_fleet_truth_reset_20260809', 'aura_lev_realign_20260815', 'aura_orphan_debt_cleared_20260727', 'aura_permode_reset_v2', 'aura_purgejournal_20260823',
  'aura_rebase_20260823', 'aura_resetfees_20260823', 'aura_seed_20260823_v4', 'aura_startpf_recal_v3', 'aura_walletsep_reset_v2'];
// les vues : [nom, script qui l'ouvre dans la page]
const VUES = [
  ['page0', 'goPage(0)'], ['page1-agents', "goPage(1); switchAgentTab('agents', document.querySelector(\"[onclick*=\\\"switchAgentTab('agents'\\\"]\"))"],
  ['page1-learn', "goPage(1); switchAgentTab('learn', document.querySelector(\"[onclick*=\\\"switchAgentTab('learn'\\\"]\"))"],
  ['page1-evo', "goPage(1); switchAgentTab('evo', document.querySelector(\"[onclick*=\\\"switchAgentTab('evo'\\\"]\"))"],
  ['page2', 'goPage(2)'], ['page3', 'goPage(3)'], ['page4', 'goPage(4)'],
  ['page5-tax', "goPage(5); switchFiscalTab('tax', document.querySelector(\"[onclick*=\\\"switchFiscalTab('tax'\\\"]\"))"],
  ['page5-global', "goPage(5); switchFiscalTab('global', document.querySelector(\"[onclick*=\\\"switchFiscalTab('global'\\\"]\"))"],
  ['page5-pairs', "goPage(5); switchFiscalTab('pairs', document.querySelector(\"[onclick*=\\\"switchFiscalTab('pairs'\\\"]\"))"],
  ['page5-outils', "goPage(5); switchFiscalTab('outils', document.querySelector(\"[onclick*=\\\"switchFiscalTab('outils'\\\"]\"))"],
].concat(['serveur', 'analytics', 'agents', 'trading', 'alertes', 'ui', 'outils'].map(t => ['outils-' + t, "goPage(0); openOutils('" + t + "')"]))
  .concat([['reglages', 'goPage(0); openSettingsModal()']]);
const FILTRE = A.vues ? new Set(String(A.vues).split(',')) : null;

const MESURE = () => {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const sel = e => { if (e.id) return '#' + e.id; const c = (typeof e.className === 'string' && e.className.trim()) ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''; const p = e.parentElement; return (p && p.id ? '#' + p.id + ' > ' : '') + e.tagName.toLowerCase() + c; };
  // la racine de la vue : panneau Outils / réglages ouverts, sinon la page active
  const op = document.getElementById('outilsPanel'), sm = document.querySelector('#settingsBackdrop.active');   // réglages (03 openSettingsModal)
  let racine = (op && op.classList.contains('show')) ? op : (sm || document.querySelector('.page.active'));
  if (!racine) return { err: 'pas de racine' };
  const tous = Array.from(racine.querySelectorAll('*')).filter(vis);
  const defile = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (/(auto|scroll)/.test(s.overflowX) && a.scrollWidth > a.clientWidth + 1) return true; } return false; };
  const rogne = e => { const r = e.getBoundingClientRect(); for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX !== 'visible') { const ra = a.getBoundingClientRect(); if (r.right > ra.right + 1) return sel(a); } } return null; };
  const depasse = [], coupe = [], petits = [], cibles = [];
  for (const e of tous) {
    const r = e.getBoundingClientRect();
    const cl = rogne(e), dansEcran = cl && (() => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (sel(a) === cl) return a.getBoundingClientRect().right <= vw + 1; return false; })();
    if (r.right > vw + 1 && r.left < vw - 1 && !defile(e) && !dansEcran) {   // rogné par un parent qui tient dans l'écran (décor animé, bandeau défilant) : pas un dépassement
      const enfantAussi = Array.from(e.children).some(c => vis(c) && c.getBoundingClientRect().right > vw + 1);
      if (!enfantAussi) depasse.push({ el: sel(e), droite: Math.round(r.right), large: Math.round(r.width), rogne: rogne(e), txt: (e.textContent || '').trim().slice(0, 40) });
    }
    const s = getComputedStyle(e), texteDirect = Array.from(e.childNodes).some(n => n.nodeType === 3 && n.textContent.trim());
    if (texteDirect && s.overflowX !== 'visible' && e.scrollWidth > e.clientWidth + 2 && s.textOverflow !== 'ellipsis') coupe.push({ el: sel(e), voit: e.clientWidth, faut: e.scrollWidth, txt: e.textContent.trim().slice(0, 50) });
    if (texteDirect && parseFloat(s.fontSize) < 10) petits.push({ el: sel(e), px: parseFloat(s.fontSize), txt: e.textContent.trim().slice(0, 30) });
    if ((e.tagName === 'BUTTON' || e.hasAttribute('onclick')) && Math.min(r.width, r.height) < 24 && r.top < vh && r.bottom > 0) cibles.push({ el: sel(e), w: Math.round(r.width), h: Math.round(r.height), txt: (e.textContent || '').trim().slice(0, 20) });
  }
  const nav = document.getElementById('nav'), navTop = nav && vis(nav) ? nav.getBoundingClientRect().top : vh;
  return { vw, vh, racine: sel(racine), n: tous.length, docX: document.documentElement.scrollWidth - vw, racineX: racine.scrollWidth - racine.clientWidth, navTop: Math.round(navTop),
    depasse: depasse.slice(0, 12), nDepasse: depasse.length, coupe: coupe.slice(0, 12), nCoupe: coupe.length, petits: petits.slice(0, 8), nPetits: petits.length, cibles: cibles.slice(0, 8), nCibles: cibles.length,
    defileur: (() => { let e = racine; return { h: e.scrollHeight, vu: e.clientHeight }; })() };
};
const FOND = () => {   // dernier élément de la vue défilée en bas : caché sous la barre du bas ?
  const op = document.getElementById('outilsPanel'); const racine = (op && op.classList.contains('show')) ? (op.querySelector('#outilsContent') || op) : document.querySelector('.page.active');
  if (!racine) return null;
  let sc = racine; while (sc && sc !== document.body) { const s = getComputedStyle(sc); if (/(auto|scroll)/.test(s.overflowY) && sc.scrollHeight > sc.clientHeight + 1) break; sc = sc.parentElement; }
  if (!sc || sc === document.body) return { defile: false };
  sc.scrollTop = sc.scrollHeight;
  const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const cache = e => { const d = e.closest('details:not([open])'); if (d && !e.closest('summary')) return true;   // <details> fermé : contenu non rendu
    const r = e.getBoundingClientRect(); for (let a = e.parentElement; a && a !== sc; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowY !== 'visible' || s.overflowX !== 'visible') { const ra = a.getBoundingClientRect(); if (r.top >= ra.bottom - 1 || r.bottom <= ra.top + 1) return true; } } return false; };
  const feuilles = Array.from(sc.querySelectorAll('*')).filter(e => vis(e) && !e.children.length && (e.textContent || '').trim() && !cache(e));   // repliée / rognée : pas « sous la barre »
  const der = feuilles.sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom)[0];
  const nav = document.getElementById('nav'), navTop = (nav && getComputedStyle(nav).display !== 'none' && !(op && op.classList.contains('show'))) ? nav.getBoundingClientRect().top : innerHeight;
  return { defile: true, sc: sc.id || sc.className, bas: der ? Math.round(der.getBoundingClientRect().bottom) : null, navTop: Math.round(navTop), txt: der ? der.textContent.trim().slice(0, 40) : null };
};

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  let BK = fs.readFileSync(A.backup); if (A.backup.endsWith('.gz')) BK = require('zlib').gunzipSync(BK);
  BK = JSON.parse(BK.toString('utf8')); const st = typeof BK.aura === 'string' ? JSON.parse(BK.aura) : BK.aura;
  const init = `(() => { try { if (!sessionStorage.getItem('__c')) { localStorage.clear(); localStorage.setItem('nexus_state_v2', ${JSON.stringify(JSON.stringify(st))});
    localStorage.setItem('aura_highwater_cycle', '${Number(st.cycle) || 0}'); localStorage.setItem('aura_current_trade_mode', 'paperReal'); localStorage.setItem('aura_synchro', 'non');
    ${JSON.stringify(FLAGS)}.forEach(k => localStorage.setItem(k, '1')); sessionStorage.setItem('__c', '1'); } } catch (e) {} })();`;
  const tout = [];
  for (const T of TAILLES) {
    const tel = T.w < 600;
    const ctx = await browser.newContext({ viewport: { width: T.w, height: T.h }, deviceScaleFactor: tel ? 2 : 1, isMobile: true, hasTouch: true });
    await ctx.addInitScript(init);
    await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
    const page = await ctx.newPage(); const erreurs = [], consoleErr = [];
    page.on('pageerror', e => erreurs.push(String(e && e.message).slice(0, 200)));
    page.on('console', m => { if (m.type() === 'error') { const t = m.text(); if (!/net::ERR_FAILED|Failed to load resource|ERR_BLOCKED/.test(t)) consoleErr.push(t.slice(0, 200)); } });
    await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'load' });
    await page.waitForFunction(() => window._stateReady === true, null, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(8000);
    const ecran = await page.evaluate(() => !!(window._auraCerveau && window._auraCerveau.ecran && window._auraCerveau.ecran()));
    fs.mkdirSync(path.join(OUT, T.nom), { recursive: true });
    // l'en-tête (toujours là)
    const entete = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth, sb = document.getElementById('statusBar'), r = e => e.getBoundingClientRect();
      if (!sb) return null; const b = Array.from(sb.querySelectorAll('button, [onclick], .header-right > *')).filter(e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && r(e).width > 0; });
      const hors = b.filter(e => r(e).right > vw + 0.5 || r(e).left < -0.5).map(e => e.id || e.className);
      const chev = []; for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) { const x = r(b[i]), y = r(b[j]); if (b[i].contains(b[j]) || b[j].contains(b[i])) continue; if (x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1) chev.push([b[i].id || b[i].className, b[j].id || b[j].className]); }
      return { h: Math.round(r(sb).height), hors, chev: chev.slice(0, 6) };
    });
    const parVue = [];
    for (const [nom, js] of VUES) {
      if (FILTRE && !FILTRE.has(nom)) continue;
      const e0 = erreurs.length;
      await page.evaluate(() => { try { if (typeof closeOutils === 'function') closeOutils(); if (typeof closeSettingsModal === 'function') closeSettingsModal(); const b = document.getElementById('settingsBackdrop'); if (b) b.classList.remove('active'); } catch (e) {} });
      let ouvre = null; try { await page.evaluate(js); } catch (e) { ouvre = String(e.message).slice(0, 160); }
      await page.waitForTimeout(1200);
      const m = await page.evaluate(MESURE).catch(e => ({ err: String(e.message).slice(0, 160) }));
      await page.screenshot({ path: path.join(OUT, T.nom, nom + '.png') });
      const f = await page.evaluate(FOND).catch(() => null);
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUT, T.nom, nom + '-bas.png') });
      const v = { vue: nom, ouvre, m, fond: f, erreurs: erreurs.slice(e0) };
      parVue.push(v);
      const pb = [];
      if (ouvre) pb.push('ne s\'ouvre pas : ' + ouvre);
      if (m && m.nDepasse) pb.push(m.nDepasse + ' dépasse(nt) : ' + m.depasse.slice(0, 3).map(x => x.el + ' (' + x.droite + ' px' + (x.rogne ? ', rogné par ' + x.rogne : '') + ')').join(' ; '));
      if (m && m.nCoupe) pb.push(m.nCoupe + ' texte(s) coupé(s) : ' + m.coupe.slice(0, 3).map(x => x.el + ' « ' + x.txt + ' »').join(' ; '));
      if (m && m.docX > 0) pb.push('défilement horizontal de la page : ' + m.docX + ' px');
      if (f && f.defile && f.bas !== null && f.bas > f.navTop + 2) pb.push('le bas est caché sous la barre (' + f.bas + ' > ' + f.navTop + ') : « ' + f.txt + ' »');
      if (v.erreurs.length) pb.push('erreurs : ' + v.erreurs.slice(0, 2).join(' | '));
      console.log((pb.length ? '  !! ' : '  OK ') + T.nom + ' ' + nom + (pb.length ? ' → ' + pb.join(' · ') : '') + (m && (m.nPetits || m.nCibles) ? '   (police < 10 px : ' + m.nPetits + ', cibles < 24 px : ' + m.nCibles + ')' : ''));
    }
    tout.push({ taille: T.nom, ecran, entete, erreurs, consoleErr: consoleErr.slice(0, 20), vues: parVue });
    console.log('  ' + T.nom + ' · écran ' + ecran + ' · en-tête ' + JSON.stringify(entete) + ' · erreurs de page ' + erreurs.length + ' · console ' + consoleErr.length + (consoleErr.length ? ' ' + JSON.stringify(consoleErr.slice(0, 3)) : ''));
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'mesures.json'), JSON.stringify(tout, null, 1));
  await browser.close(); server.close();
  const bloquants = tout.reduce((n, t) => n + t.erreurs.length + (t.entete ? t.entete.hors.length + t.entete.chev.length : 0) + t.vues.reduce((k, v) => k + (v.ouvre ? 1 : 0) + ((v.m && v.m.nDepasse) || 0) + ((v.m && v.m.nCoupe) || 0) + (v.fond && v.fond.defile && v.fond.bas > v.fond.navTop + 2 ? 1 : 0), 0), 0);
  console.log(bloquants ? '❌ ' + bloquants + ' défaut(s) d\'affichage' : '✅ 0 défaut d\'affichage'); process.exit(bloquants ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
