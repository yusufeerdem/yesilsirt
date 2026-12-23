/* Ortak davranış: üst menü, telefon menüsü, talep paneli, form denetimi */
{
  const bul = (secici, kok = document) => kok.querySelector(secici);
  const hepsi = (secici, kok = document) => [...kok.querySelectorAll(secici)];

  // Üst menü yalnızca ana sayfada, girişin en üstünde şeffaftır
  const ustMenu = bul('.ust-menu');
  if (ustMenu.classList.contains('seffaf')) {
    const giris = bul('.giris');
    const ayarla = () => {
      ustMenu.classList.toggle('seffaf', scrollY < 24);
      document.documentElement.classList.toggle('giriste', giris.getBoundingClientRect().bottom > innerHeight * .4);
    };
    addEventListener('scroll', ayarla, { passive: true });
    ayarla();
  }

  // Pencereler: açan düğme data-ac="kimlik", kapatan düğme data-kapat taşır
  hepsi('[data-ac]').forEach((dugme) => dugme.addEventListener('click', () => {
    const acik = bul('dialog[open]');
    if (acik) acik.close();
    const pencere = document.getElementById(dugme.dataset.ac);
    // Gönderilmiş form yeniden açılınca boş hâliyle gelir
    const form = bul('.talep-formu', pencere);
    if (form?.hidden) {
      form.hidden = false;
      form.nextElementSibling.hidden = true;
    }
    if (dugme.dataset.tip) bul('[name=tip]', pencere).value = dugme.dataset.tip;
    pencere.showModal();
  }));
  hepsi('dialog').forEach((pencere) => pencere.addEventListener('click', (olay) => {
    if (olay.target === pencere || olay.target.closest('[data-kapat]')) pencere.close();
  }));

  // Sayfadaki talep formu ekrana gelince telefondaki sabit "Bilgi alın" düğmesi çekilir
  const sayfaFormu = bul('main .talep-formu');
  if (sayfaFormu) new IntersectionObserver(([g]) => document.documentElement.classList.toggle('formda', g.isIntersecting), { rootMargin: '0px 0px -10% 0px' }).observe(sayfaFormu.parentElement);

  // Talep formu
  const kurallar = {
    ad: (d) => d.trim().length > 1 ? '' : 'Adınızı yazın.',
    telefon: (d) => /^\d{10,13}$/.test(d.replace(/[\s().+-]/g, '')) ? '' : 'Telefon numaranızı alan koduyla yazın.',
    eposta: (d) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.trim()) ? '' : 'E-posta adresini ad@ornek.com biçiminde yazın.',
    izin: (d, alan) => alan.checked ? '' : 'Size dönebilmemiz için bu izni verin.',
  };
  const denetle = (alan) => {
    const kural = kurallar[alan.name];
    if (!kural) return true;
    const ileti = kural(alan.value, alan);
    const hata = document.getElementById(alan.getAttribute('aria-describedby'));
    hata.textContent = ileti;
    hata.hidden = !ileti;
    alan.setAttribute('aria-invalid', String(Boolean(ileti)));
    return !ileti;
  };
  hepsi('.talep-formu').forEach((form) => {
    form.addEventListener('submit', async (olay) => {
      olay.preventDefault();
      const hatali = [...form.elements].filter((alan) => alan.name && !denetle(alan));
      if (hatali.length) return hatali[0].focus();
      const dugme = bul('[type=submit]', form), hata = bul('[data-gonderim-hatasi]', form), yazi = dugme.textContent;
      hata.hidden = true;
      dugme.disabled = true;
      dugme.textContent = 'Gönderiliyor';
      const ileti = window.talepGonder ? await window.talepGonder(Object.fromEntries(new FormData(form))) : 'Talebiniz gönderilemedi. Sayfayı yenileyip yeniden deneyin.';
      dugme.disabled = false;
      dugme.textContent = yazi;
      if (ileti) {
        hata.textContent = ileti;
        hata.hidden = false;
        return dugme.focus();
      }
      form.reset();
      form.hidden = true;
      const sonuc = form.nextElementSibling;
      sonuc.hidden = false;
      sonuc.focus();
    });
    form.addEventListener('input', ({ target }) => {
      if (target.getAttribute('aria-invalid') === 'true') denetle(target);
    });
  });

  // Bölümler ekrana girince aşağıdan gelir; ekranda olanlar hiç gizlenmez
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('hareketli');
    const gozcu = new IntersectionObserver((girenler) => girenler.forEach((g) => {
      if (!g.isIntersecting) return;
      g.target.classList.remove('bekliyor');
      gozcu.unobserve(g.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    hepsi('main > section:not(.giris) > *, main > section > .kap > *').forEach((oge) => {
      if (oge.closest('.giris') || oge.matches('.kap, .orman-doku') || oge.closest('.nedenler') || oge.getBoundingClientRect().top < innerHeight) return;
      oge.classList.add('bekliyor');
      requestAnimationFrame(() => oge.classList.add('belirir'));
      gozcu.observe(oge);
    });
  }

  // Konum: listeden ya da haritadan seçilen yer işaretlenir, projeden oraya giden yol çizilir
  const harita = bul('[data-harita]');
  if (harita) {
    const dugmeler = hepsi('button[data-yer]', harita);
    const sec = (no) => {
      dugmeler.forEach((d) => d.setAttribute('aria-pressed', String(d.dataset.yer === no)));
      hepsi('.nokta, .tarif', harita).forEach((n) => n.classList.toggle('secili', n.dataset.yer === no));
      harita.dataset.secili = no ?? '';
      harita.dispatchEvent(new CustomEvent('yer-secildi', { detail: no }));
    };
    dugmeler.forEach((d) => d.addEventListener('click', () => {
      sec(d.getAttribute('aria-pressed') === 'true' ? null : d.dataset.yer);
      // Telefonda harita listenin üstünde kalır; seçilen yer ekrana gelir
      bul('.nokta.secili', harita)?.scrollIntoView({
        block: matchMedia('(min-width: 1100px)').matches ? 'nearest' : 'center',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    }));
    hepsi('.nokta', harita).forEach((n) => n.addEventListener('click', () => sec(n.dataset.yer)));
    sec(harita.dataset.harita || '1'); // açılışta: konumda orman girişi, vaziyet planında yürüyüş yolu
  }

  // İletişim: ofis şu an açık mı (İstanbul saatiyle)
  const durum = bul('[data-ofis-durumu]');
  if (durum) {
    const parca = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const [acilis, kapanis] = parca.weekday === 'Sun' ? [10, 17] : [9, 18];
    const saat = Number(parca.hour);
    const acik = saat >= acilis && saat < kapanis;
    durum.textContent = acik ? `Şu an açık, ${kapanis}.00'de kapanıyor` : 'Şu an kapalı';
    durum.classList.toggle('acik', acik);
    durum.hidden = false;
  }
}
