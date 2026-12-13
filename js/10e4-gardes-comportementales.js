// [FREIN · 27/09/2026] VERSION 20260927f · commentaire corrigé : le plafond du jour a été atteint à 09:24 (backup Rams 10:54), pas à 10:30 — aucun changement de code
// [PLAFOND DU CERVEAU · 27/09/2026] VERSION 20260927e · transition : le jour de la mise à jour, les ouvertures d'AVANT (bots et cerveau mêlés, non marquées) ne comptent plus pour le cerveau — sinon il restait bloqué jusqu'à minuit
// [PLAFOND DU CERVEAU · 27/09/2026] VERSION 20260927d · le plafond d'ouvertures par jour ne compte plus et ne bloque plus les trades des bots (ouverture marquée « bot ») — il reste pour le cerveau ; le refroidissement de 15 min après une perte s'applique à tous
// ▓▓▓ VERSION 20260906c ▓▓▓
// 10e4-gardes-comportementales.js — Gardes comportementales : cooldown par paire après perte,
// mise ≤ précédente après perte, plafond d'ouvertures par jour selon le régime (décision 09c)
// [P4 · 06/09/2026] BRIQUE 4 DU PONT ANALYTICS→DÉCISION. Module dédié (10f = 590 l., non touché).
// Ordre de chargement OBLIGATOIRE : juste après 10e3, avant 10f (dans le HTML).
// Source VIVANTE : ps.trades de S.pairStates (multiplexé PAR MODE via _activeWallet, 02) —
//   entrée {type:'open', stakeUsdt, ts} écrite à chaque ouverture (09c et ouverture manuelle 02),
//   entrée {type:'position', stakeUsdt, pnlUsdt, ts} écrite à chaque clôture (closePosition 02).
// Jusqu'ici le revenge trading et l'overtrading étaient DÉTECTÉS (06 : « 16× revenge, 69 trades/j »)
// sans effet sur l'ouverture. L'anti-revenge v84 (06) reste actif : il est GLOBAL (toutes paires)
// et ne se déclenche que sur grosse perte ou série ; ces gardes sont PAR PAIRE et systématiques.
//   COOLDOWN   : dernière clôture de la paire perdante depuis < 15 min      → veto
//   MISE       : dernière clôture de la paire perdante                      → mise ≤ sa mise (stakeCap)
//   PLAFOND/J  : ouvertures du jour LOCAL (toutes paires du wallet actif) ≥ plafond du régime → veto
//                CALM 40 · bull/bear 80 · volatile* libre
// Le jour local est le même référentiel que la heatmap (10e3, getHours) : une seule horloge.
// Pas de cache : appelé uniquement quand une ouverture est tentée (pas à chaque cycle).
const BEHAV_COOLDOWN_MS  = 15 * 60 * 1000;
const BEHAV_DAY_CAP_CALM = 40;
const BEHAV_DAY_CAP_NORM = 80;

// Plafond d'ouvertures par jour selon le régime (Infinity = libre).
function _behavRegimeCap(regime) {
  if (regime === 'calm') return BEHAV_DAY_CAP_CALM;
  if (regime === 'bull' || regime === 'bear') return BEHAV_DAY_CAP_NORM;
  return Infinity;
}

// Dernière clôture horodatée d'une liste de trades (ou null).
function _behavLastClose(trades) {
  if (!Array.isArray(trades)) return null;
  for (let i = trades.length - 1; i >= 0; i--) {
    const t = trades[i];
    if (t && t.type === 'position' && typeof t.ts === 'number' && t.ts > 0) return t;
  }
  return null;
}

// [PLAFOND DU CERVEAU · 27/09/2026] transition (une seule journée) : ce matin, 40 ouvertures non marquées — bots et cerveau mêlés, indiscernables —
// ont rempli le plafond. L'heure du premier chargement de cette version est gardée sur l'appareil ; ce jour-là, les ouvertures
// non marquées d'AVANT ne comptent pas pour le cerveau (le cerveau n'a jamais dépassé 26 ouvertures / jour). Dès le lendemain :
// sans effet (chaque ouverture de bot est marquée).
var _behavSplitAt = 0;
try { _behavSplitAt = Number(localStorage.getItem('aura_behav_bot_split')) || 0; if (!_behavSplitAt) { _behavSplitAt = Date.now(); localStorage.setItem('aura_behav_bot_split', String(_behavSplitAt)); } } catch (e) { _behavSplitAt = 0; }
// Nombre d'ouvertures du jour local courant, toutes paires du wallet passé.
function _behavDayOpens(pairStates, now) {
  const d = new Date(now);
  const y = d.getFullYear(), m = d.getMonth(), j = d.getDate();
  const _sd = _behavSplitAt ? new Date(_behavSplitAt) : null;
  const _splitToday = !!(_sd && _sd.getFullYear() === y && _sd.getMonth() === m && _sd.getDate() === j);
  let n = 0;
  Object.keys(pairStates || {}).forEach(function (k) {
    const tr = pairStates[k] && pairStates[k].trades;
    if (!Array.isArray(tr)) return;
    for (let i = tr.length - 1; i >= 0; i--) {
      const t = tr[i];
      if (!t || t.type !== 'open' || typeof t.ts !== 'number') continue;
      if (t.bot) continue;   // [PLAFOND DU CERVEAU · 27/09/2026] ouverture d'un bot : sa cadence est réglée par son mérite (03 _botStakeMult), pas par ce plafond
      if (_splitToday && t.ts < _behavSplitAt) continue;   // transition : avant la séparation, le jour même
      const td = new Date(t.ts);
      if (td.getFullYear() === y && td.getMonth() === m && td.getDate() === j) n++;
    }
  });
  return n;
}

// Verdict pur : {veto, reason, coolLeftMin, stakeCap, lastLossUsd, dayCount, dayCap, regime}.
// [PLAFOND DU CERVEAU · 27/09/2026] opts.bot : l'ouverture vient d'un bot (04 executePending) — le plafond du jour ne s'applique pas à lui.
// Posé le 06/09 contre l'excès de trades du CERVEAU (backups : jamais atteint, max 26 ouvertures / jour en EV) ; depuis que
// les bots surveillent en permanence (20260927a), leurs ouvertures l'ont rempli à 09:24 (backup Rams 27/09 10:54 ; 10:30 écrit avant, faux) et
// bloquaient le cerveau le reste de la journée. Le refroidissement après perte et le plafond de mise s'appliquent à tous.
function _behavVerdict(pairStates, pair, regime, now, opts) {
  const out = { veto: false, reason: null, coolLeftMin: 0, stakeCap: 0, lastLossUsd: 0, dayCount: 0, dayCap: Infinity, regime: regime };
  const ps = pairStates && pairStates[pair];
  const last = _behavLastClose(ps && ps.trades);
  if (last && (Number(last.pnlUsdt) || 0) < 0) {
    out.lastLossUsd = Number(last.pnlUsdt) || 0;
    if ((Number(last.stakeUsdt) || 0) > 0) out.stakeCap = Number(last.stakeUsdt);
    const since = now - last.ts;
    if (since >= 0 && since < BEHAV_COOLDOWN_MS) {
      out.coolLeftMin = Math.ceil((BEHAV_COOLDOWN_MS - since) / 60000);
      out.veto = true;
      out.reason = 'Cooldown après perte · dernière clôture −$' + Math.abs(out.lastLossUsd).toFixed(2) + ' il y a ' + Math.floor(since / 60000) + ' min (15 min requis, reste ' + out.coolLeftMin + ' min)';
      return out;
    }
  }
  out.dayCap = (opts && opts.bot) ? Infinity : _behavRegimeCap(regime);
  out.dayCount = _behavDayOpens(pairStates, now);
  if (out.dayCount >= out.dayCap) {
    out.veto = true;
    out.reason = 'Plafond journalier · ' + out.dayCount + ' ouverture(s) aujourd\u2019hui (régime ' + String(regime).toUpperCase() + ', max ' + out.dayCap + ')';
  }
  return out;
}

// Porte d'ouverture (consommateur unique : 09c, après le veto ECO ; plafond de mise avant l'anti-négatif).
// [GO CARTES AA · 13/12/2026] Rams (13/12 15:15) : « pourquoi 40 trades par jour max ? pourquoi pas plus ? ». *app* 13/12 14:10 UTC : l'AA à 40
// ouvertures, plus rien ouvert de la journée (brainLog : « Plafond journalier · 40 ouverture(s) … régime CALM, max 40 » sur BTC, XRP, DOGE, PEPE, LINK,
// ETH, consensus 58 à 74 %) → toutes les cartes « HOLD », mise $0. Cause (*code*) : depuis le 27/09 (04 « DÉCISION COMMUNE ») aucun bot n'ouvre seul —
// chaque ouverture automatique passe par la décision commune (10f), que ce plafond prenait pour « le cerveau » ; depuis le 11/12 (12b) cette décision est
// celle des BOTS. Or ce plafond n'a jamais été fait pour eux (27/09 : « il ne compte plus et ne bloque plus les trades des bots »), et 40 / 80 n'ont pas
// de mesure (posés le 06/09 ; le cerveau d'alors n'avait jamais dépassé 26 ouvertures / jour). Désormais : quand les bots TIENNENT la décision de la paire
// à ce battement (12b _bdTient : leur décision fraîche, hors repli), l'ouverture est la leur → pas de plafond du jour, dans les trois modes (mêmes bots ;
// le RE garde SA porte : le seuil appris, 10f). Restent : le refroidissement de 15 min après une perte et la mise ≤ mise précédente (pour tous), et le
// plafond du jour pour une décision qui n'est pas celle des bots (repli 12b, règle débranchée). Réversible : la règle bots / disciples débranchée (12b) rend
// le plafond à toute ouverture dès le battement suivant ; les ouvertures « commun » déjà faites ce jour-là restent hors du compte (relecture séparée du 13/12).
function _behavParBots(pair) {   // 12b _bdTient répond non quand la règle est débranchée (12b actif) ou en repli, et hors du battement qui a décidé
  try { return typeof window !== 'undefined' && typeof window._bdTient === 'function' && window._bdTient(pair) === true; } catch (e) { return false; }
}
function _behavGateForOpen(pair) {
  const regime = (typeof detectMarketRegime === 'function') ? detectMarketRegime() : 'calm';
  const pairStates = (typeof S !== 'undefined' && S && S.pairStates) ? S.pairStates : null;
  const bot = (typeof window !== 'undefined' && window._openingBot) || (_behavParBots(pair) ? 'commun' : null);   // [PLAFOND DU CERVEAU · 27/09/2026] posé par 04 le temps d'une ouverture de bot ; [GO CARTES AA · 13/12/2026] « commun » : la décision des bots (12b)
  return _behavVerdict(pairStates, pair, regime, Date.now(), bot ? { bot: bot } : null);
}
window._behavParBots = _behavParBots;
window._behavVerdict = _behavVerdict;
window._behavGateForOpen = _behavGateForOpen;
