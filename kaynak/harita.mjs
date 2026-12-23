// Konum haritası: gerçek harita (OpenStreetMap), varlik/konum-harita.js tarayıcıda kurar. Vaziyet planının çizim yardımcıları da burada.
import { yakinYerler, projeKonumu } from './veri.mjs';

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


export const harita = (adet) => `<div class="gercek-harita" data-gercek-harita role="region" aria-label="Çekmeköy haritası: Yeşilsırt Konutları'nın temsili yeri ve ${adet} yakın yer">
<script type="application/json">${JSON.stringify({ proje: projeKonumu, yerler: yakinYerler.slice(0, adet).map(({ ad, uzaklik, rota }) => ({ ad, uzaklik, rota })) })}</script>
<p class="harita-bekle"><span>Harita yükleniyor. Açılmazsa <a href="https://www.openstreetmap.org/?mlat=${projeKonumu[0]}&amp;mlon=${projeKonumu[1]}#map=16/${projeKonumu.join('/')}" target="_blank" rel="noopener">OpenStreetMap'te görün</a>.</span></p></div>`;
