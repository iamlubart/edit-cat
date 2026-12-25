// Стрічка відгуків: гортається пальцем, стрілками на екрані та клавішами.
document.querySelectorAll('.revs').forEach(s => {
  const box = s.querySelector('.rv'), [back, next] = s.querySelectorAll('.arr button');
  const step = () => box.children[1].offsetLeft - box.children[0].offsetLeft;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = d => box.scrollBy({ left: d * step(), behavior: calm ? 'auto' : 'smooth' });
  const edges = () => {
    back.disabled = box.scrollLeft < 8;
    next.disabled = box.scrollLeft > box.scrollWidth - box.clientWidth - 8;
  };
  back.onclick = () => go(-1);
  next.onclick = () => go(1);
  box.addEventListener('scroll', edges, { passive: true });
  addEventListener('resize', edges);
  edges();
});
