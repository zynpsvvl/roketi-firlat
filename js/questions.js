/* =========================================================
   ROKETİ FIRLAT! – Soru Bankası
   Ünite: F.4.3.1 Kuvvetin Cisimler Üzerindeki Etkileri
   k (konu):  hareket   = kuvvet, itme/çekme, hareket ettirme/durdurma  (Video 1)
              hizlanma  = hızlandırıcı etki                              (Video 2)
              yavaslama = yavaşlatıcı etki                               (Video 3)
              yon       = yön değiştirici etki                           (Video 4)
              sekil     = şekil değiştirici etki, esnek maddeler         (Video 5)
   t (tip):   mc = çoktan seçmeli (ilk şık doğru, oyunda karışır)
              kutup = iki mıknatıs: f = birbirine bakan kutuplar, cevap çeker/iter
              ic = itme mi, çekme mi?
              ok = kuvvet okunu sürükle (a: left/right/up/down)
              sirala = kutulara ayır (items: [ikon, metin, doğru kutu])
   e (resim): emoji ya da "#ikon" (aşağıdaki çizimlerden)
   ========================================================= */
window.KONULAR = {
  hareket:   { ad: 'Kuvvet ve Hareket',  video: 1, renk: '#3B82C4', grup: 'kuvvet' },
  hizlanma:  { ad: 'Hızlandırma',        video: 2, renk: '#3FA35B', grup: 'kuvvet' },
  yavaslama: { ad: 'Yavaşlatma',         video: 3, renk: '#D9434E', grup: 'kuvvet' },
  yon:       { ad: 'Yön Değiştirme',     video: 4, renk: '#8E6CCF', grup: 'kuvvet' },
  sekil:     { ad: 'Şekil Değiştirme',   video: 5, renk: '#F08A3C', grup: 'kuvvet' },
  // Mıknatıs videosu hazır olunca video: 7 yapılacak
  miknatis:  { ad: 'Mıknatıs',           video: null, renk: '#E2474F', grup: 'miknatis' }
};
// Oyun başındaki konu seçimi
window.KONU_GRUPLARI = [
  { id: 'kuvvet',   ad: 'Kuvvet ve Hareket' },
  { id: 'miknatis', ad: 'Mıknatıs' },
  { id: 'hepsi',    ad: 'Hepsi karışık' }
];

window.SORULAR = [
  // ---------------- KUVVET VE HAREKET ----------------
  {id:'h01',k:'hareket',t:'mc',e:'#futbol',s:'Ece, yerde duran topa ayağıyla vurdu.',q:'Kuvvet topa ne yaptı?',o:['Topu hareket ettirdi.','Topun rengini değiştirdi.','Topu küçülttü.']},
  {id:'h02',k:'hareket',t:'mc',e:'#eldiven',s:'Kaleci, kaleye gelen topu elleriyle yakaladı.',q:'Kuvvet topa ne yaptı?',o:['Topu durdurdu.','Topu hızlandırdı.','Topu büyüttü.']},
  {id:'h03',k:'hareket',t:'mc',q:'Hangi ifade doğrudur?',o:['Kuvvet, duran bir cismi hareket ettirebilir.','Kuvvet yalnızca hareket eden cisimlere uygulanır.','Kuvvet uygulanan her cisim kırılır.']},
  {id:'h04',k:'hareket',t:'mc',e:'#kuvvet',q:'Cisimlere uygulanan itme ya da çekmeye ne ad verilir?',o:['Kuvvet','Ses','Işık']},
  {id:'h05',k:'hareket',t:'ic',e:'#market',s:'Market arabasını önümüzde sürmek',a:'itme'},
  {id:'h06',k:'hareket',t:'ic',e:'#cekmece',s:'Çekmeceyi açmak',a:'çekme'},
  {id:'h07',k:'hareket',t:'ic',e:'#kapi',s:'Kapıyı iterek kapatmak',a:'itme'},
  {id:'h08',k:'hareket',t:'ic',e:'#ucurtma',s:'Uçurtmayı ipinden kendimize doğru çekmek',a:'çekme'},
  {id:'h09',k:'hareket',t:'ic',e:'#ipliaraba',s:'İpli oyuncak arabayı kendimize doğru getirmek',a:'çekme'},
  {id:'h10',k:'hareket',t:'ic',e:'#bowling',s:'Bowling topunu ileri doğru yuvarlamak',a:'itme'},
  {id:'h11',k:'hareket',t:'mc',q:'Hangi ifade doğrudur?',o:['Kuvvet, itme ya da çekme şeklinde uygulanır.','Kuvvet yalnızca çekme şeklinde uygulanır.','İtme ve çekme kuvvet değildir.']},
  {id:'h12',k:'hareket',t:'ok',obj:'kutu',move:'none',q:'Duran kutuyu sağa doğru hareket ettirmek istiyoruz. Kuvveti hangi yöne uygulamalıyız?',a:'right'},
  {id:'h13',k:'hareket',t:'sirala',q:'Bu hareketleri doğru kutuya taşı.',bins:['İtme','Çekme'],items:[['#market','Market arabasını sürmek',0],['#cekmece','Çekmeceyi açmak',1],['#kapi','Kapıyı iterek açmak',0],['#ucurtma','Uçurtma ipini çekmek',1]]},
  {id:'h14',k:'hareket',t:'mc',e:'#voleybol',s:'Duran voleybol topunu elimizle ittik.',q:'Topa ne oldu?',o:['Hareket etmeye başladı.','Rengi değişti.','Hiçbir şey olmadı.']},
  {id:'h15',k:'hareket',t:'mc',q:'Kuvvet hangisini YAPAMAZ?',o:['Cismin rengini değiştirmek','Duran cismi hareket ettirmek','Hareket eden cismi durdurmak']},

  // ---------------- HIZLANDIRMA ----------------
  {id:'z01',k:'hizlanma',t:'mc',e:'#bisiklet',s:'Giden bisikletin pedallarını daha hızlı çevirdik.',q:'Kuvvetin hangi etkisi görülür?',o:['Hızlandırma','Yavaşlatma','Şekil değiştirme']},
  {id:'z02',k:'hizlanma',t:'mc',e:'#salincak',s:'Salıncak ileri giderken onu arkadan ittik.',q:'Salıncağa ne oldu?',o:['Hızlandı.','Yavaşladı.','Şekli değişti.']},
  {id:'z03',k:'hizlanma',t:'mc',q:'Hangi ifade doğrudur?',o:['Giden bir cisme hareketiyle aynı yönde kuvvet uygulanırsa cisim hızlanabilir.','Giden bir cisme uygulanan her kuvvet onu hızlandırır.','Bir cismi hızlandırmak için ters yönde kuvvet uygulanır.']},
  {id:'z04',k:'hizlanma',t:'mc',e:'#trafik',s:'Yeşil ışık yanınca sürücü gaza bastı.',q:'Araba ne yaptı?',o:['Hızlandı.','Durdu.','Şekli değişti.']},
  {id:'z05',k:'hizlanma',t:'mc',e:'#ucak',s:'Uçak, havalanmak için pistte gittikçe hızlanıyor.',q:'Motorların uyguladığı kuvvet uçağı ne yapar?',o:['Hızlandırır.','Yavaşlatır.','Durdurur.']},
  {id:'z06',k:'hizlanma',t:'mc',e:'#kaykay',s:'Giden kaykayı arkadan ittik.',q:'Kuvvetin hangi etkisi görülür?',o:['Hızlandırma','Yavaşlatma','Şekil değiştirme']},
  {id:'z07',k:'hizlanma',t:'ok',obj:'araba',move:'right',q:'Araba sağa gidiyor. Hızlanması için kuvveti hangi yöne uygulamalıyız?',a:'right'},
  {id:'z08',k:'hizlanma',t:'ok',obj:'top',move:'left',q:'Top sola yuvarlanıyor. Daha hızlı gitmesi için kuvveti hangi yöne uygulamalıyız?',a:'left'},
  {id:'z09',k:'hizlanma',t:'mc',e:'#yelkenli',s:'İlerleyen yelkenliyi rüzgâr arkadan itti.',q:'Yelkenli ne yaptı?',o:['Hızlandı.','Durdu.','Şekli değişti.']},
  {id:'z10',k:'hizlanma',t:'sirala',q:'Bu olayları doğru kutuya taşı.',bins:['Hızlandırma','Yavaşlatma'],items:[['#bisiklet','Pedalı hızlı çevirmek',0],['#dur','Frene basmak',1],['#tren','İstasyona yaklaşan tren',1],['#ucak','Kalkışta hızlanan uçak',0]]},

  // ---------------- YAVAŞLATMA ----------------
  {id:'y01',k:'yavaslama',t:'mc',e:'#bisiklet',s:'Bisikletle giderken frene bastık.',q:'Kuvvetin hangi etkisi görülür?',o:['Yavaşlatma','Hızlandırma','Şekil değiştirme']},
  {id:'y02',k:'yavaslama',t:'mc',e:'#tren',s:'Tren istasyona yaklaşırken fren yaptı.',q:'Trene ne oldu?',o:['Yavaşladı ve durdu.','Hızlandı.','Şekli değişti.']},
  {id:'y03',k:'yavaslama',t:'mc',q:'Hangi ifade doğrudur?',o:['Giden bir cisme ters yönde kuvvet uygulanırsa cisim yavaşlayabilir.','Fren yapmak arabayı hızlandırır.','Bir cismi yavaşlatmak için hareketiyle aynı yönde kuvvet uygulanır.']},
  {id:'y04',k:'yavaslama',t:'ok',obj:'araba',move:'right',q:'Araba sağa gidiyor. Yavaşlaması için kuvveti hangi yöne uygulamalıyız?',a:'left'},
  {id:'y05',k:'yavaslama',t:'ok',obj:'top',move:'left',q:'Top sola yuvarlanıyor. Durdurmak için kuvveti hangi yöne uygulamalıyız?',a:'right'},
  {id:'y06',k:'yavaslama',t:'mc',e:'#otobus',s:'Otobüs durağa yaklaşınca şoför frene bastı.',q:'Otobüs ne yaptı?',o:['Yavaşladı.','Hızlandı.','Şekli değişti.']},
  {id:'y07',k:'yavaslama',t:'mc',e:'#kizak',s:'Kızakla kayarken ayaklarımızı yere bastırdık.',q:'Kızak ne yaptı?',o:['Yavaşladı.','Hızlandı.','Rengi değişti.']},
  {id:'y08',k:'yavaslama',t:'mc',e:'#basket',s:'Bize doğru gelen topu elimizle karşıladık, top yavaşladı.',q:'Topa hangi yönde kuvvet uyguladık?',o:['Hareketine ters yönde','Hareketiyle aynı yönde','Hiç kuvvet uygulamadık']},
  {id:'y09',k:'yavaslama',t:'mc',e:'#futbol',s:'Yuvarlanan topun önüne geçip ayağımızla hafifçe ittik. Top yavaşladı.',q:'Kuvvetin hangi etkisi görülür?',o:['Yavaşlatma','Hızlandırma','Şekil değiştirme']},
  {id:'y10',k:'yavaslama',t:'mc',q:'Hangi ifade doğrudur?',o:['Giden bir cisme ters yönde kuvvet uygulanırsa cisim durabilir.','Ters yönde kuvvet uygulanan cisim hızlanır.','Ters yönde kuvvet uygulanan cismin rengi değişir.']},

  // ---------------- YÖN DEĞİŞTİRME ----------------
  {id:'n01',k:'yon',t:'mc',e:'#pinpon',s:'Masa tenisinde gelen topa raketle vurduk.',q:'Kuvvetin hangi etkisi görülür?',o:['Yön değiştirme','Şekil değiştirme','Hızlandırma']},
  {id:'n02',k:'yon',t:'mc',e:'#futbol',s:'Futbolcu, kendisine gelen topu arkadaşına doğru vurdu.',q:'Topa ne oldu?',o:['Yönü değişti.','Rengi değişti.','Şekli kalıcı olarak değişti.']},
  {id:'n03',k:'yon',t:'mc',e:'#duvar',s:'Duvara çarpan top geri sekti.',q:'Kuvvetin hangi etkisi görülür?',o:['Yön değiştirme','Hızlandırma','Şekil değiştirme']},
  {id:'n04',k:'yon',t:'mc',e:'#araba',s:'Sürücü direksiyonu sağa çevirdi.',q:'Arabaya ne oldu?',o:['Yönü değişti.','Şekli değişti.','Rengi değişti.']},
  {id:'n05',k:'yon',t:'ok',obj:'top',move:'right',q:'Top sağa gidiyor. Yukarı doğru yön değiştirmesi için kuvveti hangi yöne uygulamalıyız?',a:'up'},
  {id:'n06',k:'yon',t:'ok',obj:'top',move:'left',q:'Top sola gidiyor. Aşağı doğru yön değiştirmesi için kuvveti hangi yöne uygulamalıyız?',a:'down'},
  {id:'n07',k:'yon',t:'mc',q:'Hangi ifade doğrudur?',o:['Giden bir cisme farklı yönden kuvvet uygulanırsa yönü değişebilir.','Kuvvet, giden cisimlerin yönünü değiştiremez.','Bir cismin yönünü değiştirmek için onu boyamak gerekir.']},
  {id:'n08',k:'yon',t:'mc',e:'#bilardo',s:'Bilardo topu masanın kenarına çarpıp başka yöne gitti.',q:'Kuvvetin hangi etkisi görülür?',o:['Yön değiştirme','Yavaşlatma','Şekil değiştirme']},
  {id:'n09',k:'yon',t:'mc',e:'#voleybol',s:'Voleybolcu, gelen topa vurup karşı tarafa gönderdi.',q:'Kuvvet topa ne yaptı?',o:['Topun yönünü değiştirdi.','Topu eritti.','Topun rengini değiştirdi.']},
  {id:'n10',k:'yon',t:'mc',e:'#badminton',s:'Badmintoncu, gelen topa raketle vurdu.',q:'Topa ne oldu?',o:['Yönü değişti.','Kalıcı olarak ezildi.','Büyüdü.']},
  {id:'n11',k:'yon',t:'sirala',q:'Bu olayları doğru kutuya taşı.',bins:['Yön değiştirme','Şekil değiştirme'],items:[['#pinpon','Raketle topa vurmak',0],['#hamur','Hamuru yoğurmak',1],['#araba','Direksiyonu çevirmek',0],['#kagit','Kâğıdı buruşturmak',1]]},
  {id:'n12',k:'yon',t:'mc',q:'Hangisinde cismin YÖNÜ değişir?',o:['Duvara çarpıp geri dönen top','Frene basılan bisiklet','Yoğrulan hamur']},

  // ---------------- ŞEKİL DEĞİŞTİRME ----------------
  {id:'s01',k:'sekil',t:'mc',e:'#hamur',s:'Mert, oyun hamurunu parmaklarıyla ezdi.',q:'Kuvvet hamura ne yaptı?',o:['Şeklini değiştirdi.','Rengini değiştirdi.','Hızlandırdı.']},
  {id:'s02',k:'sekil',t:'mc',e:'#kagit',s:'Kâğıdı avucumuzda buruşturduk.',q:'Kuvvet kâğıda ne yaptı?',o:['Şeklini değiştirdi.','Yönünü değiştirdi.','Hızlandırdı.']},
  {id:'s03',k:'sekil',t:'mc',e:'#sunger',s:'Islak süngeri elimizle sıktık.',q:'Süngere ne oldu?',o:['Şekli değişti.','Hızlandı.','Rengi değişti.']},
  {id:'s04',k:'sekil',t:'mc',e:'#lastik',s:'Paket lastiğini iki ucundan gerdik.',q:'Lastiğe ne oldu?',o:['Uzadı, şekli değişti.','Rengi değişti.','Hiçbir şey olmadı.']},
  {id:'s05',k:'sekil',t:'mc',e:'#lastik',s:'Gerdiğimiz paket lastiğini bıraktık.',q:'Lastik ne oldu?',o:['Eski hâline döndü.','Uzun kaldı.','Rengi değişti.']},
  {id:'s06',k:'sekil',t:'mc',q:'Hangi ifade doğrudur?',o:['Esnek maddeler, kuvvet kalkınca eski hâline döner.','Oyun hamuru esnek bir maddedir.','Kuvvet uygulanan her cismin şekli değişir.']},
  {id:'s07',k:'sekil',t:'mc',e:'#ekmek',s:'Fırıncı ekmek hamurunu yoğurdu.',q:'Bu, kuvvetin hangi etkisine örnektir?',o:['Şekil değiştirme','Yön değiştirme','Hızlandırma']},
  {id:'s08',k:'sekil',t:'mc',e:'#vazo',s:'Çömlekçi, kili elleriyle şekillendirip vazo yaptı.',q:'Kuvvetin hangi etkisi görülür?',o:['Şekil değiştirme','Yavaşlatma','Yön değiştirme']},
  {id:'s09',k:'sekil',t:'mc',e:'#tel',s:'İnce bakır teli büküp bıraktık.',q:'Tele ne olur?',o:['Bükük kalır.','Hemen eski hâline döner.','Rengi değişir.']},
  {id:'s10',k:'sekil',t:'mc',e:'#yay',s:'Yayı sıkıştırıp bıraktık.',q:'Yaya ne oldu?',o:['Eski hâline döndü.','Sıkışık kaldı.','Rengi değişti.']},
  {id:'s11',k:'sekil',t:'sirala',q:'Kuvvet kalkınca eski hâline döner mi?',bins:['Eski hâline döner','Eski hâline dönmez'],items:[['#sunger','Sünger',0],['#hamur','Oyun hamuru',1],['#lastik','Paket lastiği',0],['#kagit','Buruşan kâğıt',1]]},
  {id:'s12',k:'sekil',t:'sirala',q:'Esnek olanları ve olmayanları ayır.',bins:['Esnek','Esnek değil'],items:[['#yay','Yay',0],['#tel','Bükülen tel',1],['#balon','Balon',0],['#folyo','Buruşan folyo',1]]},
  {id:'s13',k:'sekil',t:'mc',q:'Hangisi esnek bir maddedir?',o:['Yay','Oyun hamuru','Buruşmuş kâğıt']},

  // ---------------- MIKNATIS ----------------
  {id:'m01',k:'miknatis',t:'mc',e:'#miknatis',q:'Demir, nikel ve kobalt gibi maddeleri temas etmeden çeken cisme ne denir?',o:['Mıknatıs','Pusula','Termometre']},
  {id:'m02',k:'miknatis',t:'mc',e:'#miknatis',q:'Mıknatısın çekim gücü en çok nerededir?',o:['Uçlarında (kutuplarında)','Ortasında','Her yerinde aynı']},
  {id:'m03',k:'miknatis',t:'mc',e:'#miknatis',q:'Mıknatısın kuzey kutbu hangi harfle gösterilir?',o:['N','S','K']},
  {id:'m04',k:'miknatis',t:'mc',e:'#miknatis',q:'Mıknatısın güney kutbu hangi harfle gösterilir?',o:['S','N','G']},
  {id:'m05',k:'miknatis',t:'mc',e:'#atac',s:'Mıknatısı ataşlara yavaş yavaş yaklaştırıyoruz.',q:'Mıknatıs ataşlara yaklaştıkça çekim nasıl değişir?',o:['Artar.','Azalır.','Değişmez.']},
  {id:'m06',k:'miknatis',t:'mc',e:'#kagityaprak',s:'Mıknatıs ile ataşın arasına bir kâğıt koyduk.',q:'Ne olur?',o:['Mıknatıs ataşı yine çeker.','Mıknatıs ataşı hiç çekmez.','Mıknatıs ataşı iter.']},
  {id:'m07',k:'miknatis',t:'mc',e:'#bardak',s:'Su dolu bardağın dibindeki ataşı, bardağın dışından mıknatısla hareket ettirdik.',q:'Bu durum neyi gösterir?',o:['Mıknatısın etkisi cam ve sudan geçer.','Ataş plastikten yapılmıştır.','Su bir mıknatıstır.']},
  {id:'m08',k:'miknatis',t:'mc',e:'#miknatis',s:'Çubuk mıknatısı ortadan ikiye böldük.',q:'Parçalar için hangisi doğrudur?',o:['Her parçanın N ve S kutbu olur.','Her parçanın tek kutbu olur.','Parçaların mıknatıslığı kaybolur.']},
  {id:'m09',k:'miknatis',t:'mc',e:'#pusula',q:'Pusulanın iğnesi neden hep kuzeyi gösterir?',o:['İğnesi mıknatıs olduğu için','Rüzgâr ittiği için','İğnesi plastik olduğu için']},
  {id:'m10',k:'miknatis',t:'mc',e:'#kaya',q:'Doğal mıknatıslar nereden elde edilir?',o:['Kayaçlardan','Bitkilerden','Denizden']},
  {id:'m11',k:'miknatis',t:'mc',e:'#atnali',q:'Hangisi bir mıknatıs çeşidi değildir?',o:['Yıldız mıknatıs','At nalı mıknatıs','Çubuk mıknatıs']},
  {id:'m12',k:'miknatis',t:'mc',q:'Hangisi mıknatısla ilgili YANLIŞ bir bilgidir?',o:['Mıknatıs bütün metalleri çeker.','Mıknatısın iki kutbu vardır.','Mıknatıs dokunmadan çekebilir.']},
  {id:'m13',k:'miknatis',t:'mc',q:'Hangisinde mıknatıs kullanılmaz?',o:['Plastik tabak','Buzdolabı kapağı','Hoparlör']},
  {id:'m14',k:'miknatis',t:'kutup',f:['S','N']},
  {id:'m15',k:'miknatis',t:'kutup',f:['N','N']},
  {id:'m16',k:'miknatis',t:'kutup',f:['S','S']},
  {id:'m17',k:'miknatis',t:'kutup',f:['N','S']},
  {id:'m18',k:'miknatis',t:'mc',big:['N','?'],s:'İki mıknatıs birbirini itiyor. Soldaki mıknatısın ucu N.',q:'Sağdaki mıknatısın bu uca bakan ucu hangisidir?',o:['N','S']},
  {id:'m19',k:'miknatis',t:'sirala',q:'Mıknatıs bunları çeker mi?',bins:['Mıknatıs çeker','Mıknatıs çekmez'],items:[['#civi','Demir çivi',0],['#atac','Ataş',0],['#cetvel','Plastik cetvel',1],['#kasik','Tahta kaşık',1]]},
  {id:'m20',k:'miknatis',t:'sirala',q:'Mıknatıs bunları çeker mi?',bins:['Mıknatıs çeker','Mıknatıs çekmez'],items:[['#igne','Toplu iğne',0],['#vida','Demir vida',0],['#bardak','Cam bardak',1],['#kagityaprak','Kâğıt',1]]},
  {id:'m21',k:'miknatis',t:'sirala',q:'Mıknatıs bunları çeker mi?',bins:['Mıknatıs çeker','Mıknatıs çekmez'],items:[['#cengelli','Çengelli iğne',0],['#nikel','Nikel',0],['#tel','Bakır tel',1],['#folyo','Alüminyum folyo',1]]},
  {id:'m22',k:'miknatis',t:'sirala',q:'Birbirine bakan kutupları doğru kutuya taşı.',bins:['Aynı kutuplar','Zıt kutuplar'],items:[['#miknatis','N – N',0],['#miknatis','S – S',0],['#miknatis','N – S',1],['#miknatis','S – N',1]]}
];

/* Küçük çizimler (emoji olmayan nesneler için) */
window.IKONLAR = {
  miknatis:'<svg viewBox="0 0 100 100"><rect x="8" y="34" width="42.0" height="32" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><rect x="50.0" y="34" width="42.0" height="32" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><text x="29.0" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><text x="71.0" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text></svg>',
  atnali:'<svg viewBox="0 0 100 100"><path d="M22 70V42a28 28 0 0 1 56 0v28" fill="none" stroke="#3A2A2A" stroke-width="24" stroke-linecap="butt"/><path d="M22 70V42a28 28 0 0 1 56 0v28" fill="none" stroke="#B9B3D6" stroke-width="16"/><rect x="10" y="62" width="24" height="20" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><rect x="66" y="62" width="24" height="20" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><text x="22" y="78" font-size="14" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><text x="78" y="78" font-size="14" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text></svg>',
  kutupsoru:'<svg viewBox="0 0 100 100"><rect x="2" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><rect x="25.0" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><text x="13.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text><text x="36.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><rect x="52" y="36" width="23" height="28" rx="5" fill="#FFE680" stroke="#3A2A2A" stroke-width="4"/><text x="63.5" y="57" font-size="20" font-weight="700" fill="#3A2A2A" text-anchor="middle" font-family="Poppins,Arial">?</text><rect x="75" y="36" width="23" height="28" rx="5" fill="#C7CCD3" stroke="#3A2A2A" stroke-width="4"/><path d="M40 24l-10-6m30 6l10-6" stroke="#E2474F" stroke-width="4" stroke-linecap="round"/></svg>',
  civi:'<svg viewBox="0 0 100 100"><rect x="20" y="22" width="40" height="10" rx="3" fill="#9AA3B5" stroke="#3A2A2A" stroke-width="4"/><path d="M36 32h8v40l-4 12-4-12z" fill="#B9C0CE" stroke="#3A2A2A" stroke-width="4" stroke-linejoin="round"/></svg>',
  kasik:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="30" rx="16" ry="20" fill="#D9A066" stroke="#3A2A2A" stroke-width="4"/><rect x="45" y="48" width="10" height="42" rx="5" fill="#D9A066" stroke="#3A2A2A" stroke-width="4"/><path d="M44 24q6-8 12 0" stroke="#B57F45" stroke-width="3" fill="none"/></svg>',
  igne:'<svg viewBox="0 0 100 100"><line x1="28" y1="78" x2="70" y2="30" stroke="#3A2A2A" stroke-width="7" stroke-linecap="round"/><line x1="28" y1="78" x2="70" y2="30" stroke="#C7CCD3" stroke-width="3" stroke-linecap="round"/><circle cx="72" cy="27" r="10" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/></svg>',
  nikel:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="32" fill="#C9CED8" stroke="#3A2A2A" stroke-width="4"/><circle cx="50" cy="50" r="24" fill="none" stroke="#9AA3B5" stroke-width="3"/><text x="50" y="58" font-size="22" font-weight="700" fill="#3A2A2A" text-anchor="middle" font-family="Poppins,Arial">Ni</text></svg>',
  nn:'<svg viewBox="0 0 100 100"><rect x="2" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><rect x="25.0" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><text x="13.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text><text x="36.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><rect x="52" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><rect x="75.0" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><text x="63.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><text x="86.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text></svg>',
  ss:'<svg viewBox="0 0 100 100"><rect x="2" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><rect x="25.0" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><text x="13.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><text x="36.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text><rect x="52" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><rect x="75.0" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><text x="63.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text><text x="86.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text></svg>',
  ns:'<svg viewBox="0 0 100 100"><rect x="2" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><rect x="25.0" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><text x="13.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text><text x="36.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><rect x="52" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><rect x="75.0" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><text x="63.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text><text x="86.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text></svg>',
  sn:'<svg viewBox="0 0 100 100"><rect x="2" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><rect x="25.0" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><text x="13.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><text x="36.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text><rect x="52" y="36" width="23.0" height="28" rx="5" fill="#E2474F" stroke="#3A2A2A" stroke-width="4"/><rect x="75.0" y="36" width="23.0" height="28" rx="5" fill="#3B82C4" stroke="#3A2A2A" stroke-width="4"/><text x="63.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">N</text><text x="86.5" y="57.0" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" font-family="Poppins,Arial">S</text></svg>',
  hamur:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="40" ry="24" fill="#EE8FB2" stroke="#3A2A2A" stroke-width="5"/><path d="M28 58q6 8 12 0M46 60q6 8 12 0M64 58q6 8 12 0" stroke="#C9668C" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
  kagit:'<svg viewBox="0 0 100 100"><polygon points="50,12 62,26 82,22 78,42 90,56 74,66 72,86 54,78 38,90 32,72 12,66 24,52 14,34 34,30" fill="#fff" stroke="#3A2A2A" stroke-width="5" stroke-linejoin="round"/><path d="M34 40l18 12 14-16M40 66l22-6" stroke="#B9B9B9" stroke-width="4" fill="none"/></svg>',
  lastik:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="38" ry="22" fill="none" stroke="#3A2A2A" stroke-width="14"/><ellipse cx="50" cy="50" rx="38" ry="22" fill="none" stroke="#E7B24A" stroke-width="7"/></svg>',
  yay:'<svg viewBox="0 0 100 100"><polyline points="8,50 18,30 28,70 38,30 48,70 58,30 68,70 78,30 88,70 94,50" fill="none" stroke="#3A2A2A" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><polyline points="8,50 18,30 28,70 38,30 48,70 58,30 68,70 78,30 88,70 94,50" fill="none" stroke="#C7CCD3" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  tel:'<svg viewBox="0 0 100 100"><path d="M10 70 Q30 20 50 50 T90 30" fill="none" stroke="#3A2A2A" stroke-width="12" stroke-linecap="round"/><path d="M10 70 Q30 20 50 50 T90 30" fill="none" stroke="#D98B4A" stroke-width="6" stroke-linecap="round"/></svg>',
  folyo:'<svg viewBox="0 0 100 100"><polygon points="50,14 64,28 84,26 78,46 88,62 70,68 66,88 48,78 30,88 30,68 12,60 24,46 16,28 36,28" fill="#D8DCE2" stroke="#3A2A2A" stroke-width="5" stroke-linejoin="round"/><path d="M36 42l16 10 12-14M40 64l20-4" stroke="#fff" stroke-width="5" fill="none"/></svg>',
  salincak:'<svg viewBox="0 0 100 100"><path d="M14 92L28 10L42 92M58 92L72 10L86 92M28 10H72" stroke="#A86B3C" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 10l10 56M60 10l-4 56" stroke="#3A2A2A" stroke-width="3"/><rect x="36" y="64" width="28" height="7" rx="3" fill="#D9434E" stroke="#3A2A2A" stroke-width="3" transform="rotate(-8 50 67)"/></svg>',
  ipliaraba:'<svg viewBox="0 0 100 100"><rect x="30" y="44" width="56" height="22" rx="8" fill="#D9434E" stroke="#3A2A2A" stroke-width="4"/><rect x="42" y="30" width="30" height="16" rx="6" fill="#D9434E" stroke="#3A2A2A" stroke-width="4"/><circle cx="42" cy="68" r="8" fill="#3A2A2A"/><circle cx="74" cy="68" r="8" fill="#3A2A2A"/><path d="M30 56 Q18 56 8 46" stroke="#3A2A2A" stroke-width="3" fill="none"/></svg>'
};
