'use strict';
const ACSCTransport = Object.freeze({
    get available() { return location.origin === 'http://192.168.4.1'; },
    async status() { if (!this.available) throw Error('Connexion locale requise'); const r=await fetch('/api/status',{cache:'no-store'}); if(!r.ok) throw Error('État indisponible'); return r.json(); },
    async execute(command,value='') {
        if (!this.available) throw Error('Connexion locale requise');
        const bytes=new Uint8Array(16); crypto.getRandomValues(bytes);
        const id=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
        const abort=new AbortController(); const timer=setTimeout(()=>abort.abort(),3000);
        try {
            const r=await fetch('/api/command',{method:'POST',headers:{'X-ACSC-Protocol':'1'},body:new URLSearchParams({id,command,value:String(value)}),cache:'no-store',signal:abort.signal});
            const a=await r.json(); if(!r.ok||!a.ok||a.id!==id||a.command!==command||a.protocol!==1||a.applied!==false) throw Error(a.error||'Confirmation invalide'); return a;
        } finally {clearTimeout(timer);}
    }
});
// Banc de validation temporaire, uniquement sur la page locale.
window.addEventListener('DOMContentLoaded',()=>{
    if(!ACSCTransport.available) return;
    const box=document.createElement('section'); box.className='control-card';
    box.innerHTML='<details><summary>Test communication ESP32 (V0.16)</summary><p>Réception uniquement : aucune action physique.</p><div id="proto-buttons" class="control-grid"></div><p id="proto-result" role="status">Prêt</p></details>';
    document.querySelector('footer').before(box);
    const result=box.querySelector('#proto-result'); const buttons=box.querySelector('#proto-buttons');
    for(const [cmd,value] of [['PING',''],['GET_STATE',''],['START',''],['PAUSE',''],['RESUME',''],['STOP',''],['RESET',24],['RESET',14],['SET_TIME',30],['SET_MODE','shotclock'],['HORN','']]) {
        const b=document.createElement('button'); b.textContent=cmd+(value!==''?' '+value:''); buttons.append(b);
        b.onclick=async()=>{ for(const x of buttons.children)x.disabled=true; result.textContent='Envoi '+b.textContent; try{const a=await ACSCTransport.execute(cmd,value);result.textContent='ACK TEST : '+a.command+' — '+a.id;}catch(e){result.textContent='Échec : '+e.message;}finally{for(const x of buttons.children)x.disabled=false;} };
    }
});
