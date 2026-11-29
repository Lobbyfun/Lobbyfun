import { createBlueCore } from './geometry.js';

// Control de WebGL, interacción, accesibilidad y ciclo de renderizado.
export function initScene() {
const host=document.getElementById('scene'), status=document.getElementById('status'), hint=document.getElementById('hint'), pause=document.getElementById('pause');
if (!host || !status || !hint || !pause) return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
async function init(){
const T=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setClearColor(0x000000,0);
renderer.domElement.setAttribute('aria-hidden','true');host.insertBefore(renderer.domElement,host.querySelector('.scene-bottom'));
const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,100);camera.position.set(0,.35,7.7);
const { core, center, orbital } = createBlueCore(T, scene);
let dragging=false,lastX=0,lastY=0,rx=.2,ry=.3,px=0,py=0,paused=reduced.matches,visible=true,previous=0,contextLost=false;
const canvas=renderer.domElement;
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();px=(e.clientX-b.left)/b.width-.5;py=(e.clientY-b.top)/b.height-.5;if(dragging){ry+=(e.clientX-lastX)*.008;rx=Math.max(-1.3,Math.min(1.3,rx+(e.clientY-lastY)*.008));lastX=e.clientX;lastY=e.clientY;if(paused)draw();}});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>dragging=false);
canvas.addEventListener('pointerleave',()=>{px=0;py=0;});
function draw(){if(contextLost)return;core.rotation.set(rx,ry,0);center.rotation.z=ry*.5;orbital.rotation.y=ry*.18;orbital.rotation.z=rx*.3;camera.position.x+=(px*.45-camera.position.x)*.1;camera.position.y+=(.35-py*.35-camera.position.y)*.1;camera.lookAt(0,0,0);renderer.render(scene,camera);}
function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=w/h<.95?9.4:7.7;camera.updateProjectionMatrix();draw();}
new ResizeObserver(size).observe(host);size();
function animate(now){const dt=previous?Math.min((now-previous)/1000,.05):0;previous=now;if(visible&&!document.hidden){if(!paused&&!dragging)ry+=dt*.21;draw();}}
function loop(){renderer.setAnimationLoop(!contextLost&&!paused&&visible&&!document.hidden?animate:null);previous=0;draw();}
function sync(){pause.textContent=paused?'Reproducir':'Pausar';pause.setAttribute('aria-pressed',String(paused));loop();}
pause.addEventListener('click',()=>{paused=!paused;sync();});reduced.addEventListener('change',e=>{paused=e.matches;sync();});
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;loop();}).observe(host);document.addEventListener('visibilitychange',loop);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true;renderer.setAnimationLoop(null);host.classList.remove('ready');canvas.hidden=true;status.textContent='Modo estático';hint.textContent='WebGL no disponible';pause.hidden=true;});
host.classList.add('ready');status.textContent='WebGL / 3D';hint.textContent='Arrastra para rotar · Movimiento automático';pause.hidden=false;sync();
}
init().catch(()=>{host.classList.remove('ready');const c=host.querySelector('canvas');if(c)c.remove();status.textContent='Modo estático';hint.textContent='El contenido sigue disponible';});
}
