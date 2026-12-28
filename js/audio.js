/* Sesler – dosya gerektirmeyen sentez sesler ve hafif müzik */
(function(){
const lsg=k=>{try{return localStorage.getItem(k);}catch(e){return null;}},lss=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
let ctx=null,master=null,musicGain=null,musicOn=lsg('rf_music')!=='0',soundOn=lsg('rf_sound')!=='0',musicTimer=null,step=0;
function init(){if(ctx)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0.5;master.connect(ctx.destination);
  musicGain=ctx.createGain();musicGain.gain.value=musicOn?0.5:0;musicGain.connect(master);}catch(e){}}
function tone(f,d=0.15,type='sine',v=0.3,when=0,slide=0,dest){if(!ctx||!soundOn&&!dest)return;const t=ctx.currentTime+when;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+d+0.05);}
function noise(d=0.6,v=0.25,when=0,fq=800){if(!ctx||!soundOn)return;const t=ctx.currentTime+when;const b=ctx.createBuffer(1,ctx.sampleRate*d,ctx.sampleRate);const a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);
  const s=ctx.createBufferSource();s.buffer=b;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=fq;const g=ctx.createGain();g.gain.value=v;s.connect(f);f.connect(g);g.connect(master);s.start(t);}
const S={
  init,
  click(){tone(660,0.07,'triangle',0.18);},
  ok(){tone(784,0.12,'triangle',0.3);tone(1175,0.22,'triangle',0.28,0.09);},
  no(){tone(220,0.25,'sawtooth',0.12,0,-80);tone(180,0.3,'square',0.06,0.05,-60);},
  fuel(){tone(400,0.25,'sine',0.18,0,500);},
  turbo(){[523,659,784,1047].forEach((f,i)=>tone(f,0.14,'square',0.1,i*0.07));},
  beep(hi){tone(hi?1046:523,hi?0.5:0.18,'square',0.12);},
  launch(){noise(3.2,0.35,0,500);tone(90,3,'sawtooth',0.12,0,120);},
  sputter(){for(let i=0;i<7;i++){noise(0.14,0.32,i*0.3+Math.random()*0.08,500);tone(70+Math.random()*30,0.14,'sawtooth',0.08,i*0.3);}noise(0.6,0.3,2.4,300);},
  win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,0.2,'triangle',0.22,i*0.12));},
  tick(){tone(1400,0.04,'square',0.05);},
  setMusic(on){musicOn=on;lss('rf_music',on?'1':'0');if(musicGain)musicGain.gain.value=on?0.5:0;if(on)startMusic();},
  setSound(on){soundOn=on;lss('rf_sound',on?'1':'0');},
  get music(){return musicOn},get sound(){return soundOn},
  startMusic
};
/* Sakin uzay müziği: uzun akorlar + seyrek melodi; oyunda hafif ritim, son saniyelerde biraz hızlanır */
function makeMusic(ac,dest){
  const out=ac.createGain();out.gain.value=1;out.connect(dest);
  // yankı (uzay hissi)
  const dl=ac.createDelay(1);dl.delayTime.value=0.42;const fb=ac.createGain();fb.gain.value=0.32;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;
  const wet=ac.createGain();wet.gain.value=0.35;dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(out);
  const padF=ac.createBiquadFilter();padF.type='lowpass';padF.frequency.value=1100;padF.connect(out);
  const nb=ac.createBuffer(1,Math.round(ac.sampleRate*0.3),ac.sampleRate);const nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const hz=m=>440*Math.pow(2,(m-69)/12);
  // Cmaj9 – Am9 – Fmaj7 – G6sus (MIDI)
  const CH=[[48,55,59,62,64],[45,52,55,59,60],[41,48,52,57,60],[43,50,55,57,62]];
  // 4 ölçü, 16'lık adımlar: melodi (MIDI ya da 0)
  const MEL=[76,0,0,0, 0,0,79,0, 0,0,0,0, 74,0,0,0,  72,0,0,0, 0,0,0,0, 76,0,0,0, 0,0,0,0,
             72,0,0,0, 0,0,69,0, 0,0,0,0, 0,0,67,0,  69,0,0,0, 0,0,0,0, 74,0,0,0, 0,0,0,0];
  const M={mode:'menu',step:0,next:0};
  function voice(f,t,d,type,v,att,to){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.setTargetAtTime(0.0001,t+d,d*0.25+0.05);o.connect(g);g.connect(to);o.start(t);o.stop(t+d*2+0.5);}
  function pad(notes,t,d){notes.forEach(m=>{const f=hz(m);voice(f,t,d,'sine',0.05,1.2,padF);voice(f*1.003,t,d,'triangle',0.018,1.4,padF);});
    voice(hz(notes[0]-12),t,d*0.9,'sine',0.09,0.25,out);}
  function bell(m,t){const f=hz(m),g=ac.createGain();g.gain.value=1;g.connect(out);g.connect(dl);
    voice(f,t,0.9,'sine',0.07,0.012,g);voice(f*2,t,0.35,'sine',0.012,0.01,g);}
  function hat(t,v){const s=ac.createBufferSource();s.buffer=nb;const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=7000;const g=ac.createGain();
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.05);s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+0.08);}
  function kick(t,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(45,t+0.16);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.22);o.connect(g);g.connect(out);o.start(t);o.stop(t+0.25);}
  M.schedule=function(until){if(M.next<ac.currentTime)M.next=ac.currentTime+0.05;
    while(M.next<until){const bpm=M.mode==='hurry'?98:84,dt=60/bpm/4,t=M.next,s=M.step%64;
      if(s%16===0)pad(CH[(s/16)|0],t,dt*16);
      if(MEL[s])bell(MEL[s],t);
      if(M.mode!=='menu'){if(s%16===0||s%16===8)kick(t,0.11);if(s%2===0)hat(t,s%4===2?0.035:0.018);if(M.mode==='hurry'&&s%2===1)hat(t,0.012);}
      M.step++;M.next+=dt;}};
  return M;}
function startMusic(){init();if(!ctx||musicTimer)return;const M=makeMusic(ctx,musicGain);S._m=M;
  musicTimer=setInterval(()=>{if(!musicOn||document.hidden){M.next=0;return;}M.schedule(ctx.currentTime+0.35);},120);}
S.musicMode=function(m){if(S._m)S._m.mode=m;};
window.makeMusic=makeMusic;
window.SES=S;
})();
