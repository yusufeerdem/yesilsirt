/* Konum haritası: Leaflet ve OpenStreetMap. Kütüphane yalnızca harita ekrana yaklaşınca iner */
{
  const kutu = document.querySelector('[data-gercek-harita]');
  const bolum = kutu.closest('[data-harita]');
  const { proje, yerler } = JSON.parse(kutu.querySelector('script').textContent);
  const kok = document.currentScript.src.replace(/konum-harita\.js.*/, 'leaflet/');
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dokunmatik = matchMedia('(pointer: coarse)').matches;

  const ekle = (etiket, ozellik) => new Promise((tamam, hata) => document.head.append(Object.assign(document.createElement(etiket), ozellik, { onload: tamam, onerror: hata })));
  const yukle = () => Promise.all([ekle('link', { rel: 'stylesheet', href: `${kok}leaflet.css` }), ekle('script', { src: `${kok}leaflet.js` })]);

  const kur = () => {
    kutu.querySelector('.harita-bekle').remove();
    // Fare tekerleği ve tek parmak sayfayı kaydırır; harita tıklanınca ya da iki parmakla gezilir
    const harita = L.map(kutu, { zoomControl: false, scrollWheelZoom: false, dragging: !dokunmatik, zoomSnap: .5, minZoom: 12 });
    L.control.zoom({ position: 'bottomleft', zoomInTitle: 'Yakınlaştırın', zoomOutTitle: 'Uzaklaştırın' }).addTo(harita);
    harita.attributionControl.setPrefix('');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, referrerPolicy: 'strict-origin-when-cross-origin', attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıcıları' }).addTo(harita);
    harita.on('click', () => harita.scrollWheelZoom.enable());
    kutu.addEventListener('mouseleave', () => harita.scrollWheelZoom.disable());

    if (dokunmatik) {
      const ipucu = Object.assign(document.createElement('p'), { className: 'harita-ipucu', textContent: 'Haritayı iki parmakla gezdirin' });
      kutu.append(ipucu);
      let sure;
      kutu.addEventListener('touchmove', (olay) => {
        ipucu.classList.toggle('gorunur', olay.touches.length === 1);
        clearTimeout(sure);
        sure = setTimeout(() => ipucu.classList.remove('gorunur'), 1200);
      }, { passive: true });
    }

    const cizgi = (color, weight) => L.polyline([], { color, weight, interactive: false }).addTo(harita);
    const cizgiler = [cizgi('#12322A', 9), cizgi('#E0A526', 5)];
    const noktalar = yerler.map(({ ad, uzaklik, rota }, i) => L.marker(rota.at(-1), {
      title: `${ad}, ${uzaklik}`, alt: `${i + 1}: ${ad}`, icon: L.divIcon({ className: '', html: `<span class="harita-no">${i + 1}</span>`, iconSize: [34, 34] }),
    }).on('click', () => { if (bolum.dataset.secili !== String(i)) bolum.querySelector(`button[data-yer="${i}"]`).click(); }));

    const goster = (no, canli) => {
      const sec = no === '' || no == null ? null : Number(no);
      const rota = sec === null ? [] : yerler[sec].rota;
      const alan = L.latLngBounds([proje, ...(sec === null ? yerler.slice(0, 4).map((y) => y.rota.at(-1)) : rota)]);
      const ayar = { paddingTopLeft: [64, 72], paddingBottomRight: [64, 56], maxZoom: 16.5 };
      if (canli && !sakin) harita.flyToBounds(alan, { ...ayar, duration: .9 });
      else harita.fitBounds(alan, { ...ayar, animate: false });
      cizgiler.forEach((c) => c.setLatLngs(rota));
      noktalar.forEach((n, i) => { n.getElement()?.classList.toggle('secili', i === sec); n.setZIndexOffset(i === sec ? 500 : 0); });
    };
    harita.fitBounds([proje, yerler[0].rota.at(-1)], { animate: false });
    noktalar.forEach((n) => n.addTo(harita));
    L.marker(proje, { interactive: false, keyboard: false, zIndexOffset: 1000, icon: L.divIcon({ className: '', html: '<span class="harita-proje">Yeşilsırt Konutları</span>', iconSize: [0, 0], iconAnchor: [0, 10] }) }).addTo(harita);
    goster(bolum.dataset.secili ?? bolum.dataset.harita, false);
    bolum.addEventListener('yer-secildi', (olay) => {
      goster(olay.detail, true);
      if (!matchMedia('(min-width: 1100px)').matches) kutu.scrollIntoView({ block: 'center', behavior: sakin ? 'auto' : 'smooth' });
    });
    new ResizeObserver(() => harita.invalidateSize()).observe(kutu);
  };

  new IntersectionObserver((g, gozcu) => {
    if (!g.some((x) => x.isIntersecting)) return;
    gozcu.disconnect();
    yukle().then(kur, () => {});
  }, { rootMargin: '600px 0px' }).observe(kutu);
}
