# rejeu/mutations_jour.py — [GO JOUR · 06/12/2026] chaque mutation casse EXPRÈS la livraison (18d, 10f, 10g, 10e6, 10i, 10c, 07, 03) ;
# banc-jour.js doit voir chacune (il lit le dépôt muté par BANC_ROOT).
# usage : python3 -I rejeu/mutations_jour.py <racine du dépôt>      → « TUÉES : n / n » attendu
import os, sys, subprocess, tempfile, shutil
R = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
M18, F10, F10G, F6, F10I, F10C, F07, F03 = 'js/18d-jour.js', 'js/10f-resolveur-cycle.js', 'js/10g-resolveur-ev-csv.js', 'js/10e6-frais-slippage.js', 'js/10i-intel-bus.js', 'js/10c-profil-ab-contexte.js', 'js/07-v90-mode-bunker-sos.js', 'js/03-per-pair-position-buttons-controls-buid.js'
M = [
  ('18d : jour non mis à l\'échelle', M18, "'1j': 11.99 };", "'1j': 1 };"),
  ('18d : migration sans marque', M18, "      cfg.jour = MARQUE;\n", "\n"),
  ('18d : la migration touche le RE', M18, "      setPaperRealTimeframe('1j');", "      setPaperRealTimeframe('1j'); S.realTimeframe = '1j';"),
  ('18d : clé = pas brut (5 min ≠ 15 min)', M18, "  function tfKey(tf) { tf = tf || '15m'; return (tf !== '15m' && TF_ECHELLE[tf] && TF_ECHELLE[tf] !== 1) ? tf : '15m'; }", "  function tfKey(tf) { return tf || '15m'; }"),
  ('18d : échelle d\'une position = pas du mode', M18, "  function posTfScale(pos) { return tfScale((pos && pos._tf) || '15m'); }", "  function posTfScale(pos) { return tfScale(modeTf()); }"),
  ('10f : TP d\'ouverture sans k dans la somme', F10, "const tpPctE=Math.max(0.6*_k,effectiveConviction*3.2*(_k+volCV*9));", "const tpPctE=Math.max(0.6*_k,effectiveConviction*3.2*(1+volCV*9));"),
  ('10f : plancher du SL sans k', F10, "const slPctE   = Math.max(0.45*_k, Math.min(_slNoise, tpPctE / 1.4));", "const slPctE   = Math.max(0.45, Math.min(_slNoise, tpPctE / 1.4));"),
  ('10f : TP du cycle sans k', F10, "const tpPct=Math.max(1.2*_k,effectiveConviction*4.5*(_k+volCV*8));", "const tpPct=Math.max(1.2,effectiveConviction*4.5*(1+volCV*8));"),
  ('10f : perte max 1,5–3 % au jour', F10, "          var cap = Math.min(3 * _kc, Math.max(1.5 * _kc, 2 * slPct));", "          var cap = Math.min(3, Math.max(1.5, 2 * slPct));"),
  ('10f : places prises, la position ne se gère plus', F10, "window.__thNoteOnly && !(S.openPositions || []).some(p => p && p.pair === pair)) return;", "window.__thNoteOnly) return;"),
  ('10f : bilan des voix borné à 3 %', F10, "const _thCapD = Math.min(3 * _k, Math.max(1.5 * _k, 2 * _thSl))", "const _thCapD = Math.min(3, Math.max(1.5, 2 * _thSl))"),
  ('10f : filtre de mise sur volCV brut', F10, "  const volFilter = (volCV/_k)>0.05?0.85:(volCV/_k)<0.008?1.10:1.0;", "  const volFilter = volCV>0.05?0.85:volCV<0.008?1.10:1.0;"),
  ('10f : repli sans k', F10, ": _kf * Math.max(1.2, (Number(pos.conviction) || 0.4) * 4.5);", ": Math.max(1.2, (Number(pos.conviction) || 0.4) * 4.5);"),
  ('10g : bougie du flux acceptée', F10G, "    if (!(_ck && _ck._r)) {", "    if (!_ck) {"),
  ('10g : projection non vérifiée', F10G, "    if (!_pk || _pk.ts !== _ck.ts || _pk.o !== _ck.o || _pk.h !== _ck.h || _pk.l !== _ck.l || _pk.c !== _ck.c) {", "    if (false) {"),
  ('10g : mouvement max sans k', F10G, " * ((typeof _tfScale === 'function') ? _tfScale(tf) : 1);", ";"),
  ('10g : Binance exigé à tout pas', F10G, "  if (tf === '1j' || tf === '4h') {", "  if (true) {"),   # [GO EV 4 H · 16/12/2026] ancre suivie (10g : le jour ET 4 h)
  ('10e6 : gain visé sans k', F6, "  const s = (isFinite(k) && k > 0) ? k : 1;", "  const s = 1;"),
  ('10i : stop appris sans filtre de pas', F10I, "isFinite(t.path.mae) && ((t && t.tf) || '15m') === tf; })", "isFinite(t.path.mae); })"),
  ('10i : stop appris appliqué à tout pas', F10I, "    if ((pos._tf || '15m') !== ((r && r.tf) || '15m')) return null;   // [GO JOUR · 06/12/2026] règle d'un autre pas : ne s'applique pas\n    var dk", "    var dk"),
  ('10i : jalons sans T', F10I, "        if (ageMin >= m * _pt && P.at[m] === undefined)", "        if (ageMin >= m && P.at[m] === undefined)"),
  ('10i : horizon sans T', F10I, "    var _hm = r.H * ((typeof _tfTime === 'function') ? _tfTime(((r && r.tf) || '15m')) : 1);", "    var _hm = r.H;"),
  ('10i : stop sans k', F10I, "    var dk = r.d * ((typeof _tfScale === 'function') ? _tfScale(((r && r.tf) || '15m')) : 1);", "    var dk = r.d;"),
  ('10c : trade sans pas', F10C, "if (_ctf !== '15m') ctx.tf = _ctf;", ";"),
  ('07 : anti-zombie à 30 min', F07, "posAgeMs > 30 * 60 * 1000 * _zt && Math.abs(_cExitPct) < 0.3 * _zk", "posAgeMs > 30 * 60 * 1000 && Math.abs(_cExitPct) < 0.3"),
  ('07 : bascule à −0,2 %', F07, "      if (conflict && _cExitPct > -0.2 * _zk) {", "      if (conflict && _cExitPct > -0.2) {"),
  ('10i : emplacements sans filtre de pas', F10I, "    if (((t && t.tf) || '15m') !== _ctf) return false;\n", ""),
  ('18d : migration sans recalcul des règles', M18, "      ['_capRefresh', '_horizonRefresh', '_gainRefresh', '_stopRefresh'].forEach(", "      [].forEach("),
  ('03 : trade virtuel reborné à 3 %', F03, "cap = Math.min(3 * kq, Math.max(1.5 * kq, Number(capPct) || 2 * kq));", "cap = Math.min(3, Math.max(1.5, Number(capPct) || 2));"),
  ('03 : bilan des voix reborné', F03, "cp = c => Math.round(Math.min(3 * kq, Math.max(1.5 * kq, Number(c) || 2 * kq)) * 1000) / 1000;", "cp = c => Math.round(Math.min(3, Math.max(1.5, Number(c) || 2)) * 1000) / 1000;"),
]
NEED = [M18, F10, F10G, F6, F10I, F10C, F07, F03, 'js/02-state-init.js', 'AURA8_v118.html']
tues, vivants = 0, []
for nom, f, a, b in M:
    src = open(os.path.join(R, f), encoding='utf-8').read()
    assert src.count(a) == 1, ('ancre', nom, src.count(a))
    tmp = tempfile.mkdtemp(prefix='mutjour-')
    try:
        for g in NEED:
            os.makedirs(os.path.dirname(os.path.join(tmp, g)) or tmp, exist_ok=True)
            shutil.copy(os.path.join(R, g), os.path.join(tmp, g))
        open(os.path.join(tmp, f), 'w', encoding='utf-8').write(src.replace(a, b))
        r = subprocess.run(['node', os.path.join(R, 'banc-jour.js')], capture_output=True, text=True, timeout=600, cwd=R, env=dict(os.environ, BANC_ROOT=tmp))
        ech = [l.strip()[2:40] for l in r.stdout.splitlines() if l.startswith('  ✗ ')]
        if r.returncode != 0 and ech: tues += 1; print('  tuée   · ' + nom + ' → ' + ', '.join(e.split(' ')[0] for e in ech))
        else: vivants.append(nom); print('  VIVANTE · ' + nom)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
print('TUÉES : %d / %d' % (tues, len(M)) + ('' if not vivants else ' — vivantes : ' + ' ; '.join(vivants)))
sys.exit(0 if not vivants else 1)
