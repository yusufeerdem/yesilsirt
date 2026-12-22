// Kalıp + ortak parçalar + sayfa içeriği = site/. Kullanım: node derle.mjs
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bolumler, disFoto } from './kaynak/bolumler.mjs';

const kok = dirname(fileURLToPath(import.meta.url));
const oku = (...yol) => readFileSync(join(kok, 'kaynak', ...yol), 'utf8').trim();

const sayfalar = [
  { ad: 'Ana sayfa', dosya: 'index', koyuGiris: true, bolumlu: true, baslik: 'Yeşilsırt Konutları', aciklama: 'Ormana bakan yamaçta 6 blok, 312 konut ve 22 dönüm park. 1+1\'den 4+1\'e dört daire tipi, planlanan teslim 2028.' },
  { ad: 'Proje', dosya: 'proje', bolumlu: true, aciklama: 'Yeşilsırt Konutları\'nın yerleşimi, peyzajı ve sosyal olanakları.' },
  { ad: 'Daire tipleri', dosya: 'daire-tipleri', bolumlu: true, aciklama: 'Fidan, Çınar, Meşe ve Sedir: brüt ve net m², adet ve başlangıç fiyatları.' },
  { ad: 'Şantiye durumu', dosya: 'santiye-durumu', bolumlu: true, aciklama: 'A\'dan F\'ye altı bloğun inşaat ilerlemesi ve plan durumu.' },
  { ad: 'Konum', dosya: 'konum', bolumlu: true, aciklama: 'Kuzeykent ilçesi, Yeşilsırt mahallesi: projenin yeri ve çevresi.' },
  { ad: 'İletişim', dosya: 'iletisim', bolumlu: true, aciklama: 'Yeşilsırt Konutları için bilgi talebi ve satış ofisi.' },
];

const baglantilar = (liste, etkin) => liste
  .map((s) => `<li><a href="${s.dosya}.html"${s === etkin ? ' aria-current="page"' : ''}>${s.ad}</a></li>`)
  .join('');

// Rakam ile birimi satır sonunda ayrılmasın
const bolme = (html) => html.replace(/(\d) (m²|dönüm|konut)/g, '$1\u00a0$2');

// Dosya değişince adresi de değişir; tarayıcı eski kopyayı kullanmaz
const surumle = (html) => html.replace(/(["\s])(varlik\/(?:[\w-]+\.(?:css|js)|video\/[\w.-]+))(?=["\s])/g, (_, on, yol) =>
  `${on}${yol}?s=${createHash('md5').update(readFileSync(join(kok, 'kaynak', yol))).digest('hex').slice(0, 8)}`);

function derle(sayfa) {
  const degerler = {
    baslik: sayfa.baslik ?? `${sayfa.ad} | Yeşilsırt Konutları`,
    aciklama: sayfa.aciklama,
    icerik: oku('sayfalar', `${sayfa.dosya}.html`),
    'ust-menu-sinifi': sayfa.koyuGiris ? ' koyu' : '',
    'baglantilar:kisa': baglantilar(sayfalar.slice(1), sayfa),
    'baglantilar:tam': baglantilar(sayfalar, sayfa),
    'satis-ofisi': bolumler.ofis(),
    'ek-betik': sayfa.bolumlu ? `\n${bolumler.tamEkran()}\n<script src="varlik/kaydirici.js"></script>${sayfa.koyuGiris ? '\n<script src="varlik/ana-sayfa.js"></script>' : ''}` : '',
    'ek-stil': sayfa.bolumlu ? '\n<link rel="stylesheet" href="varlik/bolumler.css">' : '',
  };
  const doldur = (metin) => metin.replace(/\{\{([^}]+)\}\}/g, (_, ad) => {
    if (ad.startsWith('parca:')) return doldur(oku('parcalar', `${ad.slice(6)}.html`));
    if (ad.startsWith('bolum:')) return bolumler[ad.slice(6)]();
    if (ad.startsWith('dis:')) return disFoto(ad.slice(4));
    if (ad.startsWith('form:')) return oku('parcalar', 'talep-formu.html').replaceAll('{{onek}}', ad.slice(5));
    if (!(ad in degerler)) throw new Error(`${sayfa.dosya}: bilinmeyen alan {{${ad}}}`);
    return doldur(degerler[ad]);
  });
  writeFileSync(join(kok, 'site', `${sayfa.dosya}.html`), surumle(bolme(doldur(oku('kalip.html')))) + '\n');
}

if (existsSync(join(kok, 'site'))) rmSync(join(kok, 'site'), { recursive: true });
mkdirSync(join(kok, 'site'));
cpSync(join(kok, 'kaynak', 'varlik'), join(kok, 'site', 'varlik'), { recursive: true });
sayfalar.forEach(derle);
console.log(`${sayfalar.length} sayfa derlendi.`);
