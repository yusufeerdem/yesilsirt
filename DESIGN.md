# Yeşilsırt Konutları tasarım sistemi

Yeşilsırt Konutları hayali bir projedir ve portföy çalışmasıdır. Bu dosya sitenin tek tasarım kaynağıdır: önce burası değişir, sonra kod.

## 1. Yön

**Akşam ışığı.** Koyu, sinema gibi ve sakin: ekranı kaplayan fotoğraflar, büyük serif başlıklar, az söz. Güveni süs değil, somut bilgi verir.

- Ana sayfa kısa bir hikâyedir; ayrıntı iç sayfalardadır. **Aynı bilgi ana sayfada iki kez geçmez.**
- Ritim üç zeminden kurulur: mürekkep, tam ekran fotoğraf, taş. Mürekkep ağır basar, taş nefes aldırır.
- İki yazı ailesi: başlıkta Libre Caslon Display, geri kalan her şeyde Manrope.
- Tek ana renk, tek vurgu rengi. Gölge yok; ayırmak için ince çizgi ve zemin farkı.

## 2. Sayfalar

| Sayfa | Dosya | Ziyaretçinin sorusu |
|---|---|---|
| Ana sayfa | `index.html` | Bu proje nedir, bana uygun mu? |
| Proje | `proje.html` | Nasıl bir yerde yaşayacağım? |
| Daire tipleri | `daire-tipleri.html` | Hangi daire, kaç m², ne kadar? |
| Şantiye durumu | `santiye-durumu.html` | İnşaat ne durumda? |
| Konum | `konum.html` | Nerede, neye yakın? |
| İletişim | `iletisim.html` | Kime, nasıl ulaşırım? |

Ayrıca `404.html`: bulunmayan adreslerde görünür, ana sayfaya döndürür.

### Ana sayfanın bölüm sırası

| Sıra | Bölüm | Zemin | İçerik | Ayrıntısı |
|---|---|---|---|---|
| 1 | Giriş | Tam ekran video | "Sırtınızı ormana yaslayın.", ince çizgi, bir satır yazı, "Projeyi keşfedin" | |
| 2 | Proje | Mürekkep | Kısa metin, dört rakam (312, 6, 22, 2028), tanıtım filmi, tek satır şantiye özeti | Proje, Şantiye durumu |
| 3 | Yaşam alanları | Mürekkep ve tam ekran fotoğraf | Fotoğraf sahnesi, altında dört ad: Park, Yürüyüş yolu, Oyun alanı, Spor salonu | Proje |
| 4 | Daire tipleri özeti | Taş | Dört tip: ad, oda, m², başlangıç fiyatı. Süzgeç ve kat planı yok | Daire tipleri |
| | Balkon | Tam ekran fotoğraf | Yazısız ara | |
| 5 | Konum özeti | Taş | Çizilmiş harita ve en yakın üç yer | Konum |
| 6 | İletişim | Mürekkep | Talep formu, hemen altında alt bilgi | İletişim |

Ana sayfadan çıkanlar ve yeni yerleri:

| Çıkan | Yeni yeri |
|---|---|
| "Neden Yeşilsırt" ve üç kanıtı | Proje |
| Galeri | Proje |
| Blok blok ilerleme çubukları | Şantiye durumu (zaten orada) |
| Süzgeç ve kat planı kartları | Daire tipleri (zaten orada) |
| Uzun yakın yerler listesi | Konum (zaten orada) |

**Tanıtım filmi:** ekrana gelince sessiz ve kendiliğinden başlar, başlatma düğmesi yoktur; sağ üstte yalnızca ses düğmesi. Filme dokunmak duraklatır. Telefonda da yataydır (rozetleri büyütülmüş sürüm, ekran genişliğinde). Altındaki düğme filmi tam ekran, sesli ve altyazı seçeneğiyle açar; dik telefonda orada dikey sürüm oynar. Hareket azaltma açıksa kendiliğinden başlamaz.

### İç sayfalar

Ana sayfayla aynı dili konuşur: koyu ya da fotoğraflı giriş, büyük serif başlık, solda başlık ve sağda kısa metinle açılan bölümler, sırayla gelen mürekkep ve taş zeminler. Taş bölümlerin arkasında saydam bir ladin ormanı vardır: karşı yamaca yukarıdan bakış, üstte sırt çizgisi (`orman-doku`, en çok %31 canlı yosun #306244; `araclar/orman_doku.c` ve `.py` çizer): sayfa kayarken yerinde durur, `derle.mjs` ekler. Beyaz zeminli bölüm yoktur; beyaz yalnızca form alanı, harita ve plan gibi yüzeylerdedir. Yan yana iki bölüm aynı zemini kullanmaz.

| Sayfa | Giriş | Bölümler (zemin) |
|---|---|---|
| Proje | Cephe fotoğrafı | Rakamlar ve tip dağılımı (mürekkep), vaziyet planı (taş), yarım sayfa balkon (mürekkep), Neden Yeşilsırt (taş), sosyal olanaklar (mürekkep), yarım sayfa salon (taş), galeri (mürekkep) |
| Daire tipleri | Sedir salonu; altında dört tipe giden adlar | Fidan (taş), Çınar (mürekkep), Meşe (taş), Sedir (mürekkep), malzeme (taş), karşılaştırma (mürekkep) |
| Şantiye durumu | Fotoğrafsız koyu giriş: yüzde ve altı blok kulesi | Bitiş takvimi (taş), blok blok durum (mürekkep), durumların anlamı (taş) |
| Konum | Akşam görünümü | Harita ve yerler (taş), yarım sayfa yamaç (mürekkep), satış ofisi (taş) |
| İletişim | Fotoğrafsız koyu giriş: başlık, form, satış ofisi | Sık sorulanlar (taş) |

- Fotoğraflı giriş ekranın %82'sidir; başlık `--yazi-buyuk`, altında bilgi satırı.
- Malzemeler renk kutusuyla değil, daire fotoğraflarından kesilen gerçek ayrıntılarla gösterilir.
- Şantiye fotoğrafı yoktur, yerine kuleler kullanılır.

## 3. Renkler

| Değişken | Değer | Rol |
|---|---|---|
| `--murekkep` | `#1C2321` | Ana sayfanın ağırlıklı zemini; açık zeminde metin |
| `--yosun` | `#3F5A48` | Açık zeminde ana düğme, bağlantı, seçili durum; "Planda". Mürekkep üstünde düğme olarak yalnızca telefondaki sabit "Bilgi alın" ve filmin ses düğmesi |
| `--yosun-koyu` | `#2F4537` | Ana düğmenin üzerine gelince |
| `--tas` | `#EEF0EC` | Açık bölümlerin zemini |
| `--beyaz` | `#FFFFFF` | Koyu zeminde metin ve ana düğme; form alanı, harita ve plan yüzeyi |
| `--beton` | `#9AA19B` | Koyu zeminde ikincil metin, ince çizgi |
| `--beton-koyu` | `#4C5650` | Açık zeminde ikincil metin |
| `--cizgi` | `rgba(28, 35, 33, .12)` | Kart kenarı, ayırıcı |
| `--cizgi-acik` | `rgba(255, 255, 255, .18)` | Koyu zeminde ayırıcı |
| `--safran` | `#E0A526` | Tek vurgu: seçili olanın üstündeki 2 px çizgi, "Riskli". Metin rengi olmaz |
| `--kiremit` | `#B5452E` | Yalnızca hata ve "Gecikmiş" |
| `--yosun-acik` | `#7FA58C` | Mürekkep üstünde "Planda" çubuğu ve kulesi |
| `--kiremit-acik` | `#DB7861` | Mürekkep üstünde "Gecikmiş" |

Metin karşıtlığı en az 4,5:1, büyük metin 3:1. Durum rengi her zaman yazıyla birlikte gösterilir.

Fotoğraf üstündeki yazının altında mürekkebe inen koyu perde bulunur. Perde süs değildir; yalnızca yazının okunması için, yalnızca yazının olduğu yerde kullanılır. Yazısız fotoğrafa perde konmaz.

## 4. Yazı

| Aile | Değişken | Nerede |
|---|---|---|
| Libre Caslon Display (400) | `--aile-baslik` | 28 px ve üstü: başlıklar, daire ve alan adları, büyük rakamlar |
| Manrope (değişken) | `--aile` | Gövde, menü, düğme, form, tablo, fiyat ve 28 px altındaki her başlık |

Libre Caslon Display'in ince çizgileri küçük boyda kaybolur; **28 px altında kullanılmaz**. Tek kalınlığı vardır: kalın ya da eğik yazılmaz. Vurgu boyutla yapılır. Türkçe harfler ve ₺ için latin ve latin-ext dosyaları birlikte yüklenir; ikisi de siteden gelir (SIL Open Font License).

| Değişken | Aile | Telefon → geniş | Satır | Kalınlık | Harf aralığı |
|---|---|---|---|---|---|
| `--yazi-ekran` | Caslon | 58 → 120 px | 0,95 | 400 | -0,015em |
| `--yazi-buyuk` | Caslon | 48 → 96 px | 0,98 | 400 | -0,015em |
| `--yazi-baslik` | Caslon | 36 → 56 px | 1,05 | 400 | -0,015em |
| `--yazi-rakam` | Caslon | 56 → 88 px | 1,0 | 400 | -0,015em |
| `--yazi-kucuk-baslik` | Manrope | 19 → 22 px | 1,3 | 600 | -0,01em |
| `--yazi-govde` | Manrope | 17 px | 1,65 | 400 | 0 |
| `--yazi-kucuk` | Manrope | 14 px | 1,5 | 500 | 0 |

- Giriş sloganı 760 px üstünde tek satırdır: `min(120px, (100vw - 112px) / 10.5)`. Altında iki satırdır ve ekran genişliğinin %14,8'idir (390 px telefonda 58 px). Daha büyüğü fotoğrafı örtüyordu.
- Sayfa ve bölüm başlıkları `--yazi-buyuk`, yarım sayfa ve alt başlıklar `--yazi-baslik` olur. `--yazi-ekran` yalnızca ana sayfa sloganında ve şantiye yüzdesindedir.
- "m²" serif başlıkta yazılmaz; üst simge fazla büyük kalır. Gerekirse birim Manrope ile yazılır.
- Alt alta gelen fiyat ve m² değerleri eşit genişlikte rakamla (Manrope, tabular-nums) yazılır.

Satır en çok 68 karakter. Büyük harfli etiket ve iki yana yaslı metin yok; tek istisna logodaki YEŞİLSIRT yazısıdır (harf aralığı 0,14em).

## 5. Boşluk ve ızgara

- Ölçek: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px (`--b-4` … `--b-128`)
- Bölüm arası `--bolum`: telefonda 64, geniş ekranda 128 px
- Kenar telefonda 20, 760 px üstünde 56 px
- İçerik bütün sayfalarda iki kenar arasını doldurur, en çok 1600 px
- Tam ekran fotoğraf kenardan kenaradır, köşesi düzdür: geniş ekranda yaklaşık 760, telefonda 440 px yükseklik
- Fotoğrafla ona bağlı metin arasında boşluk bırakılmaz; bölüm boşluğu yalnızca konu değişince konur
- 12 sütun, ara 24 px; kırılma noktaları 760 ve 1100 px

## 6. Şekil

- Köşe `--kose`: 6 px. `--kose-tam` (999 px) yalnızca yuvarlak ok ve menü düğmelerinde.
- Tam ekran fotoğrafta köşe yuvarlanmaz.
- Gölge yok.

## 7. Bileşenler

| Bileşen | Kural |
|---|---|
| Ana düğme, açık zemin | Yosun zemin, beyaz yazı, 600, 52 px yükseklik, yanlarda 28 px |
| Ana düğme, koyu zemin | Beyaz zemin, mürekkep yazı, aynı ölçü; üzerine gelince taş |
| Fotoğraf sahnesi | Tam ekran fotoğraf, altında yan yana dört ad (telefonda alt alta). Seçilinin üstünde 2 px safran çizgi, yazısı beyaz; ötekiler %65 opaklık. Fotoğraflar 5 saniyede bir kendiliğinden geçer; safran çizgi dolarak süreyi gösterir. Ada dokununca o alan açılır ve 10 saniye kalır. Fotoğrafa dokunmak, fareyle üzerine gelmek ya da klavye odağı bekletir. Hareket azaltma açıksa kendiliğinden geçmez |
| Bölüm başı | Solda `--yazi-buyuk` başlık, sağda en çok iki cümle ve bir bağlantı; telefonda alt alta |
| Yarım sayfa | Fotoğraf kenardan ekranın yarısına kadar, öteki yarıda başlık ve kısa metin; telefonda fotoğraf üstte |
| Konum haritası | `kaynak/harita.mjs` çizer: mürekkep zemin, ağaçlı orman, yollar, yapılar. Seçilen yerin yolu projeden safran çizgiyle uzanır; açılışta orman girişi seçilidir |
| Yer listesi | Haritadakiyle aynı numara yuvarlak içinde, ad, altında tür ve süre, sağda büyük serif uzaklık; seçilinin üstünde safran çizgi |
| Bilgi satırı | Girişte sloganın altında: ince açık çizgi, solda bir satır yazı, sağda düğme |
| İkincil düğme | Şeffaf zemin, 1 px mürekkep kenar; koyu zeminde beyaz kenar |
| Sessiz bağlantı | Altı çizili, üzerine gelince çizgi kalınlaşır, ok işareti yok |
| Alan | 48 px, 1 px çizgi, odakta yosun kenar, hata metni altında kiremit |
| Kart | Beyaz, 1 px çizgi, 24 px iç boşluk; üzerine gelince yalnızca görsel 1,03 büyür |
| Süzgeç | Metin düğmeleri, seçilinin altında 2 px yosun çizgi |
| İlerleme çubuğu | 8 px, yanında yüzde ve durum yazısı |

### Ortak parçalar

- **Üst menü:** solda iki çizgi ve "Menü", ortada logo, sağda "Bilgi alın". Geniş ekranda da böyledir; sayfa bağlantıları menünün içindedir. Telefonda logo solda, "Menü" sağdadır. Girişin üstünde şeffaf ve 104 px; kaydırınca 72 px, mürekkep zemin ve ince açık alt çizgi. Fotoğraflı girişi olan her sayfada böyledir; Şantiye durumu ve İletişim'de baştan mürekkep zemin.
- **Açılan menü:** her ekranda aynı; tam ekran mürekkep zemin, Libre Caslon Display ile büyük sayfa adları, "Kapat". Esc kapatır, odak içeride kalır, kapanınca düğmeye döner.
- **Bilgi alın:** geniş ekranda üst menünün sağında, telefonda altta sabit düğme (girişte ve sayfadaki talep formu ekrandayken görünmez). Sağ kenardaki dikey sekme kalktı. Formu yan panelde açar.
- **Talep formu:** hatalar alanın altında yazılır, odak ilk hataya gider. Sonuç metni yalnızca "Mesajınız alındı". Gönderilirken düğme "Gönderiliyor" yazar; gönderilemezse neden düğmenin üstünde yazılır ve alanlar dolu kalır.
- **Alt bilgi:** mürekkep zemin; logo, adres, e-posta, geliştirici firma, sayfa bağlantıları, satış ofisi saatleri, zorunlu not.

## 8. Erişilebilirlik ve hareket

- Klavye odağı her zaman görünür: 2 px çizgi, 2 px boşluk. Koyu zeminde safran, açık zeminde mürekkep.
- Dokunma alanı en az 44 px.
- Her sayfada "İçeriğe geç" bağlantısı ve tek `h1`.
- Hareket azaltma tercihi açıksa geçiş ve belirme yok.

## 9. Görseller

- Fotogerçekçi mimari render: orta yükseklikte bloklar, açık taş cephe, ahşap ayrıntı, geniş balkon, orman manzarası, doğal ışık. Tabela, logo, okunur yazı yok.
- Girişte 16:9 (telefonda 9:16), kartlarda 4:3. WebP; küçük 640 px, büyük 1152–1248 px.
- Tam ekran kullanılan fotoğraf en az 1920 px, tercihen 2560 px geniştir. Yamaç, yürüyüş yolu, oyun alanı, spor salonu, cephe, akşam görünümü, Sedir balkonu ve salonu, Fidan balkonu, Meşe salonu Real-ESRGAN ile büyütüldü; `-1920.webp` ve `-2560.webp` sürümleri vardır.
- Aynı fotoğraf ana sayfada iki kez kullanılmaz.
- İlk ekran dışında `loading="lazy"`, her görselde anlamlı alt metin.
- Simgeler tek set: 24 px, çizgi, 1,5 px kalınlık. Emoji yok.

## 10. Metin

- Kısa cümle, etken çatı, somut bilgi.
- "Eşsiz", "ayrıcalıklı", "hayallerinizin evi" gibi kalıplar yok.
- Düğme ne olacağını söyler: "Bilgi alın", "Kat planını görün".
- Marka dosyasında olmayan rakam onaysız yazılmaz. Önerilen değerler `kaynak/veri.mjs` içinde durur ve onaylanana kadar safran "Örnek değer, onay bekliyor" etiketi taşır.
- Her sayfada: "Yeşilsırt Konutları hayali bir projedir. Görseller yapay zekâ ile üretilmiştir."

## 11. Alınan kararlar

1. **`--beton-koyu` eklendi.** Beton rengi taş zeminde metin için gereken 4,5:1 karşıtlığı sağlamıyor. Açık zeminde ikincil metin bu tonla yazılır; beton koyu zeminde kalır.
2. **Açık zeminde odak çizgisi mürekkep.** Safran çizgi taş zeminde yeterince seçilmiyor.
3. **Ortak parçalar derlenir, tarayıcıda eklenmez.** Menü ve alt bilgi HTML'in içindedir; JavaScript kapalıyken de görünür, arama motorları okur.

4. **Rakamlar tek dosyada.** Bütün sayfalar `kaynak/veri.mjs` dosyasından beslenir; aynı rakam iki sayfada farklı çıkamaz.
5. **Kat planları orantılı.** Planlar koddan çizilir; dış ölçülerin çarpımı net m² değerine eşittir. Odalar numaralıdır, adları altta yazar; böylece telefonda da okunur.
6. **Dış mekân tek yapıdan türedi.** Cephe, balkon görsellerini referans aldı; yamaç, yürüyüş yolu, oyun alanı, spor salonu ve giriş de cepheyi. Kat planı, vaziyet planı ve harita çizim olarak kalır, çünkü bilgi verirler.
7. **Oda görselleri tek ana görselden türedi.** Fidan'ın salonu malzemeyi belirledi; diğer 31 görsel onu ya da ondan türeyen odaları referans aldı. Ortak malzemeler: mat meşe zemin ve kapı, yosun yeşili kapak, açık bej taş, mat siyah doğrama, ormana bakan ön cephe. Yeni oda görseli üretilirken aynı yol izlenir.
8. **Görsel, plan ve oda listesi birlikte ilerler.** Daire tipleri sayfasında gösterilen oda kat planında safran zeminle, listede kalın yazıyla işaretlenir.
9. **Girişte üç video kendiliğinden döner.** Akşam yamaç, park yolu ve salon. Üçü tek dosyada yumuşak geçişle birleşik, sonu başına bağlı; böylece telefonda video değiştirirken takılma olmaz. Telefon için ayrı dikey sürüm var. Video HTML içindeki `autoplay` ile, sayfa inerken başlar; altındaki sabit görsel videonun ilk karesidir. İlk denemede kamera kaydırmaya bağlıydı; gerçek telefonda donduğu için bırakıldı. Video açılamazsa (düşük güç modu, hareket azaltma) görsel kalır.
    Üst ve alttaki koyu geçiş, videonun en açık karesinde bile menü yazısına 4,5:1, başlığa 3:1 karşıtlık verir.
    Giriş sade tutulur: bir başlık, bir satır, bir düğme. Oynatma düğmesi ve sayaç yoktur.
10. **Hareket bilgi taşır.** Yaşam alanlarının görseli metinle birlikte değişir, rakamlar sayarak gelir, ilerleme çubukları dolar. Hareket azaltma tercihi açıksa sayfa ilk sahneyle düz görünür. Sıradaki olanakların yazısı %65 opaklıkta bekler; daha soluğu 4,5:1 karşıtlığı sağlamaz.
11. **Seçilen şey ekrana gelir.** Telefonda "Kat planını görün" düğmesi ve konum listesindeki yerler, plan ya da harita ekran dışındaysa sayfayı oraya kaydırır.
12. **Yatay telefonda ölçü küçülür.** Giriş ekrana sığsın diye başlık `--yazi-buyuk` olur; olanak görseli ekranın en çok yarısını kaplar, yazıyı örtmez.
13. **Yön: Akşam ışığı (23 Aralık 2026).** İki taslak karşılaştırıldı: açık zeminli "Orman defteri" ve koyu zeminli "Akşam ışığı". İkincisi seçildi. Neden: denetimde ana sayfa çok uzun, bölümler birbirinin aynısı ve yazı fazla nötr çıktı; büyük fotoğraf yalnızca girişteydi.
14. **Tek yazı ailesi kuralı kalktı.** Başlıklar Libre Caslon Display oldu; metin Manrope kaldı.
15. **Menü geniş ekranda da kapalı.** İlk ekran sade kalsın diye. Bedeli, iç sayfalara bir tık daha uzak olmaktır; Yaşam alanları, Daire tipleri ve Konum bölümlerindeki bağlantılar bunu karşılar.

## 12. Dosya düzeni

```
DESIGN.md
derle.mjs              sayfaları birleştirir: node derle.mjs
skills/                Claude için marka ve tasarım kuralları
kaynak/
  kalip.html           her sayfanın iskeleti
  veri.mjs             bütün rakamlar ve örnek değerler
  bolumler.mjs         veriden üretilen bölümler
  harita.mjs           konum haritasının çizimi
  gorseller.mjs        görsellerin alt metinleri
  simgeler.mjs         simge seti
  parcalar/            menüler, alt bilgi, talep formu ve paneli, logo
  sayfalar/            yalnızca sayfaya özgü içerik
  varlik/              degiskenler.css, ortak.css, bolumler.css
                       site.js, kaydirici.js, ana-sayfa.js, nedenler.js
                       daire/, dis/, video/, yazi/
                       simge.svg, simge-180.png, paylasim-aksam.jpg
site/                  yayımlanan sonuç (elle değiştirilmez)
```

## Vaziyet planı
Proje sayfasındaki plan `kaynak/vaziyet.mjs` ile çizilir ve konum haritasıyla aynı dili kullanır: mürekkep zemin, ağaçlı orman, taş renkli bloklar, safran seçim. Yanındaki liste konum listesiyle aynı bileşendir; seçilen yer planda çizilir, açılışta yürüyüş yolu seçilidir.

Ormanın üstüne gelen yazılar .5px (başlık ve büyük rakamlar .8–1px) kendi renginde kenarla bir kademe kalın görünür; koyu bölümlerde ve düğmelerde uygulanmaz.
