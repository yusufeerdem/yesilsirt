---
name: "yesilsirt-tasarim"
description: "Yeşilsırt Konutları (hayali proje) web sitesi, sayfa ya da panel tasarlanıp kodlanırken kullanılır; sayfa düzeni, bölüm sırası, renk rolleri, yazı ölçeği, boşluklar ve bileşen kuralları (DESIGN.md) buradadır."
---

# Yeşilsırt Konutları tasarım sistemi

Proje bilgileri, renkler ve üslup `yesilsirt-marka` skill'indedir; önce onu oku. Bu skill o kuralların sitede nasıl uygulanacağını anlatır. Projeye başlarken bu içerikle kök klasöre `DESIGN.md` yaz ve değerleri CSS değişkenlerine aktar; sayfalarda ham renk ya da ölçü yazılmaz, hep değişken adı kullanılır.

## Yön
**Akşam ışığı.** Koyu, sinema gibi ve sakin: ekranı kaplayan fotoğraflar, büyük serif başlıklar, az söz. Güveni süs değil, somut bilgi verir.
- Ana sayfa kısa bir hikâyedir; ayrıntı iç sayfalardadır. Aynı bilgi ana sayfada iki kez geçmez.
- Ritim üç zeminden kurulur: mürekkep, tam ekran fotoğraf, taş. Mürekkep ağır basar, taş nefes aldırır.
- İç sayfalar aynı dili konuşur: fotoğraflı ya da koyu giriş, büyük serif başlık, mürekkep ve taş zeminler.

## Sayfa düzeni (ana sayfa, yukarıdan aşağı)
1. **Üst menü:** solda iki çizgi ve "Menü", ortada logo, sağda "Bilgi alın"; geniş ekranda da böyle, sayfa bağlantıları menünün içinde. Telefonda logo solda, "Menü" sağda. Girişin üstünde şeffaf, aşağı inince mürekkep zemin ve ince açık alt çizgi.
2. **Giriş:** ekranı dolduran sessiz döngü video; altta koyu perde. Altta en çok 8 kelimelik slogan (geniş ekranda tek, telefonda iki satır), ince çizgi, solda bir satır yazı, sağda bir ana düğme. Sayaç, ok ve rakam kutusu yok.
3. **Proje (mürekkep):** kısa metin, dört büyük rakam (312 / 6 blok / 22 dönüm / 2028), tanıtım filmi, tek satır şantiye özeti.
4. **Yaşam alanları (mürekkep ve tam ekran fotoğraf):** fotoğraf sahnesi; altında dört ad (Park, Yürüyüş yolu, Oyun alanı, Spor salonu), fotoğraflar 5 saniyede bir kendiliğinden geçer, ada dokununca o alan açılır.
5. **Daire tipleri özeti (taş):** dört tip; ad, oda, m², başlangıç fiyatı. Ardından yazısız tam ekran balkon fotoğrafı.
6. **Konum özeti (taş):** kodla çizilmiş harita (gerçek harita kullanılmaz) ve en yakın üç yer.
7. **İletişim (mürekkep):** talep formu: ad, telefon, e-posta, daire tipi, mesaj, izin kutuları. Gönderince yalnızca "Mesajınız alındı".
8. **Alt bilgi (mürekkep):** logo, kısa cümle, sayfa bağlantıları, satış ofisi saatleri, hayali proje notu.
- "Bilgi alın" formu yan panelde açar: geniş ekranda üst menüde, telefonda altta sabit düğme. Sabit düğme girişte ve sayfadaki form ekrandayken gizlenir. Yan kenarda sekme yok.

## İç sayfalar
Ana sayfayla aynı dil: koyu ya da fotoğraflı giriş, büyük serif başlık, sırayla gelen mürekkep ve taş zeminler. Taş bölümlerin arkasında saydam orman dokusu durur (yosun, %20), sayfa kayarken yerinde kalır. Beyaz zeminli bölüm yok; yan yana iki bölüm aynı zemini kullanmaz. Aşağıdaki bölümler ana sayfada tekrarlanmaz.
- **Proje:** cephe fotoğraflı giriş; rakamlar ve tip dağılımı, vaziyet planı, yarım sayfa balkon, "Neden Yeşilsırt" ve üç kanıtı, sosyal olanaklar, yarım sayfa salon, galeri.
- **Daire tipleri:** salon fotoğraflı giriş ve dört tipe giden adlar; her tip kendi bölümünde (oda görselleri, kat planı, oda listesi), malzemeler, karşılaştırma tablosu. Malzemeler renk kutusuyla değil, daire fotoğraflarından kesilen ayrıntılarla gösterilir.
- **Şantiye durumu:** fotoğrafsız koyu giriş (yüzde ve altı blok kulesi); bitiş takvimi, blok blok durum, durumların anlamı.
- **Konum:** akşam fotoğraflı giriş; harita ve yakın yerlerin tam listesi, yarım sayfa yamaç, satış ofisi.
- **İletişim:** fotoğrafsız koyu giriş (başlık, form, satış ofisi); sık sorulanlar.

## Renk rolleri
| Değişken | Değer | Rol |
|---|---|---|
| --murekkep | #1C2321 | Ağırlıklı koyu zemin; açık zeminde metin |
| --yosun | #3F5A48 | Ana renk: açık zeminde ana düğme, bağlantı, seçili sekme. Mürekkep üstünde düğme olarak yalnızca telefondaki sabit "Bilgi alın" ve filmin ses düğmesi |
| --yosun-koyu | #2F4537 | Ana düğme üzerine gelince |
| --tas | #EEF0EC | Açık bölümlerin zemini |
| --beyaz | #FFFFFF | Koyu zeminde metin ve ana düğme; form alanı, harita ve plan yüzeyi |
| --beton | #9AA19B | Koyu zeminde ikincil metin, ince çizgi (açık zeminde metin için #4C5650) |
| --cizgi | rgba(28, 35, 33, .12) | Kart kenarı, ayırıcı |
| --safran | #E0A526 | Tek vurgu: seçili olanın üstündeki 2 px çizgi ve "Riskli" durumu. Metin rengi olarak kullanılmaz |
| --kiremit | #B5452E | Yalnızca hata ve gecikme |
| --yosun-acik | #7FA58C | Mürekkep üstünde "Planda" |
| --kiremit-acik | #DB7861 | Mürekkep üstünde "Gecikmiş" |
Kontrast: metin en az 4,5:1, büyük metin 3:1. Safran beyaz zemin üstünde metin için yetersizdir, yalnızca çizgi ve zemin olarak kullanılır. Mor–mavi geçiş, cam efekti ve renkli başlık metni yok. Fotoğraf üstündeki yazının altında mürekkebe inen perde bulunur; yazısız fotoğrafa perde konmaz.

## Yazı
İki aile vardır:
- **Libre Caslon Display** (400): 28 px ve üstündeki başlıklar, daire ve alan adları, büyük rakamlar. İnce çizgileri küçük boyda kaybolduğu için 28 px altında kullanılmaz. Tek kalınlığı vardır; kalın ya da eğik yazılmaz.
- **Manrope** (değişken): gövde, menü, düğme, form, tablo, fiyat ve 28 px altındaki her başlık.

Ölçek (telefon → geniş ekran):
| Ad | Aile | Boyut | Satır | Kalınlık | Harf aralığı |
|---|---|---|---|---|---|
| ekran | Caslon | 58 → 120 px | 0,95 | 400 | -0,015em |
| büyük başlık | Caslon | 48 → 96 px | 0,98 | 400 | -0,015em |
| başlık | Caslon | 36 → 56 px | 1,05 | 400 | -0,015em |
| rakam | Caslon | 56 → 88 px | 1,0 | 400 | -0,015em |
| küçük başlık | Manrope | 19 → 22 px | 1,3 | 600 | -0,01em |
| gövde | Manrope | 17 px | 1,65 | 400 | 0 |
| küçük | Manrope | 14 px | 1,5 | 500 | 0 |

"Ekran" boyu yalnızca ana sayfa sloganında ve şantiye yüzdesindedir; sayfa ve bölüm başlıkları "büyük başlık", yarım sayfa ve alt başlıklar "başlık" olur. "m²" serif başlıkta yazılmaz. Alt alta gelen fiyat ve m² değerleri Manrope tabular-nums ile yazılır.
Metin satırı en çok 68 karakter. Büyük harfli etiket yok; tek istisna logodaki YEŞİLSIRT yazısıdır.

## Boşluk ve ızgara
- 8 tabanlı ölçek: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px
- Bölümler arası: telefonda 64, geniş ekranda 128 px
- Kenar boşluğu telefonda 20, 760 px üstünde 56 px. İçerik en çok 1600 px
- Tam ekran fotoğraf kenardan kenaradır: geniş ekranda yaklaşık 760, telefonda 440 px yükseklik. Fotoğrafla ona bağlı metin arasında boşluk bırakılmaz
- 12 sütunlu ızgara, ara 24 px; kırılma noktaları 760 ve 1100 px
- Başlıklar sola yaslı

## Şekil ve derinlik
- Köşe: 6 px (kart, düğme, alan), 999 px (yalnızca yuvarlak ok düğmeleri), tam ekran fotoğrafta köşe düz
- Gölge yok; ayırmak için ince çizgi (--cizgi) ve zemin farkı kullanılır

## Bileşenler
- **Ana düğme (koyu zemin):** beyaz zemin, mürekkep yazı; üzerine gelince --tas.
- **Fotoğraf sahnesi:** tam ekran fotoğraf, altında yan yana dört ad (telefonda alt alta); seçilinin üstünde 2 px safran çizgi ve beyaz yazı, ötekiler %65 opaklık. 5 saniyede bir kendiliğinden geçer, çizgi dolarak süreyi gösterir; ada dokununca o alan açılır ve 10 saniye kalır. Fotoğrafa dokunmak bekletir. Hareket azaltma açıksa kendiliğinden geçmez. Klavyeyle de seçilir.
- **Bölüm başı:** solda büyük başlık, sağda en çok iki cümle ve bir bağlantı; telefonda alt alta.
- **Konum haritası:** kodla çizilir; mürekkep zemin, ağaçlı orman, yollar ve yapılar. Seçilen yerin yolu projeden safran çizgiyle uzanır.
- **Yer listesi:** haritayla aynı numara yuvarlak içinde, ad, altında tür ve süre, sağda büyük serif uzaklık.
- **Yarım sayfa:** fotoğraf kenardan ekranın yarısına kadar, öteki yarıda başlık ve kısa metin; telefonda fotoğraf üstte.
- **Ana düğme (açık zemin):** --yosun zemin, beyaz yazı, 600, yükseklik 52 px, yanlarda 28 px; üzerine gelince --yosun-koyu; odakta 2 px safran çizgi + 2 px boşluk; pasifken %45 opaklık.
- **İkincil düğme:** şeffaf zemin, 1 px mürekkep kenar; koyu zeminde beyaz kenar.
- **Sessiz bağlantı:** altı çizili metin, üzerine gelince çizgi kalınlaşır. Bağlantı metnine ok işareti eklenmez.
- **Alan:** 48 px yükseklik, 1 px --cizgi kenar, odakta --yosun kenar; hata metni altında --kiremit.
- **Kart:** beyaz zemin, 1 px --cizgi, 6 px köşe, iç boşluk 24 px; üzerine gelince yalnızca görsel hafifçe (1,03) büyür.
- **Bilgi kutusu (proje şeridi):** simge 28 px, etiket küçük yazı --beton, rakam küçük başlık.
- **Sekme / süzgeç:** metin düğmeleri; seçili olanın altında 2 px --yosun çizgi.
- **İlerleme çubuğu:** 8 px yükseklik, --cizgi zemin, dolu kısım durum renginde; yanında yüzde ve durum yazısı (renk tek başına anlam taşımaz).
- **Açılan menü (her ekranda):** tam ekran mürekkep zemin, Libre Caslon Display ile büyük sayfa adları, "Kapat" düğmesi, Esc ile kapanır, odak menüde kalır.
- Her etkileşimli öğede görünür klavye odağı; dokunma alanı en az 44 px.

## Görseller ve simgeler
- Simgeler: tek set, çizgi üslubu, 1,5 px kalınlık, kare 24 px; emoji simge yerine kullanılmaz.
- Fotoğraflar `yesilsirt-marka`'daki görsel üslubuna uyar; girişte 16:9 (telefonda 9:16), kartlarda 4:3.
- Görseller web için küçültülür (küçük 640 px, büyük 1600 px, tam ekran fotoğraf en az 1920 px), ilk ekran dışındakilerde `loading="lazy"`, her görselde anlamlı alt metin.
- Hareket: girişte yazılar sırayla belirir, bölümler aşağıdan hafifçe gelir; hareket azaltma tercihi açıksa hiçbiri olmaz.

## Yapma
- Ana sayfada aynı bilgiyi, rakamı ya da fotoğrafı iki kez kullanmak
- Sloganı fotoğrafı örtecek kadar büyütmek
- Her bölümü ortalamak, üç eş kartı her yere koymak, renkli geçiş ve parlama efektleri
- İki yana yaslı uzun paragraflar, gölgeli kartlar, büyük harfli etiketler
- Gerçek bir kişinin, şirketin ya da markanın adı, logosu, metni veya fotoğrafı

## Vaziyet planı
Proje sayfasındaki plan `kaynak/vaziyet.mjs` ile çizilir ve konum haritasıyla aynı dili kullanır: mürekkep zemin, ağaçlı orman, taş renkli bloklar, safran seçim. Yanındaki liste konum listesiyle aynı bileşendir; seçilen yer planda çizilir, açılışta yürüyüş yolu seçilidir.
