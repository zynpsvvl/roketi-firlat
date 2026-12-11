/* =========================================================
   ROKETİ FIRLAT! – AYARLAR
   Kurulum rehberindeki adımlardan sonra sadece bu dosyayı düzenleyin.
   ========================================================= */
window.AYAR = {
  // Google E-Tablo bağlantısı (Apps Script "Web uygulaması" adresi).
  // Kurulumdan sonra tırnakların arasına yapıştırın. Boş kalırsa sonuçlar sadece cihazda tutulur.
  SHEET_URL: 'https://script.google.com/macros/s/AKfycbzlc8JAVsqJ3MxP8VdAVpI6glAODazfZUqUani7SNimCkGykLtGHFPraJ8DaGXLoTHzAQ/exec',

  // Öğretmen şifresi BURAYA YAZILMAZ: E-Tablodaki "Ayarlar" sayfasından (B1) kontrol edilir.
  // Sadece E-Tablo bağlı değilken kullanılan yedek şifre:
  OGRETMEN_SIFRE: '1234',

  // E-Tablo bağlanmadan önce kullanılacak sınıf listesi (isteğe bağlı).
  // Örnek: ['Ayşe', 'Mehmet', 'Zehra']
  SINIF_LISTESI: [],

  // Tek oyunculu oyun süresi (saniye)
  TEK_SURE: 60
};
