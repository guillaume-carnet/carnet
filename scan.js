
(function(){
let rd=null;const $=id=>document.getElementById(id),msg=t=>{$('scanmsg').textContent=t};
const esc2=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nz=v=>{v=parseFloat(v);return isNaN(v)?0:Math.round(v*100)/100};
let STREAM=null,REL=null,HINTS=null,TOK=0,LASTC='',LASTT=0;
function live(){return !!(STREAM&&STREAM.getVideoTracks().some(t=>t.readyState==='live'))}
function stop(){TOK++;try{if(rd){rd.stream=undefined;rd.reset()}}catch(e){}rd=null}
function release(){try{STREAM&&STREAM.getTracks().forEach(t=>t.stop())}catch(e){}STREAM=null}
function close(){stop();$('scanov').hidden=true;clearTimeout(REL);REL=setTimeout(release,180000)}
function hints(){if(!HINTS){HINTS=new Map();HINTS.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.EAN_13,ZXing.BarcodeFormat.EAN_8,ZXing.BarcodeFormat.UPC_A,ZXing.BarcodeFormat.UPC_E])}return HINTS}
async function startReader(){stop();const my=TOK;
  try{if(!live())STREAM=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}});
    if(my!==TOK||$('scanov').hidden){return}
    rd=new ZXing.BrowserMultiFormatReader(hints(),300);
    await rd.decodeFromStream(STREAM,'scanvid',(r)=>{if(r&&my===TOK){const c=r.getText();if(c===LASTC&&Date.now()-LASTT<6000)return;LASTC=c;LASTT=Date.now();stop();lookup(c)}})}
  catch(e){release();msg('Caméra indisponible : tape le code-barres ou le nom ci-dessous.')}}
function again(t){msg(t+' Vise un autre code, ou tape le nom.');if(!$('scanov').hidden)startReader()}
function recents(){try{return JSON.parse(localStorage.getItem('cp-scans')||'[]')}catch(e){return[]}}
function saveRecent(o){try{let a=recents().filter(x=>x.n!==o.n);a.unshift(o);localStorage.setItem('cp-scans',JSON.stringify(a.slice(0,15)))}catch(e){}}
function showRecents(){const a=recents();$('scanres').innerHTML=a.length?'<div class="scl">Récemment scannés (sans connexion)</div>'+a.map((o,i)=>'<button type="button" data-rec="'+i+'"><b>'+esc2(o.n)+'</b><span>'+Math.round(o.k)+' kcal · P '+o.p+'</span></button>').join(''):''}
let TG='1';
function fillMy(o){const set=(id,v)=>{const e=$(id);if(e)e.value=(v||v===0)&&(v!==0||/f2?$/.test(id))?v:''};
  $('mn').value=o.n;$('mu').value=o.un==='ml'?'ml':'g';$('mm').value='100';
  set('mk2',o.k);set('mp2',o.p);set('mg2',o.g);set('ml2',o.l);set('mf2',o.f);set('ms2',o.s);set('ma2',o.a);set('me2',o.e);set('mq2',o.sq||'');
  if(o.s||o.a||o.e){const d=document.querySelector('#myfoods details.lab');if(d)d.open=true}
  close();const e=$('mn');e.scrollIntoView({block:'center'});
  const n=document.createElement('p');n.className='note';n.id='scnote';n.textContent='Scanné : '+o.n+' (pour 100 '+(o.un==='ml'?'ml':'g')+')'+(o.f===null||o.f===undefined?' · Fibres non renseignées : vérifie sur l\'étiquette.':'')+' Vérifie avec ta boîte puis touche Enregistrer.';
  const old=$('scnote');if(old)old.remove();e.parentNode.insertBefore(n,e)}
function fillWk(o){const set=(id,v)=>{const e=$(id);if(e)e.value=(v||v===0)&&(v!==0||/f2?$/.test(id))?v:''};
  $('wfn').value=o.n;$('wfm').value='100';set('wfq',o.sq||'');set('wfk',o.k);set('wfp',o.p);set('wfg',o.g);set('wfl',o.l);set('wff',o.f);
  WF={s:o.s,a:o.a,e:o.e};close();
  const n=document.createElement('p');n.className='note';n.id='scnote';n.textContent='Scanné : '+o.n+' (valeurs pour 100 g/ml). Indique la quantité puis Ajouter.';
  const old=$('scnote');if(old)old.remove();$('wfn').parentNode.insertBefore(n,$('wfn'));$('wfq').focus()}
function fill(o,src){
  if(TG==='my'){fillMy(o);return}if(TG==='wk'){fillWk(o);return}
  setU(o.un==='ml'?'ml':'g');$('fn').value=o.n;$('fm').value='100';
  [['xk',o.k],['xp',o.p],['xg',o.g],['xl',o.l],['xf',o.f],['xs',o.s],['xa',o.a],['xe',o.e]].forEach(([id,v])=>{$(id).value=(v||v===0)&&(v!==0||/f2?$/.test(id))?v:''});
  if(o.s||o.a||o.e){const d=document.querySelector('details.lab');if(d)d.open=true}
  CURU=o.sq?['portion',o.sq]:null;showUnit();fprev();close();
  const u=o.un==='ml'?'ml':'g';
  $('fsr').innerHTML='<p class="note" style="margin:6px 0">'+(src||'Scanné')+' : <b>'+esc2(o.n)+'</b> (pour 100 '+u+')'+(o.ns?' · Nutri-Score '+esc2(o.ns.toUpperCase()):'')+(o.f===undefined||o.f===null?' <b>Fibres non renseignées : vérifie sur l\'étiquette.</b>':'')+(o.sq?' Portion indiquée : '+o.sq+' '+u+' (utilise « Ou en unités »).':'')+' Vérifie avec ta boîte.</p>';
  $('fq').focus()}
function conv(p){
  const n=p.nutriments||{};let k=n['energy-kcal_100g'];if(k===undefined&&n['energy_100g']!==undefined)k=n['energy_100g']/4.184;
  if(k===undefined&&n['proteins_100g']===undefined)return null;
  const qs=((p.quantity||'')+' '+(p.serving_size||'')).toLowerCase();
  const liquid=/\d\s*(ml|cl|l)\b/.test(qs)&&!/\d\s*(g|kg)\b/.test((p.quantity||'').toLowerCase());
  const sq=parseFloat(p.serving_quantity);
  const nm=((p.brands||'').split(',')[0].trim()+' '+(p.product_name||'')).trim()||'Produit';
  const f=n['fiber_100g'];
  return{n:nm,k:Math.round(k||0),p:nz(n['proteins_100g']),g:nz(n['carbohydrates_100g']),l:nz(n['fat_100g']),f:f===undefined?null:nz(f),s:nz(n['sugars_100g']),a:nz(n['saturated-fat_100g']),e:nz(n['salt_100g']),un:liquid?'ml':'g',sq:sq>0?sq:0,ns:p.nutriscore_grade&&/^[a-e]$/i.test(p.nutriscore_grade)?p.nutriscore_grade:''}}
const FLD='product_name,brands,nutriments,quantity,serving_quantity,serving_size,nutriscore_grade';
let found=[];
async function open(){clearTimeout(REL);LASTC='';$('scanov').hidden=false;$('scancode').value='';$('scanres').innerHTML='';showRecents();msg(live()?'Cadre le code-barres.':'Autorise la caméra, puis cadre le code-barres.');startReader()}
async function search(q){msg('Recherche « '+q+' »…');$('scanres').innerHTML='';
  try{const r=await fetch('https://world.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&page_size=8&fields='+FLD);const j=await r.json();
    found=(j.products||[]).map(conv).filter(Boolean);
    if(!found.length){msg('Aucun produit trouvé. Essaie la marque + le nom, ou saisis les valeurs à la main.');return}
    msg('Touche le bon produit :');$('scanres').innerHTML=found.map((o,i)=>'<button type="button" data-fnd="'+i+'"><b>'+esc2(o.n)+'</b><span>'+o.k+' kcal · P '+o.p+(o.un==='ml'?' · liquide':'')+'</span></button>').join('')
  }catch(e){msg('Pas de connexion ou service indisponible. Saisis les valeurs à la main.')}}
async function lookup(raw){const code=String(raw).trim();
  if(/[^\d\s]/.test(code)){if(code.length<3){msg('Écris au moins 3 lettres.');return}search(code);return}
  const c=code.replace(/\D/g,'');if(c.length<8){again('Code invalide.');return}
  msg('Recherche du code '+c+'…');
  try{const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+c+'.json?fields='+FLD);const j=await r.json();
    if(!j||j.status!==1||!j.product){again('Code inconnu dans Open Food Facts.');return}
    const o=conv(j.product);if(!o){again('Produit trouvé mais sans valeurs nutritionnelles.');return}
    saveRecent(o);fill(o,'Scanné')
  }catch(e){again('Pas de connexion ou service indisponible.')}}
document.addEventListener('click',e=>{const sc=e.target.closest('[data-scan]');if(sc){TG=sc.dataset.scan||'1';open();return}
  if(e.target.id==='scanx'){close();return}
  if(e.target.id==='scango'){lookup($('scancode').value);return}
  const f=e.target.closest('[data-fnd]');if(f){const o=found[+f.dataset.fnd];if(o){saveRecent(o);fill(o,'Trouvé')}return}
  const r=e.target.closest('[data-rec]');if(r){const o=recents()[+r.dataset.rec];if(o)fill(o,'Récent')}});
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('sw.js').catch(()=>{})}
})();
