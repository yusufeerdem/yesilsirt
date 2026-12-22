/* Ana sayfa: giriş videosu, sosyal olanaklar, sayaçlar.
   Hareket azaltma tercihi açıksa hiçbiri çalışmaz; girişte görsel kalır. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const video = document.querySelector('video.giris-gorsel');
  const dikey = matchMedia('(max-width: 759px)');
  let gorunur = true;
  const oynat = () => { if (gorunur && !document.hidden) video.play().catch(() => { /* düşük güç modu: ilk dokunuşta yeniden denenir */ }); };
  const kaynakSec = () => { video.src = dikey.matches ? video.dataset.dikey : video.dataset.yatay; oynat(); };
  video.muted = true;
  video.addEventListener('playing', () => video.classList.add('oynuyor'));
  dikey.addEventListener('change', kaynakSec);
  document.addEventListener('visibilitychange', oynat);
  addEventListener('touchend', () => { if (video.paused) oynat(); }, { passive: true });
  // Giriş ekrandan çıkınca video durur, pil harcamaz
  new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; if (gorunur) oynat(); else video.pause(); }).observe(video);
  kaynakSec();
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const bul = (secici, kok = document) => kok.querySelector(secici);
  const hepsi = (secici, kok = document) => [...kok.querySelectorAll(secici)];
  const sinirla = (x) => Math.min(1, Math.max(0, x));
  document.documentElement.classList.add('hareketli');
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

  /* Sosyal olanaklar: ortadaki adımın görseli gösterilir */
  const hikaye = bul('[data-hikaye]');
  const adimlar = hepsi('.hikaye-adimlar li', hikaye);
  const gorseller = hepsi('.hikaye-gorsel img', hikaye);
  gorseller.forEach((g) => { g.loading = 'eager'; });

  const isle = () => {
    const cizgi = innerHeight * (innerWidth < 1100 ? .72 : .55);
    let etkin = 0;
    adimlar.forEach((a, i) => { if (a.getBoundingClientRect().top < cizgi) etkin = i; });
    [adimlar, gorseller].forEach((l) => l.forEach((x, i) => x.classList.toggle('etkin', i === etkin)));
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
