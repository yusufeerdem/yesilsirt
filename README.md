# Yeşilsırt Konutları

Hayali bir konut projesi için hazırlanmış çok sayfalı tanıtım sitesi. Portföy çalışmasıdır; konum gerçek bir bölgedir (Çekmeköy, İstanbul), proje ve rakamlar hayalidir. Görseller yapay zekâ ile üretilmiştir.

**Canlı site:** https://yusufeerdem.github.io/yesilsirt/

## Sayfalar

| Sayfa | Durum |
|---|---|
| Ana sayfa | Hazır |
| Proje | Hazır |
| Daire tipleri | Hazır |
| Şantiye durumu | Hazır |
| Konum | Hazır |
| İletişim | Hazır |

## Öne çıkanlar

- **Videolu giriş:** Yamaç, park yolu ve salon sırayla, kesintisiz döner. Telefon için ayrı dikey sürüm yüklenir.
- **Oda oda gezilen daireler:** 4 daire tipi için 32 görsel. Görsel, kat planı ve oda listesi birlikte ilerler.
- **Tek veri kaynağı:** Fiyat, m², adet ve ilerleme bilgileri `kaynak/veri.mjs` dosyasından gelir.
- **Kodla çizilen kat planları:** Dış ölçülerin çarpımı dairenin net m² değerine eşittir.
- **Açık şantiye bilgisi:** Geciken bloğun nedeni ve yeni tarihi yazılır.
- **Erişilebilirlik:** Klavyeyle kullanım, görünür odak ve hareket azaltma tercihi desteklenir.

## Çalıştırma

Node.js 18 ya da üstü yeterlidir, paket kurulumu gerekmez.

```bash
node derle.mjs
```

Komut `site/` klasörünü üretir. `site/index.html` dosyasını tarayıcıda açın. Canlı site, bu klasörün kopyasını tutan `gh-pages` dalından yayımlanır.

## Klasörler

| Yol | İçerik |
|---|---|
| `DESIGN.md` | Tasarım sistemi ve alınan kararlar |
| `skills/` | Claude'un kullandığı marka ve tasarım kuralları |
| `kaynak/` | Sayfalar, ortak parçalar, veri, stil ve görseller |
| `site/` | Derlenmiş site, elle değiştirilmez |

## Nasıl yapıldı

Kod Claude ile, daire ve dış mekân görselleri ile giriş videoları Higgsfield ile üretildi. Kurallar önce `skills/` ve `DESIGN.md` içinde yazıldı, sayfalar bu kurallara göre kuruldu. Önce Fidan'ın salonu üretildi; diğer odalar bu görseli ya da ondan türeyenleri referans aldı, böylece bütün daireler aynı yapıdan görünüyor.

## Canlı veri (Vaziyet satış paneli)
Satış rakamları ve şantiye durumu [Vaziyet](https://github.com/yusufeerdem/vaziyet) panelinin veritabanından gelir.
- `kaynak/varlik/canli.mjs` hem derlemede hem tarayıcıda aynı çizimi kullanır. Sayfa açılınca ve açık kaldıkça dakikada bir yenilenir.
- Bağlantı yoksa `kaynak/veri.mjs` içindeki son kayıtlı değerler görünür. Panelde büyük bir değişiklik olunca bu dosya da güncellenip site yeniden derlenir.
- "Bilgi alın" formu talebi panele gönderir; doğrulama ve sıklık sınırı veritabanındaki `talep_gonder` işlevindedir. Gönderim başarısızsa "Mesajınız alındı" yazmaz.
- Koddaki anahtar yayımlanabilir anahtardır; ziyaretçi yalnızca toplamları ve şantiye durumunu okur, taleplerini göremez.
