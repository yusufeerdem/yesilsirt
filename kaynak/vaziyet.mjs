// Vaziyet planı: arsanın koddan çizilen gece görünümü; konum haritasıyla aynı dil. Bloklar parkın çevresinde yarım halka.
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

// Ağaçlar: ormanda sık, arsada seyrek, cadde boyunca sıralı
const agaclar = [];
for (let i = 0; i < 9000 && agaclar.length < 520; i++) {
  const p = [rast() * EN, rast() * BOY], icerde = p[1] < ormanY(p[0]), r = icerde ? 9 + rast() * 6 : 5 + rast() * 6;
  if (!icerde && (rast() > .3 || engel(p, r))) continue;
  if (agaclar.some((q) => uzak(p, q.p) < (icerde ? (r + q.r) * .72 : (r + q.r) * 1.25))) continue;
  agaclar.push({ p, r, ton: Math.floor(rast() * 3) });
}
for (let i = 3; i < cadde.length - 1; i += 2) {
  const p = [cadde[i][0], cadde[i][1] + 25];
  if (p[1] < BOY - 4) agaclar.push({ p, r: 6, ton: i % 3 });
}
const tac = (l, dx = 0) => l.map(({ p: [x, y], r }) => daire([y1(x + dx), y1(y + dx * 1.3)], y1(r))).join('');
const yukselti = [34, 68, 104, 142, 182, 224].map((k) => ciz(orman.filter((_, i) => i % 5 === 0).map(([x, y]) => [x, y + k * (1 + .14 * Math.sin(x / 120 + k / 40))])));

const gir = yuruyus[12].map(y1);
const nokta = [[giris[0], giris[1]], [rampaX, 566], [M[0] + 8, M[1] - 4], gir, oyun[0].slice(0, 2), [spor.x - 44, spor.y - 20]];
const sporYolu = `M-39 -22h78v44h-78z`;
const vurgu = [
  [ciz([...cadde.filter(([x]) => x < giris[0]), giris]) + ciz(alle)], [ciz(rampa)], [ciz(park) + 'z'], [ciz(yuruyus) + 'z'],
  [oyun.map(([x, y, r]) => daire([x, y], r)).join('')], [sporYolu, `translate(${spor.x} ${spor.y}) rotate(${spor.a})`],
];
const bilgi = ['Kozalak Yolu tarafında', '360 araçlık', '22 dönüm', 'Parkın içinde halka', 'Parkın içinde iki alan', 'Parkın kenarında'];

export const vaziyet = () => `<svg class="harita vaziyet" viewBox="0 0 ${EN} ${BOY}" role="img" aria-label="Şematik vaziyet planı: altı blok yarım halka biçiminde, ortada park, kuzeyde orman, güneyde site girişi">
<defs><clipPath id="vaziyet-kirp"><rect width="${EN}" height="${BOY}"/></clipPath><path id="cadde-adi" d="${ciz(cadde)}"/></defs>
<g clip-path="url(#vaziyet-kirp)"><rect class="zemin" width="${EN}" height="${BOY}"/><path class="arsa" d="${ciz(orman)}${ciz([...cadde].reverse()).replace('M', 'L')}z"/>
<path class="orman" d="${ciz(orman)}L870 -5L-10 -5z"/><path class="yukselti" d="${yukselti.join('')}"/>
<path class="cevre-kenar" d="${ciz(cadde)}"/><path class="cevre-yolu" d="${ciz(cadde)}"/><path class="cevre-serit" d="${ciz(cadde)}"/>
<path class="park" d="${ciz(park)}z"/><path class="patika" d="${[...patikalar, ...icYol].map(ciz).join('')}"/><path class="alle" d="${ciz(alle)}"/><path class="yuruyus" d="${ciz(yuruyus)}z"/><circle class="meydan" cx="${M[0]}" cy="${M[1] - 4}" r="19"/>
<path class="rampa" d="${ciz(rampa)}"/><path class="rampa-cizgi" d="${ciz(rampa)}"/>
${oyun.map(([x, y, r]) => `<circle class="oyun" cx="${x}" cy="${y}" r="${r}"/><circle class="oyun-ic" cx="${x}" cy="${y}" r="${r * .55}"/>`).join('')}
<path class="tac-golge" d="${tac(agaclar, 2.5)}"/>${[0, 1, 2].map((i) => `<path class="tac t${i}" d="${tac(agaclar.filter((q) => q.ton === i))}"/>`).join('')}
<g class="spor" transform="translate(${spor.x} ${spor.y}) rotate(${spor.a})"><path class="golge" d="M-36 -18h78v44h-78z"/><path class="govde" d="${sporYolu}"/><path class="ince-cizgi" d="M-26 -22v44M-13 -22v44M0 -22v44M13 -22v44M26 -22v44"/></g>
${bloklar.map(({ ad, x, y, a }) => `<g class="yapi" transform="translate(${y1(x)} ${y1(y)})"><g transform="rotate(${y1(a)})"><path class="golge" d="M-52 -19H60V32H-52z"/><path class="balkon" d="M-50 -29h30v58h-30zM-15 -29h30v58h-30zM20 -29h30v58h-30z"/><path class="govde" d="M-56 -23H56V23H-56z"/><path class="ince-cizgi" d="M-51 -18H51V18H-51zM-42 -8h14v16h-14zM28 -8h14v16h-14z"/></g><text class="blok-adi">${ad}</text></g>`).join('')}
<text class="yol-adi"><textPath href="#cadde-adi" startOffset="560">Kozalak Yolu</textPath></text><text x="46" y="70" class="orman-adi">Orman</text>
${vurgu.map(([d, t], i) => `<path class="tarif" data-yer="${i}" pathLength="1" d="${d}"${t ? ` transform="${t}"` : ''}/>`).join('')}
${nokta.map(([x, y], i) => `<g class="nokta" data-yer="${i}"><g transform="translate(${y1(x)} ${y1(y)})"><circle class="hale" r="30"/><circle r="16"/><text>${i + 1}</text></g></g>`).join('')}
<g class="yon" transform="translate(812 44)"><path d="M0 -20L8 8L0 3L-8 8z"/><text y="27">K</text></g></g></svg>`;

export const vaziyetListesi = () => `<ul class="yerler">${vaziyetYerleri.map((ad, i) => `<li><button type="button" data-yer="${i}" aria-pressed="false"><span class="yer-no">${i + 1}</span><span class="yer-adi"><b>${ad}</b><span>${bilgi[i]}</span></span></button></li>`).join('')}</ul>`;
