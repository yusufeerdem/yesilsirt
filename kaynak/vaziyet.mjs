// Vaziyet planı: yatık kuş bakışı 3B görsel (araclar/vaziyet_3b.py) ve üstünde seçilebilen yerler. Bloklar parkın çevresinde yarım halka.
// Yer numaraları vaziyetYerleri sırasıyladır; seçilen yerin vurgusu (.tarif) safran çizilir.
import { vaziyetYerleri } from './veri.mjs';
import { egri, ciz, uzak, y1 } from './harita.mjs';

const EN = 860, BOY = 700, M = [430, 432];
let tohum = 11;
const rast = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; };
const halka = (rx, ry, dalga = 0, faz = 0) => Array.from({ length: 121 }, (_, i) => { const t = i / 60 * Math.PI, k = 1 + dalga * Math.sin(3 * t + faz); return [M[0] + rx * k * Math.cos(t), M[1] + ry * k * Math.sin(t)]; });
const daire = ([x, y], r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`;

const cadde = egri([-10, 668], [[200, 622], [560, 676], [870, 618]]);
const caddeY = (x) => cadde.reduce((e, p) => (Math.abs(p[0] - x) < Math.abs(e[0] - x) ? p : e))[1];
const orman = egri([-10, 150], [[120, 176], [220, 96], [360, 104]], [[500, 112], [620, 72], [870, 158]]);
const ormanY = (x) => orman.reduce((e, p) => (Math.abs(p[0] - x) < Math.abs(e[0] - x) ? p : e))[1];
const park = halka(214, 138, .035, .6);
const yuruyus = halka(180, 108, .05, .6);

// Bloklar halkaya teğet durur, geniş yüzleri parka ve ormana bakar
const bloklar = [['A', 177], ['B', 144], ['C', 110], ['D', 70], ['E', 36], ['F', 3]].map(([ad, derece]) => {
  const t = derece * Math.PI / 180;
  let a = Math.atan2(236 * Math.cos(t), 300 * Math.sin(t)) * 180 / Math.PI * -1;
  if (ad === 'F' || ad === 'E' || ad === 'D') a = Math.abs(a); else a = -Math.abs(a);
  return { ad, x: M[0] + 302 * Math.cos(t), y: M[1] - 232 * Math.sin(t), a };
});

const giris = [430, caddeY(430)], rampaX = 214;
const patikalar = bloklar.map(({ x, y }) => { const h = yuruyus.reduce((e, p) => (uzak(p, [x, y]) < uzak(e, [x, y]) ? p : e)); return egri([x, y], [[(x + h[0]) / 2, (y + h[1]) / 2 + 10], h, h]); });
const alle = egri([giris[0], giris[1] - 14], [[430, 600], [424, 570], [430, yuruyus[30][1]]]);
const icYol = [egri(yuruyus[8], [[500, 440], [420, 470], yuruyus[66]]), egri(yuruyus[96], [[456, 350], [440, 390], [432, 426]])];
const rampa = egri([rampaX, caddeY(rampaX) - 10], [[rampaX, 620], [rampaX, 590], [rampaX, 566]]);
const oyun = [[532, 398, 27], [352, 374, 20]];
const spor = { x: 334, y: 482, en: 78, boy: 44, a: 14 };

const yollar = [[cadde, 20], [yuruyus, 6], [alle, 12], [rampa, 15], ...patikalar.map((p) => [p, 4]), ...icYol.map((p) => [p, 4])];
const engel = (p, r) => p[1] > caddeY(p[0]) - 16 - r * .6 || oyun.some(([x, y, o]) => uzak([x, y], p) < o + r + 2) || uzak([spor.x, spor.y], p) < 44 + r * .5 || uzak(M, p) < 24
  || bloklar.some(({ x, y, a }) => { const t = -a * Math.PI / 180, dx = p[0] - x, dy = p[1] - y; return Math.abs(dx * Math.cos(t) - dy * Math.sin(t)) < 58 + r && Math.abs(dx * Math.sin(t) + dy * Math.cos(t)) < 29 + r; })
  || yollar.some(([n, w]) => n.some((q) => uzak(p, q) < w + r * .75));

// 3B çizim (araclar/vaziyet_3b.py) aynı ölçüleri kullanır
export const olcu = { M, cadde, orman, park, yuruyus, bloklar, patikalar, alle, icYol, rampa, oyun, spor, engel, ormanY, caddeY };

const gir = yuruyus[12].map(y1);
const nokta = [[giris[0], giris[1]], [rampaX, 566], [M[0] + 8, M[1] - 4], gir, oyun[0].slice(0, 2), [spor.x - 44, spor.y - 20]];
const sporYolu = `M-39 -22h78v44h-78z`;
const vurgu = [
  [ciz([...cadde.filter(([x]) => x < giris[0]), giris]) + ciz(alle)], [ciz(rampa)], [ciz(park) + 'z'], [ciz(yuruyus) + 'z'],
  [oyun.map(([x, y, r]) => daire([x, y], r)).join('')], [sporYolu, `translate(${spor.x} ${spor.y}) rotate(${spor.a})`],
];
const bilgi = ['Cadde tarafında', '360 araçlık', '22 dönüm', 'Parkın içinde halka', 'Parkın içinde iki alan', 'Parkın içinde'];

// Görseldeki yer: kamera 30 derece yatık, en kuzey nokta y = -108.3; h yerden yükseklik
const yer = ([x, y], h = 0) => [y1(x), y1((y + 108.3) * Math.cos(Math.PI / 6) - h * .5)];

export const vaziyet = () => `<div class="vaziyet"><img src="varlik/dis/vaziyet-1290.webp" srcset="varlik/dis/vaziyet-860.webp 860w, varlik/dis/vaziyet-1290.webp 1290w, varlik/dis/vaziyet-1720.webp 1720w" sizes="(min-width: 1100px) 664px, 100vw" width="1720" height="1400" alt="Vaziyet planı, kuş bakışı: altı blok yarım halka biçiminde, ortada park, kuzeyde orman, güneyde cadde ve site girişi" loading="lazy" decoding="async">
<svg class="harita" viewBox="0 0 ${EN} ${BOY}" aria-hidden="true">
<g transform="translate(0 93.8) scale(1 .866)">${vurgu.map(([d, t], i) => [`tarif-alt`, `tarif`].map((k) => `<path class="tarif ${k}" data-yer="${i}" pathLength="1" d="${d}"${t ? ` transform="${t}"` : ''}/>`).join('')).join('')}</g>
${bloklar.map(({ ad, x, y }) => { const [a, b] = yer([x, y], 45); return `<g class="blok-adi" transform="translate(${a} ${b})"><rect x="-17" y="-17" width="34" height="34" rx="8"/><text>${ad}</text></g>`; }).join('')}
<text x="40" y="62" class="orman-adi">Orman</text><text x="596" y="${yer([596, 658])[1]}" class="yol-adi">Numan Caddesi</text>
${nokta.map((n, i) => `<g class="nokta" data-yer="${i}"><g transform="translate(${yer(n).join(' ')})"><circle class="hale" r="30"/><circle r="16"/><text>${i + 1}</text></g></g>`).join('')}
<g class="yon" transform="translate(812 48)"><circle r="30"/><path d="M0 -21L8 7L0 2L-8 7z"/><text y="21">K</text></g></svg></div>`;

export const vaziyetListesi = () => `<ul class="yerler">${vaziyetYerleri.map((ad, i) => `<li><button type="button" data-yer="${i}" aria-pressed="false"><span class="yer-no">${i + 1}</span><span class="yer-adi"><b>${ad}</b><span>${bilgi[i]}</span></span></button></li>`).join('')}</ul>`;
