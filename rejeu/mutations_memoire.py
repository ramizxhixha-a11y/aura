# rejeu/mutations_memoire.py — [GO MÉMOIRE · 06/12/2026, b : une bougie = une preuve] chaque mutation casse EXPRÈS la livraison (03m module, 10f poussée, 03 enrichMemory /
# _dcForwardJudge, 09b2 purge) ; banc-memoire-apprise.js doit voir chacune (le banc lit le dépôt muté par BANC_ROOT ; le code d'avant, par git).
# usage : python3 -I rejeu/mutations_memoire.py <racine du dépôt>      → « TUÉES : n / n » attendu
import os, sys, subprocess, tempfile, shutil
R = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
MOD, F10, F03, F9B2 = 'js/03m-memoire-apprise.js', 'js/10f-resolveur-cycle.js', 'js/03-per-pair-position-buttons-controls-buid.js', 'js/09b2-save-load.js'
M = [
  ('poids = meilleure longueur (dans l\'échantillon)', MOD, "  function weight(a) { var m = state(a); return edge(m.live, win()); }", "  function weight(a) { var m = state(a), b = -1; Object.keys(m.rec).forEach(function (k) { b = Math.max(b, edge(m.rec[k], win())); }); return Object.keys(m.rec).length ? b : 0; }"),
  ('poids jamais négatif', MOD, "  function weight(a) { var m = state(a); return edge(m.live, win()); }", "  function weight(a) { var m = state(a); return Math.max(0, edge(m.live, win())); }"),
  ('avance sans le + 2', MOD, "  function edge(bits, W) { var q = tally(bits, W); return q.G ? q.sum / (q.G + 2) : 0; }", "  function edge(bits, W) { var q = tally(bits, W); return q.G ? q.sum / (q.G + 1) : 0; }"),
  ('une note = une preuve (bougie ignorée)', MOD, "    if (s && !(last === cand && cand === cand)) s += '|';", "    if (s) s += '|';"),
  ('bougie de la photo non posée', MOD, "c: (Number(snap.k) > 0) ? Number(snap.k) : null };", "c: null };"),
  ('bougie inconnue regroupée', MOD, "    if (s && !(last === cand && cand === cand)) s += '|';", "    if (s && !(last === cand || (last !== last && cand !== cand))) s += '|';"),
  ('longueurs à partir de 2', MOD, "    for (var k = 1; k < max && k <= n; k *= 2) out.push(k);", "    for (var k = 2; k < max && k <= n; k *= 2) out.push(k);"),
  ('garde = longueur retenue (pas × 2)', MOD, "  function cap(a) { return Math.min(keepMax(), 2 * state(a).k); }", "  function cap(a) { return Math.min(keepMax(), state(a).k); }"),
  ('égalité : on change de longueur', MOD, "if (e > bestE + 1e-12) { bestE = e; bestK = k; }", "if (e >= bestE - 1e-12) { bestE = e; bestK = k; }"),
  ('note sans rappel', MOD, "          var p = mp.p[k]; if (p !== 1 && p !== -1) return;", "          var p = mp.p[k] || -1;"),
  ('avance réelle jamais notée', MOD, "        if (mp.l === 1 || mp.l === -1) { m.live = note(m.live, m.lc, cand, (mp.l > 0) === !!aligned, KEEP); m.lc = cand; m.n++; }", "        m.n++;"),
  ('pas de borne FIT_KEEP au jugement', MOD, "      if (Array.isArray(a.memory)) while (a.memory.length > KEEP) a.memory.shift();", ""),
  ('rappel du plus récent à égalité', MOD, "if (s >= bestS) { bestS = s; best = ep; }", "if (s > bestS) { bestS = s; best = ep; }"),
  ('prédiction de la longueur retenue = la plus courte', MOD, "        if (j === K) kept = hit;", "        if (j === 1) kept = hit;"),
  ('10f : l\'ancien « faux » (−|vote|) en EV', F10, "bias = recall.strength * _memWeight(a) * (recall.memory.won ? _v : -_v); }", "bias = recall.strength * _memWeight(a) * (recall.memory.won ? _v : -Math.abs(_v)); }"),
  ('10f : RE prend la nouvelle poussée', F10, "    if (_memNew && !_memRE) {", "    if (_memNew) {"),
  ('10f : RE lit toute la mémoire', F10, "recallMemory(_memNew ? { memory: (a.memory || []).slice(-20) } : a, pair, _v)", "recallMemory(a, pair, _v)"),
  ('10f : « rappelé » non compté', F10, "      if (recall) { recall.memory.recalled = (recall.memory.recalled || 0) + 1; bias =", "      if (recall) { bias ="),
  ('03 : enrichMemory coupe à 30', F03, "  if(agent.memory.length > ((typeof _memCap === 'function') ? _memCap(agent) : 30)) agent.memory.shift();", "  if(agent.memory.length > 30) agent.memory.shift();"),
  ('03 : la photo jugée sans les prédictions', F03, "window.__voteOverride = { pair: pair, votes: snap.votes, mem: snap.mem || null };", "window.__voteOverride = { pair: pair, votes: snap.votes };"),
  ('09b2 : purge garde le texte des 5 plus vieux', F9B2, "        if (i < list.length - 5 && e && typeof e.metaphor === 'string' && e.metaphor.length > 60) {", "        if (i >= 5 && e && typeof e.metaphor === 'string' && e.metaphor.length > 60) {"),
]
NEED = [MOD, F10, F03, F9B2, 'js/09b1-build-snapshot.js', 'AURA8_v118.html']
tues, vivants = 0, []
for nom, f, a, b in M:
    src = open(os.path.join(R, f), encoding='utf-8').read()
    assert src.count(a) == 1, ('ancre', nom, src.count(a))
    tmp = tempfile.mkdtemp(prefix='mutmem-')
    try:
        for g in NEED:
            os.makedirs(os.path.dirname(os.path.join(tmp, g)) or tmp, exist_ok=True)
            shutil.copy(os.path.join(R, g), os.path.join(tmp, g))
        open(os.path.join(tmp, f), 'w', encoding='utf-8').write(src.replace(a, b))
        env = dict(os.environ, BANC_ROOT=tmp)
        r = subprocess.run(['node', os.path.join(R, 'banc-memoire-apprise.js')], capture_output=True, text=True, timeout=600, cwd=R, env=env)
        ech = [l.strip()[2:40] for l in r.stdout.splitlines() if l.startswith('  ✗ ')]
        if r.returncode != 0 and ech: tues += 1; print('  tuée   · ' + nom + ' → ' + ', '.join(e.split(' ')[0] for e in ech))
        else: vivants.append(nom); print('  VIVANTE · ' + nom)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
print('TUÉES : %d / %d' % (tues, len(M)) + ('' if not vivants else ' — vivantes : ' + ' ; '.join(vivants)))
sys.exit(0 if not vivants else 1)
