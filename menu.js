// Меню на телефоні: відкриває кнопка, закриває повторний дотик, дотик поза меню або Escape.
const mb = document.querySelector('.mb'), menu = document.getElementById('menu');
const show = on => { menu.classList.toggle('open', on); mb.setAttribute('aria-expanded', on); };
mb.onclick = () => show(!menu.classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('header')) show(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { show(false); mb.focus(); } });

// Ціна з кнопкою внизу екрана: між першою кнопкою «Придбати» і блоком оплати.
const buy = document.querySelector('.buy');
if (buy) {
  const first = document.querySelector('.row .btn'), end = document.getElementById('kupyty');
  const see = () => buy.classList.toggle('show', first.getBoundingClientRect().bottom < 60 && end.getBoundingClientRect().top > innerHeight - 80);
  addEventListener('scroll', see, { passive: true });
  addEventListener('resize', see);
  see();
}

// Довгі відгуки на телефоні згорнуті, щоб сусідні картки не були порожніми.
if (matchMedia('(max-width:820px)').matches) for (const q of document.querySelectorAll('.revs blockquote')) {
  q.classList.add('cut');
  if (q.scrollHeight <= q.clientHeight + 4) { q.classList.remove('cut'); continue; }
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'rd'; b.textContent = 'Читати далі';
  b.onclick = () => { q.classList.remove('cut'); b.remove(); };
  q.after(b);
}
