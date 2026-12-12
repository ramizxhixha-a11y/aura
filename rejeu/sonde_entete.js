// rejeu/sonde_entete.js — [EN-TÊTE ÉPURÉ · 12/12/2026] vraie page, AVANT / APRÈS, aux tailles des écrans de Rams (aura_ecrans 12/12) :
// tablette 686 × 1 073 (dpr 1,75) et téléphone 411 × 805 (dpr 2,63), écran sur le RE. Rams (22:52) : « Dans l'entête tu me retires l'icône santé,
// calme, le point vert de l'auto, et RE en dessous du compteur ; le carré vert de connexion internet doit être un point comme forme et plus petit
// que le carré ». Un seul navigateur (CLAUDE.md 8) ; page locale, rien n'est écrit sur un appareil.
// Usage : node rejeu/sonde_entete.js --root . --avant <copie du code d'avant> [--out <dossier des captures>]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const A = {}; process.argv.slice(2).forEach((a, i, v) => { if (a.startsWith('--')) A[a.slice(2)] = v[i + 1]; });
if (!A.avant) { console.error('--avant <dossier> requis'); process.exit(2); }
const NEW = path.resolve(A.root || '.'), OLD = path.resolve(A.avant), OUT = A.out || null;
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const serve = (ROOT, PORT) => new Promise(r => { const s = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u === '/' ? 'AURA8_v118.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}); s.listen(PORT, '127.0.0.1', () => r(s)); });
const ECRANS = [{ nom: 'tablette', w: 686, h: 1073, dpr: 1.75 }, { nom: 'telephone', w: 411, h: 805, dpr: 2.63 }];
const res = []; const R = (nom, ok, det) => { res.push({ nom, ok: !!ok }); console.log((ok ? '  OK ' : '  !! ') + nom + (det === undefined ? '' : '  · ' + JSON.stringify(det).slice(0, 400))); };

// dans la page : ce que l'en-tête MONTRE (visible = affiché, taille > 0), le point réseau dans ses 3 états, la largeur
const MESURE = () => {
  const vis = e => { if (!e) return false; const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const q = s => document.querySelector('#statusBar ' + s);
  const net = document.getElementById('netIndicator'), etats = {};
  net.style.transition = 'none'; net.querySelector('.net-dot').style.transition = 'none';   // sinon la couleur lue est celle d'avant la transition (.3 s)
  ['online', 'unstable', 'offline'].forEach(k => {
    net.className = 'net-indicator ' + k; void net.offsetWidth;
    const c = getComputedStyle(net), d = getComputedStyle(net.querySelector('.net-dot')), rc = net.getBoundingClientRect(), rd = net.querySelector('.net-dot').getBoundingClientRect();
    const plein = c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== 'transparent';
    etats[k] = { cadre: Math.round(rc.width) + '×' + Math.round(rc.height), cadrePlein: plein, cadreRond: parseFloat(c.borderTopLeftRadius) >= rc.width / 2 - 0.5,
      point: Math.round(rd.width * 10) / 10 + '×' + Math.round(rd.height * 10) / 10, pointRond: parseFloat(d.borderTopLeftRadius) >= rd.width / 2 - 0.5,
      pointCouleur: d.backgroundColor, visible: plein ? rc.width : rd.width };
  });
  net.className = 'net-indicator online';
  const bar = document.getElementById('statusBar');
  const boutons = [...bar.querySelectorAll('button, .chrono-display, .net-indicator')].filter(vis).map(e => e.id || e.className.split(' ')[0]);
  const sortent = [...bar.querySelectorAll('*')].filter(vis).filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 0.5 || r.left < -0.5; }).map(e => e.id || e.className);
  const g = id => { const e = document.getElementById(id); return e ? Math.round(e.getBoundingClientRect().right) : null; };
  return { diag: vis(q('#diagBtn')), calm: vis(q('#regimeBadge')), pointAuto: vis(q('.mode-dot')), reSousChrono: vis(q('#modeBadge')),
    autoTexte: (document.getElementById('modeLabelText') || {}).textContent, chrono: vis(q('#chronoEl')), modeBtn: (document.getElementById('tradeModeBtn') || {}).textContent,
    texte: bar.innerText.replace(/\s+/g, ' ').trim(), boutons, sortent, net: etats, largeurBarre: Math.round(bar.scrollWidth), fenetre: innerWidth,
    ecartOutilsEtat: (() => { const a = document.getElementById('fpBtn').getBoundingClientRect(), b = document.getElementById('modeToggleBtn').getBoundingClientRect(); return Math.round(b.left - a.right); })(),
    ecartAvantReglages: (() => { const a = document.getElementById('tradeModeBtn').getBoundingClientRect(), b = document.getElementById('settingsBtn').getBoundingClientRect(); return Math.round(b.left - a.right); })(),
    diagAilleurs: /openDiagnostic\(\)/.test(document.documentElement.innerHTML.replace(/<button id="diagBtn"[^>]*>/, '')) || typeof window.openDiagnostic === 'function' };
};

(async () => {
  const sOld = await serve(OLD, 8771), sNew = await serve(NEW, 8772);
  const browser = await chromium.launch();
  const M = {};
  for (const E of ECRANS) for (const [ver, port] of [['avant', 8771], ['apres', 8772]]) {
    const ctx = await browser.newContext({ viewport: { width: E.w, height: E.h }, deviceScaleFactor: E.dpr, isMobile: E.nom === 'telephone', hasTouch: true });
    await ctx.addInitScript(() => { try { if (!sessionStorage.getItem('__c')) { localStorage.clear(); localStorage.setItem('aura_current_trade_mode', 'real'); sessionStorage.setItem('__c', '1'); } } catch (e) {} });
    await ctx.route(u => !/^http:\/\/127\.0\.0\.1:/.test(u.toString()), r => r.abort());   // aucune sortie réseau
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    await p.goto('http://127.0.0.1:' + port + '/AURA8_v118.html', { waitUntil: 'load' });
    await p.waitForTimeout(6000);
    const m = await p.evaluate(MESURE); m.erreurs = errs;
    M[E.nom + '-' + ver] = m;
    if (OUT) { await p.locator('#statusBar').screenshot({ path: path.join(OUT, 'entete-' + E.nom + '-' + ver + '.png') }); }
    await ctx.close();
  }
  await browser.close(); sOld.close(); sNew.close();
  for (const E of ECRANS) {
    const av = M[E.nom + '-avant'], ap = M[E.nom + '-apres'], n = E.nom + ' ';
    console.log('\n' + E.nom.toUpperCase() + ' (' + E.w + '×' + E.h + ')');
    console.log('  avant : « ' + av.texte + ' » · ' + av.boutons.join(' '));
    console.log('  après : « ' + ap.texte + ' » · ' + ap.boutons.join(' '));
    R(n + 'témoin : AVANT, les 4 éléments visés se voient (🩺, CALM, point d\'AUTO, RE sous le chrono)', av.diag && av.calm && av.pointAuto && av.reSousChrono, { diag: av.diag, calm: av.calm, point: av.pointAuto, re: av.reSousChrono });
    R(n + '🩺 retiré de l\'en-tête', !ap.diag);
    R(n + 'CALM retiré de l\'en-tête', !ap.calm && !/CALM|VOLA/.test(ap.texte));
    R(n + 'point vert d\'AUTO retiré, le mot AUTO reste', !ap.pointAuto && /AUTO|MAN/.test(ap.autoTexte) && ap.boutons.includes('modeToggleBtn'));
    R(n + 'RE sous le compteur retiré, le chrono reste', !ap.reSousChrono && ap.chrono);
    R(n + 'mode RE toujours sur le bouton AA / EV / RE', ap.modeBtn === 'RE' && ap.boutons.includes('tradeModeBtn'), ap.modeBtn);
    R(n + 'témoin : AVANT, le réseau « en ligne » = un CARRÉ plein (cadre peint, pas rond)', av.net.online.cadrePlein && !av.net.online.cadreRond, av.net.online);
    ['online', 'unstable', 'offline'].forEach(k => {
      const a = ap.net[k], b = av.net[k];
      R(n + 'réseau ' + k + ' : un POINT rond, cadre transparent, plus petit que le carré d\'avant', !a.cadrePlein && a.pointRond && a.visible < av.net.online.visible, { apres: a.point, carreAvant: av.net.online.cadre });
      R(n + 'réseau ' + k + ' : couleur du point gardée (celle du point d\'avant)', a.pointCouleur === b.pointCouleur, a.pointCouleur);
    });
    R(n + 'témoin des couleurs : en ligne, instable et hors ligne = 3 couleurs différentes', new Set(['online', 'unstable', 'offline'].map(k => ap.net[k].pointCouleur)).size === 3, ['online', 'unstable', 'offline'].map(k => ap.net[k].pointCouleur));
    R(n + 'les autres boutons restent (☾/☀ selon la taille, ⚡, AUTO, AA/EV/RE, ⚙, ▶/⏸, ⊗)', ['fpBtn', 'modeToggleBtn', 'tradeModeBtn', 'settingsBtn', 'simToggleBtn', 'closeAllBtn'].every(x => ap.boutons.includes(x)) && av.boutons.filter(x => !['diagBtn', 'regimeBadge'].includes(x)).every(x => ap.boutons.includes(x)), ap.boutons);
    R(n + 'rien ne sort de l\'écran', ap.sortent.length === 0 && ap.largeurBarre <= ap.fenetre, { sortent: ap.sortent, largeur: ap.largeurBarre, fenetre: ap.fenetre });
    R(n + 'écart gardé entre outils (⚡) et état (AUTO) : ≥ celui entre RE et ⚙ - 2 px', ap.ecartOutilsEtat >= ap.ecartAvantReglages - 2, { outilsEtat: ap.ecartOutilsEtat, reReglages: ap.ecartAvantReglages });
    R(n + 'le diagnostic reste ouvrable ailleurs (Réglages › Diagnostics)', ap.diagAilleurs);
    R(n + 'aucune erreur de page de plus qu\'avant', ap.erreurs.length <= av.erreurs.length, ap.erreurs);
  }
  const ko = res.filter(r => !r.ok).length;
  console.log('\n' + (ko ? '❌ ' + ko + ' échec(s)' : '✅ ' + res.length + ' / ' + res.length));
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
