(()=>{
 const root=document.documentElement,button=document.querySelector('.themeButton');
 const key='aigeo.display',systeme=matchMedia('(prefers-color-scheme: dark)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let end;
 function paint(mode,animate=false){
  if(animate&&root.dataset.theme!==mode&&!reduced.matches){
   clearTimeout(end);
   root.classList.add('changing');void document.body.offsetWidth;
   end=setTimeout(()=>root.classList.remove('changing'),210);
  }
  root.dataset.theme=root.dataset.mode=mode;root.style.colorScheme=mode;
  const dark=mode==='dark';
  button.querySelector('use').setAttribute('href',dark?'#i-Sun':'#i-Moon');
  button.title=dark?'Revenir au mode clair':'Passer en mode sombre';
  button.setAttribute('aria-label',button.title);
  button.classList.add('loaded')
 }
 function sync(){
  let choix=null;try{choix=localStorage.getItem(key)}catch{}
  paint(['dark','light'].includes(choix)?choix:systeme.matches?'dark':'light')
 }
 paint(root.dataset.theme);
 button.addEventListener('click',()=>{
  const mode=root.dataset.theme==='dark'?'light':'dark';
  paint(mode,true);try{localStorage.setItem(key,mode)}catch{}
 });
 systeme.addEventListener('change',sync);
 window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
 window.addEventListener('storage',e=>{if(e.key===key)sync()})
})();

(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const icon=n=>'<svg class="icon" aria-hidden="true"><use href="#i-'+n+'"></use></svg>';
 const button=$('.mobilemenu'),menu=$('#mobilenav'),topbar=$('#header');
 if(document.body.classList.contains('innerPage')){
  const toggle=open=>{
   button.setAttribute('aria-expanded',String(open));
   button.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
   button.innerHTML=icon(open?'X':'Menu');menu.hidden=!open;
  };
  button.onclick=()=>toggle(menu.hidden);menu.onclick=()=>toggle(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){toggle(false);button.focus({preventScroll:true})}});
  for(const name of ['focusin','pointerdown'])document.addEventListener(name,e=>{if(!menu.hidden&&!topbar.contains(e.target))toggle(false)});
  matchMedia('(min-width:951px)').addEventListener('change',()=>toggle(false));
  const openSection=()=>{
   const block=document.getElementById(location.hash.slice(1));
   if(block?.matches('details'))block.open=true
  };
  openSection();window.addEventListener('hashchange',openSection);
  for(const a of all('.mobileToc a'))a.addEventListener('click',()=>{$('.mobileToc').open=false});
 }
 if($('#findGuide')){
  const input=$('#findGuide'),rows=all('.library .readRow'),tabs=all('[data-filter]');
  const simple=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim();
  let selected='Tous';
  const update=()=>{
   const words=simple(input.value).split(/\s+/);let count=0;
   for(const row of rows){
    const show=(selected==='Tous'||row.dataset.category===selected)&&words.every(w=>simple(row.textContent).includes(w));
    row.hidden=!show;if(show)count++
   }
   tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===selected)));
   $('#guideCount').textContent=count+' guide'+(count===1?'':'s');$('.empty').hidden=count>0;
  };
  tabs.forEach(b=>b.onclick=()=>{selected=b.dataset.filter;update()});
  input.oninput=update;$('#resetGuide').onclick=()=>{input.value='';selected='Tous';update();input.focus()};
 }
 const demande=$('form#demande');
 if(demande){
  const topic=$('#topic'),etat=$('#etatEnvoi'),params=new URLSearchParams(location.search);
  const services={crm:'Création de CRM',site:'Site internet','fiche-google':'Fiche Google',videos:'Vidéos courtes',formations:'Formation IA',briefs:'Briefs créatifs'};
  const sujets={audit:'L’audit à 149 €',expert:'Un projet de correction',commerce:'Commerce ou artisan en Alsace'};
  const service=Object.hasOwn(services,params.get('service'))&&services[params.get('service')];
  const cle=params.get('sujet')||params.get('offre'),sujet=Object.hasOwn(sujets,cle)&&sujets[cle];
  if(service)topic.add(new Option(service,service,true,true));
  else if(sujet)topic.value=sujet;
  const scan=(params.get('scan')||'').slice(0,200),site=(params.get('site')||'').slice(0,300),choix=(params.get('choix')||'').slice(0,160);
  const contexte=[choix&&'Formule choisie : '+choix,site&&'Site testé : '+site,scan&&'Test : '+scan].filter(Boolean);
  if(contexte.length){$('#contexte').textContent='Joint à votre message · '+contexte.slice(0,site&&scan?-1:undefined).join(' · ');$('#contexte').hidden=false}
  demande.onsubmit=async e=>{
   e.preventDefault();
   const bouton=demande.querySelector('[type=submit]'),v=n=>demande.elements[n].value.trim();
   if(bouton.disabled)return;
   bouton.disabled=true;etat.hidden=false;etat.dataset.etat='';etat.textContent='Envoi en cours…';
   try{
    const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
     topic:topic.value,brand:v('brand'),email:v('email'),message:[v('message'),contexte.join('\n')].filter(Boolean).join('\n\n'),website:v('officeFax')})});
    if(!r.ok)throw 0;
    etat.dataset.etat='ok';etat.textContent='Votre demande a été envoyée. Nous vous répondrons par email.';demande.reset()
   }catch{
    etat.dataset.etat='erreur';etat.textContent='L’envoi n’a pas abouti. Vos réponses sont conservées à l’écran. Vous pouvez aussi écrire à contact@aigeoconseil.com.'
   }finally{bouton.disabled=false}
  }
 }
 requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add('ready')));
})();


// Arrivée sur un onglet ou une ancre : la zone est centrée si elle tient à l'écran,
// sinon son début est calé sous l'en-tête. Rien ne passe derrière le liseré du haut.
function aigeoCadrer(blocs,siBesoin=false,doux=true){
 const haut=document.querySelector('#header').offsetHeight,ecran=innerHeight-haut;
 const rects=blocs.filter(Boolean).map(b=>b.getBoundingClientRect());
 const y1=Math.min(...rects.map(r=>r.top)),y2=Math.max(...rects.map(r=>r.bottom)),h=y2-y1;
 if(siBesoin&&y1>=haut&&(y2<=innerHeight||(h>ecran&&y1<haut+60)))return;
 const marge=h<=ecran-16?(ecran-h)/2:Math.min(24,Math.max(8,ecran*.03));
 window.scrollTo({top:Math.max(0,scrollY+y1-haut-marge),behavior:doux&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
}
(()=>{
 const cible=hash=>{
  let id='';try{id=decodeURIComponent(hash.slice(1))}catch{}
  return id?document.getElementById(id):null
 };
 const aller=(hash,doux)=>{
  if(['#test-gratuit','#accueil'].includes(hash)&&document.body.matches('.homePage')||hash==='#accueil'){scrollTo({top:0,behavior:doux?'smooth':'instant'});return}
  if(hash==='#audit'&&document.body.matches('.homePage'))return;
  let el=cible(hash);if(!el||el.closest('dialog'))return;
  if(el.id==='offres')el=document.getElementById('tarifs')||el;
  if(el.matches('.homePage section')){
   const contenu=el.querySelector(':scope>.wrap')||el;
   aigeoCadrer([contenu],false,doux)
  }else if(el.matches('form,article,section,details'))aigeoCadrer([el],false,doux);
  else{
   const r=el.getBoundingClientRect(),haut=document.querySelector('#header').offsetHeight;
   scrollTo({top:Math.max(0,scrollY+r.top-haut-28),behavior:doux?'smooth':'instant'})
  }
 };
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href*="#"]');
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target==='_blank')return;
  const u=new URL(a.href);
  if(u.origin!==location.origin||u.pathname!==location.pathname||u.search!==location.search||!u.hash||!cible(u.hash))return;
  if(u.hash==='#audit'&&document.body.matches('.homePage'))return;
  e.preventDefault();
  if(location.hash!==u.hash)history.pushState(null,'',u.hash);
  const el=cible(u.hash);if(el.matches('details'))el.open=true;
  requestAnimationFrame(()=>{
   aller(u.hash,!matchMedia('(prefers-reduced-motion: reduce)').matches);
   if(u.hash==='#test-gratuit')document.querySelector('#landingdomain')?.focus({preventScroll:true});
   else{if(!el.hasAttribute('tabindex'))el.tabIndex=-1;el.focus({preventScroll:true})}
  })
 });
 const arrivee=()=>{if(location.hash)requestAnimationFrame(()=>requestAnimationFrame(()=>aller(location.hash,false)))};
 addEventListener('hashchange',arrivee);
 addEventListener('load',()=>document.fonts.ready.then(arrivee));
})();
