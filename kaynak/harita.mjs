// Konum haritası: hayali çevrenin koddan çizilen gece görünümü. Yollar, yapılar, ağaçlar ve eş yükselti çizgileri
// sabit bir tohumla üretilir; her derlemede aynı harita çıkar. Yerler yolların üstüne oturur, yol tarifi projeden başlar.
import { yakinYerler } from './veri.mjs';

const EN = 640, BOY = 560;
let tohum = 7;
const rast = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; };
export const y1 = (n) => Math.round(n * 10) / 10;

// Yol tarifi: [başlangıç, kübik parçalar...] → sık noktalar
export const egri = (bas, ...parcalar) => {
  const nokta = [bas]; let p = bas;
  parcalar.forEach(([a, b, c]) => {
    for (let i = 1; i <= 40; i++) { const t = i / 40, u = 1 - t; nokta.push([0, 1].map((k) => u ** 3 * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t ** 3 * c[k])); }
    p = c;
  });
  return nokta;
};
export const duz = (a, b) => egri(a, [a, b, b]);
export const ciz = (n) => `M${n.map((p) => p.map(y1).join(' ')).join('L')}`;
export const uzak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const anaYol = egri([-5, 440], [[120, 440], [200, 400], [300, 372]], [[400, 344], [420, 330], [470, 318]], [[520, 306], [600, 330], [645, 352]]);
const cevreYolu = egri([-5, 541], [[180, 500], [420, 540], [645, 499]]);
const kollar = {
  orman: egri([318, 366], [[300, 306], [280, 240], [300, 172]]),
  metro: egri([304, 371], [[320, 420], [330, 460], [330, 519]]),
  carsi: egri([446, 325], [[440, 380], [460, 440], [452, 520]]),
  hastane: duz([566, 320], [566, 512]),
  lise: duz([128, 427], [128, 519]),
};
const araYollar = [
  egri([-5, 484], [[90, 482], [200, 462], [322, 440]]), egri([328, 440], [[380, 424], [420, 404], [449, 398]]), egri([451, 400], [[500, 384], [580, 380], [645, 408]]),
  egri([328, 482], [[380, 474], [420, 466], [454, 462]]), egri([454, 462], [[500, 452], [590, 446], [645, 456]]),
  duz([222, 398], [232, 516]), duz([508, 312], [512, 512]), duz([60, 438], [58, 530]), duz([614, 330], [612, 506]), egri([70, 437], [[84, 384], [60, 330], [90, 286]]), egri([176, 414], [[188, 370], [232, 330], [226, 262]]), egri([540, 314], [[552, 288], [580, 268], [645, 262]]), duz([388, 340], [396, 420]),
];

const ormanSiniri = egri([-5, 232], [[120, 262], [200, 210], [262, 168]], [[324, 126], [380, 176], [440, 180]], [[520, 176], [560, 236], [645, 214]]);
const sinirY = (x) => { const i = ormanSiniri.findIndex((p) => p[0] >= x); return ormanSiniri[Math.max(0, i)][1]; };
const proje = [[338, 262], [352, 244], [446, 222], [462, 236], [456, 300], [440, 314], [362, 334], [346, 326]];
const projede = ([x, y], pay = 0) => x > 338 - pay && x < 462 + pay && y > 222 - pay && y < 336 + pay;

const yollar = [[anaYol, 7], [cevreYolu, 13], ...Object.values(kollar).map((k) => [k, 5]), ...araYollar.map((k) => [k, 3.5])];
const yolaUzaklik = (p) => Math.min(...yollar.map(([n, w]) => Math.min(...n.map((q) => uzak(p, q))) - w / 2));

// Yapılar: yolların iki yanında, yola paralel
const yapilar = [];
yollar.forEach(([n, w]) => {
  if (w === 13) return;
  for (let i = 2; i < n.length - 2; i++) {
    const [a, b] = [n[i - 1], n[i + 1]], aci = Math.atan2(b[1] - a[1], b[0] - a[0]);
    [-1, 1].forEach((yan) => [0, 1].forEach((sira) => {
      const en = 7 + rast() * 9, boy = 6 + rast() * 6, uz = w / 2 + 4 + boy / 2 + sira * 15;
      const m = [n[i][0] - Math.sin(aci) * yan * uz, n[i][1] + Math.cos(aci) * yan * uz];
      const r = Math.max(en, boy) / 2;
      if (rast() < .12 || m[0] < 4 || m[0] > EN - 4 || m[1] > BOY - 6 || m[1] < sinirY(m[0]) + 26 || projede(m, 16) || yolaUzaklik(m) < boy / 2 + 2.5) return;
      if (yapilar.some((q) => uzak(q.m, m) < r + q.r + 1.5)) return;
      yapilar.push({ m, en, boy, aci, r });
    }));
  }
});
const yapiYolu = yapilar.map(({ m, en, boy, aci }) => {
  const c = Math.cos(aci), s = Math.sin(aci);
  return `M${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [y1(m[0] + a * en / 2 * c - b * boy / 2 * s), y1(m[1] + a * en / 2 * s + b * boy / 2 * c)].join(' ')).join('L')}z`;
}).join('');

// Ağaçlar: ormanda sık, dışarıda seyrek
const agaclar = [[], [], []];
const hepsi = [];
for (let i = 0; i < 9000 && hepsi.length < 760; i++) {
  const p = [rast() * EN, rast() * BOY], sinir = sinirY(p[0]) + 4, icerde = p[1] < sinir;
  if (!icerde && (rast() > .035 || projede(p, 6) || yapilar.some((q) => uzak(q.m, p) < q.r + 4))) continue;
  if (yolaUzaklik(p) < 5 || hepsi.some((q) => uzak(p, q) < (icerde ? 10.5 : 12))) continue;
  hepsi.push(p); agaclar[Math.floor(rast() * 3)].push(p);
}
const benek = (l, dx = 0, dy = 0) => l.map(([x, y]) => `M${y1(x + dx)} ${y1(y + dy)}h0`).join('');
const yukselti = [-150, -118, -88, -60, -32, 42, 74, 108].map((k) => ciz(ormanSiniri.filter((_, i) => i % 5 === 0).map(([x, y]) => [x, y + k * (1 + .18 * Math.sin(x / 90 + k))])));

const bloklar = [[362, 262, -12], [398, 248, -12], [434, 240, -10], [444, 276, 78], [416, 302, -14], [370, 314, -14]];

// Projeden yerlere yol: ana yol üzerinden, gerekirse kola sapar
const giris = [402, 340];
const enYakin = (n, p) => n.reduce((e, q, i) => (uzak(q, p) < uzak(n[e], p) ? i : e), 0);
export const dilim = (n, a, b) => (a <= b ? n.slice(a, b + 1) : n.slice(b, a + 1).reverse());
const tarifler = [null, 'orman', null, 'carsi', 'metro', null, 'hastane', 'hastane'].map((kol, i) => {
  const hedef = [yakinYerler[i].x, yakinYerler[i].y], bas = enYakin(anaYol, giris);
  if (!kol) return dilim(anaYol, bas, enYakin(anaYol, hedef));
  return [...dilim(anaYol, bas, enYakin(anaYol, kollar[kol][0])), ...dilim(kollar[kol], 0, enYakin(kollar[kol], hedef))];
});

export const harita = (adet) => `<svg class="harita" viewBox="0 0 ${EN} ${BOY}" role="img" aria-label="Şematik konum haritası: kuzeyde orman, ortada Yeşilsırt Konutları, çevresinde ${adet} numaralı yer">
<defs><clipPath id="harita-kirp"><rect width="${EN}" height="${BOY}"/></clipPath><path id="yol-adi" d="${ciz(anaYol.slice(4, 40))}"/><path id="cevre-adi" d="${ciz(cevreYolu.slice(17, 40))}"/></defs>
<g clip-path="url(#harita-kirp)"><rect class="zemin" width="${EN}" height="${BOY}"/>
<path class="orman" d="${ciz(ormanSiniri)}L645 -5L-5 -5z"/><path class="yukselti" d="${yukselti.join('')}"/>
<path class="yapilar" d="${yapiYolu}"/>
<path class="ara-yol" d="${araYollar.map(ciz).join('')}"/><path class="kol-yol" d="${Object.values(kollar).map(ciz).join('')}"/>
<path class="cevre-kenar" d="${ciz(cevreYolu)}"/><path class="cevre-yolu" d="${ciz(cevreYolu)}"/><path class="cevre-serit" d="${ciz(cevreYolu)}"/><path class="ana-yol" d="${ciz(anaYol)}"/>
<path class="agac-golge" d="${benek(hepsi, 1.5, 2)}"/>${agaclar.map((l, i) => `<path class="agac a${i}" d="${benek(l)}"/>`).join('')}
<path class="parsel" d="M${proje.map((p) => p.join(' ')).join('L')}z"/><path class="proje-parki" d="M372 284C380 268 420 262 428 272S420 292 400 296 368 298 372 284z"/>
<g class="bloklar">${bloklar.map(([x, y, a]) => `<rect x="-11" y="-7" width="22" height="14" rx="1" transform="translate(${x} ${y}) rotate(${a})"/>`).join('')}</g>
<text class="yol-adi"><textPath href="#yol-adi" startOffset="8">Kozalak Yolu</textPath></text><text class="yol-adi"><textPath href="#cevre-adi" startOffset="0">Kuzey çevre yolu</textPath></text>
<text x="52" y="72" class="orman-adi">Orman</text>
${tarifler.slice(0, adet).map((t, i) => `<path class="tarif" data-yer="${i}" pathLength="1" d="${ciz(t)}"/>`).join('')}
<g transform="translate(400 212)"><g class="proje-adi"><rect x="-84" y="-37" width="168" height="30" rx="4"/><path d="M-5 -7.500h10l-5 7z"/><text y="-16.500">Yeşilsırt Konutları</text></g></g>
${tarifler.slice(0, adet).map((t, i) => { const [x, y] = t.at(-1).map(y1); return `<g class="nokta" data-yer="${i}"><g transform="translate(${x} ${y})"><circle class="hale" r="22"/><circle r="13"/><text>${i + 1}</text></g></g>`; }).join('')}
<g class="yon" transform="translate(604 40)"><path d="M0 -16L6 6L0 2L-6 6z"/><text y="22">K</text></g></g></svg>`;
