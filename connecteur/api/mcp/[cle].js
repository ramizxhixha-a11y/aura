// [CONNECTEUR · 06/12/2026] VERSION 1 (06/12/2026) · connecteur/api/mcp/[cle].js — la porte HTTP du connecteur MCP d'AURA (Vercel, fonction Node).
// Adresse : https://<projet>.vercel.app/api/mcp/<AURA_CLE>. Une clé fausse ou absente → 404 « introuvable » (rien n'est dit de plus).
// Transport MCP « HTTP sans session » : POST d'un message (ou d'un lot) JSON-RPC → réponse JSON ; une notification seule → 202 ;
// GET (flux SSE du serveur) → 405 : ce connecteur n'envoie rien de lui-même. Le cœur et ses règles : connecteur/lib/aura.js.
// Journal Vercel : le nom de l'outil, la durée, le refus — jamais la clé, le PAT, ni une valeur de l'app.
'use strict';
const { rpc, cleValide, client } = require('../../lib/aura.js');
const MAX_CORPS = 65536;

function lireCorps(req) {
  return new Promise((ok, ko) => {
    let n = 0; const morceaux = [];
    req.on('data', b => { n += b.length; if (n > MAX_CORPS) { ko(new Error('corps trop long')); req.destroy(); } else morceaux.push(b); });
    req.on('end', () => ok(Buffer.concat(morceaux).toString('utf8')));
    req.on('error', ko);
  });
}
function envoyer(res, code, corps) {
  res.statusCode = code;
  res.setHeader('Cache-Control', 'no-store');
  if (corps === undefined) return res.end();
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(corps));
}

module.exports = async function porte(req, res) {
  const cle = req.query && typeof req.query.cle === 'string' ? req.query.cle : '';
  if (!cleValide(cle, process.env.AURA_CLE)) { res.statusCode = 404; res.setHeader('Content-Type', 'text/plain; charset=utf-8'); return res.end('introuvable'); }
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return envoyer(res, 405); }
  let msg;
  try {
    let brut = req.body;
    if (brut === undefined || brut === null) brut = await lireCorps(req);
    msg = typeof brut === 'string' ? JSON.parse(brut) : (Buffer.isBuffer(brut) ? JSON.parse(brut.toString('utf8')) : brut);
  } catch (e) { return envoyer(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON illisible' } }); }
  const o = { client: client({ pat: process.env.AURA_PONT_PAT || null }), journal: m => console.log('[aura8] ' + m) };
  if (Array.isArray(msg)) {
    if (!msg.length || msg.length > 10) return envoyer(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'lot vide ou de plus de 10 messages' } });
    const reps = (await Promise.all(msg.map(m => rpc(m, o)))).filter(Boolean);
    return reps.length ? envoyer(res, 200, reps) : envoyer(res, 202);
  }
  const rep = await rpc(msg, o);
  return rep ? envoyer(res, 200, rep) : envoyer(res, 202);
};
