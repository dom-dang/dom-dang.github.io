(() => {
  const sections = document.querySelectorAll('[data-scroll-fade]');
  const header = document.querySelector('.site-nav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  function updateOpacity() {
    frame = 0;
    const top = header.getBoundingClientRect().bottom;
    const bottom = window.innerHeight;
    const fadeDistance = Math.max(1, Math.min(120, (bottom - top) * 0.18));

    for (const section of sections) {
      const bounds = section.getBoundingClientRect();
      const distance = Math.min(bottom - bounds.top, bounds.bottom - top);
      const opacity = Math.max(0, Math.min(1, distance / fadeDistance));
      section.style.setProperty('--section-opacity', opacity.toFixed(3));
    }
  }

  function scheduleUpdate() {
    if (!frame && !reducedMotion.matches) {
      frame = window.requestAnimationFrame(updateOpacity);
    }
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  reducedMotion.addEventListener('change', scheduleUpdate);

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(header);
    sections.forEach(section => observer.observe(section));
  }
  scheduleUpdate();
})();
