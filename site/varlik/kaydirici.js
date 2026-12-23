/* Kaydırıcı: parmakla, okla, klavyeyle ya da oda listesinden ilerler; kat planındaki oda da işaretlenir */
{
  const bul = (secici, kok = document) => kok.querySelector(secici);
  const hepsi = (secici, kok = document) => [...kok.querySelectorAll(secici)];
  const iki = (x) => String(x).padStart(2, '0');
  const sakin = matchMedia('(prefers-reduced-motion: reduce)');

  const pencere = bul('#tam-ekran');
  const buyuk = pencere && bul(':scope > img', pencere);
  let acikGit = null;

  hepsi('[data-kaydirici]').forEach((kok) => {
    const serit = bul('.kaydirma', kok);
    const kareler = hepsi('.kare', serit);
    const resimler = kareler.filter((k) => k.matches('[data-buyut]'));
    let sira = 0;

    const goster = (yeni) => {
      sira = yeni;
      bul('[data-sira]', kok).textContent = iki(sira + 1);
      bul('[data-gosterilen]', kok).textContent = kareler[sira].dataset.ad;
      const olcu = bul('[data-gosterilen-olcu]', kok);
      if (olcu) olcu.textContent = kareler[sira].dataset.olcu;
      hepsi('[data-git][aria-current]', kok).forEach((d) => d.setAttribute('aria-current', String(Number(d.dataset.git) === sira)));
      hepsi('.tip-plan [data-oda-no]', kok).forEach((o) => o.classList.toggle('secili', Number(o.dataset.odaNo) === sira));
    };
    const git = (yeni) => {
      goster((yeni + kareler.length) % kareler.length);
      serit.scrollTo({ left: sira * serit.clientWidth, behavior: sakin.matches ? 'auto' : 'smooth' });
    };

    // Parmakla kaydırma durunca sayaç yerine oturur
    let bekle;
    serit.addEventListener('scroll', () => {
      clearTimeout(bekle);
      bekle = setTimeout(() => {
        const yeni = Math.round(serit.scrollLeft / serit.clientWidth);
        if (yeni !== sira) goster(yeni); // aynı ad ekran okuyucuda iki kez okunmasın
      }, 120);
    }, { passive: true });
    // Ekran boyutu değişince aynı görselde kal
    new ResizeObserver(() => { serit.scrollLeft = sira * serit.clientWidth; }).observe(serit);

    hepsi('[data-adim]', kok).forEach((d) => d.addEventListener('click', () => git(sira + Number(d.dataset.adim))));
    hepsi('[data-git]', kok).forEach((d) => d.addEventListener('click', () => {
      git(Number(d.dataset.git));
    }));
    // Plandaki odaya dokununca o odanın görseli gelir (klavyede aynı işi oda listesi yapar)
    hepsi('.plan [data-oda-no]', kok).forEach((o) => o.addEventListener('click', () => git(Number(o.dataset.odaNo))));
    serit.addEventListener('keydown', (olay) => {
      const adim = { ArrowLeft: -1, ArrowRight: 1 }[olay.key];
      if (adim) { olay.preventDefault(); git(sira + adim); }
    });

    const buyut = (yeni) => {
      pencere.classList.remove('planda');
      const no = (yeni + resimler.length) % resimler.length;
      const resim = bul('img', resimler[no]);
      buyuk.src = resim.getAttribute('src');
      buyuk.alt = resim.alt;
      bul('[data-buyuk-ad]', pencere).textContent = resimler[no].dataset.ad;
      bul('[data-buyuk-sira]', pencere).textContent = `${iki(no + 1)} / ${iki(resimler.length)}`;
      git(no);
    };
    resimler.forEach((d, i) => d.addEventListener('click', () => {
      acikGit = (adim) => buyut(sira + adim);
      buyut(i);
      pencere.showModal();
    }));
    goster(0);
  });

  if (pencere) {
    hepsi('[data-plan]').forEach((d) => d.addEventListener('click', () => {
      acikGit = () => {};
      buyuk.src = d.dataset.plan;
      buyuk.alt = `${d.dataset.ad}, numaralı`;
      bul('[data-buyuk-ad]', pencere).textContent = d.dataset.ad;
      pencere.classList.add('planda');
      pencere.showModal();
    }));
    hepsi('[data-adim]', pencere).forEach((d) => d.addEventListener('click', () => acikGit(Number(d.dataset.adim))));
    pencere.addEventListener('keydown', (olay) => {
      const adim = { ArrowLeft: -1, ArrowRight: 1 }[olay.key];
      if (adim) { olay.preventDefault(); acikGit(adim); }
    });
  }
}
