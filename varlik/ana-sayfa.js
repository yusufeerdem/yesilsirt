/* Ana sayfa: giriş videosu, sosyal olanaklar, sayaçlar.
   Video HTML içindeki autoplay ile kendiliğinden başlar; bu kod yalnızca gerektiğinde durdurur ya da yeniden başlatır. */
{
  const video = document.querySelector('video.giris-gorsel');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
    video.hidden = true;
  } else {
    const dikey = matchMedia('(max-width: 759px)');
    let gorunur = true;
    const oynat = () => {
      if (gorunur && video.paused && !document.hidden) video.play().catch(() => { /* düşük güç modu: ilk dokunuşta yeniden denenir */ });
    };
    // Ekran döndürülünce ya da eski tarayıcı yanlış dosyayı seçince doğru sürüme geç
    const denetle = () => {
      const dogru = dikey.matches ? 'giris-dikey.mp4' : 'giris.mp4';
      if (!video.currentSrc.includes(`/${dogru}`)) { video.src = `varlik/video/${dogru}`; oynat(); }
    };
    dikey.addEventListener('change', denetle);
    if (video.readyState) denetle(); else video.addEventListener('loadedmetadata', denetle, { once: true });
    document.addEventListener('visibilitychange', oynat);
    addEventListener('touchend', oynat, { passive: true });
    // Giriş ekrandan çıkınca video durur, pil harcamaz
    new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; if (gorunur) oynat(); else video.pause(); }).observe(video);
  }
}

/* Sayfadaki tanıtım filmi: ekrana gelince sessiz başlar (tarayıcılar sesli başlatmaya izin vermez), ekrandan çıkınca durur.
   Ses ilk açıldığında film başa döner. Hareket azaltma ya da veri tasarrufu açıksa kendiliğinden başlamaz. */
{
  const kutu = document.querySelector('[data-film]');
  const film = kutu.querySelector('video');
  const ses = kutu.querySelector('[data-film-ses]');
  const oynatici = kutu.querySelector('[data-film-oynat]');
  const dik = matchMedia('(max-width: 759px) and (orientation: portrait)');
  const buyuk = document.getElementById('film-penceresi');
  let istenen = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
  let gorunur = false, sesAcildi = false;
  const durum = (dugme, acik) => dugme.querySelectorAll('[data-durum]').forEach((x) => { x.hidden = (x.dataset.durum === 'acik') !== acik; });
  const yaz = () => {
    durum(ses, !film.muted);
    durum(oynatici, !film.paused);
    oynatici.setAttribute('aria-label', film.paused ? 'Filmi oynatın' : 'Filmi duraklatın');
    film.loop = film.muted; // sesli izlenen film sonunda durur
  };
  const sec = () => {
    const surum = dik.matches ? 'dikey' : 'yatay';
    if (film.dataset.surum === surum) return;
    const an = film.currentTime;
    film.dataset.surum = surum;
    film.preload = 'auto';
    film.src = film.dataset[surum];
    if (an) film.addEventListener('loadedmetadata', () => { film.currentTime = an; }, { once: true });
  };
  const uygula = () => {
    if (istenen && gorunur && !document.hidden && !buyuk.open) { sec(); film.play().catch(() => { /* düşük güç modu: oynat düğmesi görünür */ }); } else film.pause();
  };
  film.muted = true;
  kutu.querySelector('[data-film-dugmeler]').hidden = false;
  ['play', 'pause', 'volumechange'].forEach((o) => film.addEventListener(o, yaz));
  film.addEventListener('playing', () => kutu.classList.add('basladi'));
  film.addEventListener('ended', () => { istenen = false; yaz(); });
  ses.addEventListener('click', () => {
    film.muted = !film.muted;
    if (film.muted) return;
    sec();
    if (!sesAcildi) film.currentTime = 0;
    sesAcildi = true;
    istenen = gorunur = true;
    uygula();
  });
  oynatici.addEventListener('click', () => { istenen = film.paused; if (istenen) gorunur = true; uygula(); });
  new IntersectionObserver(([g]) => { gorunur = g.intersectionRatio >= .4; uygula(); }, { threshold: [0, .4] }).observe(kutu);
  dik.addEventListener('change', () => { if (film.dataset.surum) { sec(); uygula(); } });
  document.addEventListener('visibilitychange', uygula);
  // Tam ekran pencere açılınca buradaki film durur, kapanınca sessiz sürer
  document.querySelector('[data-ac="film-penceresi"]').addEventListener('click', () => { film.muted = true; film.pause(); });
  buyuk.addEventListener('close', uygula);
  yaz();
}

/* Tam ekran film: yalnızca düğmeye basılınca iner. Ekran dikse dikey, değilse yatay sürüm açılır.
   Esc'i <dialog> kendisi karşılar; kapanınca film durur. Hareket azaltma açıksa oynatmayı kişi başlatır. */
{
  const pencere = document.getElementById('film-penceresi');
  const film = pencere.querySelector('video');
  const dik = matchMedia('(orientation: portrait)');
  const sec = () => {
    const surum = dik.matches ? 'dikey' : 'yatay';
    if (film.dataset.surum === surum) return;
    const an = film.currentTime, oynuyordu = !film.paused;
    film.dataset.surum = surum;
    film.poster = film.dataset[dik.matches ? 'kapakDikey' : 'kapakYatay'];
    film.preload = 'auto';
    film.src = film.dataset[surum];
    if (an) film.addEventListener('loadedmetadata', () => { film.currentTime = an; if (oynuyordu) film.play().catch(() => {}); }, { once: true });
  };
  document.querySelector('[data-ac="film-penceresi"]').addEventListener('click', () => {
    sec();
    film.currentTime = 0;
    film.muted = false;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) film.play().catch(() => { /* tarayıcı izin vermezse oynat düğmesi görünür */ });
  });
  dik.addEventListener('change', () => { if (pencere.open) sec(); });
  pencere.addEventListener('close', () => film.pause());
}

/* Neden Yeşilsırt: geniş ekranda sahne sabit kalır, kaydıkça sıradaki maddenin kanıtı görünür.
   Hareket azaltma açıksa geçiş aynı yerde, animasyonsuz olur. Dar ekranda düzen CSS ile alt altadır. */
{
  const bolum = document.querySelector('[data-nedenler]');
  const maddeler = [...bolum.querySelectorAll('ol > li')].filter((l) => l.querySelector('.kanit'));
  const sahne = bolum.querySelector('.nedenler-sahne');
  const genis = matchMedia('(min-width: 1100px) and (min-height: 620px)');
  const azalt = matchMedia('(prefers-reduced-motion: reduce)');
  bolum.classList.add('sabit');
  const yol = () => bolum.offsetHeight - sahne.offsetHeight;
  const ustBosluk = () => parseFloat(getComputedStyle(sahne).top) || 0;
  let bekliyor = false;
  const isle = () => {
    bekliyor = false;
    if (!genis.matches) return;
    const oran = (ustBosluk() - bolum.getBoundingClientRect().top) / yol();
    const sira = Math.min(maddeler.length - 1, Math.max(0, Math.floor(oran * maddeler.length)));
    maddeler.forEach((x, i) => x.classList.toggle('etkin', i === sira));
  };
  const iste = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(isle); } };
  const git = (i) => scrollTo({ top: scrollY + bolum.getBoundingClientRect().top - ustBosluk() + yol() * (i + .5) / maddeler.length, behavior: azalt.matches ? 'instant' : 'smooth' });
  maddeler.forEach((x, i) => {
    // Listeden seçilebilir; klavyeyle gelinen bağlantının kanıtı da öne gelir
    x.querySelector('.neden-metni').addEventListener('click', () => { if (genis.matches && !x.classList.contains('etkin')) git(i); });
    x.addEventListener('focusin', () => { if (genis.matches && !x.classList.contains('etkin')) git(i); });
  });
  addEventListener('scroll', iste, { passive: true });
  addEventListener('resize', iste);
  isle();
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
  // Görseller bölüme yaklaşınca iner; ilk açılışta videonun hızını kesmez
  const yakin = new IntersectionObserver(([g]) => {
    if (!g.isIntersecting) return;
    gorseller.forEach((x) => { x.loading = 'eager'; });
    yakin.disconnect();
  }, { rootMargin: '150% 0px' });
  yakin.observe(hikaye);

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
