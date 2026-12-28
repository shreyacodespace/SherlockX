// Animated detective scene behind the app. Coordinates below are in detective-bg.jpg pixels.
(()=>{
const cv=document.createElement('canvas');cv.id='scene';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const g=cv.getContext('2d'),img=new Image(),still=matchMedia('(prefers-reduced-motion:reduce)');
const img2=new Image();let reloaded=false;
const alt=()=>typeof view!=='undefined'&&!document.querySelector('#app[hidden]')&&(reloaded||['Report','Archive','New case'].includes(view));
let W,H,mx=0,my=0,px=0,py=0,t=0,last=0;
const rnd=(a,b)=>a+Math.random()*(b-a);
const rain=Array.from({length:140},()=>({x:rnd(1000,1580),y:rnd(0,420),v:rnd(420,700),l:rnd(9,22)}));
const dust=Array.from({length:70},()=>({x:rnd(40,520),y:rnd(90,600),p:rnd(0,7),r:rnd(.8,2.4)}));
const puffs=(x,y,n,life,rise,size)=>({x,y,life,rise,size,a:Array.from({length:n},(_,i)=>({o:i/n,p:rnd(0,7)}))});
const smoke=[puffs(1258,268,16,6,190,26),puffs(1280,700,12,4,120,18)];
function glow(x,y,r,rgb,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${rgb},${a})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
function draw(dt){
 const second=alt()&&img2.width,pic=second?img2:img;
 if(!pic.complete||!pic.width)return;t+=dt;px+=(mx-px)*.04;py+=(my-py)*.04;
 // start the scene beside the sidebar so the lamp and books stay visible
 const n=document.querySelector('#app:not([hidden]) nav'),L=n&&innerWidth>850?n.offsetWidth*W/innerWidth:0;
 const s=Math.max((W-L)/pic.width,H/pic.height)*1.015;
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#0d0a10';g.fillRect(0,0,W,H);
 g.setTransform(s,0,0,s,L+(W-L-pic.width*s)*(.6+px*.3),(H-pic.height*s)*(.5+py*.3));
 g.drawImage(pic,0,0);
 if(second)return caseFx();
 // rain and drifting fog outside the window
 g.save();g.beginPath();g.rect(1005,0,527,420);g.clip();
 g.strokeStyle='rgba(170,200,255,.28)';g.lineWidth=1.3;g.beginPath();
 for(const d of rain){d.y+=d.v*dt;d.x-=d.v*dt*.18;if(d.y>420){d.y=-20;d.x=rnd(1000,1620)}g.moveTo(d.x,d.y);g.lineTo(d.x+d.l*.18,d.y-d.l)}
 g.stroke();
 for(let i=0;i<3;i++)glow((t*(14+i*6)+i*260)%900+850,390-i*22,120,'130,150,200',.13);
 // lightning every so often
 const f=t%13;if(f<.35&&!still.matches){g.fillStyle=`rgba(190,210,255,${.22*Math.abs(Math.sin(f*27))})`;g.fillRect(1005,0,527,420)}
 g.restore();
 g.globalCompositeOperation='lighter';
 // flickering lamp, clock face
 const fl=.26+.04*Math.sin(t*7)+.03*Math.sin(t*23)+(t%9<.12?-.18:0);
 glow(158,88,300,'255,170,70',fl);glow(150,85,70,'255,215,140',fl);
 glow(1397,280,55,'255,200,110',.2+.08*Math.sin(t*1.6));
 for(const d of dust){const x=d.x+Math.sin(t*.4+d.p)*22,y=90+(d.y-90+t*9)%510;g.fillStyle=`rgba(255,205,130,${.2+.2*Math.sin(t*1.5+d.p)})`;g.beginPath();g.arc(x,y,d.r,0,7);g.fill()}
 // glint sweeping across the magnifying glass
 g.save();g.beginPath();g.ellipse(922,763,68,30,0,0,7);g.clip();glow(770+(t*90)%480,755,45,'220,240,255',.5);g.restore();
 g.globalCompositeOperation='source-over';
 // pipe smoke and coffee steam
 for(const e of smoke)for(const p of e.a){const k=(t/e.life+p.o)%1;glow(e.x+Math.sin(k*6+p.p)*24*k+k*30,e.y-k*e.rise,6+k*e.size,'210,205,215',.2*Math.sin(k*Math.PI))}
}
// motion for the case-file art: lamp, dust, magnifier glint
function caseFx(){
 g.globalCompositeOperation='lighter';
 glow(175,205,330,'255,160,80',.2+.04*Math.sin(t*7)+.03*Math.sin(t*23)+(t%9<.12?-.14:0));
 for(const d of dust){const x=d.x*1.6+Math.sin(t*.4+d.p)*30,y=200+(d.y+t*12)%760;g.fillStyle=`rgba(255,190,140,${.2+.2*Math.sin(t*1.5+d.p)})`;g.beginPath();g.arc(x,y,d.r*1.4,0,7);g.fill()}
 g.save();g.beginPath();g.arc(1400,488,150,0,7);g.clip();glow(1170+(t*130)%700,430,100,'230,235,255',.35);g.restore();
 glow(1008,160,45,'255,60,70',.2+.15*Math.sin(t*2));
 g.globalCompositeOperation='source-over';
}
function size(){const r=Math.min(devicePixelRatio||1,1.5);W=cv.width=innerWidth*r;H=cv.height=innerHeight*r;draw(0)}
function loop(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!still.matches&&!document.hidden)draw(dt);requestAnimationFrame(loop)}
img.onload=()=>{size();requestAnimationFrame(loop)};img.src='detective-bg.jpg';
img2.onload=()=>draw(0);img2.src='case-bg.jpg';
addEventListener('resize',size);
// Reload demo case opens the Overview on the case-file art (runs before the app's own click handler)
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-e],[data-go]');if(!b)return;if(b.id==='demo'){reloaded=true;view='Overview';pick=null}else if(b.dataset.v||b.dataset.open||b.dataset.go)reloaded=false},true);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});

// Overview styled as the pinned case note and three evidence cards
if(typeof V!=='undefined'){
 const plain=V.Overview,report=V.Report;
 const card=(c,icon,n,label)=>`<div class="stat ${c}"><i>${icon}</i><div><b>${n}</b><span>${label}</span></div></div>`;
 const fancy=()=>{const c=DB[cur]||DEMO;return `<div class="note"><span class="stamp">CASE<br>ACTIVE</span><h2>${esc(c.name)}</h2><h3>(${esc(c.id)})</h3><p>${esc([c.desc,c.loc,c.date].filter(Boolean).join(' '))}</p></div><div class="stats">${card('am','🗂️',ev.length,'evidence records')}${card('bl','🛡️',ev.filter(e=>e.status=='Verified').length,'verified')}${card('rd','⚠️',links().filter(l=>l.t=='amb').length,'unresolved contradictions')}</div>`};
 V.Overview=fancy;
 V.Report=()=>{V.Overview=plain;const h=report();V.Overview=fancy;return h};
}
const main=document.querySelector('main');
new MutationObserver(()=>{document.body.classList.toggle('ov',!!main.querySelector('.note'));document.body.classList.toggle('art2',alt());draw(0)}).observe(main,{childList:true});
})();
