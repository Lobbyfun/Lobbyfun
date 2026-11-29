// Escritura progresiva al entrar en la sección, con opción de repetir.
export function initTypewriter() {const pre=document.getElementById('mindset-code'),button=document.getElementById('replay-code');if(!pre||!button)return;
const source=pre.cloneNode(true),original=pre.innerHTML,reduce=matchMedia('(prefers-reduced-motion: reduce)');let generation=0,started=false,timer;
const text=source.textContent;pre.setAttribute('aria-label',text);const pieces=Array.from(source.childNodes).map(n=>({text:n.textContent,cls:n.nodeType===1?n.className:null}));let active=false;
function finish(){generation++;clearTimeout(timer);pre.innerHTML=original;pre.style.minHeight='';active=false;}
function play(){if(reduce.matches){finish();return;}const id=++generation;clearTimeout(timer);if(!active)pre.style.minHeight=pre.getBoundingClientRect().height+'px';active=true;pre.replaceChildren();let p=0,k=0;const cursor=document.createElement('span');cursor.className='typing-cursor';cursor.setAttribute('aria-hidden','true');pre.append(cursor);let node=null;
function next(){if(id!==generation)return;if(p>=pieces.length){timer=setTimeout(()=>{if(id===generation)finish();},850);return;}const part=pieces[p];if(k===0){node=part.cls?document.createElement('span'):document.createTextNode('');if(part.cls)node.className=part.cls;pre.insertBefore(node,cursor);}if(k>=part.text.length){p++;k=0;next();return;}const char=part.text[k++];if(part.cls)node.textContent+=char;else node.data+=char;timer=setTimeout(next,char==='\n'?125:38);}
next();}
button.hidden=false;button.addEventListener('click',play);reduce.addEventListener('change',()=>{if(reduce.matches)finish();});if('IntersectionObserver'in window){const obs=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;obs.disconnect();play();}},{threshold:.3});obs.observe(pre);}else play();
}
