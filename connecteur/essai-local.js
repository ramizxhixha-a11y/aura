// [CONNECTEUR · 06/12/2026] connecteur/essai-local.js — essayer le connecteur depuis une session de code.
//   NODE_USE_ENV_PROXY=1 node connecteur/essai-local.js <outil> ['{"arg":…}']
//       le CŒUR (lib/aura.js) contre le VRAI aura-pont ; l'accès GitHub est celui de la session (aura-pont rattaché par add_repo, SANS le
//       cloner : le proxy de la session pose le jeton) — aucun PAT sur le disque.
//   node connecteur/essai-local.js --url <adresse /api/mcp/<clé>> <outil> ['{"arg":…}']
//       l'adresse DÉPLOYÉE, en vrai MCP : initialize, tools/list, puis tools/call. L'adresse porte la clé : ne jamais l'écrire dans un fichier.
// outils : aura_etat, aura_journal, aura_ordres, aura_ping, aura_diag, aura_lire, aura_regles
'use strict';
const aura = require('./lib/aura.js');
const argv = process.argv.slice(2);
let url = null; if (argv[0] === '--url') { url = argv[1]; argv.splice(0, 2); }
const outil = argv[0], args = argv[1] ? JSON.parse(argv[1]) : {};
if (!outil) { console.error('usage : [--url <adresse>] <outil> [json]'); process.exit(2); }
(async () => {
  if (!url) {
    const r = await aura.rpc({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: outil, arguments: args } }, { journal: m => console.error('[journal] ' + m) });
    if (r.error) { console.error('erreur JSON-RPC : ' + JSON.stringify(r.error)); process.exit(1); }
    console.log(r.result.content[0].text); process.exit(r.result.isError ? 1 : 0);
  }
  const post = async (m) => { const t0 = Date.now(); const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: JSON.stringify(m) }); const t = await r.text(); return { st: r.status, t, ms: Date.now() - t0 }; };
  const i = await post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'essai-local', version: '1' } } });
  console.error('initialize · HTTP ' + i.st + ' · ' + i.ms + ' ms · ' + i.t.slice(0, 160));
  const n = await post({ jsonrpc: '2.0', method: 'notifications/initialized' }); console.error('notification · HTTP ' + n.st);
  const l = await post({ jsonrpc: '2.0', id: 2, method: 'tools/list' }); let noms = []; try { noms = JSON.parse(l.t).result.tools.map(x => x.name); } catch (e) {}
  console.error('tools/list · HTTP ' + l.st + ' · ' + noms.join(', '));
  const c = await post({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: outil, arguments: args } });
  console.error('tools/call ' + outil + ' · HTTP ' + c.st + ' · ' + c.ms + ' ms');
  let j = null; try { j = JSON.parse(c.t); } catch (e) {}
  if (!j || !j.result) { console.log(c.t.slice(0, 2000)); process.exit(1); }
  console.log(j.result.content[0].text); process.exit(j.result.isError ? 1 : 0);
})().catch(e => { console.error('échec : ' + e.message); process.exit(1); });
