/* Uzay üssü sahnesi: roket, yakıt deposu, astronot, gezegenler (yumuşak, yuvarlatılmış modeller) */
(function(){
const {Geo,Node,Renderer,hex}=E3;
const bodyProf=Geo.smooth([[0.42,0],[0.62,0.18],[0.77,0.55],[0.86,1.1],[0.89,1.9],[0.86,2.7],[0.77,3.3],[0.63,3.8],[0.5,4.1]],6);
const noseProf=Geo.smooth([[0.5,4.1],[0.41,4.38],[0.3,4.63],[0.17,4.84],[0.06,4.97],[0.0001,5.0]],5);
const G={
  body:Geo.lathe(bodyProf,56), nose:Geo.lathe(noseProf,56),
  band:Geo.rcyl(0.9,0.9,0.3,0.04,56), nozzle:Geo.lathe(Geo.smooth([[0.3,0.05],[0.36,-0.1],[0.47,-0.3],[0.56,-0.48],[0.5,-0.5],[0.0001,-0.4]],4),40),
  fin:Geo.fin(), win:Geo.sphere(0.3,32,20), ring:Geo.torus(0.33,0.065,40,14),
  flame:Geo.lathe(Geo.smooth([[0.0001,-2.0],[0.18,-1.5],[0.34,-0.9],[0.42,-0.4],[0.4,0]],5),28), flame2:Geo.lathe(Geo.smooth([[0.0001,-1.2],[0.16,-0.8],[0.26,-0.35],[0.26,0]],4),24),
  pad:Geo.rcyl(1.95,2.15,0.5,0.07,64), padTop:Geo.rcyl(1.3,1.3,0.12,0.03,64), lamp:Geo.sphere(0.09,14,10),
  pillar:Geo.capsule(0.2,5.4,28), pring:Geo.torus(0.24,0.05,32,10), arm:Geo.capsule(0.09,1.15,18), beacon:Geo.sphere(0.16,18,12),
  tubeBase:Geo.rcyl(0.7,0.78,0.4,0.06,48), tube:Geo.capsule(0.58,4.7,40), cell:Geo.rcyl(0.43,0.43,0.38,0.06,40), pipe:Geo.capsule(0.08,1.0,16),
  ground:Geo.sphere(80,96,48), blob:Geo.rcyl(1,1,0.01,0.001,40), rock:Geo.sphere(1,24,16),
  planet:Geo.sphere(1,56,32), pRing:Geo.torus(1,0.05,80,10), puff:Geo.sphere(1,20,14), spark:Geo.sphere(1,10,8),
  helmet:Geo.sphere(0.42,40,28), visor:Geo.sphere(0.3,36,24), torso:Geo.capsule(0.34,0.42,32), limb:Geo.capsule(0.11,0.42,20), boot:Geo.capsule(0.14,0.14,20),
  pack:Geo.rcyl(0.27,0.27,0.62,0.06,28), belt:Geo.torus(0.35,0.055,40,12), antenna:Geo.capsule(0.025,0.28,8), knob:Geo.sphere(0.06,14,10)
};
window.AVATARLAR=[{ad:'Turkuaz Kaşif',renk:'#2FB3A8'},{ad:'Turuncu Pilot',renk:'#F08A3C'},{ad:'Mor Yıldız',renk:'#8E6CCF'}];
const shadow=(r,a=0.32,x=0,z=0)=>new Node(G.blob,{blob:true,outline:false,color:hex('#2A1E52'),alpha:a,pos:[x,0.03,z],scl:[r,1,r]});

function astronaut(colorHex){
  const c=hex(colorHex),W=hex('#F3F4F9'),D=hex('#1E2A4A');
  const root=new Node();const bodyN=new Node(null,{pos:[0,0,0]});root.add(shadow(0.62,0.35));root.add(bodyN);
  const torso=new Node(G.torso,{color:W,pos:[0,1.05,0],shine:0.3});const belt=new Node(G.belt,{color:c,pos:[0,0.88,0]});
  const pack=new Node(G.pack,{color:c,pos:[0,1.1,-0.33],rot:[Math.PI/2,0,0],scl:[1,0.55,1]});
  const chest=new Node(G.knob,{color:c,pos:[0.12,1.2,0.33],scl:[1.4,1.4,0.6],emissive:0.2});const chest2=new Node(G.knob,{color:hex('#F3C53F'),pos:[-0.1,1.2,0.33],scl:[1.1,1.1,0.6],emissive:0.2});
  const head=new Node(null,{pos:[0,1.72,0]});
  head.add(new Node(G.helmet,{color:W,shine:0.45}),new Node(G.visor,{color:D,pos:[0,0.02,0.2],scl:[1.05,0.85,0.75],shine:1.4}),
    new Node(G.knob,{color:[1,1,1],pos:[-0.13,0.13,0.41],scl:[1.2,0.7,0.4],emissive:1,alpha:0.85}),
    new Node(G.antenna,{color:W,pos:[0.22,0.48,0]}),new Node(G.knob,{color:c,pos:[0.22,0.66,0],emissive:0.6,outline:false}),
    new Node(G.belt,{color:c,pos:[0,-0.33,0],scl:[0.62,1,0.62]}));
  const mkArm=s=>{const sh=new Node(null,{pos:[0.42*s,1.3,0]});sh.add(new Node(G.limb,{color:W,pos:[0,-0.28,0]}),new Node(G.knob,{color:c,pos:[0,-0.6,0],scl:[1.7,1.7,1.7]}));return sh;};
  const mkLeg=s=>{const h=new Node(null,{pos:[0.17*s,0.72,0]});h.add(new Node(G.limb,{color:W,pos:[0,-0.3,0]}),new Node(G.boot,{color:c,pos:[0,-0.62,0.06],rot:[Math.PI/2,0,0]}));return h;};
  const aL=mkArm(-1),aR=mkArm(1),lL=mkLeg(-1),lR=mkLeg(1);
  bodyN.add(lL,lR,torso,belt,pack,chest,chest2,aL,aR,head);
  return {root,bodyN,head,aL,aR,lL,lR,act:null,actT:0};
}
function animAstro(A,t,dt){A.actT+=dt;const k=A.actT;
  let bob=Math.sin(t*2.2)*0.04,armL=0.12+Math.sin(t*1.8)*0.05,armR=-0.12-Math.sin(t*1.8)*0.05,headY=Math.sin(t*0.9)*0.15,jump=0,lean=0;
  if(A.act==='yay'&&k<1.1){const p=k/1.1;jump=Math.sin(p*Math.PI)*0.9;armL=2.7;armR=-2.7;}
  else if(A.act==='uzgun'&&k<1.2){headY=Math.sin(k*14)*0.35*(1-k/1.2);lean=0.15;armL=0.05;armR=-0.05;}
  else if(A.act==='el'){armR=-2.4+Math.sin(t*9)*0.45;armL=0.2;}
  let legSw=0,armSw=0;if(A.act==='yuru'){legSw=Math.sin(t*11)*0.55;armSw=Math.sin(t*11)*0.45;bob=Math.abs(Math.sin(t*11))*0.06;headY=0;}
  A.bodyN.pos[1]=bob+jump;A.bodyN.rot[0]=lean;A.aL.rot[2]=-armL;A.aR.rot[2]=-armR;A.aL.rot[0]=-armSw;A.aR.rot[0]=armSw;
  A.head.rot[1]=headY;A.lL.rot[0]=legSw||(jump>0.05?-0.3:0);A.lR.rot[0]=-legSw||(jump>0.05?0.3:0);
  const sh=A.root.children[0];const s=0.62*(1-Math.min(jump,0.9)*0.35);sh.scl=[s,1,s];sh.alpha=0.35*(1-Math.min(jump,0.9)*0.4);}

const OFF=hex('#C4BEDD');
class Station{
  constructor(x,colorHex){this.colorHex=colorHex;const c=hex(colorHex);this.c=c;this.root=new Node(null,{pos:[x,0,0]});
    const R=hex('#EF5A63'),W=hex('#F5F6FA'),PAD=hex('#CFCAE6'),PT=hex('#9C94C6');
    // gölgeler + rampa
    this.root.add(shadow(2.9,0.3,0,0.1),shadow(1.05,0.3,2.35,0.25),shadow(0.5,0.3,-2.1,-0.3));
    this.root.add(new Node(G.pad,{color:PAD,pos:[0,0.25,0],shine:0.25}),new Node(G.padTop,{color:PT,pos:[0,0.56,0]}));
    this.lamps=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const l=new Node(G.lamp,{color:c,emissive:0.85,outline:false,pos:[Math.cos(a)*1.72,0.5,Math.sin(a)*1.72]});this.lamps.push(l);this.root.add(l);}
    // kule
    const tw=new Node(null,{pos:[-2.1,0,-0.3]});tw.add(new Node(G.pillar,{color:W,pos:[0,2.9,0],shine:0.4}),new Node(G.pring,{color:c,pos:[0,1.4,0]}),new Node(G.pring,{color:c,pos:[0,3.6,0]}),
      new Node(G.arm,{color:hex('#DCD8EE'),pos:[0.75,3.6,0.2],rot:[0,0.25,Math.PI/2]}),new Node(G.arm,{color:hex('#DCD8EE'),pos:[0.75,2.0,0.2],rot:[0,0.25,Math.PI/2]}));
    this.beacon=new Node(G.beacon,{color:hex('#FF6B6B'),emissive:0.9,pos:[0,5.95,0]});tw.add(this.beacon);this.root.add(tw);
    // roket
    this.rocket=new Node(null,{pos:[0,1.1,0]});const rk=this.rocket;
    rk.add(new Node(G.body,{color:W,shine:0.55}),new Node(G.nose,{color:R,shine:0.55}),new Node(G.band,{color:c,pos:[0,0.95,0],shine:0.5}),new Node(G.band,{color:c,pos:[0,3.3,0],scl:[0.88,0.55,0.88],shine:0.5}),
      new Node(G.nozzle,{color:hex('#8F88B4'),pos:[0,0.02,0],shine:0.6}));
    const win=new Node(null,{pos:[0,2.4,0.8]});win.add(new Node(G.ring,{color:hex('#D9DCE6'),rot:[Math.PI/2,0,0],shine:0.8}),new Node(G.win,{color:hex('#7CC7EE'),scl:[1,1,0.45],emissive:0.15,shine:1.6,alpha:0.55}),
      new Node(G.knob,{color:[1,1,1],pos:[-0.1,0.1,0.12],scl:[1,0.6,0.35],emissive:1,alpha:0.85}));
    this.pilot=new Node(null,{pos:[0,-0.02,-0.03],scl:[0,0,0]});this.pilot.visible=false;
    this.pilot.add(new Node(G.helmet,{color:W,scl:[0.36,0.36,0.36]}),new Node(G.visor,{color:hex('#1E2A4A'),pos:[0,0,0.035],scl:[0.38,0.31,0.27],shine:1.2}),new Node(G.knob,{color:c,emissive:0.5,outline:false,pos:[0.06,0.17,0],scl:[0.8,0.8,0.8]}));
    win.add(this.pilot);rk.add(win);
    for(let i=0;i<3;i++){const a=-Math.PI/2+i*Math.PI*2/3;const f=new Node(null,{pos:[Math.cos(a)*0.78,0.72,Math.sin(a)*0.78],rot:[0,-a,0]});
      f.add(new Node(G.fin,{color:R,pos:[-0.05,0.75,0],scl:[0.95,1,0.9],shine:0.5}));rk.add(f);}
    this.flame=new Node(null,{pos:[0,-0.45,0]});this.flame.add(new Node(G.flame,{color:hex('#FF8A3A'),emissive:1,alpha:0.92}),new Node(G.flame2,{color:hex('#FFE680'),emissive:1,outline:false,pos:[0,0.02,0]}));
    this.flame.visible=false;rk.add(this.flame);this.root.add(rk);
    // yakıt deposu
    const tank=new Node(null,{pos:[2.35,0,0.25]});this.tank=tank;
    tank.add(new Node(G.tubeBase,{color:PAD,pos:[0,0.2,0]}),new Node(G.tubeBase,{color:PAD,pos:[0,5.55,0],scl:[0.85,0.6,0.85]}));
    this.cells=[];for(let i=0;i<10;i++){const n=new Node(G.cell,{color:OFF,pos:[0,0.72+i*0.48,0],shine:0.5});n.lit=0;this.cells.push(n);tank.add(n);}
    tank.add(new Node(G.tube,{color:hex('#DDEFFF'),alpha:0.2,pos:[0,2.95,0],shine:1.2}));
    tank.add(new Node(G.pipe,{color:PT,pos:[-1.15,1.0,-0.1],rot:[0,0,Math.PI/2]}));
    this.root.add(tank);
    // astronot
    this.A=astronaut(colorHex);this.A.root.pos=[-1.45,0.0,2.3];this.A.root.scl=[0.95,0.95,0.95];this.A.root.rot=[0,0.35,0];this.root.add(this.A.root);
    // efektler
    this.puffs=[];for(let i=0;i<30;i++){const p=new Node(G.puff,{color:hex('#FFFFFF'),alpha:0,shine:0,soft:true,emissive:0.8});p.life=0;this.puffs.push(p);this.root.add(p);}
    this.sparks=[];for(let i=0;i<16;i++){const p=new Node(G.spark,{color:hex('#FFE680'),emissive:1,alpha:0,scl:[0.07,0.07,0.07]});p.life=0;this.sparks.push(p);this.root.add(p);}
    this.fuel=0;this.state='idle';this.launchT=0;this.shake=0;}
  setFuel(n){n=Math.max(0,Math.min(10,n));for(let i=this.fuel;i<n;i++){this.cells[i].lit=0.001;this.burst(i);}
    for(let i=n;i<10;i++){this.cells[i].lit=0;this.cells[i].color=OFF;this.cells[i].emissive=0;}this.fuel=n;this.shake=0.25;}
  burst(i){const y=0.72+i*0.48;let k=0;for(const s of this.sparks){if(s.life<=0&&k<6){s.life=1;s.v=[(Math.random()-.5)*2.5,1.5+Math.random()*2,(Math.random()-.2)*2];s.pos=[2.35,y,0.7];k++;}}}
  puff(x,y,z,big=1){const p=this.puffs.find(p=>p.life<=0);if(!p)return;p.life=1;p.pos=[x,y,z];p.v=[(Math.random()-.5)*2.2*big,0.2+Math.random()*0.6,(Math.random()-.2)*1.4];p.base=0.35+Math.random()*0.4*big;}
  react(kind){this.A.act=kind;this.A.actT=0;}
  launch(){this.seq=null;this.state='launch';this.launchT=0;this.flame.visible=true;}
  board(){this.seq={k:'board',t:0,from:this.A.root.pos.slice()};this.A.act='yuru';this.A.actT=0;}
  fizzle(){this.seq={k:'fizzle',t:0};}
  showAstro(){const R=this.A.root;R.visible=true;R.alpha=1;R.pos=[-1.45,0,2.3];R.rot=[0,0.35,0];R.scl=[0.95,0.95,0.95];this.pilot.visible=false;this.pilot.scl=[0,0,0];}
  reset(){this.state='idle';this.seq=null;this.rocket.pos=[0,1.1,0];this.rocket.rot=[0,0,0];this.flame.visible=false;this.setFuel(0);this.A.act=null;this.showAstro();this.puffs.forEach(p=>{p.life=0;p.alpha=0;});}
  runSeq(t,dt){const S=this.seq;if(!S)return;S.t+=dt;const T=S.t;const R=this.A.root;
    const lerp=(a,b,k)=>a+(b-a)*k,eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
    if(S.k==='board'){const T1=[-0.6,0.5,1.5],H=[0,2.3,0.95];
      if(T<1.4){const p=eio(T/1.4),u=sm(0.45,0.8,p);R.pos=[lerp(S.from[0],T1[0],p),T1[1]*u+Math.sin(u*Math.PI)*0.25,lerp(S.from[2],T1[2],p)];R.rot=[0,Math.atan2(T1[0]-S.from[0],T1[2]-S.from[2]),0];}
      else if(T<2.2){const q=(T-1.4)/0.8,e=eio(q);if(this.A.act!=='yay'){this.A.act='yay';this.A.actT=0.25;}
        R.pos=[lerp(T1[0],H[0],e),lerp(T1[1],H[1],e)+Math.sin(q*Math.PI)*0.7,lerp(T1[2],H[2],e)];R.rot=[0,lerp(R.rot[1],0,0.15),0];const sc=0.95*(1-0.72*e);R.scl=[sc,sc,sc];R.alpha=q>0.7?Math.max(0,1-(q-0.7)/0.3):1;}
      else{R.visible=false;this.pilot.visible=true;const k=Math.min(1,(T-2.2)/0.35);const b=1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);this.pilot.scl=[b,b,b];if(T>2.6)S.k='inside';}}
    if(S.k==='inside'||(S.k==='board'&&T>2.2)){this.pilot.rot[1]=Math.sin(t*2)*0.35;}
    if(S.k==='fizzle'){const f=this.fuel/10,Hh=0.12+f*1.3;this.pilot.rot[1]=Math.sin(t*9)*0.5;
      if(T<2.4){const on=Math.sin(T*23)>0.2-f*0.9;this.flame.visible=on;const fs=0.35+f*0.45;this.flame.scl=[fs,fs*(0.7+Math.random()*0.5),fs];
        this.rocket.pos[1]=1.1+Hh*Math.sin(Math.PI*Math.min(1,T/2.4));this.rocket.rot[2]=Math.sin(t*50)*0.03;if(on&&Math.random()<0.45)this.puff((Math.random()-.5)*0.9,0.65,0.4,0.7);}
      else{this.flame.visible=false;this.rocket.pos[1]=1.1;this.rocket.rot[2]*=0.85;if(!S.pof){S.pof=1;for(let i=0;i<9;i++)this.puff((Math.random()-.5)*1.4,0.6+Math.random()*0.3,0.5,1.3);}}
      if(T>3.0&&!S.out){S.out=1;this.showAstro();this.react('uzgun');}
      if(T>3.8)this.seq=null;}}
  update(t,dt){this.runSeq(t,dt);animAstro(this.A,t,dt);
    this.beacon.emissive=0.5+0.5*Math.max(0,Math.sin(t*3));
    this.lamps.forEach((l,i)=>{l.emissive=0.35+0.55*Math.max(0,Math.sin(t*3-i*0.63));});
    this.cells.forEach((c,i)=>{if(c.lit>0){c.lit=Math.min(1,c.lit+dt*2.5);const k=c.lit;const s=1+Math.sin(k*Math.PI)*0.25;c.scl=[s,1+Math.sin(k*Math.PI)*0.15,s];
      c.color=this.c;c.emissive=0.42+0.12*Math.sin(t*3+i*0.6)+(1-k)*0.5;}else c.scl=[1,1,1];});
    this.sparks.forEach(s=>{if(s.life>0){s.life-=dt*1.4;s.v[1]-=dt*3;s.pos=s.pos.map((p,j)=>p+s.v[j]*dt);s.alpha=Math.max(0,s.life);}});
    if(this.state==='idle'){this.shake=Math.max(0,this.shake-dt);this.rocket.rot[2]=Math.sin(t*50)*0.06*this.shake;
      if(this.fuel>=6&&Math.random()<dt*(this.fuel-5)*0.25)this.puff((Math.random()-.5)*0.6,0.65,0.4,0.45);}
    if(this.state==='launch'){this.launchT+=dt;const T=this.launchT;const f=0.85+Math.sin(t*45)*0.12;this.flame.scl=[f,f*(1+Math.min(T,1)),f];
      if(T<1.2){this.rocket.pos[1]=1.1;this.rocket.rot[2]=Math.sin(t*60)*0.015;for(let i=0;i<2;i++)this.puff((Math.random()-.5)*1.5,0.6,0.3,1.6);}
      else{const u=T-1.2;this.rocket.pos[1]=1.1+u*u*2.4;this.rocket.rot[2]=Math.sin(t*30)*0.008;if(u<1.6)this.puff((Math.random()-.5)*1.2,0.6+Math.random(),0.3,1.4);}
      if(T>5.5)this.state='gone';}
    this.puffs.forEach(p=>{if(p.life>0){p.life-=dt*0.55;p.pos=p.pos.map((v,j)=>v+p.v[j]*dt);const s=p.base*(1+(1-p.life)*2.2);p.scl=[s,s,s];p.alpha=Math.max(0,Math.min(1,p.life*1.1));}else p.alpha=0;});}
}

class World{
  constructor(glCanvas,bgCanvas){this.r=new Renderer(glCanvas);this.r.fog={c:hex('#6D56A6'),n:22,f:75};this.bg=bgCanvas;this.bx=bgCanvas.getContext('2d');this.root=new Node();this.t=0;this.stations=[];
    this.root.add(new Node(G.ground,{color:hex('#B7AEDB'),pos:[0,-80,-6],shine:0.08,outline:false}));
    // yumuşak krater lekeleri ve taşlar
    [[-7,2,1.6],[6.5,4,1.2],[-4,-6,2.2],[9,-3,1.8],[-12,-2,2.4],[3,-12,2.6],[12,6,1.5],[-9,7,1.3],[0,-20,3.5],[-16,-14,3]].forEach(([x,z,s])=>this.root.add(new Node(G.blob,{blob:true,color:hex('#7E73B0'),alpha:0.35,pos:[x,0.02,z-2],scl:[s,1,s*0.75]})));
    [[-5.5,1.5,0.45],[5.8,2.6,0.35],[-9,-1,0.65],[8.5,0,0.5],[-3.6,4,0.25],[11,-6,0.8]].forEach(([x,z,s])=>{this.root.add(shadow(s*1.4,0.25,x,z));this.root.add(new Node(G.rock,{color:hex('#A69CCD'),pos:[x,s*0.15,z],scl:[s,s*0.6,s*0.85],shine:0.15}));});
    this.planets=new Node();this.root.add(this.planets);
    const p1=new Node(null,{pos:[-17,13,-45],rot:[0.5,0,0.25]});p1.add(new Node(G.planet,{color:hex('#F4AECD'),scl:[6,6,6],shine:0.2,fog:false}),new Node(G.pRing,{color:hex('#FFD9A0'),scl:[9.5,0.9,9.5],shine:0.3,fog:false}));
    const p2=new Node(G.planet,{color:hex('#93D5F5'),pos:[22,17,-55],scl:[3.5,3.5,3.5],shine:0.2,fog:false});const p3=new Node(G.planet,{color:hex('#86DDB0'),pos:[6,24,-70],scl:[2,2,2],shine:0.2,fog:false});
    const p4=new Node(G.planet,{color:hex('#FFD9A0'),pos:[-30,26,-80],scl:[2.4,2.4,2.4],shine:0.2,fog:false});
    this.planets.add(p1,p2,p3,p4);this.p1=p1;
    this.stars=[];for(let i=0;i<220;i++)this.stars.push([Math.random(),Math.random()*0.75,Math.random()*1.3+0.3,Math.random()*6]);
    this.camY=0;this.mode='menu';this.follow=0;}
  setup(players){this.stations.forEach(s=>{const i=this.root.children.indexOf(s.root);if(i>=0)this.root.children.splice(i,1);});this.stations=[];
    const n=players.length;const xs=n===2?[-4.3,4.3]:[0];players.forEach((p,i)=>{const s=new Station(xs[i],p.renk);this.stations.push(s);this.root.add(s.root);});
    this.n=n;this.camY=0;this.follow=0;this._snap=true;}
  resize(w,h){this.w=w;this.h=h;const dpr=Math.min(window.devicePixelRatio||1,2);this.r.resize(w,h,dpr);this.bg.width=Math.round(w*dpr);this.bg.height=Math.round(h*dpr);this.bg.style.width=w+'px';this.bg.style.height=h+'px';this.dpr=dpr;this.bgCache=null;}
  camFor(view,snap){this.view=view;if(snap)this._snap=true;}
  drawBg(){const g=this.bx,W=this.bg.width,H=this.bg.height;
    if(!this.bgCache){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
      const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0F0A2E');gr.addColorStop(0.45,'#2A1D5E');gr.addColorStop(0.75,'#55409A');gr.addColorStop(1,'#7A63B8');x.fillStyle=gr;x.fillRect(0,0,W,H);
      [[0.78,0.18,0.42,'rgba(255,130,190,0.20)'],[0.18,0.3,0.38,'rgba(90,200,220,0.13)'],[0.5,0.62,0.6,'rgba(170,140,255,0.16)']].forEach(([cx,cy,r,col])=>{const rg=x.createRadialGradient(cx*W,cy*H,0,cx*W,cy*H,r*Math.max(W,H));rg.addColorStop(0,col);rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);});
      this.bgCache=c;}
    g.drawImage(this.bgCache,0,0);const sh=this.camY*6;
    this.stars.forEach(([x,y,r,ph])=>{const a=0.45+0.55*Math.sin(this.t*1.6+ph)**2;const yy=((y*H+sh*this.dpr)%H+H)%H;const rr=r*this.dpr;
      g.globalAlpha=a*0.35;g.fillStyle='#CFC6FF';g.beginPath();g.arc(x*W,yy,rr*2.6,0,7);g.fill();g.globalAlpha=a;g.fillStyle='#fff';g.beginPath();g.arc(x*W,yy,rr,0,7);g.fill();});g.globalAlpha=1;}
  frame(dt){this.t+=dt;const t=this.t;this.stations.forEach(s=>s.update(t,dt));this.p1.rot[1]=t*0.05;
    const w=this.w||1,h=this.h||1,asp=w/h;const tv=this.view||{top:0,bottom:1};
    if(!this._cv||this._snap){this._cv={top:tv.top,bottom:tv.bottom,shiftX:tv.shiftX||0,zoom:tv.zoom||1};this._snap=false;}
    const kk=Math.min(1,dt*3);['top','bottom','shiftX','zoom'].forEach(key=>{const tg=key==='zoom'?(tv.zoom||1):key==='shiftX'?(tv.shiftX||0):tv[key];this._cv[key]+=(tg-this._cv[key])*kk;});const v=this._cv;
    const two=this.n===2;let dist=(two?14.5:10.5)*(v.zoom||1);if(asp<1)dist*=two?1.9:1.55/Math.max(0.55,asp*1.25);
    let target=0;const ls=this.stations.find(s=>s.state==='launch'||s.state==='gone');if(ls&&this.n===1)target=Math.min(ls.rocket.pos[1]*0.6,16);
    this.camY+=(target-this.camY)*Math.min(1,dt*2.5);
    this.r.cam.eye=[0,4.0+this.camY,dist];this.r.cam.at=[0,2.9+this.camY,0];
    const mid=(v.top+v.bottom)/2;this.r.cam.shiftY=(0.5-mid)*2;this.r.cam.shiftX=v.shiftX||0;const frac=v.bottom-v.top;this.r.cam.fov=2*Math.atan(Math.tan(0.36)/Math.max(0.35,frac));
    this.drawBg();this.r.render(this.root);}
}
function avatarImages(){const cv=document.createElement('canvas');const r=new Renderer(cv,{preserve:true});r.resize(300,300,1);r.outlineW=0.014;r.fog={c:[0.4,0.3,0.6],n:100,f:200};
  return AVATARLAR.map(a=>{const A=astronaut(a.renk);A.root.rot=[0,0.45,0];A.root.children[0].visible=false;const root=new Node();root.add(A.root);animAstro(A,0.3,0);
    r.cam={eye:[0,1.45,4.1],at:[0,1.05,0],fov:0.62,shiftY:0};r.render(root);return cv.toDataURL('image/png');});}
window.SPACE={World,Station,astronaut,avatarImages};
})();
