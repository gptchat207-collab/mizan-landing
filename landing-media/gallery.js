/* Screenshot album: one shot at a time, auto-advance every 5s, pause on hover or focus. */
(() => {
  const album = document.querySelector('#album');
  if (!album) return;
  const slides = [...album.querySelectorAll('.album-slide')];
  const dots = [...album.querySelectorAll('.album-dots button')];
  const thumbs = [...album.querySelectorAll('.album-thumbs button')];
  const head = album.querySelector('.album-head');
  const title = album.querySelector('.album-title');
  const desc = album.querySelector('.album-desc');
  const full = album.querySelector('#album-full');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = Number(album.dataset.interval) || 5000;
  let i = 0, timer = null, paused = false;

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle('is-active', on);
      s.tabIndex = on ? 0 : -1;
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((d, k) => d.setAttribute('aria-selected', String(k === i)));
    thumbs.forEach((t, k) => t.classList.toggle('is-active', k === i));
    const s = slides[i];
    title.textContent = s.dataset.title;
    desc.textContent = s.dataset.desc;
    full.href = s.getAttribute('href');
    full.setAttribute('aria-label', s.dataset.full || 'افتح الصورة بالحجم الكامل');
    head.classList.remove('is-swap');
    void head.offsetWidth;
    head.classList.add('is-swap');
  }
  const next = () => show(i + 1);
  const prev = () => show(i - 1);
  function start() {
    if (timer || reduce.matches) return;
    timer = setInterval(() => { if (!paused && !document.hidden) next(); }, interval);
  }
  function stop() { clearInterval(timer); timer = null; }

  album.addEventListener('mouseenter', () => { paused = true; });
  album.addEventListener('mouseleave', () => { paused = false; });
  album.addEventListener('focusin', () => { paused = true; });
  album.addEventListener('focusout', () => { paused = false; });
  album.querySelector('.album-next').addEventListener('click', next);
  album.querySelector('.album-prev').addEventListener('click', prev);
  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
  thumbs.forEach((t, k) => t.addEventListener('click', () => show(k)));

  let sx = 0, sy = 0, tracking = false;
  album.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; tracking = true; }, { passive: true });
  album.addEventListener('touchend', e => {
    if (!tracking) return; tracking = false;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx > 0) next(); else prev();
  }, { passive: true });

  reduce.addEventListener('change', () => { stop(); start(); });
  show(0);
  start();
})();
