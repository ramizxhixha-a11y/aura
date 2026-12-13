// ════════════════════════════════════════════════════════════════════════
// ▓▓▓ AURA8 — 09f3-bricks-pair.js ▓▓▓
// ════════════════════════════════════════════════════════════════════════
// UI Bricks Pair — buildPairBricks + updatePairBricks + ac2UpdateXInd
// (vue par paire avec TP/SL et indicateurs).
//
// Dépend de 09a-runtime-state.js (accès via window.RT).
// ════════════════════════════════════════════════════════════════════════


function buildPairBricks() {
  const grid = document.getElementById('pairBrickGrid');
  if (!grid) return;
  grid.innerHTML = '';

  Object.entries(PAIRS).forEach(([pair, cfg]) => {
    const pairKey = pair.replace('/', '_');
    const brick   = document.createElement('div');
    brick.className = 'pair-brick brick-idle';
    brick.id        = 'brick_' + pairKey;
    brick.setAttribute('data-pair', pair);
    brick.style.setProperty('--accent', cfg.color);
    brick.onclick = () => openPairDetail(pair);

    brick.innerHTML = `
      <canvas class="pb-spark-bg" id="pbspark_${pairKey}" width="140" height="44"></canvas>
      <div>
        <div class="pb-head">
          <span class="pb-sym">${cfg.sym}</span>
          <span class="pb-dot"></span>
        </div>
        <div class="pb-price" id="pbpx_${pairKey}">—</div>
      </div>
      <div>
        <div class="pb-status" id="pbst_${pairKey}"></div>
        <div class="pb-pnl" id="pbpnl_${pairKey}"></div>
        <div class="pb-countdown" id="pbcd_${pairKey}"></div>
      </div>
      <div class="pb-tp-bar" style="display:none;" id="pbtpbar_${pairKey}">
        <div class="pb-tp-fill" id="pbtpfill_${pairKey}" style="width:0%;"></div>
      </div>
    `;
    grid.appendChild(brick);
  });
}
window.buildPairBricks = buildPairBricks;


// ──────────────────────────────────────────────────────────────────────
// Rafraîchissement des briques "Paires"
// Affichage différencié selon état : position active / en veille / paused
// ──────────────────────────────────────────────────────────────────────
function updatePairBricks() {
  Object.entries(PAIRS).forEach(([pair, cfg]) => {
    const pairKey = pair.replace('/', '_');
    const brick   = document.getElementById('brick_' + pairKey);
    if (!brick) return;
    const ps = S.pairStates[pair];
    if (!ps) return;

    const pxEl  = document.getElementById('pbpx_'  + pairKey);
    const stEl  = document.getElementById('pbst_'  + pairKey);
    const pnlEl = document.getElementById('pbpnl_' + pairKey);
    const cdEl  = document.getElementById('pbcd_'  + pairKey);

    // Prix (toujours affiché)
    if (pxEl) {
      const priceStr = pxTxt(pair, ps.price);   // [GO CSS FINITIONS · 14/11/2026] (n° 86) 02 pxTxt
      const pnl24    = (typeof _abChg24 === 'function') ? _abChg24(pair, ps).v : (ps.pnl24h || 0);   // [GO CORRECTION · 07/12/2026] le vrai 24 h en direct, comme les cartes « Actions » (09f1)
      const pnl24Col = pnl24 >= 0 ? 'var(--up)' : 'var(--down)';
      pxEl.innerHTML = `${priceStr} <span style="color:${pnl24Col};margin-left:3px;">${pnl24 >= 0 ? '+' : ''}${pnl24.toFixed(2)}%</span>`;
    }

    // État paused (priorité absolue)
    if (S._pausedPairs && S._pausedPairs[pair]) {
      brick.className = 'pair-brick brick-paused';
      if (stEl)  stEl.innerHTML  = '<span style="color:var(--t3);">Sous-performance</span>';
      if (pnlEl) pnlEl.innerHTML = '<span class="pb-idle-pnl">Désactivée auto</span>';
      if (cdEl)  cdEl.textContent = '';
      return;
    }

    // Position ouverte sur cette paire ?
    const pos = (S.openPositions || []).find(p => p.pair === pair);

    if (pos) {
      // ── Position active ──
      const sideLabel = pos.side === 'long' ? 'LONG' : 'SHORT';
      const sideArrow = pos.side === 'long' ? '↑' : '↓';
      const sideCol   = pos.side === 'long' ? 'var(--up)' : 'var(--down)';
      const stakeStr  = '$' + (pos.stakeUsdt || 0).toFixed(0);
      const pnlUsd    = pos.pnlUsdt || 0;
      const pnlPct    = pos.pnl     || 0;
      const isWin     = pnlUsd >= 0;

      // Classe d'état pour pulsation visuelle
      let stateCls = 'brick-idle';
      if      (pos.side === 'long'  && isWin)  stateCls = 'brick-long-win';
      else if (pos.side === 'long'  && !isWin) stateCls = 'brick-long-loss';
      else if (pos.side === 'short' && isWin)  stateCls = 'brick-short-win';
      else                                      stateCls = 'brick-short-loss';
      brick.className = 'pair-brick ' + stateCls;

      // Statut
      if (stEl) {
        stEl.innerHTML = `<span class="pb-side" style="color:${sideCol};">${sideArrow}${sideLabel}</span><span class="pb-sep">·</span><span class="pb-stake">${stakeStr}</span>`;
      }

      // P&L
      if (pnlEl) {
        const pnlCol = isWin ? 'var(--up)' : 'var(--down)';
        const sign   = pnlUsd >= 0 ? '+' : '';
        pnlEl.innerHTML = `
          <span style="color:${pnlCol};">${sign}$${pnlUsd.toFixed(2)}</span>
          <span class="pb-pnl-pct">${sign}${pnlPct.toFixed(2)}%</span>
        `;
      }

      // Countdown : temps écoulé + temps restant estimé selon conviction
      if (cdEl) {
        const elapsedMs  = Date.now() - (pos.openedAt || pos.entryTs || Date.now());
        const elapsedMin = Math.floor(elapsedMs / 60000);
        const elapsedSec = Math.floor((elapsedMs % 60000) / 1000);
        const elapsedStr = elapsedMin + ':' + String(elapsedSec).padStart(2, '0');

        const conv       = pos.conviction || 0.4;
        const maxCycles  = Math.ceil(8 / Math.max(0.1, conv));
        const cyclesUsed = pos._holdCycles || 0;
        const cyclesLeft = Math.max(0, maxCycles - cyclesUsed);
        const remainingMs= cyclesLeft * 160000;
        const remMin     = Math.floor(remainingMs / 60000);

        cdEl.innerHTML = `⏱ ${elapsedStr} <span style="color:var(--t3);opacity:.5;">·</span> ~${remMin}m`;
      }
    } else {
      // ── En veille ──
      brick.className = 'pair-brick brick-idle';
      if (stEl)  stEl.innerHTML  = '<span style="color:var(--t3);">En veille</span>';
      if (pnlEl) pnlEl.innerHTML = '<span class="pb-idle-pnl">Aucune position</span>';
      if (cdEl)  cdEl.textContent = '';
    }

    // ── Sparkline de fond ──
    if (ps.candles && ps.candles.length >= 2) {
      const sparkColor = pos
        ? (pos.pnlUsdt >= 0
            ? (pos.side === 'long' ? '#00e87a' : '#ff3d6b')
            : '#f5c842')
        : cfg.color;
      _drawSparkline('pbspark_' + pairKey, ps.candles, sparkColor, pos ? pos.pnlUsdt >= 0 : true);
    }

    // ── Barre de progression TP (si position active) ──
    const tpBar  = document.getElementById('pbtpbar_'  + pairKey);
    const tpFill = document.getElementById('pbtpfill_' + pairKey);
    if (pos && tpBar && tpFill) {
      const pnlPct   = pos.pnl || 0;
      // Estimation de la distance TP selon conviction (approx 2-4%)
      const conv     = pos.conviction || 0.4;
      const tpTarget = Math.max(1.5, conv * 4);
      const progress = Math.max(-100, Math.min(100, (pnlPct / tpTarget) * 100));
      tpBar.style.display = 'block';
      tpFill.style.width  = Math.abs(progress) + '%';
      tpFill.classList.toggle('negative', progress < 0);
    } else if (tpBar) {
      tpBar.style.display = 'none';
    }
  });
}
window.updatePairBricks = updatePairBricks;


// ──────────────────────────────────────────────────────────────────────
// Mise à jour des indicateurs détaillés d'une brique Action
// Sparkline, RSI, momentum, régime, streak, volume.
// Appelée quand l'utilisateur ouvre la vue détaillée d'une paire.
// ──────────────────────────────────────────────────────────────────────
function ac2UpdateXInd(pair) {
  const k  = pair.replace('/', '_');
  const ps = S.pairStates[pair];
  if (!ps) return;

  // Extraction des closes depuis les bougies (source de données NEXUS)
  const closes = (ps.candles || []).map(c => c.c).filter(v => typeof v === 'number');

  // ── Sparkline ── [GO CARTES AA · 13/12/2026] dessinée par _ac2Spark (ci-dessous) : les 20 dernières bougies + le prix en direct au bout ;
  // un dessin qui échoue (toile sans 2D) n'empêche pas les indicateurs ci-dessous
  try { _ac2Spark(pair); } catch (e) {}

  // ── Volume ──
  const volVal  = document.getElementById('ac2_volval_'  + k);
  const volFill = document.getElementById('ac2_volfill_' + k);
  if (volVal && volFill) {
    const recentCandles = (ps.candles || []).slice(-24);
    const vSum          = recentCandles.reduce((s, c) => s + (c.v || 0), 0);
    // [GO ÉCRANS MIROIR · 13/12/2026] plus de volume INVENTÉ : sans volume dans les bougies, l'ancien code tirait un nombre au hasard —
    // différent sur chaque appareil et à chaque peinture. Désormais « — » : rien n'est affiché qui ne vienne des bougies (celles du serveur sur un écran).
    if (!(vSum > 0)) {
      volVal.textContent = '—';
      volFill.style.width = '0%';
    } else {
      const v           = vSum * (ps.price || 1);
      const display     = v >= 1e9 ? (v/1e9).toFixed(1) + 'B'
                        : v >= 1e6 ? (v/1e6).toFixed(1) + 'M'
                        : v >= 1e3 ? (v/1e3).toFixed(0) + 'K'
                        : v.toFixed(0);
      volVal.textContent = '$' + display;
      const pct = Math.min(100, Math.max(15, (v / ((ps.price || 1) * 1e5)) * 100));
      volFill.style.width = pct + '%';
    }
  }

  // ── RSI 14 (calcul Wilder avec lissage exponentiel) ──
  const rsiEl = document.getElementById('ac2_rsi_' + k);
  if (rsiEl && closes.length >= 15) {
    const cl = closes.slice(-20);
    let g = 0, l = 0;
    for (let i = 1; i <= 14; i++) {
      const d = cl[i] - cl[i-1];
      d > 0 ? g += d : l -= d;
    }
    let ag = g / 14, al = l / 14;
    for (let i = 15; i < cl.length; i++) {
      const d = cl[i] - cl[i-1];
      ag = (ag * 13 + (d > 0 ?  d : 0)) / 14;
      al = (al * 13 + (d < 0 ? -d : 0)) / 14;
    }
    const rsi = al ? 100 - (100 / (1 + ag / al)) : 100;
    rsiEl.textContent  = rsi.toFixed(0);
    rsiEl.style.color  = rsi > 70 ? 'var(--down)'
                       : rsi < 30 ? 'var(--up)'
                       : rsi > 55 ? 'var(--gold)'
                       : rsi < 45 ? 'var(--ice)'
                       : 'var(--t2)';
  }

  // ── Momentum (variation des 5 dernières bougies vs les 5 précédentes) ──
  const momEl = document.getElementById('ac2_mom_' + k);
  if (momEl && closes.length >= 10) {
    const ph2    = closes;
    const recent = ph2.slice(-5).reduce((a, b) => a + b, 0) / 5;
    const older  = ph2.slice(-10, -5).reduce((a, b) => a + b, 0) / 5;
    const momPct = ((recent - older) / older) * 100;
    const arr    = momPct > 0.3 ? '↗' : momPct < -0.3 ? '↘' : '→';
    momEl.textContent = arr + ' ' + (momPct >= 0 ? '+' : '') + momPct.toFixed(2) + '%';
    momEl.style.color = momPct > 0.3  ? 'var(--up)'
                      : momPct < -0.3 ? 'var(--down)'
                      : 'var(--t3)';
  }

  // ── Régime de marché ──
  const regEl = document.getElementById('ac2_regmini_' + k);
  if (regEl) {
    const reg = typeof detectMarketRegime === 'function' ? detectMarketRegime() : 'calm';
    const map = {
      bull:          { txt: 'BULL',   c: 'var(--up)' },
      bear:          { txt: 'BEAR',   c: 'var(--down)' },
      calm:          { txt: 'CALM',   c: 'var(--ice)' },
      volatile:      { txt: 'VOL',    c: 'var(--gold)' },
      volatile_bull: { txt: 'V.BULL', c: 'var(--up)' },
      volatile_bear: { txt: 'V.BEAR', c: 'var(--down)' }
    };
    const m = map[reg] || map.calm;
    regEl.textContent = m.txt;
    regEl.style.color = m.c;
  }

  // ── Streak de wins/losses sur les trades clôturés ──
  const streakEl = document.getElementById('ac2_streak_' + k);
  if (streakEl) {
    const closedTrades = (ps.trades || []).filter(t => _isCloseRow(t) && typeof t.pnlUsdt === 'number');   // [GO ALERTES 2 · 14/11/2026] (n° 81) toutes les fermetures, voix et urgence comprises (02 _isCloseRow)
    if (!closedTrades.length) {
      streakEl.textContent = '—';
      streakEl.style.color = 'var(--t3)';
    } else {
      let cur = 0, dir = null;
      for (let i = closedTrades.length - 1; i >= 0; i--) {
        const win = closedTrades[i].pnlUsdt > 0;
        if (dir === null)   { dir = win; cur = 1; }
        else if (dir === win) cur++;
        else break;
      }
      streakEl.textContent = (dir ? 'W' : 'L') + cur;
      streakEl.style.color = dir ? 'var(--up)' : 'var(--down)';
    }
  }
}
window.ac2UpdateXInd = ac2UpdateXInd;
// [GO ÉCRANS MIROIR · 13/12/2026] toutes les paires d'un coup, pour l'écran (19c RENDUS, page d'accueil, tous les 4 trames de la vue du serveur) :
// la MÊME peinture que le serveur fait tous les 4 battements (08 simTick), sur les MÊMES données (bougies, trades, prix du serveur, posés par le lien).
// Avant : sur un écran, la carte « Paramètres & Analyse » n'était peinte qu'à sa création (07 renderActionsGrid) — RSI, volume, momentum, régime,
// streak et courbe restaient ceux de l'ouverture de l'app, différents sur la tablette et le téléphone. Affichage seul : rien n'est écrit dans S.
function ac2UpdateXIndTous() {
  try { Object.keys(PAIRS).forEach(function (p) { try { ac2UpdateXInd(p); } catch (e) {} }); } catch (e) {}
}
window.ac2UpdateXIndTous = ac2UpdateXIndTous;

// [GO CARTES AA · 13/12/2026] Rams (13/12 15:15) : « sur la courbe plus bas, pas assez fluides les mises à jour, et le côté droit indique 20P : cela
// correspond à quoi ». « 20P » = 20 points : les clôtures des 20 dernières bougies de la paire, dans le mode affiché. Avant (*code*) : la courbe n'était
// repeinte que tous les 4 trames (≈ 4 s, 19c RENDUS / 08 tous les 4 battements), en segments droits, sans le prix en direct, et l'étiquette « 20P »
// cachait son bout. Désormais : même matière (ps.candles du serveur, l'écran ne calcule rien d'autre), + le prix en direct au bout quand il a bougé
// depuis la dernière clôture ; tracé lissé (courbes entre les milieux des points, chaque point de la courbe reste un vrai prix) ; repeinte à CHAQUE trame
// de la vue (1 s) mais seulement si un prix a changé ; au-dessus, en clair : « Prix · 20 bougies <pas du mode> » et la variation sur la courbe.
// [GO AA RÉELLE · 13/12/2026] Rams (16:17) : « je préfère bougies correspondantes de 5 min à 24 h, ou correspondant aux bougies que les bots décident
// pour ouvrir un trade » — le libellé dit le PAS des bougies sur lesquelles les bots du mode décident (02 _getActiveRealTimeframe, celui que 10f lit),
// en minutes ou en heures : 5 min · 15 min · 1 h · 4 h · 24 h. AA sur bougies inventées (08 _simCandleStep, une par 3 battements) : « inventées de 3 s ».
function _ac2SparkPas(ps) {
  const m = S.tradingMode;
  const reelle = m !== 'sim' || (typeof _aaReelle === 'function' && _aaReelle());
  if (!reelle) return 'inventées de 3 s';
  // [GO INTERVALLE · 13/12/2026] l'AA : le pas de CETTE paire, choisi par sa volatilité (08 projection → ps._pas, porté aux écrans par la vue)
  const tf = (m === 'sim' && ps && ps._pas) ? ps._pas : (typeof _getActiveRealTimeframe === 'function') ? _getActiveRealTimeframe() : (m === 'real' ? (S.realTimeframe || '15m') : (S.paperRealTimeframe || '15m'));
  return 'de ' + (({ '5m': '5 min', '15m': '15 min', '1h': '1 h', '4h': '4 h', '1j': '24 h' })[tf] || tf);
}
function _ac2Spark(pair) {
  const k = pair.replace('/', '_');
  const ps = S.pairStates && S.pairStates[pair];
  const spark = document.getElementById('ac2_spark_' + k);
  if (!ps || !spark) return false;
  const ph = (ps.candles || []).slice(-20).map(c => c && c.c).filter(v => typeof v === 'number' && isFinite(v));
  const live = Number(ps.price);
  if (ph.length && isFinite(live) && live > 0 && live !== ph[ph.length - 1]) ph.push(live);   // le prix en direct au bout de la courbe
  const chgEl = document.getElementById('ac2_sparkchg_' + k), lblEl = document.getElementById('ac2_sparklbl_' + k);
  const lbl = 'Prix · ' + Math.min(20, (ps.candles || []).length) + ' bougies ' + _ac2SparkPas(ps);
  if (lblEl && lblEl.textContent !== lbl) { lblEl.textContent = lbl; lblEl.title = 'La courbe : clôtures des ' + Math.min(20, (ps.candles || []).length) + ' dernières bougies de la paire (mode affiché) et, au bout, le prix en direct'; }
  if (ph.length < 5) { if (chgEl) chgEl.textContent = '—'; return false; }
  const W = spark.clientWidth, H = spark.clientHeight || 28;
  if (!(W > 0) || !(H > 0)) return false;   // carte repliée ou cachée : rien à peindre (elle le sera à la trame où elle se montre)
  const sig = W + '|' + H + '|' + ph.join(',');
  if (spark._auraSig === sig) return false;   // rien n'a bougé depuis la dernière peinture
  spark._auraSig = sig;
  const chg = (ph[ph.length - 1] - ph[0]) / ph[0] * 100;
  if (chgEl && isFinite(chg)) {
    const t = (chg >= 0 ? '+' : '') + (Math.abs(chg) >= 0.1 ? chg.toFixed(2) : chg.toFixed(3)) + ' %';
    if (chgEl.textContent !== t) chgEl.textContent = t;
    chgEl.style.color = chg > 0 ? 'var(--up)' : chg < 0 ? 'var(--down)' : 'var(--t3)';
    chgEl.title = 'Variation du prix sur la courbe (première clôture → prix en direct)';
  }
  const DPR = window.devicePixelRatio || 1;
  if (spark.width !== Math.round(W * DPR)) spark.width = Math.round(W * DPR);
  if (spark.height !== Math.round(H * DPR)) spark.height = Math.round(H * DPR);
  const x = spark.getContext('2d');
  x.setTransform(DPR, 0, 0, DPR, 0, 0);
  x.clearRect(0, 0, W, H);
  const mn = Math.min(...ph), mx = Math.max(...ph), rng = (mx - mn) || 1;
  const cfg = PAIRS[pair] || { color: '#38d4f5' };
  const pts = ph.map((p, i) => [(i / (ph.length - 1)) * W, H - 2 - ((p - mn) / rng) * (H - 4)]);
  const trace = () => {   // lissé : courbe quadratique d'un milieu au suivant, passant par chaque point comme sommet de contrôle
    x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) { const mxp = (pts[i][0] + pts[i + 1][0]) / 2, myp = (pts[i][1] + pts[i + 1][1]) / 2; x.quadraticCurveTo(pts[i][0], pts[i][1], mxp, myp); }
    x.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  };
  const grad = x.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, cfg.color + '40');
  grad.addColorStop(1, cfg.color + '00');
  x.beginPath(); trace(); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fillStyle = grad; x.fill();
  x.beginPath(); trace();
  x.strokeStyle = cfg.color; x.lineWidth = 1.5; x.lineJoin = 'round'; x.lineCap = 'round';
  x.shadowColor = cfg.color; x.shadowBlur = 6; x.stroke(); x.shadowBlur = 0;
  const e = pts[pts.length - 1];   // le point du prix en direct
  x.beginPath(); x.arc(Math.min(W - 2.5, e[0]), e[1], 2.2, 0, Math.PI * 2); x.fillStyle = cfg.color; x.fill();
  return true;
}
// toutes les cartes, à chaque trame de la vue (19c RENDUS) : seules celles dont un prix a bougé sont repeintes
function ac2SparkTous() {
  try { Object.keys(PAIRS).forEach(function (p) { try { _ac2Spark(p); } catch (e) {} }); } catch (e) {}
}
window._ac2Spark = _ac2Spark;
window.ac2SparkTous = ac2SparkTous;


// ──────────────────────────────────────────────────────────────────────
// Long-press sur une brique active → confirmation de fermeture forcée
// Délai 600ms, uniquement sur les briques avec position ouverte
// ──────────────────────────────────────────────────────────────────────
