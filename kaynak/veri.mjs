// Sitedeki bütün rakamlar burada durur; sayfalarda elle rakam yazılmaz.

// Marka dosyasından gelen bilgiler
export const tipler = [
  { ad: 'Fidan', oda: '1+1', brut: 68, net: 52, adet: 72, fiyat: 4950000 },
  { ad: 'Çınar', oda: '2+1', brut: 104, net: 82, adet: 120, fiyat: 7400000 },
  { ad: 'Meşe', oda: '3+1', brut: 142, net: 115, adet: 96, fiyat: 10200000 },
  { ad: 'Sedir', oda: '4+1', brut: 186, net: 152, adet: 24, fiyat: 14800000 },
];
export const satis = { satista: 168, rezerve: 36, satildi: 108 };
export const bloklar = [
  { ad: 'A', yuzde: 62, durum: 'Planda' },
  { ad: 'B', yuzde: 60, durum: 'Planda' },
  { ad: 'C', yuzde: 50, durum: 'Riskli' },
  { ad: 'D', yuzde: 59, durum: 'Planda' },
  { ad: 'E', yuzde: 39, durum: 'Gecikmiş' },
  { ad: 'F', yuzde: 58, durum: 'Planda' },
];
export const toplamIlerleme = 55;

// Örnek değerler (22 Aralık 2026 tarihinde onaylandı)
export const onaylandi = true;
export const otopark = 360;
export const satisOfisi = ['Pazartesi–Cumartesi 09.00–18.00', 'Pazar 10.00–17.00'];
export const iletisim = { firma: 'Yeşilsırt', adres: 'Yeşilsırt Mahallesi, Kozalak Yolu No:\u00a01, Kuzeykent', eposta: 'bilgi@yesilsirt.example' };
export const yakinYerler = [
  { ad: 'Yamaçbaşı otobüs durağı', simge: 'durak', uzaklik: '250 m', sure: '3 dk yürüyüş', x: 352, y: 352 },
  { ad: 'Kozalak Yolu orman girişi', simge: 'agac', uzaklik: '300 m', sure: '4 dk yürüyüş', x: 300, y: 172 },
  { ad: 'Kozalaklı İlkokulu', simge: 'okul', uzaklik: '650 m', sure: '8 dk yürüyüş', x: 238, y: 392 },
  { ad: 'Sarnıçiçi Çarşısı', simge: 'carsi', uzaklik: '900 m', sure: '11 dk yürüyüş', x: 446, y: 420 },
  { ad: 'Sırtaltı metro istasyonu', simge: 'metro', uzaklik: '1,4 km', sure: '4 dk araçla', x: 330, y: 466 },
  { ad: 'Karaçal Anadolu Lisesi', simge: 'okul', uzaklik: '1,8 km', sure: '5 dk araçla', x: 128, y: 430 },
  { ad: 'Kuzeykent Yamaç Hastanesi', simge: 'hastane', uzaklik: '3,2 km', sure: '8 dk araçla', x: 566, y: 396 },
  { ad: 'Kuzey çevre yolu bağlantısı', simge: 'yol', uzaklik: '4,5 km', sure: '10 dk araçla', x: 560, y: 512 },
];

// Plan görseli araclar/kat_plani.py ile çizilir; numara: oda sırasıyla rozetlerin yeri (metre), son değer balkon
export const planRozetleri = {
  Fidan: [[3.3, 3.55], [6.7, 3.6], [4.6, 5.95], [6.5, 5.45], [1.5, -.8]],
  'Çınar': [[1.7, 3.9], [7.55, 3.8], [4.7, 5.05], [1.7, 6.6], [5, 7.1], [7.7, 6.9], [4.3, -.45]],
  'Meşe': [[1.6, 2], [7.7, 3.65], [11.3, 3.4], [1.8, 4.85], [2.7, 6.9], [4.9, 7.3], [8.6, 6.4], [11.25, 7.5], [5, -.6]],
  Sedir: [[1.4, 3.7], [5.2, 3.85], [12.4, 2.6], [14.9, 2.75], [2.6, 5.05], [2.75, 6.95], [5.75, 6.75], [8.85, 7.4], [11.5, 6.6], [14.85, 7.5], [8, -.75]],
};
// Kat planları metre cinsindendir; dış ölçülerin çarpımı net alanı verir.
// Oda: [ad, x, y, en, boy, kapı kenarı, kapının x konumu]
export const planlar = {
  Fidan: { en: 8, boy: 6.5, balkon: [0.4, 3.8], giris: 5.3, odalar: [
    ['Salon ve mutfak', 0, 0, 4.6, 4.2, 'alt', 1.6], ['Yatak odası', 4.6, 0, 3.4, 4.2, 'alt', 4.7],
    ['Antre', 0, 4.2, 5.6, 2.3], ['Banyo', 5.6, 4.2, 2.4, 2.3, 'sol', 4.8]] },
  'Çınar': { en: 10, boy: 8.2, balkon: [0.6, 4.4], giris: 5.05, odalar: [
    ['Salon', 0, 0, 5.6, 4.4, 'alt', 3.4], ['Yatak odası', 5.6, 0, 4.4, 4.4, 'alt', 6],
    ['Hol', 0, 4.4, 10, 1.3], ['Mutfak', 0, 5.7, 3.6, 2.5, 'ust', 2.2], ['Banyo', 3.6, 5.7, 2.4, 2.5, 'ust', 4.4], ['İkinci oda', 6, 5.7, 4, 2.5, 'ust', 6.4]] },
  'Meşe': { en: 12.5, boy: 9.2, balkon: [3.6, 4.6], giris: 4.85, odalar: [
    ['Mutfak', 0, 0, 3.2, 4.2, 'alt', 1.9], ['Salon', 3.2, 0, 5.4, 4.2, 'alt', 5.4], ['Yatak odası', 8.6, 0, 3.9, 4.2, 'alt', 9],
    ['Hol', 0, 4.2, 12.5, 1.3], ['İkinci oda', 0, 5.5, 3.8, 3.7, 'ust', 2.4], ['Banyo', 3.8, 5.5, 2.4, 3.7, 'ust', 4.6], ['Üçüncü oda', 6.2, 5.5, 3.8, 3.7, 'ust', 6.6], ['Çamaşır odası', 10, 5.5, 2.5, 3.7, 'ust', 10.4]] },
  Sedir: { en: 16, boy: 9.5, balkon: [4, 5.4], giris: 5.05, odalar: [
    ['Mutfak', 0, 0, 3.6, 4.4, 'alt', 2.2], ['Salon', 3.6, 0, 6.2, 4.4, 'alt', 6.2], ['Yatak odası', 9.8, 0, 3.8, 4.4, 'alt', 10.2], ['Ebeveyn banyosu', 13.6, 0, 2.4, 4.4, 'sol', 1.6],
    ['Hol', 0, 4.4, 16, 1.3], ['İkinci oda', 0, 5.7, 3.8, 3.8, 'ust', 2.4], ['Üçüncü oda', 3.8, 5.7, 3.8, 3.8, 'ust', 4.2], ['Banyo', 7.6, 5.7, 2.4, 3.8, 'ust', 8.4], ['Dördüncü oda', 10, 5.7, 3.6, 3.8, 'ust', 10.4], ['Çamaşır odası', 13.6, 5.7, 2.4, 3.8, 'ust', 14.2]] },
};

export const vaziyetYerleri = ['Site girişi', 'Kapalı otopark girişi', 'Park ve peyzaj', 'Yürüyüş yolu', 'Çocuk oyun alanları', 'Spor salonu'];

// Şantiye ayrıntıları (22 Aralık 2026 tarihinde onaylandı)
export const santiyeOnaylandi = true;
export const guncelleme = '22 Aralık 2026';
// Altı blok aynı anda başladı; planlanan bitişleri birbirine yakındır. Yalnızca C ve E kaydı.
export const santiye = {
  A: { plan: '2028-02', yapilan: 'Kaba inşaat, çatı ve bölme duvarlar tamamlandı. Pencere doğramaları takıldı, iç sıva sürüyor.', siradaki: 'Cephe kaplaması ve zemin şapı' },
  B: { plan: '2028-02', yapilan: 'Kaba inşaat, çatı ve bölme duvarlar tamamlandı. Doğramalar takıldı, iç sıvaya başlandı.', siradaki: 'Cephe kaplaması' },
  C: { plan: '2028-03', yeni: '2028-04', yapilan: 'Kaba inşaat ve çatı tamamlandı. Bölme duvarlar örülüyor, elektrik ve su tesisatı döşeniyor.', siradaki: 'Pencere doğramaları ve cam',
    neden: 'Bu bloğun pencere doğramaları tedarikçiden geç çıkıyor. Cam takılmadan iç sıvaya başlanamıyor.',
    onlem: 'Yeni sevkiyat Şubat 2027 için planlandı. Beklerken tesisat işlerini öne aldık.' },
  D: { plan: '2028-03', yapilan: 'Kaba inşaat, çatı ve bölme duvarlar tamamlandı. Doğramalar takılıyor, tesisat bitmek üzere.', siradaki: 'İç sıva' },
  E: { plan: '2028-03', yeni: '2028-06', yapilan: 'Temel, bodrum ve ilk üç kat tamamlandı. Üst katların kalıp ve demir işleri sürüyor.', siradaki: 'Üst kat betonları ve çatı',
    neden: 'Kazıda beklenenden zayıf zemin ve yeraltı suyu çıktı. Temeli kazıkla güçlendirdik, drenaj ekledik. Ardından yoğun yağış beton dökümünü durdurdu.',
    onlem: 'Zemin güçlendirmesi bitti. İkinci bir kalıp ekibi eklendi, dökümler hava durumuna göre planlanıyor.' },
  F: { plan: '2028-03', yapilan: 'Kaba inşaat, çatı ve bölme duvarlar tamamlandı. Tesisat döşendi, doğramalar takılıyor.', siradaki: 'İç sıva' },
};
