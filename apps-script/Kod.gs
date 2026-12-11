/**
 * ROKETİ FIRLAT! – Google E-Tablo bağlantısı
 * 1) Bu kodu E-Tablonuzda Uzantılar > Apps Script içine yapıştırın.
 * 2) Üstteki menüden "kurulum" fonksiyonunu seçip ▶ Çalıştır'a basın (bir kez).
 * 3) Dağıt > Yeni dağıtım > Web uygulaması (Erişim: Herkes) ile yayınlayın.
 */
var SAYFALAR = {
  oyun:  { ad: 'Sonuçlar',
           basliklar: ['Tarih','Öğrenci','Yer','Mod','Süre (sn)','Doğru','Yanlış','Başarı %','Yakıt','Kupa','En uzun seri','Acele','Zorlandı','Zayıf konu','Konu başarıları','Yanlış sorular'],
           alanlar:   ['tarih','ogrenci','yer','mod','sure','dogru','yanlis','basari','yakit','kupa','seri','acele','zorlandi','zayif','konular','yanlislar'] },
  video: { ad: 'Videolar',
           basliklar: ['Tarih','Öğrenci','Bölüm','İzlenen (sn)','Tamamlandı'],
           alanlar:   ['tarih','ogrenci','bolum','sn','tamam'] },
  mini:  { ad: 'Mini Kontrol',
           basliklar: ['Tarih','Öğrenci','Konu','Doğru','Toplam'],
           alanlar:   ['tarih','ogrenci','konu','dogru','toplam'] }
};

/** Bir kez çalıştırın: gerekli sayfaları oluşturur. */
function kurulum() {
  var ss = SpreadsheetApp.getActive();
  Object.keys(SAYFALAR).forEach(function (k) { sayfa_(SAYFALAR[k]); });
  var ogr = ss.getSheetByName('Öğrenciler') || ss.insertSheet('Öğrenciler');
  if (!ogr.getRange('A1').getValue()) {
    ogr.getRange('A1').setValue('Öğrenci adı').setFontWeight('bold').setBackground('#1F2552').setFontColor('#ffffff');
    ogr.getRange('A2').setValue('(Öğrencilerin adlarını A2 hücresinden başlayarak alt alta yazın)');
    ogr.setFrozenRows(1); ogr.setColumnWidth(1, 260);
  }
  var ay = ss.getSheetByName('Ayarlar') || ss.insertSheet('Ayarlar');
  if (!ay.getRange('A1').getValue()) {
    ay.getRange('A1:B1').setValues([['Öğretmen şifresi', '1234']]);
    ay.getRange('A1').setFontWeight('bold');
    ay.getRange('A3').setValue('Şifreyi değiştirirseniz oyundaki config.js dosyasındaki OGRETMEN_SIFRE değerini de aynı yapın.');
  }
  var ilk = ss.getSheetByName('Sayfa1') || ss.getSheetByName('Sheet1');
  if (ilk && ilk.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(ilk);
}

function sayfa_(t) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(t.ad);
  if (!sh) {
    sh = ss.insertSheet(t.ad);
    sh.getRange(1, 1, 1, t.basliklar.length).setValues([t.basliklar])
      .setFontWeight('bold').setBackground('#1F2552').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Oyundan gelen sonuçları kaydeder. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var govde = JSON.parse(e.postData.contents);
    var liste = govde.kayitlar || [govde];
    var cache = CacheService.getScriptCache();
    var n = 0;
    liste.forEach(function (r) {
      var t = SAYFALAR[r.tip];
      if (!t) return;
      if (r.kimlik) { if (cache.get(r.kimlik)) return; cache.put(r.kimlik, '1', 21600); }
      var satir = t.alanlar.map(function (a) {
        if (a === 'tarih') return r.tarih ? new Date(r.tarih) : new Date();
        var v = r[a];
        return v === undefined || v === null ? '' : v;
      });
      sayfa_(t).appendRow(satir);
      n++;
    });
    return json_({ ok: true, kaydedilen: n });
  } catch (err) {
    return json_({ ok: false, hata: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Sınıf listesi ve öğretmen raporu. */
function doGet(e) {
  var islem = (e && e.parameter && e.parameter.islem) || '';
  var ss = SpreadsheetApp.getActive();
  if (islem === 'isimler') {
    var sh = ss.getSheetByName('Öğrenciler');
    var isimler = [];
    if (sh && sh.getLastRow() > 1) {
      isimler = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues()
        .map(function (r) { return String(r[0]).trim(); })
        .filter(function (s) { return s && s.charAt(0) !== '('; });
    }
    return json_({ ok: true, isimler: isimler });
  }
  if (islem === 'rapor') {
    var sifre = String(ss.getSheetByName('Ayarlar').getRange('B1').getValue()).trim();
    if (String(e.parameter.sifre || '') !== sifre) return json_({ ok: false, hata: 'Öğretmen şifresi E-Tablodaki şifreyle uyuşmuyor.' });
    return json_({ ok: true, oyunlar: oku_(SAYFALAR.oyun), videolar: oku_(SAYFALAR.video), mini: oku_(SAYFALAR.mini) });
  }
  return json_({ ok: true, mesaj: 'Roketi Fırlat! bağlantısı çalışıyor 🚀' });
}

function oku_(t) {
  var sh = SpreadsheetApp.getActive().getSheetByName(t.ad);
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, t.alanlar.length).getValues();
  return v.map(function (r) {
    var o = {};
    t.alanlar.forEach(function (a, i) { o[a] = r[i] instanceof Date ? r[i].toISOString() : r[i]; });
    return o;
  });
}
