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
