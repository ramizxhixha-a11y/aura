// rejeu/sonde_chargement.js — [AFFICHAGE · 13/12/2026] la VRAIE page, au format du GSM de Rams (411 × 805, dpr 2,63), avec des fichiers qui N'ARRIVENT PAS.
// Usage : node rejeu/sonde_chargement.js --root . --avant <copie du code d'avant (main 20261213k sans la garde)>
//   (un seul navigateur, les cas l'un après l'autre — CLAUDE.md règle 8 ; page locale, réseau coupé hors 127.0.0.1 ; un fichier perdu = réponse 503 : le navigateur ne le reçoit pas)
// Rams (13/12 19:29, capture du GSM) : « vérifie l'affichage mais cela bug » — en-tête sans style, « Pourquoi cette position ? » ouverte en haut, chiffres à 0.
// Cas : A · css/22, css/24 et js/18c perdus UNE fois → la page se recharge seule, 2e chargement complet (fenêtre « Pourquoi » cachée, en-tête stylé) ;
//       B · css/24 perdu à chaque fois → 3 rechargements puis abandon dit (pas de boucle) ; C · rien de perdu → aucun rechargement ;
//       D · page du serveur, css/24 perdu une fois → aucun rechargement (son lanceur le surveille), c'est dit ;
//       TÉMOIN · l'avant, mêmes pertes qu'en A → la page reste cassée comme sur la capture (la sonde VOIT la différence).
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
if (!A.avant) { console.error('--avant <dossier> requis'); process.exit(2); }
const NEW = path.resolve(A.root || '.'), OLD = path.resolve(A.avant);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
// perdre : { fichier: nombre de pertes (Infinity = toujours) }
const serve = (ROOT, PORT, perdre, compte) => new Promise(r => { const s = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (/AURA8_v118\.html$/.test(u) || u === '/') compte.html++;
  const k = Object.keys(perdre).find(x => u.endsWith(x));
  if (k && perdre[k] > 0) { perdre[k]--; compte.perdus++; res.writeHead(503); return res.end(); }   // le fichier n'arrive pas (une connexion coupée, Chromium la retente seul : 503 n'est pas retenté)
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
}); s.listen(PORT, '127.0.0.1', () => r(s)); });
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok }); console.log((ok ? '  OK ' : '  !! ') + nom + (ok ? '' : '  → ' + JSON.stringify(det).slice(0, 700))); };

async function cas(browser, ROOT, PORT, perdre, serveur) {
  const compte = { html: 0, perdus: 0 };
  const srv = await serve(ROOT, PORT, perdre, compte);
  const ctx = await browser.newContext({ viewport: { width: 411, height: 805 }, deviceScaleFactor: 2.63, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36' });
  if (serveur) await ctx.addInitScript(() => { try { Object.defineProperty(window, '__AURA_ROLE', { value: 'serveur', writable: false, configurable: false }); } catch (e) {} });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PORT) ? r.continue() : r.abort()));
  const page = await ctx.newPage(); const cons = [];
  page.on('console', m => { if (/AURA8 · fichiers non chargés/.test(m.text())) cons.push(m.text().slice(0, 160)); });
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto('http://127.0.0.1:' + PORT + '/AURA8_v118.html', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {});
  // attendre que les rechargements se taisent : même nombre de chargements pendant 8 s, page prête
  let n0 = -1, stable = 0;
  for (let i = 0; i < 240 && stable < 16; i++) { await page.waitForTimeout(500); const pret = await page.evaluate(() => window._stateReady === true && document.readyState === 'complete').catch(() => false); if (pret && compte.html === n0) stable++; else stable = 0; n0 = compte.html; }
  const m = await page.evaluate(() => {
    const why = document.getElementById('whyOverlay'), btn = document.querySelector('#header button, header button, .hdr-btn, .header button');
    let essais = null; try { essais = sessionStorage.getItem('aura_charge_ko'); } catch (e) {}
    return { why: why ? getComputedStyle(why).display : null, etat: window._auraChargeEtat || null, ko: (window._auraChargeKO || []).slice(), essais,
      css24: [...document.styleSheets].some(s => { try { return /24-header-l1\.css/.test(s.href || '') && s.cssRules.length > 0; } catch (e) { return false; } }), css22: [...document.styleSheets].some(s => { try { return /22-features/.test(s.href || '') && s.cssRules.length > 0; } catch (e) { return false; } }),
      paires: !!document.querySelector('[id^="gp_"], .gp-row, #gainsPaires') || /RÉSULTAT RÉEL/i.test(document.body.innerText) };
  }).catch(e => ({ err: String(e) }));
  m.html = compte.html; m.perdus = compte.perdus; m.cons = cons;
  await ctx.close(); srv.close();
  return m;
}

(async () => {
  const browser = await chromium.launch();
    const LOT = () => ({ 'css/22-features-v16-v69.css': 1, 'css/24-header-l1.css': 1, 'js/18c-gains-paires.js': 1 });
  try {
    console.log('▶ sonde_chargement — APRÈS (' + NEW + ')');
    const a = await cas(browser, NEW, 8801, LOT(), false);
    R('A · 3 fichiers perdus une fois : rechargée seule (2 chargements), « Pourquoi » cachée, css/22 et css/24 en place, état « ok », compteur effacé', a.html === 2 && a.perdus === 3 && a.why === 'none' && a.css22 && a.css24 && a.etat === 'ok' && !a.essais && a.cons.some(x => /rechargement 1\/3/.test(x)), a);
    const b = await cas(browser, NEW, 8802, { 'css/24-header-l1.css': Infinity }, false);
    R('B · css/24 toujours perdu : 3 rechargements puis abandon dit (4 chargements, pas de boucle)', b.html === 4 && b.etat === 'abandon' && b.cons.some(x => /après 3 rechargements/.test(x)), b);
    const c = await cas(browser, NEW, 8803, {}, false);
    R('C · rien de perdu : aucun rechargement, état « ok »', c.html === 1 && c.etat === 'ok' && c.why === 'none' && c.css24, c);
    const d = await cas(browser, NEW, 8804, { 'css/24-header-l1.css': 1 }, true);
    R('D · page du serveur : pas de rechargement (son lanceur le surveille), dit en console', d.html === 1 && d.etat === 'serveur' && d.cons.some(x => /\(serveur\)/.test(x)), d);
    console.log('▶ TÉMOIN — AVANT (' + OLD + ')');
    const t = await cas(browser, OLD, 8805, LOT(), false);
    R('TÉMOIN : l\'avant, mêmes pertes → reste cassée comme sur la capture (1 chargement, « Pourquoi » ouverte, css/24 absent)', t.html === 1 && t.why !== 'none' && !t.css24, t);
  } finally { await browser.close(); }
  const ko = res.filter(x => !x.ok).length;
  console.log((ko ? '  ❌ ' : '  ✅ ') + (res.length - ko) + '/' + res.length);
  process.exit(ko ? 1 : 0);
})();
