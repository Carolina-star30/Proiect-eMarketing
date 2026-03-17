/* ══════════════════════════════════════════════
   RENTMYLOOK — drawer.js
   Hamburger side menu shared across all pages
══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* Inject drawer HTML into every page */
  function injectDrawer() {
    const html = `
      <div class="drawer-overlay" id="drawerOverlay"></div>
      <aside class="drawer" id="drawer" role="dialog" aria-label="Meniu navigare">
        <div class="drawer__head">
          <div class="drawer__brand">
            RentMyLook
            <small>îmbracă · returnează · repetă</small>
          </div>
          <button class="drawer__close" id="drawerClose" aria-label="Închide meniu">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <nav class="drawer__nav">

          <a href="/blog.html" class="drawer__link" data-page="blog">
            <span class="drawer__link__icon">✍️</span>
            <span class="drawer__link__text">
              <span class="drawer__link__label">Blog</span>
              <span class="drawer__link__sub">Articole & inspirație</span>
            </span>
          </a>

          <a href="/despre-noi.html" class="drawer__link" data-page="despre-noi">
            <span class="drawer__link__icon">🌿</span>
            <span class="drawer__link__text">
              <span class="drawer__link__label">Despre noi</span>
              <span class="drawer__link__sub">Misiunea RentMyLook</span>
            </span>
          </a>

          <a href="/contact.html" class="drawer__link" data-page="contact">
            <span class="drawer__link__icon">✉️</span>
            <span class="drawer__link__text">
              <span class="drawer__link__label">Contact</span>
              <span class="drawer__link__sub">Scrie-ne oricând</span>
            </span>
          </a>

          <div class="drawer__divider"></div>

          <a href="/index.html" class="drawer__link" data-page="home">
            <span class="drawer__link__icon">🏠</span>
            <span class="drawer__link__text">
              <span class="drawer__link__label">Acasă</span>
            </span>
          </a>

          <a href="/pages/search.html" class="drawer__link" data-page="search">
            <span class="drawer__link__icon">🔍</span>
            <span class="drawer__link__text">
              <span class="drawer__link__label">Caută ținute</span>
            </span>
          </a>

        </nav>

        <div class="drawer__footer">
          <p>© 2025 RentMyLook · Moda circulară în România<br />Toate drepturile rezervate.</p>
        </div>
      </aside>`;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    document.body.appendChild(wrapper.children[0]); // overlay
    document.body.appendChild(wrapper.children[0]); // drawer

    /* Mark active page */
    const path = window.location.pathname;
    document.querySelectorAll('.drawer__link[data-page]').forEach(link => {
      const page = link.dataset.page;
      if (
        (page === 'home'       && (path.endsWith('index.html') || path === '/' || path.endsWith('rentmylook/'))) ||
        (page === 'blog'       && path.includes('blog')) ||
        (page === 'despre-noi' && path.includes('despre-noi')) ||
        (page === 'contact'    && path.includes('contact')) ||
        (page === 'search'     && path.includes('search'))
      ) {
        link.classList.add('drawer__link--active');
      }
    });
  }

  /* Wire hamburger button */
  function wireMenu() {
    const menuBtn  = document.getElementById('menuBtn');
    const overlay  = document.getElementById('drawerOverlay');
    const drawer   = document.getElementById('drawer');
    const closeBtn = document.getElementById('drawerClose');

    if (!menuBtn || !drawer) return;

    function open()  { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; }

    menuBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', close);

    /* Swipe-to-close */
    let startX = 0;
    drawer.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    drawer.addEventListener('touchend', e => {
      if (e.changedTouches[0].clientX - startX > 60) close();
    });
  }

  /* Run after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { injectDrawer(); wireMenu(); });
  } else {
    injectDrawer();
    wireMenu();
  }

})();
