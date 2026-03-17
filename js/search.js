/* ══════════════════════════════════════════════
   RENTMYLOOK — search.js
══════════════════════════════════════════════ */

const LISTINGS = [
  { id: 1, name: "Rochie Midi Satinat",    brand: "Zara Studio",    size: "S",  priceDay: 18, rating: 4.9, reviews: 42, category: "Rochii",   condition: "Excelentă",   location: "București", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80", owner: "Maria P.",  ownerAvatar: "https://i.pravatar.cc/80?img=1",  available: true,  tags: ["Petrecere", "Elegant"],   sustainability: 94, wornTimes: 3  },
  { id: 2, name: "Blazer Oversized Crem",  brand: "H&M Conscious",  size: "M",  priceDay: 14, rating: 4.7, reviews: 28, category: "Jachete",  condition: "Foarte bună", location: "Cluj",      img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80", owner: "Ioana M.", ownerAvatar: "https://i.pravatar.cc/80?img=2",  available: true,  tags: ["Office", "Casual"],       sustainability: 88, wornTimes: 7  },
  { id: 3, name: "Costum Pantalon Negru",  brand: "Mango Suit",     size: "M",  priceDay: 22, rating: 5.0, reviews: 15, category: "Costume",  condition: "Excelentă",   location: "Timișoara", img: "https://images.unsplash.com/photo-1548624313-0396886a3e24?w=600&q=80", owner: "Elena T.", ownerAvatar: "https://i.pravatar.cc/80?img=3",  available: false, tags: ["Formal"],                 sustainability: 96, wornTimes: 1  },
  { id: 4, name: "Bluziță Floral Vintage", brand: "Vintage '90s",   size: "XS", priceDay:  9, rating: 4.8, reviews: 61, category: "Bluze",    condition: "Bună",        location: "Iași",      img: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80", owner: "Ana D.",   ownerAvatar: "https://i.pravatar.cc/80?img=5",  available: true,  tags: ["Casual", "Vintage"],      sustainability: 72, wornTimes: 12 },
  { id: 5, name: "Geacă de Piele",         brand: "Pull&Bear",      size: "L",  priceDay: 25, rating: 4.6, reviews: 33, category: "Jachete",  condition: "Foarte bună", location: "Constanța", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80", owner: "Radu C.",  ownerAvatar: "https://i.pravatar.cc/80?img=8",  available: true,  tags: ["Casual"],                 sustainability: 81, wornTimes: 5  },
  { id: 6, name: "Fustă Plisată Roz",      brand: "Stradivarius",   size: "S",  priceDay: 11, rating: 4.9, reviews: 54, category: "Fuste",    condition: "Excelentă",   location: "Brașov",    img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80", owner: "Daria N.", ownerAvatar: "https://i.pravatar.cc/80?img=9",  available: true,  tags: ["Casual"],                 sustainability: 90, wornTimes: 2  },
  { id: 7, name: "Rochie Wrap Floral",     brand: "& Other Stories",size: "S",  priceDay: 20, rating: 4.8, reviews: 19, category: "Rochii",   condition: "Excelentă",   location: "București", img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80", owner: "Mara L.",  ownerAvatar: "https://i.pravatar.cc/80?img=16", available: true,  tags: ["Petrecere", "Vară"],      sustainability: 92, wornTimes: 2  },
  { id: 8, name: "Palton Camel Midi",      brand: "Massimo Dutti",  size: "M",  priceDay: 28, rating: 5.0, reviews: 8,  category: "Jachete",  condition: "Excelentă",   location: "Cluj",      img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80", owner: "Ruxandra A.", ownerAvatar: "https://i.pravatar.cc/80?img=21", available: true, tags: ["Elegant", "Toamnă"],     sustainability: 97, wornTimes: 1  },
];

/* ── State ── */
let state = {
  query: '',
  category: 'Toate',
  sizes: [],
  city: 'Toate',
  maxPrice: 60,
  availOnly: false,
  favorites: JSON.parse(localStorage.getItem('rml_favs') || '[1,6]'),
};

/* ── DOM refs ── */
const grid        = document.getElementById('productGrid');
const countEl     = document.getElementById('resultsCount');
const input       = document.getElementById('searchInput');
const clearBtn    = document.getElementById('clearBtn');
const filterBtn   = document.getElementById('filterBtn');
const filterSheet = document.getElementById('filterSheet');
const filterOvl   = document.getElementById('filterOverlay');
const detailSheet = document.getElementById('detailSheet');
const detailOvl   = document.getElementById('detailOverlay');
const priceRange  = document.getElementById('priceRange');
const priceVal    = document.getElementById('priceVal');
const resetBtn    = document.getElementById('resetFilters');
const applyBtn    = document.getElementById('applyFilters');

/* ── Helpers ── */
function saveFavs() { localStorage.setItem('rml_favs', JSON.stringify(state.favorites)); }

function toggleFav(id, e) {
  e.stopPropagation();
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(x => x !== id);
  } else {
    state.favorites.push(id);
  }
  saveFavs();
  render();
}

function filtered() {
  const q = state.query.toLowerCase();
  return LISTINGS.filter(l =>
    (l.name.toLowerCase().includes(q) || l.brand.toLowerCase().includes(q)) &&
    (state.category === 'Toate' || l.category === state.category) &&
    (state.sizes.length === 0 || state.sizes.includes(l.size)) &&
    (state.city === 'Toate' || l.location.includes(state.city)) &&
    l.priceDay <= state.maxPrice &&
    (!state.availOnly || l.available)
  );
}

/* ── Render grid ── */
function render() {
  const items = filtered();
  countEl.textContent = `${items.length} articol${items.length !== 1 ? 'e' : ''}`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🔍</div>
        <div class="empty-state__title">Niciun rezultat</div>
        <div class="empty-state__sub">Încearcă alte filtre sau termeni</div>
      </div>`;
    return;
  }

  grid.innerHTML = items.map(l => {
    const isFav = state.favorites.includes(l.id);
    return `
      <div class="product-card" data-id="${l.id}" role="button" tabindex="0">
        <div class="product-card__img-wrap">
          <img class="product-card__img" src="${l.img}" alt="${l.name}" loading="lazy" />
          <button class="product-card__fav" data-fav="${l.id}" aria-label="Salvează">
            ${isFav ? '❤️' : '🤍'}
          </button>
          ${!l.available ? `<span class="product-card__badge badge--unavail">Ocupat</span>` : ''}
        </div>
        <div class="product-card__body">
          <div class="product-card__brand">${l.brand}</div>
          <div class="product-card__name">${l.name}</div>
          <div class="product-card__meta">
            <div class="product-card__price">${l.priceDay} lei<span>/zi</span></div>
            <div class="product-card__info">${l.size} · ${l.location}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  /* Bind events */
  grid.querySelectorAll('[data-fav]').forEach(btn => {
    btn.addEventListener('click', e => toggleFav(+btn.dataset.fav, e));
  });
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => openDetail(+card.dataset.id));
  });
}

/* ── Detail Sheet ── */
function openDetail(id) {
  const l = LISTINGS.find(x => x.id === id);
  if (!l) return;
  const isFav = state.favorites.includes(l.id);
  document.getElementById('detailContent').innerHTML = `
    <div style="position:relative">
      <img class="detail-img" src="${l.img}" alt="${l.name}" />
      <button class="detail-back" id="detailClose">←</button>
    </div>
    <div class="detail-body">
      <div class="detail-brand">${l.brand}</div>
      <div class="detail-name">${l.name}</div>
      <div class="detail-tags">
        <span class="tag ${l.available ? 'tag--green' : 'tag--red'}">${l.available ? 'Disponibil' : 'Ocupat'}</span>
        <span class="tag">${l.size}</span>
        <span class="tag">${l.condition}</span>
        ${l.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="detail-stats">
        <div class="detail-stat">
          <div class="detail-stat__val">${l.priceDay} lei</div>
          <div class="detail-stat__label">pe zi</div>
        </div>
        <div class="detail-stat">
          <div class="detail-stat__val">⭐ ${l.rating}</div>
          <div class="detail-stat__label">${l.reviews} recenzii</div>
        </div>
        <div class="detail-stat">
          <div class="detail-stat__val">📦</div>
          <div class="detail-stat__label">EasyBox</div>
        </div>
      </div>
      <div class="detail-owner">
        <img src="${l.ownerAvatar}" alt="${l.owner}" />
        <div>
          <div class="detail-owner__name">${l.owner}</div>
          <div class="detail-owner__loc">${l.location} · Verificat ✓</div>
        </div>
      </div>
      <div class="detail-cta">
        <button class="btn btn--secondary">💬 Mesaj</button>
        <button class="btn btn--dark" ${!l.available ? 'disabled style="opacity:.4;cursor:not-allowed"' : ''}>
          ${l.available ? '📦 Împrumută acum' : '🔔 Notifică-mă'}
        </button>
      </div>
    </div>`;

  detailSheet.style.display = 'block';
  detailOvl.style.display   = 'block';
  document.getElementById('detailClose').addEventListener('click', closeDetail);
}

function closeDetail() {
  detailSheet.style.display = 'none';
  detailOvl.style.display   = 'none';
}
detailOvl.addEventListener('click', closeDetail);

/* ── Category chips ── */
document.getElementById('categoryChips').addEventListener('click', e => {
  const btn = e.target.closest('[data-cat]');
  if (!btn) return;
  state.category = btn.dataset.cat;
  document.querySelectorAll('[data-cat]').forEach(b => {
    b.className = `chip ${b.dataset.cat === state.category ? 'chip--active' : 'chip--default'}`;
  });
  render();
});

/* ── Search input ── */
input.addEventListener('input', () => {
  state.query = input.value;
  clearBtn.style.display = state.query ? 'flex' : 'none';
  render();
});
clearBtn.addEventListener('click', () => {
  input.value = '';
  state.query = '';
  clearBtn.style.display = 'none';
  input.focus();
  render();
});

/* ── Filter sheet toggle ── */
function openFilter() {
  filterSheet.style.display = 'block';
  filterOvl.style.display   = 'block';
}
function closeFilter() {
  filterSheet.style.display = 'none';
  filterOvl.style.display   = 'none';
}
filterBtn.addEventListener('click', openFilter);
filterOvl.addEventListener('click', closeFilter);

/* Size chips */
document.getElementById('sizeChips').addEventListener('click', e => {
  const btn = e.target.closest('[data-size]');
  if (!btn) return;
  const s = btn.dataset.size;
  if (state.sizes.includes(s)) {
    state.sizes = state.sizes.filter(x => x !== s);
    btn.className = 'chip chip--default';
  } else {
    state.sizes.push(s);
    btn.className = 'chip chip--active';
  }
});

/* City chips */
document.getElementById('cityChips').addEventListener('click', e => {
  const btn = e.target.closest('[data-city]');
  if (!btn) return;
  state.city = btn.dataset.city;
  document.querySelectorAll('[data-city]').forEach(b => {
    b.className = `chip ${b.dataset.city === state.city ? 'chip--active' : 'chip--default'}`;
  });
});

/* Avail chips */
filterSheet.addEventListener('click', e => {
  const btn = e.target.closest('[data-avail]');
  if (!btn) return;
  state.availOnly = btn.dataset.avail === 'Disponibil';
  document.querySelectorAll('[data-avail]').forEach(b => {
    const active = (b.dataset.avail === 'Disponibil') === state.availOnly || (b.dataset.avail === 'Toate' && !state.availOnly);
    b.className = `chip ${active ? 'chip--active' : 'chip--default'}`;
  });
});

/* Price range */
priceRange.addEventListener('input', () => {
  state.maxPrice = +priceRange.value;
  priceVal.textContent = `${state.maxPrice} lei`;
});

/* Reset */
resetBtn.addEventListener('click', () => {
  state.sizes    = [];
  state.city     = 'Toate';
  state.maxPrice = 60;
  state.availOnly= false;
  priceRange.value = 60;
  priceVal.textContent = '60 lei';
  document.querySelectorAll('[data-size]').forEach(b => b.className = 'chip chip--default');
  document.querySelectorAll('[data-city]').forEach(b => b.className = `chip ${b.dataset.city === 'Toate' ? 'chip--active' : 'chip--default'}`);
  document.querySelectorAll('[data-avail]').forEach(b => b.className = `chip ${b.dataset.avail === 'Toate' ? 'chip--active' : 'chip--default'}`);
});

/* Apply */
applyBtn.addEventListener('click', () => {
  closeFilter();
  render();
});

/* ── Init ── */
render();
