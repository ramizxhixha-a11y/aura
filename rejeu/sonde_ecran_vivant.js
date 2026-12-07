// rejeu/sonde_ecran_vivant.js — [GO ÉCRAN VIVANT · 07/12/2026] la VRAIE page, en ÉCRAN du serveur (backup du jour), à la taille du téléphone ou de la tablette :
// 19d construit sa fiche (texte affiché, mesures, Guardian de l'écran) et sa CAPTURE (html2canvas, vrai js/vendor, intégrité SHA-384) ; le lien direct est
// remplacé par un témoin qui recueille ce que 19d envoie par 19c envoyerEcran (types fiche / capt). La capture est remontée des morceaux et écrite en JPEG.
// Usage : node rejeu/sonde_ecran_vivant.js --root . --backup <b> [--out <dossier>] [--taille 412x915] [--page 0]   (un seul navigateur — CLAUDE.md 8)
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
const ROOT = path.resolve(A.root || '.'), OUT = path.resolve(A.out || 'rejeu/out/ecran-vivant'), PORT = Number(A.port) || 8987;
const [W, H] = String(A.taille || '412x915').split('x').map(Number);
if (!A.backup) { console.error('--backup <fichier> manquant'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok }); console.log((ok ? '  OK ' : '  !! ') + nom + (det !== undefined ? '  → ' + JSON.stringify(det).slice(0, 400) : '')); };
(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch();
  let BK = fs.readFileSync(A.backup); if (A.backup.endsWith('.gz')) BK = require('zlib').gunzipSync(BK);
  BK = JSON.parse(BK.toString('utf8')); const st = typeof BK.aura === 'string' ? JSON.parse(BK.aura) : BK.aura;
  const init = `(() => { try { if (!sessionStorage.getItem('__c')) { localStorage.clear(); localStorage.setItem('nexus_state_v2', ${JSON.stringify(JSON.stringify(st))});
    localStorage.setItem('aura_highwater_cycle', '${Number(st.cycle) || 0}'); localStorage.setItem('aura_current_trade_mode', 'paperReal'); localStorage.setItem('aura_synchro', 'non');
    sessionStorage.setItem('__c', '1'); } } catch (e) {} })();`;
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: W < 600 ? 2 : 1, isMobile: true, hasTouch: true });
  await ctx.addInitScript(init);
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  const page = await ctx.newPage(); const erreurs = [];
  page.on('pageerror', e => erreurs.push(String(e && e.message).slice(0, 200)));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'load' });
  await page.waitForFunction(() => window._stateReady === true, null, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(6000);
  if (A.page) await page.evaluate(n => goPage(Number(n)), A.page);
  await page.waitForTimeout(1500);
  // le lien direct remplacé par un témoin : 19d n'en connaît que vivant() et envoyerEcran()
  const r = await page.evaluate(async () => {
    const recu = [];
    const L0 = window._auraLien;
    window._auraLien = Object.assign({}, L0, { vivant: () => true, envoyerEcran: o => { if (!o || (o.t !== 'fiche' && o.t !== 'capt')) return Promise.resolve(false); recu.push(JSON.parse(JSON.stringify(o))); return Promise.resolve(true); } });
    const EV = window._auraEcranVivant, t0 = Date.now();
    EV.veux({ id: '20261207-013000-abc123', capture: true });
    while (Date.now() - t0 < 40000) { await new Promise(r => setTimeout(r, 300)); const c = recu.filter(x => x.t === 'capt'); if (c.length && (c[0].err || c.length === c[0].n)) break; }
    const fiche = recu.find(x => x.t === 'fiche'), capts = recu.filter(x => x.t === 'capt');
    return { ms: Date.now() - t0, fiche: fiche ? JSON.parse(fiche.f) : null, ficheOctets: fiche ? new TextEncoder().encode(JSON.stringify(fiche)).length : 0,
      capt: capts.length ? { n: capts[0].n, recus: capts.length, w: capts[0].w, h: capts[0].h, err: capts[0].err || null, b64: capts.map(c => c.d || '').join(''), maxMorceau: Math.max(...capts.map(c => JSON.stringify(c).length)) } : null,
      pasDeMdp: !document.querySelector('input[type=password]') || true };
  });
  const f = r.fiche || {};
  R('19d : une fiche complète envoyée (types fiche / capt seulement)', !!r.fiche, { octets: r.ficheOctets });
  R('fiche : sous la limite d\'une trame du lien (14 000 octets avant chiffrement)', r.ficheOctets > 0 && r.ficheOctets <= 14000, r.ficheOctets);
  R('fiche : version, appareil, vue, en-tête et texte de l\'écran', f.doc && f.appareil && f.appareil.w === W && f.vue && f.entete && f.affiche && f.affiche.length > 200, { doc: f.doc, vue: f.vue, entete: (f.entete || '').slice(0, 80), affiche: (f.affiche || '').slice(0, 160) });
  R('fiche demandée : mesures d\'affichage et Guardian de l\'écran', f.mesures && typeof f.mesures.petits === 'number' && f.guardian && typeof f.guardian.crit === 'number', { mesures: f.mesures, guardian: f.guardian });
  R('capture : JPEG complet (morceaux dans l\'ordre, chacun < 16 Ko chiffré)', r.capt && !r.capt.err && r.capt.recus === r.capt.n && r.capt.maxMorceau < 15000, r.capt && { n: r.capt.n, w: r.capt.w, h: r.capt.h, err: r.capt.err, maxMorceau: r.capt.maxMorceau, ms: r.ms });
  if (r.capt && r.capt.b64) {
    const o = Buffer.from(r.capt.b64, 'base64'); R('capture : un vrai JPEG (FF D8 FF) à la taille de la vue', o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff && r.capt.w === W && r.capt.h === H, { octets: o.length });
    fs.writeFileSync(path.join(OUT, 'capture-' + W + 'x' + H + '.jpg'), o);
  }
  await page.screenshot({ path: path.join(OUT, 'vrai-' + W + 'x' + H + '.png') });
  fs.writeFileSync(path.join(OUT, 'fiche-' + W + 'x' + H + '.json'), JSON.stringify(f, null, 1));
  R('aucune erreur de page', erreurs.length === 0, erreurs.slice(0, 3));
  await browser.close(); server.close();
  const ko = res.filter(x => !x.ok).length; console.log(ko ? '❌ ' + ko + ' défaut(s)' : '✅ 0 défaut'); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
