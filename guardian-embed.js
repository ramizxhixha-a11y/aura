// [GEL BOOT · 11/09/2026] VERSION 20260911a · PLUS RIEN au boot : 1er scan silencieux et 1er tick backup IDB à +120 s (au lieu de +4 s / +8 s, fenêtres exactes des deux gels de démarrage de 6-8 s) · scans silencieux sans code · ouverture du bouclier = état rendu d'abord, code ensuite (cache de session, sinon 1er fetch) · Relancer = code refait
// [GO GUARDIAN · 06/12/2026] VERSION 20261206k · écran (AURA sur le serveur) : bouclier = analyse faite SUR LE SERVEUR (lien direct), pastille = son résumé, « 📱 Analyser cet écran » pour la copie ;
//   Backup = état du serveur ou rien ; Guardian complet ouvert à la version chargée (?v=) et nommé « état du SERVEUR ».
// [GEL 09/09/2026] VERSION 20260909a · scan de code une fois par session (runAll en cache) · Relancer = code inclus · boîtes modales alert remplacées par des toasts (une boîte bloquait le bot 13,4 s)
/* ============================================================
   GUARDIAN EMBED · bouton flottant + panneau DANS AURA · maj 11/06/2026 (auto-scan périodique + toast)
   Charge après guardian-config.js + guardian-core.js.
   Donne au moteur l'accès live à S, au DOM et aux erreurs JS
   → active la comparaison UI↔état et la capture d'erreurs.
   ============================================================ */
(function(){
'use strict';
if(window.__guardianEmbed) return; window.__guardianEmbed = true;
// [GO GUARDIAN · 06/12/2026] la version chargée = le ?v= de CE script (DOC_V du HTML vit dans une fonction : invisible d'ici) — pour ouvrir Guardian complet à la même version
const _gdnV = (function(){ try { const cs = document.currentScript, m = cs && /[?&]v=([0-9]{8}[a-z])\b/.exec(cs.src || ''); return m ? m[1] : null; } catch(e){ return null; } })();

function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

ready(function(){
  if(!window.GuardianCore){ console.warn('[Guardian] core absent, embed annulé'); return; }

  /* ---- styles ---- */
  const css = `
  #gdnFab{position:fixed;right:14px;bottom:14px;z-index:99998;width:48px;height:48px;border-radius:50%;
    background:rgba(10,15,21,.92);border:1px solid rgba(56,212,245,.5);color:#38d4f5;font-size:22px;
    display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.5);
    transition:transform .15s, border-color .3s; user-select:none;-webkit-user-select:none}
  #gdnFab:active{transform:scale(.92)}
  #gdnFab.crit{border-color:#ff3d6b;color:#ff3d6b;animation:gdnPulse 1.4s infinite}
  #gdnFab.warn{border-color:#ffb830;color:#ffb830}
  #gdnFab .gdnDot{position:absolute;top:-2px;right:-2px;min-width:18px;height:18px;border-radius:9px;
    background:#ff3d6b;color:#fff;font-size:10px;font-weight:700;display:none;align-items:center;justify-content:center;padding:0 4px;font-family:monospace}
  @keyframes gdnPulse{0%,100%{box-shadow:0 4px 16px rgba(0,0,0,.5),0 0 0 0 rgba(255,61,107,.5)}50%{box-shadow:0 4px 16px rgba(0,0,0,.5),0 0 0 6px rgba(255,61,107,0)}}
  #gdnOverlay{position:fixed;inset:0;z-index:99999;background:rgba(2,4,6,.78);display:none}
  #gdnOverlay.open{display:block}
  #gdnPanel{position:fixed;right:0;top:0;bottom:0;width:min(440px,94vw);background:#070b10;border-left:1px solid rgba(56,212,245,.25);
    box-shadow:-8px 0 30px rgba(0,0,0,.6);display:flex;flex-direction:column;font-family:-apple-system,system-ui,sans-serif;color:#e8ecf1}
  #gdnPanel .gdnHead{padding:12px 14px;background:#0a0f15;border-bottom:1px solid rgba(56,212,245,.2);display:flex;align-items:center;justify-content:space-between}
  #gdnPanel .gdnHead b{color:#38d4f5;font-size:15px}
  #gdnClose{background:rgba(255,61,107,.12);border:1px solid rgba(255,61,107,.5);color:#ff3d6b;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;font-size:12px}
  #gdnBody{flex:1;overflow-y:auto;padding:12px 14px;font-size:13px}
  #gdnRun{width:100%;background:rgba(0,232,122,.1);border:1px solid #00e87a;color:#00e87a;padding:11px;border-radius:9px;font-weight:700;font-size:13px;cursor:pointer;font-family:inherit}
  #gdnRun:active{transform:scale(.98)}
  .gdnSum{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
  .gdnChip{padding:4px 11px;border-radius:20px;font-size:11px;font-weight:700;font-family:monospace}
  .gdnChip.crit{background:rgba(255,61,107,.12);color:#ff3d6b}
  .gdnChip.warn{background:rgba(255,184,48,.12);color:#ffb830}
  .gdnChip.ok{background:rgba(0,232,122,.12);color:#00e87a}
  .gdnGrp{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#8a96a8;margin:14px 0 4px}
  .gdnItem{padding:7px 9px;border-radius:8px;margin:5px 0;background:rgba(74,86,104,.08);border-left:3px solid #4a5668;font-size:11px}
  .gdnItem.ok{border-left-color:#00e87a}.gdnItem.info{border-left-color:#38d4f5}
  .gdnItem.warn{border-left-color:#ffb830;background:rgba(255,184,48,.06)}
  .gdnItem.crit{border-left-color:#ff3d6b;background:rgba(255,61,107,.08)}
  .gdnItem .t{font-weight:700}
  .gdnItem.crit .t{color:#ff3d6b}.gdnItem.warn .t{color:#ffb830}.gdnItem.ok .t{color:#00e87a}.gdnItem.info .t{color:#38d4f5}
  .gdnItem .d{color:#8a96a8;font-size:10px;margin-top:3px;line-height:1.5}
  .gdnItem .f{color:#38d4f5;font-size:10px;margin-top:4px;padding:5px 7px;background:rgba(56,212,245,.06);border-radius:5px;line-height:1.5}
  .gdnItem .f b{color:#ffb830}
  .gdnActions{display:flex;gap:6px;flex-wrap:wrap;padding:10px 14px;border-top:1px solid rgba(56,212,245,.2);background:#0a0f15}
  .gdnActions button{flex:1;min-width:84px;background:rgba(56,212,245,.1);border:1px solid #38d4f5;color:#38d4f5;border-radius:8px;padding:9px 6px;font-size:11px;font-weight:700;cursor:pointer;font-family:inherit}
  `;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  /* ---- DOM ---- */
  const _gdnLogo='<svg viewBox="0 0 100 100" width="1em" height="1em" style="vertical-align:-0.15em;display:inline-block" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gdnShE" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38d4f5"/><stop offset="100%" stop-color="#00e87a"/></linearGradient></defs><path d="M50 8 L84 22 V52 C84 72 68 86 50 92 C32 86 16 72 16 52 V22 Z" fill="none" stroke="url(#gdnShE)" stroke-width="7"/><path d="M34 50 L46 62 L68 36" fill="none" stroke="url(#gdnShE)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const fab=document.createElement('div'); fab.id='gdnFab'; fab.innerHTML=_gdnLogo+'<span class="gdnDot" id="gdnDot">0</span>';
  document.body.appendChild(fab);
  const ov=document.createElement('div'); ov.id='gdnOverlay';
  ov.innerHTML='<div id="gdnPanel">'
    +'<div class="gdnHead"><b>'+_gdnLogo+' Guardian</b><button id="gdnClose">Fermer ✕</button></div>'
    +'<div id="gdnBody"><button id="gdnRun">▶ Lancer l\'analyse</button><button id="gdnIci" style="display:none;width:100%;margin-top:6px;background:rgba(56,212,245,.06);border:1px solid rgba(56,212,245,.4);color:#8fdcef;padding:8px;border-radius:9px;font-size:11px;font-weight:700;cursor:pointer;font-family:inherit">📱 Analyser cet écran (sa copie)</button><div id="gdnOut" style="margin-top:10px"></div></div>'
    +'<div class="gdnActions">'
    +'<button data-a="json">⬇ JSON</button><button data-a="text">⬇ Texte</button>'
    +'<button data-a="backup">⬇ Backup</button><button data-a="reload">↻ Relancer</button>'
    +'<button data-a="full" style="grid-column:1 / -1;border-color:#38d4f5;color:#38d4f5;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;">'+_gdnLogo+' AURA Guardian complet (état LIVE)</button>'
    +'</div></div>';
  document.body.appendChild(ov);

  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function dl(c,n,t){
    const content = (typeof c==='string') ? c : JSON.stringify(c,null,2);
    // 1) natif d'abord : _fsWriteBackup (09b3, prouve sur cet appareil -> Download/AURA).
    //    Le blob <a>.click() est muet dans le WebView natif : sans ceci, les boutons
    //    JSON/Texte/Backup ne produisaient AUCUN fichier en natif.
    if (typeof window._fsWriteBackup === 'function' && (window.Capacitor || window.cordova)) {
      window._fsWriteBackup(content, n).then(function(ok){
        if(ok){ _gdnToast('Fichier ecrit : Download/AURA/'+n, true); }
        else {
          const b=new Blob([content],{type:t||'text/plain'});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);document.body.removeChild(a);},200);
        }
      }).catch(function(){});
      return;
    }
    const b=new Blob([content],{type:t||'text/plain'});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);document.body.removeChild(a);},200);
  }

  let last=null;
  // [GO GUARDIAN · 06/12/2026] sur un ÉCRAN (tablette ou téléphone : AURA tourne sur le serveur), le bouclier montre l'analyse faite SUR LE SERVEUR
  // (guardian-core Core.serveur, par le lien direct) ; « 📱 Analyser cet écran » garde l'analyse de la copie locale, dite comme telle.
  const SRV = () => (window.GuardianCore && window.GuardianCore.serveur) || null;
  const surEcran = () => { try { const s=SRV(); return !!(s && s.ecran()); } catch(e){ return false; } };
  function age(t){ const s=Math.max(0,Math.round((Date.now()-(Number(t)||0))/1000)); return s<90 ? s+' s' : (s<5400 ? Math.round(s/60)+' min' : Math.round(s/3600)+' h'); }
  function bandeau(rep){
    if(rep && rep.srv) return '<div class="d" style="color:#38d4f5;font-size:10px;margin-bottom:6px">🖥 Analyse faite SUR LE SERVEUR (là où AURA tourne) · il y a '+esc(age(rep.ts))+(rep.doc?' · version '+esc(rep.doc):'')+' · reçue par le lien direct</div>';
    if(rep && rep.ecran) return '<div class="d" style="color:#ffb830;font-size:10px;margin-bottom:6px">📱 Analyse de CET ÉCRAN : une copie (le moteur ne bat pas ici, c\'est normal)'+(rep.sansLien?' — lien direct coupé : le serveur n\'a pas pu être lu':'')+'</div>';
    return '<div class="d" style="color:#00e87a;font-size:10px;margin-bottom:6px">✅ Mode intégré : comparaison UI↔état et erreurs JS actives.</div>';
  }
  function depuisServeur(r){ return { mode:'serveur', results:r.results, ts:Number(r.t)||Date.now(), srv:true, doc:r.doc||null }; }
  function render(rep){
    const out=document.getElementById('gdnOut'); if(!out) return;
    const crit=rep.results.filter(r=>r.level==='crit').length, warn=rep.results.filter(r=>r.level==='warn').length, ok=rep.results.filter(r=>r.level==='ok').length;
    let h='<div class="gdnSum"><span class="gdnChip crit">'+crit+' crit</span><span class="gdnChip warn">'+warn+' avert.</span><span class="gdnChip ok">'+ok+' OK</span></div>';
    h+=bandeau(rep);
    const g={}; rep.results.forEach(r=>{(g[r.group]=g[r.group]||[]).push(r);});
    Object.keys(g).forEach(grp=>{
      h+='<div class="gdnGrp">'+grp+'</div>';
      g[grp].sort((a,b)=>({crit:0,warn:1,info:2,ok:3}[a.level]-{crit:0,warn:1,info:2,ok:3}[b.level]));
      g[grp].forEach(r=>{
        const ic=r.level==='ok'?'✅':r.level==='warn'?'🟡':r.level==='crit'?'🔴':'ℹ️';
        h+='<div class="gdnItem '+r.level+'"><div class="t">'+ic+' '+esc(r.title)+'</div>';
        if(r.detail)h+='<div class="d">'+esc(r.detail)+'</div>';
        if(r.fix)h+='<div class="f"><b>→ Correction :</b> '+esc(r.fix)+'</div>';
        h+='</div>';
      });
    });
    out.innerHTML=h;
  }
  function updateFab(rep){
    const crit=rep?rep.results.filter(r=>r.level==='crit').length:0;
    const warn=rep?rep.results.filter(r=>r.level==='warn').length:0;
    fabCompte(crit, warn);
  }
  function fabCompte(crit, warn){
    fab.classList.remove('crit','warn');
    const dot=document.getElementById('gdnDot');
    if(crit>0){ fab.classList.add('crit'); dot.style.display='flex'; dot.textContent=crit; }
    else if(warn>0){ fab.classList.add('warn'); dot.style.display='flex'; dot.style.background='#ffb830'; dot.style.color='#000'; dot.textContent=warn; }
    else { dot.style.display='none'; }
  }
  async function run(refreshCode, ici){   // refreshCode : refaire aussi les sondes de code (Relancer) ; sinon celles de la session (cache), et au 1er passage : état d'abord, code ensuite · ici : analyser la copie de l'écran
    const btn=document.getElementById('gdnRun'); btn.textContent='⏳ analyse…'; btn.disabled=true;
    const bIci=document.getElementById('gdnIci'); if(bIci) bIci.style.display = surEcran() ? 'block' : 'none';
    try{
      const G=window.GuardianCore;
      if(surEcran() && ici !== true){   // [GO GUARDIAN · 06/12/2026] écran : l'analyse du SERVEUR d'abord
        const S0=SRV();
        if(S0.vivant()){
          btn.textContent='⏳ analyse du serveur…';
          const r=await S0.rapport();
          if(r){ last=depuisServeur(r); render(last); updateFab(last); btn.textContent='▶ Relancer l\'analyse du serveur'; btn.disabled=false; return; }
        }
        last=await G.runAll({ code:true }); last=Object.assign({}, last, { ecran:true, sansLien:true }); render(last); updateFab(last);
        btn.textContent='▶ Relancer l\'analyse'; btn.disabled=false; return;
      }
      const cached = (typeof G.codeCached==='function') ? G.codeCached() : false;
      if(refreshCode !== true && !cached){                       // [GEL BOOT 11/09] 1re ouverture de la session : rendu immédiat de l'état (aucun réseau)…
        last=await G.runAll(); render(last); updateFab(last);
      }
      last=await G.runAll({ code:true, refreshCode: refreshCode === true }); if(surEcran()) last=Object.assign({}, last, { ecran:true }); render(last); updateFab(last);   // …puis le code (cache, 1er fetch de la session, ou refait sur Relancer)
    }
    catch(e){ document.getElementById('gdnOut').innerHTML='<div class="gdnItem crit"><div class="t">Erreur: '+esc(e&&e.message)+'</div></div>'; }
    btn.textContent='▶ Relancer l\'analyse'; btn.disabled=false;
  }

  fab.onclick=()=>{ ov.classList.add('open'); run(); };  // état frais à chaque ouverture ; code = cache de session (1er fetch à la 1re ouverture, jamais au boot)
  document.getElementById('gdnClose').onclick=()=>ov.classList.remove('open');
  ov.onclick=e=>{ if(e.target===ov) ov.classList.remove('open'); };
  document.getElementById('gdnRun').onclick=()=>run(true);
  document.getElementById('gdnIci').onclick=()=>run(false, true);
  ov.querySelectorAll('.gdnActions button').forEach(b=>{
    b.onclick=()=>{
      const a=b.getAttribute('data-a'); const E=window.GuardianCore.export;
      if(a==='reload') return run(true);
      if(a==='full'){
        // [05/08/2026] AURA Guardian COMPLET (Inspecteur IDB, Recherche code, Restauration,
        // Nettoyage, Historique…) ouvert DANS le WebView natif via iframe même-origine :
        // il lit le VRAI état (NEXUS_DB de l'app), tous ses outils fonctionnent en live,
        // et AURA continue de tourner derrière (aucune navigation, le bot ne s'arrête pas).
        // C'est la version Chrome qui était structurellement déconnectée — plus besoin d'elle.
        if(!document.getElementById('gFullOverlay')){
          const fo=document.createElement('div');
          fo.id='gFullOverlay';
          fo.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#05080f;display:flex;flex-direction:column;';
          fo.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:#0a1020;border-bottom:1px solid #1c2740;flex:0 0 auto;">'
            +'<span style="color:#38d4f5;font-weight:700;font-family:monospace;font-size:13px;display:flex;align-items:center;gap:6px;">'+_gdnLogo+(surEcran()?' AURA Guardian · complet · état du SERVEUR':' AURA Guardian · complet · état LIVE de l\'app')+'</span>'
            +'<button id="gFullClose" style="background:#2a1020;color:#ff5b7f;border:1px solid #ff5b7f;border-radius:8px;padding:6px 14px;font-weight:700;">Fermer ✕</button></div>'
            +'<iframe src="aura-guardian.html'+(_gdnV?'?v='+_gdnV:'')+'" style="flex:1 1 auto;border:0;width:100%;background:#05080f;"></iframe>';   // [GO GUARDIAN · 06/12/2026] ?v= : la page et ses scripts de la version chargée (jamais une copie en cache d'avant)
          document.body.appendChild(fo);
          document.getElementById('gFullClose').onclick=function(){ fo.remove(); };
        }
        return;
      }
      if(!last){ _gdnToast('Lance d\'abord l\'analyse.'); return; }
      const stamp=new Date().toISOString().slice(0,19).replace(/[:T]/g,'-');
      if(last && last.srv){   // [GO GUARDIAN · 06/12/2026] le rapport montré est celui du SERVEUR : c'est lui qui part
        if(a==='json') dl({ source:'serveur (lien direct)', ts:last.ts, doc:last.doc, results:last.results },'guardian-serveur-'+stamp+'.json','application/json');
        if(a==='text') dl(last.results.map(r=>'['+r.level+'] '+r.group+' · '+r.title+(r.detail?'\n   '+r.detail:'')+(r.fix?'\n   → '+r.fix:'')).join('\n'),'guardian-serveur-'+stamp+'.txt');
      } else {
      if(a==='json') dl(E.resultsJSON(),'guardian-'+stamp+'.json','application/json');
      if(a==='text') dl(E.resultsText(),'guardian-'+stamp+'.txt');
      }
      if(a==='backup'){
        // Utilise le pipeline officiel (grabFull + ecriture native + trace journal + nom
        // aura_guardian_full_* accepte par le filtre DriveSync) au lieu d'un blob au nom hors filtre.
        const dd = window.GuardianCore && window.GuardianCore.dataDownload;
        if(dd && dd.now){ dd.now().then(ok=>{ _gdnToast(ok ? (surEcran() ? 'Backup FULL du SERVEUR écrit (voir journal 🛡)' : 'Backup FULL ecrit (voir journal 🛡)') : (dd.refus || 'Echec ecriture backup'), ok); }); }   // [GO GUARDIAN] écran : l'état du serveur, ou rien
        else dl(E.fullBackup(),'aura_guardian_full_'+stamp.replace(/-/g,'')+'.json','application/json');
      }
    };
  });

  /* ── Analyse silencieuse auto : démarrage + périodique + retour au premier plan ──
     Met à jour la pastille du bouclier sans ouvrir le panneau. Toast UNIQUEMENT sur un
     NOUVEAU problème (anti-spam). Cadence modérée (2 min) + au focus → économe en batterie. */
  let _gdnPrevCrit = 0;
  function _gdnToast(msg, ok){   // ok=true : vert (succès) ; sinon rouge (problème). Jamais de boîte modale alert : elle bloque tout le JS du bot tant qu'elle est affichée (13,4 s mesurées le 09/09).
    try{
      const t=document.createElement('div');
      t.textContent=msg;
      t.style.cssText='position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:2147483647;'
        +(ok ? 'background:#0b2418;border:1px solid #00e87a;' : 'background:#2a0d12;border:1px solid #ff4d6e;')+'color:#ffe;padding:10px 14px;border-radius:10px;'
        +'font:600 13px/1.35 system-ui,sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.55);max-width:84vw;text-align:center;';
      document.body.appendChild(t);
      setTimeout(()=>{ t.style.transition='opacity .4s'; t.style.opacity='0'; setTimeout(()=>{ if(t.parentNode) t.remove(); },420); },4500);
    }catch(e){}
  }
  function _gdnSilentScan(){
    try{
      if(surEcran()){   // [GO GUARDIAN · 06/12/2026] écran : la pastille dit le SERVEUR (résumé porté par la vue du lien, aucune analyse lancée ici)
        const rs = SRV().resume();
        if(rs){
          fabCompte(rs.crit||0, rs.warn||0);
          if((rs.crit||0) > _gdnPrevCrit) _gdnToast('🛡️ Guardian du serveur : '+rs.crit+' problème'+(rs.crit>1?'s':'')+' — touche le bouclier');
          _gdnPrevCrit = rs.crit||0;
          return;
        }
      }
      window.GuardianCore.runAll().then(rep=>{
        last=rep; updateFab(rep);
        // [GO CORRECTION · 06/12/2026] sur le SERVEUR, Guardian répare seul ce qui est réparable (liste fermée, hors argent, vérifié — guardian-core reparerAuto)
        try { const G = window.GuardianCore; if(G && typeof G.reparerAuto === 'function') G.reparerAuto(rep).then(r=>{ if(r && Array.isArray(r.faites) && r.faites.length){ G.runAll().then(r2=>{ last=r2; updateFab(r2); }).catch(()=>{}); } }).catch(()=>{}); } catch(x){}
        const crit = rep ? rep.results.filter(r=>r.level==='crit').length : 0;
        if(crit > _gdnPrevCrit){
          _gdnToast('🛡️ Guardian : '+crit+' problème'+(crit>1?'s':'')+' détecté'+(crit>1?'s':'')+' — touche le bouclier');
        }
        _gdnPrevCrit = crit;
      }).catch(()=>{});
    }catch(e){}
  }
  // [GEL BOOT 11/09/2026] Le 1er scan tombait à +4 s après le boot, cache de code vide → HTML + 49
  // fetchs no-store + 2,9 Mo de sources lus + analyse, pendant que l'app finit de démarrer : fenêtre
  // exacte du 1er gel de boot (6-8 s, « op fetch js/… ») sur 3 boots consécutifs. Désormais rien
  // avant +120 s, et un scan silencieux ne touche JAMAIS au code (runAll sans option).
  setInterval(_gdnSilentScan, 2*60*1000);                             // scans silencieux toutes les 2 min, le 1er à +2 min : rien au démarrage, jamais de code
  document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') _gdnSilentScan(); }); // au retour sur AURA

  /* BACKUP AUTO : au démarrage (après 8s) puis toutes les 2 min, on vérifie si un
     backup est dû (selon l'intervalle réglé). abRun ne sauvegarde que si l'intervalle
     est écoulé. PLUS DE DRIVE OAUTH : la sauvegarde hors-navigateur passe désormais
     par le téléchargement de fichier + synchro Android (pas de connexion Google ici). */
  if(window.GuardianCore.autoBackup){
    const tick = () => { try {   // [GO GUARDIAN · 06/12/2026] écran : le backup est l'état du SERVEUR (lien direct) ou rien (guardian-core abRun) — avant : aucun backup sur un écran
      window.GuardianCore.autoBackup.tick().then(r=>{
      if(r&&r.ok){ console.log('[Guardian] backup auto · cycle #'+r.cycle); }
    }).catch(()=>{}); } catch(e){} };
    // [GEL BOOT 11/09/2026] le tick à +8 s (backup IDB : snapshot 1,5 Mo cloné + rotation par curseur)
    // s'exécutait dès la fin du 1er gel = fenêtre du 2e gel de boot. Premier tick à +2 min (intervalle seul).
    setInterval(tick, 2*60*1000);
  }

  console.log('[Guardian] embed prêt · mode', window.GuardianCore.detectMode());
});
})();
