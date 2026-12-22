/* Satış rakamları ve şantiye durumu: çizim tek yerde.
   derle.mjs aynı işlevlerle kaynak/veri.mjs değerlerini sayfaya yazar (bağlantı yoksa bunlar görünür);
   tarayıcı Vaziyet satış panelinin veritabanından güncel değeri alıp data-canli taşıyan yerleri yeniler. */

const aylar = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const sinif = { Planda: 'planda', Riskli: 'riskli', 'Gecikmiş': 'gecikmis' };
const sayiSozu = ['Hiçbir', 'Bir', 'İki', 'Üç', 'Dört', 'Beş', 'Altı'];
const kacis = (m) => String(m ?? '').replace(/[&<>"']/g, (h) => `&#${h.charCodeAt(0)};`);
const ay = (t) => { const [yil, no] = t.split('-'); return `${aylar[no - 1]}\u00a0${yil}`; };
const sira = (t) => { const [yil, no] = t.split('-').map(Number); return (yil - 2027) * 12 + no; }; // Ocak 2027 = 1
const bitis = (b) => b.yeni ?? b.plan;
const sonBitis = (v) => v.bloklar.map(bitis).sort().at(-1);
const blokListesi = (l) => (l.length === 1 ? `${l[0]} blok` : `${l.slice(0, -1).join(', ')} ve ${l.at(-1)} blokları`);

// %54'ü, %60'ı, %62'si
const iyelik = (n) => {
  const ek = n === 100 ? 'ü' : n % 10 ? ['', 'i', 'si', 'ü', 'ü', 'i', 'sı', 'si', 'i', 'u'][n % 10] : ['ı', 'u', 'si', 'u', 'ı', 'si', 'ı', 'i', 'i', 'ı'][n / 10];
  return `%${n}'${ek}`;
};
const bulunma = (yil) => `${yil}'${{ 2027: 'de', 2028: 'de', 2029: 'da', 2030: 'da' }[yil] ?? 'de'}`;

// v: { satis, bloklar: [{ad, yuzde, durum, plan, yeni, yapilan, siradaki, neden, onlem}], toplam, guncelleme }
export const cizimler = {
  satis: (v) => `${v.satis.satista}\u00a0konut satışta, ${v.satis.rezerve}\u00a0konut rezerve, ${v.satis.satildi}\u00a0konut satıldı.`,
  ilerleme: (v) => `%${v.toplam}`,
  ilerlemeEki: (v) => iyelik(v.toplam),
  guncelleme: (v) => `Son güncelleme: ${v.guncelleme}`,
  santiye: (v) => v.bloklar.map((b) => `<li class="${sinif[b.durum]}"><strong>${b.ad} blok</strong><span class="cubuk"><span style="width:${b.yuzde}%"></span></span><span class="yuzde">%${b.yuzde}</span><span class="durum-yazisi">${b.durum}</span></li>`).join(''),
  santiyeCumlesi: (v) => {
    const l = (d) => v.bloklar.filter((b) => b.durum === d).map((b) => b.ad);
    const [planda, riskli, gecikmis] = ['Planda', 'Riskli', 'Gecikmiş'].map(l);
    if (planda.length === v.bloklar.length) return `${sayiSozu[planda.length]} blok da planda.`;
    return `${[planda.length && `${sayiSozu[planda.length]} blok planda`, riskli.length && `${blokListesi(riskli)} riskli`, gecikmis.length && `${blokListesi(gecikmis)} gecikmiş durumda`].filter(Boolean).join(', ')}.`;
  },
  kuleler: (v) => v.bloklar.map((b) => `<li class="${sinif[b.durum]}"><a href="#blok-${b.ad.toLowerCase()}"><span class="kule"><span style="height:${b.yuzde}%"></span><b>${b.ad}</b></span><strong>%${b.yuzde}</strong><span class="durum-yazisi">${b.durum}</span></a></li>`).join(''),
  santiyeOzeti: (v) => ['Planda', 'Riskli', 'Gecikmiş'].map((d) => { const l = v.bloklar.filter((b) => b.durum === d).map((b) => b.ad); return `<div class="${sinif[d]}"><dt class="durum-yazisi">${d}</dt><dd>${l.length} blok</dd><dd class="kucuk ikincil">${l.join(', ')}</dd></div>`; }).join(''),
  bitisTakvimi: (v) => [...v.bloklar].sort((a, b) => sira(bitis(a)) - sira(bitis(b))).map((b) => {
    const en = (n) => (Math.max(0, Math.min(24, n)) / 24 * 100).toFixed(2), kayma = b.yeni ? sira(b.yeni) - sira(b.plan) : 0;
    return `<li class="${sinif[b.durum]}"><b>${b.ad} blok</b><span class="takvim-yolu" aria-hidden="true"><span class="ilk" style="width:${en(sira(b.plan))}%"></span>${kayma > 0 ? `<span class="ek" style="width:${en(Math.min(kayma, 24 - sira(b.plan)))}%"></span>` : ''}</span><span>${ay(bitis(b))}${kayma > 0 ? `<small>${kayma} ay sonraya kaydı</small>` : ''}</span></li>`;
  }).join(''),
  sonBlok: (v) => { const [yil, no] = sonBitis(v).split('-'); return `Altı blok aynı anda başladı. Son blok ${aylar[no - 1]} ${bulunma(yil)} bitiyor${yil <= '2028' ? ', 2028 teslim planı değişmiyor' : ''}.`; },
  blokAyrintilari: (v) => v.bloklar.map((b) => `<article class="blok-ayrinti ${sinif[b.durum]}" id="blok-${b.ad.toLowerCase()}">
  <header><h3>${b.ad} blok</h3><span class="durum-yazisi">${b.durum}</span><strong class="yuzde">%${b.yuzde}</strong><span class="cubuk"><span style="width:${b.yuzde}%"></span></span></header>
  <div class="blok-metin"><h4>Yapılanlar</h4><p>${kacis(b.yapilan)}</p><h4>Sıradaki iş</h4><p>${kacis(b.siradaki)}</p>${b.neden ? `<div class="neden"><h4>${b.durum === 'Riskli' ? 'Neden riskli' : 'Neden gecikti'}</h4><p>${kacis(b.neden)}</p>${b.onlem ? `<h4>Ne yapıyoruz</h4><p>${kacis(b.onlem)}</p>` : ''}</div>` : ''}</div>
  <dl><div><dt>${b.yeni ? 'İlk plan' : 'Tahmini bitiş'}</dt><dd>${b.yeni ? `<s>${ay(b.plan)}</s>` : ay(b.plan)}</dd></div>${b.yeni ? `<div><dt>Yeni tahmini bitiş</dt><dd>${ay(b.yeni)}</dd></div>` : ''}</dl>
</article>`).join('\n'),
  teslimCevabi: (v) => `Planlanan teslim 2028. Son bloğun tahmini bitişi ${ay(sonBitis(v))}.`,
  kaymaCevabi: (v) => {
    const kayan = v.bloklar.filter((b) => b.yeni), kalan = v.bloklar.filter((b) => !b.yeni);
    if (!kayan.length) return 'Hiçbir blokta takvim kaymadı.';
    return `${kayan.map((b) => `${b.ad} blok ${ay(b.plan)} yerine ${ay(b.yeni)}`).join(', ')} tarihinde bitecek.${kalan.length && kalan.every((b) => b.durum === 'Planda') ? ` Diğer ${sayiSozu[kalan.length].toLocaleLowerCase('tr')} blok planda.` : ''}`;
  },
};

if (typeof document !== 'undefined') {
  // Yayımlanabilir anahtar: tarayıcıda görünmesi normaldir, izinleri veritabanındaki kurallar belirler
  const adres = 'https://zvwrbqfsudbuxuanukaw.supabase.co/rest/v1/';
  const apikey = 'sb_publishable_HvP9NF3n00T6vblri2Sh2Q_g5-Tr9JS';
  const durumlar = { planda: 'Planda', riskli: 'Riskli', gecikmis: 'Gecikmiş' };
  const iste = async (yol, secenek = {}) => {
    const denetim = new AbortController();
    const sure = setTimeout(() => denetim.abort(), 10000);
    try {
      return await fetch(adres + yol, { ...secenek, headers: { apikey, 'Content-Type': 'application/json' }, signal: denetim.signal });
    } finally { clearTimeout(sure); }
  };
  const oku = async (yol) => { const y = await iste(yol); if (!y.ok) throw new Error(y.status); return y.json(); };

  const yerler = [...document.querySelectorAll('[data-canli]')];
  const yenile = async () => {
    if (document.hidden) return;
    try {
      const [ozet, bloklar] = await Promise.all([
        oku('satis_ozeti?proje=eq.yesilsirt&select=durum,adet'),
        oku('bloklar?proje=eq.yesilsirt&order=kod'),
      ]);
      if (!ozet.length || !bloklar.length) return;
      const satis = { satista: 0, rezerve: 0, satildi: 0 };
      ozet.forEach((o) => { satis[o.durum] += o.adet; });
      const v = {
        satis,
        toplam: Math.round(bloklar.reduce((t, b) => t + b.ilerleme, 0) / bloklar.length),
        guncelleme: new Date(bloklar.map((b) => b.guncelleme).sort().at(-1)).toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long', year: 'numeric' }),
        bloklar: bloklar.map((b) => ({ ad: b.kod, yuzde: b.ilerleme, durum: durumlar[b.durum], plan: b.plan_bitis.slice(0, 7), yeni: b.yeni_bitis?.slice(0, 7), yapilan: b.yapilan, siradaki: b.siradaki, neden: b.neden, onlem: b.onlem })),
      };
      const kalip = document.createElement('template');
      yerler.forEach((yer) => {
        kalip.innerHTML = cizimler[yer.dataset.canli](v);
        if (kalip.innerHTML !== yer.innerHTML) yer.replaceChildren(kalip.content);
      });
      document.documentElement.dataset.canliVeri = 'guncel';
    } catch { /* bağlantı yok: sayfadaki son kayıtlı değerler kalır */ }
  };
  if (yerler.length) {
    yenile();
    setInterval(yenile, 60000);
    document.addEventListener('visibilitychange', yenile);
  }

  // Talep formu (site.js çağırır). Dönen değer: '' gönderildi, yoksa kullanıcıya gösterilecek ileti
  const tipler = { Fidan: 'fidan', 'Çınar': 'cinar', 'Meşe': 'mese', Sedir: 'sedir' };
  window.talepGonder = async (f) => {
    try {
      const y = await iste('rpc/talep_gonder', { method: 'POST', body: JSON.stringify({
        p_proje: 'yesilsirt', p_ad: f.ad, p_telefon: f.telefon, p_eposta: f.eposta, p_tip: tipler[f.tip.split(',')[0]] ?? null,
        p_mesaj: f.mesaj, p_izin: f.izin === 'on', p_haber: f.haber === 'on',
      }) });
      if (y.ok) return '';
      const hata = await y.json().catch(() => ({}));
      if (hata.code === 'P0001') return hata.message;
    } catch { /* aşağıdaki ileti gösterilir */ }
    return 'Talebiniz gönderilemedi. Bağlantınızı kontrol edip yeniden deneyin.';
  };
}
