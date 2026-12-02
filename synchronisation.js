(() => {
'use strict';
const HOME='https://benji95000.github.io/ACSC-CONTROL/index.html';
const LOCAL='http://192.168.4.1/index.html';
const isLocal=location.origin===new URL(LOCAL).origin;
if(!isLocal && location.origin!==new URL(HOME).origin)return;
const keys=['acsc-shot-horn-v06','acsc-alarms-v06','acsc-tournament-v07','acsc-timer-v08','acsc-stopwatch-v09','acsc-training-prefs','acsc-training-fav','acsc-show-v011','acsc-layout-v121','acsc-settings-v012','acsc-profiles-v012','acsc-active-v012'];
const backup='acsc-sync-backup-v1', pending='acsc-sync-pending-v1', prefix='#acsc-sync=';
const brand=['appName','clubName','message','primaryColor','logo','icon'];
const settings=[...brand,'names','brightness','border','enabled','horn','silent','swap','test'];
const pick=(o,ks)=>Object.fromEntries(ks.filter(k=>Object.hasOwn(o,k)).map(k=>[k,o[k]]));
function clean(k,v){if(v===null)return null;if(typeof v!=='string')throw Error('Valeur invalide');let o=JSON.parse(v);if(k==='acsc-settings-v012')o=pick(o,settings);if(k==='acsc-profiles-v012')o=Object.fromEntries(Object.entries(o).map(([n,p])=>[n,{brand:pick(p.brand,brand),prefs:Object.fromEntries(keys.slice(0,8).map(x=>[x,clean(x,p.prefs[x]??null)]))}]));return JSON.stringify(o);}
function snapshot(){return Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]));}
function safe(){let s=snapshot();return Object.fromEntries(keys.map(k=>[k,clean(k,s[k])]));}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16);}
function write(s){for(const k of keys){if(s[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,s[k]);}}
let message='';
try {
 if(location.hash.startsWith(prefix)){
 const raw=decodeURIComponent(location.hash.slice(prefix.length));if(new TextEncoder().encode(raw).length>256000)throw Error('Transfert trop volumineux');
 const p=JSON.parse(raw);if(p.v!==1||p.to!==(isLocal?'local':'home')||hash(p.body)!==p.hash)throw Error('Intégrité incorrecte');
 const incoming=JSON.parse(p.body);if(!keys.every(k=>Object.hasOwn(incoming,k)))throw Error('Transfert incomplet');
 const next=Object.fromEntries(keys.map(k=>[k,clean(k,incoming[k])]));
 const old=snapshot();
 if(!isLocal && localStorage.getItem(pending)!==p.id)throw Error('Retour non reconnu');
 if(confirm('Importer les données reçues ? Les données actuelles seront sauvegardées avant remplacement.')){
 localStorage.setItem(backup,JSON.stringify(old));
 if(next['acsc-settings-v012']!==null){const prior=JSON.parse(old['acsc-settings-v012']||'{}');next['acsc-settings-v012']=JSON.stringify({...JSON.parse(next['acsc-settings-v012']),...pick(prior,['ssid','password'])});}else if(old['acsc-settings-v012']!==null){next['acsc-settings-v012']=JSON.stringify(pick(JSON.parse(old['acsc-settings-v012']),['ssid','password']));}
 try{write(next);if(isLocal)localStorage.setItem(pending,p.id);else localStorage.removeItem(pending);}catch(e){write(old);throw e;}
 message='Données reçues et sauvegardées.';
 }else message='Import annulé.';
 history.replaceState(null,'',location.pathname+location.search);
 }
}catch(e){message='Synchronisation : '+e.message;}
function send(){try{const body=JSON.stringify(safe());const id=isLocal?localStorage.getItem(pending):Date.now().toString(36)+Math.random().toString(36).slice(2);if(!id)throw Error('Aucun transfert aller enregistré');const raw=JSON.stringify({v:1,to:isLocal?'home':'local',id,body,hash:hash(body)});if(new TextEncoder().encode(raw).length>256000)throw Error('Données trop volumineuses : transfert annulé');if(!isLocal){if(localStorage.getItem(pending)&&!confirm('Un transfert précédent est en attente. Le remplacer ?'))return;localStorage.setItem(pending,id);}location.href=(isLocal?HOME:LOCAL)+prefix+encodeURIComponent(raw);}catch(e){alert(e.message);}}
window.addEventListener('DOMContentLoaded',()=>{const box=document.createElement('section');box.style.cssText='max-width:1000px;margin:12px auto;padding:10px;text-align:center';const b=document.createElement('button');b.textContent=isLocal?'Renvoyer mes données vers ACSC CONTROL':'Ouvrir les panneaux (connexion locale)';b.style.cssText='padding:12px;border:1px solid #666;border-radius:10px;background:#252528;color:white';b.onclick=send;box.append(b);const s=document.createElement('p');s.textContent=message||(localStorage.getItem(pending)?'Transfert en attente de retour.':'');box.append(s);const restore=document.createElement('button');restore.textContent='Restaurer la sauvegarde précédente';restore.style.cssText=b.style.cssText;restore.hidden=!localStorage.getItem(backup);restore.onclick=()=>{if(confirm('Restaurer les données précédentes ?')){try{write(JSON.parse(localStorage.getItem(backup)));location.reload();}catch(e){alert(e.message);}}};box.append(restore);document.querySelector('footer').before(box);});
})();
