/* ROKETİ FIRLAT! – oyun akışı */
(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(t,cls,html)=>{const e=document.createElement(t);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const waitFor=(fn,max)=>new Promise(r=>{const t0=performance.now();const tk=()=>{let ok=false;try{ok=fn();}catch(e){ok=true;}if(ok||performance.now()-t0>max)r();else setTimeout(tk,80);};tk();});
const QBYID=Object.fromEntries(SORULAR.map(q=>[q.id,q]));
const VIDEO_ADLARI=['Kuvvet Nedir?','Hızlandırıcı Etki','Yavaşlatıcı Etki','Yön Değiştirici Etki','Şekil Değiştirici Etki','Hadi Hatırlayalım!','Mıknatıslar'];
const YON={left:'←',right:'→',up:'↑',down:'↓'},YONAD={left:'Sola',right:'Sağa',up:'Yukarı',down:'Aşağı'};

/* ---------------- 3D dünya ---------------- */
let world=null,AVIMG=[];
try{world=new SPACE.World($('#gl'),$('#bg'));world.hideStations=!$('#s-splash').hidden;}catch(e){console.warn('3D açılamadı',e);document.body.classList.add('no3d');}
function resize(){if(world)world.resize(innerWidth,innerHeight);if(S.screen==='s-game')setGameView();}
let last=performance.now();
function loop(now){const dt=Math.min(0.1,(now-last)/1000);last=now;if(world)world.frame(dt);if(G&&G.running&&!G.paused)tickGame(dt);requestAnimationFrame(loop);}
function menuScene(){if(!world)return;world.setup([{renk:AVATARLAR[0].renk}]);world.stations[0].setFuel(4);world.stations[0].A.act='el';splashView();}
function splashView(){if(!world)return;const portrait=innerWidth<innerHeight*0.95;
  world.camFor(portrait?{top:0.62,bottom:1.0,shiftX:0,zoom:1.0}:{top:0.12,bottom:1.0,shiftX:0.68,zoom:1.6});}

/* ---------------- durum ---------------- */
const S={screen:'s-splash',mode:'single',players:[],pIdx:0,dur:60};
let G=null;

function show(id){$$('.screen').forEach(s=>s.hidden=s.id!==id);S.screen=id;if(world)world.hideStations=id==='s-splash';document.body.classList.toggle('ingame',id==='s-game');$('#btnBack').hidden=!(id==='s-mode'||id==='s-player'||id==='s-time');
  if(id!=='s-game'){if(!G)splashView();}}
function modal(id,on=true){$('#'+id).hidden=!on;}
$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target.matches('[data-close]')){SES.click();m.hidden=true;m.dispatchEvent(new Event('closed'));}}));
function toast(msg,ms=2600){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),ms);}
function bigMsg(txt,cls=''){const b=$('#bigMsg');b.textContent=txt;b.className='';void b.offsetWidth;b.className='show '+cls;}
function confetti(n=120){const c=$('#confetti');const cols=['#FFC93C','#19B5A8','#E0337A','#8E6CCF','#3B82C4','#2FA35A'];
  for(let i=0;i<n;i++){const p=el('i');p.style.left=Math.random()*100+'vw';p.style.background=cols[i%cols.length];p.style.animationDuration=(1.8+Math.random()*1.8)+'s';p.style.animationDelay=Math.random()*0.6+'s';p.style.transform=`rotate(${Math.random()*360}deg)`;c.appendChild(p);setTimeout(()=>p.remove(),4500);}}
function floatTxt(txt,x,y,cls=''){const f=el('div','float '+cls,txt);f.style.left=x+'px';f.style.top=y+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1200);}

/* ---------------- üst çubuk ---------------- */
function syncToggles(){$('#btnMusic').classList.toggle('off',!SES.music);$('#btnSound').classList.toggle('off',!SES.sound);$('#btnSound').innerHTML=ui(SES.sound?'ses':'sesyok');}
$('#btnMusic').onclick=()=>{SES.init();SES.setMusic(!SES.music);syncToggles();};
$('#btnSound').onclick=()=>{SES.init();SES.setSound(!SES.sound);syncToggles();SES.click();};
$('#btnFull').onclick=()=>{const d=document;if(!d.fullscreenElement){(d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen||(()=>{})).call(d.documentElement);}else{(d.exitFullscreen||d.webkitExitFullscreen).call(d);}};
$('#btnBack').onclick=()=>{SES.click();if(S.screen==='s-mode')show('s-splash');else if(S.screen==='s-player'){if(S.pIdx>0){S.pIdx--;S.players.pop();showPlayer();}else show('s-mode');}else if(S.screen==='s-time'){S.players.pop();S.pIdx=1;showPlayer();}};
document.addEventListener('pointerdown',()=>{SES.init();if(SES.music)SES.startMusic();},{once:true});

/* ---------------- açılış ---------------- */
function netInfo(){const q=VERI.queue().length;$('#netState').textContent=VERI.hasSheet()?(q?`${q} sonuç gönderilmeyi bekliyor`:''):'';}
$('#btnPlay').onclick=()=>{SES.click();show('s-mode');const ok=innerWidth>=900&&innerWidth>innerHeight;$('#modeDouble').disabled=!ok;$('#doubleHint').hidden=ok;};
$('#btnHow').onclick=()=>{SES.click();modal('m-how');};
$('#btnLearn').onclick=()=>{SES.click();openVideo(1,{});};
$('#singleSec').textContent=AYAR.TEK_SURE||60;
S.konu=VERI.LS.get('rf_konu','hepsi');
function renderKonu(){const w=$('#konuSec');w.innerHTML='<span>Konu:</span>';KONU_GRUPLARI.forEach(k=>{const b=el('button',k.id===S.konu?'on':'',esc(k.ad));b.onclick=()=>{SES.click();S.konu=k.id;VERI.LS.set('rf_konu',k.id);renderKonu();};w.appendChild(b);});}
renderKonu();
$('#modeSingle').onclick=()=>{SES.click();S.mode='single';S.chain=false;S.players=[];S.pIdx=0;showPlayer();};
$('#modeDouble').onclick=()=>{SES.click();S.mode='double';S.chain=false;S.players=[];S.pIdx=0;showPlayer();};

/* ---------------- oyuncu seçimi ---------------- */
let pick={name:'',av:-1};
const bugunKey=()=>'rf_oynadi_'+new Date().toISOString().slice(0,10);
function bugunOynayan(){try{return JSON.parse(localStorage.getItem(bugunKey())||'[]');}catch(e){return [];}}
function oynadiEkle(n){try{const a=bugunOynayan();if(!a.includes(n)){a.push(n);localStorage.setItem(bugunKey(),JSON.stringify(a));}}catch(e){}}
function showPlayer(){show('s-player');pick={name:'',av:-1};const two=S.mode==='double';
  $('#plTitle').textContent=two?`${S.pIdx+1}. Oyuncu: Adını seç`:'Adını seç';
  const names=VERI.names();const taken=S.players.map(p=>p.name);
  $('#nameArea').hidden=!names.length;$('#nameFree').hidden=!!names.length;$('#nameInput').value='';$('#nameSearch').value='';
  const played=bugunOynayan();const auto=S.autoNext;S.autoNext=false;
  $('#plInfo').textContent=names.length&&played.length?`Bugün ${names.filter(n=>played.includes(n)).length} / ${names.length} öğrenci oynadı`:'';
  const grid=$('#nameGrid');grid.innerHTML='';names.forEach(n=>{const b=el('button',(taken.includes(n)?'taken ':'')+(played.includes(n)?'played':''),esc(n));b.onclick=()=>{SES.click();pick.name=n;$$('#nameGrid button').forEach(x=>x.classList.toggle('on',x===b));upd();};grid.appendChild(b);});
  const row=$('#avatarRow');row.innerHTML='';const takenAv=S.players.map(p=>p.av);
  AVATARLAR.forEach((a,i)=>{const b=el('button','av'+(takenAv.includes(i)?' taken':''),`<img src="${AVIMG[i]||''}" alt=""><span>${a.ad}</span>`);b.onclick=()=>{SES.click();pick.av=i;$$('#avatarRow .av').forEach(x=>x.classList.toggle('on',x===b));upd();};row.appendChild(b);});
  if(auto&&names.length){const sira=names.find(n=>!played.includes(n)&&!taken.includes(n));const b=sira&&[...grid.children].find(x=>x.textContent===sira);
    if(b){pick.name=sira;b.classList.add('on');requestAnimationFrame(()=>b.scrollIntoView({block:'nearest'}));}}
  upd();}
function upd(){const n=$('#nameFree').hidden?pick.name:$('#nameInput').value.trim();$('#btnPlNext').disabled=!(n&&pick.av>=0);}
$('#nameInput').addEventListener('input',upd);
$('#nameSearch').addEventListener('input',e=>{const v=e.target.value.toLocaleLowerCase('tr');$$('#nameGrid button').forEach(b=>b.hidden=!b.textContent.toLocaleLowerCase('tr').includes(v));});
$('#btnPlNext').onclick=()=>{SES.click();let n=$('#nameFree').hidden?pick.name:$('#nameInput').value.trim();n=n.replace(/\s+/g,' ').replace(/^./,c=>c.toLocaleUpperCase('tr'));
  S.players.push({name:n,av:pick.av});
  if(S.mode==='double'&&S.pIdx===0){S.pIdx=1;S.autoNext=!!S.chain;showPlayer();return;}
  if(S.mode==='double'){showTime();return;}
  startGame();};
function showTime(){show('s-time');const r=$('#vsRow');r.innerHTML='';S.players.forEach((p,i)=>{if(i)r.appendChild(el('b','','VS'));r.appendChild(el('div','p',`<img src="${AVIMG[p.av]}" alt="">${esc(p.name)}`));});}
$$('.times button').forEach(b=>b.onclick=()=>{SES.click();$$('.times button').forEach(x=>x.classList.toggle('on',x===b));});
$('#btnTimeGo').onclick=()=>{SES.click();startGame();};

/* ---------------- soru seçimi (akıllı) ---------------- */
function weakKonu(stats){let best=null,br=1;for(const k in KONULAR){if(G&&G.grup&&G.grup!=='hepsi'&&KONULAR[k].grup!==G.grup)continue;const s=stats[k];if(!s||s.tamam)continue;const n=s.d+s.y;if(n<2)continue;const r=s.d/n;if(r<0.8&&r<br){br=r;best=k;}}return best;}
const inGrup=q=>!G||!G.grup||G.grup==='hepsi'||KONULAR[q.k].grup===G.grup;
function pickQ(P){if(window.__forceQ&&window.__forceQ.length){const q=QBYID[window.__forceQ.shift()];P.asked.add(q.id);return q;}const weak=weakKonu(P.stats);const ALL=SORULAR.filter(inGrup);let pool=ALL.filter(q=>!P.asked.has(q.id));
  const fresh=pool.filter(q=>!P.recent.includes(q.id));if(fresh.length>=6)pool=fresh;
  if(weak&&Math.random()<0.5){const w=pool.filter(q=>q.k===weak);if(w.length)pool=w;}
  // sürükle-bırak soruları art arda gelmesin
  if(P.lastDrag){const nd=pool.filter(q=>q.t!=='ok'&&q.t!=='sirala');if(nd.length)pool=nd;}
  if(!pool.length){P.asked.clear();pool=ALL.slice();}
  const q=pool[Math.floor(Math.random()*pool.length)];P.asked.add(q.id);P.lastDrag=(q.t==='ok'||q.t==='sirala');return q;}
function updStats(P,q,ok){const s=P.stats[q.k]||(P.stats[q.k]={d:0,y:0,seri:0,tamam:false});if(ok){s.d++;s.seri++;if(s.seri>=3)s.tamam=true;}else{s.y++;s.seri=0;s.tamam=false;}
  VERI.saveStats(P.name,P.stats);P.recent.push(q.id);VERI.saveRecent(P.name,P.recent);
  const g=P.konu[q.k]||(P.konu[q.k]={d:0,n:0});g.n++;if(ok)g.d++;}

/* ---------------- oyun ---------------- */
function startGame(){const two=S.mode==='double';const dur=two?+($('.times button.on')?.dataset.t||60):(AYAR.TEK_SURE||60);
  G={grup:S.konu||'hepsi',two,dur,left:dur,running:false,paused:false,ended:false,helped:false,players:S.players.map((p,i)=>({...p,idx:i,color:AVATARLAR[p.av].renk,fuel:0,correct:0,wrong:0,streak:0,best:0,turbo:0,
    answers:[],asked:new Set(),stats:VERI.stats(p.name),recent:VERI.recent(p.name),konu:{},fastRun:0,wrongRun:0,acele:false,zorlandi:false,lock:true,q:null}))};
  if(world){world.setup(G.players.map(p=>({renk:p.color})));}
  SES.musicMode('game');show('s-game');$('#qwrap').className=two?'two':'';$('#qwrap').innerHTML='';$('#qwrap').style.opacity='1';
  G.players.forEach(P=>{P.slot=el('div','slot');P.slot.style.flex='1';P.slot.style.maxWidth=two?'none':'980px';$('#qwrap').appendChild(P.slot);});
  buildHud();updTimer();G.players.forEach(P=>nextQ(P,true));setGameView();
  if(!VERI.LS.get('rf_howto',false)){VERI.LS.set('rf_howto',true);modal('m-how');$('#m-how').addEventListener('closed',()=>countdownStart(),{once:true});}
  else countdownStart();}
async function countdownStart(){const g=G;if(!g||g.ended)return;g.players.forEach(P=>P.slot.style.visibility='hidden');for(const n of ['3','2','1']){bigMsg(n);SES.beep(false);await sleep(800);if(G!==g||g.ended)return;}
  bigMsg('Başla!');SES.beep(true);G.players.forEach(P=>{P.slot.style.visibility='';P.lock=false;P.shownAt=performance.now();});G.running=true;}
function setGameView(){if(!world||!G)return;requestAnimationFrame(()=>{const r=$('#qwrap').getBoundingClientRect();const bottom=Math.max(0.42,(r.top-6)/innerHeight);world.camFor({top:0.1,bottom,shiftX:0});});}
function buildHud(){const h=$('#hud');h.innerHTML='';G.players.forEach((P,i)=>{const d=el('div','pl'+(i===1?' right':''));d.style.setProperty('--c',P.color);
  d.innerHTML=`<img src="${AVIMG[P.av]}" alt=""><span class="nm" style="background:${P.color}">${esc(P.name)}</span><span class="st">${ui('tik')}<b class="c">0</b></span><span class="st">${ui('alev')}<b class="s">0</b></span><span class="fuel">${'<i></i>'.repeat(10)}</span>`;P.hud=d;h.appendChild(d);});}
function updHud(P){P.hud.querySelector('.c').textContent=P.correct;P.hud.querySelector('.s').textContent=P.streak;P.hud.querySelectorAll('.fuel i').forEach((x,i)=>x.classList.toggle('on',i<P.fuel));}
function updTimer(){const t=Math.ceil(G.left);$('#timerTxt').textContent=t;$('#timerArc').style.strokeDashoffset=276.5*(1-G.left/G.dur);$('#timer').classList.toggle('warn',G.left<=10);}
let lastTick=0;
function tickGame(dt){G.left=Math.max(0,G.left-dt);updTimer();const s=Math.ceil(G.left);if(G.left<=10&&s!==lastTick){lastTick=s;SES.tick();SES.musicMode('hurry');}if(G.left<=0&&!G.ended){endGame('sure');}}
$('#btnPause').onclick=()=>{if(!G||G.ended)return;SES.click();G.paused=true;modal('m-pause');};
$('#btnResume').onclick=()=>{SES.click();modal('m-pause',false);G.paused=false;};
$('#btnQuit').onclick=()=>{SES.click();modal('m-pause',false);quitGame();};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&G.running&&!G.ended&&!G.two){G.paused=true;modal('m-pause');}});
function nextPlayer(){SES.musicMode('menu');if(G){G.running=false;G.ended=true;}G=null;$('#hud').innerHTML='';menuScene();S.players=[];S.pIdx=0;S.autoNext=true;S.chain=true;showPlayer();}
function quitGame(){SES.musicMode('menu');if(G){G.running=false;G.ended=true;}G=null;$('#hud').innerHTML='';menuScene();show('s-splash');}

/* ---------------- soru kartları ---------------- */
function pic(e){if(!e)return '';if(e[0]==='#')return `<div class="qpic">${IKONLAR[e.slice(1)]||''}</div>`;return `<div class="qpic">${e}</div>`;}
function icon(e){return e[0]==='#'?(IKONLAR[e.slice(1)]||''):e;}
function nextQ(P,first){if(!G||G.ended)return;const q=pickQ(P);P.q=q;const card=renderQ(q,P,(ok,given,extra)=>answer(P,q,ok,given,extra,card));card.style.setProperty('--c',P.color);
  P.slot.innerHTML='';P.slot.appendChild(card);if(!first){card.classList.add('enter');P.lock=false;P.shownAt=performance.now();}setGameView();}
function correctText(q){if(q.t==='kutup')return q.f[0]!==q.f[1]?'Çeker':'İter';if(q.t==='mc')return q.o[0];if(q.t==='ic')return q.a==='itme'?'İtme':'Çekme';if(q.t==='ok')return YONAD[q.a]+' '+YON[q.a];if(q.t==='sirala')return q.items.map(it=>`${it[1]} → ${q.bins[it[2]]}`).join(', ');return '';}
function renderQ(q,P,done){const card=el('div','qcard');let answered=false;const fin=(ok,given,extra)=>{if(answered||(P&&P.lock))return;answered=true;card.classList.add('locked');done(ok,given,extra);};
  if(q.t==='mc'||q.t==='ic'){
    const qtext=q.t==='ic'?'Bu bir itme mi, çekme mi?':q.q;
    card.appendChild(el('div','qhead',`${pic(q.e)}<div class="qtext">${q.s?`<div class="s">${esc(q.s)}</div>`:''}<div class="q">${esc(qtext)}</div></div>`));
    if(q.big)card.appendChild(el('div','kutupvis',kutupSvg(q.big)));
    const opts=el('div','opts'+(q.t==='ic'?' two-col':''));
    const list=q.t==='ic'?[['İtme','itme'],['Çekme','çekme']]:shuffle(q.o.map((o,i)=>[o,i]));
    list.forEach(([txt,key])=>{const b=el('button','opt'+(q.t==='ic'?(' big '+(key==='itme'?'itme':'cekme')):''),esc(txt));
      b.onclick=()=>{if(answered||(P&&P.lock))return;const ok=q.t==='ic'?key===q.a:key===0;b.classList.add(ok?'ok':'no');
        if(!ok)[...opts.children].forEach((x,i)=>{const k=list[i][1];if(q.t==='ic'?k===q.a:k===0)x.classList.add('ok');});fin(ok,txt);};opts.appendChild(b);});
    card.appendChild(opts);}
  else if(q.t==='kutup')buildKutup(q,card,fin);
  else if(q.t==='ok')buildOk(q,card,fin);
  else if(q.t==='sirala')buildSort(q,card,fin);
  return card;}
/* --- mıknatıs kutup sorusu --- */
function kutupSvg(f){const o=p=>p==='N'?'S':p==='S'?'N':'';const col=p=>p==='N'?'#E2474F':p==='S'?'#3B82C4':p==='?'?'#FFE680':'#C7CCD3';
  const bar=(l,r,x)=>`<rect x="${x}" y="20" width="70" height="50" rx="8" fill="${col(l)}" stroke="#3A2A2A" stroke-width="4"/><rect x="${x+70}" y="20" width="70" height="50" rx="8" fill="${col(r)}" stroke="#3A2A2A" stroke-width="4"/><text x="${x+35}" y="55" font-size="30" font-weight="700" fill="${l==='?'?'#3A2A2A':'#fff'}" text-anchor="middle" font-family="Poppins,Arial">${l}</text><text x="${x+105}" y="55" font-size="30" font-weight="700" fill="${r==='?'?'#3A2A2A':'#fff'}" text-anchor="middle" font-family="Poppins,Arial">${r}</text>`;
  return `<svg viewBox="0 0 340 90" class="kutupsvg">${bar(o(f[0]),f[0],6)}${bar(f[1],o(f[1]),194)}</svg>`;}
function buildKutup(q,card,fin){card.appendChild(el('div','qhead',`<div class="qtext"><div class="s">İki mıknatısı birbirine yaklaştırıyoruz.</div><div class="q">Bu mıknatıslar birbirini çeker mi, iter mi?</div></div>`));
  card.appendChild(el('div','kutupvis',kutupSvg(q.f)));const ans=q.f[0]!==q.f[1]?'çeker':'iter';
  const opts=el('div','opts two-col');[['Çeker','çeker'],['İter','iter']].forEach(([t,k])=>{const b=el('button','opt big '+(k==='çeker'?'itme':'cekme'),t);
    b.onclick=()=>{if(card.classList.contains('locked'))return;const ok=k===ans;b.classList.add(ok?'ok':'no');if(!ok)[...opts.children].forEach(x=>{if(x.textContent.toLocaleLowerCase('tr')===ans)x.classList.add('ok');});fin(ok,t);};opts.appendChild(b);});
  card.appendChild(opts);}
/* --- ok sorusu --- */
const OBJ={
  araba:'<svg viewBox="0 0 120 80"><rect x="8" y="34" width="104" height="28" rx="10" fill="#E2474F" stroke="#2A2346" stroke-width="4"/><path d="M30 34 L42 14 H80 L94 34Z" fill="#E2474F" stroke="#2A2346" stroke-width="4" stroke-linejoin="round"/><path d="M46 18h14v14H40zM66 18h12l10 14H66z" fill="#BFE6FA" stroke="#2A2346" stroke-width="3"/><circle cx="32" cy="64" r="11" fill="#2A2346"/><circle cx="88" cy="64" r="11" fill="#2A2346"/><circle cx="32" cy="64" r="4" fill="#ccc"/><circle cx="88" cy="64" r="4" fill="#ccc"/><rect x="104" y="40" width="8" height="8" rx="2" fill="#FFE066"/></svg>',
  top:'<svg viewBox="0 0 120 80"><defs><radialGradient id="tg" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#D9DCE8"/></radialGradient><clipPath id="tc"><circle cx="60" cy="42" r="33"/></clipPath></defs><circle cx="60" cy="42" r="34" fill="url(#tg)" stroke="#3A3355" stroke-width="3"/><g clip-path="url(#tc)" fill="#3A3355"><polygon points="60,30 71,38 67,51 53,51 49,38"/><polygon points="60,4 70,11 66,20 54,20 50,11"/><polygon points="92,30 99,40 92,50 84,44 84,34"/><polygon points="28,30 36,34 36,44 28,50 21,40"/><polygon points="40,70 48,63 56,70 52,80 42,80"/><polygon points="80,70 72,63 64,70 68,80 78,80"/></g></svg>',
  kutu:'<svg viewBox="0 0 120 80"><rect x="26" y="8" width="68" height="66" rx="6" fill="#D7A46F" stroke="#2A2346" stroke-width="4"/><path d="M26 30H94M26 52H94" stroke="#A8743F" stroke-width="4"/><rect x="50" y="8" width="20" height="66" fill="#E8C08E" stroke="#2A2346" stroke-width="3"/></svg>'};
function buildOk(q,card,fin){card.appendChild(el('div','qhead',`<div class="qtext"><div class="q">${esc(q.q)}</div></div>`));
  const st=el('div','okstage');const flip=q.move==='left'&&q.obj==='araba';
  st.innerHTML=`${q.move!=='none'?`<div class="motion"><svg viewBox="0 0 120 22"><path d="${q.move==='right'?'M4 11H104M96 3l12 8-12 8':'M116 11H16M24 3l-12 8 12 8'}" stroke="#3B82C4" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>Hareket yönü</div>`:'<div class="motion" style="color:#7a7396">Kutu duruyor</div>'}
   <div class="okobj ${q.move!=='none'?'mv-'+q.move:''}"><div style="${flip?'transform:scaleX(-1)':''}">${OBJ[q.obj]}</div></div>
   <div class="tgt l" data-d="left">←</div><div class="tgt r" data-d="right">→</div><div class="tgt u" data-d="up">↑</div><div class="tgt d" data-d="down">↓</div>
   <div class="force"><span>➜</span>KUVVET</div><div class="okhint">Kırmızı kuvvet okunu doğru yöne sürükle</div>`;
  card.appendChild(st);const tg=[...st.querySelectorAll('.tgt')];
  const choose=d=>{const t=tg.find(x=>x.dataset.d===d);const ok=d===q.a;t.classList.add(ok?'ok':'no');t.textContent=YON[d];if(!ok)tg.find(x=>x.dataset.d===q.a).classList.add('ok');
    const f=st.querySelector('.force');f.style.transition='opacity .2s';f.style.opacity='0';fin(ok,YONAD[d]+' '+YON[d]);};
  tg.forEach(t=>t.addEventListener('click',()=>choose(t.dataset.d)));
  dragify(st.querySelector('.force'),{targets:()=>tg,onDrop:t=>{if(t)choose(t.dataset.d);}});}
/* --- sıralama sorusu --- */
function buildSort(q,card,fin){card.appendChild(el('div','qhead',`<div class="qtext"><div class="q">${esc(q.q)}</div><div class="s">Kartları sürükle ya da önce karta sonra kutuya dokun.</div></div>`));
  const w=el('div','sortw');const pool=el('div','pool');const bins=el('div','bins');
  q.bins.forEach((b,i)=>{const d=el('div','bin',`<h5>${esc(b)}</h5><div class="in"></div>`);d.dataset.i=i;bins.appendChild(d);});
  let sel=null;const items=shuffle(q.items).map(it=>{const d=el('div','item',`<span class="ic">${icon(it[0])}</span>${esc(it[1])}`);d._it=it;pool.appendChild(d);return d;});
  const place=(item,bin)=>{bin.querySelector('.in').appendChild(item);item._bin=+bin.dataset.i;item.classList.remove('sel');sel=null;SES.click();
    if(!pool.children.length){setTimeout(()=>{let ok=true;const wrong=[];items.forEach(x=>{const good=x._bin===x._it[2];x.classList.add(good?'ok':'no');if(!good){ok=false;wrong.push(x._it[1]);}});
      fin(ok,ok?'Hepsi doğru':'Yanlış yerleştirilen: '+wrong.join(', '));},250);}};
  items.forEach(it=>{it.addEventListener('click',()=>{if(it._bin!=null&&!pool.contains(it))return;sel=sel===it?null:it;items.forEach(x=>x.classList.toggle('sel',x===sel));});
    dragify(it,{targets:()=>[...bins.children],onDrop:t=>{if(t)place(it,t);}});});
  [...bins.children].forEach(b=>b.addEventListener('click',()=>{if(sel)place(sel,b);}));
  w.appendChild(pool);w.appendChild(bins);card.appendChild(w);}
/* --- sürükleme (çoklu dokunma destekli) --- */
function dragify(node,{targets,onDrop}){let id=null,sx=0,sy=0,moved=false,hover=null;
  node.addEventListener('pointerdown',e=>{if(id!==null||node.closest('.locked'))return;id=e.pointerId;sx=e.clientX;sy=e.clientY;moved=false;try{node.setPointerCapture(id);}catch(_){}});
  node.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)<8)return;moved=true;node.classList.add('drag');
    node.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;node.style.position=node.classList.contains('item')?'relative':'';node.style.zIndex=60;
    const t=targets().find(t=>{const r=t.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;});
    if(t!==hover){hover&&hover.classList.remove('hover');hover=t;hover&&hover.classList.add('hover');}});
  const end=e=>{if(e.pointerId!==id)return;id=null;node.classList.remove('drag');node.style.transform='';node.style.zIndex='';hover&&hover.classList.remove('hover');
    if(moved){const h=hover;hover=null;onDrop(h);e.preventDefault();node._justDragged=true;setTimeout(()=>node._justDragged=false,50);}};
  node.addEventListener('pointerup',end);node.addEventListener('pointercancel',end);
  node.addEventListener('click',e=>{if(node._justDragged){e.stopImmediatePropagation();}},true);}

/* ---------------- cevap ---------------- */
function answer(P,q,ok,given,extra,card){P.lock=true;const ms=performance.now()-P.shownAt;
  P.answers.push({id:q.id,k:q.k,ok,given,right:correctText(q),ms});updStats(P,q,ok);
  const st=world&&world.stations[P.idx];const r=card.getBoundingClientRect();
  if(ok){P.correct++;P.streak++;P.best=Math.max(P.best,P.streak);P.fuel++;P.wrongRun=0;SES.ok();setTimeout(()=>SES.fuel(),120);
    floatTxt('+1',r.left+r.width/2-20,r.top-50);
    if(P.streak%3===0&&P.fuel<10){P.fuel++;P.turbo++;setTimeout(()=>{floatTxt('Turbo yakıt! +1',r.left+r.width/2-110,r.top-100,'turbo');SES.turbo();},350);}
    st&&st.react('yay');}
  else{P.wrong++;P.streak=0;P.wrongRun++;SES.no();card.classList.add('shake');st&&st.react('uzgun');}
  P.fuel=Math.min(10,P.fuel);st&&st.setFuel(P.fuel);updHud(P);
  if(q.t==='mc'||q.t==='ic'||q.t==='kutup'){P.fastRun=(!ok&&ms<2000)?P.fastRun+1:0;}else if(ok)P.fastRun=0;
  if(P.fastRun>=3)P.acele=true;if(P.wrongRun>=3)P.zorlandi=true;
  if(P.fuel>=10){launch(P);return;}
  const wait=ok?850:1700;
  setTimeout(()=>{if(!G||G.ended)return;
    if(!G.two&&!G.helped&&(P.fastRun>=3||P.wrongRun>=3)){G.helped=true;askHelp(P,P.fastRun>=3?'acele':'zor');return;}
    nextQ(P);},wait);}
function weakestInGame(P){let best=null,br=2;for(const k in P.konu){const g=P.konu[k];const y=g.n-g.d;if(!y)continue;const r=g.d/g.n-y*0.01;if(r<br){br=r;best=k;}}return best||(P.q&&P.q.k)||'hareket';}

/* ---------------- yardım (sallama / zorlanma) ---------------- */
function askHelp(P,why){G.paused=true;const k=weakestInGame(P);$('#helpAv').style.backgroundImage=`url(${AVIMG[P.av]})`;
  $('#helpTitle').textContent=why==='acele'?'Biraz yavaşla, astronot!':'Roketin yakıtı biraz eksik kaldı!';
  $('#helpText').textContent=why==='acele'?'Soruları okumadan cevaplıyor gibisin. "'+KONULAR[k].ad+'" konusunu kısa bir videoyla tekrar çalışmak ister misin?':'"'+KONULAR[k].ad+'" konusunu kısa bir videoyla tekrar çalışmak ister misin?';
  const hasV=!!KONULAR[k].video;$('#helpWatch').hidden=!hasV;$('#helpLater').textContent=hasV?'Sonra':'▶ Devam';
  if(!hasV)$('#helpText').textContent=why==='acele'?'Soruları okumadan cevaplıyor gibisin. Her soruyu dikkatle okuyarak devam edelim.':'Bu sorular biraz zor geldi. Soruları dikkatle okuyarak devam edelim.';
  modal('m-help');
  $('#helpLater').onclick=()=>{SES.click();modal('m-help',false);P.fastRun=0;P.wrongRun=0;G.paused=false;nextQ(P);};
  $('#helpWatch').onclick=()=>{SES.click();modal('m-help',false);P.fastRun=0;P.wrongRun=0;
    openVideo(KONULAR[k].video,{student:P.name,rec:KONULAR[k].video,after:()=>miniCheck(P.name,k,()=>{G.paused=false;nextQ(P);})});};}

/* ---------------- fırlatma ve bitiş ---------------- */
async function finale(winner){if(G.ended)return;G.ended=true;SES.musicMode('menu');G.running=false;G.players.forEach(x=>x.lock=true);
  const qw=$('#qwrap');qw.style.transition='opacity .5s';qw.style.opacity='0';if(world)world.camFor({top:0.12,bottom:0.97,shiftX:0});
  if(winner){bigMsg('10 yakıt!','sm');SES.turbo();}else{bigMsg('Süre doldu!','sm');SES.beep(true);}
  await sleep(1300);
  const ST=world?world.stations:[];ST.forEach(s=>s.board());bigMsg(G.two?'Astronotlar rokete biniyor':'Astronot rokete biniyor','xs');
  await sleep(1200);await waitFor(()=>ST.every(s=>!s.seq||s.seq.k==='inside'),8000);await sleep(350);
  for(const n of ['3','2','1']){bigMsg(n);SES.beep(false);await sleep(750);}
  if(winner){G.winner=winner;ST.forEach((s,i)=>{if(i===winner.idx)s.launch();else s.fizzle();});bigMsg('FIRLAT!');SES.launch();
    const ws=ST[winner.idx];await sleep(1500);await waitFor(()=>!ws||ws.state==='gone'||ws.rocket.pos[1]>16,9000);confetti();SES.win();await sleep(700);finish('roket');}
  else{ST.forEach(s=>s.fizzle());SES.sputter();await sleep(1200);await waitFor(()=>ST.every(s=>!s.seq||s.seq.pof),6000);
    bigMsg('Yakıt yetmedi!','sm');SES.no();await waitFor(()=>ST.every(s=>!s.seq),6000);await sleep(500);finish('sure');}}
function launch(P){finale(P);}
function endGame(why){finale(null);}
function cupOf(f){return f>=10?'Altın':f>=7?'Gümüş':f>=4?'Bronz':'';}
function struggling(P){const n=P.correct+P.wrong;return P.acele||P.zorlandi||(n>=4&&P.correct/n<0.5);}
async function finish(why){const recs=G.players.map(P=>{const n=P.correct+P.wrong;const k=weakestInGame(P);
    const konular=Object.entries(P.konu).map(([kk,g])=>`${KONULAR[kk].ad} ${g.d}/${g.n}`).join('; ');
    return {tip:'oyun',tarih:new Date().toISOString(),ogrenci:P.name,yer:VERI.yer(),mod:(G.two?'İki oyuncu':'Tek oyuncu')+' · '+(KONU_GRUPLARI.find(x=>x.id===G.grup)||{ad:''}).ad,sure:G.dur,dogru:P.correct,yanlis:P.wrong,
      basari:n?Math.round(P.correct/n*100):0,yakit:P.fuel,kupa:cupOf(P.fuel),seri:P.best,acele:P.acele?'Evet':'',zorlandi:struggling(P)?'Evet':'',
      zayif:P.answers.some(a=>!a.ok)?KONULAR[k].ad:'',konular,yanlislar:P.answers.filter(a=>!a.ok).map(a=>a.id).join(', '),
      _wrong:P.answers.filter(a=>!a.ok)};});
  recs.forEach(r=>oynadiEkle(r.ogrenci));recs.forEach((r,i)=>{const{_wrong,...send}=r;VERI.addHistory({...send,detay:_wrong});VERI.setBest(r.ogrenci,r.yakit);});
  let sent='yerel';try{for(const r of recs){const{_wrong,...send}=r;sent=await Promise.race([VERI.send(send),sleep(4000).then(()=>'bekliyor')]);}}catch(e){sent='bekliyor';}
  showResult(why,recs,sent);netInfo();}
function sentLine(s){return s==='tamam'?'✓ Sonucun öğretmenine gönderildi.':s==='bekliyor'?'İnternet gelince sonucun öğretmenine gönderilecek.':'Sonucun bu cihaza kaydedildi.';}
function cupsHtml(f){return `<div class="cups">${[[ui('bronz'),'Bronz Kupa',4],[ui('gumus'),'Gümüş Kupa',7],[ui('kupa'),'Altın Kupa',10]].map(([e,n,v])=>`<div class="cup ${cupOf(f)&&n.startsWith(cupOf(f))?'won':''}"><div class="e">${e}</div><b>${n}</b><small>${v} yakıt</small></div>`).join('')}</div>`;}
function studyHtml(P,i){if(!P.answers.some(a=>!a.ok))return '';const k=weakestInGame(P);if(!KONULAR[k].video)return '';return `<div class="study"><div class="help-av" style="width:64px;height:64px;background-image:url(${AVIMG[P.av]})"></div><div class="t">${G.two?esc(P.name)+', ':''}"${KONULAR[k].ad}" konusunu tekrar çalışmak ister misin?</div><button class="btn pink" data-study="${i}">▶ Videoyu İzle</button></div>`;}
function showResult(why,recs,sent){const box=$('#resultBox');const P=G.players;
  if(!G.two){const p=P[0];const f=p.fuel;const title=f>=10?'Harika, roketin uzaya uçtu!':f>=7?'Çok iyi! Fırlatmaya az kaldı!':f>=4?'Güzel! Biraz daha yakıt lazım.':'Haydi, tekrar deneyelim!';
    box.innerHTML=`<h2>${title}</h2><div class="res-top"><div class="ring" style="border-color:${p.color}"><b>${f}</b><small>yakıt</small></div>${cupsHtml(f)}</div>
    <div class="stats"><span class="s-ok">✓ Doğru ${p.correct}</span><span class="s-no">✕ Yanlış ${p.wrong}</span><span class="s-st">${ui('alev')} En uzun seri ${p.best}</span>${p.turbo?`<span class="s-tb">${ui('simsek')} Turbo +${p.turbo}</span>`:''}</div>
    <div class="sent">${sentLine(sent)}</div>${struggling(p)?studyHtml(p,0):''}
    <div class="row"><button class="btn ghost" id="rHome">⌂ Ana Menü</button>${p.wrong?'<button class="btn yel" id="rWrong">☰ Yanlışlarımı Gör</button>':''}<button class="btn teal" id="rAgain">↻ Tekrar Oyna</button><button class="big-btn sm" id="rNext">Sıradaki Oyuncu ▶</button></div>`;}
  else{const [a,b]=P;const w=G.winner||(a.fuel===b.fuel?null:(a.fuel>b.fuel?a:b));
    box.innerHTML=`<h2>${w?ui('kupa')+' '+esc(w.name)+' kazandı!':'Berabere!'}</h2><div class="duo">${P.map((p,i)=>`<div class="pc ${p===w?'win':''}"><img src="${AVIMG[p.av]}" alt=""><div style="font-weight:700;color:${p.color}">${esc(p.name)}</div><b>${p.fuel}</b><small>yakıt</small>
      <div class="stats"><span class="s-ok">✓ ${p.correct}</span><span class="s-no">✕ ${p.wrong}</span><span class="s-st">${ui('alev')} ${p.best}</span></div>${p.wrong?`<button class="btn yel" data-wr="${i}">☰ Yanlışlar</button>`:''}</div>`).join('')}</div>
      ${w&&w.fuel>=10?`<p class="note">${esc(w.name)} roketini uzaya fırlattı! ${P.filter(x=>x!==w).map(x=>esc(x.name)+' roketine '+x.fuel+' yakıt ekledi.').join(' ')}</p>`:''}
      <div class="sent">${sentLine(sent)}</div>${P.map((p,i)=>struggling(p)?studyHtml(p,i):'').join('')}
      <div class="row"><button class="btn ghost" id="rHome">⌂ Ana Menü</button><button class="btn pink" id="rAgain">↻ Rövanş</button><button class="big-btn sm" id="rNext">Yeni Eşleşme ▶</button></div>`;}
  modal('m-result');
  $('#rHome').onclick=()=>{SES.click();modal('m-result',false);quitGame();};
  $('#rAgain').onclick=()=>{SES.click();modal('m-result',false);startGame();};
  $('#rNext').onclick=()=>{SES.click();modal('m-result',false);nextPlayer();};
  const rw=$('#rWrong');if(rw)rw.onclick=()=>{SES.click();showWrongs(P[0]);};
  box.querySelectorAll('[data-wr]').forEach(b=>b.onclick=()=>{SES.click();showWrongs(P[+b.dataset.wr]);});
  box.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>{SES.click();const p=P[+b.dataset.study];const k=weakestInGame(p);modal('m-result',false);
    openVideo(KONULAR[k].video,{student:p.name,rec:KONULAR[k].video,after:()=>miniCheck(p.name,k,()=>modal('m-result'))});});}
function wrongCards(list){return list.map(a=>{const q=QBYID[a.id];if(!q)return '';const qt=q.t==='ic'?(q.s+' – itme mi, çekme mi?'):q.t==='kutup'?(`Birbirine bakan kutuplar ${q.f[0]} – ${q.f[1]}: çeker mi, iter mi?`):q.q;
  return `<div class="wcard">${q.s&&q.t!=='ic'?`<div class="s">${esc(q.s)}</div>`:''}<div class="q">${esc(qt)}</div><div class="ans"><div class="y"><i>✕ Senin cevabın</i>${esc(a.given)}</div><div class="d"><i>✓ Doğrusu</i>${esc(a.right||correctText(q))}</div></div></div>`;}).join('');}
function showWrongs(P){$('#wrongList').innerHTML=wrongCards(P.answers.filter(a=>!a.ok))||'<p>Hiç yanlışın yok, harika!</p>';modal('m-wrongs');}

/* ---------------- video ---------------- */
let VS=null;
function openVideo(n,ctx){const v=$('#vid');VS={ctx,watched:0,lastT:0,bolum:n,done:new Set()};const ch=$('#chapters');ch.innerHTML='';
  VIDEO_ADLARI.forEach((ad,i)=>{const b=el('button',(i+1===n?'on ':'')+(ctx.rec===i+1?'rec':''),`<b>${i+1}</b><span>${ad}${ctx.rec===i+1?'<span class="r">Senin için önerilen</span>':''}</span>`);
    b.onclick=()=>{SES.click();setVid(i+1,true);};ch.appendChild(b);});
  $('#vidActions').innerHTML=ctx.after?'<button class="big-btn sm" id="vidNext">✓ İzledim, mini kontrole geç</button>':'';
  if(ctx.after)$('#vidNext').onclick=()=>{closeVideo();};
  setVid(n,false);modal('m-video');}
function setVid(n,play){const v=$('#vid');VS.bolum=n;v.src='video/bolum'+n+'.mp4';VS.lastT=0;$$('#chapters button').forEach((b,i)=>b.classList.toggle('on',i+1===n));if(play)v.play().catch(()=>{});}
$('#vid').addEventListener('timeupdate',e=>{if(!VS)return;const t=e.target.currentTime;const d=t-VS.lastT;if(d>0&&d<1.5)VS.watched+=d;VS.lastT=t;});
$('#vid').addEventListener('ended',()=>{if(!VS)return;VS.done.add(VS.bolum);const b=$$('#chapters button')[VS.bolum-1];b&&b.classList.add('done');
  if(!VS.ctx.after&&VS.bolum<6)setTimeout(()=>setVid(VS.bolum+1,true),900);});
function closeVideo(){const v=$('#vid');v.pause();modal('m-video',false);const s=VS;VS=null;if(!s)return;
  if(s.ctx.student&&s.watched>3){VERI.send({tip:'video',tarih:new Date().toISOString(),ogrenci:s.ctx.student,bolum:VIDEO_ADLARI[(s.ctx.rec||s.bolum)-1],sn:Math.round(s.watched),tamam:s.done.size?'Evet':''});
    VERI.addHistory({tip:'video',tarih:new Date().toISOString(),ogrenci:s.ctx.student,bolum:VIDEO_ADLARI[(s.ctx.rec||s.bolum)-1],sn:Math.round(s.watched)});}
  if(s.ctx.after)s.ctx.after();}
$('#m-video').addEventListener('closed',()=>{const s=VS;if(s){$('#m-video').hidden=false;closeVideo();}});

/* ---------------- mini kontrol ---------------- */
function miniCheck(name,k,then){const qs=shuffle(SORULAR.filter(q=>q.k===k&&(q.t==='mc'||q.t==='ic'||q.t==='kutup'))).slice(0,3);let i=0,d=0;const box=$('#miniBox');modal('m-mini');
  const step=()=>{if(i>=qs.length){const msg=d===3?'Harika! Konuyu çok iyi anladın!':d===2?'Çok iyi! Biraz daha pratikle tamam.':'Videoyu bir kez daha izlemek iyi olabilir.';
      box.innerHTML=`<h2>Mini Kontrol</h2><div class="ring" style="margin:10px auto;border-color:${d>=2?'#2FA35A':'#E0434F'}"><b>${d}/3</b><small>doğru</small></div><p style="font-size:18px">${msg}</p><div class="row"><button class="big-btn sm" id="miniDone">${G&&!G.ended?'▶ Oyuna Dön':'✓ Tamam'}</button></div>`;
      VERI.send({tip:'mini',tarih:new Date().toISOString(),ogrenci:name,konu:KONULAR[k].ad,dogru:d,toplam:qs.length});VERI.addHistory({tip:'mini',tarih:new Date().toISOString(),ogrenci:name,konu:KONULAR[k].ad,dogru:d,toplam:qs.length});
      $('#miniDone').onclick=()=>{SES.click();modal('m-mini',false);then&&then();};return;}
    box.innerHTML=`<h2>Mini Kontrol – ${KONULAR[k].ad}</h2><div class="mini-prog">${qs.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>`;
    const c=renderQ(qs[i],null,(ok)=>{if(ok){d++;SES.ok();}else SES.no();setTimeout(()=>{i++;step();},ok?800:1600);});c.classList.add('mini-q');c.style.boxShadow='none';box.appendChild(c);};
  step();}

/* ---------------- öğretmen paneli ---------------- */
let TP={pin:'',tab:'rapor',data:null,err:''};
$('#btnTeacher').onclick=()=>{SES.click();TP={pin:'',tab:'rapor',data:null,err:''};teacherPin();modal('m-teacher');};
function teacherPin(){const b=$('#teacherBox');b.innerHTML=`<div class="vid-head"><h2>${ui('kilit')} Öğretmen Paneli</h2><button class="ib dark" data-close>✕</button></div>
  <div class="pin"><p>Öğretmen şifresini girin.</p><input id="pinIn" class="inp" type="password" inputmode="numeric" maxlength="12"><button class="big-btn sm" id="pinGo">Giriş</button><p class="note" id="pinErr"></p></div>`;
  const go=async()=>{const v=$('#pinIn').value.trim();if(!v)return;
    if(VERI.hasSheet()){$('#pinErr').textContent='Kontrol ediliyor...';let j=null;try{j=await VERI.report(v);}catch(e){}
      if(j&&j.ok){TP.pin=v;TP.data=j;TP.err='';teacherView();return;}
      if(j&&!j.ok){$('#pinErr').textContent='Şifre yanlış.';return;}
      if(v!==String(AYAR.OGRETMEN_SIFRE)){$('#pinErr').textContent='E-Tabloya ulaşılamadı. İnternet bağlantısını kontrol edin.';return;}}
    else if(v!==String(AYAR.OGRETMEN_SIFRE)){$('#pinErr').textContent='Şifre yanlış.';return;}
    TP.pin=v;await loadReport();teacherView();};
  $('#pinGo').onclick=go;$('#pinIn').onkeydown=e=>{if(e.key==='Enter')go();};setTimeout(()=>$('#pinIn').focus(),100);}
function localData(){const h=VERI.history();return {oyunlar:h.filter(r=>r.tip==='oyun'),videolar:h.filter(r=>r.tip==='video'),mini:h.filter(r=>r.tip==='mini'),yerel:true};}
async function loadReport(){TP.err='';if(VERI.hasSheet()){try{await VERI.flush();const j=await VERI.report(TP.pin);if(j&&j.ok){TP.data=j;return;}TP.err=j&&j.hata?j.hata:'E-Tablodan veri alınamadı.';}catch(e){TP.err='E-Tabloya bağlanılamadı (internet?).';}}
  TP.data=localData();}
const KAD=Object.fromEntries(Object.entries(KONULAR).map(([k,v])=>[v.ad,k]));
function aggregate(d){const by={};const g=n=>by[n]||(by[n]={ad:n,oyun:0,d:0,y:0,son:'',okul:0,ev:0,acele:0,zor:0,konu:{},video:0,vsn:0,mini:[],kupa:{Altın:0,Gümüş:0,Bronz:0}});
  (d.oyunlar||[]).forEach(r=>{const s=g(r.ogrenci);s.oyun++;s.d+=+r.dogru||0;s.y+=+r.yanlis||0;if(String(r.tarih)>s.son)s.son=String(r.tarih);if(r.yer==='Okul')s.okul++;else s.ev++;if(r.acele)s.acele++;if(r.zorlandi)s.zor++;if(r.kupa&&s.kupa[r.kupa]!=null)s.kupa[r.kupa]++;
    String(r.konular||'').split(';').forEach(p=>{const m=p.trim().match(/^(.+)\s(\d+)\/(\d+)$/);if(m&&KAD[m[1]]){const k=KAD[m[1]];const c=s.konu[k]||(s.konu[k]={d:0,n:0});c.d+=+m[2];c.n+=+m[3];}});});
  (d.videolar||[]).forEach(r=>{const s=g(r.ogrenci);s.video++;s.vsn+=+r.sn||0;});
  (d.mini||[]).forEach(r=>{const s=g(r.ogrenci);s.mini.push(`${r.konu}: ${r.dogru}/${r.toplam}`);});
  Object.values(by).forEach(s=>{let w=null,wr=2;for(const k in s.konu){const c=s.konu[k];if(c.n<2)continue;const r=c.d/c.n;if(r<wr){wr=r;w=k;}}s.zayif=w&&wr<0.75?{k:w,p:Math.round(wr*100)}:null;});
  return Object.values(by).sort((a,b)=>a.ad.localeCompare(b.ad,'tr'));}
function fmtDate(s){if(!s)return '';const d=new Date(s);if(isNaN(d))return esc(s);return d.toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});}
function teacherView(){const b=$('#teacherBox');const d=TP.data||{};const rows=aggregate(d);
  const src=d.yerel?`<p class="note">${ui('telefon')} ${VERI.hasSheet()?'<b>'+esc(TP.err)+'</b> ':''}Şu an sadece <b>bu cihazda</b> oynanan oyunlar görünüyor.${VERI.hasSheet()?'':' Tüm sınıfın sonuçlarını görmek için Google E-Tablo kurulumunu yapın (Kurulum Rehberi).'}</p>`:`<p class="note">Google E-Tablodan alındı · ${(d.oyunlar||[]).length} oyun</p>`;
  let body='';
  if(TP.tab==='rapor'){body=`<div class="rep-wrap"><table class="rep"><thead><tr><th>Öğrenci</th><th>Oyun</th><th>Doğru</th><th>Yanlış</th><th>Başarı</th><th>Zayıf konu</th><th>Kupalar</th><th>Uyarı</th><th>Video</th><th>Mini kontrol</th><th>Son oyun</th><th>Okul/Ev</th></tr></thead><tbody>
    ${rows.map(s=>{const n=s.d+s.y;const p=n?Math.round(s.d/n*100):0;return `<tr><td><b>${esc(s.ad)}</b></td><td>${s.oyun}</td><td>${s.d}</td><td>${s.y}</td><td><span class="bar" style="width:${p*0.6}px;background:${p>=70?'#2FA35A':p>=50?'#F0A400':'#E0434F'}"></span>%${p}</td>
      <td>${s.zayif?`<span class="tag2 r">${KONULAR[s.zayif.k].ad} %${s.zayif.p}</span>`:'<span class="tag2 g">—</span>'}</td><td>${s.kupa.Altın?ui('kupa')+s.kupa.Altın+' ':''}${s.kupa.Gümüş?ui('gumus')+s.kupa.Gümüş+' ':''}${s.kupa.Bronz?ui('bronz')+s.kupa.Bronz:''}</td>
      <td>${s.acele?`<span class="tag2 o">Acele ${s.acele}</span>`:''}${s.zor?`<span class="tag2 r">Zorlandı ${s.zor}</span>`:''}</td><td>${s.video?`${s.video} kez · ${Math.round(s.vsn/60*10)/10} dk`:'—'}</td><td>${esc(s.mini.slice(-2).join(', '))||'—'}</td><td>${fmtDate(s.son)}</td><td>${s.okul}/${s.ev}</td></tr>`;}).join('')||'<tr><td colspan="12">Henüz oyun yok.</td></tr>'}
    </tbody></table></div><div class="row"><button class="btn teal" id="csv">${ui("indir")} Excel'e İndir</button><button class="btn" id="refresh">↻ Yenile</button></div>`;}
  else if(TP.tab==='sorular'){const cnt={},tot={};(d.oyunlar||[]).forEach(r=>String(r.yanlislar||'').split(',').map(x=>x.trim()).filter(Boolean).forEach(id=>cnt[id]=(cnt[id]||0)+1));
    const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,5);const kc={};Object.entries(cnt).forEach(([id,c])=>{const q=QBYID[id];if(q)kc[q.k]=(kc[q.k]||0)+c;});
    body=`<h3 style="color:var(--navy)">Sınıfta en çok yanlış yapılan 5 soru</h3><div class="topq">${top.map(([id,c])=>{const q=QBYID[id];if(!q)return '';return `<div><b>${c}×</b><span class="tag2 b">${KONULAR[q.k].ad}</span><span>${esc(q.s?q.s+' ':'')}<b style="color:var(--navy);font-size:15px">${esc(q.t==='ic'?'(itme mi, çekme mi?)':q.q)}</b><br><small>Doğru cevap: ${esc(correctText(q))}</small></span></div>`;}).join('')||'<p>Henüz veri yok.</p>'}</div>
      <h3 style="color:var(--navy);margin-top:16px">Konulara göre yanlış sayısı</h3><div>${Object.entries(KONULAR).map(([k,v])=>`<div class="set-row"><span>${v.ad}</span><b>${kc[k]||0} yanlış</b></div>`).join('')}</div>`;}
  else if(TP.tab==='ayar'){const q=VERI.queue().length;body=`<div class="set-row"><div><b>Bu cihaz okul cihazıdır</b><div class="note">Açıkken bu cihazda oynanan oyunlar raporda "Okul" olarak görünür (akıllı tahta için açın).</div></div><button class="switch ${VERI.okulCihazi()?'on':''}" id="swOkul"></button></div>
      <div class="set-row"><div><b>Google E-Tablo bağlantısı</b><div class="note">${VERI.hasSheet()?'✓ Bağlı':'✕ Bağlı değil – config.js dosyasına adres eklenmeli (Kurulum Rehberi).'} · Bekleyen kayıt: ${q}</div></div><button class="btn teal" id="flushNow">Şimdi gönder</button></div>
      <div class="set-row"><div><b>Sınıf listesi</b><div class="note">${VERI.names().length} öğrenci. Liste E-Tablodaki "Öğrenciler" sayfasından gelir.</div></div><button class="btn" id="namesNow">↻ Listeyi yenile</button></div>`;}
  b.innerHTML=`<div class="vid-head"><h2>${ui('grafik')} Öğretmen Paneli</h2><button class="ib dark" data-close>✕</button></div>
    <div class="tabs"><button data-t="rapor" class="${TP.tab==='rapor'?'on':''}">Sınıf Raporu</button><button data-t="sorular" class="${TP.tab==='sorular'?'on':''}">En Çok Yanlışlar</button><button data-t="ayar" class="${TP.tab==='ayar'?'on':''}">Ayarlar</button></div>${src}${body}`;
  b.querySelectorAll('.tabs button').forEach(x=>x.onclick=()=>{TP.tab=x.dataset.t;teacherView();});
  const c=$('#csv');if(c)c.onclick=()=>downloadCsv(rows);
  const r=$('#refresh');if(r)r.onclick=async()=>{r.textContent='Yükleniyor...';await loadReport();teacherView();};
  const sw=$('#swOkul');if(sw)sw.onclick=()=>{VERI.setOkul(!VERI.okulCihazi());teacherView();};
  const fl=$('#flushNow');if(fl)fl.onclick=async()=>{fl.textContent='Gönderiliyor...';const s=await VERI.flush();toast(s==='tamam'?'Gönderildi ✓':s==='yerel'?'E-Tablo bağlı değil':'Gönderilemedi, sonra tekrar denenecek');teacherView();netInfo();};
  const nn=$('#namesNow');if(nn)nn.onclick=async()=>{nn.textContent='Yükleniyor...';await VERI.refreshNames();teacherView();};}
function downloadCsv(rows){const head=['Öğrenci','Oyun sayısı','Doğru','Yanlış','Başarı %','Zayıf konu','Altın','Gümüş','Bronz','Acele','Zorlandı','Video (kez)','Video (dk)','Mini kontrol','Son oyun','Okul','Ev'];
  const lines=[head].concat(rows.map(s=>{const n=s.d+s.y;return [s.ad,s.oyun,s.d,s.y,n?Math.round(s.d/n*100):0,s.zayif?KONULAR[s.zayif.k].ad+' %'+s.zayif.p:'',s.kupa.Altın,s.kupa.Gümüş,s.kupa.Bronz,s.acele,s.zor,s.video,Math.round(s.vsn/6)/10,s.mini.join(' | '),fmtDate(s.son),s.okul,s.ev];}));
  const csv='﻿'+lines.map(l=>l.map(v=>{v=String(v??'');return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(';')).join('\r\n');
  const a=el('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='roketi-firlat-rapor-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);}

/* ---------------- veli paneli ---------------- */
$('#btnParent').onclick=()=>{SES.click();parentView(null);modal('m-parent');};
function parentView(name){const b=$('#parentBox');const h=VERI.history();const names=[...new Set(h.map(r=>r.ogrenci).filter(Boolean))].sort((a,c)=>a.localeCompare(c,'tr'));
  if(!name&&names.length===1)name=names[0];
  let body='';
  if(!name){body=names.length?`<p class="note">Çocuğunuzun adını seçin:</p><div class="name-grid" style="max-height:none">${names.map(n=>`<button data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>`:'<p class="note">Bu cihazda henüz oynanmış bir oyun yok. Çocuğunuz oynadıkça sonuçları burada görebilirsiniz.</p>';}
  else{const games=h.filter(r=>r.tip==='oyun'&&r.ogrenci===name).reverse();const vids=h.filter(r=>r.tip==='video'&&r.ogrenci===name);
    const konu={};games.forEach(r=>String(r.konular||'').split(';').forEach(p=>{const m=p.trim().match(/^(.+)\s(\d+)\/(\d+)$/);if(m&&KAD[m[1]]){const k=KAD[m[1]];const c=konu[k]||(konu[k]={d:0,n:0});c.d+=+m[2];c.n+=+m[3];}}));
    const wrongs=[];games.slice(0,6).forEach(r=>(r.detay||[]).forEach(a=>{if(!wrongs.find(w=>w.id===a.id))wrongs.push(a);}));
    const tot=games.reduce((s,r)=>s+(+r.dogru||0),0),totY=games.reduce((s,r)=>s+(+r.yanlis||0),0);
    body=`<h3 style="color:var(--navy)">${esc(name)} · ${games.length} oyun · Başarı %${tot+totY?Math.round(tot/(tot+totY)*100):0}</h3>
      <div class="set-row" style="flex-wrap:wrap">${Object.entries(KONULAR).map(([k,v])=>{const c=konu[k];const p=c&&c.n?Math.round(c.d/c.n*100):null;return `<span class="tag2 ${p==null?'b':p>=75?'g':p>=50?'o':'r'}" style="font-size:14px">${v.ad}: ${p==null?'—':'%'+p}</span>`;}).join('')}</div>
      <div class="rep-wrap" style="max-height:30vh"><table class="rep"><thead><tr><th>Tarih</th><th>Mod</th><th>Doğru</th><th>Yanlış</th><th>Kupa</th><th>Zayıf konu</th></tr></thead><tbody>
      ${games.map(r=>`<tr><td>${fmtDate(r.tarih)}</td><td>${esc(r.mod)}</td><td>${r.dogru}</td><td>${r.yanlis}</td><td>${r.kupa==='Altın'?ui('kupa'):r.kupa==='Gümüş'?ui('gumus'):r.kupa==='Bronz'?ui('bronz'):'—'}</td><td>${esc(r.zayif||'—')}</td></tr>`).join('')}</tbody></table></div>
      <p class="note">İzlenen ders videosu: ${vids.length}</p>
      ${wrongs.length?`<h3 style="color:var(--navy);margin-top:10px">Son oyunlarda yanlış yaptığı sorular</h3><div class="wrong-list">${wrongCards(wrongs.slice(0,8))}</div>`:''}`;}
  b.innerHTML=`<div class="vid-head"><h2>Veli Ekranı</h2><button class="ib dark" data-close>✕</button></div><p class="note">Burada sadece <b>bu cihazda</b> oynanan oyunlar görünür.</p>${body}
    <div class="row">${name&&names.length>1?'<button class="btn ghost" id="pBack">← Başka çocuk</button>':''}<button class="btn pink" id="pVid">${ui('kitap')} Ders videolarını aç</button></div>`;
  b.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>parentView(x.dataset.n));const pb=$('#pBack');if(pb)pb.onclick=()=>parentView(null);
  $('#pVid').onclick=()=>{modal('m-parent',false);openVideo(1,{});};}

/* ---------------- başlat ---------------- */
function boot(){resize();addEventListener('resize',resize);try{AVIMG=SPACE.avatarImages();}catch(e){AVIMG=['','',''];}
  $('#mcSingleImg').style.backgroundImage=`url(${AVIMG[0]})`;$('#mcDoubleImg').innerHTML=`<img src="${AVIMG[1]}"><img src="${AVIMG[2]}">`;
  menuScene();syncToggles();show('s-splash');netInfo();VERI.flush().then(netInfo);VERI.refreshNames();requestAnimationFrame(loop);
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});}
window.RF={get G(){return G},get world(){return world},S,startGame,openVideo,miniCheck,showResult:()=>{},teacherView,parentView,TP,renderQ};
boot();
})();
