# rejeu/mutations_argent_ev.py — [GO ARGENT EV · 18/12/2026] 12 mutations de la voie des bots de l'EV (10f) et de la garde de volatilité (03) ; banc-argent-ev.js doit toutes les tuer
# usage : python3 -I rejeu/mutations_argent_ev.py
import shutil, subprocess, os
src = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = 'js/10f-resolveur-cycle.js'
G = 'js/03-per-pair-position-buttons-controls-buid.js'
M = [(F, 'const _voieBots = _ecoleBots || _reChOK || _evBots;', 'const _voieBots = _ecoleBots || _reChOK;'),                          # retour au code d'avant
     (F, "&& _tfKey(_modeTf()) !== '15m' && !(S.paperRealConfig", "&& _modeTf() !== '15m' && !(S.paperRealConfig"),                       # 5 min ouvrirait
     (F, "&& _tfKey(_modeTf()) !== '15m' && !(S.paperRealConfig", "&& true && !(S.paperRealConfig"),                                       # 15 min aussi
     (F, "const _evBots = (S.tradingMode === 'paperReal' && !!_dcR && _dcR.mode === 'bots' &&", "const _evBots = (S.tradingMode === 'paperReal' && !!_dcR &&"),   # repli compté
     (F, "const _evBots = (S.tradingMode === 'paperReal' &&", "const _evBots = (S.tradingMode !== 'sim' &&"),                              # le RE entrerait
     (F, "!(S.paperRealConfig && S.paperRealConfig.voieBots === 0));", "true);"),                                                           # plus débranchable
     (F, 'const _boost = (_thOn || _voieBots) ? 0 : _boostHand;', 'const _boost = (_thOn || _ecoleBots || _reChOK) ? 0 : _boostHand;'),   # coup de pouce ajouté
     (F, "if(action==='hold' || effectiveConviction < (_voieBots ? _VOIX_ECOLE : 0.15)) {", "if(action==='hold' || effectiveConviction < (_ecoleBots || _reChOK ? _VOIX_ECOLE : 0.15)) {"),   # 0,15 garde l'EV
     (G, "if(cv / _kCv > G.cvVeto) return { status:'veto'", "if(cv > G.cvVeto) return { status:'veto'"),                          # garde d'avant
     (G, "const _kCv = (S.tradingMode === 'paperReal' && typeof _modeTfScale", "const _kCv = (true && typeof _modeTfScale"),       # AA / RE aussi
     (G, "if(cv / _kCv > G.cvWarn) return { status:'warn'", "if(cv > G.cvWarn) return { status:'warn'"),                               # avertissement d'avant
     (G, "const _kCv = (S.tradingMode === 'paperReal' && typeof _modeTfScale", "const _kCv = (S.tradingMode !== 'sim' && typeof _modeTfScale"),   # le RE aussi (relecture 2)
]
FICHIERS = [F, G, 'js/02-state-init.js', 'js/18d-jour.js', 'js/12b-regle-disciples.js', 'AURA8_v118.html', 'rejeu/plancher_ev.py']
tot = tue = 0
for f, a, b in M:
    d = '/tmp/mutations_argent_ev'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d + '/js'); os.makedirs(d + '/rejeu')
    for x in FICHIERS:
        shutil.copy(os.path.join(src, x), os.path.join(d, x))
    s = open(os.path.join(d, f), encoding='utf-8').read(); assert s.count(a) == 1, ('NON POSÉ', a); open(os.path.join(d, f), 'w', encoding='utf-8').write(s.replace(a, b))
    r = subprocess.run(['node', os.path.join(src, 'banc-argent-ev.js')], env=dict(os.environ, BANC_ROOT=d), capture_output=True, text=True)
    tot += 1; k = r.returncode != 0; tue += k
    print(('TUÉE ' if k else 'SURVIT ') + f + ' : ' + a.strip()[:70] + ' → ' + b.strip()[:50])
print(tue, '/', tot)
