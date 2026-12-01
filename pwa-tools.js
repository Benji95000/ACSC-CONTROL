(() => {
  const url = 'https://benji95000.github.io/ACSC-CONTROL/';
  let promptEvent = null;
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEvent = e; });
  const init = () => {
    const home = document.querySelector('#home-page');
    if (!home) return;
    const section = document.createElement('section');
    section.style.cssText = 'margin-top:24px;padding:14px;border:1px solid var(--border,#34343a);border-radius:12px;display:grid;gap:10px';
    section.innerHTML = `<h3>Installation et partage</h3><button type="button" data-install>Installer l’application</button><button type="button" data-share>Partager l’application</button><button type="button" data-qr>Afficher le QR code</button><div data-info hidden role="status"></div><div data-code hidden style="text-align:center"><img src="share-qr.png" alt="QR code de partage ACSC CONTROL" style="width:220px;max-width:100%;height:auto"><p style="overflow-wrap:anywhere">${url}</p></div>`;
    home.append(section);
    const get = name => section.querySelector('[data-'+name+']');
    section.querySelectorAll('button').forEach(b => b.style.cssText='padding:12px;border:1px solid var(--border,#34343a);border-radius:8px;background:var(--surface,#29292e);color:var(--text,#fff);font-size:15px;cursor:pointer');
    get('install').style.background='var(--primary,#e52535)';
    const info = msg => {get('info').textContent=msg;get('info').hidden=false;};
    const refresh = () => {get('install').hidden=installed();};
    refresh();
    window.addEventListener('appinstalled', () => {promptEvent=null;get('install').hidden=true;});
    matchMedia('(display-mode: standalone)').addEventListener('change',refresh);
    get('install').onclick=async () => {
      if(promptEvent){const e=promptEvent;promptEvent=null;try{await e.prompt();const choice=await e.userChoice;if(choice.outcome==='accepted')get('install').hidden=true;}catch{info('Utilisez le menu du navigateur pour installer l’application.');}return;}
      info(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'Dans Safari, appuyez sur Partager, puis Sur l’écran d’accueil et Ajouter.':'Ouvrez le menu du navigateur, puis Installer l’application ou Ajouter à l’écran d’accueil.');
    };
    get('share').onclick=async()=>{
      if(navigator.share){try{await navigator.share({title:'ACSC CONTROL',url});return;}catch(e){if(e.name==='AbortError')return;}}
      try{await navigator.clipboard.writeText(url);info('Lien copié !');}catch{info('Lien à partager : '+url);}
    };
    get('qr').onclick=()=>{get('code').hidden=!get('code').hidden;get('qr').textContent=get('code').hidden?'Afficher le QR code':'Masquer le QR code';};
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
