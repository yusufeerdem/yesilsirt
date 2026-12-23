/* Ana sayfa: giriş videosu, tanıtım filmi, yaşam alanları, daire tipleri.
   Video HTML içindeki autoplay ile kendiliğinden başlar; bu kod yalnızca gerektiğinde durdurur ya da yeniden başlatır. */
{
  const video = document.querySelector('video.giris-gorsel');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
    video.hidden = true;
  } else {
    const dikey = matchMedia('(max-width: 759px)');
    let gorunur = true, yedek = null;
    // Düşük güç modunda iPhone videoyu engeller: aynı dosya hareketli görsel olarak hemen oynar ve öyle kalır.
    // mp4 görselini yalnızca Safari açar; ötekilerde durağan görsel kalır, ilk dokunuşta video yeniden denenir.
    const yedekAc = () => {
      if (yedek) return;
      yedek = new Image();
      yedek.className = 'giris-gorsel';
      yedek.alt = '';
      yedek.onerror = () => yedek.remove();
      yedek.src = video.currentSrc || video.querySelector(dikey.matches ? 'source' : 'source:last-of-type').src;
      video.after(yedek);
    };
    const oynat = () => {
      if (yedek?.isConnected) return;
      if (gorunur && video.paused && !document.hidden) video.play().catch((hata) => { if (hata.name === 'NotAllowedError') yedekAc(); });
    };
    // Ekran döndürülünce ya da eski tarayıcı yanlış dosyayı seçince doğru sürüme geç
    const denetle = () => {
      const dogru = dikey.matches ? 'giris-dikey.mp4' : 'giris.mp4';
      if (video.currentSrc.includes(`/${dogru}`)) return;
      video.src = `varlik/video/${dogru}`;
      if (yedek?.isConnected) yedek.src = video.src; else oynat();
    };
    dikey.addEventListener('change', denetle);
    if (video.readyState) denetle(); else video.addEventListener('loadedmetadata', denetle, { once: true });
    document.addEventListener('visibilitychange', oynat);
    addEventListener('touchend', oynat, { passive: true });
    oynat();
    // Giriş ekrandan çıkınca video durur, pil harcamaz
    new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; if (gorunur) oynat(); else video.pause(); }).observe(video);
  }
}

/* Sayfadaki tanıtım filmi: ekrana girince kendiliğinden, sessiz başlar; ekrandan çıkınca durur. Her ekranda yataydır,
   telefonda rozetleri büyütülmüş "mobil" sürüm oynar. Sessizken ses izi olmayan hafif dosya oynar; ses açılınca sesli
   dosya baştan başlar, bitince sessiz döngüye dönülür. Başlatma düğmesi yoktur; filme dokunmak duraklatır ya da sürdürür.
   Tarayıcı videoyu engellerse (iPhone düşük güç modu) aynı dosya Safari'de hareketli görsel olarak oynar.
   Hareket azaltma ya da veri tasarrufu açıksa kendiliğinden başlamaz, ses düğmesiyle başlar. */
{
  const kutu = document.querySelector('[data-film]');
  const film = kutu.querySelector('video');
  const ses = kutu.querySelector('[data-film-ses]');
  const dar = matchMedia('(max-width: 759px)');
  const buyuk = document.getElementById('film-penceresi');
  let istenen = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
  let gorunur = false, sesli = false, yedek = null;
  const yaz = () => ses.querySelectorAll('[data-durum]').forEach((x) => { x.hidden = (x.dataset.durum === 'acik') !== sesli; });
  const sec = () => {
    const surum = (dar.matches ? 'mobil' : 'yatay') + (sesli ? '' : 'Sessiz');
    if (film.dataset.surum === surum) return;
    const an = film.dataset.surum?.endsWith('Sessiz') === !sesli ? film.currentTime : 0; // yalnızca ekran değiştiyse kaldığı yer korunur
    film.dataset.surum = surum;
    film.muted = !sesli;
    film.loop = !sesli;
    film.preload = 'auto';
    film.src = film.dataset[surum];
    if (an) film.addEventListener('loadedmetadata', () => { film.currentTime = an; }, { once: true });
  };
  const yedekKaldir = () => { yedek?.remove(); yedek = null; };
  const yedekAc = () => {
    if (yedek || sesli) return;
    yedek = new Image();
    yedek.className = 'film-yedek';
    yedek.alt = '';
    yedek.onerror = yedekKaldir; // mp4 görselini yalnızca Safari açar; ötekilerde kapak kalır
    yedek.src = film.dataset[film.dataset.surum];
    film.before(yedek);
  };
  const uygula = () => {
    if (!istenen || !gorunur || document.hidden || buyuk.open) { film.pause(); return; }
    sec();
    if (film.paused) film.play().catch((hata) => { if (hata.name === 'NotAllowedError') yedekAc(); });
  };
  const sesAyarla = (acik) => { sesli = acik; sec(); yaz(); uygula(); };
  film.defaultMuted = film.muted = true;
  kutu.querySelector('[data-film-dugmeler]').hidden = false;
  film.addEventListener('playing', () => { kutu.classList.add('basladi'); yedekKaldir(); });
  film.addEventListener('ended', () => sesAyarla(false));
  ses.addEventListener('click', () => { istenen = gorunur = true; sesAyarla(!sesli); });
  film.addEventListener('click', () => {
    if (yedek) { uygula(); return; }
    istenen = film.paused;
    uygula();
  });
  // Kaydırma başlar başlamaz iner, film ekrana geldiğinde hazır olur
  if (istenen) addEventListener('scroll', sec, { once: true, passive: true });
  // Engellenen video ilk dokunuşta yeniden denenir
  ['touchend', 'click'].forEach((o) => addEventListener(o, (olay) => { if (yedek && !kutu.contains(olay.target)) uygula(); }, { passive: true }));
  new IntersectionObserver(([g]) => { gorunur = g.intersectionRatio >= .1; uygula(); }, { threshold: [0, .1] }).observe(kutu);
  dar.addEventListener('change', () => { if (film.dataset.surum) { yedekKaldir(); sec(); uygula(); } });
  document.addEventListener('visibilitychange', uygula);
  // Tam ekran pencere açılınca buradaki film durur, kapanınca sessiz sürer
  document.querySelector('[data-ac="film-penceresi"]').addEventListener('click', () => { sesAyarla(false); film.pause(); });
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

/* Yaşam alanları: fotoğraflar kendiliğinden sırayla geçer, ada basınca o alan açılır ve daha uzun kalır.
   Süreyi seçili adın üstündeki safran çizginin CSS animasyonu tutar: çizgi dolunca sıradakine geçilir, bekletilince çizgi de durur.
   Ekran dışında, fare ya da klavye odağı sahnedeyken bekler; fotoğrafa dokunmak duraklatır ya da sürdürür.
   Hareket azaltma açıksa animasyon olmadığı için kendiliğinden geçmez. */
{
  const sahne = document.querySelector('[data-sahne]');
  const alanlar = [...sahne.querySelectorAll('.alanlar li')];
  const resimler = [...sahne.querySelectorAll('.sahne-foto img')];
  const sec = (sira, elle = false) => {
    alanlar.forEach((x, i) => {
      x.classList.toggle('etkin', i === sira);
      x.classList.toggle('elle', elle && i === sira);
      x.querySelector('button').setAttribute('aria-pressed', String(i === sira));
    });
    resimler.forEach((x, i) => x.classList.toggle('etkin', i === sira));
  };
  alanlar.forEach((x, i) => {
    x.querySelector('button').addEventListener('click', () => { sahne.classList.remove('durdu'); sec(i, true); });
    x.addEventListener('animationend', () => {
      const sonraki = (i + 1) % alanlar.length;
      // Yavaş bağlantıda sıradaki fotoğraf inmeden geçilmez
      const gec = () => { if (x.classList.contains('etkin')) sec(sonraki); };
      resimler[sonraki].loading = 'eager';
      resimler[sonraki].decode().then(gec, gec);
    });
  });
  sahne.querySelector('.sahne-foto').addEventListener('click', () => sahne.classList.toggle('durdu'));
  new IntersectionObserver(([g]) => sahne.classList.toggle('oynuyor', g.isIntersecting), { threshold: .3 }).observe(sahne);
  // Fotoğraflar bölüme yaklaşınca iner; ilk açılışta videonun hızını kesmez
  const yakin = new IntersectionObserver(([g]) => {
    if (!g.isIntersecting) return;
    resimler.forEach((x) => { x.loading = 'eager'; });
    yakin.disconnect();
  }, { rootMargin: '150% 0px' });
  yakin.observe(sahne);
}

/* Daire tipleri: üzerine gelinen ya da klavyeyle seçilen tipin fotoğrafı görünür */
{
  const kok = document.querySelector('[data-tipler]');
  const resimler = [...kok.querySelectorAll('.tip-foto img')];
  kok.querySelectorAll('.tip-satirlari a').forEach((satir, sira) => ['pointerenter', 'focus'].forEach((olay) => satir.addEventListener(olay, () => {
    resimler.forEach((x, i) => { if (i === sira) x.loading = 'eager'; x.classList.toggle('etkin', i === sira); });
  })));
}
