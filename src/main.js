import './style.css';
import gsap from 'gsap';
import { objects, universes, missions, discoveries } from './data/catalog.js';
import { icon, logo } from './components/icons.js';
import * as views from './components/views.js';

const app=document.querySelector('#app');
const defaults={quality:'Medium',animation:true,reduced:false,sound:false,contrast:false,education:false};
function read(key,fallback){try{return JSON.parse(localStorage.getItem('soul-'+key))??fallback;}catch{return fallback;}}
function write(key,value){try{localStorage.setItem('soul-'+key,JSON.stringify(value));}catch{}}
let prefs={...defaults,...read('preferences',{})}, bookmarks=read('bookmarks',[]), recent=read('recent',[]), searchHistory=read('search-history',[]);
let base='', objectId=null, scene=null, slide=0, dialog=null, previousFocus=null, sceneGeneration=0, galleryIndex=0, searchIndex=0;
const reduced=()=>prefs.reduced||matchMedia('(prefers-reduced-motion: reduce)').matches||!prefs.animation;
function applyPrefs(){
  document.documentElement.classList.toggle('reduce-motion',reduced());
  document.documentElement.classList.toggle('high-contrast',prefs.contrast);
  write('preferences',prefs);
}
applyPrefs();
function tone(){
  if(!prefs.sound)return;
  try{
    const ctx=new AudioContext(), osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type='sine';osc.frequency.value=520;gain.gain.setValueAtTime(.025,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.12);
    osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.13);osc.onended=()=>ctx.close();
  }catch{}
}
function navigate(path,replace=false){
  closeDialog();tone();
  const isObject=path.includes('/object/');
  history[replace?'replaceState':'pushState']({object:isObject},'', '#/'+path);
  renderRoute();
}
function parseRoute(){
  let path=decodeURIComponent(location.hash.replace(/^#\/?/,'')||'home');
  const [b,id]=path.split('/object/');
  let valid=['home','explore','discoveries','missions','gallery','about','guide'].includes(b)||/^explore\/[a-z]+$/.test(b);
  if(!valid) return {base:'home',id:null};
  return {base:b,id:objects.some(o=>o.id===id)?id:null};
}
function destroyScene(){sceneGeneration++;scene?.destroy();scene=null;}
function renderRoute(){
  const route=parseRoute();
  if(route.base!==base){
    destroyScene();base=route.base;objectId=null;
    document.querySelector('#object-layer')?.remove();document.body.classList.remove('sheet-open');
    const sceneId=base.startsWith('explore/')?base.split('/')[1]:null;
    if(sceneId&&!universes.some(u=>u.id===sceneId)){navigate('explore',true);return;}
    const pages={home:()=>views.home(slide),explore:views.explore,discoveries:views.discoveryPage,missions:views.missionPage,gallery:views.galleryPage,about:views.aboutPage,guide:views.guidePage};
    app.innerHTML=sceneId?views.scenePage(sceneId):(pages[base]||pages.home)();
    if(!sceneId)app.insertAdjacentHTML('beforeend',views.footer());
    window.scrollTo(0,0);
    if(base==='gallery')refreshGallery();
    if(sceneId){
      const generation=sceneGeneration;
      import('./scenes/explorer.js').then(({mountExplorer})=>{
        if(generation!==sceneGeneration)return;
        scene=mountExplorer(document.querySelector('#scene-host'),sceneId,prefs,id=>openObject(id));
      }).catch(error=>{console.error('Explorer could not start',error);const h=document.querySelector('#scene-host');if(h)h.textContent='The 3D scene could not load. Use Objects to browse the catalog. '+error.message;});
    }
  }
  if(route.id!==objectId){
    document.querySelector('#object-layer')?.remove();
    document.body.classList.toggle('sheet-open',!!route.id);
    objectId=route.id;
    if(objectId){
      const o=objects.find(x=>x.id===objectId);
      recent=[objectId,...recent.filter(x=>x!==objectId)].slice(0,30);write('recent',recent);
      const related=objects.filter(x=>x.category===o.category&&x.id!==o.id).slice(0,4);
      const layer=document.createElement('div');layer.id='object-layer';layer.innerHTML=views.objectView(o,bookmarks.includes(o.id),related);
      document.body.append(layer);layer.querySelector('button')?.focus();
    }
  }
  document.title=objectId?objects.find(o=>o.id===objectId).name+' — SOUL COSMOS':(base==='home'?'SOUL COSMOS — Explore Every World':base.split('/').at(-1).replace(/^./,s=>s.toUpperCase())+' — SOUL COSMOS');
}
function openObject(id){
  if(!objects.some(o=>o.id===id))return;
  navigate(base+'/object/'+id,!!objectId);
}
function closeObject(){
  if(history.state?.object)history.back();
  else navigate(base,true);
}
window.addEventListener('popstate',()=>{closeDialog();renderRoute();});
window.addEventListener('hashchange',()=>{closeDialog();renderRoute();});
function refreshGallery(){
  const grid=document.querySelector('#gallery-grid');if(!grid)return;
  grid.innerHTML=views.galleryGrid(document.querySelector('#gallery-search')?.value||'',document.querySelector('#gallery-filter')?.value||'All categories');
}
function modal(title,body,cls=''){
  closeDialog();
  previousFocus=document.activeElement;
  dialog=document.createElement('div');dialog.className='modal-backdrop';dialog.id='dialog-layer';
  dialog.innerHTML='<section class="dialog '+cls+'" role="dialog" aria-modal="true" aria-label="'+views.esc(title)+'">'+
    '<div class="dialog-head"><h2>'+views.esc(title)+'</h2><button class="icon-button" data-action="close-dialog" aria-label="Close dialog">'+icon('close')+'</button></div>'+body+'</section>';
  document.body.append(dialog);dialog.querySelector('input, select, button')?.focus();
}
function closeDialog(){
  if(!dialog)return;
  dialog.remove();dialog=null;
  if(previousFocus?.isConnected)previousFocus.focus();
}
function searchModal(){
  modal('Search the cosmos','<label class="search-field modal-search">'+icon('search')+'<input id="global-search" placeholder="Search worlds, missions, discoveries…" autocomplete="off" aria-label="Search the cosmos"><button class="icon-button" data-action="clear-search" aria-label="Clear search">'+icon('close',16)+'</button></label><div id="search-results"></div>','search-dialog');
  dialog.querySelector('#global-search').focus();searchIndex=0;updateSearch();
}
let results=[];
function updateSearch(){
  const input=document.querySelector('#global-search'), target=document.querySelector('#search-results');if(!input||!target)return;
  const q=input.value.trim().toLowerCase();
  results=q?[...objects.map(o=>({label:o.name,sub:o.type,id:o.id})),
    ...missions.filter(m=>!objects.some(o=>o.name===m.name)).map(m=>({label:m.name,sub:'Mission',route:'missions'})),
    ...discoveries.map(d=>({label:d.title,sub:'Discovery',id:d.object}))]
    .filter(r=>(r.label+' '+r.sub).toLowerCase().includes(q)).slice(0,12):
    [...searchHistory.map(id=>objects.find(o=>o.id===id)).filter(Boolean).map(o=>({label:o.name,sub:'Recent search',id:o.id})),
    ...['earth','trappist','andromeda','webb'].filter(id=>!searchHistory.includes(id)).map(id=>{const o=objects.find(x=>x.id===id);return {label:o.name,sub:o.type,id};})];
  searchIndex=Math.min(searchIndex,Math.max(0,results.length-1));
  target.innerHTML='<div class="micro result-label">'+(q?'RESULTS':'SUGGESTIONS')+'</div>'+
    (results.length?results.map((r,i)=>'<button class="result-item '+(i===searchIndex?'selected':'')+'" data-search-index="'+i+'"><span><strong>'+views.esc(r.label)+'</strong><small>'+views.esc(r.sub)+'</small></span>'+icon('arrow',17)+'</button>').join(''):'<p class="empty-state">No results. Try a planet, galaxy or mission.</p>');
}
function chooseResult(i){
  const r=results[i];if(!r)return;
  if(r.id){searchHistory=[r.id,...searchHistory.filter(x=>x!==r.id)].slice(0,8);write('search-history',searchHistory);openObject(r.id);}
  else navigate(r.route);
}
function settingsModal(){
  const toggle=(key,label,desc)=>'<label class="setting-row"><span><strong>'+label+'</strong><small>'+desc+'</small></span><input type="checkbox" data-pref="'+key+'" '+(prefs[key]?'checked':'')+'></label>';
  modal('Settings','<div class="settings-body"><label class="setting-row"><span><strong>Graphics quality</strong><small>Adjust scene rendering resolution.</small></span><select data-pref="quality">'+['Low','Medium','High'].map(q=>'<option '+(q===prefs.quality?'selected':'')+'>'+q+'</option>').join('')+'</select></label>'+
    toggle('animation','Animation','Enable interface transitions.')+toggle('reduced','Reduced motion','Minimize movement and transitions.')+
    toggle('sound','Sound','Play subtle interface sounds.')+toggle('contrast','High contrast','Increase text and border contrast.')+
    toggle('education','Educational mode','Show additional exploration guidance.')+
    '<div class="tool-row"><button class="small-button" data-action="fullscreen">'+icon('full',16)+' Fullscreen</button><button class="small-button" data-action="reset-prefs">Reset preferences</button></div>'+
    '<button class="text-link plain-button" data-action="about">About SOUL COSMOS '+icon('arrow',16)+'</button></div>');
}
function collectionModal(){
  const list=(ids)=>ids.map(id=>objects.find(o=>o.id===id)).filter(Boolean).map(o=>'<button class="result-item" data-object="'+o.id+'"><span><strong>'+views.esc(o.name)+'</strong><small>'+views.esc(o.type)+'</small></span>'+icon('arrow',16)+'</button>').join('');
  modal('Discovery collection','<div class="collection-body"><div class="micro result-label">BOOKMARKS</div>'+(list(bookmarks)||'<p class="empty-state">Bookmark objects from their scientific profiles.</p>')+
    '<div class="micro result-label">RECENTLY VIEWED</div>'+(list(recent)||'<p class="empty-state">Your recently viewed objects will appear here.</p>')+'</div>');
}
function sceneList(){
  const id=base.split('/')[1];const list=objects.filter(o=>o.category===id);
  modal('Objects in this universe',list.map(o=>'<button class="result-item" data-object="'+o.id+'"><span><strong>'+o.name+'</strong><small>'+o.type+'</small></span>'+icon('arrow',17)+'</button>').join(''));
}
function menuModal(){
  modal('Navigation',[['home','Home'],['explore','Explore'],['discoveries','Discoveries'],['missions','Missions'],['gallery','Gallery'],['guide','Learning'],['about','About']].map(([p,l])=>'<a class="result-item" href="#/'+p+'" data-route="'+p+'">'+l+icon('arrow',17)+'</a>').join('')+
    '<button class="result-item" data-action="collection">Discovery collection '+icon('bookmark',17)+'</button>');
}
function compareModal(){
  const planets=objects.filter(o=>o.type==='Planet');
  const options=planets.map(o=>'<option value="'+o.id+'">'+o.name+'</option>').join('');
  modal('Compare planets','<div class="compare-body"><p>Compare equatorial diameters. Bars are scaled to Jupiter.</p><div class="compare-select"><select id="compare-a" aria-label="First planet">'+options+'</select><select id="compare-b" aria-label="Second planet">'+options+'</select></div><div id="compare-bars"></div></div>');
  dialog.querySelector('#compare-a').value='earth';dialog.querySelector('#compare-b').value='jupiter';updateCompare();
}
function updateCompare(){
  const target=document.querySelector('#compare-bars');if(!target)return;
  const diam={mercury:4879,venus:12104,earth:12756,mars:6792,jupiter:142984,saturn:120536,uranus:51118,neptune:49528};
  target.innerHTML=['a','b'].map(k=>{const id=document.querySelector('#compare-'+k).value,o=objects.find(x=>x.id===id);return '<div class="compare-item"><strong>'+o.name+'</strong><span>'+o.facts.Diameter+'</span><div class="bar"><i style="width:'+diam[id]/142984*100+'%"></i></div></div>';}).join('');
}
function scaleModal(){
  modal('Universe scale','<div class="scale-list"><p>Approximate distances from Earth. Each step spans a very different scale.</p>'+
    [['Moon','384,400 km'],['Sun','150 million km'],['Proxima Centauri','4.24 light-years'],['Andromeda Galaxy','2.5 million light-years']].map(([n,d])=>'<div class="result-item"><strong>'+n+'</strong><small>'+d+'</small></div>').join('')+'</div>');
}
let viewerItems=[];
function imageViewer(id){
  viewerItems=views.galleryItems();galleryIndex=viewerItems.findIndex(x=>x.id===id);if(galleryIndex<0)return;drawViewer();
}
function drawViewer(){
  const o=viewerItems[galleryIndex];if(!o)return;
  modal(o.name,'<div class="viewer-image"><img src="'+o.image+'" alt="'+views.esc(o.name)+'"></div>'+
    '<div class="viewer-meta"><span>'+views.esc(o.credit)+' · '+(galleryIndex+1)+' / '+viewerItems.length+'</span><a href="'+o.source+'" target="_blank" rel="noreferrer">Source '+icon('external',14)+'</a></div>'+
    '<div class="tool-row"><button class="small-button" data-action="image-prev">'+icon('back',16)+' Previous</button><button class="small-button" data-action="image-next">Next '+icon('arrow',16)+'</button><button class="small-button" data-action="viewer-full">'+icon('full',16)+' Fullscreen</button></div>','viewer-dialog');
}
async function fullscreen(el=document.documentElement){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await el.requestFullscreen();}catch{ }
}
function changeSlide(delta){
  slide=(slide+delta+views.slides.length)%views.slides.length;
  const hero=document.querySelector('.hero');if(!hero)return;
  const temp=document.createElement('div');temp.innerHTML=views.home(slide);
  const replacement=temp.querySelector('.hero');hero.replaceWith(replacement);
  if(!reduced())gsap.fromTo(replacement.querySelector('.hero-image'),{opacity:.4},{opacity:1,duration:.5});
}
document.addEventListener('click',e=>{
  const route=e.target.closest('[data-route]');if(route){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();navigate(route.dataset.route);return;}
  const obj=e.target.closest('[data-object]');if(obj){openObject(obj.dataset.object);return;}
  const sr=e.target.closest('[data-search-index]');if(sr){chooseResult(Number(sr.dataset.searchIndex));return;}
  const image=e.target.closest('[data-view-image]');if(image){imageViewer(image.dataset.viewImage);return;}
  const el=e.target.closest('[data-action]');if(!el){if(e.target===dialog)closeDialog();return;}
  const action=el.dataset.action;
  const actions={
    search:searchModal,settings:settingsModal,menu:menuModal,collection:collectionModal,'close-dialog':closeDialog,
    random:()=>openObject(objects[Math.floor(Math.random()*objects.length)].id),
    daily:()=>openObject(objects[Math.floor(Date.now()/86400000)%objects.length].id),
    scroll:()=>document.querySelector('#atlas')?.scrollIntoView({behavior:reduced()?'auto':'smooth'}),
    'slide-prev':()=>changeSlide(-1),'slide-next':()=>changeSlide(1),
    'back-object':closeObject,'zoom-in':()=>scene?.zoom(1),'zoom-out':()=>scene?.zoom(-1),
    'camera-reset':()=>scene?.reset(),'scene-list':sceneList,fullscreen:()=>fullscreen(),
    compare:compareModal,scale:scaleModal,about:()=>navigate('about'),
    'clear-search':()=>{const i=document.querySelector('#global-search');i.value='';searchIndex=0;updateSearch();i.focus();},
    'bookmark-object':()=>{
      const id=el.dataset.id, saved=bookmarks.includes(id);
      bookmarks=saved?bookmarks.filter(x=>x!==id):[id,...bookmarks];write('bookmarks',bookmarks);
      el.setAttribute('aria-pressed',String(!saved));el.setAttribute('aria-label',saved?'Bookmark object':'Remove bookmark');
    },
    'reset-prefs':()=>{prefs={...defaults};applyPrefs();settingsModal();},
    'image-prev':()=>{galleryIndex=(galleryIndex-1+viewerItems.length)%viewerItems.length;drawViewer();},
    'image-next':()=>{galleryIndex=(galleryIndex+1)%viewerItems.length;drawViewer();},
    'viewer-full':()=>fullscreen(dialog.querySelector('.viewer-image'))
  };
  actions[action]?.();
});
document.addEventListener('input',e=>{
  if(e.target.id==='global-search'){searchIndex=0;updateSearch();}
  if(e.target.id==='gallery-search')refreshGallery();
});
document.addEventListener('change',e=>{
  if(e.target.id==='gallery-filter')refreshGallery();
  if(e.target.id?.startsWith('compare-'))updateCompare();
  if(e.target.dataset.pref){
    const k=e.target.dataset.pref;prefs[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;applyPrefs();
    if(k==='quality'&&base.startsWith('explore/')){const id=base;destroyScene();base='';renderRoute();base=id;}
  }
});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchModal();return;}
  if(e.key==='Escape'){if(dialog)closeDialog();else if(objectId)closeObject();return;}
  if(document.activeElement?.id==='global-search'){
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();searchIndex=(searchIndex+(e.key==='ArrowDown'?1:-1)+Math.max(results.length,1))%Math.max(results.length,1);updateSearch();}
    if(e.key==='Enter'){e.preventDefault();chooseResult(searchIndex);}
  }
  if(e.key==='Tab'&&(dialog||objectId)){
    const root=dialog||document.querySelector('#object-layer');
    const focusable=[...root.querySelectorAll('button,a[href],input,select,summary')].filter(x=>!x.disabled);
    if(!focusable.length)return;
    if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus();}
    else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus();}
  }
});
function intro(){
  if(sessionStorage.getItem('soul-intro-seen')||reduced()){renderRoute();return;}
  const overlay=document.createElement('div');overlay.className='intro-screen';document.body.append(overlay);
  overlay.innerHTML='<div class="soul-stage"><div class="soul-halo"></div><div class="soul-flare"></div><div class="soul-signature" aria-label="SOUL"><span>S</span><i class="soul-eclipse"></i><span>UL</span></div><div class="soul-expansion">SOUMADIP ORBIT UNIVERSAL LABS</div><div class="soul-product">PRESENTS <strong>SOUL COSMOS</strong></div></div><div class="soul-progress"><span>Preparing Your Universe...</span><div class="load-track"><i></i></div><small>0%</small></div><button class="small-button skip-intro">Skip intro</button>';
  let finished=false;
  const finish=()=>{if(finished)return;finished=true;sessionStorage.setItem('soul-intro-seen','1');gsap.killTweensOf(overlay);overlay.remove();if(!base)renderRoute();};
  overlay.querySelector('button').onclick=finish;
  const p={n:0};
  gsap.to(p,{n:100,duration:3.2,ease:'power1.inOut',onUpdate:()=>{if(finished)return;overlay.querySelector('small').textContent=Math.round(p.n)+'%';overlay.querySelector('.load-track i').style.width=p.n+'%';},onComplete:()=>{
    if(finished)return;
    renderRoute();
    gsap.to(overlay,{opacity:0,duration:.55,onComplete:finish});
  }});
}
intro();
