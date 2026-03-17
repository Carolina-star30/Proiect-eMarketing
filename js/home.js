/* ══════════════════════════════════════════════
   RENTMYLOOK — home.js
   Hero slider + FAQ interactions
══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Hero Slider ── */
  const track  = document.getElementById('heroTrack');
  const dots   = document.querySelectorAll('.dot');
  const prev   = document.getElementById('heroPrev');
  const next   = document.getElementById('heroNext');

  if (!track) return;

  let current = 0;
  const total = track.children.length;
  let autoTimer;

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('dot--active', i === current));
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function stopAuto() {
    clearInterval(autoTimer);
  }

  prev.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  next.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

  dots.forEach(d => {
    d.addEventListener('click', () => {
      stopAuto();
      goTo(+d.dataset.idx);
      startAuto();
    });
  });

  /* Touch swipe */
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      stopAuto();
      goTo(diff > 0 ? current + 1 : current - 1);
      startAuto();
    }
  });

  startAuto();

  /* ── Scroll-reveal entries ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.value-card, .how-step, .editorial-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity .4s ease, transform .4s ease';
    observer.observe(el);
  });

  // When visible
  const styleEl = document.createElement('style');
  styleEl.textContent = `.visible { opacity: 1 !important; transform: none !important; }`;
  document.head.appendChild(styleEl);

})();
