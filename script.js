const W=800,H=450,RY=60,GY=420,GR=900,SX=735,$=id=>document.getElementById(id),C=$('c'),X=C.getContext('2d');
const TH=[
{n:'Meadow Morning',sk:['#8fd3ff','#e8f7e0'],sun:'#ffe27a',h:['#8fd68a','#5fb865'],tr:'round',tc:['#3f9a4a','#58b45a'],gd:'#4a9a3a',fx:'leaf'},
{n:'Pine Forest',sk:['#6fb6d8','#cfeadf'],sun:'#fff0b0',h:['#4f9a6a','#2f7a52'],tr:'pine',tc:['#2a6b44','#3d8a5a'],gd:'#2f6a3a'},
{n:'Misty Woods',sk:['#9fb4b6','#dfe8e4'],h:['#7a9a8a','#5a7a6c'],tr:'pine',tc:['#40604f','#5f8270'],gd:'#3a5a44',fog:1},
{n:'Autumn Grove',sk:['#f6c38a','#fde9c9'],sun:'#fff3c0',h:['#d9923a','#b9702a'],tr:'round',tc:['#d1541f','#e8a02f'],gd:'#7a5a2a',fx:'leaf2'},
{n:'Jungle Canopy',sk:['#7fe0b0','#d8f6c0'],sun:'#fff7a8',h:['#2fb85a','#1f8f46'],tr:'palm',tc:['#16803a','#2fa04c'],gd:'#1d7a35'},
{n:'Swamp Twilight',sk:['#4a3a6a','#a58abf'],moon:1,h:['#4a6a5a','#355247'],tr:'dead',tc:['#2a3a33','#3a4f45'],gd:'#2a4036',fog:1,fx:'fly'},
{n:'Snowy Pines',sk:['#aac8e8','#f2f7ff'],h:['#e6eef8','#c6d8ec'],tr:'pine',tc:['#3f6a7a','#5a8a9a'],gd:'#e8f0fa',fx:'snow'},
{n:'Sunset Lake',sk:['#ff9a5a','#ffd9a0'],sun:'#fff0a0',h:['#a85a4a','#7a3a3a'],tr:'pine',tc:['#4a2a3a','#6a3a4a'],gd:'#3a5a6a'},
{n:'Moonlit Forest',sk:['#0a1030','#2a3a6a'],moon:1,stars:1,h:['#1f3a4a','#162a38'],tr:'pine',tc:['#0f2a2a','#1a3f3c'],gd:'#12281f',fx:'fly'},
{n:'Enchanted Grove',sk:['#1a1a4a','#4a2a7a'],moon:1,stars:1,h:['#2a6a7a','#1f4a6a'],tr:'round',tc:['#3aa8a0','#7a4ac0'],gd:'#1f3a4a',fx:'fly'}];
// Stages 1-5 easy, stages 6-10 tough
const SP=[70,80,90,100,110,150,170,190,210,230],RW=[1,1,2,2,2,3,3,3,3,3],DEC=[0,0,.08,.1,.12,.18,.2,.22,.25,.28],GOLD=[0,.06,.08,.1,.1,.08,.08,.08,.08,.08];
const RAD=[30,28,26,24,22,16,14,13,12,11],AM=[44,42,40,40,38,36,34,32,32,30],GL=[120,160,200,240,280,340,380,420,460,500],TM=[80,80,75,75,70,70,66,62,60,58];
const OB=[[],[],[],[],[],[[360,50,260]],[[260,50,250],[520,50,240]],[[220,50,250],[400,50,235],[580,50,250]],[[200,46,240],[350,46,225],[500,46,240],[640,46,225]],[[180,46,230],[310,46,215],[440,46,230],[570,46,215],[670,40,235]]];
const BD={duck:{w:56,h:36,p:10,m:.8,b:'#8a6a4a',hd:'#1e8a52',bk:'#f2b632',wg:'#6a4a2a'},sparrow:{w:34,h:24,p:20,m:1.3,b:'#b0804a',hd:'#8a6038',bk:'#e8c15a',wg:'#8a5a30'},parrot:{w:46,h:32,p:20,m:1.05,b:'#e8334a',hd:'#e8334a',bk:'#ffd24a',wg:'#2a9df4'},eagle:{w:74,h:44,p:30,m:1.5,b:'#5a3a22',hd:'#f4f0e8',bk:'#f2b632',wg:'#3a2210'},gold:{w:42,h:30,p:50,m:1.7,b:'#ffd84a',hd:'#ffe680',bk:'#e8801c',wg:'#e0a41c'},dove:{w:48,h:32,p:-20,m:1,b:'#f6f6ff',hd:'#ffffff',bk:'#f2a0a0',wg:'#cfd4f0'}};
const LVL=i=>({n:TH[i].n,th:TH[i],easy:i<5,rows:RW[i],sp:SP[i],gold:GOLD[i],dec:DEC[i],ammo:AM[i],goal:GL[i],time:TM[i],size:1-i*.03,R:RAD[i],rel:i<5?.45:.65,damp:i<5?1.4:.25,rec:i<5?60:150,ob:OB[i]});
let save={un:1,st:[]},snd=true,g=null,mx=400,my=200,AC,K={l:0,r:0,u:0,d:0};
try{save=JSON.parse(localStorage.getItem('gc3'))||save;snd=localStorage.getItem('gc3s')!=='0'}catch(e){}
const persist=()=>{try{localStorage.setItem('gc3',JSON.stringify(save));localStorage.setItem('gc3s',snd?'1':'0')}catch(e){}};
const STARS=Array.from({length:70},()=>[Math.random()*W,Math.random()*250,Math.random()*1.6+.4]);
function scr(n){['menu','levels','how-screen','setp','game'].forEach(k=>$(k).classList.toggle('on',k==n));if(n=='menu')menu();if(n=='levels')build();}
const tot=()=>save.st.reduce((a,b)=>a+(b||0),0);
function menu(){$('mst').textContent=(save.st[9]>0?'👑 MASTER · ':'')+'★ '+tot()+' / 30 Stars · Unlocked: '+save.un+' / 10';$('snd').textContent='Sound: '+(snd?'ON':'OFF');}
function build(){$('list').innerHTML=TH.map((t,i)=>{const s=save.st[i]||0,lk=i>=save.un;return '<div class="lv'+(lk?' lk':'')+'" data-i="'+i+'"><b>'+(lk?'🔒 ':'')+'STAGE '+(i+1)+' · '+(i<5?'EASY':'<em>TOUGH</em>')+'</b><span>'+t.n+'</span><i>'+'★'.repeat(s)+'☆'.repeat(3-s)+'</i></div>';}).join('');}
$('list').onclick=e=>{const d=e.target.closest('.lv');if(d&&!d.classList.contains('lk')){sfx('click');start(+d.dataset.i);}};
$('play').onclick=()=>{sfx('click');scr('levels')};$('how').onclick=()=>scr('how-screen');$('set').onclick=()=>scr('setp');
document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>scr('menu'));
$('snd').onclick=()=>{snd=!snd;persist();menu();sfx('click')};
$('rst').onclick=()=>{save={un:1,st:[]};persist();menu();$('rst').textContent='Progress reset ✓'};
$('gl').onclick=()=>{g=null;scr('levels')};$('gr').onclick=()=>start(g?g.i:0);
function sfx(k){if(!snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();const t=AC.currentTime;
 const osc=(a,b,d,ty,vol,dl)=>{dl=dl||0;const o=AC.createOscillator(),v=AC.createGain();o.connect(v);v.connect(AC.destination);o.type=ty;o.frequency.setValueAtTime(a,t+dl);o.frequency.exponentialRampToValueAtTime(b,t+dl+d);v.gain.setValueAtTime(vol,t+dl);v.gain.exponentialRampToValueAtTime(.001,t+dl+d+.02);o.start(t+dl);o.stop(t+dl+d+.04);};
 const nz=(d,vol,fc)=>{const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=fc;const v=AC.createGain();v.gain.value=vol;s.connect(f);f.connect(v);v.connect(AC.destination);s.start(t);};
 if(k=='shot'){nz(.35,.9,3200);nz(.08,.5,9000);osc(150,35,.28,'sine',.8);}
 else if(k=='hit'){osc(500,900,.08,'triangle',.18);nz(.05,.15,5000);}
 else if(k=='bad'){osc(240,80,.3,'sawtooth',.15);}
 else if(k=='goal'){osc(660,660,.1,'triangle',.2);osc(990,990,.2,'triangle',.2,.11);}
 else if(k=='win'){osc(520,520,.12,'triangle',.2);osc(660,660,.12,'triangle',.2,.13);osc(880,880,.3,'triangle',.2,.26);}
 else if(k=='rel'){osc(1100,700,.03,'square',.08);osc(700,1000,.03,'square',.08,.12);osc(900,500,.04,'square',.08,.24);}
 else if(k=='dry'){osc(300,200,.03,'square',.06);}
 else osc(500,650,.05,'sine',.1);}catch(e){}}
function mkTrees(){const a=[];for(let k=0;k<16;k++)a.push({x:k*55+Math.random()*30,b:352+Math.random()*14,s:.55+Math.random()*.3,f:1});for(let k=0;k<9;k++)a.push({x:k*100+Math.random()*60,b:428,s:.95+Math.random()*.35,f:0});return a;}
function start(i){const L=LVL(i),fx=L.th.fx;g={i,L,score:0,ammo:L.ammo,loaded:2,rel:0,time:L.time,T:[],fx:[],trees:mkTrees(),amb:Array.from({length:fx?(fx=='fly'?22:40):0},()=>({x:Math.random()*W,y:Math.random()*H,v:Math.random()*30+15,p:Math.random()*6})),streak:0,combo:1,hits:0,shots:0,kick:0,shake:0,flash:0,ready:1.3,state:'play',sp:[0,.6,1.2],endT:0,gr:0,a:-1.57,x:60,v:0,th:0,w:0,Lr:140,hold:0,crashes:0};$('ov').style.display='none';scr('game');}
const pts=()=>{const s=Math.sin(g.th),c=Math.cos(g.th);return{ex:g.x+g.Lr*s,ey:RY+g.Lr*c,cx:g.x+(g.Lr+20)*s,cy:RY+(g.Lr+20)*c,gx:g.x+(g.Lr+6)*s+24*c,gy:RY+(g.Lr+6)*c+24*s};};
function aim(){const p=pts();let a=Math.atan2(my-p.gy,mx-p.gx);if(a>0)a=a<1.57?-.1:-Math.PI+.1;return Math.max(-Math.PI+.1,Math.min(-.1,a));}
function phys(dt){const e=g.L.easy,a=(K.r-K.l)*(e?420:520);g.v+=a*dt;g.v*=1-(e?1.6:.6)*dt;g.v=Math.max(-300,Math.min(300,g.v));g.x+=g.v*dt;
 if(g.x<30){g.x=30;g.v=0}if(g.x>770){g.x=770;g.v=0}
 g.Lr+=(K.d-K.u)*90*dt;g.Lr=Math.max(90,Math.min(200,g.Lr));
 const acc=(g.x<=30||g.x>=770)?0:a;g.w+=(-(GR/g.Lr)*Math.sin(g.th)-(acc/g.Lr)*Math.cos(g.th)-g.L.damp*g.w)*dt;g.th+=g.w*dt;}
function crash(){g.crashes++;g.time-=4;g.x=60;g.v=0;g.th=0;g.w=0;g.Lr=140;g.hold=0;g.flash=.5;g.shake=1;sfx('bad');g.fx.push({s:'BUMP! −4s',x:400,y:200,life:1.2,z:28,col:'#ff7b7b'});}
function spawn(){const L=g.L,k=Math.random(),i=g.i;let type;if(k<L.dec)type='dove';else if(k<L.dec+L.gold)type='gold';else{const pool=i<2?['duck','sparrow']:i<4?['duck','sparrow','parrot']:['duck','sparrow','parrot','eagle'];type=pool[Math.random()*pool.length|0];}
 const d=BD[type],s=L.size,dir=Math.random()<.5?-1:1,rm=L.easy?.6+Math.random()*.8:.7+Math.random()*1;
 const y0=90+Math.random()*240;g.T.push({type,d,w:d.w*s,h:d.h*s,x:dir>0?-60:W+60,y0,y:y0,vx:dir*Math.min(520,L.sp*d.m*rm),dir,amp:(L.easy?10:15)+Math.random()*(L.easy?15:30),fq:.008+Math.random()*.012,slope:L.easy?0:(Math.random()-.5)*70,off:Math.random()*6,ph:Math.random()*6,rot:0,vr:0,vy:0,dead:0});}
function shoot(x,y){if(!g||g.state!='play'||g.ready>0)return;if(g.rel>0||g.loaded<=0||g.ammo<=0){sfx('dry');return;}
 const a=aim(),p=pts();g.a=a;g.ammo--;g.loaded--;g.shots++;g.kick=1;sfx('shot');
 g.w+=-Math.cos(a)*g.L.rec/g.Lr; // recoil makes the gondola swing
 const m0=[p.gx+Math.cos(a)*95,p.gy+Math.sin(a)*95];for(let k=0;k<7;k++)g.fx.push({tr:1,x0:m0[0],y0:m0[1],x:x+(Math.random()-.5)*36,y:y+(Math.random()-.5)*36,life:.12});
 if(g.loaded<=0&&g.ammo>0){g.rel=g.L.rel;setTimeout(()=>sfx('rel'),150);}
 const R=g.L.R;let any=0;
 g.T.forEach(t=>{if(t.dead)return;const dx=(x-t.x)/(t.w/2+R),dy=(y-t.y)/(t.h/2+R);if(dx*dx+dy*dy>1)return;any=1;t.dead=1;t.vy=-120;t.vr=(Math.random()<.5?-1:1)*6;
  for(let k=0;k<12;k++)g.fx.push({vx:(Math.random()-.5)*300,vy:-Math.random()*220,x:t.x,y:t.y,life:.7,col:k%2?'#ffffff':t.d.b});
  if(t.type=='dove'){g.score=Math.max(0,g.score-20);g.streak=0;g.combo=1;g.shake=1;sfx('bad');g.fx.push({s:'-20',x:t.x,y:t.y-14,life:.9,col:'#ff7b7b'});}
  else{g.streak++;g.combo=Math.min(4,1+Math.floor(g.streak/3));const q=t.d.p*g.combo;g.score+=q;g.hits++;sfx('hit');g.fx.push({s:'+'+q,x:t.x,y:t.y-14,life:.9,col:'#ffe27a'});
   if(g.score>=g.L.goal&&!g.gr){g.gr=1;sfx('goal');g.fx.push({s:'GOAL REACHED! Dock at the station ➜',x:400,y:200,life:2.2,z:24,col:'#8fe3c0'});}}});
 if(!any){g.streak=0;g.combo=1;}}
function upd(dt){if(!g)return;g.kick=Math.max(0,g.kick-dt*6);g.shake=Math.max(0,g.shake-dt*4);g.flash=Math.max(0,g.flash-dt*2);
 const fx=g.L.th.fx;g.amb.forEach(a=>{a.p+=dt;if(fx=='snow'){a.y+=a.v*dt;a.x+=Math.sin(a.p)*12*dt}else if(fx=='fly'){a.x+=Math.sin(a.p*.7)*18*dt;a.y+=Math.cos(a.p*.5)*12*dt}else{a.y+=a.v*.8*dt;a.x+=15*dt+Math.sin(a.p)*10*dt}if(a.y>H)a.y=-5;if(a.x>W)a.x=0;if(a.x<0)a.x=W;if(a.y<-10)a.y=H});
 g.fx=g.fx.filter(f=>(f.life-=dt)>0);g.fx.forEach(f=>{if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=500*dt}else if(f.s)f.y-=25*dt;});
 g.T.forEach(t=>{if(t.dead){t.vy+=900*dt;t.y+=t.vy*dt;t.rot+=t.vr*dt;t.x+=t.vx*dt*.25}else{t.x+=t.vx*dt;t.ph+=dt*(t.type=='eagle'?8:14);t.y0+=t.slope*dt;if(t.y0<80||t.y0>340)t.slope*=-1;t.y=t.y0+Math.sin(t.x*t.fq+t.off)*t.amp;}});
 g.T=g.T.filter(t=>t.y<H+80&&t.x>-100&&t.x<W+100);
 if(g.state!='play')return;if(g.ready>0){g.ready-=dt;return}
 phys(dt/2);phys(dt/2);
 if(!g.L.easy){const p=pts();for(const o of g.L.ob){const nx=Math.max(o[0],Math.min(p.cx,o[0]+o[1])),ny=Math.max(o[2],Math.min(p.cy,GY));if((p.cx-nx)**2+(p.cy-ny)**2<400){crash();break;}}}
 if(g.rel>0){g.rel-=dt;if(g.rel<=0)g.loaded=Math.min(2,g.ammo);}
 g.time-=dt;for(let r=0;r<g.L.rows;r++){g.sp[r]-=dt;if(g.sp[r]<=0){spawn();g.sp[r]=(g.L.easy?2.2:1.4)*(.7+Math.random()*.7);}}
 if(g.gr){const e=g.L.easy;if(Math.abs(g.x-SX)<(e?45:24)&&Math.abs(g.th)<(e?.3:.1)&&Math.abs(g.w)<(e?1:.35)&&Math.abs(g.v)<(e?70:18)){g.hold+=dt;if(g.hold>(e?.4:.8))return finish(true);}else g.hold=0;}
 if(g.time<=0)return finish(false);
 if(g.ammo<=0&&g.loaded<=0&&!g.gr&&(g.endT+=dt)>1)finish(false);}
function finish(ok){if(g.state!='play')return;g.state='end';const r=g.score/g.L.goal,st=ok?(r>=1.6?3:r>=1.3?2:1):0;
 if(st){save.st[g.i]=Math.max(save.st[g.i]||0,st);save.un=Math.max(save.un,Math.min(10,g.i+2));persist();sfx('win');}
 setTimeout(()=>res(st),600);}
function res(st){const o=$('ov'),acc=g.shots?Math.round(g.hits/g.shots*100):0,last=g.i==9,i=g.i;
 if(st&&last){o.innerHTML='<div class="crown">👑</div><h2>YOU ARE THE MASTER<br>OF THIS GAME!</h2><div class="st">'+'★'.repeat(st)+'</div><p>Congratulations! You have completed all 10 stages.<br>Score '+g.score+' · Accuracy '+acc+'%</p><div class="btns"><button class="main" id="rt">Play again</button><button id="lv">Forests</button></div>';}
 else{o.innerHTML='<h2>'+(st?'STAGE CLEARED':'TRY AGAIN')+'</h2><div class="st">'+'★'.repeat(st)+'<span style="color:#3a5a4c">'+'★'.repeat(3-st)+'</span></div><p>'+(st?'Docked safely!':g.gr?'Time ran out before you docked.':'You did not reach the goal score.')+'<br>Score '+g.score+' / Goal '+g.L.goal+' · Accuracy '+acc+'%</p><div class="btns">'+(st?'<button class="main" id="nx">Next forest ▶</button>':'')+'<button id="rt">↻ Retry</button><button id="lv">Forests</button></div>';}
 o.style.display='flex';if($('nx'))$('nx').onclick=()=>start(i+1);$('rt').onclick=()=>start(st&&last?0:i);$('lv').onclick=()=>{g=null;scr('levels')};}
function pos(e){const r=C.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}
C.addEventListener('pointermove',e=>{[mx,my]=pos(e)});C.addEventListener('pointerdown',e=>{e.preventDefault();[mx,my]=pos(e);shoot(mx,my)});
const km={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'d',s:'d'};
addEventListener('keydown',e=>{const k=km[e.key];if(k){K[k]=1;e.preventDefault();}if(e.key==' '){e.preventDefault();shoot(mx,my);}});addEventListener('keyup',e=>{const k=km[e.key];if(k)K[k]=0;});
document.querySelectorAll('.pad button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{K[k]=1;e.preventDefault();});['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,()=>K[k]=0));});
function tx(t,x,y,al,sz,col){X.font='bold '+sz+'px Georgia,serif';X.textAlign=al;X.lineWidth=4;X.strokeStyle='rgba(0,0,0,.6)';X.strokeText(t,x,y);X.fillStyle=col||'#ffe9a8';X.fillText(t,x,y);}
function tree(t,th){const c=X,s=t.s,x=t.x,b=t.b,col=th.tc[t.f];c.fillStyle=th.tr=='palm'?'#6a4a2a':'#4a2f1a';
 if(th.tr=='pine'){c.fillRect(x-4*s,b-22*s,8*s,24*s);c.fillStyle=col;for(let j=0;j<3;j++){const by=b-(18+j*30)*s,hw=(36-j*8)*s;c.beginPath();c.moveTo(x-hw,by);c.lineTo(x+hw,by);c.lineTo(x,by-52*s);c.fill();}}
 else if(th.tr=='round'){c.fillRect(x-5*s,b-50*s,10*s,52*s);c.fillStyle=col;c.beginPath();c.arc(x,b-75*s,38*s,0,7);c.arc(x-22*s,b-58*s,26*s,0,7);c.arc(x+22*s,b-58*s,26*s,0,7);c.fill();}
 else if(th.tr=='palm'){c.strokeStyle='#6a4a2a';c.lineWidth=8*s;c.beginPath();c.moveTo(x,b);c.quadraticCurveTo(x+14*s,b-50*s,x+8*s,b-95*s);c.stroke();c.fillStyle=col;for(let k=0;k<6;k++){c.save();c.translate(x+8*s,b-95*s);c.rotate(k*1.05-.6);c.beginPath();c.ellipse(34*s,0,36*s,8*s,0,0,7);c.fill();c.restore();}}
 else{c.strokeStyle=col;c.lineWidth=7*s;c.beginPath();c.moveTo(x,b);c.lineTo(x,b-90*s);c.moveTo(x,b-45*s);c.lineTo(x-28*s,b-80*s);c.moveTo(x,b-60*s);c.lineTo(x+26*s,b-95*s);c.moveTo(x,b-80*s);c.lineTo(x-14*s,b-110*s);c.stroke();}}
function bird(t){const c=X,d=t.d,w=t.w,h=t.h,fl=t.dead?.6:Math.sin(t.ph)*.9;c.save();c.translate(t.x,t.y);c.rotate(t.rot);c.scale(t.dir,1);
 c.fillStyle=d.wg;c.beginPath();c.moveTo(-w*.42,0);c.lineTo(-w*.7,-h*.2);c.lineTo(-w*.7,h*.2);c.fill();
 c.fillStyle=d.b;c.beginPath();c.ellipse(0,0,w*.5,h*.4,0,0,7);c.fill();
 c.save();c.translate(-w*.05,-h*.05);c.rotate(-fl);c.fillStyle=d.wg;c.beginPath();c.ellipse(-w*.1,-h*.28,w*.3,h*.2,-.3,0,7);c.fill();c.restore();
 c.fillStyle=d.hd;c.beginPath();c.arc(w*.36,-h*.14,h*.3,0,7);c.fill();
 c.fillStyle=d.bk;c.beginPath();c.moveTo(w*.36+h*.26,-h*.2);c.lineTo(w*.36+h*.26+w*.2,-h*.1);c.lineTo(w*.36+h*.24,-h*.02);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(w*.4,-h*.22,h*.09,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(w*.42,-h*.22,h*.045,0,7);c.fill();
 if(t.type=='gold'){c.fillStyle='#fff';c.font='bold 11px Arial';c.textAlign='center';c.fillText('✦',-w*.2,-h*.5);}
 if(t.type=='dove'){c.strokeStyle='#ffd0d0';c.lineWidth=2;c.beginPath();c.ellipse(0,-h*.8,h*.35,h*.1,0,0,7);c.stroke();}
 c.restore();}
function pillar(o,th){const q=X.createLinearGradient(o[0],0,o[0]+o[1],0);q.addColorStop(0,'#5d5346');q.addColorStop(.4,'#8b7d6a');q.addColorStop(1,'#4a4136');X.fillStyle=q;X.fillRect(o[0],o[2],o[1],GY-o[2]);X.fillStyle=th.tc[0];X.beginPath();X.ellipse(o[0]+o[1]/2,o[2],o[1]/2+6,10,0,0,7);X.fill();}
function cabin(p){X.save();X.translate(p.ex,p.ey);X.rotate(g.th);
 X.fillStyle='#35404a';X.fillRect(-4,-19,8,23);X.fillStyle='#d5b45e';X.beginPath();X.roundRect(-12,-22,24,7,3);X.fill();
 const body=X.createLinearGradient(-24,0,24,0);body.addColorStop(0,'#1c5e5d');body.addColorStop(.5,'#328986');body.addColorStop(1,'#174c50');
 X.fillStyle=body;X.beginPath();X.moveTo(-26,12);X.quadraticCurveTo(-26,5,-19,5);X.lineTo(19,5);X.quadraticCurveTo(26,5,26,12);X.lineTo(23,34);X.quadraticCurveTo(22,41,15,41);X.lineTo(-15,41);X.quadraticCurveTo(-22,41,-23,34);X.closePath();X.fill();
 X.fillStyle='#d5b45e';X.beginPath();X.roundRect(-31,1,62,8,4);X.fill();
 X.fillStyle='#a9e3e3';X.beginPath();X.roundRect(-20,14,14,13,3);X.roundRect(6,14,14,13,3);X.fill();
 X.fillStyle='rgba(255,255,255,.45)';X.fillRect(-18,16,3,8);X.fillRect(8,16,3,8);
 X.fillStyle='#153e40';X.beginPath();X.roundRect(-3,13,6,25,2);X.fill();
 X.fillStyle='#d5b45e';X.fillRect(-22,34,44,3);X.restore();}
// Classic break-action double rifle: walnut stock, engraved silver receiver, long blued barrels
function gun(p){const a=aim();g.a=a;
 X.save();X.translate(p.gx,p.gy);X.rotate(a);if(Math.cos(a)<0)X.scale(1,-1);X.scale(.55,.55);X.translate(-g.kick*18,0);
 const wd=X.createLinearGradient(0,-10,0,36);wd.addColorStop(0,'#4a2812');wd.addColorStop(.5,'#8a5028');wd.addColorStop(1,'#3a1d0c');
 X.fillStyle=wd;X.beginPath();X.moveTo(-34,-10);X.lineTo(-142,-3);X.lineTo(-152,30);X.lineTo(-128,35);X.lineTo(-62,22);X.lineTo(-38,12);X.fill();
 X.strokeStyle='rgba(30,12,0,.55)';X.lineWidth=1.6;for(let k=0;k<5;k++){X.beginPath();X.moveTo(-40-k*3,-8+k*4);X.bezierCurveTo(-80,-6+k*4,-110,0+k*4.5,-148+k*2,6+k*4.5);X.stroke();}
 X.strokeStyle='#14100c';X.lineWidth=7;X.beginPath();X.moveTo(-142,-3);X.lineTo(-152,30);X.stroke();
 X.fillStyle='#1b1815';X.beginPath();X.moveTo(-26,8);X.lineTo(-44,22);X.lineTo(-54,44);X.lineTo(-40,48);X.lineTo(-24,28);X.lineTo(-10,12);X.fill();
 const bl=X.createLinearGradient(0,-8,0,6);bl.addColorStop(0,'#566070');bl.addColorStop(.3,'#1e232c');bl.addColorStop(1,'#0e1116');X.fillStyle=bl;X.beginPath();X.roundRect(-4,-8,172,14,3);X.fill();
 X.fillStyle='#8a94a6';X.fillRect(0,-8,168,2);X.fillStyle='#07090c';X.fillRect(0,-1,168,2);
 X.fillStyle='#f2c14e';X.beginPath();X.arc(160,-10,3,0,7);X.fill();X.fillStyle='#2a2f38';X.fillRect(164,-8,6,14);
 X.fillStyle='#3a2210';X.beginPath();X.moveTo(24,6);X.lineTo(100,6);X.lineTo(104,13);X.lineTo(28,15);X.fill();
 const sv=X.createLinearGradient(0,-16,0,14);sv.addColorStop(0,'#f2f4f8');sv.addColorStop(.5,'#aab1be');sv.addColorStop(1,'#6f7787');X.fillStyle=sv;X.beginPath();X.roundRect(-36,-15,56,30,9);X.fill();X.strokeStyle='#3a4150';X.lineWidth=2;X.stroke();
 X.strokeStyle='rgba(40,48,64,.8)';X.lineWidth=1.4;X.beginPath();X.arc(-14,0,9,0,6.28);X.moveTo(-30,-6);X.quadraticCurveTo(-22,-12,-12,-9);X.moveTo(-6,6);X.quadraticCurveTo(4,12,12,5);X.stroke();
 X.strokeStyle='#cfd5e0';X.lineWidth=3;X.beginPath();X.arc(-8,18,11,.1,3.04);X.stroke();
 if(g.kick>.6){X.fillStyle='#fff2a8';X.beginPath();for(let k=0;k<8;k++){const r=k%2?10:32,an=k*Math.PI/4;X.lineTo(182+r*Math.cos(an),r*Math.sin(an));}X.fill();}
 X.restore();}
function dial(){const cx=W-40,cy=40,r=24,f=Math.max(0,g.time)/g.L.time;X.fillStyle='rgba(0,0,0,.5)';X.beginPath();X.arc(cx,cy,r,0,7);X.fill();X.strokeStyle=f<.2?'#ff8a8a':'#f2c14e';X.lineWidth=3;X.beginPath();X.arc(cx,cy,r,0,7);X.stroke();
 X.lineWidth=1.5;for(let k=0;k<12;k++){const an=k*Math.PI/6;X.beginPath();X.moveTo(cx+Math.cos(an)*(r-5),cy+Math.sin(an)*(r-5));X.lineTo(cx+Math.cos(an)*(r-1),cy+Math.sin(an)*(r-1));X.stroke();}
 const ha=-Math.PI/2+Math.PI*2*(1-f);X.lineWidth=2.5;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(ha)*(r-6),cy+Math.sin(ha)*(r-6));X.stroke();tx(''+Math.max(0,Math.ceil(g.time)),cx,cy+44,'center',14);}
function hud(){const L=g.L;tx('STAGE '+(g.i+1)+' · '+L.n.toUpperCase(),14,26,'left',14);
 const bx=230,bw=300,by=14;X.fillStyle='rgba(0,0,0,.35)';X.fillRect(bx,by,bw,12);X.fillStyle='#f2c14e';X.fillRect(bx,by,bw*Math.min(1,g.score/(L.goal*1.6)),12);
 [1,1.3,1.6].forEach(m=>{const x=bx+bw*m/1.6;X.fillStyle=g.score>=L.goal*m?'#fff':'#6b8a7c';X.beginPath();X.moveTo(x,by-4);X.lineTo(x+7,by+6);X.lineTo(x,by+16);X.lineTo(x-7,by+6);X.fill();});
 tx(''+g.score,380,50,'center',22);dial();
 tx('SHELLS '+g.ammo,14,442,'left',14);for(let k=0;k<2;k++){X.fillStyle=k<g.loaded?'#e8553d':'#444';X.fillRect(120+k*12,426,8,17);X.fillStyle=k<g.loaded?'#f2c14e':'#555';X.fillRect(120+k*12,438,8,5);}
 if(g.rel>0)tx('RELOADING…',400,442,'center',14,'#8fe3c0');
 if(g.combo>1)tx('COMBO ×'+g.combo,W-14,442,'right',18,'#8fe3c0');
 if(g.gr&&g.state=='play'&&Math.floor(performance.now()/400)%2)tx('DOCK AT THE GLOWING STATION ➜',400,84,'center',16,'#8fe3c0');
 if(g.ready>0)tx('READY… AIM!',400,220,'center',28,'#fff2a8');
}
function scenery(){
 const th=g.L.th,sky=X.createLinearGradient(0,0,0,GY);
 sky.addColorStop(0,th.sk[0]);sky.addColorStop(1,th.sk[1]);X.fillStyle=sky;X.fillRect(0,0,W,GY);
 if(th.stars)STARS.forEach(s=>{X.globalAlpha=.4+Math.sin(performance.now()/700+s[2])*.35;X.fillStyle='#fff';X.fillRect(s[0],s[1],s[2],s[2]);});
 X.globalAlpha=1;
 if(th.moon){X.fillStyle='#f4edcf';X.beginPath();X.arc(680,74,25,0,Math.PI*2);X.fill();}
 else if(th.sun){X.fillStyle=th.sun;X.beginPath();X.arc(680,74,31,0,Math.PI*2);X.fill();}
 X.fillStyle=th.h[0];X.beginPath();X.moveTo(0,245);X.quadraticCurveTo(150,160,300,250);X.quadraticCurveTo(510,145,800,235);X.lineTo(800,GY);X.lineTo(0,GY);X.fill();
 X.fillStyle=th.h[1];X.beginPath();X.moveTo(0,300);X.quadraticCurveTo(180,220,370,310);X.quadraticCurveTo(560,230,800,295);X.lineTo(800,GY);X.lineTo(0,GY);X.fill();
 X.fillStyle=th.gd;X.fillRect(0,GY,W,H-GY);
 X.fillStyle='rgba(255,255,255,.09)';X.fillRect(0,GY,W,4);
 g.amb.forEach(a=>{X.globalAlpha=.45;X.fillStyle=th.fx=='snow'?'#fff':th.fx=='fly'?'#e6f4a8':'#d7f0a2';X.beginPath();X.arc(a.x,a.y,th.fx=='snow'?2:1.6,0,Math.PI*2);X.fill();});X.globalAlpha=1;
 g.trees.slice().sort((a,b)=>a.b-b.b).forEach(t=>tree(t,th));
}
function cable(){
 X.strokeStyle='#302c25';X.lineWidth=7;X.beginPath();X.moveTo(0,RY);X.lineTo(W,RY);X.stroke();
 X.strokeStyle='#c1a56c';X.lineWidth=2;X.beginPath();X.moveTo(0,RY-2);X.lineTo(W,RY-2);X.stroke();
 const pulse=.5+.5*Math.sin(performance.now()/180);
 X.fillStyle='rgba(255,226,122,'+(.2+pulse*.25)+')';X.beginPath();X.arc(SX,RY,22+pulse*5,0,Math.PI*2);X.fill();
 X.fillStyle='#f2c14e';X.beginPath();X.arc(SX,RY,8,0,Math.PI*2);X.fill();
 X.strokeStyle='#f2c14e';X.lineWidth=3;X.beginPath();X.moveTo(SX,RY+10);X.lineTo(SX,GY-6);X.stroke();
 X.fillStyle='#e7bd53';X.fillRect(SX-25,GY-8,50,8);
}
function draw(){
 if(!g)return;
 X.save();
 if(g.shake>0)X.translate((Math.random()-.5)*g.shake*8,(Math.random()-.5)*g.shake*6);
 scenery();cable();
 if(!g.L.easy)g.L.ob.forEach(o=>pillar(o,g.L.th));
 g.T.forEach(t=>bird(t));
 const p=pts();
 X.strokeStyle='rgba(25,24,20,.8)';X.lineWidth=3;X.beginPath();X.moveTo(g.x,RY);X.lineTo(p.ex,p.ey);X.stroke();
 cabin(p);gun(p);
 g.fx.forEach(f=>{
  if(f.tr){X.globalAlpha=Math.max(0,f.life/.12);X.strokeStyle='#fff2a8';X.lineWidth=2;X.beginPath();X.moveTo(f.x0,f.y0);X.lineTo(f.x,f.y);X.stroke();X.globalAlpha=1;}
  else if(f.vx!=null){X.globalAlpha=Math.max(0,f.life/.7);X.fillStyle=f.col||'#fff';X.fillRect(f.x-2,f.y-2,4,4);X.globalAlpha=1;}
  else if(f.s)tx(f.s,f.x,f.y,'center',f.z||18,f.col);
 });
 if(g.flash>0){X.fillStyle='rgba(255,80,70,'+(g.flash*.18)+')';X.fillRect(0,0,W,H);}
 hud();X.restore();
}
let lastFrame=performance.now();
function frame(now){const dt=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;if(g)upd(dt);draw();requestAnimationFrame(frame);}
requestAnimationFrame(frame);