# Yeşilsırt Konutları

Hayali bir konut projesi için hazırlanmış çok sayfalı tanıtım sitesi. Portföy çalışmasıdır; proje, yer adları ve rakamlar gerçek değildir. Görseller yapay zekâ ile üretilmiştir.

## Sayfalar

| Sayfa | Durum |
|---|---|
| Ana sayfa | Hazır |
| Proje | Hazır |
| Daire tipleri | Hazır |
| Şantiye durumu | Hazır |
| Konum | Hazır |
| İletişim | Hazır |

Cephe, yürüyüş yolu, oyun alanı ve spor salonu görselleri şimdilik koddan üretilmiş çizimlerdir.

## Öne çıkanlar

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

Komut `site/` klasörünü üretir. `site/index.html` dosyasını tarayıcıda açın.

## Klasörler

| Yol | İçerik |
|---|---|
| `DESIGN.md` | Tasarım sistemi ve alınan kararlar |
| `skills/` | Claude'un kullandığı marka ve tasarım kuralları |
| `kaynak/` | Sayfalar, ortak parçalar, veri, stil ve görseller |
| `araclar/` | Giriş çizimini üreten betik |
| `site/` | Derlenmiş site, elle değiştirilmez |

## Nasıl yapıldı

Kod Claude ile, daire görselleri Higgsfield ile üretildi. Kurallar önce `skills/` ve `DESIGN.md` içinde yazıldı, sayfalar bu kurallara göre kuruldu. Önce Fidan'ın salonu üretildi; diğer odalar bu görseli ya da ondan türeyenleri referans aldı, böylece bütün daireler aynı yapıdan görünüyor.
