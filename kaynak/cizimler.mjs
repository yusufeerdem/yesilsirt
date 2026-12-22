// Geçici çizimler: gerçek görseller gelince galeri bu dosyayı bırakır.
// Renkler degiskenler.css'ten okunur, ara tonlar karıştırılarak bulunur.
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('./varlik/degiskenler.css', import.meta.url), 'utf8');
const renk = (ad) => css.match(new RegExp(`--${ad}: (#[0-9A-F]{6})`))[1];
const karistir = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const [M, Y, YK, T, B, BT, BK, S, K] = ['murekkep', 'yosun', 'yosun-koyu', 'tas', 'beyaz', 'beton', 'beton-koyu', 'safran', 'kiremit'].map(renk);
const ahsap = karistir(karistir(S, K, .5), BK, .4), ahsapAcik = karistir(ahsap, T, .45);
const gok = karistir(T, S, .13), uzak = karistir(BT, Y, .3), orta = karistir(Y, BT, .22), cam = karistir(BK, M, .35), cephe = karistir(T, S, .05), golge = karistir(T, BT, .55);

let tohum;
const r = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
const n = (x) => +x.toFixed(1);
const kutu = (x, y, w, h, f, ek = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${f}"${ek}/>`;
const cizgi = (d, f, w) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cam_ = (x, y, h, f) => `<path d="M${n(x)} ${n(y - h)}l${n(h * .2)} ${n(h * .92)}h${n(-h * .4)}z" fill="${f}"/>` + kutu(x - h * .015, y - h * .08, h * .03, h * .08, M);
const yaprakli = (x, y, h, f) => kutu(x - h * .025, y - h * .5, h * .05, h * .5, karistir(ahsap, M, .4)) + `<ellipse cx="${n(x)}" cy="${n(y - h * .65)}" rx="${n(h * .27)}" ry="${n(h * .35)}" fill="${f}"/>`;
const tepe = (f, d, W, H) => { let p = `M0 ${H}`; for (let x = 0; x <= W; x += 30) p += `L${x} ${n(f(x))}`; return `<path d="${p}L${W} ${H}z" fill="${d}"/>`; };
const orman = (f, adet, a, b, d, W, pay = 0) => { let p = ''; for (let i = 0; i < adet; i++) { const x = r() * W, h = a + r() * (b - a), y = f(x) + pay * r() + 5; p += `M${n(x)} ${n(y - h)}l${n(h * .17)} ${n(h)}h${n(-h * .34)}z`; } return `<path d="${p}" fill="${d}"/>`; };

// Çağdaş blok: taş cephe, iki açıklık, ahşap korkuluklu balkon
function blok(x, zemin, w, kat, kh) {
  const y = zemin - kat * kh - 10; let s = kutu(x, y, w, kat * kh + 60, cephe) + kutu(x + w, y + 8, w * .16, kat * kh + 52, golge) + kutu(x - 3, y - 5, w + 6, 7, BK);
  for (let k = 0; k < kat; k++) {
    const ky = y + 10 + k * kh;
    s += kutu(x + w * .08, ky + 2, w * .5, kh * .72, cam) + kutu(x + w * .68, ky + 2, w * .22, kh * .5, cam);
    s += kutu(x + w * .04, ky + kh * .4, w * .58, kh * .36, ahsap) + kutu(x + w * .02, ky + kh * .76, w * .62, 3, BK);
  }
  return s;
}
const sar = (ic, W = 1200, H = 800) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${ic}</svg>\n`;

function yamac() {
  tohum = 11; const W = 1200, a = (x) => 330 - 120 * Math.sin(x / W * 2.6 + .2) - 14 * Math.sin(x / 90), b = (x) => 470 - 130 * x / W - 14 * Math.sin(x / 70), c = (x) => 690 - 150 * Math.pow(x / W, 1.15);
  let s = kutu(0, 0, W, 800, gok) + `<circle cx="250" cy="170" r="54" fill="${S}"/>` + tepe(a, uzak, W, 800) + orman(a, 130, 16, 40, uzak, W) + tepe(b, orta, W, 800) + orman(b, 190, 40, 80, orta, W, 50) + orman(b, 90, 50, 90, Y, W, 130);
  [90, 270, 455, 640, 830, 1020].forEach((x, i) => { s += blok(x, c(x + 60) + 14, 112, 5 + i % 2, 40); });
  s += tepe(c, Y, W, 800) + orman((x) => c(x) + 20, 40, 40, 80, YK, W, 60);
  for (let i = 0; i < 9; i++) s += yaprakli(60 + i * 135 + r() * 40, c(60 + i * 135) + 60 + r() * 50, 80 + r() * 30, i % 3 ? orta : YK);
  let yol = ''; for (let x = 0; x <= W; x += 40) yol += `${x ? 'L' : 'M'}${x} ${n(c(x) + 105)}`;
  return sar(s + cizgi(yol, T, 14));
}
function cepheYakin() {
  tohum = 5; let s = kutu(0, 0, 1200, 900, gok) + orman(() => 760, 60, 160, 330, uzak, 420, 30) + orman(() => 860, 40, 160, 300, orta, 420, 40) + kutu(330, 60, 870, 840, cephe) + kutu(300, 60, 30, 840, golge) + kutu(320, 44, 880, 18, BK);
  for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) {
    const x = 372 + j * 285, y = 100 + k * 205;
    s += kutu(x, y, 214, 150, cam) + kutu(x + 104, y, 6, 150, T) + `<path d="M${x + 14} ${y + 96}l56-82h26l-66 96z" fill="${karistir(cam, T, .18)}"/>`;
    if ((k * 3 + j) % 4 === 1) s += kutu(x + 112, y, 102, 150, karistir(S, T, .45));
    s += kutu(x - 14, y + 84, 242, 68, ahsapAcik); for (let q = 0; q < 20; q++) s += kutu(x - 14 + q * 12.4, y + 84, 7, 68, ahsap);
    s += kutu(x - 20, y + 78, 254, 7, BK) + kutu(x - 24, y + 150, 262, 13, golge);
    if ((k + j) % 2) s += `<path d="M${x + 14} ${y + 80}q-20-34 6-46 8 14 8 24 6-26 28-24-4 30-22 46z" fill="${Y}"/>`;
  }
  return sar(s + cam_(120, 910, 560, Y) + cam_(262, 930, 420, YK) + cam_(20, 920, 400, YK), 1200, 900);
}
function yuruyusYolu() {
  tohum = 23; const W = 1200, U = 380, m = (y) => 600 + 170 * Math.sin((y - U) / 420 * 3.6), g = (y) => 7 + Math.pow((y - U) / 420, 1.4) * 200;
  let sol = '', sag = ''; for (let y = U; y <= 800; y += 10) { sol += `${y > U ? 'L' : 'M'}${n(m(y) - g(y))} ${y}`; sag = `L${n(m(y) + g(y))} ${y}` + sag; }
  let s = kutu(0, 0, W, 800, gok) + `<circle cx="640" cy="215" r="60" fill="${S}"/>` + orman(() => U, 120, 60, 190, uzak, W, 10) + kutu(0, U, W, 420, orta) + `<path d="${sol}${sag}z" fill="${T}"/>`;
  const a = []; for (let i = 0; i < 95; i++) { const y = U + 6 + Math.pow(r(), 1.5) * 400, x = r() * 1400 - 100, h = 70 + (y - U) * 1.35; if (Math.abs(x - m(y)) > g(y) + h * .2) a.push([x, y, h]); }
  a.sort((p, q) => p[1] - q[1]).forEach(([x, y, h], i) => { s += i % 4 ? cam_(x, y, h, i % 2 ? Y : YK) : yaprakli(x, y, h * .8, karistir(Y, S, .12)); });
  return sar(s);
}
function oyunAlani() {
  tohum = 31; let s = kutu(0, 0, 1200, 800, gok) + orman(() => 440, 110, 90, 210, uzak, 1200, 10);
  [60, 250, 880, 1050].forEach((x, i) => { s += blok(x, 450, 120, 5 + i % 2, 52); });
  s += orman(() => 470, 70, 60, 130, orta, 1200, 10) + kutu(0, 460, 1200, 340, Y) + `<ellipse cx="600" cy="640" rx="500" ry="118" fill="${karistir(T, S, .28)}"/>`;
  s += cizgi('M230 670L290 400L350 670M590 670L530 400L590 670M470 670L530 400M290 400H530', ahsap, 14) + cizgi('M350 400V590M390 400V590M440 400V590M480 400V590', BK, 4) + kutu(342, 588, 56, 10, M) + kutu(432, 588, 56, 10, M);
  s += kutu(740, 400, 14, 280, ahsap) + kutu(866, 400, 14, 280, ahsap) + kutu(730, 500, 160, 16, ahsap) + `<path d="M718 406l92-76 92 76z" fill="${Y}"/>` + kutu(740, 456, 140, 8, ahsap);
  s += `<path d="M880 500q70 20 100 100t80 70h-52q-50-6-76-70t-52-76z" fill="${S}"/>` + cizgi('M712 680L742 508M688 680L718 508M694 640h24M700 600h24M706 560h24', BK, 7);
  s += yaprakli(120, 720, 260, YK) + yaprakli(1100, 740, 280, YK) + kutu(150, 726, 150, 12, ahsap) + kutu(164, 738, 10, 30, M) + kutu(276, 738, 10, 30, M);
  return sar(s);
}
function sporSalonu() {
  tohum = 47; let s = kutu(0, 0, 1200, 800, cephe) + kutu(80, 90, 1040, 420, gok);
  const o = tepe((x) => 372 - 60 * Math.sin(x / 300), uzak, 1200, 520) + orman((x) => 360 - 60 * Math.sin(x / 300), 130, 60, 130, uzak, 1100, 40) + orman(() => 510, 110, 90, 210, orta, 1100, 0) + orman(() => 520, 50, 70, 150, Y, 1100, 0);
  s += `<clipPath id="c"><rect x="80" y="90" width="1040" height="420"/></clipPath><g clip-path="url(#c)">${o}</g>`;
  for (let i = 0; i < 5; i++) s += kutu(74 + i * 260, 84, 12, 432, M); s += kutu(74, 84, 1052, 12, M) + kutu(74, 506, 1052, 12, M);
  s += kutu(0, 590, 1200, 210, ahsapAcik); for (let i = 0; i < 5; i++) s += kutu(0, 620 + i * 38, 1200, 2, ahsap);
  [150, 400, 650].forEach((x) => { s += `<path d="M${x} 676h190l14 22h-218z" fill="${M}"/>` + cizgi(`M${x + 160} 676L${x + 178} 510M${x + 178} 540h-58M${x + 178} 510h-34`, BK, 12) + kutu(x + 132, 478, 52, 34, M); });
  s += kutu(910, 560, 220, 10, BK) + kutu(910, 640, 220, 10, BK) + kutu(920, 550, 10, 150, M) + kutu(1110, 550, 10, 150, M);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) { const x = 938 + i * 45, y = 542 + k * 80; s += kutu(x, y, 10, 20, M) + kutu(x + 10, y + 7, 12, 6, BK) + kutu(x + 22, y, 10, 20, M); }
  return sar(s + `<path d="M300 745h260l20 30H276z" fill="${Y}"/><path d="M680 745h260l24 30H690z" fill="${S}"/>`);
}
export const cizimler = { yamac: yamac(), cephe: cepheYakin(), 'yuruyus-yolu': yuruyusYolu(), 'oyun-alani': oyunAlani(), 'spor-salonu': sporSalonu() };
