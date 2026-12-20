import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import gsap from 'gsap';
import { objects, universes } from '../data/catalog.js';

const colors = {sun:0xffbf65,mercury:0x96918b,venus:0xd6b47e,earth:0x528eb8,mars:0xbb694b,
  jupiter:0xc6a183,saturn:0xd2bb8d,uranus:0x9bd0d0,neptune:0x587ec3,moon:0xaaa6a0};
const planetSizes = {sun:1.65,mercury:.22,venus:.38,earth:.4,mars:.29,jupiter:.92,saturn:.78,uranus:.54,neptune:.52,moon:.13};
const orbitSizes = {mercury:3.1,venus:5,earth:7.2,mars:9.6,jupiter:14.1,saturn:18.6,uranus:23,neptune:27};

function seeded(seed) {
  return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
}
function surface(id) {
  const canvas = document.createElement('canvas');
  canvas.width=512; canvas.height=256;
  const ctx=canvas.getContext('2d'), random=seeded(id.length*781+id.charCodeAt(0));
  ctx.fillStyle='#'+(colors[id] || 0x999999).toString(16).padStart(6,'0');
  ctx.fillRect(0,0,512,256);
  const banded=['jupiter','saturn','uranus','neptune'].includes(id);
  if (banded) {
    for(let y=0;y<256;y++) {
      const shade=Math.sin(y*.13)*.13+Math.sin(y*.43)*.06;
      ctx.fillStyle=shade>0?'rgba(255,245,225,'+shade+')':'rgba(35,23,20,'+(-shade)+')';
      ctx.fillRect(0,y,512,1);
    }
  }
  for(let i=0;i<14000;i++) {
    const a=random()*.12;
    ctx.fillStyle=random()>.5?'rgba(255,255,255,'+a+')':'rgba(0,0,0,'+a+')';
    const size=banded?random()*2:random()*4;
    ctx.fillRect(random()*512,random()*256,size,size);
  }
  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
}
function glowTexture() {
  const c=document.createElement('canvas'); c.width=c.height=64;
  const x=c.getContext('2d'), g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.25,'rgba(255,255,255,.5)'); g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g;x.fillRect(0,0,64,64);
  return new THREE.CanvasTexture(c);
}
function circle(radius, color=0x777777, opacity=.3) {
  const points=[];
  for(let i=0;i<=160;i++){const a=i/160*Math.PI*2;points.push(new THREE.Vector3(Math.cos(a)*radius,0,Math.sin(a)*radius));}
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color,transparent:true,opacity}));
}

export function mountExplorer(host, universeId, preferences, onSelect) {
  const universe=universes.find(u=>u.id===universeId) || universes[0];
  const entries=objects.filter(o=>o.category===universe.id);
  const canvasHost=document.createElement('div');canvasHost.className='scene-canvas';host.append(canvasHost);
  const labels=document.createElement('div');labels.className='scene-labels';host.append(labels);
  let renderer;
  try { renderer=new THREE.WebGLRenderer({antialias:preferences.quality!=='Low',alpha:true,powerPreference:'low-power'}); }
  catch { return fallback(); }
  function fallback() {
    canvasHost.innerHTML='<div class="scene-fallback"><p>3D rendering is unavailable. Choose an object to explore its data.</p></div>';
    const list=canvasHost.querySelector('.scene-fallback');
    entries.forEach(o=>{const b=document.createElement('button');b.className='outline-button';b.textContent=o.name;b.onclick=()=>onSelect(o.id);list.append(b);});
    return {destroy(){canvasHost.remove();labels.remove();},reset(){},zoom(){},focus(){}};
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio,preferences.quality==='High'?2:preferences.quality==='Low'?1:1.5));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  canvasHost.append(renderer.domElement);
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(48,1,.1,250);
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true; controls.dampingFactor=.07;controls.minDistance=2;controls.maxDistance=100;
  scene.add(new THREE.AmbientLight(0xffffff,1.15));
  const light=new THREE.DirectionalLight(0xffffff,2.2);light.position.set(-10,15,12);scene.add(light);
  const random=seeded(13579), glow=glowTexture(), selectable=[], tagList=[];
  const starPos=[];
  for(let i=0;i<(preferences.quality==='Low'?900:2600);i++){
    const r=45+random()*95, a=random()*Math.PI*2, y=(random()-.5)*2, k=Math.sqrt(1-y*y);
    starPos.push(r*k*Math.cos(a),r*y,r*k*Math.sin(a));
  }
  const starsGeo=new THREE.BufferGeometry();starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));
  scene.add(new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xd3d3d3,size:.15,sizeAttenuation:true,transparent:true,opacity:.75})));
  const textureLoader=new THREE.TextureLoader();
  const sceneObjects=new Map();
  function register(o,mesh,anchor=mesh) {
    mesh.userData.objectId=o.id; selectable.push(mesh); sceneObjects.set(o.id,mesh);
    const b=document.createElement('button');b.className='object-label';b.textContent=o.name;
    b.onclick=()=>onSelect(o.id);b.ondblclick=(e)=>{e.preventDefault();focus(o.id);};
    labels.append(b);tagList.push({button:b,anchor});
  }
  function sphere(o,r,position) {
    const map=surface(o.id);
    if(o.id==='earth') {
      textureLoader.load('/assets/textures/earth.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;mat.map?.dispose();mat.map=t;mat.needsUpdate=true;});
    }
    const mat=o.id==='sun'?new THREE.MeshBasicMaterial({map}):new THREE.MeshStandardMaterial({map,roughness:.9});
    const m=new THREE.Mesh(new THREE.SphereGeometry(r,32,24),mat);m.position.copy(position);scene.add(m);return m;
  }
  if(universe.id==='solar') {
    entries.forEach((o,i)=>{
      if(o.id==='asteroids'||o.id==='comets') return;
      let pos=new THREE.Vector3();
      if(o.id==='moon') pos.set(7.9,0,1.1);
      else if(o.id!=='sun') {
        const r=orbitSizes[o.id], a=[0,.7,2.4,.1,3.3,1.5,4.3,2.9,5.5][i] || i;
        pos.set(r*Math.cos(a),0,r*Math.sin(a));scene.add(circle(r));
      }
      const m=sphere(o,planetSizes[o.id],pos);register(o,m);
      if(o.id==='sun'){
        const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xffb963,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));
        s.scale.set(7,7,1);scene.add(s);
      }
      if(o.id==='saturn'){
        const ring=new THREE.Mesh(new THREE.RingGeometry(1.05,1.65,64),new THREE.MeshBasicMaterial({color:0xbcae94,side:THREE.DoubleSide,transparent:true,opacity:.75}));
        ring.rotation.x=Math.PI/2.5; m.add(ring);
      }
    });
    const belt=[];
    for(let i=0;i<1100;i++){const a=random()*Math.PI*2,r=11+random()*1.5;belt.push(Math.cos(a)*r,(random()-.5)*.45,Math.sin(a)*r);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(belt,3));
    scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0x99948b,size:.065})));
    const asteroid=entries.find(o=>o.id==='asteroids');
    const am=sphere(asteroid,.17,new THREE.Vector3(11.8,0,2));register(asteroid,am);
    const comet=entries.find(o=>o.id==='comets');
    const cm=sphere(comet,.17,new THREE.Vector3(-20,1,11));register(comet,cm);
    const tail=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xdde5ec,transparent:true,opacity:.6,depthWrite:false}));
    tail.position.set(-18,1,12);tail.scale.set(4,1,1);scene.add(tail);
  } else {
    entries.forEach((o,i)=>{
      const pos=new THREE.Vector3((i-(entries.length-1)/2)*8,0,(i%2?1:-1)*2);
      let mesh;
      if(['galaxies','nebulae','structures','deep','observable'].includes(universe.id)) {
        const group=new THREE.Group();group.position.copy(pos);scene.add(group);
        const verts=[];
        const count=universe.id==='galaxies'?1900:1000;
        for(let j=0;j<count;j++){
          const r=random()*3.1,a=r*2.4+(j%3)*Math.PI*2/3+(random()-.5)*.6;
          verts.push(r*Math.cos(a), (random()-.5)*(.12+(.3/(r+.2))),r*Math.sin(a));
        }
        const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
        const cloud=new THREE.Points(geo,new THREE.PointsMaterial({color:0xd9d9d9,size:.065,map:glow,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));
        group.add(cloud);group.rotation.z=.32;group.rotation.x=.4;
        mesh=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),new THREE.MeshBasicMaterial({color:0xe1d9cc}));group.add(mesh);
      } else if(universe.id==='blackholes') {
        mesh=new THREE.Mesh(new THREE.SphereGeometry(.85,32,24),new THREE.MeshBasicMaterial({color:0x000000}));mesh.position.copy(pos);scene.add(mesh);
        for(let j=0;j<12;j++){
          const ring=new THREE.Mesh(new THREE.RingGeometry(1.0+j*.12,1.09+j*.12,80),new THREE.MeshBasicMaterial({color:j%3?0xb3a08b:0xf1ddc4,transparent:true,opacity:.72-j*.035,side:THREE.DoubleSide}));
          ring.rotation.x=Math.PI/2.8;mesh.add(ring);
        }
      } else {
        mesh=sphere(o,universe.id==='stars'?1.25:1.05,pos);
      }
      register(o,mesh);
    });
  }
  const distance=universe.id==='solar'?52:Math.max(17,entries.length*6);
  const initial=new THREE.Vector3(distance*.22,distance*.53,distance*.85);
  camera.position.copy(initial);controls.target.set(0,0,0);controls.update();
  function reset(){gsap.to(camera.position,{x:initial.x,y:initial.y,z:initial.z,duration:.65});gsap.to(controls.target,{x:0,y:0,z:0,duration:.65});}
  function zoom(direction){
    const v=camera.position.clone().sub(controls.target).multiplyScalar(direction>0?.75:1.33).add(controls.target);
    gsap.to(camera.position,{x:v.x,y:v.y,z:v.z,duration:.35});
  }
  function focus(id) {
    const m=sceneObjects.get(id);if(!m)return;
    const p=m.getWorldPosition(new THREE.Vector3()), v=camera.position.clone().sub(controls.target).normalize().multiplyScalar(5).add(p);
    gsap.to(controls.target,{x:p.x,y:p.y,z:p.z,duration:.65});
    gsap.to(camera.position,{x:v.x,y:v.y,z:v.z,duration:.65});
  }
  const ray=new THREE.Raycaster(), pointer=new THREE.Vector2();let down=null;
  function pick(e){
    if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)return;
    const rect=renderer.domElement.getBoundingClientRect();
    pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);
    ray.setFromCamera(pointer,camera);
    const hit=ray.intersectObjects(selectable,false)[0];
    if(hit){if(e.type==='dblclick')focus(hit.object.userData.objectId);else onSelect(hit.object.userData.objectId);}
  }
  renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};});
  renderer.domElement.addEventListener('click',pick);
  renderer.domElement.addEventListener('dblclick',pick);
  function resize(){
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);
  }
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  let frame,dead=false;
  const v=new THREE.Vector3();
  function render(){
    if(dead)return;
    frame=requestAnimationFrame(render);
    if(document.hidden||!host.offsetParent)return;
    controls.update();
    tagList.forEach(({button,anchor})=>{
      anchor.getWorldPosition(v);v.y+=.65;v.project(camera);
      button.hidden=v.z>1||v.x<-.95||v.x>.95||v.y<-.9||v.y>.9;
      button.style.left=(v.x*.5+.5)*100+'%';button.style.top=(-v.y*.5+.5)*100+'%';
    });
    renderer.render(scene,camera);
  }
  render();
  return {reset,zoom,focus,destroy(){
    dead=true;cancelAnimationFrame(frame);observer.disconnect();controls.dispose();
    scene.traverse(o=>{o.geometry?.dispose();if(o.material){const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{m.map?.dispose();m.dispose();});}});
    glow.dispose();renderer.dispose();canvasHost.remove();labels.remove();
  }};
}
