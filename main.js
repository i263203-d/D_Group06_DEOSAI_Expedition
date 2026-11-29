/**
 * DEOSAI EXPEDITIONS - Master Interactive Engine
 * Featuring:
 * 1. GoWander Arched Curved Destination Carousel (Exact Reference Implementation)
 * 2. Background Crossfade & Headline Synchronization
 * 3. Dual-Currency Switcher (PKR ₨ ⇄ USD $)
 * 4. High-Contrast Trip Cost Calculator
 * 5. Destinations Live Filter & Quick View Sticky Note Popup
 * 6. Skardu Travel Modes, Swat Seasonal Tabs & Fairy Meadows Trek Planner
 */

document.addEventListener('DOMContentLoaded', () => {
  initArchedHeroCarousel();
  initCurrencySwitcher();
  initTripCalculator();
  initNavbarScroll();
  initTourFilters();
  initDestinationFilter();
  initBookingPage();
  initPlannerForm();
  initReviewForm();
  initSkarduTravelModes();
  initSwatSeasonTabs();
  initFairyMeadowsPacking();
  initTrekPlanner();
});

/* ==========================================================================
   1. The GoWander-Style Arched Curved Carousel Engine
   ========================================================================== */
const DESTINATIONS = [
  {
    id: 0,
    title: "Passu Cones",
    subtitle: "Cathedral peaks towering over the ancient Silk Road, Attabad Lake, and apricot orchards.",
    location: "Hunza Valley, Gilgit-Baltistan",
    rating: "★ 4.98 (340+ Reviews)",
    link: "pages/hunza.html",
    bg: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80",
    elevation: "2,500m"
  },
  {
    id: 1,
    title: "Deosai Plains",
    subtitle: "The Land of Giants. Earth's second-highest plateau of wildflowers, Sheosar Lake, and brown bears.",
    location: "Skardu & Baltistan",
    rating: "★ 4.96 (280+ Reviews)",
    link: "pages/skardu.html",
    bg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    elevation: "4,114m"
  },
  {
    id: 2,
    title: "Fairy Meadows",
    subtitle: "Cliffside jeep tracks climbing to pine-scented meadows beneath the 8,126m ice wall of Nanga Parbat.",
    location: "Diamer District, Gilgit-Baltistan",
    rating: "★ 4.99 (410+ Reviews)",
    link: "pages/fairy-meadows.html",
    bg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80",
    elevation: "3,300m"
  },
  {
    id: 3,
    title: "Chitral & Kalash",
    subtitle: "Ancient Kalash valleys, vibrant seasonal festivals, Shandur Polo Pass, and the shadow of Tirich Mir.",
    location: "Hindu Kush, Khyber Pakhtunkhwa",
    rating: "★ 4.95 (220+ Reviews)",
    link: "pages/chitral.html",
    bg: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80",
    elevation: "3,700m"
  },
  {
    id: 4,
    title: "Swat & Kalam",
    subtitle: "The Switzerland of the East. Crystal alpine lakes, cedar forests, Malam Jabba ski slopes, and Buddhist relics.",
    location: "Khyber Pakhtunkhwa",
    rating: "★ 4.92 (310+ Reviews)",
    link: "pages/swat.html",
    bg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    elevation: "2,000m"
  }
];

let activeIndex = 0;
const TOTAL = DESTINATIONS.length;

function initArchedHeroCarousel() {
  const cards = document.querySelectorAll('.curved-card');
  const bgLayers = document.querySelectorAll('.hero-bg-layer');

  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const targetIndex = parseInt(card.dataset.index, 10);
      if (targetIndex === activeIndex) {
        const dest = DESTINATIONS[targetIndex];
        if (dest && dest.link) {
          window.location.href = dest.link;
        }
      } else {
        setActiveDestination(targetIndex);
      }
    });
  });

  const prevBtn = document.querySelector('.carousel-nav-btn.prev-btn');
  const nextBtn = document.querySelector('.carousel-nav-btn.next-btn');
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setActiveDestination((activeIndex - 1 + TOTAL) % TOTAL);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setActiveDestination((activeIndex + 1) % TOTAL);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      setActiveDestination((activeIndex + 1) % TOTAL);
    } else if (e.key === 'ArrowLeft') {
      setActiveDestination((activeIndex - 1 + TOTAL) % TOTAL);
    } else if (e.key === 'Enter') {
      const dest = DESTINATIONS[activeIndex];
      if (dest && dest.link) {
        window.location.href = dest.link;
      }
    }
  });

  const track = document.querySelector('.arched-carousel-wrapper');
  if (track) {
    let touchStartX = 0;
    let touchStartTime = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartTime = Date.now();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      const timeDiff = Date.now() - touchStartTime;
      if (Math.abs(diff) > 35 && timeDiff < 600) {
        if (diff > 0) {
          setActiveDestination((activeIndex + 1) % TOTAL);
        } else {
          setActiveDestination((activeIndex - 1 + TOTAL) % TOTAL);
        }
      }
    });
  }

  setActiveDestination(0);
}

function setActiveDestination(newIndex) {
  activeIndex = newIndex;
  const cards = document.querySelectorAll('.curved-card');
  const bgLayers = document.querySelectorAll('.hero-bg-layer');
  const titleEl = document.getElementById('hero-title');
  const descEl = document.getElementById('hero-desc');
  const ctaBtn = document.getElementById('hero-cta');
  const locEl = document.getElementById('hero-location');
  const ratingEl = document.getElementById('hero-rating');

  const data = DESTINATIONS[newIndex];
  if (!data) return;

  cards.forEach(card => {
    const cardIndex = parseInt(card.dataset.index, 10);
    let delta = (cardIndex - activeIndex + TOTAL) % TOTAL;
    if (delta > 2) delta -= TOTAL;

    card.className = 'curved-card';

    if (delta === 0) {
      card.classList.add('slot-center');
    } else if (delta === -1) {
      card.classList.add('slot-left');
    } else if (delta === -2) {
      card.classList.add('slot-far-left');
    } else if (delta === 1) {
      card.classList.add('slot-right');
    } else if (delta === 2) {
      card.classList.add('slot-far-right');
    } else {
      card.classList.add('slot-hidden');
    }
  });

  bgLayers.forEach((layer, i) => {
    layer.classList.toggle('is-active', i === newIndex);
  });

  if (titleEl && descEl && ctaBtn) {
    titleEl.style.opacity = '0';
    titleEl.style.transform = 'translateY(15px)';
    
    setTimeout(() => {
      titleEl.textContent = data.title;
      descEl.textContent = data.subtitle;
      ctaBtn.href = data.link;
      ctaBtn.textContent = `Explore ${data.title} →`;

      titleEl.style.opacity = '1';
      titleEl.style.transform = 'translateY(0)';
    }, 200);
  }

  if (locEl && ratingEl) {
    locEl.textContent = data.location;
    ratingEl.textContent = data.rating;
  }
}

/* ==========================================================================
   2. Dual Currency Switcher (PKR ₨ ⇄ USD $)
   ========================================================================== */
let currentCurrency = 'PKR';
const PKR_RATE = 280;

function initCurrencySwitcher() {
  const btnPKR = document.getElementById('curr-pkr');
  const btnUSD = document.getElementById('curr-usd');

  if (!btnPKR || !btnUSD) return;

  btnPKR.addEventListener('click', () => setCurrency('PKR'));
  btnUSD.addEventListener('click', () => setCurrency('USD'));
}

function setCurrency(curr) {
  currentCurrency = curr;

  const btnPKR = document.getElementById('curr-pkr');
  const btnUSD = document.getElementById('curr-usd');
  if (btnPKR && btnUSD) {
    btnPKR.classList.toggle('active', curr === 'PKR');
    btnUSD.classList.toggle('active', curr === 'USD');
  }

  document.querySelectorAll('[data-pkr]').forEach(el => {
    const pkr = parseInt(el.dataset.pkr, 10);
    if (curr === 'PKR') {
      el.textContent = `₨ ${pkr.toLocaleString('en-PK')}`;
    } else {
      const usd = Math.round(pkr / PKR_RATE);
      el.textContent = `$${usd.toLocaleString('en-US')}`;
    }
  });

  if (typeof recalcEstimator === 'function') {
    recalcEstimator();
  }
}

/* ==========================================================================
   3. Trip Cost Estimator
   ========================================================================== */
let estState = {
  days: 7,
  guests: 4,
  vehicle: 'prado',
  tier: 'boutique'
};

const VEHICLE_PRICES = { corolla: 14000, prado: 26000, hiace: 22000 };
const HOTEL_PRICES = { alpine: 6500, boutique: 14500, luxury: 28000 };

function initTripCalculator() {
  const daysSlider = document.getElementById('est-days-slider');
  const guestsSlider = document.getElementById('est-guests-slider');
  const daysLabel = document.getElementById('est-days-label');
  const guestsLabel = document.getElementById('est-guests-label');

  if (!daysSlider || !guestsSlider) return;

  daysSlider.addEventListener('input', (e) => {
    estState.days = parseInt(e.target.value, 10);
    if (daysLabel) daysLabel.textContent = `${estState.days} Days`;
    recalcEstimator();
  });

  guestsSlider.addEventListener('input', (e) => {
    estState.guests = parseInt(e.target.value, 10);
    if (guestsLabel) guestsLabel.textContent = `${estState.guests} Guests`;
    recalcEstimator();
  });

  document.querySelectorAll('[data-opt-vehicle]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-opt-vehicle]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      estState.vehicle = btn.dataset.optVehicle;
      recalcEstimator();
    });
  });

  document.querySelectorAll('[data-opt-tier]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-opt-tier]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      estState.tier = btn.dataset.optTier;
      recalcEstimator();
    });
  });

  recalcEstimator();
}

function recalcEstimator() {
  const vehicleCost = estState.days * VEHICLE_PRICES[estState.vehicle];
  const hotelCost = estState.days * estState.guests * HOTEL_PRICES[estState.tier];
  const logistics = estState.days * 4500;

  const totalPKR = vehicleCost + hotelCost + logistics;
  const perPersonPKR = Math.round(totalPKR / estState.guests);

  const totalDisplay = document.getElementById('est-total-out');
  const perPersonDisplay = document.getElementById('est-perperson-out');
  const waBtn = document.getElementById('est-whatsapp-btn');

  if (totalDisplay && perPersonDisplay) {
    if (currentCurrency === 'PKR') {
      totalDisplay.innerHTML = `<span>₨</span> ${totalPKR.toLocaleString('en-PK')}`;
      perPersonDisplay.textContent = `Approx. ₨ ${perPersonPKR.toLocaleString('en-PK')} / person`;
    } else {
      const totalUSD = Math.round(totalPKR / PKR_RATE);
      const perPersonUSD = Math.round(totalUSD / estState.guests);
      totalDisplay.innerHTML = `<span>$</span> ${totalUSD.toLocaleString('en-US')}`;
      perPersonDisplay.textContent = `Approx. $${perPersonUSD.toLocaleString('en-US')} / person`;
    }
  }

  if (waBtn) {
    const vNames = { corolla: 'Sedan Corolla', prado: 'Toyota Prado 4x4', hiace: 'Grand Cabin HiAce' };
    const tNames = { alpine: 'Standard Lodges', boutique: 'Boutique Resorts', luxury: 'Heritage Forts' };

    const text = encodeURIComponent(
      `Salam DEOSAI Expeditions! I configured this trip on your website:\n\n` +
      `• Duration: ${estState.days} Days\n` +
      `• Travelers: ${estState.guests} Guests\n` +
      `• Dedicated 4x4: ${vNames[estState.vehicle]}\n` +
      `• Hotel Tier: ${tNames[estState.tier]}\n` +
      `• Estimated Investment: ₨ ${totalPKR.toLocaleString('en-PK')}\n\n` +
      `Please send me the complete day-by-day itinerary schedule!`
    );
    waBtn.href = `https://wa.me/923000000000?text=${text}`;
  }
}

function initNavbarScroll() {
  const nav = document.querySelector('.navbar-alpine');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ==========================================================================
   4. Tour Packages Filter Pills (pages/packages.html)
   ========================================================================== */
function initTourFilters() {
  const pills = document.querySelectorAll('.tour-filter-pill');
  const items = document.querySelectorAll('.tour-filter-item');
  if (!pills.length || !items.length) return;

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      pills.forEach(p => {
        p.classList.remove('active', 'btn-pine');
        p.classList.add('btn-pine-outline');
      });
      pill.classList.add('active', 'btn-pine');
      pill.classList.remove('btn-pine-outline');

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.style.display = match ? '' : 'none';
      });
    });
  });
}

/* ==========================================================================
   5. Booking & WhatsApp Pre-fill Engine (pages/contact.html)
   ========================================================================== */
function initBookingPage() {
  const form = document.getElementById('booking-inquiry-form');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const tour = params.get('tour');
  const plan = params.get('plan');

  const banner = document.getElementById('selected-tour-banner');
  const bannerTitle = document.getElementById('selected-tour-name');
  const subjectEl = document.getElementById('booking-subject');
  const messageEl = document.getElementById('booking-message');
  const waBtn = document.getElementById('whatsapp-booking-btn');

  if (tour) {
    if (banner && bannerTitle) {
      bannerTitle.textContent = tour;
      banner.classList.remove('d-none');
    }
    if (subjectEl) {
      const customOpt = document.createElement('option');
      customOpt.value = `Booking: ${tour}`;
      customOpt.textContent = `Booking: ${tour}`;
      customOpt.selected = true;
      subjectEl.prepend(customOpt);
    }
    if (messageEl && !messageEl.value.trim()) {
      messageEl.value = plan
        ? `I would like to book / finalize my ${tour}:\n${plan}`
        : `I would like to book the "${tour}" package. Please share available dates, group rates, and confirmation steps.`;
    }
    if (waBtn) {
      const waText = encodeURIComponent(
        `Salam DEOSAI Expeditions! I want to book: ${tour}.${plan ? '\n\n' + plan : ''}`
      );
      waBtn.href = `https://wa.me/923000000000?text=${waText}`;
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('booking-name')?.value || '').trim();
    const email = (document.getElementById('booking-email')?.value || '').trim();
    const phone = (document.getElementById('booking-phone')?.value || '').trim();
    const subject = (subjectEl?.value || 'Tour Booking').trim();
    const message = (messageEl?.value || '').trim();

    const waSummary = encodeURIComponent(
      `Salam DEOSAI Expeditions!\n\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Email: ${email}\n` +
      `• Tour / Subject: ${subject}\n` +
      `• Details: ${message}`
    );
    const waUrl = `https://wa.me/923000000000?text=${waSummary}`;

    const statusBox = document.getElementById('booking-confirmation');
    const statusWa = document.getElementById('booking-confirm-wa');
    if (statusBox && statusWa) {
      statusWa.href = waUrl;
      statusBox.classList.remove('d-none');
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

/* ==========================================================================
   6. Custom Trip Planner Forwarder (pages/planner.html)
   ========================================================================== */
function initPlannerForm() {
  const form = document.getElementById('custom-planner-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const valleys = Array.from(form.querySelectorAll('input[name="valleys"]:checked'))
      .map(cb => cb.value)
      .join(', ') || 'Northern Pakistan';
    const month = form.querySelector('#plan-month')?.value || '';
    const duration = form.querySelector('#plan-duration')?.value || '';
    const guests = form.querySelector('#plan-guests')?.value || '4';
    const vehicle = form.querySelector('#plan-vehicle')?.value || '';
    const tier = form.querySelector('#plan-tier')?.value || '';
    const notes = (form.querySelector('#plan-notes')?.value || '').trim();

    const planSummary =
      `Valleys: ${valleys}\n` +
      `Month: ${month}\n` +
      `Duration: ${duration}\n` +
      `Guests: ${guests}\n` +
      `Vehicle: ${vehicle}\n` +
      `Hotel Tier: ${tier}` +
      (notes ? `\nNotes: ${notes}` : '');

    const target = `contact.html?tour=${encodeURIComponent('Custom Trip Plan (' + duration + ')')}&plan=${encodeURIComponent(planSummary)}`;
    window.location.href = target;
  });
}

/* ==========================================================================
   7. Destinations Filter & Quick View Sticky Note Popup (pages/destinations.html)
   ========================================================================== */
function initDestinationFilter() {
  const searchInput = document.getElementById('dest-search-input');
  const clearBtn = document.getElementById('dest-search-clear');
  const chips = document.querySelectorAll('.dest-chip');
  const cards = document.querySelectorAll('.dest-card-col');
  const resultsCount = document.getElementById('dest-results-count');
  const emptyState = document.getElementById('dest-no-results');
  const emptyMsg = document.getElementById('dest-no-results-msg');
  const resetBtn = document.getElementById('dest-reset-btn');
  const suggestBtns = document.querySelectorAll('.quick-suggest-btn');

  // Quick View Modal Elements
  const modalBackdrop = document.getElementById('dest-quickview-backdrop');
  const closeModalBtn = document.getElementById('qv-close-btn');
  const qvTitle = document.getElementById('qv-title');
  const qvElevation = document.getElementById('qv-elevation');
  const qvSeason = document.getElementById('qv-season');
  const qvDuration = document.getElementById('qv-duration');
  const qvHighlights = document.getElementById('qv-highlights');
  const qvSummary = document.getElementById('qv-summary');
  const qvViewPageBtn = document.getElementById('qv-view-page-btn');

  if (!searchInput || !cards.length) return;

  let activeCategory = 'all';
  let lastTriggerEl = null;

  function applyFilters() {
    const rawQuery = searchInput.value;
    // Edge case: normalize whitespace and case
    const query = rawQuery.trim().toLowerCase().replace(/\s+/g, ' ');
    clearBtn.classList.toggle('d-none', rawQuery.length === 0);

    let visibleCount = 0;

    cards.forEach((col) => {
      const title = (col.dataset.title || '').toLowerCase();
      const summary = (col.dataset.summary || '').toLowerCase();
      const highlights = (col.dataset.highlights || '').toLowerCase();
      const categories = (col.dataset.categories || '').toLowerCase().split(',');

      const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);
      const matchesSearch =
        query === '' ||
        title.includes(query) ||
        summary.includes(query) ||
        highlights.includes(query);

      const isMatch = matchesCategory && matchesSearch;
      col.classList.toggle('d-none', !isMatch);
      if (isMatch) visibleCount++;
    });

    // Edge case: responsive grid layout when 1 or odd number of cards remain
    cards.forEach((col) => {
      if (col.dataset.title === 'Chitral & Kalash') {
        col.classList.toggle('col-lg-12', visibleCount === 5 || visibleCount === 1);
        col.classList.toggle('col-lg-6', visibleCount > 1 && visibleCount < 5);
      }
    });

    // Update results text & empty state (States 1, 2, 3)
    if (visibleCount === 0) {
      emptyState.classList.remove('d-none');
      resultsCount.textContent = '0 results found';
      const escapedQuery = rawQuery.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
      emptyMsg.innerHTML = escapedQuery
        ? `No destinations found for "<strong>${escapedQuery}</strong>". Try <strong>Hunza</strong> or <strong>Skardu</strong>.`
        : `No destinations found in this category. Try <strong>Hunza</strong> or <strong>Skardu</strong>.`;
    } else {
      emptyState.classList.add('d-none');
      if (activeCategory === 'all' && query === '') {
        resultsCount.textContent = `Showing all ${visibleCount} destinations`;
      } else {
        resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'result' : 'results'} found`;
      }
    }
  }

  function openQuickView(col, triggerEl) {
    lastTriggerEl = triggerEl;
    qvTitle.textContent = col.dataset.title || '';
    qvElevation.innerHTML = `<i class="bi bi-geo-alt-fill text-danger me-1"></i> ${col.dataset.elevation || ''}`;
    qvSeason.textContent = col.dataset.season || '';
    qvDuration.textContent = col.dataset.duration || '';
    qvHighlights.textContent = col.dataset.highlights || '';
    qvSummary.textContent = col.dataset.summary || '';
    qvViewPageBtn.href = col.dataset.link || '#';

    modalBackdrop.classList.remove('d-none');
    document.body.style.overflow = 'hidden';
    closeModalBtn.focus();
  }

  function closeQuickView() {
    modalBackdrop.classList.add('d-none');
    document.body.style.overflow = '';
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  // Search & Clear handlers
  searchInput.addEventListener('input', applyFilters);

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    applyFilters();
  });

  // Category Chip handlers
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category;
      applyFilters();
    });
  });

  // Empty State Reset & Quick Suggestions ("Try Hunza or Skardu")
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchInput.value = '';
      activeCategory = 'all';
      chips.forEach((c) => c.classList.toggle('active', c.dataset.category === 'all'));
      applyFilters();
    });
  }

  suggestBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = 'all';
      chips.forEach((c) => c.classList.toggle('active', c.dataset.category === 'all'));
      searchInput.value = btn.dataset.suggest || '';
      applyFilters();
    });
  });

  // Card Click & Keyboard Activation (State 4: Quick View Sticky Note)
  cards.forEach((col) => {
    const card = col.querySelector('.dest-interactive-card');
    if (!card) return;

    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-direct-link')) return;
      openQuickView(col, card);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('.card-direct-link')) return;
        e.preventDefault();
        openQuickView(col, card);
      }
    });
  });

  // Modal Close Handlers
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeQuickView);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeQuickView();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.classList.contains('d-none')) {
      closeQuickView();
    }
  });
}

/* ==========================================================================
   8. Review Form Logic
   ========================================================================== */
function initReviewForm() {
  const form = document.getElementById('review-form');
  if (!form) return;

  const nameInput = document.getElementById('review-name');
  const ratingStars = document.querySelectorAll('#rating-stars .star');
  const commentInput = document.getElementById('review-comment');
  const ratingError = document.getElementById('rating-error');

  let selectedRating = 0;

  ratingStars.forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.dataset.value, 10);
      updateStars(selectedRating);
      ratingError.style.display = 'none';
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    if (!nameInput.value.trim()) {
      nameInput.classList.add('is-invalid');
      valid = false;
    } else {
      nameInput.classList.remove('is-invalid');
    }

    if (selectedRating === 0) {
      ratingError.style.display = 'block';
      valid = false;
    }

    if (!commentInput.value.trim()) {
      commentInput.classList.add('is-invalid');
      valid = false;
    } else {
      commentInput.classList.remove('is-invalid');
    }

    if (!valid) return;

    const newReview = {
      name: nameInput.value.trim(),
      rating: selectedRating,
      comment: commentInput.value.trim(),
      date: new Date().toISOString()
    };

    saveReview(newReview);
    renderReviews();
    form.reset();
    selectedRating = 0;
    updateStars(0);

    const modalEl = document.getElementById('addReviewModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modalInstance.hide();
  });

  renderReviews();
}

function updateStars(rating) {
  const stars = document.querySelectorAll('#rating-stars .star');
  stars.forEach(star => {
    const val = parseInt(star.dataset.value, 10);
    star.textContent = val <= rating ? '\u2605' : '\u2606';
  });
}

function saveReview(review) {
  const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
  reviews.unshift(review);
  localStorage.setItem('reviews', JSON.stringify(reviews));
}

function renderReviews() {
  const container = document.getElementById('reviews-list');
  if (!container) return;
  const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');

  if (reviews.length === 0) {
    container.innerHTML = '<p class="text-center">No reviews yet. Be the first to share your experience!</p>';
    return;
  }

  const rows = reviews.map(r => {
    const stars = '\u2605'.repeat(r.rating) + '\u2606'.repeat(5 - r.rating);
    const date = new Date(r.date).toLocaleDateString();
    return `
      <div class="clean-white-card h-100 p-4 mb-4">
        <div class="text-warning mb-2">${stars}</div>
        <p class="small mb-2" style="color: var(--text-body);">${r.comment}</p>
        <div class="d-flex align-items-center gap-3">
          <div class="rounded-circle bg-success bg-opacity-25 d-flex align-items-center justify-content-center text-pine fw-bold" style="width: 44px; height: 44px;">
            ${r.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h6 class="mb-0 fw-bold">${r.name}</h6>
            <span class="text-muted small">${date}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  container.innerHTML = `<div class="row g-4">${rows}</div>`;
}

/* ==========================================================================
   9. Skardu Travel Mode, Swat Seasonal Tabs & Fairy Meadows Trek Planner
   ========================================================================== */
function initSkarduTravelModes() {
  const btns = document.querySelectorAll('.travel-mode-btn');
  const flightPanel = document.getElementById('mode-panel-flight');
  const roadPanel = document.getElementById('mode-panel-road');
  if (!btns.length || !flightPanel || !roadPanel) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const isFlight = btn.dataset.mode === 'flight';
      flightPanel.classList.toggle('d-none', !isFlight);
      roadPanel.classList.toggle('d-none', isFlight);
    });
  });
}

function initSwatSeasonTabs() {
  const btns = document.querySelectorAll('.swat-season-btn');
  const titleEl = document.getElementById('swat-season-title');
  const tempEl = document.getElementById('swat-season-temp');
  const descEl = document.getElementById('swat-season-desc');
  if (!btns.length || !titleEl) return;

  const SEASONS = {
    spring: {
      title: 'Spring (March – May)',
      temp: '12°C – 22°C',
      badge: 'bg-success',
      desc: 'Orchards burst into white and pink blossoms across Mingora and Bahrain while snowmelt swells the Swat River and Ushu waterfalls.'
    },
    summer: {
      title: 'Summer (June – August)',
      temp: '18°C – 28°C',
      badge: 'bg-primary',
      desc: 'Ideal alpine escape. Roads to Mahodand Lake, Kundol Lake, and Ushu Forest are fully open with lush green pastures and cool nights.'
    },
    autumn: {
      title: 'Autumn (September – November)',
      temp: '8°C – 19°C',
      badge: 'bg-warning text-dark',
      desc: 'Golden chinar and walnut foliage blankets Kalam Valley with crisp skies, clear river waters, and peaceful trails.'
    },
    winter: {
      title: 'Winter (December – February)',
      temp: '-4°C – 8°C',
      badge: 'bg-info text-dark',
      desc: 'Deep powder snow transforms Malam Jabba and Kalam into a winter wonderland for skiing, snowboarding, and fireside retreats.'
    }
  };

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const data = SEASONS[btn.dataset.season];
      if (!data) return;
      titleEl.textContent = data.title;
      tempEl.textContent = data.temp;
      tempEl.className = `badge ${data.badge}`;
      descEl.textContent = data.desc;
    });
  });
}

function initFairyMeadowsPacking() {
  const items = document.querySelectorAll('#fm-pack-list .checklist-item');
  const progressEl = document.getElementById('pack-progress');
  if (!items.length) return;

  function updatePackCount() {
    const checked = document.querySelectorAll('#fm-pack-list .checklist-item.checked').length;
    if (progressEl) progressEl.textContent = `${checked} / ${items.length} Packed`;
  }

  items.forEach(item => {
    const toggleItem = () => {
      const isChecked = item.classList.toggle('checked');
      item.setAttribute('aria-checked', isChecked ? 'true' : 'false');
      const icon = item.querySelector('.pack-check-icon');
      if (icon) {
        icon.classList.toggle('bi-square', !isChecked);
        icon.classList.toggle('bi-check-square-fill', isChecked);
      }
      updatePackCount();
    };

    item.addEventListener('click', toggleItem);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleItem();
      }
    });
  });
}

function initTrekPlanner() {
  const monthSelect = document.getElementById('trek-month-select');
  const checkBtn = document.getElementById('check-trek-btn');
  const stateStart = document.getElementById('trek-state-start');
  const stateError = document.getElementById('trek-state-error');
  const stateOpen = document.getElementById('trek-state-open');
  const stateClosed = document.getElementById('trek-state-closed');

  const openMonthEl = document.getElementById('trek-open-month');
  const openHeadlineEl = document.getElementById('trek-open-headline');
  const openNoteEl = document.getElementById('trek-open-note');
  const openBookBtn = document.getElementById('trek-open-book-btn');

  const closedMonthEl = document.getElementById('trek-closed-month');
  const closedMonthInlineEl = document.getElementById('trek-closed-month-inline');
  const quickMonthBtns = document.querySelectorAll('.quick-month-btn');

  if (!monthSelect || !checkBtn) return;

  const PEAK_OPEN = ['June', 'July', 'August', 'September'];
  const SHOULDER_OPEN = ['May', 'October'];

  function hideAllStates() {
    stateStart.classList.add('d-none');
    stateError.classList.add('d-none');
    stateOpen.classList.add('d-none');
    stateClosed.classList.add('d-none');
  }

  function evaluateTrekMonth() {
    const month = monthSelect.value;
    hideAllStates();

    // State 3: Error (No month selected)
    if (!month) {
      stateError.classList.remove('d-none');
      monthSelect.focus();
      return;
    }

    // State 2: Open (Peak Jun-Sep or Shoulder May/Oct)
    if (PEAK_OPEN.includes(month) || SHOULDER_OPEN.includes(month)) {
      const isPeak = PEAK_OPEN.includes(month);
      openMonthEl.textContent = month;
      openHeadlineEl.textContent = isPeak ? 'Ideal Conditions' : 'Open (Shoulder Season)';
      openNoteEl.innerHTML = isPeak
        ? '<i class="bi bi-sun text-warning me-2"></i>Clear Nanga Parbat views & open pine trails.'
        : '<i class="bi bi-thermometer-half text-info me-2"></i>Trail open; pack extra thermal layers for crisp nights.';
      openBookBtn.href = `contact.html?tour=${encodeURIComponent('Fairy Meadows Trek (' + month + ')')}`;
      openBookBtn.innerHTML = `Reserve ${month} Dates &rarr;`;
      stateOpen.classList.remove('d-none');
      return;
    }

    // State 4: Closed due to snow (Orange Sticky Note Card)
    closedMonthEl.textContent = month;
    closedMonthInlineEl.textContent = month;
    stateClosed.classList.remove('d-none');
  }

  checkBtn.addEventListener('click', evaluateTrekMonth);

  // Quick month suggestion buttons inside the Orange Sticky Note ("Try: Jun, Jul, Aug or Sep")
  quickMonthBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      monthSelect.value = btn.dataset.month;
      evaluateTrekMonth();
    });
  });
}
