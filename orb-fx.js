/* Efeitos do globo SMART BUSINESS: rede de ícones, pulsos, ondas, anéis HUD, faíscas e som (Canvas 2D + WebAudio, gratuito) */
(function(){
var orb=document.querySelector(".orb");if(!orb)return;
var d=document,RM=matchMedia("(prefers-reduced-motion:reduce)").matches,mob=innerWidth<720,TAU=Math.PI*2,PI=Math.PI;
if(getComputedStyle(orb).position==="static")orb.style.position="relative";
var vis=orb.parentNode;if(getComputedStyle(vis).position==="static")vis.style.position="relative";
var cv=d.createElement("canvas");cv.id="orbfx";cv.setAttribute("aria-hidden","true");orb.insertBefore(cv,orb.firstChild);
var x=cv.getContext("2d"),S=300,cx=150,cy=150,t=0;
function fit(){var r=orb.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,mob?1.5:2);S=Math.max(120,Math.min(r.width,r.height));cv.width=r.width*k;cv.height=r.height*k;cx=r.width/2;cy=r.height/2;x.setTransform(k,0,0,k,0,0);if(RM)frame(0)}
/* ícones (espaço -1..1) */
var IC=[
function(c){[.3,.6,.9].forEach(function(r){c.beginPath();c.arc(0,.55,r,-2.36,-.78);c.stroke()});c.beginPath();c.arc(0,.55,.1,0,TAU);c.fill()},
function(c){c.strokeRect(-.8,-.55,1.6,1.05);c.beginPath();c.moveTo(-.4,.8);c.lineTo(.4,.8);c.stroke();c.beginPath();c.moveTo(-.2,-.3);c.lineTo(-.2,.25);c.lineTo(.3,0);c.fill()},
function(c){c.beginPath();c.arc(-.45,.2,.3,PI*.5,PI*1.5);c.arc(-.05,-.2,.45,PI*1.1,PI*1.9);c.arc(.55,.2,.3,PI*1.5,PI*.5);c.closePath();c.stroke()},
function(c){c.beginPath();c.moveTo(0,-.9);c.lineTo(.7,-.6);c.lineTo(.7,.1);c.quadraticCurveTo(.7,.7,0,.95);c.quadraticCurveTo(-.7,.7,-.7,.1);c.lineTo(-.7,-.6);c.closePath();c.stroke();c.fillRect(-.22,-.05,.44,.38);c.beginPath();c.arc(0,-.05,.15,PI,0);c.stroke()},
function(c){c.beginPath();c.moveTo(-.9,-.7);c.lineTo(-.6,-.7);c.lineTo(-.4,.3);c.lineTo(.6,.3);c.lineTo(.75,-.4);c.lineTo(-.5,-.4);c.stroke();c.beginPath();c.arc(-.3,.65,.1,0,TAU);c.arc(.45,.65,.1,0,TAU);c.fill()},
function(c){c.fillRect(-.7,.15,.3,.6);c.fillRect(-.15,-.2,.3,.95);c.fillRect(.4,-.6,.3,1.35)},
function(c){c.beginPath();c.arc(0,-.4,.28,0,TAU);c.stroke();c.beginPath();c.arc(0,.75,.6,PI,0);c.stroke()},
function(c){c.strokeRect(-.8,-.5,1.6,1.1);c.beginPath();c.moveTo(-.8,-.5);c.lineTo(0,.1);c.lineTo(.8,-.5);c.stroke()},
function(c){c.strokeRect(-.4,-.85,.8,1.7);c.beginPath();c.moveTo(-.15,.6);c.lineTo(.15,.6);c.stroke()},
function(c){c.beginPath();c.arc(0,0,.25,0,TAU);c.stroke();c.beginPath();c.arc(0,0,.55,0,TAU);c.stroke();for(var a=0;a<8;a++){c.beginPath();c.moveTo(Math.cos(a*.785)*.55,Math.sin(a*.785)*.55);c.lineTo(Math.cos(a*.785)*.85,Math.sin(a*.785)*.85);c.stroke()}},
function(c){[-.8,-.2,.4].forEach(function(y){c.strokeRect(-.7,y,1.4,.4);c.beginPath();c.arc(.5,y+.2,.06,0,TAU);c.fill()})},
function(c){c.beginPath();c.arc(0,0,.8,0,TAU);c.stroke();c.beginPath();c.ellipse(0,0,.35,.8,0,0,TAU);c.stroke();c.beginPath();c.moveTo(-.8,0);c.lineTo(.8,0);c.stroke()}];
/* nós em 3 órbitas inclinadas */
var RG=[{r:.36,a:1.15,b:.3,sp:.25,n:5},{r:.29,a:.55,b:-.95,sp:-.18,n:4},{r:.43,a:1.45,b:.9,sp:.12,n:3}];
if(mob){RG[0].n=3;RG[1].n=3;RG[2].n=2}
var N=[];RG.forEach(function(g,gi){for(var i=0;i<g.n;i++)N.push({g:gi,ph:i/g.n*TAU+gi,ic:N.length%IC.length,fl:0,x:0,y:0,z:0,s:1})});
var SP=[],i;for(i=0;i<(mob?16:36);i++)SP.push({r:.18+Math.random()*.32,a:Math.random()*TAU,sp:(Math.random()<.5?-1:1)*(.1+Math.random()*.35),z:.8+Math.random()*1.4});
var P=[],SH=[],tilt={x:0,y:0},tg={x:0,y:0},nextP=0,nextS=1.2;
function clamp(v,a,b){return Math.min(Math.max(v,a),b)}
/* som: DESLIGADO por padrão; só toca depois que o visitante ativa */
var AC=null,master=null,on=false,vol=.4;
function tone(f1,f2,dur,g,ty){if(!on||!AC)return;try{var o=AC.createOscillator(),e=AC.createGain(),q=AC.currentTime;o.type=ty||"sine";o.frequency.setValueAtTime(f1,q);o.frequency.exponentialRampToValueAtTime(f2,q+dur*.7);
e.gain.setValueAtTime(.0001,q);e.gain.exponentialRampToValueAtTime(g,q+.015);e.gain.exponentialRampToValueAtTime(.0001,q+dur);o.connect(e);e.connect(master);o.start(q);o.stop(q+dur+.03)}catch(z){}}
var NOTES=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5];
function ping(n){tone(NOTES[n%8],NOTES[n%8]*1.5,.22,.5,"triangle");setTimeout(function(){tone(NOTES[n%8]*2,NOTES[n%8]*2.02,.12,.2)},70)}
function whoosh(){tone(160,1100,.8,.4,"sawtooth")}
function startAudio(){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=0;master.connect(AC.destination);
var f=AC.createBiquadFilter();f.type="lowpass";f.frequency.value=520;f.connect(master);[98,147,196.3].forEach(function(fr,k){var o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type=k?"triangle":"sine";o.frequency.value=fr;g.gain.value=.2/(k+1);o.connect(g);g.connect(f);o.start();
l.frequency.value=.07+k*.04;lg.gain.value=g.gain.value*.6;l.connect(lg);lg.connect(g.gain);l.start()})}AC.resume()}
var chip=d.createElement("div");chip.className="orb-sound";chip.innerHTML='<button type="button"></button><input type="range" min="0" max="100" value="40" aria-label="Volume do som"><small>Som do globo</small>';vis.appendChild(chip);
var sb=chip.querySelector("button"),vr=chip.querySelector("input");
function setOn(v){on=v;if(v)startAudio();if(master)master.gain.setTargetAtTime(on?vol*.6:0,AC.currentTime,.15);sb.textContent=on?"🔊":"🔇";sb.setAttribute("aria-label",on?"Silenciar som do globo":"Ativar som do globo")}
setOn(false);sb.onclick=function(e){e.stopPropagation();setOn(!on);if(on)ping(2)};
vr.oninput=function(){vol=this.value/100;if(master&&on)master.gain.setTargetAtTime(vol*.6,AC.currentTime,.05)};
var st=d.getElementById("soundToggle");if(st)st.addEventListener("click",function(){setOn(!on)});
/* interação */
function burst(){SH.push({t:t});whoosh();N.forEach(function(n){n.fl=.8})}
orb.addEventListener("pointermove",function(e){var r=orb.getBoundingClientRect();tg.x=(e.clientX-r.left)/r.width-.5;tg.y=(e.clientY-r.top)/r.height-.5},{passive:true});
orb.addEventListener("pointerleave",function(){tg.x=tg.y=0});
orb.addEventListener("pointerdown",function(){if(!RM)burst()},{passive:true});
/* quadro */
function frame(dt){var k,n,p,c=x;c.clearRect(0,0,cx*2,cy*2);
tilt.x+=(tg.x-tilt.x)*.08;tilt.y+=(tg.y-tilt.y)*.08;
if(!RM){nextP-=dt;if(nextP<=0&&P.length<(mob?4:9)){P.push({n:Math.floor(Math.random()*N.length),u:0,v:.7+Math.random()*.6});nextP=mob?.8:.45}
nextS-=dt;if(nextS<=0){SH.push({t:t});whoosh();nextS=4.5}}
N.forEach(function(n){var g=RG[n.g],th=n.ph+t*g.sp,px=Math.cos(th)*g.r*S,py=Math.sin(th)*g.r*S,a=g.a+tilt.y*.5,b=g.b+tilt.x*.6,y1=py*Math.cos(a),z1=py*Math.sin(a),x2=px*Math.cos(b)+z1*Math.sin(b),z2=-px*Math.sin(b)+z1*Math.cos(b),ps=clamp(1+z2/(S*.9),.55,1.5);
n.x=cx+x2*ps;n.y=cy+y1*ps;n.z=z2/S;n.s=ps;if(n.fl>0)n.fl=Math.max(0,n.fl-dt*1.6)});
/* brilho do núcleo */
var gl=c.createRadialGradient(cx,cy,0,cx,cy,S*.3),pu=.38+.14*Math.sin(t*2.2);gl.addColorStop(0,"rgba(120,220,255,"+pu+")");gl.addColorStop(.5,"rgba(40,110,255,"+pu*.35+")");gl.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=gl;c.fillRect(0,0,cx*2,cy*2);
/* anéis HUD */
c.lineCap="round";c.setLineDash([]);
[[.47,"rgba(79,216,255,.75)",1.6,.4,4],[.44,"rgba(255,164,71,.7)",2.2,-.55,2],[.40,"rgba(139,92,246,.6)",1.4,.3,3]].forEach(function(h){for(k=0;k<h[4];k++){var a0=t*h[3]+k*TAU/h[4];c.strokeStyle=h[1];c.lineWidth=h[2];c.beginPath();c.arc(cx,cy,S*h[0],a0,a0+.75);c.stroke()}});
c.strokeStyle="rgba(150,210,255,.35)";c.lineWidth=1;c.setLineDash([2,7]);c.lineDashOffset=-t*12;c.beginPath();c.arc(cx,cy,S*.49,0,TAU);c.stroke();c.setLineDash([]);
/* ondas */
SH=SH.filter(function(s){var ag=t-s.t;if(ag>2.2)return false;var r=S*(.12+.4*ag/2.2);c.strokeStyle="rgba(120,225,255,"+(1-ag/2.2)*.65+")";c.lineWidth=2;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke();return true});
/* conexões */
var ord=N.slice().sort(function(a,b){return a.z-b.z});
N.forEach(function(n,q){var al=clamp(.35+n.z*1.1,.12,.8);c.strokeStyle="rgba(150,215,255,"+al*.55+")";c.lineWidth=1;c.beginPath();c.moveTo(cx,cy);c.lineTo(n.x,n.y);c.stroke();
var m=N[(q+1)%N.length];if(m.g===n.g){c.strokeStyle="rgba(120,180,255,"+al*.3+")";c.beginPath();c.moveTo(n.x,n.y);c.lineTo(m.x,m.y);c.stroke()}});
/* faíscas */
c.globalCompositeOperation="lighter";
SP.forEach(function(s){s.a+=s.sp*dt;var X=cx+Math.cos(s.a)*s.r*S,Y=cy+Math.sin(s.a)*s.r*S*.82;c.fillStyle="rgba(255,164,71,.85)";c.beginPath();c.arc(X,Y,s.z,0,TAU);c.fill()});
/* pulsos de dados */
P=P.filter(function(p){p.u+=dt*p.v;var n=N[p.n];if(p.u>=1){n.fl=1;ping(p.n);return false}
for(k=0;k<4;k++){var u=Math.max(0,p.u-k*.05);c.fillStyle="rgba(255,190,110,"+(.9-k*.2)+")";c.beginPath();c.arc(cx+(n.x-cx)*u,cy+(n.y-cy)*u,2.6-k*.45,0,TAU);c.fill()}return true});
c.globalCompositeOperation="source-over";
/* nós com ícones */
ord.forEach(function(n){var R=S*(mob?.05:.043)*n.s,al=clamp(.5+n.z*1.2,.3,1);c.globalAlpha=al;
if(n.fl>0){var g2=c.createRadialGradient(n.x,n.y,R*.5,n.x,n.y,R*2.4);g2.addColorStop(0,"rgba(120,230,255,"+n.fl*.8+")");g2.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g2;c.beginPath();c.arc(n.x,n.y,R*2.4,0,TAU);c.fill()}
c.fillStyle="rgba(15,45,105,.6)";c.strokeStyle="rgba(195,238,255,.95)";c.lineWidth=1.3;c.beginPath();c.arc(n.x,n.y,R,0,TAU);c.fill();c.stroke();
c.save();c.translate(n.x,n.y);c.scale(R*.52,R*.52);c.strokeStyle=c.fillStyle="#fff";c.lineWidth=.2;c.lineJoin="round";IC[n.ic](c);c.restore();c.globalAlpha=1})}
/* laço */
var run=false,last=0,inV=true;
function loop(now){if(!run)return;var dt=Math.min((now-last)/1000,.05);last=now;t+=dt;frame(dt);requestAnimationFrame(loop)}
function go(){var w=!RM&&inV&&!d.hidden;if(w&&!run){run=true;last=performance.now();requestAnimationFrame(loop)}else if(!w)run=false}
fit();addEventListener("resize",fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(orb);
if(window.IntersectionObserver)new IntersectionObserver(function(e){inV=e[0].isIntersecting;go()}).observe(orb);
d.addEventListener("visibilitychange",go);go();
})();
