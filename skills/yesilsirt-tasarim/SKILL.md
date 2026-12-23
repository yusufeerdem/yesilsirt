---
name: "yesilsirt-tasarim"
description: "Yeşilsırt Konutları (hayali proje) web sitesi, sayfa ya da panel tasarlanıp kodlanırken kullanılır; sayfa düzeni, bölüm sırası, renk rolleri, yazı ölçeği, boşluklar ve bileşen kuralları (DESIGN.md) buradadır."
---

# Yeşilsırt Konutları tasarım sistemi

Proje bilgileri, renkler ve üslup `yesilsirt-marka` skill'indedir; önce onu oku. Bu skill o kuralların sitede nasıl uygulanacağını anlatır. Var olan sitede çalışırken depodaki `DESIGN.md` en ayrıntılı kaynaktır. Başka bir konut projesi için bu skill değil, varsa `konut-projesi-sitesi` skill'i kullanılır. Değerler CSS değişkenlerindedir; sayfalarda ham renk ya da ölçü yazılmaz.

## Yön: Çam ve taş
Derin çam yeşili ile açık taş zemin dönüşümlü gelir. Bilgi beyaz kartta, fotoğraf çerçevede durur. Sakin, ince ve düzenli.
- **Her bölüm ne olduğunu söyler:** başlığın üstünde pirinç çizgili küçük ad ("Daire tipleri", "Konum").
- **Yazı zeminde yüzmez:** liste, tablo ve form kartın içindedir.
- **Fotoğraf ekranı tek başına kaplamaz:** 20 px köşeli çerçevededir, yanında ya da üstünde ne olduğunu anlatan kısa metin vardır. Tek istisna sayfa girişleridir.
- **Bir bölüm bir ekrana sığar:** bilgisayarda 1536×730, telefonda 390×844 ekranda denenir.

## Ana sayfa (yukarıdan aşağı)
1. **Giriş (video):** kısa slogan, bir satır yazı, bir düğme; alt kenara binen künye kartı (312 konut, 6 blok, 22 dönüm, 2028). Oynatma düğmesi ve sayaç yok.
2. **Proje (taş):** solda tanıtım filmi, sağda başlık, kısa metin ve inşaat yüzdesi.
3. **Yaşam alanları (çam):** solda dört ad, sağda seçilenin fotoğrafı. Süre çizgisi adın altında dolar, 5 saniyede bir geçer. Adlar: Orta bahçe, Yürüyüş yolu, Oyun alanı, Spor salonu.
4. **Daire tipleri (taş):** dört kart; fotoğraf, ad, oda, m², başlangıç fiyatı, "Kat planını görün".
5. **Balkonlar (taş):** çerçeveli geniş fotoğraf, üstünde anlatan kart.
6. **Konum (taş):** solda gerçek harita, sağda yer listesi kartı. Seçilen yerin gerçek yolu haritada çizilir.
7. **Bilgi alın (çam):** satış ofisi bilgisi ve form kartı.
8. **Alt bilgi (koyu):** logo, adres, sayfa bağlantıları, satış ofisi saatleri, zorunlu not.

İç sayfalar (Proje, Daire tipleri, Şantiye durumu, Konum, İletişim) aynı dili konuşur: en çok 640 px yükseklikte fotoğraflı ya da çam zeminli giriş, küçük bölüm adı, başlık, kart ve çerçeveler. "Neden Yeşilsırt" ve galeri Proje sayfasındadır.

## Kat planı, vaziyet planı, harita ve film
- **Kat planı:** yukarıdan bakılan, mobilyalı 3B görsel. Ölçü `kaynak/veri.mjs`, eşya oda fotoğraflarından gelir. Odaya dokununca fotoğrafı açılır, köşedeki düğme planı büyütür. `araclar/kat_plani.py`, ardından `araclar/plan_yerlestir.py`.
- **Vaziyet planı:** Proje sayfasında yatık kuş bakışı, gerçekçi 3B görsel. Üstünde yalnızca blok harfleri, numaralar ve safran seçim çizgisi vardır. `araclar/vaziyet_olcu.mjs`, ardından `araclar/vaziyet_3b.py`. Yeni görselin dosya adı değişir.
- **Harita:** Leaflet ve OpenStreetMap. Altında "Temsili konum: proje hayalidir, burada satılık konut yoktur." yazar.
- **Tanıtım filmi:** ekrana 100 px kala iner, sessiz ve kendiliğinden başlar; yalnızca ses düğmesi ve altında "Tam ekran izleyin" vardır. Telefon dosyaları 720p ve 5 MB'ın altındadır.
- Düz çizgi kat planı ve kodla çizilmiş şematik harita kullanılmaz.

## Giriş videosu
- Üç sahne: havadan akşam görünümü, park yolu, salon. Tek dosyada yumuşak geçişle birleşir, sonu başına bağlanır.
- Altı blok bütün görsellerde **parkın çevresindedir**, tek sıra dizilmez.
- Sayfa açılır açılmaz başlar. Telefon için ayrı dikey sürüm vardır. Video açılamazsa ilk karesi görsel olarak kalır.

## Orman arka planı
- Yamaçtan bakılan sık ladin ormanı; açık bölümün dibinde yükselir, yukarı doğru silinir. Sayfada bir ya da iki bölümde kullanılır.
- Ağaçlar canlı durur ama yazının arkasına girmez.

## Renk rolleri
| Değişken | Değer | Rol |
|---|---|---|
| --murekkep | #12322A | Çam zemin; açık zeminde metin |
| --yosun | #2B5C48 | Açık zeminde ana düğme, bağlantı, seçili durum; "Planda" |
| --yosun-koyu | #1F4838 | Ana düğmenin üzerine gelince |
| --yosun-acik | #7FA58C | Çam zeminde "Planda" |
| --tas | #F3F4EF | Açık bölümlerin zemini |
| --beyaz | #FFFFFF | Kart; koyu zeminde metin ve ana düğme |
| --beton | #A3B0A8 | Koyu zeminde ikincil metin |
| --beton-koyu | #4A5B53 | Açık zeminde ikincil metin |
| --cizgi | rgba(18, 50, 42, .13) | Açık zeminde kart kenarı, ayırıcı |
| --cizgi-acik | rgba(255, 255, 255, .18) | Koyu zeminde ayırıcı |
| --pirinc | #86632C | Açık zeminde bölümün küçük adı ve çizgisi |
| --pirinc-acik | #D8BC8A | Koyu zeminde bölümün küçük adı ve çizgisi |
| --safran | #E0A526 | Seçili olan, süre çizgisi, "Riskli". Metin rengi olmaz |
| --kiremit | #B5452E | Yalnızca hata ve "Gecikmiş" |
| --kiremit-acik | #DB7861 | Çam zeminde "Gecikmiş" |

Karşıtlık: metin en az 4,5:1, büyük metin 3:1. Fotoğraf üstündeki yazının altında çam yeşiline inen koyu perde bulunur; yazısız fotoğrafa perde konmaz.

## Yazı
Tek aile: **Oswald** (değişken, siteden yüklenir). Başlık ve gövde 400, vurgu, düğme ve fiyat 500.
| Değişken | Telefon → geniş ekran | Satır |
|---|---|---|
| --yazi-ekran (slogan) | 45 → 84 px | 1,08 |
| --yazi-buyuk | 32 → 54 px | 1,12 |
| --yazi-baslik | 26 → 38 px | 1,18 |
| --yazi-kucuk-baslik | 19 → 22 px | 1,3 |
| --yazi-rakam | 36 → 52 px | 1,1 |
| --yazi-govde | 18 px | 1,6 |
| --yazi-kucuk | 15 px | 1,5 |

Oswald dar bir yazıdır: gövde 18, küçük yazı 15 px'in altına inmez, eksi harf aralığı verilmez. Gövdede harf aralığı 0,015em'dir. Satır en çok 68 karakter. Büyük harfli etiket yok; tek istisna logodaki YEŞİLSIRT.

## Menü
- **Üst menü:** logo her ekranda solda. Bilgisayarda (1000 px ve üstü) sayfa adları açık ve yan yana, en sağda ince kenarlı "Bilgi alın"; bulunulan sayfanın altında safran çizgi. Telefon ve tablette sağda "Menü" düğmesi. Girişin üstünde şeffaf, kaydırınca çam zemin ve ince alt çizgi.
- **Açılan menü (telefon ve tablet):** tam ekran çam zemin. Sayfa adları ince (400) ve küçük: 26 px, tablette en çok 44 px. "Kapat" ve Esc kapatır, odak menüde kalır.

## Boşluk, ızgara ve şekil
- Ölçek: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Bölüm arası 64 → 112 px.
- İçerik en çok 1360 px; kenar boşluğu telefonda 20, üstünde 56 px. Kırılma noktaları 760 ve 1100 px.
- Köşe: düğme ve alan 10 px, kart ve fotoğraf çerçevesi 20 px, yuvarlak ok düğmeleri 999 px.
- Beyaz kart ve çerçevede tek, yumuşak ve soluk gölge (--golge).

## Bileşenler
- **Ana düğme:** 52 px yükseklik, yanlarda 28 px. Açık zeminde yosun zemin, beyaz yazı; koyu zeminde beyaz zemin, çam yazı.
- **İkincil düğme:** şeffaf zemin, 1 px kenar. **Sessiz bağlantı:** altı çizili, ok işareti yok.
- **Bölüm başı:** solda küçük ad ve başlık, sağda en çok iki cümle; telefonda alt alta.
- **Fotoğraflı kart:** bir yanda fotoğraf, bir yanda küçük ad, başlık ve kısa metin; telefonda fotoğraf üstte.
- **Yer listesi ve harita:** aynı numara ikisinde de yazar; seçilen satır ve haritadaki yol safran çizgi alır.
- **İlerleme çubuğu:** yanında her zaman yüzde ve durum yazısı bulunur.
- **Alan:** 48 px, 1 px çizgi, odakta yosun kenar, hata metni altında kiremit.
- **Bilgi alın:** bilgisayarda üst menüde, telefonda altta sabit düğme; formu yan panelde açar. Sonuç metni yalnızca "Mesajınız alındı".
- Klavye odağı görünür: açık zeminde çam, koyu zeminde safran 2 px çizgi. Dokunma alanı en az 44 px.

## Görseller ve hareket
- Fotoğraflar `yesilsirt-marka`'daki görsel üslubuna uyar; girişte 16:9 (telefonda 9:16), kartlarda 4:3. Tam ekran fotoğraf en az 1920 px geniştir.
- İlk ekran dışında `loading="lazy"`, her görselde anlamlı alt metin. Görsel değişince dosya adı da değişir; yoksa tarayıcı eskisini gösterir.
- Simgeler tek set: 24 px, çizgi, 1,5 px. Emoji yok.
- Hareket bilgi taşır: seçilen fotoğraf değişir, çubuk dolar. Hareket azaltma tercihi açıksa hiçbiri olmaz.

## Yapma
- Bilgisayarda ekranı kaplayan açıklamasız video ya da fotoğraf, büyük boş alan
- Yalnızca ölçüyü küçülterek düzeni düzeltmeye çalışmak; önce düzeni kur
- İkinci bir yazı tipi, renkli geçiş ve parlama efektleri, büyük harfli etiketler, iki yana yaslı uzun paragraflar
- Gerçek bir kişinin, şirketin ya da markanın adı, logosu, metni veya fotoğrafı
