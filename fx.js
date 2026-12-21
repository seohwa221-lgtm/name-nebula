// 누를 때 터지는 빛 + 떠다니는 빛 씨앗. 두 화면 공통
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const cv=document.createElement('canvas');cv.id='fxlayer';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
const x=cv.getContext('2d'),C=['77,251,224','90,184,255','176,123,255','255,111,216'];
const sprite=C.map(c=>{const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,`rgba(${c},.95)`);r.addColorStop(1,`rgba(${c},0)`);g.fillStyle=r;g.fillRect(0,0,64,64);return s});
let W,H,d,parts=[],rings=[],last=0,running=false;
const size=()=>{d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d};size();addEventListener('resize',size);
const R=Math.random;
const seeds=[...Array(innerWidth<700?14:28)].map(()=>({x:R()*innerWidth,y:R()*innerHeight,v:6+R()*14,p:R()*6.3,s:3+R()*5,c:R()<.7?0:2}));
function burst(px,py,big){const n=big?90:46;for(let i=0;i<n;i++){const a=R()*6.283,v=(R()**.6)*(big?900:560);parts.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:0,m:.6+R()*.8,s:3+R()*(big?11:8),c:i%4})}
 [0,90,180].forEach((delay,i)=>rings.push({x:px,y:py,l:-delay/1000,c:i,r:(big?260:130)*(1+i*.35)}));if(parts.length>500)parts.splice(0,parts.length-500)}
window.__burst=burst;
function frame(t){if(document.hidden){running=false;return}
 const dt=Math.min(.05,(t-last)/1000||.016);last=t;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
 const ov=document.getElementById('ov');
 for(const s of ov&&!ov.hidden?[]:seeds){s.y-=s.v*dt;s.p+=dt;s.x+=Math.sin(s.p*.7)*10*dt;if(s.y<-30){s.y=H+30;s.x=R()*W}
  x.globalAlpha=.25+.2*Math.sin(s.p*2);x.drawImage(sprite[s.c],s.x-s.s*2,s.y-s.s*2,s.s*4,s.s*4);
  x.strokeStyle=`rgba(${C[s.c]},.55)`;x.lineWidth=.7;x.beginPath();for(let k=0;k<5;k++){const a=Math.PI/2+(k-2)*.45+Math.sin(s.p+k)*.12;x.moveTo(s.x,s.y);x.quadraticCurveTo(s.x+Math.cos(a)*s.s*2,s.y+Math.sin(a)*s.s,s.x+Math.cos(a)*s.s*2.6,s.y+Math.sin(a)*s.s*3)}x.stroke()}
 parts=parts.filter(p=>(p.l+=dt)<p.m);for(const p of parts){const k=1-p.l/p.m,drag=Math.pow(.05,dt);p.vx*=drag;p.vy=p.vy*drag+40*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x.globalAlpha=k;const z=p.s*(1+k);x.drawImage(sprite[p.c],p.x-z,p.y-z,z*2,z*2)}
 rings=rings.filter(r=>(r.l+=dt)<.7);for(const r of rings){if(r.l<0)continue;const k=r.l/.7,e=1-(1-k)**3;x.globalAlpha=1-k;x.strokeStyle=`rgb(${C[r.c]})`;x.lineWidth=5*(1-k)+.5;x.beginPath();x.arc(r.x,r.y,8+e*r.r,0,6.3);x.stroke()}
 x.globalAlpha=1;requestAnimationFrame(frame)}
const start=()=>{if(!running){running=true;requestAnimationFrame(frame)}};start();document.addEventListener('visibilitychange',start);
function hit(el,e){const b=el.getBoundingClientRect(),key=!e.clientX&&!e.clientY;burst(key?b.left+b.width/2:e.clientX,key?b.top+b.height/2:e.clientY,el.matches('#toGlobe,#back,#warp,#old,#go,#play'));start()}
addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('button,a,summary');if(el)hit(el,e)},true);
addEventListener('change',e=>{if(e.target.tagName==='SELECT')hit(e.target,{})},true);
})();
