{
  const d = document, b = d.body, hd = d.getElementById('hd');
  const onScroll = () => hd && hd.classList.toggle('sc', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const bg = d.querySelector('.burger');
  if (bg) bg.addEventListener('click', () => { const o = b.classList.toggle('mopen'); bg.setAttribute('aria-expanded', o); });
  d.querySelectorAll('.mnav a').forEach(a => a.addEventListener('click', () => b.classList.remove('mopen')));
  addEventListener('keydown', e => { if (e.key === 'Escape') b.classList.remove('mopen'); });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  d.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 6) * 60 + 'ms'; io.observe(el); });

  d.querySelectorAll('form.devis').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const v = n => (f.elements[n] ? f.elements[n].value : '');
    const body = 'Nom : ' + v('nom') + '\nTéléphone : ' + v('tel') + '\nCommune : ' + v('ville') + '\nTravaux : ' + v('type') + '\n\n' + v('msg');
    location.href = 'mailto:ymrenov76@gmail.com?subject=' + encodeURIComponent('Demande de devis - ' + v('type')) + '&body=' + encodeURIComponent(body);
    const n = f.querySelector('.fnote'); if (n) n.textContent = "Votre messagerie s'ouvre avec la demande prête. Si rien ne s'ouvre, écrivez à ymrenov76@gmail.com ou appelez le 07 69 62 68 03.";
  }));

  const fs=d.querySelectorAll('.flt button');
  fs.forEach(x=>x.addEventListener('click',()=>{const f=x.dataset.f;fs.forEach(y=>{y.classList.toggle('on',y===x);y.setAttribute('aria-pressed',y===x)});
    d.querySelectorAll('[data-m]').forEach(e=>{e.hidden=!!f&&e.dataset.m!==f;e.classList.add('in')});
    d.querySelectorAll('.blk').forEach(k=>k.hidden=!k.querySelector('[data-m]:not([hidden])'))}));
}
