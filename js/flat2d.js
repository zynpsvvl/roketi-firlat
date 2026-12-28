/* Düz (2D) uzay üssü sahnesi: roket, yakıt deposu, astronot. 3D motor yerine tek bir 2D tuval kullanır. */
(function(){
const DEFTER=window.TEMA2D==='defter';
const TH=DEFTER?{
  ink:'#3A2A2A',shade:false,W:'#FBF8F0',red:'#D9434E',nozzle:'#B9AEA6',win:'#8FD0EC',ring:'#F3C53F',pad:'#F3C53F',padTop:'#E9DCC0',
  tower:'#FBF8F0',arm:'#E3D3A8',beacon:'#D9434E',OFF:'#F0E6D2',glass:'rgba(143,208,236,0.18)',cap:'#E9DCC0',visor:'#3A2A2A',puff:'#FFFFFF',spark:'#F3C53F',
  shadow:'rgba(58,42,42,0.16)',flame:'#F08A3C',flame2:'#F3C53F'
}:{
  ink:null,shade:true,W:'#EEF1F8',red:'#FF7A45',nozzle:'#5A6399',win:'#6FC3F0',ring:'#C9CFE3',pad:'#38417C',padTop:'#4A548F',
  tower:'#C9CFE3',arm:'#7E87B8',beacon:'#FF7A45',OFF:'#2C3568',glass:'rgba(150,180,255,0.10)',cap:'#4A548F',visor:'#1B2247',puff:'#E6E9F5',spark:'#FFD166',
  shadow:'rgba(5,8,28,0.35)',flame:'#FF8A3D',flame2:'#FFE08A'
};
window.AVATARLAR=[{ad:'Turkuaz Kaşif',renk:'#2FB3A8'},{ad:'Turuncu Pilot',renk:'#F08A3C'},{ad:'Mor Yıldız',renk:'#8E6CCF'}];
const lerp=(a,b,k)=>a+(b-a)*k,eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
let CPX=0.01; // bir CSS pikselinin dünya birimindeki karşılığı

function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.arcTo(x+w,y,x+w,y+r,r);c.lineTo(x+w,y+h-r);c.arcTo(x+w,y+h,x+w-r,y+h,r);
  c.lineTo(x+r,y+h);c.arcTo(x,y+h,x,y+h-r,r);c.lineTo(x,y+r);c.arcTo(x,y,x+r,y,r);c.closePath();}
function circ(c,x,y,r){c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2);}
/* Bir şekli tema tarzında çiz: düz temada gölgeli dolgu, defter temasında kayık dolgu + mürekkep çizgi */
function shape(c,fn,fill,o={}){
  const ink=TH.ink&&o.ink!==false;
  if(fill){c.save();if(ink&&o.off!==false)c.translate(2.2*CPX,-2.2*CPX);c.beginPath();fn(c);c.fillStyle=fill;c.fill();c.restore();}
  if(!ink&&TH.shade&&o.shade!=null&&fill){c.save();c.beginPath();fn(c);c.clip();c.fillStyle=`rgba(8,12,40,${o.sa||0.14})`;c.fillRect(o.shade,-50,100,100);c.restore();}
  if(ink){const lw=(o.lw||2.6)*CPX;c.beginPath();fn(c);c.strokeStyle=TH.ink;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke();
    c.save();c.translate(-0.9*CPX,1.1*CPX);c.globalAlpha*=0.28;c.lineWidth=lw*0.55;c.stroke();c.restore();}
}
function limb(c,x,y,ang,len,w,col,endCol,endR){const ex=x+Math.sin(ang)*len,ey=y-Math.cos(ang)*len;c.lineCap='round';
  if(TH.ink){c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.strokeStyle=TH.ink;c.lineWidth=w+5*CPX;c.stroke();}
  c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  shape(c,k=>circ(k,ex,ey,endR),endCol,{lw:2.2,off:false});}

/* ---------------- astronot ---------------- */
function newAstro(col){return {col,x:-1.35,y:0,s:0.95,alpha:1,visible:true,act:null,actT:0,p:{}};}
function animAstro(A,t,dt){A.actT+=dt;const k=A.actT;
  let bob=Math.sin(t*2.2)*0.03,armL=0.18+Math.sin(t*1.8)*0.05,armR=-0.18-Math.sin(t*1.8)*0.05,head=Math.sin(t*0.9)*0.05,jump=0,lean=0,legL=0,legR=0;
  if(A.act==='yay'&&k<1.1){const p=k/1.1;jump=Math.sin(p*Math.PI)*0.9;armL=2.6;armR=-2.6;}
  else if(A.act==='uzgun'&&k<1.2){head=Math.sin(k*14)*0.18*(1-k/1.2);lean=0.06;armL=0.06;armR=-0.06;}
  else if(A.act==='el'){armR=-2.4+Math.sin(t*9)*0.45;armL=0.2;}
  if(A.act==='yuru'){const w=Math.sin(t*11);legL=w*0.4;legR=-w*0.4;armL=0.2+w*0.3;armR=-0.2+w*0.3;bob=Math.abs(w)*0.05;head=0;}
  else if(jump>0.05){legL=-0.25;legR=0.25;}
  A.p={bob,jump,armL,armR,head,lean,legL,legR};}
function drawAstro(c,A){const P=A.p||{},col=A.col;c.save();c.translate(A.x,A.y);c.globalAlpha*=A.alpha;
  // gölge
  const js=Math.min(P.jump||0,0.9);c.beginPath();c.ellipse(0,0.02,0.6*(1-js*0.35)*A.s,0.13*A.s,0,0,7);c.fillStyle=TH.shadow;c.fill();
  c.scale(A.s,A.s);c.translate(0,(P.bob||0)+(P.jump||0));c.rotate(-(P.lean||0));
  // bacaklar
  limb(c,-0.17,0.74,P.legL||0,0.5,0.24,TH.W,col,0.15);limb(c,0.17,0.74,P.legR||0,0.5,0.24,TH.W,col,0.15);
  // sırt çantası, gövde
  shape(c,k=>rr(k,-0.4,0.78,0.8,0.72,0.14),col,{shade:0.15});
  shape(c,k=>rr(k,-0.34,0.64,0.68,0.84,0.3),TH.W,{shade:0.12});
  c.save();c.beginPath();rr(c,-0.34,0.64,0.68,0.84,0.3);c.clip();c.fillStyle=col;c.fillRect(-0.4,0.84,0.8,0.11);c.restore();
  shape(c,k=>circ(k,0.12,1.2,0.07),col,{lw:1.8,off:false});shape(c,k=>circ(k,-0.1,1.2,0.06),'#F3C53F',{lw:1.8,off:false});
  // kollar
  limb(c,-0.36,1.32,-(P.armL||0),0.48,0.2,TH.W,col,0.12);limb(c,0.36,1.32,-(P.armR||0),0.48,0.2,TH.W,col,0.12);
  // kask
  c.save();c.translate(0,1.78);c.rotate(P.head||0);
  c.lineCap='round';c.beginPath();c.moveTo(0.2,0.3);c.lineTo(0.26,0.56);c.strokeStyle=TH.ink||TH.W;c.lineWidth=0.05;c.stroke();
  shape(c,k=>circ(k,0.26,0.6,0.07),col,{lw:1.8,off:false});
  shape(c,k=>circ(k,0,0,0.44),TH.W,{shade:0.16});
  shape(c,k=>k.ellipse(0,-0.02,0.31,0.24,0,0,7),TH.visor,{lw:2,off:false});
  c.beginPath();c.ellipse(-0.12,0.06,0.09,0.05,-0.4,0,7);c.fillStyle='rgba(255,255,255,0.75)';c.fill();
  c.fillStyle=col;c.fillRect(-0.3,-0.42,0.6,0.07);
  c.restore();c.restore();}

/* ---------------- istasyon ---------------- */
class Station{
  constructor(x,colorHex){this.x=x;this.col=colorHex;this.rocket={pos:[0,1.1,0],rot:[0,0,0]};this.flame={visible:false,scl:[1,1,1]};
    this.pilot={visible:false,s:0,rot:0};this.A=newAstro(colorHex);
    this.cells=[];for(let i=0;i<10;i++)this.cells.push({lit:0});
    this.puffs=[];for(let i=0;i<34;i++)this.puffs.push({life:0});this.sparks=[];for(let i=0;i<16;i++)this.sparks.push({life:0});
    this.fuel=0;this.state='idle';this.launchT=0;this.shake=0;this.t=0;}
  setFuel(n){n=Math.max(0,Math.min(10,n));for(let i=this.fuel;i<n;i++){this.cells[i].lit=0.001;this.burst(i);}
    for(let i=n;i<10;i++)this.cells[i].lit=0;this.fuel=n;this.shake=0.25;}
  burst(i){const y=0.8+i*0.47;let k=0;for(const s of this.sparks){if(s.life<=0&&k<6){s.life=1;s.v=[(Math.random()-.5)*2.5,1.5+Math.random()*2];s.x=2.35;s.y=y;k++;}}}
  puff(x,y,big=1){const p=this.puffs.find(p=>p.life<=0);if(!p)return;p.life=1;p.x=x;p.y=y;p.v=[(Math.random()-.5)*2.4*big,0.15+Math.random()*0.6];p.base=0.3+Math.random()*0.35*big;}
  react(kind){this.A.act=kind;this.A.actT=0;}
  launch(){this.seq=null;this.state='launch';this.launchT=0;this.flame.visible=true;}
  board(){this.seq={k:'board',t:0,fx:this.A.x,fy:this.A.y};this.A.act='yuru';this.A.actT=0;}
  fizzle(){this.seq={k:'fizzle',t:0};}
  showAstro(){const A=this.A;A.visible=true;A.alpha=1;A.x=-1.35;A.y=0;A.s=0.95;this.pilot.visible=false;this.pilot.s=0;}
  reset(){this.state='idle';this.seq=null;this.rocket.pos=[0,1.1,0];this.rocket.rot=[0,0,0];this.flame.visible=false;this.setFuel(0);this.A.act=null;this.showAstro();this.puffs.forEach(p=>p.life=0);}
  runSeq(t,dt){const S=this.seq;if(!S)return;S.t+=dt;const T=S.t,A=this.A;
    if(S.k==='board'){const T1=[-0.5,0.57],H=[0,2.35];
      if(T<1.4){const p=eio(T/1.4),u=sm(0.45,0.8,p);A.x=lerp(S.fx,T1[0],p);A.y=T1[1]*u+Math.sin(u*Math.PI)*0.2;}
      else if(T<2.2){const q=(T-1.4)/0.8,e=eio(q);if(A.act!=='yay'){A.act='yay';A.actT=0.25;}
        A.x=lerp(T1[0],H[0],e);A.y=lerp(T1[1],H[1],e)+Math.sin(q*Math.PI)*0.7;A.s=0.95*(1-0.72*e);A.alpha=q>0.7?Math.max(0,1-(q-0.7)/0.3):1;}
      else{A.visible=false;this.pilot.visible=true;const k=Math.min(1,(T-2.2)/0.35);this.pilot.s=1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);if(T>2.6)S.k='inside';}}
    if(S.k==='inside'||(S.k==='board'&&T>2.2))this.pilot.rot=Math.sin(t*2)*0.15;
    if(S.k==='fizzle'){const f=this.fuel/10,Hh=0.12+f*1.3;this.pilot.rot=Math.sin(t*9)*0.25;
      if(T<2.4){const on=Math.sin(T*23)>0.2-f*0.9;this.flame.visible=on;const fs=0.35+f*0.45;this.flame.scl=[fs,fs*(0.7+Math.random()*0.5),fs];
        this.rocket.pos[1]=1.1+Hh*Math.sin(Math.PI*Math.min(1,T/2.4));this.rocket.rot[2]=Math.sin(t*50)*0.03;if(on&&Math.random()<0.45)this.puff((Math.random()-.5)*0.9,0.5,0.7);}
      else{this.flame.visible=false;this.rocket.pos[1]=1.1;this.rocket.rot[2]*=0.85;if(!S.pof){S.pof=1;for(let i=0;i<9;i++)this.puff((Math.random()-.5)*1.4,0.45+Math.random()*0.3,1.3);}}
      if(T>3.0&&!S.out){S.out=1;this.showAstro();this.react('uzgun');}
      if(T>3.8)this.seq=null;}}
  update(t,dt){this.t=t;this.runSeq(t,dt);animAstro(this.A,t,dt);
    this.cells.forEach(c=>{if(c.lit>0)c.lit=Math.min(1,c.lit+dt*2.5);});
    this.sparks.forEach(s=>{if(s.life>0){s.life-=dt*1.4;s.v[1]-=dt*3;s.x+=s.v[0]*dt;s.y+=s.v[1]*dt;}});
    if(this.state==='idle'){this.shake=Math.max(0,this.shake-dt);this.rocket.rot[2]=Math.sin(t*50)*0.04*this.shake;
      if(this.fuel>=6&&Math.random()<dt*(this.fuel-5)*0.25)this.puff((Math.random()-.5)*0.6,0.5,0.45);}
    if(this.state==='launch'){this.launchT+=dt;const T=this.launchT;const f=0.85+Math.sin(t*45)*0.12;this.flame.scl=[f,f*(1+Math.min(T,1)),f];
      if(T<1.2){this.rocket.pos[1]=1.1;this.rocket.rot[2]=Math.sin(t*60)*0.012;for(let i=0;i<2;i++)this.puff((Math.random()-.5)*1.6,0.45,1.6);}
      else{const u=T-1.2;this.rocket.pos[1]=1.1+u*u*2.4;this.rocket.rot[2]=Math.sin(t*30)*0.006;if(u<1.6)this.puff((Math.random()-.5)*1.2,0.45+Math.random(),1.4);}
      if(T>5.5)this.state='gone';}
    this.puffs.forEach(p=>{if(p.life>0){p.life-=dt*0.55;p.x+=p.v[0]*dt;p.y+=p.v[1]*dt;}});}
  draw(c){const t=this.t,col=this.col;c.save();c.translate(this.x,0);
    // zemin gölgesi
    c.beginPath();c.ellipse(0.2,0.02,3.0,0.32,0,0,7);c.fillStyle=TH.shadow;c.fill();
    // kule
    c.save();c.translate(-2.1,0);
    shape(c,k=>{rr(k,0.1,3.52,1.35,0.16,0.08);},TH.arm);shape(c,k=>{rr(k,0.1,1.92,1.35,0.16,0.08);},TH.arm);
    shape(c,k=>rr(k,-0.18,0,0.36,5.85,0.18),TH.tower,{shade:0.04,sa:0.18});
    c.fillStyle=col;[1.35,3.55].forEach(y=>{shape(c,k=>rr(k,-0.24,y,0.48,0.16,0.07),col,{lw:2,off:false});});
    const bk=0.5+0.5*Math.max(0,Math.sin(t*3));c.globalAlpha=0.25*bk;c.beginPath();circ(c,0,5.98,0.42);c.fillStyle=TH.beacon;c.fill();c.globalAlpha=1;
    shape(c,k=>circ(k,0,5.98,0.17),TH.beacon,{lw:2.2});c.restore();
    // rampa
    shape(c,k=>rr(k,-1.95,0,3.9,0.5,0.2),TH.pad,{shade:0.9,sa:0.18});
    for(let i=0;i<10;i++){const a=0.3+0.7*Math.max(0,Math.sin(t*3-i*0.63));c.globalAlpha=a;c.beginPath();circ(c,-1.62+i*0.36,0.25,0.07);c.fillStyle=col;c.fill();c.globalAlpha=1;}
    shape(c,k=>rr(k,-1.3,0.45,2.6,0.14,0.06),TH.padTop);
    // yakıt deposu
    c.save();c.translate(2.35,0);
    shape(c,k=>rr(k,-1.2,0.95,0.7,0.14,0.07),TH.arm);
    shape(c,k=>rr(k,-0.7,0,1.4,0.42,0.14),TH.pad,{shade:0.2,sa:0.18});
    shape(c,k=>rr(k,-0.55,0.4,1.1,5.05,0.5),TH.glass,{lw:2.4,off:false});
    if(!TH.ink){c.beginPath();rr(c,-0.55,0.4,1.1,5.05,0.5);c.strokeStyle='rgba(180,200,255,0.35)';c.lineWidth=2*CPX;c.stroke();}
    this.cells.forEach((cl,i)=>{const y=0.62+i*0.47,k=cl.lit,pop=k>0?1+Math.sin(k*Math.PI)*0.22:1;c.save();c.translate(0,y+0.18);c.scale(pop,pop);
      if(k>0&&!TH.ink){c.globalAlpha=0.22+0.12*Math.sin(t*3+i*0.6);c.beginPath();rr(c,-0.55,-0.27,1.1,0.54,0.18);c.fillStyle=col;c.fill();c.globalAlpha=1;}
      shape(c,q=>rr(q,-0.42,-0.18,0.84,0.36,0.12),k>0?col:TH.OFF,{lw:2,off:false,shade:0.15});c.restore();});
    shape(c,k=>rr(k,-0.62,5.35,1.24,0.3,0.12),TH.cap,{shade:0.25});
    c.restore();
    // kıvılcımlar
    this.sparks.forEach(s=>{if(s.life>0){c.globalAlpha=Math.max(0,s.life);c.beginPath();circ(c,s.x,s.y,0.07);c.fillStyle=TH.spark;c.fill();}});c.globalAlpha=1;
    // astronot (roketin önünde ama kuleden önce çizilmesin diye burada)
    // roket
    const dy=this.rocket.pos[1]-1.1;c.save();c.translate(0,0.59+dy);c.rotate(this.rocket.rot[2]||0);this.drawRocket(c,t);c.restore();
    // duman
    this.puffs.forEach(p=>{if(p.life>0){const s=p.base*(1+(1-p.life)*2.2);c.globalAlpha=Math.max(0,Math.min(1,p.life*1.1))*(TH.ink?1:0.85);
      shape(c,k=>circ(k,p.x,p.y,s),TH.puff,{lw:2,off:false});}});c.globalAlpha=1;
    if(this.A.visible)drawAstro(c,this.A);
    c.restore();}
  drawRocket(c,t){const col=this.col;
    if(this.flame.visible){const f=this.flame.scl,L=1.9*f[1],w=0.46*f[0];
      shape(c,k=>{k.moveTo(-w,-0.3);k.quadraticCurveTo(-w*0.9,-0.3-L*0.45,0,-0.3-L);k.quadraticCurveTo(w*0.9,-0.3-L*0.45,w,-0.3);k.closePath();},TH.flame,{lw:2.2,off:false});
      shape(c,k=>{k.moveTo(-w*0.55,-0.3);k.quadraticCurveTo(-w*0.5,-0.3-L*0.3,0,-0.3-L*0.62);k.quadraticCurveTo(w*0.5,-0.3-L*0.3,w*0.55,-0.3);k.closePath();},TH.flame2,{ink:false});}
    const fin=s=>k=>{k.moveTo(0.5*s,1.7);k.quadraticCurveTo(1.2*s,1.0,1.18*s,-0.05);k.quadraticCurveTo(0.9*s,0.1,0.5*s,0.3);k.closePath();};
    shape(c,fin(-1),TH.red);shape(c,fin(1),TH.red,{shade:0.6,sa:0.16});
    shape(c,k=>{k.moveTo(-0.34,0.06);k.lineTo(0.34,0.06);k.lineTo(0.48,-0.32);k.lineTo(-0.48,-0.32);k.closePath();},TH.nozzle,{shade:0.08});
    const body=k=>{k.moveTo(-0.55,0);k.quadraticCurveTo(-0.98,1.6,-0.84,2.9);k.quadraticCurveTo(-0.72,3.85,-0.48,4.15);k.lineTo(0.48,4.15);
      k.quadraticCurveTo(0.72,3.85,0.84,2.9);k.quadraticCurveTo(0.98,1.6,0.55,0);k.closePath();};
    shape(c,body,TH.W,{shade:0.22,sa:0.13});
    c.save();c.beginPath();body(c);c.clip();c.fillStyle=col;c.fillRect(-1.2,0.8,2.4,0.3);c.fillRect(-1.2,3.38,2.4,0.14);c.restore();
    if(TH.ink){c.beginPath();body(c);c.strokeStyle=TH.ink;c.lineWidth=2.6*CPX;c.stroke();}
    shape(c,k=>{k.moveTo(-0.48,4.15);k.quadraticCurveTo(-0.46,4.78,0,5.15);k.quadraticCurveTo(0.46,4.78,0.48,4.15);k.closePath();},TH.red,{shade:0.12,sa:0.16});
    shape(c,k=>rr(k,-0.09,-0.02,0.18,1.25,0.09),TH.red,{lw:2.2});
    // pencere ve pilot
    shape(c,k=>circ(k,0,2.45,0.44),TH.ring,{lw:2.4});
    shape(c,k=>circ(k,0,2.45,0.33),TH.win,{lw:2,off:false});
    if(this.pilot.visible&&this.pilot.s>0.01){c.save();c.beginPath();circ(c,0,2.45,0.33);c.clip();c.translate(0,2.38);c.rotate(this.pilot.rot);c.scale(this.pilot.s,this.pilot.s);
      shape(c,k=>circ(k,0,0,0.25),TH.W,{lw:1.8,off:false});shape(c,k=>k.ellipse(0,-0.01,0.18,0.14,0,0,7),TH.visor,{ink:false});
      c.fillStyle=col;c.fillRect(-0.18,-0.25,0.36,0.05);c.beginPath();circ(c,0.15,0.3,0.05);c.fill();c.restore();}
    c.beginPath();c.ellipse(-0.12,2.58,0.1,0.06,-0.5,0,7);c.fillStyle='rgba(255,255,255,0.8)';c.fill();}
}

/* ---------------- dünya ---------------- */
class World{
  constructor(cv,bgCanvas){this.cv=cv;this.c=cv.getContext('2d');if(bgCanvas)bgCanvas.style.display='none';this.t=0;this.stations=[];this.planets={visible:true};
    this.stars=[];for(let i=0;i<180;i++)this.stars.push([Math.random(),Math.random()*0.8,Math.random()*1.1+0.4,Math.random()*6]);
    this.craters=[[-7,-0.5,1.1],[6.5,-0.9,0.8],[-4.5,-2.4,1.3],[9,-1.6,1.1],[-12,-1.1,1.6],[3.5,-3.4,1.5],[12,-0.6,1.0],[-9.5,-3.4,1.0]];
    this.rocks=[[-5.2,-0.15,0.4],[5.6,-0.3,0.32],[-8.6,-0.6,0.55],[8.2,-0.2,0.42]];this.camY=0;}
  setup(players){const n=players.length;const xs=n===2?[-4.3,4.3]:[0];this.stations=players.map((p,i)=>new Station(xs[i],p.renk));this.n=n;this.camY=0;this._snap=true;}
  resize(w,h){this.w=w;this.h=h;const d=Math.min(window.devicePixelRatio||1,2);this.dpr=d;this.cv.width=Math.round(w*d);this.cv.height=Math.round(h*d);this.cv.style.width=w+'px';this.cv.style.height=h+'px';this.bgCache=null;}
  camFor(view,snap){this.view=view;if(snap)this._snap=true;}
  drawBg(c,W,H,d){
    if(!this.bgCache){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const L=Math.min(W,H);
      if(DEFTER){x.fillStyle='#F7EFE1';x.fillRect(0,0,W,H);const st=34*d;x.strokeStyle='rgba(160,145,120,0.22)';x.lineWidth=1.2*d;
        for(let i=st;i<W;i+=st){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke();}for(let j=st;j<H;j+=st){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke();}
        x.strokeStyle='rgba(226,110,120,0.5)';x.lineWidth=2.5*d;x.beginPath();x.moveTo(st*2.2,0);x.lineTo(st*2.2,H);x.stroke();}
      else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#090D26');g.addColorStop(0.55,'#141B42');g.addColorStop(1,'#212A5A');x.fillStyle=g;x.fillRect(0,0,W,H);
        const rg=x.createRadialGradient(W*0.75,H*0.25,0,W*0.75,H*0.25,L*0.7);rg.addColorStop(0,'rgba(90,110,200,0.16)');rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);}
      this.bgCache=cv;this.planetCache=null;}
    c.drawImage(this.bgCache,0,0);
    if(this.planets.visible){const L=Math.min(W,H);c.save();
      if(DEFTER){const ink='#3A2A2A';c.lineJoin='round';c.lineCap='round';
        const px=W*0.12,py=H*0.17,pr=L*0.065;c.translate(px,py);c.rotate(-0.35);
        c.beginPath();c.ellipse(0,0,pr*1.9,pr*0.5,0,Math.PI,2*Math.PI);c.strokeStyle=ink;c.lineWidth=5*d;c.stroke();c.strokeStyle='#F3C53F';c.lineWidth=2.5*d;c.stroke();
        c.beginPath();c.arc(0,0,pr,0,7);c.fillStyle='#EE8FB2';c.fill();c.strokeStyle=ink;c.lineWidth=3*d;c.stroke();
        c.beginPath();c.ellipse(0,0,pr*1.9,pr*0.5,0,0,Math.PI);c.strokeStyle=ink;c.lineWidth=5*d;c.stroke();c.strokeStyle='#F3C53F';c.lineWidth=2.5*d;c.stroke();c.restore();c.save();
        const star=(cx,cy,r,col)=>{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.45:r;c.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q);}c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=2.4*d;c.stroke();};
        [[0.88,0.12,0.022,'#F3C53F'],[0.3,0.08,0.014,'#8FD0EC'],[0.62,0.2,0.012,'#F3C53F'],[0.94,0.42,0.016,'#EE8FB2'],[0.06,0.48,0.013,'#F3C53F']].forEach(([a,b,r,col])=>star(a*W,b*H,r*L,col));
        c.beginPath();c.arc(W*0.82,H*0.3,L*0.03,0,7);c.fillStyle='#8FD0EC';c.fill();c.strokeStyle=ink;c.lineWidth=2.6*d;c.stroke();}
      else{const px=W*0.14,py=H*0.2,pr=L*0.12;c.translate(px,py);
        c.beginPath();c.arc(0,0,pr,0,7);c.fillStyle='#273069';c.fill();
        c.save();c.beginPath();c.arc(0,0,pr,0,7);c.clip();c.beginPath();c.arc(pr*0.35,pr*0.2,pr*1.05,0,7);c.fillStyle='#1E2659';c.fill();
        c.fillStyle='rgba(255,255,255,0.05)';c.fillRect(-pr,-pr*0.35,pr*2,pr*0.18);c.fillRect(-pr,pr*0.15,pr*2,pr*0.1);c.restore();
        c.rotate(-0.3);c.beginPath();c.ellipse(0,0,pr*1.75,pr*0.36,0,0,7);c.strokeStyle='rgba(255,170,110,0.45)';c.lineWidth=3*d;c.stroke();
        c.restore();c.save();c.beginPath();c.arc(W*0.86,H*0.14,L*0.028,0,7);c.fillStyle='#FF8A3D';c.globalAlpha=0.8;c.fill();}
      c.restore();}
    if(!DEFTER){const sh=this.camY*6*d;this.stars.forEach(([x,y,r,ph])=>{const a=0.35+0.65*Math.sin(this.t*1.3+ph)**2;const yy=((y*H+sh)%H+H)%H;c.globalAlpha=a;c.fillStyle='#fff';c.beginPath();c.arc(x*W,yy,r*d,0,7);c.fill();});c.globalAlpha=1;}}
  frame(dt){this.t+=dt;const t=this.t;this.stations.forEach(s=>s.update(t,dt));
    const c=this.c,d=this.dpr||1,W=this.cv.width,H=this.cv.height,w=this.w||1,h=this.h||1;
    const tv=this.view||{top:0,bottom:1};if(!this._cv||this._snap){this._cv={top:tv.top,bottom:tv.bottom,shiftX:tv.shiftX||0,zoom:tv.zoom||1};this._snap=false;}
    const kk=Math.min(1,dt*3);['top','bottom','shiftX','zoom'].forEach(key=>{const tg=key==='zoom'?(tv.zoom||1):key==='shiftX'?(tv.shiftX||0):tv[key];this._cv[key]+=(tg-this._cv[key])*kk;});const v=this._cv;
    let target=0;const ls=this.stations.find(s=>s.state==='launch'||s.state==='gone');if(ls&&this.n===1)target=Math.min((ls.rocket.pos[1]-1.1)*0.75,18);
    this.camY+=(target-this.camY)*Math.min(1,dt*2.5);
    c.setTransform(1,0,0,1,0,0);this.drawBg(c,W,H,d);
    const two=this.n===2,sceneW=two?15:6.8,hp=(v.bottom-v.top)*h;let s=Math.min(hp/7.3,w*0.94/sceneW)/(v.zoom||1);s=Math.min(s,170);
    const cx=w/2*(1+(v.shiftX||0)),cy=(v.top+v.bottom)/2*h,midY=2.95+this.camY;CPX=1/s;
    c.setTransform(s*d,0,0,-s*d,cx*d,(cy+midY*s)*d);
    // zemin
    const gy=0,left=-cx/s-1,right=(w-cx)/s+1,bot=-(h-cy)/s-midY-1;
    c.beginPath();c.moveTo(left,gy-0.35);c.quadraticCurveTo((left+right)/2,gy+0.55,right,gy-0.35);c.lineTo(right,bot);c.lineTo(left,bot);c.closePath();
    if(DEFTER){c.save();c.clip();c.strokeStyle='rgba(58,42,42,0.18)';c.lineWidth=2*CPX;for(let x=Math.floor(left);x<right;x+=0.35){c.beginPath();c.moveTo(x,gy+0.6);c.lineTo(x+1.2,bot);c.stroke();}c.restore();
      c.beginPath();c.moveTo(left,gy-0.35);c.quadraticCurveTo((left+right)/2,gy+0.55,right,gy-0.35);c.strokeStyle=TH.ink;c.lineWidth=3*CPX;c.stroke();}
    else{c.fillStyle='#262F60';c.fill();c.save();c.clip();c.beginPath();c.moveTo(left,gy-0.95);c.quadraticCurveTo((left+right)/2,gy-0.05,right,gy-0.95);c.lineTo(right,bot);c.lineTo(left,bot);c.closePath();c.fillStyle='#202853';c.fill();c.restore();}
    this.craters.forEach(([x,y,r])=>{if(DEFTER)shape(c,k=>k.ellipse(x,y,r,r*0.22,0,0,7),'#E9DCC0',{lw:2.2});else{c.beginPath();c.ellipse(x,y,r,r*0.22,0,0,7);c.fillStyle='#1A2148';c.fill();c.beginPath();c.ellipse(x,y+r*0.05,r*0.85,r*0.15,0,0,Math.PI);c.fillStyle='#2E386E';c.fill();}});
    this.rocks.forEach(([x,y,r])=>shape(c,k=>k.ellipse(x,y+r*0.35,r,r*0.6,0,0,7),DEFTER?'#E3D3A8':'#3A447E',{shade:x+r*0.2,sa:0.2,lw:2.2}));
    this.stations.forEach(st=>st.draw(c));
    c.setTransform(1,0,0,1,0,0);}
}
function avatarImages(){const cv=document.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d');
  return AVATARLAR.map(a=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,300,300);const s=300/2.75;CPX=1/s;c.setTransform(s,0,0,-s,150,282);
    const A=newAstro(a.renk);A.x=0;A.s=1;animAstro(A,0.3,0);A.p.bob=0;drawAstro(c,A);return cv.toDataURL('image/png');});}
window.SPACE={World,Station,avatarImages};
})();
