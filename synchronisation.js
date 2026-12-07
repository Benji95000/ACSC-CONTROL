(() => {
'use strict';
const HOME='https://benji95000.github.io/ACSC-CONTROL/index.html';
const LOCAL='http://192.168.4.1/index.html';
const isLocal=location.origin===new URL(LOCAL).origin;
if(!isLocal && location.origin!==new URL(HOME).origin)return;
const keys=['acsc-shot-horn-v06','acsc-alarms-v06','acsc-tournament-v07','acsc-timer-v08','acsc-stopwatch-v09','acsc-training-prefs','acsc-training-fav','acsc-show-v011','acsc-layout-v121','acsc-settings-v012','acsc-profiles-v012','acsc-active-v012','acsc-timer-fav'];
const backup='acsc-sync-backup-v1', pending='acsc-sync-pending-v1', prefix='#acsc-sync=';
const brand=['appName','clubName','message','primaryColor','logo','icon'];
const settings=[...brand,'names','brightness','border','enabled','horn','silent','swap','test'];
const pick=(o,ks)=>Object.fromEntries(ks.filter(k=>Object.hasOwn(o,k)).map(k=>[k,o[k]]));
function clean(k,v){if(v===null)return null;if(typeof v!=='string')throw Error('Valeur invalide');let o=JSON.parse(v);if(k==='acsc-settings-v012')o=pick(o,settings);if(k==='acsc-profiles-v012')o=Object.fromEntries(Object.entries(o).map(([n,p])=>[n,{brand:pick(p.brand,brand),prefs:Object.fromEntries([...keys.slice(0,8),'acsc-timer-fav'].map(x=>[x,clean(x,p.prefs[x]??null)]))}]));return JSON.stringify(o);}
function snapshot(){return Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]));}
function safe(){let s=snapshot();return Object.fromEntries(keys.map(k=>[k,clean(k,s[k])]));}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16);}
function write(s){for(const k of keys){if(s[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,s[k]);}}
const favKey='acsc-training-fav', autoPrefix='#acsc-auto=', journal='acsc-auto-journal-v1', baseKey='acsc-auto-base-v1', receipt='acsc-auto-receipt-v1';
let message='', resumeTraining=false, redirecting=false, resumeScreen=null;
const sessionKey='acsc-auto-session-v146';
const screenKey='acsc-auto-screen-v145';
const timerKey='acsc-timer-fav';
const favValue=(key=favKey)=>localStorage.getItem(key)||'[]';
function collection(key){if(key===undefined||key===favKey)return favKey;if(key===timerKey)return timerKey;throw Error('Collection invalide');}
function jumpAuto(url,p){const raw=JSON.stringify(p);if(new TextEncoder().encode(raw).length>256000)throw Error('Favoris trop volumineux');location.replace(url+autoPrefix+encodeURIComponent(raw));}
function validFav(v){if(typeof v!=='string'||!Array.isArray(JSON.parse(v)))throw Error('Favoris invalides');return v;}
const uid=()=>Date.now().toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(36)).join('-');
window.ACSCFavoriteId=uid;
function normalize(v){const list=JSON.parse(validFav(v));const used=new Set();for(const f of list){if(!f||typeof f.name!=='string'||typeof f.type!=='string'||!f.config)throw Error('Favori invalide');if(typeof f.id!=='string'||!f.id||used.has(f.id))f.id=uid();used.add(f.id);}return list;}
function eq(a,b){return JSON.stringify(a??null)===JSON.stringify(b??null);}
function changes(before,after){const a=new Map(before.map(f=>[f.id,f])),b=new Map(after.map(f=>[f.id,f]));return [...new Set([...a.keys(),...b.keys()])].filter(id=>!eq(a.get(id),b.get(id))).map(id=>({id,before:a.get(id)||null,after:b.get(id)||null}));}
function apply(list,ops){const m=new Map(list.map(f=>[f.id,f]));for(const op of ops){if(!op||typeof op.id!=='string'||[op.before,op.after].some(f=>f!==null&&(!f||f.id!==op.id||typeof f.name!=='string'||typeof f.type!=='string'||!f.config)))throw Error('Modification invalide');const old=m.get(op.id)||null;if(eq(old,op.after))continue;if(!eq(old,op.before))throw Error('Conflit individuel : '+(op.after||op.before).name);if(op.after){if([...m.values()].some(f=>f.id!==op.id&&f.type===op.after.type&&f.name.trim().toLowerCase()===op.after.name.trim().toLowerCase()))throw Error('Nom déjà utilisé : '+op.after.name);m.set(op.id,op.after);}else m.delete(op.id);}return [...m.values()];}
function retryAuto(){try{const p=JSON.parse(localStorage.getItem(journal)||'null');if(!p)throw Error('Aucune sauvegarde en attente');if(p.type!=='delta'){const base=normalize(p.base),value=JSON.parse(validFav(p.value));for(const f of value){const match=base.find(x=>x.type===f.type&&x.name===f.name);f.id=match?.id||f.id||uid();}throw Error('Ancienne sauvegarde en attente : exportez les favoris locaux avant de reprendre');}redirecting=true;jumpAuto(HOME,p);}catch(e){redirecting=false;alert('Sauvegarde principale non confirmée : '+e.message);}}
window.ACSCAutoSave=function(before,after,key=favKey){if(!isLocal||before===after||redirecting)return;try{const id=localStorage.getItem(pending);if(!id)throw Error('Rejoindre les panneaux depuis ACSC CONTROL');if(localStorage.getItem(journal))throw Error('Une sauvegarde est déjà en attente');const ops=changes(JSON.parse(validFav(before)),JSON.parse(validFav(after)));if(!ops.length)return;const p={type:'delta',id,tx:uid(),ops,key:collection(key)};localStorage.setItem(journal,JSON.stringify(p));localStorage.setItem(screenKey,JSON.stringify(key===timerKey?window.ACSCTimerScreen?.():window.ACSCTrainingScreen?.()||null));retryAuto();}catch(e){alert('Favori local uniquement : '+e.message);}};
// V0.20.3.3 : les alarmes ont leur propre journal durable, indépendant des favoris.
const alarmKey='acsc-alarms-v06', alarmJournal='acsc-auto-alarm-queue-v2033', alarmBackup='acsc-auto-alarm-backup-v2033';
const profileKey='acsc-active-v012';
function profile(raw=localStorage.getItem(profileKey)){return raw===null?'ACSC Basketball':JSON.parse(raw);}
function alarmList(raw){
 const list=JSON.parse(validFav(raw||'[]')), used=new Set();
 for(const a of list){if(!a||typeof a.id!=='string'||!a.id||used.has(a.id)||typeof a.time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(a.time)||!Array.isArray(a.days)||a.days.some(d=>!Number.isInteger(d)||d<0||d>6)||typeof a.enabled!=='boolean'||typeof a.message!=='string'||!/^[ACEFHIJLOPSUY0-9 -]*$/.test(a.message)||(a.name!==undefined&&typeof a.name!=='string'))throw Error('Alarme invalide');used.add(a.id);}
 return list;
}
function alarmQueue(){const q=JSON.parse(localStorage.getItem(alarmJournal)||'[]');if(!Array.isArray(q))throw Error('Journal des alarmes invalide');return q;}
function saveAlarmQueue(q){if(q.length)localStorage.setItem(alarmJournal,JSON.stringify(q));else localStorage.removeItem(alarmJournal);}
function applyAlarm(list,ops,preferLocal=false){
 if(!Array.isArray(ops)||!ops.length)throw Error('Modifications des alarmes invalides');
 const m=new Map(list.map(a=>[a.id,a])),used=new Set();
 for(const op of ops){
  if(!op||typeof op.id!=='string'||!op.id||used.has(op.id)||!Object.hasOwn(op,'before')||!Object.hasOwn(op,'after')||(op.before===null&&op.after===null))throw Error('Modification d’alarme invalide');used.add(op.id);
  for(const a of [op.before,op.after])if(a!==null){alarmList(JSON.stringify([a]));if(a.id!==op.id)throw Error('Identifiant d’alarme invalide');}
  const old=m.get(op.id)||null;if(eq(old,op.after))continue;
  if(!eq(old,op.before)&&!preferLocal)throw Error('Conflit d’alarme : '+((op.after||op.before).name||(op.after||op.before).time));
  if(op.after)m.set(op.id,op.after);else m.delete(op.id);
 }
 return [...m.values()];
}
function alarmOverlay(raw,q,active=profile()){
 let list=alarmList(raw);for(const tx of q){if(tx.profile!==active)throw Error('Sauvegarde d’alarmes en attente pour un autre profil.');list=applyAlarm(list,tx.ops,true);}return JSON.stringify(list);
}
function retryAlarm(){
 if(!isLocal||redirecting)return;
 try{const q=alarmQueue();if(!q.length||localStorage.getItem(journal))return;
  const id=localStorage.getItem(pending)||localStorage.getItem(sessionKey);if(!id)return;
  if(q[0].profile!==profile())throw Error('Revenir au profil des alarmes en attente.');
  q[0].id=id;saveAlarmQueue(q);redirecting=true;jumpAuto(HOME,q[0]);
 }catch(e){redirecting=false;message='Sauvegarde des alarmes en attente : '+e.message;}
}
window.ACSCAlarmSavePending=()=>{try{return isLocal&&alarmQueue().length>0;}catch(e){return isLocal;}};
window.ACSCRetryAlarmSave=retryAlarm;
window.ACSCStoreAlarms=function(after){
 const old=localStorage.getItem(alarmKey),next=alarmList(after);
 if(!isLocal){localStorage.setItem(alarmKey,after);return;}
 const ops=changes(alarmList(old),next);if(!ops.length){localStorage.setItem(alarmKey,after);return;}
 const previous=localStorage.getItem(alarmJournal),q=alarmQueue(),active=profile();
 if(q.some(tx=>tx.profile!==active))throw Error('Sauvegarde d’alarmes en attente pour un autre profil.');
 const tx={type:'alarm-delta',id:localStorage.getItem(pending)||localStorage.getItem(sessionKey)||null,tx:uid(),profile:active,ops};
 q.push(tx);
 // Vérifier la taille avant d’écrire et conserver le journal AVANT la liste locale.
 if(new TextEncoder().encode(JSON.stringify(tx)).length>256000)throw Error('Modifications d’alarmes trop volumineuses.');
 saveAlarmQueue(q);
 try{localStorage.setItem(alarmKey,after);}catch(e){if(previous===null)localStorage.removeItem(alarmJournal);else localStorage.setItem(alarmJournal,previous);throw e;}
 setTimeout(retryAlarm,0);
};
try{if(location.hash.startsWith(autoPrefix)){
 const raw=decodeURIComponent(location.hash.slice(autoPrefix.length).split('&diag=')[0]);if(new TextEncoder().encode(raw).length>256000)throw Error('Transfert trop volumineux');const p=JSON.parse(raw);if(typeof p.id!=='string'||typeof p.tx!=='string'||!p.id||!p.tx)throw Error('Session non reconnue');
 if(!isLocal&&p.type==='alarm-delta'){
  if(p.profile!==profile())throw Error('Sauvegarde d’alarmes en attente pour un autre profil.');
  if(p.id!==localStorage.getItem(pending)&&p.id!==localStorage.getItem(sessionKey)&&!confirm('Reprendre la session des panneaux pour sauvegarder les alarmes ?'))throw Error('Reprise annulée');
  const old=favValue(alarmKey),list=alarmList(old);let next;
  try{next=JSON.stringify(applyAlarm(list,p.ops));}catch(e){
   if(!e.message.startsWith('Conflit d’alarme :')||!confirm(e.message+'\nConserver les modifications effectuées sur les panneaux ? La liste précédente sera sauvegardée.'))throw e;
   next=JSON.stringify(applyAlarm(list,p.ops,true));
  }
  const ack={type:'alarm-ack',id:p.id,tx:p.tx,profile:p.profile,value:next};
  if(new TextEncoder().encode(JSON.stringify(ack)).length>256000)throw Error('Liste d’alarmes trop volumineuse.');
  if(old!==next){localStorage.setItem(alarmBackup,old);localStorage.setItem(alarmKey,next);}
  localStorage.setItem(pending,p.id);localStorage.setItem(sessionKey,p.id);redirecting=true;jumpAuto(LOCAL,ack);
 }else if(isLocal&&p.type==='alarm-ack'){
  const q=alarmQueue(),j=q[0];if(!j||j.id!==p.id||j.tx!==p.tx||p.profile!==j.profile||p.profile!==profile()||typeof p.value!=='string')throw Error('Confirmation d’alarme non reconnue');
  const confirmed=alarmList(p.value);
  if(j.ops.some(op=>!eq(confirmed.find(a=>a.id===op.id),op.after)))throw Error('Modifications d’alarmes non confirmées');
  const rest=q.slice(1),next=alarmOverlay(p.value,rest),old=localStorage.getItem(alarmKey);
  localStorage.setItem(alarmKey,next);
  try{saveAlarmQueue(rest);}catch(e){if(old===null)localStorage.removeItem(alarmKey);else localStorage.setItem(alarmKey,old);throw e;}
  history.replaceState(null,'',location.pathname+location.search);
  if(rest.length){message='Alarmes enregistrées localement — sauvegarde principale en attente.';retryAlarm();}
  else message='Alarmes sauvegardées dans ACSC CONTROL.';
  resumeTraining=true;resumeScreen={page:'alarm'};
 }else if(!isLocal&&p.type==='delta'){
  if(!Array.isArray(p.ops)||!p.ops.length)throw Error('Modifications invalides');
  if(p.id!==localStorage.getItem(pending)&&p.id!==localStorage.getItem(sessionKey)&&!confirm('Reprendre la session des panneaux et appliquer les modifications individuelles ?'))throw Error('Reprise annulée');
  const key=collection(p.key),old=favValue(key),next=JSON.stringify(apply(normalize(old),p.ops));
  if(old!==next){localStorage.setItem(key===timerKey?'acsc-auto-timer-backup-v1':'acsc-auto-fav-backup-v1',old);localStorage.setItem(key,next);}
  localStorage.setItem(pending,p.id);localStorage.setItem(sessionKey,p.id);localStorage.setItem(receipt,JSON.stringify({id:p.id,tx:p.tx}));redirecting=true;jumpAuto(LOCAL,{type:'ack',id:p.id,tx:p.tx});
 }else if(isLocal&&p.type==='ack'){
  const j=JSON.parse(localStorage.getItem(journal)||'null');if(!j||j.id!==p.id||j.tx!==p.tx)throw Error('Confirmation non reconnue');localStorage.setItem(baseKey,favValue());localStorage.removeItem(journal);message='Favoris sauvegardés sur le téléphone.';resumeTraining=true;resumeScreen=JSON.parse(localStorage.getItem(screenKey)||'null');localStorage.removeItem(screenKey);history.replaceState(null,'',location.pathname+location.search);
 }else throw Error('Message automatique invalide');
}}catch(e){redirecting=false;message='Synchronisation automatique : '+e.message;}

try {
 if(location.hash.startsWith(prefix)){
 const raw=decodeURIComponent(location.hash.slice(prefix.length).split('&diag=')[0]);if(new TextEncoder().encode(raw).length>256000)throw Error('Transfert trop volumineux');
 const p=JSON.parse(raw);if(typeof p.id!=='string'||!p.id||p.v!==1||p.to!==(isLocal?'local':'home')||hash(p.body)!==p.hash)throw Error('Intégrité incorrecte');
 const incoming=JSON.parse(p.body);if(!keys.every(k=>Object.hasOwn(incoming,k)))throw Error('Transfert incomplet');
 const next=Object.fromEntries(keys.map(k=>[k,clean(k,incoming[k])]));
 for(const key of [favKey,timerKey])if(next[key]!==null)next[key]=JSON.stringify(normalize(next[key]));const old=snapshot();
 if(!isLocal && localStorage.getItem(pending)!==p.id)throw Error('Retour non reconnu');
 if(isLocal&&localStorage.getItem(journal)){const j=JSON.parse(localStorage.getItem(journal));if(j.type!=='delta'){if(!confirm('Une ancienne sauvegarde non confirmée existe. La conserver en secours et importer les favoris du téléphone ?'))throw Error('Import annulé : ancienne sauvegarde conservée');localStorage.setItem('acsc-auto-legacy-recovery-v147',JSON.stringify({journal:j,favorites:favValue()}));localStorage.removeItem(journal);}else if(j.id===p.id){history.replaceState(null,'',location.pathname+location.search);retryAuto();throw Error('Reprise de la sauvegarde en cours');}else throw Error('Sauvegarde locale en attente : utiliser le bouton de reprise avant un nouvel import');}
 if(isLocal&&alarmQueue().length)next[alarmKey]=alarmOverlay(next[alarmKey],alarmQueue(),profile(next[profileKey]));
 if(isLocal||confirm('Importer les données reçues ? Les données actuelles seront sauvegardées avant remplacement.')){
 localStorage.setItem(backup,JSON.stringify(old));
 if(next['acsc-settings-v012']!==null){const prior=JSON.parse(old['acsc-settings-v012']||'{}');next['acsc-settings-v012']=JSON.stringify({...JSON.parse(next['acsc-settings-v012']),...pick(prior,['ssid','password'])});}else if(old['acsc-settings-v012']!==null){next['acsc-settings-v012']=JSON.stringify(pick(JSON.parse(old['acsc-settings-v012']),['ssid','password']));}
 try{write(next);if(isLocal){localStorage.setItem(pending,p.id);localStorage.setItem(sessionKey,p.id);localStorage.setItem(baseKey,favValue());localStorage.removeItem(journal);}else localStorage.removeItem(pending);}catch(e){write(old);throw e;}
 message='Données reçues et sauvegardées.';
 if(isLocal&&alarmQueue().length){history.replaceState(null,'',location.pathname+location.search);retryAlarm();}
 }else message='Import annulé.';
 history.replaceState(null,'',location.pathname+location.search);
 }
}catch(e){message='Synchronisation : '+e.message;}
window.ACSCJoinPanels=()=>{if(isLocal){window.ACSCConnection?.reconnect();return;}send();};
function send(){try{if(isLocal&&localStorage.getItem(journal)){retryAuto();return;}if(isLocal&&alarmQueue().length){retryAlarm();return;}localStorage.setItem(favKey,JSON.stringify(normalize(favValue())));const body=JSON.stringify(safe());const id=isLocal?localStorage.getItem(pending):(localStorage.getItem(pending)||localStorage.getItem(sessionKey)||Date.now().toString(36)+Math.random().toString(36).slice(2));if(!id)throw Error('Aucun transfert aller enregistré');const raw=JSON.stringify({v:1,to:isLocal?'home':'local',id,body,hash:hash(body)});if(new TextEncoder().encode(raw).length>256000)throw Error('Données trop volumineuses : transfert annulé');if(!isLocal){localStorage.setItem(pending,id);localStorage.setItem(sessionKey,id);}location.href=(isLocal?HOME:LOCAL)+prefix+encodeURIComponent(raw);}catch(e){alert(e.message);}}
if(!redirecting){try{localStorage.setItem(favKey,JSON.stringify(normalize(favValue())));}catch(e){message=message||e.message;}}
window.addEventListener('DOMContentLoaded',()=>{const box=document.createElement('section');box.style.cssText='max-width:1000px;margin:12px auto;padding:10px;text-align:center';const b=document.createElement('button');b.textContent=isLocal?'Renvoyer mes données vers ACSC CONTROL':'Ouvrir les panneaux (connexion locale)';b.style.cssText='padding:12px;border:1px solid #666;border-radius:10px;background:#252528;color:white';b.onclick=send;if(isLocal)box.append(b);const s=document.createElement('p');s.textContent=message||(localStorage.getItem(pending)?'Transfert en attente de retour.':'');box.append(s);const restore=document.createElement('button');restore.textContent='Restaurer la sauvegarde précédente';restore.style.cssText=b.style.cssText;restore.hidden=!localStorage.getItem(backup);restore.onclick=()=>{if(window.ACSCAlarmSavePending()){alert('Termine d’abord la sauvegarde des alarmes en attente.');return;}if(confirm('Restaurer les données précédentes ?')){try{write(JSON.parse(localStorage.getItem(backup)));location.reload();}catch(e){alert(e.message);}}};box.append(restore);if(isLocal&&localStorage.getItem(journal)){const retry=document.createElement('button');retry.textContent='Réessayer la sauvegarde des favoris';retry.style.cssText=b.style.cssText;retry.onclick=retryAuto;box.append(retry);s.textContent=message||'Favoris : sauvegarde principale non confirmée.';}if(isLocal&&localStorage.getItem('acsc-auto-legacy-recovery-v147')){const r=document.createElement('button');r.textContent='Exporter les anciens favoris non confirmés';r.style.cssText=b.style.cssText;r.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([localStorage.getItem('acsc-auto-legacy-recovery-v147')],{type:'application/json'}));a.download='ACSC-favoris-secours.json';a.click();};box.append(r);}if(window.ACSCAlarmSavePending()){const retry=document.createElement('button');retry.textContent='Réessayer la sauvegarde des alarmes';retry.style.cssText=b.style.cssText;retry.onclick=retryAlarm;box.append(retry);s.textContent=message||'Alarmes enregistrées localement — sauvegarde principale en attente.';}document.querySelector('footer').before(box);if(resumeTraining&&!redirecting){if(resumeScreen?.page==='alarm')window.ACSCRestoreAlarm?.();else if(resumeScreen?.page==='timer')window.ACSCRestoreTimer?.(resumeScreen);else if(window.ACSCRestoreTraining)window.ACSCRestoreTraining(resumeScreen||{});window.ACSCConnection?.reconnect();}if(isLocal&&!redirecting&&!location.hash&&!message&&window.ACSCAlarmSavePending())retryAlarm();});
})();
