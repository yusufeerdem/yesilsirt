# Yeşilsırt Konutları tasarım sistemi

Yeşilsırt Konutları hayali bir projedir ve portföy çalışmasıdır. Bu dosya sitenin tek tasarım kaynağıdır: önce burası değişir, sonra kod.

## 1. Yön

Kurumsal güven, çağdaş mimarlık rahatlığı. Bilgi dolu ve düzenli; aynı zamanda sade, büyük görselli ve sakin.

- Rakam ve bilgi öne çıkar: m², oda sayısı, teslim tarihi, ilerleme yüzdesi.
- Tek yazı ailesi, tek ana renk, tek vurgu rengi.
- Ayırmak için gölge değil, ince çizgi ve zemin farkı kullanılır.

## 2. Sayfalar

| Sayfa | Dosya | Ziyaretçinin sorusu |
|---|---|---|
| Ana sayfa | `index.html` | Bu proje nedir, bana uygun mu? |
| Proje | `proje.html` | Nasıl bir yerde yaşayacağım? |
| Daire tipleri | `daire-tipleri.html` | Hangi daire, kaç m², ne kadar? |
| Şantiye durumu | `santiye-durumu.html` | İnşaat ne durumda? |
| Konum | `konum.html` | Nerede, neye yakın? |
| İletişim | `iletisim.html` | Kime, nasıl ulaşırım? |

Proje bilgi şeridi (4 kutu) Proje sayfasında, başlığın altındadır.

Ayrıca `404.html`: bulunmayan adreslerde görünür, ana sayfaya döndürür.

### Ana sayfanın bölüm sırası

1. Üst menü
2. Giriş: ekranı dolduran sessiz video, en çok 8 kelimelik başlık, bir satır yazı, bir ana düğme
3. Tanıtım filmi: ekrana gelince sessiz ve kendiliğinden başlar, başlatma düğmesi yoktur; sağ üstte yalnızca ses düğmesi. Filme dokunmak duraklatır. Telefonda da yataydır (rozetleri büyütülmüş sürüm, ekran genişliğinde). Altındaki düğme filmi tam ekran, sesli ve altyazı seçeneğiyle açar; dik telefonda orada dikey sürüm oynar. Hareket azaltma açıksa kendiliğinden başlamaz
4. Proje hakkında: solda görsel, sağda en çok iki kısa paragraf
5. Daire tipleri ve kat planları: süzgeç ve kartlar
6. Rakamlarla proje: 312, 6 blok, 22 dönüm, 2028
7. Sosyal olanaklar: 3 sütun, telefonda 2
8. Neden Yeşilsırt: 3 numaralı madde, her biri kanıtıyla (yeşil alan fotoğrafı ve 70 m², fiyat tablosu, şantiye özeti). Taş zemin; geniş ekranda sahne sabit kalır, kaydıkça kanıt değişir; telefonda kanıt üstte, metin altta. Komşu bölümler (olanaklar, şantiye) beyazdır
9. Şantiye durumu: blok blok ilerleme
10. Galeri
11. Konum: kodla çizilmiş harita ve yakın yerler
12. Talep formu
13. Alt bilgi

## 3. Renkler

| Değişken | Değer | Rol |
|---|---|---|
| `--murekkep` | `#1C2321` | Metin, koyu zemin |
| `--yosun` | `#3F5A48` | Ana düğme, bağlantı, seçili durum, "Planda" |
| `--yosun-koyu` | `#2F4537` | Ana düğmenin üzerine gelince |
| `--tas` | `#EEF0EC` | Sayfa zemini |
| `--beyaz` | `#FFFFFF` | Kart zemini, koyu zeminde metin |
| `--beton` | `#9AA19B` | Koyu zeminde ikincil metin, ince çizgi |
| `--beton-koyu` | `#59635C` | Açık zeminde ikincil metin |
| `--cizgi` | `rgba(28, 35, 33, .12)` | Kart kenarı, ayırıcı |
| `--cizgi-acik` | `rgba(255, 255, 255, .18)` | Koyu zeminde ayırıcı |
| `--safran` | `#E0A526` | Tek vurgu: kısa çizgi, aktif sayı, "Riskli". Metin rengi olmaz |
| `--kiremit` | `#B5452E` | Yalnızca hata ve "Gecikmiş" |

Metin karşıtlığı en az 4,5:1, büyük metin 3:1. Durum rengi her zaman yazıyla birlikte gösterilir.

## 4. Yazı

Manrope (değişken). Telefon ile geniş ekran arasında `clamp()` ile akışkan büyür.

| Değişken | Boyut | Satır | Kalınlık | Harf aralığı |
|---|---|---|---|---|
| `--yazi-ekran` | 44 → 88 px | 1,0 | 700 | -0,035em |
| `--yazi-buyuk` | 32 → 56 px | 1,05 | 700 | -0,03em |
| `--yazi-baslik` | 24 → 32 px | 1,15 | 700 | -0,02em |
| `--yazi-kucuk-baslik` | 19 → 22 px | 1,3 | 600 | -0,01em |
| `--yazi-govde` | 17 px | 1,65 | 400 | 0 |
| `--yazi-kucuk` | 14 px | 1,5 | 500 | 0 |
| `--yazi-rakam` | 40 → 64 px | 1,0 | 700 | -0,03em, eşit genişlikte rakam |

Satır en çok 68 karakter. Büyük harfli etiket ve iki yana yaslı metin yok; tek istisna logodaki YEŞİLSIRT yazısıdır (harf aralığı 0,14em).

## 5. Boşluk ve ızgara

- Ölçek: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px (`--b-4` … `--b-128`)
- Bölüm arası `--bolum`: telefonda 64, geniş ekranda 128 px
- İçerik genişliği en çok 1240 px; kenar telefonda 20, 760 px üstünde 56 px (sağdaki 48 px'lik "Bilgi alın" sekmesi içeriği örtmesin)
- 12 sütun, ara 24 px; kırılma noktaları 760 ve 1100 px

## 6. Şekil

- Köşe `--kose`: 6 px. `--kose-tam` (999 px) yalnızca yuvarlak ok ve menü düğmelerinde.
- Gölge yok.

## 7. Bileşenler

| Bileşen | Kural |
|---|---|
| Ana düğme | Yosun zemin, beyaz yazı, 600, 48 px yükseklik, yanlarda 24 px |
| İkincil düğme | Şeffaf zemin, 1 px mürekkep kenar; koyu zeminde beyaz kenar |
| Sessiz bağlantı | Altı çizili, üzerine gelince çizgi kalınlaşır, ok işareti yok |
| Alan | 48 px, 1 px çizgi, odakta yosun kenar, hata metni altında kiremit |
| Kart | Beyaz, 1 px çizgi, 24 px iç boşluk; üzerine gelince yalnızca görsel 1,03 büyür |
| Süzgeç | Metin düğmeleri, seçilinin altında 2 px yosun çizgi |
| İlerleme çubuğu | 8 px, yanında yüzde ve durum yazısı |

### Ortak parçalar

- **Üst menü:** 72 px, sabit. Ana sayfada girişin üstünde şeffaf; girişin sonuna gelince taş zemin ve ince alt çizgi. Diğer sayfalarda baştan taş zemin. 1100 px üstünde bağlantılar ve "Bilgi alın", altında "Menü" ve üç çizgi.
- **Telefon menüsü:** tam ekran mürekkep zemin, büyük sayfa adları, "Kapat". Esc kapatır, odak içeride kalır, kapanınca düğmeye döner.
- **Bilgi alın:** sağ kenarda dikey sekme, telefonda altta sabit düğme. Formu yan panelde açar.
- **Talep formu:** hatalar alanın altında yazılır, odak ilk hataya gider. Sonuç metni yalnızca "Mesajınız alındı". Gönderilirken düğme "Gönderiliyor" yazar; gönderilemezse neden düğmenin üstünde yazılır ve alanlar dolu kalır.
- **Alt bilgi:** mürekkep zemin; logo, kısa cümle, sayfa bağlantıları, satış ofisi saatleri, zorunlu not.

## 8. Erişilebilirlik ve hareket

- Klavye odağı her zaman görünür: 2 px çizgi, 2 px boşluk. Koyu zeminde safran, açık zeminde mürekkep.
- Dokunma alanı en az 44 px.
- Her sayfada "İçeriğe geç" bağlantısı ve tek `h1`.
- Hareket azaltma tercihi açıksa geçiş ve belirme yok.

## 9. Görseller

- Fotogerçekçi mimari render: orta yükseklikte bloklar, açık taş cephe, ahşap ayrıntı, geniş balkon, orman manzarası, doğal ışık. Tabela, logo, okunur yazı yok.
- Girişte 16:9 (telefonda 9:16), kartlarda 4:3. WebP; küçük 640 px, büyük 1152–1248 px, geniş akşam görünümü 1920 px.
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
10. **Hareket bilgi taşır.** Sosyal olanakların görseli metinle birlikte değişir, rakamlar sayarak gelir, ilerleme çubukları dolar. Hareket azaltma tercihi açıksa sayfa ilk sahneyle düz görünür. Sıradaki olanakların yazısı %65 opaklıkta bekler; daha soluğu 4,5:1 karşıtlığı sağlamaz.
11. **Seçilen şey ekrana gelir.** Telefonda "Kat planını görün" düğmesi ve konum listesindeki yerler, plan ya da harita ekran dışındaysa sayfayı oraya kaydırır.
12. **Yatay telefonda ölçü küçülür.** Giriş ekrana sığsın diye başlık `--yazi-buyuk` olur; olanak görseli ekranın en çok yarısını kaplar, yazıyı örtmez.

## 12. Dosya düzeni

```
DESIGN.md
derle.mjs              sayfaları birleştirir: node derle.mjs
skills/                Claude için marka ve tasarım kuralları
kaynak/
  kalip.html           her sayfanın iskeleti
  veri.mjs             bütün rakamlar ve örnek değerler
  bolumler.mjs         veriden üretilen bölümler
  gorseller.mjs        görsellerin alt metinleri
  simgeler.mjs         simge seti
  parcalar/            menüler, alt bilgi, talep formu ve paneli, logo
  sayfalar/            yalnızca sayfaya özgü içerik
  varlik/              degiskenler.css, ortak.css, bolumler.css
                       site.js, kaydirici.js, ana-sayfa.js
                       daire/, dis/, video/, yazi/
                       simge.svg, simge-180.png, paylasim.jpg
site/                  yayımlanan sonuç (elle değiştirilmez)
```
