// Vaziyet planının ölçülerini ve bitki yerlerini 3B çizim için JSON olarak yazar: node araclar/vaziyet_olcu.mjs > olcu.json
import { olcu } from '../kaynak/vaziyet.mjs';
const { engel, ormanY, caddeY, M, park, bloklar, ...o } = olcu;
let t = 11; const r = () => { t = (t * 16807) % 2147483647; return t / 2147483647; };
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const parkta = ([x, y]) => ((x - M[0]) / 214) ** 2 + ((y - M[1]) / 138) ** 2 < 1;
const ek = (liste, deneme, uygun, ara) => { for (let i = 0; i < deneme; i++) { const p = [-60 + r() * 980, -190 + r() * 960]; if (!uygun(p)) continue; if (liste.some((q) => Math.abs(q[0] - p[0]) < ara && uz(q, p) < ara * (.8 + r() * .4))) continue; liste.push([+p[0].toFixed(1), +p[1].toFixed(1)]); } return liste; };
// Yatık bakışta yüksek ağaç arkasını kapatır: blokların ve yolların önünde yer açılır
const kume = ([x, y]) => Math.sin(x / 41 + 1.3) * Math.cos(y / 33) + Math.sin((x + y) / 57) * .7 + r() * .9 > .55; // ağaçlar öbek öbek durur
const onu = ([x, y]) => bloklar.some((b) => Math.abs(b.x - x) < 70 && y > b.y && y - b.y < 62);
const orman = ek([], 60000, (p) => (p[1] < ormanY(p[0]) + 8 || ((p[0] < 30 || p[0] > 838) && p[1] < caddeY(p[0]) - 46)) && !engel(p, 10) && !onu(p), 10.5);
const kenar = ek([], 5000, (p) => p[1] >= ormanY(p[0]) && p[1] < caddeY(p[0]) - 34 && !parkta(p) && !engel(p, 10) && !onu(p) && kume(p), 14);
const parkAgac = ek([], 1600, (p) => parkta(p) && !engel(p, 10) && kume(p), 22);
const guney = ek([], 6000, (p) => p[1] > caddeY(p[0]) + 34, 15);
const cali = ek([], 9000, (p) => p[1] > ormanY(p[0]) - 10 && p[1] < caddeY(p[0]) - 20 && !engel(p, 3) && (parkta(p) ? r() < .12 : kume(p) || r() < .15), 7);
console.log(JSON.stringify({ ...o, M, park, bloklar, agac: { orman, kenar, parkAgac, guney, cali } }));
