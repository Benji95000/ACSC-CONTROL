'use strict';
const ACSCClientId = Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
const ACSCTransport = Object.freeze({
    get available() { return location.origin === 'http://192.168.4.1'; },
    async status() { if (!this.available) throw Error('Connexion locale requise'); const r=await fetch('/api/status',{cache:'no-store'}); if(!r.ok) throw Error('État indisponible'); return r.json(); },
    async execute(command,value='') {
        if (!this.available) throw Error('Connexion locale requise');
        const bytes=new Uint8Array(16); crypto.getRandomValues(bytes);
        const id=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
        const abort=new AbortController(); const timer=setTimeout(()=>abort.abort(),3000);
        try {
            const r=await fetch('/api/command',{method:'POST',headers:{'X-ACSC-Protocol':'2'},body:new URLSearchParams({id,client:ACSCClientId,command,value:String(value)}),cache:'no-store',signal:abort.signal});
            const a=await r.json(); if(!r.ok||!a.ok||a.id!==id||a.command!==command||a.protocol!==2||typeof a.boot!=='string'||!Number.isSafeInteger(a.revision)||a.mode!=='shotclock'||a.applied!==true) throw Error(a.error||'Confirmation invalide'); return a;
        } finally {clearTimeout(timer);}
    }
});
