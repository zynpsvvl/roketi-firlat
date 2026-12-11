/* Veri: cihazda saklama, Google E-Tablo'ya gönderme, çevrimdışı kuyruk */
(function(){
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const url=()=>(window.AYAR&&AYAR.SHEET_URL||'').trim();
const D={
  LS,
  hasSheet(){return !!url();},
  okulCihazi(){return LS.get('rf_okul',false);},
  setOkul(v){LS.set('rf_okul',!!v);},
  yer(){return this.okulCihazi()?'Okul':'Ev';},
  /* sınıf listesi */
  names(){const c=LS.get('rf_names',null);if(c&&c.length)return c;return (AYAR.SINIF_LISTESI||[]).slice();},
  async refreshNames(){if(!url())return this.names();try{const r=await fetch(url()+'?islem=isimler',{cache:'no-store'});const j=await r.json();if(j&&Array.isArray(j.isimler)){const n=j.isimler.map(s=>String(s).trim()).filter(Boolean);LS.set('rf_names',n);return n;}}catch(e){}return this.names();},
  /* öğrenci istatistikleri (akıllı soru seçimi) */
  stats(name){return LS.get('rf_st_'+name,{});},
  saveStats(name,st){LS.set('rf_st_'+name,st);},
  recent(name){return LS.get('rf_rc_'+name,[]);},
  saveRecent(name,a){LS.set('rf_rc_'+name,a.slice(-24));},
  best(name){return LS.get('rf_best_'+name,0);},
  setBest(name,v){if(v>this.best(name))LS.set('rf_best_'+name,v);},
  /* geçmiş (veli modu, yerel rapor) */
  history(){return LS.get('rf_hist',[]);},
  addHistory(rec){const h=this.history();h.push(rec);LS.set('rf_hist',h.slice(-400));},
  /* gönderim */
  queue(){return LS.get('rf_q',[]);},
  async send(rec){if(!url())return 'yerel';rec.kimlik=rec.kimlik||(Date.now().toString(36)+Math.random().toString(36).slice(2,8));const q=this.queue();q.push(rec);LS.set('rf_q',q);return this.flush();},
  async flush(){if(!url())return 'yerel';let q=this.queue();if(!q.length)return 'tamam';if(!navigator.onLine)return 'bekliyor';
    try{const r=await fetch(url(),{method:'POST',body:JSON.stringify({kayitlar:q})});const j=await r.json().catch(()=>({ok:true}));
      if(j.ok!==false){const left=this.queue().slice(q.length);LS.set('rf_q',left);return 'tamam';}}catch(e){}
    return 'bekliyor';},
  async report(pin){if(!url())return null;const r=await fetch(url()+'?islem=rapor&sifre='+encodeURIComponent(pin),{cache:'no-store'});return r.json();}
};
window.addEventListener('online',()=>D.flush());
window.VERI=D;
})();
