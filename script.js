document.querySelectorAll('.carrossel-container').forEach(container => {
  const viewport = container.querySelector('.carrossel-viewport');
  const filmes = container.querySelector('.filmes');
  const prev = container.querySelector('.prev');
  const next = container.querySelector('.next');

  let offset = 0;
  let maxOffset = 0;
  let slideWidth = 0;

  function recalc() {
    const totalWidth = filmes.scrollWidth;
    const visibleWidth = viewport.clientWidth;
    maxOffset = Math.min(0, visibleWidth - totalWidth);
    const first = filmes.querySelector('.filme');
    if (first) {
      const style = window.getComputedStyle(filmes);
      const gapStr = style.gap || style.columnGap || '10px';
      const gap = parseInt(gapStr, 10) || 10;
      slideWidth = first.offsetWidth + gap;
    } else {
      slideWidth = 220;
    }
    if (offset < maxOffset) offset = maxOffset;
    if (offset > 0) offset = 0;
    filmes.style.transform = `translateX(${offset}px)`;
  }

  prev.addEventListener('click', () => {
    offset = Math.min(offset + slideWidth, 0);
    filmes.style.transform = `translateX(${offset}px)`;
  });

  next.addEventListener('click', () => {
    offset = Math.max(offset - slideWidth, maxOffset);
    filmes.style.transform = `translateX(${offset}px)`;
  });

  window.addEventListener('resize', recalc);
  window.addEventListener('load', recalc);
  setTimeout(recalc, 300);
  setTimeout(recalc, 800);
  recalc();
});
