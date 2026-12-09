
/* CONFIGURAÇÃO: substitua pelo WhatsApp comercial com código do país e DDD, somente números.
   Exemplo de formato: 5561999999999. Não deixe o exemplo como número real. */
const WHATSAPP_NUMBER = "5561981261223";
document.getElementById('year').textContent=new Date().getFullYear();

// Constelação animada de fundo
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let w,h,pts=[];
function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';pts=Array.from({length:Math.min(105,Math.floor(innerWidth/11))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22*devicePixelRatio,vy:(Math.random()-.5)*.22*devicePixelRatio,r:Math.random()*1.6+.5}));}
function draw(){ctx.clearRect(0,0,w,h);for(let p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r*devicePixelRatio,0,Math.PI*2);ctx.fillStyle='rgba(139,194,255,.75)';ctx.fill();}
for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){let a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);if(d<135*devicePixelRatio){ctx.strokeStyle=`rgba(94,170,255,${(1-d/(135*devicePixelRatio))*.18})`;ctx.lineWidth=devicePixelRatio;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}requestAnimationFrame(draw);}
addEventListener('resize',resize);resize();draw();

// Revelar elementos ao rolar
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Carrossel automático
const slides=document.getElementById('slides'),dots=[...document.querySelectorAll('.dot')];let index=0,timer;
function go(n){index=(n+3)%3;slides.style.transform=`translateX(-${index*100}%)`;dots.forEach((d,i)=>d.classList.toggle('active',i===index));}
function restart(){clearInterval(timer);timer=setInterval(()=>go(index+1),6000)}dots.forEach((d,i)=>d.addEventListener('click',()=>{go(i);restart()}));document.getElementById('prev').onclick=()=>{go(index-1);restart()};document.getElementById('next').onclick=()=>{go(index+1);restart()};restart();

// Formulário: prepara texto; exige configurar número oficial antes de abrir WhatsApp
document.getElementById('leadForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const msg=`Olá! Vim pelo site Fernando Soluções Inteligentes.%0A%0ANome: ${encodeURIComponent(f.get('nome')||'')}%0AEmpresa: ${encodeURIComponent(f.get('empresa')||'')}%0ASegmento: ${encodeURIComponent(f.get('segmento')||'')}%0AInteresse: ${encodeURIComponent(f.get('interesse')||'Não informado')}%0AMensagem: ${encodeURIComponent(f.get('mensagem')||'')}`;if(!/^\d{12,15}$/.test(WHATSAPP_NUMBER)){alert('O formulário está pronto. Para ativar o envio pelo WhatsApp, configure primeiro o número comercial no início do código (WHATSAPP_NUMBER).');return;}window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,'_blank','noopener');});
