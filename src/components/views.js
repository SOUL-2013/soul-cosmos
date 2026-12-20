import { icon, logo } from './icons.js';
import { objects, universes, missions, discoveries, concepts, guides, planetHistory } from '../data/catalog.js';

export const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const action = (name,label,cls='outline-button',ico='') => '<button class="'+cls+'" data-action="'+name+'">'+(ico?icon(ico):'')+label+'</button>';
const route = (path,label,cls='') => '<a class="'+cls+'" href="#/'+path+'" data-route="'+path+'">'+label+'</a>';
export function header(active='home') {
  const nav=[['explore','Explore'],['discoveries','Discoveries'],['missions','Missions'],['gallery','Gallery'],['guide','Learning'],['about','About']];
  return '<header class="site-header '+(active==='home'?'over-hero':'')+'"><div class="header-inner">'+
    route('home',logo(43)+'<span class="wordmark"><b>SOUL</b> COSMOS<small>BY SOUL LABS</small></span>','brand')+
    '<nav class="desktop-nav" aria-label="Main navigation">'+nav.map(([id,label])=>route(id,label,active===id?'active':'')).join('')+'</nav>'+
    '<div class="header-actions"><button class="icon-button" data-action="search" aria-label="Search" title="Search (Ctrl+K)">'+icon('search')+'</button>'+
    '<button class="icon-button collection-button" data-action="collection" aria-label="Discovery collection" title="Discovery collection">'+icon('bookmark')+'</button>'+
    '<button class="icon-button" data-action="settings" aria-label="Settings" title="Settings">'+icon('settings')+'</button>'+
    '<button class="icon-button mobile-menu" data-action="menu" aria-label="Open navigation">'+icon('menu')+'</button></div></div></header>';
}
export const slides=[
  {id:'carina',title:'Carina Nebula',credit:'JWST · NASA / ESA / CSA / STScI',image:'/assets/backgrounds/carina.jpg'},
  {id:'andromeda',title:'Andromeda Galaxy',credit:'NASA / JPL-Caltech',image:'/assets/galaxies/andromeda.jpg'},
  {id:'orion',title:'Orion Nebula',credit:'NASA / JPL-Caltech',image:'/assets/nebulae/orion.jpg'},
  {id:'earth',title:'Earth',credit:'NASA / Apollo 17 crew',image:'/assets/planets/earth.jpg'},
  {id:'crab',title:'Crab Nebula',credit:'NASA / JPL-Caltech',image:'/assets/nebulae/crab.jpg'}
];
export function home(index=0) {
  const s=slides[index];
  return header('home')+'<main><section class="hero luxury-hero '+(index?'photo-hero':'')+'" aria-label="SOUL COSMOS introduction">'+
    (index?'<div class="hero-image" style="background-image:url('+s.image+')"></div><div class="hero-shade"></div>':'<div class="orbital-sky"></div><div class="orbital-art" role="img" aria-label="Decorative illustration of a luminous ringed planet"></div>')+
    '<div class="hero-content"><div class="eyebrow"><span class="line"></span>A NEW PERSPECTIVE ON THE UNIVERSE</div>'+
    '<h1>Explore the universe.<br><span>Discover its stories.</span></h1>'+
    '<p>Journey through planets, stars, galaxies, distant worlds, and the history of space exploration.</p>'+
    '<div class="hero-actions">'+route('explore','EXPLORE THE UNIVERSE '+icon('arrow',19),'primary-button')+
    '<button class="outline-button" data-action="random">DISCOVER SOMETHING NEW '+icon('spark',18)+'</button></div></div>'+
    '<div class="hero-bottom"><button class="scroll-cue" data-action="scroll">'+icon('down',17)+'<span>SCROLL TO EXPLORE</span></button>'+
    '<div class="image-caption"><div class="caption-copy"><span class="micro">'+(index?'FEATURED OBSERVATION':'SOUL COSMOS')+'</span><strong>'+(index?s.title:'Orbital study')+'</strong><small>'+(index?s.credit:'Decorative illustration')+'</small></div>'+
    '<div class="slide-controls"><span class="slide-count">'+String(index+1).padStart(2,'0')+' <i>/</i> 05</span>'+
    '<button class="icon-button" data-action="slide-prev" aria-label="Previous image">'+icon('back',17)+'</button>'+
    '<button class="icon-button" data-action="slide-next" aria-label="Next image">'+icon('arrow',17)+'</button></div></div></div></section>'+
    '<section class="home-atlas" id="atlas"><div class="section-top"><div><div class="eyebrow"><span class="line"></span>THE CELESTIAL ATLAS</div><h2>Choose a direction.</h2></div>'+
    route('explore','View all universes '+icon('arrow',18),'text-link')+'</div><div class="feature-grid">'+
    [universes[0],universes[3],universes[4]].map(universeCard).join('')+'</div></section></main>';
}
function visual(image,kind='orbit') {
  return image?'<img src="'+image+'" alt="" loading="lazy">':'<div class="abstract-visual">'+icon(kind,64)+'</div>';
}
function universeCard(u,i=0) {
  return '<a class="universe-card" href="#/explore/'+u.id+'" data-route="explore/'+u.id+'"><div class="card-visual">'+visual(u.image)+'</div>'+
    '<div class="card-overlay"><span class="micro">UNIVERSE '+String(i+1).padStart(2,'0')+'</span><h3>'+u.name+'</h3><p>'+u.description+'</p>'+
    '<span class="card-go">Explore '+icon('arrow',17)+'</span></div></a>';
}
function heading(kicker,title,desc) {
  return '<div class="page-heading"><div class="eyebrow"><span class="line"></span>'+kicker+'</div><h1>'+title+'</h1><p>'+desc+'</p></div>';
}
export function explore() {
  return header('explore')+'<main class="page-shell">'+heading('UNIVERSE ATLAS','Choose your universe','Every world has a story. Where will your journey begin?')+
    '<div class="universe-grid">'+universes.map(universeCard).join('')+'</div></main>';
}
export function scenePage(id) {
  const u=universes.find(x=>x.id===id)||universes[0];
  return '<main class="explorer-page"><div id="scene-host"></div><div class="scene-top">'+
    route('home',logo(38)+'<span class="wordmark"><b>SOUL</b> COSMOS</span>','brand')+
    '<div class="scene-title"><span class="micro">UNIVERSE EXPLORER</span><strong>'+u.name+'</strong></div>'+
    '<div class="scene-actions">'+route('explore',icon('back',17)+' Back','small-button')+
    '<button class="icon-button" data-action="fullscreen" aria-label="Toggle fullscreen">'+icon('full')+'</button></div></div>'+
    '<div class="scene-bottom"><div class="scene-help"><span class="micro">INTERACTION GUIDE</span><span>Drag to rotate · Scroll to zoom · Select an object</span><small>Illustrative scale and spacing</small></div>'+
    '<div class="scene-controls"><button class="icon-button" data-action="zoom-out" aria-label="Zoom out">'+icon('minus')+'</button>'+
    '<button class="icon-button" data-action="zoom-in" aria-label="Zoom in">'+icon('plus')+'</button>'+
    '<button class="icon-button" data-action="camera-reset" aria-label="Reset camera">'+icon('reset')+'</button>'+
    '<button class="small-button" data-action="scene-list">Objects '+icon('chevron',16)+'</button></div></div></main>';
}
export function discoveryPage() {
  return header('discoveries')+'<main class="page-shell">'+heading('RESEARCH NOTES','Discoveries','A curated record of observations and milestones in astronomy.')+
    '<div class="notice">Curated archive · Reviewed December 2026 · No live news feed</div><div class="discovery-list">'+
    discoveries.map((d,i)=>{const o=objects.find(x=>x.id===d.object);return '<article class="discovery-row"><span class="row-number">'+String(i+1).padStart(2,'0')+'</span>'+
      '<div class="discovery-image">'+visual(o?.image)+'</div><div><div class="micro">'+d.type+' · '+d.date+'</div><h2>'+d.title+'</h2><p>'+d.text+'</p></div>'+
      '<button class="icon-button" data-object="'+d.object+'" aria-label="Read '+esc(d.title)+'">'+icon('arrow')+'</button></article>';}).join('')+'</div>'+
    '<div class="section-top tools-heading"><div><div class="eyebrow"><span class="line"></span>EXPLORATION TOOLS</div><h2>Put scale in perspective.</h2></div></div>'+
    '<div class="tool-row">'+action('compare','Compare planets','outline-button','orbit')+action('scale','Universe scale','outline-button','spark')+
    route('about','Cosmology & sources '+icon('arrow',17),'outline-button')+'</div></main>';
}
export function missionPage() {
  const ordered=[0,1,2,3,5,4,6,7,8,9,10,11].map(i=>missions[i]);
  return header('missions')+'<main class="page-shell">'+heading('SPACE HISTORY','Mission timeline','Follow the milestones, people and missions that expanded our view of space.')+
    '<div class="timeline">'+ordered.map((m,i)=>'<details class="timeline-item"><summary><span class="timeline-dot"></span><span class="timeline-date">'+m.date+'</span><span><strong>'+m.name+'</strong><small>'+m.org+' · '+m.objective+'</small></span>'+icon('chevron',18)+'</summary>'+
    '<div class="timeline-detail">'+(m.image?'<img src="'+m.image+'" alt="" loading="lazy">':'')+'<p>'+m.description+'</p><a class="text-link" href="'+m.source+'" target="_blank" rel="noreferrer">Mission source '+icon('external',15)+'</a></div></details>').join('')+'</div>'+
    '<section class="reading-section"><h2>People behind the missions</h2><p>Neil Armstrong and Buzz Aldrin walked on the Moon on Apollo 11. Yuri Gagarin became the first human in space in 1961. Kalpana Chawla flew aboard the Space Shuttle on STS-87 and STS-107.</p>'+
    '<p>Explore the work of <a href="https://www.nasa.gov/" target="_blank" rel="noreferrer">NASA</a>, <a href="https://www.isro.gov.in/" target="_blank" rel="noreferrer">ISRO</a>, <a href="https://www.esa.int/" target="_blank" rel="noreferrer">ESA</a> and <a href="https://global.jaxa.jp/" target="_blank" rel="noreferrer">JAXA</a>.</p></section></main>';
}
export function galleryItems() {
  return [...objects.filter(o=>o.image).map(o=>({id:o.id,name:o.name,image:o.image,credit:o.credit||'NASA',source:o.source,category:
    ({solar:o.type==='Natural satellite'?'Moons':'Planets',stars:'Stars',galaxies:'Galaxies',nebulae:'Nebulae',blackholes:'Black holes',history:o.id==='webb'?'Telescopes':'Space missions',exoplanets:'Planets',deep:'Deep space',observable:'Deep space'})[o.category]||'Deep space'})),
    {id:'aldrin',name:'Buzz Aldrin on the Moon',image:'/assets/missions/aldrin.jpg',credit:'NASA / Neil Armstrong',category:'Astronauts',source:'https://www.nasa.gov/mission/apollo-11/'},
    {id:'hubble',name:'Hubble Space Telescope',image:'/assets/missions/hubble.jpg',credit:'NASA',category:'Telescopes',source:'https://science.nasa.gov/mission/hubble/'}];
}
export function galleryPage() {
  return header('gallery')+'<main class="page-shell">'+heading('IMAGE ARCHIVE','Cosmic gallery','Explore a credited collection of astronomical observations and artist concepts.')+
    '<div class="gallery-toolbar"><label class="search-field">'+icon('search',18)+'<input id="gallery-search" placeholder="Search images" aria-label="Search gallery"></label>'+
    '<select id="gallery-filter" aria-label="Filter gallery category">'+['All categories','Planets','Moons','Stars','Galaxies','Nebulae','Black holes','Deep space','Space missions','Astronauts','Telescopes'].map(c=>'<option>'+c+'</option>').join('')+'</select></div>'+
    '<div id="gallery-grid" class="gallery-grid"></div></main>';
}
export function galleryGrid(query='',category='All categories') {
  const items=galleryItems().filter(o=>(category==='All categories'||o.category===category)&&o.name.toLowerCase().includes(query.toLowerCase()));
  return items.length?items.map(o=>'<button class="gallery-card" data-view-image="'+o.id+'"><img src="'+o.image+'" alt="" loading="lazy"><span><strong>'+o.name+'</strong><small>'+o.category+' · '+o.credit+'</small></span></button>').join(''):'<p class="empty-state">No images match this filter.</p>';
}
export function aboutPage() {
  return header('about')+'<main class="page-shell narrow">'+heading('ABOUT THE PROJECT','About SOUL COSMOS','Explore Every World. Discover Every Story.')+
    '<div class="about-mark">'+logo(90)+'</div><section class="reading-section"><h2>SOUL — Soumadip Orbit Universal Labs</h2>'+
    '<p>SOUL COSMOS is an interactive space exploration experience created to make the universe easier to explore, understand, and appreciate.</p>'+
    '<h2>Sources & acknowledgements</h2><p>Scientific summaries draw on <a href="https://science.nasa.gov/" target="_blank" rel="noreferrer">NASA Science</a>, the <a href="https://exoplanetarchive.ipac.caltech.edu/" target="_blank" rel="noreferrer">NASA Exoplanet Archive</a>, <a href="https://www.esa.int/" target="_blank" rel="noreferrer">ESA</a> and <a href="https://www.isro.gov.in/" target="_blank" rel="noreferrer">ISRO</a>. Image credits appear alongside each observation. Some images are artist concepts, and the 3D scenes use illustrative sizes and distances.</p></section>'+
    '<section class="reading-section"><div class="eyebrow"><span class="line"></span>COSMOLOGY GUIDE</div><h2>Evidence & ideas</h2>'+
    concepts.map(([name,status,desc])=>'<details class="concept"><summary><strong>'+name+'</strong><span class="micro">'+status+'</span></summary><p>'+desc+'</p></details>').join('')+'</section></main>';
}
export function guidePage() {
  return header('guide')+'<main class="page-shell narrow">'+heading('LEARNING CENTRE','Astronomy field guide','Clear explanations for curious explorers, from the solar system to the distant universe.')+
    '<div class="guide-grid">'+guides.map(([title,topic,body],i)=>'<article class="guide-card"><span class="micro">FIELD NOTE '+String(i+1).padStart(2,'0')+' · '+topic+'</span><h2>'+title+'</h2><p>'+body+'</p></article>').join('')+'</div>'+
    '<div class="tool-row">'+action('compare','Compare planets','outline-button','orbit')+action('scale','Universe scale','outline-button','spark')+'</div>'+
    '<p class="source-note">Further reading <a href="https://science.nasa.gov/learning-resources/" target="_blank" rel="noreferrer">NASA Learning Resources ↗</a></p></main>';
}
export function footer() {
  return '<footer class="site-footer"><div class="footer-brand">'+logo(40)+'<div><strong>SOUL COSMOS</strong><small>A SOUL experience</small></div></div>'+
    '<div class="footer-links">'+route('explore','Explore')+route('guide','Learning')+route('about','About & credits')+'</div>'+
    '<div class="footer-credit">SOUMADIP ORBIT UNIVERSAL LABS<br><span>Explore Every World. Discover Every Story.</span></div></footer>';
}
export function objectView(o,saved,related) {
  const history=planetHistory[o.id];
  return '<div class="object-sheet" role="dialog" aria-modal="true" aria-label="'+esc(o.name)+' information">'+
    '<div class="object-nav"><button class="small-button" data-action="back-object">'+icon('back',17)+' Back to exploration</button>'+
    '<button class="icon-button" data-action="bookmark-object" data-id="'+o.id+'" aria-label="'+(saved?'Remove bookmark':'Bookmark object')+'" aria-pressed="'+saved+'">'+icon('bookmark')+'</button>'+
    '<button class="icon-button" data-action="back-object" aria-label="Close object information">'+icon('close')+'</button></div>'+
    '<div class="object-layout"><div class="object-art">'+(o.image?'<img src="'+o.image+'" alt="'+esc(o.name)+'">':'<div class="object-placeholder">'+logo(120)+'<span>Illustrative placeholder</span></div>')+
    '<small>'+esc(o.credit||'Illustrative placeholder')+'</small></div><div class="object-copy"><div class="eyebrow"><span class="line"></span>'+esc(o.type)+'</div>'+
    '<h1>'+esc(o.name)+'</h1><p class="object-intro">'+esc(o.description)+'</p>'+
    (history?'<div class="planet-highlights"><div><span class="micro">FORMATION AGE</span><strong>'+history[2]+'</strong></div><div><span class="micro">DISCOVERY</span><strong>'+history[0]+'</strong></div></div><h2>Discovery & history</h2><p class="object-intro">'+history[1]+'</p><p class="source-note">Formation ages are estimates from the early solar system. A planet’s year is its orbital period around the Sun.</p>':'')+'<h2>Scientific profile</h2>'+
    '<dl class="facts">'+Object.entries(o.facts).map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'+
    (o.temperatureNote?'<h2>Environment</h2><p class="object-intro">'+esc(o.temperatureNote)+'</p>':'')+
    (o.notes?'<p>'+esc(o.notes)+'</p>':'')+'<a class="text-link" href="'+o.source+'" target="_blank" rel="noreferrer">Scientific source '+icon('external',16)+'</a>'+
    '<h2>Related objects</h2><div class="related">'+related.map(r=>'<button class="small-button" data-object="'+r.id+'">'+esc(r.name)+' '+icon('arrow',15)+'</button>').join('')+'</div></div></div></div>';
}
