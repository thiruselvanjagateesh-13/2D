const C=document.getElementById('c'),X=C.getContext('2d'),W=800,H=450,RY=60,GY=420,G=900;
// Levels 1-2: easy (strong swing calming, no timer, no obstacles, wide parking zone). Levels 3-4: hard.
const LV=[
{easy:1,L:150,sx:700,gears:[[420,215]],obs:[],damp:3.2,tip:'Hold ▶ to slide. Let go and park at the star tower!'},
{easy:1,L:150,sx:720,gears:[[250,170],[450,260],[600,190]],obs:[],damp:2.4,tip:'Use ▲ ▼ to go up and down to grab every gear!'},
{t:70,L:150,sx:730,gears:[[220,200],[410,175],[640,205]],obs:[[300,50,235],[520,50,215]],damp:.3,tip:'Careful! Towers ahead. Shorten the rope to fly over.'},
{t:80,L:150,sx:735,gears:[[190,190],[360,295],[560,295],[680,170]],obs:[[250,40,200],[430,40,200],[610,40,200]],damp:.12,tip:'Dip into the gaps, fly over the towers, then stop still!'}];
let lv=0,s=null,K={l:0,r:0,u:0,d:0},status='menu',crashes=0,last=0,hold=0,flash=0,msg=0;
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function load(i){lv=i;const d=LV[i];s={x:60,v:0,th:0,w:0,L:d.L,t:0,got:d.gears.map(()=>0)};hold=0;msg=4;status='play';if(!i)crashes=0;ud.style.visibility=i?'visible':'hidden';}
function cab(){const l=s.L+14;return[s.x+l*Math.sin(s.th),RY+l*Math.cos(s.th)];}
function crash(){crashes++;const d=LV[lv];s={x:60,v:0,th:0,w:0,L:d.L,t:s.t,got:s.got};hold=0;flash=.5;}
function step(dt){const d=LV[lv];s.t+=dt;
 const a=(K.r-K.l)*(d.easy?420:520);s.v+=a*dt;s.v*=1-(d.easy?1.6:.6)*dt;s.v=Math.max(-300,Math.min(300,s.v));s.x+=s.v*dt;
 if(s.x<30){s.x=30;s.v=0}if(s.x>770){s.x=770;s.v=0}
 s.L+=(K.d-K.u)*90*dt;s.L=Math.max(90,Math.min(230,s.L));
 const acc=(s.x<=30||s.x>=770)?0:a;
 s.w+=(-(G/s.L)*Math.sin(s.th)-(acc/s.L)*Math.cos(s.th)-d.damp*s.w)*dt;s.th+=s.w*dt;
 const[cx,cy]=cab();
 if(!d.easy){if(cy+16>GY)return crash();for(const o of d.obs){const nx=Math.max(o[0],Math.min(cx,o[0]+o[1])),ny=Math.max(o[2],Math.min(cy,GY));if((cx-nx)**2+(cy-ny)**2<256)return crash();}}
 d.gears.forEach((g,i)=>{if(!s.got[i]&&(cx-g[0])**2+(cy-g[1])**2<(d.easy?38:28)**2)s.got[i]=1;});
 const all=s.got.every(v=>v),e=d.easy;
 if(all&&Math.abs(s.x-d.sx)<(e?45:24)&&Math.abs(s.th)<(e?.3:.1)&&Math.abs(s.w)<(e?1:.35)&&Math.abs(s.v)<(e?70:18)){hold+=dt;if(hold>(e?.4:.8))return win();}else hold=0;
 if(!e&&s.t>=d.t){status='fail';show('⏰','Time’s up!','Try again – you can do it!','Try again',()=>load(lv));}}
function win(){status='win';const d=LV[lv];
 if(lv<3)show('🎉','Level '+(lv+1)+' complete!',lv==1?'Great job! Now it gets tricky…':'Wow, nice parking!','Next level ▶',()=>load(lv+1));
 else show('🏆','You did it!','The clock tower works again! Crashes: '+crashes,'Play again',()=>load(0));}
function show(b,h,p,t,f){ov.style.display='flex';ov.innerHTML='<div class="big">'+b+'</div><h2>'+h+'</h2><p>'+p+'</p><button id="go">'+t+'</button>';document.getElementById('go').onclick=()=>{ov.style.display='none';f();};}
function gear(x,y,r,rot){X.save();X.translate(x,y);X.rotate(rot);X.fillStyle='#ffb703';X.strokeStyle='#c98400';X.lineWidth=2;X.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,rr=i%2?r*.78:r;X.lineTo(rr*Math.cos(a),rr*Math.sin(a));}X.closePath();X.fill();X.stroke();X.fillStyle='#fff3d6';X.beginPath();X.arc(0,0,r*.3,0,7);X.fill();X.restore();}
function txt(t,x,y,al){X.font='bold 20px Trebuchet MS,Arial';X.textAlign=al;X.lineWidth=4;X.strokeStyle='rgba(0,0,0,.35)';X.strokeText(t,x,y);X.fillStyle='#fff';X.fillText(t,x,y);}
function draw(){const d=LV[lv],g=X.createLinearGradient(0,0,0,GY);g.addColorStop(0,css('--sky1'));g.addColorStop(1,css('--sky2'));X.fillStyle=g;X.fillRect(0,0,W,H);
 X.fillStyle='#ffd23f';X.beginPath();X.arc(70,130,34,0,7);X.fill();
 X.fillStyle=css('--hill2');X.beginPath();X.moveTo(0,GY);[[0,320],[150,250],[290,330],[440,240],[600,320],[720,260],[800,330],[800,GY]].forEach(p=>X.lineTo(p[0],p[1]));X.fill();
 X.fillStyle=css('--gnd');X.fillRect(0,GY,W,H-GY);
 X.fillStyle=css('--ink');X.fillRect(0,RY-4,W,6);
 for(const o of d.obs){X.fillStyle=css('--tw');X.fillRect(o[0],o[2],o[1],GY-o[2]);X.fillStyle='#ffb703';X.fillRect(o[0]-5,o[2]-8,o[1]+10,10);}
 const all=s.got.every(v=>v),lit=all?css('--glow'):'#b8b8c8';
 X.fillStyle=css('--tw');X.fillRect(d.sx-20,GY-70,40,70);X.fillStyle=lit;X.globalAlpha=.3;X.fillRect(d.sx-d.easy*20-24,RY,48+d.easy*40,GY-RY);X.globalAlpha=1;
 X.fillStyle=lit;X.font='48px Arial';X.textAlign='center';X.fillText('★',d.sx,GY-78);
 if(all&&hold>0){X.strokeStyle='#ffb703';X.lineWidth=6;X.beginPath();X.arc(d.sx,GY-92,30,-1.57,-1.57+6.28*Math.min(1,hold/(d.easy?.4:.8)));X.stroke();}
 d.gears.forEach((p,i)=>{if(!s.got[i])gear(p[0],p[1],d.easy?22:18,s.t*1.5*(i%2?-1:1));});
 X.strokeStyle=css('--rope');X.lineWidth=3;X.beginPath();X.moveTo(s.x,RY);X.lineTo(s.x+s.L*Math.sin(s.th),RY+s.L*Math.cos(s.th));X.stroke();
 X.fillStyle='#ffb703';X.fillRect(s.x-15,RY-13,30,18);
 X.save();X.translate(s.x+s.L*Math.sin(s.th),RY+s.L*Math.cos(s.th));X.rotate(s.th);X.fillStyle=css('--cab');X.beginPath();X.roundRect(-22,0,44,30,8);X.fill();
 X.fillStyle='#fff';X.beginPath();X.arc(-8,12,5,0,7);X.arc(8,12,5,0,7);X.fill();X.fillStyle='#222';X.beginPath();X.arc(-8,12,2,0,7);X.arc(8,12,2,0,7);X.fill();
 X.strokeStyle='#222';X.lineWidth=2;X.beginPath();X.arc(0,18,6,.2,2.9);X.stroke();X.restore();
 txt('Level '+(lv+1)+'/4',12,32,'left');txt('⚙ '+s.got.reduce((a,b)=>a+b,0)+'/'+d.gears.length,W/2,32,'center');
 if(!d.easy)txt('⏱ '+Math.max(0,d.t-s.t).toFixed(0)+'   💥 '+crashes,W-12,32,'right');
 if(msg>0){X.fillStyle='rgba(74,47,107,.8)';X.beginPath();X.roundRect(W/2-300,380,600,40,14);X.fill();X.fillStyle='#fff';X.font='bold 18px Trebuchet MS,Arial';X.textAlign='center';X.fillText(d.tip,W/2,406);}
 if(flash>0){X.fillStyle='rgba(255,60,60,'+flash+')';X.fillRect(0,0,W,H);flash-=.025;}}
function loop(ts){const dt=Math.min(.033,(ts-last)/1000||0);last=ts;if(status=='play'){step(dt/2);if(status=='play')step(dt/2);msg-=dt;}if(s)draw();requestAnimationFrame(loop);}
document.getElementById('go').onclick=()=>{ov.style.display='none';load(0);};
const km={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'d',s:'d'};
addEventListener('keydown',e=>{const k=km[e.key];if(k){K[k]=1;e.preventDefault();}});addEventListener('keyup',e=>{const k=km[e.key];if(k)K[k]=0;});
document.querySelectorAll('.pad button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{K[k]=1;e.preventDefault();});['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,()=>K[k]=0));});
ud.style.visibility='hidden';requestAnimationFrame(loop);