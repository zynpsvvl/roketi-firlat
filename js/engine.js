/* Mini 3D motoru – çizgi film (toon) gölgelendirme + dış hat çizgisi. Harici kütüphane gerektirmez. */
(function(){
const M4={
  id(){return [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];},
  mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;},
  persp(fov,asp,n,f){const t=1/Math.tan(fov/2);return [t/asp,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0];},
  look(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];let l=Math.hypot(...z);z=z.map(v=>v/l);
    let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);
    const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
    return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1];},
  trs(p,r,s){const [cx,cy,cz]=[Math.cos(r[0]),Math.cos(r[1]),Math.cos(r[2])],[sx,sy,sz]=[Math.sin(r[0]),Math.sin(r[1]),Math.sin(r[2])];
    // R = Rz*Ry*Rx
    const m00=cz*cy,m01=cz*sy*sx-sz*cx,m02=cz*sy*cx+sz*sx,m10=sz*cy,m11=sz*sy*sx+cz*cx,m12=sz*sy*cx-cz*sx,m20=-sy,m21=cy*sx,m22=cy*cx;
    return [m00*s[0],m10*s[0],m20*s[0],0,m01*s[1],m11*s[1],m21*s[1],0,m02*s[2],m12*s[2],m22*s[2],0,p[0],p[1],p[2],1];},
  nrm(m){const a=m[0],b=m[1],c=m[2],d=m[4],e=m[5],f=m[6],g=m[8],h=m[9],i=m[10];
    const A=e*i-f*h,B=-(d*i-f*g),Cc=d*h-e*g,D=-(b*i-c*h),E=a*i-c*g,F=-(a*h-b*g),G=b*f-c*e,H=-(a*f-c*d),I=a*e-b*d;
    const det=a*A+b*B+c*Cc||1;return [A/det,B/det,Cc/det,D/det,E/det,F/det,G/det,H/det,I/det];}
};
/* ---------- geometri ---------- */
const Geo={
  _f(pos,nor,idx){return {pos:new Float32Array(pos),nor:new Float32Array(nor),idx:new Uint16Array(idx)};},
  lathe(prof,seg=24){ // prof: [[r,y],...] alttan üste
    const pos=[],nor=[],idx=[];const n=prof.length;
    for(let i=0;i<n;i++){const [r,y]=prof[i];const p0=prof[Math.max(0,i-1)],p1=prof[Math.min(n-1,i+1)];
      let dr=p1[0]-p0[0],dy=p1[1]-p0[1];let nx=dy,ny=-dr;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
      for(let j=0;j<=seg;j++){const a=j/seg*Math.PI*2;pos.push(Math.cos(a)*r,y,Math.sin(a)*r);nor.push(Math.cos(a)*nx,ny,Math.sin(a)*nx);}}
    for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;idx.push(a,b,a+1,a+1,b,b+1);}
    return this._f(pos,nor,idx);},
  sphere(r=1,seg=20,rings=14){const p=[];for(let i=0;i<=rings;i++){const t=Math.PI*(i/rings)-Math.PI/2;p.push([Math.cos(t)*r+(i===0||i===rings?0.0001:0),Math.sin(t)*r]);}return this.lathe(p,seg);},
  cyl(rt=1,rb=1,h=1,seg=20){ // kapaklı silindir: ayrı kapak normalleri
    const pos=[],nor=[],idx=[];const add=(x,y,z,a,b,c)=>{pos.push(x,y,z);nor.push(a,b,c);return pos.length/3-1;};
    const nyS=(rb-rt)/h;const L=Math.hypot(1,nyS);
    for(let j=0;j<=seg;j++){const a=j/seg*Math.PI*2,c=Math.cos(a),s=Math.sin(a);add(c*rb,-h/2,s*rb,c/L,nyS/L,s/L);add(c*rt,h/2,s*rt,c/L,nyS/L,s/L);}
    for(let j=0;j<seg;j++){const a=j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
    [[h/2,rt,1],[-h/2,rb,-1]].forEach(([y,r,d])=>{if(r<=0)return;const c0=add(0,y,0,0,d,0);const st=pos.length/3;
      for(let j=0;j<=seg;j++){const a=j/seg*Math.PI*2;add(Math.cos(a)*r,y,Math.sin(a)*r,0,d,0);}
      for(let j=0;j<seg;j++){if(d>0)idx.push(c0,st+j+1,st+j);else idx.push(c0,st+j,st+j+1);}});
    return this._f(pos,nor,idx);},
  rcyl(rt=1,rb=1,h=1,bv=0.1,seg=40){const p=[[0.0001,-h/2]];const q=6;
    for(let i=0;i<=q;i++){const a=-Math.PI/2+Math.PI/2*i/q;p.push([rb-bv+Math.cos(a)*bv,-h/2+bv+Math.sin(a)*bv]);}
    for(let i=0;i<=q;i++){const a=Math.PI/2*i/q;p.push([rt-bv+Math.cos(a)*bv,h/2-bv+Math.sin(a)*bv]);}
    p.push([0.0001,h/2]);return this.lathe(p,seg);},
  smooth(pts,n=6){const o=[];for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];
    for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>0.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)));}}
    o.push(pts[pts.length-1]);return o;},
  box(w=1,h=1,d=1){const pos=[],nor=[],idx=[];const F=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];
    F.forEach(([n,u,v])=>{const b=pos.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,c])=>{pos.push((n[0]+u[0]*a+v[0]*c)*w/2,(n[1]+u[1]*a+v[1]*c)*h/2,(n[2]+u[2]*a+v[2]*c)*d/2);nor.push(...n);});idx.push(b,b+1,b+2,b,b+2,b+3);});
    return this._f(pos,nor,idx);},
  torus(R=1,r=0.2,s1=32,s2=10){const pos=[],nor=[],idx=[];for(let i=0;i<=s1;i++){const a=i/s1*Math.PI*2;for(let j=0;j<=s2;j++){const b=j/s2*Math.PI*2;const cx=Math.cos(a),sx=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    pos.push((R+r*cb)*cx,r*sb,(R+r*cb)*sx);nor.push(cb*cx,sb,cb*sx);}}
    for(let i=0;i<s1;i++)for(let j=0;j<s2;j++){const a=i*(s2+1)+j,b=a+s2+1;idx.push(a,a+1,b,a+1,b+1,b);}return this._f(pos,nor,idx);},
  capsule(r=0.3,h=1,seg=16){const p=[];const rings=8;for(let i=0;i<=rings;i++){const t=-Math.PI/2+Math.PI/2*i/rings;p.push([Math.cos(t)*r+(i===0?0.0001:0),Math.sin(t)*r-h/2]);}
    for(let i=0;i<=rings;i++){const t=Math.PI/2*i/rings;p.push([Math.cos(t)*r+(i===rings?0.0001:0),Math.sin(t)*r+h/2]);}return this.lathe(p,seg);},
  fin(){ // üçgen kanat (kalın)
    const P=[[0,0],[0.9,-0.5],[0.9,-1.25],[0,-0.9]];const pos=[],nor=[],idx=[];const t=0.09;
    [t,-t].forEach((z,si)=>{const b=pos.length/3;P.forEach(([x,y])=>{pos.push(x,y,z);nor.push(0,0,si?-1:1);});if(si)idx.push(b,b+1,b+2,b,b+2,b+3);else idx.push(b,b+2,b+1,b,b+3,b+2);});
    for(let i=0;i<4;i++){const [x1,y1]=P[i],[x2,y2]=P[(i+1)%4];let nx=y2-y1,ny=-(x2-x1);const l=Math.hypot(nx,ny);nx/=l;ny/=l;const b=pos.length/3;
      pos.push(x1,y1,t,x2,y2,t,x2,y2,-t,x1,y1,-t);for(let k=0;k<4;k++)nor.push(-nx,-ny,0);idx.push(b,b+1,b+2,b,b+2,b+3);}
    return this._f(pos,nor,idx);}
};
/* ---------- düğüm ---------- */
class Node{constructor(geo=null,o={}){this.geo=geo;this.color=o.color||[1,1,1];this.emissive=o.emissive||0;this.alpha=o.alpha??1;this.outline=o.outline??true;this.shine=o.shine??0.35;this.blob=!!o.blob;this.fog=o.fog??true;this.soft=!!o.soft;
  this.pos=o.pos||[0,0,0];this.rot=o.rot||[0,0,0];this.scl=o.scl||[1,1,1];this.children=[];this.visible=true;this.name=o.name||'';}
  add(...c){c.forEach(x=>this.children.push(x));return this;}}
const hex=h=>{const n=parseInt(h.replace('#',''),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];};
/* ---------- çizici ---------- */
const VS=`attribute vec3 aP;attribute vec3 aN;uniform mat4 uP,uV,uM;uniform mat3 uNm;uniform float uOut;varying vec3 vN;varying vec3 vW;varying vec3 vL;
void main(){vec3 n=normalize(uNm*aN);vec4 w=uM*vec4(aP,1.0);w.xyz+=n*uOut;vW=w.xyz;vN=n;vL=aP;gl_Position=uP*uV*w;}`;
const FS=`precision highp float;varying vec3 vN;varying vec3 vW;varying vec3 vL;uniform vec3 uC,uEye,uFog;uniform float uE,uA,uFlat,uShine,uBlob,uFogN,uFogF,uFogOn,uSoft;
void main(){
 if(uBlob>0.5){float d=length(vL.xz);gl_FragColor=vec4(uC,(1.0-smoothstep(0.05,1.0,d))*uA);return;}
 if(uFlat>0.5){gl_FragColor=vec4(uC,uA);return;}
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(uEye-vW);
 vec3 L=normalize(vec3(0.45,0.85,0.6));float nd=dot(n,L);float df=smoothstep(-0.12,0.22,nd)*0.72+clamp(nd,0.0,1.0)*0.28;
 vec3 hemi=mix(vec3(0.58,0.47,0.66),vec3(0.84,0.87,1.0),n.y*0.5+0.5);
 vec3 col=uC*(hemi*0.46+vec3(1.0,0.96,0.92)*df*0.7);
 vec3 h=normalize(L+v);float sp=smoothstep(0.55,0.75,pow(max(dot(n,h),0.0),40.0))*uShine*0.8;float sp2=pow(max(dot(n,h),0.0),8.0)*uShine*0.12;
 float rim=pow(1.0-max(dot(n,v),0.0),2.6);
 col+=vec3(sp+sp2)+rim*vec3(0.62,0.52,0.95)*0.2;
 col=mix(col,uC*1.15+vec3(0.08),uE);
 float dist=length(uEye-vW);col=mix(col,uFog,smoothstep(uFogN,uFogF,dist)*0.9*uFogOn);
 float a=uA;if(uSoft>0.5){a*=smoothstep(0.05,0.75,max(dot(n,v),0.0));}
 gl_FragColor=vec4(col,a);}`;
class Renderer{
  constructor(canvas,opt={}){this.cv=canvas;const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:!!opt.preserve});
    if(!gl)throw new Error('WebGL yok');this.gl=gl;this.cache=new Map();this.dpr=1;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;};
    const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);this.p=p;
    this.a={P:gl.getAttribLocation(p,'aP'),N:gl.getAttribLocation(p,'aN')};this.u={};['uP','uV','uM','uNm','uOut','uC','uE','uA','uFlat','uEye','uFog','uShine','uBlob','uFogN','uFogF','uFogOn','uSoft'].forEach(n=>this.u[n]=gl.getUniformLocation(p,n));
    gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    this.cam={eye:[0,4,14],at:[0,3,0],fov:0.75,shiftY:0};this.outlineW=0.022;this.fog={c:[0.42,0.32,0.66],n:30,f:90};}
  buf(g){let b=this.cache.get(g);if(b)return b;const gl=this.gl;b={p:gl.createBuffer(),n:gl.createBuffer(),i:gl.createBuffer(),c:g.idx.length};
    gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.bufferData(gl.ARRAY_BUFFER,g.pos,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,b.n);gl.bufferData(gl.ARRAY_BUFFER,g.nor,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,g.idx,gl.STATIC_DRAW);this.cache.set(g,b);return b;}
  resize(w,h,dpr){this.dpr=dpr;this.cv.width=Math.round(w*dpr);this.cv.height=Math.round(h*dpr);this.cv.style.width=w+'px';this.cv.style.height=h+'px';}
  render(root){const gl=this.gl,u=this.u;gl.viewport(0,0,this.cv.width,this.cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const asp=this.cv.width/this.cv.height;let P=M4.persp(this.cam.fov,asp,0.1,300);if(this.cam.shiftY||this.cam.shiftX){P=M4.mul([1,0,0,0,0,1,0,0,0,0,1,0,this.cam.shiftX||0,this.cam.shiftY||0,0,1],P);}
    gl.uniformMatrix4fv(u.uP,false,P);gl.uniformMatrix4fv(u.uV,false,M4.look(this.cam.eye,this.cam.at,[0,1,0]));gl.uniform3fv(u.uEye,this.cam.eye);gl.uniform3fv(u.uFog,this.fog.c);gl.uniform1f(u.uFogN,this.fog.n);gl.uniform1f(u.uFogF,this.fog.f);
    const opaque=[],trans=[];const walk=(n,pm,pa)=>{if(!n.visible)return;const m=M4.mul(pm,M4.trs(n.pos,n.rot,n.scl));const al=pa*n.alpha;
      if(n.geo&&al>0.01)((al<0.999||n.blob)?trans:opaque).push([n,m,al]);n.children.forEach(c=>walk(c,m,al));};
    walk(root,M4.id(),1);
    gl.enableVertexAttribArray(this.a.P);gl.enableVertexAttribArray(this.a.N);
    const draw=(n,m,al,outline)=>{const b=this.buf(n.geo);gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.vertexAttribPointer(this.a.P,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,b.n);gl.vertexAttribPointer(this.a.N,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);
      gl.uniformMatrix4fv(u.uM,false,m);gl.uniformMatrix3fv(u.uNm,false,M4.nrm(m));
      gl.uniform1f(u.uBlob,n.blob?1:0);gl.uniform1f(u.uFogOn,n.fog?1:0);gl.uniform1f(u.uSoft,n.soft?1:0);gl.uniform1f(u.uShine,n.shine);if(outline&&this.outlineW>0){gl.cullFace(gl.FRONT);gl.uniform1f(u.uOut,this.outlineW);gl.uniform1f(u.uFlat,1);gl.uniform3fv(u.uC,[n.color[0]*0.3+0.08,n.color[1]*0.28+0.05,n.color[2]*0.3+0.14]);gl.uniform1f(u.uA,al);gl.drawElements(gl.TRIANGLES,b.c,gl.UNSIGNED_SHORT,0);}
      gl.cullFace(gl.BACK);if(n.blob||n.alpha<1)gl.disable(gl.CULL_FACE);else gl.enable(gl.CULL_FACE);gl.uniform1f(u.uOut,0);gl.uniform1f(u.uFlat,0);gl.uniform3fv(u.uC,n.color);gl.uniform1f(u.uE,n.emissive);gl.uniform1f(u.uA,al);gl.drawElements(gl.TRIANGLES,b.c,gl.UNSIGNED_SHORT,0);};
    gl.disable(gl.BLEND);gl.depthMask(true);opaque.forEach(([n,m,a])=>draw(n,m,a,n.outline));
    gl.enable(gl.BLEND);gl.depthMask(false);trans.sort((A,B)=>B[1][14]-A[1][14]);trans.forEach(([n,m,a])=>draw(n,m,a,false));gl.depthMask(true);}
}
window.E3={M4,Geo,Node,Renderer,hex};
})();
