---
name: "yesilsirt-tasarim"
description: "Yeşilsırt Konutları (hayali proje) web sitesi, sayfa ya da panel tasarlanıp kodlanırken kullanılır; sayfa düzeni, bölüm sırası, renk rolleri, yazı ölçeği, boşluklar ve bileşen kuralları (DESIGN.md) buradadır."
---

# Yeşilsırt Konutları tasarım sistemi

Proje bilgileri, renkler ve üslup `yesilsirt-marka` skill'indedir; önce onu oku. Bu skill o kuralların sitede nasıl uygulanacağını anlatır. Projeye başlarken bu içerikle kök klasöre `DESIGN.md` yaz ve değerleri CSS değişkenlerine aktar; sayfalarda ham renk ya da ölçü yazılmaz, hep değişken adı kullanılır.

## Yön
"Kurumsal güven, çağdaş mimarlık rahatlığı." Bilgi dolu ve düzenli, ama sade, büyük görselli ve sakin.
- İçerik tarafı: projeyi rakamlarla tanıtan kısa bilgi şeridi, daire tipine göre süzülen kat planları, simgeli sosyal olanaklar, galeri, çevredeki yerleri listeleyen konum bölümü, her an ulaşılabilen talep formu.
- Görünüş tarafı: ekranı dolduran koyu görsel/video giriş, sıkı aralıklı kalın başlıklar, tek vurgu rengi, numaralı geçiş sayacı (01 / 03), ince çizgiler, bol boşluk.

## Sayfa düzeni (ana sayfa, yukarıdan aşağı)
1. **Üst menü:** solda logo, sağda "Menü" yazısı ve üç çizgi; geniş ekranda bağlantılar ve "Bilgi alın" düğmesi. Girişin üstünde şeffaf, aşağı inince taş zemin ve ince alt çizgi.
2. **Giriş:** ekranı dolduran görsel ya da sessiz döngü video; altta koyu geçiş. Sol altta başlık (en çok 8 kelime), bir satır alt yazı, bir ana düğme. Birden çok sahne varsa sol altta "01 / 03" sayacı ve iki yuvarlak ok. Sağ altta küçük bir rakam kutusu: "312 konut, 22 dönüm park".
3. **Proje bilgi şeridi:** 4 kutu; simge + etiket + rakam (toplam inşaat alanı, konut sayısı, daire tipleri, otopark). Rakamlar `yesilsirt-marka`'dan.
4. **Proje hakkında:** solda görsel, sağda başlık ve en çok iki kısa paragraf (iki yana yaslı metin kullanılmaz).
5. **Daire tipleri ve kat planları:** üstte tip seçimi (Tümü, 1+1, 2+1, 3+1, 4+1); altında kat planı kartları, kartın altında tip adı, m² ve başlangıç fiyatı.
6. **Rakamlarla proje:** 4 büyük rakam yan yana (312 / 6 blok / 22 dönüm / 2028), ince dikey çizgilerle ayrılır.
7. **Sosyal olanaklar:** simge + tek satır ad, 3 sütunlu ızgara (telefonda 2).
8. **Neden Yeşilsırt:** 3 numaralı madde (01, 02, 03), her biri başlık + iki cümle.
9. **Şantiye durumu:** blok blok ilerleme çubuğu ve durum rengi (`yesilsirt-marka`'daki tablo).
10. **Galeri:** büyük tek görsel + küçük önizlemeler; tıklayınca tam ekran.
11. **Konum:** solda harita (kodla çizilmiş, gerçek harita kullanılmaz), sağda simgeli yakın yerler listesi ve uzaklıklar.
12. **Talep formu:** ad, telefon, e-posta, daire tipi, mesaj, izin kutuları. Gönderince yalnızca "Mesajınız alındı".
13. **Alt bilgi:** koyu mürekkep zemin; logo, kısa cümle, sayfa bağlantıları, satış ofisi saatleri, hayali proje notu.
- Sağ kenarda sabit dikey "Bilgi alın" sekmesi (telefonda altta sabit düğme); tıklayınca form yan panelde açılır.

## Renk rolleri
| Değişken | Değer | Rol |
|---|---|---|
| --murekkep | #1C2321 | Metin; koyu zemin (alt bilgi, giriş üstü yazı zemini) |
| --yosun | #3F5A48 | Ana renk: ana düğme, bağlantı, seçili sekme |
| --yosun-koyu | #2F4537 | Ana düğme üzerine gelince |
| --tas | #EEF0EC | Sayfa zemini |
| --beyaz | #FFFFFF | Kart zemini |
| --beton | #9AA19B | İkincil metin, ince çizgi |
| --cizgi | rgba(28, 35, 33, .12) | Kart kenarı, ayırıcı |
| --safran | #E0A526 | Tek vurgu: büyük rakamların altındaki kısa çizgi, aktif sayı, "yeni" etiketi. Metin rengi olarak kullanılmaz |
| --kiremit | #B5452E | Yalnızca hata ve gecikme |
Kontrast: metin en az 4,5:1, büyük metin 3:1. Safran beyaz zemin üstünde metin için yetersizdir, yalnızca çizgi ve zemin olarak kullanılır. Mor–mavi geçiş, cam efekti ve renkli başlık metni yok.

## Yazı
Manrope (değişken). Ölçek (telefon → geniş ekran):
| Ad | Boyut | Satır | Kalınlık | Harf aralığı |
|---|---|---|---|---|
| ekran | 44 → 88 px | 1,0 | 700 | -0,035em |
| büyük başlık | 32 → 56 px | 1,05 | 700 | -0,03em |
| başlık | 24 → 32 px | 1,15 | 700 | -0,02em |
| küçük başlık | 19 → 22 px | 1,3 | 600 | -0,01em |
| gövde | 17 px | 1,65 | 400 | 0 |
| küçük | 14 px | 1,5 | 500 | 0 |
| rakam | 40 → 64 px | 1,0 | 700 | -0,03em, tabular-nums |
Metin satırı en çok 68 karakter. Büyük harfli etiket yok.

## Boşluk ve ızgara
- 8 tabanlı ölçek: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px
- Bölümler arası: telefonda 64, geniş ekranda 128 px
- İçerik genişliği en çok 1240 px; kenar boşluğu telefonda 20, tablette 32, geniş ekranda 40 px
- 12 sütunlu ızgara, ara 24 px; kırılma noktaları 760 ve 1100 px
- Başlıklar sola yaslı; yalnızca "rakamlarla proje" ortalanabilir

## Şekil ve derinlik
- Köşe: 6 px (kart, düğme, alan), 999 px (yalnızca yuvarlak ok düğmeleri ve menü düğmesi)
- Gölge yok; ayırmak için ince çizgi (--cizgi) ve zemin farkı kullanılır

## Bileşenler
- **Ana düğme:** --yosun zemin, beyaz yazı, 600, yükseklik 48 px, yanlarda 24 px; üzerine gelince --yosun-koyu; odakta 2 px safran çizgi + 2 px boşluk; pasifken %45 opaklık.
- **İkincil düğme:** şeffaf zemin, 1 px mürekkep kenar; koyu zeminde beyaz kenar.
- **Sessiz bağlantı:** altı çizili metin, üzerine gelince çizgi kalınlaşır. Bağlantı metnine ok işareti eklenmez.
- **Alan:** 48 px yükseklik, 1 px --cizgi kenar, odakta --yosun kenar; hata metni altında --kiremit.
- **Kart:** beyaz zemin, 1 px --cizgi, 6 px köşe, iç boşluk 24 px; üzerine gelince yalnızca görsel hafifçe (1,03) büyür.
- **Bilgi kutusu (proje şeridi):** simge 28 px, etiket küçük yazı --beton, rakam küçük başlık.
- **Sekme / süzgeç:** metin düğmeleri; seçili olanın altında 2 px --yosun çizgi.
- **İlerleme çubuğu:** 8 px yükseklik, --cizgi zemin, dolu kısım durum renginde; yanında yüzde ve durum yazısı (renk tek başına anlam taşımaz).
- **Telefon menüsü:** tam ekran mürekkep zemin, büyük sayfa adları, "Kapat" düğmesi, Esc ile kapanır, odak menüde kalır.
- Her etkileşimli öğede görünür klavye odağı; dokunma alanı en az 44 px.

## Görseller ve simgeler
- Simgeler: tek set, çizgi üslubu, 1,5 px kalınlık, kare 24 px; emoji simge yerine kullanılmaz.
- Fotoğraflar `yesilsirt-marka`'daki görsel üslubuna uyar; girişte 16:9 (telefonda 9:16), kartlarda 4:3.
- Görseller web için küçültülür (küçük 640 px, büyük 1600 px), ilk ekran dışındakilerde `loading="lazy"`, her görselde anlamlı alt metin.
- Hareket: girişte yazılar sırayla belirir, bölümler aşağıdan hafifçe gelir; hareket azaltma tercihi açıksa hiçbiri olmaz.

## Yapma
- Her bölümü ortalamak, üç eş kartı her yere koymak, renkli geçiş ve parlama efektleri
- İki yana yaslı uzun paragraflar, gölgeli kartlar, büyük harfli etiketler
- Gerçek bir kişinin, şirketin ya da markanın adı, logosu, metni veya fotoğrafı