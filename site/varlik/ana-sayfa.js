/* Ana sayfa: kaydırmaya bağlı giriş, sosyal olanaklar, sayaçlar.
   Hareket azaltma tercihi açıksa hiçbiri çalışmaz; sayfa ilk sahneyle düz görünür. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const bul = (secici, kok = document) => kok.querySelector(secici);
  const hepsi = (secici, kok = document) => [...kok.querySelectorAll(secici)];
  const sinirla = (x) => Math.min(1, Math.max(0, x));
  document.documentElement.classList.add('hareketli');
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

  /* Giriş: video kare kare hazırlandı, kaydırma hangi karenin çizileceğini seçer */
  const giris = bul('.giris');
  const tuval = bul('canvas', giris);
  const cizim = tuval.getContext('2d');
  const toplam = Number(giris.dataset.kareSayisi);
  const kareler = new Array(toplam);
  const sahneler = hepsi('.sahne', giris);
  const mesafe = () => giris.offsetHeight - innerHeight;
  let cizilen = -1;
  let hedef = 0;
  let sahne = 0;

  const enYakin = (no) => {
    for (let u = 0; u < toplam; u++) {
      if (kareler[no - u]) return no - u;
      if (kareler[no + u]) return no + u;
    }
    return -1;
  };
  const ciz = () => {
    const no = enYakin(Math.round(hedef * (toplam - 1)));
    if (no < 0 || no === cizilen) return;
    cizim.drawImage(kareler[no], 0, 0, tuval.width, tuval.height);
    tuval.classList.add('hazir');
    cizilen = no;
  };
  // Önce seyrek kareler gelir, araları sonra dolar; telefonda her ikinci kare yeter
  const yukle = async () => {
    const adimlar = innerWidth < 760 ? [16, 8, 4, 2] : [16, 8, 4, 2, 1];
    const sira = [...new Set(adimlar.flatMap((a) => Array.from({ length: Math.ceil(toplam / a) }, (_, i) => i * a)).concat(toplam - 1))];
    const birini = async () => {
      while (sira.length) {
        const no = sira.shift();
        const resim = new Image();
        resim.src = `varlik/giris/${String(no + 1).padStart(2, '0')}.webp`;
        try { await resim.decode(); kareler[no] = resim; ciz(); } catch { /* kare gelmezse en yakını kullanılır */ }
      }
    };
    await Promise.all(Array.from({ length: 6 }, birini));
  };
  if (document.readyState === 'complete') yukle(); else addEventListener('load', yukle);

  hepsi('[data-sahne-adim]', giris).forEach((d) => d.addEventListener('click', () => {
    const yeni = Math.min(sahneler.length - 1, Math.max(0, sahne + Number(d.dataset.sahneAdim)));
    scrollTo({ top: giris.offsetTop + mesafe() * [0, .5, .95][yeni], behavior: 'smooth' });
  }));

  /* Sosyal olanaklar: ortadaki adımın görseli gösterilir */
  const hikaye = bul('[data-hikaye]');
  const adimlar = hepsi('.hikaye-adimlar li', hikaye);
  const gorseller = hepsi('.hikaye-gorsel img', hikaye);
  gorseller.forEach((g) => { g.loading = 'eager'; });

  const paralaks = hepsi('[data-paralaks]');
  const isle = () => {
    const ilerleme = sinirla((scrollY - giris.offsetTop) / mesafe());
    hedef = ilerleme;
    ciz();
    const yeni = ilerleme < .33 ? 0 : ilerleme < .7 ? 1 : 2;
    if (yeni !== sahne) {
      sahne = yeni;
      sahneler.forEach((s, i) => s.classList.toggle('etkin', i === sahne));
      bul('[data-sahne-no]', giris).textContent = `0${sahne + 1}`;
    }

    const cizgi = innerHeight * (innerWidth < 1100 ? .72 : .55);
    let etkin = 0;
    adimlar.forEach((a, i) => { if (a.getBoundingClientRect().top < cizgi) etkin = i; });
    [adimlar, gorseller].forEach((l) => l.forEach((x, i) => x.classList.toggle('etkin', i === etkin)));

    paralaks.forEach((k) => {
      const { top, height } = k.getBoundingClientRect();
      const oran = sinirla((innerHeight - top) / (innerHeight + height));
      k.firstElementChild.style.transform = `translateY(${(oran - .5) * 10}%) scale(1.12)`;
    });
  };
  let bekliyor = false;
  const iste = () => {
    if (bekliyor) return;
    bekliyor = true;
    requestAnimationFrame(() => { bekliyor = false; isle(); });
  };
  addEventListener('scroll', iste, { passive: true });
  addEventListener('resize', iste);
  isle();

  /* Rakamlar sayarak gelir, daire kartları sırayla belirir */
  const say = (oge) => {
    const son = Number(oge.textContent);
    const ilk = Number(oge.dataset.say);
    const basla = performance.now();
    const adim = (an) => {
      const t = sinirla((an - basla) / 1400);
      oge.textContent = Math.round(ilk + (son - ilk) * (1 - (1 - t) ** 3));
      if (t < 1) requestAnimationFrame(adim);
    };
    requestAnimationFrame(adim);
  };
  const gozcu = new IntersectionObserver((girenler) => girenler.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    gozcu.unobserve(target);
    if (target.dataset.say) say(target); else target.classList.remove('sirada');
  }), { rootMargin: '0px 0px -10% 0px' });
  hepsi('[data-say]').forEach((o) => gozcu.observe(o));
  hepsi('.daire').forEach((o) => {
    if (o.getBoundingClientRect().top > innerHeight) o.classList.add('sirada');
    gozcu.observe(o);
  });
}
