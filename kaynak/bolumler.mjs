// Veriden üretilen bölümler. Sayfada {{bolum:ad}} ile çağrılır.
import { tipler, satis, bloklar, toplamIlerleme, onaylandi, otopark, satisOfisi, yakinYerler, planlar, kunye, vaziyetYerleri, santiye, santiyeOnaylandi, guncelleme, iletisim } from './veri.mjs';
import { odaGorselleri, disGorseller } from './gorseller.mjs';
import { simge } from './simgeler.mjs';

const topla = (liste, alan) => liste.reduce((t, x) => t + x[alan], 0);
const sayi = (x) => x.toLocaleString('tr-TR');
const taslak = onaylandi ? '' : '<span class="taslak">Örnek değer, onay bekliyor</span>';
const durumSinifi = { Planda: 'planda', Riskli: 'riskli', 'Gecikmiş': 'gecikmis' };
const aylar = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const ay = (t) => { const [yil, no] = t.split('-'); return `${aylar[no - 1]}\u00a0${yil}`; };
const aySirasi = (t) => { const [yil, no] = t.split('-').map(Number); return (yil - 2027) * 12 + no; }; // Ocak 2027 = 1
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

export const bolumler = {
  serit: () => [
    ['alan', 'Toplam inşaat alanı', '51.434 m²'],
    ['konut', 'Konut sayısı', `${topla(tipler, 'adet')} konut`],
    ['plan', 'Daire tipleri', `${tipler[0].oda}'den ${tipler.at(-1).oda}'e`],
    ['otopark', 'Kapalı otopark', `${otopark} araç`, taslak],
  ].map(([s, ad, deger, ek = '']) => `<div>${simge(s)}<dt>${ad}</dt><dd>${deger}</dd>${ek}</div>`).join(''),

  satis: () => `${satis.satista} konut satışta, ${satis.rezerve} konut rezerve, ${satis.satildi} konut satıldı.`,

  suzgec: () => ['Tümü', ...tipler.map((t) => t.oda)].map((o, i) => `<button type="button" aria-pressed="${!i}" data-oda="${i ? o : ''}">${o}</button>`).join(''),

  // Ana sayfadaki kısa kartlar: oda görselleri, son karede kat planı
  daireler: () => tipler.map((t) => {
    const liste = odalar(t).sort((a, b) => b.ad.startsWith('Salon') - a.ad.startsWith('Salon'));
    return `<article class="kart daire" data-oda="${t.oda}" data-kaydirici>
  <div class="kaydirma-alani"><div class="kaydirma" tabindex="0" role="group" aria-label="${t.ad} oda görselleri">${liste.map((o) => `<button class="kare" type="button" data-buyut data-ad="${o.ad}" aria-label="${o.ad}, tam ekran açın">${foto(o, '(min-width: 760px) 50vw, 100vw')}</button>`).join('')}<div class="kare plan-karesi" data-ad="Kat planı">${plan(t)}</div></div></div>
  <div class="galeri-alt"><p><span class="sayac"><b data-sira>01</b> / ${iki(liste.length + 1)}</span><span data-gosterilen>${liste[0].ad}</span></p>${oklar()}</div>
  <div class="daire-bilgi">
    <h3>${t.ad} <span>${t.oda}</span></h3>
    <dl><div><dt>Brüt</dt><dd>${t.brut} m²</dd></div><div><dt>Net</dt><dd>${t.net} m²</dd></div><div><dt>Adet</dt><dd>${t.adet}</dd></div><div><dt>Başlangıç fiyatı</dt><dd>₺${sayi(t.fiyat)}</dd></div></dl>
    <div class="dugmeler"><button class="dugme ikincil-dugme" type="button" data-git="${liste.length}">Kat planını görün</button><a class="baglanti" href="daire-tipleri.html#${kisa(t.ad)}">${t.ad} dairesini inceleyin</a></div>
  </div>
</article>`;
  }).join('\n'),

  // Daire tipleri sayfası: görsel, kat planı ve oda listesi birlikte ilerler
  tipSecimi: () => tipler.map((t) => `<li><a href="#${kisa(t.ad)}"><b>${t.ad}</b><span>${t.oda}, ${t.brut} m²</span></a></li>`).join(''),
  tipler: () => tipler.map((t, sira) => {
    const liste = odalar(t);
    return `<section class="bolum tip${sira % 2 ? '' : ' beyaz-zemin'}" id="${kisa(t.ad)}" data-kaydirici>
  <div class="kap">
    <div class="tip-basi"><h2>${t.ad} <span>${t.oda}</span></h2>
      <dl class="tip-rakam"><div><dt>Brüt</dt><dd>${t.brut} m²</dd></div><div><dt>Net</dt><dd>${t.net} m²</dd></div><div><dt>Adet</dt><dd>${t.adet}</dd></div><div><dt>Başlangıç fiyatı</dt><dd>₺${sayi(t.fiyat)}</dd></div></dl></div>
    <div class="tip-izgara">
      <div>
        <div class="kaydirma-alani"><div class="kaydirma" tabindex="0" role="group" aria-label="${t.ad} oda görselleri">${liste.map((o) => `<button class="kare" type="button" data-buyut data-ad="${o.ad}" data-olcu="${o.olcu}" aria-label="${o.ad}, tam ekran açın">${foto(o, '(min-width: 1100px) 760px, 100vw')}</button>`).join('')}</div></div>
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
  salonFoto: () => foto(odalar(tipler[2])[1], '(min-width: 1100px) 700px, 100vw'),

  // Proje sayfası
  kunye: () => kunye.map(([ad, d]) => `<div><dt>${ad}</dt><dd>${d}</dd></div>`).join(''),
  dagilim: () => { const enCok = Math.max(...tipler.map((t) => t.adet)); return tipler.map((t) => `<li><span><b>${t.ad}</b> ${t.oda}</span><span class="cubuk"><span style="width:${t.adet / enCok * 100}%"></span></span><b>${t.adet}</b></li>`).join(''); },
  vaziyet: () => {
    const agaclar = (liste, r) => liste.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
    const orman = []; for (let i = 0; i < 74; i++) { const x = (i * 618.03) % 1000; orman.push([Math.round(x), Math.round(8 + (i * 37.7) % 78 - 12 * Math.sin(x / 160))]); };
    const blok = [['A', 150, 420, -12], ['B', 300, 300, -12], ['C', 455, 205, -8], ['D', 640, 200, 6], ['E', 800, 290, 14], ['F', 860, 430, 14]];
    const nokta = [[500, 612], [250, 548], [560, 388], [404, 470], [690, 470], [300, 454]];
    return `<svg class="vaziyet" viewBox="0 0 1000 660" role="img" aria-label="Şematik vaziyet planı: altı blok yarım halka biçiminde, ortada park, kuzeyde orman, güneyde site girişi">
<rect class="arsa" width="1000" height="660"/><path class="orman" d="M0 0H1000V118C860 74 700 140 520 104S180 70 0 128z"/><g class="orman-agac">${agaclar(orman, 20)}</g>
<path class="egim" d="M0 212C200 150 330 180 520 160S840 150 1000 200M0 300C160 250 300 220 520 215S860 240 1000 290M0 390C120 340 200 330 260 320M1000 380C960 350 930 340 900 330"/>
<path class="park" d="M250 480C250 350 390 300 530 300S790 350 790 470 700 560 520 560 250 570 250 480z"/>
<path class="yuruyus" d="M500 590C300 580 280 480 340 410S480 330 580 340 760 400 730 480 640 540 560 500 440 420 520 400"/>
<path class="cadde" d="M0 640C260 612 620 646 1000 606"/><path class="cadde ince" d="M500 622V570M250 632V500C230 470 220 460 206 452"/>
<circle class="oyun" cx="690" cy="470" r="38"/><circle class="oyun" cx="470" cy="372" r="24"/><rect class="spor" x="300" y="410" width="76" height="44" rx="4"/>
<g class="park-agac">${agaclar([[450, 520], [610, 450], [640, 370], [410, 380], [560, 535], [300, 510], [755, 420], [600, 300], [380, 540], [520, 460], [700, 545], [470, 440], [80, 480], [90, 330], [220, 250], [930, 330], [950, 520], [720, 270], [560, 268], [380, 262], [60, 560], [780, 565], [880, 560], [145, 560]], 15)}</g>
${blok.map(([ad, x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect class="blok" x="-48" y="-36" width="96" height="72" rx="3"/><rect class="cati" x="-36" y="-25" width="72" height="50"/><text class="blok-adi">${ad}</text></g>`).join('')}
${nokta.map(([x, y], i) => `<g class="nokta"><circle cx="${x}" cy="${y}" r="21"/><text x="${x}" y="${y}">${i + 1}</text></g>`).join('')}<text class="orman-adi" x="40" y="60">Orman</text></svg>`;
  },
  vaziyetYerleri: () => vaziyetYerleri.map((y) => `<li>${y}</li>`).join(''),

  // Şantiye durumu sayfası
  kuleler: () => bloklar.map((b) => `<li class="${durumSinifi[b.durum]}"><a href="#blok-${b.ad.toLowerCase()}"><span class="kule"><span style="height:${b.yuzde}%"></span><b>${b.ad}</b></span><strong>%${b.yuzde}</strong><span class="durum-yazisi">${b.durum}</span></a></li>`).join(''),
  santiyeOzeti: () => ['Planda', 'Riskli', 'Gecikmiş'].map((d) => { const l = bloklar.filter((b) => b.durum === d).map((b) => b.ad); return `<div class="${durumSinifi[d]}"><dt class="durum-yazisi">${d}</dt><dd>${l.length} blok</dd><dd class="kucuk ikincil">${l.join(', ')}</dd></div>`; }).join(''),
  guncelleme: () => `Son güncelleme: ${guncelleme}`,
  santiyeTaslak: () => (santiyeOnaylandi ? '' : '<span class="taslak">Örnek değer, onay bekliyor</span>'),
  blokAyrintilari: () => bloklar.map((b) => {
    const s = santiye[b.ad];
    return `<article class="blok-ayrinti ${durumSinifi[b.durum]}" id="blok-${b.ad.toLowerCase()}">
  <header><h3>${b.ad} blok</h3><span class="durum-yazisi">${b.durum}</span><strong class="yuzde">%${b.yuzde}</strong><span class="cubuk"><span style="width:${b.yuzde}%"></span></span></header>
  <div class="blok-metin"><h4>Yapılanlar</h4><p>${s.yapilan}</p><h4>Sıradaki iş</h4><p>${s.siradaki}</p>${s.neden ? `<div class="neden"><h4>${b.durum === 'Riskli' ? 'Neden riskli' : 'Neden gecikti'}</h4><p>${s.neden}</p><h4>Ne yapıyoruz</h4><p>${s.onlem}</p></div>` : ''}</div>
  <dl><div><dt>${s.yeni ? 'İlk plan' : 'Tahmini bitiş'}</dt><dd>${s.yeni ? `<s>${ay(s.plan)}</s>` : ay(s.plan)}</dd></div>${s.yeni ? `<div><dt>Yeni tahmini bitiş</dt><dd>${ay(s.yeni)}</dd></div>` : ''}</dl>
</article>`;
  }).join('\n'),
  bitisTakvimi: () => [...bloklar].sort((a, b) => aySirasi(santiye[a.ad].yeni ?? santiye[a.ad].plan) - aySirasi(santiye[b.ad].yeni ?? santiye[b.ad].plan)).map((b) => {
    const { plan: p, yeni } = santiye[b.ad]; const en = (n) => (n / 24 * 100).toFixed(2);
    return `<li class="${durumSinifi[b.durum]}"><b>${b.ad} blok</b><span class="takvim-yolu" aria-hidden="true"><span class="ilk" style="width:${en(aySirasi(p))}%"></span>${yeni ? `<span class="ek" style="width:${en(aySirasi(yeni) - aySirasi(p))}%"></span>` : ''}</span><span>${ay(yeni ?? p)}${yeni ? `<small>${aySirasi(yeni) - aySirasi(p)} ay sonraya kaydı</small>` : ''}</span></li>`;
  }).join(''),

  // Kaydırdıkça görseli değişen sosyal olanaklar
  hikaye: () => {
    const l = [['yamac', 'agac', 'Park ve peyzaj', '22 dönümlük alan altı bloğun ortasında ve çevresinde uzanıyor.'], ['yuruyus-yolu', 'yuruyus', 'Yürüyüş yolu', 'Çam ağaçlarının arasından geçiyor. Yol boyunca bank ve aydınlatma var.'], ['oyun-alani', 'oyun', 'Çocuk oyun alanları', 'Ahşap salıncak, kaydıraklı kule ve denge parkuru kum zeminin üstünde.'], ['spor-salonu', 'spor', 'Spor salonu', 'Koşu bantları ormana bakan geniş pencerelerin önünde.']];
    return `<div class="hikaye-gorsel">${l.map(([g], i) => disFoto(g, '(min-width: 1100px) 760px, 100vw', i ? '' : ' class="etkin"')).join('')}</div><ol class="hikaye-adimlar">${l.map(([, sm, ad, m], i) => `<li${i ? '' : ' class="etkin"'}>${simge(sm)}<h3>${ad}</h3><p>${m}</p></li>`).join('')}</ol>`;
  },

  santiye: () => {
    return bloklar.map((b) => `<li class="${durumSinifi[b.durum]}"><strong>${b.ad} blok</strong><span class="cubuk"><span style="width:${b.yuzde}%"></span></span><span class="yuzde">%${b.yuzde}</span><span class="durum-yazisi">${b.durum}</span></li>`).join('');
  },
  sahneOklari: () => `<div class="oklar"><button class="ok" type="button" data-sahne-adim="-1" aria-label="Önceki sahne">${simge('geri')}</button><button class="ok" type="button" data-sahne-adim="1" aria-label="Sonraki sahne">${simge('ileri')}</button></div>`,
  ilerleme: () => `%${toplamIlerleme}`,

  galeri: () => {
    const oda = (tip, no) => ({ ...odalar(tipler[tip])[no - 1], tip: tipler[tip].ad });
    const ic = [oda(3, 2), oda(2, 1), oda(3, 4), oda(1, 7), oda(2, 3)];
    const g = [{ ad: 'Akşam görünümü', kucuk: 'varlik/dis/giris-640.webp', img: disFoto('giris', '100vw') }, ...ic.map((o) => ({ ad: `${o.tip}, ${o.ad.toLocaleLowerCase('tr')}`, kucuk: `${o.dosya}-640.webp`, img: foto(o, '100vw') }))];
    return `<div data-kaydirici><div class="kaydirma" tabindex="0" role="group" aria-label="Galeri görselleri">${g.map((x) => `<button class="kare" type="button" data-buyut data-ad="${x.ad}" aria-label="${x.ad}, tam ekran açın">${x.img}</button>`).join('')}</div>
<div class="galeri-alt"><p><span class="sayac"><b data-sira>01</b> / ${iki(g.length)}</span><span data-gosterilen aria-live="polite">${g[0].ad}</span></p>${oklar()}</div>
<div class="onizleme">${g.map((x, i) => `<button type="button" data-git="${i}" aria-current="${!i}" aria-label="${x.ad}"><img src="${x.kucuk}" width="640" height="480" alt="" loading="lazy"></button>`).join('')}</div></div>`;
  },
  tamEkran: () => `<dialog class="tam-ekran koyu" id="tam-ekran" aria-label="Görsel, tam ekran"><div class="pencere-ust"><p data-buyuk-ad></p><button class="metin-dugme" type="button" data-kapat>Kapat ${simge('kapat')}</button></div><img alt="" width="1152" height="864"><div class="galeri-alt"><span class="sayac"><b data-buyuk-sira></b></span>${oklar()}</div></dialog>`,

  harita: () => `<svg class="harita" viewBox="0 0 640 560" role="img" aria-label="Şematik konum haritası: kuzeyde orman, ortada Yeşilsırt Konutları, çevresinde numaralı sekiz yer">
<rect class="zemin" width="640" height="560"/>
<path class="orman" d="M0 0H640V214C560 236 520 176 440 180S330 128 262 168 120 262 0 232z"/>
<path class="egim" d="M0 180C120 210 200 130 270 118S420 110 460 128 580 170 640 160M0 128C120 156 200 82 280 70S440 62 480 76 590 112 640 104"/>
<path class="yol genis" d="M0 540C180 500 420 540 640 500"/>
<path class="yol" d="M0 440C120 440 200 400 300 372S420 330 470 318 600 330 640 350M300 372C320 420 330 460 330 516M446 326C440 380 460 440 452 516M566 326V508M128 430V522M322 360C300 300 280 240 300 172"/>
<g class="bloklar"><rect x="352" y="262" width="22" height="34"/><rect x="384" y="250" width="22" height="34"/><rect x="416" y="240" width="22" height="34"/><rect x="362" y="306" width="22" height="26"/><rect x="394" y="296" width="22" height="26"/><rect x="426" y="286" width="22" height="26"/></g>
<text x="342" y="226" class="proje">Yeşilsırt Konutları</text><text x="70" y="76" class="orman-adi">Orman</text>
${yakinYerler.map((y, i) => `<g class="nokta" data-yer="${i}"><circle cx="${y.x}" cy="${y.y}" r="17"/><text x="${y.x}" y="${y.y}">${i + 1}</text></g>`).join('')}</svg>`,

  yerler: () => yakinYerler.map((y, i) => `<li>${simge(y.simge)}<span class="yer-adi"><b>${i + 1}.</b> ${y.ad}</span><span class="uzaklik"><b>${y.uzaklik}</b><span>${y.sure}</span></span></li>`).join(''),
  yerGruplari: () => [['Yürüyerek', 'yürüyüş'], ['Araçla', 'araçla']].map(([baslik, tur]) => `<h2>${baslik}</h2><ol class="yerler">${yakinYerler.map((y, i) => (y.sure.includes(tur) ? `<li><button type="button" data-yer="${i}" aria-pressed="false">${simge(y.simge)}<span class="yer-adi"><b>${i + 1}.</b> ${y.ad}</span><span class="uzaklik"><b>${y.uzaklik}</b><span>${y.sure.replace(/ (yürüyüş|araçla)$/, '')}</span></span></button></li>` : '')).join('')}</ol>`).join(''),
  ofisBilgisi: () => [['Adres', iletisim.adres], ['E-posta', iletisim.eposta], ...satisOfisi.map((s) => { const [gun, ...saat] = s.split(' '); return [gun, saat.join(' ')]; })].map(([ad, x]) => `<div><dt>${ad}</dt><dd>${x}</dd></div>`).join(''),
  sorular: () => {
    const geciken = bloklar.filter((b) => santiye[b.ad].yeni);
    return [
      ['Daireler ne zaman teslim edilecek?', `Planlanan teslim 2028. Son bloğun tahmini bitişi ${ay('2028-06')}. <a class="baglanti" href="santiye-durumu.html">Şantiye durumunu görün</a>`],
      ['Hangi bloklarda takvim kaydı?', `${geciken.map((b) => `${b.ad} blok ${ay(santiye[b.ad].plan)} yerine ${ay(santiye[b.ad].yeni)}`).join(', ')} tarihinde bitecek. Diğer dört blok planda.`],
      ['Kaç daire satışta?', `${bolumler.satis()}`],
      ['En küçük ve en büyük daire kaç m²?', `${tipler[0].ad} (${tipler[0].oda}) ${tipler[0].brut} m² brüt, ${tipler.at(-1).ad} (${tipler.at(-1).oda}) ${tipler.at(-1).brut} m² brüt. <a class="baglanti" href="daire-tipleri.html">Daireleri oda oda görün</a>`],
      ['Fiyatlar nereden başlıyor?', `${tipler.map((t) => `${t.ad} ₺${sayi(t.fiyat)}`).join(', ')}.`],
      ['Otopark var mı?', `Evet, ${otopark} araçlık kapalı otopark var.`],
    ].map(([s, c]) => `<details><summary>${s}</summary><p>${c}</p></details>`).join('');
  },
  taslak: () => taslak,
  ofis: () => `${satisOfisi.join('<br>')}${taslak ? `<br>${taslak}` : ''}`,
};
