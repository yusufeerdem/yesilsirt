// Veriden üretilen bölümler. Sayfada {{bolum:ad}} ile çağrılır.
import { tipler, satis, bloklar, toplamIlerleme, onaylandi, otopark, satisOfisi, yakinYerler, planlar, santiye, santiyeOnaylandi, guncelleme, iletisim } from './veri.mjs';
import { odaGorselleri, disGorseller } from './gorseller.mjs';
import { harita } from './harita.mjs';
import { vaziyet, vaziyetListesi } from './vaziyet.mjs';
import { simge } from './simgeler.mjs';
import { cizimler } from './varlik/canli.mjs';

const topla = (liste, alan) => liste.reduce((t, x) => t + x[alan], 0);
const sayi = (x) => x.toLocaleString('tr-TR');
const taslak = onaylandi ? '' : '<span class="taslak">Örnek değer, onay bekliyor</span>';
// Satış ve şantiye bölümleri tarayıcıda da yenilenir; çizimleri varlik/canli.mjs içindedir
const kayitli = { satis, toplam: toplamIlerleme, guncelleme, bloklar: bloklar.map((b) => ({ ...b, ...santiye[b.ad] })) };
const canli = Object.fromEntries(Object.entries(cizimler).map(([ad, ciz]) => [ad, () => ciz(kayitli)]));
const kisa = (ad) => ad.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, (h) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[h]);
const metre = (x) => String(x).replace('.', ',');
const oklar = (sinif = '') => `<div class="oklar${sinif}"><button class="ok" type="button" data-adim="-1" aria-label="Önceki görsel">${simge('geri')}</button><button class="ok" type="button" data-adim="1" aria-label="Sonraki görsel">${simge('ileri')}</button></div>`;

// Bir dairenin görselleri: oda sırası kat planındaki numarayla aynıdır, son görsel balkondur
const odalar = (t) => [...planlar[t.ad].odalar.map(([ad, , , en, boy]) => ({ ad, olcu: `${metre(en)} × ${metre(boy)} m`.replaceAll(' ', '\u00a0') })), { ad: 'Balkon', olcu: '' }]
  .map((o, i) => ({ ...o, dosya: `varlik/daire/${kisa(t.ad)}-${i + 1}`, alt: `${t.ad} ${t.oda}, ${o.ad.toLocaleLowerCase('tr')}: ${odaGorselleri[t.ad][i]}` }));
const foto = (o, boyutlar) => `<img src="${o.dosya}.webp" srcset="${o.dosya}-640.webp 640w, ${o.dosya}.webp 1152w" sizes="${boyutlar}" width="1152" height="864" alt="${o.alt}" loading="lazy">`;
export const disFoto = (ad, boyutlar = '(min-width: 1100px) 700px, 100vw', ek = '') => {
  const [en, boy, alt] = disGorseller[ad];
  return `<img src="varlik/dis/${ad}.webp" srcset="varlik/dis/${ad}-640.webp 640w, varlik/dis/${ad}.webp ${en}w" sizes="${boyutlar}" width="${en}" height="${boy}" alt="${alt}" loading="lazy"${ek}>`;
};
// Tam ekran fotoğraf: 1920 ve 2560 px büyütülmüş sürümleri de vardır. Telefonda yükseklik ekranı aştığı için genişliği 165vw sayılır
const tamEkranFoto = (html) => html.replace(/ srcset="([^"]+)"/, (_, l) => { const kok = l.match(/([^ ]+)-640\.webp/)[1]; return ` srcset="${l}, ${kok}-1920.webp 1920w, ${kok}-2560.webp 2560w"`; }).replace(/sizes="[^"]+"/, 'sizes="(max-width: 759px) 165vw, 100vw"');
const iki = (x) => String(x).padStart(2, '0');

function kapi([, x, y, en, boy, kenar, k]) {
  const g = .9;
  if (kenar === 'sol') return `<path class="bosluk" d="M${x} ${k}v${g}"/><path class="kanat" d="M${x} ${k}h${g}a${g} ${g} 0 0 1 ${-g} ${g}"/>`;
  if (!kenar) return '';
  const dy = kenar === 'alt' ? y + boy : y, yon = kenar === 'alt' ? -1 : 1;
  return `<path class="bosluk" d="M${k} ${dy}h${g}"/><path class="kanat" d="M${k} ${dy}v${yon * g}a${g} ${g} 0 0 ${yon < 0 ? 1 : 0} ${g} ${-yon * g}"/>`;
}
function plan(tip) {
  const { en, boy, balkon: [bx, be], giris, odalar } = planlar[tip.ad];
  const pencere = odalar.filter(([, , y, , b]) => y === 0 || y + b > boy - .01).filter(([ad]) => !/Antre/.test(ad))
    .map(([, x, y, e]) => `<path class="pencere" d="M${x + e * .28} ${y === 0 ? 0 : boy}h${e * .44}"/>`).join('');
  return `<svg class="plan" viewBox="-.6 -1.9 ${en + 1.2} ${boy + 2.5}" role="img" aria-label="${tip.ad} kat planı: ${odalar.map((o) => o[0]).join(', ')}, balkon">
<rect class="balkon" data-oda-no="${odalar.length}" x="${bx}" y="-1.4" width="${be}" height="1.4"/>
${odalar.map(([ad, x, y, e, b], i) => `<rect data-oda-no="${i}" class="oda${/Banyo|banyo|Çamaşır/.test(ad) ? ' islak' : ''}" x="${x}" y="${y}" width="${e}" height="${b}"/>`).join('')}
<rect class="dis" width="${en}" height="${boy}"/>${pencere}<path class="bosluk" d="M${tip.ad === 'Fidan' ? '1 6.5h1' : `0 ${giris - .5}v1`}"/>
${odalar.map(kapi).join('')}${odalar.map(([, x, y, e, b], i) => `<text x="${(x + e / 2).toFixed(2)}" y="${(y + b / 2).toFixed(2)}">${i + 1}</text>`).join('')}</svg>`;
}

const tur = { durak: 'Ulaşım', metro: 'Ulaşım', yol: 'Ulaşım', agac: 'Doğa', okul: 'Eğitim', carsi: 'Alışveriş', hastane: 'Sağlık' };
const yerSatiri = (y, i) => `<li><button type="button" data-yer="${i}" aria-pressed="false"><span class="yer-no">${i + 1}</span><span class="yer-adi"><b>${y.ad}</b><span>${tur[y.simge]}, ${y.sure}</span></span><span class="uzaklik">${y.uzaklik.replace(' ', '\u00a0')}</span></button></li>`;

// Sayfada {{tam:cephe}} ya da {{tam:sedir-11}}; {{hero:...}} ilk ekrandadır, hemen iner
export const tamFoto = (ad, hero = false) => {
  const [tip, no] = ad.split('-');
  const t = tipler.find((x) => kisa(x.ad) === tip);
  const html = tamEkranFoto(disGorseller[ad] ? disFoto(ad) : foto(odalar(t)[no - 1], ''));
  return hero ? html.replace('loading="lazy"', 'class="giris-gorsel" fetchpriority="high"') : html;
};

export const bolumler = {
  ...canli,
  // Daire tipleri sayfası: görsel, kat planı ve oda listesi birlikte ilerler
  tipSecimi: () => tipler.map((t) => `<li><a href="#${kisa(t.ad)}"><b>${t.ad}</b><span>${t.oda}, ${t.brut} m²</span></a></li>`).join(''),
  tipler: () => tipler.map((t, sira) => {
    const liste = odalar(t);
    return `<section class="bolum tip${sira % 2 ? ' koyu-zemin koyu' : ''}" id="${kisa(t.ad)}" data-kaydirici>
  <div class="kap genis">
    <div class="tip-basi"><h2>${t.ad} <span>${t.oda}</span></h2>
      <dl class="tip-rakam"><div><dt>Brüt</dt><dd>${t.brut} m²</dd></div><div><dt>Net</dt><dd>${t.net} m²</dd></div><div><dt>Adet</dt><dd>${t.adet}</dd></div><div><dt>Başlangıç fiyatı</dt><dd>₺${sayi(t.fiyat)}</dd></div></dl></div>
    <div class="tip-izgara">
      <div>
        <div class="kaydirma-alani"><div class="kaydirma" tabindex="0" role="group" aria-label="${t.ad} oda görselleri">${liste.map((o) => `<button class="kare" type="button" data-buyut data-ad="${o.ad}" data-olcu="${o.olcu}" aria-label="${o.ad}, tam ekran açın">${foto(o, '(min-width: 1100px) 66vw, 100vw')}</button>`).join('')}</div></div>
        <div class="galeri-alt"><p><span class="sayac"><b data-sira>01</b> / ${iki(liste.length)}</span><b data-gosterilen aria-live="polite">${liste[0].ad}</b> <span class="ikincil" data-gosterilen-olcu>${liste[0].olcu}</span></p>${oklar()}</div>
      </div>
      <div class="tip-plan">
        ${plan(t)}
        <ol class="oda-secimi">${liste.map((o, i) => `<li><button type="button" data-git="${i}" aria-current="${!i}"><span>${i < liste.length - 1 ? i + 1 : 'B'}</span>${o.ad}</button></li>`).join('')}</ol>
        <button class="dugme" type="button" data-ac="talep-paneli" data-tip="${t.ad}, ${t.oda}">${t.ad} için bilgi alın</button>
      </div>
    </div>
  </div>
</section>`;
  }).join('\n'),
  karsilastirma: () => `<table class="karsilastirma"><thead><tr><th scope="col">Tip</th>${tipler.map((t) => `<th scope="col">${t.ad}</th>`).join('')}</tr></thead><tbody>${[
    ['Oda', (t) => t.oda], ['Brüt', (t) => `${t.brut} m²`], ['Net', (t) => `${t.net} m²`], ['Banyo', (t) => planlar[t.ad].odalar.filter(([ad]) => /banyo/i.test(ad)).length],
    ['Mutfak', (t) => (planlar[t.ad].odalar.some(([ad]) => ad === 'Mutfak') ? 'Ayrı' : 'Salonda')], ['Çamaşır odası', (t) => (planlar[t.ad].odalar.some(([ad]) => ad === 'Çamaşır odası') ? 'Var' : 'Yok')],
    ['Adet', (t) => t.adet], ['Başlangıç, milyon ₺', (t) => (t.fiyat / 1e6).toFixed(2).replace('.', ',')],
  ].map(([ad, f]) => `<tr><th scope="row">${ad}</th>${tipler.map((t) => `<td>${f(t)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,

  // Proje sayfası
  dagilim: () => { const enCok = Math.max(...tipler.map((t) => t.adet)); return tipler.map((t) => `<li><span><b>${t.ad}</b> ${t.oda}</span><span class="cubuk"><span style="width:${t.adet / enCok * 100}%"></span></span><b>${t.adet}</b></li>`).join(''); },
  vaziyet,
  vaziyetYerleri: vaziyetListesi,

  // Şantiye durumu sayfası
  santiyeTaslak: () => (santiyeOnaylandi ? '' : '<span class="taslak">Örnek değer, onay bekliyor</span>'),
  // Ana sayfa: yaşam alanları sahnesi. Seçili alanın fotoğrafı görünür
  yasam: () => {
    const l = [['yamac', 'Orta bahçe', 'Altı bloğun arasında, ağaçlı ve çimenlik açık alan.'], ['yuruyus-yolu', 'Yürüyüş yolu', 'Çamların arasından, bankların önünden geçer.'], ['oyun-alani', 'Oyun alanı', 'Ahşap kule, salıncak ve denge parkuru.'], ['spor-salonu', 'Spor salonu', 'Koşu bantları ormana bakar.']];
    return `<div class="sahne-foto">${l.map(([g], i) => tamEkranFoto(disFoto(g, '', i ? '' : ' class="etkin"'))).join('')}</div><ul class="alanlar">${l.map(([, ad, m], i) => `<li${i ? '' : ' class="etkin"'}><button type="button" aria-pressed="${!i}">${ad}</button><p>${m}</p></li>`).join('')}</ul>`;
  },
  // Ana sayfa: her tip kendi kartında; fotoğraf, oda sayısı, alan ve başlangıç fiyatı
  tipKartlari: () => tipler.map((t, i) => `<a class="daire kutu" href="daire-tipleri.html#${kisa(t.ad)}"><span class="daire-foto">${foto(odalar(t)[[0, 0, 1, 1][i]], '(min-width: 1100px) 330px, (min-width: 620px) 50vw, 100vw')}</span><span class="daire-metin"><span class="daire-ad"><b>${t.ad}</b><span>${t.oda}</span></span><span class="daire-alan">${t.brut} m² brüt, ${t.net} m² net</span><span class="daire-fiyat"><small>Başlangıç fiyatı</small><strong>₺${sayi(t.fiyat)}</strong></span><span class="daire-git">Kat planını görün</span></span></a>`).join(''),
  balkonFoto: () => tamFoto('sedir-11'),
  haritaOzeti: () => harita(4),
  yerOzeti: () => yakinYerler.slice(0, 4).map(yerSatiri).join(''),

  // Neden Yeşilsırt: maddelerin kanıtları (şantiye özeti canli.mjs'deki santiye çizimidir)
  yesilFoto: () => disFoto('yuruyus-yolu', '(min-width: 1100px) 700px, 100vw'),
  fiyatlar: () => `<table aria-label="Daire tipleri, alanları ve başlangıç fiyatları"><thead><tr><th scope="col">Tip</th><th scope="col">Alan</th><th scope="col">Başlangıç fiyatı</th></tr></thead><tbody>${tipler.map((t) => `<tr><th scope="row">${t.ad} <span>${t.oda}</span></th><td>${t.brut} m² brüt <span>${t.net} m² net</span></td><td>₺${sayi(t.fiyat)}</td></tr>`).join('')}</tbody></table>`,

  galeri: () => {
    const oda = (tip, no) => ({ ...odalar(tipler[tip])[no - 1], tip: tipler[tip].ad });
    const ic = [oda(3, 2), oda(2, 1), oda(3, 4), oda(1, 7), oda(2, 3)];
    const g = [{ ad: 'Yamaç ve orta bahçe', kucuk: 'varlik/dis/yamac-640.webp', img: disFoto('yamac', '100vw') }, ...ic.map((o) => ({ ad: `${o.tip}, ${o.ad.toLocaleLowerCase('tr')}`, kucuk: `${o.dosya}-640.webp`, img: foto(o, '100vw') }))];
    return `<div data-kaydirici><div class="kaydirma" tabindex="0" role="group" aria-label="Galeri görselleri">${g.map((x) => `<button class="kare" type="button" data-buyut data-ad="${x.ad}" aria-label="${x.ad}, tam ekran açın">${x.img}</button>`).join('')}</div>
<div class="galeri-alt"><p><span class="sayac"><b data-sira>01</b> / ${iki(g.length)}</span><span data-gosterilen aria-live="polite">${g[0].ad}</span></p>${oklar()}</div>
<div class="onizleme">${g.map((x, i) => `<button type="button" data-git="${i}" aria-current="${!i}" aria-label="${x.ad}"><img src="${x.kucuk}" width="640" height="480" alt="" loading="lazy"></button>`).join('')}</div></div>`;
  },
  tamEkran: () => `<dialog class="tam-ekran koyu" id="tam-ekran" aria-label="Görsel, tam ekran"><div class="pencere-ust"><p data-buyuk-ad></p><button class="metin-dugme" type="button" data-kapat>Kapat ${simge('kapat')}</button></div><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" width="1152" height="864"><div class="galeri-alt"><span class="sayac"><b data-buyuk-sira></b></span>${oklar()}</div></dialog>`,

  harita: () => harita(yakinYerler.length),
  yerGruplari: () => [['Yürüyerek', 'yürüyüş'], ['Araçla', 'araçla']].map(([baslik, nasil]) => `<h3>${baslik}</h3><ol class="yerler">${yakinYerler.map((y, i) => (y.sure.includes(nasil) ? yerSatiri(y, i) : '')).join('')}</ol>`).join(''),
  ofisBilgisi: () => [['Adres', iletisim.adres], ['E-posta', iletisim.eposta], ...satisOfisi.map((s) => { const [gun, ...saat] = s.split(' '); return [gun, saat.join(' ')]; })].map(([ad, x]) => `<div><dt>${ad}</dt><dd>${x}</dd></div>`).join(''),
  sorular: () => {
    return [
      ['Daireler ne zaman teslim edilecek?', `<span data-canli="teslimCevabi">${canli.teslimCevabi()}</span> <a class="baglanti" href="santiye-durumu.html">Şantiye durumunu görün</a>`],
      ['Hangi bloklarda takvim kaydı?', `<span data-canli="kaymaCevabi">${canli.kaymaCevabi()}</span>`],
      ['Kaç daire satışta?', `<span data-canli="satis">${canli.satis()}</span>`],
      ['En küçük ve en büyük daire kaç m²?', `${tipler[0].ad} (${tipler[0].oda}) ${tipler[0].brut} m² brüt, ${tipler.at(-1).ad} (${tipler.at(-1).oda}) ${tipler.at(-1).brut} m² brüt. <a class="baglanti" href="daire-tipleri.html">Daireleri oda oda görün</a>`],
      ['Fiyatlar nereden başlıyor?', `${tipler.map((t) => `${t.ad} ₺${sayi(t.fiyat)}`).join(', ')}.`],
      ['Otopark var mı?', `Evet, ${otopark} araçlık kapalı otopark var.`],
    ].map(([s, c]) => `<details><summary>${s}</summary><p>${c}</p></details>`).join('');
  },
  taslak: () => taslak,
  kurum: () => `<p>${iletisim.adres}<br>${iletisim.eposta}</p><p class="kucuk ikincil">Geliştirici firma: ${iletisim.firma}</p>`,
  ofis: () => `${satisOfisi.join('<br>')}${taslak ? `<br>${taslak}` : ''}`,
};
