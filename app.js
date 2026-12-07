// ACSC CONTROL V0.12 — simulation locale
'use strict';
const $=id=>document.getElementById(id), now=()=>performance.now(), pad=n=>String(n).padStart(2,'0');
const config={appName:'ACSC CONTROL',clubName:'ACSC Basketball',logo:'logo.png',primaryColor:'#e52535'};
const modes={shotclock:'24 secondes',clock:'Horloge',tournament:'Tournoi',timer:'Minuteur',stopwatch:'Chronomètre',training:'Entraînement',show:'Spectacle',settings:'Paramètres'};
const masks={'0':63,'1':6,'2':91,'3':79,'4':102,'5':109,'6':125,'7':7,'8':127,'9':111,A:119,C:57,E:121,F:113,H:118,I:6,J:30,L:56,O:63,P:115,S:109,U:62,Y:110,'-':64,' ':0};
const alphabet='ACEFHIJLOPSUY0123456789- ';
const compatible=s=>[...s].every(c=>alphabet.includes(c));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const polygons=['12,4 48,4 54,10 48,16 12,16 6,10','50,18 56,12 62,18 62,49 56,55 50,49','50,65 56,59 62,65 62,96 56,102 50,96','12,98 48,98 54,104 48,110 12,110 6,104','0,65 6,59 12,65 12,96 6,102 0,96','0,18 6,12 12,18 12,49 6,55 0,49','12,51 48,51 54,57 48,63 12,63 6,57'];
const style=document.createElement('style');style.textContent=`.clock-panels.shared,.panels.shared{grid-template-columns:minmax(0,300px);justify-content:center}.field-input[aria-invalid="true"]{border:2px solid #ff5050}.validation-error{color:#ff5050!important;font-weight:bold;text-align:left!important}.validation-ok{color:#43cf79!important}[hidden]{display:none!important}.back-button,.control-button{background:#29292e;color:white;border:1px solid #45454a;border-radius:12px;padding:14px;cursor:pointer;font-size:15px;font-weight:bold;touch-action:manipulation}.back-button{margin-bottom:25px}.control-card{max-width:650px;margin:auto;padding:20px;background:var(--surface);border:1px solid var(--border);border-radius:18px}.control-display{background:#080808;border:3px solid #353535;border-radius:14px;padding:12px;text-align:center;margin-bottom:20px}.control-display svg{height:240px}.timer-status,.simulation-note,.clock-date,.sync-status{text-align:center;color:var(--text-secondary);font-size:14px;margin:12px 0}.simulation-note{font-size:12px;line-height:1.5}.sync-status{color:#43cf79}.alarm{color:#ff3030;font-weight:bold}.control-button{min-height:45px}.control-button:disabled{opacity:.5}.start-button{width:100%;background:#168443;font-size:24px;min-height:75px;margin-bottom:12px}.running{background:#c52535}.control-grid,.clock-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.reset-button{min-height:100px}.reset-number{display:block;font-size:36px}.reset-label{font-size:12px;color:#bbb}.control-options{border-top:1px solid var(--border);margin-top:20px;padding-top:20px}.option-line{display:flex;align-items:center;gap:10px;margin:14px 0;font-size:14px}.option-line input{width:20px;height:20px;accent-color:var(--primary)}.color-list{display:flex;flex-wrap:wrap;gap:12px;margin:15px 0}.color-button{width:38px;height:38px;border-radius:50%;border:3px solid transparent;cursor:pointer}.selected{border-color:white;outline:2px solid #777}.horn-active{background:#d97706}.setting-label,.color-setting{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:12px 0;font-size:14px}.brightness-slider{width:100%;accent-color:var(--primary);margin-bottom:12px}.full-button,.test-button{width:100%;margin:8px 0}.clock-time{text-align:center;font-size:clamp(36px,9vw,65px);font-weight:bold;font-variant-numeric:tabular-nums}.clock-panel{text-align:center;min-width:0}.clock-panel p{font-size:13px;color:#aaa;margin:8px 0}.settings-group{background:#252529;border:1px solid var(--border);border-radius:12px;margin-top:12px;overflow:hidden}.settings-group summary{padding:16px;cursor:pointer;font-weight:bold}.settings-content{padding:15px;border-top:1px solid var(--border)}.field-label{display:block;font-size:14px;margin:10px 0 6px}.field-input{width:100%;padding:10px;background:#151518;color:white;border:1px solid #45454a;border-radius:8px;font-size:16px;color-scheme:dark}.color-setting input{width:48px;height:35px}.alarm-row{display:flex;align-items:center;gap:8px;padding:12px 0;border-bottom:1px solid #45454a;flex-wrap:wrap}.alarm-row div{flex:1;min-width:100px}.alarm-row small{display:block;color:#aaa;margin-top:4px}.alarm-row input{width:20px;height:20px;accent-color:#e52535}.alarm-row button{padding:8px;font-size:12px;min-height:36px}.days{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.days label{display:flex;align-items:center;gap:3px;font-size:13px}.alarm-banner{padding:12px;border:1px solid #e52535;border-radius:12px;margin:12px 0}.operator-time{font-size:22px;font-weight:bold}.operator-note{font-size:12px;color:#ffb347}@media(max-width:480px){.control-card{padding:12px}.control-display svg{height:210px}.control-grid,.clock-panels{gap:8px}}`;document.head.append(style);style.textContent+='.t-duration{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px}.t-duration label{grid-row:1}.t-duration input,.t-duration select{grid-row:2}.t-duration label:nth-of-type(2){grid-column:2}.t-duration select{grid-column:2}';
function display(text,colors='#ff3030',brightness=100,border=false,bb=100,bc='#ff2020',animation='fixed',phase=0){text=String(text).padEnd(2,' ').slice(0,2);let leds='';for(let i=0;i<96;i++){let s=Math.floor(i/24),p=i%24*140/24,x=[10+p,150,150-p,10][s],y=[10,10+p,150,150-p][s],a=border?bb/100:0;if(animation==='pulse')a*=.25+.75*(Math.sin(phase/8)+1)/2;if(animation==='chase'){let d=(i-phase%96+96)%96;a*=d<18?1-d/18:.05;}leds+=`<rect x="${x-1.8}" y="${y-1.8}" width="3.6" height="3.6" rx=".7" fill="#292929"/><rect x="${x-1.8}" y="${y-1.8}" width="3.6" height="3.6" rx=".7" fill="${bc}" opacity="${a}"/>`;}
let digits=[...text].map((c,j)=>`<g transform="translate(${5+j*74},6)">${polygons.map((p,i)=>`<polygon points="${p}" fill="#191919"/>${(masks[c]||0)&1<<i?`<polygon points="${p}" fill="${Array.isArray(colors)?colors[j]:colors}" opacity="${brightness/100}"/>`:''}`).join('')}</g>`).join('');return `<svg viewBox="0 0 160 160" style="width:100%;max-width:300px;display:block;margin:auto" role="img" aria-label="${esc(text)}"><rect x="2" y="2" width="156" height="156" rx="5" fill="#202022" stroke="#454545"/><rect x="17" y="17" width="126" height="126" rx="2" fill="#030303"/>${leds}<g transform="translate(20,30) scale(.82)">${digits}</g></svg>`;}
const home=$('home-page'),sim=document.querySelector('.simulator'),page=document.createElement('main');page.hidden=true;home.after(page);let current='home';
function openPage(p){current=p;home.hidden=true;page.hidden=false;sim.hidden=true;page.innerHTML=`<button class="back-button" id="back">← Retour à l'accueil</button><h2>${modes[p]}</h2><div id="content"></div>`;$('back').onclick=goHome;if(p==='shotclock')buildShot();else if(p==='clock')buildClock();else if(p==='tournament')buildTournament();else if(p==='timer')buildTimer();else if(p==='stopwatch')buildStopwatch();else if(p==='training')trMenu();else if(p==='show')buildShow();else if(p==='settings')buildSettings();else $('content').textContent='Mode en cours de développement';window.scrollTo(0,0);}
function goHome(){if(current==='settings')trSilence();if(current==='show'){if(showRun&&!confirm('Arrêter le spectacle ?'))return;showStop();}if(current==='training'&&!trLeave())return;if(current==='stopwatch'){if(sw.state==='running'&&!confirm('Arrêter le chronomètre et revenir à l’accueil ?'))return;swReset();}if(current==='timer'){mtHome();return;}if(current==='tournament'&&tour){if(!confirm('Arrêter le tournoi et revenir à l’accueil ?'))return;endTournament();}if(current==='shotclock'&&ACSCTransport.available){if(shot.running&&!confirm('Revenir à l’accueil ? Le décompte des 24 secondes continuera.'))return;}else if(current==='shotclock'){if(shot.running&&!confirm('Arrêter le chronomètre et revenir à l’accueil ?'))return;stopShot();if(shot.alarm)shot.ms=24000;cancelEnd();cancelTest();stopHorn();}if(current==='clock')stopAlarm(false);current='home';page.hidden=true;home.hidden=false;sim.hidden=true;renderShot(true);window.scrollTo(0,0);}
document.querySelectorAll('.menu-button').forEach(b=>b.onclick=()=>openPage(b.dataset.page));
let audio=null,osc=[],gain=null,filter=null,hornTimer=null,hornPlaying=false;
function prepareAudio(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return; if(!audio||audio.state==='closed')audio=new A();if(audio.state==='suspended'||audio.state==='interrupted')audio.resume().catch(()=>{});}catch(e){}}
function hornButton(){if($('horn')){$('horn').textContent=hornPlaying?'🔊 BIIIIIP':'🔊 Klaxon';$('horn').classList.toggle('horn-active',hornPlaying);}}
function stopHorn(){clearTimeout(hornTimer);hornTimer=null;osc.forEach(o=>{try{o.stop();}catch(e){}try{o.disconnect();}catch(e){}});osc=[];try{gain?.disconnect();filter?.disconnect();}catch(e){}gain=filter=null;hornPlaying=false;hornButton();}
function playHorn(ms=1000){stopHorn();prepareAudio();hornPlaying=true;hornButton();if(audio){try{let t=audio.currentTime;gain=audio.createGain();gain.gain.value=.12;filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=650;gain.connect(filter);filter.connect(audio.destination);[110,150].forEach(f=>{let o=audio.createOscillator();o.type='square';o.frequency.value=f;o.connect(gain);o.start();o.stop(t+ms/1000);osc.push(o);});}catch(e){}}hornTimer=setTimeout(stopHorn,ms);}
const shot={hornDuration:1,ms:24000,running:false,deadline:0,blank:false,color:'#ff3030',autoHorn:true,autoStart:false,alarm:false,bb:100,test:false};let endTimer=null,testTimer=null,revision=0,shotKey='';
try{const v=Number(localStorage.getItem('acsc-shot-horn-v06'));if(v>=0.1&&v<=5)shot.hornDuration=v;}catch(e){}
const remaining=()=>ACSCTransport.available?shot.ms:shot.running?Math.max(0,shot.deadline-now()):shot.ms;
function cancelEnd(){revision++;clearTimeout(endTimer);endTimer=null;shot.alarm=false;}
function cancelTest(){clearTimeout(testTimer);testTimer=null;shot.test=false;}
function stopShot(){shot.ms=remaining();shot.running=false;renderShot(true);}
function resetShot(s){prepareAudio();const run=shot.running||shot.autoStart;cancelEnd();cancelTest();stopHorn();shot.ms=s*1000;shot.blank=false;shot.running=run;shot.deadline=now()+shot.ms;renderShot(true);}
function toggleShot(){prepareAudio();if(shot.running){stopShot();return;}if(shot.alarm){cancelEnd();shot.ms=24000;shot.blank=false;}if(shot.ms<=0)return;cancelTest();stopHorn();shot.running=true;shot.deadline=now()+shot.ms;renderShot(true);}
function finishShot(){cancelEnd();cancelTest();shot.ms=0;shot.running=false;shot.blank=false;shot.alarm=true;const duration=shot.hornDuration*1000;if(shot.autoHorn)playHorn(duration);renderShot(true);const token=revision;endTimer=setTimeout(()=>{if(token!==revision||!shot.alarm)return;endTimer=null;shot.alarm=false;shot.ms=24000;stopHorn();renderShot(true);},duration);}
function adjustShot(s){let ms=remaining();if(shot.alarm){cancelEnd();stopHorn();shot.blank=false;}shot.ms=Math.max(0,Math.min(99000,ms+s*1000));if(shot.running){shot.deadline=now()+shot.ms;if(!shot.ms){finishShot();return;}}renderShot(true);}
function testBorder(){if(shot.running||shot.alarm)return;if(shot.test){cancelTest();renderShot(true);return;}shot.test=true;renderShot(true);testTimer=setTimeout(()=>{shot.test=false;renderShot(true);},3000);}
const btn=(id,text,cls='')=>`<button type="button" id="${id}" class="control-button ${cls}">${text}</button>`;
const check=(id,label,on)=>`<label class="option-line"><input type="checkbox" id="${id}" ${on?'checked':''}>${label}</label>`;
const slider=(id,label,v,min,max,step,unit)=>`<div class="setting-label"><label for="${id}">${label}</label><span id="${id}-value">${v}${unit}</span></div><input class="brightness-slider" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}">`;
const color=(id,label,v)=>`<label class="color-setting">${label}<input type="color" id="${id}" value="${v}"></label>`;
const select=(id,label,opts,v)=>`<label class="field-label" for="${id}">${label}</label><select class="field-input" id="${id}">${opts.map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('')}</select>`;
const details=(title,body,id='')=>`<details class="settings-group" ${id?'id="'+id+'"':''}><summary>${title}</summary><div class="settings-content">${body}</div></details>`;
function buildShot(){$('content').innerHTML=`<div class="control-card"><div id="shot-status" class="timer-status"></div><div id="shot-display" class="control-display"></div>${btn('start','DÉMARRER','start-button')}<div class="control-grid">${btn('r24','<span class="reset-number">24</span><span class="reset-label">RESET</span>','reset-button')}${btn('r14','<span class="reset-number">14</span><span class="reset-label">RESET</span>','reset-button')}${btn('minus','− 1 seconde')}${btn('plus','+ 1 seconde')}${btn('blank','Masquer')}${btn('horn','🔊 Klaxon')}</div><div class="control-options">${check('auto-horn','Klaxon automatique à zéro',shot.autoHorn)}${check('auto-start','Démarrage automatique après RESET',shot.autoStart)}${slider('shot-horn-duration','Durée du klaxon',shot.hornDuration,0.1,5,0.1,' s')}<p>Couleur des chiffres</p><div class="color-list">${['#ff3030','#22ee55','#308aff','#ffffff','#ff9900','#b85cff'].map(c=>`<button class="color-button ${c===shot.color?'selected':''}" data-color="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>${slider('shot-bb','Luminosité du contour',shot.bb,0,100,5,' %')}${btn('test','Tester le contour lumineux','test-button')}</div><p class="simulation-note">Mode simulation — Deux panneaux synchronisés.</p></div>`;$('start').onclick=()=>ACSCController.dispatch(shot.running?'PAUSE':'START');$('r24').onclick=()=>ACSCController.dispatch('RESET',24);$('r14').onclick=()=>ACSCController.dispatch('RESET',14);$('minus').onclick=()=>ACSCController.dispatch('ADJUST',-1);$('plus').onclick=()=>ACSCController.dispatch('ADJUST',1);ACSCController.bind($('blank'), current, 'blank', ()=>{shot.blank=!shot.blank;renderShot(true);});ACSCController.bind($('horn'), current, 'horn', ()=>hornPlaying?stopHorn():playHorn(shot.hornDuration*1000));$('shot-horn-duration').oninput=e=>{shot.hornDuration=+e.target.value;$('shot-horn-duration-value').textContent=shot.hornDuration+' s';try{localStorage.setItem('acsc-shot-horn-v06',String(shot.hornDuration));}catch(e){}};$('auto-horn').onchange=e=>shot.autoHorn=e.target.checked;$('auto-start').onchange=e=>shot.autoStart=e.target.checked;$('shot-bb').oninput=e=>{shot.bb=+e.target.value;$('shot-bb-value').textContent=shot.bb+' %';renderShot(true);};ACSCController.bind($('test'), current, 'test', testBorder);page.querySelectorAll('.color-button').forEach(b=>b.onclick=()=>{shot.color=b.dataset.color;page.querySelectorAll('.color-button').forEach(x=>x.classList.toggle('selected',x===b));renderShot(true);});renderShot(true);hornButton();}
function renderShot(force=false){if(current==='shotclock'&&ACSCTransport.available&&typeof remoteReady!=='undefined'&&!remoteReady){remoteUI();return;}if(['clock','tournament','timer','stopwatch','settings'].includes(current))return;let s=Math.ceil(remaining()/1000),key=JSON.stringify([s,shot.running,shot.blank,shot.color,shot.alarm,shot.test,shot.bb]);if(!force&&key===shotKey)return;shotKey=key;let html=display(shot.blank?'  ':pad(s),shot.color,100,shot.alarm||shot.test,shot.bb);if(v121Combined()&&!shot.blank)html=v121Time(s,shot.color,100,shot.alarm||shot.test,shot.bb);['panel-1','panel-2'].forEach((id,i)=>$(id).innerHTML=p12Panel(html,i));const first=$('panel-1').parentElement,second=$('panel-2').parentElement;second.hidden=p12Same()&&!v121Combined();first.querySelector('p').textContent=p12Same()?p12.names.join(' / '):p12.names[0];second.querySelector('p').textContent=p12.names[1];first.parentElement.classList.toggle('shared',p12Same()&&!v121Combined());if(current!=='shotclock')return;$('shot-display').innerHTML=p12Pair(html)+(shot.blank?`<div class="operator-time">${s} s</div><div class="operator-note">Panneaux masqués — Temps opérateur</div>`:'');$('start').textContent=shot.running?'Ⅱ ARRÊTER':'▶ DÉMARRER';$('start').classList.toggle('running',shot.running);$('shot-status').textContent=shot.alarm?'FIN DE POSSESSION':shot.running?'Chronomètre en cours':shot.test?'Test du contour lumineux':s===0?'Temps écoulé':'Chronomètre arrêté';$('shot-status').classList.toggle('alarm',shot.alarm);$('blank').textContent=shot.blank?'Afficher':'Masquer';$('test').disabled=shot.running||shot.alarm;$('test').textContent=shot.test?'Arrêter le test':'Tester le contour lumineux';}
// Horloge
const clock={mode:'scroll',seconds:false,colorMode:'uniform',color:'#22ee55',hours:'#22ee55',minutes:'#22ee55',secColor:'#ff3030',separator:'#ffffff',brightness:100,speed:400,pause:1000,alternate:2000,border:false,bc:'#22ee55',bb:100,animation:'fixed',ref:Date.now(),mono:now(),manual:false};
const dateNow=()=>new Date(clock.ref+now()-clock.mono);let frames=[],frame=0,next=0,clockKey='',lastTime='';
function syncClock(){if(ACSCTransport.available){return clockRemote('CLOCK_SYNC',Date.now());}clock.ref=Date.now();clock.mono=now();clock.manual=false;restartClock();}
function restartClock(){frames=[];frame=0;next=0;clockKey='';lastTime='';renderClock(true);}
function cc(type){return clock.colorMode==='uniform'?clock.color:clock[type];}
const animations=[['fixed','Fixe'],['pulse','Respiration'],['chase','Rotation']];
function buildClock(){let d=dateNow();$('content').innerHTML=`<div class="control-card"><p class="timer-status">Heure actuelle</p><div id="clock-time" class="clock-time"></div><div id="clock-date" class="clock-date"></div><div id="sync-status" class="sync-status"></div><div class="clock-panels"><div class="clock-panel"><div id="cp1"></div><p>Panneau 1</p></div><div class="clock-panel"><div id="cp2"></div><p>Panneau 2</p></div></div><div id="alarm-banner" class="alarm-banner" hidden></div>${btn('sync','↻ Synchroniser l’heure','full-button')}${details('🔔 Réveil et alarmes <span id="alarm-count"></span>',`<div id="alarm-list"></div>${btn('add-alarm','+ Ajouter une alarme','full-button')}<div id="alarm-editor" hidden></div><p id="alarm-sync-status" class="simulation-note" aria-live="polite">Programmation des alarmes en attente.</p>`,'alarm-section')}${details('⚙ Réglages d’affichage',select('mode','Type d’affichage',[['scroll','Défilant'],['alternate','Alterné'],['split','Heures / minutes séparées']],clock.mode)+check('seconds','Afficher les secondes',clock.seconds)+'<p id="split-note" class="simulation-note" hidden>Secondes non affichées en mode séparé.</p>'+select('colorMode','Style de couleurs',[['uniform','Couleur uniforme'],['custom','Couleurs différenciées']],clock.colorMode)+`<div id="uniform">${color('color','Couleur de l’heure',clock.color)}</div><div id="custom">${color('hours','Heures',clock.hours)}${color('minutes','Minutes',clock.minutes)}${color('secColor','Secondes',clock.secColor)}${color('separator','Séparateurs',clock.separator)}</div>`+slider('brightness','Luminosité des chiffres',clock.brightness,5,100,5,' %')+`<div id="scroll-options">${slider('speed','Vitesse de défilement',clock.speed,200,1000,50,' ms')}${slider('pause','Pause entre défilements',clock.pause,0,5000,500,' ms')}</div><div id="alternate-options">${slider('alternate','Durée de chaque affichage',clock.alternate,1000,5000,500,' ms')}</div>`)}${details('✨ Contour lumineux',check('border','Activer le contour lumineux',clock.border)+`<div id="border-options">${color('bc','Couleur du contour',clock.bc)}${select('animation','Animation',animations,clock.animation)}${slider('bb','Luminosité du contour',clock.bb,0,100,5,' %')}</div>`)}${details('🕒 Réglage manuel de l’heure',`<label class="field-label">Nouvelle heure</label><input id="manual" class="field-input" type="time" step="1" value="${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}">${btn('apply-time','Appliquer cette heure','full-button')}<p class="simulation-note">Ne modifie pas l’heure de ton appareil.</p>`)}<p class="simulation-note">Mode simulation — Aucun matériel connecté.</p></div>`;
ACSCController.bind($('sync'), current, 'sync', ()=>{prepareAudio();syncClock();});ACSCController.bind($('apply-time'), current, 'apply-time', ()=>{let v=$('manual').value;if(!v)return;let a=v.split(':').map(Number),d=dateNow();d.setHours(a[0],a[1],a[2]||0,0);if(ACSCTransport.available){clockRemote('CLOCK_MANUAL',d.getTime());return;}clock.ref=d.getTime();clock.mono=now();clock.manual=true;restartClock();});for(let k of ['mode','seconds','colorMode','color','hours','minutes','secColor','separator','brightness','speed','pause','alternate','border','bc','bb','animation']){$(k).oninput=e=>{let el=e.target;clock[k]=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.value;if($(k+'-value'))$(k+'-value').textContent=el.value+(['brightness','bb'].includes(k)?' %':' ms');clockOptions();restartClock();};} $('add-alarm').onclick=()=>editAlarm();renderAlarmList();clockOptions();if(ACSCTransport.available){restartClock();clockRemote('CLOCK_GET');}else if(!clock.manual)syncClock();else restartClock();}
function clockOptions(){$('uniform').hidden=clock.colorMode!=='uniform';$('custom').hidden=clock.colorMode!=='custom';$('scroll-options').hidden=clock.mode!=='scroll';$('alternate-options').hidden=clock.mode!=='alternate';$('border-options').hidden=!clock.border;$('seconds').disabled=clock.mode==='split';$('split-note').hidden=clock.mode!=='split';}
function makeFrames(parts){let a=[];parts.forEach(([s,c])=>[...s].forEach(ch=>a.push([ch,c])));return a.slice(0,-1).map((x,i)=>({text:x[0]+a[i+1][0],colors:[x[1],a[i+1][1]]}));}
function clockPanels(d){let h=pad(d.getHours()),m=pad(d.getMinutes()),s=pad(d.getSeconds());let p=[{text:h,colors:cc('hours')},{text:m,colors:cc('minutes')}];if(clock.mode==='split')return p;if(clock.mode==='alternate'){if(clock.seconds)p.push({text:s,colors:cc('secColor')});let x=p[Math.floor(now()/clock.alternate)%p.length];return [x,x];}if(!frames.length||now()>=next&&frame===frames.length-1){frames=makeFrames([[' ',cc('separator')],[h,cc('hours')],['H',cc('separator')],[m,cc('minutes')],...(clock.seconds?[[' ',cc('separator')],[s,cc('secColor')],['S',cc('separator')]]:[]),['  ',cc('separator')]]);frame=0;next=now()+clock.speed;}else if(now()>=next){frame++;next=now()+clock.speed+(frame===frames.length-1?clock.pause:0);}return [frames[frame],frames[frame]];}
function renderClock(force=false){if(current!=='clock'||!$('cp1'))return;if(ACSCTransport.available&&!clockReady){clockRemoteUI();return;}let d=dateNow(),t=pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds());if(force||t!==lastTime){lastTime=t;$('clock-time').textContent=t;$('clock-date').textContent=d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});$('sync-status').textContent=ACSCTransport.available?(clock.manual?'● Heure des panneaux — réglage manuel':'● Heure des panneaux synchronisée'):clock.manual?'● Heure réglée manuellement':'● Heure synchronisée avec cet appareil';}let p=clockPanels(d),b=clock.border,bc=clock.bc,bb=clock.bb,anim=clock.animation,bright=clock.brightness;if(activeAlarm){let a=activeAlarm.alarm;let text=' '+(a.message||pad(d.getHours())+'H'+pad(d.getMinutes()))+'  ';let i=Math.floor((now()-activeAlarm.start)/a.speed)%(text.length-1);let x={text:text.slice(i,i+2),colors:a.color};p=[x,x];b=a.border;bc=a.bc;bb=a.bb;anim=a.animation;bright=a.brightness;}if(v121Combined()&&!activeAlarm)p=[{text:pad(d.getHours()),colors:getV121ClockColor('hours')},{text:pad(d.getMinutes()),colors:getV121ClockColor('minutes')}];let phase=b&&anim!=='fixed'?Math.floor(now()/80):0,key=JSON.stringify([p,b,bc,bb,anim,bright,phase,clock.mode,!!activeAlarm]);if(!force&&key===clockKey)return;clockKey=key;const shared=!v121Combined()&&(clock.mode!=='split'||!!activeAlarm)&&p12Same();const first=$('cp1').parentElement,second=$('cp2').parentElement;second.hidden=shared;first.parentElement.classList.toggle('shared',shared);first.querySelector('p').textContent=shared?p12.names.join(' / '):p12.names[0];second.querySelector('p').textContent=p12.names[1];(v121Swap()?[p[1],p[0]]:p).forEach((x,i)=>{if(i===0||!shared)$('cp'+(i+1)).innerHTML=p12Panel(display(x.text,x.colors,bright,b,bb,bc,anim,phase),i);});}
// Alarmes : stockage local, répétitions et priorité au sport
let alarms=[];try{const a=JSON.parse(localStorage.getItem('acsc-alarms-v06')||'[]');if(Array.isArray(a))alarms=a.filter(x=>x&&typeof x.id==='string'&&typeof x.time==='string'&&Array.isArray(x.days)&&typeof x.message==='string'&&compatible(x.message));}catch(e){}
let activeAlarm=null,snoozes=[],fired=new Set(),lastMinute='';const days=['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
function saveAlarms(){try{const value=JSON.stringify(alarms);if(window.ACSCStoreAlarms)window.ACSCStoreAlarms(value);else localStorage.setItem('acsc-alarms-v06',value);}catch(e){alert('Impossible de sauvegarder les alarmes : '+e.message);return false;}if(ACSCTransport.available)alarmDirty=true;alarmRetryAt=0;alarmNotice='Alarmes enregistrées localement — synchronisation en attente.';renderAlarmList();if(ACSCTransport.available){clockNext=0;}else alarmNotice='Alarmes enregistrées sur ce téléphone (simulation).';return true;}

function renderAlarmList(){if(current!=='clock'||!$('alarm-list'))return;$('alarm-count').textContent='('+alarms.filter(a=>a.enabled).length+' active(s))';$('alarm-list').innerHTML=alarms.length?alarms.map((a,i)=>`<div class="alarm-row"><div><strong>${esc(a.time)}</strong><small>${esc(a.name||a.message||'Alarme')} · ${a.days.length===7?'Tous les jours':a.days.length?a.days.map(d=>days[d]).join(', '):'Une fois'}</small></div><input type="checkbox" aria-label="Activer alarme" data-toggle="${i}" ${a.enabled?'checked':''}><button class="control-button" data-edit="${i}">Modifier</button><button class="control-button" data-delete="${i}">Suppr.</button></div>`).join(''):'<p class="simulation-note">Aucune alarme programmée.</p>';$('alarm-list').querySelectorAll('[data-toggle]').forEach(e=>e.onchange=()=>{let a=alarms[+e.dataset.toggle],old=a.enabled,previous=snoozes;a.enabled=e.checked;if(!a.enabled)snoozes=snoozes.filter(s=>s.alarm.id!==a.id);if(!saveAlarms()){a.enabled=old;snoozes=previous;renderAlarmList();}});$('alarm-list').querySelectorAll('[data-edit]').forEach(e=>e.onclick=()=>editAlarm(+e.dataset.edit));$('alarm-list').querySelectorAll('[data-delete]').forEach(e=>e.onclick=()=>{if(uxAlarmDiscard()&&confirm('Supprimer cette alarme ?')){let i=+e.dataset.delete,a=alarms[i],previous=snoozes;snoozes=snoozes.filter(s=>s.alarm.id!==a.id);alarms.splice(i,1);$('alarm-editor').hidden=true;if(!saveAlarms()){alarms.splice(i,0,a);snoozes=previous;renderAlarmList();}}});}
function editAlarm(i=-1){let a=alarms[i]||{id:Date.now().toString(36)+Math.random().toString(36).slice(2),time:'08:00',days:[0,1,2,3,4,5,6],enabled:true,message:'',color:'#22ee55',brightness:100,speed:400,duration:30,horn:true,hornDuration:1,pattern:'single',hornGap:0.5,border:true,bc:'#ff3030',bb:100,animation:'pulse',snooze:5};let ed=$('alarm-editor');ed.hidden=false;ed.innerHTML=`<div class="control-options"><h3>${i<0?'Nouvelle alarme':'Modifier « '+esc(a.name||a.message||a.time)+' »'}</h3><label class="field-label" for="a-name">Nom (sur le téléphone)</label><input id="a-name" class="field-input" maxlength="60" value="${esc(a.name||'')}"><p id="a-edit-status" class="simulation-note">${i<0?'Nouvelle alarme — non enregistrée':'Alarme enregistrée'}</p><label class="field-label">Heure</label><input id="a-time" type="time" class="field-input" value="${esc(a.time)}"><label class="field-label">Répétition (aucun jour = une fois)</label><div class="days">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" data-day="${d}" ${a.days.includes(d)?'checked':''}>${days[d]}</label>`).join('')}</div><label class="field-label">Message facultatif</label><input id="a-message" class="field-input" maxlength="40" value="${esc(a.message)}" placeholder="PAUSE"><p id="a-valid" class="simulation-note" aria-live="polite"></p>${details('Réglages du message et du signal',color('a-color','Couleur du texte',a.color)+slider('a-brightness','Luminosité du texte',a.brightness,5,100,5,' %')+slider('a-speed','Défilement',a.speed,200,1000,50,' ms')+slider('a-duration','Durée de l’alarme',a.duration,5,120,5,' s')+check('a-horn','Activer le klaxon',a.horn)+select('a-pattern','Signal sonore',[['single','Un signal'],['double','Deux signaux'],['repeat','Coups répétés']],a.pattern)+slider('a-hornDuration','Durée du signal',a.hornDuration,0.1,10,0.1,' s')+slider('a-hornGap','Intervalle entre les coups',a.hornGap??0.5,0.1,5,0.1,' s')+check('a-border','Contour lumineux',a.border)+color('a-bc','Couleur du contour',a.bc)+slider('a-bb','Luminosité du contour',a.bb,0,100,5,' %')+select('a-animation','Animation',animations,a.animation)+slider('a-snooze','Rappel (Snooze)',a.snooze,1,15,1,' min'))}<div class="control-grid">${btn('a-save','Enregistrer')}${btn('a-cancel','Annuler')}</div></div>`;let validate=()=>{let e=$('a-message');e.value=e.value.toUpperCase();let bad=[...new Set([...e.value].filter(c=>!alphabet.includes(c)))];$('a-valid').textContent=bad.length?'Caractères interdits : '+bad.join(' '):'Lettres : A C E F H I J L O P S U Y · chiffres, espace, tiret';$('a-valid').classList.toggle('validation-error',bad.length>0);$('a-valid').classList.toggle('validation-ok',bad.length===0);e.setAttribute('aria-invalid',String(bad.length>0));$('a-save').disabled=bad.length>0||!$('a-time').value;if(!$('a-time').value&&!bad.length){$('a-valid').textContent='Choisis une heure pour enregistrer.';$('a-valid').classList.add('validation-error');}};$('a-message').oninput=validate;$('a-time').oninput=validate;validate();ed.querySelectorAll('input[type=range]').forEach(e=>e.oninput=()=>{$(e.id+'-value').textContent=e.value+({'a-brightness':' %','a-speed':' ms','a-duration':' s','a-hornDuration':' s','a-hornGap':' s','a-bb':' %','a-snooze':' min'}[e.id]);});$('a-cancel').onclick=()=>ed.hidden=true;$('a-save').onclick=()=>{if(!$('a-time').value||!compatible($('a-message').value))return;let x={...a,name:$('a-name').value.trim(),time:$('a-time').value,message:$('a-message').value,days:[...ed.querySelectorAll('[data-day]:checked')].map(e=>+e.dataset.day)};for(let k of ['color','brightness','speed','duration','horn','hornDuration','hornGap','pattern','border','bc','bb','animation','snooze']){let e=$('a-'+k);x[k]=e.type==='checkbox'?e.checked:e.type==='range'?+e.value:e.value;}const previous=alarms.slice(),index=alarms.findIndex(item=>item.id===a.id);if(i<0)alarms.push(x);else if(index>=0)alarms[index]=x;else{alert('Cette alarme n’existe plus.');return;}prepareAudio();if(saveAlarms())ed.hidden=true;else alarms=previous;};}
function startAlarm(a){if(current!=='clock'||activeAlarm)return;activeAlarm={alarm:{...a},start:now(),lastSignal:-1};$('alarm-banner').hidden=false;$('alarm-banner').innerHTML=`<p class="alarm">🔔 ${esc(a.message||'ALARME')} — ${esc(a.time)}</p><div class="control-grid">${btn('alarm-stop','Arrêter')}${btn('alarm-snooze','Rappel '+a.snooze+' min')}</div>`;ACSCController.bind($('alarm-stop'), current, 'alarm-stop', ()=>stopAlarm(false));ACSCController.bind($('alarm-snooze'), current, 'alarm-snooze', ()=>stopAlarm(true));renderClock(true);}
function stopAlarm(snooze){if(!activeAlarm)return;let a=activeAlarm.alarm;if(snooze)snoozes.push({alarm:a,at:now()+a.snooze*60000});activeAlarm=null;stopHorn();if($('alarm-banner'))$('alarm-banner').hidden=true;restartClock();}
function updateAlarms(){if(ACSCTransport.available){remoteAlarmSound();return;}if(ACSCTransport.available&&current==='clock'&&!clockReady)return;if(current!=='clock'){snoozes=snoozes.filter(s=>s.at>now());return;}let d=dateNow(),time=pad(d.getHours())+':'+pad(d.getMinutes()),day=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate(),minute=day+' '+time;if(minute!==lastMinute){lastMinute=minute;for(let a of alarms){let key=a.id+' '+minute;if(a.enabled&&a.time===time&&(!a.days.length||a.days.includes(d.getDay()))&&!fired.has(key)){fired.add(key);if(!activeAlarm){startAlarm(a);if(!a.days.length){a.enabled=false;saveAlarms();}}}}if(fired.size>1000)fired.clear();}let due=snoozes.find(s=>s.at<=now());if(due&&!activeAlarm){snoozes=snoozes.filter(s=>s!==due);startAlarm(due.alarm);}if(!activeAlarm)return;let a=activeAlarm.alarm,elapsed=now()-activeAlarm.start;if(elapsed>=a.duration*1000){stopAlarm(false);return;}if(a.horn){const cycle=(a.hornDuration+(a.hornGap??0.5))*1000;let slot=a.pattern==='repeat'?Math.floor(elapsed/cycle):a.pattern==='double'&&elapsed>=cycle?1:0;if(slot!==activeAlarm.lastSignal){activeAlarm.lastSignal=slot;playHorn(Math.min(a.hornDuration*1000,a.duration*1000-elapsed));}}}
// Initialisation
 document.title=config.appName;$('app-name').textContent=config.appName;$('club-name').textContent=config.clubName;$('club-logo').src=config.logo;document.documentElement.style.setProperty('--primary',config.primaryColor);document.getElementById('app-version').textContent='Version '+APP_VERSION+' — Développement';ACSCSimulation.schedule(()=>{if(!ACSCTransport.available&&shot.running){if(remaining()<=0)finishShot();else renderShot();}},20);ACSCSimulation.schedule(()=>{updateAlarms();renderClock();},40);

// V0.7 — Tournoi
const td={sound:true,mode:'count',count:15,match:10,mu:'60',pause:90,pu:'1',scheduled:false,start:'14:00',end:'17:00',adjust:false,chain:'auto',green:'#22ee55',red:'#ff3030',orange:'#ff9900',blue:'#308aff',brightness:100,effect:'fixed',lastEffect:'fixed',speed:5,intensity:70,split:false,side:'1',final:30,text:'ACSC',showText:true,showTime:true,showAnim:true,showCount:true,countSlot:5,animSlot:5,scroll:400,bb:100,startHorn:true,startLength:.3,startCount:2,endHorn:true,endLength:1,endCount:1,warnHorn:false,warnLength:.2,warnCount:1,finishHorn:true,finishLength:1,finishCount:3,gap:.5};
let tc={...td};try{Object.assign(tc,JSON.parse(localStorage.getItem('acsc-tournament-v07')||'{}'));}catch(e){}let tour=null,tSignal=0,tKey='';
const tn=(id,label,v,min=0,max=9999,step=1)=>`<label class="field-label" for="${id}">${label}</label><input class="field-input" id="${id}" type="number" min="${min}" max="${max}" step="${step}" value="${v}">`;
const tt=(id,label,v)=>`<label class="field-label" for="${id}">${label}</label><input class="field-input" type="time" id="${id}" value="${esc(v)}">`;
const tf=s=>{s=Math.max(0,Math.ceil(s));return pad(Math.floor(s/60))+':'+pad(s%60);};
const th=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
const teffects=[['fixed','Fixe'],['double','Double pulsation'],['pulse','Pulsation progressive'],['blink','Clignotement']];
function tDate(v,base=Date.now()){let d=new Date(base),[h,m]=v.split(':').map(Number);d.setHours(h,m,0,0);return +d;}
function tPlan(c,base=Date.now()){let m=c.match*+c.mu,p=c.pause*+c.pu,start=c.scheduled?tDate(c.start,base):base;if(c.scheduled&&start<base)start+=86400000;let end=tDate(c.end,start);if(end<=start)end+=86400000;let n=c.mode==='unlimited'?Infinity:c.mode==='count'?c.count:Math.floor(((end-start)/1000+p)/(m+p));let a=c.mode==='end'&&c.adjust&&n>1?Math.max(p,((end-start)/1000-n*m)/(n-1)):p;return {m,p,start,end,n,a,finish:start+(n*m+Math.max(0,n-1)*a)*1000};}
function tSave(){try{localStorage.setItem('acsc-tournament-v07',JSON.stringify(tc));}catch(e){}}
function buildTournament(){if(tour){tLive();return;}let c=tc;$('content').innerHTML=`<div class="control-card">${select('t-mode','Organisation',[['count','Nombre de matchs'],['end','Heure de fin'],['unlimited','Illimité']],c.mode)}<div id="t-count-wrap">${tn('t-count','Nombre de matchs',c.count,1,999)}</div>${check('t-scheduled','Départ programmé',c.scheduled)}<div id="t-start-wrap">${tt('t-start','Heure de départ',c.start)}</div><div id="t-end-wrap">${tt('t-end','Heure de fin souhaitée',c.end)}${check('t-adjust','Ajuster automatiquement les pauses',c.adjust)}</div><div class="t-duration">${tn('t-match','Durée du match',c.match,1,5940)}${select('t-mu','Unité',[['60','Minutes'],['1','Secondes']],c.mu)}</div><div class="t-duration">${tn('t-pause','Durée de la pause',c.pause,0,5940)}${select('t-pu','Unité',[['60','Minutes'],['1','Secondes']],c.pu)}</div><div id="t-plan" class="alarm-banner"></div>${check('t-showAnim','Animations entre les matchs',c.showAnim)}${check('t-sound','Signaux sonores',c.sound!==false)}${details('⚙ Réglages avancés',details('⚙ Enchaînement',select('t-chain','Mode',[['auto','Automatique'],['semi','Semi-automatique'],['manual','Manuel']],c.chain))+details('✨ Affichage des matchs',color('t-green','Match',c.green)+color('t-red','Dernière minute',c.red)+color('t-orange','Interruption (chiffres et contour)',c.orange)+color('t-blue','Entre-matchs',c.blue)+slider('t-brightness','Luminosité',c.brightness,5,100,5,' %')+slider('t-bb','Luminosité du contour',c.bb,0,100,5,' %')+select('t-effect','Effet lumineux des chiffres',teffects,c.effect)+select('t-lastEffect','Effet dernière minute',teffects,c.lastEffect)+slider('t-speed','Vitesse de l’effet',c.speed,1,10,1,'')+slider('t-intensity','Intensité de l’effet',c.intensity,0,100,5,' %'))+details('🎨 Affichage avant et entre les matchs',check('t-showCount','Compte à rebours',c.showCount)+check('t-showText','Texte défilant',c.showText)+`<label class="field-label">Texte du club</label><input class="field-input" id="t-text" maxlength="40" value="${esc(c.text)}"><p id="t-text-error" class="validation-error"></p>`+check('t-showTime','Heure actuelle',c.showTime)+check('t-split','Différencier les panneaux',c.split)+select('t-side','Panneau réservé au temps',[['1','Panneau 1'],['2','Panneau 2']],c.side)+slider('t-final','Compte à rebours final sur les deux',c.final,10,60,10,' s')+slider('t-countSlot','Durée du compte à rebours',c.countSlot,1,15,1,' s')+slider('t-animSlot','Durée des animations',c.animSlot,1,15,1,' s')+slider('t-scroll','Vitesse du texte',c.scroll,200,1000,50,' ms'))+details('🔊 Signaux sonores',[['start','Début du match'],['end','Fin du match'],['warn','10 secondes avant reprise'],['finish','Fin du tournoi']].map(([k,l])=>check('t-'+k+'Horn',l,c[k+'Horn'])+slider('t-'+k+'Length','Durée d’un coup',c[k+'Length'],.1,10,.1,' s')+slider('t-'+k+'Count','Nombre de coups',c[k+'Count'],1,5,1,'')).join('')+slider('t-gap','Intervalle entre coups',c.gap,.1,5,.1,' s')))}${btn('t-launch','LANCER LE TOURNOI','start-button')}<p class="simulation-note">Simulation locale : laisse le navigateur ouvert.</p></div>`;
function read(){for(let k of Object.keys(td)){let e=$('t-'+k);if(!e)continue;tc[k]=e.type==='checkbox'?e.checked:typeof td[k]==='number'?+e.value:e.value;if(e.type==='range')$(e.id+'-value').textContent=e.value+({'brightness':' %','bb':' %','intensity':' %','scroll':' ms','final':' s','countSlot':' s','animSlot':' s','gap':' s'}[k]|| (k.endsWith('Length')?' s':''));}tc.text=tc.text.toUpperCase();$('t-text').value=tc.text;let bad=[...new Set([...tc.text].filter(x=>!alphabet.includes(x)))];$('t-text-error').textContent=bad.length?'Caractères incompatibles : '+bad.join(', '):'';$('t-text').setAttribute('aria-invalid',String(!!bad.length));$('t-count-wrap').hidden=tc.mode!=='count';$('t-end-wrap').hidden=tc.mode!=='end';$('t-start-wrap').hidden=!tc.scheduled;let p=tPlan(tc),ok=Number.isFinite(p.m)&&p.m>0&&p.m<=5940&&p.p>=0&&p.p<=5940&&Number.isInteger(tc.count)&&tc.count>0&&p.n>0&&Number.isFinite(p.start)&&(tc.mode!=='end'||Number.isFinite(p.end))&&!bad.length;$('t-launch').disabled=!ok;$('t-plan').textContent=ok?(p.n===Infinity?'Tournoi illimité':`${p.n} matchs · Pause moyenne ${tf(p.a)} · Fin estimée ${th(p.finish)}`):'Vérifie les durées, horaires et caractères du texte.';if(ok)tSave();return ok;}
$('content').querySelectorAll('input,select').forEach(e=>e.oninput=read);read();ACSCController.bind($('t-launch'), current, 't-launch', ()=>{if(!read())return;prepareAudio();let p=tPlan(tc);tour={c:{...tc},n:p.n,index:1,m:p.m,p:p.p,target:p.end,phase:'wait',ms:Math.max(0,p.start-Date.now()),deadline:now()+Math.max(0,p.start-Date.now()),paused:false,hold:false,blank:false,warned:false,phaseStart:now()};if(!tc.scheduled)tEnter('match');tLive();});}
function tRemaining(){return tour.paused||tour.hold||tour.phase==='done'?tour.ms:Math.max(0,tour.deadline-now());}
// Recalculate only future matches; the current stage is never discarded.
function tForecast(t,m=t.m,p=t.p,adjust=t.c.adjust,stamp=Date.now(),remaining=tRemaining()/1000){
 let n=t.n, available=(t.target-stamp)/1000-remaining;
 if(t.c.mode==='end'){
  if(t.phase==='wait')n=Math.max(1,Math.floor((available+p)/(m+p)));
  else if(t.phase==='match')n=t.index+Math.max(0,Math.floor(available/(m+p)));
  else if(t.phase==='break')n=t.index+Math.max(1,Math.floor((available+p)/(m+p)));
 }
 let k=t.phase==='wait'?n:n-t.index, pauses=Math.max(0,t.phase==='match'?k:k-1);
 let minimum=remaining+k*m+pauses*p, finish=stamp+minimum*1000;
 if(t.c.mode==='end'&&adjust&&pauses>0)finish=Math.max(finish,t.target);
 return {n,k,finish,pauses,average:Number.isFinite(pauses)&&pauses>0?p+Math.max(0,(finish-stamp)/1000-minimum)/pauses:p};
}
function tReplan(){let t=tour;if(!t||t.c.mode!=='end'||t.phase==='done')return;t.n=tForecast(t).n;}
function tEditUnit(id,value,unit){return `<div class="t-duration">${tn(id,'Durée',Number((value/+unit).toFixed(6)),0,5940,'any')}${select(id+'u','Unité',[['60','Minutes'],['1','Secondes']],unit)}</div>`;}
function tDraft(){let t=tour,me=$('t-fm'),pe=$('t-fp');if(!me||!pe)return null;let m=Math.round(+me.value*+$('t-fmu').value),p=Math.round(+pe.value*+$('t-fpu').value);if(!me.value.trim()||!pe.value.trim()||!Number.isFinite(m)||!Number.isFinite(p)||m<1||m>5940||p<0||p>5940)return null;return {m,p,adjust:$('t-fadjust')?.checked??t.c.adjust};}
function tPreview(){let t=tour,e=$('t-preview');if(!e||!t)return;let d=tDraft(),done=t.phase==='done';$('t-apply').disabled=!d||done;if(!d||done){e.textContent=done?'Tournoi terminé.':'Durées invalides : match de 1 à 5940 s, pause de 0 à 5940 s.';return;}let stamp=Date.now(),r=tRemaining()/1000,old=tForecast(t,t.m,t.p,t.c.adjust,stamp,r),next=tForecast(t,d.m,d.p,d.adjust,stamp,r);let fmt=x=>Number.isFinite(x)?th(x):'Illimité';let count=x=>Number.isFinite(x)?x:'Illimité';e.innerHTML=`<strong>Prévisualisation avant validation</strong><p>Fin actuelle : ${fmt(old.finish)}</p><p>Nouvelle fin estimée : <strong>${fmt(next.finish)}</strong></p><p>Matchs au total : ${count(old.n)} → ${count(next.n)}</p><p>Matchs à venir (hors match en cours) : ${count(next.k)}</p><p>Pause future moyenne : ${tf(next.average)}</p>${t.c.mode==='end'&&next.finish>t.target+1000?'<p style="color:#ff9900">Heure de fin souhaitée dépassée.</p>':''}`;}
function tPauseDuration(){let t=tour,k=t.n-t.index;if(t.c.mode!=='end'||!t.c.adjust||k<=0)return t.p;return Math.max(t.p,((t.target-Date.now())/1000-k*t.m)/k);}
function tSignalStop(){tSignal++;stopHorn();}
function tSound(k){let c=tour.c;if(!c.sound||!c[k+'Horn'])return;tSignalStop();let token=tSignal,i=0;function hit(){if(token!==tSignal||!tour)return;playHorn(c[k+'Length']*1000);if(++i<c[k+'Count'])setTimeout(hit,(c[k+'Length']+c.gap)*1000);}hit();}
function tEnter(phase){let t=tour;t.phase=phase;t.phaseStart=now();t.paused=false;t.hold=false;t.warned=false;t.ms=(phase==='match'?t.m:phase==='break'?tPauseDuration():0)*1000;t.deadline=now()+t.ms;if(phase==='match')tSound('start');if(phase==='done')tSound('finish');tKey='';}
function tNext(){let t=tour;if(!t||t.phase==='done')return;tReplan();if(t.phase==='wait'){tEnter('match');return;}if(t.phase==='match'){if(t.index>=t.n){tEnter('done');return;}tEnter('break');tSound('end');}else{t.index++;tEnter('match');}}
function endTournament(){tSignalStop();tour=null;tKey='';}
function tLive(){let t=tour;$('content').innerHTML=`<div class="control-card"><p id="t-status" class="timer-status"></p><div id="t-time" class="clock-time"></div><p id="t-est" class="timer-status"></p><div class="clock-panels"><div class="clock-panel"><div id="tp1"></div><p id="tp-label">Panneau 1</p></div><div class="clock-panel" id="tp2-wrap"><div id="tp2"></div><p>Panneau 2</p></div></div>${btn('t-toggle','PAUSE','start-button')}<div class="control-grid">${[-60,-10,-1,1,10,60].map((v,i)=>btn('t-d'+i,(v>0?'+ ':'− ')+(Math.abs(v)===60?'1 min':Math.abs(v)+' s'))).join('')}${btn('t-horn','🔊 Klaxon')}</div>${btn('t-next','Étape suivante','full-button')}${details('Modifier le tournoi',btn('t-blank','Masquer','full-button')+'<p>Prochains matchs</p>'+tEditUnit('t-fm',t.m,t.c.mu)+'<p>Prochaines pauses</p>'+tEditUnit('t-fp',t.p,t.c.pu)+(t.c.mode==='end'?check('t-fadjust','Ajuster automatiquement les pauses',t.c.adjust):'')+'<div id="t-preview" class="alarm-banner" aria-live="off"></div>'+btn('t-apply','Appliquer','full-button')+btn('t-cancel-edit','Annuler','full-button')+'<p id="t-edit-error" class="validation-error"></p>')}${btn('t-stop','Arrêter le tournoi','full-button')}<p class="simulation-note">Mode simulation — Le téléphone affiche le temps exact.</p></div>`;
ACSCController.bind($('t-toggle'), current, 't-toggle', ()=>{if(t.phase==='done')return;if(t.hold){tNext();return;}if(t.paused){t.paused=false;t.deadline=now()+t.ms;tReplan();}else{t.ms=tRemaining();t.paused=true;tSignalStop();}tRender(true);});[-60,-10,-1,1,10,60].forEach((v,i)=>ACSCController.bind($('t-d'+i), current, 't-d'+i, ()=>{if(t.phase==='done'||t.hold)return;t.ms=Math.max(0,Math.min(5940000,tRemaining()+v*1000));t.deadline=now()+t.ms;tReplan();tRender(true);}));ACSCController.bind($('t-next'), current, 't-next', ()=>{if(confirm('Passer à l’étape suivante ?')){tSignalStop();tNext();tRender(true);}});ACSCController.bind($('t-horn'), current, 't-horn', ()=>{if(hornPlaying)tSignalStop();else{tSignalStop();playHorn(t.c.endLength*1000);}});ACSCController.bind($('t-blank'), current, 't-blank', ()=>{t.blank=!t.blank;tRender(true);});ACSCController.bind($('t-stop'), current, 't-stop', ()=>{if(t.phase==='done'||confirm('Arrêter définitivement le tournoi ?')){endTournament();buildTournament();}});for(let id of ['t-fm','t-fp']){let e=$(id),u=$(id+'u'),previous=u.value;e.oninput=tPreview;u.onchange=()=>{if(e.value.trim()&&Number.isFinite(+e.value))e.value=Number((+e.value*+previous/+u.value).toFixed(6));previous=u.value;tPreview();};}if($('t-fadjust'))$('t-fadjust').onchange=tPreview;
$('t-cancel-edit').onclick=()=>{tLive();};ACSCController.bind($('t-apply'), current, 't-apply', ()=>{let d=tDraft();if(!d||t.phase==='done')return;t.m=d.m;t.p=d.p;t.c.adjust=d.adjust;t.c.mu=$('t-fmu').value;t.c.pu=$('t-fpu').value;tc.mu=t.c.mu;tc.pu=t.c.pu;tc.match=t.m/+tc.mu;tc.pause=t.p/+tc.pu;tc.adjust=d.adjust;tSave();tReplan();tLive();});tRender(true);}
function tBrightness(effect,c){let x=(now()/(2200-180*c.speed))%1,v=1;if(effect==='double')v=1-Math.max(0,1-Math.abs(x-.1)/.09, .7*(1-Math.abs(x-.32)/.09));if(effect==='pulse')v=(1+Math.cos(x*2*Math.PI))/2;if(effect==='blink')v=x<.5?1:0;return Math.round(c.brightness*(1-c.intensity/100*(1-v)));}
// Bibliothèque RGB : ordre physique unités puis dizaines, C D E G B A F.
const rgbPoints=[];
const rgbSegments=[[12,10,48,10],[56,18,56,49],[56,65,56,96],[48,104,12,104],[6,96,6,65],[6,49,6,18],[12,57,48,57]];
for(const j of [1,0])for(const seg of [2,3,4,6,1,0,5]){const [a,b,d,e]=rgbSegments[seg];for(let k=0;k<5;k++)rgbPoints.push([20+.82*(5+j*74+a+(d-a)*k/4),30+.82*(6+b+(e-b)*k/4)]);}
for(let i=0;i<96;i++){let s=Math.floor(i/24),p=i%24*140/24;rgbPoints.push([[10+p,150,150-p,10][s],[10,10+p,150,150-p][s]]);}
const rgbMod=(x,n)=>((x%n)+n)%n;
const rgbTail=(x,n,w)=>Math.max(0,1-rgbMod(x,n)/w);
const rgbNoise=(i,f)=>rgbMod(Math.sin(i*127.1+f*311.7)*43758.5453,1);
function rgbPixel(k,i,x,y,t){let h=0,b=0,r=Math.hypot(x-80,y-80),a=Math.atan2(y-80,x-80),f=Math.floor(t*12),q=i<70?i:i-70;
 switch(k){
 case 0:h=i*7+t*90;b=rgbTail(i-t*45,166,22);break;
 case 1:h=0;b=rgbTail(t*55-i,166,18);break;
 case 2:h=rgbMod(i-t*50,166)<83?0:210;b=rgbTail(i-t*50,83,18);break;
 case 3:h=q*9+t*60;b=rgbTail(q-t*42,i<70?70:96,16);break;
 case 4:h=190;b=rgbTail(i-t*65,166/3,10);break;
 case 5:h=45;b=rgbTail(i-(1-Math.abs(rgbMod(t*.65,2)-1))*165,166,14);break;
 case 6:case 7:case 8:case 9:case 10:{let col=Math.floor(x/9),head=rgbMod(t*(35+col%5*11)+rgbNoise(col,0)*190,200);b=rgbTail(k===9?head+y:head-y,200,k===8?75:38);h=k===6||k===9?125:k===7?col*43+t*35:k===8?185:rgbNoise(col,Math.floor(t))*360;if(k===10)b*=.35+.65*rgbNoise(i,f);break;}
 case 11:h=x*3+y*2-t*100;b=.85;break;
 case 12:h=r*7-t*120;b=.25+.75*(1+Math.sin(r/8-t*5))/2;break;
 case 13:h=a*180/Math.PI+t*100;b=.8;break;
 case 14:h=y*5+t*90;b=.2+.8*(1+Math.sin(x/12+t*4))/2;break;
 case 15:h=i*4+t*140;b=.35+.65*(1+Math.sin(i/9-t*5))/2;break;
 case 16:h=t*80+x*2;b=rgbTail(x+y-t*90,300,42);break;
 case 17:h=210;b=rgbTail(y-t*100+x*.3,180,35);break;
 case 18:h=i*17+t*70;b=rgbTail(i-t*80,166,9);break;
 case 19:h=45;b=rgbTail(x-t*100,180,24)*(.5+.5*rgbNoise(i,f));break;
 case 20:h=i*29+Math.floor(t)*60;b=Math.max(0,1-Math.abs(r-rgbMod(t*75,115))/15);break;
 case 21:h=rgbNoise(i,f)*360;b=rgbNoise(i,f+1)>.83?1:.04;break;
 case 22:h=30+rgbNoise(i,f)*35;b=rgbNoise(i,f)*Math.max(0,1-rgbMod(t,1.5)/1.5);break;
 case 23:h=t*100+r*4;b=Math.max(0,1-Math.abs(r-(110-rgbMod(t*70,110)))/18);break;
 case 24:h=0;b=Math.max(0,1-Math.abs(x-(80+70*Math.sin(t*2)))/18);break;
 case 25:h=200;b=Math.max(0,1-Math.abs(y-(80+70*Math.sin(t*2)))/18);break;
 case 26:h=x*4+t*80;b=rgbTail(x+y-t*80,170,28);break;
 case 27:h=280;b=Math.max(0,1-Math.abs(Math.sin(a-t*3))*5);break;
 case 28:h=0;b=.25+.75*(1+Math.sin(i/8-t*5))/2;return [h,b,rgbMod(i-t*35,40)<20?100:0];
 case 29:h=0;b=rgbTail(i-t*45,55,28);return [h,b,rgbMod(i-t*45,110)<55?100:0];
 }return [h,b,100];}
function rgbDisplay(c,at,k){let t=at/1000;return `<svg viewBox="0 0 160 160" style="width:100%;max-width:300px;display:block;margin:auto" role="img" aria-label="Animation RGB"><rect x="2" y="2" width="156" height="156" rx="5" fill="#202022" stroke="#454545"/><rect x="17" y="17" width="126" height="126" fill="#030303"/>${rgbPoints.map(([x,y],i)=>{let [h,b,s]=rgbPixel(k,i,x,y,t),l=Math.max(0,Math.min(1,b))*(i<70?c.brightness:c.bb)*.55;return `<circle cx="${x}" cy="${y}" r="${i<70?3.3:1.8}" fill="${l<2?'#191919':`hsl(${rgbMod(h,360)},${s}%,${l}%)`}"/>`;}).join('')}</svg>`;}
let rgbBag=[],rgbLast=-1,rgbSlot=null,rgbChoice=0;
function rgbNext(){if(!rgbBag.length){rgbBag=Array.from({length:30},(_,i)=>i);for(let i=29;i>0;i--){let j=Math.floor(Math.random()*(i+1));[rgbBag[i],rgbBag[j]]=[rgbBag[j],rgbBag[i]];}if(rgbBag[29]===rgbLast)[rgbBag[29],rgbBag[0]]=[rgbBag[0],rgbBag[29]];}return rgbLast=rgbBag.pop();}
function tShow(c,at,number){let slot=`${tour.phaseStart}:${number}`;if(slot!==rgbSlot){rgbSlot=slot;rgbChoice=rgbNext();}return [{rgb:true,c:{brightness:c.brightness,bb:c.bb},at:Math.floor(at/50)*50,k:rgbChoice}];}
function tPanel(frame){return frame[0]?.rgb?rgbDisplay(frame[0].c,frame[0].at,frame[0].k):display(...frame);}
function tRender(force=false){if(current!=='tournament'||!tour||!$('tp1'))return;let t=tour,c=t.c,s=Math.ceil(tRemaining()/1000),col=t.paused||t.hold?c.orange:t.phase==='match'?(s<=60?c.red:c.green):c.blue,phase=Math.floor(now()/80),effect=t.phase==='match'?(s<=60?c.lastEffect:c.effect):'fixed',bright=t.paused||t.hold?c.brightness:tBrightness(effect,c),digits=pad(Math.min(99,s>60?Math.ceil(s/60):s)),base=[digits,col,bright,t.paused||t.hold,c.bb,c.orange,'fixed',0],other=base,shared=true;
if(t.phase==='done'){base=tShow(c,(now()-t.phaseStart)%3000,Math.floor((now()-t.phaseStart)/3000));other=base;}else if(['wait','break'].includes(t.phase)&&!t.paused&&!t.hold&&s>c.final){let slots=[];if(c.showCount&&!c.split)slots.push(['count',c.countSlot*1000]);if(c.showAnim)slots.push(['anim',c.animSlot*1000]);if(c.showText&&c.text)slots.push(['text',(c.text.length+1)*c.scroll]);if(c.showAnim)slots.push(['anim',c.animSlot*1000]);if(c.showTime)slots.push(['time',6*c.scroll]);if(c.showAnim)slots.push(['anim',c.animSlot*1000]);let total=slots.reduce((a,x)=>a+x[1],0),at=total?(now()-t.phaseStart)%total:0,kind='count',slotIndex=0;for(let [k,d] of slots){if(at<d){kind=k;break;}at-=d;slotIndex++;}let alt=base;if(kind==='text'||kind==='time'){let d=dateNow(),str=' '+(kind==='text'?c.text:pad(d.getHours())+'H'+pad(d.getMinutes()))+' ';let i=Math.floor(at/c.scroll)%(str.length-1);alt=[str.slice(i,i+2),kind==='text'?(Math.floor((now()-t.phaseStart)/1000)%2?'#ffffff':'#ff3030'):'#ffffff',c.brightness,false];}if(kind==='anim')alt=tShow(c,at,Math.floor((now()-t.phaseStart)/Math.max(1,total))*slots.length+slotIndex);if(c.split&&kind!=='count'){shared=false;if(c.side==='1')other=alt;else{other=base;base=alt;}}else{base=alt;other=alt;}}
if(v121Combined()&&t.phase!=='done'&&!t.blank){if(base[0]===digits||other[0]===digits){let [l,r]=v121Parts(s);base=[l,col,bright,t.paused||t.hold,c.bb,c.orange];other=[r,col,bright,t.paused||t.hold,c.bb,c.orange];shared=false;}}if(t.blank){base=['  ',col];other=base;shared=true;}shared=shared&&p12Same()&&!v121Combined();let key=JSON.stringify([base,other,shared]);if(force||key!==tKey){tKey=key;$('tp1').innerHTML=p12Panel(tPanel(v121Swap()?other:base),0);if(!shared)$('tp2').innerHTML=p12Panel(tPanel(v121Swap()?base:other),1);$('tp2-wrap').hidden=shared;$('tp-label').textContent=shared?p12.names.join(' / '):p12.names[0];$('tp2-wrap').querySelector('p').textContent=p12.names[1];$('tp1').parentElement.parentElement.classList.toggle('shared',shared);}$('t-time').textContent=tf(s);$('t-time').style.color=col;$('t-status').textContent=(t.phase==='done'?'TOURNOI TERMINÉ':t.phase==='wait'?'Avant le départ':t.phase==='break'?'Pause après le match '+t.index:'Match '+t.index)+(Number.isFinite(t.n)&&t.phase!=='done'?' / '+t.n:'')+(t.paused?' — INTERROMPU':t.hold?' — EN ATTENTE':'');$('t-toggle').textContent=t.hold?'▶ Étape suivante':t.paused?'▶ REPRENDRE':'Ⅱ METTRE EN PAUSE';$('t-toggle').classList.toggle('running',!t.paused&&!t.hold);$('t-toggle').disabled=t.phase==='done';$('t-next').disabled=t.phase==='done';$('t-blank').textContent=t.blank?'Afficher':'Masquer';$('t-stop').textContent=t.phase==='done'?'Retour à la configuration':'Arrêter le tournoi';let k=t.n-t.index, futureMatches=t.phase==='wait'?t.n:k, futurePauses=t.phase==='wait'?t.n-1:t.phase==='break'?k-1:k,minimum=s+futureMatches*t.m+Math.max(0,futurePauses)*t.p,est=Date.now()+minimum*1000;if(t.c.mode==='end'&&t.c.adjust&&futurePauses>0)est=Math.max(est,t.target);$('t-est').textContent=t.phase==='done'?'':Number.isFinite(est)?'Fin estimée : '+th(est)+(t.c.mode==='end'&&est>t.target+1000?' — retard prévisionnel':''):'Tournoi illimité';if($('t-preview')?.closest('details')?.open)tPreview();}
function tTick(){if(current!=='tournament'||!tour)return;let t=tour,s=tRemaining();if(t.paused)tReplan();if(!t.paused&&!t.hold&&t.phase!=='done'){if(t.phase==='break'&&s>0&&s<=10000&&!t.warned){t.warned=true;tSound('warn');}if(s<=0){let manual=t.c.chain==='manual'||t.c.chain==='semi'&&t.phase==='break';if(manual&&t.phase!=='wait'&&!(t.phase==='match'&&t.index>=t.n)){t.ms=0;t.hold=true;if(t.phase==='match')tSound('end');}else tNext();}}tRender();}
ACSCSimulation.schedule(tTick,50);

// V0.8 — Minuteur
const md={kind:'duration',target:'',violet:'#b34dff',blue:'#3388ff',duration:600,presets:[60,120,300,600,900,1800],green:'#22ee55',red:'#ff3030',orange:'#ff9900',brightness:100,bb:100,zero:5,hornDuration:2,animDuration:5,autoHorn:true,endBorder:true,effect:'fixed',lastEffect:'fixed',speed:5,intensity:70};
let mc={...md};try{Object.assign(mc,JSON.parse(localStorage.getItem('acsc-timer-v08')||'{}'));}catch(e){}
const maxTimer=359999;
const mtFavKey='acsc-timer-fav';
let mtFav=[];try{mtFav=JSON.parse(localStorage.getItem(mtFavKey)||'[]');if(!Array.isArray(mtFav))mtFav=[];}catch(e){}
let mtSelected=null;
function mtDate(){return mc.kind==='date';}
function mtTarget(){return new Date(mc.target).getTime();}
function mtBusy(){return ['running','paused','zero','show'].includes(mt.state);}
function mtCanReplace(){return !mtBusy()||confirm('Arrêter le minuteur actuel ?');}
function mtList(){const el=$('mt-list');if(!el)return;el.innerHTML=mtFav.map((f,i)=>`<div class="alarm-row"><div>${esc(f.name)}<small>${esc(f.config.kind==='date'?f.config.target.replace('T',' '):mtFormat(f.config.duration))}</small></div>${btn('mt-load-'+i,'Ouvrir')}${btn('mt-copy-'+i,'Dupliquer')}${btn('mt-del-'+i,'Supprimer')}</div>`).join('')||'<p>Aucun minuteur enregistré.</p>';mtFav.forEach((f,i)=>{$('mt-load-'+i).onclick=()=>{if(!mtCanReplace())return;mc={...md,...JSON.parse(JSON.stringify(f.config))};mtSelected=f.id;mtSave();mtReset();buildTimer();};$('mt-copy-'+i).onclick=()=>{mtStore(f.config,null,f.name+' copie');};$('mt-del-'+i).onclick=()=>{if(!mtCanReplace()||!confirm('Supprimer '+f.name+' ?'))return;mtReset();if(mtSelected===f.id)mtSelected=null;mtCommit(mtFav.filter(x=>x.id!==f.id));};});}
function mtCommit(list){try{const before=localStorage.getItem(mtFavKey)||'[]',after=JSON.stringify(list);localStorage.setItem(mtFavKey,after);mtFav=list;mtList();window.ACSCAutoSave?.(before,after,mtFavKey);}catch(e){alert('Enregistrement impossible : '+e.message);}}
function mtStore(config,id,name){if(!mtCanReplace())return;let n=prompt('Nom du minuteur',name||'');if(n===null||!n.trim())return;n=n.trim();if(mtFav.some(f=>f.id!==id&&f.name.toLowerCase()===n.toLowerCase())){alert('Nom déjà utilisé');return;}if(config.kind==='date'&&!Number.isFinite(new Date(config.target).getTime())){alert('Date cible invalide');return;}const f={id:id||window.ACSCFavoriteId?.()||Date.now().toString(36)+Math.random().toString(36),name:n,type:'timer',config:JSON.parse(JSON.stringify(config))};mtSelected=f.id;mc={...md,...f.config};mtReset();mtSave();mtCommit([...mtFav.filter(x=>x.id!==f.id),f]);buildTimer();}
window.ACSCTimerScreen=()=>({page:'timer',id:mtSelected});
window.ACSCRestoreTimer=screen=>{mtSelected=screen?.id||null;openPage('timer');};
const mt={state:'ready',ms:mc.duration*1000,deadline:0,blank:false,zeroUntil:0,slot:-1,choice:0,showStart:0,key:''};
function mtSave(){try{localStorage.setItem('acsc-timer-v08',JSON.stringify(mc));}catch(e){}}
function mtRemaining(){return mtDate()&&['ready','running'].includes(mt.state)?Math.max(0,mtTarget()-Date.now())||0:mt.state==='running'?Math.max(0,mt.deadline-now()):mt.ms;}
function mtFormat(s){s=Math.max(0,Math.ceil(s));return (s>=86400?Math.floor(s/86400)+'j ':'')+(s>=3600?pad(s>=86400?Math.floor(s/3600)%24:Math.floor(s/3600))+':':'')+pad(Math.floor(s/60)%60)+':'+pad(s%60);}
function mtReset(){stopHorn();mt.state='ready';mt.ms=mc.duration*1000;mt.blank=false;mt.key='';if(current==='timer')mtRender();}
function mtSet(s){if(!Number.isFinite(s)||s<1||s>maxTimer)return false;if(!mtCanReplace())return false;mc.kind='duration';mc.duration=Math.round(s);mtSave();mtReset();mtFields();return true;}
function mtFields(){if(!$('mt-h'))return;let s=mc.duration;$('mt-h').value=Math.floor(s/3600);$('mt-m').value=Math.floor(s/60)%60;$('mt-s').value=s%60;}
function mtFinish(){mt.ms=0;mt.state='zero';mt.blank=false;mt.zeroUntil=now()+mc.zero*1000;mt.slot=-1;if(mc.autoHorn&&(current==='timer'||current==='home'))playHorn(mc.hornDuration*1000);mtRender();}
function mtToggle(){prepareAudio();if(mtDate()){if(mt.state==='running'){mtReset();return;}if(!(mtTarget()>Date.now())){alert('Choisis une date future.');return;}stopHorn();mt.state='running';mt.blank=false;mtRender();return;}if(mt.state==='running'){mt.ms=mtRemaining();mt.state='paused';}else{stopHorn();if(!['ready','paused'].includes(mt.state))mt.ms=mc.duration*1000;if(mt.ms<=0)mt.ms=mc.duration*1000;mt.state='running';mt.deadline=now()+mt.ms;mt.blank=false;}mtRender();}
function buildTimer(){let c=mc;$('content').innerHTML=`<div class="control-card"><p id="mt-status" class="timer-status"></p><div id="mt-time" class="clock-time"></div><div id="mt-panel" class="control-display"></div><p class="simulation-note">Panneaux 1 et 2 synchronisés</p>${btn('mt-toggle','▶ DÉMARRER','start-button')}<div class="control-grid">${btn('mt-reset','RESET')}${btn('mt-stop','Arrêter')}${btn('mt-blank','Masquer')}${btn('horn','🔊 Klaxon')}${btn('mt-stop-show','Arrêter les animations')}</div><div id="mt-config" class="control-options"><label class="field-label">Type de minuteur</label><select class="field-input" id="mt-kind"><option value="duration">Durée classique</option><option value="date">Date et heure cible</option></select><div id="mt-date-config"><label class="field-label" for="mt-target">Date et heure cible</label><input class="field-input" type="datetime-local" id="mt-target" step="1" value="${esc(c.target)}"></div><div id="mt-duration-config"><p>Durées rapides</p><div class="control-grid" style="margin:12px 0">${c.presets.map((s,i)=>btn('mt-preset-'+i,mtFormat(s))).join('')}</div><p>Durée personnalisée</p><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"><div>${tn('mt-h','Heures',0,0,99)}</div><div>${tn('mt-m','Minutes',0,0,59)}</div><div>${tn('mt-s','Secondes',0,0,59)}</div></div>${btn('mt-apply','Appliquer la durée','full-button')}<p id="mt-error" class="validation-error" role="alert"></p></div>${btn('mt-new','Nouveau minuteur')}${btn('mt-save','Enregistrer / modifier')}${btn('mt-save-copy','Enregistrer une copie')}<h3>Mes minuteurs enregistrés</h3><div id="mt-list"></div></div>${details('⚙ Réglages avancés',color('mt-violet','Jours',c.violet)+color('mt-blue','Heures',c.blue)+color('mt-green','Minutes',c.green)+color('mt-red','Dernière minute',c.red)+color('mt-orange','Interruption',c.orange)+slider('mt-brightness','Luminosité des chiffres',c.brightness,5,100,5,' %')+slider('mt-bb','Luminosité du contour',c.bb,0,100,5,' %')+select('mt-effect','Effet lumineux des chiffres',teffects,c.effect)+select('mt-lastEffect','Effet dernière minute',teffects,c.lastEffect)+slider('mt-speed','Vitesse de l’effet',c.speed,1,10,1,'')+slider('mt-intensity','Intensité de l’effet',c.intensity,0,100,5,' %')+check('mt-autoHorn','Klaxon automatique',c.autoHorn)+slider('mt-hornDuration','Durée du klaxon',c.hornDuration,.1,10,.1,' s')+check('mt-endBorder','Contour rouge à zéro',c.endBorder)+slider('mt-zero','Maintien du 00',c.zero,1,60,1,' s')+slider('mt-animDuration','Durée de chaque animation',c.animDuration,2,30,1,' s')+details('Personnaliser les durées rapides',c.presets.map((s,i)=>tn('mt-fav-'+i,'Durée '+(i+1)+' (secondes)',s,1,maxTimer)).join('')+btn('mt-save-fav','Enregistrer les durées rapides','full-button')+'<p id="mt-fav-error" class="validation-error"></p>'))}<p class="simulation-note">Mode simulation — Aucun matériel connecté.</p></div>`;
mtFields();$('mt-kind').value=mc.kind;$('mt-kind').onchange=e=>{mc.kind=e.target.value;mtSave();mtReset();};$('mt-target').onchange=e=>{mc.target=e.target.value;mtSave();mtReset();};$('mt-new').onclick=()=>{if(!mtCanReplace())return;mtSelected=null;mc=JSON.parse(JSON.stringify(md));mtSave();mtReset();buildTimer();};$('mt-save').onclick=()=>mtStore(mc,mtSelected,mtFav.find(f=>f.id===mtSelected)?.name);$('mt-save-copy').onclick=()=>mtStore(mc,null,(mtFav.find(f=>f.id===mtSelected)?.name||'Minuteur')+' copie');mtList();ACSCController.bind($('mt-toggle'), current, 'mt-toggle', mtToggle);ACSCController.bind($('mt-reset'), current, 'mt-reset', mtReset);ACSCController.bind($('mt-stop'), current, 'mt-stop', mtReset);ACSCController.bind($('mt-blank'), current, 'mt-blank', ()=>{mt.blank=!mt.blank;mtRender();});ACSCController.bind($('horn'), current, 'horn', ()=>hornPlaying?stopHorn():playHorn(mc.hornDuration*1000));ACSCController.bind($('mt-stop-show'), current, 'mt-stop-show', ()=>{stopHorn();mt.state='done';mt.blank=true;mtRender();});c.presets.forEach((s,i)=>$('mt-preset-'+i).onclick=()=>mtSet(mc.presets[i]));$('mt-apply').onclick=()=>{let fields=['mt-h','mt-m','mt-s'].map(id=>$(id));if(fields.some(el=>!el.value||!el.checkValidity())||!mtSet(+fields[0].value*3600+ +fields[1].value*60+ +fields[2].value)){$('mt-error').textContent='Saisis une durée valide supérieure à zéro.';return;}$('mt-error').textContent='';};$('mt-save-fav').onclick=()=>{let fields=mc.presets.map((_,i)=>$('mt-fav-'+i));if(fields.some(el=>!el.value||!el.checkValidity())){$('mt-fav-error').textContent='Durées invalides.';return;}mc.presets=fields.map(el=>+el.value);mtSave();mc.presets.forEach((s,i)=>$('mt-preset-'+i).textContent=mtFormat(s));$('mt-fav-error').textContent='';};for(const k of ['violet','blue','green','red','orange','brightness','bb','effect','lastEffect','speed','intensity','autoHorn','hornDuration','endBorder','zero','animDuration']){$('mt-'+k).oninput=e=>{let el=e.target;mc[k]=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.value;let label=$('mt-'+k+'-value');if(label)label.textContent=el.value+(['brightness','bb','intensity'].includes(k)?' %':['hornDuration','zero','animDuration'].includes(k)?' s':'');mtSave();mtRender();};}mt.key='';mtRender();hornButton();}
function mtRender(){if(current!=='timer'||!$('mt-panel'))return;let c=mc,s=Math.ceil(mtRemaining()/1000),state=mt.state,paused=state==='paused',ended=['zero','show','done'].includes(state),col=paused?c.orange:ended||s<=60?c.red:s>=86400?c.violet:s>=3600?c.blue:c.green;let units=s>=86400?Math.floor(s/86400):s>=3600?Math.floor(s/3600):s>60?Math.ceil(s/60):s;let str=String(units);let digits=str.length>2?('  '+str+'  ').slice(Math.floor(now()/500)%(str.length+3),Math.floor(now()/500)%(str.length+3)+2):pad(units);let border=paused||state==='zero'&&c.endBorder,bright=state==='running'?tBrightness(s<=60?c.lastEffect:c.effect,c):c.brightness;let html;if(mt.blank)html=display('  ',col);else if(state==='show'){let at=now()-mt.showStart,slot=Math.floor(at/(c.animDuration*1000));if(slot!==mt.slot){mt.slot=slot;mt.choice=ACSCTransport.available?timerAnimation(timerSnapshot?.seed||0,slot):rgbNext();}html=rgbDisplay(c,Math.floor((at%(c.animDuration*1000))/50)*50,mt.choice);}else html=display(digits,col,bright,border,c.bb,col);if(v121Combined()&&!mt.blank&&state!=='show'&&s<86400)html=s>=3600?display(pad(Math.floor(s/3600)),col,bright,border,c.bb,col)+'<!--v121split-->'+display(pad(Math.floor(s/60)%60),col,bright,border,c.bb,col):v121Time(s,col,bright,border,c.bb,col);if(html!==mt.key){mt.key=html;$('mt-panel').innerHTML=p12Pair(html);}$('mt-time').textContent=mtFormat(s);$('mt-time').style.color=col;$('mt-status').textContent=({ready:'Prêt',running:'Minuteur en cours',paused:'INTERROMPU',zero:'MINUTEUR TERMINÉ',show:'MINUTEUR TERMINÉ — Spectacle RGB',done:'MINUTEUR TERMINÉ'})[state]+(s>=86400?' — jours':s>=3600?' — heures':s>60?' — minutes':' — secondes');$('mt-toggle').textContent=state==='running'?'Ⅱ PAUSE':paused?'▶ REPRENDRE':ended?'▶ NOUVEAU MINUTEUR':'▶ DÉMARRER';if(mtDate())$('mt-toggle').textContent=state==='running'?'■ ARRÊTER':'▶ DÉMARRER';$('mt-toggle').classList.toggle('running',state==='running');$('mt-date-config').hidden=!mtDate();$('mt-duration-config').hidden=mtDate();$('mt-reset').hidden=mtDate();$('mt-stop').hidden=mtDate()||!['running','paused'].includes(state);$('mt-config').hidden=['running','paused'].includes(state);$('mt-stop-show').hidden=!['zero','show'].includes(state);$('mt-blank').textContent=mt.blank?'Afficher':'Masquer';}
function mtTick(){if(ACSCTransport.available){if(current==='timer')mtRender();return;}if(mt.state==='running'&&mtRemaining()<=0)mtFinish();if(mt.state==='zero'&&now()>=mt.zeroUntil){mt.state='show';mt.showStart=now();mt.slot=-1;}mtRender();}
ACSCSimulation.schedule(mtTick,50);

// V0.9 — Chronomètre
const swDefaults={animations:true,delay:10,animDuration:5,recall:5,brightness:100,bb:100,hornStart:true,hornPause:false,hornResume:true,hornDuration:1};
const swc={...swDefaults};
try{Object.assign(swc,JSON.parse(localStorage.getItem('acsc-stopwatch-v09')||'{}'));}catch(e){}
for(const k of ['delay','animDuration','recall'])swc[k]=Math.max(1,Math.min(60,Number(swc[k])||swDefaults[k]));
for(const k of ['brightness','bb'])swc[k]=Math.max(k==='bb'?0:5,Math.min(100,Number.isFinite(+swc[k])?+swc[k]:100));
swc.hornDuration=Math.max(0.1,Math.min(5,Number(swc.hornDuration)||1));
const sw={state:'ready',ms:0,start:0,pauseAt:0,slot:-1,choice:0,key:''};
function swElapsed(){return sw.ms+(sw.state==='running'?Math.max(0,now()-sw.start):0);}
function swReset(){stopHorn();Object.assign(sw,{state:'ready',ms:0,start:0,pauseAt:0,slot:-1,key:''});swRender();}
function swToggle(){prepareAudio();const previous=sw.state;stopHorn();if(previous==='running'){sw.ms=swElapsed();sw.state='paused';sw.pauseAt=now();sw.slot=-1;}else{sw.start=now();sw.state='running';sw.slot=-1;}if(previous==='running'?swc.hornPause:previous==='paused'?swc.hornResume:swc.hornStart)playHorn(Math.round(swc.hornDuration*1000));swRender();}
function swFormat(ms){let s=Math.floor(ms/1000);return pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)+'.'+pad(Math.floor(ms/10)%100);}
function buildStopwatch(){let c=swc;$('content').innerHTML=`<div class="control-card"><p id="sw-status" class="timer-status"></p><div id="sw-time" class="clock-time"></div><div id="sw-panel" class="control-display"></div><p class="simulation-note">Panneaux 1 et 2 synchronisés</p>${btn('sw-toggle','▶ DÉMARRER','start-button')}<div class="control-grid">${btn('sw-reset','RESET')}${btn('horn','🔊 Klaxon')}</div>${details('⚙ Réglages avancés',check('sw-animations','Animations RGB pendant les pauses',c.animations)+`<div id="sw-options">${slider('sw-delay','Délai avant les animations',c.delay,1,60,1,' s')}${slider('sw-animDuration','Durée de chaque animation',c.animDuration,1,60,1,' s')}${slider('sw-recall','Durée du rappel du chrono',c.recall,1,60,1,' s')}</div>`+slider('sw-brightness','Luminosité',c.brightness,5,100,5,' %')+slider('sw-bb','Luminosité du contour',c.bb,0,100,5,' %')+check('sw-hornStart','Klaxon automatique au démarrage',c.hornStart)+check('sw-hornPause','Klaxon automatique à la pause',c.hornPause)+check('sw-hornResume','Klaxon automatique à la reprise',c.hornResume)+slider('sw-hornDuration','Durée du klaxon',c.hornDuration,0.1,5,0.1,' s'))}<p class="simulation-note">Mode simulation — Aucun matériel connecté.</p></div>`;
ACSCController.bind($('sw-toggle'), current, 'sw-toggle', swToggle);ACSCController.bind($('sw-reset'), current, 'sw-reset', swReset);ACSCController.bind($('horn'), current, 'horn', ()=>hornPlaying?stopHorn():playHorn(Math.round(swc.hornDuration*1000)));
for(const k of ['animations','delay','animDuration','recall','brightness','bb','hornStart','hornPause','hornResume','hornDuration'])$('sw-'+k).oninput=e=>{let el=e.target;swc[k]=el.type==='checkbox'?el.checked:+el.value;let label=$('sw-'+k+'-value');if(label)label.textContent=el.value+(['brightness','bb'].includes(k)?' %':' s');if(['animations','delay','animDuration','recall'].includes(k)){sw.pauseAt=now();sw.slot=-1;}try{localStorage.setItem('acsc-stopwatch-v09',JSON.stringify(swc));}catch(e){}swRender();};sw.key='';swRender();hornButton();}
function swRender(){if(current!=='stopwatch'||!$('sw-panel'))return;let c=swc,ms=swElapsed(),s=Math.floor(ms/1000),paused=sw.state==='paused',normal=s<60?'#ff3030':'#22ee55',col=paused?'#ff9900':normal;let digits=pad(s<60?s:s<6000?Math.floor(s/60):Math.floor(now()/2000)%2===0?Math.floor(s/3600)%100:Math.floor(s/60)%60);let html,status=sw.state==='ready'?'Prêt':paused?'EN PAUSE':'Chronomètre en cours';let at=now()-sw.pauseAt-c.delay*1000;
if(paused&&c.animations&&at>=0){let cycle=(c.animDuration+c.recall)*1000,slot=Math.floor(at/cycle),phase=at%cycle;if(phase<c.animDuration*1000){if(slot!==sw.slot){sw.slot=slot;sw.choice=rgbNext();}html=rgbDisplay(c,Math.floor(phase/50)*50,sw.choice);status+=' — Animation RGB';}else{html=display(digits,normal,c.brightness,true,c.bb,'#ff9900');status+=' — Rappel du chrono';}}else html=display(digits,col,c.brightness,paused,c.bb,'#ff9900');
if(v121Combined()&&!html.includes('aria-label="Animation RGB"'))html=v121Time(s,col,c.brightness,paused,c.bb,'#ff9900');if(html!==sw.key){sw.key=html;$('sw-panel').innerHTML=p12Pair(html);}$('sw-time').textContent=swFormat(ms);$('sw-time').style.color=col;$('sw-status').textContent=status+(s>=6000?' — Heures / minutes alternées':'');$('sw-toggle').textContent=sw.state==='running'?'Ⅱ PAUSE':paused?'▶ REPRENDRE':'▶ DÉMARRER';$('sw-toggle').classList.toggle('running',sw.state==='running');$('sw-options').hidden=!c.animations;}
ACSCSimulation.schedule(swRender,50);

// V0.10 — Entraînement
const trNames={fraction:'Fractionné',reaction:'Réactivité',stations:'Ateliers',custom:'Séance personnalisée'};
const trDefaults={work:30,rest:15,count:8,prep:10,unit:1,mode:'mixed',target:'independent',min:2,max:6,pulse:.2,visual:1,signalTypes:['p1','p2','both'],colors:['#22ee55','#ff3030','#308aff'],numbers:false,sound:true,startSound:true,changeSound:true,endSound:true,warnSound:false,warnSeconds:5,final:10,pauseAnim:true,endAnim:true,hornDuration:.5,animations:true,brightness:100,bb:100,animDuration:5,recall:5,zero:5,steps:[{name:'Échauffement',duration:10,unit:60},{name:'Tirs',duration:5,unit:60}]};
let trPrefs={},trFav=[],tr=null,trType='fraction',trDraft=null,trAudio=[],trAudioTimers=[];
try{trPrefs=JSON.parse(localStorage.getItem('acsc-training-prefs')||'{}');trFav=JSON.parse(localStorage.getItem('acsc-training-fav')||'[]');}catch(e){}
const trClone=x=>JSON.parse(JSON.stringify(x));
function trSave(){try{const before=localStorage.getItem('acsc-training-fav')||'[]',after=JSON.stringify(trFav);localStorage.setItem('acsc-training-prefs',JSON.stringify(trPrefs));localStorage.setItem('acsc-training-fav',after);if(before!==after&&window.ACSCAutoSave)window.ACSCAutoSave(before,after);}catch(e){alert('Enregistrement impossible : '+e.message);}}
function trSilence(){trAudioTimers.forEach(clearTimeout);trAudioTimers=[];trAudio.forEach(n=>{try{n.stop();}catch(e){}try{n.disconnect();}catch(e){}});trAudio=[];stopHorn();}
function trBeep(target,ms){prepareAudio();if(!audio)return;try{const g=audio.createGain(),p=audio.createStereoPanner?audio.createStereoPanner():null,o=audio.createOscillator();g.gain.value=.08;o.type='square';o.frequency.value=180;o.connect(g);if(p){p.pan.value=target==='p1'?-1:target==='p2'?1:0;g.connect(p);p.connect(audio.destination);}else g.connect(audio.destination);o.start();o.stop(audio.currentTime+ms/1000);trAudio.push(o);o.onended=()=>{o.disconnect();g.disconnect();p?.disconnect();trAudio=trAudio.filter(x=>x!==o);};}catch(e){}}
function trPattern(target,n=1,pulse=.2,alternate=false){trSilence();for(let i=0;i<n;i++){let t=alternate?(i%2?'p2':'p1'):target;let f=()=>trBeep(t,pulse*1000);if(i===0)f();else trAudioTimers.push(setTimeout(f,i*(pulse+.2)*1000));}return n*pulse+(n-1)*.2;}
function trLeave(){if(tr&&['running','paused','transition'].includes(tr.state)&&!confirm('Arrêter cet entraînement ?'))return false;trSilence();tr=null;return true;}
let trFavoriteIndex=null;
function trMenu(){trFavoriteIndex=null;tr=null;trSilence();$('content').innerHTML=`<div class="control-card"><div class="control-grid">${Object.entries(trNames).map(([k,v])=>btn('tr-menu-'+k,v)).join('')}</div>${details('Mes entraînements favoris',trFav.length?trFav.map((f,i)=>`<div class="alarm-row"><div>${esc(f.name)}<small>${trNames[f.type]}</small></div>${btn('tr-load-'+i,'Ouvrir')}${btn('tr-del-'+i,'Supprimer')}</div>`).join(''):'Aucun favori enregistré.')}</div>`;Object.keys(trNames).forEach(k=>$('tr-menu-'+k).onclick=()=>trConfig(k));trFav.forEach((f,i)=>{$('tr-load-'+i).onclick=()=>trConfig(f.type,f.config,i);$('tr-del-'+i).onclick=()=>{if(confirm('Supprimer ce favori ?')){trFav.splice(i,1);trFavoriteIndex=null;trSave();trMenu();}};});}
const trUnit=(id,v)=>select(id,'Unité',[['1','Secondes'],['60','Minutes']],String(v));
const trSignals=[['p1','Panneau 1'],['p2','Panneau 2'],['both','Deux panneaux'],['double','Deux impulsions'],['triple','Trois impulsions'],['alternate','Alternance P1 / P2']];
function trConfig(type,loaded,index=null){trFavoriteIndex=index;trType=type;trDraft=trClone({...trDefaults,...(type==='stations'?{work:5,rest:.5,count:4,unit:60}:{}),...(trPrefs[type]||{}),...(loaded||{})});trConfigRender();}
function trConfigRender(){let c=trDraft,r=trType==='reaction',custom=trType==='custom';$('content').innerHTML=`<div class="control-card">${btn('tr-back','← Types d’entraînement')}<h3 style="margin:16px 0">${trNames[trType]}</h3>${custom?`<div id="tr-steps"></div>${btn('tr-add','+ Exercice','full-button')}`:tn('tr-work',r?'Durée de l’exercice':'Durée de travail',c.work,.1,9999,.1)+trUnit('tr-unit',c.unit)+(r?'':tn('tr-rest','Récupération / changement (même unité)',c.rest,0,9999,.1)+tn('tr-count','Nombre de répétitions / rotations',c.count,1,999))}${tn('tr-prep','Préparation (secondes)',c.prep,0,300)}${r?select('tr-mode','Type de réactivité',[['visual','Visuelle'],['sound','Sonore'],['mixed','Mixte']],c.mode)+select('tr-target','Panneaux',[['independent','Indépendants'],['sync','Synchronisés'],['p1','Panneau 1'],['p2','Panneau 2']],c.target)+tn('tr-min','Délai minimum (s)',c.min,.1,120,.1)+tn('tr-max','Délai maximum (s)',c.max,.1,120,.1)+details('Signaux autorisés',trSignals.map(([k,v])=>check('tr-sig-'+k,v,c.signalTypes.includes(k))).join('')+check('tr-numbers','Chiffres aléatoires de 1 à 5',c.numbers)+['#22ee55','#ff3030','#308aff','#ffffff','#ff9900'].map((v,i)=>check('tr-color-'+i,['Vert','Rouge','Bleu','Blanc','Orange'][i],c.colors.includes(v))).join('')+tn('tr-pulse','Durée d’un bip (s)',c.pulse,.1,1,.1)+tn('tr-visual','Durée du signal visuel (s)',c.visual,.1,10,.1)) :''}<div id="tr-total" class="alarm-banner"></div>${details('⚙ Réglages avancés',check('tr-sound','Activer les klaxons de phase',c.sound)+check('tr-startSound','Klaxon au début',c.startSound)+check('tr-changeSound','Klaxon aux changements',c.changeSound)+check('tr-endSound','Klaxon à la fin',c.endSound)+check('tr-warnSound','Avertissement avant reprise',c.warnSound)+tn('tr-warnSeconds','Avertissement (s)',c.warnSeconds,1,300)+(trType==='stations'?tn('tr-final','Dernières secondes sans animation',c.final,0,9999):'')+slider('tr-hornDuration','Durée du klaxon',c.hornDuration,.1,2,.1,' s')+check('tr-animations','Animations pendant les récupérations',c.animations)+check('tr-pauseAnim','Animations pendant les interruptions',c.pauseAnim)+check('tr-endAnim','Animations en fin de séance',c.endAnim)+slider('tr-brightness','Luminosité',c.brightness,5,100,5,' %')+slider('tr-bb','Contour',c.bb,0,100,5,' %')+slider('tr-animDuration','Durée animation',c.animDuration,1,30,1,' s')+slider('tr-recall','Durée rappel du temps',c.recall,1,30,1,' s')+slider('tr-zero','Maintien du 00 final',c.zero,1,60,1,' s'))}<p id="tr-error" class="validation-error"></p>${btn('tr-start','▶ LANCER','start-button')}${btn('tr-favorite',trFavoriteIndex===null?'Enregistrer en favori':'Enregistrer les modifications','full-button')}${trFavoriteIndex!==null?btn('tr-copy-favorite','Enregistrer comme nouveau favori','full-button'):''}<p class="simulation-note">Simulation locale. Son P1 à gauche, P2 à droite si sortie stéréo.</p></div>`;
if(custom){trSteps();$('tr-add').onclick=()=>{trRead();c.steps.push({name:'Exercice',duration:1,unit:60});trSteps();trPreview();};}$('tr-back').onclick=trMenu;ACSCController.bind($('tr-start'), current, 'tr-start', ()=>{if(trRead(true))trStart();});const saveFavorite=(copy=false)=>{if(!trRead(true))return;const i=copy?null:trFavoriteIndex;let name=prompt('Nom du favori',i===null?trNames[trType]:trFav[i].name);if(!name||!name.trim())return;if(trFav.some((f,j)=>j!==i&&f.type===trType&&f.name.trim().toLocaleLowerCase('fr')===name.trim().toLocaleLowerCase('fr'))){$('tr-error').textContent='Ce nom de favori existe déjà dans ce type d’entraînement.';return;}const f={id:i===null?(window.ACSCFavoriteId?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)):(trFav[i].id||window.ACSCFavoriteId?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)),name:name.trim(),type:trType,config:trClone(c)};if(i===null){trFavoriteIndex=trFav.length;trFav.push(f);}else trFav[i]=f;trSave();trConfigRender();$('tr-error').textContent='Favori enregistré.';};$('tr-favorite').onclick=()=>saveFavorite();if($('tr-copy-favorite'))$('tr-copy-favorite').onclick=()=>saveFavorite(true);$('content').oninput=e=>{let l=$(e.target.id+'-value');if(l)l.textContent=e.target.value+(['tr-brightness','tr-bb'].includes(e.target.id)?' %':' s');trPreview();};trPreview();}
function trSteps(){let c=trDraft;$('tr-steps').innerHTML=c.steps.map((s,i)=>`<div class="control-options"><label class="field-label">Exercice ${i+1}</label><input class="field-input" id="tr-name-${i}" value="${esc(s.name)}">${tn('tr-step-'+i,'Durée',s.duration,.1,9999,.1)}${trUnit('tr-su-'+i,s.unit)}${select('tr-kind-'+i,'Type de phase',[['work','Travail'],['rest','Récupération'],['prep','Préparation']],s.kind||'work')}${check('tr-startstep-'+i,'Klaxon au début',s.startSound!==false)}${check('tr-endstep-'+i,'Klaxon à la fin',s.endSound===true)}${check('tr-animstep-'+i,'Autoriser les animations',s.animations===true)}<div class="control-grid">${btn('tr-up-'+i,'↑ Monter')}${btn('tr-down-'+i,'↓ Descendre')}${btn('tr-copy-'+i,'Dupliquer')}${btn('tr-remove-'+i,'Supprimer')}</div></div>`).join('');c.steps.forEach((s,i)=>{const edit=f=>{trRead();f();trSteps();trPreview();};$('tr-remove-'+i).onclick=()=>edit(()=>{if(c.steps.length>1)c.steps.splice(i,1);});$('tr-copy-'+i).onclick=()=>edit(()=>c.steps.splice(i+1,0,trClone(s)));$('tr-up-'+i).disabled=i===0;$('tr-down-'+i).disabled=i===c.steps.length-1;$('tr-up-'+i).onclick=()=>edit(()=>{if(i>0)[c.steps[i-1],c.steps[i]]=[c.steps[i],c.steps[i-1]];});$('tr-down-'+i).onclick=()=>edit(()=>{if(i<c.steps.length-1)[c.steps[i+1],c.steps[i]]=[c.steps[i],c.steps[i+1]];});});}
function trRead(validate=false){let c=trDraft;for(let k of ['work','rest','count','prep','unit','min','max','pulse','visual','hornDuration','brightness','bb','animDuration','recall','zero','mode','target','numbers','sound','animations','startSound','changeSound','endSound','warnSound','warnSeconds','final','pauseAnim','endAnim']){let e=$('tr-'+k);if(e)c[k]=e.type==='checkbox'?e.checked:['mode','target'].includes(k)?e.value:+e.value;}if(trType==='reaction'){$('tr-target').querySelector('option[value=sync]').disabled=c.mode==='mixed';$('tr-sig-both').disabled=c.mode==='mixed';$('tr-sig-alternate').disabled=c.mode==='mixed';if(c.mode==='mixed'){if(c.target==='sync'){c.target='independent';$('tr-target').value=c.target;}$('tr-sig-both').checked=false;$('tr-sig-alternate').checked=false;if(!trSignals.some(([k])=>$('tr-sig-'+k).checked)){$('tr-sig-p1').checked=true;$('tr-sig-p2').checked=true;}}c.signalTypes=trSignals.filter(([k])=>$('tr-sig-'+k).checked).map(([k])=>k);c.colors=['#22ee55','#ff3030','#308aff','#ffffff','#ff9900'].filter((_,i)=>$('tr-color-'+i).checked);}if(trType==='custom')c.steps.forEach((s,i)=>{s.name=$('tr-name-'+i).value;s.duration=+$('tr-step-'+i).value;s.unit=+$('tr-su-'+i).value;s.kind=$('tr-kind-'+i).value;s.startSound=$('tr-startstep-'+i).checked;s.endSound=$('tr-endstep-'+i).checked;s.animations=$('tr-animstep-'+i).checked;});let bad=[...$('content').querySelectorAll('input[type=number]')].some(e=>!e.value||!e.checkValidity())||(trType==='reaction'&&(c.min>c.max||!c.signalTypes.length||(c.mode!=='sound'&&!c.colors.length)));if(validate){$('tr-error').textContent=bad?'Vérifie les durées, les délais et les signaux autorisés.':'';if(!bad){trPrefs[trType]=trClone(c);trSave();}}return !bad;}
function trPlan(c,type){let a=[];if(c.prep>0)a.push({name:'Préparation',kind:'prep',ms:c.prep*1000});if(type==='custom')c.steps.forEach(s=>a.push({name:s.name||'Exercice',kind:s.kind||'work',startSound:s.startSound!==false,endSound:s.endSound===true,animations:s.animations===true,ms:s.duration*s.unit*1000}));else if(type==='reaction')a.push({name:'Réactivité',kind:'reaction',ms:c.work*c.unit*1000});else for(let i=0;i<c.count;i++){a.push({name:(type==='stations'?'Rotation ':'Série ')+(i+1)+' / '+c.count,kind:'work',ms:c.work*c.unit*1000});if(i<c.count-1&&c.rest>0)a.push({name:type==='stations'?'Changement d’atelier':'Récupération',kind:'rest',ms:c.rest*c.unit*1000});}return a;}
function trPreview(){if(!$('tr-total'))return;let ok=trRead();$('tr-total').textContent=ok?'Durée totale : '+mtFormat(Math.ceil(trPlan(trDraft,trType).reduce((a,p)=>a+p.ms,0)/1000)):'Configuration à vérifier';$('tr-start').disabled=!ok;}
function trStart(){prepareAudio();trSilence();tr={c:trClone(trDraft),type:trType,plan:trPlan(trDraft,trType),index:0,state:'running',deadline:0,remaining:0,phaseStart:0,signal:null,next:0,slot:-1,choice:0,keys:['','']};$('content').oninput=null;trLive();trEnter();}
function trLive(){$('content').innerHTML=`<div class="control-card"><p id="tr-status" class="timer-status"></p><div id="tr-time" class="clock-time"></div><div class="clock-panels"><div class="clock-panel"><div id="tr-p1"></div><p>Panneau 1</p></div><div class="clock-panel"><div id="tr-p2"></div><p>Panneau 2</p></div></div><p id="tr-progress" class="simulation-note"></p><p id="tr-signal" class="simulation-note"></p>${btn('tr-toggle','Ⅱ PAUSE','start-button')}<div class="control-grid">${[-10,10,-1,1].map((d,i)=>btn('tr-adj-'+i,(d>0?'+':'')+d+' s')).join('')}${btn('tr-skip','Phase suivante')}${btn('tr-stop','STOP')}${btn('tr-h1','🔊 Panneau 1')}${btn('tr-h2','🔊 Panneau 2')}</div>${btn('tr-again','Nouvel entraînement','full-button')}${btn('tr-menu-live','← Types d’entraînement','full-button')}</div>`;ACSCController.bind($('tr-toggle'), current, 'tr-toggle', trToggle);ACSCController.bind($('tr-stop'), current, 'tr-stop', ()=>{if(confirm('Arrêter l’entraînement ?'))trFinish();});ACSCController.bind($('tr-skip'), current, 'tr-skip', ()=>{if(['running','paused'].includes(tr.state)){tr.state='running';trAdvance();}});[-10,10,-1,1].forEach((d,i)=>ACSCController.bind($('tr-adj-'+i), current, 'tr-adj-'+i, ()=>{if(tr.state==='running')tr.deadline=Math.max(now(),tr.deadline+d*1000);else if(tr.state==='paused')tr.remaining=Math.max(0,tr.remaining+d*1000);}));ACSCController.bind($('tr-h1'), current, 'tr-h1', ()=>trPattern('p1',1,tr.c.hornDuration));ACSCController.bind($('tr-h2'), current, 'tr-h2', ()=>trPattern('p2',1,tr.c.hornDuration));$('tr-menu-live').onclick=()=>{if(trLeave())trMenu();};$('tr-again').onclick=()=>{if(trLeave())trConfig(trType);};}
function trDelay(){return (tr.c.min+Math.random()*(tr.c.max-tr.c.min))*1000;}
function trEnter(){trSilence();if(tr.index>=tr.plan.length){trFinish();return;}let p=tr.plan[tr.index];tr.phaseStart=now();tr.deadline=now()+p.ms;tr.signal=null;tr.next=now()+trDelay();tr.slot=-1;tr.warned=false;if(tr.c.sound&&((p.kind!=='prep'&&p.startSound!==false&&(tr.plan.slice(0,tr.index).every(x=>x.kind==='prep')?tr.c.startSound:tr.c.changeSound))||tr.plan[tr.index-1]?.endSound===true)){trPattern(tr.type==='reaction'&&tr.c.mode==='mixed'?'p1':'both',1,tr.c.hornDuration);tr.next=Math.max(tr.next,now()+tr.c.hornDuration*1000+trDelay());}trRender();}
function trFinish(){trSilence();tr.state='zero';tr.phaseStart=now();tr.signal=null;tr.slot=-1;if(tr.c.sound&&tr.c.endSound)trPattern('both',1,tr.c.hornDuration);trRender();}
function trToggle(){if(tr.state==='running'){tr.remaining=Math.max(0,tr.deadline-now());tr.state='paused';tr.phaseStart=now();tr.signal=null;trSilence();}else if(tr.state==='paused'){tr.state='running';tr.deadline=now()+tr.remaining;tr.phaseStart=now();tr.next=now()+trDelay();tr.signal=null;}else if(tr.state==='show'||tr.state==='zero'){trSilence();tr.state='done';}tr.slot=-1;trRender();}
function trPick(a){return a[Math.floor(Math.random()*a.length)];}
function trSignal(){
 let c=tr.c,kind=c.mode,k=trPick(c.signalTypes),target=['p1','p2','both'].includes(k)?k:trPick(['p1','p2','both']);
 if(c.target!=='independent')target=c.target==='sync'?'both':c.target;if(kind==='mixed'&&target==='both')target=trPick(['p1','p2']);
 let n=k==='double'?2:k==='triple'?3:k==='alternate'?2:1,alt=kind!=='mixed'&&k==='alternate'&&c.target==='independent';
 let start=now(), spacing=kind!=='sound'?Math.max(c.visual,c.pulse+.2):c.pulse+.2;
 let soundDuration=kind==='visual'?0:(n-1)*spacing+c.pulse;
 let visualDuration=kind==='sound'?0:(n-1)*spacing+c.visual;
 let duration=Math.max(soundDuration,visualDuration);
 tr.signal={kind,target,alt,n,spacing,start,visualUntil:start+visualDuration*1000,color:trPick(c.colors)||'#22ee55',text:c.numbers?pad(1+Math.floor(Math.random()*5)):'88',until:start+duration*1000,label:(alt?'Alternance P1 / P2':target==='both'?'P1 + P2':target.toUpperCase())+' · '+kind};
 tr.next=tr.signal.until+trDelay();
 trSilence();
 if(kind!=='visual')for(let i=0;i<n;i++){let t=alt?(i%2?'p2':'p1'):target;let f=()=>{if(tr?.state==='running'&&tr.signal?.start===start)trBeep(t,c.pulse*1000);};if(i===0)f();else trAudioTimers.push(setTimeout(f,i*spacing*1000));}
 trRender();
}
function trRender(){if(current!=='training'||!tr||!$('tr-p1'))return;let c=tr.c,p=tr.plan[tr.index],state=tr.state,s=state==='running'?Math.ceil(Math.max(0,tr.deadline-now())/1000):state==='paused'?Math.ceil(tr.remaining/1000):0,col=state==='paused'?'#ff9900':p?.kind==='prep'||p?.kind==='rest'?'#308aff':s<=60?'#ff3030':'#22ee55',digits=pad(s>60?Math.min(99,Math.ceil(s/60)):s),a=display(digits,col,c.brightness,state==='paused'||state==='zero',c.bb,col),b=a,at=now()-tr.phaseStart;let animate=state==='show'||((state==='paused'?c.pauseAnim:state==='running'&&(p?.animations===true||p?.kind==='rest'&&c.animations&&p?.animations!==false)&&!(tr.type==='stations'&&s<=c.final))&&at>=c.recall*1000);if(animate){let cycle=(c.animDuration+(state==='show'?0:c.recall))*1000,elapsed=state==='show'?at:at-c.recall*1000,slot=Math.floor(elapsed/cycle),phase=elapsed%cycle;if(phase<c.animDuration*1000){if(slot!==tr.slot){tr.slot=slot;tr.choice=rgbNext();}a=b=rgbDisplay(c,Math.floor(phase/50)*50,tr.choice);}}if(state==='running'&&p?.kind==='reaction'){a=b=display('  ');let sig=tr.signal;if(sig&&now()<sig.visualUntil&&sig.kind!=='sound'){let elapsed=(now()-sig.start)/1000,slot=Math.floor(elapsed/sig.spacing),target=sig.alt?(slot%2?'p2':'p1'):sig.target;if(slot<sig.n&&elapsed-slot*sig.spacing<c.visual){let h=display(sig.text,sig.color,c.brightness,true,c.bb,sig.color);if(target!=='p2')a=h;if(target!=='p1')b=h;}}}if(v121Combined()&&p?.kind!=='reaction'&&['running','paused','zero'].includes(state)&&!a.includes('aria-label="Animation RGB"')){let [l,r]=v121Parts(s);a=display(l,col,c.brightness,state==='paused'||state==='zero',c.bb,col);b=display(r,col,c.brightness,state==='paused'||state==='zero',c.bb,col);}if(state==='done')a=b=display('  ');(v121Swap()?[b,a]:[a,b]).map(p12Panel).forEach((h,i)=>{if(h!==tr.keys[i]){tr.keys[i]=h;$('tr-p'+(i+1)).innerHTML=h;}});$('tr-time').textContent=mtFormat(s);$('tr-status').textContent=['zero','show','done'].includes(state)?'ENTRAÎNEMENT TERMINÉ':(state==='paused'?'PAUSE — ':'')+(p?.name||'');$('tr-progress').textContent='Phase '+Math.min(tr.index+1,tr.plan.length)+' / '+tr.plan.length;$('tr-signal').textContent=tr.signal&&now()<tr.signal.until?tr.signal.label:'';$('tr-toggle').textContent=state==='running'?'Ⅱ PAUSE':state==='paused'?'▶ REPRENDRE':'Arrêter les animations';$('tr-toggle').disabled=state==='done';$('tr-toggle').classList.toggle('running',state==='running');for(let id of ['tr-stop','tr-skip','tr-adj-0','tr-adj-1','tr-adj-2','tr-adj-3'])$(id).disabled=!['running','paused'].includes(state);}
function trAdvance(){tr.index++;trEnter();}
function trTick(){if(current!=='training'||!tr)return;if(tr.state==='running'){if(now()>=tr.deadline){trAdvance();}else if(tr.c.sound&&tr.c.warnSound&&!tr.warned&&['prep','rest'].includes(tr.plan[tr.index]?.kind)&&tr.deadline-now()<=tr.c.warnSeconds*1000){tr.warned=true;trPattern('both',1,tr.c.hornDuration);}else if(tr.plan[tr.index]?.kind==='reaction'&&now()>=tr.next)trSignal();}else if(tr.state==='zero'&&now()-tr.phaseStart>=tr.c.zero*1000){tr.state=tr.c.endAnim?'show':'done';tr.phaseStart=now();tr.slot=-1;}trRender();}
ACSCSimulation.schedule(trTick,50);

// V0.11 — Spectacle
const showNames=['Chenillard RGB','Chenillard rouge inverse','Double chenillard','Chiffres et contour','Triple chenillard','Aller-retour doré','Matrix vert','Matrix multicolore','Matrix bleu','Matrix inversé','Matrix scintillant','Dégradé diagonal','Ondes concentriques','Arc-en-ciel tournant','Vagues latérales','Vague sur la chaîne','Comète diagonale','Comète bleue','Étoile filante','Comète dorée','Explosion RGB','Étincelles RGB','Étincelles dorées','Implosion','Scan horizontal','Scan vertical','Scan diagonal','Scan circulaire','Pulsation club','Chenillard club'];
const showDefaults={mode:'auto',effect:'0',order:'random',target:'sync',duration:8,speed:1,brightness:60,bb:60,message:'ACSC',color:'#ff3030',border:true,scroll:400,horn:1,chosen:Array.from({length:30},(_,i)=>i)};
let showPrefs={...showDefaults};try{showPrefs={...showDefaults,...JSON.parse(localStorage.getItem('acsc-show-v011')||'{}')};}catch(e){}
let showRun=false,showStart=0,showElapsed=0,showSlot=-1,showPair=[0,0],showBag=[],showLast=-1,showKeys=[];
function showSave(){try{localStorage.setItem('acsc-show-v011',JSON.stringify(showPrefs));}catch(e){}}
function showPick(){let c=showPrefs;if(c.order==='sequence'){showLast=c.chosen[(c.chosen.indexOf(showLast)+1)%c.chosen.length];return showLast;}if(!showBag.length){showBag=[...c.chosen];for(let i=showBag.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[showBag[i],showBag[j]]=[showBag[j],showBag[i]];}if(showBag.length>1&&showBag.at(-1)===showLast)[showBag[0],showBag[showBag.length-1]]=[showBag.at(-1),showBag[0]];}return showLast=showBag.pop();}
function showReset(){showStart=now();showElapsed=0;showSlot=-1;showBag=[];showLast=-1;showKeys=[];}
function showStop(){showRun=false;showReset();trSilence();showRender();}
function buildShow(){let c=showPrefs;showRun=false;showReset();$('content').innerHTML=`<div class="control-card"><p id="show-status" class="timer-status"></p><div class="clock-panels"><div class="clock-panel"><div id="show-p1"></div><p>Panneau 1</p></div><div class="clock-panel"><div id="show-p2"></div><p>Panneau 2</p></div></div>${select('show-mode','Type de spectacle',[['auto','Animations automatiques'],['single','Animation au choix'],['text','Texte défilant'],['fixed','Texte fixe']],c.mode)}<div id="show-auto">${select('show-order','Ordre',[['random','Aléatoire sans répétition'],['sequence','Dans l’ordre']],c.order)}${slider('show-duration','Durée par animation',c.duration,1,60,1,' s')}${details('Choisir les animations',btn('show-all','Tout sélectionner')+btn('show-none','Tout désélectionner')+showNames.map((n,i)=>check('show-choice-'+i,n,c.chosen.includes(i))).join(''))}</div><div id="show-single">${select('show-effect','Animation',showNames.map((n,i)=>[String(i),n]),c.effect)}</div><div id="show-text"><label class="field-label">Message</label><input id="show-message" class="field-input" maxlength="100" value="${esc(c.message)}"><p id="show-error" class="validation-error"></p>${color('show-color','Couleur du texte',c.color)}${check('show-border','Contour lumineux',c.border)}${slider('show-scroll','Vitesse de défilement',c.scroll,200,1000,50,' ms')}</div>${select('show-target','Panneaux',[['sync','Synchronisés'],['independent','Indépendants'],['p1','Panneau 1 uniquement'],['p2','Panneau 2 uniquement']],c.target)}${btn('show-start','▶ LANCER','start-button')}<div class="control-grid">${btn('show-stop','STOP / Éteindre')}${btn('show-next','Animation suivante')}${btn('show-h1','🔊 Panneau 1')}${btn('show-h2','🔊 Panneau 2')}${btn('show-hboth','🔊 Les deux')}${btn('show-silent','Couper le son')}</div>${details('⚙ Réglages avancés',slider('show-brightness','Luminosité des chiffres',c.brightness,0,100,5,' %')+slider('show-bb','Luminosité du contour',c.bb,0,100,5,' %')+slider('show-speed','Vitesse des animations',c.speed,.25,3,.25,' ×')+slider('show-horn','Durée du klaxon',c.horn,.1,5,.1,' s'))}<p class="simulation-note">Simulation locale — aucun klaxon automatique. Attention aux effets lumineux rapides.</p></div>`;
function read(){for(let k of ['mode','order','effect','target','message','color','border','scroll','duration','brightness','bb','speed','horn']){let e=$('show-'+k);c[k]=e.type==='checkbox'?e.checked:e.type==='range'?+e.value:e.value;if(e.type==='range')$('show-'+k+'-value').textContent=e.value+({scroll:' ms',duration:' s',brightness:' %',bb:' %',speed:' ×',horn:' s'}[k]);}c.message=c.message.toUpperCase();$('show-message').value=c.message;c.chosen=showNames.map((_,i)=>i).filter(i=>$('show-choice-'+i).checked);let bad=[...new Set([...c.message].filter(x=>!alphabet.includes(x)))];let valid=!(c.mode==='auto'&&!c.chosen.length)&&!(['text','fixed'].includes(c.mode)&&(bad.length||!c.message.trim()||(c.mode==='fixed'&&c.message.length>(v121Combined()?4:2))));$('show-error').textContent=bad.length?'Caractères incompatibles : '+bad.join(', '):c.mode==='fixed'&&c.message.length>(v121Combined()?4:2)?(v121Combined()?'Quatre':'Deux')+' caractères maximum en affichage fixe.':'';$('show-auto').hidden=c.mode!=='auto';$('show-single').hidden=c.mode!=='single';$('show-text').hidden=!['text','fixed'].includes(c.mode);$('show-scroll').disabled=c.mode==='fixed';$('show-next').disabled=c.mode!=='auto';$('show-start').disabled=!valid;if(!valid)showStop();else showSave();return valid;}
$('content').querySelectorAll('input,select').forEach(e=>e.oninput=()=>{read();showReset();showRender();});for(let [id,v] of [['show-all',true],['show-none',false]])$(id).onclick=()=>{showNames.forEach((_,i)=>$('show-choice-'+i).checked=v);read();showReset();showRender();};ACSCController.bind($('show-start'), current, 'show-start', ()=>{if(!read())return;if(showRun){showElapsed=now()-showStart;showRun=false;}else{showStart=now()-showElapsed;showRun=true;}showRender();});ACSCController.bind($('show-stop'), current, 'show-stop', showStop);ACSCController.bind($('show-next'), current, 'show-next', ()=>{if(c.mode==='auto'&&c.chosen.length){showStart=now();showElapsed=0;showSlot=-1;showRun=true;showRender();}});for(let [id,t] of [['show-h1','p1'],['show-h2','p2'],['show-hboth','both']])$(id).onclick=()=>trPattern(t,1,c.horn);ACSCController.bind($('show-silent'), current, 'show-silent', trSilence);read();showRender();}
function showRender(){if(current!=='show'||!$('show-p1'))return;let c=showPrefs,at=showRun?now()-showStart:showElapsed,blank=display('  '),a=blank,b=blank;if(showRun||showElapsed>0){if(c.mode==='auto'||c.mode==='single'){let slot=c.mode==='auto'?Math.floor(at/(c.duration*1000)):0;if(slot!==showSlot){showSlot=slot;showPair=c.mode==='single'?[+c.effect,+c.effect]:[showPick(),0];showPair[1]=c.target==='independent'&&c.mode==='auto'?showPick():showPair[0];}let phase=(c.mode==='auto'?at%(c.duration*1000):at)*c.speed;a=rgbDisplay(c,Math.floor(phase/50)*50,showPair[0]);b=c.target==='independent'?rgbDisplay(c,Math.floor(phase/50)*50+700,showPair[1]):a;}else{let msg=' '+c.message+'  ',i=Math.floor(at/c.scroll)%(msg.length-1);a=display(c.mode==='fixed'?c.message:msg.slice(i,i+2),c.color,c.brightness,c.border,c.bb,c.color);b=c.target==='independent'&&c.mode==='text'?display(msg.slice((i+1)%(msg.length-1),(i+1)%(msg.length-1)+2),c.color,c.brightness,c.border,c.bb,c.color):a;}if(v121Combined()){if(['text','fixed'].includes(c.mode)){let msg='   '+c.message+'    ',i=Math.floor(at/c.scroll)%(msg.length-3),frame=c.mode==='fixed'?c.message.padEnd(4,' '):msg.slice(i,i+4);a=display(frame.slice(0,2),c.color,c.brightness,c.border,c.bb,c.color);b=display(frame.slice(2,4),c.color,c.brightness,c.border,c.bb,c.color);}else{let phase=(c.mode==='auto'?at%(c.duration*1000):at)*c.speed;b=rgbDisplay(c,Math.floor(phase/50)*50+350,showPair[0]);}}if(!v121Combined()&&c.target==='p1')b=blank;if(!v121Combined()&&c.target==='p2')a=blank;}(v121Swap()?[b,a]:[a,b]).map(p12Panel).forEach((h,i)=>{if(h!==showKeys[i]){$('show-p'+(i+1)).innerHTML=h;showKeys[i]=h;}});$('show-start').textContent=showRun?'Ⅱ PAUSE':showElapsed?'▶ REPRENDRE':'▶ LANCER';$('show-status').textContent=showRun?(c.mode==='auto'||c.mode==='single'?showNames[showPair[0]]+(c.target==='independent'?' / '+showNames[showPair[1]]:''):'Spectacle en cours'):showElapsed?'PAUSE':'Panneaux éteints';}
ACSCSimulation.schedule(showRender,50);

// V0.12 — Paramètres locaux
const p12Defaults={appName:'ACSC CONTROL',clubName:'ACSC Basketball',message:'ACSC',primaryColor:'#e52535',logo:'logo.png',icon:'',ssid:'ACSC-24',password:'',names:['Panneau 1','Panneau 2'],brightness:[100,100],border:[100,100],enabled:[true,true],horn:[true,true],silent:false,swap:false,test:1};
function p12Load(k,d){try{return JSON.parse(localStorage.getItem(k))??d;}catch(e){return d;}}
let p12={...p12Defaults,...p12Load('acsc-settings-v012',{})};
const p12Keys=['acsc-shot-horn-v06','acsc-alarms-v06','acsc-tournament-v07','acsc-timer-v08','acsc-stopwatch-v09','acsc-training-prefs','acsc-training-fav','acsc-show-v011','acsc-timer-fav'];
const p12Brand=['appName','clubName','message','primaryColor','logo','icon'];
function p12Save(){try{localStorage.setItem('acsc-settings-v012',JSON.stringify(p12));return true;}catch(e){alert('Stockage local insuffisant.');return false;}}
function p12Apply(){Object.assign(config,{appName:p12.appName,clubName:p12.clubName,logo:p12.logo,primaryColor:p12.primaryColor});document.title=config.appName;$('app-name').textContent=config.appName;$('club-name').textContent=config.clubName;$('club-logo').src=config.logo;document.documentElement.style.setProperty('--primary',config.primaryColor);let l=document.querySelector('link[rel="icon"]');if(!l){l=document.createElement('link');l.rel='icon';document.head.append(l);}l.href=p12.icon||p12.logo;}
function p12Snapshot(){return {brand:Object.fromEntries(p12Brand.map(k=>[k,p12[k]])),prefs:Object.fromEntries(p12Keys.map(k=>[k,localStorage.getItem(k)]))};}
function p12Restore(s){if(!s||!s.brand||!s.prefs)throw Error('Profil invalide');for(let k of p12Brand)if(typeof s.brand[k]==='string')p12[k]=s.brand[k];for(let k of p12Keys){let v=s.prefs[k];if(v==null)localStorage.removeItem(k);else if(typeof v==='string'){JSON.parse(v);localStorage.setItem(k,v);}}p12Save();}
let p12Profiles=p12Load('acsc-profiles-v012',{}),p12Active=p12Load('acsc-active-v012','ACSC Basketball');
function p12StoreProfiles(){p12Profiles[p12Active]=p12Snapshot();localStorage.setItem('acsc-profiles-v012',JSON.stringify(p12Profiles));localStorage.setItem('acsc-active-v012',JSON.stringify(p12Active));}
function p12Field(k,label,type='text'){return `<label class="field-label" for="p12-${k}">${label}</label><input class="field-input" id="p12-${k}" type="${type}" value="${esc(p12[k])}">`;}
function p12Image(file,k){if(!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>1500000){alert('Image PNG, JPEG ou WebP, maximum 1,5 Mo.');return;}let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=()=>{let c=document.createElement('canvas'),scale=Math.min(1,256/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);p12[k]=c.toDataURL('image/png');p12Save();p12Apply();};img.src=r.result;};r.readAsDataURL(file);}
function buildSettings(){let c=p12;$('content').innerHTML=`<div class="control-card"><p class="simulation-note">Version ${APP_VERSION} — paramètres locaux</p>${details('Personnalisation',p12Field('appName','Nom de l’application')+p12Field('clubName','Nom du club')+p12Field('message','Texte défilant du club')+color('p12-primaryColor','Couleur principale',c.primaryColor)+'<p id="p12-error" class="validation-error"></p><label class="field-label">Logo</label><input id="p12-logo" type="file" accept="image/png,image/jpeg,image/webp"><label class="field-label">Icône</label><input id="p12-icon" type="file" accept="image/png,image/jpeg,image/webp">')}${details('Panneaux',[0,1].map(i=>`<label class="field-label">Nom du panneau ${i+1}</label><input class="field-input" id="p12-name${i}" value="${esc(c.names[i])}">${slider('p12-br'+i,'Luminosité maximale',c.brightness[i],0,100,5,' %')}${slider('p12-bb'+i,'Contour maximal',c.border[i],0,100,5,' %')}${check('p12-en'+i,'Activer le panneau',c.enabled[i])}`).join('')+check('p12-swap','Inverser les panneaux',c.swap)+'<p class="simulation-note">Les limites sont appliquées séparément aux aperçus individuels.</p>')}${details('Klaxons',check('p12-h0','Activer le klaxon 1',c.horn[0])+check('p12-h1','Activer le klaxon 2',c.horn[1])+check('p12-silent','Mode silencieux général',c.silent)+slider('p12-test','Durée du test',c.test,.1,5,.1,' s')+btn('p12-test1','Tester panneau 1')+btn('p12-test2','Tester panneau 2')+btn('p12-stop','Couper le son'))}${details('Wi-Fi (préparation V0.13)',p12Field('ssid','Nom du réseau')+p12Field('password','Mot de passe','password')+'<p class="simulation-note">Adresse prévue : http://192.168.4.1 — aucun changement réseau réel.</p>'+btn('p12-qr','Générer les QR codes')+'<div id="p12-qrbox"></div>')}${details('Profils et sauvegardes',`<p>Profil actif : ${esc(p12Active)}</p><select class="field-input" id="p12-profile">${[...new Set([p12Active,...Object.keys(p12Profiles)])].map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')}</select>${btn('p12-switch','Charger le profil')}${btn('p12-new','Dupliquer / créer un profil')}${btn('p12-export','Exporter la sauvegarde')}<label class="field-label">Importer une sauvegarde JSON</label><input id="p12-import" type="file" accept=".json,application/json">`)}${details('Maintenance',`<div class="clock-panels"><div id="p12-p1"></div><div id="p12-p2"></div></div>${color('p12-digitColor','Couleur des chiffres','#ff3030')}${color('p12-borderColor','Couleur du contour','#308aff')}${select('p12-target','Panneau',[['both','Les deux'],['p1','Panneau 1'],['p2','Panneau 2']],'both')}${select('p12-segment','Segment',[['all','Tous'],...Array.from('ABCDEFG',x=>[x,x])],'all')}${tn('p12-ledIndex','Index LED (0 à 165)',0,0,165)}${btn('p12-one','Tester une LED')}${['Rouge','Vert','Bleu','Segments','Contour','Éteindre','Tout'].map((n,i)=>btn('p12-led'+i,n)).join('')}${btn('p12-reset','Réinitialiser tous les réglages')}`)}<p id="p12-status" class="simulation-note"></p></div>`;
function read(){let msg=$('p12-message').value.toUpperCase();$('p12-message').value=msg;let bad=!compatible(msg);$('p12-error').textContent=bad?'Caractères incompatibles : '+[...new Set([...msg].filter(x=>!compatible(x)))].join(', '):'';$('p12-message').style.borderColor=bad?'#ff3030':'';$('p12-message').style.color=bad?'#ff3030':'';if(bad)return;for(let k of ['appName','clubName','primaryColor','ssid','password'])c[k]=$('p12-'+k).value;if(c.message!==msg){c.message=msg;tc.text=msg;showPrefs.message=msg;tSave();showSave();}for(let i=0;i<2;i++){c.names[i]=$('p12-name'+i).value;c.brightness[i]=+$('p12-br'+i).value;c.border[i]=+$('p12-bb'+i).value;c.enabled[i]=$('p12-en'+i).checked;c.horn[i]=$('p12-h'+i).checked;for(let k of ['br','bb'])$('p12-'+k+i+'-value').textContent=$('p12-'+k+i).value+' %';}c.silent=$('p12-silent').checked;c.swap=$('p12-swap').checked;c.test=+$('p12-test').value;$('p12-test-value').textContent=c.test+' s';if(c.silent)trSilence();p12Save();p12Apply();$('p12-status').textContent='Réglages enregistrés localement.';}
$('content').querySelectorAll('input:not([type=file])').forEach(e=>e.onchange=read);$('p12-message').oninput=read;$('p12-qr').onclick=p12QRRender;for(let k of ['ssid','password'])$('p12-'+k).addEventListener('input',()=>{$('p12-qrbox').replaceChildren();});for(let k of ['logo','icon'])$('p12-'+k).onchange=e=>p12Image(e.target.files[0],k);$('p12-test1').onclick=()=>trPattern('p1',1,c.test);$('p12-test2').onclick=()=>trPattern('p2',1,c.test);$('p12-stop').onclick=trSilence;
$('p12-new').onclick=()=>{let n=prompt('Nom du nouveau profil');if(!n||!n.trim()||Object.hasOwn(p12Profiles,n.trim()))return;p12StoreProfiles();p12Active=n.trim();p12StoreProfiles();buildSettings();};$('p12-switch').onclick=()=>{let n=$('p12-profile').value;if(n===p12Active)return;if(confirm('Charger ce profil et recharger l’application ?')){p12StoreProfiles();p12Restore(p12Profiles[n]);p12Active=n;p12StoreProfiles();location.reload();}};
$('p12-export').onclick=()=>{p12StoreProfiles();let safe={...p12,password:''};let url=URL.createObjectURL(new Blob([JSON.stringify({version:12,settings:safe,profiles:p12Profiles,active:p12Active,current:p12Snapshot()},null,2)],{type:'application/json'}));let a=document.createElement('a');a.href=url;a.download='ACSC-sauvegarde.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};$('p12-import').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(x.version!==12||!x.settings||!x.current||!x.profiles)throw Error();if(!confirm('Remplacer les réglages par cette sauvegarde ?'))return;Object.assign(p12,x.settings);p12Restore(x.current);p12Profiles=x.profiles;p12Active=x.active;p12StoreProfiles();location.reload();}catch(e){alert('Sauvegarde incompatible ou stockage insuffisant.');}};
let testMode=5;function testRender(){let dc=$('p12-digitColor').value,bc=$('p12-borderColor').value,target=$('p12-target').value,seg=$('p12-segment').value;for(let j=0;j<2;j++){let active=(target==='both'||target==='p'+(j+1))&&c.enabled[j],d=[ '#ff3030','#22ee55','#308aff',dc,dc,dc,dc][testMode]||dc;let h=p12RawDisplay(active&&testMode!==4&&testMode!==5&&testMode!==7?'88':'  ',d,c.brightness[j],active&&(testMode===4||testMode===6),c.border[j],bc);$('p12-p'+(j+1)).innerHTML=h;let svg=$('p12-p'+(j+1)).querySelector('svg');if(active&&testMode===3&&seg!=='all'){let n='ABCDEFG'.indexOf(seg);svg.querySelectorAll('g[transform^="translate("]').forEach(g=>{let ps=[...g.children].filter(x=>x.tagName==='polygon');ps.forEach((p,i)=>{if(i%2===1&&Math.floor(i/2)!==n)p.remove();});});}if(active&&testMode===7){let i=Math.max(0,Math.min(165,Math.floor(+$('p12-ledIndex').value))),pt=rgbPoints[i];if(pt){let dot=document.createElementNS('http://www.w3.org/2000/svg','circle');dot.setAttribute('cx',pt[0]);dot.setAttribute('cy',pt[1]);dot.setAttribute('r',i<70?3.3:1.8);dot.setAttribute('fill',i<70?dc:bc);dot.setAttribute('opacity',(i<70?c.brightness[j]:c.border[j])/100);svg.append(dot);}}}}for(let i=0;i<7;i++)$('p12-led'+i).onclick=()=>{testMode=i;testRender();};$('p12-one').onclick=()=>{testMode=7;testRender();};for(let k of ['digitColor','borderColor','target','segment','ledIndex'])$('p12-'+k).addEventListener('input',testRender);testRender();$('p12-reset').onclick=()=>{if(confirm('Effacer tous les profils et préférences ACSC ?')){for(let k of [...p12Keys,'acsc-settings-v012','acsc-profiles-v012','acsc-active-v012'])localStorage.removeItem(k);location.reload();}};}
const p12RawDisplay=display,p12RawRGB=rgbDisplay,p12RawHorn=playHorn,p12RawBeep=trBeep;
function p12Cap(k){return Math.min(...p12[k]);}
display=function(text,colors,brightness=100,border=false,bb=100,...rest){return p12RawDisplay(text,colors,brightness,border,bb,...rest);};
rgbDisplay=function(c,...args){return p12RawRGB({...c,brightness:c.brightness,bb:c.bb},...args);};
trBeep=function(target,ms){if(p12.silent)return;if(p12.swap)target=target==='p1'?'p2':target==='p2'?'p1':target;let a=p12.horn.map((v,i)=>v&&p12.enabled[i]);if(target==='both'){if(!a[0]&&!a[1])return;target=a[0]&&a[1]?'both':a[0]?'p1':'p2';}if(target==='p1'&&!a[0]||target==='p2'&&!a[1])return;p12RawBeep(target,ms);};
playHorn=function(ms=1000){if(p12.silent)return;let a=p12.horn.map((v,i)=>v&&p12.enabled[i]);if(a[0]&&a[1])p12RawHorn(ms);else if(a.some(Boolean))trPattern(a[0]?'p1':'p2',1,ms/1000);};

function p12Same(){return p12.enabled[0]===p12.enabled[1]&&p12.brightness[0]===p12.brightness[1]&&p12.border[0]===p12.border[1];}
function p12Panel(html,i){if(!p12.enabled[i])return p12RawDisplay('  ');let t=document.createElement('template');t.innerHTML=html;let svg=t.content.querySelector('svg');if(!svg)return html;svg.querySelectorAll('polygon[opacity],rect[opacity]').forEach(e=>{let cap=p12[e.tagName==='polygon'?'brightness':'border'][i]/100;e.setAttribute('opacity',Math.min(+e.getAttribute('opacity'),cap));});let circles=svg.querySelectorAll('circle');circles.forEach((e,j)=>{let f=e.getAttribute('fill'),m=f?.match(/hsl\(([^,]+),([^,]+),([\d.]+)%\)/);if(m)e.setAttribute('fill',`hsl(${m[1]},${m[2]},${Math.min(+m[3],p12[j<70?'brightness':'border'][i]*.55)}%)`);});return svg.outerHTML;}
function p12Pair(h){return p12Same()?p12Panel(h,0):`<div class="clock-panels">${[0,1].map(i=>`<div>${p12Panel(h,i)}<p>${esc(p12.names[i])}</p></div>`).join('')}</div>`;}
function p12QRCanvas(value){let q=new offlineQR(-1,1);q.addData(Array.from(new TextEncoder().encode(value),x=>String.fromCharCode(x)).join(''));q.make();let n=q.getModuleCount(),c=document.createElement('canvas'),scale=8;c.width=c.height=(n+8)*scale;let g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.fillStyle='black';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))g.fillRect((x+4)*scale,(y+4)*scale,scale,scale);c.style.cssText='width:100%;max-width:280px;display:block;margin:12px auto';return c;}
function p12QRRender(){let box=$('p12-qrbox'),ssid=$('p12-ssid').value,pw=$('p12-password').value;box.replaceChildren();let escapeWifi=x=>x.replace(/[\\;,:"]/g,'\\$&');if(!ssid||new TextEncoder().encode(ssid).length>32||pw&&(pw.length<8||pw.length>63)){box.textContent='SSID ou mot de passe Wi-Fi invalide (8 à 63 caractères, ou vide pour réseau ouvert).';return;}let entries=[['Connexion Wi-Fi',`WIFI:T:${pw?'WPA':'nopass'};S:${escapeWifi(ssid)};P:${escapeWifi(pw)};;`],['Application','http://192.168.4.1']];let canvases=[];for(let [name,value] of entries){let d=document.createElement('div'),h=document.createElement('h3');h.textContent=name;d.append(h);let c=p12QRCanvas(value);canvases.push(c);d.append(c);let b=document.createElement('button');b.className='control-button';b.textContent='Télécharger PNG';b.onclick=()=>{let a=document.createElement('a');a.href=c.toDataURL();a.download=name+'.png';a.click();};d.append(b);box.append(d);}let b=document.createElement('button');b.className='control-button';b.textContent='Imprimer la fiche';b.onclick=()=>{let w=window.open('','_blank');if(!w)return alert('Autoriser les fenêtres contextuelles.');w.document.write('<html><title>QR codes</title><body style="text-align:center;font-family:sans-serif"><h1>'+esc(p12.clubName)+'</h1>'+canvases.map((c,i)=>'<h2>'+entries[i][0]+'</h2><img style="width:220px" src="'+c.toDataURL()+'">').join('')+'</body></html>');w.document.close();w.onload=()=>w.print();};box.append(b);let hide=document.createElement('button');hide.className='control-button';hide.textContent='Masquer les QR codes';hide.onclick=()=>box.replaceChildren();box.append(hide);}
const offlineQR=(()=>{const modules={"./QR8bitByte":function(module,exports,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},"./QRBitBuffer":function(module,exports,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},"./QRErrorCorrectLevel":function(module,exports,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},"./QRMaskPattern":function(module,exports,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},"./QRMath":function(module,exports,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},"./QRMode":function(module,exports,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},"./QRPolynomial":function(module,exports,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},"./QRRSBlock":function(module,exports,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},"./QRUtil":function(module,exports,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},"./index":function(module,exports,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

}},cache={};function require(k){if(!cache[k]){const m=cache[k]={exports:{}};modules[k](m,m.exports,require);}return cache[k].exports;}return require("./index");})();

var v121Prefs={};try{v121Prefs=JSON.parse(localStorage.getItem('acsc-layout-v121')||'{}')||{};}catch(e){}
function v121Layout(){return v121Prefs?.[current]?.layout||'separate';}
function v121Combined(){return v121Layout()==='combined';}
function v121Swap(){return !!p12.swap!==!!(v121Combined()&&v121Prefs?.[current]?.reverse);}
function v121Parts(s){s=Math.max(0,Math.floor(s));return s>=6000?[pad(Math.min(99,Math.floor(s/3600))),pad(Math.floor(s/60)%60)]:[pad(Math.floor(s/60)),pad(s%60)];}
function getV121ClockColor(k){return clock.colorMode==='custom'?(clock[k+'Color']||clock.color):clock.color;}
function v121Time(s,col,bright,border,bb,bc){let [l,r]=v121Parts(s);return display(l,col,bright,border,bb,bc)+ '<!--v121split-->'+display(r,col,bright,border,bb,bc);}
const v121PanelBase=p12Panel;p12Panel=function(h,i){if(v121Layout()==='p1'&&i===1||v121Layout()==='p2'&&i===0)return p12RawDisplay('  ');if(h.includes('<!--v121split-->'))h=h.split('<!--v121split-->')[v121Swap()?1-i:i];return v121PanelBase(h,i);};
const v121SameBase=p12Same;p12Same=function(){return v121Layout()==='separate'&&v121SameBase();};
const v121PairBase=p12Pair;p12Pair=function(h){if(!v121Combined())return v121PairBase(h);return `<div class="clock-panels v121-pair">${[0,1].map(i=>`<div>${p12Panel(h,i)}<p>${esc(p12.names[i])}</p></div>`).join('')}</div>`;};
function v121Refresh(){if(current==='shotclock')renderShot(true);if(current==='clock')renderClock(true);if(current==='tournament')tRender(true);if(current==='timer'){mt.key='';mtRender();}if(current==='stopwatch'){sw.key='';swRender();}if(current==='training'&&tr){tr.keys=[];trRender();}if(current==='show'){showKeys=[];showRender();}}
function v121Controls(){if(!['shotclock','clock','tournament','timer','stopwatch','training','show'].includes(current))return;let d=document.createElement('details');d.className='v121-layout';d.innerHTML=`<summary>Configuration des panneaux</summary><label class="field-label" for="v121-layout">Disposition</label><select class="field-input" id="v121-layout"><option value="separate">Panneaux séparés</option><option value="combined">Côte à côte — 4 chiffres</option><option value="p1">Panneau 1 uniquement</option><option value="p2">Panneau 2 uniquement</option></select><label class="option-line"><input type="checkbox" id="v121-reverse"> Inverser gauche / droite</label><p class="simulation-note">Au-delà de 99 min : heures / minutes (jusqu’à 99 h).</p>`;page.appendChild(d);$('v121-layout').value=v121Layout();$('v121-reverse').checked=!!v121Prefs[current]?.reverse;let update=()=>{v121Prefs[current]={layout:$('v121-layout').value,reverse:$('v121-reverse').checked};try{localStorage.setItem('acsc-layout-v121',JSON.stringify(v121Prefs));}catch(e){}$('v121-reverse').disabled=!v121Combined();v121Refresh();if(current==='show'&&$('show-message'))$('show-message').dispatchEvent(new Event('input'));};$('v121-layout').onchange=update;$('v121-reverse').onchange=update;$('v121-reverse').disabled=!v121Combined();}
style.textContent+=`body .header{display:flex;align-items:center;gap:8px;padding:7px 12px;min-height:50px;text-align:left;border-bottom-width:2px}body #club-logo{width:34px;height:34px;margin:0;flex:none}body #app-name{font-size:clamp(14px,4vw,20px);letter-spacing:.3px;flex:1;overflow-wrap:anywhere}body .header p{display:none}body #connection-status{margin:0;padding:5px 7px;font-size:10px;gap:4px;white-space:nowrap}body main,body .simulator{padding:12px}body main>h2{display:inline-block;margin:0 0 10px 8px;font-size:18px}body .back-button{margin:0 0 10px;padding:8px;font-size:12px}body .control-card{padding:12px}body .control-display{padding:5px;margin-bottom:8px}body .control-display svg{height:clamp(100px,36vw,180px)}body .start-button{min-height:52px;font-size:20px;margin-bottom:8px}body .reset-button{min-height:64px}body .reset-number{font-size:26px}body .timer-status{margin:6px 0}.v121-layout{margin:12px auto 8px;max-width:650px;border:1px solid var(--border);border-radius:8px;padding:8px;font-size:13px}.v121-layout summary{cursor:pointer}.v121-pair{gap:4px}body .clock-panel svg{max-height:180px}body .clock-panel p{margin:3px 0}@media(max-width:480px){body .menu-button{min-height:105px;padding:8px}body .menu-icon{margin-bottom:5px}body .header #connection-status{font-size:0}body .header #connection-status::before{width:10px;height:10px}}`;
const p12OpenPage=openPage;openPage=function(p){p12OpenPage(p);v121Controls();v121Refresh();for(let prefix of ['tr-p','show-p'])for(let i=0;i<2;i++){let e=$(prefix+(i+1));if(e)e.parentElement.querySelector('p').textContent=p12.names[i];}};p12Apply();renderShot(true);

window.ACSCTrainingScreen=()=>current==='training'?{type:$('tr-favorite')?trType:null,index:trFavoriteIndex}:null;
window.ACSCRestoreTraining=screen=>{if(!screen)return;openPage('training');if(Object.hasOwn(trNames,screen.type)){const i=Number.isInteger(screen.index)&&trFav[screen.index]?.type===screen.type?screen.index:null;trConfig(screen.type,i===null?undefined:trFav[i].config,i);}};


ACSCController.registerSimulation({START:()=>{if(!shot.running)toggleShot();},PAUSE:()=>{if(shot.running)stopShot();},RESET:resetShot,ADJUST:adjustShot});

// V0.17.1 : lectures passives, commandes prioritaires et son local.
let remoteBoot=null, remoteRevision=-1, remoteAlarmEvent=null, remoteUncertain=null, remoteNext=0, remoteNotice='';
let remoteBusy=false, remoteReady=false, remoteError='', remotePending=null, remoteTask=null;
let remoteFailures=0, remoteEpoch=0, remoteTimerOwns=false;
function remoteUI(){
 if(current!=='shotclock'||!ACSCTransport.available)return;
 const note=page.querySelector('.simulation-note');
 const message=remoteError||remoteNotice||(remoteReady?'Décompte autonome — restitution simulée':'Synchronisation avec les panneaux…');
 if(note.textContent!==message)note.textContent=message;
 for(const id of ['start','r24','r14','minus','plus','blank','horn','auto-start','shot-horn-duration','auto-horn']){
  const e=$(id),disabled=remoteBusy||!remoteReady||(remoteTimerOwns&&['start','r24','r14','minus','plus','blank','horn'].includes(id));if(e.disabled!==disabled)e.disabled=disabled;
 }
 $('test').disabled=true;
 if(!remoteReady){$('shot-display').textContent='--';$('shot-status').textContent='État des panneaux indisponible';}
}
async function remoteCommand(cmd,value=''){
 const passive=cmd==='GET_STATE';
 if(!passive&&!remoteReady)return;
 if(remoteTask){
  if(!passive&&remoteReady&&!remoteBusy){remotePending=[cmd,value];remoteBusy=true;remoteUI();}
  return;
 }
 if(!passive){remoteBusy=true;remoteUI();}
 remoteTask=(async()=>{
 try{
  const id=ACSCNewId(), expectedBoot=remoteBoot, epoch=remoteEpoch;
  let a;
  try{a=await ACSCTransport.execute(cmd,value,expectedBoot,id);}catch(e){if(!passive&&!e.refused)remoteUncertain={id,boot:expectedBoot};if(e.refused)remoteNotice='Commande refusée : '+e.message;throw e;}
  if(passive&&remoteUncertain){const u=remoteUncertain;if(a.boot===u.boot){a=await ACSCTransport.execute('GET_RECEIPT',u.id);remoteNotice=a.boot===u.boot&&a.receiptFound?'Dernière commande confirmée':'Dernière commande non confirmée — vérifier avant de recommencer';}else remoteNotice='Panneaux redémarrés — ancienne commande non confirmable';remoteUncertain=null;}
  if(epoch!==remoteEpoch) return;
  const v=a.state;
  if(!v||!Number.isFinite(v.ms)||v.ms<0||v.ms>99000||typeof v.running!=='boolean'||typeof v.blank!=='boolean'||typeof v.alarm!=='boolean')throw Error('État invalide');
  if(a.boot===remoteBoot && a.revision<remoteRevision)throw Error("État ancien");
  const newAlarm=remoteReady&&a.boot===remoteBoot&&remoteAlarmEvent!==null&&a.alarmEvent>remoteAlarmEvent&&v.alarm&&!document.hidden;
  remoteAlarmEvent=a.alarmEvent;
  remoteBoot=a.boot;remoteRevision=a.revision;
  shot.ms=v.ms;shot.running=v.running;shot.deadline=now()+v.ms;shot.blank=v.blank;shot.alarm=v.alarm;
  const wasReady=remoteReady;if(remoteBoot!==expectedBoot)remotePending=null;remoteFailures=0;remoteReady=true;remoteError='';remoteNext=0;if(!passive)remoteNotice='';const wasTimer=remoteTimerOwns;remoteTimerOwns=!!(a.timer&&['running','paused','zero','show'].includes(a.timer.phase));if(remoteTimerOwns)remoteNotice='Un minuteur est actif. Arrête-le avant de lancer les 24 secondes.';else if(wasTimer)remoteNotice='';
  if(current==='shotclock'){
   renderShot(!wasReady);
   if(newAlarm&&shot.autoHorn&&!document.hidden)playHorn(shot.hornDuration*1000);if(cmd==='HORN')playHorn(shot.hornDuration*1000);
  }
 }catch(e){remoteReady=false;remoteFailures++;remoteNext=Date.now()+(remoteFailures===1?150:1000);remoteError=remoteFailures===1?'Connexion instable — vérification en cours':'Connexion indisponible — reconnexion en cours';remotePending=null;}
 })();
 try{await remoteTask;}finally{
  remoteTask=null;remoteBusy=false;
  const pending=remotePending;remotePending=null;
  if(pending&&remoteReady&&current==='shotclock')remoteCommand(...pending);
  else remoteUI();
 }
}
const remoteBuildBase=buildShot;
buildShot=function(){remoteBuildBase();if(!ACSCTransport.available)return;
 remoteReady=false;remoteFailures=0;remoteError='';remoteNotice='';remotePending=null;remoteTimerOwns=false;
 for(const [id,cmd,val] of [['r24','RESET',24],['r14','RESET',14],['minus','ADJUST',-1],['plus','ADJUST',1]])$(id).onclick=()=>{prepareAudio();if(cmd==='RESET')stopHorn();remoteCommand(cmd,val);};
 $('horn').onclick=()=>{if(!remoteReady||remoteBusy)return;if(hornPlaying){stopHorn();return;}remoteCommand('HORN');};
 $('start').onclick=()=>{prepareAudio();remoteCommand(shot.running?'PAUSE':'START');};
 $('blank').onclick=()=>remoteCommand('BLANK',shot.blank?'0':'1');
 $('auto-start').onchange=e=>remoteCommand('AUTO_START',e.target.checked?'1':'0');
 $('shot-horn-duration').onchange=e=>remoteCommand('HORN_DURATION',Math.round(+e.target.value*1000));
 $('test').onclick=null;
 remoteUI();remoteCommand('GET_STATE');
};
if(ACSCTransport.available){
 const refresh=()=>{if(current==='shotclock'&&!remoteTask&&!document.hidden)remoteCommand('GET_STATE');};
 setInterval(()=>{if(Date.now()>=remoteNext)refresh();},500);
 window.addEventListener('offline',()=>{remoteEpoch++;remoteReady=false;remoteFailures=2;remotePending=null;remoteError='Connexion perdue';remoteUI();});
 window.addEventListener('online',refresh);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){remoteEpoch++;remoteReady=false;remotePending=null;}else{remoteUI();refresh();}});
}

// V0.19.1 : navigation persistante, sans relancer une activité simulée.
const navKey191='acsc-last-screen-v191';
function saveScreen191(){
 try{
  const v={page:current};
  if(current==='timer')v.id=mtSelected;
  if(current==='training'&&($('tr-favorite')||tr)){v.type=trType;v.id=trFav[trFavoriteIndex]?.id||null;}
  localStorage.setItem(navKey191,JSON.stringify(v));
 }catch(e){}
}
const navOpen191=openPage;openPage=function(p){navOpen191(p);saveScreen191();if(p==='shotclock'&&ACSCTransport.available)remoteUI();};
const navHome191=goHome;goHome=function(){navHome191();saveScreen191();};
const navTraining191=trConfig;trConfig=function(...args){navTraining191(...args);saveScreen191();};
const navMenu191=trMenu;trMenu=function(){navMenu191();saveScreen191();};
const navTimer191=buildTimer;buildTimer=function(){navTimer191();saveScreen191();};
window.addEventListener('pagehide',saveScreen191);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveScreen191();});
document.addEventListener('click',()=>queueMicrotask(saveScreen191));
document.addEventListener('DOMContentLoaded',()=>{
 if(current!=='home')return; // priorité à la restauration après synchronisation des favoris
 try{
  const v=JSON.parse(localStorage.getItem(navKey191)||'null');
  if(!v||!Object.hasOwn(modes,v.page))return;
  if(v.page==='timer')mtSelected=mtFav.some(f=>f.id===v.id)?v.id:null;
  openPage(v.page);
  if(v.page==='training'&&Object.hasOwn(trNames,v.type)){
   const i=v.id?trFav.findIndex(f=>f.id===v.id&&f.type===v.type):-1;
   trConfig(v.type,i<0?undefined:trFav[i].config,i<0?null:i);
  }
 }catch(e){console.warn('Restauration écran impossible',e);}
});

// V0.20.1 : horloge ESP32, lecture avant toute synchronisation automatique.
let clockWriting=false, clockQueued=null, alarmSent=null, alarmBoot="", alarmDirty=true;
let alarmRetryAt=0, alarmNotice="", clockFailures=0;
let clockReady=false, clockTask=null, clockBoot='', clockEpoch=0, clockNext=0, clockNotice='Connexion à l’horloge des panneaux…';
function clockRemoteUI(){
 if(current!=='clock'||!$('sync-status'))return;
 $('sync').disabled=clockWriting||!clockBoot||clockFailures>0;
 $('apply-time').disabled=clockWriting||!clockReady||clockFailures>0;
 if(!clockReady){$('clock-time').textContent='--:--:--';$('clock-date').textContent='';$('cp1').innerHTML='';$('cp2').innerHTML='';$('sync-status').textContent=clockNotice;}
 const note=$('alarm-sync-status');if(note)note.textContent='Horloge des panneaux — restitution sonore simulée.'+(alarmNotice?' '+alarmNotice:'')+(clockFailures&&clockReady?' Heure estimée — vérification de la connexion…':'');
}
async function clockRemote(cmd='CLOCK_GET',value=''){
 if(!ACSCTransport.available||document.hidden)return false;
 if(clockTask){if(cmd!=='CLOCK_GET')clockQueued=[cmd,value];return clockTask;}
 clockWriting=cmd!=='CLOCK_GET';
 const generation=clockEpoch;
 clockTask=(async()=>{
  try{
   let a=await ACSCTransport.execute(cmd,value,clockBoot);
   if(generation!==clockEpoch)return;
   clockBoot=a.boot;
   if(cmd==='CLOCK_GET'&&a.clock?.valid===false){
    a=await ACSCTransport.execute('CLOCK_SYNC',Date.now(),clockBoot);
   }
   if(generation!==clockEpoch)return;
   const v=a.clock;
   if(!v||v.valid!==true||typeof v.manual!=='boolean'||!Number.isSafeInteger(v.epochMs)||v.epochMs<946684800000||v.epochMs>4102444800000)throw Error('Horloge non disponible');
   const refresh=!clockReady||cmd!=='CLOCK_GET'||Math.abs(dateNow().getTime()-v.epochMs)>1000;
   if(cmd==='CLOCK_SYNC'||cmd==='CLOCK_MANUAL'){alarmDirty=true;alarmRetryAt=0;}
   if(alarmBoot!==a.boot){alarmBoot=a.boot;alarmDirty=true;alarmSent=null;alarmRetryAt=0;}
   clockBoot=a.boot;clock.ref=v.epochMs;clock.mono=now();clock.manual=v.manual;clockReady=true;clockFailures=0;
   if(current==='clock'&&refresh)restartClock();
   if(current==='clock')applyRemoteAlarm(a.clockAlarm);
   if(alarmDirty&&Date.now()>=alarmRetryAt&&(current==='clock'||localStorage.getItem('acsc-alarms-v06')!==null)){
    try{
     const payload=alarmPayload();
     if(payload!==alarmSent){
      alarmNotice='Transmission des alarmes en cours…';clockRemoteUI();
      const ack=await ACSCTransport.execute('ALARM_CONFIG',payload,clockBoot);
      if(generation!==clockEpoch)return;
      if(ack.alarmCount!==payload.split(";").filter(Boolean).length)throw Error("Nombre d’occurrences non confirmé");
      alarmSent=payload;console.info('ALARM_CONFIG',ack.alarmCount,'occurrences confirmées');
      if(current==='clock')applyRemoteAlarm(ack.clockAlarm);
     }
     alarmDirty=alarmPayload()!==payload;alarmNotice=alarmDirty?'Programmation des alarmes en cours…':`Alarmes synchronisées.`;
    }catch(e){if(generation===clockEpoch){alarmRetryAt=Date.now()+10000;alarmNotice='Alarmes non synchronisées. Nouvelle tentative dans 10 s.';console.warn('ALARM_CONFIG',e);}}
   }
   return true;
  }catch(e){if(generation===clockEpoch){
   if(cmd==='CLOCK_GET'){clockFailures++;if(clockFailures>=2||!clockReady){clockReady=false;clockBoot='';clockNotice='Horloge indisponible — nouvelle tentative';}}
   else {alarmNotice='Commande non confirmée : '+(e.message||'erreur');clockNext=0;}
  }}
 })();
 clockRemoteUI();
 try{return await clockTask;}finally{clockTask=null;clockWriting=false;clockNext=Date.now()+(current==='clock'?1000:5000);clockRemoteUI();if(clockQueued){const q=clockQueued;clockQueued=null;clockRemote(...q);}}
}
if(ACSCTransport.available){
 const baseClock20=buildClock;
 buildClock=function(){clockEpoch++;clockReady=false;clockNotice='Lecture de l’heure des panneaux…';baseClock20();clockRemoteUI();};
 setInterval(()=>{if(!document.hidden&&!clockTask&&Date.now()>=clockNext)clockRemote();},250);
 const invalidateClock=()=>{clockEpoch++;clockReady=false;clockFailures=0;clockBoot='';clockQueued=null;clockNotice='Connexion à l’horloge des panneaux…';clockRemoteUI();};
 window.addEventListener('offline',invalidateClock);
 window.addEventListener('online',()=>clockRemote());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateClock();else clockRemote();});
}

function alarmPayload(){
 const base=dateNow(), rows=[];
 for(const a of alarms.filter(x=>x.enabled)){
  const [h,m]=a.time.split(':').map(Number);
  for(const day of (a.days.length?a.days:[null])){
   const d=new Date(base);d.setHours(h,m,0,0);
   if(day!==null)d.setDate(d.getDate()+(day-d.getDay()+7)%7);
   if(d.getTime()+60000<=base.getTime())d.setDate(d.getDate()+(day===null?1:7));
   rows.push([a.id,Math.floor(+d/60000),day===null?0:10080,a.duration,a.snooze].join(',')+';');
  }
 }
 if(rows.length>64)throw Error('Maximum 64 occurrences');return rows.join('');
}
function applyRemoteAlarm(v){
 if(!v)return;
 if(!v.id){if(activeAlarm)stopAlarm(false);return;}
 if(activeAlarm?.alarm.id===v.id)return;
 if(activeAlarm)stopAlarm(false);
 const a=alarms.find(x=>x.id===v.id);if(!a)return;
 startAlarm(a);if(!activeAlarm)return;activeAlarm.start=now()-v.elapsed;
 // A fresh alarm can arrive after its first short pulse due to polling.
 if(a.horn&&v.elapsed<2500&&v.elapsed<a.duration*1000){activeAlarm.lastSignal=Math.floor(v.elapsed/((a.hornDuration+(a.hornGap??0.5))*1000));playHorn(Math.min(a.hornDuration*1000,a.duration*1000-v.elapsed));}
 $('alarm-stop').onclick=()=>clockRemote('ALARM_STOP');$('alarm-snooze').onclick=()=>clockRemote('ALARM_SNOOZE');
}
function remoteAlarmSound(){
 if(current!=='clock'||!clockReady||!activeAlarm)return;
 const a=activeAlarm.alarm, elapsed=now()-activeAlarm.start;
 if(elapsed>=a.duration*1000){stopAlarm(false);return;}
 if(!a.horn)return;
 const cycle=(a.hornDuration+(a.hornGap??0.5))*1000;
 const slot=Math.floor(elapsed/cycle);
 if((a.pattern==='single'&&slot>0)||(a.pattern==='double'&&slot>1))return;
 if(slot!==activeAlarm.lastSignal){activeAlarm.lastSignal=slot;const left=a.hornDuration*1000-elapsed%cycle;if(left>0)playHorn(Math.min(left,a.duration*1000-elapsed));}
}

// V0.20.3 — autonomous countdowns. The existing protocol-2 envelope and
// personal favourites remain unchanged. The controller owns the active run.
const timerActivePhases=['running','paused','zero','show'];
const timerEffectNames=['fixed','double','pulse','blink'];
const timerColorKeys=['violet','blue','green','red','orange'];
const timerSettingKeys=[...timerColorKeys,'brightness','bb','effect','lastEffect','speed','intensity','autoHorn','hornDuration','endBorder','zero','animDuration'];
let timerReady=false,timerBoot='',timerRevision=-1,timerTask=null,timerWriting=false,timerUncertain=null,timerSnapshot=null,timerDraft=null,timerClock=null,timerReceived=0,timerNotice='',timerEpoch=0,timerNext=0,timerDialog=null;
function timerEncode(c,target=c.kind==='date'?new Date(c.target).getTime():0){
 return [c.kind==='date'?1:0,c.duration,target,+c.autoHorn,Math.round(c.hornDuration*1000),c.zero,c.animDuration,+c.endBorder,c.brightness,c.bb,c.speed,c.intensity,timerEffectNames.indexOf(c.effect),timerEffectNames.indexOf(c.lastEffect),...timerColorKeys.map(k=>parseInt(c[k].slice(1),16))].join(',');
}
function timerAnimation(seed,slot){
 const bagFor=cycle=>{let x=(seed^Math.imul(cycle+1,0x9e3779b9))>>>0;if(!x)x=0x6d2b79f5;const bag=Array.from({length:30},(_,i)=>i);for(let i=29;i>0;i--){x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;const j=x%(i+1);[bag[i],bag[j]]=[bag[j],bag[i]];}return bag;};
 slot=Math.max(0,Math.floor(slot));const cycle=Math.floor(slot/30),bag=bagFor(cycle);if(cycle&&bag[0]===bagFor(cycle-1)[29])[bag[0],bag[1]]=[bag[1],bag[0]];return bag[slot%30];
}
function timerLocalDate(ms){const d=new Date(ms);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;}
function timerDecode(raw){
 if(typeof raw!=='string'||!/^\d+(,\d+){18}$/.test(raw))throw Error('Configuration invalide');
 const v=raw.split(',').map(Number),max=[1,359999,4102444800000,1,10000,60,30,1,100,100,10,100,3,3,16777215,16777215,16777215,16777215,16777215];
 if(v.some((x,i)=>!Number.isSafeInteger(x)||x>max[i])||v[1]<1||v[4]<100||v[5]<1||v[6]<2||v[8]<5||v[10]<1||(v[0]?v[2]<946684800000:v[2]!==0))throw Error('Configuration invalide');
 const c={kind:v[0]?'date':'duration',duration:v[1],target:v[0]?timerLocalDate(v[2]):'',autoHorn:!!v[3],hornDuration:v[4]/1000,zero:v[5],animDuration:v[6],endBorder:!!v[7],brightness:v[8],bb:v[9],speed:v[10],intensity:v[11],effect:timerEffectNames[v[12]],lastEffect:timerEffectNames[v[13]]};
 timerColorKeys.forEach((k,i)=>c[k]='#'+v[i+14].toString(16).padStart(6,'0'));return {c,target:v[2]};
}
function timerError(e){return ({SHOT_ACTIVE:'Les 24 secondes sont actives. Arrête-les avant de lancer le minuteur.',CLOCK_NOT_SYNCED:'Heure des panneaux indisponible. Réessaie après reconnexion.',INVALID_COMMAND_OR_VALUE:'Commande refusée : vérifie la durée, la date ou l’état du minuteur.',BOOT_CHANGED:'Les panneaux ont redémarré. Vérification en cours.'})[e.message]||'Commande non confirmée — vérification en cours.';}
function timerClockNow(){return timerClock?.valid?timerClock.epochMs+now()-timerReceived:NaN;}
function timerApply(a){
 const v=a.timer,cl=a.clock;
 if(!v||!['ready','running','paused','zero','show','done'].includes(v.phase)||!Number.isSafeInteger(v.ms)||v.ms<0||v.ms>4102444800000||!Number.isSafeInteger(v.elapsed)||v.elapsed<0||!Number.isSafeInteger(v.event)||v.event<0||!Number.isInteger(v.seed)||v.seed<0||v.seed>0xffffffff||typeof v.blank!=='boolean'||typeof v.horn!=='boolean'||typeof v.configured!=='boolean'||!cl||typeof cl.valid!=='boolean'||!Number.isSafeInteger(cl.epochMs))throw Error('État minuteur invalide');
 const decoded=timerDecode(v.config),active=timerActivePhases.includes(v.phase),old=timerSnapshot;
 if(active&&!v.configured)throw Error('Configuration absente');
 if(a.boot===timerBoot&&a.revision<timerRevision)throw Error('État ancien');
 const fresh=timerReady&&a.boot===timerBoot&&old&&v.event>old.event;
 if(active){if(!timerDraft)timerDraft=mc;mc={...timerDraft,...decoded.c};}
 else if(timerDraft){mc=timerDraft;timerDraft=null;}
 timerBoot=a.boot;timerRevision=a.revision;timerReceived=now();timerClock=cl;timerSnapshot={...v,target:decoded.target};timerReady=true;
 mt.state=v.phase;mt.ms=active?v.ms: v.phase==='done'?0:mc.duration*1000;mt.blank=v.blank;mt.deadline=timerReceived+v.ms;
 if(v.phase==='show'){mt.showStart=timerReceived-Math.max(0,v.elapsed-decoded.c.zero*1000);if(old?.phase!=='show'||old?.seed!==v.seed||old?.config!==v.config)mt.slot=-1;}
 if(current==='timer'&&(old?.config!==v.config||timerActivePhases.includes(old?.phase)!==active))timerFieldsSync();
 if(fresh&&v.horn&&current==='timer'&&!document.hidden)playHorn(Math.max(1,decoded.c.hornDuration*1000-v.elapsed));
 if(current==='timer'&&old?.horn&&!v.horn&&hornPlaying)stopHorn();
}
function timerFieldsSync(){
 if(current!=='timer'||!$('mt-kind'))return;
 $('mt-kind').value=mc.kind;$('mt-target').value=mc.target;mtFields();
 for(const k of timerSettingKeys){const el=$('mt-'+k);if(!el)continue;if(el.type==='checkbox')el.checked=mc[k];else el.value=mc[k];const label=$('mt-'+k+'-value');if(label)label.textContent=mc[k]+(['brightness','bb','intensity'].includes(k)?' %':['hornDuration','zero','animDuration'].includes(k)?' s':'');}
}
async function timerRequest(command='TIMER_GET',value=''){
 const passive=command==='TIMER_GET';
 if(timerTask){if(passive)return false;await timerTask;}
 if(timerTask||(!passive&&(!timerReady||timerWriting||timerUncertain)))return false;
 const epoch=timerEpoch,id=ACSCNewId(),boot=timerBoot;
 if(!passive){timerWriting=true;timerNotice='Commande en cours…';timerUncertain={id,boot};}
 timerTask=(async()=>{
  try{
   let a=await ACSCTransport.execute(command,value,boot,id);
   if(epoch!==timerEpoch)return false;
   if(passive&&timerUncertain){const u=timerUncertain;if(a.boot===u.boot){a=await ACSCTransport.execute('GET_RECEIPT',u.id);timerNotice=a.boot===u.boot&&a.receiptFound?'Dernière commande confirmée.':'Dernière commande non confirmée — vérifie l’état avant de recommencer.';}else timerNotice='Panneaux redémarrés — ancienne commande non confirmable.';if(epoch!==timerEpoch)return false;timerUncertain=null;}
   timerApply(a);if(!passive){timerUncertain=null;timerNotice='';}else if(['Connexion indisponible — reconnexion en cours.','Connexion aux panneaux…'].includes(timerNotice))timerNotice='';return true;
  }catch(e){if(epoch===timerEpoch){if(!passive){if(e.refused)timerUncertain=null;else timerUncertain={id,boot};timerNotice=timerError(e);}else if(!timerNotice||timerNotice==='Commande en cours…')timerNotice='Connexion indisponible — reconnexion en cours.';timerReady=false;timerFieldsSync();console.warn('TIMER',command,e);}return false;}
 })();
 try{return await timerTask;}finally{timerTask=null;timerWriting=false;timerNext=Date.now()+500;if(current==='timer')mtRender();}
}
const timerOriginalRemaining=mtRemaining;
mtRemaining=function(){if(!ACSCTransport.available)return timerOriginalRemaining();if(!timerReady)return 0;if(mt.state==='running')return Math.max(0,timerSnapshot.ms-(now()-timerReceived));if(mt.state==='ready'&&mtDate())return Math.max(0,mtTarget()-(timerClock?.valid?timerClockNow():Date.now()))||0;return mt.ms;};
const timerOriginalRender=mtRender;
mtRender=function(){
 if(current!=='timer'||!$('mt-panel'))return;
 if(!ACSCTransport.available){timerOriginalRender();return;}
 if(timerReady)timerOriginalRender();
 const active=timerActivePhases.includes(mt.state),locked=!timerReady||timerWriting||!!timerUncertain;
 const note=$('mt-remote-note');if(note)note.textContent=timerNotice||(timerReady?'Minuteur autonome — restitution sonore et lumineuse simulée.':'Connexion aux panneaux…');
 if(!timerReady){$('mt-time').textContent='--';$('mt-status').textContent='État des panneaux indisponible';if(mt.key!=='remote-unavailable'){$('mt-panel').innerHTML=p12Pair(display('  '));mt.key='remote-unavailable';}}
 // During an active run, the selected personal favourite is not overwritten.
 $('mt-config').hidden=['running','paused'].includes(mt.state);
 for(const el of page.querySelectorAll('#content button,#content input,#content select')){if(!el.closest('[data-ux-local]'))el.disabled=locked;}
 if(timerReady&&!locked&&mtDate()&&!active&&!timerClock?.valid){if(note)note.textContent='L’heure sera synchronisée automatiquement au démarrage.';}
};
let uxStarting=false;
async function timerStart(){prepareAudio();if(uxStarting||!timerReady)return false;uxStarting=true;try{
 if(mtDate()&&!timerClock?.valid){timerNotice='Synchronisation automatique de l’heure…';if(!await clockRemote('CLOCK_GET')||!await timerRequest()){timerNotice='Heure non synchronisée — réessaie après reconnexion.';return false;}}
 if(mtDate()&&!(mtTarget()>timerClockNow())){alert('Choisis une date future.');return false;}
 const selected=mtFav.find(f=>f.id===mtSelected&&timerEncode(f.config)===timerEncode(mc)),encoded=timerEncode(mc),ok=await timerRequest('TIMER_START',encoded);
 if(ok){uxRememberRun(selected?.name||'Minuteur personnalisé',selected?.id||null);uxTimerNotice='Démarrage confirmé par les panneaux.';}return ok;
 }finally{uxStarting=false;if(current==='timer')mtRender();}}

const timerOriginalReset=mtReset;
mtReset=function(){timerOriginalReset();if(ACSCTransport.available&&timerReady&&!timerWriting&&!timerUncertain&&!timerDraft&&(timerSnapshot?.phase==='done'||timerSnapshot?.blank))timerRequest('TIMER_CLEAR');};
const timerOriginalBuild=buildTimer;
buildTimer=function(){
 timerOriginalBuild();if(!ACSCTransport.available)return;
 const notes=page.querySelectorAll('.simulation-note');if(notes.length){notes[0].id='mt-remote-note';notes[notes.length-1].textContent='Les effets sont visualisés sur le téléphone. Les sorties physiques seront testées ultérieurement.';}
 $('mt-toggle').onclick=()=>{prepareAudio();if(mt.state==='running')return timerRequest(mtDate()?'TIMER_STOP':'TIMER_PAUSE');if(mt.state==='paused')return timerRequest('TIMER_RESUME');return timerStart();};
 $('mt-reset').onclick=()=>{if(mtBusy())return timerRequest('TIMER_RESET');mtReset();};
 $('mt-stop').onclick=()=>timerRequest('TIMER_STOP');$('mt-blank').onclick=()=>timerRequest('TIMER_BLANK',mt.blank?'0':'1');
 $('mt-stop-show').onclick=()=>{stopHorn();return timerRequest('TIMER_END_SHOW');};
 $('horn').onclick=async()=>{if(hornPlaying){stopHorn();return;}prepareAudio();if(await timerRequest('TIMER_HORN')&&current==='timer')playHorn(mc.hornDuration*1000);};
 for(const k of timerSettingKeys){const el=$('mt-'+k),original=el.oninput;el.oninput=e=>{if(!mtBusy())return original(e);const label=$('mt-'+k+'-value');if(label)label.textContent=el.value;};el.onchange=async()=>{if(!mtBusy())return;const value=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.value;const c={...mc,[k]:value};await timerRequest('TIMER_CONFIG',timerEncode(c,timerSnapshot.target));timerFieldsSync();};}
 // The historical configuration panel remains usable during the final show.
 // Explicitly stop the old run before replaying a configuration action.
 const cfg=$('mt-config');
 const replace=async(e)=>{if(!['zero','show'].includes(mt.state))return;const el=e.target.closest('button,input,select');if(!el||e.type==='click'&&el.tagName!=='BUTTON'||e.type==='change'&&!['mt-kind','mt-target'].includes(el.id))return;
  e.preventDefault();e.stopImmediatePropagation();const val=el.value;if(!confirm('Arrêter le minuteur actuel ?')){timerFieldsSync();return;}
  if(await timerRequest('TIMER_END_SHOW')){if(!el.isConnected)return;if(e.type==='change'){el.value=val;el.dispatchEvent(new Event('change',{bubbles:true}));}else el.click();}else timerFieldsSync();
 };
 cfg.addEventListener('click',replace,true);cfg.addEventListener('change',replace,true);
 const presets=$('mt-save-fav'),presetOriginal=presets.onclick;presets.onclick=()=>{if(!timerDraft)return presetOriginal();const fields=mc.presets.map((_,i)=>$('mt-fav-'+i));if(fields.some(el=>!el.value||!el.checkValidity())){$('mt-fav-error').textContent='Durées invalides.';return;}timerDraft.presets=fields.map(el=>+el.value);mc.presets=timerDraft.presets;try{localStorage.setItem('acsc-timer-v08',JSON.stringify(timerDraft));}catch(e){}mc.presets.forEach((v,i)=>$('mt-preset-'+i).textContent=mtFormat(v));$('mt-fav-error').textContent='';};
 timerFieldsSync();mtRender();if(!timerReady)timerRequest();
};
function timerLeave(){if(timerDialog){timerDialog.close();timerDialog.remove();timerDialog=null;}current='home';page.hidden=true;home.hidden=false;sim.hidden=true;renderShot(true);saveScreen191();window.scrollTo(0,0);}
function mtHome(){
 if(ACSCTransport.available&&(!timerReady||timerWriting||timerUncertain)){if(!confirm('État du minuteur non confirmé. Revenir à l’accueil sans envoyer de commande ?'))return;timerLeave();return;}
 if(!mtBusy()){timerLeave();return;}
 if(timerDialog)return;
 const d=document.createElement('dialog');timerDialog=d;d.style.cssText='max-width:min(90vw,400px);background:#252529;color:white;border:1px solid #666;border-radius:12px;padding:18px';d.innerHTML='<p><strong>Revenir à l’accueil ?</strong></p><p>Que souhaites-tu faire du minuteur actif ?</p><div style="display:grid;gap:10px"><button class="control-button" id="timer-continue">Continuer le minuteur</button><button class="control-button" id="timer-stop-home">Arrêter le minuteur</button><button class="control-button" id="timer-cancel-home">Annuler</button></div><p id="timer-dialog-note" role="status"></p>';
 document.body.append(d);d.showModal();const close=()=>{d.close();d.remove();timerDialog=null;};d.addEventListener('cancel',e=>{e.preventDefault();close();});$('timer-cancel-home').onclick=close;$('timer-continue').onclick=timerLeave;
 $('timer-stop-home').onclick=async()=>{if(!ACSCTransport.available){mtReset();timerLeave();return;}for(const b of d.querySelectorAll('button'))b.disabled=true;if(await timerRequest('TIMER_STOP'))timerLeave();else{for(const b of d.querySelectorAll('button'))b.disabled=false;$('timer-dialog-note').textContent='Arrêt non confirmé. Vérifie la connexion avant de recommencer.';}};
}
if(ACSCTransport.available){
 const timerNavBase=openPage;openPage=function(p){if(p==='timer'){timerReady=false;timerNotice='';}timerNavBase(p);};
 const timerRefresh=()=>{if(current==='timer'&&!document.hidden&&!timerTask&&Date.now()>=timerNext)timerRequest();};
 setInterval(timerRefresh,250);
 const timerInvalidate=()=>{timerEpoch++;timerReady=false;timerNotice='Connexion aux panneaux…';if(current==='timer')mtRender();};
 window.addEventListener('offline',timerInvalidate);window.addEventListener('online',()=>{timerNext=0;timerRefresh();});document.addEventListener('visibilitychange',()=>{if(document.hidden)timerInvalidate();else{timerNext=0;timerRefresh();}});
}

// V0.20.3.1 — état explicite du minuteur et réactivation audio locale.
// iOS peut exiger un geste après chaque nouvelle ouverture de la PWA.
style.textContent+=`#mt-status{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 12px;border:1px solid #62626b;border-radius:10px;font-weight:800;font-size:15px;color:#e0e0e5;background:#29292e;margin:0 0 10px}#mt-status::before{content:'';width:10px;height:10px;border-radius:50%;background:currentColor;flex:none}#mt-status[data-state="running"]{background:#123923;border-color:#33995b;color:#8ef0ad}#mt-status[data-state="paused"]{background:#422b16;border-color:#b97524;color:#ffd093}#mt-status[data-state="finished"]{background:#401c24;border-color:#bd5362;color:#ffb5bd}#mt-status[data-state="unknown"]{background:#292319;border-color:#66502b;color:#ffce85}#mt-audio-enable{background:#292319;border-color:#a17836;color:#ffdb9c;width:100%;margin:0 0 12px;font-size:14px;min-height:44px}`;
function timerAudioUI(){
 if(current!=='timer'||!$('mt-audio-enable'))return;
 const b=$('mt-audio-enable'),known=!ACSCTransport.available||timerReady;
 const relevant=known&&mc.autoHorn&&['running','paused'].includes(mt.state);
 const supported=!!(window.AudioContext||window.webkitAudioContext);
 b.hidden=!relevant||audio?.state==='running';
 b.disabled=!supported;
 const label=supported?'Son bloqué par iOS · toucher pour autoriser':'Son du téléphone indisponible';
 if(b.textContent!==label)b.textContent=label;
}
const timerRender203=mtRender;
mtRender=function(){
 timerRender203();
 if(current!=='timer'||!$('mt-status'))return;
 const known=!ACSCTransport.available||timerReady;
 const state=known?mt.state:'unknown';
 const status=$('mt-status');
 const key=['zero','show','done'].includes(state)?'finished':state;
 if(status.dataset.state!==key)status.dataset.state=key;
 const suffix=known?status.textContent.match(/ — (jours|heures|minutes|secondes)$/)?.[0]||'':'';
 const label=({ready:'NON LANCÉ',running:'EN COURS',paused:'EN PAUSE',zero:'TERMINÉ',show:'TERMINÉ — Spectacle RGB',done:'TERMINÉ',unknown:'ÉTAT NON CONFIRMÉ'})[state]||'ÉTAT NON CONFIRMÉ';
 status.textContent=label+suffix;
 timerAudioUI();
};
const timerBuild203=buildTimer;
buildTimer=function(){
 timerBuild203();
 const status=$('mt-status');if(!status)return;
 const b=document.createElement('button');b.id='mt-audio-enable';b.type='button';b.className='control-button';b.hidden=true;
 b.onclick=()=>{prepareAudio();timerAudioUI();};
 status.after(b);timerAudioUI();
};
// A real click is required on some iPhones. Never start, stop or alter the timer here.
document.addEventListener('click',e=>{
 if(!e.isTrusted||document.hidden)return;
 if(current==='timer'||current==='clock'||e.target.closest?.('[data-page="timer"],[data-page="clock"]')||mc.autoHorn&&mtBusy()){
  if(audio?.state!=='running')prepareAudio();
  timerAudioUI();
 }
},true);
// Resume an existing context when the app returns to the foreground, if permitted.
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&audio&&audio.state!=='running'){prepareAudio();timerAudioUI();}
});

// V0.20.3.2 — ergonomie, édition locale indépendante des commandes.
let uxTimerTab='control',uxClockTab='clock',uxEdit=null,uxTimerNotice='',uxRun=null,uxSimNext=null;
try{uxRun=JSON.parse(localStorage.getItem('acsc-timer-run-v2032')||'null');}catch(e){}
const uxCopy=x=>JSON.parse(JSON.stringify(x));
const uxText=(id,text)=>{const e=$(id);if(e&&e.textContent!==text)e.textContent=text;};
function uxRememberRun(name,id){uxRun={name,id,boot:timerBoot,seed:timerSnapshot?.seed};try{localStorage.setItem('acsc-timer-run-v2032',JSON.stringify(uxRun));}catch(e){}}
function uxTabs(card,items,selectTab){
 const bar=document.createElement('div');bar.className='ux-tabs';bar.dataset.uxLocal='';bar.setAttribute('role','tablist');
 const panes={};for(const [id,label] of items){const b=document.createElement('button');b.type='button';b.className='control-button';b.dataset.tab=id;b.textContent=label;b.setAttribute('role','tab');b.onclick=()=>selectTab(id);bar.append(b);const pane=document.createElement('section');pane.dataset.pane=id;pane.setAttribute('role','tabpanel');panes[id]=pane;}
 card.prepend(bar);Object.values(panes).forEach(p=>card.append(p));return panes;
}
function uxShowTab(tab){for(const b of page.querySelectorAll('.ux-tabs button')){b.setAttribute('aria-selected',String(b.dataset.tab===tab));}for(const p of page.querySelectorAll('[data-pane]'))p.hidden=p.dataset.pane!==tab;}
function uxLabel(c){return c.kind==='date'?(Number.isFinite(new Date(c.target).getTime())?new Date(c.target).toLocaleString('fr-FR'):'Date à définir'):mtFormat(c.duration);}
function uxSelected(){return mtFav.find(f=>f.id===mtSelected);}
function uxSelectedConfig(){return timerDraft||uxSimNext||mc;}
function uxLocalSave(c){try{localStorage.setItem('acsc-timer-v08',JSON.stringify(c));return true;}catch(e){alert('Impossible d’enregistrer sur ce téléphone.');return false;}}
function uxSetSelected(c,id){
 if(uxStarting||timerWriting||timerUncertain){alert('Commande en cours ou non confirmée. Réessaie après vérification.');return false;}
 const next={...md,...uxCopy(c)};if(!uxLocalSave(next))return false;
 mtSelected=id;if(ACSCTransport.available&&timerDraft){timerDraft=next;}else if(!ACSCTransport.available&&mtBusy()){uxSimNext=next;}else{mc=next;uxSimNext=null;if(!mtBusy()){mt.ms=mc.duration*1000;mt.key='';if(!ACSCTransport.available)mt.state='ready';}}
 saveScreen191();uxTimerNotice='Minuteur sélectionné sur ce téléphone.';timerFieldsSync();uxTimerList();mtRender();return true;
}
function uxTimerList(){const el=$('ux-timer-list');if(!el)return;el.innerHTML=mtFav.map((f,i)=>`<article class="ux-item ${f.id===mtSelected?'ux-selected':''}"><div><strong>${esc(f.name)}</strong><small>${esc(uxLabel(f.config))} · ${f.config.kind==='date'?'Date fixe':'Durée classique'}</small>${f.id===mtSelected?'<small class="ux-ok">✓ Sélectionné</small>':''}</div><div class="ux-actions">${btn('ux-load-'+i,'Sélectionner')}${btn('ux-edit-'+i,'Modifier')}${btn('ux-copy-'+i,'Dupliquer')}${btn('ux-del-'+i,'Supprimer')}</div></article>`).join('')||'<p class="simulation-note">Aucun minuteur enregistré.</p>';
 mtFav.forEach((f,i)=>{$('ux-load-'+i).onclick=()=>{if(uxSetSelected(f.config,f.id))uxTimerNavigate('control');};$('ux-edit-'+i).onclick=()=>uxOpenEditor(f.config,f.id,f.name);$('ux-copy-'+i).onclick=()=>uxOpenEditor(f.config,null,f.name+' copie');$('ux-del-'+i).onclick=()=>{if(!confirm('Supprimer « '+f.name+' » ?'))return;const old=mtSelected;if(old===f.id)mtSelected=null;mtCommit(mtFav.filter(x=>x.id!==f.id));if(mtFav.some(x=>x.id===f.id))mtSelected=old;else uxTimerNotice='Minuteur supprimé du téléphone.';saveScreen191();uxTimerList();mtRender();};});
 const presets=$('ux-presets');if(presets){presets.innerHTML=uxSelectedConfig().presets.map((s,i)=>btn('ux-preset-'+i,mtFormat(s))).join('');uxSelectedConfig().presets.forEach((s,i)=>$('ux-preset-'+i).onclick=()=>{if(uxSetSelected({...uxSelectedConfig(),kind:'duration',duration:s},null))uxTimerNavigate('control');});}
}
function uxDiscard(){return !uxEdit?.dirty||confirm('Abandonner les modifications non enregistrées ?');}
function uxTimerNavigate(tab){if(uxTimerTab==='edit'&&tab!=='edit'&&!uxDiscard())return false;if(tab==='edit'&&!uxEdit){const f=uxSelected();uxOpenEditor(uxSelectedConfig(),f?.id||null,f?.name||'');return true;}if(tab!=='edit')uxEdit=null;uxTimerTab=tab;uxShowTab(tab);uxClockLayout();uxTimerList();mtRender();return true;}
function uxOpenEditor(c,id,name){if(!uxDiscard())return;uxEdit={config:{...md,...uxCopy(c)},id,name,dirty:false};uxTimerTab='edit';uxShowTab('edit');uxClockLayout();uxBuildEditor();}
function uxBuildEditor(){const c=uxEdit.config,ed=$('ux-editor');if(!ed)return;
 ed.innerHTML=`<h3>${uxEdit.id?'Modifier « '+esc(uxEdit.name)+' »':'Nouveau minuteur / configuration'}</h3><p id="ux-edit-status" class="ux-note" role="status">${uxEdit.id?'Configuration enregistrée':'Brouillon local'}</p><label class="field-label" for="ux-name">Nom du minuteur</label><input id="ux-name" class="field-input" maxlength="80" value="${esc(uxEdit.name)}" placeholder="Ex. Échauffement">${select('ux-kind','Type de minuteur',[['duration','Durée classique'],['date','Date et heure cible']],c.kind)}<div id="ux-duration"><div class="ux-three">${[['h','Heures',Math.floor(c.duration/3600),99],['m','Minutes',Math.floor(c.duration/60)%60,59],['s','Secondes',c.duration%60,59]].map(([k,l,v,max])=>`<div>${tn('ux-'+k,l,v,0,max)}</div>`).join('')}</div></div><div id="ux-date"><label class="field-label" for="ux-target">Date et heure cible</label><input id="ux-target" class="field-input" type="datetime-local" step="1" value="${esc(c.target)}"></div>`+
 details('Couleurs et luminosité',timerColorKeys.map((k,i)=>color('ux-'+k,['Jours','Heures','Minutes','Dernière minute','Interruption'][i],c[k])).join('')+slider('ux-brightness','Luminosité des chiffres',c.brightness,5,100,5,' %')+slider('ux-bb','Luminosité du contour',c.bb,0,100,5,' %'))+
 details('Effets lumineux',select('ux-effect','Effet des chiffres',teffects,c.effect)+select('ux-lastEffect','Effet dernière minute',teffects,c.lastEffect)+slider('ux-speed','Vitesse',c.speed,1,10,1,'')+slider('ux-intensity','Intensité',c.intensity,0,100,5,' %'))+
 details('Son et klaxon',check('ux-autoHorn','Klaxon automatique',c.autoHorn)+slider('ux-hornDuration','Durée du klaxon',c.hornDuration,.1,10,.1,' s'))+
 details('Animations de fin',check('ux-endBorder','Contour rouge à zéro',c.endBorder)+slider('ux-zero','Maintien du 00',c.zero,1,60,1,' s')+slider('ux-animDuration','Durée de chaque animation',c.animDuration,2,30,1,' s'))+
 details('Personnaliser les six durées rapides',c.presets.map((v,i)=>tn('ux-quick-'+i,'Durée '+(i+1)+' (secondes)',v,1,maxTimer)).join(''))+
 `<p id="ux-edit-error" class="validation-error" role="alert"></p>${btn('ux-save','Enregistrer le minuteur','full-button ux-green')}${btn('ux-use','Utiliser sans enregistrer de favori','full-button')}${btn('ux-cancel','Annuler','full-button')}`;
 const kind=()=>{$('ux-date').hidden=$('ux-kind').value!=='date';$('ux-duration').hidden=$('ux-kind').value!=='duration';};kind();
 ed.oninput=()=>{uxEdit.dirty=true;uxText('ux-edit-status','Modifications non enregistrées');kind();for(const el of ed.querySelectorAll('input[type=range]'))uxText(el.id+'-value',el.value+(['ux-brightness','ux-bb','ux-intensity'].includes(el.id)?' %':['ux-hornDuration','ux-zero','ux-animDuration'].includes(el.id)?' s':''));};
 $('ux-cancel').onclick=()=>{if(uxDiscard()){uxEdit=null;uxTimerNavigate('favorites');}};
 const read=()=>{const cfg={...c,kind:$('ux-kind').value,target:$('ux-target').value};const dur=['ux-h','ux-m','ux-s'].map($);if(cfg.kind==='duration'){if(dur.some(e=>e.value===''||!e.checkValidity()))throw Error('Durée invalide.');cfg.duration=+dur[0].value*3600+ +dur[1].value*60+ +dur[2].value;if(cfg.duration<1||cfg.duration>maxTimer)throw Error('Durée invalide.');}else if(!cfg.target||!Number.isFinite(new Date(cfg.target).getTime())||!$('ux-target').checkValidity())throw Error('Date cible invalide.');for(const k of timerSettingKeys){const e=$('ux-'+k);cfg[k]=e.type==='checkbox'?e.checked:e.type==='range'?+e.value:e.value;}cfg.presets=c.presets.map((_,i)=>{const e=$('ux-quick-'+i);if(!e.value||!e.checkValidity())throw Error('Durée rapide invalide.');return +e.value;});return cfg;};
 $('ux-use').onclick=()=>{try{const cfg=read();if(uxSetSelected(cfg,null)){uxEdit=null;uxTimerNavigate('control');}}catch(e){uxText('ux-edit-error',e.message);}};
 $('ux-save').onclick=()=>{try{const cfg=read(),name=$('ux-name').value.trim(),id=uxEdit.id||window.ACSCFavoriteId?.()||ACSCNewId();if(!name)throw Error('Saisis un nom de minuteur.');if(mtFav.some(f=>f.id!==id&&f.name.toLowerCase()===name.toLowerCase()))throw Error('Ce nom est déjà utilisé.');const f={id,name,type:'timer',config:cfg};const list=uxEdit.id?mtFav.map(x=>x.id===id?f:x):[...mtFav,f];
 // Commit local favourite before any remote operation. Preserve the active engine and the existing origin-transfer mechanism.
 const before=localStorage.getItem(mtFavKey)||'[]',after=JSON.stringify(list);localStorage.setItem(mtFavKey,after);mtFav=list;
 if(!mtBusy()&&!uxStarting&&!timerWriting&&!timerUncertain){uxSetSelected(cfg,id);}else if(mtSelected===id&&timerDraft){if(uxLocalSave(cfg))timerDraft=uxCopy(cfg);}else if(mtSelected===id&&!ACSCTransport.available){if(uxLocalSave(cfg))uxSimNext=uxCopy(cfg);}
 uxTimerNotice='Minuteur enregistré localement.';uxEdit=null;uxTimerNavigate('favorites');window.ACSCAutoSave?.(before,after,mtFavKey);
 }catch(e){uxText('ux-edit-error',e.message);}};
}
const uxOldBuildTimer=buildTimer;
buildTimer=function(){uxOldBuildTimer();uxTimerTab='control';uxEdit=null;const card=$('content').firstElementChild,legacy=$('mt-config'),advanced=card.querySelector('.settings-group');
 const panes=uxTabs(card,[['control','Commande'],['favorites','Mes minuteurs'],['edit','Modifier']],uxTimerNavigate);
 const top=document.createElement('div');top.className='ux-identity';top.innerHTML='<strong id="ux-selected-name"></strong><small id="ux-selected-time"></small><small id="ux-active-name"></small>';panes.control.append(top);
 for(const el of [...card.children])if(!el.matches('.ux-tabs,[data-pane]')&&el!==legacy&&el!==advanced)panes.control.append(el);
 legacy.hidden=true;const hidden=document.createElement('div');hidden.hidden=true;hidden.append(legacy);card.append(hidden);
 if(advanced){advanced.id='ux-active-settings';advanced.querySelector('summary').textContent='Réglages de l’activité en cours';const quick=advanced.querySelector('details');if(quick)quick.hidden=true;panes.control.append(advanced);}
 const note=document.createElement('p');note.id='ux-timer-notice';note.className='ux-note';note.setAttribute('role','status');panes.control.append(note);
 panes.favorites.dataset.uxLocal='';panes.edit.dataset.uxLocal='';panes.favorites.innerHTML=`<p id="ux-fav-notice" class="ux-note" role="status"></p>${btn('ux-new','+ Nouveau minuteur','full-button ux-green')}<h3>Durées rapides</h3><div id="ux-presets" class="ux-three"></div><h3>Mes favoris</h3><div id="ux-timer-list"></div>`;panes.edit.innerHTML='<div id="ux-editor"></div>';
 $('ux-new').onclick=()=>uxOpenEditor({...md,presets:uxSelectedConfig().presets},null,'');uxTimerList();uxShowTab('control');mtRender();
 if(!ACSCTransport.available){const old=$('mt-toggle').onclick;$('mt-toggle').onclick=e=>{const before=mt.state;if(!['running','paused'].includes(before)&&uxSimNext){mc=uxSimNext;uxSimNext=null;mt.ms=mc.duration*1000;}old?.call($('mt-toggle'),e);if(before!=='running'&&before!=='paused'&&mt.state==='running')uxRememberRun(uxSelected()?.name||'Minuteur personnalisé',mtSelected);mtRender();};}
};
const uxOldTimerRender=mtRender;
mtRender=function(){uxOldTimerRender();if(current!=='timer'||!$('ux-selected-name'))return;const f=uxSelected(),c=uxSelectedConfig(),known=!ACSCTransport.available||timerReady;uxText('ux-selected-name','Sélection : '+(f?.name||'Minuteur personnalisé'));uxText('ux-selected-time',uxLabel(c)+' · '+(c.kind==='date'?'Date fixe':'Durée classique'));
 const active=known&&mtBusy(),match=uxRun&&(!ACSCTransport.available||uxRun.boot===timerBoot&&uxRun.seed===timerSnapshot?.seed);uxText('ux-active-name',active?'Activité en cours : '+(match?uxRun.name:'Minuteur des panneaux (nom non confirmé)')+' · '+uxLabel(mc):known?'Aucune activité en cours':'Activité des panneaux non confirmée');
 const a=$('ux-active-settings');if(a)a.hidden=!active;uxText('ux-timer-notice',uxStarting?'Préparation du démarrage…':timerWriting?'Transmission aux panneaux…':timerNotice|| (active&&ACSCTransport.available?'Activité et réglages confirmés par les panneaux.':uxTimerNotice));uxText('ux-fav-notice',uxTimerNotice);if(uxStarting)$('mt-toggle').disabled=true;
};
const uxOldReset=mtReset;mtReset=function(){if(!ACSCTransport.available&&uxSimNext){mc=uxSimNext;uxSimNext=null;}uxOldReset();};
const uxOldSave=mtSave;mtSave=function(){if(!ACSCTransport.available&&uxSimNext){uxLocalSave(uxSimNext);return;}uxOldSave();};
const uxOldTimerHome=mtHome;mtHome=function(){if(uxTimerTab==='edit'&&!uxDiscard())return;uxOldTimerHome();};

// Horloge et réveil : déplacer les contrôles historiques sans recréer leurs liaisons.
const uxOldBuildClock=buildClock;
buildClock=function(){uxOldBuildClock();uxClockTab='clock';const card=$('content').firstElementChild,alarm=$('alarm-section');const panes=uxTabs(card,[['clock','Horloge'],['alarm','Réveil'],['settings','Réglages']],tab=>{if(uxClockTab==='alarm'&&tab!=='alarm'&&!uxAlarmDiscard())return;uxClockTab=tab;uxShowTab(tab);uxClockLayout();});
 for(const el of [...card.children]){if(el.matches('.ux-tabs,[data-pane]'))continue;if(el===alarm){panes.alarm.append(el);el.open=true;el.querySelector('summary').hidden=true;}else if(el.matches('details')||el.id==='sync')panes.settings.append(el);else if(el.id==='alarm-banner')card.insertBefore(el,panes.clock);else panes.clock.append(el);}
 panes.alarm.dataset.uxLocal='';const next=document.createElement('div');next.className='ux-identity';next.innerHTML='<strong>Prochaine alarme</strong><small id="ux-next-alarm"></small>';panes.clock.append(next);const info=document.createElement('p');info.className='ux-note';info.id='ux-alarm-local';info.setAttribute('role','status');panes.alarm.prepend(info);uxShowTab('clock');uxClockLayout();uxAlarmSummary();
};
window.ACSCRestoreAlarm=()=>{openPage('clock');uxClockTab='alarm';uxShowTab('alarm');uxClockLayout();uxAlarmSummary();};
function uxClockLayout(){const d=page.querySelector('.v121-layout');if(current==='clock'&&d)d.hidden=uxClockTab!=='settings';if(current==='timer'&&d)d.hidden=uxTimerTab!=='edit';}
function uxAlarmSummary(){if(current!=='clock'||!$('ux-next-alarm'))return;const base=dateNow();let nearest=null;for(const a of alarms.filter(a=>a.enabled)){const [h,m]=a.time.split(':').map(Number);for(const day of(a.days.length?a.days:[null])){const d=new Date(base);d.setHours(h,m,0,0);if(day!==null)d.setDate(d.getDate()+(day-d.getDay()+7)%7);if(d.getTime()+60000<=base.getTime())d.setDate(d.getDate()+(day===null?1:7));if(!nearest||d<nearest.d)nearest={a,d};}}uxText('ux-next-alarm',nearest?`${nearest.a.time} · ${nearest.a.name||nearest.a.message||'Alarme'} · ${nearest.d.toLocaleDateString('fr-FR',{weekday:'long'})}`:'Aucune alarme active');uxText('ux-alarm-local',(window.ACSCAlarmSavePending?.()?'Sauvegarde principale des alarmes en attente. ':'')+(alarmNotice||'Alarmes enregistrées sur ce téléphone.'));}
function uxAlarmDiscard(){const ed=$('alarm-editor');if(!ed||ed.hidden)return true;if(ed.dataset.dirty==='1'&&!confirm('Abandonner les modifications de cette alarme ?'))return false;ed.hidden=true;ed.dataset.dirty='0';return true;}
const uxOldEditAlarm=editAlarm;
editAlarm=function(i=-1){if(!uxAlarmDiscard())return;uxOldEditAlarm(i);const ed=$('alarm-editor');ed.dataset.dirty='0';ed.oninput=()=>{ed.dataset.dirty='1';uxText('a-edit-status','Modifications non enregistrées');};const cancel=$('a-cancel').onclick;$('a-cancel').onclick=()=>{if(uxAlarmDiscard())cancel();};const save=$('a-save').onclick;$('a-save').onclick=()=>{save();if(ed.hidden){ed.dataset.dirty='0';uxAlarmSummary();}};ed.scrollIntoView({block:'nearest'});};
const uxOldAlarmList=renderAlarmList;renderAlarmList=function(){uxOldAlarmList();uxAlarmSummary();};
const uxOldClockUI=clockRemoteUI;clockRemoteUI=function(){uxOldClockUI();uxAlarmSummary();};
const uxOldRenderClock=renderClock;renderClock=function(force=false){uxOldRenderClock(force);if(current==='clock'&&force)uxAlarmSummary();};
const uxOldOpen=openPage;openPage=function(p){uxOldOpen(p);uxClockLayout();};
const uxOldHome=goHome;goHome=function(){if(current==='clock'&&!uxAlarmDiscard())return;uxOldHome();};
// Audio : tentative lors de toute interaction normale, sans commande matérielle.
document.addEventListener('pointerup',e=>{if(e.isTrusted&&!document.hidden&&audio?.state!=='running'&&(current==='timer'||current==='clock'||mc.autoHorn||alarms.some(a=>a.enabled&&a.horn)))prepareAudio();},true);
style.textContent+=`
.ux-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:4px;background:#151518;border-radius:12px;margin-bottom:12px}.ux-tabs button{font-size:13px;padding:8px 3px;border:0;border-radius:8px;min-height:44px;background:transparent;color:#aaa}.ux-tabs button[aria-selected="true"]{background:#38383d;color:#fff;box-shadow:inset 0 -2px 0 #53c981}.ux-identity,.ux-item{background:#252529;border:1px solid #45454a;border-radius:10px;padding:12px;margin:0 0 10px}.ux-identity small,.ux-item small{display:block;color:#b9b9bd;font-size:13px;margin-top:5px;overflow-wrap:anywhere}.ux-identity strong,.ux-item strong{overflow-wrap:anywhere}.ux-identity #ux-active-name{color:#8fdbab}.ux-item.ux-selected{border-color:#3e9b64;background:#193126}.ux-item .ux-ok{color:#8ef0ad}.ux-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:10px}.ux-actions button{font-size:12px;padding:7px;min-height:40px}.ux-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.ux-three button{padding:7px;font-size:14px}.ux-note{font-size:13px;color:#b8cdbf;line-height:1.4;margin:8px 0;overflow-wrap:anywhere}.ux-green{background:#168443}.ux-tabs~section h3{margin:14px 0 8px;font-size:16px}#ux-editor .settings-group summary{padding:12px}#ux-editor .settings-content{padding:12px}#ux-editor .full-button{margin:5px 0}#alarm-section{border:0;background:transparent;margin:0}#alarm-section>.settings-content{padding:0;border:0}#alarm-list .alarm-row{background:#252529;border:1px solid #45454a;border-radius:10px;margin-bottom:8px;padding:10px}#alarm-list .alarm-row strong{font-size:22px}#mt-audio-enable{background:transparent;border:0;text-decoration:underline;color:#e8c38b;font-size:12px;min-height:32px;padding:4px;margin:0 0 6px}#mt-toggle.running{background:#a75c10}#mt-toggle.running:disabled{opacity:.5}
`;
