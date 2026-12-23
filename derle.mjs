// Kalıp + ortak parçalar + sayfa içeriği = site/. Kullanım: node derle.mjs
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bolumler, disFoto, tamFoto } from './kaynak/bolumler.mjs';

const kok = dirname(fileURLToPath(import.meta.url));
const oku = (...yol) => readFileSync(join(kok, 'kaynak', ...yol), 'utf8').trim();

// Yayın adresi: paylaşım etiketleri ve 404 sayfası tam adres ister
const yayin = 'https://yusufeerdem.github.io';
const altDizin = '/yesilsirt/';

const sayfalar = [
  { ad: 'Ana sayfa', dosya: 'index', koyuGiris: true, bolumlu: true, betik: 'ana-sayfa', baslik: 'Yeşilsırt Konutları', aciklama: 'Ormana bakan yamaçta 6 blok, 312 konut ve 22 dönüm park. 1+1\'den 4+1\'e dört daire tipi, planlanan teslim 2028.' },
  { ad: 'Proje', dosya: 'proje', koyuGiris: true, bolumlu: true, betik: 'nedenler', aciklama: 'Yeşilsırt Konutları\'nın yerleşimi, peyzajı ve sosyal olanakları.' },
  { ad: 'Daire tipleri', dosya: 'daire-tipleri', koyuGiris: true, bolumlu: true, aciklama: 'Fidan, Çınar, Meşe ve Sedir: brüt ve net m², adet ve başlangıç fiyatları.' },
  { ad: 'Şantiye durumu', dosya: 'santiye-durumu', bolumlu: true, aciklama: 'A\'dan F\'ye altı bloğun inşaat ilerlemesi ve plan durumu.' },
  { ad: 'Konum', dosya: 'konum', koyuGiris: true, bolumlu: true, aciklama: 'Çekmeköy, İstanbul: projenin temsili yeri, yakın yerler ve uzaklıklar.' },
  { ad: 'İletişim', dosya: 'iletisim', bolumlu: true, aciklama: 'Yeşilsırt Konutları için bilgi talebi ve satış ofisi.' },
];

// GitHub Pages bulunmayan her adreste bunu gösterir; adres derinde de olabilir, bağlantılar kökten yazılır
const bulunamadi = { ad: 'Sayfa bulunamadı', dosya: '404', kokten: true, aciklama: 'Aradığınız sayfa bulunamadı.' };

const baglantilar = (liste, etkin) => liste
  .map((s) => `<li><a href="${s.dosya}.html"${s === etkin ? ' aria-current="page"' : ''}>${s.ad}</a></li>`)
  .join('');

// Rakam ile birimi satır sonunda ayrılmasın
const bolme = (html) => html.replace(/(\d) (m²|dönüm|konut)/g, '$1\u00a0$2');

// Dosya değişince adresi de değişir; tarayıcı eski kopyayı kullanmaz
const surumle = (html) => html.replace(/(["\s])(varlik\/(?:[\w-]+\.(?:css|m?js)|video\/[\w.-]+))(?=["\s])/g, (_, on, yol) =>
  `${on}${yol}?s=${createHash('md5').update(readFileSync(join(kok, 'kaynak', yol))).digest('hex').slice(0, 8)}`);

// data-orman taşıyan bölümlere orman dokusu eklenir; her sayfada bir ya da iki bölüm
const ormanla = (html) => html.replace(/(<section [^>]*?) data-orman([^>]*>)/g, '$1$2\n  <span class="orman-doku" aria-hidden="true"></span>');

const kokten = (html) => html.replace(/((?:href|src)=")(?=[\w-]+\.html|varlik\/)/g, `$1${altDizin}`);

// Bağlantı mesajlaşma uygulamasında paylaşılınca görünen başlık, metin ve görsel
const paylasim = (sayfa, baslik) => {
  if (sayfa.kokten) return '\n<meta name="robots" content="noindex">';
  const adres = `${yayin}${altDizin}${sayfa.dosya === 'index' ? '' : `${sayfa.dosya}.html`}`;
  return `
<link rel="canonical" href="${adres}">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Yeşilsırt Konutları">
<meta property="og:title" content="${baslik}">
<meta property="og:description" content="${sayfa.aciklama}">
<meta property="og:url" content="${adres}">
<meta property="og:image" content="${yayin}${altDizin}varlik/paylasim-aksam.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`;
};

function derle(sayfa) {
  const baslik = sayfa.baslik ?? `${sayfa.ad} | Yeşilsırt Konutları`;
  const degerler = {
    baslik,
    paylasim: paylasim(sayfa, baslik),
    aciklama: sayfa.aciklama,
    icerik: oku('sayfalar', `${sayfa.dosya}.html`),
    'ust-menu-sinifi': sayfa.koyuGiris ? ' seffaf' : '',
    'baglantilar:kisa': baglantilar(sayfalar.slice(1), sayfa),
    'baglantilar:tam': baglantilar(sayfalar, sayfa),
    'satis-ofisi': bolumler.ofis(),
    'ek-betik': sayfa.bolumlu ? `\n${bolumler.tamEkran()}\n<script src="varlik/kaydirici.js"></script>${/bolum:harita/.test(oku('sayfalar', `${sayfa.dosya}.html`)) ? '\n<script defer src="varlik/konum-harita.js"></script>' : ''}${sayfa.betik ? `\n<script src="varlik/${sayfa.betik}.js"></script>` : ''}` : '',
    'ek-stil': sayfa.bolumlu ? '\n<link rel="stylesheet" href="varlik/bolumler.css">' : '',
  };
  const doldur = (metin) => metin.replace(/\{\{([^}]+)\}\}/g, (_, ad) => {
    if (ad.startsWith('parca:')) return doldur(oku('parcalar', `${ad.slice(6)}.html`));
    if (ad.startsWith('bolum:')) return bolumler[ad.slice(6)]();
    if (ad.startsWith('tam:')) return tamFoto(ad.slice(4));
    if (ad.startsWith('hero:')) return tamFoto(ad.slice(5), true);
    if (ad.startsWith('dis:')) return disFoto(ad.slice(4));
    if (ad.startsWith('form:')) return oku('parcalar', 'talep-formu.html').replaceAll('{{onek}}', ad.slice(5));
    if (!(ad in degerler)) throw new Error(`${sayfa.dosya}: bilinmeyen alan {{${ad}}}`);
    return doldur(degerler[ad]);
  });
  const html = surumle(ormanla(bolme(doldur(oku('kalip.html')))));
  writeFileSync(join(kok, 'site', `${sayfa.dosya}.html`), (sayfa.kokten ? kokten(html) : html) + '\n');
}

if (existsSync(join(kok, 'site'))) rmSync(join(kok, 'site'), { recursive: true });
mkdirSync(join(kok, 'site'));
cpSync(join(kok, 'kaynak', 'varlik'), join(kok, 'site', 'varlik'), { recursive: true });
[...sayfalar, bulunamadi].forEach(derle);
console.log(`${sayfalar.length} sayfa ve 404 derlendi.`);
