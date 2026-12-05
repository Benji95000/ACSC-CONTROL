'use strict';
const ACSCNewId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
const ACSCClientId=ACSCNewId();
const ACSCTransport=Object.freeze({
 get available(){return location.origin==='http://192.168.4.1';},
 async status(){const c=new AbortController(),t=setTimeout(()=>c.abort(),1800);try{const r=await fetch('/api/status',{cache:'no-store',signal:c.signal});if(!r.ok)throw Error('État indisponible');return await r.json();}finally{clearTimeout(t);}},
 async execute(command,value='',boot='',id=ACSCNewId()){
  if(!this.available)throw Error('Connexion locale requise');
  const c=new AbortController(),t=setTimeout(()=>c.abort(),1800);
  try{
   const r=await fetch('/api/command',{method:'POST',headers:{'X-ACSC-Protocol':'2'},body:new URLSearchParams({id,client:ACSCClientId,command,value:String(value),boot:boot||''}),cache:'no-store',signal:c.signal});
   const a=await r.json();
   if(!r.ok||!a.ok){const e=Error(a.error||'Commande refusée');e.refused=true;throw e;}
   if(a.id!==id||a.command!==command||a.protocol!==2||typeof a.boot!=='string'||!Number.isSafeInteger(a.revision)||a.mode!=='shotclock'||a.applied!==true)throw Error('Confirmation invalide');
   return a;
  }finally{clearTimeout(t);}
 },
 async executeActivity(command,value='',boot='',id=ACSCNewId()){
  if(!this.available)throw Error('Connexion locale requise');
  const c=new AbortController(),t=setTimeout(()=>c.abort(),2200);
  try{
   const r=await fetch('/api/activity',{method:'POST',headers:{'X-ACSC-Protocol':'2'},body:new URLSearchParams({id,client:ACSCClientId,command,value:String(value),boot:boot||''}),cache:'no-store',signal:c.signal});
   const a=await r.json();
   if(!r.ok||!a.ok){const e=Error(a.error||'Commande d’activité refusée');e.refused=true;throw e;}
   if(a.id!==id||a.command!==command||a.protocol!==2||typeof a.boot!=='string'||!Number.isSafeInteger(a.revision)||a.applied!==true||!a.state||typeof a.state.activity!=='string')throw Error('Confirmation d’activité invalide');
   return a;
  }finally{clearTimeout(t);}
 }
});
