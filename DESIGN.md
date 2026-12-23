# Yeşilsırt Konutları tasarım sistemi

Yeşilsırt Konutları hayali bir projedir ve portföy çalışmasıdır. Bu dosya sitenin tek tasarım kaynağıdır: önce burası değişir, sonra kod.

## 1. Yön

**Çam ve taş.** Derin çam yeşili ile açık taş zemin dönüşümlü gelir; bilgi beyaz kartta, fotoğraf çerçevede durur. Sakin, ince ve düzenli. (Önceki yön "Akşam ışığı" dizüstü ekranında kaba ve düz durduğu için bırakıldı.)

- **Her bölüm ne olduğunu söyler:** başlığın üstünde pirinç çizgili küçük ad ("Daire tipleri", "Konum").
- **Yazı zeminde yüzmez:** liste, tablo ve form kartın içindedir.
- **Fotoğraf kenara yapışmaz, ekranı tek başına kaplamaz:** 20 px köşeli çerçevededir, yanında ya da üstünde ne olduğunu anlatan kısa metin bulunur. Tek istisna sayfa girişleridir.
- **Bir bölüm bir ekrana sığar:** ölçü 1536×730 dizüstü ekranıdır.
- Tek yazı ailesi: Oswald. Başlık ve gövde 400, vurgu 500.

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

| Sıra | Bölüm | Zemin | İçerik |
|---|---|---|---|
| 1 | Giriş | Video | Slogan, bir satır, düğme; alt kenara binen künye kartı (312, 6, 22, 2028) |
| 2 | Proje | Taş | Solda film, sağda başlık, metin, inşaat yüzdesi |
| 3 | Yaşam alanları | Çam | Solda başlık ve dört ad, sağda seçilenin kısa videosu; süre çizgisi adın altında dolar |
| 4 | Daire tipleri | Taş | Dört kart: fotoğraf, ad, oda, m², başlangıç fiyatı, "Kat planını görün" |
| 5 | Balkonlar | Taş | Solda metin ve bağlantı, sağda kat planından balkona kısa video |
| 6 | Konum | Taş | Solda harita, sağda başlığı ve listesiyle kart |
| 7 | Bilgi alın | Çam | Satış ofisi bilgisi ve form kartı |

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

Aynı dili konuşur: fotoğraflı ya da çam zeminli giriş (en çok 640 px), küçük bölüm adı, başlık, kart ve çerçeveler. Açık bölümlerin dibinde ladin ormanı yükselir ve yukarı doğru silinir (`data-orman` yazan bölümde, sayfada bir ya da iki kez; `araclar/orman_doku.c` ve `.py` çizer, `derle.mjs` ekler); yazının arkasına girmez.

| Sayfa | Giriş | Bölümler (zemin) |
|---|---|---|
| Proje | Cephe fotoğrafı | Rakamlar ve tip dağılımı (mürekkep), vaziyet planı (taş), yarım sayfa balkon (mürekkep), Neden Yeşilsırt (taş), sosyal olanaklar (mürekkep), yarım sayfa salon (taş), galeri (mürekkep) |
| Daire tipleri | Sedir salonu; altında dört tipe giden adlar | Fidan (taş), Çınar (mürekkep), Meşe (taş), Sedir (mürekkep), malzeme (taş), karşılaştırma (mürekkep) |
| Şantiye durumu | Fotoğrafsız koyu giriş: yüzde ve altı blok kulesi | Bitiş takvimi (taş), blok blok durum (mürekkep), durumların anlamı (taş) |
| Konum | Akşam görünümü | Harita ve yerler (taş), yarım sayfa yamaç (mürekkep), satış ofisi (taş) |
| İletişim | Fotoğrafsız koyu giriş: başlık, form, satış ofisi | Sık sorulanlar (taş) |

- Fotoğraflı giriş ekranın %76'sı, en çok 640 px'tir; başlık `--yazi-buyuk` × 1,2, altında bilgi satırı.
- Malzemeler renk kutusuyla değil, daire fotoğraflarından kesilen gerçek ayrıntılarla gösterilir.
- Şantiye fotoğrafı yoktur, yerine kuleler kullanılır.

## 3. Renkler

| Değişken | Değer | Rol |
|---|---|---|
| `--murekkep` | `#12322A` | Ana sayfanın ağırlıklı zemini; açık zeminde metin |
| `--yosun` | `#2B5C48` | Açık zeminde ana düğme, bağlantı, seçili durum; "Planda". Mürekkep üstünde düğme olarak yalnızca telefondaki sabit "Bilgi alın" ve filmin ses düğmesi |
| `--yosun-koyu` | `#1F4838` | Ana düğmenin üzerine gelince |
| `--tas` | `#F3F4EF` | Açık bölümlerin zemini |
| `--beyaz` | `#FFFFFF` | Koyu zeminde metin ve ana düğme; form alanı, harita ve plan yüzeyi |
| `--beton` | `#A3B0A8` | Koyu zeminde ikincil metin, ince çizgi |
| `--beton-koyu` | `#4A5B53` | Açık zeminde ikincil metin |
| `--cizgi` | `rgba(18, 50, 42, .13)` | Kart kenarı, ayırıcı |
| `--cizgi-acik` | `rgba(255, 255, 255, .18)` | Koyu zeminde ayırıcı |
| `--safran` | `#E0A526` | Tek vurgu: seçili olanın üstündeki 2 px çizgi, "Riskli". Metin rengi olmaz |
| `--kiremit` | `#B5452E` | Yalnızca hata ve "Gecikmiş" |
| `--pirinc` / `--pirinc-acik` | `#86632C` / `#D8BC8A` | Bölümün küçük adı ve çizgisi; açık / koyu zeminde |
| `--yosun-acik` | `#7FA58C` | Mürekkep üstünde "Planda" çubuğu ve kulesi |
| `--kiremit-acik` | `#DB7861` | Mürekkep üstünde "Gecikmiş" |

Metin karşıtlığı en az 4,5:1, büyük metin 3:1. Durum rengi her zaman yazıyla birlikte gösterilir.

Fotoğraf üstündeki yazının altında mürekkebe inen koyu perde bulunur. Perde süs değildir; yalnızca yazının okunması için, yalnızca yazının olduğu yerde kullanılır. Yazısız fotoğrafa perde konmaz.

## 4. Yazı

| Aile | Değişken | Nerede |
|---|---|---|
| Oswald (400) | `--aile-baslik` | Başlıklar, daire ve alan adları, büyük rakamlar |
| Oswald (değişken, 400 ve 500) | `--aile` | Gövde, menü, düğme, form, tablo, fiyat |

| Değişken | Telefon → dizüstü → geniş | Satır |
|---|---|---|
| `--yazi-ekran` | 45 → 82 → 84 px | 1,08 |
| `--yazi-buyuk` | 32 → 51 → 54 px | 1,12 |
| `--yazi-baslik` | 26 → 36 → 38 px | 1,18 |
| `--yazi-rakam` | 36 → 52 px | 1,1 |
| `--yazi-govde` | 18 px | 1,6 |

Başlık cümle düzenindedir, sonunda nokta yoktur (ana sayfa sloganı dışında). Büyük harfli etiket yok; tek istisna logodaki YEŞİLSIRT.

## 5. Boşluk ve ızgara

- Ölçek: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px
- Bölüm arası `--bolum`: 64 → 112 px; içerik en çok 1360 px (`--genis`), üst menü de aynı hizadadır
- Kırılma noktaları 760 ve 1100 px

## 6. Şekil

- `--kose` 10 px düğme ve alan; `--kose-buyuk` 20 px kart ve fotoğraf çerçevesi
- `--golge`: beyaz kart ve çerçevede yumuşak, geniş ve soluk tek gölge
- Çam zeminde sağ üstten gelen hafif ışık; düz renk değildir

## 7. Bileşenler

| Bileşen | Kural |
|---|---|
| Ana düğme, açık zemin | Yosun zemin, beyaz yazı, 500, 52 px yükseklik, yanlarda 28 px |
| Ana düğme, koyu zemin | Beyaz zemin, mürekkep yazı, aynı ölçü; üzerine gelince taş |
| Yaşam alanları sahnesi | Solda dört ad, sağda çerçeveli kısa video (telefonda üstte). Seçilinin altında safran çizgi süreyi gösterir: Orta bahçe 10, ötekiler 6 saniye; ötekiler %68 opaklık. Ada dokununca o alan açılır ve 10 saniye kalır. Videoya dokunmak ya da klavye odağı bekletir |
| Kısa video | Sessiz, düğmesiz, 1280×720, en çok 3 MB. Ekrana 300 px kala iner, ekrandayken oynar, çıkınca durur; sahnede aynı anda tek video çalışır. Altında ilk karesi durur. Hareket azaltma ya da veri tasarrufu açıksa yalnızca o kare görünür |
| Bölüm başı | Solda `--yazi-buyuk` başlık, sağda en çok iki cümle ve bir bağlantı; telefonda alt alta |
| Fotoğraflı kart | Tek kartta bir yanda fotoğraf, bir yanda küçük ad, başlık ve kısa metin; telefonda fotoğraf üstte |
| Konum haritası | Gerçek harita: Leaflet ve OpenStreetMap (`kaynak/varlik/konum-harita.js`), renkleri hafifçe soldurulmuş. Seçilen yerin gerçek yolu safran çizilir; açılışta kent ormanı seçilidir. Altında "Temsili konum" notu kalır |
| Yer listesi | Haritadakiyle aynı numara yuvarlak içinde, ad, altında tür ve süre, sağda büyük uzaklık; seçilinin üstünde safran çizgi |
| Bilgi satırı | Girişte sloganın altında: ince açık çizgi, solda bir satır yazı, sağda düğme |
| İkincil düğme | Şeffaf zemin, 1 px mürekkep kenar; koyu zeminde beyaz kenar |
| Sessiz bağlantı | Altı çizili, üzerine gelince çizgi kalınlaşır, ok işareti yok |
| Alan | 48 px, 1 px çizgi, odakta yosun kenar, hata metni altında kiremit |
| Kart | Beyaz, 1 px çizgi, 24 px iç boşluk; üzerine gelince yalnızca görsel 1,03 büyür |
| Süzgeç | Metin düğmeleri, seçilinin altında 2 px yosun çizgi |
| İlerleme çubuğu | 8 px, yanında yüzde ve durum yazısı |

### Ortak parçalar

- **Üst menü:** logo solda. 1000 px ve üstünde sayfa adları sağda açık ve yan yana, en sağda ince kenarlı "Bilgi alın"; bulunulan sayfanın altında safran çizgi. Daha dar ekranda yerlerine "Menü" düğmesi gelir. Girişin üstünde şeffaf ve 104 px; kaydırınca 72 px, mürekkep zemin ve ince açık alt çizgi. Şantiye durumu ve İletişim'de baştan mürekkep zemin.
- **Açılan menü:** yalnızca telefon ve tablette; tam ekran mürekkep zemin, Oswald ile 26–44 px sayfa adları, "Kapat". Esc kapatır, odak içeride kalır, kapanınca düğmeye döner.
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
5. **Kat planları orantılı.** Planlar ölçülerden çizilir; dış ölçülerin çarpımı net m² değerine eşittir. Odalar numaralıdır, adları altta yazar; böylece telefonda da okunur.
6. **Dış mekân tek yapıdan türedi.** Cephe, balkon görsellerini referans aldı; yamaç, yürüyüş yolu, oyun alanı, spor salonu ve giriş de cepheyi. Kat planı ve vaziyet planı ölçülü 3B görseldir.
7. **Oda görselleri tek ana görselden türedi.** Fidan'ın salonu malzemeyi belirledi; diğer 31 görsel onu ya da ondan türeyen odaları referans aldı. Ortak malzemeler: mat meşe zemin ve kapı, yosun yeşili kapak, açık bej taş, mat siyah doğrama, ormana bakan ön cephe. Yeni oda görseli üretilirken aynı yol izlenir.
8. **Görsel, plan ve oda listesi birlikte ilerler.** Daire tipleri sayfasında gösterilen oda kat planında safran zeminle, listede kalın yazıyla işaretlenir.
9. **Girişte üç video kendiliğinden döner.** Akşam yamaç, park yolu ve salon. Üçü tek dosyada yumuşak geçişle birleşik, sonu başına bağlı; böylece telefonda video değiştirirken takılma olmaz. Telefon için ayrı dikey sürüm var. Video HTML içindeki `autoplay` ile, sayfa inerken başlar; altındaki sabit görsel videonun ilk karesidir. İlk denemede kamera kaydırmaya bağlıydı; gerçek telefonda donduğu için bırakıldı. Video açılamazsa (düşük güç modu, hareket azaltma) görsel kalır.
    Üst ve alttaki koyu geçiş, videonun en açık karesinde bile menü yazısına 4,5:1, başlığa 3:1 karşıtlık verir.
    Giriş sade tutulur: bir başlık, bir satır, bir düğme. Oynatma düğmesi ve sayaç yoktur.
10. **Hareket bilgi taşır.** Yaşam alanlarının görseli metinle birlikte değişir, rakamlar sayarak gelir, ilerleme çubukları dolar. Hareket azaltma tercihi açıksa sayfa ilk sahneyle düz görünür. Sıradaki olanakların yazısı %65 opaklıkta bekler; daha soluğu 4,5:1 karşıtlığı sağlamaz.
11. **Seçilen şey ekrana gelir.** Telefonda "Kat planını görün" düğmesi ve konum listesindeki yerler, plan ya da harita ekran dışındaysa sayfayı oraya kaydırır.
12. **Yatay telefonda ölçü küçülür.** Giriş ekrana sığsın diye başlık `--yazi-buyuk` olur; olanak görseli ekranın en çok yarısını kaplar, yazıyı örtmez.
13. **Yön: Akşam ışığı (23 Aralık 2026).** İki taslak karşılaştırıldı: açık zeminli "Orman defteri" ve koyu zeminli "Akşam ışığı". İkincisi seçildi. Neden: denetimde ana sayfa çok uzun, bölümler birbirinin aynısı ve yazı fazla nötr çıktı; büyük fotoğraf yalnızca girişteydi.
14. **Yön: Çam ve taş (23 Aralık 2026).** "Akşam ışığı" dizüstünde kaba, düz ve açıklamasız kaldı. Kart, çerçeve, bölüm adı ve çam yeşili zemin geldi; başlıklar önce Gilda Display ile denendi.
15. **Tek yazı tipi: Oswald (23 Aralık 2026).** Bütün sitede Oswald kullanılır. Dar bir yazı olduğu için gövde 18, küçük yazı 15 px oldu, eksi harf aralığı kaldırıldı.
16. **Giriş videosunun ilk sahnesi (23 Aralık 2026).** Tek sıra bloklar yerine havadan görünümün akşam hâli geldi; altı blok her görselde parkın çevresinde.
17. **Kat planları üç boyutlu (23 Aralık 2026).** Yukarıdan bakılan, mobilyalı görseller `araclar/kat_plani.py` ile Blender'da ücretsiz çizilir; ölçü `kaynak/veri.mjs`, eşya düzeni oda fotoğraflarından gelir (`araclar/kat_plani_esya.py`). Ardından `araclar/plan_yerlestir.py` çalışır. Plandaki odaya dokununca fotoğrafı açılır; köşedeki düğme planı büyütür.
18. **Gerçek konum (23 Aralık 2026).** Hayali Kuzeykent yerine İstanbul, Çekmeköy; Numan Caddesi üstünde boş bir yamaç. Uzaklık ve yol çizgileri OpenStreetMap yol verisinden (`araclar/konum_verisi.py`). Proje hayali kaldığı için haritanın altında satılık konut olmadığı yazar.
19. **Bilgisayarda menü açık (23 Aralık 2026).** Önce her ekranda kapalıydı; sayfalar ilk bakışta görünsün diye üstte yan yana dizildi, logo sola alındı.

20. **Kısa videolar (23 Aralık 2026).** Sitedeki fotoğraflardan kredi harcamadan yapıldı: derinlik haritasıyla kamera hareketi, gündüz ve akşam görünümünün üst üste bindirilmesi, 3B kat planına yaklaşma. Yeni görüntü üretilmediği için yapı ve malzeme sitedekiyle aynıdır.

## 12. Dosya düzeni

```
DESIGN.md
derle.mjs              sayfaları birleştirir: node derle.mjs
skills/                Claude için marka ve tasarım kuralları
kaynak/
  kalip.html           her sayfanın iskeleti
  veri.mjs             bütün rakamlar ve örnek değerler
  bolumler.mjs         veriden üretilen bölümler
  harita.mjs           konum haritasının kutusu, çizim yardımcıları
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
Proje sayfasındaki plan yatık kuş bakışı 3B görseldir (`araclar/vaziyet_olcu.mjs`, ardından `araclar/vaziyet_3b.py`; ücretsiz, Blender). Ölçüler `kaynak/vaziyet.mjs` içindedir. Üstündeki SVG yalnızca blok harflerini, numaraları ve safran seçimi çizer; açılışta yürüyüş yolu seçilidir. Yerleşim değişirse önce ölçü, sonra görsel yenilenir ve görselin dosya adı değiştirilir.
