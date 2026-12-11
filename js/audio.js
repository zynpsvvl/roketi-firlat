/* Sesler – dosya gerektirmeyen sentez sesler ve hafif müzik */
(function(){
const lsg=k=>{try{return localStorage.getItem(k);}catch(e){return null;}},lss=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
let ctx=null,master=null,musicGain=null,musicOn=lsg('rf_music')!=='0',soundOn=lsg('rf_sound')!=='0',musicTimer=null,step=0;
function init(){if(ctx)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0.5;master.connect(ctx.destination);
  musicGain=ctx.createGain();musicGain.gain.value=musicOn?0.11:0;musicGain.connect(master);}catch(e){}}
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
  setMusic(on){musicOn=on;lss('rf_music',on?'1':'0');if(musicGain)musicGain.gain.value=on?0.11:0;if(on)startMusic();},
  setSound(on){soundOn=on;lss('rf_sound',on?'1':'0');},
  get music(){return musicOn},get sound(){return soundOn},
  startMusic
};
function startMusic(){init();if(!ctx||musicTimer)return;const notes=[0,4,7,11,12,11,7,4, 2,5,9,12,14,12,9,5, -3,0,4,7,9,7,4,0, -1,2,5,9,11,9,5,2];
  musicTimer=setInterval(()=>{if(!musicOn||document.hidden)return;const n=notes[step%notes.length];const f=261.6*Math.pow(2,n/12);tone(f,0.32,'triangle',0.5,0,0,musicGain);
    if(step%8===0)tone(f/2,1.4,'sine',0.6,0,0,musicGain);step++;},230);}
window.SES=S;
})();
